import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');
const sourceVs = path.join(repoRoot, 'node_modules', 'monaco-editor', 'min', 'vs');
const publicVs = path.join(repoRoot, 'public', 'vs');

async function main() {
  await fs.rm(publicVs, { recursive: true, force: true });
  await fs.mkdir(publicVs, { recursive: true });
  await fs.cp(sourceVs, publicVs, { recursive: true });
  console.log('Monaco local assets prepared for offline extension loading.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
