---
id: circle-theorems
module: 06-geometry-and-measurement
title: 'Circle theorems: angles'
summary: Stand anywhere on a circle and a goal on it looks exactly as wide. Two isosceles triangles explain why, and four rules follow.
level: intermediate
minutes: 10
requires: [circles-and-pi, triangles]
curricula: [CBSE 9, ICSE 10, IGCSE (Extended), IB MYP 5, Common Core HSG-C.A.2-3]
---

# Circle theorems: angles

## Why this matters

Three friends stand at different places on a circular path. Two goalposts also stand on the path. Who sees the goal as the widest angle? The surprising answer is: all of them see exactly the same angle. Circles hide rules like this, and they all come from one fact: every radius of a circle is the same length.

## Goals

1. Know the words chord, arc, subtend and segment (ticks at step 2)
2. Prove the angle at the centre is twice the angle at the edge (ticks at step 4)
3. Derive the semicircle, same-segment and cyclic-quadrilateral rules from it (ticks at step 7)
4. Use the rules together to find missing angles (ticks at step 8)

## Misconceptions this lesson fixes

- **The angle at the edge is double the angle at the centre** → the proof shows it is the other way round: centre = 2 × edge (step 4).
- **Every angle at the edge on the same chord is equal** → a point on the other side of the chord sees 110°, not 70°; only angles in the same segment match (step 7).

## Metrics (HUD)

| key    | label     | meaning                                        |
| ------ | --------- | ---------------------------------------------- |
| centre | At centre | angle the chord makes at the centre O          |
| edge   | At edge   | angle the chord makes at a point on the circle |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. Circle: centre O (400, 260), radius 160 px. Positions on the circle are given as directions from O, anticlockwise from rightward.

### Step 1 · Watching the goal · problem

**Title:** Who sees the widest goal?

**Scene:** `circle` path. Goalposts A at 200° (249.6, 314.7) and B at 340° (550.4, 314.7), joined by a `segment` goal line. Three friends (`point`s) on the top part of the circle: P₁ at 150° (261.4, 180), P₂ at 90° (400, 100), P₃ at 30° (538.6, 180). From each, two `segment`s to A and B, with an `angle` arc labelled `?`.

**Body:**

A goal is marked by two posts, A and B, on a circular path. Three friends stand at different places on the same path, on the far side of the goal.

Each friend sees the goal between their two lines of sight. Who sees the <b>widest angle</b>?

**Changes:** `+ circle, goalposts and three viewers`

**Metrics:** centre = ? · edge = ?, ?, ?

### Step 2 · Circle words · explore

**Title:** Chords, arcs and angles that stand on them

**Scene:** Keep A, B and P₂; P₁ and P₃ fade. The `segment` AB is labelled "chord". The short way round from A to B (bottom) is a highlighted `arc` labelled "minor arc"; the long way (top) is labelled "major arc". `segment`s OA and OB in a new colour, with `angle` AOB at the centre. Angle APB at P₂.

**Body:**

A <b>chord</b> is a straight line joining two points on a circle, like AB. It splits the circle's edge into two <b>arcs</b>: a short one (the minor arc) and a long one (the major arc).

The angle AOB at the centre and the angle APB at the edge both <b>stand on</b> the same arc: the minor arc AB. We also say the chord AB <b>subtends</b> these angles.

**Changes:** `− P₁ and P₃` · `+ chord, arcs and the centre angle`

**Metrics:** centre = ? · edge = ?

### Step 3 · Centre versus edge · predict

**Title:** Guess the angle at the edge

**Scene:** Angle AOB at the centre is revealed: 140°. Angle APB at P₂ is still `?`.

**Body:**

The angle at the centre, AOB, is 140°. The angle at the edge, APB, stands on the same arc.

How big do you think APB is?

**Changes:** `~ centre angle = 140°`

**Metrics:** centre = 140° · edge = ?

**Interaction:** `predict`: "Angle APB is…" Choices: 140°; 70°; 280°. Correct: 70°. Hint for 140°: "P is further from A and B than O is. Does the goal look as wide from further away?" Hint for 280°: "An angle in a triangle can't be bigger than 180°."

### Step 4 · The key proof · prove

**Title:** The angle at the centre is twice the angle at the edge

