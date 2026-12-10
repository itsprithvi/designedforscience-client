---
id: sine-and-cosine-rules
module: 08-trigonometry
title: Sine rule, cosine rule, area ½ab sin C
summary: Measure across a lake you cannot cross, with a triangle that has no right angle at all.
level: intermediate
minutes: 10
requires: [trig-ratios, the-unit-circle]
curricula:
  [
    CBSE 11 (properties of triangles),
    ICSE 11,
    IGCSE Extended,
    GCSE Higher,
    A-level Maths (Year 1),
    IB DP Maths SL,
    Common Core HSG-SRT.D.9–11
  ]
---

# Sine rule, cosine rule, area ½ab sin C

## Why this matters

SOH-CAH-TOA needs a right angle. Most real triangles, like a field, a roof truss or the line across a lake, do not have one. Two rules handle every triangle, and both come from cutting it into two right triangles.

## Goals

1. Derive and use the sine rule a⁄sin A = b⁄sin B = c⁄sin C (ticks at step 4)
2. Derive and use the cosine rule c² = a² + b² − 2ab cos C (ticks at step 7)
3. Find a triangle's area with ½ab sin C, and know when two triangles fit the same facts (ticks at steps 5 and 9)

## Misconceptions this lesson fixes

- **The sine rule always gives one answer** → the ambiguous case shows two different triangles from the same facts (step 5, warn).
- **These rules replace Pythagoras** → with C = 90°, the cosine rule becomes Pythagoras (step 8).
- **You need a right angle to find an area with trigonometry** → ½ab sin C uses the height hidden inside any triangle (step 9).

## Metrics (HUD)

| key   | label   | meaning                          |
| ----- | ------- | -------------------------------- |
| sideC | Side c  | the unknown side across the lake |
| angC  | Angle C | the angle at the surveyor        |
| area  | Area    | the area of the triangle         |

## Storyboard

Coordinates: stage 800 × 500 px. Triangle vertices are given in metres with C at the origin; scale 0.5 px per m for the lake (500 px per km), origin at stage (140, 420), y up. Convention: side a is opposite A, b opposite B, c opposite C.

### Step 1 · The lake · problem

**Title:** How far is it across the lake?

**Scene:** `polygon` lake shape (blue blob) between points A and B. `point` C (surveyor) at (0, 0). `point` B at (500, 0). `point` A at (400, 692.8) (800 m from C at 60°). `segment` CA labelled "800 m", CB labelled "500 m", AB dashed across the lake labelled "?". `angle` at C labelled "60°".

**Body:**

A surveyor stands at C. She can walk to A (800 m away) and to B (500 m away), and she measures the angle between those directions: 60°.

But a lake lies between A and B. How far is it straight across? This triangle has <b>no right angle</b>, so SOH-CAH-TOA cannot be used directly.

**Changes:** `+ lake` · `+ triangle with 800 m, 500 m, 60°` · `+ AB = ?`

**Metrics:** sideC = ? · angC = 60° · area = ?

### Step 2 · Hidden right triangles · explore

**Title:** Cut the triangle with a height

**Scene:** Lake fades to faint. Triangle relabelled with the convention: angles A, B, C at the corners; sides a (BC), b (CA), c (AB) in matching colours, each written next to the side opposite its angle. Then a general acute triangle replaces it (A at left (0, 0), B at right (6, 0), C top (2, 3.5); 60 px per unit). A dashed `segment` h drops from C straight down to AB, with a right-angle box at its foot D.

**Body:**

Name each side with the small letter of the angle <b>opposite</b> it: side a faces angle A, side b faces B, side c faces C.

Now drop a line from one corner straight down to the opposite side. This height cuts any triangle into <b>two right triangles</b>, and in those, SOH-CAH-TOA works again.

**Changes:** `+ side and angle labels` · `~ lake triangle → general triangle` · `+ height h`

**Metrics:** sideC = ? · angC = 60° · area = ?

