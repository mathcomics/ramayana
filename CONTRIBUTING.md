# Contributing

Thank you for your interest. This project will welcome collaborators, and
full contribution guidelines are **coming soon**.

Until then:

- **Issues are welcome:** bug reports, rendering problems, and questions
  about the code or the story.
- **Please open an issue before a pull request**, so we can agree on the
  change first. The art follows one artist's style
  (`docs/engine/style-bible.md`), and the panels are reviewed by the
  artist, so changes to drawings, panels or the manuscript need that
  conversation first.
- Run `npm test` before you submit anything. A refactor must leave the
  render snapshot unchanged (see
  [docs/engine/engine.md](docs/engine/engine.md), Tests).
- A visual change needs a render someone has looked at at real phone
  size, and a matching rule in the style bible.
- Do not trace or copy third-party artwork. Everything is derived from
  the style bible and the artist's own drawings, and any use of
  third-party artwork is disclosed (see the README, Credits).

By contributing you agree that your code is licensed under the MIT
License and your art or text under CC BY-NC-SA 4.0 (see `LICENSE`).

## Quick start

Needs [Node.js](https://nodejs.org/) 18 or later. PNG output also needs
`rsvg-convert` (librsvg) or [`resvg`](https://github.com/linebender/resvg).
There are no npm packages to install and no build step.

```sh
git clone https://github.com/mathcomics/ramayana.git
cd ramayana
npm test                              # unit, data and render-snapshot tests
node tools/build-site.mjs             # the reader site → _site/index.html
node tools/render-panels.mjs 05       # chapter 5's panels → out/panels/05-the-golden-deer.png
node tools/contact-sheet.mjs monkey   # every pose on a monkey → out/contact-monkey.png
```

Open `_site/index.html` in a browser to read the story locally.

## Repository map

| Folder | What is in it |
|---|---|
| [src/](src/) | The renderer: skeleton and pose composition, drawn parts, figures, panels and SVG output |
| [data/](data/) | The artist's drawings (faces, parts, props) and the pose, character and species data |
| [panels/](panels/) | One JSON file per panel, one folder per chapter |
| [manuscript/](manuscript/) | The story: canon, cast and the 18 chapter briefs the panels follow ([its README](manuscript/README.md)) |
| [tools/](tools/) | The site builder, panel and pose renderers, catalogues, importers for the drawings, and the lab pages |
| [test/](test/) | `npm test`: unit tests, data integrity and a render snapshot |
| [docs/](docs/) | Design documents, proposals and open issues ([how they are organised](docs/README.md)) |

## Learn more

- [docs/engine/engine.md](docs/engine/engine.md): the renderer, its file
  layout, commands, tests, the figure model and the labs in detail
- [docs/engine/style-bible.md](docs/engine/style-bible.md): the visual
  rules every render is judged against
- [docs/engine/pipeline.md](docs/engine/pipeline.md): how drawings and
  JSON reach the renderer and the site (a diagram)
- [docs/panels/language.md](docs/panels/language.md): the panel language
- [manuscript/scenes.md](manuscript/scenes.md): the story, chapter by
  chapter

## How the sessions are set up

The code and the panel drafts are written with
[Claude Code](https://claude.com/claude-code). Each of the three roles
has its own `CLAUDE.md`, in [manuscript/](manuscript/CLAUDE.md),
[panels/](panels/CLAUDE.md) and [data/](data/CLAUDE.md), saying what it
owns and what it must read first; `.claude/skills/` holds the repeated
procedures. The top `CLAUDE.md` is the most current picture of where
the work stands. The pose lab and panel lab mentioned there are private
editing pages for the artist.