**Scene:** A dashed diameter from P₂ through O to Q at 270° (400, 420). Radii OA, OB, OP₂ with equal tick marks. Triangle OP₂A shaded green: its equal base angles at P₂ and A marked x. Triangle OP₂B shaded blue: its equal base angles at P₂ and B marked y. Angle AOQ marked 2x, angle BOQ marked 2y. `panel`: "OA = OP (radii), so triangle OPA is isosceles: two angles x", "AOQ is an exterior angle: x + x = 2x", "in the same way, BOQ = 2y", "AOB = 2x + 2y = 2 × (x + y) = 2 × APB". Numbers: x = 35°, y = 35°, AOB = 140°, APB = 70°.

**Body:**

Draw the line from P through the centre. OA and OP are both radii, so triangle OPA is <b>isosceles</b>: its two base angles are equal. Call each one x. Angle AOQ is an exterior angle of this triangle, so it equals the two far angles added: 2x.

The same happens on the other side with y. So the centre angle is $2x + 2y$, and the edge angle is $x + y$. <b>The angle at the centre is twice the angle at the edge</b>: 140° = 2 × 70°.

**Callout (warn):** It is the centre angle that is double, not the edge angle. And both angles must stand on the same arc.

**Changes:** `+ diameter through P` · `+ two isosceles triangles with marked angles`

**Metrics:** centre = 140° · edge = 70°

**Interaction:** `drag`: drag P around the major arc. x and y change, but x + y stays 70° and the centre angle stays 140°. When P is close to A or B, the centre falls outside angle APB; the panel switches to the same idea with a subtraction: AOB = 2y − 2x and APB = y − x.

### Step 5 · Half a circle · derive

**Title:** The angle in a semicircle is 90°

**Scene:** The extra lines are removed. A moves to 180° (240, 260) and B to 0° (560, 260), so AB is a diameter through O. The centre angle becomes a straight angle, 180°. P on the top arc; angle APB fills in 90° with a right-angle marker.

**Body:**

Now make the chord a <b>diameter</b>: a chord through the centre. The angle at the centre is now a straight line: 180°.

So the angle at the edge is half of that: <b>90°</b>. Any triangle with a diameter as one side and its third corner on the circle has a right angle at that corner.

**Callout (tip):** In the UK, the USA and many other countries, this fact is called <b>Thales' theorem</b>. In India, that name usually means a different fact, about a line parallel to one side of a triangle.

**Changes:** `~ chord AB becomes a diameter`

**Metrics:** centre = 180° · edge = 90°

**Interaction:** `drag`: drag P anywhere on the circle (not onto A or B). The right-angle marker stays.

### Step 6 · Back to the goal · derive

**Title:** Angles in the same segment are equal

**Scene:** A and B return to 200° and 340°. P₁, P₂, P₃ return; each angle fills in 70°. The region of the circle above chord AB is shaded and labelled "segment".

**Body:**

A chord cuts the circle into two pieces, each called a <b>segment</b>. All three friends are in the same segment. Each of their angles stands on the same arc AB, so each is half of the same centre angle, 140°.

So they <b>all see 70°</b>. Nobody sees a wider goal. <b>Angles in the same segment are equal.</b>

**Changes:** `~ A and B back to 200° and 340°` · `+ P₁, P₃` · `~ all edge angles = 70°`

**Metrics:** centre = 140° · edge = 70°, 70°, 70°

**Interaction:** `drag`: drag any friend along the top arc. Their angle stays 70°.

### Step 7 · Four corners on a circle · derive

**Title:** Opposite angles of a cyclic quadrilateral add to 180°

**Scene:** P₁ and P₃ fade. A new `point` S at 270° (400, 420), in the other segment (below AB). `polygon` A S B P₂ (in order round the circle), all four corners on the circle. Angle at P₂: 70° (stands on the minor arc; centre angle 140°). Angle at S: stands on the major arc; its centre angle is the reflex angle 360° − 140° = 220°, shown as a big arc at O; so the angle at S is 110°. `panel`: "P + S = ½ × 140° + ½ × 220°", "= ½ × 360° = 180°".

**Body:**

A friend at S, on the <b>other side</b> of the goal, does not see 70°. S is in the other segment, and its angle stands on the long arc. Its centre angle is the reflex angle 220°, so S sees 110°.

