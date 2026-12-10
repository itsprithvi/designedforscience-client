---
id: complex-multiplication
module: 09-sequences-vectors-matrices
title: Multiplying by $i$ is a 90° turn
summary: Multiplying complex numbers turns and stretches the plane; see why the angles add.
level: advanced
minutes: 10
requires: [complex-numbers, the-unit-circle, expanding-brackets]
curricula:
  [
    CBSE 11,
    ISC 11,
    A-level Further Maths,
    IB DP AA HL 1.12–1.13,
    Common Core HSN-CN.A.2 / HSN-CN.B.5
  ]
---

# Multiplying by $i$ is a 90° turn

## Why this matters

Games, robots and phone screens turn pictures all the time. Complex numbers do it with one multiplication. Multiplying by $i$ turns everything a quarter turn. Multiplying by any complex number turns <b>and</b> stretches, and the rule behind it is surprisingly simple: lengths multiply, angles add.

## Goals

1. Show that multiplying by $i$ turns any point 90° anticlockwise (ticks at step 2)
2. Multiply two complex numbers by expanding brackets (ticks at step 4)
3. Find the modulus and argument of a complex number (ticks at step 6)
4. Prove that multiplying multiplies lengths and adds angles (ticks at step 8)

## Misconceptions this lesson fixes

- **"$(a + bi)(c + di) = ac + bdi$"** → there are four products, like four cells of an area grid, and $i^2 = -1$ changes a sign (step 5).
- **"Multiplying always makes things bigger and never turns them"** → multiplying by $i$ keeps the length and turns 90° (step 2).

## Metrics (HUD)

| key    | label    | meaning                                         |
| ------ | -------- | ----------------------------------------------- |
| z      | Result   | the complex number after multiplying            |
| length | Modulus  | distance of the result from 0                   |
| angle  | Argument | angle of the result from the positive real axis |

## Storyboard

### Step 1 · The question · problem

**Title:** Turn a point a quarter turn

**Scene:** Argand `axes`: real −3 to 4, imaginary −2 to 5, unit 50 px, origin at (330, 330). A `dot` P at 3 + i (tone `given`) with a `segment` from 0. A dashed `arc` of 90° from P anticlockwise ending at a "?" dot.

**Body:**

Here is the point $3 + i$. Turn it a <b>quarter turn anticlockwise</b> about 0, like the hand of a clock going backwards.

Where does it land? And can one multiplication do the turning for you?

**Changes:** `+ Argand axes` · `+ point 3 + i` · `+ dashed quarter-turn arc to "?"`

**Metrics:** z = ? · length = ? · angle = ?

### Step 2 · Multiply by $i$ · derive

**Title:** Each piece turns, so the whole arrow turns

**Scene:** The point 3 + i drawn as two `vector`s tip to tail: 3 along (red), then 1 up (blue). Animation: both arrows rotate 90° together about 0: the red one becomes 3 up ($3i$), the blue one becomes 1 left ($i \times i = -1$). The landing point −1 + 3i appears (tone `result`). `panel`: "$i(3 + i) = 3i + i^2$", "$= 3i - 1 = -1 + 3i$".

**Body:**

Multiply by $i$: $i \times 3 = 3i$, and $i \times i = i^2 = -1$. So $i(3 + i) = -1 + 3i$.

Look at the picture. The 3-along part turned into 3-up. The 1-up part turned into 1-left. Every piece turned 90°, so <b>the whole arrow turned 90°</b>. In general, $x + yi$ lands at $-y + xi$.

**Changes:** `+ red and blue component arrows` · `+ rotation animation` · `+ result dot` · `+ panel`

**Metrics:** z = −1 + 3i · length = ? · angle = ?

### Step 3 · Powers of $i$ · predict

**Title:** Keep turning

**Scene:** Unit `circle` (radius 1, i.e. 50 px) centred at 0. Dots at 1, i, −1, −i labelled $i^0$, $i^1$, $i^2$, $i^3$. An arrow from 0 to 1 ready to turn.

**Body:**

Start at 1 and keep multiplying by $i$: $i$, $i^2 = -1$, $i^3 = -i$. Each time, a quarter turn.

What is $i^4$?

**Changes:** `− point 3 + i and panel` · `+ unit circle with 4 dots`

**Metrics:** z = −i · length = 1 · angle = 270°

**Interaction:** `predict`: "What is $i^4$?" Choices: **1** (correct), −1, $4i$, $-i$. Hints: −1 → "That is two quarter turns. Four quarter turns go all the way round." · $4i$ → "$i^4$ means $i \times i \times i \times i$, not $4 \times i$." · $-i$ → "That is $i^3$. Turn once more." Reveal: arrow turns a fourth time back to 1; the cycle 1, i, −1, −i repeats.

### Step 4 · Two complex numbers · technique

