---
id: exponential-and-log-graphs
module: 05-functions-and-graphs
title: Exponential growth and log graphs
summary: Doubling starts slowly and then beats any steady climb; reflect its curve in y = x and you get the log graph.
level: intermediate
minutes: 10
requires: [other-graph-shapes, laws-of-logarithms, composite-and-inverse-functions]
curricula:
  [
    CBSE 11,
    ISC 11,
    IGCSE Additional Mathematics,
    IB DP AA SL 2.9,
    Common Core HSF-LE.A.1,
    Common Core HSF-IF.C.7e
  ]
---

# Exponential growth and log graphs

## Why this matters

Bacteria double every hour. A medicine in your blood halves every few hours. Both follow a rule where x sits in the power, like $y = 2^x$. These curves start slowly and then shoot past any steady climb. Reflect one in the line $y = x$ and you get the log graph, the curve that answers "how many doublings?".

## Goals

1. Plot $y = a^x$ and tell growth ($a > 1$) from decay ($0 < a < 1$) (ticks at step 7)
2. Explain why every $y = a^x$ passes through (0, 1) and never touches the x-axis (ticks at step 5)
3. Compare exponential growth with linear growth (ticks at step 3)
4. Draw $y = \log_a x$ as the reflection of $y = a^x$ in $y = x$, with key points (1, 0) and (a, 1), and explain why $\log_a 0$ and logs of negatives are undefined (ticks at step 9)

## Misconceptions this lesson fixes

- **"Adding a lot each time beats doubling"** → it wins at first, but doubling always overtakes (step 3).
- **"If it keeps halving, it eventually reaches 0"** → half of a positive amount is still positive, so the curve never touches the x-axis (step 5).
- **"$\log_2 0 = 0$"** → no power of 2 makes 0, so $\log_2 0$ has no value at all (step 9).

## Metrics (HUD)

| key | label  | meaning                         |
| --- | ------ | ------------------------------- |
| a   | Base   | the number multiplied each step |
| x   | Input  | the current x (hours, or steps) |
| y   | Output | the current y                   |

## Storyboard

### Step 1 · The question · problem

**Title:** Which dish has more bacteria after 5 hours?

**Scene:** Two dishes side by side, each holding one `counter` (labelled "1 thousand bacteria"). Dish A has the tag "+ 2 thousand every hour". Dish B has the tag "× 2 every hour". A `table` id `t` below: columns "hour", "dish A", "dish B"; rows 0 to 5; row 0 reads 1, 1; the other cells show "?", tone `unknown`.

**Body:**

Two dishes each start with 1 thousand bacteria. In dish A, 2 thousand more appear every hour. In dish B, the bacteria <b>double</b> every hour.

After 5 hours, which dish has more? Make a guess before you count.

**Changes:** `+ two dishes` · `+ growth tags` · `+ table with ?`

**Metrics:** a = 2 · x = ? · y = ?

### Step 2 · Doubling · explore

**Title:** Multiply by 2, again and again

**Scene:** The dish B column fills row by row: 1, 2, 4, 8, 16, 32. `axes` id `ax` appear on the right, x "hours" from 0 to 6, y "thousands" from 0 to 35. Each row becomes a `point`: (0, 1), (1, 2), (2, 4), (3, 8), (4, 16), (5, 32).

**Body:**

Dish B doubles each hour: 1, 2, 4, 8, 16, 32. After x hours there are $2^x$ thousand, because x hours means x doublings. At 0 hours there are $2^0 = 1$ thousand.

A rule where x is the <b>power</b>, like $y = 2^x$, is called an <b>exponential</b> function. The number being multiplied, here 2, is its <b>base</b>.

**Changes:** `+ dish B values` · `+ axes` · `+ six points`

**Metrics:** a = 2 · x = 5 · y = 32

### Step 3 · Adding against doubling · predict

**Title:** Which dish wins after 5 hours?