A quadrilateral with all four corners on a circle is called <b>cyclic</b>. Opposite corners P and S stand on the two arcs, whose centre angles fill the whole turn: 360°. Half of that is <b>180°</b>. Here 70° + 110° = 180°.

**Changes:** `− P₁, P₃` · `+ corner S and the cyclic quadrilateral`

**Metrics:** centre = 140° and 220° · edge = 70° and 110°

### Step 8 · Using the rules · technique

**Title:** Three angles from one

**Scene:** Clear. Circle with diameter AB: A at 180° (240, 260), B at 0° (560, 260). `point` C at 60° (480, 121.4) on the top arc; `point` D at 250° (345.3, 410.4) on the bottom arc. `segment`s AC, CB, AD, DC. Angle CAB labelled 30°. Angles ACB, ABC and ADC labelled `?`. `panel` lines revealed one at a time: "ACB = 90° (angle in a semicircle)", "ABC = 180° − 90° − 30° = 60° (triangle)", "ADC = ABC = 60° (same segment: both stand on arc AC)".

**Body:**

AB is a diameter and angle CAB is 30°. C is on the circle, so angle ACB is in a semicircle: <b>90°</b>. Triangle ABC then gives angle ABC = 180° − 90° − 30° = <b>60°</b>.

B and D are in the same segment of chord AC. Both angles stand on arc AC, so angle ADC = angle ABC = <b>60°</b>.

**Changes:** `− goal picture` · `+ worked diagram with four points`

**Metrics:** centre = 180° · edge = 90°, 60°, 60°

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Four small diagrams in a row, one per rule, each with its key angle labelled.

**Body:**

- Angle at the centre = 2 × angle at the edge, on the same arc (two isosceles triangles).
- Angle in a semicircle = 90° (also called Thales' theorem).
- Angles in the same segment are equal.
- Opposite angles of a cyclic quadrilateral add to 180°.

**Callout (next):** Next: chords and tangents. Why a line from the centre cuts a chord exactly in half, and why a tangent meets the radius at 90°.

**Changes:** `+ four rule cards`

**Metrics:** centre = 140° · edge = 70°

## Recap

- Centre angle = 2 × edge angle, when both stand on the same arc.
- Angle in a semicircle = 90° (Thales' theorem in many countries).
- Angles in the same segment are equal.
- Cyclic quadrilateral: opposite angles add to 180°.

## Practice

1. A chord makes an angle of 140° at the centre. What angle does it make at a point on the major arc? — **Answer:** 70° — _Why:_ the edge angle is half the centre angle: $140° \div 2 = 70°$.
2. AB is a diameter and C is on the circle. Angle CAB = 35°. Find angle CBA. — **Answer:** 55° — _Why:_ angle ACB = 90° (semicircle), so $180° - 90° - 35° = 55°$.
3. One angle of a cyclic quadrilateral is 75°. Find the angle opposite it. — **Answer:** 105° — _Why:_ opposite angles add to 180°: $180° - 75° = 105°$.
4. A, B, C and D are on a circle, with C and D on the same side of chord AB. Angle ACB = 48°. Find angle ADB. — **Answer:** 48° — _Why:_ C and D are in the same segment, so the angles are equal.
5. A chord AB makes an angle of 50° at a point P on the major arc. Find the angle AOB at the centre, and the angle AB makes at a point Q on the minor arc. — **Answer:** 100° and 130° — _Why:_ $2 \times 50° = 100°$; APBQ is a cyclic quadrilateral, so $180° - 50° = 130°$.

## Visuals needed

- `circle`, `arc`: highlight minor/major arcs; shade a segment (region between a chord and an arc).
- `point`: draggable along an arc, constrained to the circle.
- `segment`: chords, radii with equal tick marks, dashed diameter.
- `angle`: arcs at the centre and the edge with live labels; reflex centre angle; x/y equal-angle marks.
- `polygon`: shaded isosceles triangles; cyclic quadrilateral.
- `panel`: lines revealed one at a time; can switch between the "add" and "subtract" versions of the proof.

## Next up

`chords-and-tangents`: The same equal radii, with congruent triangles, show that a line from the centre cuts a chord in half and that a tangent meets the radius at 90°.
