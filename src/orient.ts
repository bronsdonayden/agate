// orient.ts
// Flips and reorders the axes so the volume faces the way the model expects like MONAI Orientation
// volume = orient(device, volume, 'RAS')
// it only copies voxels into a new order so no value changes

import { get, multiply, type Matrix } from './affine.js';
import { resample } from './resample.js';
import type { Volume } from './volume.js';

// the world axis and direction for each letter
const LETTERS: Record<string, { axis: number; sign: number }> = {
  R: { axis: 0, sign: 1 },
  L: { axis: 0, sign: -1 },
  A: { axis: 1, sign: 1 },
  P: { axis: 1, sign: -1 },
  S: { axis: 2, sign: 1 },
  I: { axis: 2, sign: -1 },
};

// which world axis each voxel axis points along like nibabel io_orientation
function voxelDirections(affine: Matrix): { axis: number; sign: number }[] {
  const taken = [false, false, false];
  return [0, 1, 2].map((column) => {
    const direction = [0, 1, 2].map((row) => get(affine, row, column));
    let best = -1;
    for (let row = 0; row < 3; row++) {
      if (!taken[row] && (best < 0 || Math.abs(direction[row]) > Math.abs(direction[best]))) best = row;
    }
    taken[best] = true;
    return { axis: best, sign: direction[best] < 0 ? -1 : 1 };
  });
}

export function orient(device: GPUDevice, volume: Volume, axcodes: string): Volume {
  const directions = voxelDirections(volume.header.affine);
  // takes an output voxel position to an input voxel position
  const outputToInput = new Float64Array(16);
  outputToInput[15] = 1;
  const shape: [number, number, number] = [0, 0, 0];

  for (let outputAxis = 0; outputAxis < 3; outputAxis++) {
    const wanted = LETTERS[axcodes[outputAxis]];
    const inputAxis = directions.findIndex((direction) => direction.axis === wanted.axis);
    const flip = directions[inputAxis].sign !== wanted.sign;
    const size = volume.header.shape[inputAxis];
    shape[outputAxis] = size;
    outputToInput[inputAxis * 4 + outputAxis] = flip ? -1 : 1;
    outputToInput[inputAxis * 4 + 3] = flip ? size - 1 : 0;
  }

  const affine = multiply(volume.header.affine, outputToInput);
  return resample(device, volume, { shape, affine }, 'nearest');
}
