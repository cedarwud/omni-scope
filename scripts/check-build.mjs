import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { resolve, relative, isAbsolute } from 'node:path';

const dist = resolve(process.argv[2] ?? 'dist');
const manifest = JSON.parse(readFileSync(resolve(dist, '.vite/manifest.json'), 'utf8'));
const initial = new Set();
const emitted = new Set();

function outputPath(file) {
  const path = resolve(dist, file);
  const rel = relative(dist, path);
  assert.ok(rel && !rel.startsWith('..') && !isAbsolute(rel), 'output must stay in dist');
  assert.ok(statSync(path).isFile(), `missing output: ${file}`);
  return path;
}
function collect(key) {
  if (initial.has(key)) return;
  initial.add(key);
  const entry = manifest[key];
  assert.ok(entry, `missing manifest import: ${key}`);
  for (const child of entry.imports ?? []) collect(child);
}
for (const [key, entry] of Object.entries(manifest)) {
  if (entry.isEntry) collect(key);
  for (const file of [entry.file, ...(entry.css ?? []), ...(entry.assets ?? [])]) {
    if (file) emitted.add(file);
  }
}
assert.ok(initial.size > 0, 'expected an entry');
let bytes = 0;
for (const file of emitted) {
  const path = outputPath(file);
  if (!file.endsWith('.glb')) continue;
  const data = readFileSync(path);
  assert.equal(data.toString('ascii', 0, 4), 'glTF', `${file} is not a GLB (possibly an LFS pointer)`);
  assert.equal(data.readUInt32LE(4), 2);
  assert.equal(data.readUInt32LE(8), data.length);
  bytes += data.length;
}
const initialFiles = new Set([...initial].flatMap(key => {
  const entry = manifest[key];
  return [entry.file, ...(entry.css ?? []), ...(entry.assets ?? [])];
}));
console.log(JSON.stringify({
  initialJsBytes: [...initialFiles].filter(file => file.endsWith('.js'))
    .reduce((sum, file) => sum + statSync(outputPath(file)).size, 0),
  initialGlbs: [...initialFiles].filter(file => file.endsWith('.glb')),
  totalGlbBytes: bytes,
}, null, 2));
