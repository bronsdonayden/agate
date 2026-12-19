// minMax.ts
// Stretches a volume so its smallest value becomes min and its largest becomes max like MONAI ScaleIntensity
// volume = await minMax(device, volume, 0, 1)
// MRI has no fixed brightness scale so models often train on scans stretched this way

import { createBuffer, runKernel } from './gpu.js';
import { reduce } from './reduce.js';
import type { Volume } from './volume.js';

const WGSL = /* wgsl */ `
struct Settings { smallest: f32, largest: f32, min: f32, max: f32, count: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;

// same order as MONAI so the numbers match
fn apply(index: u32) {
  if (index >= settings.count) { return; }
  // a volume with one value everywhere gets multiplied by min like MONAI does
  if (settings.smallest == settings.largest) {
    result[index] = source[index] * settings.min;
    return;
  }
  let stretched = (source[index] - settings.smallest) / (settings.largest - settings.smallest);
  result[index] = stretched * (settings.max - settings.min) + settings.min;
}
`;

export async function minMax(device: GPUDevice, volume: Volume, min: number, max: number): Promise<Volume> {
  const totals = await reduce(device, volume, 0);
  const settings = new DataView(new ArrayBuffer(20));
  settings.setFloat32(0, totals.min, true);
  settings.setFloat32(4, totals.max, true);
  settings.setFloat32(8, min, true);
  settings.setFloat32(12, max, true);
  settings.setUint32(16, totals.count, true);

  const result = createBuffer(device, totals.count * 4);
  runKernel(device, WGSL, settings.buffer, [volume.buffer, result], totals.count);
  return { header: volume.header, buffer: result };
}
