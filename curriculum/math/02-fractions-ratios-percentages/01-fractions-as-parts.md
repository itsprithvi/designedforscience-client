---
id: fractions-as-parts
module: 02-fractions-ratios-percentages
title: Fractions as parts of a whole
summary: Cut one thing into equal parts and discover a new kind of number that lives between 0 and 1.
level: beginner
minutes: 9
requires: [division-as-sharing, the-number-line]
curricula: [CBSE 3–6, ICSE 4–6, IGCSE, IB PYP/MYP 1, Common Core 3.NF.1, 3.NF.2, 5.NF.3]
---

# Fractions as parts of a whole

## Why this matters

Four friends share one chocolate bar fairly. Each friend gets less than one bar, but more than nothing. No counting number (0, 1, 2, 3…) fits. This lesson builds the number that does: a fraction.

## Goals

1. A fraction counts **equal** parts of one whole (ticks at step 4)
2. The bottom number says how many equal parts; the top says how many we take (ticks at step 5)
3. More equal parts means each part is smaller (ticks at step 7)
4. A fraction is a number with its own place on the number line (ticks at step 8)

## Misconceptions this lesson fixes

- **"Any 1 of 4 pieces is a quarter"** → pieces must be equal in size; a toggle shows a bar cut into 4 unequal pieces where no piece is a quarter (step 3).
- **"$\frac{1}{5}$ is bigger than $\frac{1}{3}$ because 5 is bigger than 3"** → the same bar shared by more people gives each person less (steps 6–7).
- **"A fraction is only a slice of pizza, not a real number"** → the fraction gets its own point on the number line (step 8).

## Metrics (HUD)

| key   | label       | meaning                                    |
| ----- | ----------- | ------------------------------------------ |
| parts | Equal parts | how many equal parts the whole is cut into |
| taken | Taken       | how many of those parts we are counting    |
| frac  | Fraction    | the fraction written as top/bottom         |

## Storyboard

### Step 1 · The question · problem

**Title:** One bar, four friends. How much each?

**Scene:** `bar` id `choc`, centre-top, wide (about 60% of stage width), 1 part, unshaded, warm brown, label below "1 bar". Four `counter` ids `f1`–`f4` (friend faces) in a row under it. `text` id `q` above: "Each friend gets ?" (tone unknown).

**Body:**

Four friends share one chocolate bar. They want it to be fair: everyone gets exactly the same amount.

Each friend gets less than 1 whole bar, but more than 0. So what number is it? None of 0, 1, 2, 3… fits. We need a new kind of number.

**Changes:** `+ bar` · `+ 4 friends` · `+ question`

**Metrics:** parts = ? · taken = ? · frac = ?

### Step 2 · Cut fairly · explore

**Title:** Cut the whole into equal parts

**Scene:** `choc` animates: 3 cut lines appear, splitting it into 4 parts of exactly the same width. Each part gets a small tag "same size". Friends unchanged.

**Body:**

To share fairly, cut the bar into <b>4 equal parts</b>. Equal means every part is exactly the same size.

Each friend takes one part. You already know this from sharing: 1 bar shared among 4.

**Changes:** `~ choc cut into 4 equal parts`

**Metrics:** parts = 4 · taken = ? · frac = ?

### Step 3 · Equal matters · explore

**Title:** Are these quarters too?

**Scene:** A second `bar` id `bad` appears below `choc`, same total length, cut into 4 **unequal** parts (widths roughly 40%, 30%, 20%, 10%). `choc` and `bad` side by side for comparison.

**Body:**

This bar is also cut into 4 pieces. But the pieces are different sizes.

If you got the smallest piece, would that be fair? No. These pieces are <b>not quarters</b>, even though there are 4 of them.

**Callout (warn):** Counting pieces is not enough. A fraction only works when every part is the same size.

**Changes:** `+ bad (bar with 4 unequal parts)`

**Metrics:** parts = 4 · taken = ? · frac = ?

**Interaction:** `toggle` between "equal cuts" and "unequal cuts". In "unequal", `choc` copies the unequal cuts and the tag "not quarters" appears; in "equal", the tag "quarters" appears.

### Step 4 · Name it · explore

**Title:** One of four equal parts: one quarter

**Scene:** `bad` removed. In `choc`, the first part is shaded. `text` id `frac` to the right of the bar shows a large stacked fraction $\frac{1}{4}$, with arrows: the 4 points to the cut lines, the 1 points to the shaded part.

**Body:**

