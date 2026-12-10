---
id: chords-and-tangents
module: 06-geometry-and-measurement
title: 'Circle theorems: chords and tangents'
summary: Find the centre of a broken plate with two lines, and see why a tangent always meets the radius at a right angle.
level: intermediate
minutes: 10
requires: [circle-theorems, congruent-triangles]
curricula: [CBSE 9, CBSE 10, ICSE 10, IGCSE (Extended), IB MYP 5, Common Core HSG-C.A.2-4]
---

# Circle theorems: chords and tangents

## Why this matters

A round plate breaks, and you only have one curved piece. Where was its centre? Two straight lines can find it exactly. The same ideas explain how a wheel meets the road and why two straight paths that touch a round pond from one point are always the same length.

## Goals

1. Prove that the perpendicular from the centre cuts a chord in half (ticks at step 3)
2. Find the centre of a circle from two chords (ticks at step 4)
3. Prove that a tangent is perpendicular to the radius, and that two tangents from a point are equal (ticks at step 6)
4. Use equal tangents to find lengths (ticks at step 7)
5. (IGCSE Extended / higher) Prove the alternate segment theorem (ticks at step 8)

## Misconceptions this lesson fixes

- **Any line at right angles to a chord cuts it in half** → only the one that comes from the centre does; the proof needs two equal radii (step 3).
- **A tangent can meet the radius at any angle** → a chord pushed out to the edge stays at right angles to the radius all the way (step 5).

## Metrics (HUD)

| key  | label       | meaning                                     |
| ---- | ----------- | ------------------------------------------- |
| am   | AM          | one part of the chord                       |
| mb   | MB          | the other part of the chord                 |
| angM | Angle at M  | angle between the line from O and the chord |
| tan  | PT₁ and PT₂ | lengths of the two tangents from P          |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. Unless a step says otherwise, the circle has centre O (400, 260) and radius 160 px = 10 cm (1 cm = 16 px). Positions on the circle are given as directions from O, anticlockwise from rightward.

### Step 1 · Broken plate · problem

**Title:** Where was the centre?

**Scene:** A curved piece of a broken plate: the `arc` of the circle from 100° (372.2, 102.4) round the left side to 250° (345.3, 410.4), drawn thick, with a jagged break at each end. The rest of the circle is not shown. `text`: "centre = ?". A ruler and a set square (a triangle with a right-angle corner) lie beside it.

**Body:**

A round plate broke. You only have this curved piece. To order a matching plate, you need to know where its centre was.

You have a ruler and a set square, a tool with an exact right-angle corner. Can you find the centre <b>exactly</b>, not by guessing?

**Changes:** `+ piece of a broken plate`

**Metrics:** am = ? · mb = ? · angM = ? · tan = ?

### Step 2 · Line from the centre · predict

**Title:** Where does it hit the chord?

**Scene:** The full `circle` appears faintly, with centre O. A chord AB: A (272, 356) and B (528, 356). From O, a dashed `segment` goes straight down to the chord at right angles, meeting it at M (400, 356), with a right-angle marker. Where M lands is hidden behind a `?` until the reveal.

**Body:**

Join two points on the circle with a <b>chord</b>, AB. From the centre O, draw a line that meets the chord at a right angle. A line that meets another at a right angle is called <b>perpendicular</b> to it, written ⟂.

Where on the chord does this line land?

**Changes:** `+ full circle (faint)` · `+ chord AB` · `+ line from O ⟂ AB`

**Metrics:** am = ? · mb = ? · angM = 90° · tan = ?

**Interaction:** `predict`: "The line from O meets AB at M. Where is M?" Choices: exactly in the middle; nearer to A; it depends on the chord. Correct: exactly in the middle. Hint for "nearer to A": "The circle looks the same from A and from B. Why would M lean to one side?" Hint for "it depends": "Drag the chord after you answer. Does M ever leave the middle?" After answering, AM and MB are measured: 8 cm each.

