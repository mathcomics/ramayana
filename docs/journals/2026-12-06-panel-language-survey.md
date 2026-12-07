# What the panel language could learn from others

2026-12-06 · a survey, not a proposal. Revised 2026-12-07: one part of
it, placing by slot, was then tried on every panel (the slots trial), and
the counts below show the panels before and after. The rest is still
neither built nor decided.

Panel writing is the hardest thing this project asks of an AI. The
panels it writes often look wrong to the artist, and the perspective is
often wrong. One way to help is a better language: fewer numbers whose
meaning is unclear, more words that say what the picture is. This
article looks at who has tried something similar, what they learned,
and what we could take. It ends with names for the language.

How it was made: the repo's own docs and a count over `panels/`, then
web searches. The outside sources were read as search summaries and
abstracts, not in full. Sources without a link are cited from general
knowledge and were not checked again.

## Where the language stands

Counted over every panel file, before the slots trial (2026-12-06, 373
panels, 1374 entries) and after it (2026-12-07, 376 panels, 1398
entries). Both columns come from one script run on the two states, so
a few of the first column's figures differ a little from the first
edition of this article, which counted `at` and the free numbers in a
way it did not write down.

| What | Before | After |
|---|---|---|
| Entries placed across the panel by `at` | 1072 | 1065 |
| … with a number | 1072 | 32 |
| … with a slot (`left`, `center` …) | 0 | 1020 |
| … with a relation (`with`, `before` …) | 0 | 13, all `with` |
| Different `at` values in use | 100 | 37 |
| Panels with no numeric `at` | 2 | 350 |
| Entries on the default depth | 774 | 788 |
| … on a named depth | 417 | 424 |
| … on a numeric depth | 145 | 147 |
| Entries with a `scale` | 460, in 199 panels | 448, in 193 panels |
| Entries with a `nudge` | 402, in 170 panels | 390, in 163 panels |
| Entries with a `rotate` | 202, in 125 panels | 209, in 128 panels |
| Entries with an `adjust` | 121, in 77 panels | 121, in 72 panels |
| Entries placed `on` something | 334, in 160 panels | 386, in 181 panels |
| Numbers a writer chose freely, all panels | 2676 | 1595 |
| … per panel | 7.2 on average, 6 at the median, 41 at most | 4.2 on average, 3 at the median, 24 at most |
| Panels with no free number at all | 1 | 77 |

A free number is any number other than zero in `at`, `depth`, `scale`,
`nudge`, `rotate`, `adjust`, `repeat`, a foreground's line, and the
panel's `horizon` and `sill`.

**What the trial did.** Every `at` was snapped to the nearest slot, and
the artist then went through all eighteen chapters in the panel lab,
correcting what the snap had spoiled. The slots are now seven: `left`,
`center-left`, `center`, `center-right`, `right`, and `off-left` and
`off-right` at the edges. Three of them carry nearly all the work:
`center` 329 entries, `left` 309, `right` 265; the other four have
between 22 and 33 each. Entries that share a slot stand side by side in
the order listed, a step apart that shrinks with depth more slowly than
the figures do. `{ "with": X }` puts an entry on the same spot as
another, unspaced. A number is still allowed, and 32 entries in 26
panels use one: 3% of the entries placed by `at`.

**What it did not do.** The fall in free numbers, 1081, is almost all
`at`: 1040 numbers became words. `scale`, `nudge`, `rotate` and
`adjust` are where they were, and they are now three quarters of the free
numbers that remain (1197 of 1595). `on` grew by 52 entries, partly from two things
the trial added because panels needed them: a figure placed with its
hand on another's hand (a clasp, a grab), and a `chest` anchor on an
animal for an arrow.

The three observations below were written before the trial and are
left as they were, each with a note on what the trial showed.

Three things stand out.

**The words exist and nobody uses them.** The language has had slots
and relations since the start. Not one panel uses either today, and git
history shows only two commits that ever put a relation in a panel.
Every figure is placed by a number. So adding more words is not enough:
the words must be the easiest way to get the picture right, or the
writer and the lab fall back to numbers.

*After the trial:* this held. The slots were taken up once two things
changed: sharing a slot no longer stacks figures on one spot, and the
lab offers the slot names. The artist then edited some 130
panels in the lab and the numeric `at` did not come back.