One part out of 4 equal parts is written $\frac{1}{4}$ and read "one quarter" or "one fourth". This is a <b>fraction</b>: a number that counts equal parts of a whole.

The bottom number is the <b>denominator</b>. It says how many equal parts the whole is cut into. The top number is the <b>numerator</b>. It says how many of those parts we count.

**Callout (concept):** Denominator = how many equal parts in one whole. Numerator = how many parts we take.

**Changes:** `− bad` · `+ shaded part 1` · `+ fraction label 1/4`

**Metrics:** parts = 4 · taken = 1 · frac = 1/4

### Step 5 · Take more · explore

**Title:** Three quarters, four quarters

**Scene:** `choc` now has parts 1–3 shaded. `frac` shows $\frac{3}{4}$. A slider under the bar is bound to the numerator, 0 to 4.

**Body:**

Shade 3 parts and you have $\frac{3}{4}$: three of the four equal parts.

Drag the slider. At $\frac{4}{4}$, every part is shaded: that is <b>the whole bar</b>, so $\frac{4}{4} = 1$. At $\frac{0}{4}$, nothing is shaded, so $\frac{0}{4} = 0$.

**Changes:** `~ shaded 1 → 3 parts` · `~ label 1/4 → 3/4` · `+ slider`

**Metrics:** parts = 4 · taken = 3 · frac = 3/4

**Interaction:** `slider` bound to `taken`, 0–4. Shading, the `frac` label and the metrics update live. At 4 a badge "= 1 whole" appears; at 0 a badge "= 0".

### Step 6 · Which is more? · predict

**Title:** One third or one fifth?

**Scene:** Slider removed. Two `bar`s of identical length stacked: id `thirds` (3 equal parts, 1 shaded, label "?") and id `fifths` (5 equal parts, 1 shaded, label "?"). Hidden until reveal: labels $\frac{1}{3}$ and $\frac{1}{5}$.

**Body:**

Here is the same size bar shared two ways. One is shared by 3 friends, the other by 5 friends.

Which is bigger: $\frac{1}{3}$ or $\frac{1}{5}$? Choose before you look closely.

**Changes:** `− choc` · `+ thirds bar` · `+ fifths bar`

**Metrics:** parts = ? · taken = 1 · frac = ?

**Interaction:** `predict`: "Which is bigger?" Choices: **$\frac{1}{3}$** (correct) · $\frac{1}{5}$ — hint: "5 is bigger than 3, but look at the size of each piece. More people sharing means less for each." · "They are the same" — hint: "Both are 1 piece, but are the pieces the same size?" Reveal: labels appear and the shaded pieces are outlined so the lengths can be compared.

### Step 7 · Why smaller · derive

**Title:** More parts means smaller parts

**Scene:** A fraction wall: five `bar`s of identical length stacked under each other, cut into 2, 3, 4, 5 and 6 equal parts. In each, one part is shaded and labelled $\frac{1}{2}$, $\frac{1}{3}$, $\frac{1}{4}$, $\frac{1}{5}$, $\frac{1}{6}$. A dashed vertical line from the right edge of each shaded part shows the pieces getting shorter going down.

**Body:**

The whole is always the same bar. When you cut it into more equal parts, each part must be smaller, because the same amount is shared out among more parts.

So <b>the bigger the denominator, the smaller each part</b>. $\frac{1}{3}$ is bigger than $\frac{1}{5}$, even though 3 is smaller than 5.

**Callout (warn):** A fraction's size is not the size of its numbers. $\frac{1}{6}$ has a bigger number on the bottom, but it is the smallest piece here.

**Changes:** `~ two bars → fraction wall of five bars`

**Metrics:** parts = 2…6 · taken = 1 · frac = 1/2 … 1/6

### Step 8 · A place to live · insight

**Title:** A fraction is a point on the number line

**Scene:** Fraction wall removed. `bar` id `choc` returns (4 equal parts, 3 shaded). Under it, a `numberLine` id `line` from 0 to 1, same length as the bar, with ticks at every quarter labelled $\frac{1}{4}$, $\frac{2}{4}$, $\frac{3}{4}$, and 0 and 1 at the ends. A `dot` id `p` at $\frac{3}{4}$, tone result. A dashed guide from the end of the shaded part down to `p`.

**Body:**

You already know the <b>number line</b>: every number has its own place on it. Look at the gap between 0 and 1. Cut that gap into 4 equal gaps.

