// nifti.ts
// Reads a NIfTI file into memory
// const scan = await loadNifti(await file.arrayBuffer())
// only files with an sform are supported for now which covers the MSD spleen scans

import * as nifti from 'nifti-reader-js';
import type { HostVolume } from './volume.js';

// the typed array that matches each NIfTI datatype code
const TYPES: Record<number, new (buffer: ArrayBuffer) => ArrayLike<number>> = {
  2: Uint8Array,
  4: Int16Array,
  8: Int32Array,
  16: Float32Array,
  64: Float64Array,
  256: Int8Array,
  512: Uint16Array,
  768: Uint32Array,
};

// a .nii.gz starts with the two gzip bytes 1f 8b
function isGzip(bytes: ArrayBuffer): boolean {
  const start = new Uint8Array(bytes, 0, 2);
  return start[0] === 0x1f && start[1] === 0x8b;
}

// the browser can unzip gzip by itself
async function gunzip(bytes: ArrayBuffer): Promise<ArrayBuffer> {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).arrayBuffer();
}

export async function loadNifti(file: ArrayBuffer): Promise<HostVolume> {
  const bytes = isGzip(file) ? await gunzip(file) : file;
  if (!nifti.isNIFTI(bytes)) throw new Error('not a NIfTI file');
  const header = nifti.readHeader(bytes);
  if (!header) throw new Error('could not read the NIfTI header');
  if (header.sform_code < 1) throw new Error('only NIfTI files with an sform are supported for now');
  if (!header.littleEndian) throw new Error('big endian NIfTI files are not supported');
  if (header.dims[0] > 3 && header.dims[4] > 1) throw new Error('only 3D volumes are supported');

  const Type = TYPES[header.datatypeCode];
  if (!Type) throw new Error(`NIfTI datatype ${header.datatypeCode} is not supported`);
  // float32 voxels are used as they are and every other type gets converted
  const image = nifti.readImage(header, bytes);
  const data = Type === Float32Array ? new Float32Array(image) : new Float32Array(new Type(image));

  // some files store values that need a slope and intercept to become real CT numbers
  // a slope of 0 means no scaling and a slope of 1 with no intercept would change nothing
  const slope = header.scl_slope;
  const intercept = Number.isFinite(header.scl_inter) ? header.scl_inter : 0;
  if (Number.isFinite(slope) && slope !== 0 && (slope !== 1 || intercept !== 0)) {
    for (let n = 0; n < data.length; n++) data[n] = data[n] * slope + intercept;
  }

  // the sform is the top three rows of the affine
  const affine = new Float64Array(16);
  for (let row = 0; row < 3; row++) {
    for (let column = 0; column < 4; column++) affine[row * 4 + column] = header.affine[row][column];
  }
  affine[15] = 1;

  const shape: [number, number, number] = [header.dims[1], header.dims[2], header.dims[3]];
  return { header: { shape, channels: 1, affine }, data };
}
