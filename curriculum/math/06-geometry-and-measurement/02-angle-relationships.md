---
id: angle-relationships
module: 06-geometry-and-measurement
title: Complementary, supplementary and vertically opposite angles
summary: Measure one angle of an open pair of scissors and you know all four. Here is why.
level: intermediate
minutes: 8
requires: [points-lines-and-angles]
curricula: [CBSE 7, ICSE 7, IGCSE, IB MYP 2, Common Core 7.G.B.5]
---

# Complementary, supplementary and vertically opposite angles

## Why this matters

Open a pair of scissors and the blades make four angles. You only need to measure one of them. The other three follow from two facts you already know: a straight line is a half turn, and a full turn is 360°.

## Goals

1. Angles on a straight line add to 180°; angles at a point add to 360° (ticks at step 5)
2. Use the words complementary and supplementary correctly (ticks at step 4)
3. Prove that vertically opposite angles are equal (ticks at step 7)

## Misconceptions this lesson fixes

- **Complementary and supplementary get mixed up** → the picture links each word to a shape: a square corner (90°) and a straight line (180°) (step 4).
- **The angle opposite 40° must be 140°, because "opposite" means "the other one"** → the predict step and proof show opposite angles are equal (steps 6–7).

## Metrics (HUD)

| key | label | meaning                  |
| --- | ----- | ------------------------ |
| a   | a     | right-hand angle (given) |
| b   | b     | top angle                |
| c   | c     | left-hand angle          |
| d   | d     | bottom angle             |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. Directions are measured anticlockwise from rightward.

### Step 1 · Scissors · problem

**Title:** One angle known, three to find

**Scene:** Two `line`s crossing at `point` O (400, 260). Line 1 runs along directions 20° and 200°. Line 2 runs along directions 160° and 340°. Four `angle` arcs: a between 340° and 20° (right, labelled 40°), b between 20° and 160° (top, `?`), c between 160° and 200° (left, `?`), d between 200° and 340° (bottom, `?`). Faint scissor handles drawn on the left ends.

**Body:**

A pair of scissors is open. The blades cross and make four angles around one point.

You measure one of them: <b>40°</b>. Can you find the other three without measuring again?

**Changes:** `+ two crossing lines with one angle labelled 40°`

**Metrics:** a = 40° · b = ? · c = ? · d = ?

### Step 2 · On a straight line · derive

**Title:** Angles on a straight line add to 180°

**Scene:** Line 2 fades out. Line 1 rotates to horizontal through O (directions 0° and 180°). One `ray` r from O at 60°. Two arcs: p between 0° and 60° (right, 60°) and q between 60° and 180° (left, 120°). `panel`: "p + q = 180°".

**Body:**

A straight line through a point is a <b>half turn</b>: 180°. Draw a ray out of it and the half turn is split into two angles.

These two angles sit side by side, sharing an arm. Angles like that are called <b>adjacent</b>. Together they still make the half turn, so <b>they add to 180°</b>. Here 60° + 120° = 180°.

**Changes:** `− line 2` · `+ one ray splitting the straight angle`

**Metrics:** a = 40° · b = ? · c = ? · d = ?

**Interaction:** `slider`: drag the ray from 0° to 180°. p and q update live; their sum in the panel stays 180°.

### Step 3 · Supplementary · explore

**Title:** A pair that makes a straight line

**Scene:** Same straight line and ray, ray at 40°. Arcs p = 40°, q = 140°. `text` label under the line: "supplementary".

**Body:**

Two angles that add up to 180° are called <b>supplementary</b>. Each one is the <b>supplement</b> of the other.

40° and 140° are supplementary. To find a supplement, take the angle away from 180°: 180° − 40° = 140°.

**Changes:** `~ ray moves to 40°` · `+ label "supplementary"`

**Metrics:** a = 40° · b = ? · c = ? · d = ?

### Step 4 · Complementary · explore

**Title:** A pair that makes a square corner

**Scene:** Beside the straight line, a right angle: two `ray`s from `point` Q at (620, 380), one at 0°, one at 90°, with a square marker. A third ray at 30° splits it: arcs 30° and 60°. `text` label: "complementary". The straight line from step 3 stays on the left, labelled "supplementary".

**Body:**

Now split a <b>right angle</b> (90°) instead. Two angles that add up to 90° are called <b>complementary</b>. Here 30° + 60° = 90°.

Find a complement by taking the angle away from 90°: 90° − 30° = 60°.

**Callout (warn):** People often swap the two words. Look at the pictures: complementary angles fill a square corner (90°). Supplementary angles fill a straight line (180°).

**Changes:** `+ right angle split into 30° and 60°`

**Metrics:** a = 40° · b = ? · c = ? · d = ?

### Step 5 · All the way round · derive

**Title:** Angles at a point add to 360°

**Scene:** Clear. `point` P at (400, 260) with four `ray`s at 0°, 100°, 190° and 280°. Arcs: 100°, 90°, 90°, 80°. `panel`: "100° + 90° + 90° + 80° = 360°".

