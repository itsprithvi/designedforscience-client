---
id: geometric-progressions
module: 09-sequences-vectors-matrices
title: Geometric progressions
summary: Double ₹1 every day for 10 days, then add it all up with one shift-and-subtract trick.
level: advanced
minutes: 9
requires: [sequences-and-patterns, exponents, solving-linear-equations]
curricula: [CBSE 11, ICSE 10, IGCSE 0606, IB DP AA SL 1.3, Common Core HSF-BF.A.2 / HSA-SSE.B.4]
---

# Geometric progressions

## Why this matters

Some things grow by multiplying: savings with interest, a video shared and reshared, cells splitting in two. These patterns start slowly and then explode. This lesson shows how to find any term and how to add them all, with one neat trick.

## Goals

1. Recognise a geometric progression, its first term $a$ and common ratio $r$ (ticks at step 2)
2. Find any term with $ar^{n-1}$ (ticks at step 3)
3. Add the terms by shifting and subtracting: $S_n = \dfrac{a(r^n - 1)}{r - 1}$ (ticks at step 7)

## Misconceptions this lesson fixes

- **"$ar^{n-1}$ means $(ar)^{n-1}$"** → only $r$ is repeated; $a$ is the starting amount and is used once (step 8).
- **"Growth by multiplying is like adding the same amount"** → the bars curve upward and soon dwarf an AP (step 2).

## Metrics (HUD)

| key  | label      | meaning                         |
| ---- | ---------- | ------------------------------- |
| a    | First term | the starting amount             |
| r    | Ratio      | what each term is multiplied by |
| term | Term       | the term at position n          |
| sum  | Total      | all the terms so far added up   |

## Storyboard

### Step 1 · The question · problem

**Title:** Double it every day

**Scene:** A `chart` (bar chart) x 60–740, y 60–400. Day labels 1–10 under bars; only bars 1–3 filled (₹1, ₹2, ₹4), others dashed outlines with "?". Scale: bar height = value × 0.6 px so ₹512 fits. `text` top-left "Total after 10 days = ₹?" (tone `unknown`).

**Body:**

A friend offers you ₹1 today, ₹2 tomorrow, ₹4 the day after, <b>doubling</b> every day for 10 days.

How much will you get on day 10? And how much will you get <b>in total</b>?

**Changes:** `+ bar chart with bars 1–3` · `+ question`

**Metrics:** a = ? · r = ? · term = ? · sum = ?

### Step 2 · Name it · explore

**Title:** Multiply by the same number

**Scene:** Bars 1–6 filled: 1, 2, 4, 8, 16, 32. Between neighbouring bar tops, `jump` arcs labelled "× 2". A faint second set of bars (tone `muted`) shows an AP 1, 3, 5, 7, 9, 11 for comparison, which stays low.

**Body:**

Each term is the one before <b>multiplied by 2</b>. A sequence that multiplies by the same number each time is a <b>geometric progression</b> (GP).

The first term is $a$ (here 1). The number you multiply by is the <b>common ratio</b> $r$ (here 2). Compare it with a staircase that adds 2: the GP soon races far above it.

**Callout (concept):** You can find $r$ by dividing any term by the one before: $8 \div 4 = 2$.

**Changes:** `~ bars 4–6 filled` · `+ "× 2" jumps` · `+ faint AP bars`

**Metrics:** a = 1 · r = 2 · term = 32 · sum = ?

### Step 3 · Any term · derive

**Title:** Count the multiplications

**Scene:** `panel` at right: "day 1: 1", "day 2: 1 × 2", "day 3: 1 × 2 × 2 = 1 × 2²", "day 4: 1 × 2 × 2 × 2 = 1 × 2³". Arrows count the "× 2" jumps from bar 1 to bar 4: ①②③. AP bars removed.

**Body:**

Day 4 is 1 multiplied by 2 three times: $1 \times 2^3 = 8$. To reach position $n$ you multiply by $r$ exactly <b>$n - 1$</b> times.

So the $n$th term is <b>$ar^{n-1}$</b>. Day 10 is $1 \times 2^9 = 512$.

**Changes:** `− AP bars` · `+ panel days 1–4` · `+ numbered jumps`

