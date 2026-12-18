// page.ts
// Runs the spleen contract on every scan the test server lists and sends each mask back
// test/agate_masks.mjs builds and opens this page so you never call it yourself

import { segment, toNifti } from '../src/index.js';

const CONTRACT = '/models/spleen_ct/contract.json';
const status = document.getElementById('status')!;

try {
  const names: string[] = await (await fetch('/list')).json();
  for (const name of names) {
    status.textContent = `segmenting ${name}`;
    // the same one call a user makes
    const mask = await segment(CONTRACT, await (await fetch(`/data/scans/${name}`)).arrayBuffer());
    await fetch(`/save/${name}`, { method: 'PUT', body: toNifti(mask) });
  }
  status.textContent = 'done';
  await fetch('/done', { method: 'POST', body: '' });
} catch (error) {
  status.textContent = String(error);
  await fetch('/done', { method: 'POST', body: String(error) });
}
