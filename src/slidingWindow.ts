// slidingWindow.ts
// Runs the model over the whole volume one cube at a time like MONAI SlidingWindowInferer
// volume = await slidingWindow(device, volume, session, [96, 96, 96], 0.5)
// cubes overlap and the answers where they overlap get averaged

import * as ort from 'onnxruntime-web/webgpu';
import { createBuffer, runKernel } from './gpu.js';
import { voxelCount, type Volume } from './volume.js';

// settings shared by CUT and ADD
// start is where this cube starts and pad is the zero padding MONAI adds before small volumes
const CUBE_SETTINGS = /* wgsl */ `
struct Settings {
  volumeX: u32, volumeY: u32, volumeZ: u32, channels: u32,
  cubeX: u32, cubeY: u32, cubeZ: u32, classes: u32,
  startX: u32, startY: u32, startZ: u32, unused0: u32,
  padX: u32, padY: u32, padZ: u32, unused1: u32,
}
@group(0) @binding(0) var<uniform> settings: Settings;

// where a cube voxel sits in the volume or minus one when it falls in the padding
fn volumeIndex(x: u32, y: u32, z: u32) -> i32 {
  let vx = i32(settings.startX + x) - i32(settings.padX);
  let vy = i32(settings.startY + y) - i32(settings.padY);
  let vz = i32(settings.startZ + z) - i32(settings.padZ);
  if (vx < 0 || vy < 0 || vz < 0) { return -1; }
  if (vx >= i32(settings.volumeX) || vy >= i32(settings.volumeY) || vz >= i32(settings.volumeZ)) { return -1; }
  return vx + i32(settings.volumeX) * (vy + i32(settings.volumeY) * vz);
}
`;

// copies one cube out for the model
// the model wants z fastest so this is where the order flips
const CUT = /* wgsl */ `
${CUBE_SETTINGS}
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> cube: array<f32>;

fn apply(index: u32) {
  let cubeVoxels = settings.cubeX * settings.cubeY * settings.cubeZ;
  if (index >= cubeVoxels * settings.channels) { return; }
  let z = index % settings.cubeZ;
  let y = (index / settings.cubeZ) % settings.cubeY;
  let x = (index / (settings.cubeZ * settings.cubeY)) % settings.cubeX;
  let channel = index / cubeVoxels;
  let voxel = volumeIndex(x, y, z);
  if (voxel < 0) {
    cube[index] = 0.0;
  } else {
    let volumeVoxels = settings.volumeX * settings.volumeY * settings.volumeZ;
    cube[index] = source[u32(voxel) + volumeVoxels * channel];
  }
}
`;

// adds the model output for one cube into the running sums
const ADD = /* wgsl */ `
${CUBE_SETTINGS}
@group(0) @binding(1) var<storage, read> output: array<f32>;
@group(0) @binding(2) var<storage, read_write> sums: array<f32>;
@group(0) @binding(3) var<storage, read_write> counts: array<f32>;

fn apply(index: u32) {
  let cubeVoxels = settings.cubeX * settings.cubeY * settings.cubeZ;
  if (index >= cubeVoxels) { return; }
  // threads walk the cube in volume order with x fastest so the writes to sums and counts sit next to each other
  let x = index % settings.cubeX;
  let y = (index / settings.cubeX) % settings.cubeY;
  let z = index / (settings.cubeX * settings.cubeY);
  let cubeIndex = z + settings.cubeZ * (y + settings.cubeY * x);
  let voxel = volumeIndex(x, y, z);
  if (voxel < 0) { return; }
  let volumeVoxels = settings.volumeX * settings.volumeY * settings.volumeZ;
  for (var c = 0u; c < settings.classes; c++) {
    sums[u32(voxel) + volumeVoxels * c] += output[cubeIndex + cubeVoxels * c];
  }
  counts[u32(voxel)] += 1.0;
}
`;

