import { test } from 'node:test';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { renderPanel, panelHeight, svgInner, findPose, PANEL_W, MAN } from '../src/scene.js';
import { loadAssets, loadSections } from '../tools/lib.mjs';
import { buildShapes, characterLook } from '../src/figure.js';

const assets = loadAssets();
const xOf = (svg, n) => [...svg.matchAll(/<g transform="translate\(([-\d.e]+) ([-\d.e]+)\) scale\(/g)].map((m) => +m[1])[n];

test('panel height is tall × width (1.5, 1, 0.6), with a fallback', () => {
  assert.equal(panelHeight({}), 540);
  assert.equal(panelHeight({ tall: 1 }), 360);
  assert.equal(panelHeight({ tall: 0.6 }), Math.round(0.6 * PANEL_W));
  assert.equal(panelHeight({ tall: 2 }), 540);            // nothing taller than 1.5
  assert.equal(panelHeight({ tall: -1 }), 540);
  assert.equal(renderPanel({ tall: 'big' }, assets).issues.length, 1);
  assert.equal(renderPanel({ tall: 2 }, assets).issues.length, 1);
  assert.equal(renderPanel({ size: 0.5 }, assets).issues.length, 1);  // the old field
});

test('every committed panel renders without issues (placeholders aside)', () => {
  for (const sec of loadSections()) for (const { id, def } of sec.panels) {
    const r = renderPanel(def, assets, { id });
    assert.deepEqual(r.issues.filter((m) => !/placeholder/.test(m)), [], id);
    assert.match(r.svg, /^<svg [^>]*viewBox="0 0 360 \d+"/);
  }
});

test('unknown names become issues, not crashes', () => {
  const r = renderPanel({ ground: 'mauve', figures: [
    { prop: 'spaceship' },
    { character: 'nobody' }, { character: 'rama', pose: 'moonwalk', depth: 'sky', at: 'far-left' },
  ] }, assets);
  const all = r.issues.join('\n');
  for (const s of ['mauve', 'nobody', 'moonwalk', 'sky', 'far-left', 'spaceship']) assert.match(all, new RegExp(s));
});

test('placement: numbers, slots and relations', () => {
  const fig = (extra) => ({ character: 'rama', pose: 'step-hang', ...extra });
  const at = (a) => xOf(renderPanel({ figures: [fig({ at: a })] }, assets).svg, 0);
  assert.equal(at(0.25), 90);
  assert.equal(at('right'), 0.8 * 360);
  assert.equal(at('off-left'), 0.05 * 360);
  assert.equal(at('off-right'), 0.95 * 360);
  const rel = (r, facing = 'right') => {
    const svg = renderPanel({ figures: [fig({ id: 'a', at: 0.5, facing }), fig({ at: { [r]: 'a' } })] }, assets).svg;
    return xOf(svg, 1) - xOf(svg, 0);
  };
  assert.ok(rel('right-of') > 0 && rel('left-of') < 0);
  assert.ok(rel('before', 'right') > 0 && rel('before', 'left') < 0);   // in front of the face
  assert.ok(rel('behind', 'right') < 0);
  assert.equal(Math.round(rel('right-of')), -Math.round(rel('left-of')));
  // with: on the same spot, where sharing a slot would space the two
  const L = renderPanel({ figures: [fig({ id: 'a', at: 'left' }), fig({ at: { with: 'a' } })] }, assets).layout;
  assert.ok(Math.abs(L[0].x - 0.2 * 360) < 1e-9 && Math.abs(L[1].x - L[0].x) < 1e-9);
  // a chain, each "with" the one before plus a nudge, listed far to near: every link settles
  const chain = [5, 4, 3, 2, 1].map((i) => fig({ id: `s${i}`, at: { with: `s${i - 1}` }, nudge: 0.05 }));
  const C = renderPanel({ figures: [...chain, fig({ id: 's0', at: 'left' })] }, assets).layout;
  assert.ok(Math.abs(C.find((o) => o.name === 's5').x - (0.2 + 5 * 0.05) * 360) < 1e-9);
});

test('depth: back figures stand higher and smaller', () => {
  const svg = renderPanel({ figures: [{ character: 'rama', depth: 'front' }, { character: 'rama', depth: 'back' }] }, assets).svg;
  const g = [...svg.matchAll(/translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)/g)].map((m) => [+m[2], +m[3]]);
  assert.ok(g[1][0] < g[0][0] && g[1][1] < g[0][1]);
});

test('missing props draw a labelled placeholder', () => {
  const r = renderPanel({ figures: [{ prop: 'cave' }] }, assets);
  assert.match(r.svg, /class="placeholder"[\s\S]*>cave</);
});

test('one list: later entries draw over earlier; legacy props/who/layer still read', () => {
  // the prop after the figure is drawn after it (a foreground); rama's
  // body colour marks the figure in the stream
  const body = '#916f6f';
  const after = renderPanel({ figures: [{ character: 'rama', pose: 'step-hang' }, { prop: 'cave' }] }, assets).svg;
  assert.ok(after.indexOf('class="placeholder"') > after.indexOf(body), 'prop after the figure draws over it');
  const before = renderPanel({ figures: [{ prop: 'cave' }, { character: 'rama', pose: 'step-hang' }] }, assets).svg;
  assert.ok(before.indexOf('class="placeholder"') < before.indexOf(body), 'prop before the figure draws behind it');
  // old form: separate props list with layer, figures with who — same render
  const legacy = renderPanel({ props: [{ prop: 'cave', layer: 'front' }], figures: [{ who: 'rama', pose: 'step-hang' }] }, assets);
  assert.equal(legacy.svg, after);
  assert.deepEqual(legacy.issues.filter((i) => !/placeholder/.test(i)), []);
  // in the one list, layer is retired
  const r = renderPanel({ figures: [{ prop: 'cave', layer: 'front' }] }, assets);
  assert.match(r.issues.join('\n'), /"layer" is retired/);
});

test('sky: a colour above the horizon, a share of the bottom square; depth "horizon" is a distance', () => {
  const r = renderPanel({ tall: 1, sky: 'blue-sky', horizon: 0.25, figures: [{ prop: 'stag-run', depth: 'horizon' }] }, assets);
  assert.match(r.svg, /<rect width="360" height="270" fill="url\(#panel-sky\)"\/>/);
  assert.ok(r.svg.includes(`<stop offset="0" stop-color="${assets.grounds.grounds['blue-sky'][0]}"/>`), 'sky gradient from grounds.json');
  // the ground's vertical gradient starts at the horizon; without a sky it spans the panel
  assert.match(renderPanel({ tall: 1, ground: 'grass', sky: 'blue-sky', horizon: 0.25 }, assets).svg, /id="panel-ground" gradientUnits="userSpaceOnUse" x1="0" y1="270" x2="0" y2="360"/);
  assert.match(renderPanel({ tall: 1, ground: 'grass' }, assets).svg, /id="panel-ground" x1="0" y1="0" x2="0" y2="1"/);
  // a hex sky (or ground) is a flat fill; a hex ground draws no gradient
  const flat = renderPanel({ ground: '#123456', sky: '#abcdef' }, assets).svg;
  assert.match(flat, /<rect width="360" height="\d+(\.\d+)?" fill="#123456"\/><rect width="360" height="[\d.]+" fill="#abcdef"\/>/);
  assert.doesNotMatch(flat, /linearGradient/);
  const y = +r.svg.match(/<g transform="translate\([-\d.]+ ([-\d.]+)\) scale\(/)?.[1];
  const u = 1.75 / 11 * 360 / MAN;
  assert.ok(Math.abs(y + 5.557 * u - 270) < 0.01, `deer at depth horizon, its feet on the horizon (${y})`);
  // a 1.5 panel: the horizon is a share of the bottom square, the sky above it taller
  assert.match(renderPanel({ sky: 'blue-sky', horizon: 0.5 }, assets).svg, /<rect width="360" height="360" fill="url\(#panel-sky\)"\/>/);
  assert.equal(renderPanel({ sky: 'nope' }, assets).issues.length, 1);
});

test('depth: a distance behind the window, closeup to horizon; top, floor, a top view; row retired; shot and zoom retired', () => {
  const propY = (depth, extra = {}, panel = {}) => {
    const r = renderPanel({ ...panel, figures: [{ prop: 'stag-run', depth, ...extra }] }, assets);
    const [, y, sc] = r.svg.match(/<g transform="translate\([-\d.]+ ([-\d.]+)\) scale\(([-\d.]+)/);
    return { top: +y, unit: +sc, bottom: +y + assets.props.props['stag-run'].size[1] * +sc, issues: r.issues };
  };
  // a 1.5 panel (540 tall): the bottom square is 360; horizon 0.5 of it.
  // The eye line e puts depth horizon (10) on the drawn horizon.
  const man = (z) => 1.75 / (1 + z) * 360 / MAN;
  const eye = (hz) => (hz + 1 / 11) / (10 / 11);
  const ground = (z, hz = 0.5) => 540 - 360 * (eye(hz) - (eye(hz) + 1) / (1 + z));
  const near = (a, b) => Math.abs(a - b) < 0.01;
  for (const [d, z] of [['closeup', 0], ['front', 1.75], ['mid', 3], ['back', 5], ['horizon', 10]]) {
    const p = propY(d);
    assert.ok(near(p.unit, man(z)) && near(p.bottom, ground(z)), `${d}`);
  }
  // closeup: a man right behind the window, the sill at his waist, his head at 75 % of the square
  assert.ok(near(propY('closeup').bottom, 540 + 360) && near(1.75 * 360 - 360, 270), 'closeup: ground a square below');
  // the same depth is the same size in a square panel and a 1.5 one
  assert.ok(near(renderPanel({ tall: 1, figures: [{ prop: 'stag-run', depth: 'mid' }] }, assets).layout[0].unit, man(3)), 'tall 1 = tall 1.5 in pixels');
  // the horizon moves every ground line with it (depth horizon on it), not a size
  assert.ok(near(propY('horizon', {}, { horizon: 0.2 }).bottom, 540 - 72) && near(propY('back', {}, { horizon: 0.2 }).bottom, ground(5, 0.2)), 'a lower horizon, lower ground lines');
  const low = renderPanel({ horizon: 0.2, figures: [{ prop: 'stag-run', depth: 'back' }] }, assets).svg;
  assert.ok(near(+low.match(/scale\(([-\d.]+)/)[1], man(5)), 'the horizon leaves sizes alone');
  // sill: the ground at the glass below the bottom edge, in window heights; the horizon stays, the near ground comes up, sizes stay
  const sillP = { horizon: 0.1, sill: 0.3 }, eL = (0.1 + 0.3 / 11) / (10 / 11);
  assert.ok(near(propY('horizon', {}, sillP).bottom, 540 - 36) && near(propY('closeup', {}, sillP).bottom, 540 + 360 * 0.3) && near(propY('mid', {}, sillP).bottom, 540 - 360 * (eL - (eL + 0.3) / 4)), 'sill: the ground at the glass, and every ground line from it');
  assert.ok(near(propY('closeup', {}, { sill: 0 }).bottom, 540), 'sill 0: the ground reaches the bottom edge');
  assert.ok(near(propY('mid', {}, sillP).unit, man(3)), 'sill leaves sizes alone');
  assert.ok(near(propY('back', {}, { horizon: 0.5, sill: 1 }).bottom, ground(5)), 'sill left out = 1: a window height below');
  assert.match(renderPanel({ sill: -1, figures: [] }, assets).issues.join(' '), /"sill" -1/);
  // the retired eye (standing men above the ground): flagged, drawn as its sill
  const oldEye = propY('mid', {}, { horizon: 0.1, eye: 0.25 });
  assert.match(oldEye.issues.join(' '), /"eye" is retired/);
  assert.ok(near(oldEye.bottom, propY('mid', {}, { horizon: 0.1, sill: 0.25 * 1.75 * 10 / 11 - 0.1 }).bottom), 'old eye: the same ground lines');
  const t = propY('top');
  assert.ok(near(t.top, 0) && near(t.unit, man(1.75)), 'top: top edge on the panel top, front size');
  const fl = propY('floor');
  assert.ok(near(fl.bottom, 540) && near(fl.unit, man(1.75)), 'floor: the bottom edge, front size');
  // a number is a distance; between -0.5 and 0, in front of the window
  for (const d of [0.5, 1, 5, -0.25]) {
    const n = propY(d);
    assert.ok(near(n.bottom, ground(d)) && near(n.unit, man(d)), `depth ${d}`);
  }
  assert.deepEqual(propY(3).unit.toFixed(6), propY('mid').unit.toFixed(6), 'a named depth is its number');
  assert.match(propY(-1).issues.join(' '), /depth -1 is nearer than -0.5/);
  // nudge moves without resizing
  const up = propY(3, { nudge: [0, 0.1] });
  assert.ok(near(up.bottom, propY(3).bottom - 36) && near(up.unit, man(3)), 'nudge [dx, dy]: shares of the width and of the window height, + up, same size');
  // the same nudge is the same shift in a square panel and a 1.5 one; in a 0.6 strip up is a share of its height
  const lay = (tall, extra = {}) => renderPanel({ tall, figures: [{ prop: 'stag-run', at: 0.5, depth: 3, ...extra }] }, assets).layout[0];
  for (const [tall, S] of [[1, 360], [1.5, 360], [0.6, 216]]) {
    const a = lay(tall), b = lay(tall, { nudge: [0.1, 0.1] }), c = lay(tall, { nudge: 0.1, scale: 3 });
    assert.ok(near(b.x - a.x, 36) && near(a.groundY - b.groundY, 0.1 * S), `tall ${tall}: nudge in shares`);
    assert.ok(near(c.x - a.x, 36) && near(c.groundY, a.groundY), `tall ${tall}: a number is across; scale does not change it`);
  }
  // a top view: a number is a height up the ground, at front size
  const tv = propY(0.5, {}, { camera: 'top' });
  assert.ok(near(tv.bottom, 270) && near(tv.unit, man(1.75)), 'camera top: no perspective');
  assert.match(propY('front', {}, { camera: 'side' }).issues.join(' '), /the only camera is "top"/);
  // the retired row: still drawn as before (a number: a height at front size), and flagged
  const old = renderPanel({ figures: [{ prop: 'stag-run', row: 0.5 }] }, assets);
  assert.match(old.issues.join(' '), /"row" is retired/);
  assert.ok(near(+old.svg.match(/translate\([-\d.]+ ([-\d.]+)\) scale\(([-\d.]+)/)[2], man(1.75)), 'old row: front size');
  assert.match(propY(0.5, { lift: 1 }).issues.join(' '), /"lift" is retired/);
  assert.equal(propY('nope').issues.filter((i) => /depth "nope"/.test(i)).length, 1);
  for (const k of ['shot', 'zoom']) assert.match(renderPanel({ [k]: 'wide' }, assets).issues.join(' '), new RegExp(`"${k}" is retired`));
});

test('entries sharing a slot and a depth stand side by side, spaced by depth, in list order; numbers are left alone', () => {
  const fig = (character, extra = {}) => ({ character, pose: 'step-hang', at: 'left', ...extra });
  const L = (figs) => renderPanel({ tall: 1, figures: figs }, assets).layout;
  const [one] = L([fig('rama')]);
  assert.ok(Math.abs(one.x - 0.2 * 360) < 1e-9, 'alone: on the slot');
  const [a, b, c] = L([fig('rama'), fig('sita'), fig('lakshman')]);
  assert.ok(Math.abs(b.x - a.x - 28.8) < 1e-9 && Math.abs(c.x - b.x - 28.8) < 1e-9, 'list order, left to right, 0.08 of the width apart');
  assert.ok(Math.abs(b.x - 0.2 * 360) < 1e-9, 'the row centred on the slot');
  // nearer, wider apart; farther, closer: in step with the size at that depth
  const gap = (depth) => { const [p, q] = L([fig('rama', { depth }), fig('sita', { depth })]); return q.x - p.x; };
  assert.ok(Math.abs(gap('closeup') - (0.03 + 0.05 * 2.75) * 360) < 1e-6 && Math.abs(gap('horizon') - (0.03 + 0.05 / 4) * 360) < 1e-6, 'the step follows the depth');
  // another depth joins the row too, at the nearest member's step; a numeric at does not; a prop does
  const [d, e] = L([fig('rama'), fig('sita', { depth: 'mid' })]);
  assert.ok(Math.abs(e.x - d.x - 28.8) < 1e-9, 'different depths: still side by side');
  const [f, g] = L([fig('rama'), { prop: 'rock-circle', at: 'left' }]);
  assert.ok(Math.abs(g.x - f.x - 28.8) < 1e-9, 'a prop is spaced as a figure is');
  // a repeat's copies follow their middle; an entry on a prop is placed by the prop
  const rep = L([fig('rama'), { prop: 'rock-circle', at: 'left', repeat: { n: 3, scale: [1, 1], rotate: [0, 0] } }]);
  const lone = L([{ prop: 'rock-circle', at: 'left', repeat: { n: 3, scale: [1, 1], rotate: [0, 0] } }]);
  for (const l of lone) assert.ok(Math.abs(rep.find((r) => r.name === l.name).x - l.x - 14.4) < 1e-9, `${l.name} moved with the middle`);
  const [, , sitter] = L([fig('rama'), { prop: 'rock-circle', at: 'left' }, { character: 'sita', pose: 'step-hang', on: 'rock-circle#stand' }]);
  assert.ok(sitter.x > 0, 'on a prop: not in the row');
  const [h, i] = L([fig('rama', { at: 0.2 }), fig('sita', { at: 0.2 })]);
  assert.ok(Math.abs(h.x - i.x) < 1e-9, 'numbers are taken as written');
  // each keeps its own nudge
  const [j, k] = L([fig('rama'), fig('sita', { nudge: 0.1 })]);
  assert.ok(Math.abs(k.x - j.x - 28.8 - 36) < 1e-6, 'the nudge is added to its place in the row');
});

test('repeat "to": the entry first, the target last, even steps between', () => {
  const run = (o) => renderPanel({ tall: 1, figures: [].concat(o) }, assets);
  const by = (r) => Object.fromEntries(r.layout.map((l) => [l.name, l]));
  const near = (a, b, m) => assert.ok(Math.abs(a - b) < 1e-6, `${m}: ${a} ${b}`);
  const rock = { prop: 'rock-square', id: 's', scale: 1.5, at: 0.1, depth: 1.75 };
  // into the distance: even in depth, on the straight line between the two points, the last on the target
  const r = run([{ ...rock, repeat: { n: 4, to: { at: 0.6, depth: 10 } } }, { character: 'monkey1', pose: 'step-hang', on: 's-2#stand' }]);
  assert.deepEqual(r.issues, []);
  const L = by(r), [end] = run({ ...rock, at: 0.6, depth: 10 }).layout;
  near(L['s-3'].x, end.x, 'x'); near(L['s-3'].groundY, end.groundY, 'ground'); near(L['s-3'].unit, end.unit, 'size');
  near(L['s-1'].entry.depth, 1.75 + 8.25 / 3, 'depth');
  for (const k of ['s-1', 's-2']) near((L[k].x - L.s.x) / (end.x - L.s.x), (L[k].groundY - L.s.groundY) / (end.groundY - L.s.groundY), `${k} on the line`);
  // drawn farthest first; a figure on a copy takes its depth
  assert.deepEqual(r.layout.slice(0, 4).map((l) => l.name), ['s-3', 's-2', 's-1', 's']);
  near(L.monkey1.unit, L['s-2'].rowUnit, 'depth of the copy');
  assert.deepEqual(run({ ...rock, depth: 10, repeat: { n: 3, to: { depth: 'front' } } }).layout.map((l) => l.name), ['s', 's-1', 's-2']);
  // anything else the target names, linearly; what it leaves out stays
  const M = by(run({ ...rock, nudge: [0, 0.1], color: 'black', repeat: { n: 3, to: { at: 'right', scale: 0.5, rotate: 90, nudge: [0, 0.5], color: 'white' } } }));
  const { entry: m } = M['s-1'], { entry: z } = M['s-2'];
  near(m.at, 0.45, 'at'); near(m.scale, 1, 'scale'); near(m.rotate, 45, 'rotate'); near(m.nudge[1], 0.3, 'nudge');
  assert.deepEqual([z.at, z.scale, z.rotate, z.nudge, z.color, z.depth], [0.8, 0.5, 90, [0, 0.5], '#ffffff', 1.75]);
  assert.equal(m.color, '#919191');
  // a range beside it varies the copies on top
  near(by(run({ ...rock, repeat: { n: 3, scale: [2, 2], to: { scale: 0.5 } } }))['s-2'].entry.scale, 1, 'varied');
  for (const [bad, why] of [[{ to: {} }, /takes what the last copy has/], [{ to: { size: 2 } }, /takes what/], [{ to: { at: 0.5, size: 2 } }, /does not take "size"/],
    [{ to: { depth: 'top' } }, /"depth" takes/], [{ gap: 1, to: { at: 0.5 } }, /"gap" does nothing/], [{ color: ['black', 'white'], to: { color: 'red' } }, /give one/], [{ to: { color: 'nope' } }, /"color" takes/]])
    assert.match(run({ ...rock, repeat: { n: 3, ...bad } }).issues.join(' '), why, JSON.stringify(bad));
  assert.match(run([{ prop: 'throne-ayodhya', at: 0.5 }, { ...rock, on: 'throne-ayodhya#seat', repeat: { to: { at: 0.5 } } }]).issues.join(' '), /"at" does nothing with "on"/);
});

test('"on": a figure sits on the prop\'s seat, at its row (not the prop\'s scale); mirrored props mirror the seat', () => {
  const seat = assets.props.props['throne-ayodhya'].anchors.seat;
  // the hips: the underside of the thighs at the pelvis, in the figure's frame
  const kingPose = JSON.parse(JSON.stringify(findPose(assets, 'sit-armknee').pose));
  const kingLook = characterLook(assets.characters.characters.find((c) => c.id === 'dasharatha'), assets.characters.colors, assets.faces);
  const { joints: kj, shapes: ks } = buildShapes(assets.species[kingLook.species], kingPose, kingLook.outfit, 'side', kingLook.bodyScale, kingLook.who);
  const hipsY = Math.max(...ks.filter((s) => /-thigh$/.test(s.part || '')).flatMap((s) => s.pts).filter((q) => Math.abs(q[0] - kj.spine.pelvis[0]) <= 0.25).map((q) => q[1]));
  for (const facing of ['right', 'left']) {
    const r = renderPanel({ figures: [{ prop: 'throne-ayodhya', at: 0.5, depth: 'mid', facing }, { character: 'dasharatha', pose: 'sit-armknee', on: 'throne-ayodhya' }] }, assets);
    assert.deepEqual(r.issues.filter((i) => !/placeholder/.test(i)), []);
    const [, fy, fs] = r.svg.match(/data-panel[\s\S]*?<\/g><g transform="translate\([-\d.]+ ([-\d.]+)\) scale\(([-\d.]+)/) || [];
    const unit = 1.75 / 4 * 360 / MAN, top = 540 - 360 * (0.65 - 1.65 / 4) - assets.props.props['throne-ayodhya'].size[1] * unit;
    assert.ok(Math.abs(+fy + hipsY * unit - (top + seat[1] * unit)) < 0.01, `${facing}: the hips on the seat`);
    assert.ok(Math.abs(Math.abs(+fs) - unit) < 1e-9);
  }
  assert.equal(renderPanel({ figures: [{ character: 'rama', pose: 'sit-armknee', on: 'throne-ayodhya' }] }, assets).issues.length, 1);
  // nudge moves a seated figure off the seat, and a nudged prop carries its sitter
  const at = (figs) => renderPanel({ figures: figs }, assets).svg.match(/data-panel[\s\S]*?<\/g><g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)/).slice(1).map(Number);
  const throne = { prop: 'throne-ayodhya', at: 0.5, depth: 'mid' }, king = { character: 'dasharatha', pose: 'sit-armknee', on: 'throne-ayodhya' };
  const [x0, y0, u] = at([throne, king]);
  const [x1, y1] = at([throne, { ...king, nudge: [0.05, 0.1] }]);
  assert.ok(Math.abs(x1 - x0 - 18) < 0.01 && Math.abs(y0 - y1 - 36) < 0.01, 'nudge on a seated figure');
  const [x2, y2] = at([{ ...throne, nudge: [0.1, 0.1] }, king]);
  assert.ok(Math.abs(x2 - x0 - 36) < 0.01 && Math.abs(y0 - y2 - 36) < 0.01, 'the sitter follows a nudged prop');
  // a bigger throne does not make a bigger king: the sitter keeps its depth's size × its own scale
  assert.equal(at([{ ...throne, scale: 2 }, king])[2], u, 'the prop\'s scale stays with the prop');
  assert.ok(Math.abs(at([{ ...throne, scale: 2 }, { ...king, scale: 0.5 }])[2] - u / 2) < 1e-9, 'the figure\'s own scale');
  assert.match(renderPanel({ figures: [throne, { ...king, at: 0.2, depth: 'back' }] }, assets).issues.join(' '), /"at" does nothing with "on"[\s\S]*"depth" does nothing with "on"/);
});

test('"on" a figure: a carried prop on its hands, head or shoulder, from the skeleton', () => {
  const look = characterLook(assets.characters.characters.find((c) => c.id === 'hanuman'), assets.characters.colors, assets.faces);
  const pose = JSON.parse(JSON.stringify(findPose(assets, 'arch-overhead').pose));
  const num = (v) => +v;
  for (const [view, facing] of [['front', 'right'], ['side', 'right'], ['side', 'left']]) {
    const { joints } = buildShapes(assets.species.monkey, pose, look.outfit, view, look.bodyScale, look.who);
    const r = renderPanel({ figures: [
      { character: 'hanuman', id: 'h', pose: 'arch-overhead', facing: view === 'front' ? 'front' : facing, at: 0.4, depth: 'mid' },
      { prop: 'rock-circle', on: 'h#hands', scale: 0.5 },
    ] }, assets);
    assert.deepEqual(r.issues, [], view);
    const [fx, fy, fu] = r.svg.match(/data-panel[\s\S]*?<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)/).slice(1).map(num);
    // the rock's group: the last one that is not the figure's (its fingers are drawn again over the rock)
    const [px, py, pu] = [...r.svg.matchAll(/<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+) /g)].map((m) => m.slice(1).map(num)).filter(([x, y]) => x !== fx || y !== fy).at(-1);
    const size = assets.props.props['rock-circle'].size, f = facing === 'left' ? -1 : 1;
    const mid = [(joints.near.grip[0] + joints.far.grip[0]) / 2, (joints.near.grip[1] + joints.far.grip[1]) / 2];
    // the rock's bottom centre on the hands' midpoint, at the carrier's depth × its own scale
    const u = Math.abs(fu);
    assert.ok(Math.abs(Math.abs(pu) - u * 0.5) < 1e-9, `${view}: the depth's size × scale`);
    // (the rock keeps its own facing: right)
    assert.ok(Math.abs(px + size[0] * Math.abs(pu) / 2 - (fx + f * mid[0] * u)) < 1e-6, `${view} ${facing}: centred between the hands`);
    assert.ok(Math.abs(py + size[1] * Math.abs(pu) - (fy + mid[1] * u)) < 1e-6, `${view} ${facing}: resting on them`);
  }
  // the others place without issues; a wrong anchor and a circle are flagged
  for (const a of ['hand-right', 'hand-left', 'head', 'shoulder'])
    assert.deepEqual(renderPanel({ figures: [{ character: 'rama', pose: 'step-hang' }, { prop: 'rock-circle', on: `rama#${a}`, scale: 0.3 }] }, assets).issues, [], a);
  assert.match(renderPanel({ figures: [{ character: 'rama', pose: 'step-hang' }, { prop: 'rock-circle', on: 'rama#knee' }] }, assets).issues.join(' '), /a figure's anchor is #hand-right/);
  assert.match(renderPanel({ figures: [{ character: 'rama', id: 'a', pose: 'step-hang', on: 'b#shoulder' }, { character: 'sita', id: 'b', pose: 'step-hang', on: 'a#shoulder' }] }, assets).issues.join(' '), /goes round in a circle/);
});

test('a foreground: a band of ground in the list; "on" stands entries on its line at their own x', () => {
  const fg = { foreground: [0.1, 0.3], color: '#667456' };
  const place = (figs) => renderPanel({ tall: 1, figures: figs }, assets);
  const feet = (svg) => [...svg.matchAll(/<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)/g)].map((m) => m.slice(1).map(Number));
  // the band: from the bottom edge up to the line, drawn at its place in the list
  const r = place([{ character: 'rama', pose: 'step-hang', at: 0.5 }, fg]);
  assert.deepEqual(r.issues, []);
  assert.ok(r.svg.endsWith('<path d="M0 360L0 324L360 252L360 360Z" fill="#667456"/></svg>'), 'drawn last: over the figure before it');
  // on a level band: the line's height at x, front size; nudge dy from the line
  const level = { foreground: 0.15, color: '#667456' };
  const [[x, y, u]] = feet(place([level, { character: 'rama', pose: 'step-hang', at: 0.25, on: 'foreground' }]).svg);
  assert.ok(Math.abs(x - 90) < 1e-6 && Math.abs(y - 360 * 0.85) < 1e-6, 'feet on the line');
  const [[, y2]] = feet(place([level, { character: 'rama', pose: 'step-hang', at: 0.25, on: 'foreground', nudge: [0, -0.1] }]).svg);
  assert.ok(Math.abs(y2 - y - 36) < 1e-6, 'nudge [0, -0.1]: a tenth of the window below the line');
  // on a slope: across nudge, the feet follow the line; a figure on its feet
  // sits a little below the line at its x (no planted foot over the line),
  // a seated or turned one does not
  const onSlope = (f) => feet(place([fg, { character: 'rama', on: 'foreground', ...f }]).svg)[0];
  const [, ys] = onSlope({ pose: 'step-hang', at: 0.25 });
  const [x3, y3] = onSlope({ pose: 'step-hang', at: 0.25, nudge: [0.1, 0] });
  const lineAt = (px) => 360 * (1 - (0.1 + 0.2 * px / 360));
  assert.ok(Math.abs(x3 - 90 - 36) < 1e-6 && Math.abs((y3 - lineAt(x3)) - (ys - lineAt(90))) < 1e-6, 'along the slope');
  assert.ok(ys - lineAt(90) > 1, 'on a slope a standing figure is lowered');
  assert.ok(Math.abs(onSlope({ pose: 'sit-hang', at: 0.25 })[1] - lineAt(90)) < 1e-6, 'seated: on the line');
  // a 1.5 panel: the line is a share of the window height (360), as the horizon; above 1 is in the sky
  const tallBand = renderPanel({ figures: [{ foreground: [0.5, 1.2], color: '#667456' }] }, assets).svg;
  assert.ok(tallBand.endsWith('<path d="M0 540L0 360L360 108L360 540Z" fill="#667456"/></svg>'), 'a 1.5 panel: shares of the bottom square');
  // the retired row on a foreground is flagged; depth there sets the size only; a band takes its own "id"
  assert.match(place([fg, { character: 'rama', pose: 'step-hang', on: 'foreground', row: 'mid' }]).issues.join(' '), /"row" does nothing on a foreground/);
  const deep = place([level, { character: 'rama', pose: 'step-hang', at: 0.25, on: 'foreground', depth: 3.5 }]);
  assert.deepEqual(deep.issues, []);
  const [[, yd]] = feet(deep.svg);
  assert.ok(Math.abs(yd - y) < 1e-6, 'depth on a foreground: the feet stay on the line');
  assert.ok(Math.abs(deep.layout.at(-1).unit - 1.75 / 4.5 * 360 / MAN) < 1e-9, 'depth on a foreground: the size is the depth\'s');
  assert.deepEqual(place([{ ...fg, id: 'hill' }, { character: 'rama', pose: 'step-hang', on: 'hill' }]).issues, []);
  assert.match(place([{ foreground: 'x', color: 'forest' }]).issues.join(' '), /takes \[left, right\]/);
});

test('a "hand" anchor: the figure hangs by its higher hand, or the one "hand" names', () => {
  const wall = { prop: 'city-side', at: 0.5, depth: 'front' }, def = assets.props.props['city-side'];
  const fig = (extra) => ({ character: 'hanuman', pose: 'leap-reach', on: 'city-side#hand', ...extra });
  const r = renderPanel({ tall: 1, figures: [wall, fig({})] }, assets);
  assert.deepEqual(r.issues, []);
  const [, fx, fy, fs] = r.svg.match(/<\/g><g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)/).map(Number);
  // where the anchor is in the panel
  const unit = fs, H = 360, ground = H - 360 * (0.65 - 1.65 / 2.75), top = ground - def.size[1] * unit;
  const ax = 180 + (def.anchors.hand[0] - def.size[0] / 2) * unit, ay = top + def.anchors.hand[1] * unit;
  const pose = JSON.parse(JSON.stringify(findPose(assets, 'leap-reach').pose));
  const look = characterLook(assets.characters.characters.find((c) => c.id === 'hanuman'), assets.characters.colors, assets.faces);
  const { joints } = buildShapes(assets.species[look.species], pose, look.outfit, 'side', look.bodyScale, look.who);
  const g = [joints.near.grip, joints.far.grip].sort((a, b) => a[1] - b[1])[0];
  assert.ok(Math.abs(fx + g[0] * unit - ax) < 1e-6 && Math.abs(fy + g[1] * unit - ay) < 1e-6, 'the higher grip on the anchor');
  assert.match(renderPanel({ figures: [fig({ hand: 'left', on: undefined })] }, assets).issues.join(' '), /"hand" picks the hand/);
  assert.match(renderPanel({ figures: [wall, { prop: 'stag-stand', on: 'city-side#hand' }] }, assets).issues.join(' '), /takes a figure/);
});

test('a prop with a "feet" anchor stands on it, facing either way', () => {
  const rock = { prop: 'rock-circle', at: 0.5 }, def = assets.props.props['vulture-lookback'];
  const rd = assets.props.props['rock-circle'];
  for (const facing of ['right', 'left']) {
    const r = renderPanel({ tall: 1, figures: [rock, { prop: 'vulture-lookback', facing, on: 'rock-circle#stand' }] }, assets);
    assert.deepEqual(r.issues, []);
    const g = [...r.svg.matchAll(/<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)(?: ([-\d.]+))?\)/g)].map((m) => m.slice(1).map(Number));
    const [rx, ry, ru] = g[0], [vx, vy, vs] = g[1];
    // the rock's stand anchor, and the vulture's feet, in the panel
    const ax = rx + rd.anchors.stand[0] * ru, ay = ry + rd.anchors.stand[1] * ru;
    const fx = vx + def.anchors.feet[0] * vs, fy = vy + def.anchors.feet[1] * Math.abs(vs);
    assert.ok(Math.abs(fx - ax) < 1e-6 && Math.abs(fy - ay) < 1e-6, `${facing}: feet (${fx}, ${fy}) on the anchor (${ax}, ${ay})`);
  }
});