### Step 3 · Two matching halves · prove

**Title:** The perpendicular from the centre bisects the chord

**Scene:** Radii OA and OB drawn, with equal tick marks. Triangles OMA (green) and OMB (blue) shaded. `panel`: "OA = OB (radii, the hypotenuses)", "OM is shared", "angle OMA = angle OMB = 90°", "so △OMA ≅ △OMB (RHS)", "so AM = MB".

**Body:**

Look at the two triangles OMA and OMB. Each has a right angle at M. Their longest sides, OA and OB, are both radii, so they are equal. And they share the side OM.

Right angle, hypotenuse, side: by <b>RHS</b> the triangles are congruent. So AM = MB. <b>The perpendicular from the centre bisects the chord</b>: it cuts it into two equal halves.

**Callout (warn):** The line must come from the centre. A line at right angles to the chord from any other point does not, in general, cut it in half. The proof needs the two equal radii.

**Changes:** `+ radii OA and OB` · `+ two shaded triangles`

**Metrics:** am = 8 cm · mb = 8 cm · angM = 90° · tan = ?

**Interaction:** `drag`: drag A or B around the circle. The line from O stays ⟂ AB, and AM and MB always show the same number.

### Step 4 · Finding the centre · technique

**Title:** Two chords point to the centre

**Scene:** Back to the plate piece (the faint full circle hidden). Chord 1 joins the points at 100° (372.2, 102.4) and 160° (249.6, 205.3); its midpoint is (310.9, 153.9). Chord 2 joins the points at 190° (242.4, 287.8) and 250° (345.3, 410.4); its midpoint is (293.9, 349.1). The set square draws a dashed `line` through each midpoint at right angles to its chord. The two dashed lines cross at (400, 260), marked as the centre. Then the full circle draws itself around it.

**Body:**

Turn the last rule round. Join O to the <b>middle</b> M of a chord. The two triangles have OA = OB, AM = MB and OM shared, so they are congruent by <b>SSS</b>. Their angles at M are equal and make a straight line, so each is 90°. So the line through the middle of a chord, at right angles to it, <b>passes through the centre</b>.

Draw two chords on the plate piece. Through the middle of each, draw a line at right angles. Both lines pass through the centre, so the centre is <b>where they cross</b>.

**Changes:** `+ two chords on the plate piece` · `+ two dashed lines crossing at the centre` · `+ full circle restored`

**Metrics:** am = 8 cm · mb = 8 cm · angM = 90° · tan = ?

### Step 5 · From chord to tangent · prove

**Title:** A tangent is perpendicular to the radius

**Scene:** Chord AB and segment OM from step 3. A `slider` pushes the chord downward, away from O. It shrinks, always staying at right angles to OM, with M always in its middle. At the end, A and B meet at one point T (400, 420) on the circle, and the chord has become a horizontal `line` y = 420 touching the circle only at T, labelled "tangent". OT is now a radius, with the right-angle marker still there.

**Body:**

Push the chord away from the centre. It gets shorter, but the line from O always meets it at 90°, in its middle.

At the very edge, its two ends meet in one point T. Now the line only <b>touches</b> the circle, at one point. A line like this is a <b>tangent</b>. It still meets OT at 90°, and OT is a radius. <b>A tangent is perpendicular to the radius at the point where it touches.</b>

**Callout (concept):** A tangent touches the circle at exactly one point and does not cross into it. A wheel meets a flat road like this, with the spoke to the touching point straight up and down.

**Changes:** `~ chord slides outward and becomes a tangent`

**Metrics:** am = 0 · mb = 0 · angM = 90° · tan = ?

**Interaction:** `slider`: distance of the chord from O, from 0 cm to 10 cm (the radius). The chord, AM, MB and the right-angle marker update; at 10 cm the chord becomes the tangent.

### Step 6 · Two tangents · prove

**Title:** Tangents from one point are equal

