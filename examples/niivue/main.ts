// main.ts
// every step from the MONAI spleen bundle is called by hand in order on the same GPU volume

import * as ort from 'onnxruntime-web/webgpu';
import NiiVue from '@niivue/niivue';
import { readback, upload } from '../../src/gpu.js';
import { loadNifti } from '../../src/nifti.js';
import { toNifti } from '../../src/toNifti.js';
import { orient } from '../../src/orient.js';
import { spacing } from '../../src/spacing.js';
import { scaleIntensity } from '../../src/scaleIntensity.js';
import { slidingWindow } from '../../src/slidingWindow.js';
import { softmax } from '../../src/softmax.js';
import { resample } from '../../src/resample.js';
import { argmax } from '../../src/argmax.js';

const picker = document.getElementById('scan') as HTMLInputElement;
const status = document.getElementById('status')!;
const download = document.getElementById('download') as HTMLAnchorElement;

// ONNX Runtime still loads a small wasm file even on WebGPU so grab it from a CDN
ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';

// load the model and borrow its GPU so the model and our steps share one device
const session = await ort.InferenceSession.create('../../models/spleen_ct/model.onnx', {
  executionProviders: ['webgpu'],
  preferredOutputLocation: 'gpu-buffer',
});
const device = (await ort.env.webgpu.device) as unknown as GPUDevice;

const viewer = new NiiVue({ backend: 'webgpu' });
await viewer.attachToCanvas(document.getElementById('viewer') as HTMLCanvasElement);
status.textContent = 'pick a scan';

picker.onchange = async () => {
  const file = picker.files![0];
  status.textContent = 'segmenting';
  const started = performance.now();

  const scan = await loadNifti(await file.arrayBuffer());
  let volume = upload(device, scan);
  volume = orient(device, volume, 'RAS');
  volume = spacing(device, volume, [1.5, 1.5, 2], 'bilinear');
  volume = scaleIntensity(device, volume, { aMin: -57, aMax: 164, bMin: 0, bMax: 1, clip: true });
  volume = await slidingWindow(device, volume, session, [96, 96, 96], 0.5);
  volume = softmax(device, volume);
  volume = resample(device, volume, scan.header, 'bilinear');
  volume = argmax(device, volume);
  const mask = await readback(device, volume);

  const seconds = (performance.now() - started) / 1000;
  status.textContent = `done in ${seconds.toFixed(1)} s`;

  const maskFile = new File([toNifti(mask)], 'mask.nii');
  // lets you save the mask to check it with compare.py
  download.href = URL.createObjectURL(maskFile);
  download.hidden = false;
  await viewer.loadVolumes([
    { url: file, name: file.name },
    { url: maskFile, name: maskFile.name, colormap: 'red', opacity: 0.5 },
  ]);
};
