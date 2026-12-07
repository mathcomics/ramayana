# The slots migration, and where the numbers stand

2026-12-07 · a record of what was done and a count of what is left.
The reference for the language as it now is stays
`docs/panels/language.md`.

On 2026-12-06 every figure and prop in every panel was placed across
the panel by a number: `"at": 0.37`. A day later 97% of them are placed
by a word: `"at": "left"`. This article says why that was tried, what
had to change for it to work, what the panels look like in numbers
before and after, and where a writer still has to choose a number.

## Why

The survey of the day before
(`2026-12-06-panel-language-survey.md`) counted the panels and found
that the language had offered five named places since the start and
that no panel used them. There were 100 different `at` values in use.
Its reading of other work (stage blocking, visual novels, the research
on language models and layout) came to one point: a model can write a
plausible number, but it cannot see what the number did, and familiar
words fail less often.

The slots had failed for a plain reason. Two figures given the same
slot were drawn on the same spot, one over the other. A writer who
wanted Rama and Lakshman at the left had to leave the slot for two
numbers, and once a panel has numbers the rest follow.

## What changed in the language

- **A slot holds a row.** Entries that share a slot, figures and props
  alike and at any depth, stand side by side in the order they are
  listed, the first one leftmost, the row centred on the slot.
- **The step between them follows depth, slowly.** It is a share of the
  panel width: 0.17 in a close-up, 0.08 at the front, 0.064 in the
  middle, 0.053 at the back, 0.043 at the horizon. Figures shrink with
  depth faster than the step does, so a far row is looser than a near
  one. When a row mixes depths, the nearest member sets the step.
- **Seven slots.** `left`, `center-left`, `center`, `center-right` and
  `right` at 0.2, 0.35, 0.5, 0.65 and 0.8 of the width, moved in from
  the edges so that a row of two at `left` is not cut. `off-left` and
  `off-right` at 0.05 and 0.95 are for a figure half out of the panel:
  entering, leaving, or scenery that frames.
- **`with`.** `"at": { "with": "sita" }` puts an entry on the same spot
  across as another, overlapping it, where sharing the slot would space
  them: drops of blood over a figure, a lamp's flame over its bowl. A
  chain of these, each with its own depth and a small nudge across,
  draws a line running into the distance (the stones of 12.26).
- **A number is still allowed**, for an exact spot.

Three smaller things were added on the way, each because a panel
needed it and the alternative was a nudge found by trial:

- **Hand on hand.** A figure placed on another's hand, with `hand`
  naming its own, lands with the two hands together: a clasp, a grab
  (05.22, 07.16, 12.11).
- **A `chest` anchor on an animal**, which turns with the animal, for
  the arrow in the deer.
- **Heads stack.** A head-alone figure can stand on another's head, so
  Ravana's extra heads are a chain and not nine hand-set positions
  (17.16, 17.17).

Separately, and on the day of the survey, `nudge`, `horizon` and `sill`
became shares of the panel. Before that a nudge was in the entry's own
head-units and shrank with its scale.

## How it was done

1. Every numeric `at` in every panel was snapped to the nearest slot by
   a script. No nudges were added to make up the difference.
2. A copy of the panel lab was published on the trial branch, with the
   slot names offered where the number had been.
3. The artist went through all eighteen chapters in that lab and
   corrected what the snap had spoiled. About 130 of the 376 panels were
   edited; the rest were left as the snap made them.
4. Rules were changed when the review asked for it, not before: props
   join rows as figures do; rows form whatever the depths; the spacing
   came down and became a formula; the outer slots moved in; the edge
   slots and `with` were added.

The read-back (`describe-panel.mjs --problems`) was corrected twice
during the review, when it flagged panels that were right: a rider
standing inside a chariot, and a figure carried by the hips where a
hand clasp was meant.

## The counts

Both columns come from one script, run on the panels as they were
before the migration (2026-12-06, 373 panels, 1374 entries) and after
it (2026-12-07, 376 panels, 1398 entries).

