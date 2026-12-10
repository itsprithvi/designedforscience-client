---
id: what-is-a-force
module: 02-forces
title: 'Pushes and pulls: drawing forces as arrows'
summary: A kick, a catch and a squeeze have one thing in common. Learn to spot it, measure it in newtons and draw it as an arrow.
level: beginner
minutes: 8
requires: [what-is-physics]
curricula: [CBSE 8, CBSE 9, ICSE 8, TN 8, IGCSE]
---

# Pushes and pulls: drawing forces as arrows

## Why this matters

Every change in how things move, from a football curling into a goal to a car braking, comes from forces. Before you can use Newton's laws, you need to see forces everywhere, say which object pushes on which, and draw them as arrows. This lesson gives you that picture.

## Goals

1. Say what a force is: a push or a pull by one object on another (ticks at step 2)
2. Name what a force can do: start, stop, turn or squash something (ticks at step 3)
3. Draw a force as an arrow with the right place, direction and length (ticks at step 5)
4. Tell contact forces from non-contact forces (ticks at step 7)

## Misconceptions this lesson fixes

- **A thrown ball carries "the force of the throw" with it** → once the ball leaves your hand, only Earth's pull acts on it (step 6).
- **No touching means no force** → Earth pulls the ball and a magnet pulls a pin without touching them (steps 6–7).
- **Forces only start things moving** → forces also stop, turn and squash things (step 3).
- **An arrow is only a sign for "this way"** → its length shows the size: 30 N is three times as long as 10 N (steps 4–5).

## Metrics (HUD)

| key  | label     | meaning                                         |
| ---- | --------- | ----------------------------------------------- |
| size | Size      | how big the force is, in newtons (N)            |
| dir  | Direction | which way the force points                      |
| by   | By        | the object that does the pushing or pulling     |
| on   | On        | the object that is pushed or pulled (the arrow) |

Checked numbers: a 100 g apple is pulled down with $0.1 \times 9.8 = 0.98$ N, about 1 N. A 430 g football is pulled down with $0.43 \times 9.8 = 4.21$ N, shown as 4.2 N. Arrow scale in steps 4–5 and the recap: 4 scene units per newton (10 N = 40 units, 30 N = 120 units, 50 N = 200 units); in step 6, 15 units per newton (4.2 N = 63 units).

## Storyboard

### Step 1 · One word for all four · problem

**Title:** What do a kick, a catch and a squeeze share?

**Scene:** Four small pictures of a football in a row (centres x 115, 305, 495, 685), each with a bold name and a muted "before → after" line under it (y 300 and 328):

- **Kick:** a faint ghost ball (alpha 0.3) where the ball sat still, a dashed line, and the ball further right. "still → moving".
- **Catch:** a faint ghost ball coming in, a dashed line, the ball stopped against a glove (`polygon`). "moving → still".
- **Header:** a ghost ball coming up from the lower left, the ball at a head (`counter`, style `person`), and a dashed arrow going off up to the left. "changes direction".
- **Squeeze:** the ball squashed into an oval between two hands (`polygon`). "round → squashed".

At the top: `text` "What is the same in all four?" (tone `unknown`).

**Body:**

A football can be kicked, caught, headed or squeezed. Each time, something different happens to it: it starts moving, stops, turns, or changes shape.

Four different results. But <b>one thing is the same</b> in all four. What is it?

**Changes:** `+ four things that happen to a football` · `+ the question`

**Metrics:** size = ? · dir = ? · by = ? · on = ?

### Step 2 · Push or pull · insight

**Title:** A force is a push or a pull

**Scene:** The other three pictures and the question go. The kick grows: a boot (`polygon`) touching the ball's left side (ball r 40 at (360, 240)) on a grass line (y 285). An arrow (`segment`, accent, width 4) starts at the ball's centre and points right, labelled "push from the foot". Under the boot: "foot: does the pushing"; under the ball: "ball: is pushed".

**Body:**

In every picture, something <b>pushes or pulls</b> on the ball: a foot, a glove, a head, two hands. A push or a pull is called a <b>force</b>.

A force always involves two objects: one that does the pushing or pulling, and one that is pushed or pulled. Here the foot pushes the ball.

**Callout (concept):** Forces are measured in newtons (N), named after Isaac Newton. Holding up a 100 g apple takes a force of about 1 N.

**Changes:** `− the other three pictures` · `+ boot pushing the ball` · `+ force arrow on the ball`

**Metrics:** size = ? · dir = right → · by = foot · on = ball

### Step 3 · What forces do · explore

**Title:** A force can change motion or shape

**Scene:** The boot goes. The ball moves along the middle of the stage, with faint ghost copies (alpha 0.3) showing where it was every 0.1 s, and its force arrow drawn on the last (solid) ball. A `toggle` picks the case:

- **Kick:** ghosts at x 200, 236, 288, 356; ball at 440 (gaps 36, 52, 68, 84 units: growing, so speeding up). Arrow right, "push from the foot".
- **Catch:** ghosts at x 150, 270, 360, 420; ball at 460 (gaps 120, 90, 60, 40 units: shrinking, so slowing down), a glove just to its right. Arrow left, "push from the glove".
- **Header:** ghosts along a path that bends upwards; arrow up, "push from a head".
- **Squeeze:** the ball squashed to an oval between two hands; two arrows, from its left and right edges, pointing inwards, "push from each hand".

At the bottom: `text` "faint balls: where it was every 0.1 s" (muted).

**Body:**

Switch between the four. Each force does one of these things: it <b>starts</b> something moving, <b>stops</b> it, <b>changes its direction</b>, or <b>changes its shape</b>.

Look at the gaps between the faint balls. Wider gaps mean faster. During the kick the gaps grow; during the catch they shrink.

**Callout (tip):** Speeding up, slowing down and turning are all changes in motion. Each one needs a force.

**Changes:** `− boot` · `+ ghost balls every 0.1 s` · `+ four cases to switch between`

**Metrics:** size = ? · dir = right → · by = foot · on = ball (live: catch "left ←", glove; header "up ↑", head; squeeze "inwards", hands)

**Interaction:** `toggle`: "Kick" (starts here), "Catch", "Header", "Squeeze". The ball, its ghosts, the arrows and the metrics update.

### Step 4 · Draw it as an arrow · derive

**Title:** Three things every force arrow shows

**Scene:** The ball goes. A floor (`segment`, y 330). A box of books (`polygon`, 100 × 100, x 250–350) with "books" written on it, and you (`counter`, style `person`) standing at its left side. An arrow (accent, width 4) from the box's centre (300, 280) pointing right, 120 units long, with "30 N to the right" above the box. Under the floor, a force scale (`numberLine`, x 100–500, −50 N to 50 N, a tick every 10 N, labels every 20 N, 0 N under the box's centre, captioned "scale"). Top right: a `panel` titled "A force arrow": "1. Tail on the object", "2. Points the way it acts", "3. Length shows the size".

**Body:**

You push a box of books to the right with a force of 30 N. On paper, that force is drawn as an <b>arrow</b>.

The arrow starts <b>on the box</b>, because the box is the object being pushed. It <b>points</b> the way of the push. Its <b>length</b> shows the size: every 10 N gets the same length, so 30 N is three of those lengths. Read it off the scale.

Why an arrow? A force has a size and a direction. An arrow is a picture that shows both at once.

**Changes:** `− ball` · `+ box, floor and you` · `+ 30 N arrow with a force scale` · `+ the three rules`

**Metrics:** size = 30 N · dir = right → · by = you · on = box

### Step 5 · Push harder · explore

**Title:** A bigger force, a longer arrow

**Scene:** As step 4, with a slider for the push from −50 N to 50 N. The arrow's length is 4 units per newton (50 N = 200 units). Positive: you stand on the left and the arrow points right. Negative: you stand on the right and the arrow points left. At 0 N: no arrow, no person, and the `text` "no push, no arrow". The label above the box reads, for example, "20 N to the left".

**Body:**

Drag the slider to change your push. A bigger force gets a longer arrow: twice the force, twice the length.

Slide below zero and you push from the other side. The arrow flips to point left. The <b>direction</b> is part of the force: 20 N to the left and 20 N to the right are different forces.

**Changes:** `+ slider for your push` · `~ arrow length follows the slider`

**Metrics:** size = 30 N · dir = right → · by = you · on = box (live: e.g. −20 → 20 N, left ←; 0 → 0 N, "—", "—")

**Interaction:** `slider`: "Your push (N), + is to the right", −50 to 50 in steps of 5, starts at 30. The arrow, the person, the label and the metrics update live.

### Step 6 · Thrown through the air · predict

**Title:** Which forces act on a ball in the air?

**Scene:** The box scene goes. A ground line (y 400), you (`counter`, style `person`) on the left and a friend on the right. A dashed curve (open `polygon`) shows the football's path from your hand, up to a top at (400, 110), and down to your friend. The ball is drawn three times along the path: rising (x 220), at the top (x 400), falling (x 580). `text` "Which forces act on it?" at the top (tone `unknown`). After the answer: the question goes and each ball gets the same arrow straight down, 63 units long, with "Earth's pull, 4.2 N" under the top one (tone `result`).

**Body:**

You throw a football to a friend. It flies up in a curve and comes down again. While it is in the air, after it has left your hand, which forces act on it? (Ignore the air: its push on a football is small.)

After the reveal:

Only <b>Earth's pull</b>, called <b>gravity</b>. It points straight down the whole time: on the way up, at the top, and on the way down. A 430 g football is pulled down with about 4.2 N.

Your hand's push stopped the moment the ball left it. The ball keeps moving with no force pushing it along. Why that happens is a later lesson.

**Callout (warn):** A moving object does not carry a force inside it. A force is something one object does to another, and it lasts only while they act on each other.

**Changes:** `− box and scale` · `+ thrown football at three points of its path` · `~ (after you answer) + a down arrow on each ball`

