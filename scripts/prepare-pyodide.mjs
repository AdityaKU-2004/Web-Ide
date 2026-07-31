import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');
const pyodideSrc = path.join(repoRoot, 'node_modules', 'pyodide');
const pyodidePublic = path.join(repoRoot, 'public', 'pyodide');

const files = [
  'pyodide.js',
  'pyodide.mjs',
  'pyodide.asm.js',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
];

async function main() {
  await fs.rm(pyodidePublic, { recursive: true, force: true });
  await fs.mkdir(pyodidePublic, { recursive: true });

  for (const file of files) {
    await fs.copyFile(path.join(pyodideSrc, file), path.join(pyodidePublic, file));
  }

  console.log('Pyodide runtime assets prepared for offline extension loading.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