### Step 3 · Height two ways · derive

**Title:** The sine rule

**Scene:** Left right-triangle ADC highlighted: hypotenuse b, angle A, opposite h. Then right right-triangle BDC highlighted: hypotenuse a, angle B, opposite h. `panel` lines: "left: sin A = h ÷ b → h = b sin A", "right: sin B = h ÷ a → h = a sin B", "so a sin B = b sin A", "divide by sin A sin B: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$". Then a second height from A appears briefly, adding "= c ÷ sin C".

**Body:**

In the left triangle, $h = b\sin A$. In the right triangle, $h = a\sin B$. It is the same height, so $a\sin B = b\sin A$.

Divide both sides by sin A × sin B: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B}$. Dropping a height from another corner adds c, giving the <b>sine rule</b>: $\dfrac{a}{\sin A} = \dfrac{b}{\sin B} = \dfrac{c}{\sin C}$.

**Callout (insight):** Each side, divided by the sine of the angle facing it, gives the same number in the whole triangle.

**Changes:** `+ two highlighted right triangles` · `+ derivation panel`

**Metrics:** sideC = ? · angC = 60° · area = ?

### Step 4 · Using the sine rule · technique

**Title:** Two angles and a side

**Scene:** New triangle: A = 40°, B = 75°, a = 10 (side opposite A), b = "?". `panel`: "$\dfrac{b}{\sin 75^\circ} = \dfrac{10}{\sin 40^\circ}$", "b = 10 × sin 75° ÷ sin 40°", "b ≈ 10 × 0.9659 ÷ 0.6428 ≈ 15.0".

**Body:**

A triangle has A = 40°, B = 75°, and side a = 10. Find side b.

Use the pair of fractions that holds the unknown and one complete pair: $\dfrac{b}{\sin 75^\circ} = \dfrac{10}{\sin 40^\circ}$. So $b = \dfrac{10\sin 75^\circ}{\sin 40^\circ} \approx$ <b>15.0</b>.

**Callout (tip):** Use the sine rule when you know a side and the angle facing it (a full pair), plus one more side or angle.

**Changes:** `~ new triangle with A = 40°, B = 75°, a = 10` · `+ worked panel`

**Metrics:** sideC = – · angC = – · area = –

### Step 5 · Two triangles at once · predict

**Title:** The ambiguous case

**Scene:** `point` A at (0, 0), `ray` from A along the ground. Side b = 10 drawn from A at 30° to C = (8.66, 5). From C, a `segment` of length a = 6 swings like a door (`circle` radius 6 around C, dashed). It meets the ground ray at two points: B₁ = (5.34, 0) and B₂ = (11.98, 0). Before the reveal, only the calculator's answer is shown: "sin B = 10 × sin 30° ÷ 6 ≈ 0.833 → B ≈ 56.4°". After the reveal, both triangles shade: AB₂C (B ≈ 56.4°) and AB₁C (B ≈ 123.6°).

**Body:**

A triangle has A = 30°, b = 10 and a = 6. The sine rule gives sin B = 10 × sin 30° ÷ 6 ≈ 0.833. The calculator's <b>sin⁻¹</b> key (often SHIFT, then sin) turns a sine back into an angle: B ≈ 56.4°. Is that the only triangle?

After the reveal: swing the side of length 6 from C. It touches the ground <b>twice</b>. On the unit circle, sin θ = sin(180° − θ), so B can also be 180° − 56.4° = 123.6°. Both triangles fit the facts.

**Callout (warn):** When you know two sides and an angle that is not between them, check 180° minus your answer too. If it still leaves room in the 180° total, there are two triangles.

**Changes:** `+ swinging side and dashed circle` · `+ two triangles AB₁C and AB₂C`

**Metrics:** sideC = 5.34 or 11.98 · angC = – · area = –

