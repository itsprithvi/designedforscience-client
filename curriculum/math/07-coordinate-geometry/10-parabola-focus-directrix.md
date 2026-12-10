---
id: parabola-focus-directrix
module: 07-coordinate-geometry
title: 'The parabola: focus and directrix'
summary: One point, one line, and the rule "equally far from both" draw a perfect parabola, the shape of every satellite dish.
level: intermediate
minutes: 9
requires: [conic-sections, distance-formula, algebraic-identities]
curricula: [CBSE 11, ISC 11, IB DP AA HL, Common Core HSG-GPE.A.2]
---

# The parabola: focus and directrix

## Why this matters

A satellite dish catches faint signals arriving from space and bounces every one of them to a single small receiver. Only one shape can do that: the parabola. You met it as a slice of a cone. Here you will draw it on flat paper with one point and one line, and find its equation.

## Goals

1. Define a parabola as all points equally far from a focus and a directrix (ticks at step 5)
2. Derive $x^2 = 4ay$ from the distance formula (ticks at step 7)
3. Find the focus and directrix from an equation, and use the reflection property (ticks at step 9)

## Misconceptions this lesson fixes

- **"Distance to the directrix is measured to the nearest labelled point, or slanted"** → it is the straight-down (perpendicular) distance to the line (step 3).
- **"The focus lies on the curve"** → it sits inside the curve; only the vertex is halfway between focus and directrix (step 8).

## Metrics (HUD)

| key | label        | meaning                                   |
| --- | ------------ | ----------------------------------------- |
| PF  | To focus     | distance from P to the focus              |
| PD  | To directrix | perpendicular distance from P to the line |
| eq  | Equation     | the parabola's equation                   |

## Storyboard

### Step 1 · The question · problem

**Title:** What shape sends every signal to one spot?

**Scene:** A satellite dish cross-section (curve, grey) opening upward. Five parallel `ray`s come straight down from the top and hit the dish; after bouncing, each heads to a single point labelled "receiver ?", tone `unknown`.

**Body:**

A satellite dish catches signals coming straight down from far away. Every signal bounces off the dish and arrives at <b>one small receiver</b>.

What curve does the dish need, and where exactly does the receiver go?

**Changes:** `+ dish` · `+ incoming and bounced rays` · `+ receiver ?`

**Metrics:** PF = ? · PD = ? · eq = ?

### Step 2 · A point and a line · explore

**Title:** Meet the focus and the directrix

**Scene:** Dish fades. `axes` id `ax`, x from −6 to 6, y from −4 to 9, equal scale. `point` F at (0, 1) labelled "focus F (0, 1)", tone `given`. `line` id `D`: y = −1, labelled "directrix y = −1", tone `given`.

**Body:**

Start with a point, called the <b>focus</b>, at F (0, 1). And a line, called the <b>directrix</b>, at y = −1.

We are looking for points that are <b>exactly as far from F as from the line</b>. The easiest one is right between them: the origin (0, 0), which is 1 from F and 1 from the line.

**Changes:** `− dish` · `+ axes` · `+ focus F` · `+ directrix` · `+ point (0, 0)`

**Metrics:** PF = 1 · PD = 1 · eq = ?

### Step 3 · Measuring to a line · explore

**Title:** Distance to a line is straight down

**Scene:** `point` P at (2, 1). A `segment` from P to F labelled "2". A `segment` from P straight down to the directrix at (2, −1), with a right-angle mark, labelled "2". A dashed slanted segment from P to (0, −1), crossed out.

**Body:**

Try P (2, 1). Its distance to F is 2, straight across.

Its distance to the directrix is measured <b>straight down to the line</b>, at a right angle: from y = 1 to y = −1, that is 2. Both are 2, so P qualifies. By symmetry, (−2, 1) does too.

**Callout (warn):** The distance from a point to a line is always the shortest one, at a right angle to the line. A slanted path is longer and does not count.

**Changes:** `+ P (2, 1)` · `+ two distance segments` · `+ crossed-out slanted segment` · `+ mirror point (−2, 1)`

**Metrics:** PF = 2 · PD = 2 · eq = ?

### Step 4 · Check a far point · predict

**Title:** Is (4, 4) one of them?

**Scene:** P moves to (4, 4). Triangle from F: across 4, up 3, hypotenuse "?". Down segment to the directrix "?". After the reveal: PF = 5 (panel: "√(4² + 3²) = √25 = 5"), PD = 4 − (−1) = 5.