| What | Before | After |
|---|---|---|
| Entries placed across the panel by `at` | 1072 | 1065 |
| … with a number | 1072 | 32 |
| … with a slot | 0 | 1020 |
| … with a relation | 0 | 13, all `with` |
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
panel's `horizon` and `sill`. The survey's first count gave 1002
entries placed by `at` and 7.7 free numbers a panel; its method was not
written down and could not be reproduced, so the figures here replace
them.

The slots are used unevenly. `center` has 329 entries, `left` 309 and
`right` 265. The other four have between 22 and 33 each.

## What the survey guessed, and what happened

**"The words must be the easiest way to get the picture right, or the
writer and the lab fall back to numbers."** This held. Once a shared
slot made a row and the lab offered the names, the artist kept to them
through some 130 edited panels, and the numeric `at` did not come back.

**"Five fixed places cannot seat four figures in a conversation. That
is a group, not five more slots."** Half right. The slot became the
group: it holds a row, and the list order says who stands left of whom.
The spacing word the survey expected (touching, close, apart) has not
been needed; one step per depth has been enough, with `with` for what
must overlap. And two more slots were added after all, at the edges.

**"If the lab can only write numbers, a wordier language will be turned
back into numbers at the first edit."** Checked for `at`: it was not.

## Where numbers are still used

The fall of 1081 free numbers is almost all `at`: 1040 numbers became
words. The other fields are where they were.

| Field | Numbers before | Numbers after | Share of what remains |
|---|---|---|---|
| `at` | 1072 | 32 | 2% |
| `nudge` | 472 | 452 | 28% |
| … up or down | 374 | 351 | |
| … across | 98 | 101 | |
| `scale` | 460 | 448 | 28% |
| `rotate` | 201 | 206 | 13% |
| `depth`, as a number | 145 | 147 | 9% |
| `repeat` (count, gap) | 99 | 99 | 6% |
| `adjust` (joint angles) | 110 | 91 | 6% |
| a foreground's line | 65 | 67 | 4% |
| `horizon`, `sill` | 52 | 53 | 3% |
| All | 2676 | 1595 | |

What each remaining kind is doing, as far as it is known:

- **`at` (32).** Not one is a figure placed inside a story panel.
  Nineteen put scenery or a figure outside the panel's edge, between
  −1.55 and 2.1 of the width: a palace or a rock so large that only
  part of it shows. Thirteen are in the `reference` chapter, which is
  not on the site. A slot cannot say "mostly outside", so these are the
  honest use of the escape.
- **`nudge` up or down (351).** The largest group left. The survey
  counted 149 that only lift a figure into the air and 50 that only set
  how much of a figure a frame edge cuts (`docs/issues/nudges.md`,
  counted before the migration). Neither has a word yet.
- **`nudge` across (101).** Unchanged in number. Some now do a new job:
  the step along a `with` chain, or moving one member of a row.
- **`scale` (448).** Not yet sorted by reason. The survey named this as
  the first thing to find out, and it still is.
- **`rotate` (206).** Falling, flung and lying figures, and turned
  props. Mostly a real choice of angle.
- **Numeric `depth` (147).** A distance between the five named ones.
- **`adjust` (91).** Stand-ins for poses not yet drawn; these go as the
  wanted poses arrive (`docs/issues/missing-poses.md`).

So the picture is this. Where a thing stands across the panel is now
said in words. How big it is, how high it is and how it is turned are
still numbers, and those three are seven tenths of what a writer
chooses freely.

## What this suggests next

Not decided; for a proposal to work out.

1. **Sort the scales by reason**, as the nudges were. Until then it is
   not known whether one word (a giant, a child, a far crowd) or several
   would replace most of them.
2. **A word for height in the air and a word for the cut at a frame
   edge.** Together they account for about 200 of the 351 vertical
   nudges on the earlier count.
3. **Count again after each change**, with the same script, and keep
   the share of entries that need a number as the measure.
