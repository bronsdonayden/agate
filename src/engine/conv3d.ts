// conv3d.ts
// Fast 3D convolution and transposed convolution for WebGPU used by engine.ts
// const conv = createConv3d(device, { inChannels, outChannels, z, y, x, kernelSize, stride, pad })
// conv.run(encoder, input, weights, bias, output) records the layer into an encoder you submit
// buffers are float32 in ONNX layout and the conv3D benchmark folder has the timing version of this kernel
//
// words used below
// filter        one output channel and its weights
// term          one weight times one input value and every output adds up many terms
// termCount     how many terms each output adds up which is input channels times kernel offsets
// workgroup     a team of 128 or 256 GPU threads that share a small fast memory
// tile          the block of filters and voxels one workgroup makes together
// slab          16 terms worth of weights and inputs loaded into the fast memory at once
// piece         one share of the terms when a small layer splits its terms across workgroups
// part          for a transposed convolution the voxels that all use the same kernel offsets

// main idea 
// 1. Each output voxel is responsible for calculating its own value by taking in its input voxels, multiplying the weights by these voxels, summing them, to get the out voxel

import { createBuffer, runKernel } from '../gpu.js';

// these are fixed when the shader is built so the compiler drops the branch a layer never takes
// and dividing by the kernel size or stride is a cheap multiply instead of a slow real divide
const commonCode = (layer: ConvShape) => /* wgsl */ `
const TRANSPOSED = ${Boolean(layer.transposed)};
const KERNEL_SIZE = ${layer.kernelSize}u;
const STRIDE = ${layer.stride}u;
const PAD = ${layer.pad}u;
struct Shape {
  inChannels: u32, outChannels: u32, inZ: u32, inY: u32,
  inX: u32, outZ: u32, outY: u32, outX: u32,
  kernelSize: u32, stride: u32, pad: u32, pieces: u32,
  outVoxels: u32, unused0: u32, unused1: u32, unused2: u32,
}
@group(0) @binding(0) var<uniform> shape: Shape;
@group(0) @binding(1) var<storage, read> input: array<f32>;
@group(0) @binding(2) var<storage, read> weights: array<f32>;
@group(0) @binding(3) var<storage, read> bias: array<f32>;
@group(0) @binding(4) var<storage, read_write> output: array<f32>;
@group(0) @binding(5) var<storage, read_write> pieceSums: array<f32>;

// every vec3 here holds z y x in that order
// a normal convolution has one part that is the whole output
// a stride 2 transposed one has 8 parts one for each even or odd pattern of z y x
struct Part {
  firstOffset: vec3u, // Don't confuse with stride, essentially where you are within the filter
  offsetCount: vec3u,
  firstVoxel: vec3u,
  voxelCount: vec3u,
  spacing: u32,
  termCount: u32,
  voxelTotal: u32,
}

fn makePart(index: u32) -> Part {
  var part: Part;
  let outSize = vec3u(shape.outZ, shape.outY, shape.outX);
  if (!TRANSPOSED) {
    part.firstOffset = vec3u(0u);
    part.offsetCount = vec3u(KERNEL_SIZE);
    part.firstVoxel = vec3u(0u);
    part.voxelCount = outSize;
    part.spacing = 1u;
  } else {
    let s = STRIDE;
    // which voxels this part covers then which kernel offsets land on them
    part.firstVoxel = vec3u(index / (s * s), (index / s) % s, index % s);
    part.firstOffset = (part.firstVoxel + vec3u(PAD)) % vec3u(s);
    let kernel = vec3u(KERNEL_SIZE);
    part.offsetCount = select(vec3u(0u), (kernel - part.firstOffset + vec3u(s - 1u)) / vec3u(s), part.firstOffset < kernel);
    part.voxelCount = select(vec3u(0u), (outSize - part.firstVoxel + vec3u(s - 1u)) / vec3u(s), part.firstVoxel < outSize);
    part.spacing = s;
  }
  part.termCount = shape.inChannels * part.offsetCount.x * part.offsetCount.y * part.offsetCount.z; // not just multiplied by KENREL_SIZE because of tranposed bullshit
  part.voxelTotal = part.voxelCount.x * part.voxelCount.y * part.voxelCount.z; // total of voxels output
  return part;
}

// which input channel and kernel offset z y x a term uses
fn channelAndOffset(part: Part, term: u32) -> vec4u {
  if (!TRANSPOSED) {
    let k = KERNEL_SIZE;
    let rest = term % (k * k * k);  // Computes which cube you are in
    let currentChannelNum = term / (k*k*k);
    let currentX = rest % k;
    let currentY = (rest / k) % k;  // Your current offset within the channel, think of it like a coordinate position 
    let currentZ = rest / (k * k);
    return vec4u(currentChannelNum, currentZ, currentY, currentX); 
  }
  let perChannel = part.offsetCount.x * part.offsetCount.y * part.offsetCount.z;
  let rest = term % perChannel;
  let grid = vec3u(rest / (part.offsetCount.y * part.offsetCount.z), (rest / part.offsetCount.z) % part.offsetCount.y, rest % part.offsetCount.z);
  return vec4u(term / perChannel, part.firstOffset + grid * part.spacing);
}

// z y x of a part's voxel in the output volume
fn voxelPosition(part: Part, voxel: u32) -> vec3u {

  // remember the vec3 slots hold z y x so voxelCount.z is the x count. frankly never touch this piece of code again unless absolutely necessary, because the reverse naming is a mind fuck
  let gridZ = voxel / (part.voxelCount.y * part.voxelCount.z);
  let gridY = (voxel / part.voxelCount.z) % part.voxelCount.y;
  let gridX = voxel % part.voxelCount.z;
  let grid = vec3u(gridZ, gridY, gridX);

  // a normal conv one part is the whole output, so the grid is the position
  if (!TRANSPOSED) { return grid; }

  // a transposed part covers every spacing-th voxel starting at firstVoxel. So that just means if spacing is 2 it goes 0 2 4 6 etc. (if firstVoxel is 0)
  return part.firstVoxel + grid * part.spacing;
}

// loads a single weight, for one filter, and one term. 
// weights[] is a 1D array that contains all of the weight for all of the filters within this current conv layer
fn loadWeight(part: Part, outChannel: u32, term: u32) -> f32 {  

  if (outChannel >= shape.outChannels || term >= part.termCount) { return 0.0; } // out of bounds check 

  // a normal convolution stores each filter's terms in the same order the terms are counted
  if (!TRANSPOSED) { return weights[outChannel * part.termCount + term]; }


  // stuff for when it is transposed!
  let source = channelAndOffset(part, term);
  let k = KERNEL_SIZE;
  return weights[(source.x * shape.outChannels + outChannel) * k * k * k + (source.y * k + source.z) * k + source.w];
}

// the input value a term needs for the output voxel at a specific position or zero if that spot is part of the padding
fn loadInput(part: Part, term: u32, position: vec3i) -> f32 {
  if (term >= part.termCount) { return 0.0; } // oob check

  let source = channelAndOffset(part, term); // which channel you are in, and where you are within that channel
  let offset = vec3i(source.yzw); // your offset in z y x
  var inputPosition: vec3i;
  if (!TRANSPOSED) {
    inputPosition = position * i32(STRIDE) + offset - i32(PAD);
  } else {
    // the parts are chosen so this always divides exactly
    inputPosition = (position + i32(PAD) - offset) / i32(STRIDE);
  }
  if (any(inputPosition < vec3i(0)) || any(inputPosition >= vec3i(i32(shape.inZ), i32(shape.inY), i32(shape.inX)))) { return 0.0; }

  // this is the same as return input[source.x * (shape.inZ * shape.inY * shape.inX) + u32(inputPosition.x) * (shape.inY * shape.inX) + u32(inputPosition.y) * shape.inX + u32(inputPosition.z)];
  // ik this is annoying to read so hopefully the top is better / easier to understand, it just first figures out the channel, so if you are in channel 10 it would be 10 * 48^3, which gets you to the start of channel 10
  // then you have to figure out what slice you are in, because z is the slowest axis z * 48^2 (1 slice) figures that out, and then y * 48 gets you to the correct row within that slice, and then plus x gets you to the correct spot in that row
  return input[((source.x * shape.inZ + u32(inputPosition.x)) * shape.inY + u32(inputPosition.y)) * shape.inX + u32(inputPosition.z)];
}
`;