**Body:**

Now go all the way round a point. However many angles you cut it into, together they make <b>one full turn</b>. So angles around a point add to <b>360°</b>.

**Changes:** `+ four angles filling a full turn`

**Metrics:** a = 40° · b = ? · c = ? · d = ?

**Interaction:** `drag`: drag any ray around P. The arcs update; their sum in the panel stays 360°.

### Step 6 · Guess the opposite · predict

**Title:** What is the angle opposite 40°?

**Scene:** Back to the scissors from step 1. Angle c (left, directly across the point from a) pulses.

**Body:**

The angle straight across the crossing point from a is c. Angles placed like this are called <b>vertically opposite</b> angles (in the USA: vertical angles). They share a vertex but no arm.

Before we work it out, guess.

**Changes:** `~ angle c highlighted`

**Metrics:** a = 40° · b = ? · c = ? · d = ?

**Interaction:** `predict`: "How big is angle c?" Choices: 40°, 140°, 50°. Correct: 40°. Hint for 140°: "140° is the angle next to a, on the same straight line. c is across from a." Hint for 50°: "50° would make c and a add to 90°. Nothing here is a square corner."

### Step 7 · Why they are equal · prove

**Title:** Vertically opposite angles are equal

**Scene:** Scissors stay. First, line 2 (directions 160° and 340°) and angles a, b glow: `panel` line 1 "a + b = 180° (straight line)". Then line 1 (directions 20° and 200°) and angles b, c glow: panel line 2 "b + c = 180° (straight line)". Then panel line 3: "a and c each add with b to make 180°, so a = c". Finally c's label fills in 40°.

**Body:**

Angles a and b sit on one straight line, so a + b = 180°. Angles b and c sit on the other straight line, so b + c = 180°.

Both a and c are "whatever makes 180° with b". So they must be the same size. <b>Vertically opposite angles are always equal.</b>

**Callout (insight):** This works for any crossing, at any angle. We never used the number 40.

**Changes:** `~ c = 40°`

**Metrics:** a = 40° · b = ? · c = 40° · d = ?

**Interaction:** `drag`: drag the end of line 2 to change the crossing. a and c always show the same number; b and d always match too.

### Step 8 · Solve the scissors · technique

**Title:** All four angles

**Scene:** b fills in 140° (supplement of a). d fills in 140° (opposite b). `panel`: "b = 180° − 40° = 140°", "d = b = 140°", "check: 40° + 140° + 40° + 140° = 360°".

**Body:**

b is on a straight line with a, so b = 180° − 40° = <b>140°</b>. d is opposite b, so d = 140° too.

Check with the full turn: 40° + 140° + 40° + 140° = 360°. It works.

**Changes:** `~ b = 140°` · `~ d = 140°`

**Metrics:** a = 40° · b = 140° · c = 40° · d = 140°

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Scissors with all four angles labelled; small icons for a square corner (90°), a straight line (180°) and a full turn (360°).

**Body:**

- Complementary angles add to 90° (a square corner).
- Supplementary angles add to 180° (a straight line).
- Angles on a straight line add to 180°; angles around a point add to 360°.
- Vertically opposite angles are equal, because each makes 180° with the same neighbour.

**Callout (next):** Next: cross two parallel lines with a third line and eight angles appear. Most of them are copies of each other.

**Changes:** `+ summary icons`

**Metrics:** a = 40° · b = 140° · c = 40° · d = 140°

## Recap

- Complementary: add to 90°. Supplementary: add to 180°.
- Angles on a straight line add to 180°.
- Angles around a point add to 360°.
- Vertically opposite angles are equal.

## Practice

1. Find the complement of 35°. — **Answer:** 55° — _Why:_ $90° - 35° = 55°$.
2. Find the supplement of 110°. — **Answer:** 70° — _Why:_ $180° - 110° = 70°$.
3. Four angles around a point are 90°, 120°, 95° and one unknown. Find it. — **Answer:** 55° — _Why:_ $360° - (90° + 120° + 95°) = 360° - 305° = 55°$.
4. Two straight lines cross. One angle is 72°. Find the other three. — **Answer:** 108°, 72°, 108° — _Why:_ neighbours are $180° - 72° = 108°$; opposite angles are equal.
5. Two supplementary angles differ by 30°. Find them. — **Answer:** 75° and 105° — _Why:_ remove the extra 30° to get $150°$, split it equally ($75°$ each), then add 30° back to one: $105°$. Check: $75° + 105° = 180°$.

## Visuals needed

- `line`, `ray`, `point`: as in lesson 01; rays draggable around a fixed vertex.
- `angle`: arcs between two directions with live labels; square marker at 90°; arcs highlight/pulse.
- `panel`: lines with live-updating sums.

## Next up

`parallel-lines`: A line crossing two parallel lines makes eight angles, and the straight-line and opposite-angle facts from this lesson sort them into matching sets.
