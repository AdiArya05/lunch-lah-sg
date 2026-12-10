import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const [slug, destination] = process.argv.slice(2);

if (!slug || !/^[a-z]+(?:-[a-z]+)*$/.test(slug)) {
  throw new Error('Usage: npm run build:app -- <app-slug> [staging-directory]');
}

const source = resolve(root, 'apps', slug);
const staging = destination ? resolve(destination) : source;
const output = resolve(staging, '.vercel', 'output');
const assets = resolve(output, 'static');

await mkdir(assets, { recursive: true });
await Promise.all([
  copyFile(resolve(source, 'index.html'), resolve(assets, 'index.html')),
  copyFile(resolve(source, 'app.js'), resolve(assets, 'app.js')),
  copyFile(resolve(root, 'apps', 'shared.css'), resolve(assets, 'style.css')),
  copyFile(resolve(root, 'public', 'icon.png'), resolve(assets, 'icon.png')),
]);
await writeFile(resolve(output, 'config.json'), JSON.stringify({ version: 3 }) + '\n');
console.log(output);
