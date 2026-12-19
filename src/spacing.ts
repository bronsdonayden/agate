// spacing.ts
// Resizes the voxels to the size the model was trained on like MONAI Spacing
// volume = spacing(device, volume, [1.5, 1.5, 2], 'bilinear')

import { column, dot, voxelSize, type Matrix } from './affine.js';
import { resample, type Grid, type Mode } from './resample.js';
import type { Volume } from './volume.js';

// MONAI makes the axes exactly perpendicular before it scales them
// each axis keeps its direction minus any lean toward the axes before it
function perpendicular(axes: number[][]): number[][] {
  const result: number[][] = [];
  for (const axis of axes) {
    let straight = [...axis];
    for (const done of result) {
      const lean = dot(straight, done);
      straight = straight.map((value, n) => value - lean * done[n]);
    }
    const length = Math.hypot(...straight);
    result.push(straight.map((value) => value / length));
  }
  return result;
}

// numpy round where halves go to the even number
function roundHalfEven(value: number): number {
  const below = Math.floor(value);
  const fraction = value - below;
  if (fraction > 0.5) return below + 1;
  if (fraction < 0.5) return below;
  return below % 2 === 0 ? below : below + 1;
}

// the new grid worked out the same way as MONAI compute_shape_offset
export function spacingGrid(shape: [number, number, number], affine: Matrix, pixdim: number[]): Grid {
  const axes = [0, 1, 2].map((n) => column(affine, n));
  const origin = column(affine, 3);
  const straight = perpendicular(axes);

  // a voxel position in the scan to a world position in mm
  const world = (voxel: number[]) => origin.map((start, row) => start + axes[0][row] * voxel[0] + axes[1][row] * voxel[1] + axes[2][row] * voxel[2]);
  // a voxel position in the scan to a position on the new grid
  const onNewGrid = (voxel: number[]) => straight.map((axis, n) => dot(axis, world(voxel)) / pixdim[n]);

  // the 8 corner voxels of the scan in the order MONAI goes through them
  const corners: number[][] = [];
  for (const x of [0, shape[0] - 1]) for (const y of [0, shape[1] - 1]) for (const z of [0, shape[2] - 1]) corners.push([x, y, z]);
  const landed = corners.map(onNewGrid);

  // the new grid is just long enough to cover every corner
  const newShape = [0, 1, 2].map((n) => {
    const values = landed.map((point) => point[n]);
    return roundHalfEven(Math.max(...values) - Math.min(...values) + 1);
  }) as [number, number, number];

  // start at the corner that is smallest along every new axis
  // a slightly skewed scan has no such corner so MONAI centers the new grid on the scan instead
  const first = landed.findIndex((point) => landed.every((other) => [0, 1, 2].every((n) => other[n] - point[n] >= -1e-8)));
  const half = [0, 1, 2].map((n) => (pixdim[n] * newShape[n]) / 2);
  const centered = world(shape.map((size) => size / 2)).map((value, row) => value - dot([straight[0][row], straight[1][row], straight[2][row]], half));
  const start = first >= 0 ? world(corners[first]) : centered;

  // keep each axis direction and swap in the new voxel size
  const newAffine = new Float64Array(affine);
  for (let n = 0; n < 3; n++) {
    const size = voxelSize(affine, n);
    for (let row = 0; row < 3; row++) newAffine[row * 4 + n] = (axes[n][row] / size) * pixdim[n];
  }
  for (let row = 0; row < 3; row++) newAffine[row * 4 + 3] = start[row];
  return { shape: newShape, affine: newAffine };
}

export function spacing(device: GPUDevice, volume: Volume, pixdim: [number, number, number], mode: Mode): Volume {
  return resample(device, volume, spacingGrid(volume.header.shape, volume.header.affine, pixdim), mode);
}
