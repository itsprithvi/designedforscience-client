---
id: simultaneous-equations
module: 04-algebra
title: Two equations, two lines
summary: Two clues, two unknowns: find the one point that fits both.
level: intermediate
minutes: 10
requires: [solving-linear-equations, equation-of-a-line]
curricula: [CBSE 10, ICSE 9, IGCSE, IB MYP 4, Common Core 8.EE.C.8]
---

# Two equations, two lines

## Why this matters

At a tea stall, 2 samosas and 1 tea cost ₹50. 1 samosa and 1 tea cost ₹35. What does each cost? One clue alone is not enough, but two clues together pin down both prices. This lesson shows why, with a graph and with a neat subtraction trick.

## Goals

1. One equation in two unknowns has many solutions, which form a line (ticks at step 2)
2. The solution of two equations is where their lines cross (ticks at step 4)
3. Solve by elimination: subtract one equation from the other (ticks at step 5)
4. Solve by substitution, and know when there is no solution or many (ticks at step 9)

## Misconceptions this lesson fixes

- **"One equation is enough to find two unknowns"** → $s + t = 35$ has many answers, a whole line of them (step 2).
- **"When subtracting equations, subtract only the first term"** → subtract every term on both sides, keeping signs (step 5).
- **"Once you have $s$, you are done"** → find both values and check them in both equations (step 6).

## Metrics (HUD)

| key | label  | meaning                                           |
| --- | ------ | ------------------------------------------------- |
| s   | Samosa | price of one samosa (₹)                           |
| t   | Tea    | price of one tea (₹)                              |
| ok  | Fits   | how many equations the pair satisfies (0, 1 or 2) |

## Storyboard

### Step 1 · The question · problem

**Title:** What does one samosa cost?

**Scene:** Two receipt rows built from `counter` icons. Row 1: 2 samosas + 1 tea = "₹50". Row 2: 1 samosa + 1 tea = "₹35". `text` q: "Samosa = ₹?, Tea = ₹?".

**Body:**

At a tea stall, 2 samosas and 1 tea cost ₹50. Another day, 1 samosa and 1 tea cost ₹35. Prices did not change.

Let $s$ be the price of a samosa and $t$ the price of a tea, in rupees. <b>What are $s$ and $t$?</b>

**Changes:** `+ two receipts` · `+ question`

**Metrics:** s = ? · t = ? · ok = ?

### Step 2 · One clue · explore

**Title:** One equation, many answers

**Scene:** `text` e1 "$s + t = 35$". `table` t1 of possible pairs: (10, 25), (15, 20), (20, 15), (25, 10). `axes` a1: $s$ across (0 to 40), $t$ up (0 to 60). The pairs appear as `point`s, then the `line` $t = 35 - s$ is drawn through them (blue).

**Body:**

Take the second receipt alone: $s + t = 35$. A samosa at ₹10 and tea at ₹25 works. So does ₹15 and ₹20. So does ₹20 and ₹15.

All the pairs that work lie on <b>one straight line</b>: $t = 35 - s$. One clue is not enough to choose.

**Changes:** `+ equation e1` · `+ table` · `+ axes` · `+ points` · `+ blue line`

**Metrics:** s = ? · t = ? · ok = 1

### Step 3 · Second clue · explore

**Title:** The other receipt is another line

**Scene:** `text` e2 "$2s + t = 50$". The `line` $t = 50 - 2s$ (orange) is drawn on the same axes, through $(0, 50)$ and $(25, 0)$. A `drag`gable `point` P snaps to grid points; metric `ok` counts how many lines P lies on.

**Body:**

The first receipt says $2s + t = 50$, which rearranges to $t = 50 - 2s$. That is a second line, steeper than the first.

A pair that fits <b>both</b> receipts must lie on both lines at once. Drag the point and look for where `Fits` reaches 2.

**Changes:** `+ equation e2` · `+ orange line` · `+ draggable point`

**Metrics:** s = ? · t = ? · ok = ?

**Interaction:** `drag` point P on whole-number grid points. Metric `ok` shows 0, 1 or 2; metrics `s`, `t` show its coordinates.

### Step 4 · Where they meet · predict

**Title:** Where do the lines cross?

