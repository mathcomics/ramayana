// Depth as a distance behind the window (docs/panels/language.md, Depth;
// 2026-11-27): rewrite the panels written for the old depth (a number t: the
// ground line at t × horizon, a man 0.75 × (1 − t) of the panel height).
//
//   node tools/migrate-window.mjs [--dry]     every panel in panels/, and panels/icons.json
//
// - a numeric depth t becomes the distance z = 2.76 / (1 − t) − 1: the old
//   sizes in step with the new named depths (the old front, 0.08, is 2).
//   Not in a top view (camera "top": a number there is a height, unchanged).
// - a 1.5 panel's own "horizon" (a share of the panel height) becomes the
//   share of the bottom square that keeps the line where it was (× 1.5).
// Named depths keep their names; their meaning moved with the renderer.
// The text is edited in place, so each file keeps its own layout.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './lib.mjs';

const dry = process.argv.includes('--dry');
const r2 = (v) => Math.round(v * 100) / 100;
export const zOfT = (t) => r2(2.76 / (1 - t) - 1);
const NUM = '-?\\d+(?:\\.\\d+)?';

export function convertText(text, { tall = 1.5, top = false } = {}) {
  let n = 0;
  let out = text;
  if (!top) out = out.replace(new RegExp(`("depth"\\s*:\\s*)(${NUM})`, 'g'), (_, k, v) => { n++; return k + zOfT(Number(v)); });
  if (tall === 1.5) out = out.replace(new RegExp(`("horizon"\\s*:\\s*)(${NUM})`, 'g'), (_, k, v) => { n++; return k + r2(Number(v) * 1.5); });
  return { text: out, n };
}

const dir = join(root, 'panels');
let files = 0, edits = 0;
for (const d of readdirSync(dir)) {
  const sub = join(dir, d);
  if (!statSync(sub).isDirectory()) continue;
  for (const f of readdirSync(sub).filter((f) => f.endsWith('.json'))) {
    const p = join(sub, f), text = readFileSync(p, 'utf8'), def = JSON.parse(text);
    const { text: out, n } = convertText(text, { tall: Number(def.tall ?? 1.5), top: def.camera === 'top' });
    if (!n) continue;
    files++; edits += n;
    if (!dry) writeFileSync(p, out);
  }
}
// the site's chapter icons: each square tile's panel (tall 1 unless it says)
const ip = join(dir, 'icons.json'), icons = readFileSync(ip, 'utf8');
const lines = icons.split('\n');
let icon = { tall: 1.5 };
const outLines = lines.map((line) => {
  if (/"panel"\s*:/.test(line)) icon = { tall: Number(line.match(/"tall"\s*:\s*([\d.]+)/)?.[1] ?? 1.5) };
  const { text, n } = convertText(line, icon);
  edits += n;
  return text;
});
if (outLines.join('\n') !== icons) { files++; if (!dry) writeFileSync(ip, outLines.join('\n')); }
console.log(`${dry ? 'would change' : 'changed'} ${edits} values in ${files} files`);