// every thread makes 4 filters by 4 voxels so it does 16 multiply adds for every 8 numbers it reads
// a workgroup is rows by columns threads so its tile is 4 times rows filters by 4 times columns voxels
function tiledShader(rows: number , columns: number, layer: ConvShape) { // rows is the number of thread rows, cols is num thread cols
  return /* wgsl */ `
${commonCode(layer)}
const FILTERS_PER_THREAD = 4u;
const VOXELS_PER_THREAD = 4u;
const THREAD_ROWS = ${rows}u;
const THREAD_COLUMNS = ${columns}u;
const THREADS = ${rows * columns}u;
const TILE_FILTERS = ${4 * rows}u;
const TILE_VOXELS = ${4 * columns}u;
const SLAB_TERMS = 16u;
var<workgroup> slabWeights: array<f32, ${16 * 4 * rows}>;
var<workgroup> slabInputs: array<f32, ${16 * 4 * columns}>;

@compute @workgroup_size(${columns}, ${rows})
fn main(@builtin(workgroup_id) workgroup: vec3u, @builtin(local_invocation_id) thread: vec3u, @builtin(local_invocation_index) threadIndex: u32) {
  let part = makePart(workgroup.z / shape.pieces);
  let piece = workgroup.z % shape.pieces;
  let tileFirstVoxel = workgroup.x * TILE_VOXELS;
  let tileFirstFilter = workgroup.y * TILE_FILTERS;

  // the terms this workgroup adds up which is all of them unless the layer is split into pieces
  let slabCount = (part.termCount + SLAB_TERMS - 1u) / SLAB_TERMS;
  let slabsPerPiece = (slabCount + shape.pieces - 1u) / shape.pieces;
  let termBegin = piece * slabsPerPiece * SLAB_TERMS;
  let termEnd = min(part.termCount, termBegin + slabsPerPiece * SLAB_TERMS);

  // which slab entries this thread loads never changes so work them out once
  // neighbor threads load neighbor terms of a filter and neighbor voxels along a row of the volume
  let weightTerm = threadIndex % SLAB_TERMS;
  let weightFilter = threadIndex / SLAB_TERMS;
  let inputVoxel = threadIndex % TILE_VOXELS;
  let inputTerm = threadIndex / TILE_VOXELS;
  let loadVoxel = tileFirstVoxel + inputVoxel;
  let hasVoxel = loadVoxel < part.voxelTotal;
  let loadPosition = vec3i(voxelPosition(part, min(loadVoxel, part.voxelTotal - 1u)));

  // one running sum for each filter and voxel this thread makes
  var sums: array<array<f32, VOXELS_PER_THREAD>, FILTERS_PER_THREAD>;
  for (var slabStart = termBegin; slabStart < termEnd; slabStart += SLAB_TERMS) {
    // everyone loads a slab into the fast memory together
    for (var i = 0u; i < TILE_FILTERS * SLAB_TERMS / THREADS; i++) {
      let filterInTile = weightFilter + i * (THREADS / SLAB_TERMS);
      slabWeights[weightTerm * TILE_FILTERS + filterInTile] = loadWeight(part, tileFirstFilter + filterInTile, slabStart + weightTerm);
    }
    for (var i = 0u; i < TILE_VOXELS * SLAB_TERMS / THREADS; i++) {
      let termInSlab = inputTerm + i * (THREADS / TILE_VOXELS);
      var value = 0.0;
      if (hasVoxel) { value = loadInput(part, slabStart + termInSlab, loadPosition); }
      slabInputs[termInSlab * TILE_VOXELS + inputVoxel] = value;
    }
    workgroupBarrier();

    // then every thread does its math from the fast memory
    // a thread takes every THREAD_ROWS-th filter and THREAD_COLUMNS-th voxel so neighbor threads read neighbor addresses
    for (var term = 0u; term < SLAB_TERMS; term++) {
      var termWeights: array<f32, FILTERS_PER_THREAD>;
      var termInputs: array<f32, VOXELS_PER_THREAD>;
      for (var i = 0u; i < FILTERS_PER_THREAD; i++) { termWeights[i] = slabWeights[term * TILE_FILTERS + thread.y + i * THREAD_ROWS]; }
      for (var j = 0u; j < VOXELS_PER_THREAD; j++) { termInputs[j] = slabInputs[term * TILE_VOXELS + thread.x + j * THREAD_COLUMNS]; }
      for (var i = 0u; i < FILTERS_PER_THREAD; i++) {
        for (var j = 0u; j < VOXELS_PER_THREAD; j++) {
          sums[i][j] = fma(termWeights[i], termInputs[j], sums[i][j]);
        }
      }
    }
    workgroupBarrier();
  }

  // workgroups with no terms in their piece still write zeros so the adding pass can trust every piece
  for (var i = 0u; i < FILTERS_PER_THREAD; i++) {
    let outChannel = tileFirstFilter + thread.y + i * THREAD_ROWS;
    if (outChannel >= shape.outChannels) { continue; }
    for (var j = 0u; j < VOXELS_PER_THREAD; j++) {
      let voxel = tileFirstVoxel + thread.x + j * THREAD_COLUMNS;
      if (voxel >= part.voxelTotal) { continue; }
      let position = voxelPosition(part, voxel);
      let index = outChannel * shape.outVoxels + (position.x * shape.outY + position.y) * shape.outX + position.z;
      if (shape.pieces == 1u) {
        output[index] = sums[i][j] + bias[outChannel];
      } else {
        pieceSums[piece * shape.outChannels * shape.outVoxels + index] = sums[i][j];
      }
    }
  }
}
`;
}