**Scene:** Both lines. After the answer, a `dot` appears at $(15, 20)$ with label "$(15, 20)$" and a glow. `panel` p0: "$15 + 20 = 35$ ✓", "$2 \times 15 + 20 = 50$ ✓".

**Body:**

The lines cross at one point. That point is the only pair of prices that fits both receipts.

They meet at $(15, 20)$: a samosa costs <b>₹15</b> and a tea costs <b>₹20</b>. Check both receipts: $15 + 20 = 35$ ✓ and $30 + 20 = 50$ ✓.

**Changes:** `+ crossing dot (after answer)` · `+ check panel`

**Metrics:** s = 15 · t = 20 · ok = 2

**Interaction:** `predict`: "Where do the lines cross?" Choices: $(10, 25)$, $(15, 20)$, $(20, 15)$. Correct: $(15, 20)$. Hints: $(10, 25)$ → "It fits $s + t = 35$, but $2 \times 10 + 25 = 45$, not 50." $(20, 15)$ → "$2 \times 20 + 15 = 55$, not 50."

### Step 5 · Elimination · derive

**Title:** Subtract one receipt from the other

**Scene:** Graph shrinks to the right. The receipts return as rows of icons, row 1 on top of row 2. The matching icons (1 samosa, 1 tea) in row 1 fade together with row 2's, leaving 1 samosa on the left and "₹50 − ₹35" on the right. `panel` p1: "$(2s + t) - (s + t) = 50 - 35$" → "$s = 15$".

**Body:**

Receipt 1 has one samosa more than receipt 2, and everything else is the same. So the extra ₹15 must be <b>the price of that samosa</b>.

In symbols: subtract the equations, left from left and right from right. Equal amounts taken from equal amounts stay equal. $(2s + t) - (s + t) = 50 - 35$, so $s = 15$.

**Callout (warn):** Subtract every term, on both sides: $2s - s$, $t - t$ and $50 - 35$. Missing one, or a sign, gives a wrong answer.

**Changes:** `~ graph shrinks` · `+ receipt icons` · `~ matching icons cancel` · `+ panel p1`

**Metrics:** s = 15 · t = ? · ok = –

### Step 6 · Back-substitute · technique

**Title:** Now find the tea

**Scene:** `panel` p1 continues: "$15 + t = 35$" → "$t = 20$" → "Check: $2 \times 15 + 20 = 50$ ✓". The crossing dot on the mini graph glows.

**Body:**

Put $s = 15$ into either equation. Using $s + t = 35$: $15 + t = 35$, so $t = 20$.

Always <b>check in the other equation</b>: $2 \times 15 + 20 = 50$ ✓. The algebra and the graph agree.

**Changes:** `+ panel lines`

**Metrics:** s = 15 · t = 20 · ok = 2

### Step 7 · Make them match · technique

**Title:** When nothing cancels yet

**Scene:** New `panel` p2: "① $x + 2y = 8$", "② $3x + y = 9$". An arrow multiplies ② by 2: "②×2: $6x + 2y = 18$". Then "②×2 − ①: $5x = 10$" → "$x = 2$" → "$2 + 2y = 8$, $y = 3$" → "Check ②: $6 + 3 = 9$ ✓". Small `axes` show both lines crossing at $(2, 3)$.

**Body:**

Here no term matches. But doubling equation ② gives $6x + 2y = 18$. Doubling both sides keeps it true. Now both have $2y$.

Subtract ① from it: $5x = 10$, so $x = 2$. Then $2 + 2y = 8$ gives $y = 3$. The lines cross at <b>$(2, 3)$</b>.

**Callout (tip):** If the matching terms have opposite signs, like $+y$ and $-y$, add the equations instead: $y + (-y) = 0$ cancels them.

**Changes:** `− receipts` · `+ panel p2` · `+ small axes with two lines`

**Metrics:** s = – · t = – · ok = 2

### Step 8 · Substitution · technique

**Title:** Another way: swap one letter out

**Scene:** `panel` p3 for the samosa receipts: "From $s + t = 35$: $t = 35 - s$" → "Into $2s + t = 50$: $2s + 35 - s = 50$" → "$s + 35 = 50$" → "$s = 15$, $t = 35 - 15 = 20$". The mini samosa graph returns beside it.

