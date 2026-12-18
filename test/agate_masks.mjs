// agate_masks.mjs
// Opens a page in your browser that runs agate on every scan in data/scans on your GPU
// node test/agate_masks.mjs
// the masks land in data/agate and the script stops when the page is done

import { build } from 'esbuild';
import { exec } from 'node:child_process';
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

// work from the repo root no matter where this was started
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
await build({ entryPoints: ['test/page.ts'], bundle: true, format: 'esm', outfile: 'test/bundle.js' });
// start empty so masks from an older run can never pass the check
await rm('data/agate', { recursive: true, force: true });
await mkdir('data/agate');

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json' };

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return Buffer.concat(chunks);
}

const server = createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);

  if (path === '/list') {
    const names = (await readdir('data/scans')).filter((name) => name.endsWith('.nii.gz'));
    response.end(JSON.stringify(names));
  } else if (path.startsWith('/save/')) {
    const name = path.slice('/save/'.length).replace('.nii.gz', '.nii');
    await writeFile(`data/agate/${name}`, await readBody(request));
    console.log('saved', name);
    response.end();
  } else if (path === '/done') {
    const error = (await readBody(request)).toString();
    response.end();
    console.log(error || 'all masks saved');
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
  const url = 'http://127.0.0.1:8001/test/page.html';
  const open = { win32: 'start ""', darwin: 'open' }[process.platform] ?? 'xdg-open';
  exec(`${open} ${url}`);
  console.log('opened', url);
});