// layers with 4 or fewer output channels get almost nothing from sharing across filters
// so each thread makes every output channel for one voxel and the weights sit in the fast memory
function directShader(outChannels: number, weightCount: number, layer: ConvShape) {
  return /* wgsl */ `
${commonCode(layer)}
const OUT_CHANNELS = ${outChannels}u;
var<workgroup> partWeights: array<f32, ${weightCount}>;

@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) workgroup: vec3u, @builtin(local_invocation_index) threadIndex: u32) {
  let part = makePart(workgroup.y);
  for (var i = threadIndex; i < part.termCount * OUT_CHANNELS; i += 256u) {
    partWeights[i] = loadWeight(part, i % OUT_CHANNELS, i / OUT_CHANNELS);
  }
  workgroupBarrier();

  let voxel = workgroup.x * 256u + threadIndex;
  if (voxel >= part.voxelTotal) { return; }
  let position = vec3i(voxelPosition(part, voxel));
  let inSize = vec3i(i32(shape.inZ), i32(shape.inY), i32(shape.inX));

  // plain loops in the same order the terms are counted so there is no dividing inside the loop
  var sums: array<f32, OUT_CHANNELS>;
  var term = 0u;
  for (var channel = 0u; channel < shape.inChannels; channel++) {
    for (var z = 0u; z < part.offsetCount.x; z++) {
      for (var y = 0u; y < part.offsetCount.y; y++) {
        for (var x = 0u; x < part.offsetCount.z; x++) {
          let offset = vec3i(part.firstOffset + vec3u(z, y, x) * part.spacing);
          var at: vec3i;
          if (!TRANSPOSED) {
            at = position * i32(STRIDE) + offset - i32(PAD);
          } else {
            at = (position + i32(PAD) - offset) / i32(STRIDE);
          }
          var value = 0.0;
          if (all(at >= vec3i(0)) && all(at < inSize)) {
            value = input[((channel * shape.inZ + u32(at.x)) * shape.inY + u32(at.y)) * shape.inX + u32(at.z)];
          }
          for (var c = 0u; c < OUT_CHANNELS; c++) { sums[c] = fma(partWeights[term * OUT_CHANNELS + c], value, sums[c]); }
          term++;
        }
      }
    }
  }
  let at = (u32(position.x) * shape.outY + u32(position.y)) * shape.outX + u32(position.z);
  for (var c = 0u; c < OUT_CHANNELS; c++) { output[c * shape.outVoxels + at] = sums[c] + bias[c]; }
}
`;
}