**Metrics:** a = 1 · r = 2 · term = 512 · sum = ?

### Step 4 · Predict · predict

**Title:** All the earlier days, or day 10 alone?

**Scene:** All 10 bars filled (1 … 512). Bars 1–9 tinted tone `given`, bar 10 tinted tone `result`. `text` "1 + 2 + 4 + … + 256 ? 512".

**Body:**

Day 10 alone gives ₹512. Days 1 to 9 together give $1 + 2 + 4 + \dots + 256$.

Which is bigger?

**Changes:** `~ all bars filled` · `+ comparison text`

**Metrics:** a = 1 · r = 2 · term = 512 · sum = ?

**Interaction:** `predict`: "Days 1–9 together, compared with day 10:" Choices: **one rupee less than day 10** (correct), much bigger than day 10, exactly equal. Hints: much bigger → "Add the first few: 1 + 2 = 3, one less than 4. 1 + 2 + 4 = 7, one less than 8. See a pattern?" · exactly equal → "Close! Try 1 + 2 + 4 = 7 and compare with 8." Reveal: bars 1–9 stack into one column of height 511 next to bar 10 (512), a gap of 1 shown.

### Step 5 · Shift and subtract · derive

**Title:** Make the middle disappear

**Scene:** Two rows of number tiles (`text` boxes). Row S: "1 2 4 8 … 256 512". Row 2S directly below, shifted one place to the right: "2 4 8 … 256 512 1024". Matching tiles line up vertically and get crossed out with a stroke one by one. What remains: "1" at the left of row S and "1024" at the right of row 2S. `panel`: "2S − S = 1024 − 1", "S = 1023".

**Body:**

Call the total $S$. Multiply every term by 2 and you get $2S = 2 + 4 + \dots + 512 + 1024$. It is the same list, <b>shifted one place along</b>.

Subtract: almost everything cancels. Only 1024 and 1 are left. So $2S - S = 1024 - 1$, which means <b>$S = 1023$</b>. You get ₹1023 in total.

**Callout (insight):** Multiplying by $r$ slides the list one place. Subtracting removes everything they share.

**Changes:** `− bar chart` · `+ rows S and 2S` · `+ cross-out strokes` · `+ panel`

**Metrics:** a = 1 · r = 2 · term = 512 · sum = 1023

### Step 6 · Any GP · derive

**Title:** The same trick with letters

**Scene:** Rows become symbols. Row S: "$a$, $ar$, $ar^2$, …, $ar^{n-1}$". Row rS shifted right: "$ar$, $ar^2$, …, $ar^{n-1}$, $ar^n$". Matches cross out. `panel`: "$rS - S = ar^n - a$", "$S(r - 1) = a(r^n - 1)$", "$S_n = \dfrac{a(r^n - 1)}{r - 1}$".

**Body:**

Now the GP has $n$ terms. Multiply the whole sum by $r$: every term slides one place. Subtracting leaves $rS - S = ar^n - a$.

On the left, $S$ is in both parts; on the right, $a$ is. Take them out: $S(r - 1) = a(r^n - 1)$. Divide both sides by $r - 1$. We write $S_n$ for the <b>sum of the first $n$ terms</b>:

<b>$S_n = \dfrac{a(r^n - 1)}{r - 1}$</b>. (This needs $r \ne 1$; if $r = 1$, every term is $a$ and the sum is $na$.)

**Changes:** `~ number rows → symbol rows` · `~ panel to general formula`

**Metrics:** a = a · r = r · term = $ar^{n-1}$ · sum = $S_n$

### Step 7 · Try it · technique

**Title:** A GP with ratio 3

**Scene:** Bars 2, 6, 18, 54, 162 (`chart`, 5 bars). `panel`: "a = 2, r = 3, n = 5", "$S_5 = \dfrac{2(3^5 - 1)}{3 - 1} = \dfrac{2 \times 242}{2} = 242$", "check: 2 + 6 + 18 + 54 + 162 = 242 ✓".

**Body:**

Try 2, 6, 18, 54, 162. Here $a = 2$ and $r = 3$, with 5 terms.