**Interaction:** `predict`: "Is B ≈ 56.4° the only possible triangle?" Choices: "No, there is a second one" (correct) · "Yes, the calculator gives one answer" (hint: "A calculator gives only the angle under 90°. Which other angle has the same sine?") · "No, there are infinitely many" (hint: "Watch the swinging side. How many times does it touch the ground?")

### Step 6 · The cosine rule · derive

**Title:** Pythagoras, twice

**Scene:** Back to the lake triangle, now drawn general: C at (0, 0), B at (a, 0) along the ground, A above. Height h drops from A to the ground at D. Labels: CD = b cos C, DB = a − b cos C, AD = h. `panel` lines: "left triangle: h² = b² − (b cos C)²", "right triangle: c² = h² + (a − b cos C)²", "c² = b² − b²cos²C + a² − 2ab cos C + b²cos²C", "c² = a² + b² − 2ab cos C".

**Body:**

In the left right triangle, $CD = b\cos C$, and by Pythagoras $h^2 = b^2 - (b\cos C)^2$. In the right one, $DB = a - b\cos C$, and $c^2 = h^2 + (a - b\cos C)^2$.

Put the first into the second and expand. The $b^2\cos^2 C$ terms cancel, leaving the <b>cosine rule</b>: $c^2 = a^2 + b^2 - 2ab\cos C$.

**Callout (tip):** To expand, write $x$ for $b\cos C$. Then $(a - x)^2 = (a - x)(a - x)$. Multiply each part by each part: $a^2 - ax - ax + x^2 = a^2 - 2ax + x^2$.

**Changes:** `− ambiguous scene` · `+ triangle with height from A` · `+ derivation panel`

**Metrics:** sideC = ? · angC = 60° · area = ?

### Step 7 · Across the lake · technique

**Title:** Solve the lake

**Scene:** Lake returns. `panel`: "a = 500, b = 800, C = 60°", "c² = 500² + 800² − 2 × 500 × 800 × cos 60°", "c² = 250 000 + 640 000 − 400 000 = 490 000", "c = 700 m". The "?" across the lake becomes "700 m".

**Body:**

The surveyor knows two sides and the angle <b>between</b> them. That is exactly what the cosine rule needs.

$c^2 = 500^2 + 800^2 - 2 \times 500 \times 800 \times \cos 60^\circ = 490\,000$, so <b>c = 700 m</b>.

**Callout (tip):** Use the cosine rule for two sides and the angle between them, or for three sides (to find an angle).

**Changes:** `+ lake` · `~ AB ? → 700 m`

**Metrics:** sideC = 700 m · angC = 60° · area = ?

### Step 8 · Where Pythagoras hides · insight

**Title:** Open the angle to 90°

**Scene:** `slider` on angle C from 30° to 150°, with a = 500 and b = 800 fixed. The triangle reshapes; the panel shows "cos C", "2ab cos C" and "c". At C = 90°, the correction term "− 2ab cos C" fades to 0 and the panel reads "c² = a² + b²". Above 90°, cos C is negative and the term turns into a plus.

**Body:**

Open the angle to 90°. Since cos 90° = 0, the last term disappears and you get $c^2 = a^2 + b^2$: <b>Pythagoras</b>.

The cosine rule is Pythagoras with a correction. Below 90°, c is shorter than Pythagoras says. Above 90°, cos C is negative, so c is longer.

**Changes:** `+ slider on C` · `~ correction term fades at 90°`

**Metrics:** sideC = live · angC = live · area = ?

**Interaction:** `slider` bound to C from 30° to 150°, step 1°, snapping at 60°, 90°, 120°. Panel shows cos C to 3 d.p. and c to the nearest metre (at 60° → 700 m, at 90° → 943 m, at 120° → 1136 m).

### Step 9 · The area · derive

**Title:** Area = ½ab sin C

**Scene:** Lake triangle at C = 60°. Base CB = a = 500 highlighted. Height from A to the ground, h = b sin C = 800 × sin 60°, shown. `panel`: "area = ½ × base × height", "height = b sin C", "area = ½ab sin C", "= ½ × 500 × 800 × sin 60° ≈ 173 205 m²".

