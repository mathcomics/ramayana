# Publishing: the reader site and the panel lab

How the panels reach readers (the site) and the artist (the panel lab),
and how the lab's drafts come back into `panels/`. What a panel says:
`docs/panels/language.md`.

## The reader site

`_site/` (not committed), built by `tools/build-site.mjs`: a wordless index — a grid of rounded square tiles, three to a row, one per chapter (all `## N.` headings of `manuscript/scenes.md`), each a drawn face, a prop, or a small cropped panel (figures in poses, props) on the chapter's typical ground (`panels/icons.json`; those without panels dimmed, not links) — and one wordless scrolling page per chapter, with a floating group of buttons at the bottom: home (the index), a solid triangle arrow to the previous chapter, this chapter's Devanagari number, and an arrow to the next; black on white (a faded empty button where there is no previous or next).
Chapter icons: `panels/icons.json` (the comment at the top of
`tools/build-site.mjs` describes an icon). The folder `panels/reference/`
(ids `ref.NN`) is shown in the lab and checked by the tests, never
published.

## Panel lab

The **panel lab** (`tools/build-panellab.mjs`, published artifact) shows any
section as it will scroll on a phone while you edit a panel's JSON. Its
third column lists the chapters and every name a panel may use
(characters, poses, bases, gestures, props, grounds) with a count of the
panels using each; tapping a name shows all those panels, across
chapters, in place of a chapter.

Pick a section; the phone shows it as it scrolls. Pick a panel (or tap it
in the phone) and edit its JSON; it re-renders as you type and lists
issues. Below it, **Anchors in this panel** lists every prop in the panel
(by its `id`, else its name) with the anchors its drawing carries, and
each figure's carry points (`#hands`, `#head`, …); tap one to copy its
`"on"`.
**Save draft** stores the panel in the lab's database (collection `panels`);
drafts show with a dot and survive reloads. **Insert after** adds a
copy of the selected panel right after it, under the next free id (see
`docs/panels/language.md`, Ids); it is kept once saved as a draft (**Discard new panel** drops it
before that). Claude merges drafts into `panels/` when asked, as with
poses — a draft with a new id becomes a new file.

A draft always overrides the repo panel in the lab, so a stale draft
hides every later repo change to that panel. **After a merge is
committed, delete each merged draft** — re-read it first and delete it
only if it still matches what was committed (the artist may have saved
it again since; a newer draft is kept). Then rebuild and republish the
lab. The whole procedure is the `commit-panel-lab` skill
(`.claude/skills/`), with `tools/merge-panel-drafts.mjs` doing the merge.

## Publishing (Cloudflare Pages)

One public site. The Pages project `ramayana` is connected to GitHub:
Cloudflare builds and publishes the
site itself on **every push to `main`** on origin, so pushing is
publishing — there is no manual step (follow a build in Cloudflare under
Deployments). Readers reach it at `https://ramayana.lilboox.com`, which
redirects to `https://ramayana-7fw.pages.dev`.

One-time setup by the repo owner:

1. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to
   Git** → GitHub → allow only `mathcomics/ramayana`.
2. Build settings: project name `ramayana`; framework preset **None**;
   build command `node tools/build-site.mjs`; output directory `_site`;
   production branch `main`. Node version comes from `.node-version`.
   Save and deploy.
3. **Automatic builds:** project → Settings → Builds → **Branch
   control**: automatic production branch deployments on; preview
   deployments **None**.

The build needs no npm packages and no `rsvg-convert` (the site uses inline
SVG).

## Commands

```sh
node tools/build-site.mjs           # _site/ (the reader site)
node tools/build-panellab.mjs       # out/panellab.html (published as the panel lab)
node tools/merge-panel-drafts.mjs <dir> [--dry]   # lab drafts into panels/ (the commit-panel-lab skill)
```
