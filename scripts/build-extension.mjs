import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');
const chromeDist = path.join(repoRoot, 'chrome-dist');
const firefoxDist = path.join(repoRoot, 'firefox-dist');
const manifestChrome = path.join(repoRoot, 'manifest.chrome.json');
const manifestFirefox = path.join(repoRoot, 'manifest.firefox.json');
const backgroundSource = path.join(repoRoot, 'extension', 'background', 'background.js');

const ensureDir = async (dir) => fs.mkdir(dir, { recursive: true });
const copy = async (src, dest) => {
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await fs.copyFile(src, dest);
};

const run = (cmd) => execSync(cmd, { stdio: 'inherit', cwd: repoRoot });

async function main() {
  const target = process.argv[2] || 'chrome';

  await Promise.all([
    fs.rm(chromeDist, { recursive: true, force: true }),
    fs.rm(firefoxDist, { recursive: true, force: true }),
  ]);

  await ensureDir(chromeDist);
  await ensureDir(firefoxDist);
  run('npm run build');

  const distDir = path.join(repoRoot, 'dist');
  const distEntries = await fs.readdir(distDir);

  for (const entry of distEntries) {
    const src = path.join(distDir, entry);
    const destChrome = path.join(chromeDist, entry);
    const destFirefox = path.join(firefoxDist, entry);
    await fs.cp(src, destChrome, { recursive: true });
    await fs.cp(src, destFirefox, { recursive: true });
  }

  const chromeManifest = JSON.parse(await fs.readFile(manifestChrome, 'utf8'));
  const firefoxManifest = JSON.parse(await fs.readFile(manifestFirefox, 'utf8'));

  await fs.writeFile(path.join(chromeDist, 'manifest.json'), JSON.stringify(chromeManifest, null, 2));
  await fs.writeFile(path.join(firefoxDist, 'manifest.json'), JSON.stringify(firefoxManifest, null, 2));

  await fs.mkdir(path.join(chromeDist, 'background'), { recursive: true });
  await fs.mkdir(path.join(firefoxDist, 'background'), { recursive: true });
  await copy(backgroundSource, path.join(chromeDist, 'background', 'background.js'));
  await copy(backgroundSource, path.join(firefoxDist, 'background', 'background.js'));

  const iconDir = path.join(repoRoot, 'icons');
  const iconFiles = await fs.readdir(iconDir).catch(() => []);
  for (const file of iconFiles) {
    await copy(path.join(iconDir, file), path.join(chromeDist, 'icons', file));
    await copy(path.join(iconDir, file), path.join(firefoxDist, 'icons', file));
  }

  console.log(`Built extension artifacts for ${target}.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