**Body:**

Try P (4, 4). Work out both distances, then predict.

To F: across 4, up 3, so $\sqrt{16 + 9} = 5$. To the line: from 4 down to −1 is 5. They match, so <b>(4, 4) qualifies</b>.

**Changes:** `~ P to (4, 4)` · `+ distance triangle` · `+ panel`

**Metrics:** PF = 5 · PD = 5 · eq = ?

**Interaction:** `predict`: "Is (4, 4) equally far from F and the directrix?" Choices: "Yes, both are 5" (correct), "No, 4 to the line and 5 to F" (hint: "The line is at y = −1, not y = 0."), "No, F is closer" (hint: "Use the distance formula: across 4, up 3.").

### Step 5 · Many points · explore

**Title:** All such points make a parabola

**Scene:** P becomes draggable anywhere. Its two distance segments update live with lengths; when they are equal (within 0.05) P leaves a dot. Pre-placed dots: (0, 0), (±2, 1), (±4, 4), (±6, 9). Then the full curve `plot` y = x²/4 draws through them, tone `result`.

**Body:**

Drag P around. Whenever its two distances match, it leaves a dot. The dots line up into a smooth U-shaped curve.

The <b>parabola</b> is the set of all points that are exactly as far from the focus as from the directrix. Its lowest point, halfway between them, is the <b>vertex</b>.

**Callout (concept):** The ratio PF ÷ PD is called the <b>eccentricity</b>, e. For every point of a parabola, e = 1.

**Changes:** `~ P draggable` · `+ trail dots` · `+ curve`

**Metrics:** PF = 5 · PD = 5 · eq = ?

**Interaction:** `drag`: P anywhere; PF and PD update live; a dot is dropped when they match.

### Step 6 · Two squares we need · technique

**Title:** A quick reminder: squaring y − 1 and y + 1

**Scene:** `panel` id `ids` beside the axes:

1. "(p + q)² = p² + 2pq + q²"
2. "(p − q)² = p² − 2pq + q²"
3. "p = y, q = 1: (y + 1)² = y² + 2y + 1"
4. "p = y, q = 1: (y − 1)² = y² − 2y + 1"
   A small `grid` area picture of the (y + 1) × (y + 1) square, split into y², y, y and 1, sits under line 3.

**Body:**

We are about to need $(y + 1)^2$ and $(y − 1)^2$. You met the two identities that expand them when you drew squares with areas.

Put y in place of the first letter and 1 in place of the second. That gives $(y + 1)^2 = y^2 + 2y + 1$ and $(y − 1)^2 = y^2 − 2y + 1$.

**Changes:** `+ identity panel` · `+ small area picture`

**Metrics:** PF = 5 · PD = 5 · eq = ?

### Step 7 · The equation · derive

**Title:** From "equally far" to x² = 4y

**Scene:** General P (x, y) on the curve with its two segments. `panel` id `calc`:

1. "PF = √(x² + (y − 1)²)"
2. "PD = y − (−1) = y + 1"
3. "PF = PD → x² + (y − 1)² = (y + 1)²"
4. "x² + y² − 2y + 1 = y² + 2y + 1"
5. "take y² and 1 from both sides: x² − 2y = 2y"
6. "x² = 4y"
7. "check (4, 4): 16 = 16 ✓"

**Body:**

PF comes from the distance formula; PD is y + 1. Setting them equal and squaring both sides gives $x^2 + (y − 1)^2 = (y + 1)^2$.

Expand both squares. The $y^2$ and the 1 appear on both sides, so they cancel. What is left: <b>$x^2 = 4y$</b>. Check (4, 4): $4^2 = 16$ and $4 × 4 = 16$.

**Changes:** `+ derivation panel`

**Metrics:** PF = y + 1 · PD = y + 1 · eq = x² = 4y

### Step 8 · Any focus distance · technique

**Title:** Focus (0, a), directrix y = −a

**Scene:** A `slider` for a from 0.25 to 3. F moves to (0, a), the directrix to y = −a; the parabola x² = 4ay redraws (wider for bigger a). The vertex stays at the origin, always halfway. Label at a = 0.25: "x² = y, that is y = x²".

**Body:**

Repeat the same steps with the focus at (0, a) and the directrix at y = −a, and you get <b>$x^2 = 4ay$</b>. Here a is the distance from the vertex to the focus.