**Scene:** The circle moves left: centre O (250, 260), radius still 160 px = 10 cm. `point` P outside at (666, 260), so OP = 26 cm. Two tangents from P touch the circle at T₁ (311.5, 112.3) and T₂ (311.5, 407.7). Radii OT₁ and OT₂ with right-angle markers at T₁ and T₂. `segment` OP. Triangles OT₁P (green) and OT₂P (blue) shaded. `panel`: "angle OT₁P = angle OT₂P = 90° (tangent ⟂ radius)", "OP is shared (the hypotenuse of both)", "OT₁ = OT₂ (radii)", "so △OT₁P ≅ △OT₂P (RHS)", "so PT₁ = PT₂".

**Body:**

From a point P outside a circle you can draw exactly two tangents. Join both touching points to O, and join O to P.

Both triangles have a right angle (step 5), the same hypotenuse OP, and equal radii OT₁ and OT₂. By <b>RHS</b> they are congruent, so <b>PT₁ = PT₂</b>. Here both are 24 cm. The congruent triangles also show that OP cuts the angle at P exactly in half.

**Changes:** `− chord and tangent from step 5` · `+ point P with two tangents and two triangles`

**Metrics:** am = — · mb = — · angM = — · tan = 24 cm and 24 cm

**Interaction:** `drag`: drag P anywhere outside the circle. The tangents redraw; PT₁ and PT₂ always show the same length.

### Step 7 · Circle in a triangle · technique

**Title:** Equal tangents find the sides

**Scene:** Clear. Triangle ABC drawn to scale (1 cm = 40 px): A (200, 400), B (480, 400), C (291.4, 93.3). A `circle` inside it touches all three sides (centre (320, 310.6), radius 89.4 px). The touching points split each side into two pieces. The two pieces next to A are marked 3 cm, the two next to B 4 cm, and the two next to C 5 cm, each pair in its own colour. `panel`: "AB = 3 + 4 = 7 cm", "BC = 4 + 5 = 9 cm", "CA = 5 + 3 = 8 cm", "perimeter = 7 + 9 + 8 = 24 cm".

**Body:**

A circle sits inside triangle ABC, touching all three sides. So each side is a tangent. From corner A, two tangents reach the circle, and they are equal: both 3 cm. The same is true at B (4 cm) and at C (5 cm).

Each side is made of two pieces from different corners. So AB = 3 + 4 = <b>7 cm</b>, BC = 4 + 5 = <b>9 cm</b> and CA = 5 + 3 = <b>8 cm</b>.

**Changes:** `− point P and its tangents` · `+ triangle with a circle touching all three sides`

**Metrics:** am = — · mb = — · angM = — · tan = 3, 4 and 5 cm (pairs)

### Step 8 · Tangent and chord · prove

**Title:** The alternate segment theorem (IGCSE Extended / higher)

**Scene:** Circle back at centre O (400, 260). Tangent `line` y = 420 touching at T (400, 420). Chord TA with A at 10° (557.6, 232.2). The angle between the tangent (to the right of T) and the chord is marked 50°. `point` C at 150° (261.4, 180) on the other side of the chord, with angle TCA labelled `?`. Then a dashed diameter from T through O to D at 90° (400, 100), and `segment` DA. `panel` lines revealed one at a time: "angle between tangent and TD = 90° (tangent ⟂ radius)", "so angle DTA = 90° − 50° = 40°", "angle TAD = 90° (angle in a semicircle)", "so angle TDA = 180° − 90° − 40° = 50°", "angle TCA = angle TDA = 50° (same segment)".

**Body:**

The chord TA meets the tangent at 50°. The diameter TD meets the tangent at 90°, so angle DTA = 40°. Angle TAD is in a semicircle, so it is 90°. Then triangle TDA gives angle TDA = <b>50°</b>.

C and D are in the same segment, so angle TCA is also 50°. <b>The angle between a tangent and a chord equals the angle in the other (alternate) segment.</b>

