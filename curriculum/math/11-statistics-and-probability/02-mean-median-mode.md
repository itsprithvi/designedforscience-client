---
id: mean-median-mode
module: 11-statistics-and-probability
title: 'Averages: balance point, middle, most common'
summary: Three different ways to find a "typical" number, and why they can disagree.
level: advanced
minutes: 9
requires: [data-and-charts]
curricula:
  [
    CBSE 7 Data Handling,
    ICSE 7,
    IGCSE 0580 (averages),
    GCSE KS3,
    IB MYP 1–3,
    Common Core 6.SP.A.3,
    6.SP.B.5c
  ]
---

# Averages: balance point, middle, most common

## Why this matters

Riya played 5 cricket innings. Her coach asks, "What does Riya usually score?" One number has to describe five different numbers. There are three good ways to choose it, and picking the wrong one can mislead everyone.

## Goals

1. Find the mean by levelling stacks into equal shares (ticks at step 3)
2. See the mean as the balance point of the data (ticks at step 4)
3. Find the median by sorting and taking the middle (ticks at step 5)
4. Find the mode as the most common value (ticks at step 6)
5. Know when the mean is not the best average (ticks at step 7)

## Misconceptions this lesson fixes

- **The mean is always the best average** → one huge score drags the mean far from what is typical, while the median barely moves (step 7).
- **The median is the middle number in the list as written** → the list must be sorted first; the unsorted middle (5) is wrong, the sorted middle is 3 (step 5).
- **With an even number of values there is no median** → take halfway between the two middle values (step 8).

## Metrics (HUD)

| key    | label  | meaning                       |
| ------ | ------ | ----------------------------- |
| mean   | Mean   | total shared out equally      |
| median | Median | middle value once sorted      |
| mode   | Mode   | value that appears most often |

## Storyboard

### Step 1 · Riya's scores · problem

**Title:** What does Riya usually score?

**Scene:** Five stacks of unit `block`s standing in a row on a baseline, in this order left to right: 12, 3, 5, 2, 3 blocks tall. Under each stack a `text` label: "Innings 1: 12", "Innings 2: 3", "Innings 3: 5", "Innings 4: 2", "Innings 5: 3". `text` q at top: "Riya's typical score = ?" tone `unknown`.

**Body:**

Riya scored 12, 3, 5, 2 and 3 runs in her five innings. Each block here is one run.

Her coach wants <b>one number</b> that sums up how many runs she usually scores. Which number should it be?

**Changes:** `+ 5 stacks of blocks: 12, 3, 5, 2, 3`

**Metrics:** mean = ? · median = ? · mode = ?

### Step 2 · Level them · explore

**Title:** Make all the stacks the same height

**Scene:** Blocks move one at a time from the 12-stack to the shorter stacks: 2 blocks to innings 2 (3 → 5), 3 blocks to innings 4 (2 → 5), 2 blocks to innings 5 (3 → 5). The 12-stack shrinks to 5. Innings 3 (already 5) does not change. A dashed horizontal `line` appears across the tops at height 5.

**Body:**

Imagine Riya could share her runs out fairly, so every innings got the same amount. Move blocks from tall stacks to short stacks until all are level.

Every stack ends up <b>5 blocks tall</b>. No blocks were added or lost, only moved.

**Changes:** `~ 7 blocks move from the 12-stack to the short stacks; all stacks now 5` · `+ dashed level line at 5`

**Metrics:** mean = ? · median = ? · mode = ?

**Interaction:** `drag`: the learner drags blocks between stacks; the level line appears when all stacks are equal.

### Step 3 · Add then share · derive

**Title:** Why the mean is "add up, then divide"

**Scene:** Stacks stay level at 5. A `panel` on the right with lines revealed one per tap: "Total runs: $12 + 3 + 5 + 2 + 3 = 25$" · "Number of innings: 5" · "Fair share: $25 ÷ 5 = 5$" · "Mean $= \dfrac{\text{total}}{\text{how many}}$".

**Body:**

Levelling never changes the <b>total</b>: there are 25 blocks before and after. Sharing 25 blocks equally between 5 stacks is division: $25 ÷ 5 = 5$.

So you never have to move blocks. Add up all the values, then divide by how many values there are. This fair-share number is called the <b>mean</b>.

**Callout (concept):** Mean $= \dfrac{\text{sum of all values}}{\text{number of values}}$. Many people say "average" when they mean the mean.