Bigger a, wider parabola. At a = ¼, the equation is $x^2 = y$: the familiar U-shaped graph $y = x^2$ has its focus at (0, ¼). The focus is always <b>inside</b> the curve, never on it.

**Changes:** `+ slider a` · `~ focus, directrix and curve move together`

**Metrics:** PF = — · PD = — · eq = x² = 4ay

**Interaction:** `slider`: a from 0.25 to 3 (step 0.25); focus, directrix, curve and the equation text update live.

### Step 9 · Back to the dish · insight

**Title:** Why every signal hits the focus

**Scene:** a = 1 again. Vertical `ray`s come down and reflect off the parabola; each reflected ray passes through F (0, 1). At one hit point (2, 1), the tangent line and two equal `angle` marks are shown.

**Body:**

A parabola has a special property: any ray travelling straight in, parallel to its axis, bounces off and passes through the <b>focus</b>. That is why a dish's receiver sits exactly at the focus.

It works the other way too. A bulb placed at the focus of a parabola-shaped mirror sends light out in a straight beam, as in a car headlight.

**Changes:** `− slider` · `+ incoming rays and reflections` · `+ angle marks at one hit point`

**Metrics:** PF = — · PD = — · eq = x² = 4y

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Focus (0, 1), directrix y = −1, curve x² = 4y with P (4, 4) and its two equal segments of length 5.

**Body:**

- A <b>parabola</b> is every point equally far from a <b>focus</b> and a <b>directrix</b>.
- Distance to the directrix is measured at a right angle to the line.
- Focus (0, a), directrix y = −a: <b>$x^2 = 4ay$</b>, derived with the distance formula.
- The vertex is halfway between focus and directrix; the focus is inside the curve.
- Rays parallel to the axis reflect through the focus. Eccentricity e = 1.

**Callout (next):** Next: use two focus points instead of one, with a loop of string, to draw the ellipse and the hyperbola.

**Changes:** `− rays` · `+ P (4, 4) with segments`

**Metrics:** PF = 5 · PD = 5 · eq = x² = 4y

## Recap

- Parabola: $PF = PD$ for every point P.
- Focus $(0, a)$, directrix $y = −a$ ⇒ $x^2 = 4ay$; vertex $(0, 0)$.
- $a$ = vertex-to-focus distance; bigger $a$ makes a wider curve.
- Reflection: rays parallel to the axis pass through the focus.

## Practice

1. Focus $(0, 2)$, directrix $y = −2$. Write the parabola's equation. — **Answer:** $x^2 = 8y$ — _Why:_ $a = 2$, so $4a = 8$.
2. Find the focus and directrix of $x^2 = 12y$. — **Answer:** focus $(0, 3)$, directrix $y = −3$ — _Why:_ $4a = 12$ gives $a = 3$.
3. Is $(6, 3)$ on $x^2 = 12y$? Check with distances too. — **Answer:** yes — _Why:_ $36 = 12 × 3$; and PF = 6 (straight across from $(0, 3)$), PD = $3 + 3 = 6$.
4. On $x^2 = 4y$, the point with $x = 6$ has what y, and how far is it from the focus? — **Answer:** $y = 9$; distance 10 — _Why:_ $36 = 4y$ gives 9; PF = PD = $9 + 1 = 10$.
5. A dish has the shape $x^2 = 4ay$ (in cm). Its rim is at $x = 40$ and its depth there is $y = 10$. How far above the vertex should the receiver go? — **Answer:** 40 cm — _Why:_ $40^2 = 4a × 10$, so $1600 = 40a$ and $a = 40$.

## Visuals needed

- `axes`: −6..6 by −4..9, equal scale (room for the directrix down to y = −3).
- `point` F and `line` D bound to a parameter a.
- `point` P draggable anywhere, with two live distance `segment`s (to F, and perpendicular to D with a right-angle mark) and a dot trail when they match.
- `plot`: $y = x^2/(4a)$.
- `grid`: one small area-model picture for $(y + 1)^2$, as a reminder of the identity.
- `ray`: reflection rays off the curve (draw incoming vertical, reflected through F); `angle` marks with a tangent `line` at one hit point.
- `panel`, slider.

## Next up

`ellipse-and-hyperbola`: moves from one focus and a line to two foci, and finds the ellipse and hyperbola.
