---
id: congruent-triangles
module: 06-geometry-and-measurement
title: 'Congruence: SSS, SAS, ASA, RHS'
summary: What is the least you need to know to copy a triangle exactly? Build it from sticks and find out.
level: intermediate
minutes: 10
requires: [triangles]
curricula: [CBSE 9, ICSE 9, IGCSE (Extended), IB MYP 4, Common Core HSG-CO.B.7-8]
---

# Congruence: SSS, SAS, ASA, RHS

## Why this matters

A factory makes thousands of identical triangle brackets. How can an inspector be sure two of them are exactly the same, without checking all six measurements? It turns out three well-chosen facts are enough, but only if you choose them carefully.

## Goals

1. Know what congruent means (ticks at step 2)
2. See why SSS, SAS, ASA (and AAS) and RHS each fix a triangle (ticks at step 6)
3. See why AAA and SSA do not (ticks at step 8)
4. Use congruence to prove a fact: isosceles base angles are equal (ticks at step 9)

## Misconceptions this lesson fixes

- **Three equal angles means the same triangle (AAA)** → two triangles with angles 50°, 60°, 70° are drawn at different sizes (step 7).
- **Any two sides and any angle will do (SSA)** → with the angle not between the two sides, the last side can swing into two different places (step 8).

## Metrics (HUD)

| key   | label     | meaning                                      |
| ----- | --------- | -------------------------------------------- |
| given | Given     | which facts you know (e.g. S, S, S)          |
| count | Triangles | how many different triangles fit those facts |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. 1 cm = 40 px.

### Step 1 · Copy it by phone · problem

**Title:** How little can you send?

**Scene:** A `polygon` triangle ABC on the left with all six measurements faintly shown (three sides, three angles). On the right, an empty dashed outline labelled `?`. `text`: "Send as few facts as possible."

**Body:**

You want a friend far away to cut out an exact copy of this triangle. You can only send a few measurements.

A triangle has six: three sides and three angles. Do you need all six? Which ones could you leave out?

**Changes:** `+ triangle with six measurements` · `+ empty copy outline`

**Metrics:** given = ? · count = ?

### Step 2 · Same shape, same size · explore

**Title:** What "congruent" means

**Scene:** Two copies of a scalene triangle: one at left, one at right turned 120° and flipped over. The right one slides, turns and flips until it sits exactly on the left one. Matching vertices are coloured the same (A↔P red, B↔Q blue, C↔R yellow).

**Body:**

Two shapes are <b>congruent</b> if one can be moved to fit <b>exactly</b> on the other. You may slide it, turn it, or flip it over. You may not stretch or shrink it.

We write $\triangle ABC \cong \triangle PQR$. The order of the letters tells you which corners match: A with P, B with Q, C with R.

**Changes:** `− the phone setup` · `+ two congruent triangles fitting together`

**Metrics:** given = ? · count = ?

### Step 3 · Three sticks · explore

**Title:** SSS: three sides are enough

**Scene:** Three `segment` sticks of 5 cm, 6 cm and 7 cm. The 7 cm stick lies as base AB, from (220, 400) to (500, 400). Two `circle` arcs: one centred A with radius 5 cm (200 px), one centred B with radius 6 cm (240 px). They cross at one point above the base (C) and one below (C′). The triangle closes at C; a ghost triangle at C′ is the mirror image.

**Body:**

Lay the 7 cm stick down. The 5 cm stick must reach from A, so its end is somewhere on a circle around A. The 6 cm stick's end is on a circle around B.

The two circles cross in only one place above the base. (The crossing below gives the same triangle, flipped over.) So <b>three sides fix the triangle</b>. This test is called <b>SSS</b>: side, side, side.

**Changes:** `+ three sticks` · `+ two circles crossing at C`

**Metrics:** given = S, S, S · count = 1

### Step 4 · Two sides and a hinge · explore

**Title:** SAS: two sides and the angle between

**Scene:** A 7 cm `segment` base AB. At A, a 5 cm `segment` AC at a hinge; an `angle` arc at A. A `slider` swings AC around A; the closing side CB stretches like elastic. Then the slider locks at 40°.

