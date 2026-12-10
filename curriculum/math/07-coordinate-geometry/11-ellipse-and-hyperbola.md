---
id: ellipse-and-hyperbola
module: 07-coordinate-geometry
title: 'Ellipse and hyperbola: pins and string'
summary: Two pins and a loop of string draw an ellipse; change "sum" to "difference" and the same pins give a hyperbola.
level: intermediate
minutes: 10
requires: [parabola-focus-directrix]
curricula: [CBSE 11, ISC 11, IB DP AA HL, Common Core HSG-GPE.A.3]
---

# Ellipse and hyperbola: pins and string

## Why this matters

Gardeners mark out oval flower beds with two pegs and a loop of rope. Planets follow the same shape around the Sun. With the same two pegs and one small change to the rule, you get the hyperbola, the path of a comet that visits the Sun once and never returns. Both come from adding or subtracting two distances.

## Goals

1. Define an ellipse as all points whose distances to two foci add to a fixed total, 2a (ticks at step 3)
2. Prove $b^2 + c^2 = a^2$ with Pythagoras and use $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ (ticks at step 5)
3. Define a hyperbola by a fixed difference, use $\frac{x^2}{a^2} − \frac{y^2}{b^2} = 1$, and compare all conics by eccentricity (ticks at step 9)

## Misconceptions this lesson fixes

- **"For an ellipse, c² = a² + b²"** → that is the hyperbola; for the ellipse the triangle gives c² = a² − b² (step 9).
- **"The foci of an ellipse are at its ends"** → they are inside, c from the centre, closer than a (step 3).
- **"A hyperbola is two parabolas"** → its eccentricity is above 1 and its arms straighten toward asymptotes (step 8).

## Metrics (HUD)

| key | label      | meaning                                  |
| --- | ---------- | ---------------------------------------- |
| d1  | PF₁        | distance from P to focus F₁              |
| d2  | PF₂        | distance from P to focus F₂              |
| rel | Sum / Diff | d1 + d2 (ellipse) or d1 − d2 (hyperbola) |
| e   | e          | eccentricity c ÷ a                       |

## Storyboard

### Step 1 · The question · problem

**Title:** Two pins, a string, a pencil: what shape?

**Scene:** `axes` id `ax`, x from −7 to 7, y from −7 to 7, equal scale, grid faint (tall enough for the hyperbola point (5, 5.33) later). Two pin `point`s F₁ (−4, 0) and F₂ (4, 0), tone `given`. A string drawn as two `segment`s F₁→P and P→F₂ with a pencil `point` P at (0, 3). `text` id `q`: "String length 10. Keep it tight and go round. What do you draw?", outline "?" (tone `unknown`).

**Body:**

Push two pins into a board, 8 units apart. Tie a string so that, going from one pin to the pencil and on to the other pin, it is always 10 units long. Keep it tight and move the pencil all the way round.

What shape does the pencil draw?

**Changes:** `+ axes` · `+ pins F₁, F₂` · `+ string and pencil` · `+ question`

**Metrics:** d1 = 5 · d2 = 5 · rel = 10 · e = ?

### Step 2 · Draw it · explore

**Title:** The pencil traces an ellipse

**Scene:** P moves around the pins (animation or drag), always keeping d1 + d2 = 10; the trail draws the ellipse x²/25 + y²/9 = 1, tone `result`. The metrics d1 and d2 change continuously; rel stays 10.

**Body:**

As the pencil moves, one part of the string gets longer and the other gets shorter, but together they stay <b>10</b>. The curve that appears is an <b>ellipse</b>.

An ellipse is every point whose distances to two fixed points add up to the same total. The two pins are its <b>foci</b> (plural of focus).

**Changes:** `~ pencil moves` · `+ ellipse trail`

**Metrics:** d1 = 9 · d2 = 1 · rel = 10 · e = ?

**Interaction:** `drag`: the learner drags P; it is constrained to the ellipse (string stays tight); d1, d2 update, sum stays 10.