Walk 3 of those gaps from 0. You stop at $\frac{3}{4}$. So $\frac{3}{4}$ is not only a piece of chocolate: it is a <b>number</b> with its own place, between 0 and 1.

**Callout (concept):** Every fraction is a point on the number line. $\frac{3}{4}$ is 3 equal steps of size $\frac{1}{4}$ from 0.

**Changes:** `+ numberLine 0 to 1 cut into quarters` · `+ dot at 3/4`

**Metrics:** parts = 4 · taken = 3 · frac = 3/4

### Step 9 · Sharing again · insight

**Title:** A fraction is a division

**Scene:** Number line removed. Three `bar`s ids `b1`, `b2`, `b3` in a row, each cut into 4 equal parts. Four friend `counter`s `f1`–`f4` underneath. Each bar's 4 parts are coloured to match the 4 friends (friend 1 gets part 1 of every bar, and so on). `panel` id `calc`: line 1 "3 bars shared among 4", line 2 "each gets 3 quarters", line 3 "$3 \div 4 = \frac{3}{4}$".

**Body:**

Now share <b>3</b> bars among 4 friends. Cut every bar into quarters. Each friend gets one quarter from each bar: 3 quarters, which is $\frac{3}{4}$ of a bar.

So $3 \div 4 = \frac{3}{4}$. The line in a fraction means "shared equally among", that is, <b>divided by</b>.

**Callout (insight):** $\frac{\text{top}}{\text{bottom}}$ = top ÷ bottom. A fraction is the answer to a sharing problem.

**Changes:** `− numberLine, dot and choc` · `+ 3 bars` · `+ panel`

**Metrics:** parts = 4 · taken = 3 · frac = 3/4

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** `bar` (4 equal parts, 3 shaded) above `numberLine` 0 to 1 with `dot` at $\frac{3}{4}$, and `text` "$\frac{3}{4} = 3 \div 4$".

**Body:**

- A fraction counts <b>equal</b> parts of one whole.
- Denominator (bottom) = how many equal parts. Numerator (top) = how many we take.
- $\frac{4}{4} = 1$ whole, and $\frac{0}{4} = 0$.
- More equal parts means smaller parts: $\frac{1}{5} < \frac{1}{3}$.
- A fraction is a number: it has its own point on the number line.
- $\frac{3}{4}$ also means $3 \div 4$.

**Callout (next):** Next: how to find $\frac{3}{4}$ of 20 sweets, not only of one bar.

**Metrics:** parts = 4 · taken = 3 · frac = 3/4

## Recap

- A fraction counts equal parts of one whole.
- Denominator = number of equal parts; numerator = number of parts taken.
- The bigger the denominator, the smaller each part.
- Every fraction is a point on the number line.
- $\frac{a}{b}$ means $a \div b$.

## Practice

1. A pizza is cut into 8 equal slices. You eat 3. What fraction of the pizza did you eat? — **Answer:** $\frac{3}{8}$ — _Why:_ 8 equal parts in the whole, 3 taken.
2. A bar has 5 equal parts and 2 are shaded. What fraction is **not** shaded? — **Answer:** $\frac{3}{5}$ — _Why:_ $5 - 2 = 3$ parts are unshaded out of 5.
3. Which is bigger: $\frac{1}{6}$ or $\frac{1}{4}$? — **Answer:** $\frac{1}{4}$ — _Why:_ the whole is cut into fewer parts, so each part is bigger.
4. The gap from 0 to 1 on a number line is cut into 5 equal gaps. Which fraction is at the end of the 2nd gap? — **Answer:** $\frac{2}{5}$ — _Why:_ 2 steps of size $\frac{1}{5}$ from 0.
5. 2 cakes are shared equally among 3 friends. How much cake does each friend get? — **Answer:** $\frac{2}{3}$ of a cake — _Why:_ cut each cake into thirds; each friend gets one third from each cake, so $2 \div 3 = \frac{2}{3}$.

## Visuals needed

- `bar`: split into n equal parts **or** custom unequal widths (for step 3); per-part shading and colour; per-part tags; label below; animated cut lines.
- `numberLine`: 0 to 1 with fractional ticks and fractional labels ($\frac{1}{4}$ etc., rendered with KaTeX).
- `dot`, `text`, `panel`, `counter` (friend faces): as standard.
- Fraction wall: built from stacked `bar`s with shared left/right edges; dashed guide lines between bars (a `segment` style "guide").

## Next up

`fraction-of-a-quantity`: the whole does not have to be one object; next you find $\frac{3}{4}$ of a group of 20.
