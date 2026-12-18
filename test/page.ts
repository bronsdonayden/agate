// page.ts
// Runs the spleen contract on every scan the test server lists and sends each mask back
// test/agate_masks.mjs builds and opens this page so you never call it yourself

import * as ort from 'onnxruntime-web/webgpu';
import { runContract, type Contract } from '../src/contract.js';
import { readback } from '../src/gpu.js';
import { loadNifti } from '../src/nifti.js';
import { toNifti } from '../examples/niivue/toNifti.js';

const CONTRACT = '/models/spleen_ct/contract.json';
const status = document.getElementById('status')!;

try {
  ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
  const contract: Contract = await (await fetch(CONTRACT)).json();
  const model = new URL(contract.model, new URL(CONTRACT, location.href)).href;
  const session = await ort.InferenceSession.create(model, {
    executionProviders: ['webgpu'],
    preferredOutputLocation: 'gpu-buffer',
  });
  const device = (await ort.env.webgpu.device) as unknown as GPUDevice;

  const names: string[] = await (await fetch('/list')).json();
  for (const name of names) {
    status.textContent = `segmenting ${name}`;
    const scan = await loadNifti(await (await fetch(`/data/scans/${name}`)).arrayBuffer());
    const volume = await runContract(device, session, contract, scan);
    const mask = await readback(device, volume);
    volume.buffer.destroy();
    await fetch(`/save/${name}`, { method: 'PUT', body: toNifti(mask) });
  }
  status.textContent = 'done';
  await fetch('/done', { method: 'POST', body: '' });
} catch (error) {
  status.textContent = String(error);
  await fetch('/done', { method: 'POST', body: String(error) });
}
