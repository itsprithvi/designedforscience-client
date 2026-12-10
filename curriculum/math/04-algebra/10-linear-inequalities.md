---
id: linear-inequalities
module: 04-algebra
title: Inequalities on a line and in the plane
summary: When the answer is a whole range of numbers, shade it, and learn why a negative flips the sign.
level: intermediate
minutes: 10
requires: [solving-linear-equations, equation-of-a-line]
curricula: [CBSE 11, ICSE 10, IGCSE, IB MYP 4, Common Core 7.EE.B.4b, A-REI.B.3, A-REI.D.12]
---

# Inequalities on a line and in the plane

## Why this matters

You have ₹100. A notebook costs ₹30 and pens cost ₹10 each. How many pens can you buy? Not one answer: 0, 1, 2, … up to some limit all work. Inequalities describe answers like this, and their pictures, a shaded line or a shaded half of the plane, show every answer at once.

## Goals

1. Read and draw $<$, $>$, $\le$, $\ge$ on a number line (ticks at step 2)
2. Solve an inequality with the balancing moves (ticks at step 3)
3. Multiplying or dividing by a negative flips the sign, and why (ticks at step 5)
4. Shade the region of the plane that satisfies an inequality (ticks at step 8)

## Misconceptions this lesson fixes

- **"Inequalities work exactly like equations"** → almost: multiplying or dividing both sides by a negative reverses the order (steps 4–5).
- **"Flip the sign whenever you see a minus"** → only when you multiply or divide by a negative; adding or subtracting never flips (step 5).
- **"Shade the side the arrow points to"** → test a point, such as $(0, 0)$, to find the right side (step 8).

## Metrics (HUD)

| key  | label    | meaning                                |
| ---- | -------- | -------------------------------------- |
| pens | Pens     | number of pens being tried             |
| cost | Cost     | total cost in ₹                        |
| ok   | Allowed? | whether this choice satisfies the rule |

## Storyboard

### Step 1 · The question · problem

**Title:** How many pens can you buy with ₹100?

**Scene:** Wallet `counter` labelled "₹100". Notebook tagged "₹30". A row of pens, each tagged "₹10". `text` q: "$30 + 10p \le 100$, $p = ?$" (tone `unknown`).

**Body:**

You have ₹100. You must buy one notebook for ₹30. Pens cost ₹10 each. Let $p$ be the number of pens.

The total $30 + 10p$ must be <b>at most</b> 100. How many pens could you buy?

**Changes:** `+ wallet` · `+ notebook` · `+ pens` · `+ question`

**Metrics:** pens = ? · cost = ? · ok = ?

### Step 2 · New symbols · explore

**Title:** $\le$ means "less than or equal to"

**Scene:** `numberLine` l1 from 0 to 10. `toggle` between four cases, each drawing an `interval`: $x < 7$ (open `dot` at 7, shaded left), $x \le 7$ (filled dot at 7, shaded left), $x > 7$ (open dot, shaded right), $x \ge 7$ (filled dot, shaded right). Shading runs to the end of the line with an arrow.

**Body:**

You know $<$ (less than) and $>$ (greater than). Two more: $\le$ means <b>less than or equal to</b>, and $\ge$ means greater than or equal to.

On a number line, an open dot means the end number is not included. A filled dot means it is. A statement using these signs is called an <b>inequality</b>.

**Changes:** `− shop` · `+ number line` · `+ interval with toggle`

**Metrics:** pens = – · cost = – · ok = –

**Interaction:** `toggle` between $x < 7$, $x \le 7$, $x > 7$, $x \ge 7$. The dot fills or empties and the shading switches sides.

### Step 3 · Solve it · technique

**Title:** Balance moves work here too

**Scene:** `balance` b1 tilted: left pan "$30 + 10p$" (lighter side up), right pan "100" (heavier, down). 30 leaves both pans: tilt stays the same. Then both sides are divided into 10 groups. `panel` p1: "$30 + 10p \le 100$" → "$10p \le 70$" → "$p \le 7$". The number line shows $p \le 7$ with dots at 0, 1, …, 7 (whole pens only).

