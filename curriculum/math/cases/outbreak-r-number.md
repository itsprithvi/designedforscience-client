---
id: outbreak-r-number
module: cases
category: health
uses: [geometric-progressions, infinite-geometric-series]
title: 'R: why 2 vs 0.9 changes everything'
summary: One number decides whether an outbreak grows or fades away. A geometric series shows why.
level: advanced
minutes: 6
requires: []
---

# R: why 2 vs 0.9 changes everything

## Why this matters

During an outbreak, the news talks about "R". It sounds like a small detail, but whether R is above or below 1 decides whether an illness keeps spreading or fades out. A geometric series shows exactly why, and why every small step people take to lower R helps.

## Metrics (HUD)

| key   | label      | meaning                                         |
| ----- | ---------- | ----------------------------------------------- |
| R     | R          | people each ill person passes it to, on average |
| gen   | Generation | how many rounds of passing it on we count       |
| new   | New cases  | new cases in the last generation counted        |
| total | Total      | everyone who has been ill, added up             |

## Storyboard

### Step 1 · One ill person · problem

**Title:** How far does an illness spread?

**Scene:** A spreading tree of `counter`s (style `person`, tone `accent`): 1 person at the top (400, 70), 2 in the next row (y 150), 4 below (y 230), 8 below that (y 310), each joined to the person who passed it on by a `segment`. Row labels "gen 1"… "gen 4" on the left (x 30), the row counts "1", "2", "4", "8" on the right (x 760). Bottom: `text` "after 10 generations: total = ?" (tone `unknown`).

**Body:**

A new flu-like illness reaches a town. On average, each ill person passes it to <b>2</b> others before they get better. Scientists call this number <b>R</b>, the reproduction number.

Each round of passing it on is a <b>generation</b>. Generation 1 is the first ill person. How many people in total have been ill after 10 generations?

**Changes:** `+ first ill person` · `+ three more generations` · `+ question`

**Metrics:** R = 2 · gen = 10 · new = ? · total = ?

### Step 2 · Your guess · predict

**Title:** Guess the total

**Scene:** As step 1, plus `text` "so far: 1 + 2 + 4 + 8 = 15" above the question.

**Body:**

After 4 generations, 1 + 2 + 4 + 8 = 15 people have been ill. Now keep going to generation 10.

**Interaction:** `predict`

- Question: "Total ill after 10 generations, with R = 2?"
- "About 20" — hint: "Each generation is double the one before, not 2 more. Generation 5 alone has 16."
- "About 100" — hint: "Keep doubling: 16, 32, 64, 128… The new cases alone pass 100 in generation 8."
- "About 1,000" ✓
- "About 1,000,000" — hint: "That needs about 20 generations of doubling, not 10."

**After the reveal:** "<b>1,023</b> people. Generation 10 alone has 512 new cases: half of everyone so far." The question turns into "after 10 generations: total = 1,023" (tone `result`).

**Changes:** `+ running total so far`

**Metrics:** R = 2 · gen = 10 · new = ? · total = ? (after the reveal: new = 512 · total = 1,023)

### Step 3 · Add it up · derive

**Title:** A geometric series

**Scene:** − the tree. Left: bar `chart` (x 90–470, y 80–360) of the new cases in generations 1 to 10: 1, 2, 4, …, 512, the last bar marked "512". Right: `panel` (x 495, w 285): "$S = 1 + 2 + 4 + \dots + 512$", "$2S = 2 + 4 + \dots + 512 + 1024$", "$2S - S = 1024 - 1$", "$S = 1023$".

**Body:**

The new cases 1, 2, 4, 8, … form a <b>geometric progression</b>: each term is the one before times R. Adding up its terms gives a geometric series.

Double the whole sum, $S$, and line it up under the first. Almost every term appears in both, so $2S − S = 1024 − 1$. That gives $S = 2^{10} − 1 = 1023$.

**Callout (insight):** With R = 2, the newest generation is always about as big as all the earlier ones put together.

**Changes:** `− tree` · `+ bar chart of new cases` · `+ panel`

**Metrics:** R = 2 · gen = 10 · new = 512 · total = 1,023

### Step 4 · Change R · explore

**Title:** Turn the R dial

**Scene:** The bar `chart` of new cases in generations 1 to 10 for the chosen R, rescaled to fit, the last bar marked with its value. A `text` on the right: "growing" (tone `error`) when R > 1, "fading" (tone `result`) when R < 1, "steady" at R = 1, and "total ≈ …" under it.

