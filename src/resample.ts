// resample.ts
// Moves a volume onto a new grid of voxels
// volume = resample(device, volume, scan.header, 'bilinear')
// orient and spacing use it and the last step uses it to go back onto the scan

import { get, invert, multiply, type Matrix } from './affine.js';
import { createBuffer, runKernel } from './gpu.js';
import type { Volume } from './volume.js';

export type Mode = 'bilinear' | 'nearest';

export interface Grid {
  shape: [number, number, number];
  affine: Matrix;
}

const WGSL = /* wgsl */ `
struct Settings {
  inputX: u32, inputY: u32, inputZ: u32, channels: u32,
  outputX: u32, outputY: u32, outputZ: u32, nearest: u32,
  axisForX: u32, axisForY: u32, axisForZ: u32, unused: u32,
}
@group(0) @binding(0) var<uniform> settings: Settings;
@group(0) @binding(1) var<storage, read> source: array<f32>;
@group(0) @binding(2) var<storage, read> positions: array<f32>;
@group(0) @binding(3) var<storage, read_write> result: array<f32>;

fn readVoxel(x: u32, y: u32, z: u32, channel: u32) -> f32 {
  return source[x + settings.inputX * (y + settings.inputY * (z + settings.inputZ * channel))];
}

fn apply(index: u32) {
  let outputCount = settings.outputX * settings.outputY * settings.outputZ;
  if (index >= outputCount) { return; }
  let x = index % settings.outputX;
  let y = (index / settings.outputX) % settings.outputY;
  let z = index / (settings.outputX * settings.outputY);

  // where this voxel lands in the input
  var position = vec3f(0.0);
  position[settings.axisForX] = positions[x];
  position[settings.axisForY] = positions[settings.outputX + y];
  position[settings.axisForZ] = positions[settings.outputX + settings.outputY + z];

  // stay inside the input like MONAI border padding
  let last = vec3u(settings.inputX - 1u, settings.inputY - 1u, settings.inputZ - 1u);
  position = clamp(position, vec3f(0.0), vec3f(last));

  if (settings.nearest == 1u) {
    let closest = vec3u(round(position));
    for (var channel = 0u; channel < settings.channels; channel++) {
      result[index + outputCount * channel] = readVoxel(closest.x, closest.y, closest.z, channel);
    }
    return;
  }

  // blend the 8 voxels around the position in the same order PyTorch does
  let low = floor(position);
  let lowIndex = vec3u(low);
  let highIndex = min(lowIndex + 1u, last);
  let weightLow = (low + 1.0) - position;
  let weightHigh = position - low;
  for (var channel = 0u; channel < settings.channels; channel++) {
    var value = readVoxel(lowIndex.x, lowIndex.y, lowIndex.z, channel) * (weightLow.z * weightLow.y * weightLow.x);
    value += readVoxel(lowIndex.x, lowIndex.y, highIndex.z, channel) * (weightHigh.z * weightLow.y * weightLow.x);
    value += readVoxel(lowIndex.x, highIndex.y, lowIndex.z, channel) * (weightLow.z * weightHigh.y * weightLow.x);
    value += readVoxel(lowIndex.x, highIndex.y, highIndex.z, channel) * (weightHigh.z * weightHigh.y * weightLow.x);
    value += readVoxel(highIndex.x, lowIndex.y, lowIndex.z, channel) * (weightLow.z * weightLow.y * weightHigh.x);
    value += readVoxel(highIndex.x, lowIndex.y, highIndex.z, channel) * (weightHigh.z * weightLow.y * weightHigh.x);
    value += readVoxel(highIndex.x, highIndex.y, lowIndex.z, channel) * (weightLow.z * weightHigh.y * weightHigh.x);
    value += readVoxel(highIndex.x, highIndex.y, highIndex.z, channel) * (weightHigh.z * weightHigh.y * weightHigh.x);
    result[index + outputCount * channel] = value;
  }
}
`;

export function resample(device: GPUDevice, volume: Volume, grid: Grid, mode: Mode): Volume {
  // takes an output voxel position to an input voxel position
  const outputToInput = multiply(invert(volume.header.affine), grid.affine);
  const outputShape = grid.shape;
  const axisFor = [0, 0, 0];

  // one list of input positions per output axis worked out in float64 here so the GPU only blends
  const positions = new Float32Array(outputShape[0] + outputShape[1] + outputShape[2]);
  let start = 0;
  for (let outputAxis = 0; outputAxis < 3; outputAxis++) {
    let inputAxis = 0;
    for (let row = 1; row < 3; row++) {
      if (Math.abs(get(outputToInput, row, outputAxis)) > Math.abs(get(outputToInput, inputAxis, outputAxis))) inputAxis = row;
    }
    const step = get(outputToInput, inputAxis, outputAxis);
    for (let row = 0; row < 3; row++) {
      if (row !== inputAxis && Math.abs(get(outputToInput, row, outputAxis)) > 1e-6 * Math.abs(step)) {
        throw new Error('resample only handles grids whose axes line up');
      }
    }
    axisFor[outputAxis] = inputAxis;
    const offset = get(outputToInput, inputAxis, 3);
    for (let n = 0; n < outputShape[outputAxis]; n++) positions[start + n] = step * n + offset;
    start += outputShape[outputAxis];
  }

  const channels = volume.header.channels;
  const [inputX, inputY, inputZ] = volume.header.shape;
  const [outputX, outputY, outputZ] = outputShape;
  const settings = new Uint32Array([
    inputX, inputY, inputZ, channels,
    outputX, outputY, outputZ, mode === 'nearest' ? 1 : 0,
    axisFor[0], axisFor[1], axisFor[2], 0,
  ]);

  const positionBuffer = createBuffer(device, positions.byteLength);
  device.queue.writeBuffer(positionBuffer, 0, positions);
  const outputCount = outputX * outputY * outputZ;
  const result = createBuffer(device, outputCount * channels * 4);
  runKernel(device, WGSL, settings.buffer, [volume.buffer, positionBuffer, result], outputCount);
  positionBuffer.destroy();

  return {
    header: { shape: [outputX, outputY, outputZ], channels, affine: new Float64Array(grid.affine) },
    buffer: result,
  };
}