// adds the pieces of a split layer together with the bias
const ADD_PIECES = /* wgsl */ `
struct Settings { count: u32, outVoxels: u32, pieces: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> pieceSums: array<f32>;
@group(0) @binding(2) var<storage, read> bias: array<f32>;
@group(0) @binding(3) var<storage, read_write> output: array<f32>;

fn apply(i: u32) {
  if (i >= settings.count) { return; }
  var sum = bias[i / settings.outVoxels];
  for (var piece = 0u; piece < settings.pieces; piece++) { sum += pieceSums[piece * settings.count + i]; }
  output[i] = sum;
}
`;

// split a layer into pieces when it makes fewer workgroups than this which is about 8 per core on a mid range GPU
const ENOUGH_WORKGROUPS = 240;

export interface ConvShape {
  inChannels: number;
  outChannels: number;
  z: number;
  y: number;
  x: number;
  kernelSize: number;
  stride: number;
  pad: number;
  transposed?: boolean;
  outputPadding?: number;
}

export interface Conv3d {
  outSize: [number, number, number];
  count: number;
  run(encoder: GPUCommandEncoder, input: GPUBuffer, weights: GPUBuffer, bias: GPUBuffer, output: GPUBuffer, timestampWrites?: GPUComputePassTimestampWrites): void;
}

