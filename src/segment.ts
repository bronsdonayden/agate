// segment.ts
// Segments a NIfTI scan in one call using a contract.json and the model next to it
// const mask = await segment('/models/spleen_ct/contract.json', file)
// the contract and model load on the first call and get reused after

import * as ort from 'onnxruntime-web/webgpu';
import { runContract, type Contract } from './contract.js';
import { readback } from './gpu.js';
import { loadNifti } from './nifti.js';
import type { HostVolume } from './volume.js';

// ONNX Runtime still loads a small wasm file even on WebGPU so grab it from a CDN unless you set your own
ort.env.wasm.wasmPaths ??= 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';

interface Model {
  contract: Contract;
  session: ort.InferenceSession;
}

// one loaded model per contract
const models = new Map<string, Promise<Model>>();

async function loadModel(contractUrl: string): Promise<Model> {
  const url = new URL(contractUrl, location.href);
  const contract: Contract = await (await fetch(url)).json();
  // the model shares its GPU with our steps and leaves its answer there
  const session = await ort.InferenceSession.create(new URL(contract.model, url).href, {
    executionProviders: ['webgpu'],
    preferredOutputLocation: 'gpu-buffer',
  });
  return { contract, session };
}

export async function segment(contractUrl: string, file: Blob | ArrayBuffer): Promise<HostVolume> {
  if (!models.has(contractUrl)) models.set(contractUrl, loadModel(contractUrl));
  const { contract, session } = await models.get(contractUrl)!;
  const device = (await ort.env.webgpu.device) as unknown as GPUDevice;

  const scan = await loadNifti(file instanceof Blob ? await file.arrayBuffer() : file);
  const volume = await runContract(device, session, contract, scan);
  const mask = await readback(device, volume);
  volume.buffer.destroy();
  return mask;
}
