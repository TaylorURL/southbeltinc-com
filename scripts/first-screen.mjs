import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import Beasties from 'beasties';

// Runs after `vite build`: inlines the whole stylesheet into index.html and drops its link.
// A sheet still loading when React mounts makes the page jump; about 9 kB on the wire removes that race.
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'dist');
const document = resolve(outDir, 'index.html');

const html = await readFile(document, 'utf8');
if (!html.includes('rel="stylesheet"')) {
  throw new Error('dist/index.html carries no stylesheet to inline from');
}

const inlined = await new Beasties({
  path: outDir,
  publicPath: '/',
  // A threshold no sheet can exceed makes Beasties inline the whole file, link and all.
  inlineThreshold: Number.POSITIVE_INFINITY,
  logLevel: 'silent',
}).process(html);

// Removes the marker Beasties adds; the page does not need it.
const output = inlined.replace(' data-beasties-container', '');

// Fails the build if the sheet stayed external: the page would look fine but race the bundle.
if (/<link[^>]+rel="stylesheet"/.test(output)) {
  throw new Error('dist/index.html still links a stylesheet; the sheet was not taken whole');
}

await writeFile(document, output, 'utf8');
