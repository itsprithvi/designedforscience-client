---
id: triangles
module: 06-geometry-and-measurement
title: 'Triangles: types and the 180° rule'
summary: Big or small, thin or fat, every triangle's angles add to exactly 180°. One parallel line shows why.
level: intermediate
minutes: 9
requires: [parallel-lines]
curricula: [CBSE 7, ICSE 7, IGCSE, IB MYP 2, Common Core 8.G.A.5]
---

# Triangles: types and the 180° rule

## Why this matters

Triangles hold up bridges, roofs and bicycle frames, because a triangle cannot be squashed out of shape. If you know two of its angles, you always know the third. This lesson shows why that is true for every triangle there will ever be.

## Goals

1. Name triangles by their sides and by their angles (ticks at step 3)
2. Prove the angles of any triangle add to 180° (ticks at step 6)
3. Find a missing angle, including an exterior angle (ticks at step 8)
4. Know that the base angles of an isosceles triangle are equal (ticks at step 9)

## Misconceptions this lesson fixes

- **A bigger triangle has a bigger angle sum** → dragging the corners to make the triangle huge or tiny leaves the sum at 180° (step 6).
- **Tearing the corners off proves it** → tearing only checks one triangle, roughly; the parallel-line argument works for all (steps 5–6).

## Metrics (HUD)

| key | label | meaning           |
| --- | ----- | ----------------- |
| A   | ∠A    | angle at vertex A |
| B   | ∠B    | angle at vertex B |
| C   | ∠C    | angle at vertex C |
| sum | Sum   | ∠A + ∠B + ∠C      |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward.

### Step 1 · A missing corner · problem

**Title:** Two angles known. What is the third?

**Scene:** `polygon` tri with vertices A (200, 400), B (600, 400), C (437, 117.6). `angle` arcs at A labelled 50°, at B labelled 60°, at C labelled `?`.

**Body:**

A triangle-shaped piece of land has corners A, B and C. A surveyor measured the corner at A: 50°. The corner at B: 60°.

The corner at C is behind a wall and can't be measured. Can you still find it?

**Changes:** `+ triangle ABC with two angles known`

**Metrics:** A = 50° · B = 60° · C = ? · sum = ?

### Step 2 · Types by sides · explore

**Title:** Naming triangles by their sides

**Scene:** `toggle` over three `polygon`s with tick marks on equal sides: scalene (sides 5, 6, 7 units, no ticks), isosceles (two sides of 6 with one tick each, base 4), equilateral (all sides 5, one tick each).

**Body:**

A <b>triangle</b> is a closed shape made of three straight sides. It has three corners, called <b>vertices</b>, and three angles inside.

By sides: <b>scalene</b> means all three sides are different. <b>Isosceles</b> means at least two sides are equal. <b>Equilateral</b> means all three sides are equal. Little tick marks show which sides match.

**Callout (tip):** An equilateral triangle also counts as isosceles: it has (at least) two equal sides.

**Changes:** `− triangle ABC` · `+ three example triangles (toggle)`

**Metrics:** A = 50° · B = 60° · C = ? · sum = ?

**Interaction:** `toggle`: scalene / isosceles / equilateral.

### Step 3 · Types by angles · explore

**Title:** Naming triangles by their angles

**Scene:** `toggle` over three `polygon`s: acute (angles 50°, 60°, 70°), right (angles 90°, 30°, 60°, with a square marker), obtuse (angles 120°, 35°, 25°). The biggest angle in each is highlighted.

**Body:**

By angles: an <b>acute triangle</b> has all three angles smaller than 90°. A <b>right triangle</b> (right-angled triangle) has one 90° angle. An <b>obtuse triangle</b> has one angle bigger than 90°.

**Changes:** `~ example triangles now sorted by angles`

**Metrics:** A = 50° · B = 60° · C = ? · sum = ?

**Interaction:** `toggle`: acute / right / obtuse.

### Step 4 · Tear the corners · predict

