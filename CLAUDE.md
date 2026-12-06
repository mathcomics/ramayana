# Ramayana

Ramayana story art in the artist's own style, rendered as SVG
for a smartphone (portrait) webapp.

## Roles

A session works in one of three roles, set by the folder its task is in.
Each folder's `CLAUDE.md` is the contract for that role (what it owns,
what to read first, where to log) and loads automatically when files
there are touched; read it before starting.

| Role | Folder | Owns | Hands off through |
|---|---|---|---|
| **Manuscript writer** | `manuscript/` | the story: which episodes are told, chapter contents and beats, canon, who is named | — (applies `pending-changes.md`) |
| **Panel writer** | `panels/` | panel ids, heights, shots, order and composition | `manuscript/pending-changes.md` for the story; `needs` + `wanted` in `data/poses.json` for missing poses and props |
| **Data editor** | `data/` | poses (bases, gestures), placing faces, parts and props from the artist's drawings | the tools' reports, for the artist to fix in the drawings |

A role never edits what another owns: a panel writer does not touch
`scenes.md`, a manuscript writer does not renumber panels, no one edits
the artist's curves or colours. Work on the renderer and tools (`src/`,
`tools/`, `test/`) follows this file alone.

## Architecture (planned)

scene spec (JSON) → layout → figure geometry → SVG

- Specs are symbolic: species, pose, facing, placement. Never raw coordinates.
- The renderer is deterministic. Randomness (brush roughness, crowd variety)
  is always seeded.
- LLM generation of specs comes later. Three species: monkey, male,
  female (rakshasas are male/female characters, not a species).

## Source of truth

- `README.md` — the overview for visitors; `docs/engine/engine.md` — layout,
  commands, tests, figure model, pose lab. `LICENSE`: code MIT, art and story
  CC BY-NC-SA 4.0 (`LICENSE-ART.md`).
- `docs/README.md` — how the docs are organised: `docs/engine/` (how the
  renderer, data, tools and site work now, no history), `docs/panels/`
  (what the panel writer needs: language, layouts, composition, poses), `docs/proposals/` (dated, status at the top),
  `docs/issues/` (`rules-to-migrate.md`, `problem-poses.md`). Log every
  problem found in one of the two issue files.
- `docs/engine/style-bible.md` — visual rules. Read it before changing the renderer.
- `docs/panels/language.md` — the panel language as implemented;
  `docs/engine/publishing.md` — the reader site, the panel lab, Cloudflare publishing.
- `docs/panels/panel-writing.md` — **read before writing panels**: the
  checklist, the artist's directions and review lessons. When the artist
  corrects a panel or a review finds a mistake, add the lesson there in
  the same commit.
- `docs/panels/composition.md` — how panels are arranged (chapter
  openers, sky and horizon, throne, top view).
- `docs/panels/layouts.md` — the tags: each kind of scene and how it is
  built; and how the depths are set.
- **Tags** — a panel's `tags` (e.g. `frieze`, `spy`, `giant`) name the
  kind of scene it is an example of (`docs/panels/layouts.md`). No panel is
  locked or special: tagged panels are reworked like any other
  (artist, 2026-11-27).

## Layout

    docs/        engine/ (how it works), panels/ (writing panels), proposals/, issues/ (docs/README.md)
    src/         renderer library (skeleton, species, parts, svg output)
    data/        species profiles, poses (JSON)
    tools/       pose lab, contact sheet, parts sheet; lib.mjs + svg.mjs shared helpers
    test/        npm test (node:test): unit, data integrity, render snapshot
    manuscript/  story text and scene breakdown (own README)
    panels/      panel definitions, one folder per chapter
    out/, _site/ generated (not committed)

## Conventions

- Measurements in head-units; panels use an SVG viewBox.
- Test renders at real phone size (figures ~60–150 px tall).
- After any renderer change, regenerate the contact sheet and look at it.
- Pushing to `main` publishes the reader site
  (https://ramayana.lilboox.com; Cloudflare Pages builds it on every
  push, `docs/engine/publishing.md`, Publishing).
- Run `npm test` before every commit. A refactor must keep the render
  snapshot unchanged; an intended visual change is accepted with
  `UPDATE_SNAPSHOT=1 npm test` after looking at the render.
