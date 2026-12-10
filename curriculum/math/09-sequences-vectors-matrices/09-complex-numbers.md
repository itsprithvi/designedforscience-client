---
id: complex-numbers
module: 09-sequences-vectors-matrices
title: Complex numbers and the Argand plane
summary: Find a number whose square is −1 by stepping off the number line with a quarter turn.
level: advanced
minutes: 9
requires: [number-systems, the-cartesian-plane]
curricula:
  [CBSE 11, ISC 11, A-level Further Maths, IB DP AA HL 1.12, Common Core HSN-CN.A.1–2 / HSN-CN.B.4]
---

# Complex numbers and the Argand plane

## Why this matters

Every number you know, positive or negative, gives a positive answer (or 0) when multiplied by itself. So what could $x \times x = -1$ possibly mean? The answer opens a whole new direction, literally: numbers that sit above and below the number line. Engineers use them every day for electricity, signals and rotations.

## Goals

1. See why no number on the number line squares to −1 (ticks at step 2)
2. Understand multiplying by −1 as a half turn and $i$ as a quarter turn, so $i^2 = -1$ (ticks at step 5)
3. Plot $a + bi$ on the Argand plane (ticks at step 6)
4. Add and subtract complex numbers (ticks at step 7)

## Misconceptions this lesson fixes

- **"$i^2 = 1$" or "$i$ is an unknown letter like $x$"** → two quarter turns make a half turn, which is multiplying by −1 (steps 5 and 8).
- **"Imaginary means fake or useless"** → $i$ is a direction, as real as "left" or "up" (step 6).

## Metrics (HUD)

| key | label          | meaning                  |
| --- | -------------- | ------------------------ |
| z   | Number         | the complex number shown |
| re  | Real part      | how far right (or left)  |
| im  | Imaginary part | how far up (or down)     |

## Storyboard

### Step 1 · The question · problem

**Title:** Which number times itself gives −1?

**Scene:** A `numberLine` from −4 to 4 across the stage at y = 300 (100 px per unit, 0 at x = 400). Above it, `text` "? × ? = −1" (tone `unknown`, size 40).

**Body:**

$3 \times 3 = 9$. $(-3) \times (-3) = 9$. $0 \times 0 = 0$.

Is there any number that gives <b>−1</b> when you multiply it by itself?

**Changes:** `+ number line` · `+ question`

**Metrics:** z = ? · re = ? · im = ?

### Step 2 · Not on the line · explore

**Title:** Squares are never negative

**Scene:** A `slider` for x (−2 to 2, step 0.1, so x² stays on the line) moves a `dot` along the number line. A second `dot` (tone `result`) shows x² on the same line; it always lands at 0 or to the right. The negative half of the line (−4 to 0) is shaded faintly with label "no square lands here".

**Body:**

Slide the number along. Positive times positive is positive. Negative times negative is also positive. Zero gives zero.

So <b>no number on the number line</b> has a square of −1. If such a number exists, it must live somewhere else.

**Changes:** `+ slider` · `+ dots x and x²` · `+ shaded negative half`

**Metrics:** z = ? · re = ? · im = ?

**Interaction:** `slider` bound to x (−2 to 2): the x² dot moves, never entering the shaded half.

### Step 3 · −1 is a half turn · insight

**Title:** Multiplying by −1 turns an arrow around

**Scene:** Slider removed. A `vector` arrow from 0 to 3 (tone `given`). It rotates 180° about 0, sweeping through the space above the line, to point at −3 (tone `result`). An `angle` arc at 0 labelled "180°". `text` "3 × (−1) = −3".

**Body:**

Think of a number as an arrow from 0. Multiplying by −1 sends 3 to −3, 5 to −5: it <b>turns the arrow halfway round</b>, through 180°.

Doing it twice turns it all the way round, back to the start. That is why $(-1) \times (-1) = 1$.

**Changes:** `− slider and dots` · `+ arrow 0 → 3` · `+ half-turn animation` · `+ 180° arc`

**Metrics:** z = −3 · re = −3 · im = 0

