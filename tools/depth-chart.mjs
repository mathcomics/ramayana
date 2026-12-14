// The depth chart: where a standing man's feet and head are in the panel
// at each depth, from the renderer's own constants (src/scene.js), so the
// chart cannot drift from what panels draw.
//
//   node tools/depth-chart.mjs            # every panel height (TALLS) ->
//                                         # docs/panels/depth-chart-<tall>.svg,
//                                         # and the EXTRA charts below
//   node tools/depth-chart.mjs --tall 1.5 # one height
//   node tools/depth-chart.mjs --tall 1 --sill 0
//                                         # one height at another sill ->
//                                         # depth-chart-<tall>-sill-<sill>.svg
//
// x: the depth z, the distance behind the window (the named depths marked
// on it). y: the height in the panel as a share of its height (0 the bottom
// edge, 1 the top). In shares of the bottom square S: feet at
// horizon − (horizon + SILL) × k, a man CLOSEUP_MAN × k, k = 1 / (1 + z).
// A 1.5 panel is the square with sky above: its pixels at a depth are a
// tall-1 panel's; the table under the axis gives both shares and pixels.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { root } from './lib.mjs';
import { DEPTH, HORIZON, PANEL_W, TALLS, MIN_DEPTH, SILL, squareSide, feetAt, manAt } from '../src/scene.js';

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
// charts at a sill other than the default, drawn with the rest
const EXTRA = [{ tall: 1, sill: 0 }];
const charts = arg('--tall') || arg('--sill')
  ? (arg('--tall') ? [Number(arg('--tall'))] : TALLS).map((tall) => ({ tall, sill: Number(arg('--sill', SILL)) }))
  : [...TALLS.map((tall) => ({ tall, sill: SILL })), ...EXTRA];
