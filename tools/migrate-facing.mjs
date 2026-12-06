// One `facing` for where a figure's body points (docs/panels/language.md,
// Figures; 2026-12-05): rewrite the panels written with the retired `view`.
//
//   node tools/migrate-facing.mjs [--dry]     every panel in panels/
//
// - "view": "front" becomes "facing": "front"; with the old "facing": "left"
//   (the front drawing mirrored) also "mirror": true.
// - "view": "front" with the head turned right round (turn ±180) becomes
//   "facing": "back", the turn left out (or 0 where the pose turns the head).
// - "view": "side" (the default) is dropped; any other view ("right") too,
//   its value kept as the facing if there was none.
// - a misspelt facing ("lef") is corrected.
// Renders are unchanged (the renderer reads facing front / back as the
// front drawing, back with the head turned round), except where a panel
// already said "facing": "front": that now draws the front view it asked for.
// panels/icons.json is laid out by hand: edit it by hand.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, loadAssets } from './lib.mjs';
import { findPose } from '../src/scene.js';
import { normalizePose } from '../src/figure.js';

const TYPOS = { lef: 'left', rigth: 'right', rght: 'right' };

// one figure entry -> the entry in the new language (keys in place: facing
// where view or facing was, mirror after it), or null when nothing changes
export function facingEntry(e, assets) {
  if (!e || typeof e !== 'object' || !(e.character || e.who)) return null;
  const hasView = 'view' in e, typo = TYPOS[e.facing];
  if (!hasView && !typo) return null;
  let facing = typo || e.facing, mirror = e.mirror, turn = e.turn, dropTurn = false;
  if (hasView) {
    if (e.view === 'front') {
      if (facing === 'left') mirror = true;
      facing = 'front';
      if (Math.abs(turn) === 180) {
        facing = 'back';
        const found = assets && e.pose ? findPose(assets, e.pose) : null;
        const poseTurn = found?.pose ? normalizePose(found.pose).spine.turn : 0;
        if (poseTurn) turn = 0; else dropTurn = true;
      }
    } else if (e.view !== 'side' && facing == null && ['left', 'right'].includes(e.view)) facing = e.view;
  }
  const out = {};
  let placed = false;
  const put = () => {
    if (placed) return;
    placed = true;
    if (facing != null) out.facing = facing;
    if (mirror) out.mirror = true;
  };
  for (const k of Object.keys(e)) {
    if (k === 'view' || k === 'facing') { put(); continue; }
    if (k === 'mirror') continue;
    if (k === 'turn') { if (!dropTurn) out.turn = turn; continue; }
    out[k] = e[k];
  }
  put();
  return out;
}

const fmt = (o) => JSON.stringify(o, null, 2)
  .replace(/"tags": \[\s*([^\]]*?)\s*\]/, (m, a) => `"tags": [${a.split(/,\s*/).join(', ')}]`) + '\n';

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dry = process.argv.includes('--dry');
  const assets = loadAssets();
  const dir = join(root, 'panels');
  let files = 0, edits = 0;
  for (const d of readdirSync(dir)) {
    const sub = join(dir, d);
    if (!statSync(sub).isDirectory()) continue;
    for (const f of readdirSync(sub).filter((f) => f.endsWith('.json'))) {
      const p = join(sub, f), def = JSON.parse(readFileSync(p, 'utf8'));
      let n = 0;
      def.figures = (def.figures || []).map((e) => { const r = facingEntry(e, assets); if (r) n++; return r || e; });
      if (!n) continue;
      files++; edits += n;
      console.log(`${d}/${f}: ${n}`);
      if (!dry) writeFileSync(p, fmt(def));
    }
  }
  console.log(`${edits} figure(s) in ${files} panel(s)${dry ? ' (dry run)' : ''}`);
}
