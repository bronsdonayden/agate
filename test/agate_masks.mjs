// agate_masks.mjs
// Opens a page in your browser that runs a model on every scan it is tested on using your GPU
// node test/agate_masks.mjs spleen_ct
// node test/agate_masks.mjs spleen_ct agate runs the model on agate's own kernels instead of ONNX Runtime
// node test/agate_masks.mjs spleen_ct agate spleen_18 runs only that scan and saves what every step made in data/steps
// test/models.json says which scans each model uses
// the masks land in data/masks/<model>/agate and the script stops when the page is done and prints how long each scan took

import { build } from 'esbuild';
import { exec } from 'node:child_process';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

// work from the repo root no matter where this was started
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const models = JSON.parse(await readFile('test/models.json', 'utf8'));
const model = process.argv[2];
if (!(model in models)) {
  console.log(`pick a model: ${Object.keys(models).join(' or ')}`);
  process.exit(1);
}
const engine = process.argv[3] ?? 'onnxruntime';
const only = process.argv[4];
const scans = `data/scans/${models[model]}`;
const out = `data/masks/${model}/agate`;
const steps = `data/steps/${model}/agate/${only}`;

await build({ entryPoints: ['test/page.ts'], bundle: true, format: 'esm', outfile: 'test/bundle.js' });
// start empty so masks from an older run can never pass the check
// a run on one scan only replaces that scan's mask and steps
await rm(only ? steps : out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
if (only) await mkdir(steps, { recursive: true });
// how long each scan and each step took so the first scan which also loads the model can be left out of the averages
const times = [];
const stepTimes = [];

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return Buffer.concat(chunks);
}

const server = createServer(async (request, response) => {
  const address = new URL(request.url, 'http://localhost');
  const path = decodeURIComponent(address.pathname);

  if (path === '/list') {
    const names = (await readdir(scans)).filter((name) => name.endsWith('.nii.gz'));
    response.end(JSON.stringify(names.map((name) => `/${scans}/${name}`)));
  } else if (path.startsWith('/save/')) {
    const name = path.slice('/save/'.length).replace('.nii.gz', '.nii');
    await writeFile(`${out}/${name}`, await readBody(request));
    const ms = Number(address.searchParams.get('ms'));
    times.push(ms);
    stepTimes.push(JSON.parse(address.searchParams.get('steps')));
    console.log('saved', name, `${(ms / 1000).toFixed(2)} s`);
    response.end();
  } else if (path.startsWith('/step/')) {
    await writeFile(`${steps}/${path.slice('/step/'.length)}`, await readBody(request));
    console.log('saved step', path.slice('/step/'.length));
    response.end();
  } else if (path === '/done') {
    const error = (await readBody(request)).toString();
    response.end();
    console.log(error || 'all masks saved');
    if (times.length > 1) {
      const average = (values) => values.reduce((a, b) => a + b, 0) / values.length;
      console.log(`${engine} took ${(average(times.slice(1)) / 1000).toFixed(2)} s per scan not counting the first`);
      for (const step of Object.keys(stepTimes[0])) {
        console.log(`  ${step.padEnd(18)} ${average(stepTimes.slice(1).map((scan) => scan[step])).toFixed(0).padStart(6)} ms`);
      }
    }
    process.exit(error ? 1 : 0);
  } else {
    try {
      const file = await readFile(`.${path}`);
      response.setHeader('Content-Type', TYPES[extname(path)] ?? 'application/octet-stream');
      response.end(file);
    } catch {
      response.statusCode = 404;
      response.end();
    }
  }
});

server.listen(8001, () => {
  const url = `http://127.0.0.1:8001/test/page.html?model=${model}&engine=${engine}${only ? `&scan=${only}` : ''}`;
  const open = { win32: 'start ""', darwin: 'open' }[process.platform] ?? 'xdg-open';
  // quoted because Windows reads the & in the address as the start of a second command
  exec(`${open} "${url}"`);
  console.log('opened', url);
});
