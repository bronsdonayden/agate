// scaleIntensity.ts
// Maps a range of CT values onto a new range like MONAI ScaleIntensityRange
// volume = scaleIntensity(device, volume, { aMin: -57, aMax: 164, bMin: 0, bMax: 1, clip: true })

import { createBuffer, runKernel } from './gpu.js';
import { voxelCount, type Volume } from './volume.js';

export interface Range {
  aMin: number;
  aMax: number;
  bMin: number;
  bMax: number;
  clip: boolean;
}

const WGSL = /* wgsl */ `
struct Settings { aMin: f32, aMax: f32, bMin: f32, bMax: f32, clip: u32, count: u32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> result: array<f32>;

// same order as MONAI so the numbers match
fn scale(value: f32) -> f32 {
  var scaled = (value - settings.aMin) / (settings.aMax - settings.aMin);
  scaled = scaled * (settings.bMax - settings.bMin) + settings.bMin;
  if (settings.clip == 1u) { scaled = clamp(scaled, settings.bMin, settings.bMax); }
  return scaled;
}

fn apply(index: u32) {
  if (index >= settings.count) { return; }
  result[index] = scale(source[index]);
}
`;

export function scaleIntensity(device: GPUDevice, volume: Volume, range: Range): Volume {
  const count = voxelCount(volume.header) * volume.header.channels;
  const settings = new DataView(new ArrayBuffer(24));
  settings.setFloat32(0, range.aMin, true);
  settings.setFloat32(4, range.aMax, true);
  settings.setFloat32(8, range.bMin, true);
  settings.setFloat32(12, range.bMax, true);
  settings.setUint32(16, range.clip ? 1 : 0, true);
  settings.setUint32(20, count, true);

  const result = createBuffer(device, count * 4);
  runKernel(device, WGSL, settings.buffer, [volume.buffer, result], count);
  return { header: volume.header, buffer: result };
}
