# Docs

| Folder | What goes in it |
|---|---|
| `engine/` | How the renderer, its data, the tools, the labs and the site work now — for work on `src/`, `tools/`, `test/` and `data/`. Current state only: no history, no dates, no plans. Updated in the same commit as the code or data it describes. |
| `panels/` | What the panel writer needs (`panels/CLAUDE.md` points here): the panel language, the kinds of scene, composition, storytelling, picking poses, and the artist's lessons. Current state only, like `engine/`. |
| `proposals/` | Ideas and plans not (fully) built. One file per proposal, named `YYYY-MM-DD-<topic>.md`, with its date and status (proposal, partly implemented, implemented, dropped) at the top. When a proposal is built, its working parts move into `engine/` or `panels/` and its status says so. |
| `issues/` | Open problems. `rules-to-migrate.md`: what the code still decides by a rule instead of from the drawings, what each rule waits for, and the larger steps still to do. `missing-poses.md` (generated): poses the story needs. `missing-props.md` (generated): props the panels use with no drawn art, and the panels' prop wishes. `problem-poses.md`: what looks wrong in the poses and faces, and where to fix it (pose, drawing or code). Fixed problems are removed. |
| `journals/` | Dated articles: surveys and background reading behind a decision still to be made. Named `YYYY-MM-DD-<topic>.md`. Not instructions and not kept up to date; what is decided from one becomes a proposal. |

## Engine

- `engine/engine.md` — the art engine in detail: file layout, commands, tests, the figure model, the pose lab.
- `engine/pipeline.md` — how drawings and JSON reach the renderer, the labs and the reader site (a Mermaid diagram).
- `engine/style-bible.md` — the visual rules; the renderer is judged against them.
- `engine/drawn-parts.md` — bodies from the artist's part drawings: the parts files, how a figure is built.
- `engine/faces.md` — faces: the drawing files, and how a head is turned and tilted from its front and side drawings.
- `engine/pose-data.md` — the pose data: bases and gestures, story moments and wanted poses, composition (`src/compose.js`), the pose lab, naming.
- `engine/publishing.md` — the reader site, the panel lab and its drafts, Cloudflare publishing.

## Panels

- `panels/panel-writing.md` — the checklist for writing a section's panels: the artist's directions and the lessons from reviews, grouped by subject. Read before writing panels; add every new lesson (one about a kind of scene goes in `layouts.md`).
- `panels/language.md` — the panel language: every field, depth, placement, reading a panel back as text.
- `panels/layouts.md` — the kinds of scene: the tags, their model panels, and how each is arranged (openers, sky and distance, throne, top view, forest, rocks, creatures, the giant, walls).
- `panels/sequential-grammar.md` — wordless storytelling principles (the clear-line school): camera discipline, cause and effect across the gutter, repetition as time.
- `panels/picking-poses.md` — finding a pose for a figure: the finding fields, the catalogues and gap report, the rules.
- `panels/depth-chart-<tall>.svg` — feet and head height by depth, per panel height, and `depth-chart-1-sill-0.svg` at sill 0 (`tools/depth-chart.mjs`).

## Proposals

- `proposals/2026-11-03-scene-spec.md` — scenes as specs or artist templates (spec route implemented as panels).
- `proposals/2026-11-06-held-props.md` — swords and bows along a reference line in the hand (implemented: `data/props/held/{sword,club,bow}.svg` with base + per-character layers, `tools/import-held.mjs`).
- `proposals/2026-11-07-contact-constraints.md` — pin feet while editing in the pose lab (implemented), `lookAt` to aim gazes, `held-by` to put a prop in a hand.
- `proposals/2026-11-07-pose-composition.md` — poses as a base × a gesture (partly implemented, now in `panels/picking-poses.md`; open: chest on reclined bases, gaps as products, half-copy in the lab, composition as spec).
- `proposals/2026-11-08-vertical-placement.md` — one `row` for vertical placement, by name or number; `shot` and `zoom` retired (implemented: `panels/language.md`, Rows; open: the row values, `top`'s size).
- `proposals/2026-11-13-any-pair-in-panels.md` — a panel may name any base-gesture pair, composed when drawn (implemented: `panels/picking-poses.md`; the reviewed list it kept was dropped 2026-11-14; open: turning upper-body `adjust`s into pairs, a pose picker).
- `proposals/2026-11-20-readable-panels.md` — panels a writer can understand from the JSON: a text read-back of the layout with contact checks, `depth`, surfaces on props, `look` / `holds`, adjust recipes turned into bases, stand-in aliases (partly implemented: the read-back and `depth`, `panels/language.md`).
- `proposals/2026-12-14-direction-grammar.md` — left to right outward, right to left home; antagonists against the heroes' direction (proposal, the artist to confirm).

## Journals

- `journals/2026-12-06-panel-language-survey.md` — similar projects and languages the panel language could draw from (stage blocking, film shot notation, relational layout, AI layout research, picture traditions), a direction, and names for the language.
- `journals/2026-12-07-slots-migration.md` — the slots migration: what changed in the language, every panel moved from a numeric `at` to a slot, counts before and after, and where numbers are still used.
- `journals/2026-12-14-panel-language-history.md` — the migrations behind the panel language: the old depth, head-unit nudges, `row`.

## Issues

- `issues/rules-to-migrate.md`
- `issues/problem-poses.md`
- `issues/nudges.md` — why the panels use `nudge` (every one sorted by reason), and what could replace those that stand in for a missing anchor, edge or framing.
- `issues/scales.md` — why the panels use `scale` (every one sorted by reason): figures made small to say distance, plain shapes standing for something, scenery sized to the frame; and what could replace them.
- `issues/unnamed-colours.md` — the colours panels write as a hex instead of a name, and where.
- `issues/missing-poses.md` — generated by `tools/pose-gaps.mjs`: story moments without a pose, wanted poses (`wanted` in `data/poses.json` is the source: new pose needs found while writing panels go there, each with its stand-in).
- `issues/missing-props.md` — generated by `tools/prop-gaps.mjs`: props the panels use that have no `data/props/<id>.svg`, with the panels that want each, and the panels' prop wishes in their own words. The starting point for a props session.

Related: `data/faces/README.md` (the face drawing workflow).