### Step 3 · Measure the ellipse · explore

**Title:** The total 10 is the long width

**Scene:** P stops at (5, 0): segments labelled "9" and "1". The long axis from (−5, 0) to (5, 0) is marked "2a = 10", half of it "a = 5". The centre O to F₂ marked "c = 4". P then moves to the top (0, 3): segments "5" and "5"; the height marked "b = 3".

**Body:**

At the right end (5, 0), the string pieces are 9 and 1. They add to 10. So the ellipse is <b>10 wide</b>: we call half of that <b>a</b>, here a = 5. The total is always 2a.

Each focus is <b>c</b> = 4 from the centre, inside the ellipse. At the top, P is at (0, 3): half the height is <b>b</b> = 3, and both string pieces are 5.

**Changes:** `+ labels 2a, a, c` · `~ P to (5, 0), then (0, 3)` · `+ label b`

**Metrics:** d1 = 5 · d2 = 5 · rel = 10 · e = ?

### Step 4 · A hidden right triangle · prove

**Title:** Why a² = b² + c²

**Scene:** Highlight the triangle O (0, 0), F₂ (4, 0), top point (0, 3): legs "c = 4" and "b = 3", hypotenuse "a = 5", right-angle mark at O. `panel`:

1. "at the top, both pieces are equal and add to 2a, so each is a"
2. "right triangle: b² + c² = a²"
3. "3² + 4² = 9 + 16 = 25 = 5² ✓"

**Body:**

At the top point, the two pieces of string are equal (the picture is symmetric) and they add to 2a, so each piece is <b>a</b>.

That piece, the half-height b, and the distance c make a right-angled triangle. Pythagoras gives <b>$b^2 + c^2 = a^2$</b>. Here $9 + 16 = 25$. So if you know any two of a, b, c, you can find the third.

**Changes:** `+ triangle O-F₂-top` · `+ proof panel`

**Metrics:** d1 = 5 · d2 = 5 · rel = 10 · e = ?

### Step 5 · The equation · derive

**Title:** A circle, squashed

**Scene:** A dashed `circle` x² + y² = 25 appears around the ellipse. Vertical arrows show every point of the circle sliding toward the x-axis to 3/5 of its height: (0, 5) → (0, 3), (3, 4) → (3, 2.4). `panel`:

1. "circle: X² + Y² = 25"
2. "squash: x = X, y = (3/5)Y, so Y = (5/3)y"
3. "x² + (25/9)y² = 25"
4. "divide by 25: x²/25 + y²/9 = 1"
5. "check (4, 1.8): 16/25 + 3.24/9 = 0.64 + 0.36 = 1 ✓"
6. "its distances: 1.8 + 8.2 = 10 ✓"

**Body:**

The ellipse is the circle of radius a = 5, squashed to 3/5 of its height. Following the panel, the squashed circle has equation <b>$\frac{x^2}{25} + \frac{y^2}{9} = 1$</b>, in general $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

Check a point: (4, 1.8) fits the equation, and its string pieces are 1.8 and 8.2, which add to 10. The squashed circle and the string curve agree.

**Callout (tip):** Proving that they agree at every point needs a longer piece of algebra (squaring twice). Here we check points instead; try a few more by dragging P.

**Changes:** `+ dashed circle` · `+ squash arrows` · `+ equation panel`

**Metrics:** d1 = 8.2 · d2 = 1.8 · rel = 10 · e = ?

### Step 6 · Move the pins · predict

**Title:** What if the pins come together?

**Scene:** A `slider` for c from 0 to 4.8, with a fixed at 5 (string 10). The foci slide; b = √(25 − c²) updates; the ellipse redraws. Metric e = c ÷ a updates. Before the reveal, the learner predicts the shape at c = 0.

**Body:**

Keep the string at 10 (a = 5) and slide the pins together. What does the ellipse become when both pins are at the centre?

When c = 0, every point is 5 from the single pin: a <b>circle</b>. The number <b>e = c ÷ a</b>, the eccentricity, measures how stretched it is. Circle: e = 0. Pins far apart: e close to 1, a long thin ellipse.

