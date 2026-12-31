// engine.ts
// Runs a convolutional ONNX model like the MONAI UNet on agate's own GPU kernels instead of ONNX Runtime
// const device = await requestDevice()
// const model = await createEngine(device, await (await fetch('model.onnx')).arrayBuffer())
// model works anywhere agate takes an ONNX Runtime session
// it knows Conv ConvTranspose BatchNormalization PRelu Add and Concat with one scan at a time
// everything in this folder is experimental and can go once ONNX Runtime ships a fast 3D convolution

import * as ort from 'onnxruntime-web/webgpu';
import { createConv3d, type Conv3d, type ConvShape } from './conv3d.js';
import { createBuffer, runKernel } from '../gpu.js';
import { readOnnx, type OnnxNode } from './onnxModel.js';
import type { Model } from '../slidingWindow.js';

// a volume in the middle of the model with some channels and a z y x size
interface Layer {
  buffer: GPUBuffer;
  channels: number;
  size: [number, number, number];
}

const voxelsIn = (layer: Layer) => layer.size[0] * layer.size[1] * layer.size[2];

// negative values get multiplied by a learned slope and positive ones pass through
const PRELU = /* wgsl */ `
struct Settings { count: u32, voxels: u32, slopes: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read> slope: array<f32>;
@group(0) @binding(3) var<storage, read_write> result: array<f32>;

fn apply(i: u32) {
  if (i >= settings.count) { return; }
  let value = source[i];
  // one slope for every channel or one slope each
  let channelSlope = slope[select(0u, i / settings.voxels, settings.slopes > 1u)];
  result[i] = select(channelSlope * value, value, value > 0.0);
}
`;

// batch norm after training is one scale and one shift per channel
const BATCH_NORM = /* wgsl */ `
struct Settings { count: u32, voxels: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read> scale: array<f32>;
@group(0) @binding(3) var<storage, read> shift: array<f32>;
@group(0) @binding(4) var<storage, read_write> result: array<f32>;

fn apply(i: u32) {
  if (i >= settings.count) { return; }
  let channel = i / settings.voxels;
  result[i] = source[i] * scale[channel] + shift[channel];
}
`;

const ADD = /* wgsl */ `
struct Settings { count: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> a: array<f32>;
@group(0) @binding(2) var<storage, read> b: array<f32>;
@group(0) @binding(3) var<storage, read_write> result: array<f32>;

fn apply(i: u32) {
  if (i >= settings.count) { return; }
  result[i] = a[i] + b[i];
}
`;

// a device with the biggest buffers this GPU allows since a whole CT can pass 128 MB
export async function requestDevice(): Promise<GPUDevice> {
  const adapter = await navigator.gpu?.requestAdapter();
  if (!adapter) throw new Error('this browser has no WebGPU');
  return adapter.requestDevice({
    requiredLimits: {
      maxStorageBufferBindingSize: adapter.limits.maxStorageBufferBindingSize,
      maxBufferSize: adapter.limits.maxBufferSize,

    },
    requiredFeatures: ["timestamp-query"]
  });

}

function upload(device: GPUDevice, data: Float32Array<ArrayBuffer>): GPUBuffer {
  const buffer = createBuffer(device, Math.max(16, data.byteLength));
  device.queue.writeBuffer(buffer, 0, data);
  return buffer;
}

