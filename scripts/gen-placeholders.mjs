// Emits neutral SVG placeholders so no <img> 404s before the real studio
// photography lands. Delete a file and drop in the real asset with the same
// name (any raster format — update the extension in the referencing file).
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const TARGETS = [
  ['public/images/previews/about.svg', 'Despre noi'],
  ['public/images/previews/studio.svg', 'Studio'],
  ['public/images/previews/training.svg', 'Training'],
  ['public/images/previews/testimonials.svg', 'Testimoniale'],
  ['public/images/previews/contact.svg', 'Contact'],
  ['public/images/studio/targu-mures-1.svg', 'Târgu Mureș · Recepție'],
  ['public/images/studio/targu-mures-2.svg', 'Târgu Mureș · Cameră'],
  ['public/images/studio/targu-mures-3.svg', 'Târgu Mureș · Zonă de confort'],
  ['public/images/studio/brasov-1.svg', 'Brașov · În pregătire'],
  ['public/images/og-cover.svg', 'Best Studios Târgu Mureș'],
];

const svg = (label) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" role="img" aria-label="${label}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#221e1a"/>
      <stop offset="100%" stop-color="#14110f"/>
    </linearGradient>
  </defs>
  <rect width="800" height="600" fill="url(#g)"/>
  <circle cx="400" cy="268" r="46" fill="none" stroke="#c9ab82" stroke-opacity="0.5"/>
  <text x="400" y="280" text-anchor="middle" font-family="Georgia, serif" font-size="26" fill="#c9ab82">BS</text>
  <text x="400" y="368" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="17" letter-spacing="3" fill="#7d7266">${label.toUpperCase()}</text>
</svg>
`;

for (const [path, label] of TARGETS) {
  const full = join(process.cwd(), path);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, svg(label), 'utf8');
  console.log(path);
}