**Where words did replace numbers, they stuck.** Four entries in five
take their depth from a name or the default. `on` places a quarter of
all entries. Both were added because panels kept failing without them,
and both say something physical: how far away, and what it rests on.

*After the trial:* `at` now joins them, with 97% of placed entries on
a word.

**The numbers use eight different units.** `at` is a share of the
width. `depth` is a distance in steps of the reader's distance from the
window. `nudge` is in the entry's own head-units, so it shrinks with
`scale`. `scale` is a factor. `horizon` is a share of the bottom
square. `eye` is in standing men. A foreground is a share of the panel
height. `rotate` is degrees. A writer who cannot see the picture has to
hold all eight in mind.

*After the trial:* `nudge`, `horizon` and the new `sill`, which
replaced `eye`, are now all shares of the panel (changed the day this
was written; `docs/panels/language.md`, Units). And with `at` a word,
a writer meets one unit fewer.

The repo has already said most of what is wrong:
`docs/issues/nudges.md` sorts every nudge by reason (over half stand in
for an anchor, an edge or a framing the language cannot say) and
`docs/proposals/2026-11-20-readable-panels.md` proposes the read-back,
`depth`, surfaces, `look` and `holds`. This survey does not repeat
them. It asks what others did with the same problems.

## Nobody has built quite this

No project found does what this one does: an AI writes a symbolic
description, and a deterministic renderer draws it from an artist's own
parts. The neighbours fall into five groups.

| Group | Examples | Nearest to us in |
|---|---|---|
| Comics made from stock figures | Comic Chat (Microsoft, 1996), Comicgen (Gramener), Ren'Py visual novels | figures chosen by name, pose and expression; a few named positions |
| Text to scene | WordsEye (2001), Abstract Scenes clip art (2013) | relations between things; poses from a library |
| Film and stage notation | stage blocking, the Prose Storyboard Language, the Declarative Camera Control Language | saying what the viewer sees, not where the camera is |
| Layout by relation | Pic, TikZ, Graphviz, Penrose, Bluefish, Scenic | relations in place of coordinates, with a solver |
| AI layout | LayoutGPT, Holodeck, LayoutVLM, SceneCraft, the 2025 story-to-comic pipelines | what language models get right and wrong in space |

Markup languages for comics exist too (the Comic Book Markup Language,
built on TEI). They describe finished comics for scholars: panels,
balloons, captions. They do not say where a figure stands, so they have
little for us.

The 2025 story-to-comic systems (DreamingComics, the layout-controlled
manga generators) have a language model write panel boxes and character
boxes, then a diffusion model paints inside them. They do not need
feet to touch the ground, because the image model paints over the
joins. We do, so their layout formats are too coarse for us.

## Lesson 1: a stage, not a canvas

**Theatre blocking.** Directors have placed actors in words for
centuries. The stage is a grid of nine areas: three across (left,
centre, right) and three deep (downstage is near the audience, upstage
far). An actor's body has five positions: full front, one-quarter,
profile, three-quarter, full back. A whole production is written in a
prompt book with those words and a few arrows.

That is our language with other names. Across is `at`, deep is `depth`,
and the body positions are `facing` with the six drawn head views. The
difference is that blocking has no numbers at all. Fine placement comes
from relations ("above the table", "crosses to Rama") and from the
actors, who know not to stand in front of each other.

**Ren'Py.** The most widely used language for visual novels places a
character with one line: `show eileen happy at right`. `eileen` is the
character, `happy` an attribute that picks the drawing, `right` a named
position. There are about seven positions. A character that is shown
again without `at` stays where it was. Thousands of non-programmers
write whole stories this way.

Two ideas matter for us. Attributes after the name pick the drawing, as
our `<base>-<gesture>` does. And **position carries over**: the next
line only says what changed. Our panels each start from nothing, though
the artist's rule is that context is carried between panels
(sequential art, not single paintings).

**Comic Chat.** In 1996 Microsoft shipped a chat program that drew the
conversation as a comic, with no artist in the loop. It chose which
characters to show, where they stood, which way they faced, the zoom
and when to start a new panel. It did this with simple rules from
comics practice: speakers face each other, the first speaker stands on
the left, the camera pulls back when more people join. Users could
override a gesture, never a coordinate.