**Title:** What do the three corners make?

**Scene:** Triangle ABC returns (from step 1), coloured corners: A red, B blue, C yellow. Three wedge-shaped pieces are cut off the corners and float beside a straight `line` at y = 460.

**Body:**

Cut a paper triangle and tear off its three corners. Now place the corners side by side, with their points touching.

What shape will the three corners make together?

**Changes:** `+ the three corners torn off`

**Metrics:** A = 50° · B = 60° · C = ? · sum = ?

**Interaction:** `predict`: "Put the three corners together. They make…" Choices: a right angle (90°); a straight line (180°); a full turn (360°). Correct: a straight line. Hint for 90°: "Each of A and B alone is already more than half a right angle." Hint for 360°: "Watch them fit together. Do they go all the way round?" After answering, the pieces glide together on the line and exactly fill a straight angle.

### Step 5 · Checking is not proving · insight

**Title:** Does it work for every triangle?

**Scene:** Three more triangles of very different shapes appear, each with torn corners lining up on a straight line. One of them has a hand-torn, slightly wobbly edge, and its pieces seem to leave a tiny gap.

**Body:**

It works for this triangle. It seems to work for others too. But paper tears unevenly, and you can never test every triangle.

To be sure, we need a reason that does not depend on the shape. That reason is two parallel lines.

**Changes:** `+ three more test triangles`

**Metrics:** A = 50° · B = 60° · C = ? · sum = 180°?

### Step 6 · The proof · prove

**Title:** Why every triangle adds to 180°

**Scene:** Back to triangle ABC alone. A `line` m through C, parallel to AB, with matching parallel arrow marks. Next to C on line m, two new arcs appear: on the left of C a red arc (copy of A), on the right a blue arc (copy of B), with C's yellow arc between them. A "Z" is traced from A to C and from B to C. `panel`: "red = ∠A (alternate angles)", "blue = ∠B (alternate angles)", "red + yellow + blue = 180° (straight line)", "so ∠A + ∠B + ∠C = 180°".

**Body:**

Draw a line through C that is <b>parallel</b> to AB. The side AC is a transversal, so the red angle at C is an <b>alternate angle</b> to ∠A. They are equal. In the same way, the blue angle equals ∠B.

Now red, yellow and blue sit together on one straight line. They add to 180°. So <b>∠A + ∠B + ∠C = 180°</b>, for every triangle.

**Callout (warn):** A bigger triangle does not have bigger angles in total. Drag the corners: the sides change, but the angle sum stays 180°.

**Changes:** `+ line through C parallel to AB` · `+ copied angles at C`

**Metrics:** A = 50° · B = 60° · C = ? · sum = 180°

**Interaction:** `drag`: drag any vertex anywhere. The parallel line and copied arcs follow. The three angle metrics update live; sum always shows 180°.

### Step 7 · Find the third angle · technique

**Title:** Solving the surveyor's problem

**Scene:** Parallel line removed. ∠C fills in. `panel`: "∠C = 180° − 50° − 60°", "∠C = 70°".

**Body:**

The three angles must add to 180°. Two of them already use 50° + 60° = 110°.

So ∠C = 180° − 110° = <b>70°</b>. The surveyor never needed to climb the wall.

**Callout (insight):** Because the total is 180°, a triangle can never have two right angles, or two obtuse angles. There would be nothing left for the third corner.

**Changes:** `− parallel line` · `~ ∠C = 70°`

**Metrics:** A = 50° · B = 60° · C = 70° · sum = 180°

### Step 8 · Outside the triangle · derive

**Title:** The exterior angle

**Scene:** Side AB is extended past B to a point D (720, 400) with a `ray`. A new `angle` ext between BD and BC, labelled `?`. Then the panel: "ext + ∠B = 180° (straight line)", "∠A + ∠C + ∠B = 180° (triangle)", "so ext = ∠A + ∠C = 50° + 70° = 120°".

**Body:**

