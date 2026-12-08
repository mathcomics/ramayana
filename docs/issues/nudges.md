# Why panels use `nudge`

Surveyed 2026-11-25, sorted again 2026-12-07 after the slots migration
(`docs/journals/2026-12-07-slots-migration.md`); brought up to date
2026-12-08 for two renderer changes (below, *2026-12-08*). Open: nothing
suggested here is built, except where marked.

`nudge` moves an entry without resizing it (`docs/panels/language.md`,
Figures). It is a share of the panel: across of the width, up of the
window height. It is meant for a thing in the air. Well over half of
the nudges do something else: they stand in for an anchor, an edge or a
framing the panel language cannot say. Each of those is a number found
by eye, which breaks when the thing it was measured against moves.

**353 nudges in 154 reader panels on 2026-12-08** (390 in 163 of the 369
on 2026-12-07; the table and the lists below are the 2026-12-07 sort,
with the two groups the 2026-12-08 changes reached recounted). The reference panels
have none, and `panels/icons.json` is not counted. Every nudge has one
main reason here. This time the sorting was by rule (what the entry is,
what it is `on`, which way it moves, where it ends up in the computed
layout), then about sixty were moved by hand where the rule was plainly
wrong. The first survey was sorted by hand throughout, so a difference
of a few between the two columns of a row is not a finding.

| Group | Reason | Nudges | Panels | On 2026-11-25 |
|---|---|---|---|---|
| In the air | A figure or a bird: flying, leaping, flung | 62 (68) | 43 | 82 |
| | A thing: arrow, rock, a chariot in the sky, something falling or cut off | 31 | 27 | 28 |
| | An effect or the sky: streak, bubble, cry, smoke, cloud, moon | 40 | 33 | 39 |
| Contact | Rests on something with no usable anchor | 39 | 23 | 36 |
| | Behind an edge: sunk below a foreground's line | 13 (44) | 4 | 43 |
| | Placed on a body or on something held, then moved by eye | 35 | 21 | 30 |
| | On a prop's anchor, then moved off it | 37 | 22 | 20 |
| | The step along a `with` chain | 6 | 1 | new |
| | A small move so two things meet or part | 3 | 3 | 19 |
| Framing | How much shows at a frame edge | 57 | 46 | 50 |
| | Scenery set to a level | 17 | 17 | 26 |
| | On the ground, but lower than its depth puts it | 5 | 2 | 9 |
| Nothing | `[0, 0]` | 8 | 6 | 4 |

In the air 139 (36 %), contact 164 (42 %), framing 79 (20 %), nothing 8
(2 %) on 2026-12-07; the total was 386. A number in brackets is the
2026-12-07 count where 2026-12-08 changed it.

## 2026-12-08

From 390 to 353. Two renderer changes took 32 nudges out; the other 5
are the artist's lab drafts and a deleted panel (08.11) between the two
dates, not sorted here.

- **A slope places the feet (−26).** 26 of the 44 "behind an edge" were
  not behind an edge: on a sloping foreground a figure stood on the line
  at its centre, its downhill foot hung over it, and the artist sank it
  0.3 to 0.4 head-units by hand. The renderer now lowers a standing
  figure on a slope until its downhill planted foot meets the line, and
  a little more (`docs/panels/language.md`, Foreground). Gone from 07.04,
  09.11, 12.01b, 12.12, 12.17a, 12.17b and 12.17c. The artist's redraw
  of 13.08b took out its 4 the same day.
- **A leap rises of itself (−6).** A base may carry `rise`, head-units
  the pose floats above the ground; `leap` and `leapup` rise 1
  (`docs/panels/picking-poses.md`). The six lifts that were only that
  are gone (08.18, 11.25, 15.16a ×2, 16.13, 18.02); 19 more leaps in the
  air keep a nudge 1 head-unit smaller, for a higher leap.

## What changed since the first survey

- **The small fixes are nearly gone: 19 then, 3 now.** Most were a
  hand moved until it met another hand, or an arrow moved until it met
  a body. A figure placed on another's hand with `hand` now lands the
  two hands together (05.22 to 05.24, 07.16, 12.11), and the stags have
  a `chest` anchor for the arrow (05.14, 05.15).