**Abstract Scenes.** In 2013 researchers asked people to build
thousands of clip-art scenes of two children in a park. A piece could
be put anywhere across, but only at three depths (three sizes) and
could only be flipped left to right. Each child had seven poses and
five expressions. With that little, people made scenes that others
could describe and tell apart.

**What to take.** Our named depths are the three deep rows of the
stage, and they work. Across the panel we have 100 values where a stage
has three. The slots did not catch on because five fixed places cannot
seat four figures in a conversation. What blocking and Comic Chat use
is order and distance: who is left of whom, and whether they stand
touching, close or apart. That is a group, not five more slots.

*After the trial:* the guess about why slots failed was half right.
Five places could not seat four figures while each slot held one spot.
Once a slot holds a row, in the order listed, it does seat them: the
slot is the group and the list order is who stands left of whom. The
spacing word (touching, close, apart) was not needed; one step per
depth has been enough so far, with `with` for the cases that must
overlap. Two more slots were added after all, at the edges, for
figures entering or leaving.

## Lesson 2: say the shot, not the camera

**Film grammar.** A storyboard names how much of a person the frame
shows: extreme long shot, long shot, full shot, medium (from the
waist), close-up (head and shoulders), extreme close-up. The names
are defined on the body, not in metres. They are what a director says
aloud.

**The Prose Storyboard Language** (Ronfard and others, 2013, revised
2022) turns that into a formal language. One sentence describes one
shot: the shot size, then who is on screen, where in the frame, facing
which way, in what order of depth. It was designed for two uses at
once: to annotate an existing film by watching it, and to direct a new
one. The same sentence is both a description and an instruction.

**The Declarative Camera Control Language** and **the Virtual
Cinematographer** (both 1996) went a step further. They encoded the
standard ways to film a conversation, a chase or a fight as *idioms*,
taken from a film textbook. The writer names the idiom and the actors;
the system places the cameras. Their authors noted that film people
think in what appears on the screen, not in where the camera sits in
the world.

**What to take.**

- *A cut named on the body.* `nudges.md` counts 50 nudges that only
  set how much of a figure shows at a frame edge. A shot size says
  that directly: this figure is seen from the waist up. The read-back
  already reports cuts in those words ("shows down to the waist"). The
  language cannot yet ask for them.
- *The shot belongs to the panel.* Today each entry carries its own
  depth, so a writer can give a panel three cameras without noticing.
  A panel-level shot, with entries that only say "nearer" or "farther"
  than the main action, would make the common case one word and the
  mixed case visible.
- *One notation that describes and directs.* Our read-back describes a
  panel in one vocabulary and the JSON directs it in another. If the
  read-back used the words the writer is allowed to write, a writer
  could learn the language from read-backs of the artist's approved
  panels, and correct a panel by editing its description.
- *Idioms.* The tags in `docs/panels/layouts.md` are our idioms:
  `spy`, `frieze`, `throne`, `chase`. Today a tag is a label on an
  example to copy by hand. The 1996 systems suggest the next step: a
  tag that takes the actors and builds the layout, which the writer
  then adjusts. `docs/proposals/2026-11-03-scene-spec.md` calls this
  the template route.

## Lesson 3: relations, with a solver that knows the objects

**Pic, TikZ, Graphviz.** Drawing languages have offered relations for
forty years. In Pic (1982) a box is placed "right of the last box". In
TikZ it is `right=of a`. In Graphviz the author gives only which nodes
connect, and the program finds every position. People use these
because a relation survives an edit: move one thing and the rest
follow.

**Penrose and Bluefish.** Two recent research systems separate *what
is in the picture* from *how it is drawn*. In Penrose a diagram is a
list of objects and relations ("A is a subset of B"), and a style file
shared by many diagrams turns them into shapes. In Bluefish a relation
(align, stack, connect) is the basic building block, and one object
can take part in several relations at once: its place is set by all of
them together. Bluefish tells the author when two relations conflict.

**Scenic.** A language for describing road scenes to test self-driving
cars. An object is placed with *specifiers* that read as a phrase:
`left of ego by 0.5`, `facing toward the pedestrian`, `on the road`,
`ahead of the car by 10`. Specifiers combine freely, and each one may
set more than one property: `left of X` also turns the object the same
way as X unless told otherwise. A priority rule settles conflicts.