**Scene:** Before the reveal, the dish A column is still "?". After the reveal it fills: 1, 3, 5, 7, 9, 11, and its points sit on a straight `plot` y = 2x + 1. The doubling points are joined by a curve. The gaps are labelled: at 2 hours "A ahead: 5 > 4"; at 3 hours "B ahead: 8 > 7"; at 5 hours "32 vs 11".

**Body:**

Dish A adds 2 thousand each hour: $y = 2x + 1$, a straight line. Predict which dish has more after 5 hours.

At first, A is ahead. But B's steps keep growing (+1, +2, +4, +8, +16) while A's stay at +2. B passes A between hours 2 and 3. At 5 hours it is <b>32 thousand against 11</b>.

**Callout (warn):** Don't judge growth by the first few steps. Adding the same amount gives a straight line. Multiplying by the same amount always overtakes it in the end.

**Changes:** `+ dish A values and line` · `+ gap labels`

**Metrics:** a = 2 · x = 5 · y = 32

**Interaction:** `predict`: "After 5 hours, which dish has more?" Choices: "Dish A, adding 2 thousand" (hint: "Check hour 5 in both columns. What is 2 × 16?"), "Dish B, doubling" (correct), "They are equal" (hint: "Fill in the table: does A reach 32?").

### Step 4 · Back in time · explore

**Title:** Going left: halving

**Scene:** The line for dish A and the table fade. Axes rescale: x from −4 to 4, y from −1 to 17. New points appear left of the y-axis: (−1, 0.5), (−2, 0.25), (−3, 0.125). Then a point (0.5, 1.41) appears between (0, 1) and (1, 2), and a smooth `plot` y = 2^x joins all the points.

**Body:**

One hour <b>before</b> the start, there were half as many: $2^{-1} = \frac{1}{2}$ thousand. Each hour further back halves again: $\frac{1}{4}$, then $\frac{1}{8}$.

In-between inputs have outputs too. By the add-the-powers law, $2^{0.5} × 2^{0.5} = 2^1 = 2$. So $2^{0.5}$ is the number that times itself makes 2, about 1.41. Every input has an output, so the points join into one <b>smooth curve</b>.

**Changes:** `− dish A line` · `~ axes rescale` · `+ points for negative x and x = 0.5` · `+ smooth curve`

**Metrics:** a = 2 · x = −1 · y = 0.5

### Step 5 · Never zero · prove

**Title:** Why the curve passes (0, 1) and never touches the x-axis

**Scene:** The point (0, 1) is ringed. A dashed overlay along the x-axis is labelled "asymptote". A point slides left along the curve: x = −5 gives 0.03125, x = −10 gives about 0.001. `panel`:

1. "$a^0 = a^n ÷ a^n = 1$, for any base a"
2. "going left 1 step: divide by a"
3. "a positive number ÷ a positive number is positive"
4. "so $a^x$ is never 0 and never negative"

**Body:**

Every exponential curve passes through <b>(0, 1)</b>. Dividing any power by itself gives 1, and the subtract-the-powers law says it is $a^0$. So $a^0 = 1$ for every base.

Moving left divides by the base each step. Half of a positive amount is still positive. However far you go, $2^x$ gets <b>closer to 0 but never reaches it</b>. The x-axis is an asymptote, a line the curve approaches but never touches.

**Changes:** `+ ring on (0, 1)` · `+ asymptote overlay` · `+ proof panel`

**Metrics:** a = 2 · x = −10 · y ≈ 0.001

**Interaction:** `slider`: x from −10 to 4; a point moves along the curve (an inset zooms in near the x-axis when the point is off to the left), and the metrics x and y update, y never showing 0.

### Step 6 · Halving · explore

**Title:** A medicine that halves every hour

**Scene:** A `bar` id `dose` (one whole strip, "1 full dose") beside the axes. Each hour the shaded part halves: 1, ½, ¼, ⅛. Matching points (0, 1), (1, 0.5), (2, 0.25), (3, 0.125) appear, then a falling smooth `plot` y = (½)^x. A faint ghost of y = 2^x stays for comparison.

**Body:**

A medicine leaves the blood so that half of what is left goes every hour. After x hours, the fraction left is $y = \left(\frac{1}{2}\right)^x$: 1, ½, ¼, ⅛, …