**Body:**

Drag R and watch the 10 generations. Above 1, each generation is bigger than the last and the bars shoot up. Below 1, each generation is smaller and the outbreak fades.

At R = 1 exactly, every generation has 1 new case: 10 in total.

**Callout (warn):** R = 1.1 and R = 0.9 look almost the same. They are not. Above 1 the cases keep growing with no end; below 1 they shrink away.

**Interaction:** `slider` R, 0.5 to 2.5, step 0.1, start 2. The bars, the "growing / fading" label and the metrics update live.

**Changes:** `~ bars follow R` · `+ growing or fading label`

**Metrics:** R = live · gen = 10 · new = live · total = live (R = 0.5: 2.0; R = 1.1: 15.9; R = 2.5: 6,357)

### Step 5 · R = 0.9 · predict

**Title:** What if R is 0.9?

**Scene:** The bar `chart` for R = 0.9: 1, 0.9, 0.81, … shrinking. `text` "1 + 0.9 + 0.81 + 0.729 + … = ?" (tone `unknown`).

**Body:**

Now each ill person passes it to 0.9 others on average. That sounds odd, but it is an average: 10 ill people pass it to about 9 others.

If the illness kept going forever, how many people would be ill in total?

**Interaction:** `predict`

- Question: "Total ill, forever, with R = 0.9?"
- "It keeps growing without end" — hint: "Each generation is smaller than the one before. The new cases shrink towards 0."
- "About 10" ✓
- "About 1.9 (1 + 0.9)" — hint: "Generation 3 still adds 0.81, generation 4 adds 0.729… Keep adding."
- "About 100" — hint: "Even after 10 generations the total is only about 6.5."

**After the reveal:** "About <b>10</b> people in total, and never more. The outbreak fades out." The `text` becomes "1 + 0.9 + 0.81 + 0.729 + … = 10" (tone `result`).

**Changes:** `~ bars for R = 0.9` · `+ endless sum`

**Metrics:** R = 0.9 · gen = all · new = ? · total = ? (after the reveal: new → 0 · total = 10)

### Step 6 · Why 10? · derive

**Title:** An endless sum with an end

**Scene:** − the chart. Left: a `numberLine` 0 to 10 (x 60–440, y 250) with `dot`s at the running totals 1, 1.9, 2.71, 3.44, 4.10, 4.69, 5.22, 5.70, 6.13, 6.51, creeping towards a dashed `segment` at 10 labelled "10". Right: `panel` (x 480, w 290): "$S = 1 + 0.9 + 0.81 + \dots$", "$0.9S = 0.9 + 0.81 + \dots$", "$S - 0.9S = 1$", "$0.1S = 1$", "$S = 1 \div 0.1 = 10$".

**Body:**

Use the same trick. Multiply the sum by 0.9 and subtract. Every term after the first cancels, so $S − 0.9S = 1$.

That gives $0.1S = 1$, so $S = 10$. In general the total is $1 \div (1 − R)$, as long as R is less than 1. The running total creeps closer and closer to 10 but never passes it.

**Callout (insight):** This is why hand-washing, vaccines and staying home when ill matter. Each one lowers R a little, and once R is below 1, an outbreak fades.

**Changes:** `− chart` · `+ running totals on a number line` · `+ panel`

**Metrics:** R = 0.9 · gen = all · new → 0 · total = 10

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Two small bar `chart`s side by side: "R = 2: total 1,023" and "R = 0.9: total → 10".

**Body:**

- R is how many people each ill person passes an illness to, on average.
- New cases form a geometric progression: each generation is R times the last.
- R = 2: 10 generations give $2^{10} − 1 = 1023$ cases, and it keeps growing.
- R = 0.9: the total never passes $1 \div (1 − 0.9) = 10$.
- Maths used: geometric progressions and infinite geometric series.

**Callout (insight):** Real R values change as people act. Bringing R below 1 is what turns a growing outbreak into a fading one.

**Changes:** `+ both outbreaks side by side`

**Metrics:** R = 2 vs 0.9 · gen = 10 vs all · new = 512 vs → 0 · total = 1,023 vs 10

## Visuals needed

- The spreading tree is built from `counter` (style `person`) and `segment`, since `tree` draws only labelled nodes.
- The running totals in step 6 are `dot`s on a `numberLine`.
