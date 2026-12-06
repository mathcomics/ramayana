// Before / after sheets for reviewing a change to the panels: each panel as
// it is in a git ref beside the panel as it is in the working tree, both
// drawn by the working tree's renderer.
//
//   node tools/compare-panels.mjs [chapter] [--ref main]
//     -> out/compare/<section>.png   (the panels that differ: before | after)
//
// A panel that is new, or unchanged, is left out; the counts are printed.
import { writeFileSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { root, loadAssets, loadSections, rsvg } from './lib.mjs';
import { renderPanel, PANEL_W } from '../src/scene.js';

const args = process.argv.slice(2);
const ref = args.includes('--ref') ? args[args.indexOf('--ref') + 1] : 'main';
const only = args.find((a, i) => /^\d/.test(a) && args[i - 1] !== '--ref');
const assets = loadAssets();
const before = (sec, id) => {
  try { return JSON.parse(execFileSync('git', ['show', `${ref}:panels/${sec}/${id}.json`], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })); }
  catch { return null; }
};
const out = join(root, 'out/compare');
mkdirSync(out, { recursive: true });
const PAIRS = 2, GAP = 10, GUTTER = 36, LABEL = 22;
for (const sec of loadSections().filter((s) => !s.reference && (!only || s.name.startsWith(only)))) {
  const cols = Array(PAIRS).fill(0);
  let sheet = '', n = 0;
  for (const { id, def } of sec.panels) {
    const old = before(sec.name, id);
    if (!old) continue;
    const a = renderPanel(old, assets, { id: `${id}-before` }), b = renderPanel(def, assets, { id });
    if (a.svg.replace(/[-_]before/g, '') === b.svg) continue;
    n++;
    const c = cols.indexOf(Math.min(...cols));
    const x = c * (2 * PANEL_W + GAP + GUTTER), y = cols[c];
    sheet += `<text x="${x}" y="${y + 15}" font-family="Helvetica" font-size="13" fill="#555">${id} · ${ref}</text>` +
      `<text x="${x + PANEL_W + GAP}" y="${y + 15}" font-family="Helvetica" font-size="13" fill="#555">${id} · now</text>` +
      a.svg.replace('<svg ', `<svg x="${x}" y="${y + LABEL}" `) + b.svg.replace('<svg ', `<svg x="${x + PANEL_W + GAP}" y="${y + LABEL}" `);
    cols[c] += LABEL + Math.max(a.h, b.h) + GAP * 2;
  }
  if (!n) { console.log(`${sec.name}: no panel differs from ${ref}`); continue; }
  const W = PAIRS * (2 * PANEL_W + GAP + GUTTER) - GUTTER, H = Math.max(...cols);
  const svg = join(out, `${sec.name}.svg`);
  writeFileSync(svg, `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${sheet}</svg>`);
  rsvg(svg, join(out, `${sec.name}.png`), ['-z', '1']);
  console.log(`${sec.name}: ${n} of ${sec.panels.length} panels differ -> out/compare/${sec.name}.png`);
}