This curve <b>falls</b>. A base between 0 and 1 gives <b>exponential decay</b>; a base above 1 gives <b>exponential growth</b>. Since $\left(\frac{1}{2}\right)^x = 2^{-x}$, this is $y = 2^x$ flipped over the y-axis.

**Changes:** `+ halving bar` · `+ decay curve` · `~ y = 2^x becomes a ghost`

**Metrics:** a = ½ · x = 3 · y = ⅛

### Step 7 · Any base · explore

**Title:** Slide the base a

**Scene:** The bar fades. One `plot` y = a^x with a slider for a from 0.2 to 5 (step 0.1). Two points are marked on the curve: (0, 1), which never moves, and (1, a), which moves with the slider. The label reads "growth", "decay" or "flat (a = 1)".

**Body:**

Slide a. Bigger than 1: the curve <b>rises</b>, and faster for bigger a. Between 0 and 1: it <b>falls</b>. At exactly a = 1 it is the flat line y = 1, since 1 times itself is always 1, so a = 1 is not counted as exponential.

Two things never change: every curve passes through <b>(0, 1)</b>, and at x = 1 the height is the base, because $a^1 = a$.

**Changes:** `− bar` · `+ slider a` · `+ points (0, 1) and (1, a)`

**Metrics:** a = 3 · x = 1 · y = 3

**Interaction:** `slider`: a from 0.2 to 5; the curve, the point (1, a), the label and the metrics update live.

### Step 8 · The mirror · derive

**Title:** Undoing 2^x gives the log graph

**Scene:** Axes become square with equal scale: x and y from −4 to 10. `plot` y = 2^x. A dashed `line` y = x. A `table` with two columns swaps: (−1, 0.5) → (0.5, −1), (0, 1) → (1, 0), (1, 2) → (2, 1), (3, 8) → (8, 3). The swapped points appear and a new smooth `plot` y = log₂ x is drawn through them, tone `result`. Dotted `segment`s join each point to its mirror image across y = x.

**Body:**

$y = 2^x$ sends 3 to 8. The machine that undoes it sends 8 back to 3. That is the question "2 to what power makes 8?", which is $\log_2 8 = 3$. So the inverse of $y = 2^x$ is <b>$y = \log_2 x$</b>.

An inverse swaps every input with its output, and swapping x and y reflects a point in the line $y = x$. So the log graph is the exponential graph <b>mirrored in y = x</b>.

**Changes:** `− slider` · `~ axes square` · `+ mirror line y = x` · `+ swapped points and log curve`

**Metrics:** a = 2 · x = 8 · y = 3

**Interaction:** `drag`: a point slides along y = 2^x; its mirror image moves along y = log₂ x, joined by a dotted segment across y = x.

### Step 9 · Where the log lives · insight

**Title:** Key points, and no logs of 0 or negatives

**Scene:** The y = 2^x curve dims. On y = log₂ x, the points (1, 0) and (2, 1) are ringed. A dashed overlay on the y-axis is labelled "asymptote". The region x ≤ 0 is shaded grey with the label "no graph here". A crossed-out card: "log₂ 0 = 0 ✗"; its base follows the slider (log_a 0 = 0 ✗).

**Body:**

Two points sit on every log graph. <b>(1, 0)</b>, because $a^0 = 1$. And <b>(a, 1)</b>, because $a^1 = a$. They are the mirror images of (0, 1) and (1, a).

Can you find $\log_2 0$ or $\log_2(−4)$? You would need a power of 2 that equals 0 or −4. But $2^x$ is always positive. So there is no answer: <b>logs only take positive inputs</b>, and the graph never touches the y-axis.

**Callout (warn):** $\log_2 0$ is not 0. It has no value, because no power of 2 makes 0. The number whose log is 0 is 1.

**Changes:** `+ key points ringed` · `+ y-axis asymptote` · `+ shaded "no graph" region` · `+ crossed-out card`

**Metrics:** a = 2 · x = 1 · y = 0