export function outputSize(size: number, shape: ConvShape): number {
  const { kernelSize, stride, pad } = shape;
  if (shape.transposed) return (size - 1) * stride - 2 * pad + kernelSize + (shape.outputPadding ?? 0);
  return Math.floor((size + 2 * pad - kernelSize) / stride) + 1;
}

export function createConv3d(device: GPUDevice, shape: ConvShape): Conv3d {
  const { inChannels, outChannels, z, y, x, kernelSize, stride, pad } = shape;
  const transposed = Boolean(shape.transposed);
  const outSize: [number, number, number] = [outputSize(z, shape), outputSize(y, shape), outputSize(x, shape)];
  const outVoxels = outSize[0] * outSize[1] * outSize[2];
  const count = outChannels * outVoxels;

  const spacing = transposed ? stride : 1;
  const parts = transposed ? stride ** 3 : 1;
  const partVoxels = outSize.map((size) => Math.ceil(size / spacing)).reduce((a, b) => a * b);
  const offsetsPerChannel = Math.ceil(kernelSize / spacing) ** 3;
  const weightCount = inChannels * offsetsPerChannel * outChannels;
  const direct = outChannels <= 4 && weightCount <= 4096;

  // fewer thread rows for layers with few output channels so less of each tile is wasted
  // tiles are 16 by 128, 32 by 128 or 64 by 64 filters by voxels
  const [rows, columns] = outChannels <= 16 ? [4, 32] : outChannels <= 32 ? [8, 32] : [16, 16];
  const [tileFilters, tileVoxels] = [4 * rows, 4 * columns];
  const workgroups = parts * Math.ceil(partVoxels / tileVoxels) * Math.ceil(outChannels / tileFilters);
  const slabs = Math.ceil((inChannels * offsetsPerChannel) / 16);
  let pieces = direct || workgroups >= ENOUGH_WORKGROUPS ? 1 : Math.max(1, Math.min(32, slabs, Math.floor(ENOUGH_WORKGROUPS / workgroups)));
  while (pieces > 1 && pieces * count * 4 > 128 * 1024 * 1024) pieces--;

  const settings = device.createBuffer({ size: 64, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
  device.queue.writeBuffer(settings, 0, new Uint32Array([inChannels, outChannels, z, y, x, ...outSize, kernelSize, stride, pad, pieces, outVoxels, 0, 0, 0]));
  const pieceSums = createBuffer(device, pieces > 1 ? pieces * count * 4 : 16);

  const code = direct ? directShader(outChannels, weightCount, shape) : tiledShader(rows, columns, shape);
  const pipeline = device.createComputePipeline({ layout: 'auto', compute: { module: device.createShaderModule({ code }), entryPoint: 'main' } });
  const dispatch = direct
    ? [Math.ceil(partVoxels / 256), parts, 1]
    : [Math.ceil(partVoxels / tileVoxels), Math.ceil(outChannels / tileFilters), parts * pieces];

  function run(encoder: GPUCommandEncoder, input: GPUBuffer, weights: GPUBuffer, bias: GPUBuffer, output: GPUBuffer, timestampWrites?: GPUComputePassTimestampWrites) {
    // the direct shader never touches pieceSums so its layout has no slot for it
    const buffers = direct ? [settings, input, weights, bias, output] : [settings, input, weights, bias, output, pieceSums];
    const pass = encoder.beginComputePass({timestampWrites});

    pass.setPipeline(pipeline);
    pass.setBindGroup(0, device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries: buffers.map((buffer, binding) => ({ binding, resource: { buffer } })) }));
    pass.dispatchWorkgroups(dispatch[0], dispatch[1], dispatch[2]);
    pass.end();
    if (pieces > 1) runKernel(device, ADD_PIECES, new Uint32Array([count, outVoxels, pieces]).buffer, [pieceSums, bias, output], count, encoder);
  }

  return { outSize, count, run };
}
