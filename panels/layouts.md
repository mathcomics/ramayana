# Reference compositions

The kinds of scene the artist has approved a model for, named by tag, and
how the depths are set. The rules behind them: `docs/design/composition.md`.
The panel language, heights and the depths: `docs/design/panels.md`.

## Where composition is kept

| What | Where |
|---|---|
| Models to follow for a kind of scene | the tagged panels; the tags below |
| The rules they taught | `docs/design/composition.md` |
| Depth geometry | `DEPTH`, `CLOSEUP_MAN`, `SILL`, `HORIZON` in `src/scene.js`; the table in `docs/design/panels.md` |
| Scene props (throne, deer, hut from above, Lanka …) | `data/props/` (any SVG there is a prop) |

## Tags

A panel carrying `tags` is an example of that kind of scene. No panel is
locked (artist, 2026-11-27): tagged panels are reworked like any other.
Only the artist's review adds a tag.

The panels themselves are the examples, so this list names none — ids
change and models are added. Before writing a scene of one of these kinds,
find its models and render them:

    grep -rl '"tags".*"frieze"' panels/

A panel can carry several tags (a `frieze` with a `giant` in it). A new
tag goes in this table in the same commit as the review that adds it
(`npm test` checks every panel tag is listed here).

| Tag | Kind of scene | How it is built |
|---|---|---|
| `opening` | a chapter opener: the place before anyone is in it | no figures — the chapter's place prop alone, centred: a palace at depth `horizon` over open ground, or an empty throne at depth `mid` in a flat-coloured hall. Which chapter opens on what: `composition.md`, Chapter openers |
| `throne` | a king on his throne | the throne centred at depth `mid`, the king seated `on` it in `view: front`; the hall a flat ground colour (`bloom`, `watermelon`), no sky. It follows an `opening` of the empty throne |
| `closeup` | one figure close, reacting | a 0.6 strip, one figure at depth `closeup`, cut at the chest by the bottom edge: head and shoulders only, against the flat colour of the place |
| `forest` | travelling through the forest, side on | the walkers small at depth `horizon`, all facing one way; `trees-side` on the horizon at the far side; a `tree-trunk` at depth `closeup` cut by the near edge frames the panel |
| `spy` | someone watched from hiding | the `forest` layout with the watched at the back at depth `horizon`, and the watcher big in front at depth `closeup` behind the near trunk, seen from behind (`turn` −90): the reader looks over their shoulder |
| `travel` | the travellers come toward the reader | front views on and behind a rising fold of ground (a `foreground`, standing `on` it); the farther the figure, the deeper behind the fold; flowers at the near edge |
| `foreground` | a band crossing the land | a sloped `foreground` across the lower panel; the figures small and evenly spaced `on` it, side on, all facing up the slope, plain sky above |
| `layers` | a busy scene in depth: people at several distances at once | the figures spread over the depths — small ones far on `back` (with the place's prop, e.g. a throne), the main actor on `mid`, others big and near (`front`, a negative depth); vary facing and view (one in `view: front`, coming at the reader) and let the nearest be cut by the edges. Size and overlap carry the depth |
| `frieze` | a crowd in one movement — running in, fleeing | a 0.6 strip, no sky: five or so figures side on across it, all `facing` one way (one may turn back), different runs (`run-pump`, `runlow-pumplow`, `runwide-hang`, `leap-reach`, one lifted with a `nudge`), cloth colours and patterns all different, `mouth` 3 for panic. What they run from or toward sits at the far edge (fire) |
| `giant` | a giant among ordinary figures | only part of the giant is in frame — the hand reaching down from above (`giant-grab`); the figures under it break around it — one crawling, one flung, one turned back |
| `grapple` | two fighters locked | the two alone at the centre of an empty panel, side on, facing each other, chests together and arms over each other's shoulders, a long braced leg behind each, `mouth` 3 |
| `chase` | one figure pursuing another | both facing the same way, the fleeing one ahead at the far edge, the chaser behind |
| `horizon` | the action far off, on the horizon | sky over plain ground and nothing in between: the figures small at depth `horizon`. The horizon and the size do all the work |
| `topview` | the forest hut from above (the only top view) | no sky, no figures; `"camera": "top"`; `hut-top` small in the middle, `trees-top` clumps in two opposite corners, at numeric depths up the ground (03.07, 05.09, 06.14) |
| `mountain` | a figure on a summit | a tall panel; a big rock (`rock-square` at scale 2) at depth `closeup` fills the lower half, cut by the edges, the figure small on its top against the sky |
| `fly` | a figure flying across a great space | sky over `summertime` with a low `horizon`; the figure tiny, high in the panel, in a diving pose — the empty space is the subject |
| `celebration` | the victors rejoicing around the hero | the hero big and still at the centre, standing side on, his weapon lowered; the monkeys smaller (a further depth, `0.5`), leaping around him on both sides at different heights (`nudge`, `rotate`), faces to the reader, `mouth` 3 |
| `desert` | crossing a desert | ground `sunshine`; the dunes are big `rock-square`s at depth `closeup` (scale about 2), rotated (110°, 150°) so a rounded corner makes the crest, recoloured `sunshine` for the near dune and `heat-wave` for the far one, overlapping and cut by the edges; the walkers small (scale 0.2) `on` the near dune's anchor with a `nudge` up its slope, side on, all facing up it; one half hidden behind the crest |
| `city` | moving over a city at night | a 0.6 strip, ground `twilight`; the rooftops (`city-gap`) big and cut by the edges at the bottom, lit windows, the figure small leaping between them `on` the gap's `stand` anchor |

## Setting the depths

`closeup`, `front`, `mid`, `back` and `horizon` name five distances
behind the window (`DEPTH` in `src/scene.js`); the closeup man
(`CLOSEUP_MAN`), the sill (`SILL`) and the horizon give each one's ground
line and size (`docs/design/panels.md`, Depth). To retune them, change a
distance or a constant, run `node tools/depth-chart.mjs`, render a panel
with a man at each, and look; every panel follows.
