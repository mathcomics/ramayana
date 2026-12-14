# Kinds of scene

The kinds of scene the artist has approved a model for, named by tag, and
how each is arranged. What each field does: `docs/panels/language.md`;
the checklist and the artist's lessons: `docs/panels/panel-writing.md`.

## Tags

A panel carrying `tags` is an example of that kind of scene. No panel is
locked (artist, 2026-11-27): tagged panels are reworked like any other.
Only the artist's review adds a tag; a new tag goes in this table in the
same commit (`npm test` checks every panel tag is listed here).

The panels themselves are the examples, so this table names none — ids
change and models are added. Before writing a scene of one of these
kinds, find its models and render them:

    grep -rl '"tags".*"frieze"' panels/

A panel can carry several tags (a `frieze` with a `giant` in it). A kind
of scene with no tag yet: follow the sections below, and offer the panel
to the artist for tagging once it is reviewed.

| Tag | Kind of scene | How it is built |
|---|---|---|
| `opening` | a chapter opener: the place before anyone is in it | no figures — the chapter's place prop alone, centred: a palace at depth `horizon` over open ground, or an empty throne at depth `mid` in a flat-coloured hall (Openers) |
| `throne` | a king on his throne | the throne centred at depth `mid`, the king seated `on` it facing `front`; the hall a flat ground colour (`bloom`, `watermelon`), no sky. It follows an `opening` of the empty throne (Throne and hall) |
| `closeup` | one figure close, reacting | a 0.6 strip, one figure at depth `closeup`, cut at the chest by the bottom edge: head and shoulders only, against the flat colour of the place |
| `forest` | travelling through the forest, side on | the walkers small at depth `horizon`, all facing one way; `trees-side` on the horizon at the far side; a `tree-trunk` at depth `closeup` cut by the near edge frames the panel (Forest) |
| `spy` | someone watched from hiding | the `forest` layout with the watched at the back at depth `horizon`, and the watcher big in front at depth `closeup` behind the near trunk, seen from behind (`turn` −90): the reader looks over their shoulder |
| `travel` | the travellers come toward the reader | front views on and behind a rising fold of ground (a `foreground`, standing `on` it); the farther the figure, the deeper behind the fold; flowers at the near edge |
| `foreground` | a band crossing the land | a sloped `foreground` across the lower panel; the figures small and evenly spaced `on` it, side on, all facing up the slope, plain sky above |
| `layers` | a busy scene in depth: people at several distances at once | the figures spread over the depths — small ones far on `back` (with the place's prop, e.g. a throne), the main actor on `mid`, others big and near (`front`, a negative depth); vary the facing (one `front`, coming at the reader) and let the nearest be cut by the edges. Size and overlap carry the depth |
| `frieze` | a crowd in one movement — running in, fleeing | a 0.6 strip, no sky: five or so figures side on across it, all `facing` one way (one may turn back), different runs (`run-pump`, `runlow-pumplow`, `runwide-hang`, `leap-reach`, one lifted with a `nudge`), cloth colours and patterns all different, `mouth` 3 for panic. What they run from or toward sits at the far edge (fire) |
| `giant` | a giant among ordinary figures | only part of the giant is in frame — the hand reaching down from above (`giant-grab`); the figures under it break around it — one crawling, one flung, one turned back (The giant) |
| `grapple` | two fighters locked | the two alone at the centre of an empty panel, side on, facing each other, chests together and arms over each other's shoulders, a long braced leg behind each, `mouth` 3 |
| `chase` | one figure pursuing another | both facing the same way, the fleeing one ahead at the far edge, the chaser behind, at one distance: a far quarry has its chaser on the horizon with it (05.11), not big in front running parallel |
| `horizon` | the action far off, on the horizon | sky over plain ground and nothing in between: the figures small at depth `horizon`. The horizon and the size do all the work (Sky and distance) |
| `topview` | the forest hut from above (the only top view) | no sky, no figures; `"camera": "top"`; `hut-top` small in the middle, `trees-top` clumps in two opposite corners, at numeric depths up the ground (Top view) |
| `mountain` | a figure on a summit | a tall panel; a big rock (`rock-square` at scale 2) at depth `closeup` fills the lower half, cut by the edges, the figure small on its top against the sky |
| `fly` | a figure flying across a great space | sky over `summertime` with a low `horizon`; the figure tiny, high in the panel, in a diving pose — the empty space is the subject |
| `celebration` | the victors rejoicing around the hero | the hero big and still at the centre, standing side on, his weapon lowered; the monkeys smaller (a further depth, `0.5`), leaping around him on both sides at different heights (`nudge`, `rotate`), faces to the reader, `mouth` 3 |
| `desert` | crossing a desert | ground `sunshine`; the dunes are big `rock-square`s at depth `closeup` (scale about 2), rotated (110°, 150°) so a rounded corner makes the crest, recoloured `sunshine` for the near dune and `heat-wave` for the far one, overlapping and cut by the edges; the walkers small (scale 0.2) `on` the near dune's anchor with a `nudge` up its slope, side on, all facing up it; one half hidden behind the crest |
| `city` | moving over a city at night | a 0.6 strip, ground `twilight`; the rooftops (`city-gap`) big and cut by the edges at the bottom, lit windows, the figure small leaping between them `on` the gap's `stand` anchor |

## Openers

Each chapter starts with a location panel: the place, empty or nearly, no
action (`opening`). Reuse an earlier opener when the story returns to a
place (the forest hut 03.01 → 04.01; Lanka 05.01 → chapter 10). A scene
change **within** a chapter gets the same beat, smaller: Lanka → forest
in 05.09 shows the hut again before the deer appears (artist,
2026-11-07).

## Sky and distance

- An outdoor panel can have a band of sky: `sky` (a colour name from
  `data/grounds.json`, e.g. `blue-sky`) above the horizon (05.10, 05.12).
- Something far away stands on the horizon and is small: depth
  `horizon`. A far big thing (an island, a city) is depth `horizon` with
  a `scale`.
- Distance needs nothing in between: the horizon and the size do the
  work. An empty ground with a small figure at its edge reads as "far
  away" and "getting away" (05.12).
- A big figure close in front, cut by the panel's edge, with the subject
  small and far: the reader looks with the figure (05.10).
- A place far away is a small prop on the horizon with nothing else: the
  sea and the sky are the panel (05.01: `lanka-island` at depth
  `horizon`, with `palace-lanka` small on its `stand` anchor —
  `"on": "lanka-island#stand"`, scale 0.5).
- Two sides seeing each other across a distance get one panel each
  (artist, 2026-11-18, 13.01a–b): watchers on Lanka's ledge and the army
  arriving would need two scales in one picture. Use the same place
  (11.01's ledge) for both panels, the watchers in one, the arrivals in
  the next. A fight at a distance likewise (artist, 2026-11-11,
  04.12–04.17): each side its own 0.6 strip, the attackers running in from
  one edge and the archers waiting at the other, the arrows crossing the
  panel edge, then the rout the way they came.

## Throne and hall

- The throne stands in the middle at depth `mid`, behind the people
  talking in front of it, so it reads as the room's centre (at `front` it
  is as tall as the men and runs off the edge).
- The king sits on it, never stands in front of it: `"on": "<throne>"`
  with `chair-armrest`, which works in front view and in profile — the
  throne drawings read front-on too (05.04–05.05). Courtiers stand at
  different depths on either side: one small (further back), one bigger
  (nearer).
- Three thrones: `throne-ayodhya` (gold-backed, Dasharatha's),
  `throne-lanka` (dark seat and steps under the red disc, Ravana's) and
  `throne-kishkindha` (gold stupa dome echoing `palace-kishkindha`,
  Sugriva's coronation, 08.19 and 09.03). The names do not match the
  drawings' own comments: the assignment is the artist's and deliberate —
  don't swap them.
- A gold crown vanishes against the gold throne back: check heads against
  what is behind them.

## Top view

- Only places are seen from above: the hut and the trees (`hut-top`,
  `trees-top`). People, crowds, the army at the shore and the sea are side
  on (artist, 2026-11-26; 09.11 was redrawn that way).
- The establishing view of a place: no horizon, no sky, the ground fills
  the panel; the main building in the middle, small; clumps of trees in
  opposite corners frame it, leaving the other two corners open (03.07,
  05.09, 06.14).
- `"camera": "top"`, the props at a numeric `depth`, the height up the
  ground (the named depths mean little from above); nothing shrinks. The
  drawings are oblique (roof and one wall, canopy above the trunk).

## Forest

- A near tree trunk is clipped at both ends (artist, 2026-11-12):
  `tree-trunk` on `closeup` (or `front` scaled up), so it leaves the panel
  at the top and the bottom — a frame the scene is seen past, not a log
  standing in the clearing. Put it half off the edge (`at` 0 or below) so
  it frames without hiding the figures; two, one mirrored, make a window
  onto something seen through the trees.
- With `trees-side` at depth `back` (`scale` about 2) behind and a
  `foreground` band before the figures it gives a forest in three depths.
- A foreground strip of ground drawn as a prop stands on `depth: "floor"`
  (artist, 2026-11-08, 03.02): flush with the bottom edge whatever the
  depths do. Figures behind a rising band go `on` it, and its slope
  staggers how deep each sinks, with no per-figure `nudge`. Walkers toward
  the reader (`facing: front`) read larger and more alive there than small
  profile walkers.

## Rocks and Kishkindha

- Rocky ground is built from the plain rocks (artist, 2026-11-10):
  `rock-circle` (round boulder), `rock-square` (squat block),
  `rock-rectangle` (long and low) and `rock-triangle` (a peak), often
  **one big with a smaller one in front of it** (07.05). `stand` / `seat`
  anchors on the top (`stand-left`, `stand-right` towards the ends where
  drawn). Scale and mirror them to the scene.
- Figures up on a rock watching those below: a big rock (`rock-square` at
  depth `mid`, `scale` about 4) with the watchers on its anchors at a small
  `scale` (0.2), the walkers large in front (07.03). A figure on an anchor
  takes the prop's depth, not its scale, so on a big prop seen from far
  off it gets its own `scale` below 1.
- Sitting on a rock: `chair-armrest` standing **on the ground** (`at`, no
  `on`), with a `rock-circle` at `scale` 0.75 drawn before it so its top
  meets the hips (07.12–07.14). `on` lands a pose's lowest point on the
  anchor: on a rock's `seat`, `sit-armknee` stands on its raised foot with
  the hips hovering, and `chair-armrest` hangs its legs in the air.
- `palace-kishkindha`: the monkey city's domed palaces on their green
  hill, a zigzag stair up to the great door; a figure stands on the stair
  with `"on": "palace-kishkindha#stand"`.

## Creatures

- Golden deer: 4.6 head-units to the antler tips (`deer-stand`,
  `"color": "gold"`).
- Jatayu: four drawn poses (`vulture-fly`, `-swoop`, `-fall`, `-stand`),
  black silhouettes, all mirroring cleanly with `facing: "left"`. 9
  head-units wingspan flying, 5 standing, `scale` 0.5 perched in a tree,
  0.6–0.8 in the air beside a flying figure. Standing on a rock:
  `vulture-stand` on a `rock-circle`'s `seat` (03.06).
- `vulture-wing` is **the wing Ravana cuts off**, not a bird: placed well
  clear of the falling bird so the two do not merge into one mass (06.06).
- Jatayu lying (06.25) is not drawn yet: `vulture-lie` is a placeholder.

## The giant

- **Kumbhakarna is never a character figure** (artist, 2026-11-14: a
  scaled-up `raxas_*` laid down was tried and rejected). He is only his
  hand-drawn parts — `giant-face-side`, `giant-face-front` (and their
  `-awake`, `-cry` versions), `giant-feet`, `giant-fist`, `giant-grab`,
  `giant-lie-waist` — each cut off at the frame edge it enters from, all
  at one skin, so a panel sets no `color`. Lying on his back, face up:
  `giant-face-side` `facing: "left"`, `rotate: 90`, the neck leaving the
  left edge.
- **The parts carry their true size; panels never `scale` them** (artist,
  2026-11-14). Each drawing's `data-height` puts it on one giant
  (`giant-grab` the reference). Place them by depth (`front` mostly,
  `closeup` for a close face), with the men and monkeys beside them at
  their own size: a man is about as tall as the giant's head. A part that
  reads too small grows in its drawing (`giant-fist`, artist 2026-11-17),
  not by the panel's `scale`.
- **A part shown whole is a severed part** (artist, 2026-11-18): scaled
  down so the cut end shows inside the frame, it reads as cut off — a
  dismemberment, in negative (14.21a–c: hand, fist and foot falling, the
  arrow flying on past the cut).
- Runners before a giant part need a ground: a `foreground` band under
  their feet, over the bottom of the giant (14.12); on the bare gradient
  they float in front of the face.

## Walls

A wall is crowded (13.03): five defenders along the top in front view,
different cloths and arms, one with a rock overhead, and rows of dark
stones down the wall face (`repeat`). Three men and three stones read as
empty.

## Setting the depths

`closeup`, `front`, `mid`, `back` and `horizon` name five distances
behind the window (`DEPTH` in `src/scene.js`); the closeup man
(`CLOSEUP_MAN`), the sill (`SILL`) and the horizon give each one's ground
line and size (`docs/panels/language.md`, Depth). To retune them, change a
distance or a constant, run `node tools/depth-chart.mjs`, render a panel
with a man at each, and look; every panel follows.
