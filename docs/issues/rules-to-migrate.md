# Rules to migrate

The aim is a figure built only from the artist's drawings and projection.
This list is what is still decided by a rule in the code (`src/parts.js`,
`src/figure.js`, `src/scene.js`) and what has to exist before each rule can
go. Settled decisions, with nothing to migrate, are not listed: they are
part of how things work. Last checked against the code 2026-12-10. How things work now: `docs/engine/` (and, for writing panels, `docs/panels/`).
Problems seen in the poses: `docs/issues/problem-poses.md`.

## Remaining steps

Larger pieces of work that several rows below wait for:

- **Any view angle**: the camera turned anywhere between front and side
  (not only 0° or 90°); each part already blends its drawings by
  direction, so this is mostly the camera and the torso blend.
- **Back view**: the body seen from behind (the back of the torso, the
  draw order reversed). Until then a panel's `facing: back` is the front
  body with the head turned round to its drawn back (4 figures in the panels
  use it).

## To be replaced

| Rule | Affected part | Blocker before it can be removed |
|---|---|---|
| Body hair (`hair-body`) is pinned to the neck base and turns with the upper body (lean + chest); it doesn't hang with gravity (upside down it stays on the back). In the front view it is squashed as the upper body tips toward the viewer (never below a quarter of its length) and turned over past level | hair-body | A hang setting per character, or a drawn hanging version, if it looks wrong |
| The neck is one drawing (front) seen in both views, shortened by projection; it doesn't turn with the head. It is always drawn behind the head | neck | A side neck drawing, and an end-on one, if a pose shows the difference |
| The point hand is mirrored across the forearm so the finger is toward the body (gestures `point`, `pointup`) | hands | A point hand drawn with the finger on the inside |
| A part's turn between its front and side drawings uses \|c·side\| and \|c·front\| (no sign): a limb seen from its inner side or from behind shows the outer / front drawing, mirrored only by the view's far-limb rule | upper arm, forearm, thigh, shin, hands | Back / inner drawings, if a pose shows the difference (any view angle needs this too) |
| Toward end-on, a part blends to its end drawing linearly in 1 − (length seen); the end drawing sits on the upper joint | arms, legs, hands | None: tuning, if the end blob comes in too early or late |
| The bow string and arrow are generated: a thin band tip to tip, or through the drawing hand, with an arrow laid over the bow fist (a half-fist above its middle) | props | String and arrow drawings in `bow.svg` |
| A bow's belly faces away from the hip, and in the front view the bow's width is × 0.15 (nearly edge-on) | props | A front bow drawing, or the bow's plane from the hand's twist |
| A held weapon shortens by projection, except a club in the front view, which keeps its full length so its round head isn't flattened | props | An end-on or front club drawing |
| A held weapon goes through a point 0.18 down the hand from the wrist, and at `angle` 0 stands at right angles to the hand | hands, props | A grip anchor (and direction) on the hand drawings |
| A two-handed grip puts the other fist one fist-width (0.24) below the holding fist along the line, as a fist parallel to it | arms, props | Grip points on the weapon drawing (`grip-2`) |
| The tail's shape is generated (length, taper, lift, curl) in its own plane, turned by `tail.turn` (default 35°); each view is a projection | tail (monkey) | A drawn tail part with its own anchors |
| The thighs are always cloth; a full top is the whole torso in the cloth colour, with a generated check, diamond or stripe pattern over it | clothes | Drawn clothes or patterns, if wanted |
| A figure's anchors (hands, shoulder, chest, tail) come from the skeleton; the chest point is 0.35 of the way from the neck to the waist, at the torso's front edge in the side view (`src/scene.js`) | props carried or stuck in a figure | Anchors on the torso drawings (e.g. `chest`) |

## Draw order (by depth)

Each limb, the head and the tail get a depth toward the viewer from the 3D
pose and are drawn far to near; a limb goes over the torso when it is in
front of the torso there. Its thresholds:

| Rule | Affected part | Blocker before it can be removed |
|---|---|---|
| An arm part is over the torso when in front of the torso's middle less half its depth there; a leg part when in front of the torso's near surface; the head unless behind the far surface | arms, legs, head | None: tuning of how much of the torso's depth counts |
| A limb is drawn as one unit, as near as its nearest part (split in two only where some of its parts are over the torso and some under); its parts keep a fixed order (upper arm, forearm, held weapon, hand; shin, foot, thigh) | arms, legs, props | Per-part sorting, if a limb crossing itself ever looks wrong |
| Side view: the torso counts as wide as the shoulders (arms) or hips (legs), at every height | torso (side view) | The front torso's width at the part's height, if needed |
| The tail is drawn behind the torso (its depth only orders it among the limbs) | tail | None: a tail in front of the body would need its own depth test |
| Body hair is not depth sorted: just behind the torso in the front view, just over it in the side view (under the head and the near arm) | hair-body | A depth for the hair (its drawing in 3D), if a pose needs hair in front of the shoulder |

## Approximations (stay unless changed)

| Rule | Affected part | Blocker before it can be removed |
|---|---|---|
| Front torso = the front drawings picked by \|lean + chest\| folded at 90° (each drawing at its bend angle, the deepest at 90°; turned over past 90°); a torso tipped away from the viewer uses the same drawings | torso (front view) | A back-bend front drawing, if tipping away should look different |
| Side view: the torso shape stays between the drawings: an arch back (chest < 0, 32 of the 63 gestures) keeps the straight torso, a bend past the deepest drawn one keeps that one; the chest angle still turns the arms, neck and head | torso (side view) | An arch-back torso drawing, to let the shape arch |
