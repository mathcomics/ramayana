// Phase 2 of the panel language's units (docs/journals/2026-12-06-panel-language-survey.md):
// every numeric "at" becomes the nearest slot, with no nudge to make up
// the difference. Figures that then share a slot and a depth are spaced by
// the renderer (src/scene.js), in list order. For review on a branch.
//
//   node tools/snap-slots.mjs [chapter] [--slots 3|5] [--dry]
//
// --slots 3 (default): left, center, right. --slots 5: all five.
// Left as numbers: an "at" outside 0–1 (scenery entering from beyond an
// edge), a repeat's "to", panels/reference (models of a mechanism) and
// panels/icons.json (tiles laid out by hand).
// It prints what moved and what a reviewer should look at first: figures
// whose order across the panel changes (list order is now left to right
// within a slot) and props that land on one spot.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './lib.mjs';
import { SLOTS, DEPTH, PANEL_W } from '../src/scene.js';

const args = process.argv.slice(2);
const dry = args.includes('--dry');
const count = args.includes('--slots') ? Number(args[args.indexOf('--slots') + 1]) : 3;
const only = args.find((a, i) => /^\d/.test(a) && args[i - 1] !== '--slots');
const names = count === 5 ? Object.keys(SLOTS) : ['left', 'center', 'right'];
if (![3, 5].includes(count)) { console.error('--slots takes 3 or 5'); process.exit(1); }

const nearest = (at) => names.reduce((m, n) => (Math.abs(SLOTS[n] - at) < Math.abs(SLOTS[m] - at) ? n : m));
// as the panels are written: two-space JSON, tags on one line
const format = (o) => JSON.stringify(o, null, 2)
  .replace(/"tags": \[\s*([^\]]*?)\s*\]/, (m, a) => `"tags": [${a.split(/,\s*/).join(', ')}]`) + '\n';

const dir = join(root, 'panels');
let files = 0, moved = 0, sum = 0, big = 0, kept = 0;
const reorder = [], props = [];
for (const d of readdirSync(dir).sort()) {
  const sub = join(dir, d);
  if (!statSync(sub).isDirectory() || !/^\d/.test(d) || (only && !d.startsWith(only))) continue;
  for (const f of readdirSync(sub).filter((f) => f.endsWith('.json')).sort()) {
    const p = join(sub, f), text = readFileSync(p, 'utf8'), def = JSON.parse(text), id = f.slice(0, -5);
    let n = 0;
    const rows = {}, spots = {};
    for (const e of def.figures || []) {
      if (typeof e.at !== 'number') continue;
      if (e.at < 0 || e.at > 1) { kept++; continue; }
      const slot = nearest(e.at), shift = Math.abs(SLOTS[slot] - e.at) * PANEL_W;
      const dz = e.depth ?? 'front', key = `${slot}|${typeof dz === 'number' ? dz : DEPTH[dz] ?? dz}`;
      if (e.character && !e.on) (rows[key] ||= []).push(e.at);
      if (e.prop && !e.on) (spots[`${key}|${e.prop}`] ||= []).push(e.at);
      e.at = slot;
      n++; sum += shift; if (shift > 36) big++;
    }
    if (!n) continue;
    // list order is now left to right within a slot: was it before?
    if (Object.values(rows).some((r) => r.some((x, i) => i && x < r[i - 1] - 1e-9))) reorder.push(id);
    if (Object.values(spots).some((r) => r.length > 1)) props.push(id);
    files++; moved += n;
    if (!dry) writeFileSync(p, format(def));
  }
}
console.log(`${dry ? 'would snap' : 'snapped'} ${moved} entries in ${files} panels to ${names.join(', ')}`);
console.log(`  mean shift ${(sum / moved).toFixed(0)} px of ${PANEL_W}; ${big} entries move more than 36 px; ${kept} left as numbers (outside 0–1)`);
console.log(`  figures in one slot whose left-to-right order changes (${reorder.length}): ${reorder.join(', ') || 'none'}`);
console.log(`  the same prop twice on one spot (${props.length}): ${props.join(', ') || 'none'}`);