- **Ravana's heads are a stack.** In 17.16 and 17.17 each head is `on`
  the head below (`#head`), so eleven positions found by eye became
  seven small nudges that only bend the arc forward.
- **The slots took no nudges and added almost none.** The migration
  snapped every `at` to a slot without adding a nudge to make up the
  difference. One nudge moves a figure within its row (01.07), and six
  are the steps along the chain of stones in 12.26, which were six
  numeric `at` before.
- **The units changed.** A nudge was in the entry's own head-units and
  shrank with `scale`; the 92 for the drops of blood in 04.08 is now
  0.48. No nudge is large because of a small `scale` any more.

## What the numbers show

- **Rotated props.** About 20 of the 39 with no usable anchor are on or
  measured against a prop turned with `rotate`: a rock as a mountain.
  A prop's `stand` and `seat` anchors do not turn with it (only
  `chest` does), so what stands on it is placed by hand. 15.09, 15.09a
  and 15.10b hold 15 of them: the flowers, and Hanuman, on the mountain
  of herbs.
- **Behind an edge.** All 13 left are `on` a foreground and move down
  by 0.048 to 0.167 of the window: the figures on the wall top, hidden
  to the hips (13.02a, 13.07: 10), Lakshman walking behind the fold
  (03.02), and two seated, turned figures on the shore (12.12), which
  the slope rule leaves alone.
- **Moved off an anchor.** 20 of the 37 move only across: figures
  spread along a ledge, a roof or a stone that has one `stand` anchor
  (13.01a, 13.01b, 12.26, 18.05). 12 are smaller than 0.06 either
  way.
- **Down, and across.** 138 nudges move down and 101 move across at all;
  31 move only across.
- **With a scale.** 192 of the nudged entries also carry a `scale`
  (`docs/issues/scales.md`): the two are often set together.

## Suggested, in order

The counts are upper limits: how many nudges have that reason, not how
many are sure to go.

1. **Say "behind" on a foreground** (10, was 44). One field for a figure
   standing behind the line and hidden up to some height: now only the
   wall tops of 13.02a and 13.07. To decide: whether it takes a share
   of the figure or a body part (knees, waist, chest); with so few, a
   nudge may be enough.
2. **Say where the frame cuts** (57). For example "shows from the waist
   up", or "flush with the top edge". Most are scenery pushed below the
   bottom edge, figures cut at the legs, or giant parts coming in from
   an edge.
3. **Turn a prop's anchors with its `rotate`** (about 20). The `chest`
   anchor already turns. The flowers on the mountain also need points
   along the slope, so they wait for 5. Figures standing on a turned
   prop today are tuned to the unturned anchor, so their nudges must be
   reset in the same change.
4. **More anchors on figures and held things** (about 20 of the 35). The
   tip of a held arrow (17.22, 17.22a, 17.22b: 7); the fire on the tail
   at the right angle (11.20 to 11.25ca: 6); a figure's feet on
   another's shoulders (13.05: 4; `#shoulder` lands the hips); a figure
   carried in one hand (06.03, 06.03a, 06.08: 3).
5. **Stand along an edge of a prop** (20, and part of 3). Already
   proposed as *surfaces*: `docs/proposals/2026-11-20-readable-panels.md`,
   section 3. For the ledge in 13.01a and 13.01b, the stones of 12.26
   and the chariot of 18.05.

Smaller, and possible at any time: remove the 8 `[0, 0]`, which change
nothing.

Not a problem: the 139 in the air. `nudge` is the right field there.
A word for height (just off the ground, overhead, high in the sky)
would still spare a writer the number; it is a question for the
language, not a fault in the panels.

Done since the first survey: the neck anchor for stacked heads (as
`#head` on a head-alone figure), hand on hand, and the `chest` anchor
on an animal; on 2026-12-08, the feet on a sloping foreground and a
base's `rise` (above).

## The panels, by reason

A number in brackets is how many nudges of that kind the panel has.