$3^5 = 243$, so $S_5 = \dfrac{2 \times 242}{2} = $ <b>242</b>. Adding them by hand gives 242 too.

**Changes:** `− symbol rows` · `+ new bar chart` · `~ panel to example`

**Metrics:** a = 2 · r = 3 · term = 162 · sum = 242

**Interaction:** `input`: "Find 1 + 3 + 9 + 27 + 81 with the formula." Answer 121 (tolerance 0).

### Step 8 · A common trap · insight

**Title:** Only $r$ gets the power

**Scene:** `panel`: "6th term of 3, 6, 12, …", "✓ $3 \times 2^5 = 3 \times 32 = 96$", "✗ $(3 \times 2)^5 = 6^5 = 7776$" (✗ line tone `error`). Bars 3, 6, 12, 24, 48, 96 above confirm 96.

**Body:**

In $ar^{n-1}$, the power belongs to $r$ only. You start with $a$ once, then multiply by $r$ again and again.

For 3, 6, 12, …: the 6th term is $3 \times 2^5 = 96$. Writing $(3 \times 2)^5$ would give 7776, which is far too big.

**Callout (warn):** $ar^{n-1}$ is $a \times (r^{n-1})$, never $(ar)^{n-1}$.

**Changes:** `~ panel to warning example` · `~ bars to 3, 6, 12, 24, 48, 96`

**Metrics:** a = 3 · r = 2 · term = 96 · sum = ?

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The doubling bar chart (1 … 512) with the shifted rows S and 2S under it and `text` "$S_n = \dfrac{a(r^n - 1)}{r - 1}$".

**Body:**

- A <b>geometric progression</b> starts at $a$ and multiplies by the same $r$ each time.
- The $n$th term is $ar^{n-1}$: $n - 1$ multiplications.
- Multiply the sum by $r$, subtract, and the middle cancels: $S_n = \dfrac{a(r^n - 1)}{r - 1}$.

**Callout (next):** Next: what if $r$ is ½? The terms shrink, and adding <b>infinitely many</b> of them can still give a finite answer.

**Changes:** `~ back to doubling chart` · `+ formula text`

**Metrics:** a = 1 · r = 2 · term = 512 · sum = 1023

## Recap

- GP: first term $a$, common ratio $r$ (divide a term by the one before).
- $n$th term: $ar^{n-1}$.
- Shift and subtract: $rS - S = ar^n - a$, so $S_n = \dfrac{a(r^n - 1)}{r - 1}$ for $r \ne 1$.
- For doubling from 1, the total so far is always one less than the next term.

## Practice

1. Write the next term: 5, 15, 45, … — **Answer:** 135 — _Why:_ $r = 15 \div 5 = 3$, and $45 \times 3 = 135$.
2. Find the common ratio of 80, 40, 20, … — **Answer:** $\tfrac{1}{2}$ — _Why:_ $40 \div 80 = \tfrac{1}{2}$.
3. Find the 6th term of 3, 6, 12, … — **Answer:** 96 — _Why:_ $3 \times 2^5 = 3 \times 32 = 96$.
4. Find $1 + 3 + 9 + 27 + 81$ using the formula. — **Answer:** 121 — _Why:_ $\dfrac{1(3^5 - 1)}{3 - 1} = \dfrac{242}{2} = 121$.
5. A fundraiser collects ₹5 on day 1 and doubles the amount each day. What is the total after 8 days? — **Answer:** ₹1275 — _Why:_ $\dfrac{5(2^8 - 1)}{2 - 1} = 5 \times 255 = 1275$.

## Visuals needed

- `chart` (bar): 5–10 bars, value labels, dashed "?" bars; a mode that stacks several bars into one column for comparison.
- `jump`: "× 2" arcs between bar tops.
- New: `tileRow`: a row of equal boxes each holding a math label; two rows can be offset by one box, and matching boxes can be struck out with an animated line. (Could be built from `text` + `segment`, but a reusable entity keeps shift-and-subtract scenes simple.)
- `panel`: up to 3 lines.

## Next up

`infinite-geometric-series`: when the ratio is between −1 and 1, the terms shrink, and even an endless sum settles on one number.
