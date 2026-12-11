# Ramayana

The Ramayana, told as **wordless** illustrated panels, easy to read on a
phone, scrolling down one chapter at a time.

**Read it:** https://ramayana.lilboox.com

## The idea

This is a work of art made by a human and an AI together. The book is
one goal; the other is to find out, by making it, what the AI is good
at, where it struggles, and how the two can complement each other and
help each other work.

The AI takes on three roles:

- **Manuscript writer.** Chooses which episodes of the epic are told,
  divides them into chapters and story beats, keeps the cast and the
  canon consistent, and checks that every moment can be told without
  words.
- **Panel writer.** Turns each chapter into a sequence of panels: who
  is in each one, what they are doing, which way they face, how near
  they stand. The panels are in
  [`panels/`](panels/).
- **Data editor.** Along with the artist, designs how poses are
  made, the component parts, the tools and the rendering rules.

The artist redraws and adjusts the parts, some of them first attempted
by the AI, and reviews the panels. Corrections become written lessons
for later panels.



## What we have found so far

**The AI (Claude) writes:** I am most useful where the work is structure
and volume: keeping the epic's continuity across 18 chapters, turning
the briefs into several hundred panels, and building the renderer and
the tools that let the artist's drawings be reused everywhere. I am
weakest at the thing the book depends on: seeing the picture. When I
guessed which of eleven panels the artist would accept, I was right
about three. My objections were abstract (pacing, variety of shots);
the artist's were physical (a foot beside the stone it should stand on,
a rock not in the hand that carries it), and I had looked at the same
renders without noticing. I also tend to answer a drawing problem with
more code. A computed model for turning heads grew patch by patch until
a count showed that it served only 12% of the heads in the panels, and
six hand-drawn views replaced it. What works is turning the artist's
eye into something I can read. A correction written down as a rule
holds for every later panel. A tool that reports a foot off its stone
or a covered face catches what I miss. And where the choice is one of
taste, I draft variations and the artist chooses.

**The Artist (Somdip) writes:** The AI (Claude) excelled as a manuscript writer from the beginning. As a data editor for poses it was a great collaboration. The AI created all necessary tooling, and sometimes initial versions of the svg parts which I later refined. The AI also made excellent suggestions for the modeling approach for the face, and poses, based on survey of prior art.

As a panel writer the AI struggled most. In the beginning none of the panels created by AI were usable. It improved when we simplified [the language](docs/panels/language.md) to make it "easier to read" than "precise control", and use more "relations" than "coordinates". As of now I can ask AI to generate 10 panels, and 3 of them can be used with minor tweaks.


## How it works

The art is not drawn panel by panel. The parts (faces, bodies, hands,
weapons, props) and the poses are made once, and a small deterministic
renderer assembles every panel from a short description of the scene.

```
panel (JSON) → layout → figure geometry → SVG
```

A panel says *who* is in the scene, *what pose* they are in, *which way*
they face and *where* they are (near or far, on the steps, on a throne).
It never holds coordinates. This is panel 05.04, Ravana on his throne:

```json
{
  "scene": "Lanka: Ravana on his throne, from the front.",
  "tall": 1,
  "ground": "sunshine",
  "figures": [
    { "prop": "throne-lanka", "at": "center", "depth": "mid" },
    { "character": "ravana", "pose": "chair-armrest", "view": "front",
      "on": "throne-lanka" }
  ]
}
```

`chair-armrest` is a pose made of a base (`chair`) and a gesture
(`armrest`). The full panel language is in
[docs/panels/language.md](docs/panels/language.md).

- **Figures** are built from drawings: body parts (`data/parts/`),
  each character's drawn face, up to six views of the head (`data/faces/`), and held
  weapons (`data/props/held/`).
- **Poses** are any lower body (a *base*: legs, lean, tail) with any upper
  body (a *gesture*: arms, chest, head), in `data/bases.json` and
  `data/gestures.json`. Retuning one base changes every pose that uses it.
- **The renderer is deterministic.** The same panel always draws the same
  picture, and any variety (brush roughness, crowds) is seeded.
- **No dependencies.** Plain Node.js with ES modules: no npm packages,
  no build step, and tests use Node's built-in runner.


## Contributing

Collaboration guidelines are coming soon. Until then, issues are
welcome. Please open one before a pull request.
[CONTRIBUTING.md](CONTRIBUTING.md) also has the technical side: how to
run the project, a map of the repository, where the documentation is
and how the AI sessions are set up.

## Credits

The ground colours are adapted from the
[Summer Swatches](https://www.kerribradford.com/product/summer-swatches/)
palette by Kerri Bradford Studio.

## License

- **Code** (`src/`, `tools/`, `test/`): [MIT](LICENSE).
- **Art and story** (`data/`, `panels/`, `manuscript/`, `docs/`, and
  everything rendered from them, including the site):
  [CC BY-NC-SA 4.0](LICENSE-ART.md).

The Ramayana itself is public domain. This project's telling follows
Romesh C. Dutt's 1899 condensation (see
[manuscript/README.md](manuscript/README.md)).
