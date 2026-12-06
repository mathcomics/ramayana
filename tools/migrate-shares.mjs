// Nudge and the sill as shares of the panel (docs/panels/language.md,
// Figures and Depth; 2026-12-06): rewrite the panels written for the old
// units (a nudge in the entry's own head-units; "eye" in standing men).
//
//   node tools/migrate-shares.mjs [--dry]     every panel in panels/, and panels/icons.json
//   node tools/migrate-shares.mjs --foreground [--dry]     the foreground step alone
//
// - a nudge [dx, dy] in head-units becomes [dx × unit ÷ width, dy × unit ÷ S]:
//   across as a share of the panel width, up as a share of the window
//   height (S: the bottom square's side), three decimals. The unit is the
//   entry's size as drawn, which no nudge changes.
// - "eye" (the eye above the ground, in standing men) becomes "sill": how
//   far the ground at the glass lies below the bottom edge, in window
//   heights — eye × 1.75 × 10/11 − horizon.
// - a foreground's line (shares of the whole panel height) becomes shares
//   of the window height: × 1.5 in a 1.5 panel, unchanged in the others.
// Run once: a second run would convert the new numbers again.
// The text is edited in place, so each file keeps its own layout.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { root, loadAssets } from './lib.mjs';
import { renderPanel, PANEL_W, HORIZON, CLOSEUP_MAN, DEPTH, depthK, squareSide, panelHeight } from '../src/scene.js';

const r3 = (v) => Math.round(v * 1000) / 1000 || 0;
const NUM = '-?\\d+(?:\\.\\d+)?(?:[eE][-+]?\\d+)?';
const NUDGE = new RegExp(`("nudge"\\s*:\\s*)(${NUM}|\\[\\s*${NUM}\\s*,\\s*${NUM}\\s*\\])`, 'g');

export const sillOfEye = (eye, hz = HORIZON) => r3(eye * CLOSEUP_MAN * (1 - depthK(DEPTH.horizon)) - hz);

// the new nudge of each entry of def.figures that has one, in order
export function newNudges(def, assets) {
  const S = squareSide(panelHeight(def));
  const tagged = { ...def, figures: (def.figures || []).map((e, i) => ({ ...e, _src: i })) };
  const L = renderPanel(tagged, assets).layout;
  const unitOf = (i) => {
    // the drawn entry that carries the nudge: the entry itself, or the
    // head-alone prop a "show": "head-alone" figure stands for
    const own = L.find((l) => !l.copy && l.entry._src === i && l.entry.nudge != null);
    if (own) return own.unit;
    const fig = L.find((l) => l.entry._src === i && /~head\d+#face$/.test(String(l.entry.on ?? '')));
    const head = fig && L.find((l) => l.name === String(fig.entry.on).split('#')[0]);
    if (!head) throw new Error(`no drawn entry for figure ${i + 1}`);
    return head.unit;
  };
  return (def.figures || []).flatMap((e, i) => {
    if (e.nudge == null || e.foreground != null) return [];
    const u = unitOf(i), n = e.nudge;
    return [typeof n === 'number' ? r3(n * u / PANEL_W) : [r3(n[0] * u / PANEL_W), r3(n[1] * u / S)]];
  });
}

// text: one panel's JSON text (a file, or an icon's line run); def: it parsed
// a foreground's line in a 1.5 panel: × 1.5
export function convertForeground(text, def) {
  let n = 0;
  if (Number(def.tall ?? 1.5) !== 1.5) return { text, n };
  const out = text.replace(new RegExp(`("foreground"\\s*:\\s*)(${NUM}|\\[\\s*${NUM}\\s*,\\s*${NUM}\\s*\\])`, 'g'),
    (all, key, val) => { n++; return key + val.replace(new RegExp(NUM, 'g'), (v) => r3(Number(v) * 1.5)); });
  return { text: out, n };
}

export function convertText(text, def, assets) {
  const want = newNudges(def, assets);
  let k = 0, n = 0;
  let out = text.replace(NUDGE, (all, key, val) => {
    const v = want[k++];
    if (v === undefined) throw new Error('more nudges in the text than in the panel');
    n++;
    if (typeof v === 'number') return key + v;
    let j = 0;
    return key + val.replace(new RegExp(NUM, 'g'), () => v[j++]);
  });
  if (k !== want.length) throw new Error(`${want.length} nudges in the panel, ${k} in the text`);
  if (typeof def.eye === 'number') {
    out = out.replace(new RegExp(`"eye"(\\s*:\\s*)${NUM}`), (_, sep) => { n++; return `"sill"${sep}${sillOfEye(def.eye, def.horizon)}`; });
  }
  return { text: out, n };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dry = process.argv.includes('--dry'), fgOnly = process.argv.includes('--foreground');
  const assets = loadAssets();
  const dir = join(root, 'panels');
  let files = 0, edits = 0;
  for (const d of readdirSync(dir)) {
    const sub = join(dir, d);
    if (!statSync(sub).isDirectory()) continue;
    for (const f of readdirSync(sub).filter((f) => f.endsWith('.json'))) {
      const p = join(sub, f), text = readFileSync(p, 'utf8');
      let res;
      try {
        const def = JSON.parse(text);
        res = fgOnly ? { text, n: 0 } : convertText(text, def, assets);
        const fg = convertForeground(res.text, def);
        res = { text: fg.text, n: res.n + fg.n };
      } catch (err) { throw new Error(`${d}/${f}: ${err.message}`); }
      if (!res.n) continue;
      files++; edits += res.n;
      if (!dry) writeFileSync(p, res.text);
    }
  }
  // the site's chapter icons: each icon's panel is a run of lines from its
  // "panel" line to the next icon; a square tile (tall 1) unless it says
  const ip = join(dir, 'icons.json'), icons = readFileSync(ip, 'utf8');
  const defs = JSON.parse(icons).icons;
  const lines = icons.split('\n');
  const starts = lines.map((l, i) => (/^\s*"[^"]+"\s*:\s*\{/.test(l) && /"panel"\s*:/.test(l) ? i : -1)).filter((i) => i >= 0);
  const isIcon = (l) => /^\s*"\d+"\s*:/.test(l);
  let iconEdits = 0;
  // (an icon's panel is a square tile: its foregrounds do not change)
  for (const s of fgOnly ? [] : starts) {
    const key = lines[s].match(/^\s*"([^"]+)"/)[1];
    let e = s + 1;
    while (e < lines.length && !isIcon(lines[e])) e++;
    const res = convertText(lines.slice(s, e).join('\n'), { tall: 1, ...defs[key].panel }, assets);
    lines.splice(s, e - s, ...res.text.split('\n'));
    iconEdits += res.n;
  }
  if (iconEdits) { files++; edits += iconEdits; if (!dry) writeFileSync(ip, lines.join('\n')); }
  console.log(`${dry ? 'would change' : 'changed'} ${edits} values in ${files} files`);
}
