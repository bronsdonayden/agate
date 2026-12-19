// reduce.ts
// Adds up a whole volume on the GPU for steps that need its smallest and largest value or its mean and spread
// const totals = await reduce(device, volume, 0)
// the GPU sums small chunks and the CPU adds the chunks up in float64 so the totals stay accurate

import { createBuffer, readback, runKernel } from './gpu.js';
import { voxelCount, type Volume } from './volume.js';

export interface Totals {
  count: number;
  min: number;
  max: number;
  sum: number;
  // sum of (value - center) squared
  squares: number;
}

const CHUNK = 256;

const WGSL = /* wgsl */ `
struct Settings { count: u32, center: f32 }
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read_write> chunks: array<f32>;

fn apply(chunk: u32) {
  let start = chunk * ${CHUNK}u;
  if (start >= settings.count) { return; }
  let end = min(start + ${CHUNK}u, settings.count);
  var low = source[start];
  var high = low;
  var sum = 0.0;
  var squares = 0.0;
  for (var index = start; index < end; index++) {
    let value = source[index];
    low = min(low, value);
    high = max(high, value);
    sum += value;
    let away = value - settings.center;
    squares += away * away;
  }
  chunks[chunk * 4u] = low;
  chunks[chunk * 4u + 1u] = high;
  chunks[chunk * 4u + 2u] = sum;
  chunks[chunk * 4u + 3u] = squares;
}
`;

// every channel counts together like MONAI does by default
export async function reduce(device: GPUDevice, volume: Volume, center: number): Promise<Totals> {
  const count = voxelCount(volume.header) * volume.header.channels;
  const chunkCount = Math.ceil(count / CHUNK);
  const settings = new DataView(new ArrayBuffer(8));
  settings.setUint32(0, count, true);
  settings.setFloat32(4, center, true);

  const chunks = createBuffer(device, chunkCount * 16);
  runKernel(device, WGSL, settings.buffer, [volume.buffer, chunks], chunkCount);
  const data = (await readback(device, { header: volume.header, buffer: chunks })).data;
  chunks.destroy();

  const totals: Totals = { count, min: Infinity, max: -Infinity, sum: 0, squares: 0 };
  for (let chunk = 0; chunk < chunkCount; chunk++) {
    totals.min = Math.min(totals.min, data[chunk * 4]);
    totals.max = Math.max(totals.max, data[chunk * 4 + 1]);
    totals.sum += data[chunk * 4 + 2];
    totals.squares += data[chunk * 4 + 3];
  }
  return totals;
}