// divides each sum by how many cubes covered that voxel
const AVERAGE = /* wgsl */ `
struct Settings { voxelCount: u32, classes: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read_write> sums: array<f32>;
@group(0) @binding(2) var<storage, read> counts: array<f32>;

fn apply(index: u32) {
  if (index >= settings.voxelCount * settings.classes) { return; }
  sums[index] = sums[index] / counts[index % settings.voxelCount];
}
`;

// where each cube starts along one axis like MONAI dense_patch_slices
// the last cube slides back so it ends right at the edge
function cubeStarts(length: number, cubeLength: number, step: number): number[] {
  const starts: number[] = [];
  for (let start = 0; ; start += step) {
    starts.push(Math.min(start, length - cubeLength));
    if (start + cubeLength >= length) return starts;
  }
}

// anything that runs a model on GPU buffers the way an ONNX Runtime session does
// agate's own engine in engine.ts is one
export type Model = Pick<ort.InferenceSession, 'inputNames' | 'outputNames' | 'run'>;

export async function slidingWindow(
  device: GPUDevice,
  volume: Volume,
  session: Model,
  cubeSize: [number, number, number],
  overlap: number,
): Promise<Volume> {
  const shape = volume.header.shape;
  const channels = volume.header.channels;

  // small volumes get padded up to one cube like MONAI
  const paddedShape = shape.map((size, axis) => Math.max(size, cubeSize[axis]));
  const padBefore = shape.map((size, axis) => Math.floor(Math.max(cubeSize[axis] - size, 0) / 2));
  const steps = cubeSize.map((size) => Math.max(Math.trunc(size * (1 - overlap)), 1));
  const starts = paddedShape.map((size, axis) => cubeStarts(size, cubeSize[axis], steps[axis]));

  const cubeVoxels = cubeSize[0] * cubeSize[1] * cubeSize[2];
  const volumeVoxels = voxelCount(volume.header);
  const cube = createBuffer(device, cubeVoxels * channels * 4);
  let sums: GPUBuffer | undefined;
  let counts: GPUBuffer | undefined;
  let classes = 0;

  const settingsFor = (startX: number, startY: number, startZ: number) =>
    new Uint32Array([
      shape[0], shape[1], shape[2], channels,
      cubeSize[0], cubeSize[1], cubeSize[2], classes,
      startX, startY, startZ, 0,
      padBefore[0], padBefore[1], padBefore[2], 0,
    ]).buffer;

  // x outside and z inside in the same order MONAI runs them
  for (const startX of starts[0]) {
    for (const startY of starts[1]) {
      for (const startZ of starts[2]) {
        runKernel(device, CUT, settingsFor(startX, startY, startZ), [volume.buffer, cube], cubeVoxels * channels);

        // the model reads the cube straight from the GPU and leaves its answer there too
        const input = ort.Tensor.fromGpuBuffer(cube as unknown as ort.Tensor.GpuBufferType, {
          dataType: 'float32',
          dims: [1, channels, cubeSize[0], cubeSize[1], cubeSize[2]],
        });
        const outputs = await session.run({ [session.inputNames[0]]: input });
        const output = outputs[session.outputNames[0]];

        // the first cube tells us how many classes the model has
        if (!sums || !counts) {
          classes = output.dims[1];
          sums = createBuffer(device, volumeVoxels * classes * 4);
          counts = createBuffer(device, volumeVoxels * 4);
        }

        runKernel(device, ADD, settingsFor(startX, startY, startZ), [output.gpuBuffer as unknown as GPUBuffer, sums, counts], cubeVoxels);
        output.dispose();
      }
    }
  }

  runKernel(device, AVERAGE, new Uint32Array([volumeVoxels, classes]).buffer, [sums!, counts!], volumeVoxels * classes);
  cube.destroy();
  counts!.destroy();
  return { header: { ...volume.header, channels: classes }, buffer: sums! };
}
