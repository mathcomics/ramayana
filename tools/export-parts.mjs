// Write data/parts.json back out as the editable parts SVG, assembled the
// way the renderer uses it: every part at rotation 0 (limbs hanging
// straight down, neck straight up, feet flat), and parts that share a joint
// stacked on the same anchor (bent torsos on the straight ones, hands on the
// wrist, feet on the ankle), the side view beside the front.
//
//   node tools/export-parts.mjs [male]   -> data/parts/<id>.svg (overwrites)
//
// A body file holds one hand only, `hand` (the open hand), as a size
// guide: the hands are drawn in data/parts/fingers.svg and scaled to it.
//
// The file is in the renderer's frame: the figure faces right, front-view
// limbs are its near side (picture-right). 100 px = 1 head-unit, ground at
// y = 0.
import { json, writeOut } from './lib.mjs';
import { add, sub, mul } from '../src/geom.js';

const id = process.argv[2] || 'male';
const J = json('data/parts.json');
const K = 100;
const M = J.parts[id];
if (!M) throw new Error(`no parts "${id}" in data/parts.json`);
const node = (T, i) => T[i][0];
const at = (W, idx, T) => idx.map((i) => node(T, i)).reduce((acc, p, k) => add(acc, mul(p, W[k])), [0, 0]);
// a joint as stored (a mix of three torso nodes, or a point on a torso edge)
const mix = (a, T, mirror) => {
  if (a.edge) {
    const [i, j] = mirror ? a.edge.map((n) => mirror[n]) : a.edge;
    const A = node(T, i), d = sub(node(T, j), A), v = mirror ? -a.v : a.v;
    return add(add(A, mul(d, a.u)), mul([-d[1], d[0]], v));
  }
  return at(a.w, mirror ? a.idx.map((i) => mirror[i]) : a.idx, T);
};
const moveSegs = (segs, o, flipY = false) => segs.map((s) => s.map((p) => add(o, flipY ? [-p[0], -p[1]] : p)));

// joints, standing straight (pelvis at 0,0, in head-units)
const T = M.torso.front;
const shoulder = mix(M.attach.shoulder, T);
const hip = mix(M.attach.hip, T);
const neckBase = mix(M.attach.neck, T);
const elbow = add(shoulder, [0, M.upperArm.len]);
const wrist = add(elbow, [0, M.forearm.len]);
const knee = add(hip, [0, M.thigh.len]);
const ankle = add(knee, [0, M.shin.len]);
const neckTop = add(neckBase, [0, -M.neck.len]);

// side view, assembled to the right on its own pelvis: the side torso with
// the side-bend torso on it, the side foot on its own ankle
const SX = 2.8;                                          // side pelvis, head-units right of the front
const sideOf = (segs) => moveSegs(segs, [SX, 0]);
const TS = M.torso.side;
// side-view joints: the model's own (attachSide), or first guesses taken
// from the front's, each at the same height as its front-view partner
const sideAt = (k, far) => {
  const a = M.attachSide?.[k];
  if (a) return mix(a, TS);
  return mix(M.attach[k === 'shoulderFar' ? 'shoulder' : k], TS, far ? M.mirror : null);
};
const level = (p, q) => [p[0], q[1]];                    // keep x, take the front partner's y
const sHip0 = M.attachSide ? sideAt('hip') : [(sideAt('hip')[0] + sideAt('hip', true)[0]) / 2, 0];
const sHip = add(level(sHip0, hip), [SX, 0]);            // one hip point for both legs
const sShoulder = add(M.attachSide ? sideAt('shoulder') : level(sideAt('shoulder'), shoulder), [SX, 0]);
const sShoulderFar = add(M.attachSide ? sideAt('shoulderFar') : level(sideAt('shoulder', true), shoulder), [SX, 0]);
const sNeck = add(M.attachSide ? sideAt('neck') : level(sideAt('neck'), neckBase), [SX, 0]);
const sElbow = add(sShoulder, [0, M.upperArm.len]), sWrist = add(sElbow, [0, M.forearm.len]);
const sKnee = add(sHip, [0, M.thigh.len]), sAnkle = add(sKnee, [0, M.shin.len]);
const sNeckTop = add(sNeck, sub(neckTop, neckBase));