- Commits: author somdip <141280921+somdipdatta@users.noreply.github.com>, **unsigned**. After cloning,
  run `git config --local commit.gpgsign false` (the session's signing key
  is not on the GitHub account, so signed commits show "Unverified").
- Do not trace or copy third-party reference material; derive
  primitives from the style bible and the artist's own work.

## Commands

    node tools/contact-sheet.mjs monkey --zoom 3   # out/contact-monkey@3x.png
    node tools/build-poselab.mjs                   # out/poselab.html (published artifact)
    node tools/pose-catalogue.mjs                  # out/pose-catalogue.png (poses + story moments)
    node tools/base-catalogue.mjs                  # out/base-catalogue.{png,html}: distinct lower bodies
                                                   # page: https://claude.ai/artifact/9VH3oVabnkmaxNHcwDFLzz
    node tools/gesture-catalogue.mjs               # out/gesture-catalogue.{png,html}: distinct upper bodies
                                                   # page: https://claude.ai/artifact/RmiwkAFe1gBtRkHFpHzUm5
    node tools/pose-gaps.mjs --scenes 04           # docs/issues/missing-poses.md; candidates per scene
    node tools/prop-gaps.mjs                       # docs/issues/missing-props.md; placeholder props per panel
    node tools/import-held.mjs                     # data/props/held/{sword,club,bow}.svg -> data/held.json
    node tools/check-faces.mjs                     # face drawings: what composes, what to fix
    node tools/view-gaps.mjs                       # docs/issues/missing-views.md: head views to draw

Pose lab (published artifact; edits bases and gestures, angles and
finding fields, saving to its database, collections `bases`,
`gestures`): https://claude.ai/artifact/631NuGY6VEftsybpaEDWUA
Saves are reviewed and then merged into `data/bases.json` and
`data/gestures.json`: the `commit-pose-lab`
skill (`.claude/skills/`), which also deletes the merged saves — a save
overrides the repo entry in the lab.

    node tools/render-panels.mjs 02                # out/panels/02-*.png + .txt read-backs + issues/needs
    node tools/describe-panel.mjs 02 --problems    # panels as text: contact, covered faces, in the air
                                                   # (--props, --poses: drawing sizes/anchors, pose measures)
    node tools/depth-chart.mjs                     # docs/panels/depth-chart-<tall>.svg: feet, head by depth
    node tools/build-site.mjs                      # _site/ (Cloudflare Pages runs this)
    node tools/build-panellab.mjs                  # out/panellab.html (published artifact)
    node tools/renumber-panels.mjs 05 --dry        # settled chapter -> consecutive ids (inserts are 05.01a)
    node tools/flip-panel.mjs 18.07                # mirror a panel left to right (flip-panel skill)

Panel lab (published artifact, drafts in its database, collection
`panels`): https://claude.ai/artifact/RrHEPbeEDjq9T5WGRJKhDG
Drafts are merged into `panels/` when asked — the `commit-panel-lab`
skill: merge, commit, delete the merged drafts (a draft overrides the
repo panel in the lab) unless saved again since; republish the lab after
renderer or panel changes.

## Where the work stands

### Story

`manuscript/scenes.md` is **18 chapter briefs** (arc, 2–3 beats, *Must
show*, *Not shown*), with the canon and the continuity-and-motifs list
at the top; a panel session reads them before writing a chapter.
**Chapter 5 is the only artist-reviewed chapter** and the model for the
rest: more, simpler panels, with context carried between them
(sequential art, not single paintings).

### Panels

`panels/` is the source of truth for ids and order; what changed there
and is not yet in the briefs is in `manuscript/pending-changes.md`, and
the history is in git. Here only the state of each chapter:

| Chapter | Panels | State |
|---|---|---|
| `01-intro` | 9 | the artist's drafts of the court |
| `02-the-throne` | 16 | against the brief |
| `03-the-forest` | 12 | predates the briefs — to revisit |
| `04-surpanakha` | 18 | predates the briefs — to revisit |
| `05-the-golden-deer` | 30 | artist-reviewed; the model chapter |
| `06-jatayu` | 23 | against the brief |
| `07-sugriva` | 15 | against the brief |
| `08-bali` | 21 | against the brief |
| `09-the-leap` | 14 | against the brief |
| `10-the-ring` | 29 | against the brief; variations to choose from (the night search, Sita's visitors, the grove by day) |
| `11-lanka-burns` | 27 | first draft; variations of the city's panic to choose from; the homecoming still to write |
| `12-the-bridge` | 31 | first draft; variations of the shore to choose from |
| `13-the-war-begins` | 13 | first draft; variations of the siege to choose from |
| `14-kumbhakarna` | 29 | variations of the fight and the death to choose from; the waking still exploratory (toward 5–6 panels) |
| `15-the-mountain-of-herbs` | 32 | first draft, with variations to choose from |
| `16-indrajit` | 16 | first draft, with variations of the shrine to choose from |
| `17-ravanas-fall` | 21 | first draft, reworked by the artist; variations of the head and the last arrow; the pyre still to write |
| `18-return` | 7 | first draft |
| `reference` | 7 | reference drawings, panel lab only (not on the site) |

Every drawn chapter's folder number matches its brief number. Panels
with `tags` (35) are examples of a kind of scene, not locked; the tags
and what each kind of scene looks like: `docs/panels/layouts.md`.

The chapters that predate the briefs are too complex (the artist); each
is reworked against its brief when it comes up — splitting single
paintings into more, simpler panels, dropping what the brief does not
show, and swapping the `adjust` stand-ins for the real poses.

### Figures

Bodies, faces and poses all come from the artist's drawings
(`docs/engine/drawn-parts.md`, `faces.md`, `pose-data.md`). What the
code still decides by a rule instead: `docs/issues/rules-to-migrate.md`;
what looks wrong: `docs/issues/problem-poses.md`.

- **25 characters** in `data/characters.json` (monkey3, with a grey beard, added 2026-11-24; monkey2, a bearded monkey, added 2026-11-18; raxas_m4, bald, added 2026-11-16; Kausalya, the sage and the
  generic men male1, male2 added 2026-11-14).
  More generic monkeys and rakshasas come from cloth colour and a cloth
  pattern, never from new characters. Every character has a front and a
  side face drawing; there is no generated fallback — except the
  side-only kaikeyi, kausalya and raxas_f1–f3 (`sideOnly`), which have a side face only and are
  never drawn in front view.
- **Poses: any base with any gesture**, named `<base>-<gesture>`, all
  side view (the front view is derived by the renderer). **28 bases**
  (`data/bases.json`: legs, lean, tail; `ground` and story moments
  `use`) and **63 gestures** (`data/gestures.json`: arms, chest, head,
  mouth; `hold` and `use`); `src/compose.js` composes a pair when a panel
  names it, so retuning a base or gesture changes every pose using it.
  There is no list of poses: the finding fields are on the halves
  (`docs/panels/picking-poses.md`).
- A head is always one of six drawn views, shown as drawn: front,
  three-quarter, side, back, down 40°, top (mirrored for the other side;
  `docs/engine/faces.md`). All are drawn by hand; a missing one shows
  as its nearest drawn view (`docs/issues/missing-views.md`).
- Weapons are drawn along a reference line in the hand
  (`data/props/held/`, a per-character version where one exists);
  `grip: "both"` solves the second arm onto the hilt.

### Props

Every `data/props/<id>.svg` is a prop (72; the top-view people, surf and single tree deleted 2026-11-26; the chariot added 2026-11-21, usually in the bottom right corner, cut by the edges); there is no registry.
A prop id with no drawing renders as a fixed 2 × 2 head-unit labelled
box. A prop can carry anchors a figure stands or sits on
(`on: "<prop>#<anchor>"`) and can be recoloured per use (roles named on
the drawing's root: `data-recolor-body`, `data-recolor-cloth`). The queue: `docs/issues/missing-props.md`.

### Open

- **16 wanted poses** in `data/poses.json` (`wanted`), each with the
  stand-in to use meanwhile; `docs/issues/missing-poses.md` is the
  generated queue.
- Head views: body hair (`hair-body`) per head view, and the rakshasa
  men's props in their extra views (copied from Rama) —
  `docs/proposals/2026-11-12-head-rendering-survey.md`, Open.
- Face guides are stale: the base faces were redrawn after the guides
  were last refreshed. Run `node tools/face-templates.mjs` and commit
  (guide layers only; the diff is large because of the layout).
- Wanted next: a pose picker in the panel lab (filter by story moment,
  tap to insert), and the open items in `docs/proposals/`.
