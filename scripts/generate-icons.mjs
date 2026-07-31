import fs from 'node:fs/promises';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');
const iconsDir = path.join(repoRoot, 'icons');
const sizes = [16, 24, 32, 48, 64, 96, 128, 256, 512];

async function main() {
  await fs.mkdir(iconsDir, { recursive: true });

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="100%" stop-color="#6366f1" />
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="#0f172a" />
  <rect x="64" y="64" width="384" height="384" rx="64" fill="url(#g)" opacity="0.95" />
  <path d="M148 182h216v36H148zm0 88h144v36H148zm0 88h216v36H148z" fill="#e2e8f0" />
  <path d="M232 120h48v272h-48z" fill="#e2e8f0" opacity="0.8" />
</svg>`;

  await fs.writeFile(path.join(iconsDir, 'icon.svg'), svg);

  const pythonCode = `
from PIL import Image
from PIL import ImageDraw, ImageFont
import os

svg = '''${svg.replace(/'''/g, "'\''")}'''

base = Image.new('RGBA', (512, 512), '#0f172a')
# simple solid placeholder icon produced without any external dependency
for size in [16, 24, 32, 48, 64, 96, 128, 256, 512]:
    img = Image.new('RGBA', (size, size), '#0f172a')
    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle((size * 0.12, size * 0.12, size * 0.88, size * 0.88), radius=int(size * 0.12), fill=(56, 189, 248, 255))
    draw.rectangle((size * 0.18, size * 0.2, size * 0.82, size * 0.28), fill=(226, 232, 240, 255))
    draw.rectangle((size * 0.18, size * 0.36, size * 0.66, size * 0.44), fill=(226, 232, 240, 255))
    draw.rectangle((size * 0.18, size * 0.52, size * 0.82, size * 0.60), fill=(226, 232, 240, 255))
    img.save(os.path.join('${iconsDir}', f'icon-{size}.png'))
`;

  execSync(`python3 - <<'PY'\n${pythonCode}\nPY`, { stdio: 'inherit' });

  console.log('Icon assets generated successfully.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