const parts = {
  front: {
    torso: M.torso.front,
    neck: moveSegs(M.neck.segs, neckBase, true),            // bone points up: turn the down-frame over
    'upper-arm': moveSegs(M.upperArm.front, shoulder),
    forearm: moveSegs(M.forearm.front, elbow),
    hand: moveSegs(M.hand, wrist),                         // size guide only
    thigh: moveSegs(M.thigh.front, hip),
    shin: moveSegs(M.shin.front, knee),
    foot: moveSegs(M.foot.front, ankle),
  },
  'front-bend': Object.fromEntries(M.torso.frontBend.map((T, i) => [i ? `torso-${i + 1}` : 'torso', T])),
  side: {
    torso: sideOf(M.torso.side),
    'upper-arm': moveSegs(M.upperArm.side, sShoulder),
    forearm: moveSegs(M.forearm.side, sElbow),
    thigh: moveSegs(M.thigh.side, sHip),
    shin: moveSegs(M.shin.side, sKnee),
    foot: moveSegs(M.foot.side, sAnkle),
  },
  'side-bend': Object.fromEntries(M.torso.sideBend.map((T, i) => [i ? `torso-${i + 1}` : 'torso', sideOf(T)])),
  end: {},
};
// end-on parts (layer end), in two columns right of the side view, each on
// its own anchor at its joint's height; the sole beside the ankle
const EX = SX + 2.4, endAt = {};
for (const [name, L, j, x] of [['upper-arm', M.upperArm, 'shoulder', 0], ['forearm', M.forearm, 'elbow', 0], ['thigh', M.thigh, 'hip', 0.9], ['shin', M.shin, 'knee', 0.9]]) {
  if (!L.end) continue;
  const at = [EX + x, { shoulder, elbow, hip, knee }[j][1]];
  parts.end[name] = moveSegs(L.end, at); endAt[`end-${j}`] = at;
}
if (M.foot.end) {
  const at = [EX + 1.2, ankle[1] - 0.34];
  parts.end.foot = moveSegs(M.foot.end.up, at); endAt['end-ankle'] = at; endAt['end-toe'] = add(at, M.foot.end.toe);
}
const anchors = { shoulder, elbow, wrist, hip, knee, ankle, 'neck-base': neckBase, 'neck-top': neckTop,
  'side-shoulder': sShoulder, 'side-shoulder-far': sShoulderFar, 'side-elbow': sElbow, 'side-wrist': sWrist,
  'side-hip': sHip, 'side-knee': sKnee, 'side-ankle': sAnkle, 'side-neck-base': sNeck,
  toe: add(ankle, M.toe?.front ?? [0.35, 0.25]), 'side-toe': add(sAnkle, M.toe?.side ?? [0.6, 0.25]),
  head: add(neckTop, M.headAt?.front ?? [0, -0.21]), 'side-head': add(sNeckTop, M.headAt?.side ?? [0, -0.21]), ...endAt };
// a side anchor sits at the same height as its front partner
for (const k of Object.keys(anchors)) if (k.startsWith('side-') && anchors[k.slice(5)] && k !== 'side-shoulder-far')
  anchors[k] = [anchors[k][0], anchors[k.slice(5)][1]];
anchors['side-shoulder-far'] = [anchors['side-shoulder-far'][0], anchors.shoulder[1]];

// ground at y = 0 (the lowest foot point), pelvis at x = 0
const lowest = Math.max(...[...parts.front.foot, ...parts.side.foot].flat().map((p) => p[1]));
const px = (p) => [p[0] * K, (p[1] - lowest) * K];
const f = (v) => +v.toFixed(2);
const P = (p) => `${f(px(p)[0])} ${f(px(p)[1])}`;
const onLine = ([a, b, c, d]) => [[b, 1 / 3], [c, 2 / 3]].every(([q, t]) =>
  Math.hypot(q[0] - (a[0] + (d[0] - a[0]) * t), q[1] - (a[1] + (d[1] - a[1]) * t)) < 1e-3);