**Interaction:** `slider`: a from 1.5 to 5; both curves redraw as mirror images; (1, 0) stays fixed and (a, 1) moves.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Square axes with y = 2^x, y = (½)^x as a ghost, y = log₂ x, the mirror line y = x, and the key points (0, 1), (1, 2), (1, 0), (2, 1).

**Body:**

- $y = a^x$ is <b>exponential</b>: growth if $a > 1$, decay if $0 < a < 1$.
- Every $y = a^x$ passes through (0, 1) and (1, a). It is always positive, and the x-axis is its asymptote.
- Multiplying each step always overtakes adding each step.
- $y = \log_a x$ is the inverse: the same curve reflected in $y = x$, through (1, 0) and (a, 1).
- Logs only take positive inputs; $\log_a 0$ and logs of negatives have no value.

**Callout (next):** Next: doubling one step at a time is also a sequence, 1, 2, 4, 8, …, called a geometric progression.

**Changes:** `+ summary picture`

**Metrics:** a = 2 · x = — · y = —

## Recap

- $y = a^x$: through $(0, 1)$ and $(1, a)$; growth for $a > 1$, decay for $0 < a < 1$; always above the x-axis.
- Exponential growth beats any linear growth in the end.
- $\left(\frac{1}{a}\right)^x = a^{-x}$: decay is growth reflected in the y-axis.
- $y = \log_a x$ is the reflection of $y = a^x$ in $y = x$; it passes through $(1, 0)$ and $(a, 1)$.
- $\log_a x$ exists only for $x > 0$; the y-axis is its asymptote.

## Practice

1. Find $y = 3^x$ at $x = 0$, $x = 2$ and $x = −1$. — **Answer:** 1, 9 and $\tfrac{1}{3}$ — _Why:_ $3^0 = 1$, $3 × 3 = 9$, and $3^{-1} = \tfrac{1}{3}$.
2. Is $y = \left(\tfrac{1}{4}\right)^x$ growth or decay? Where does it cross the y-axis, and what is y at $x = 2$? — **Answer:** decay; $(0, 1)$; $\tfrac{1}{16}$ — _Why:_ the base is between 0 and 1; any base to the power 0 is 1; $\tfrac14 × \tfrac14 = \tfrac{1}{16}$.
3. Where does $y = \log_5 x$ cross the x-axis, and where does it reach $y = 1$? Why is there no point at $x = 0$? — **Answer:** $(1, 0)$ and $(5, 1)$; no power of 5 equals 0 — _Why:_ $5^0 = 1$ and $5^1 = 5$; $5^x$ is always positive.
4. The point $(3, 8)$ is on $y = 2^x$. Which point must be on $y = \log_2 x$? — **Answer:** $(8, 3)$ — _Why:_ the inverse swaps x and y; check: $2^3 = 8$, so $\log_2 8 = 3$.
5. Dish C starts with 1 thousand bacteria and gains 10 thousand every hour. Dish D starts with 1 thousand and doubles every hour. After how many whole hours does dish D first have more? — **Answer:** 6 hours — _Why:_ at 5 hours C has 51 and D has 32; at 6 hours C has 61 and D has 64.

## Visuals needed

- `counter`: bacteria dishes (one counter per thousand is enough for step 1); growth tags as `text`.
- `table`: two growth columns filled row by row; a two-column table whose columns swap (step 8).
- `axes`: 0..6 by 0..35; then −4..4 by −1..17; then a square −4..10 by −4..10 with **equal scale** (needed for the reflection in y = x).
- `plot`: $y = a^x$ bound to a base slider (0.2 to 5), $y = \log_a x$ (only for x > 0), $y = 2x + 1$; ghost mode.
- Dashed asymptote overlays on the x-axis and on the y-axis; a shaded "no graph" region for x ≤ 0.
- `bar`: one strip whose shaded part halves each step (medicine dose).
- `line` y = x (dashed) with dotted mirror `segment`s between a point and its image; draggable point with a linked mirror point.
- `panel`; crossed-out card.

## Next up

`geometric-progressions`: looks at doubling and halving one step at a time, as the sequence 1, 2, 4, 8, … and its sum.