**Body:**

Area of a triangle is ½ × base × height. With base a, the height is $b\sin C$ (from the right triangle on the left).

So the area is $\frac{1}{2}ab\sin C$. For the lake triangle: $\frac{1}{2} \times 500 \times 800 \times \sin 60^\circ \approx$ <b>173 205 m²</b>, about 17.3 hectares (1 hectare = 10 000 m²).

**Changes:** `~ slider removed, C = 60°` · `+ base and height highlighted` · `+ area panel`

**Metrics:** sideC = 700 m · angC = 60° · area = 173 205 m²

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The lake triangle with all three sides and the 60° angle, and the three formulas listed beside it.

**Body:**

- Name sides by the angle they face: a opposite A, and so on.
- Sine rule: $\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}$. Use it with a side and its facing angle.
- Ambiguous case: when finding an angle with the sine rule, also check 180° minus it.
- Cosine rule: $c^2 = a^2 + b^2 - 2ab\cos C$. Use it with two sides and the angle between, or three sides.
- Area = ½ab sin C, with C the angle between sides a and b.

**Callout (next):** Next: inverse trig functions, which turn a ratio back into an angle.

**Changes:** `+ formula list`

**Metrics:** sideC = 700 m · angC = 60° · area = 173 205 m²

## Recap

- Name sides by the angle they face: a opposite A, and so on.
- Sine rule: a ÷ sin A = b ÷ sin B = c ÷ sin C. Use it with a side and its facing angle.
- Ambiguous case: when finding an angle with the sine rule, also check 180° minus it.
- Cosine rule: c² = a² + b² − 2ab cos C. Use it with two sides and the angle between, or three sides.
- Area = ½ab sin C, with C the angle between sides a and b.

## Practice

1. In triangle ABC, A = 30°, B = 45° and a = 4. Find b. — **Answer:** about 5.66 — _Why:_ b = 4 × sin 45° ÷ sin 30° ≈ 4 × 0.7071 ÷ 0.5 ≈ 5.66.
2. Two sides of a triangle are 3 and 5, with 120° between them. Find the third side. — **Answer:** 7 — _Why:_ c² = 9 + 25 − 2 × 3 × 5 × cos 120° = 34 + 15 = 49.
3. Two sides are 6 cm and 10 cm, with 30° between them. Find the area. — **Answer:** 15 cm² — _Why:_ ½ × 6 × 10 × sin 30° = 30 × 0.5.
4. A triangle has sides 5, 6 and 7. Find its largest angle. — **Answer:** about 78.5° — _Why:_ it faces side 7. Rearrange 49 = 25 + 36 − 60 cos C to get cos C = 12 ÷ 60 = 0.2, and the cos⁻¹ key gives C ≈ 78.5°.
5. In triangle ABC, A = 40°, a = 7 and b = 10. Find every possible value of B. — **Answer:** about 66.7° or 113.3° — _Why:_ sin B = 10 sin 40° ÷ 7 ≈ 0.918, and sin⁻¹ gives 66.7°; and 180° − 66.7° = 113.3° also fits since 40° + 113.3° < 180°.

## Visuals needed

- `polygon`: general triangle with side labels (a, b, c) coloured to match their opposite angles; dashed height with right-angle box; highlight of each half as a right triangle.
- Lake shape (filled blob) under the triangle: can be a `polygon` with smoothed corners and a water tone.
- Swinging side for the ambiguous case: `segment` rotating about C with a dashed `circle` showing its reach, marking both ground intersections.
- `slider` on angle C that reshapes the triangle with fixed side lengths a and b and live panel values.
- `panel`: derivations with KaTeX fractions.

## Next up

`inverse-trig-functions`: go backwards from a ratio to an angle, and see why a calculator gives only one answer.