const pathD = (segs) => `M ${P(segs[0][0])} ` + segs.map((s) => (onLine(s) ? `L ${P(s[3])}` : `C ${P(s[1])} ${P(s[2])} ${P(s[3])}`)).join(' ') + ' Z';

const style = 'fill:#b08a6a;fill-opacity:0.35;stroke:#241f1c;stroke-width:1';
const bendStyle = 'fill:#b06a6a;fill-opacity:0.2;stroke:#a03030;stroke-width:1;stroke-dasharray:5 3';
let body = '';
for (const [layer, items] of Object.entries(parts)) {
  if (!Object.keys(items).length) continue;
  const bend = layer.endsWith('bend');                  // drawn over the straight torso, red dashed
  body += `  <g id="${layer}" inkscape:groupmode="layer" inkscape:label="${layer}">\n`;
  for (const [name, segs] of Object.entries(items))
    body += `    <path id="${layer}-${name}" inkscape:label="${name}" style="${bend ? bendStyle : style}" d="${pathD(segs)}"/>\n`;
  body += '  </g>\n';
}
body += '  <g id="anchors" inkscape:groupmode="layer" inkscape:label="anchors">\n';
for (const [name, p] of Object.entries(anchors))
  body += `    <circle id="anchor-${name}" inkscape:label="${name}" cx="${f(px(p)[0])}" cy="${f(px(p)[1])}" r="4" style="fill:#d02020"/>\n`;
body += '  </g>\n';

const all = Object.values(parts).flatMap((o) => Object.values(o)).flat(2).map(px);
const pad = 40;
const x0 = f(Math.min(...all.map((p) => p[0])) - pad), y0 = f(Math.min(...all.map((p) => p[1])) - pad);
const w = f(Math.max(...all.map((p) => p[0])) + pad - x0), h = f(Math.max(...all.map((p) => p[1])) + pad - y0);

const svg = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!-- ${id} body parts for the drawn-parts renderer (src/parts.js).
     Generated by tools/export-parts.mjs from data/parts.json; edit it here,
     then run tools/import-parts.mjs.

     The figure faces right; front-view limbs are its near side (picture-right).
     Every part is at rotation 0: limbs and hands hang straight down, the
     neck points up, feet are flat. Parts that share a joint sit on the same
     anchor: hands on the wrist, the foot on the ankle, and the bent torsos
     (red dashed, layers front-bend / side-bend: torso, torso-2, ... from
     least to most bent) on the straight one.
     The side view stands to the right with its own parts and anchors
     (side-...); a side anchor sits at the same height as its front partner,
     and one side-hip serves both legs. As the figure turns, each side part
     is blended with its front partner, so it keeps the same number of edges
     in the same order.

     hand: one hand only (the open hand), a size guide: the hand shapes are
     drawn in data/parts/fingers.svg, and scaled to this hand's size.

     Labels: torso, neck (front only), upper-arm, forearm, hand, thigh,
     shin, foot.
     anchors: shoulder, elbow, wrist, hip, knee, ankle, neck-base, neck-top,
     side-shoulder, side-shoulder-far, side-elbow, side-wrist, side-hip,
     side-knee, side-ankle, side-neck-base; toe, side-toe (tip of each foot;
     the front foot points its toes at the viewer), head, side-head (centre
     of the head) (the circle centre counts).

     end: upper-arm, forearm, thigh, shin seen end-on (pointing at the
     viewer), each round one anchor where its bone projects to a point
     (end-shoulder, end-elbow, end-hip, end-knee); the foot with its sole
     toward the viewer on end-ankle, end-toe at its toe tip. Same number
     of edges as the front / side partners. The renderer blends front,
     side and end by where each part points (src/parts.js, dpLook).
     100 px = 1 head-unit; ground at y = 0. -->
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
     width="${w}" height="${h}" viewBox="${x0} ${y0} ${w} ${h}">
<line x1="${x0}" x2="${f(x0 + w)}" y1="0" y2="0" stroke="#c9bfae" stroke-width="1"/>
${body}</svg>
`;
console.log(writeOut(`data/parts/${id}.svg`, svg));
