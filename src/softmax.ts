// softmax.ts
// Turns the model scores at each voxel into probabilities that add up to 1
// volume = softmax(device, volume)

import { createBuffer, runKernel } from './gpu.js';
import { voxelCount, type Volume } from './volume.js';

const WGSL = /* wgsl */ `
struct Settings { voxelCount: u32, classes: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;

fn score(voxel: u32, c: u32) -> f32 {
  return source[voxel + settings.voxelCount * c];
}

fn apply(voxel: u32) {
  if (voxel >= settings.voxelCount) { return; }
  // subtract the largest score first like PyTorch so exp never overflows
  var largest = score(voxel, 0u);
  for (var c = 1u; c < settings.classes; c++) { largest = max(largest, score(voxel, c)); }
  var total = 0.0;
  for (var c = 0u; c < settings.classes; c++) { total += exp(score(voxel, c) - largest); }
  for (var c = 0u; c < settings.classes; c++) {
    result[voxel + settings.voxelCount * c] = exp(score(voxel, c) - largest) / total;
  }
}
`;

export function softmax(device: GPUDevice, volume: Volume): Volume {
  const voxels = voxelCount(volume.header);
  const classes = volume.header.channels;
  const result = createBuffer(device, voxels * classes * 4);
  runKernel(device, WGSL, new Uint32Array([voxels, classes]).buffer, [volume.buffer, result], voxels);
  return { header: volume.header, buffer: result };
}