**Changes:** `+ slider c` · `~ foci and ellipse move`

**Metrics:** d1 = 5 · d2 = 5 · rel = 10 · e = 0

**Interaction:** `predict`, then `slider`. Predict: "Both pins move to the centre. What shape is drawn?" Choices: "A circle" (correct), "A straight line" (hint: "That happens when the pins move apart, to the ends. Here they move together."), "A hyperbola" (hint: "The string still adds to 10, so the curve still closes."). Then the slider: c 0 to 4.8; e = c/5 and b = √(25 − c²) update live.

### Step 7 · Subtract instead · explore

**Title:** A fixed difference: the hyperbola

**Scene:** The ellipse fades. Foci move to F₁ (−5, 0) and F₂ (5, 0). A point P is shown at (3, 0) with segments "8" and "2", difference "6". Then P is dragged out to (5, 16/3 ≈ 5.33): segments "11.33" and "5.33", difference "6". The trail of points with |d1 − d2| = 6 draws two branches, opening left and right, tone `result`.

**Body:**

New rule, same idea: find every point where the two distances <b>differ</b> by a fixed amount, here 6. At (3, 0) they are 8 and 2. At (5, 5.33) they are 11.33 and 5.33.

These points make a <b>hyperbola</b>: two separate branches, one nearer each focus. The difference is again called 2a, so a = 3, and the vertices are at (±3, 0).

**Changes:** `− ellipse` · `~ foci to (±5, 0)` · `+ hyperbola trail`

**Metrics:** d1 = 11.33 · d2 = 5.33 · rel = 6 · e = ?

**Interaction:** `drag`: P constrained to the hyperbola (either branch); d1, d2 update live; the difference stays 6.

### Step 8 · Its equation · technique

**Title:** A minus sign, and two guide lines

**Scene:** `text`: "x²/9 − y²/16 = 1". `panel`:

1. "a = 3, c = 5"
2. "for a hyperbola, b² = c² − a² = 25 − 9 = 16, b = 4"
3. "check (5, 16/3): 25/9 − (256/9)/16 = 25/9 − 16/9 = 1 ✓"
4. "asymptotes: y = ±(b/a)x = ±(4/3)x"
5. "e = c ÷ a = 5/3 ≈ 1.67"
   Two dashed `line`s y = (4/3)x and y = −(4/3)x appear; the branches hug them.

**Body:**

The hyperbola's equation looks like the ellipse's with a <b>minus sign</b>: $\frac{x^2}{a^2} − \frac{y^2}{b^2} = 1$. Here the foci are further out than the vertices, so b is defined by $b^2 = c^2 − a^2$, giving b = 4.

Far out, the branches run alongside two straight lines, the <b>asymptotes</b> $y = \pm\frac{b}{a}x$. And e = 5/3, more than 1.

**Changes:** `+ equation` · `+ working panel` · `+ asymptotes`

**Metrics:** d1 = 11.33 · d2 = 5.33 · rel = 6 · e = 5/3

### Step 9 · Don't mix them up · insight

**Title:** Ellipse: c² = a² − b². Hyperbola: c² = a² + b².

**Scene:** Side-by-side cards. Left: the ellipse with its right triangle (hypotenuse a, legs b and c), "c² = a² − b²", "foci inside, c < a". Right: the hyperbola with a rectangle 2a × 2b at the centre whose half-diagonal (centre to corner) is c, "c² = a² + b²", "foci outside the vertices, c > a".

**Body:**

In an ellipse, the foci are <b>inside</b>, so c is smaller than a: $c^2 = a^2 − b^2$. In a hyperbola, the foci are <b>beyond</b> the vertices, so c is bigger than a: $c^2 = a^2 + b^2$.

**Callout (warn):** Using $a^2 + b^2$ for an ellipse puts the foci outside the curve. Quick check: for an ellipse, c must come out smaller than a.

**Changes:** `+ comparison cards`

