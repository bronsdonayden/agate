// main.ts
// Shows a sample spleen CT in NiiVue and the segment button runs agate on it then draws the mask on top in red
// pick your own scan to show and segment that instead
// the dropdown picks which engine runs the model so you can compare their times
// uses segment and toNifti from src and the spleen contract in models/spleen_ct
// spleen_3.nii.gz is from the Medical Segmentation Decathlon (Task09_Spleen, CC-BY-SA 4.0)

import NiiVue from '@niivue/niivue';
import { segment, toNifti } from '../../src/index.js';

const CONTRACT = '../../models/spleen_ct/contract.json';
const SAMPLE = './spleen_3.nii.gz';
const picker = document.getElementById('scan') as HTMLInputElement;
const engine = document.getElementById('engine') as HTMLSelectElement;
const button = document.getElementById('segment') as HTMLButtonElement;
const status = document.getElementById('status')!;
const download = document.getElementById('download') as HTMLAnchorElement;

// anything that goes wrong while the page starts shows up here instead of only in the console
const showError = (error: unknown) => (status.textContent = `something went wrong: ${error}`);
addEventListener('error', (event) => showError(event.error ?? event.message));
addEventListener('unhandledrejection', (event) => showError(event.reason));
if (!navigator.gpu) throw new Error('this browser has no WebGPU, try a recent Chrome or Edge');

const viewer = new NiiVue({ backend: 'webgpu' });
await viewer.attachToCanvas(document.getElementById('viewer') as HTMLCanvasElement);

// the scan being shown which starts as the sample
let scan: File;

async function show(file: File) {
  scan = file;
  download.hidden = true;
  await viewer.loadVolumes([{ url: scan, name: scan.name }]);
  status.textContent = `${scan.name} ready to segment`;
  button.disabled = false;
}

// counts runs so every mask gets its own name and NiiVue never reuses an old one
let runs = 0;

async function run() {
  const chosen = engine.value as 'agate' | 'onnxruntime';
  const name = engine.selectedOptions[0].text;
  button.disabled = true;
  download.hidden = true;

  // take the old mask off first so the new one is clearly the new run
  await viewer.loadVolumes([{ url: scan, name: scan.name }]);
  status.textContent = `segmenting ${scan.name} with ${name}`;

  try {
    const started = performance.now();
    // agate is warmed up when the page opens but the first ONNX Runtime run also loads its model so it takes longer
    const mask = await segment(CONTRACT, scan, { engine: chosen });
    const seconds = (performance.now() - started) / 1000;
    status.textContent = `${name} segmented ${scan.name} in ${seconds.toFixed(1)} s`;

    runs++;
    const maskFile = new File([toNifti(mask)], `mask_${runs}.nii`);
    // lets you save the mask to open it somewhere else
    download.href = URL.createObjectURL(maskFile);
    download.hidden = false;
    await viewer.loadVolumes([
      { url: scan, name: scan.name },
      { url: maskFile, name: maskFile.name, colormap: 'red', opacity: 0.5 },
    ]);
  } catch (error) {
    // show the problem on the page instead of leaving the button stuck
    status.textContent = `${name} failed: ${error}`;
    console.error(error);
  }
  button.disabled = false;
}

picker.onchange = () => show(picker.files![0]);
button.onclick = run;

status.textContent = 'loading the sample scan';
const sample = new File([await (await fetch(SAMPLE)).blob()], 'spleen_3.nii.gz');
await show(sample);

// segment the sample once in the background and throw the mask away
// this downloads the model and builds its GPU shaders so the first click is as fast as the rest
button.disabled = true;
status.textContent = 'getting the agate engine ready';
await segment(CONTRACT, sample, { engine: 'agate' });
status.textContent = `${sample.name} ready to segment`;
button.disabled = false;