test('a seat anchor takes the hips, a stand anchor the feet', () => {
  const rock = { prop: 'rock-square', at: 0.5, scale: 0.5 };
  const y = (on) => +renderPanel({ figures: [rock, { character: 'sita', pose: 'chair-grief', on }] }, assets).svg.match(/<\/g><g transform="translate\([-\d.]+ ([-\d.]+)\) scale\(/)[1];
  const def = assets.props.props['rock-square'];
  assert.equal(def.anchors.seat[1], def.anchors.stand[1]);       // the same point on this rock
  assert.ok(y('rock-square#seat') - y('rock-square#stand') > 0.5 * 0.08 * 540 / MAN, 'seated: the feet hang below the seat');
});

test('rotate on a figure: about its anchor when on a prop; else about its centre, standing on its turned box', () => {
  const wall = { prop: 'city-side', at: 0.5, scale: 2.8972, depth: -0.2703 };
  const fig = { character: 'hanuman', pose: 'crawl-onhands', facing: 'left', on: 'city-side#hand', scale: 0.09 };
  const plain = renderPanel({ tall: 1.5, figures: [wall, fig] }, assets);
  const turned = renderPanel({ tall: 1.5, figures: [wall, { ...fig, rotate: 90 }] }, assets);
  assert.deepEqual(turned.issues, []);
  const [, px, py] = turned.svg.match(/<g transform="rotate\(90 ([-\d.]+) ([-\d.]+)\)">/).map(Number);
  // the pivot is the gripping hand, so the grip stays put
  assert.ok(px > 0 && py > 0);
  assert.ok(turned.svg.includes(plain.svg.slice(plain.svg.indexOf('</g><g') + 4, plain.svg.lastIndexOf('</svg>'))), 'the figure itself unchanged inside the turn');
  const free = renderPanel({ figures: [{ character: 'rama', pose: 'step-hang', at: 0.5, rotate: 90 }] }, assets).svg;
  assert.match(free, /<g transform="translate\(0 [-\d.]+\) rotate\(90 180 [-\d.]+\)">/);
  assert.equal(renderPanel({ figures: [{ character: 'rama', pose: 'step-hang', at: 0.5, rotate: 0 }] }, assets).svg,
    renderPanel({ figures: [{ character: 'rama', pose: 'step-hang', at: 0.5 }] }, assets).svg);
});

test('two panels on one page never share an id', () => {
  const a = renderPanel({ figures: [{ character: 'rama' }] }, assets, { id: '01.01' }).svg;
  const b = renderPanel({ figures: [{ character: 'rama' }] }, assets, { id: '01.02' }).svg;
  const ids = (s) => [...s.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(ids(a).filter((x) => ids(b).includes(x)), []);
});

test('svgInner keeps the drawing, drops the guide layer and editor markup', () => {
  const src = `<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="x">
    <sodipodi:namedview id="nv"/><metadata>m</metadata><!-- note -->
    <g inkscape:label="guide"><rect width="1" height="1"/></g>
    <g inkscape:groupmode="layer" inkscape:label="hills"><path d="M0 0L1 1"/></g></svg>`;
  const out = svgInner(src);
  assert.match(out, /<path d="M0 0L1 1"\/>/);
  for (const s of ['namedview', 'metadata', 'note', 'rect', 'inkscape:']) assert.ok(!out.includes(s), s);
  assert.equal(svgInner(''), '');
});

test('a character without a drawn face is an issue (no generated fallback)', () => {
  const noFace = { ...assets, faces: { faces: {} } };
  const r = renderPanel({ figures: [{ character: 'rama' }, { character: 'sita', facing: 'front' }] }, noFace);
  assert.match(r.issues.join('\n'), /rama\): no drawn face/);
  assert.match(r.issues.join('\n'), /sita\): no drawn face/);
});

