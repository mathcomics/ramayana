# The panel language

What a panel's JSON says and how it is drawn: the reference for writing
panels. The panel writer's contract is `panels/CLAUDE.md`; the
checklist and the artist's lessons `docs/panels/panel-writing.md`. How
panels reach the site and the lab: `docs/engine/publishing.md`. This
implements the spec route of `docs/proposals/2026-11-03-scene-spec.md`;
the template route (figure markers in an artist's scene SVG) comes later.

## Three layers

| Layer | Where | What |
|---|---|---|
| Scenes | `manuscript/scenes.md` | The story as chapter briefs: each chapter's arc in 3–6 beats, plus the continuity-and-motifs list. **Guidance**, not a definition: the panel side breaks beats into panels (one beat may be several panels) and owns ids, heights, shots and order. |
| Panel definitions | `panels/<NN-section>/<id>.json` | What the renderer draws. One file per panel. A folder with no chapter number (`panels/reference/`, ids `ref.NN`) holds reference drawings — models of a mechanism such as `repeat` — shown in the panel lab and checked by the tests, never published on the site. |
| Rendered panels | `_site/` (not committed) | The reader site: one wordless scrolling page per chapter, built and published on every push to `main` (`docs/engine/publishing.md`). |

Edit and preview panels in the **panel lab** (published artifact; its URL is in the root `CLAUDE.md`): it shows any section as it will scroll on a phone while you edit a panel's JSON, and saves drafts that are merged into `panels/` on request (`docs/engine/publishing.md`, Panel lab).

## Delivery: a scroll of panels

The reader scrolls one long column. Every panel is the full width (360
units) and `tall` × that width high: **1.5** (540 units, most panels),
**1** (360, square) or **0.6** (216, a strip). Nothing taller than 1.5. Panels follow each other in id order; there
are no screens or pages to fill.

### Ids

A panel's id is its file name, `<chapter>.<nn>` (`05.08`), and panels
sort by it numerically. **A panel inserted later takes a letter, so
nothing else moves**: after `05.01` comes `05.01a`, then `05.01b`;
between `05.01a` and `05.01b` goes `05.01aa`; after the last panel the
next number (`05.23`). Ids are cited all over the docs, the data and
the lab's drafts, so a renumbering touches dozens of files: do it once,
when the artist calls a chapter settled, with
`node tools/renumber-panels.mjs 05` (`--dry` first). Merge or delete
that chapter's lab drafts before renumbering — they are stored by id.

## Panel definition

`panels/02-the-throne/02.01.json`; the **id is the file name** and is not
repeated inside the JSON.

```json
{
  "scene": "Kaikeyi points Rama away; the king slumps",
  "tall": 1.5,
  "ground": "bloom",
  "figures": [
    { "prop": "throne", "at": 0.88 },
    { "character": "dasharatha", "pose": "stand", "facing": "left", "at": 0.74,
      "adjust": { "spine.chest": 40, "spine.lean": 10 } },
    { "character": "rama", "pose": "stand", "facing": "left", "at": 0.16, "mouth": 1 },
    { "character": "kaikeyi", "pose": "point", "facing": "left", "at": 0.48, "mouth": 3 }
  ],
  "needs": ["pose: slump (or sit, on the throne)"]
}
```

### Panel fields

| Field | Values | Notes |
|---|---|---|
| `scene` | text | The scene line it draws, for reference only. |
| `tall` | `1.5` · `1` · `0.6` | Height as a multiple of the width (360). Default 1.5. Anything else is an issue, and so is the old `size` field. |
| `ground` | name from `data/grounds.json`, or a hex | Background colour. A grounds.json entry may be `[top, bottom]`, a vertical gradient (`twilight`), or `{ "horizontal": [left, right] }` (`summertime`) — set there, never in the panel. Under a `sky` the vertical gradient starts at the horizon; the sky and each foreground band have their own over the area they fill. |
| `sky` | name from `data/grounds.json` (`blue-sky`), or a hex | A colour above the horizon (outdoor panels). |
| `horizon` | 0–1 | Where the ground meets the sky: its height above the bottom edge, as a share of the window height (the panel's bottom square: Depth). Default 0.5. Depth `horizon` stands on it, and every depth's ground line moves with it; never a size. |
| `sill` | 0 or more | How far the ground at the glass lies below the bottom edge, as a share of the window height (Depth). Default 1: a man at the glass is cut at the waist. 0: the ground reaches the bottom edge and he shows whole. Lower brings the near ground up into the panel; the horizon stays, never a size. (The retired `eye` still draws, flagged; converted on merge.) |
| `camera` | `top` | A top view: no perspective. A numeric `depth` is then the share of the panel height up the ground (0 the bottom, 1 the top) at front size — the height is the distance (`topview`). Named depths keep their sizes. Any other value is an issue. |
| `mode` | `negative` | The dramatic beat: the background turns black and every figure and prop is a white silhouette (merged where they overlap). Ground, sky and foreground bands all go black. For a transformation (05.23, the ascetic becoming Ravana) and for the death of a major character (artist, 2026-11-15). Any other value is an issue. |
| `tags` | list of words from `docs/panels/layouts.md`, Tags (`frieze`, `spy`, `giant` …) | Names the kind of scene the panel is an example of. Find them with `grep -rl '"tags"' panels/` before writing a similar scene. No panel is locked (artist, 2026-11-27): a tagged panel is reworked like any other; only the artist's review adds tags. |
| `figures` | one list of figures **and** props | An entry with `character` is a figure, with `prop` a prop, with `foreground` a band of ground (Foregrounds). **One overlap rule: later entries draw over earlier ones** — a prop before the figures is scenery, after them a foreground that hides them (03.02's rising ground), and props and figures interleave freely. (The old separate `props` list with `layer` back/front still renders, folded in around the figures — old lab drafts only; migrate on merge.) |
| `needs` | list of text | Missing poses, props, art. Collected into the to-do list. |

### Figures

| Field | Values | Notes |
|---|---|---|
| `character` | character id (`data/characters.json`) | Generic types (`monkey1`, `raxas_f2` …) can repeat. (Old name `who` still reads.) |
| `pose` | `<base>-<gesture>`: any pair of a base and a gesture, composed when drawn | An unknown base or gesture → `step-hang`, with an issue naming it. Picking: `docs/panels/picking-poses.md`. |
| `facing` | `right` · `left` · `front` · `back` | Where the body points; default `right`. `right` and `left` are the side drawing (left mirrors it); `front` the front drawing, derived from the side pose; `back` is drawn as the front body with the head turned round (no back drawing yet), so a figure seen from behind is `"facing": "back"` with no `turn`. More angles may come; the panels need not change. A side-only character (`sideOnly`) is drawn in side view whatever its facing. The retired `view` still draws, flagged (converted on merge: `tools/migrate-facing.mjs`). |
| `mirror` | `true` | Facing `front` or `back` only: the pose with its arms swapped (the front drawing mirrored) — the other hand points. A side figure turns by `facing` instead. |
| `at` | number, slot or relation | See placement. Default 0.5 (centre). |
| `depth` | a number (the distance behind the window), or `closeup` · `front` · `mid` · `back` · `horizon`; or the framings `top` · `floor` | **How far away** — where it stands *and* how big: see Depth. Default `front`. Depth doesn't change the overlap order. (The retired `row` still draws, flagged.) |
| `on` | a prop's name (its `id`, else its `prop`), optionally `#<anchor>`; or a foreground (`"foreground"`, or its `id`) | On a foreground: feet on its line at the figure's own `at` (on a slope, lowered so no planted foot hangs over it: Foreground), the size of its own `depth` (default `front`) × `scale`. On a prop: puts the figure on the prop's named anchor (default `seat`), at the prop's depth and the figure's own `scale` — not the prop's (`at` and `depth` do nothing and are flagged; `nudge` still applies, and the figure follows the prop when it moves). `seat`: the hips rest there (`"pose": "sit", "on": "throne"`); a `stand` anchor: the feet rest there (`"on": "palace-kishkindha#stand"`). These anchors stay where the unturned drawing has them when the prop has a `rotate`. A `chest` anchor is a point on the prop's body (the stags: where the arrow has gone in): it turns with the prop's `rotate`, and a prop put there turns with it too, its own `rotate` on top (`"prop": "arrow-stuck", "on": "stag-lie#chest"`, 05.15). A `face` anchor is different: the **head alone** is drawn, centred on the anchor and sized by it — no body, so no neck and no `hair-body` (`"on": "sound-cry#face"`, the crier's face in the bubble). An `inside` anchor takes a **prop**, centred on the anchor and sized to fit its circle (the longer side = the circle's diameter, × the prop's own `scale`): a feeling in a thought bubble (`"prop": "heart", "on": "bubble-thought#inside"`). On a **figure** (its `id`, else its character): something it carries — `#hands` (midway between the two hands: a rock overhead), `#hand-right`, `#hand-left` (the near and far hand), `#head` (top of the head: a load on it), `#shoulder` (the near shoulder), `#chest` (the front of the chest, a third of the way from the neck to the waist; in the front view its middle: an arrow that has struck, `arrow-stuck`, ref.07), `#tail` (a monkey's tail tip: the fire on Hanuman's tail, `"prop": "fire", "on": "hanuman#tail"`, 11.21ab). The points come from the figure's skeleton in the view drawn, so nothing is drawn for them and they follow the pose, facing and `rotate`; a prop's bottom centre (or its `feet` anchor; carried in a hand, its `hand` anchor if it has one: where the hand holds it, e.g. the drum) lands there, a figure's hips; sized by the carrier's depth × its own `scale` (`"prop": "rock-circle", "on": "hanuman#hands"`). The pose must still hold the arms there. A **figure** on another's hand with `hand` (`right` or `left`) is placed by its own hand instead of its hips: that hand lands on the other's, one has the other by the hand (`"on": "sita#hand-left", "hand": "right"`, 05.22–05.24); its feet then fall where the pose puts them, so check them in the read-back. Order sets which is in front: the carried entry before the carrier sits behind its hands; after it, in the hand: over the palm, under the fingers (`#hand-right`, `#hand-left`, `#hands`). |
| `cloth` | a colour name (`colors` in `data/characters.json`), a ground's name (`data/grounds.json`: its first colour, no gradient) or a hex, optionally with a pattern: `red-check` · `red-diamond` · `red-stripe` | Overrides the character's cloth for this figure (rakshasa variety). |
| `show` | `head-alone` · `without-head` | Part of the figure only. `head-alone`: the head without its body, placed by the entry's own `at` / `depth` / `scale` / `nudge` (or `on`) and turned about its centre by `rotate` — a cut-off head flying or on the ground, a head growing back (17.11–17.18). `facing`, `mirror`, `mouth` and `turn` still apply; `pose` may be left out (it only tilts the head). The renderer makes it an empty `head-alone` prop with the figure on its `face` anchor. Heads stack: `"on": "<figure>#head"` for the first, then each `"on": "<head id>#head"` on the one below; the top of a turned head moves with its `rotate`, so the stack bends into an arc, and a `nudge` on one head carries every head above it (17.16, 17.17). `without-head`: the body with no head and no neck, no hair behind it and no body hair — the body after the head is struck off. |
| `wear` | a prop id, or a list | Props worn at the neck, drawn by the figure: behind the whole body, the prop's `neck` anchor (else its top centre) on the neck base, mirrored with the figure, not turned with it — a garland flying back (`"wear": "garland"`: Sugriva in the chapter 8 fights, the mark that tells him from Bali). Size from the drawing (`data-height`). |
| `mouth` | 1 · 2 · 3 | Left out, the mouth is the gesture's own (`data/gestures.json`: calm gestures 1, action gestures 3). Set it only to differ from that — a value equal to the gesture's is flagged by `npm test`. |
| `turn` | degrees, −180 … 180 | Head turn from the body's own front, + to its right; overrides the pose's `spine.turn`. Facing left or right, ±90 faces the viewer; ±180 is a full look back (profile facing backward, 11.25). Facing front, ±90 is a profile. |
| `hands` | `{ "right": "point", "left": "fist" }` (fist · open · point; `out`: the open hand turned round) | Overrides the pose: `open` shows the open hand palm in (relaxed: from the side, the near hand's back), `out` palm out, whichever the pose had. |
| `hand` | `right` · `left` | With `"on": "<prop>#hand"`: the hand the figure hangs by (default: the higher one in its pose). Flagged anywhere else. |
| `adjust` | `{ "right.arm.shoulder": 60 }` | Joint angles over the pose, same paths as `_angles` in `data/poses.json` (the character's right / left; older `near.` / `far.` paths still work). For one-off gestures; a gesture used twice becomes a pose. Can also give a hand a held prop: `"left.arm.prop": { "kind": "bow", "angle": 0 }` (0 = across the fist), or swap one (`"right.arm.prop.kind": "club"`). A gesture that holds a plain `sword` gives the character's own weapon instead where `data/characters.json` names one (`weapon`: clubs for the monkeys, a long spiked club for Sugriva, spiked clubs and swords for the generic rakshasas); the adjust still wins. |
| `scale` | number | This one is bigger or smaller than life (a child, a giant, a big rock) — not nearer: distance is `depth`. |
| `nudge` | shares of the panel: a number (across) or `[dx, dy]` (across, up +) | **Moves without resizing**, after placement — by `at`/`depth`, a relation or `on`. `dx` is a share of the panel width, the unit of `at` (`0.1` is a tenth of the width to the right); `dy` a share of the window height (the bottom square: the panel height in a 1 or 0.6 panel, the width in a 1.5 one), up. The same nudge is the same move in the picture whatever the entry's `depth` or `scale`. It is the last resort, for when `at`, `depth` and `on` do not put the entry exactly where it belongs — and the way to lift something: a figure in the air is at the depth of the ground under it, nudged up (`"nudge": [0, 0.4]`: four tenths of the window up, flying), so the JSON tells a far figure (a large `depth`) from a near one high in the panel (a large `nudge`). Whatever sits on or is placed against a nudged entry follows it. The retired `lift` is flagged (`lift: n` is `nudge: [0, n]`). |
| `rotate` | degrees, clockwise | Turns the whole figure, after the pose and `facing`. On a prop's anchor it turns about that point, so the grip, seat or footing stays put (`"on": "city-side#hand", "rotate": 90`: Hanuman's body upright against the wall, still hanging by the hand); on a foreground, about its feet; otherwise about its centre, then it stands on the bottom of its turned box, as a prop does. The layout spaces it by its unturned width. |
| `id` | text | Name for relations when the same character appears twice. |

### Props

`{ "prop": "throne", "at": "right", "depth": "back" }` — an entry of the same
`figures` list; its place in the list is its depth (before the figures =
behind them, after = in front; the retired `layer` field is an issue).

- `prop`: a drawing's id (`data/props/<id>.svg`); a prop scales with its
  depth.
- Artwork: `data/props/<id>.svg`, 100 px = 1 head-unit, bottom edge on the
  ground; its viewBox sets the prop's size — unless the root element
  carries **`data-height`**, the prop's real height in head-units (a man
  is 6.1): the drawing, its size and its anchors are scaled to it, so
  `scale` 1 is life-size beside a figure (`ladder` 10, `trees-side` 18,
  `hut-side` 7, `deer-stand` 3.4, `steps` 4.6; the top views `hut-top` 1.6,
  `trees-top` 2.6). A panel `scale` is then a choice —
  distance, exaggeration — not a correction, and a figure `on` such a
  prop at `scale` 1 is life-size against it. Any SVG there is a prop — no
  registry. A prop id with no artwork yet renders as a **labelled dashed
  box** of a fixed 2 × 2 head-units (`PLACEHOLDER` in `src/scene.js`).
- `at`, `depth`, `scale`, `nudge`, `on`, `id` as for figures.
- `facing`: drawings face right; `left` mirrors the prop (and its anchors).
- `rotate`: degrees clockwise about the drawing's centre, after `facing`; the prop stands on the bottom of its turned box (`"rotate": -90` lays the upright `fire` on its side, the burning street of 11.25). With `on` it turns about the point it lands on instead (an arrow in a chest about where it goes in: `"on": "ravana#chest", "rotate": 55`). On a figure's anchor it also turns with the figure: its `rotate` is added to the figure's (11.17's arrow). Its own anchors are not turned, so whatever stands on a turned prop does not tilt with it.
- `repeat`: the prop drawn several times in a row — a cluster of rocks, a
  clump of lotuses or flowers, ladders against a wall. `"repeat": 3`, or
  `{ "n": 3, "gap": 0.3, "scale": [0.6, 1.05], "rotate": [-12, 12], "seed": 1 }`. The
  entry as written (its `at`, `depth`, `scale`, `nudge`, `on`, `rotate`,
  colours) is the **middle** copy; the others stand left and right of it,
  alternately outwards, on its ground line (or its anchor), drawn behind
  it, farthest first. Each copy has **its own size and turn, at random**
  (artist, 2026-11-17: copies shrinking steadily to the sides looked
  mechanical): `scale` and `rotate` are `[min, max]` ranges — the
  copy's size as a factor of the middle's, and its turn in degrees from
  the middle's (defaults `[0.6, 1.05]` and `[-12, 12]`; `[1, 1]` and
  `[0, 0]` make them all alike). The draw is seeded by the prop, the
  count and `seed`, not by where the entry stands, so moving it keeps
  its copies; another `seed` (any number) deals a different set. `gap` is the space between neighbours' edges in the
  middle's head-units (default 0, edge to edge; negative overlaps). The
  copies are named `<name>-left`, `<name>-right` (`-left2`, `-right2`
  further out), so an entry can stand on one
  (`"on": "rock-circle-left#stand"`). Models: `panels/reference/`
  ref.01–ref.06, ref.08.
  **`color`**: `[from, to]`, two colours (named as a prop's `color`),
  gives each copy a mix of the two:
  `"repeat": { "n": 5, "color": ["grass", "forest"] }`. In a row the mixes
  are spread over the range and dealt at random, seeded like the sizes
  (which they do not change); for colours in order, use `to`. An entry's
  own `color` keeps the middle copy as written. The drawing must take
  `color` (below). Opposite colours turn muddy between; near ones mix
  best. Models: ref.02, ref.08.
- `repeat` with **`to`**: a run of copies toward a target. The entry is
  the **first** copy, `to` is what the **last** has, and the rest go from
  one to the other in even steps:
  `{ "at": 0.2, "scale": 1.2, "color": "dark-grey", "repeat": { "n": 7,
  "to": { "at": 0.9, "scale": 0.3, "color": "sand" } } }`. `to` takes any
  of `at`, `depth`, `scale`, `rotate`, `nudge` and `color`; what it leaves
  out stays the entry's. `at` + `scale` shrinks along the ground; `at` +
  `depth` runs into the distance (sized by depth, no `scale`); `at` +
  `nudge` climbs into the air; `rotate` alone spins the copies on one
  spot. With `depth` the steps are even in real distance, on the straight
  line between the two places in the picture, so they bunch toward the
  horizon. `n` sets the spacing (`gap` does nothing). Nothing is random
  unless the repeat's own `scale` or `rotate` range, or `color` pair, is
  given too: it varies the copies on top. With `on` an anchor, move them
  by `nudge`, not `at` or `depth`. Copies are named `<name>-1`,
  `<name>-2` … from the entry outwards, drawn farthest first (at one
  depth, the entry in front); a figure `on` a copy takes that copy's
  depth. Models: ref.09 (into the distance), ref.10 (along the ground,
  into the air), ref.11 (turning).
- Recolouring: a prop whose drawing names role colours on its root
  element (`<svg data-recolor-body="#a05a2c" data-recolor-cloth="#c8ab37" …>`) takes
  `character` (a character id: that character's body and cloth colours), or
  explicit `color` (the body role, the drawing's main colour) / `cloth`: a
  name from `colors` in `data/characters.json`, a ground's name
  (`data/grounds.json`: its first colour only, never the gradient) or a
  hex — not a CSS name; a pattern suffix keeps the base colour. So one drawing serves many characters:
  `{ "prop": "deer-stand", "color": "gold" }`. The rocks recolour
  too (`{ "prop": "rock-square", "color": "skin-dark-brown" }`). `color` or
  `cloth` where the drawing names no such role is flagged, and so is
  `body`, the retired name of `color` (drawn the same; converted on merge).
- `opacity`: 0 (clear) to 1 (solid, the default): the prop seen through,
  faded as one piece (its own overlapping shapes do not show through each
  other). A foreground takes it too. It suits water a body stands in (a
  foreground of sea, about 0.55) and far or airy things (a cloud, a
  distant palace); a solid thing faded (a throne, a drum) looks like a
  ghost. Each copy of a `repeat` fades by itself, so copies that overlap
  are darker there. It does nothing in a `negative` panel; on a figure or
  a cutter it is flagged. The read-back still counts a faded prop as
  covering a face.
- Anchors: a group `id="anchors"` in the prop's SVG holds named circles
  (not drawn). `seat`: where a seated figure's hips rest (`on`) — the
  underside of its thighs at the pelvis lands on the point, so it goes on
  the top of the seat (a rock's top, a throne's cushion), and the legs
  hang as the pose has them.
  `stand`, `stand-left`, `stand-right`: where a standing figure's feet
  rest (`on` with `#`, e.g. `"on": "palace-kishkindha#stand"`; the rocks
  `rock-circle`, `rock-square`, `rock-rectangle` and `palace-kishkindha` have
  them; `ladder` and `steps` have `stand-low`, `stand` and `stand-high`, a
  low, middle and high rung or tread). A prop can stand `on` another prop's anchor
  too — its bottom centre lands there, at the carrying prop's depth and
  its own `scale` (`palace-lanka` at 4 on `"lanka-island#stand"`), or its own `feet` anchor
  when it has one: a creature whose wing or tail pulls its box off its
  feet (`vulture-stand`, `vulture-lookback` on `"rock-circle#stand"`).
- **A cutter** (`data-cut` on the drawing's root: `break`) is not drawn:
  its shape cuts a hole in the prop it is `on`, so whatever is drawn
  before that prop shows through — a wall broken through
  (`{ "prop": "break", "on": "city-side", "scale": 2.5, "nudge": [0.05, 0], "rotate": 20 }`,
  with the figure listed before `city-side`). Centred on the prop's
  middle, or on an anchor when one is named (`"city-side#<anchor>"`); sized
  at the prop's depth × its own `scale`, moved by `nudge`, turned about its
  centre by `rotate`. Several cutters on one prop all cut it. It needs a
  prop or a foreground, not a figure. On a foreground (`"on":
  "foreground"`, or its id) it cuts the band the same way: centred
  halfway between the band's line and the bottom edge, across where its
  `at` puts it, sized by its own `depth` × `scale` (a breach in a wall
  drawn as a band, 13.08b). The read-back still counts the cut prop as whole when
  it checks covered faces.
- **Naming an anchor**: after *what of the figure lands on it*, never
  after where it sits in the drawing — `seat` (hips), `stand` (feet),
  `hand` (the figure hangs from it by one hand: its higher hand, or the
  one the figure's `hand` field names; `city-side`), `face` (the head
  alone, as in `sound-cry`), `inside` (a prop fitted into the circle, as in
  `bubble-thought`). Any other name places the feet, as `stand`. Lowercase, one word, the
  bare name for the only or default one, `-left`/`-right` for variants
  of the same kind (two places a figure could stand) — never for parts
  of one anchor. The parts and face sheets name their anchors the same
  way (`nape`, `neck-top`, `wrist-left`).
- **An anchor's size**: an anchor that places a whole figure (`seat`,
  `stand`, `hand`) is a point; its circle is only a marker and the radius means
  nothing. An anchor that places a part is *drawn to size*: the circle's
  **diameter is the head's height**. A head is 1 head-unit tall for every
  species (only the width differs: monkey 1.0, male 0.88, female 0.74),
  and the drawing is 100 px = 1 head-unit, so `r="50"` is a full-size
  head and `sound-cry`'s `r="40"` is 0.8 of one. One circle carries both
  the place and the size — a tilted head is the panel's `adjust`, not the
  prop's.
- **Delivering a drawing** (what saves an edit on import):
  file name = the prop id, kebab-case, saved as
  `data/props/<id>.svg`; the header comment says what *this* drawing is
  (a copied header from another file is the commonest fix); the page
  cropped to the drawing (Inkscape *Resize page to drawing*), 100 px =
  1 head-unit at the size it should appear at `scale` 1 — or drawn at
  any size with `data-height="<real height in head-units>"` on the root
  `<svg>`; facing right;
  the bottom edge on the ground, or a part that enters from outside the
  panel cut straight at that edge; colours that a panel should change
  drawn in one exact fill each (the skin one hex, the cloth one hex —
  a nail or sole in another colour will not follow a recolour), using
  the character's or a `colors` hex where it belongs to one; stroke width
  matching the props it will stand beside; anchors as named circles in
  a group `id="anchors"`.
- Drawn so far: `palace-ayodhya`, `palace-lanka` (the golden rework,
  Lanka's palaces; also small on `lanka-island`'s `stand` anchor),
  `stag-stand`, `stag-run`, `stag-lie`, `deer-stand` (brown; the golden deer is `"color": "gold"`),
  `hut-top`, `hut-side` (the same thatched hut at eye level), `trees-top`, `trees-side` (a clump of three
  trees seen side on; `scale` ~2 at depth `back`), `tree-trunk` (a near
  trunk cut straight at both ends: on `closeup` it runs off the top and
  bottom edges, framing a panel — 03.10), `lanka-island` (the bare island —
  the city split off into `palace-lanka`, 2026-11-08),
  `vulture-fly`, `-swoop`, `-fall`,
  `-stand` and `vulture-wing` (the wing Ravana cuts off — a lone wing,
  not a bird; all from the artist's Jatayu sheet,
  `data/props/sheets/`), the thrones `throne-ayodhya` (gold-backed,
  Dasharatha's — the two throne drawings were interchanged by the artist
  2026-11-08), `throne-lanka` (dark, under the red disc with a dark
  centre, Ravana's) and `throne-kishkindha` (gold
  stupa dome on a dark post, Sugriva's coronation),
  the rocks `rock-circle`, `rock-square`, `rock-rectangle` (plain stone,
  for every rocky scene; Jatayu perches on a `rock-circle`'s `seat`, 03.08), `palace-kishkindha` (domed palaces on a hill; a `stand` anchor on the stair),
  the giant's parts for chapter 14 `giant-feet`, `giant-fist`,
  `giant-grab` (reaching down from above), `giant-lie-waist` (the
  sleeping giant's middle), and the placeholder heads `giant-face-side`,
  `giant-face-front` (eyes shut; drawn by Claude for the artist to
  redraw) — each sized by its `data-height` to one giant (`giant-grab`
  6.9, the reference; `giant-fist` 5.0, `giant-feet` 6.5,
  `giant-lie-waist` 5.9, the faces 6.7 / 6.64), so a panel places them
  by depth with no `scale`; each cut off at the frame edge it enters
  from, and recolourable (`color`, and `cloth` on the waist) so the four
  share one skin in a panel; the placeholder `giant-fingers` in
  14.14 stays until the artist swaps it,
  the flowers `flower-droop`, `-white`, `-pink`, `-yellow`, `-orange`,
  `lotus-bud`, `lotus-full`, `fire`, `vine`. How to
  arrange them: `docs/panels/composition.md`.

### Foregrounds

`{ "foreground": [0.11, 0.22], "color": "forest" }` — a band of ground,
an entry of the same `figures` list, drawn from the panel's bottom edge
up to a straight line. The two numbers are the line's height at the left
and right edges, as shares of the window height, the unit of `horizon`
(one number: level; in a 1.5 panel a value above 1 is above the window,
in its sky). Its
place in the list is its depth, as for a prop: figures before it are
behind it (their feet hidden, the farther the deeper), figures after it
in front (03.02, 07.02, 07.09, 09.08).

- `color`: a `data/grounds.json` name or a hex; gradients as for `ground`.
- `opacity`: as for a prop (Props): water seen through.
- Standing on it: `"on": "foreground"` with the figure's own `at` (a
  number, slot or relation). The feet land on the line at that x; the
  size is the figure's own `depth` (default `front`) × `scale` — a
  farther walker on the fold is a larger depth (03.02: Lakshman `mid`,
  Rama front); `nudge` `[dx, dy]` then moves along the line
  (the feet follow the slope) and up or down from it (03.02: Lakshman
  `[0, -0.072]`, sunk behind it). A prop can stand on it the same way.
- On a sloping foreground a figure standing on its feet (its base's
  `ground` is `feet`, no `rotate`) is lowered so that no planted foot
  (one within 0.3 head-units of the lowest) hangs over the line, then a
  little more (half a head-unit × the slope), the downhill foot just into
  the ground — no `nudge` is needed for that (artist, 2026-12-08: the
  hand nudges on the steep shores, 12.01b, 12.12, 12.17a–c, 09.11, were
  this). Level bands, seated, lying, rotated and airborne figures are
  placed as before; `nudge` still moves any of them.
- `id` names it when a panel has more than one (`"on": "far-hill"`).
- `at`, `depth`, `scale`, `nudge` and `on` do nothing on a foreground itself
  and are flagged. On an entry standing on one, `depth` sets the size
  only: the band sets where the feet are (a band may rise above the
  horizon — a wall, a slope — where a depth from the feet would mean
  nothing).
- Not the horizon: `horizon` stays the eye level the depths are built on
  (and a `sky` above it); a foreground is a near slope of ground.

### Placement

- **Number**: 0–1 across the width (0.5 = centre), where the figure's
  centre stands. Figures may overlap; crowding is fine.
- **Slots**: `left`, `center-left`, `center`, `center-right`, `right`
  (0.2, 0.35, 0.5, 0.65, 0.8), and at the edges `off-left`, `off-right`
  (0.05, 0.95): half out of the panel — someone entering or leaving,
  or scenery that frames (a near tree trunk). Entries that share a slot
  stand side by side, whatever their depths, not on one spot: figures and props alike, in
  list order from left to right, the row centred on the slot, so every
  member moves (an entry with no `at` is in `center`). They are
  a share of the width apart centre to centre: 0.03 plus 0.05 × the
  size at that depth (1 at `front`), so a far row closes up more slowly
  than its figures shrink — `closeup` 0.168, `front` 0.08, `mid`
  0.064, `back` 0.053, `horizon` 0.043 (they may overlap); when the depths
  differ, the nearest member's step. Something
  meant to stand right behind another is placed by a relation
  (`{ "behind": X }`) or a number. A
  numeric `at` is taken as written, and an entry `on` a prop or a
  figure is placed by that.
- **Relations**: `{ "before": X }` (in front of X's face), `{ "behind": X }`,
  `{ "beside": X }` (toward the open side), `{ "left-of": X }`,
  `{ "right-of": X }`. X is a figure's `who`/`id` or a prop's `prop`/`id`.
  The two bounding boxes touch; `nudge` moves it apart or into
  overlap. `{ "with": X }` is different: on the same spot
  across as X, overlapping it — for something that belongs on or over
  X and must not be spaced from it as a slot would (the drops of blood
  over Surpanakha, 04.09, 04.10); its own `depth` and `nudge` still
  apply. A line running into the distance is a chain of these: the
  first entry on a slot, each next one `with` the one before, its own
  `depth`, and a `nudge` across for the step (the stones of 12.26).
- `nudge` shifts after placement, in shares of the panel: a number
  across (a share of the width), or `[dx, dy]` across and up (a share of
  the window height).

### Depth

`depth` says **how far away** an entry is, and that sets both where it
stands and how big it is — by name or by number, as `at` does across.
`nudge` moves it without resizing (a figure in the air: the depth of the
ground under it, nudged up).

**The window.** The reader stands a few feet from a window and looks
through it. The window is the panel's **bottom square** (its side S is
the panel width, or the height of a 0.6 strip): a 0.6 strip is a wider
window, and a 1.5 panel is the square with half again of sky above it,
so a figure at a depth is the same size in pixels in a 1 and a 1.5
panel. A depth is the **distance behind the window**, in steps of the
reader's distance from it: 0 is right behind the glass. One camera draws
every depth:

- at depth z, with k = 1 / (1 + z), a standing man is `1.75 × k` of S
  tall, and his feet are `eye − (eye + 1) × k` of S up from the bottom
  edge;
- so the sill is a whole square (S) above the ground at the window: a
  man right behind it shows from the waist up, his head at 75 %, at any
  horizon;
- the drawn **horizon is where the ground ends**: the ground line of depth
  `horizon` (10), so a man there has his feet on it. The eye line, where
  feet and heads would meet, is a little above it:
  `eye = (horizon + 1/11) ÷ (10/11)`, 0.65 at the default horizon 0.5 (a
  standing man's eyes);
- the panel's `horizon` sets the eye line, so every ground line moves with
  it (near ones less than far ones), never a size;
- the panel's `sill` sets where the ground meets the glass: that far
  below the bottom edge, as a share of S. The default is 1, the whole
  square, at any horizon. A lower sill is a lower eye (the eye is the
  eye line plus the sill above the ground): it brings the near ground up
  into the panel and closes the ground lines in on the horizon, which
  stays where it is; sizes never change. With a sill, `eye − (eye + 1)`
  above is `eye − (eye + sill)` and the eye line
  `(horizon + sill/11) ÷ (10/11)`. A low horizon with a low sill: a line
  of stones running out over the water (12.26: horizon 0.2, sill 0.118).

| `depth` | z | Feet (share of S, default horizon 0.5) | A man (share of S · px) |
|---|---|---|---|
| `closeup` | 0 | −100 % (a square below) | 175 % · 630 px: from the waist up, head at 75 % |
| `front` (default) | 1.75 | 5 % | 64 % · 229 px |
| `mid` | 3 | 24 % | 44 % · 157 px |
| `back` | 5 | 38 % | 29 % · 105 px |
| `horizon` | 10 | 50 %: on the horizon | 16 % · 57 px |
| a number | z | between −0.5 and 0: in front of the window (flagged nearer); past 10, beyond the horizon (feet above the line) | larger z, smaller |

![A standing man's feet and head in the panel against depth, tall 1](depth-chart-1.svg)

The chart (`node tools/depth-chart.mjs`, from the constants in
`src/scene.js`: `DEPTH`, `CLOSEUP_MAN`, `SILL`, `HORIZON`) plots a
standing man's feet and head against the distance, with the named depths
on it; each height has its chart: [tall 0.6](depth-chart-0.6.svg),
[tall 1](depth-chart-1.svg), [tall 1.5](depth-chart-1.5.svg); and tall 1 at
`sill` 0, the ground reaching the bottom edge: [tall 1, sill 0](depth-chart-1-sill-0.svg).

Something far and big (an island, a city) is depth `horizon` with a
`scale`.

**Framing, not distance** — two names place an entry against the frame
instead:

| `depth` | Bottom edge | Size |
|---|---|---|
| `top` | the entry's **top** edge on the panel's top edge | as `front` |
| `floor` | the bottom edge | as `front` (a foreground prop sits flush: 09.11's sea) |

`closeup` is for standing figures: a seated or kneeling one sinks out of
the panel; it takes a small depth (1 or so) instead.

**From the old depth** (2026-11-27): a number was `t`, the feet at
`t × horizon` and a man `0.75 × (1 − t)` of the panel height, with
`closeup` and `horizon` on cameras of their own and the shares of the
whole panel (a 1.5 panel's figures half again as big as a square one's).
`tools/migrate-window.mjs` rewrote every number to `2.76 / (1 − t) − 1`
(the old front, 0.08, is 2) and a 1.5 panel's own `horizon` to the
same line in the square; named depths kept their names. Nudges and
scales were left as they were.

**Units.** Everything a panel measures on the picture is a share of the
panel: across, of its width (`at`, the across part of `nudge`); up, of
the window height S (`horizon`, `sill`, the up part of `nudge`). S is
the panel height in a 1 or 0.6 panel and the width in a 1.5 one, so a
number draws the same in a square panel and a 1.5 one. A foreground's
line is in the same shares of S. `depth` is a
distance, `scale` a factor, `rotate` and `turn` degrees; head-units
remain only where a drawing is measured (a prop's size, a `gap`).

**From head-units** (2026-12-06): a nudge was in the entry's own
head-units, so its size on the picture changed with the entry's depth
and scale, and `eye` gave the eye's height in standing men.
`tools/migrate-shares.mjs` rewrote every nudge to the share that draws
the same (three decimals; nothing moved by more than half a pixel) and
`eye` to `sill` (`eye × 1.75 × 10/11 − horizon`). A foreground's line
was a share of the whole panel height: in the 1.5 panels it was
multiplied by 1.5 (11.25c, 13.05, 13.08).

**Inherited depth**: whatever is `on` an entry takes that entry's depth —
on a prop's anchor the prop's (its `scale` says *a bigger rock*, not
*nearer*, and stays off the figure), carried on a figure the carrier's.
On a foreground the entry's own `depth` sets the size (Foregrounds).

In a top view (`"camera": "top"`) there is no perspective: a numeric
depth is the height up the ground, at front size.

`scale` resizes one entry — a giant, a child, a big rock. Many `scale`s
in a panel are a sign the depths are wrong.

**From `row`** (retired 2026-11-20): a migration (removed 2026-11-27,
in git history) rewrote every panel to draw as before, so many entries
still carry an odd `scale` (0.7242) — the by-eye pass removes those. A lab draft still using `row` is skipped on
merge and redone by hand.

## Reading a panel back

`node tools/describe-panel.mjs 12.26` (or a chapter, `12`; `--problems`
for the marked lines only) prints the panel as it is laid out, so it can
be checked without opening the picture. `render-panels.mjs` writes the
same text beside each PNG (`out/panels/<section>/<id>.txt`). It works
from `renderPanel`'s `layout` (`src/scene.js`: each drawn entry's place,
size and a map from its own frame to the panel), with props measured
from their drawings, so it reports what is drawn, not what the JSON
intends.

Per entry, in drawn order: the pose with its base's and gesture's
descriptions, view, facing, head turn and tilt, mouth; its box as shares
of the panel (x across, y up from the bottom edge, as `at` and `depth`'s ground line);
its height and head in pixels at phone size; what places it. Then notes:

| Mark | Note |
|---|---|
| `!` | a face covered by something drawn after it, or by its own arm (*skin over skin*, *a raised arm hides the face*); an entry `on` a prop's stand anchor whose feet miss the prop (and what it stands on instead); an entry outside the panel; an `id` used twice; a renderer issue |
| `?` | in the air with nothing under it — the feet above the horizon, or more than 1.5 head-units above the ground that its size puts it on; small for where it stands (its size says farther back than its feet: sunk or far); lifted off its anchor by a `nudge`; a face cut by the frame or a head out of it |
| `·` | cut by an edge (the bottom edge named by the body: *shows down to the waist*); stands on a prop by position, without `on`; on a band, raised or sunk; who it faces and whether they face it; a placeholder prop |

"The ground its size puts it on": a figure as big as a man at depth `t`
should stand on that depth's ground line (Depth); the distance
between that line and its feet is how far it is lifted (or sunk).
`--props` lists every drawing's size in head-units, its anchors and
recolour roles; `--poses` every base (height, how far apart the feet)
and gesture (reach, how high the hands), measured on a man.

## Commands

```sh
node tools/render-panels.mjs [02]   # out/panels/<section>.png (all panels) + <id>.txt read-backs + issues and needs
node tools/describe-panel.mjs 12.26 # the panel as text: layout, contact, faces (see Reading a panel back)
node tools/renumber-panels.mjs 05 --dry  # a settled chapter's ids made consecutive (see Ids)
```