**Metrics:** size = ? · dir = ? · by = ? · on = ball (after the answer: 4.2 N · down ↓ · Earth · ball)

**Interaction:** `predict`: "While the ball is in the air, the forces on it are…" Choices: (a) "the force of your throw, carrying it forward" (b) "the force of your throw, plus Earth's pull" (c) "only Earth's pull, downwards" ✔ (d) "none: nothing is touching it". Hint for (a): "A force needs two objects acting on each other. Once the ball leaves your hand, your hand can't push it any more." Hint for (b): "Earth's pull is right, but your hand stopped pushing the moment the ball left it." Hint for (d): "With no force at all, it would fly on in a straight line and never come down. Something pulls it without touching it."

### Step 7 · Touching or not · insight

**Title:** Contact forces and non-contact forces

**Scene:** The throw goes. Two `panel`s side by side. Left, titled "Contact: touching": "a kick", "a push on a box", "a pull on a rope", "grip of a shoe on the floor". Right, titled "Non-contact: at a distance": "Earth's pull (gravity)", "a magnet pulling a pin", "a rubbed balloon pulling hair". Under the left panel: you pushing a small box with an arrow "push". Under the right panel: a horseshoe magnet (`polygon`) and a pin (`counter`, style `pin`) with a gap between them and an arrow on the pin towards the magnet, "pull".

**Body:**

Some forces need touching: a kick, a push, a pull on a rope. These are <b>contact forces</b>.

Others reach across a gap. Earth pulls the ball without touching it, and a magnet pulls a pin through the air. These are <b>non-contact forces</b>. Both kinds are drawn the same way, as arrows on the object they act on.

**Callout (insight):** Earth's pull on you is your weight. Gravity reaches all the way to the Moon, and keeps it going round Earth.

**Changes:** `− the throw` · `+ contact and non-contact lists` · `+ a push and a magnet's pull`

**Metrics:** size = 4.2 N · dir = down ↓ · by = Earth · on = ball

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The box of books again, with you on the left, the 30 N arrow, the floor and the force scale, beside a `panel` of rules.

**Body:**

- A <b>force</b> is a push or a pull by one object on another.
- A force can start or stop motion, change its direction, or change an object's shape.
- Forces are measured in <b>newtons (N)</b>.
- Draw a force as an <b>arrow</b>: tail on the object, pointing the way of the force, length showing the size.
- Contact forces need touching. Non-contact forces, like gravity and magnetism, act across a gap.
- A moving object does not carry a force with it.

**Callout (next):** Next: two people push the same box from opposite sides. What happens when forces meet?

**Changes:** `− the lists` · `+ box with its 30 N arrow` · `+ recap card`

**Metrics:** size = 30 N · dir = right → · by = you · on = box

## Recap

- Force = a push or a pull, by one object on another.
- Forces start, stop, turn or squash things.
- Unit: the newton (N); a 100 g apple's weight is about 1 N.
- Arrow: tail on the object, points the way of the force, length ∝ size.
- Contact forces touch; non-contact forces (gravity, magnets, charges) act across a gap.

## Practice

1. You open a door by pulling its handle. Is that a push or a pull, and which object is it on? — **Answer:** a pull, on the door — _Why:_ your hand does the pulling and the door is the object pulled, so the arrow goes on the door.
2. On a drawing, 10 N is shown by an arrow 2 cm long. How long is the arrow for 25 N? — **Answer:** 5 cm — _Why:_ 25 N is 2.5 times 10 N, so the arrow is 2.5 × 2 cm = 5 cm.
3. Contact or non-contact? (a) a magnet lifts a paper clip, (b) a cricket bat hits a ball, (c) Earth pulls a falling apple. — **Answer:** (a) non-contact, (b) contact, (c) non-contact — _Why:_ only the bat touches what it pushes; the magnet and Earth pull across a gap.
4. A goalkeeper catches a ball that is moving to the right. Which way does her force on the ball point? — **Answer:** to the left — _Why:_ to stop the ball, she must push against its motion.
5. A 200 g apple hangs from a tree. About how big is Earth's pull on it, and which way should its arrow point? — **Answer:** about 2 N (1.96 N), straight down — _Why:_ a 100 g apple is pulled with about 1 N, so 200 g gives about 2 N; exactly, 0.2 × 9.8 = 1.96 N.

## Visuals needed

- `force` (future kit `physics-2d`): an arrow with its tail on a body, a label, and a length set by a scale (N per unit). Until the kit exists: `segment` with `arrow: 'end'` + `text`.
- `body` (future kit): football, box of books, boot, glove, hands, horseshoe magnet. Until then: `counter` (ball, person, pin) and `polygon` shapes.
- `trail` (future kit): faint ghost copies every 0.1 s. Until then: `counter` with `alpha: 0.3`.
- `numberLine`: a force scale from −50 N to 50 N.
- `panel`: arrow rules; contact and non-contact lists; recap.

## Next up

`balanced-forces`: you can draw one force; next you put two forces on the same box and find out when they cancel.
