// volume.ts
// What a volume looks like
// every step takes a Volume and gives back a new Volume

export interface Header {
  // number of voxels along x y and z
  shape: [number, number, number];
  // 1 for a scan and one per class for model output
  channels: number;
  // 4x4 matrix from voxel position to world position in mm stored row by row
  affine: Float64Array;
}

// voxels live on the GPU as float32 with x fastest then y then z then channel like NIfTI
export interface Volume {
  header: Header;
  buffer: GPUBuffer;
}

// the same thing in normal memory before upload and after readback
export interface HostVolume {
  header: Header;
  data: Float32Array<ArrayBuffer>;
}

export function voxelCount(header: Header): number {
  return header.shape[0] * header.shape[1] * header.shape[2];
}
