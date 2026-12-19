// page.ts
// Runs a model's contract on every scan the test server lists and sends each mask back with how long each step took
// test/agate_masks.mjs builds and opens this page so you never call it yourself
// page.html?model=spleen_ct&engine=agate runs the spleen model on agate's own kernels instead of ONNX Runtime
// page.html?model=spleen_ct&scan=spleen_18 runs only that scan and also sends what every step made

import { readback, segment, toNifti, type Options } from '../src/index.js';

const settings = new URLSearchParams(location.search);
const contract = `/models/${settings.get('model')}/contract.json`;
const engine = (settings.get('engine') ?? 'onnxruntime') as Options['engine'];
const only = settings.get('scan');
const status = document.getElementById('status')!;

try {
  // the server sends the path of every scan to segment
  let paths: string[] = await (await fetch('/list')).json();
  if (only) paths = paths.filter((path) => path.endsWith(`/${only}.nii.gz`));
  for (const path of paths) {
    const name = path.split('/').pop()!;
    status.textContent = `segmenting ${name} with ${engine}`;
    const bytes = await (await fetch(path)).arrayBuffer();

    // how long each step took in ms
    // the first step also includes reading the file and the last row is copying the mask off the GPU
    const steps: Record<string, number> = {};
    let number = 0;
    let last = performance.now();
    const options: Options = {
      engine,
      onStep: async (step, volume, device) => {
        // the GPU works in the background so wait for it before reading the clock
        await device.queue.onSubmittedWorkDone();
        number++;
        steps[`${number}_${step.step}`] = performance.now() - last;
        // when one scan is picked also save what every step made
        if (only) await fetch(`/step/${number}_${step.step}.nii`, { method: 'PUT', body: toNifti(await readback(device, volume)) });
        last = performance.now();
      },
    };

    // the same one call a user makes
    const started = performance.now();
    const mask = await segment(contract, bytes, options);
    steps['readback'] = performance.now() - last;
    const ms = Math.round(performance.now() - started);
    await fetch(`/save/${name}?ms=${ms}&steps=${encodeURIComponent(JSON.stringify(steps))}`, { method: 'PUT', body: toNifti(mask) });
  }
  status.textContent = 'done';
  await fetch('/done', { method: 'POST', body: '' });
} catch (error) {
  status.textContent = String(error);
  await fetch('/done', { method: 'POST', body: String(error) });
}