export async function createEngine(device: GPUDevice, bytes: ArrayBuffer): Promise<Model> {
  const onnx = readOnnx(new Uint8Array(bytes));
  
  //start timestamp stuff
  const querySet = device.createQuerySet({type : "timestamp", count : 256 });
  let timestampCounter = 0;
    // End timestamp stuff

  const weightsNamed = (name: string) => {
    const found = onnx.weights.get(name);
    if (!found) throw new Error(`model is missing the weights ${name}`);
    
    return found;
  };

  // every weight goes on the GPU once
  const gpuWeights = new Map<string, GPUBuffer>();
  for (const [name, found] of onnx.weights) gpuWeights.set(name, upload(device, found.data));

  // batch norm turns into a scale and shift per channel worked out in float32 like ONNX Runtime does
  const batchNorms = new Map<OnnxNode, { scale: GPUBuffer; shift: GPUBuffer }>();
  for (const node of onnx.nodes) {
    if (node.op !== 'BatchNormalization') continue;
    const [gamma, beta, mean, variance] = node.inputs.slice(1).map((name) => weightsNamed(name).data);
    const epsilon = Math.fround((node.settings.get('epsilon') as number | undefined) ?? 1e-5);
    const scale = gamma.map((g, c) => Math.fround(g / Math.fround(Math.sqrt(Math.fround(variance[c] + epsilon)))));
    const shift = beta.map((b, c) => Math.fround(b - Math.fround(mean[c] * scale[c])));
    batchNorms.set(node, { scale: upload(device, scale), shift: upload(device, shift) });
  }

  // how many nodes read each layer so it can be freed after its last reader
  const readerCount = new Map<string, number>();
  for (const node of onnx.nodes) for (const name of node.inputs) readerCount.set(name, (readerCount.get(name) ?? 0) + 1);

  // every cube has the same layer sizes so buffers a layer is done with get reused by later layers and cubes
  const spare = new Map<number, GPUBuffer[]>();
  const take = (bytes: number) => spare.get(bytes)?.pop() ?? createBuffer(device, bytes);
  const give = (buffer: GPUBuffer) => spare.set(buffer.size, [...(spare.get(buffer.size) ?? []), buffer]);

  // a convolution kernel gets built the first time a layer shape shows up and is reused after
  const convs = new Map<string, Conv3d>();
  const zeroBias = new Map<number, GPUBuffer>();
  const inputName = onnx.inputs[0];
  const outputName = onnx.outputs[0];

  function runConv(node: OnnxNode, input: Layer, encoder: GPUCommandEncoder): Layer {
    const transposed = node.op === 'ConvTranspose';
    const filters = weightsNamed(node.inputs[1]);
    // ONNX lists these per axis so read them as one number and check every axis agrees
    const perAxis = (name: string, fallback: number) => (node.settings.get(name) as number[] | undefined) ?? [fallback, fallback, fallback];
    const kernelSize = filters.dims[2];
    const [stride] = perAxis('strides', 1);
    const [pad] = perAxis('pads', 0);
    const [outputPadding] = perAxis('output_padding', 0);
    if (filters.dims.slice(2).some((n) => n !== kernelSize) || perAxis('strides', 1).some((n) => n !== stride) || perAxis('pads', 0).some((n) => n !== pad)) {
      throw new Error('agate only runs convolutions with the same kernel size stride and padding on every axis');
    }
    if (((node.settings.get('group') as number | undefined) ?? 1) !== 1 || perAxis('dilations', 1).some((n) => n !== 1)) {
      throw new Error('agate only runs convolutions without groups or dilation');
    }

    // ONNX stores a transposed convolution's weights with input and output channels swapped
    const inChannels = transposed ? filters.dims[0] : filters.dims[1];
    const outChannels = transposed ? filters.dims[1] : filters.dims[0];
    const [z, y, x] = input.size;
    const shape: ConvShape = { inChannels, outChannels, z, y, x, kernelSize, stride, pad, transposed, outputPadding };

    // a convolution without a bias adds zeros
    let bias = node.inputs[2] ? gpuWeights.get(node.inputs[2]) : undefined;
    if (!bias) {
      if (!zeroBias.has(outChannels)) zeroBias.set(outChannels, upload(device, new Float32Array(outChannels)));
      bias = zeroBias.get(outChannels)!;
    }
    const key = JSON.stringify(shape);
    if (!convs.has(key)) convs.set(key, createConv3d(device, shape));
    const conv = convs.get(key)!;
    const output = take(conv.count * 4);

    const timestampWrites = {
      querySet, 
      beginningOfPassWriteIndex: timestampCounter,
      endOfPassWriteIndex: timestampCounter + 1,
    };

    conv.run(encoder, input.buffer, gpuWeights.get(node.inputs[1])!, bias, output, timestampWrites );
    timestampCounter = timestampCounter + 2; 

    return { buffer: output, channels: outChannels, size: conv.outSize };
  }

  function runNode(node: OnnxNode, inputs: Layer[], encoder: GPUCommandEncoder): Layer {
    const [first] = inputs;
    const count = first.channels * voxelsIn(first);
    switch (node.op) {
      case 'Conv':
      case 'ConvTranspose':
        return runConv(node, first, encoder);
      case 'BatchNormalization': {
        const { scale, shift } = batchNorms.get(node)!;
        const result = take(count * 4);
        runKernel(device, BATCH_NORM, new Uint32Array([count, voxelsIn(first)]).buffer, [first.buffer, scale, shift, result], count, encoder);
        return { ...first, buffer: result };
      }
      case 'PRelu': {
        const slopes = weightsNamed(node.inputs[1]).data.length;
        const result = take(count * 4);
        runKernel(device, PRELU, new Uint32Array([count, voxelsIn(first), slopes]).buffer, [first.buffer, gpuWeights.get(node.inputs[1])!, result], count, encoder);
        return { ...first, buffer: result };
      }
      case 'Add': {
        const result = take(count * 4);
        runKernel(device, ADD, new Uint32Array([count]).buffer, [first.buffer, inputs[1].buffer, result], count, encoder);
        return { ...first, buffer: result };
      }
      case 'Concat': {
        // one scan at a time so stacking channels is just one buffer after the other
        const channels = inputs.reduce((sum, layer) => sum + layer.channels, 0);
        const result = take(channels * voxelsIn(first) * 4);
        let at = 0;
        for (const layer of inputs) {
          const bytes = layer.channels * voxelsIn(layer) * 4;
          encoder.copyBufferToBuffer(layer.buffer, 0, result, at, bytes);
          at += bytes;
        }
        return { buffer: result, channels, size: first.size };
      }
      default:
        throw new Error(`agate's engine does not know the ONNX op ${node.op}`);
    }
  }

  // runs the whole model on one cube the same way session.run does
  async function run(feeds: Record<string, ort.Tensor>): Promise<Record<string, ort.Tensor>> {

    timestampCounter = 0;

    const cube = feeds[inputName];
    const [, channels, z, y, x] = cube.dims;
    const layers = new Map<string, Layer>([[inputName, { buffer: cube.gpuBuffer as unknown as GPUBuffer, channels, size: [z, y, x] }]]);
    const readersLeft = new Map(readerCount);
    // every layer of the cube is recorded into one encoder and reaches the GPU in one submit
    const encoder = device.createCommandEncoder();

    // ONNX lists the nodes in an order where every node's inputs already exist
    for (const node of onnx.nodes) {
      const names = node.inputs.filter((name) => name && !onnx.weights.has(name));
      layers.set(node.outputs[0], runNode(node, names.map((name) => layers.get(name)!), encoder));
      for (const name of names) {
        readersLeft.set(name, readersLeft.get(name)! - 1);
        // the caller owns the cube so only hand back what the engine made
        if (readersLeft.get(name) === 0 && name !== inputName) {
          give(layers.get(name)!.buffer);
          layers.delete(name);
        }
      }
    }

    
    //timing stuff start
    const size = timestampCounter * BigInt64Array.BYTES_PER_ELEMENT;
    const resolveBuffer = device.createBuffer({
      size, 
      usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC,
    });
    

    encoder.resolveQuerySet(querySet, 0 , timestampCounter, resolveBuffer, 0);

    const resultBuffer = device.createBuffer({
      size, 
      usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
    });
    encoder.copyBufferToBuffer(resolveBuffer, 0, resultBuffer, 0 , size);
    //timing stuff end
    
    device.queue.submit([encoder.finish()]);


    await resultBuffer.mapAsync(GPUMapMode.READ);

    const times = new BigInt64Array(resultBuffer.getMappedRange());
    let total = 0; 
    for(let i = 0; i < timestampCounter; i = i +2){
      console.log(`Compute pass duration:  ${Number(times[i+1] - times[i]) / 1000000}ms `);
      total += Number(times[i+1] - times[i]) / 1000000

    }
    console.log(total);


    const result = layers.get(outputName)!;
    const tensor = ort.Tensor.fromGpuBuffer(result.buffer as unknown as ort.Tensor.GpuBufferType, {
      dataType: 'float32',
      dims: [1, result.channels, ...result.size],
      dispose: () => give(result.buffer),

    });
    return { [outputName]: tensor };
  }

  return { inputNames: [inputName], outputNames: [outputName], run };
}
