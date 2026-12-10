---
id: infinite-geometric-series
module: 09-sequences-vectors-matrices
title: 'Folding a square: ½ + ¼ + ⅛ + … = 1'
summary: Add up infinitely many pieces and still get exactly 1, and see why.
level: advanced
minutes: 9
requires: [geometric-progressions]
curricula: [CBSE 11, ISC 11, IGCSE 0606, IB DP AA SL 1.8, Common Core HSA-SSE.B.4 (+)]
---

# Folding a square: ½ + ¼ + ⅛ + … = 1

## Why this matters

Can you add up infinitely many numbers? It sounds impossible, and it feels like the answer must be "infinity". But cut a square in half, then half of what is left, again and again, and you will see an endless sum that never gets past one whole square.

## Goals

1. See the running totals of ½ + ¼ + ⅛ + … close in on 1 (ticks at step 4)
2. Understand what the sum of an infinite series means (ticks at step 4)
3. Derive $S_\infty = \dfrac{a}{1 - r}$ for $-1 < r < 1$ (ticks at step 6)
4. Know when an infinite sum has no finite value (ticks at step 7)

## Misconceptions this lesson fixes

- **"Adding infinitely many positive numbers must give infinity"** → the shaded square never overflows; the gap halves every time (steps 3–4).
- **"Every infinite geometric series has a sum"** → with $r = 2$ or $r = 1$ the totals grow forever (step 7).

## Metrics (HUD)

| key   | label         | meaning                                  |
| ----- | ------------- | ---------------------------------------- |
| n     | Pieces        | how many terms have been added           |
| total | Running total | the sum of the first n terms             |
| gap   | Gap left      | how much of the square is still unshaded |

## Storyboard

### Step 1 · The question · problem

**Title:** Half, then half of what is left…

**Scene:** A `grid` 1 × 1 drawn as a large square (x 200–440, y 80–320) labelled "area 1". To the right, `text` "½ + ¼ + ⅛ + 1/16 + … = ?" (tone `unknown`, size 30).

**Body:**

Here is a square of area 1. Shade half of it. Then shade half of the part that is left. Then half of what is still left. Keep going <b>forever</b>.

The pieces are ½, ¼, ⅛, 1/16, … What do <b>all</b> of them add up to?

**Changes:** `+ unit square` · `+ question`

**Metrics:** n = ? · total = ? · gap = ?

### Step 2 · Shade the pieces · explore

**Title:** Four pieces in

**Scene:** The square fills in four animated pieces, each in a slightly deeper tint: ½ = left half (x 200–320); ¼ = top half of what is left (x 320–440, y 80–200); ⅛ = left half of the remaining corner (x 320–380, y 200–320); 1/16 = top half of the last corner (x 380–440, y 200–260). Each piece is labelled. The cuts alternate vertical / horizontal. Beside the square a `table`: n = 1, 2, 3, 4; total = ½, ¾, ⅞, 15/16; gap = ½, ¼, ⅛, 1/16.

**Body:**

After 1 piece you have shaded ½. After 2 pieces, ¾. After 3, ⅞. After 4, 15/16.

Look at the gap that is left each time: ½, ¼, ⅛, 1/16. <b>The gap is always the size of the last piece you added.</b>

**Changes:** `+ four shaded pieces` · `+ table of totals and gaps`

**Metrics:** n = 4 · total = 15/16 · gap = 1/16

### Step 3 · Predict · predict

**Title:** Will the total ever go past 1?

**Scene:** Same square; the unshaded 1/16 corner pulses. A `numberLine` from 0 to 1.2 at y ≈ 380 with dots at ½, ¾, ⅞, 15/16 creeping toward 1.

**Body:**

Each new piece fills half of the gap. Think about what that means for the total.

**Changes:** `+ number line with running totals` · `~ gap pulses`

**Metrics:** n = 4 · total = 15/16 · gap = 1/16

**Interaction:** `predict`: "If you keep adding pieces forever, the total…" Choices: **gets as close to 1 as you like, but never passes it** (correct), eventually goes past 1, stops growing at 15/16. Hints: "goes past 1" → "Each piece only fills half of the gap, so it can never overflow the square." · "stops at 15/16" → "There is still a gap of 1/16, and the next piece fills half of it." Reveal: dots keep appearing, crowding up against 1.

### Step 4 · What "the sum" means · insight

**Title:** Closer than any gap you name