**Body:**

Think of a balance that leans or sits level. Take 30 from both pans: it leans the same way. $10p \le 70$.

Share both sides into 10: $p \le 7$. You can buy <b>0 to 7 pens</b>. Check 7: $30 + 70 = 100$ ✓. Check 8: $30 + 80 = 110$, too much.

**Changes:** `+ tilted balance` · `+ panel p1` · `~ number line shows p ≤ 7`

**Metrics:** pens = 7 · cost = 100 · ok = yes

### Step 4 · Times −1 · predict

**Title:** $2 < 5$. What about $-2$ and $-5$?

**Scene:** `numberLine` l2 from −6 to 6. `dot`s at 2 (blue) and 5 (orange). `text`: "$2 < 5$". Then "$\times (-1)$ on both sides: $-2 \;?\; -5$".

**Body:**

We know $2 < 5$. Now multiply both sides by $-1$. You get $-2$ and $-5$.

Which sign goes between them? Choose before the dots move.

**Changes:** `− balance` · `+ number line −6 to 6` · `+ dots at 2 and 5`

**Metrics:** pens = – · cost = – · ok = –

**Interaction:** `predict`: "Which is true?" Choices: $-2 < -5$, $-2 > -5$, $-2 = -5$. Correct: $-2 > -5$. Hints: $<$ → "Look at the number line: which is further right, $-2$ or $-5$?" $=$ → "They are different points on the line."

### Step 5 · Why it flips · prove

**Title:** A mirror at zero swaps left and right

**Scene:** On l2, a vertical mirror line at 0. The dots at 2 and 5 reflect to −2 and −5 (animated `jump`s through 0). Before: blue left of orange. After: blue (−2) is right of orange (−5). `text`: "$-2 > -5$". A second row shows adding 3 to both: 2 → 5 and 5 → 8, both slide right, order kept.

**Body:**

Multiplying by $-1$ <b>reflects</b> every number across 0. The number that was on the left ends up on the right. So the order reverses: $-2 > -5$.

Adding or subtracting slides both numbers the same way, so their order stays. Dividing by $-2$ is the same as halving and then multiplying by $-1$, so dividing by a negative reflects too.

**Callout (warn):** When you multiply or divide both sides by a negative number, flip the inequality sign. Adding or subtracting, even a negative number, never flips it.

**Changes:** `+ mirror at 0` · `~ dots reflect` · `+ slide row`

**Metrics:** pens = – · cost = – · ok = –

### Step 6 · Use it · technique

**Title:** Solve $4 - 2x > 10$

**Scene:** `panel` p2: "$4 - 2x > 10$" → "$-2x > 6$ (take 4 from both)" → "$-x > 3$ (halve both)" → "$x < -3$ (multiply both by $-1$: flip!)" with the flipped sign in red. `numberLine` l3 −8 to 2: open `dot` at −3, `interval` shaded left. Test markers: $x = -4$: "$4 + 8 = 12 > 10$ ✓"; $x = 0$: "$4 > 10$ ✗".

**Body:**

Take 4 from both sides: $-2x > 6$. Halve both sides: $-x > 3$. Now multiply both sides by $-1$. That reflects across 0, so <b>flip the sign</b>: $x < -3$.

Test it. $x = -4$ gives $4 + 8 = 12$, and $12 > 10$ ✓. $x = 0$ gives $4$, which is not more than 10 ✗.

**Changes:** `− mirror` · `+ panel p2` · `+ number line l3 with interval` · `+ test markers`

**Metrics:** pens = – · cost = – · ok = –

### Step 7 · Two variables · explore

**Title:** $x + y \le 4$ is a whole region

**Scene:** `axes` a1, $x$ and $y$ from −2 to 6. The `line` $x + y = 4$ (same as $y = -x + 4$), solid. A `drag`gable `point` P with live label "$x + y = \ldots$"; P is green when $x + y \le 4$ and red otherwise.

**Body:**

