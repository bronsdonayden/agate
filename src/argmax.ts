// argmax.ts
// Picks the most likely class at each voxel which gives the final mask
// volume = argmax(device, volume)

import { createBuffer, runKernel } from './gpu.js';
import { voxelCount, type Volume } from './volume.js';

const WGSL = /* wgsl */ `
struct Settings { voxelCount: u32, classes: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;

fn apply(voxel: u32) {
  if (voxel >= settings.voxelCount) { return; }
  // a tie goes to the lower class like PyTorch
  var bestClass = 0u;
  var bestValue = source[voxel];
  for (var c = 1u; c < settings.classes; c++) {
    let value = source[voxel + settings.voxelCount * c];
    if (value > bestValue) {
      bestValue = value;
      bestClass = c;
    }
  }
  result[voxel] = f32(bestClass);
}
`;

export function argmax(device: GPUDevice, volume: Volume): Volume {
  const voxels = voxelCount(volume.header);
  const result = createBuffer(device, voxels * 4);
  runKernel(device, WGSL, new Uint32Array([voxels, volume.header.channels]).buffer, [volume.buffer, result], voxels);
  return { header: { ...volume.header, channels: 1 }, buffer: result };
}
