// main.ts
// Pick a scan and agate segments the spleen in one call then NiiVue draws the mask on top in red
// uses segment and toNifti from src and the spleen contract in models/spleen_ct

import NiiVue from '@niivue/niivue';
import { segment, toNifti } from '../../src/index.js';

const CONTRACT = '../../models/spleen_ct/contract.json';
const picker = document.getElementById('scan') as HTMLInputElement;
const status = document.getElementById('status')!;
const download = document.getElementById('download') as HTMLAnchorElement;

const viewer = new NiiVue({ backend: 'webgpu' });
await viewer.attachToCanvas(document.getElementById('viewer') as HTMLCanvasElement);
status.textContent = 'pick a scan';

picker.onchange = async () => {
  const file = picker.files![0];
  status.textContent = 'segmenting';
  const started = performance.now();

  // the first scan also loads the model so it takes a bit longer
  const mask = await segment(CONTRACT, file);

  const seconds = (performance.now() - started) / 1000;
  status.textContent = `done in ${seconds.toFixed(1)} s`;

  const maskFile = new File([toNifti(mask)], 'mask.nii');
  // lets you save the mask to open it somewhere else
  download.href = URL.createObjectURL(maskFile);
  download.hidden = false;
  await viewer.loadVolumes([
    { url: file, name: file.name },
    { url: maskFile, name: maskFile.name, colormap: 'red', opacity: 0.5 },
  ]);
};