With two variables, each answer is a pair $(x, y)$: a point on the plane. Points on the line $x + y = 4$ make the two sides equal.

Drag the point. Every point on one side of the line is green. The line <b>splits the plane into two halves</b>.

**Changes:** `− number lines` · `+ axes` · `+ boundary line` · `+ draggable point`

**Metrics:** pens = – · cost = – · ok = ?

**Interaction:** `drag` point P on the grid (snaps to whole numbers). Label shows $x + y$; colour green if $\le 4$, red if $> 4$; `ok` metric updates.

### Step 8 · Shade a side · technique

**Title:** Test one point, then shade

**Scene:** `point` at $(0, 0)$ with check "$0 + 0 = 0 \le 4$ ✓". `region` r1 shades the half-plane below/left of the line, including the line (solid). Then a `toggle` to $y > x + 1$: boundary `line` $y = x + 1$ dashed; test $(0, 0)$: "$0 > 1$ ✗"; the other side (above) shades.

**Body:**

To find the right half, <b>test one point</b> not on the line. $(0, 0)$ is handy: $0 + 0 = 0 \le 4$ ✓, so shade the side containing $(0, 0)$.

For $\le$ or $\ge$, draw the boundary solid (it counts). For $<$ or $>$, draw it dashed (it does not). For $y > x + 1$, $(0, 0)$ fails, so shade the other side.

**Changes:** `+ test point` · `+ shaded region` · `+ toggle to y > x + 1`

**Metrics:** pens = – · cost = – · ok = yes

**Interaction:** `toggle` between $x + y \le 4$ (solid line, shade side with origin) and $y > x + 1$ (dashed line, shade side away from origin).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: number line with $p \le 7$. Right: axes with the shaded region $x + y \le 4$.

**Body:**

- $<$, $>$, $\le$, $\ge$ describe ranges; open dot = not included, filled = included.
- Solve with the balancing moves.
- <b>Multiply or divide by a negative: flip the sign.</b> It is a reflection across 0.
- In the plane: draw the boundary line, test a point, shade the true side.

**Callout (next):** Next: several inequalities at once, and how to find the best point in the region they share.

**Changes:** `~ summary view`

**Metrics:** pens = 7 · cost = 100 · ok = yes

## Recap

- An inequality describes a range of values; show it with an interval or a shaded region.
- Add, subtract, or multiply/divide by a positive number: the sign stays.
- Multiply or divide by a negative number: the sign flips, because the number line is reflected.
- For two variables, draw the line (solid for $\le$, $\ge$; dashed for $<$, $>$), test a point, and shade.

## Practice

1. Solve $x + 3 < 8$. — **Answer:** $x < 5$ — _Why:_ take 3 from both sides.
2. Solve $2x - 5 \le 7$. — **Answer:** $x \le 6$ — _Why:_ $2x \le 12$, then divide by 2.
3. Solve $-3x > 9$. — **Answer:** $x < -3$ — _Why:_ divide both sides by $-3$ and flip the sign.
4. Does the point $(1, 4)$ satisfy $y > 2x + 1$? — **Answer:** Yes — _Why:_ $2 \times 1 + 1 = 3$ and $4 > 3$.
5. A lift carries at most 600 kg. The operator weighs 80 kg and each box weighs 40 kg. How many boxes can go in with the operator? — **Answer:** at most 13 — _Why:_ $80 + 40b \le 600$, so $40b \le 520$ and $b \le 13$.

## Visuals needed

- `numberLine`, `dot` (open/filled), `interval`: all four inequality types.
- `balance`: tilted state that keeps its tilt when equal amounts are removed.
- Mirror reflection on a number line (new prop on `numberLine`: `mirrorAt: 0`, animates dots to their negatives).
- `axes`, `line` (solid/dashed), `point` (draggable, colour by a condition).
- `region` (**new**): shaded half-plane on axes defined by a linear inequality; boundary solid or dashed; several regions can overlap.

## Next up

`linear-programming`: several shaded regions overlap to show every allowed choice, and the best choice sits at a corner of that region.
