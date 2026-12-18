// main.ts
// The same spleen segmentation as segment does but every step is called by hand in order on the same GPU volume
// shows what agate does underneath and how to use the steps without a contract

import * as ort from 'onnxruntime-web/webgpu';
import { argmax, loadNifti, orient, readback, resample, scaleIntensity, slidingWindow, softmax, spacing, upload, type Volume } from '../../src/index.js';

const picker = document.getElementById('scan') as HTMLInputElement;
const status = document.getElementById('status')!;

// ONNX Runtime still loads a small wasm file even on WebGPU so grab it from a CDN
ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';

// load the model and borrow its GPU so the model and our steps share one device
const session = await ort.InferenceSession.create('../../models/spleen_ct/model.onnx', {
  executionProviders: ['webgpu'],
  preferredOutputLocation: 'gpu-buffer',
});
const device = (await ort.env.webgpu.device) as unknown as GPUDevice;
status.textContent = 'pick a scan';

picker.onchange = async () => {
  status.textContent = 'segmenting';
  const started = performance.now();
  const scan = await loadNifti(await picker.files![0].arrayBuffer());

  // every step makes a new volume so free the old one each time
  let volume = upload(device, scan);
  const next = (newer: Volume) => {
    volume.buffer.destroy();
    volume = newer;
  };
  next(orient(device, volume, 'RAS'));
  next(spacing(device, volume, [1.5, 1.5, 2], 'bilinear'));
  next(scaleIntensity(device, volume, { aMin: -57, aMax: 164, bMin: 0, bMax: 1, clip: true }));
  next(await slidingWindow(device, volume, session, [96, 96, 96], 0.5));
  next(softmax(device, volume));
  next(resample(device, volume, scan.header, 'bilinear'));
  next(argmax(device, volume));
  const mask = await readback(device, volume);
  volume.buffer.destroy();

  // every voxel labeled 1 is spleen and each voxel's size along an axis is the length of that affine column
  const affine = mask.header.affine;
  const voxelSize = [0, 1, 2].map((axis) => Math.hypot(affine[axis], affine[4 + axis], affine[8 + axis]));
  const spleenVoxels = mask.data.filter((label) => label === 1).length;
  const milliliters = (spleenVoxels * voxelSize[0] * voxelSize[1] * voxelSize[2]) / 1000;
  const seconds = (performance.now() - started) / 1000;
  status.textContent = `spleen is ${milliliters.toFixed(1)} mL and took ${seconds.toFixed(1)} s`;
};
