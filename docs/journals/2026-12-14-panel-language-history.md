# How the panel language got here

2026-12-14. The migrations behind today's panel language, moved out of
`docs/panels/language.md` (which describes the current state only).
Background, not instructions.

**From the old depth** (2026-11-27): a number was `t`, the feet at
`t × horizon` and a man `0.75 × (1 − t)` of the panel height, with
`closeup` and `horizon` on cameras of their own and the shares of the
whole panel (a 1.5 panel's figures half again as big as a square one's).
`tools/migrate-window.mjs` rewrote every number to `2.76 / (1 − t) − 1`
(the old front, 0.08, is 2) and a 1.5 panel's own `horizon` to the
same line in the square; named depths kept their names. Nudges and
scales were left as they were.

**From head-units** (2026-12-06): a nudge was in the entry's own
head-units, so its size on the picture changed with the entry's depth
and scale, and `eye` gave the eye's height in standing men.
`tools/migrate-shares.mjs` rewrote every nudge to the share that draws
the same (three decimals; nothing moved by more than half a pixel) and
`eye` to `sill` (`eye × 1.75 × 10/11 − horizon`). A foreground's line
was a share of the whole panel height: in the 1.5 panels it was
multiplied by 1.5 (11.25c, 13.05, 13.08).

**From `row`** (retired 2026-11-20): a migration (removed 2026-11-27,
in git history) rewrote every panel to draw as before, so many entries
still carry an odd `scale` (0.7242) — the by-eye pass removes those. A lab draft still using `row` is skipped on
merge and redone by hand.