Stretch side AB past B. The angle between the stretched line and side BC is an <b>exterior angle</b>: it is outside the triangle.

The exterior angle and ∠B make a straight line, so they add to 180°. ∠A and ∠C also add to 180° with ∠B. So the <b>exterior angle equals ∠A + ∠C</b>, the two inside angles far away from it: 50° + 70° = 120°.

**Changes:** `+ side AB extended to D` · `+ exterior angle at B`

**Metrics:** A = 50° · B = 60° · C = 70° · sum = 180°

### Step 9 · Isosceles corners · explore

**Title:** Two equal sides, two equal angles

**Scene:** Clear. An isosceles `polygon` with apex at top, equal sides marked with ticks, apex angle 40°. A dashed fold line from the apex straight down to the middle of the base. The triangle folds along it: the left half lands exactly on the right, and the two base angles land on each other. Both base angles fill in: 70°. `panel`: "base angles = (180° − 40°) ÷ 2 = 70°".

**Body:**

Fold an isosceles triangle down the middle, from the top corner to the middle of the base. The two equal sides land on each other, and so do the two <b>base angles</b> (the angles next to the third side). They are equal. You will prove this properly in the next lesson.

So if the top angle is 40°, the other two share 180° − 40° = 140°, and each is <b>70°</b>. An equilateral triangle has all three angles equal: 180° ÷ 3 = 60°.

**Changes:** `− triangle ABC` · `+ isosceles triangle folding in half`

**Metrics:** A = 40° · B = 70° · C = 70° · sum = 180°

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Triangle ABC with all three angles, the parallel line through C faint, and the exterior angle at B.

**Body:**

- By sides: scalene, isosceles, equilateral. By angles: acute, right, obtuse.
- The angles of any triangle add to 180° (draw a parallel line through one corner).
- Missing angle = 180° − the other two.
- An exterior angle equals the sum of the two opposite inside angles.
- An isosceles triangle's base angles are equal; an equilateral triangle's angles are all 60°.

**Callout (next):** Next: how much do you need to know about a triangle to copy it exactly?

**Changes:** `+ summary on triangle ABC`

**Metrics:** A = 50° · B = 60° · C = 70° · sum = 180°

## Recap

- Triangles by sides: scalene, isosceles, equilateral; by angles: acute, right, obtuse.
- Angles in a triangle add to 180°.
- Exterior angle = sum of the two interior opposite angles.
- Isosceles: base angles equal. Equilateral: every angle 60°.

## Practice

1. A triangle has angles 40° and 75°. Find the third. — **Answer:** 65° — _Why:_ $180° - 40° - 75° = 65°$.
2. A right triangle has one angle of 35°. Find the other non-right angle. — **Answer:** 55° — _Why:_ $180° - 90° - 35° = 55°$.
3. An isosceles triangle has a top angle of 40°. Find each base angle. — **Answer:** 70° — _Why:_ $(180° - 40°) \div 2 = 70°$.
4. An isosceles triangle has base angles of 50°. Find the top angle. — **Answer:** 80° — _Why:_ $180° - 50° - 50° = 80°$.
5. An exterior angle of a triangle is 115°. One of the two opposite inside angles is 60°. Find the other one, and the inside angle next to the exterior angle. — **Answer:** 55° and 65° — _Why:_ $115° - 60° = 55°$; the neighbour is $180° - 115° = 65°$. Check: $60° + 55° + 65° = 180°$.

## Visuals needed

- `polygon`: draggable vertices; tick marks for equal sides; corner wedges that can be cut off and moved as separate pieces; fold animation along a line (mirror half onto other half).
- `angle`: arcs coloured per vertex; copies of an arc can be placed at another vertex (same colour).
- `line`: parallel through a chosen vertex, following when vertices are dragged.
- `ray`: extension of a side for the exterior angle.
- `panel`.

## Next up

`congruent-triangles`: You now know triangles and their angles; next, find the fewest measurements that fix a triangle exactly, and prove the isosceles fold.