**Changes:** `+ worked panel: total 25, count 5, 25 ÷ 5 = 5`

**Metrics:** mean = 5 · median = ? · mode = ?

### Step 4 · Balance point · insight

**Title:** The mean is where the data balances

**Scene:** Stacks fade. A `numberLine` from 0 to 12 sits on a `fulcrum` (triangle pivot). Five `dot`s (equal weights) at 2, 3, 3 (stacked), 5, 12. The fulcrum starts under 8 and the line tilts left; it slides to 5 and the line becomes level. `segment`s show distances from 5: 3 (from 2), 2 and 2 (from each 3) on the left; 0 (the 5) and 7 (from 12) on the right. `text`: "Left: $3 + 2 + 2 = 7$" and "Right: $7$".

**Body:**

Put each score as an equal weight on a number line, like children on a see-saw. Where must the pivot go so the line stays level?

At <b>5</b>, the mean. The distances on the left add to $3 + 2 + 2 = 7$. The distance on the right is $12 − 5 = 7$. They balance exactly.

**Callout (insight):** This always works: the distances below the mean add up to the same amount as the distances above it. That is why the mean is the <b>balance point</b>.

**Changes:** `− stacks and panel` · `+ number line on a pivot with 5 weights; pivot slides to 5`

**Metrics:** mean = 5 · median = ? · mode = ?

**Interaction:** `drag`: the learner drags the pivot; the line tilts toward the heavier side until the pivot reaches 5.

### Step 5 · The middle · technique

**Title:** The median: sort, then take the middle

**Scene:** Number line stays without the pivot. Above it, a row of five `counter` cards in the original order 12, 3, 5, 2, 3. A red cross briefly marks the middle card "5" with the label "not sorted!". Then the cards slide into order 2, 3, 3, 5, 12. The middle card (3rd of 5) glows; label "Median = 3". One card is crossed off from each end in turn: 2 and 12, then 3 and 5, leaving 3.

**Body:**

Another way to find a typical value: line the scores up from smallest to largest and take the one in the <b>middle</b>. That value is the <b>median</b>.

Sorted, Riya's scores are 2, 3, 3, 5, 12. Cross off one from each end until one is left: the median is <b>3</b>.

**Callout (warn):** Always sort first. In the unsorted list 12, 3, 5, 2, 3, the middle number is 5, which is not the median.

**Changes:** `− pivot` · `+ score cards, sorted; middle card highlighted`

**Metrics:** mean = 5 · median = 3 · mode = ?

### Step 6 · Most common · explore

**Title:** The mode: the value that appears most

**Scene:** The two "3" cards lift slightly and glow; on the number line, the dots at 3 stack two high. `text`: "3 appears twice. Every other score appears once."

**Body:**

The third kind of average is the <b>mode</b>: the value that appears most often. Riya scored 3 twice and every other score once, so the mode is <b>3</b>.

The mode is the only average that works for non-number data too. In a fruit survey, the mode is the most popular fruit.

**Callout (tip):** A set can have no mode (all values different) or more than one mode (a tie).

**Changes:** `~ both "3" cards and dots highlighted`

**Metrics:** mean = 5 · median = 3 · mode = 3

### Step 7 · One huge score · predict

**Title:** What if one score is enormous?

**Scene:** Number line extends to 0–40. Dots at 2, 3, 3, 5 and a fifth dot at 12 that slides out to 40 on reveal. A pivot marker under the mean and a triangle marker labelled "median" under the middle dot. At slider = 40: dots 2, 3, 3, 5, 40; mean marker at 10.6, median marker stays at 3.

**Body:**

In her next season, Riya's best innings is 40 instead of 12. Her other scores stay the same: 2, 3, 3, 5.

Watch the big score grow from 12 to 40, and watch the two markers. The mean is now $\frac{2 + 3 + 3 + 5 + 40}{5} = \frac{53}{5} = 10.6$. The median is still <b>3</b>.

**Callout (warn):** The mean is <b>not</b> always the best average. One extreme value drags the mean towards it, because the mean must balance it. Riya scored 10.6 or more only once, so 10.6 is not "typical". The median ignores how extreme the end values are.

**Changes:** `~ last score slides from 12 to 40` · `+ median marker`

**Metrics:** mean = 10.6 · median = 3 · mode = 3