**Body:**

Now send two sides, 5 cm and 7 cm, joined by a hinge. Swing the hinge and you get many triangles. But fix the angle <b>between</b> the two sides, say 40°, and the third side has only one length that can close it.

This test is <b>SAS</b>: side, angle, side. The angle must be the one <b>included</b> between the two sides.

**Changes:** `~ sticks become two sides with a hinge`

**Metrics:** given = S, A, S · count = 1 (when the hinge is fixed)

**Interaction:** `slider`: hinge angle from 10° to 170°. The triangle reshapes live; `count` shows "many" while it moves and "1" once locked at 40°.

### Step 5 · Two angles and a side · explore

**Title:** ASA: two angles and the side between

**Scene:** Base AB, 6 cm. A `ray` from A at 50° and a `ray` from B at 60° (measured inside the triangle). They cross at one point C, which is marked.

**Body:**

Send one side, 6 cm, and the angles at both its ends: 50° and 60°. Draw a ray from each end at those angles. Two straight rays can only cross once. So C is fixed.

This test is <b>ASA</b>: angle, side, angle. If the side is not between the two angles, it still works: the 180° rule tells you the third angle, so you can turn it into ASA. That version is called <b>AAS</b>.

**Changes:** `~ base becomes 6 cm` · `+ two rays crossing at C`

**Metrics:** given = A, S, A · count = 1

### Step 6 · Right-angled triangles · explore

**Title:** RHS: right angle, hypotenuse, side

**Scene:** A horizontal `line` along the bottom. At point B on it, a vertical `segment` BC of 6 cm with a square right-angle marker at B. A `circle` centred C with radius 10 cm (400 px) cuts the bottom line at one point A to the right of B. The longest side CA is highlighted and labelled "hypotenuse".

**Body:**

In a right triangle, the side opposite the right angle is the longest. It is called the <b>hypotenuse</b>.

Send the right angle, the hypotenuse (10 cm) and one other side (6 cm). The hypotenuse must reach from C to the bottom line. It lands at A, or at a mirror point on the left of B that gives the same triangle flipped over. The triangle is fixed. This test is <b>RHS</b>: right angle, hypotenuse, side.

**Changes:** `− the ASA setup` · `+ right-angle construction`

**Metrics:** given = R, H, S · count = 1

### Step 7 · Three angles? · predict

**Title:** Are three equal angles enough?

**Scene:** One small triangle with angles 50°, 60°, 70° (base 4 cm). Hidden beside it: a large triangle with the same angles (base 9 cm).

**Body:**

Suppose you send all three angles: 50°, 60° and 70°. Is that enough for your friend to make an exact copy?

**Callout (warn):** AAA is not a congruence test. Same angles give the same shape, but the size can be anything. (Shapes like that are called similar. They get their own lesson.)

**Changes:** `+ small triangle with three angles labelled`

**Metrics:** given = A, A, A · count = ?

**Interaction:** `predict`: "Three angles only. How many different triangles fit?" Choices: exactly one; many different sizes. Correct: many different sizes. Hint for "exactly one": "Try drawing the same angles on a longer base." After answering, the large triangle appears, then a `slider` scales the triangle smoothly; `count` changes to "many".

### Step 8 · The swinging side · insight

**Title:** Why SSA fails

**Scene:** `point` A at (160, 400) with a long horizontal `ray` to the right. Side AB = 8 cm going up at 30° from the ray, so B is at about (437, 240). A `circle` centred B with radius 5 cm (200 px) crosses the ray twice: at C₁, 3.93 cm from A (about (317, 400)), and at C₂, 9.93 cm from A (about (557, 400)). `toggle` shows triangle ABC₁ or ABC₂.

**Body:**

Now send two sides and an angle that is <b>not</b> between them: AB = 8 cm, angle A = 30°, and BC = 5 cm.

BC can swing from B like a pendulum. It touches the bottom ray in <b>two</b> places, so two different triangles fit. A thin one and a wide one. That is why <b>SSA is not a test</b>.

