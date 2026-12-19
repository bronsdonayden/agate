// segment.ts
// Segments a NIfTI scan in one call using a contract.json and the model next to it
// const mask = await segment('/models/spleen_ct/contract.json', file)
// segment(contract, file, { engine: 'agate' }) runs the model on agate's own faster kernels instead of ONNX Runtime
// the contract and model load on the first call and get reused after

import * as ort from 'onnxruntime-web/webgpu';
import { runContract, type Contract, type OnStep } from './contract.js';
import { createEngine, requestDevice } from './engine/engine.js';
import { readback } from './gpu.js';
import { loadNifti } from './nifti.js';
import type { Model } from './slidingWindow.js';
import type { HostVolume } from './volume.js';

// ONNX Runtime still loads a small wasm file even on WebGPU so grab it from a CDN unless you set your own
ort.env.wasm.wasmPaths ??= 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';

export interface Options {
  // onnxruntime is the default and agate is the experimental engine in engine.ts
  engine?: 'onnxruntime' | 'agate';
  // called after every step for timing or saving what each step made
  onStep?: OnStep;
}

interface Loaded {
  contract: Contract;
  model: Model;
  device: GPUDevice;
}

// one loaded model per contract and engine
const loaded = new Map<string, Promise<Loaded>>();

async function load(contractUrl: string, engine: string): Promise<Loaded> {
  const url = new URL(contractUrl, location.href);
  const contract: Contract = await (await fetch(url)).json();
  const modelUrl = new URL(contract.model, url).href;

  if (engine === 'agate') {
    const device = await requestDevice();
    const model = await createEngine(device, await (await fetch(modelUrl)).arrayBuffer());
    return { contract, model, device };
  }

  // the model shares its GPU with our steps and leaves its answer there
  const session = await ort.InferenceSession.create(modelUrl, {
    executionProviders: ['webgpu'],
    preferredOutputLocation: 'gpu-buffer',
  });
  const device = (await ort.env.webgpu.device) as unknown as GPUDevice;
  return { contract, model: session, device };
}

export async function segment(contractUrl: string, file: Blob | ArrayBuffer, options: Options = {}): Promise<HostVolume> {
  const engine = options.engine ?? 'onnxruntime';
  const key = `${engine} ${contractUrl}`;
  if (!loaded.has(key)) loaded.set(key, load(contractUrl, engine));
  const { contract, model, device } = await loaded.get(key)!;

  const scan = await loadNifti(file instanceof Blob ? await file.arrayBuffer() : file);
  const volume = await runContract(device, model, contract, scan, options.onStep);
  const mask = await readback(device, volume);
  volume.buffer.destroy();
  return mask;
}
