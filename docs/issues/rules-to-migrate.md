# Rules to migrate

The aim is a figure built only from the artist's drawings and projection.
This list is what the code still decides by a rule (`src/parts.js`, and
where marked `src/compose.js` and `src/scene.js`), in two kinds:

- **Patches**: the model already gives an answer, it looked wrong in some
  case, and the code overrides it, often with a special case or a
  hand-tuned number. These are the ones to get rid of.
- **Simplifications**: how the model works everywhere, less detailed than
  it could be but consistent. These can stay.

The test: if the rule were deleted, would the model still give an answer,
only an uglier one? Then it is a patch.

Settled decisions about how things work are in `docs/engine/` (and, for
writing panels, `docs/panels/`), not here. Problems seen in the poses:
`docs/issues/problem-poses.md`. Last checked against the code 2026-12-10.

## Patches

| Patch | Affected part | Without it | What would remove it |
|---|---|---|---|
| A club keeps its full length in the front view; other held weapons shorten by projection | props | Its round head is flattened | An end-on or front club drawing |
| In the front view a bow's width is × 0.15 (nearly edge-on) | props | The bow shows at its full width, as from the side | A front bow drawing, or the bow's plane from the hand's twist |
| A bow's belly is turned to face away from the hip | props | The hand's angle decides, so some bows point their belly at the archer | The bow's plane from the hand's twist |
| The arrow is lifted half a fist above the middle of the bow hand | props | It runs through the middle of the fist | An arrow rest anchor on the bow drawing |
| A two-handed grip ignores the pose's `out` on the holding arm and solves it so the hilt is on the body's midline | arms | The hilt sits where the pose's own angles put it, often too far to one side for the other hand | The hilt placed by each guard's own angles, if every guard is retuned in the pose lab |
| A two-handed grip stops the solved arm where either bone would turn more than 75° out of the paper | arms | The arm collapses edge-on | Guards tuned so no arm gets there |
| Joined palms (`join`) keep the far forearm within 40° of the paper (`src/compose.js`) | arms | The hand foreshortens into a fan | A drawn hand for joined palms (`fingers.svg`) |
| A foot up to 0.4 head-units off the ground counts as planted when a gesture's `lean` re-solves the legs (`src/compose.js`) | legs | The kneel's hovering forward foot moves with the lean | The kneel's forward foot put on the ground in the pose lab |
| On a sloping foreground a standing figure sinks half a head-unit × the slope more than its downhill foot needs (`src/scene.js`) | feet | The downhill foot rests exactly on the line | Feet that tilt to the slope |
| Body hair in the front view never gets shorter than a quarter of its length as the upper body tips | hair-body | It shrinks to nothing | A drawn hanging version |
| Body hair, the tail and the neck have fixed places in the draw order: hair just behind the torso in the front view and just over it in the side view, the tail always behind the torso, the neck always behind the head | hair-body, tail, neck | They are sorted by depth like the limbs | A depth for each (the hair's drawing in 3D; the tail's own test against the torso) |
| Arms, legs and head each have their own test for being over the torso: an arm part in front of its middle less half its depth there, a leg part in front of its near surface, the head unless behind its far surface | arms, legs, head | One test for all: arms beside the body go behind it, or the tops of the thighs come over it | A torso with real depth (a drawing or profile per height) |

## Larger steps

Larger pieces of work that several rows wait for:

- **Any view angle**: the camera turned anywhere between front and side
  (not only 0° or 90°); each part already blends its drawings by
  direction, so this is mostly the camera and the torso blend.
- **Back view**: the body seen from behind (the back of the torso, the
  draw order reversed). Until then a panel's `facing: back` is the front
  body with the head turned round to its drawn back (4 figures in the panels
  use it).

## Simplifications

| Rule | Affected part | What would replace it |
|---|---|---|
| The tail's shape is generated (length, taper, lift, curl) in its own plane, turned by `tail.turn` (default 35°); each view is a projection | tail (monkey) | A drawn tail part with its own anchors |
| The thighs are always cloth; a full top is the whole torso in the cloth colour, with a generated check, diamond or stripe pattern over it | clothes | Drawn clothes or patterns, if wanted |
| The bow string and arrow are generated: a thin band tip to tip, or through the drawing hand, and a straight shaft with a triangle head | props | String and arrow drawings in `bow.svg` |
| A held weapon goes through a point 0.18 down the hand from the wrist, and at `angle` 0 stands at right angles to the hand | hands, props | A grip anchor (and direction) on the hand drawings |
| A two-handed grip puts the other fist one fist-width (0.24) below the holding fist along the line, as a fist parallel to it | arms, props | Grip points on the weapon drawing (`grip-2`) |
| A figure's anchors (hands, shoulder, chest, tail) come from the skeleton; the chest point is 0.35 of the way from the neck to the waist, at the torso's front edge in the side view (`src/scene.js`) | props carried or stuck in a figure | Anchors on the torso drawings (e.g. `chest`) |
| Body hair (`hair-body`) is pinned to the neck base and turns with the upper body (lean + chest); it doesn't hang with gravity (upside down it stays on the back) | hair-body | A hang setting per character, or a drawn hanging version, if it looks wrong |
| The neck is one drawing (front) seen in both views, shortened by projection; it doesn't turn with the head | neck | A side neck drawing, and an end-on one, if a pose shows the difference |
| A part's turn between its front and side drawings uses \|c·side\| and \|c·front\| (no sign): a limb seen from its inner side or from behind shows the outer / front drawing, mirrored only by the view's far-limb rule | upper arm, forearm, thigh, shin, hands | Back / inner drawings, if a pose shows the difference (any view angle needs this too) |
| Toward end-on, a part blends to its end drawing linearly in 1 − (length seen); the end drawing sits on the upper joint | arms, legs, hands | None: tuning, if the end blob comes in too early or late |
| Front torso = the front drawings picked by \|lean + chest\| folded at 90° (each drawing at its bend angle, the deepest at 90°; turned over past 90°); a torso tipped away from the viewer uses the same drawings | torso (front view) | A back-bend front drawing, if tipping away should look different |
| Side view: the torso shape stays between the drawings: an arch back (chest < 0, 32 of the 63 gestures) keeps the straight torso, a bend past the deepest drawn one keeps that one; the chest angle still turns the arms, neck and head | torso (side view) | An arch-back torso drawing, to let the shape arch |
| A limb is drawn as one unit, as near as its nearest part (split in two only where some of its parts are over the torso and some under); its parts keep a fixed order (upper arm, forearm, held weapon, hand; shin, foot, thigh) | arms, legs, props | Per-part sorting, if a limb crossing itself ever looks wrong |
| Side view: the torso counts as wide as the shoulders (arms) or hips (legs), at every height | torso (side view) | The front torso's width at the part's height, if needed |