**Body:**

Back to the samosas. The second receipt, $s + t = 35$, rearranges to $t = 35 - s$. So $t$ and $35 - s$ are the same number: put $35 - s$ in place of $t$ in $2s + t = 50$.

That leaves one unknown: $2s + 35 - s = 50$. Since $2s - s = s$, this is $s + 35 = 50$, so $s = 15$ and $t = 20$. <b>Same answer</b>, by a different road.

**Changes:** `− panel p2` · `+ panel p3`

**Metrics:** s = 15 · t = 20 · ok = 2

### Step 9 · Not always one answer · insight

**Title:** Parallel lines and the same line

**Scene:** `axes` a2 with a `toggle` of three cases: (A) $y = x + 1$ and $y = -x + 5$: cross at $(2, 3)$, "one solution"; (B) $y = 2x + 1$ and $y = 2x - 3$: parallel, "no solution"; (C) $y = 2x + 1$ and $2y = 4x + 2$: the same line, "infinitely many solutions".

**Body:**

Two lines usually cross once. But lines with the same slope and different starting points are parallel and <b>never meet</b>: no pair fits both equations.

And if both equations describe the same line, every point on it works: <b>infinitely many</b> solutions.

**Changes:** `− panels` · `+ axes a2` · `+ toggle of three cases`

**Metrics:** s = – · t = – · ok = –

**Interaction:** `toggle` between cases A (one crossing), B (parallel), C (same line). The label shows how many solutions.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The samosa graph with both lines and the glowing crossing $(15, 20)$; panel p1 beside it.

**Body:**

- One equation in two unknowns is a line of possible answers.
- The solution of two equations is <b>where the lines cross</b>.
- Elimination: make one letter match, then subtract the equations.
- Substitution: rearrange one, put it into the other.
- Find both values and check in both equations.

**Callout (next):** Next: linear programming, where crossing points of lines become the corners of a region, and the best choice sits at a corner.

**Changes:** `~ summary view`

**Metrics:** s = 15 · t = 20 · ok = 2

## Recap

- A linear equation in $x$ and $y$ has a whole line of solutions.
- Two equations together are solved by the point where their lines cross.
- Elimination: add or subtract equations (after scaling if needed) to remove one letter.
- Substitution: express one letter from one equation and put it into the other.
- Parallel lines give no solution; the same line gives infinitely many.

## Practice

1. Solve $x + y = 9$ and $x - y = 3$. — **Answer:** $x = 6$, $y = 3$ — _Why:_ adding gives $2x = 12$; then $6 + y = 9$.
2. Solve $2x + y = 11$ and $x + y = 7$. — **Answer:** $x = 4$, $y = 3$ — _Why:_ subtracting gives $x = 4$; then $4 + y = 7$.
3. Solve $3x + 2y = 16$ and $x + 2y = 8$. — **Answer:** $x = 4$, $y = 2$ — _Why:_ subtracting gives $2x = 8$; then $4 + 2y = 8$.
4. Where do $y = 2x + 1$ and $y = -x + 7$ cross? — **Answer:** $(2, 5)$ — _Why:_ $2x + 1 = -x + 7$ gives $3x = 6$, so $x = 2$ and $y = 5$.
5. Adult tickets cost ₹200 and child tickets ₹120. A family buys 5 tickets for ₹840. How many of each? — **Answer:** 3 adults, 2 children — _Why:_ $a + c = 5$ and $200a + 120c = 840$. Multiply the first by 120: $120a + 120c = 600$. Subtract it from the second: $80a = 240$, so $a = 3$ and $c = 2$.

## Visuals needed

- `axes`, `line`, `point`, `dot`: two lines on one grid; a crossing point that glows; a draggable point that counts how many lines it lies on.
- `counter`: samosa and tea icons in receipt rows; matching icons cancel in pairs.
- `table`: pairs that satisfy one equation.
- `panel`: elimination and substitution steps.
- `toggle` of three line-pair cases.

## Next up

`linear-programming`: the corners of a shaded region are crossing points of two lines, found exactly as in this lesson, and the best choice is always at a corner.
