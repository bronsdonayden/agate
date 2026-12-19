// keepLargest.ts
// Keeps only the biggest connected blob of each label and sets the rest of that label to 0 like MONAI KeepLargestConnectedComponent
// volume = await keepLargest(device, volume, [1, 2])
// voxels touch if they share a face an edge or a corner which is 26 neighbors in 3D

import { readback, upload } from './gpu.js';
import type { Volume } from './volume.js';

// follows parents up to the root of a blob and shortens the path on the way
function rootOf(parent: Int32Array, voxel: number): number {
  while (parent[voxel] !== voxel) {
    parent[voxel] = parent[parent[voxel]];
    voxel = parent[voxel];
  }
  return voxel;
}

// runs on the CPU because finding blobs is a long chain of small steps that GPUs are bad at
export async function keepLargest(device: GPUDevice, volume: Volume, labels: number[]): Promise<Volume> {
  if (volume.header.channels !== 1) throw new Error('keepLargest needs a label map so run argmax first');
  const mask = await readback(device, volume);
  const data = mask.data;
  const [sizeX, sizeY] = volume.header.shape;
  const keep = new Set(labels);

  // most of a scan is background so find the few voxels that matter once and only work on those
  const voxels: number[] = [];
  for (let voxel = 0; voxel < data.length; voxel++) {
    if (data[voxel] !== 0 && keep.has(data[voxel])) voxels.push(voxel);
  }

  // every voxel starts as its own blob and joins the blobs of earlier neighbors with the same label
  const parent = new Int32Array(data.length);
  for (const voxel of voxels) {
    parent[voxel] = voxel;
    const x = voxel % sizeX;
    const y = Math.floor(voxel / sizeX) % sizeY;
    const z = Math.floor(voxel / (sizeX * sizeY));
    // the 13 neighbors that come before this voxel in memory order
    for (let dz = -1; dz <= 0; dz++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dz === 0 && (dy > 0 || (dy === 0 && dx >= 0))) continue;
          if (x + dx < 0 || y + dy < 0 || z + dz < 0 || x + dx >= sizeX || y + dy >= sizeY) continue;
          const neighbor = voxel + dx + sizeX * (dy + sizeY * dz);
          if (data[neighbor] !== data[voxel]) continue;
          // join the two blobs under whichever root comes first
          const mine = rootOf(parent, voxel);
          const theirs = rootOf(parent, neighbor);
          if (mine !== theirs) parent[Math.max(mine, theirs)] = Math.min(mine, theirs);
        }
      }
    }
  }

  // how many voxels each blob has with blobs in the order they first appear
  const blobSize = new Map<number, number>();
  for (const voxel of voxels) {
    const root = rootOf(parent, voxel);
    blobSize.set(root, (blobSize.get(root) ?? 0) + 1);
  }

  // the biggest blob of each label
  const biggest = new Map<number, number>();
  for (const [root, size] of blobSize) {
    const best = biggest.get(data[root]);
    if (best === undefined || size > blobSize.get(best)!) biggest.set(data[root], root);
  }
  // MONAI breaks a tie for the biggest in a way that depends on the machine so agate keeps the first and says so
  for (const [root, size] of blobSize) {
    const best = biggest.get(data[root])!;
    if (root !== best && size === blobSize.get(best)) console.warn(`keepLargest found two biggest blobs of label ${data[root]} and kept the first`);
  }

  for (const voxel of voxels) {
    if (rootOf(parent, voxel) !== biggest.get(data[voxel])) data[voxel] = 0;
  }
  return upload(device, mask);
}