**Metrics:** d1 = — · d2 = — · rel = — · e = —

### Step 10 · Recap · recap

**Title:** Recap: one family, one number

**Scene:** A row of four small conics placed along an e scale (a horizontal `numberLine` from 0 to 2): circle (e = 0), ellipse (e = 0.8), parabola (e = 1), hyperbola (e = 5/3).

**Body:**

- <b>Ellipse</b>: distances to two foci <b>add</b> to 2a. $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, $c^2 = a^2 − b^2$.
- <b>Hyperbola</b>: distances <b>differ</b> by 2a. $\frac{x^2}{a^2} − \frac{y^2}{b^2} = 1$, $c^2 = a^2 + b^2$.
- Eccentricity e = c ÷ a: circle 0, ellipse between 0 and 1, parabola exactly 1, hyperbola more than 1.

**Callout (next):** This completes coordinate geometry. Earth's orbit has e ≈ 0.017: nearly a circle, but not quite.

**Changes:** `− cards` · `+ eccentricity scale`

**Metrics:** d1 = — · d2 = — · rel = — · e = 0 → 1 → >1

## Recap

- Ellipse: $PF_1 + PF_2 = 2a$; $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$; $c^2 = a^2 − b^2$.
- Hyperbola: $|PF_1 − PF_2| = 2a$; $\frac{x^2}{a^2} − \frac{y^2}{b^2} = 1$; $c^2 = a^2 + b^2$; asymptotes $y = \pm\frac{b}{a}x$.
- Foci at $(\pm c, 0)$; eccentricity $e = c/a$.
- $e = 0$ circle, $0 < e < 1$ ellipse, $e = 1$ parabola, $e > 1$ hyperbola.

## Practice

1. Find a, b, c and the foci of $\frac{x^2}{100} + \frac{y^2}{36} = 1$. — **Answer:** a = 10, b = 6, c = 8; foci $(\pm 8, 0)$ — _Why:_ $c^2 = 100 − 36 = 64$.
2. Pins are 6 cm apart and the string total (pin–pencil–pin) is 10 cm. Find a, c and b. — **Answer:** a = 5, c = 3, b = 4 — _Why:_ $2a = 10$, $2c = 6$, $b^2 = 25 − 9 = 16$.
3. Find the eccentricity of $\frac{x^2}{169} + \frac{y^2}{25} = 1$. — **Answer:** $\tfrac{12}{13} ≈ 0.92$ — _Why:_ $c^2 = 169 − 25 = 144$, c = 12, $e = 12/13$.
4. Find the foci and eccentricity of $\frac{x^2}{16} − \frac{y^2}{9} = 1$. — **Answer:** $(\pm 5, 0)$, $e = \tfrac54$ — _Why:_ $c^2 = 16 + 9 = 25$, $e = 5/4$.
5. A hyperbola has foci $(\pm 10, 0)$ and its points' distances to the foci differ by 12. Write its equation. — **Answer:** $\frac{x^2}{36} − \frac{y^2}{64} = 1$ — _Why:_ $2a = 12$ so a = 6; $b^2 = 100 − 36 = 64$.

## Visuals needed

- `axes`: −7..7 by −7..7, equal scale.
- **New: `stringLoop`** — two pin points and a pencil point joined by two segments with live length labels; the pencil is constrained to keep the sum (ellipse mode) or the absolute difference (hyperbola mode) constant, and can leave a trail.
- `plot`: implicit conic curves (ellipse $x^2/a^2 + y^2/b^2 = 1$, hyperbola both branches) with optional asymptote `line`s.
- `circle` with a vertical "squash" animation toward the x-axis by factor b/a.
- `polygon`: right triangle with labels a, b, c; rectangle 2a × 2b with diagonal.
- Slider (c), `panel`, side-by-side comparison cards (`panel` × 2).

## Next up

`trig-ratios`: Module 07 is complete; the course moves on to trigonometry, where right-angled triangles like the ones in this lesson get their own ratios.