**Interaction:** `predict` first: "If the 12 becomes 40, what happens?" Choices: "Mean goes up, median stays the same" (correct) · "Both go up" · "Both stay the same". Hints: "Both go up" → "The middle value of 2, 3, 3, 5, 40 is still the third one." · "Both stay the same" → "The total grows by 28, so the fair share must grow." Reveal: the last dot slides from 12 to 40; the mean marker and metric move with it, following $(13 + x) ÷ 5$, and the median marker stays at 3.

### Step 8 · Even count · predict

**Title:** What is the middle of six numbers?

**Scene:** Back to the first season's scores, with a sixth card added: 2, 3, 3, 5, 12 and a new 7. Cards sort to 2, 3, 3, 5, 7, 12. Crossing off from both ends leaves two cards, 3 and 5. A `dot` appears on the number line halfway between 3 and 5, at 4.

**Body:**

Riya plays a sixth innings and scores 7. Sorted, the scores are 2, 3, 3, 5, 7, 12. Cross off from both ends and <b>two</b> values are left in the middle: 3 and 5.

The median is halfway between them: $\frac{3 + 5}{2} = 4$.

**Changes:** `+ sixth card (7)` · `~ cards re-sorted` · `+ median dot at 4`

**Metrics:** mean = 5.33 · median = 4 · mode = 3

**Interaction:** `predict`: "What is the median of 2, 3, 3, 5, 7, 12?" Choices: 4 (correct) · 3 · 5. Hints: 3 → "There are two middle values here, 3 and 5. Go halfway between them." · 5 → "Halfway between 3 and 5 is not 5." On reveal the mean metric shows $32 ÷ 6 ≈ 5.33$.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Three small panels side by side: levelled stacks labelled "Mean: share equally", sorted cards labelled "Median: middle", stacked dots labelled "Mode: most common".

**Body:**

- <b>Mean</b>: add all values, divide by how many. It is the fair share and the balance point.
- <b>Median</b>: sort, then take the middle value (or halfway between the two middle values).
- <b>Mode</b>: the value that appears most often.
- One extreme value pulls the mean but hardly moves the median.

**Callout (next):** Next: two groups can have the same average but behave very differently. You will measure how spread out data is.

**Changes:** `− number line` · `+ three summary panels`

**Metrics:** mean = 5.33 · median = 4 · mode = 3

## Recap

- Mean = sum of values ÷ number of values: levelling into equal shares.
- The mean is the balance point: distances below it total the same as distances above it.
- Median = middle value after sorting; with an even count, halfway between the two middle values.
- Mode = most common value; works for categories too.
- With extreme values, the median often describes "typical" better than the mean.

## Practice

1. Find the mean of 4, 6 and 8. — **Answer:** 6 — _Why:_ $4 + 6 + 8 = 18$ and $18 ÷ 3 = 6$.
2. Find the median of 9, 2, 7, 4, 5. — **Answer:** 5 — _Why:_ sorted 2, 4, 5, 7, 9; the middle value is 5.
3. Find the mode of 3, 7, 3, 8, 7, 3. — **Answer:** 3 — _Why:_ 3 appears three times, 7 twice, 8 once.
4. Find the median of 6, 1, 8, 3. — **Answer:** 4.5 — _Why:_ sorted 1, 3, 6, 8; halfway between 3 and 6 is $\frac{3 + 6}{2} = 4.5$.
5. Five friends get pocket money of ₹100, ₹120, ₹110, ₹130 and ₹1000 a month. Find the mean and the median. Which better describes a typical friend? — **Answer:** mean ₹292, median ₹120; the median — _Why:_ total ₹1460 ÷ 5 = ₹292, which is more than four of the five friends get; sorted, the middle value is ₹120.

## Visuals needed

- `block`: unit blocks stacked in columns, draggable between stacks; stacks animate block by block.
- `numberLine`: 0–12 and 0–40, with stacked dots for repeated values.
- `fulcrum` (**new**): a triangle pivot under a `numberLine`; the line tilts according to the balance of equal weights (dots) about the pivot position, and is level when the pivot is at the mean; props `at`, draggable.
- `dot`: equal-weight data points, stackable.
- `segment`: distance bars from each dot to the pivot, labelled with length.
- `counter`: number cards that can sort themselves and be crossed off from both ends.
- `panel`: worked mean calculation.
- Animated data value (12 → 40) with live mean recomputation.

## Next up

`spread-and-box-plots`: the mean and median tell you the centre; next you measure how far the data spreads out around it.