**WordsEye.** The first large text-to-scene system (2001) took English
sentences and built a 3D scene. Its main finding still holds: a
relation's meaning depends on the objects. "The apple is in the bowl"
and "the boat is in the water" need different placements. WordsEye
solved this by tagging every object with the places things can go: a
top surface, a cup-shaped inside, a handle. It also kept a library of
poses, each "a character in a configuration suggestive of an action",
which is how our gestures are defined.

**What to take.** Our relations failed and our `on` succeeded, and
these systems show why. `before` and `beside` touch two bounding boxes
and know nothing about the things inside. `on` uses anchors, which are
WordsEye's tags: the drawing itself says where hips, feet or a hand
go. The successful relations in other systems are of that kind.

- *More anchors and surfaces, fewer nudges.* Already proposed
  (`readable-panels.md`, section 3; `nudges.md`, items 2 to 4). The
  survey supports it: every working text-to-scene system puts this
  knowledge on the object.
- *Relations that set more than one thing.* In Scenic, "left of X"
  also sets the facing. For us, "faces Sita" could set `facing`, the
  head turn and the gaze together, and keep them right when either
  figure moves. `look` and `holds` are proposed already; the wider
  idea is that one phrase of intent replaces several numbers.
- *Several relations on one entry.* Today an entry has one `on` or
  one `at`. A figure that stands on a rock, behind a wall and facing
  another figure needs three.
- *Report conflicts.* When relations cannot all hold, say which.

## Lesson 4: what language models are good and bad at

The research is recent and does not all point one way.

- **LayoutGPT** (2023) asked a language model for image layouts as
  CSS, with properties such as `left`, `top` and `width`, and showed
  it worked much better than asking for bare numbers. A model does
  better in a format it has seen millions of times, with names it
  already knows.
