// GitHub Pages project sites serve from /<repo>/, but the @font-face rules in the
// built CSS use root-absolute `/fonts/...` paths (required so esbuild treats them as
// external instead of trying to resolve them as local modules — see _fonts.scss).
// Root-absolute CSS url()s ignore <base href>, so under a subpath they'd 404. This
// rewrites them to the deployed subpath after build. Only used by `build:gh-pages`;
// the plain `build` script (real domain, served at "/") never needs this.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const BASE = '/BestStudios';
const DIST = join(process.cwd(), 'dist', 'best-studios', 'browser');

const files = (await readdir(DIST)).filter((f) => f.endsWith('.css'));

for (const file of files) {
  const path = join(DIST, file);
  const css = await readFile(path, 'utf8');
  const fixed = css.replaceAll('url(/fonts/', `url(${BASE}/fonts/`);
  if (fixed !== css) {
    await writeFile(path, fixed, 'utf8');
    console.log(`patched font paths in ${file}`);
  }
}