test('MAN is the drawn male standing straight (feet to head top)', async () => {
  const { renderFigure } = await import('../src/figure.js');
  const p = JSON.parse(JSON.stringify(findPose(assets, 'walk-swing').pose));
  p.spine = { lean: 0, chest: 0, neck: 0, head: 0, turn: 0 };
  for (const s of ['right', 'left']) {
    Object.assign(p[s].leg, { hip: 0, knee: 0, ankle: 0, out: 0, kneeOut: 0, toe: 0 });
    Object.assign(p[s].arm, { shoulder: 0, elbow: 0, wrist: 0, out: 0, elbowOut: 0, twist: 0 });
  }
  const { bbox } = renderFigure(assets.species.male, p, { scale: 1 });
  assert.ok(Math.abs(bbox.y1 - bbox.y0 - MAN) < 0.1, `drawn male is ${(bbox.y1 - bbox.y0).toFixed(2)} head-units, MAN is ${MAN}`);
});

test('every panel tag is listed in docs/panels/layouts.md (Tags)', () => {
  const md = readFileSync(join(import.meta.dirname, '../docs/panels/layouts.md'), 'utf8');
  const listed = new Set([...md.matchAll(/^\| `([a-z-]+)` \|/gm)].map((m) => m[1]));
  for (const sec of loadSections()) for (const { id, def } of sec.panels)
    for (const t of def.tags || []) assert.ok(listed.has(t), `${id}: tag ${t} is not in docs/panels/layouts.md`);
});