- **Holodeck** (2024) furnishes 3D rooms. Its authors chose not to let
  the model write coordinates. The model writes relations ("the coffee
  table is in front of the sofa") and a solver finds positions, with
  collisions and walls as hard limits. Version 2 feeds the solver's
  failures back to the model: this object's constraints could not be
  met, try again.
- **LayoutVLM** (2025) found that neither pure numbers nor pure
  relations was best. The model writes both a rough position and the
  relations, and an optimiser reconciles them.
- **SceneCraft** (2024) has the model write a scene as relations, then
  render it, look at the render and correct itself.
- **Benchmarks of models writing SVG** (SVGenius, SVGEditBench,
  2025) agree on one thing: models usually understand what is wanted
  and fail at the geometry. Performance drops as the number of
  elements grows.

Read together:

1. A model can write a plausible number. What it cannot do is see what
   the number did. Numbers that a solver derives from a stated relation
   are safe; numbers the model must tune by looking are not.
2. Familiar words beat invented ones. "Upstage", "medium shot" and
   "left of" are in every model's training many times over. `nudge:
   [0, -0.5]` on a foreground is in none of it.
3. Feedback in words closes the loop. Our read-back
   (`describe-panel.mjs --problems`) is the same idea as Holodeck 2
   and SceneCraft, reached here for our own reasons.
4. Fewer free choices per panel means fewer mistakes. A panel had 7.2
   free numbers on average when this was written and has 4.2 after the
   slots trial.

One caution from our own record. An earlier session's guesses at which
panels worked matched the artist's verdict 3 times in 11, and the
artist's failures were contact and grounding. A language can remove
that class of error. It cannot supply taste: which pose has enough
energy, when a panel is too crowded. Those come from the tagged models,
the lessons in `panel-writing.md`, and the record of what the artist
changed (188 pose swaps, counted in `readable-panels.md`).

## Lesson 5: older picture traditions did without perspective

The art closest to this project is not on a computer.

- **Shadow puppets.** Tholu bommalata of Andhra and Ravanachhaya of
  Odisha have told the Ramayana for centuries with flat leather
  figures, jointed at the shoulder, elbow, hip and knee, faces in
  profile. That is our figure model: jointed parts, side view. Depth is
  shown by overlap and by size, never by a vanishing point. A large
  figure is an important one.
- **Story scrolls.** The patua scrolls of Bengal, the phad of
  Rajasthan and the kaavad (a painted box whose hinged panels the
  teller opens one by one) all tell a story as a run of framed
  pictures, unrolled or unfolded in order. Space inside a frame is
  stacked in registers: higher is farther.
- **The Chitrasutra.** The painting chapters of the
  Vishnudharmottara Purana list nine positions of a figure, from full
  front round to the back, each made by foreshortening the first. The
  later writers who describe it name the same views a theatre director
  does. Our six drawn head views are a subset.
- **Animation.** Lotte Reiniger's silhouette films and the multiplane
  camera after her put flat art on a few sheets of glass at set
  distances. Our "window" is that camera.

The common point: these traditions never asked the maker for a number.
They offer a few layers and a few views, and overlap does the rest.
Our panels failed on perspective mostly where a writer left the named
depths for hand-set sizes. The artist's own rules already say so: one
side per panel when two sides face each other across a distance, a
chase at one distance, top views only for places.

## What this points to

A direction, for a proposal to work out against real panels.

1. **Every number has a unit a person can point at, or it goes.**
   Head-units of a life-size man, body parts, or shares of the panel.
   Not "the entry's own head-units after scaling".
2. **A panel has a shot.** One word sets the usual distance; an entry
   says only if it is nearer or farther.
3. **Figures across the panel are an ordered group** with a spacing
   word (touching, close, apart), in place of a number each. *Done in
   the slots trial, without the spacing word: a slot holds a row in
   list order.*
4. **Contact is always a relation**, on anchors and surfaces the
   drawings carry: stands on, sits on, behind (hidden to the knees,
   the waist, the chest), holds, carries.
5. **Framing is named on the body**: shown from the waist up, cut at
   the knees, runs off the top.
6. **Intent replaces angles**: looks at, faces, holds.
7. **Height in the air is its own word**, since 149 honest nudges do
   that one job.
8. **The read-back speaks the language**, so that a description can be
   written back as a panel.
9. **Tags become templates** that take the actors and return a layout.
10. **The number stays as an escape**, counted. The share of entries
    that need one is the measure of how well the language fits. *For
    `at` that share is now 3%. For size and fine position it is not
    yet measured in this way: 448 scales and 390 nudges remain.*

A sketch of the difference, using the example in `language.md`. It is
an illustration only; the right-hand words are not designed yet.

```json
{ "character": "dasharatha", "pose": "stand", "facing": "left", "at": 0.74,
  "adjust": { "spine.chest": 40, "spine.lean": 10 } }
```

```json
{ "character": "dasharatha", "pose": "sit-slump", "on": "throne",
  "look": "down" }
```

Two things need checking before any of this is designed.

- **Why `scale` is used 460 times.** The nudges were sorted by reason
  and the result was useful. The scales have not been. Until they are,
  we do not know which of the ten points matter most.
- **Whether the lab is where the numbers come from.** Most panels pass
  through the panel lab, and the artist changed `at` 244 times in the
  merges counted by `readable-panels.md`. If the lab can only write
  numbers, a wordier language will be turned back into numbers at the
  first edit. *Checked by the trial for `at`: with the slot names in
  the lab, the artist kept to them.*

On syntax: JSON is not the problem. Scenic, Ren'Py and the Prose
Storyboard Language read like sentences, and that helps people. A
model writes JSON without trouble. What it lacks is meaning in the
values. Keep JSON; change the vocabulary.

## A name

The docs call it "the panel language". A name that carries the main
idea (a stage, a director) tells a new writer, human or model, how to
think about a panel before reading any field.

| Name | Meaning | For | Against |
|---|---|---|---|
| **Sutradhar** | "holder of the strings": the director and narrator of Sanskrit drama, who sets the stage and introduces the play; also the puppeteer | Says what the language does: it directs figures on a stage. Fits the stage vocabulary this survey points to. The panel writer is the sutradhar | Long. It names a person, not a notation. Also a surname |
| **Rekha** | "line"; one of the elements of painting in the old treatises; the Lakshmana rekha, the line drawn around the hut | Short. From the story itself. Names the clear-line style | The Lakshmana rekha comes from later tellings, not Valmiki. A common first name |
| **Ranga** | both "stage" and "colour" in Sanskrit | Short. Covers placing and the flat colour grounds | Less specific to this project |
| **Kaavad** | the Rajasthani story box whose painted panels are opened one at a time | The reader's scroll of panels is a kaavad | Names the delivery more than the language |
| **Leela** | "play"; the Ramlila is the Ramayana staged each year by ordinary people | Warm, well known | Already the name of a chess engine and other software |
| **Chitrasutra** | "the rules of the picture" | Exactly what a panel language is | It is the title of the ancient treatise itself |
| **Blocking** | the theatre's word for placing actors | Plain English, self-explaining | Generic; hard to search for |

Recommended: **Sutradhar** for the language, with **Rekha** as the
second choice if a short word matters more. A light web search found
no programming language or drawing tool called Sutradhar or Rekha;
"Sutra" alone is taken by several AI products. The check was not a
trademark search.

## Sources

Comics from stock figures

- Kurlander, Skelly, Salesin, *Comic Chat*, SIGGRAPH 1996:
  https://grail.cs.washington.edu/wp-content/uploads/2015/08/comics.pdf
- Comicgen, Gramener: https://github.com/gramener/comicgen
- Ren'Py, transforms and the `show` statement:
  https://www.renpy.org/doc/html/transforms.html
- Walsh, *Comic Book Markup Language*, DHQ 2012:
  https://digitalhumanities.org/dhq/vol/6/1/000117/000117.html

Text to scene

- Coyne, Sproat, *WordsEye: An Automatic Text-to-Scene Conversion
  System*, SIGGRAPH 2001:
  https://www.cs.columbia.edu/~coyne/papers/wordseye_siggraph.pdf
- Zitnick, Parikh, *Bringing Semantics into Focus Using Visual
  Abstraction*, CVPR 2013:
  https://openaccess.thecvf.com/content_cvpr_2013/papers/Zitnick_Bringing_Semantics_into_2013_CVPR_paper.pdf
  (the three depths and the pose counts are from memory)

Film and stage

- Ronfard, Gandhi, Boiron, Murukutla, *The Prose Storyboard Language*,
  2013, revised 2022: https://arxiv.org/abs/1508.07593
- Christianson and others, *Declarative Camera Control for Automatic
  Cinematography*, AAAI 1996; He, Cohen, Salesin, *The Virtual
  Cinematographer*, SIGGRAPH 1996:
  https://www.microsoft.com/en-us/research/?p=150986
- Stage areas and body positions:
  https://en.wikipedia.org/wiki/Blocking_(stage)

Layout by relation

- Ye and others, *Penrose: From Mathematical Notation to Beautiful
  Diagrams*, SIGGRAPH 2020: https://penrose.cs.cmu.edu/
- Pollock and others, *Bluefish: Composing Diagrams with Declarative
  Relations*, UIST 2024: https://arxiv.org/abs/2307.00146
- Fremont and others, *Scenic: A Language for Scenario Specification
  and Scene Generation*: https://arxiv.org/abs/1809.09310
- Kernighan's Pic, TikZ's positioning library, Graphviz: from general
  knowledge.

AI layout

- Feng and others, *LayoutGPT*, NeurIPS 2023:
  https://arxiv.org/abs/2305.15393
- Yang and others, *Holodeck*, CVPR 2024:
  https://arxiv.org/abs/2312.09067; Holodeck 2.0:
  https://arxiv.org/abs/2508.05899
- Sun and others, *LayoutVLM*, 2025: https://arxiv.org/abs/2412.02193
- Zhang and others, *The Scene Language*, CVPR 2025:
  https://arxiv.org/abs/2410.16770
- *SVGenius*, 2025: https://arxiv.org/abs/2506.03139; *Symbolic
  Graphics Programming with Large Language Models*, 2025:
  https://arxiv.org/abs/2509.05208
- *DreamingComics*, 2025: https://arxiv.org/abs/2512.01686
- SceneCraft (Hu and others, 2024): from general knowledge.

Picture traditions

- Tholu bommalata: https://en.wikipedia.org/wiki/Tholu_bommalata
- Bengali scroll paintings: https://southasia.ucla.edu/culture/art/pats
- Phad: https://en.wikipedia.org/wiki/Phad_painting
- Kaavad:
  https://www.rajasthanroyals.com/foundation/sahapedia/articles/the-evolving-storyline-of-rajasthans-kaavad
- The Chitrasutra and its nine positions:
  https://www.wisdomlib.org/hinduism/essay/arts-in-the-puranas-study/d/doc1460340.html
  (a secondary essay; check against Kramrisch's translation before
  relying on a term)
- Sutradhara: https://www.wisdomlib.org/definition/s%C5%ABtradh%C4%81ra
- Reiniger and the multiplane camera: from general knowledge.