**Title:** Expand like brackets

**Scene:** `grid` 2 × 2 area model: columns headed "2" and "$i$", rows headed "1" and "$i$". Cells fill: "2", "$i$", "$2i$", "$i^2$". Then $i^2$ changes to −1 (tone `result`). `panel`: "$(2 + i)(1 + i)$", "$= 2 + 2i + i + i^2$", "$= 2 + 3i - 1 = 1 + 3i$".

**Body:**

To multiply $(2 + i)(1 + i)$, multiply every part of one by every part of the other, the same as expanding brackets. There are <b>four products</b>: $2$, $2i$, $i$, $i^2$.

Replace $i^2$ with −1 and collect: $2 - 1 = 1$ and $2i + i = 3i$. So $(2 + i)(1 + i) = 1 + 3i$.

**Changes:** `− unit circle` · `+ 2 × 2 area grid` · `+ panel`

**Metrics:** z = 1 + 3i · length = ? · angle = ?

### Step 5 · A common trap · insight

**Title:** Do not skip the cross terms

**Scene:** `panel`: "✗ $(2 + i)(1 + i) = 2 + i^2 = 1$" (tone `error`), "✗ $2 + 2i + i + i^2 = 3 + 3i$, using $i^2 = +1$" (tone `error`), "✓ four products: $2 + 2i + i - 1 = 1 + 3i$". The two cross cells of the area grid ($2i$ and $i$) pulse.

**Body:**

A common mistake is to multiply only "real with real" and "$i$ with $i$". That misses the two cross terms, $2i$ and $i$, which here make up the whole imaginary part. Another is to treat $i^2$ as +1, which gives $3 + 3i$.

**Callout (warn):** $(a + bi)(c + di)$ has four products: $ac$, $adi$, $bci$ and $bdi^2$. Then use $i^2 = -1$: the answer is $(ac - bd) + (ad + bc)i$.

**Changes:** `+ wrong/right panel` · `~ cross cells pulse`

**Metrics:** z = 1 + 3i · length = ? · angle = ?

### Step 6 · Length and angle · explore

**Title:** Modulus and argument

**Scene:** Argand axes. Three arrows from 0: to 2 + i (tone `given`), to 1 + i (tone `given2`) and to 1 + 3i (tone `result`). For 2 + i, a right triangle with legs 2 and 1 shows the hypotenuse "√5" and an `angle` arc "≈ 26.6°". For 1 + i: legs 1, 1, "√2", "45°". For 1 + 3i: legs 1, 3, "√10", "≈ 71.6°".

**Body:**

Every complex number is an arrow with a length and a direction. The length is the <b>modulus</b>, $|a + bi| = \sqrt{a^2 + b^2}$ (Pythagoras). The angle from the positive real axis, anticlockwise, is the <b>argument</b>.

$2 + i$: length $\sqrt5$, angle about 26.6°. $1 + i$: length $\sqrt2$, angle 45°. Their product $1 + 3i$: length $\sqrt{10}$, angle about 71.6°.

**Changes:** `− grid` · `+ three arrows with right triangles, lengths and angles`

**Metrics:** z = 1 + 3i · length = √10 · angle ≈ 71.6°

### Step 7 · Spot the pattern · insight

**Title:** Lengths multiply, angles add

**Scene:** `table`: rows "2 + i", "1 + i", "product 1 + 3i"; columns "length", "angle": √5, 26.6°; √2, 45°; √10, 71.6°. Arrows in the table: "√5 × √2 = √10" and "26.6° + 45° = 71.6°". On the axes, the 45° arc is stacked on top of the 26.6° arc and together they fill the 71.6° arc.

**Body:**

Compare the numbers. $\sqrt5 \times \sqrt2 = \sqrt{10}$: the lengths <b>multiplied</b>. $26.6° + 45° = 71.6°$: the angles <b>added</b>.

The same thing happened with $i$: its length is 1 (no stretch) and its angle is 90°, so it turns by 90°.

**Changes:** `+ comparison table` · `+ stacked angle arcs`

**Metrics:** z = 1 + 3i · length = √10 · angle ≈ 71.6°

### Step 8 · Why it must be true · prove

**Title:** A copy of the triangle, scaled and turned

**Scene:** Left inset: the triangle for z = 1 + i (legs 1 along, 1 up). Main axes: start at 0, draw w = 2 + i (red, 1 × w), then from its tip draw $i \times w = -1 + 2i$ (blue, w turned 90°), ending at 1 + 3i. A right-angle mark at the corner. The red–blue–result triangle is highlighted as "same shape as the inset, √5 times bigger, turned by w's angle". `panel`: "$wz = w(1 + 1i) = 1 \cdot w + 1 \cdot (iw)$", "$= (2 + i) + (-1 + 2i) = 1 + 3i$".

