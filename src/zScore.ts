// zScore.ts
// Shifts and scales a volume so its mean is 0 and its spread is 1 like MONAI NormalizeIntensity
// volume = await zScore(device, volume)
// every voxel counts including the background and the spread divides by the voxel count not the count minus one

import { createBuffer, runKernel } from './gpu.js';
import { reduce } from './reduce.js';
import { voxelCount, type Volume } from './volume.js';

const WGSL = /* wgsl */ `
struct Settings { mean: f32, spread: f32, count: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;

fn apply(index: u32) {
  if (index >= settings.count) { return; }
  result[index] = (source[index] - settings.mean) / settings.spread;
}
`;

export async function zScore(device: GPUDevice, volume: Volume): Promise<Volume> {
  // MONAI rounds the mean to float32 before it measures the spread around it
  const mean = Math.fround((await reduce(device, volume, 0)).sum / (voxelCount(volume.header) * volume.header.channels));
  const totals = await reduce(device, volume, mean);
  // a flat volume would divide by zero so MONAI divides by 1 instead
  const spread = Math.sqrt(totals.squares / totals.count) || 1;

  const settings = new DataView(new ArrayBuffer(12));
  settings.setFloat32(0, mean, true);
  settings.setFloat32(4, spread, true);
  settings.setUint32(8, totals.count, true);

  const result = createBuffer(device, totals.count * 4);
  runKernel(device, WGSL, settings.buffer, [volume.buffer, result], totals.count);
  return { header: volume.header, buffer: result };
}
