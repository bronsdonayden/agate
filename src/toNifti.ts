// toNifti.ts
// Writes a volume as a plain NIfTI file so NiiVue or Python can open it
// const file = new File([toNifti(mask)], 'mask.nii')

import type { HostVolume } from './volume.js';

export function toNifti(volume: HostVolume): ArrayBuffer {
  const { shape, channels, affine } = volume.header;
  // a NIfTI file is a 348 byte header then 4 empty bytes then the voxels
  const file = new ArrayBuffer(352 + volume.data.byteLength);
  const view = new DataView(file);

  // header size
  view.setInt32(0, 348, true);
  // number of dimensions then the size of each
  const dims = [channels > 1 ? 4 : 3, shape[0], shape[1], shape[2], channels, 1, 1, 1];
  dims.forEach((size, n) => view.setInt16(40 + n * 2, size, true));
  // datatype float32 and bits per voxel
  view.setInt16(70, 16, true);
  view.setInt16(72, 32, true);
  // voxel size along each axis is the length of that affine column
  view.setFloat32(76, 1, true);
  for (let axis = 0; axis < 3; axis++) {
    view.setFloat32(80 + axis * 4, Math.hypot(affine[axis], affine[4 + axis], affine[8 + axis]), true);
  }
  // where the voxels start and a slope of 1
  view.setFloat32(108, 352, true);
  view.setFloat32(112, 1, true);
  // units are mm
  view.setUint8(123, 2);
  // the sform holds the top three rows of the affine
  view.setInt16(254, 1, true);
  for (let n = 0; n < 12; n++) view.setFloat32(280 + n * 4, affine[n], true);
  // the n+1 signature
  [110, 43, 49, 0].forEach((code, n) => view.setUint8(344 + n, code));

  new Float32Array(file, 352).set(volume.data);
  return file;
}
