// Bakes the server-rendered app into dist/index.html after `vite build`.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'dist/index.html');
const ssrDir = path.join(root, 'dist-ssr');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = await readFile(htmlPath, 'utf8');
if (!template.includes('<!--app-html-->')) throw new Error('index.html is missing the <!--app-html--> placeholder');

await writeFile(htmlPath, template.replace('<!--app-html-->', render()));
// Stamp the sitemap with the build date so lastmod never goes stale.
const sitemapPath = path.join(root, 'dist/sitemap.xml');
const today = new Date().toISOString().slice(0, 10);
const sitemap = await readFile(sitemapPath, 'utf8');
await writeFile(sitemapPath, sitemap.replace(/<lastmod>[^<]*<\/lastmod>/, `<lastmod>${today}</lastmod>`));

await rm(ssrDir, { recursive: true, force: true });
console.log('prerendered dist/index.html');