**Scene:** `slider` for n (1–30). The square shows n pieces (pieces smaller than 1 px drawn as a dot). The number line zooms in near 1 (range 0.99–1.0 when n > 7). `panel`: "total after n pieces = 1 − (½)ⁿ", "n = 10: gap = 1/1024", "n = 20: gap = 1/1 048 576".

**Body:**

After $n$ pieces the gap is $(\tfrac{1}{2})^n$, so the total is $1 - (\tfrac{1}{2})^n$. After 10 pieces the gap is 1/1024. After 20 it is about one millionth.

Name any gap, however tiny: enough pieces will make the real gap smaller. So we say the <b>sum of the infinite series</b> is 1. A <b>series</b> means the terms of a sequence added up.

**Callout (concept):** The sum of an infinite series is the one number its running totals get closer and closer to, as close as you like.

**Changes:** `+ slider for n` · `~ number line zooms near 1` · `+ panel`

**Metrics:** n = 20 · total = 1 − 1/1 048 576 · gap = 1/1 048 576

**Interaction:** `slider` bound to n (1–30): pieces, total and gap update; the number line auto-zooms.

### Step 5 · Use the GP formula · derive

**Title:** What happens to $r^n$?

**Scene:** `panel`: "a = ½, r = ½", "$S_n = \dfrac{a(r^n - 1)}{r - 1} = \dfrac{a(1 - r^n)}{1 - r}$", "$= \dfrac{\tfrac12(1 - (\tfrac12)^n)}{\tfrac12} = 1 - (\tfrac12)^n$". A small `chart` of bars for $(\tfrac12)^n$, n = 1–8, shrinking toward 0.

**Body:**

The pieces are a GP with $a = \tfrac12$ and $r = \tfrac12$. The formula from the last lesson gives $S_n = \dfrac{a(1 - r^n)}{1 - r}$ (top and bottom both multiplied by −1, so nothing changes).

Here that is $1 - (\tfrac12)^n$, the same as our picture. As $n$ grows, $(\tfrac12)^n$ shrinks towards 0, so <b>the total heads to 1</b>.

**Changes:** `− slider` · `+ panel with formula` · `+ shrinking bars of $r^n$`

**Metrics:** n = n · total = $1 - (\tfrac12)^n$ · gap = $(\tfrac12)^n$

### Step 6 · The general rule · derive

**Title:** $S_\infty = \dfrac{a}{1 - r}$

**Scene:** `panel` lines: "If $-1 < r < 1$, $r^n$ gets closer and closer to 0", "so $S_n = \dfrac{a(1 - r^n)}{1 - r}$ gets closer to $\dfrac{a}{1 - r}$", "$S_\infty = \dfrac{a}{1 - r}$". Check line: "$\dfrac{\tfrac12}{1 - \tfrac12} = 1$ ✓".

**Body:**

Multiplying again and again by a number between −1 and 1 makes it smaller and smaller in size: $r^n$ heads to 0. Then $1 - r^n$ heads to 1.

So the infinite sum is <b>$S_\infty = \dfrac{a}{1 - r}$</b>, as long as $-1 < r < 1$. For our square: $\dfrac{1/2}{1/2} = 1$.

**Changes:** `~ panel to general rule` · `− bars`

**Metrics:** n = ∞ · total = 1 · gap = 0

### Step 7 · When it fails · insight

**Title:** Not every endless sum settles

**Scene:** `toggle` with three cases, each showing a running-total `chart` (bars for n = 1–8): r = ½ (bars level off at 1), r = 1 with a = 1 (1, 2, 3, … climbing steadily), r = 2 (1, 3, 7, 15, … shooting off the top). Label on each: "settles at 1", "grows forever", "grows forever".

**Body:**

An infinite sum <b>can</b> be finite, but only when the terms shrink fast enough. For a geometric series that means $-1 < r < 1$.

With $r = 1$ you add the same amount forever. With $r = 2$ the pieces get bigger. In both cases the totals grow without end, and there is no sum.

**Callout (warn):** Infinitely many terms does not mean an infinite total, and shrinking terms alone are not a guarantee either. For a GP, check $-1 < r < 1$ first.

**Changes:** `− panel` · `+ toggle with three running-total charts`

**Metrics:** n = 8 · total = (depends on case) · gap = —

**Interaction:** `toggle`: r = ½ / r = 1 / r = 2; the chart and the total update.

### Step 8 · A surprise · technique

