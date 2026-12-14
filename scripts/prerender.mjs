import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const templatePath = path.join(distDir, 'index.html');
const ssrEntryPath = path.join(ssrDir, 'entry-server.js');

const template = fs.readFileSync(templatePath, 'utf-8');
const { render } = await import(pathToFileURL(ssrEntryPath).href);
const appHtml = render();

if (!template.includes('<!--app-html-->')) {
  throw new Error('Missing <!--app-html--> placeholder in dist/index.html');
}

const finalHtml = template.replace('<!--app-html-->', appHtml);
fs.writeFileSync(templatePath, finalHtml, 'utf-8');
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`Pre-rendered dist/index.html (${Buffer.byteLength(finalHtml, 'utf-8')} bytes)`);