for (const { tall, sill } of charts) {
  const H = PANEL_W * tall, S = squareSide(H), q = S / H, hz = HORIZON * q;
  const feet = (z) => feetAt(z, HORIZON, sill) * q;
  const head = (z) => (feetAt(z, HORIZON, sill) + manAt(z)) * q;

  // colours: categorical slots 1, 2; text and grid inks (light surface)
  const C = { feet: '#257de0', head: '#f47230', text: '#191919', muted: '#666666', grid: '#e7e7e7', axis: '#c4c4c4', surface: '#ffffff' };

  const W = 820, HT = 560, m = { l: 64, r: 150, t: 44, b: 190 };
  const t0 = -0.8, tL = MIN_DEPTH, t1 = 12, y0 = -1.2, y1 = 1.2;
  const X = (t) => m.l + (t - t0) / (t1 - t0) * (W - m.l - m.r);
  const Y = (v) => m.t + (y1 - v) / (y1 - y0) * (HT - m.t - m.b);
  const f = (v) => +v.toFixed(1);
  const pct = (v) => `${+(v * 100).toFixed(1)}%`;
  const pp = (v) => `${pct(v)} · ${Math.round(v * H)} px`;
  const txt = (x, y, s, o = {}) => `<text x="${f(x)}" y="${f(y)}" font-size="${o.size ?? 12}" fill="${o.fill ?? C.muted}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.weight ? ` font-weight="${o.weight}"` : ''}>${s}</text>`;

  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HT}" width="${W}" height="${HT}" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">`;
  s += `<title>Depth chart, tall ${tall}, sill ${sill}: a standing man's feet and head height in the panel against depth</title>`;
  s += `<rect width="${W}" height="${HT}" fill="${C.surface}"/>`;
  s += txt(m.l, 22, `A standing man at each depth — panel tall ${tall} (${PANEL_W}×${H}), horizon ${HORIZON} of the bottom square, sill ${sill}`, { size: 14, fill: C.text, weight: 600 });

  // gridlines: y every 0.1; the panel's edges and the horizon labelled
  for (let v = -1.2; v <= 1.2001; v += 0.2) {
    const edge = Math.abs(v) < 1e-9 || Math.abs(v - 1) < 1e-9;
    s += `<line x1="${m.l}" x2="${W - m.r}" y1="${f(Y(v))}" y2="${f(Y(v))}" stroke="${edge ? C.muted : C.grid}" stroke-width="${edge ? 1.5 : 1}"/>`;
    s += txt(m.l - 8, Y(v) + 4, pct(v), { anchor: 'end', size: 11 });
  }
  s += txt(W - m.r + 6, Y(1) + 4, 'top edge', { size: 11 });
  s += txt(W - m.r + 6, Y(0) + 4, 'bottom edge', { size: 11 });
  s += `<line x1="${m.l}" x2="${W - m.r}" y1="${f(Y(hz))}" y2="${f(Y(hz))}" stroke="${C.muted}" stroke-width="1" stroke-dasharray="4 4"/>`;
  s += txt(W - m.r + 6, Y(hz) + 4, `horizon ${pp(hz)}`, { size: 11 });

  // the man: a band between feet and head, then the two lines (clipped to the plot)
  s += `<clipPath id="plot"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${HT - m.t - m.b}"/></clipPath><g clip-path="url(#plot)">`;
  const ts = Array.from({ length: 121 }, (_, i) => tL + (t1 - tL) * i / 120);
  s += `<path d="M${ts.map((t) => `${f(X(t))} ${f(Y(feet(t)))}`).join('L')}L${[...ts].reverse().map((t) => `${f(X(t))} ${f(Y(head(t)))}`).join('L')}Z" fill="${C.feet}" fill-opacity="0.08"/>`;
  for (const [k, fn] of [['feet', feet], ['head', head]])
    s += `<path d="M${ts.map((t) => `${f(X(t))} ${f(Y(fn(t)))}`).join('L')}" fill="none" stroke="${C[k]}" stroke-width="2" stroke-linecap="round"/>`;
  s += '</g>';
  s += txt(X(7.6), Y(0.8), 'head (top of the figure)', { fill: C.text, size: 12 });
  s += txt(X(7.6), Y(0.2), 'feet (bottom of the figure)', { fill: C.text, size: 12 });

  // the named depths: a rule and dots on both lines (a dot off the plot
  // is left out); the values in the table under the axis, one column each
  const rows = [['head', head, C.head], ['feet', feet, C.feet], ['man', (z) => head(z) - feet(z), C.text]];
  const rowY = (i) => HT - m.b + 72 + i * 32;
  rows.forEach(([k, , col], i) => { s += txt(m.l - 8, rowY(i), k, { anchor: 'end', size: 11, fill: col, weight: 600 }); });
  for (const [dname, t] of Object.entries(DEPTH)) {
    s += `<line x1="${f(X(t))}" x2="${f(X(t))}" y1="${m.t}" y2="${HT - m.b}" stroke="${C.axis}" stroke-width="1"/>`;
    for (const [k, v] of [['feet', feet(t)], ['head', head(t)]])
      if (v >= y0 && v <= y1) s += `<circle cx="${f(X(t))}" cy="${f(Y(v))}" r="4.5" fill="${C[k]}" stroke="${C.surface}" stroke-width="2"/>`;
    s += txt(X(t), HT - m.b + 32, `<tspan font-weight="600" fill="${C.text}">${dname}</tspan>`, { anchor: 'middle', size: 12 });
    rows.forEach(([, fn], i) => {
      s += txt(X(t), rowY(i), pct(fn(t)), { anchor: 'middle', size: 11, fill: C.text });
      s += txt(X(t), rowY(i) + 13, `${Math.round(fn(t) * H)} px`, { anchor: 'middle', size: 10 });
    });
  }
  if (tall > 1) {
    s += `<line x1="${m.l}" x2="${W - m.r}" y1="${f(Y(q))}" y2="${f(Y(q))}" stroke="${C.muted}" stroke-width="1" stroke-dasharray="1 3"/>`;
    s += txt(W - m.r + 6, Y(q) + 4, 'top of the square', { size: 11 });
  }

  // x axis: the numeric depth
  for (let t = 0; t <= t1 + 1e-4; t += 1) {
    s += `<line x1="${f(X(t))}" x2="${f(X(t))}" y1="${HT - m.b}" y2="${HT - m.b + 5}" stroke="${C.axis}"/>`;
    s += txt(X(t), HT - m.b + 17, t, { anchor: 'middle', size: 11 });
  }
  for (const t of Object.values(DEPTH)) s += txt(X(t), HT - m.b + 46, `= ${t}`, { anchor: 'middle', size: 10 });
  s += txt((m.l + W - m.r) / 2, HT - 6, 'depth: distance behind the window → (0 right behind it, the closeup)', { anchor: 'middle', size: 12, fill: C.text });
  s += `<text transform="translate(16 ${f((m.t + HT - m.b) / 2)}) rotate(-90)" font-size="12" fill="${C.text}" text-anchor="middle">height in the panel (share of its height)</text>`;
  s += '</svg>\n';

  const out = join(root, 'docs/panels', sill === SILL ? `depth-chart-${tall}.svg` : `depth-chart-${tall}-sill-${sill}.svg`);
  writeFileSync(out, s);
  console.log(out);
}