### Step 4 · Predict · predict

**Title:** What, done twice, makes a half turn?

**Scene:** Arrow back at 0 → 1 (length 100 px). The 180° arc is shown faintly, with "?" at its middle (straight above 0).

**Body:**

We want a number $i$ with $i \times i = -1$. Multiplying by −1 is a half turn.

So multiplying by $i$, done twice, must make a half turn. What could multiplying by $i$ do?

**Changes:** `~ arrow to 0 → 1` · `+ "?" at top of arc`

**Metrics:** z = 1 · re = 1 · im = 0

**Interaction:** `predict`: "Multiplying by $i$ should…" Choices: **turn the arrow a quarter turn (90°)** (correct), turn it a half turn (180°), double its length. Hints: half turn → "Two half turns bring you all the way round, giving +1, not −1." · double → "Doubling twice makes it 4 times as long, still pointing right." Reveal: arrow turns 90° anticlockwise to point straight up; then another 90° to point at −1.

### Step 5 · $i^2 = -1$ · derive

**Title:** Two quarter turns make a half turn

**Scene:** Arrow from 0 pointing straight up, length 1, tip labelled "$i$". Two `angle` arcs: 0° → 90° labelled "× i", 90° → 180° labelled "× i". The tip lands on −1. `panel`: "1 × i = i (quarter turn)", "i × i = −1 (two quarter turns)", "$i^2 = -1$".

**Body:**

Define multiplying by $i$ as a <b>quarter turn anticlockwise</b>. Then $1 \times i = i$ is an arrow pointing straight up, off the number line.

Multiply by $i$ again: another quarter turn, so it points at −1. Two quarter turns are a half turn, so <b>$i \times i = -1$</b>. We call $i$ the <b>imaginary unit</b>.

**Callout (insight):** $i$ was not on the number line because it is not left or right of 0. It is <b>up</b>.

**Changes:** `~ arrow points up` · `+ two 90° arcs` · `+ panel`

**Metrics:** z = i · re = 0 · im = 1

### Step 6 · The Argand plane · explore

**Title:** A plane of numbers

**Scene:** `axes` replace the number line: horizontal "real axis" −5 to 6, vertical "imaginary axis" −4 to 7 (unit 32 px, origin at (380, 290), so everything up to 6i and down to −4i fits). Ticks on the vertical axis labelled i, 2i, 3i, −i, −2i. A `dot` at (3, 2) labelled "3 + 2i", with dashed guides: 3 along, 2 up.

**Body:**

If $i$ points up, then $2i$ is 2 up, $-i$ is 1 down, and so on. Put the ordinary number line across and the $i$-line upright: this is the <b>Argand plane</b> (or complex plane).

A <b>complex number</b> $a + bi$ is the point $a$ along and $b$ up. In $3 + 2i$, 3 is the <b>real part</b> and 2 is the <b>imaginary part</b>.

**Callout (concept):** Every ordinary number is still here: 5 is $5 + 0i$, sitting on the real axis. "Imaginary" is only a historical name; these numbers are as real a tool as negatives.

**Changes:** `− number line` · `+ axes (real and imaginary)` · `+ dot 3 + 2i with guides`

**Metrics:** z = 3 + 2i · re = 3 · im = 2

**Interaction:** `drag`: drag the dot on the grid (snap to whole numbers); z, re and im update.

### Step 7 · Adding · technique

**Title:** Add the parts separately

**Scene:** From the origin, a `vector` to 3 + 2i (tone `given`), then from its tip a second `vector` 1 along and 4 up (tone `given2`) ending at 4 + 6i (`dot` tone `result`). `panel`: "(3 + 2i) + (1 + 4i)", "= (3 + 1) + (2 + 4)i", "= 4 + 6i".

**Body:**

To add $(3 + 2i) + (1 + 4i)$, walk to $3 + 2i$, then walk 1 more along and 4 more up. You end at $4 + 6i$.

So you <b>add the real parts and add the imaginary parts</b>. Subtracting works the same way: $(5 + 2i) - (1 + 6i) = 4 - 4i$.