**Callout (warn):** Only SSS, SAS, ASA (or AAS) and RHS prove two triangles congruent. AAA and SSA do not. RHS is the one special case where side-side-angle works: with a right angle, the two landing places are mirror images, so they give the same triangle.

**Changes:** `+ SSA construction with two possible points`

**Metrics:** given = S, S, A · count = 2

**Interaction:** `toggle`: triangle ABC₁ / ABC₂. Both have AB = 8 cm, ∠A = 30°, BC = 5 cm.

### Step 9 · Using a test · prove

**Title:** Why isosceles base angles are equal

**Scene:** Isosceles `polygon` ABC with AB = AC (ticks), apex A at top. `point` M at the middle of base BC (ticks on BM and MC). `segment` AM. The two halves ABM (left) and ACM (right) are shaded different colours. `panel`: "AB = AC (given)", "BM = CM (M is the middle)", "AM = AM (shared)", "so △ABM ≅ △ACM (SSS)", "so ∠B = ∠C".

**Body:**

In the last lesson you folded an isosceles triangle and saw its base angles match. Now prove it.

Join the top A to the middle M of the base. The left half and right half have three equal sides: AB = AC, BM = CM, and AM is shared. By <b>SSS</b> they are congruent. Matching angles of congruent triangles are equal, so <b>∠B = ∠C</b>.

**Changes:** `− SSA construction` · `+ isosceles triangle split into two halves`

**Metrics:** given = S, S, S · count = 1

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Five small cards: SSS, SAS, ASA/AAS, RHS with green ticks; AAA and SSA with red crosses and their counter-example sketches.

**Body:**

- Congruent means same shape and same size: one fits exactly on the other.
- SSS: three sides. SAS: two sides and the angle between them.
- ASA: two angles and the side between (AAS also works). RHS: right angle, hypotenuse, side.
- AAA fixes the shape but not the size. SSA can give two triangles.
- Matching parts of congruent triangles are equal.

**Callout (next):** Next: what if two triangles have the same angles but different sizes? They are similar, and their sides grow in step.

**Changes:** `+ summary cards`

**Metrics:** given = — · count = —

## Recap

- Congruent: same shape and size (sliding, turning or flipping allowed).
- Tests: SSS, SAS (angle between), ASA or AAS, RHS.
- Not tests: AAA (size can change), SSA (two triangles can fit).
- Once triangles are congruent, all matching sides and angles are equal.

## Practice

1. In triangles PQR and XYZ, PQ = XY = 4 cm, QR = YZ = 5 cm and PR = XZ = 6 cm. Are they congruent? Which test? — **Answer:** Yes, SSS — _Why:_ all three pairs of sides match.
2. Two triangles each have sides 7 cm and 9 cm with a 50° angle between them. Which test shows they are congruent? — **Answer:** SAS — _Why:_ two sides and the included angle match.
3. Two triangles both have angles 30°, 60° and 90°. Must they be congruent? — **Answer:** No — _Why:_ AAA fixes the shape only; one could be twice as big.
4. Two right triangles each have a hypotenuse of 13 cm and another side of 5 cm. One has third side 12 cm. What is the other's third side? — **Answer:** 12 cm — _Why:_ RHS makes them congruent, so matching sides are equal.
5. In triangle ABC, AB = 8 cm, ∠A = 30° and BC = 5 cm. Is the triangle fixed? — **Answer:** No — _Why:_ this is SSA; C can be about 3.9 cm or about 9.9 cm from A (step 8).

## Visuals needed

- `segment`: sticks with length labels; hinged pair with a draggable/slider angle; elastic closing side.
- `circle` / `arc`: construction arcs (compass circles) showing crossings.
- `ray`: from a vertex at a given angle.
- `polygon`: tick marks; coloured matching vertices; slide/turn/flip animation onto another polygon; uniform scaling via slider.
- `angle`: with square right-angle marker.
- `panel`.

## Next up

`similar-triangles`: When two triangles share their angles but not their size (AAA), they are similar, and their sides grow by one scale factor.