**Title:** $0.333\ldots$ is exactly $\tfrac13$

**Scene:** `panel`: "$0.333\ldots = \tfrac{3}{10} + \tfrac{3}{100} + \tfrac{3}{1000} + \dots$", "a = $\tfrac{3}{10}$, r = $\tfrac{1}{10}$", "$S_\infty = \dfrac{3/10}{9/10} = \tfrac{3}{9} = \tfrac13$". A `numberLine` 0–1 with a zoom showing 0.3, 0.33, 0.333 closing in on ⅓.

**Body:**

A decimal that repeats forever is an infinite series. $0.333\ldots$ means $\tfrac{3}{10} + \tfrac{3}{100} + \tfrac{3}{1000} + \dots$, a GP with $a = \tfrac{3}{10}$ and $r = \tfrac{1}{10}$.

Its sum is $\dfrac{3/10}{9/10} = $ <b>$\tfrac13$</b>. In the same way, $0.999\ldots = \dfrac{9/10}{9/10} = 1$ exactly.

**Changes:** `− toggle charts` · `+ panel` · `+ zooming number line`

**Metrics:** n = ∞ · total = ⅓ · gap = 0

**Interaction:** `input`: "Find ¼ + 1/16 + 1/64 + … as a fraction." Answer ⅓ (accept 0.333 ± 0.001).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The square almost fully shaded with its shrinking pieces, `text` "½ + ¼ + ⅛ + … = 1" and "$S_\infty = \dfrac{a}{1 - r}$, $-1 < r < 1$".

**Body:**

- An infinite series can have a <b>finite sum</b>: the number its running totals get as close as you like to.
- For a GP with $-1 < r < 1$, $r^n$ shrinks to 0, so $S_\infty = \dfrac{a}{1 - r}$.
- If $r \ge 1$ or $r \le -1$, the totals never settle and there is no sum.

**Callout (next):** Next, a new topic: counting. How many outfits, PINs or line-ups are possible, without listing them all?

**Changes:** `− panel` · `− number line` · `~ square back to centre`

**Metrics:** n = ∞ · total = 1 · gap = 0

## Recap

- Running totals of ½ + ¼ + ⅛ + … are $1 - (\tfrac12)^n$, which close in on 1.
- The sum of an infinite series is the value its running totals approach.
- For $-1 < r < 1$: $S_\infty = \dfrac{a}{1 - r}$.
- For $r \ge 1$ or $r \le -1$ there is no finite sum.
- Repeating decimals are infinite GPs: $0.333\ldots = \tfrac13$, $0.999\ldots = 1$.

## Practice

1. Find $\tfrac14 + \tfrac1{16} + \tfrac1{64} + \dots$ — **Answer:** $\tfrac13$ — _Why:_ $a = \tfrac14$, $r = \tfrac14$: $\dfrac{1/4}{3/4} = \tfrac13$.
2. Find $6 + 3 + 1.5 + 0.75 + \dots$ — **Answer:** 12 — _Why:_ $a = 6$, $r = \tfrac12$: $\dfrac{6}{1/2} = 12$.
3. Does $1 + 2 + 4 + 8 + \dots$ have a finite sum? — **Answer:** No — _Why:_ $r = 2$ is not between −1 and 1, so the totals grow forever.
4. Write $0.777\ldots$ as a fraction. — **Answer:** $\tfrac79$ — _Why:_ $a = \tfrac{7}{10}$, $r = \tfrac{1}{10}$: $\dfrac{7/10}{9/10} = \tfrac79$.
5. A ball is dropped from 2 m. Each bounce rises to half the height it fell from. If it keeps bouncing like this forever, how far does it travel in total, up and down? — **Answer:** 6 m — _Why:_ 2 m down, then up-and-down pairs $2(1 + 0.5 + 0.25 + \dots) = 2 \times 2 = 4$ m; total $2 + 4 = 6$ m.

## Visuals needed

- `grid` 1 × 1 as a unit square, with a recursive halving fill: piece k is half the remaining rectangle, alternating vertical/horizontal cuts, each with its own tint and label.
- `numberLine` with auto-zoom near a target value (1, or ⅓).
- `chart` (bar) for running totals and for $r^n$.
- `slider` on n (1–30) driving pieces and metrics.
- `toggle` between three running-total charts.
- `panel`: up to 4 lines.

## Next up

`counting-principle`: a new strand, counting choices without listing them, by multiplying.
