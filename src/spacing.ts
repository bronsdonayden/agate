// spacing.ts
// Resizes the voxels to the size the model was trained on like MONAI Spacing
// volume = spacing(device, volume, [1.5, 1.5, 2], 'bilinear')

import { resample, type Mode } from './resample.js';
import type { Volume } from './volume.js';

export function spacing(device: GPUDevice, volume: Volume, pixdim: [number, number, number], mode: Mode): Volume {
  const { shape, affine } = volume.header;
  const newShape: [number, number, number] = [0, 0, 0];
  const newAffine = new Float64Array(affine);

  for (let axis = 0; axis < 3; axis++) {
    // the length of each affine column is the voxel size along that axis
    const oldSize = Math.hypot(affine[axis], affine[4 + axis], affine[8 + axis]);
    // keep the direction and swap in the new size
    for (let row = 0; row < 3; row++) newAffine[row * 4 + axis] = (affine[row * 4 + axis] / oldSize) * pixdim[axis];
    // how many new voxels cover the same length using the MONAI rounding
    newShape[axis] = roundHalfEven(((shape[axis] - 1) * oldSize) / pixdim[axis] + 1);
  }

  return resample(device, volume, { shape: newShape, affine: newAffine }, mode);
}

// numpy round where halves go to the even number
function roundHalfEven(value: number): number {
  const below = Math.floor(value);
  const fraction = value - below;
  if (fraction > 0.5) return below + 1;
  if (fraction < 0.5) return below;
  return below % 2 === 0 ? below : below + 1;
}