// The panel writer's docs cite panels and poses as examples; a renumbered
// or deleted panel, or a pose name that no longer composes, makes them lie.
test('docs/panels cite only panels and <base>-<gesture> poses that exist', () => {
  const dir = join(import.meta.dirname, '../docs/panels');
  const ids = new Set(loadSections().flatMap((sec) => sec.panels.map((p) => p.id)));
  const data = (f, k) => new Set(Object.keys(JSON.parse(readFileSync(join(import.meta.dirname, '../data', f), 'utf8'))[k]));
  const B = data('bases.json', 'bases'), G = data('gestures.json', 'gestures');
  // hyphenated words that start with a base name and are not poses: anchors, props, English
  const props = new Set(readdirSync(join(import.meta.dirname, '../data/props')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4)));
  const notPoses = new Set(['stand-left', 'stand-right', 'stand-low', 'stand-high', 'stand-in', ...props]);
  const bad = [];
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
    // language.md's Ids section explains ids with made-up ones
    const md = readFileSync(join(dir, f), 'utf8').replace(/### Ids\n[\s\S]*?(?=\n##)/, '');
    for (const [id] of md.matchAll(/(?<![\w.])\d\d\.\d\d[a-z]*(?![\w.])/g)) if (!ids.has(id)) bad.push(`${f}: panel ${id}`);
    for (const [w, b, g] of md.matchAll(/(?<![\w.#/-])([a-z]+)-([a-z]+)(?![\w-])/g))
      if (!notPoses.has(w) && B.has(b) !== G.has(g)) bad.push(`${f}: pose ${w}`);
  }
  assert.deepEqual(bad, []);
});

test('a figure sets "mouth" only to override its gesture\'s mouth', () => {
  const G = JSON.parse(readFileSync(join(import.meta.dirname, '../data/gestures.json'), 'utf8')).gestures;
  for (const sec of loadSections()) for (const { id, def } of sec.panels)
    for (const e of def.figures || []) {
      const g = e.pose?.includes('-') && G[e.pose.slice(e.pose.indexOf('-') + 1)];
      if (e.mouth != null && g) assert.notEqual(e.mouth, g.mouth ?? 2,
        `${id} ${e.id || e.character} (${e.pose}): mouth ${e.mouth} is already the gesture's — leave it out`);
    }
});

test('a panel may name any <base>-<gesture>: composed from its base and gesture', async () => {
  const { composePoses } = await import('../src/compose.js');
  const D = assets.poseParts;
  const r = renderPanel({ figures: [{ character: 'rama', pose: 'stepwide-unicorn' }] }, assets);
  assert.deepEqual(r.issues, []);
  assert.deepEqual(findPose(assets, 'stepwide-unicorn').pose, composePoses(assets.species.male, D.bases, D.gestures, ['stepwide-unicorn'])[0]);
  assert.equal(findPose(assets, 'step-hang').pose, findPose(assets, 'step-hang').pose, 'composed once per asset set');
  // an unknown half is named, and the figure falls back to step-hang
  const bad = renderPanel({ figures: [{ character: 'rama', pose: 'stepwide-wave2' }, { character: 'rama', pose: 'hop-unicorn' }] }, assets);
  assert.match(bad.issues[0], /no gesture "wave2"/);
  assert.match(bad.issues[1], /no base "hop"/);
});

test('"repeat": a prop drawn several times, the entry in the middle, copies of seeded random size and turn behind', () => {
  const w = assets.props.props['rock-circle'].size[0];
  const rock = { prop: 'rock-circle', at: 0.5, depth: 'mid' };
  // a copy stands beside the middle: here as a hand-written nudge (a share of the width; u: a head-unit at depth mid)
  const u = 1.75 / 4 * 360 / MAN / 360;
  // numbers to 6 decimals: the copies' sums may differ from a hand-written nudge in the last digit
  const svg = (figs) => { const r = renderPanel({ tall: 1, figures: figs }, assets); assert.deepEqual(r.issues, []); return r.svg.replace(/\d+\.\d+/g,(n) => (+n).toFixed(6)); };
  // a fixed range leaves nothing to chance: every copy that size and turn, edge to edge
  assert.equal(svg([{ ...rock, repeat: { n: 3, scale: [0.8, 0.8], rotate: [5, 5] } }]), svg([
    { ...rock, id: 'rock-circle-left', scale: 0.8, rotate: 5, nudge: [-(w / 2 + 0.4 * w) * u, 0] },
    { ...rock, id: 'rock-circle-right', scale: 0.8, rotate: 5, nudge: [(w / 2 + 0.4 * w) * u, 0] },
    rock,
  ]));
  // gap (in the middle's head-units); the middle's scale and nudge carried
  const big = { ...rock, scale: 2, nudge: [0.05, 0.02] };
  assert.equal(svg([{ ...big, repeat: { n: 2, gap: 0.5, scale: [0.5, 0.5], rotate: [10, 10] } }]), svg([
    { ...big, id: 'rock-circle-right', scale: 1, rotate: 10, nudge: [0.05 + (w + 1 + w / 2) * u, 0.02] },
    big,
  ]));
  // the default is random but seeded: the same every time, the same wherever it stands, different per seed
  const five = { ...rock, repeat: 5 };
  assert.equal(svg([five]), svg([five]));
  assert.notEqual(svg([five]), svg([{ ...rock, repeat: { n: 5, seed: 1 } }]));
  assert.notEqual(svg([five]), svg([{ ...rock, repeat: { n: 5, scale: [1, 1], rotate: [0, 0] } }]));
  assert.equal(svg([{ ...rock, repeat: 1 }]), svg([rock]));
  // the copies are named, so an entry can stand on one
  assert.deepEqual(renderPanel({ figures: [{ ...rock, repeat: 3 }, { character: 'rama', pose: 'step-hang', on: 'rock-circle-left#stand' }] }, assets).issues, []);
  // "color": each copy a mix of the two, seeded; sizes and turns untouched; the entry's own colour keeps the middle
  const fills = (s) => [...s.matchAll(/fill:(#[0-9a-f]{6})/g)].map((m) => m[1]);
  const mixed = { ...rock, repeat: { n: 5, color: ['#000000', '#ffffff'] } };
  assert.equal(svg([mixed]).replace(/fill:#[0-9a-f]{6}/g, ''), svg([five]).replace(/fill:#[0-9a-f]{6}/g, ''));
  const greys = fills(svg([mixed])).map((c) => parseInt(c.slice(1, 3), 16) / 255).sort((a, b) => a - b);
  assert.equal(greys.length, 5);
  greys.forEach((g, k) => assert.ok(g >= k / 5 - 0.01 && g <= (k + 1) / 5 + 0.01, `copy ${k}: ${g}`));
  assert.equal(fills(svg([{ ...mixed, color: 'red' }])).at(-1), '#d21d20');
  // only props repeat; bad values are issues
  for (const bad of [{ character: 'rama', pose: 'step-hang', repeat: 3 }, { ...rock, repeat: 20 }, { ...rock, repeat: { scale: 0.8 } }, { ...rock, repeat: { color: 'red' } }, { ...rock, repeat: { color: ['red', 'no-such'] } }, { ...rock, prop: 'flower-white', repeat: { color: ['red', 'gold'] } }])
    assert.equal(renderPanel({ figures: [bad] }, assets).issues.length, 1, JSON.stringify(bad));
});

test('"opacity": a prop or foreground faded as one piece, solid in a negative', () => {
  const rama = { character: 'rama', pose: 'step-hang' }, rock = { prop: 'rock-circle', at: 0.5 }, sea = { foreground: 0.2, color: '#123456' };
  const draw = (figures, more = {}) => renderPanel({ tall: 1, figures, ...more }, assets);
  const faded = (r) => [...r.svg.matchAll(/<g opacity="([\d.]+)">/g)].map((m) => +m[1]);
  const r = draw([rama, { ...rock, opacity: 0.5 }, { ...sea, opacity: 0.3 }]);
  assert.deepEqual(r.issues, []);
  assert.deepEqual(faded(r), [0.5, 0.3]);
  // 1 is the default
  assert.equal(draw([{ ...rock, opacity: 1 }, sea]).svg, draw([rock, sea]).svg);
  assert.deepEqual(faded(draw([{ ...rock, opacity: 0 }])), [0]);
  // every copy of a repeat; a prop with a hole; nothing in a negative
  assert.deepEqual(faded(draw([{ ...rock, opacity: 0.4, repeat: 3 }])), [0.4, 0.4, 0.4]);
  assert.deepEqual(faded(draw([{ ...rock, opacity: 0.4 }, { prop: 'break', on: 'rock-circle' }])), [0.4]);
  assert.equal(draw([{ ...rock, opacity: 0.4 }], { mode: 'negative' }).svg, draw([rock], { mode: 'negative' }).svg);
  // figures and cutters do not take it; bad values are issues (once), drawn solid
  for (const figures of [[{ ...rama, opacity: 0.5 }], [rock, { prop: 'break', on: 'rock-circle', opacity: 0.5 }], [{ ...rock, opacity: 2 }], [{ ...rock, opacity: '50%', repeat: 3 }], [{ ...sea, opacity: -1 }]]) {
    const bad = draw(figures);
    assert.equal(bad.issues.length, 1, JSON.stringify(figures));
    assert.deepEqual(faded(bad), []);
  }
});

test('"#chest": a carried prop lands on the front of the chest; with "rotate" it turns about that point', () => {
  const look = characterLook(assets.characters.characters.find((c) => c.id === 'rama'), assets.characters.colors, assets.faces);
  const { joints: j, shapes } = buildShapes(assets.species[look.species], JSON.parse(JSON.stringify(findPose(assets, 'step-hang').pose)), look.outfit, 'side', look.bodyScale, look.who);
  // a third of the way down the spine, out to the torso's front edge
  const P = [j.spine.neck[0] + (j.spine.waist[0] - j.spine.neck[0]) * 0.35, j.spine.neck[1] + (j.spine.waist[1] - j.spine.neck[1]) * 0.35];
  assert.ok(Math.max(...shapes.filter((s) => s.part === 'torso').flatMap((s) => s.pts).map((q) => q[0])) > P[0], 'the torso reaches in front of the spine');
  const arrow = assets.props.props['arrow-stuck'];
  const figs = (extra) => [{ character: 'rama', pose: 'step-hang', at: 0.5 }, { prop: 'arrow-stuck', on: 'rama#chest', ...extra }];
  const r = renderPanel({ figures: figs() }, assets);
  assert.deepEqual(r.issues, []);
  const g = [...r.svg.matchAll(/<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+)(?: ([-\d.]+))?\)/g)].map((m) => m.slice(1).map(Number));
  const [fx, fy, fu] = g[0], [ax, ay, au] = g[g.length - 1];
  const feet = [ax + arrow.anchors.feet[0] * au, ay + arrow.anchors.feet[1] * au];
  assert.ok(Math.abs(feet[1] - (fy + P[1] * fu)) < 0.3 * fu, 'at chest height');
  assert.ok(feet[0] > fx + P[0] * fu, 'in front of the spine');
  // turned: drawn the same, inside a rotate about the arrow's feet
  const t = renderPanel({ figures: figs({ rotate: 40 }) }, assets);
  assert.deepEqual(t.issues, []);
  const [, px, py] = t.svg.match(/rotate\(40 ([-\d.]+) ([-\d.]+)\)/).map(Number);
  assert.ok(Math.abs(px - feet[0]) < 0.01 && Math.abs(py - feet[1]) < 0.01, `turns about where it goes in (${px}, ${py}) vs (${feet})`);
  // on a turned figure it turns with it, its own rotate on top
  for (const [own, total] of [[undefined, 220], [40, 260]]) {
    const b = renderPanel({ figures: [{ character: 'rama', pose: 'step-hang', at: 0.5, rotate: 220 }, { prop: 'arrow-stuck', on: 'rama#chest', rotate: own }] }, assets);
    assert.equal(b.layout.at(-1).rot, total);
  }
  // front view: the middle of the chest
  assert.deepEqual(renderPanel({ figures: [{ character: 'rama', pose: 'step-hang', facing: 'front' }, { prop: 'arrow-stuck', on: 'rama#chest' }] }, assets).issues, []);
});

test('a prop "on" an "inside" anchor is centred on it and fitted to its circle', () => {
  const r = renderPanel({ figures: [{ prop: 'bubble-thought', at: 0.5, depth: 0.3 }, { prop: 'heart', on: 'bubble-thought#inside' }] }, assets);
  assert.deepEqual(r.issues, []);
  const bubble = assets.props.props['bubble-thought'], heart = assets.props.props.heart;
  const ins = bubble.anchors.inside;
  // the heart's scale: the circle's diameter over the heart's longer side, at the bubble's unit
  // the two props' placements, in order: <g transform="translate(x y) scale(unit unit)">
  const [[bx, by, bs], hs] = [...r.svg.matchAll(/<g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([-\d.]+) [-\d.]+\)"/g)].map((m) => m.slice(1).map(Number));
  assert.ok(Math.abs(hs[2] - ins[2] * bs / Math.max(...heart.size)) < 1e-6);
  // its box centred on the anchor
  assert.ok(Math.abs(hs[0] + heart.size[0] * hs[2] / 2 - (bx + ins[0] * bs)) < 0.01);
  assert.ok(Math.abs(hs[1] + heart.size[1] * hs[2] / 2 - (by + ins[1] * bs)) < 0.01);
  assert.match(renderPanel({ figures: [{ prop: 'bubble-thought' }, { character: 'sita', on: 'bubble-thought#inside' }] }, assets).issues.join(), /takes a prop/);
});

test('show: head-alone is the head-alone prop with the figure on its face (rotate turns the head); without-head drops the head', () => {
  const one = { tall: 1, figures: [{ character: 'ravana', show: 'head-alone', facing: 'right', at: 0.4, scale: 1.5, rotate: 30, nudge: [0, 0.1], mouth: 3 }] };
  const two = { tall: 1, figures: [
    { prop: 'head-alone', id: 'h', at: 0.4, scale: 1.5, nudge: [0, 0.1] },
    { character: 'ravana', pose: 'stand-hang', on: 'h#face', facing: 'right', mouth: 3, rotate: 30 }] };
  const a = renderPanel(one, assets), b = renderPanel(two, assets);
  assert.deepEqual(a.issues, []);
  assert.equal(a.svg, b.svg);
  const whole = renderPanel({ tall: 1, figures: [{ character: 'rama', pose: 'step-hang', at: 0.5 }] }, assets).svg;
  const headless = renderPanel({ tall: 1, figures: [{ character: 'rama', pose: 'step-hang', at: 0.5, show: 'without-head' }] }, assets);
  assert.deepEqual(headless.issues, []);
  assert.ok(headless.svg.length < whole.length - 500, 'the head and hair are gone');
  assert.equal(renderPanel({ tall: 1, figures: [{ character: 'rama', pose: 'step-hang', show: 'arms' }] }, assets).issues.length, 1);
  // a head on a head: each one head-height above the one below, not a body-height
  const stack = renderPanel({ tall: 1, figures: [
    { character: 'ravana', show: 'head-alone', id: 'h2', on: 'h1#head' },
    { character: 'ravana', show: 'head-alone', id: 'h1', on: 'ravana#head' },
    { character: 'ravana', pose: 'step-hang', at: 0.5 }] }, assets).layout;
  const y = (n) => stack.find((o) => o.name === n).groundY, u = stack.find((o) => o.name === 'h1').unit;
  assert.ok(y('h1') - y('h2') > 0.5 * u && y('h1') - y('h2') < 1.5 * u, 'h2 sits just above h1');
});

test('cloth: rakshasas always wear a red pattern, monkeys never a pattern (artist, 2026-11-21)', () => {
  const RAX = new Set(['ravana', 'indrajit', 'vibhishana', 'surpanakha', 'raxas_m1', 'raxas_m2', 'raxas_m3', 'raxas_m4', 'raxas_f1', 'raxas_f2', 'raxas_f3']);
  const MON = new Set(['hanuman', 'sugriva', 'monkey1', 'monkey2', 'monkey3']);
  const OK = new Set(['red-check', 'red-stripe', 'red-diamond']);
  const chars = assets.characters.characters;
  for (const c of chars) {
    const cloth = c.cloth ?? c.outfit?.cloth;
    if (RAX.has(c.id)) assert.ok(OK.has(cloth), `${c.id}: default cloth ${cloth}`);
    if (MON.has(c.id)) assert.ok(!/-(check|stripe|diamond)$/.test(cloth), `${c.id}: default cloth ${cloth}`);
  }
  const bad = [];
  for (const sec of loadSections()) for (const { id, def } of sec.panels) for (const e of def.figures || []) {
    const c = e.character ?? e.who;
    if (e.cloth == null) continue;
    if (RAX.has(c) && !OK.has(e.cloth)) bad.push(`${id} ${c}: ${e.cloth}`);
    if (MON.has(c) && /-(check|stripe|diamond)$/.test(e.cloth)) bad.push(`${id} ${c}: ${e.cloth}`);
  }
  assert.deepEqual(bad, []);
});

test('color and cloth: a colour, a ground (first colour, no gradient) or a hex; flagged where they do nothing', () => {
  const draw = (e) => renderPanel({ ground: 'sand', figures: [e] }, assets);
  const rock = (extra) => draw({ prop: 'rock-square', ...extra });
  const g = assets.grounds.grounds;
  // a vertical and a horizontal gradient give their first colour
  for (const [name, hex] of [['heat-wave', g['heat-wave'][0]], ['watermelon', g.watermelon.horizontal[0]], ['gold', assets.characters.colors.gold], ['#123456', '#123456']]) {
    const r = rock({ color: name });
    assert.deepEqual(r.issues, [], name);
    assert.ok(r.svg.includes(`fill:${hex}`), name);
  }
  assert.equal(rock({ color: 'heat-wave' }).svg.includes(g['heat-wave'][1]), false, 'no gradient');
  const fig = draw({ character: 'raxas_m1', pose: 'step-hang', cloth: 'forest-stripe' });
  assert.deepEqual(fig.issues, []);
  assert.ok(fig.svg.includes(g.forest[0]));
  // the two lists share no name, so a name means one colour
  for (const k of Object.keys(g)) assert.ok(!(k in assets.characters.colors), k);
  // "body" still draws, flagged
  assert.equal(rock({ body: 'gold' }).svg, rock({ color: 'gold' }).svg);
  assert.match(rock({ body: 'gold' }).issues.join(' '), /"body" is retired/);
  assert.match(rock({ color: 'mauve' }).issues.join(' '), /color "mauve" is not a colour/);
  assert.match(rock({ cloth: 'red' }).issues.join(' '), /"cloth" does nothing/);
  assert.match(draw({ prop: 'hut-top', color: 'red' }).issues.join(' '), /"color" does nothing/);
  assert.match(draw({ character: 'rama', pose: 'step-hang', color: 'red' }).issues.join(' '), /"color" does nothing on a figure/);
  assert.match(draw({ foreground: 0.2, color: 'sand', cloth: 'red' }).issues.join(' '), /"cloth" does nothing on a foreground/);
});

test('facing: right, left, front or back; mirror swaps a front figure\'s arms; view retired', () => {
  const svg = (f) => { const r = renderPanel({ figures: [{ character: 'rama', pose: 'step-point', at: 0.5, ...f }] }, assets); return r; };
  // back is the front body with the head turned round
  const back = svg({ facing: 'back' }), round = svg({ facing: 'front', turn: 180 });
  assert.deepEqual(back.issues, []);
  assert.equal(back.svg, round.svg);
  // mirror: the front drawing mirrored, as the retired view front + facing left drew it
  const m = svg({ facing: 'front', mirror: true });
  assert.deepEqual(m.issues, []);
  assert.notEqual(m.svg, svg({ facing: 'front' }).svg);
  const old = svg({ view: 'front', facing: 'left' });
  assert.equal(old.svg, m.svg);
  assert.match(old.issues.join('\n'), /"view" is retired/);
  assert.match(svg({ facing: 'lef' }).issues.join('\n'), /unknown facing "lef"/);
  assert.match(svg({ facing: 'left', mirror: true }).issues.join('\n'), /"mirror" is for facing front or back/);
});