**Changes:** `+ two walking arrows` · `+ result dot` · `+ panel`

**Metrics:** z = 4 + 6i · re = 4 · im = 6

**Interaction:** `input`: "$(2 + 3i) + (4 - i)$: what is the real part?" Answer 6 (tolerance 0); then imaginary part 2.

### Step 8 · A common trap · insight

**Title:** $i^2$ is −1, every time

**Scene:** `panel`: "✗ $i^2 = 1$" (tone `error`), "✓ $i^2 = -1$", "$(2i)^2 = 2 \times 2 \times i \times i = 4 \times (-1) = -4$", "$(-2i)^2 = (-2) \times (-2) \times i \times i = -4$". On the axes, dots at 2i and −2i, with arrows to −4 on the real axis.

**Body:**

A common slip is to treat $i$ like an ordinary letter and forget what $i^2$ is, or to say $i^2 = 1$. Remember the picture: two quarter turns point backwards. <b>$i^2 = -1$</b>.

That means $x^2 = -4$ has two answers: $2i$ and $-2i$. Both square to −4.

**Callout (warn):** Whenever $i^2$ appears, replace it with −1 straight away.

**Changes:** `− walking arrows` · `+ panel with squares` · `+ dots ±2i`

**Metrics:** z = 2i · re = 0 · im = 2

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Argand plane with arrows 1 → i → −1 (two quarter turns) and the dot 3 + 2i.

**Body:**

- No number on the number line squares to −1.
- Multiplying by −1 is a half turn; multiplying by $i$ is a quarter turn. So <b>$i^2 = -1$</b>.
- A complex number $a + bi$ is a point: $a$ along the real axis, $b$ up the imaginary axis.
- Add or subtract the real parts and the imaginary parts separately.

**Callout (next):** Next: what does multiplying by $i$, or by any complex number, do to the whole plane? Turns and stretches.

**Changes:** `− panel` · `+ summary arrows`

**Metrics:** z = 3 + 2i · re = 3 · im = 2

## Recap

- $i$ is a quarter turn; $i^2 = -1$ because two quarter turns are a half turn.
- Complex number: $a + bi$, real part $a$, imaginary part $b$.
- The Argand plane plots $a + bi$ at the point $(a, b)$.
- $(a + bi) + (c + di) = (a + c) + (b + d)i$.
- $x^2 = -k^2$ has two solutions, $ki$ and $-ki$.

## Practice

1. Give the real and imaginary parts of $5 - 3i$. — **Answer:** real 5, imaginary −3 — _Why:_ it is $5 + (-3)i$: 5 along, 3 down.
2. Work out $(2 + 3i) + (4 - i)$. — **Answer:** $6 + 2i$ — _Why:_ $2 + 4 = 6$ and $3 + (-1) = 2$.
3. Work out $(5 + 2i) - (1 + 6i)$. — **Answer:** $4 - 4i$ — _Why:_ $5 - 1 = 4$ and $2 - 6 = -4$.
4. What is $i^3$? — **Answer:** $-i$ — _Why:_ three quarter turns from 1 point straight down; or $i^3 = i^2 \times i = -i$.
5. Solve $x^2 = -9$. — **Answer:** $x = 3i$ or $x = -3i$ — _Why:_ $(3i)^2 = 9i^2 = -9$ and $(-3i)^2 = 9i^2 = -9$.

## Visuals needed

- `numberLine`: −4 to 4, shading of a half, two linked dots (x and x²).
- `vector`: arrow from the origin that can rotate about its tail with an animated sweep; tip-to-tail chaining.
- `angle`: arcs of 90° and 180° with labels "× i", "180°".
- `axes`: Argand version (horizontal "real", vertical "imaginary"), vertical ticks labelled with $i$ (i, 2i, −i …).
- `dot`: draggable, snapping to integer grid points, label "a + bi" auto-formatted (e.g. "4 − 4i").
- `panel`: up to 4 lines.

## Next up

`complex-multiplication`: multiplying by $i$ turns every point a quarter turn, and multiplying by any complex number turns and stretches.
