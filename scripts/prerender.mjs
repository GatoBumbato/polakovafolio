/**
 * The last step of the build. Every page is written out as plain HTML, so its whole text is there before any script
 * runs, together with the files made for machines: a Markdown version of each case study, llms.txt, resume.json,
 * robots.txt and sitemap.xml. What goes into them is decided in src/prerender.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const BUNDLE = join(ROOT, 'node_modules/.prerender');

await build({
  root: ROOT,
  base: '/',
  logLevel: 'warn',
  build: { ssr: 'src/prerender/index.tsx', outDir: BUNDLE, emptyOutDir: true, copyPublicDir: false },
});
const site = await import(pathToFileURL(join(BUNDLE, 'index.js')).href);

async function write(file, text) {
  const path = join(DIST, file);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, text);
}

const template = await readFile(join(DIST, 'index.html'), 'utf8');

for (const { file, head, body, app } of site.pages) {
  // The home page keeps relative URLs, so the site also works from a folder; from a page deeper down they lead astray.
  const home = file === 'index.html';
  let html = home ? template : template.replaceAll('"./', '"/');
  if (!app)
    html = html
      .replace(/\n\s*<script[\s\S]*?<\/script>/g, '')
      .replace(/\n\s*<link rel="modulepreload"[^>]*>/g, '');
  const placed = (text) => (home ? text.replaceAll('"/assets/', '"./assets/') : text);
  html = html
    .replace('<!-- page head -->', () => placed(head))
    .replace('<!-- page body -->', () => placed(body));
  await write(file, html);
}

const files = site.files(new Date().toISOString().slice(0, 10));
for (const { file, text } of files) await write(file, text);
await rm(BUNDLE, { recursive: true });

console.log(`Prerendered ${site.pages.length} pages and ${files.length} files for machines.`);
const missing = site.missingFacts();
if (missing.length) console.log(`Still to be filled in, and left out for now:\n  ${missing.join('\n  ')}`);
