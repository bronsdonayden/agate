// main.ts
// Shows a sample spleen CT in NiiVue and the segment button runs agate on it then draws the mask on top in red
// pick your own scan to show and segment that instead
// the dropdown picks which engine runs the model and a table under the viewer shows how long every step took on each
// the copy button puts the GPU, browser and timings on the clipboard so anyone can send them back
// uses segment and toNifti from src and the spleen contract in models/spleen_ct
// spleen_3.nii.gz is from the Medical Segmentation Decathlon (Task09_Spleen, CC-BY-SA 4.0)

import NiiVue from '@niivue/niivue';
import { segment, toNifti, type Options } from '../../src/index.js';

const CONTRACT = '../../models/spleen_ct/contract.json';
const SAMPLE = './spleen_3.nii.gz';
const picker = document.getElementById('scan') as HTMLInputElement;
const engine = document.getElementById('engine') as HTMLSelectElement;
const button = document.getElementById('segment') as HTMLButtonElement;
const status = document.getElementById('status')!;
const download = document.getElementById('download') as HTMLAnchorElement;
const gpuLine = document.getElementById('gpu')!;
const table = document.getElementById('timings') as HTMLTableElement;
const copy = document.getElementById('copy') as HTMLButtonElement;

// anything that goes wrong while the page starts shows up here instead of only in the console
const showError = (error: unknown) => (status.textContent = `something went wrong: ${error}`);
addEventListener('error', (event) => showError(event.error ?? event.message));
addEventListener('unhandledrejection', (event) => showError(event.reason));
if (!navigator.gpu) throw new Error('this browser has no WebGPU, try a recent Chrome or Edge');

// the name of the GPU the browser picked so timings from different machines can be told apart
const info = (await navigator.gpu.requestAdapter())?.info;
const gpu = info ? [info.vendor, info.architecture, info.description].filter(Boolean).join(' ') : 'unknown GPU';
gpuLine.textContent = `GPU: ${gpu}`;

const viewer = new NiiVue({ backend: 'webgpu' });
await viewer.attachToCanvas(document.getElementById('viewer') as HTMLCanvasElement);

// the scan being shown which starts as the sample
let scan: File;

// the last run's ms per step for each engine, keyed by the engine's name in the dropdown
const timings: Record<string, Record<string, number>> = {};

async function show(file: File) {
  scan = file;
  download.hidden = true;
  await viewer.loadVolumes([{ url: scan, name: scan.name }]);
  status.textContent = `${scan.name} ready to segment`;
  button.disabled = false;
}

// one row per step and one column per engine with a total at the bottom
function showTimings() {
  const engines = Object.keys(timings);
  const steps = [...new Set(engines.flatMap((name) => Object.keys(timings[name])))];
  const cell = (ms: number | undefined) => (ms === undefined ? '' : `${Math.round(ms)} ms`);
  const total = (name: string) => Object.values(timings[name]).reduce((sum, ms) => sum + ms, 0);
  table.innerHTML =
    `<tr><th>step</th>${engines.map((name) => `<th>${name}</th>`).join('')}</tr>` +
    steps.map((step) => `<tr><td>${step}</td>${engines.map((name) => `<td>${cell(timings[name][step])}</td>`).join('')}</tr>`).join('') +
    `<tr><th>total</th>${engines.map((name) => `<th>${cell(total(name))}</th>`).join('')}</tr>`;
  copy.hidden = false;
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
    // how long each step took in ms, the same way the tests time them
    // the first step also includes reading the file, and loading the model on an engine's first run
    const steps: Record<string, number> = {};
    let number = 0;
    let last = performance.now();
    const options: Options = {
      engine: chosen,
      onStep: async (step, _volume, device) => {
        // the GPU works in the background so wait for it before reading the clock
        await device.queue.onSubmittedWorkDone();
        number++;
        steps[`${number}_${step.step}`] = performance.now() - last;
        last = performance.now();
      },
    };

    // agate is warmed up when the page opens but the first ONNX Runtime run also loads its model so it takes longer
    const started = performance.now();
    const mask = await segment(CONTRACT, scan, options);
    steps['readback'] = performance.now() - last;
    const seconds = (performance.now() - started) / 1000;
    status.textContent = `${name} segmented ${scan.name} in ${seconds.toFixed(1)} s`;
    timings[name] = steps;
    showTimings();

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

// plain text of the GPU, browser, scan and the timing table for pasting into a message
copy.onclick = async () => {
  const rows = Array.from(table.rows, (row) => Array.from(row.cells, (cell) => cell.textContent).join('\t'));
  await navigator.clipboard.writeText([`GPU: ${gpu}`, `browser: ${navigator.userAgent}`, `scan: ${scan.name}`, ...rows].join('\n'));
  copy.textContent = 'copied';
  setTimeout(() => (copy.textContent = 'copy timings'), 1500);
};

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