- **A figure or a bird in the air** (62): 06.03a, 06.04, 06.05 (3), 06.06
  (3), 06.07 (2), 06.09 (2), 06.10 (2), 06.13 (2), 08.04, 08.07, 08.08
  (2), 08.10, 09.08, 09.14, 09.15, 10.01, 10.02, 10.04, 11.04,
  11.15, 11.22, 12.08, 12.09, 12.17c (2), 12.26, 13.01b, 13.12 (5),
  13.15, 13.16 (3), 14.01, 14.16, 14.18 (2), 14.19a, 14.24 (3), 15.07,
  15.10b, 15.12, 15.13, 15.14, 16.11a, 16.18, 16.19, 17.20
- **A thing in the air** (31): 04.08, 04.09 (2), 04.10, 05.15, 05.26,
  06.06, 09.07, 12.17, 12.17a, 12.17b, 12.17c, 12.23, 13.07, 13.08b, 13.12
  (3), 14.21a, 14.22, 15.10b, 15.11, 15.11a, 16.13, 16.16, 16.18, 17.10,
  17.14 (2), 17.19a, 18.05
- **An effect or the sky** (40): 01.09, 03.12, 04.08, 05.15, 05.16, 05.17,
  05.26 (2), 06.07, 06.08, 06.09, 06.12, 10.28, 10.33, 11.02, 11.21b,
  11.25, 11.27, 11.28 (2), 13.08b, 14.09 (2), 15.02a (2), 15.05a, 15.06,
  15.08a, 15.10, 15.10a, 15.12, 15.13, 16.02a (2), 16.02aa (2), 16.02b,
  16.02c, 18.05 (2)
- **No usable anchor** (39): 06.12, 07.01, 08.01a, 08.02, 08.05, 09.02a,
  09.07a, 09.12, 10.06, 10.31, 11.25c (2), 13.08, 13.12 (2), 14.01, 14.03
  (2), 14.24 (2), 15.01, 15.02a, 15.08a, 15.09 (6), 15.09a (6), 15.10b
  (3), 15.14b
- **Behind an edge** (13): 03.02, 12.12 (2), 13.02a (5), 13.07 (5)
- **On a body or something held, then moved** (35): 06.03, 06.03a, 06.08,
  11.15, 11.20, 11.21ab, 11.21b, 11.22, 11.23, 11.25ca, 12.20 (2), 13.04,
  13.05 (4), 14.20, 14.21c, 17.17 (7), 17.22 (2), 17.22a (2), 17.22b (3),
  17.23, 17.24
- **On a prop's anchor, then moved off it** (37): 06.01, 06.12 (2), 07.01,
  07.02 (2), 07.03 (2), 08.05, 09.07a (3), 09.12, 09.13, 10.17, 11.04,
  11.25c, 11.25d, 12.23, 12.26 (3), 13.01a (3), 13.01b (3), 16.02a (2),
  16.02b, 16.02c, 17.19a, 18.05 (4)
- **The step along a `with` chain** (6): 12.26 (6)
- **A small move so two things meet or part** (3): 01.07, 11.04a, 15.11a
- **How much shows at a frame edge** (57): 06.06, 06.07, 06.12, 06.24,
  06.25, 07.02 (2), 07.03 (2), 08.03, 08.14, 08.15, 08.17, 09.02a (2),
  09.07, 10.05, 10.07, 10.08, 10.09, 10.10 (2), 10.31 (2), 11.04, 11.15,
  11.25c, 11.25ca, 12.16, 12.16a, 13.08, 13.12 (3), 14.01 (3), 14.03,
  14.15 (2), 14.16, 14.17, 14.18, 14.20a, 14.21a, 14.21c, 14.22, 15.08a,
  15.09, 15.09a, 15.14b, 17.22, 17.22a, 17.22b, 17.22d, 18.05 (2)
- **Scenery set to a level** (17): 08.03, 08.04, 09.12, 09.13, 10.04,
  10.10, 10.17, 11.01, 11.02, 11.03, 11.23, 13.01a, 13.01b, 14.23, 14.24,
  15.00a, 15.14a
- **Lower than its depth puts it** (5): 05.17 (2), 13.08 (3)
- **`[0, 0]`** (8): 03.05, 07.01, 11.05, 14.01 (2), 17.17 (2), 17.19a