**Body:**

Write $z = 1 + 1i$. Then $w \times z = 1 \times w + 1 \times (iw)$: go 1 copy of $w$, then 1 copy of $w$ <b>turned 90°</b>.

That makes a right triangle with the same shape as $z$'s triangle (legs 1 and 1), but every side is $|w|$ times longer, and it starts in $w$'s direction. Similar triangles! So the result is $|w| \times |z|$ long, at $w$'s angle plus $z$'s angle. The same argument works for any $z = a + bi$.

**Callout (insight):** Multiplying by $z$ = stretch by $|z|$ and turn by $z$'s angle.

**Changes:** `− table` · `+ inset triangle for z` · `+ red w and blue iw arrows` · `+ panel`

**Metrics:** z = 1 + 3i · length = √10 · angle ≈ 71.6°

### Step 9 · Use it · technique

**Title:** $(1 + i)^2 = 2i$

**Scene:** Arrow 1 + i (length √2, 45°). Second multiplication by 1 + i turns it another 45° and stretches by √2, ending at 2i (length 2, 90°). `panel`: "length: √2 × √2 = 2", "angle: 45° + 45° = 90°", "so $(1 + i)^2 = 2i$", "check: $1 + 2i + i^2 = 2i$ ✓".

**Body:**

Using the rule: $(1 + i)^2$ has length $\sqrt2 \times \sqrt2 = 2$ and angle $45° + 45° = 90°$. A length of 2 pointing straight up is <b>$2i$</b>.

Expanding agrees: $1 + 2i + i^2 = 1 + 2i - 1 = 2i$.

**Changes:** `− inset and triangle` · `+ two-step turn-and-stretch animation` · `~ panel`

**Metrics:** z = 2i · length = 2 · angle = 90°

**Interaction:** `slider`: multiplier angle (0°–180°) with length fixed at 1; the arrow for 1 + i turns by that amount, showing multiplication by a unit-length complex number as a pure turn.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Argand axes with the 3 + i → −1 + 3i quarter turn and the √5 × √2, 26.6° + 45° summary.

**Body:**

- Multiplying by $i$ turns every point 90° anticlockwise: $x + yi \to -y + xi$.
- Powers of $i$ cycle: $i, -1, -i, 1, \dots$
- $(a + bi)(c + di)$: four products, then $i^2 = -1$.
- Modulus $|a + bi| = \sqrt{a^2 + b^2}$; argument = angle from the positive real axis.
- When you multiply, <b>lengths multiply and angles add</b>.

**Callout (next):** Next: arrows that are not numbers but movements, like "3 km east then 4 km north". These are vectors.

**Changes:** `− slider` · `+ summary`

**Metrics:** z = 1 + 3i · length = √10 · angle ≈ 71.6°

## Recap

- $\times\, i$ = quarter turn anticlockwise.
- $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, then repeat.
- Multiply complex numbers by expanding all four products and using $i^2 = -1$.
- $|zw| = |z|\,|w|$ and $\arg(zw) = \arg z + \arg w$ (up to full turns).

## Practice

1. Work out $i(4 + 2i)$. — **Answer:** $-2 + 4i$ — _Why:_ $4i + 2i^2 = 4i - 2$.
2. What is $i^7$? — **Answer:** $-i$ — _Why:_ $7 = 4 + 3$, so $i^7 = i^4 \times i^3 = 1 \times (-i)$.
3. Work out $(3 + 2i)(1 - i)$. — **Answer:** $5 - i$ — _Why:_ $3 - 3i + 2i - 2i^2 = 3 - i + 2 = 5 - i$.
4. Find $|3 + 4i|$. — **Answer:** 5 — _Why:_ $\sqrt{3^2 + 4^2} = \sqrt{25} = 5$.
5. Turn the point $1 + 2i$ three quarter turns anticlockwise by multiplying by $i$ three times. Where does it land? — **Answer:** $2 - i$ — _Why:_ $i^3 = -i$, and $-i(1 + 2i) = -i - 2i^2 = 2 - i$.

## Visuals needed

- `axes` (Argand), unit 50 px, with `circle` of radius 1.
- `vector`: component arrows (along/up) that rotate together about the origin; tip-to-tail chains; colour tones `given`, `given2`, `result`.
- `arc`/`angle`: stackable angle arcs (26.6° then 45° adding to 71.6°).
- `grid` 2 × 2 area model with header labels and cell text that can change ($i^2$ → −1).
- `polygon`: right triangles drawn on arrows, with right-angle mark; an inset copy of a triangle.
- `table`: 3 × 2 comparison.
- `slider`: turn angle for a unit multiplier.
- `panel`: up to 4 lines.

## Next up

`vectors`: arrows that stand for movements, added tip to tail, with length from Pythagoras.