**Callout (tip):** This rule is in IGCSE Extended and higher courses. If your course does not include it, you can skip this step.

**Changes:** `− triangle and its circle` · `+ tangent, chord TA, point C and diameter TD`

**Metrics:** am = — · mb = — · angM = — · tan = —

**Interaction:** `drag`: drag C along its arc. Angle TCA stays equal to the tangent–chord angle.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Small cards: the chord with its perpendicular from O, the plate with two crossing lines, the tangent with its radius, P with two equal tangents, and (marked "Extended") the alternate segment picture.

**Body:**

- The perpendicular from the centre to a chord bisects the chord (RHS).
- The line through the middle of a chord, at right angles to it, passes through the centre. Two such lines find the centre.
- A tangent touches the circle once and is perpendicular to the radius there.
- Two tangents from one outside point are equal in length (RHS).
- (Extended) The tangent–chord angle equals the angle in the alternate segment.

**Callout (next):** Next: leave flat shapes behind. Solids have faces, edges and corners, and unfold into flat nets.

**Changes:** `+ summary cards`

**Metrics:** am = 8 cm · mb = 8 cm · angM = 90° · tan = 24 cm and 24 cm

## Recap

- Perpendicular from the centre bisects a chord; the perpendicular bisector of a chord passes through the centre.
- Tangent ⟂ radius at the point of contact.
- Two tangents from one point are equal, and OP cuts the angle between them in half.
- (IGCSE Extended / higher) Alternate segment theorem: tangent–chord angle = angle in the alternate segment.

## Practice

1. A chord is 18 cm long. The perpendicular from the centre meets it at M. How long is AM? — **Answer:** 9 cm — _Why:_ the perpendicular from the centre bisects the chord: $18 \div 2 = 9$.
2. The perpendicular from the centre meets chord AB at M, and AM = 7 cm. How long is AB? — **Answer:** 14 cm — _Why:_ AM = MB, so $AB = 7 + 7 = 14$.
3. PT is a tangent touching a circle with centre O at T. Angle OPT = 25°. Find angle TOP. — **Answer:** 65° — _Why:_ angle OTP = 90° (tangent ⟂ radius), so $180° - 90° - 25° = 65°$.
4. Two tangents from P touch a circle at A and B. PA = 9 cm and angle APB = 40°. Find PB and angle PAB. — **Answer:** 9 cm and 70° — _Why:_ tangents from one point are equal, so triangle PAB is isosceles: $(180° - 40°) \div 2 = 70°$.
5. A circle sits inside triangle ABC, touching all three sides. AB = 7 cm, BC = 9 cm and CA = 8 cm. How long are the two tangent pieces from corner A? — **Answer:** 3 cm — _Why:_ the perimeter uses each corner's piece twice, so one piece from each corner adds to half of it: $24 \div 2 = 12$. BC is made of the pieces from B and C, so A's piece is $12 - 9 = 3$. Check: $3 + 4 = 7$ and $3 + 5 = 8$.

## Visuals needed

- `circle`, `arc`: a thick arc piece with jagged ends (broken plate); faint full circle that can appear and disappear; a circle inside a triangle touching all three sides.
- `segment`: chord, radii with tick marks, line from the centre with a right-angle marker; a chord that slides outward and shrinks into a tangent (slider-driven).
- `line`: tangents; dashed perpendicular bisectors through chord midpoints.
- `point`: P draggable outside the circle, with its two tangents redrawn live; C draggable along an arc.
- `polygon`: shaded congruent triangle pairs; triangle with tangent pieces coloured in pairs.
- `angle`: right-angle markers; tangent–chord angle; angle in the alternate segment.
- Set square (new, optional): a right-angled drawing tool icon that slides along a chord and draws a perpendicular line.
- `panel`.

## Next up

`3d-shapes-and-nets`: Move from flat shapes to solids, and unfold solids back into flat nets.
