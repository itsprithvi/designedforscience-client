---
id: probability-basics
module: 11-statistics-and-probability
title: Probability from 0 to 1
summary: Put a number on "how likely", then watch real experiments creep towards it.
level: advanced
minutes: 10
requires: [fractions-decimals-percentages]
curricula:
  [
    CBSE 8–10 Probability,
    ICSE 9–10,
    IGCSE 0580 (probability),
    GCSE Foundation,
    IB MYP 2–4,
    Common Core 7.SP.C.5–7
  ]
---

# Probability from 0 to 1

## Why this matters

A bag holds 3 red marbles and 1 blue marble. You reach in without looking. "Will I get blue?" has no yes-or-no answer. But "how likely is blue?" does have an exact answer, and you can test it by experiment.

## Goals

1. Place events on a probability scale from 0 to 1 (ticks at step 2)
2. Find a probability by counting equally likely outcomes (ticks at step 3)
3. Find the probability that an event does not happen (ticks at step 4)
4. Find an experimental probability from trials (ticks at step 6)
5. See experimental results settle near the theoretical probability as trials grow (ticks at step 7)

## Misconceptions this lesson fixes

- **Two possible results means a 50–50 chance** → red or blue are the two colours, but blue has 1 marble out of 4, so its chance is $\frac{1}{4}$, not $\frac{1}{2}$ (step 5).
- **The experiment should match the theory exactly** → 20 draws gave 40% blue, not 25%; only with many draws does the share settle near 25% (step 7).

## Metrics (HUD)

| key    | label        | meaning                           |
| ------ | ------------ | --------------------------------- |
| pBlue  | P(blue)      | theoretical probability of blue   |
| pNot   | P(not blue)  | probability of not blue           |
| trials | Draws        | number of draws in the experiment |
| exp    | Experimental | blue draws ÷ total draws          |

## Storyboard

### Step 1 · The bag · problem

**Title:** How likely is a blue marble?

**Scene:** A `group` ring drawn as a bag outline, holding 4 `counter`s (marbles): 3 red, 1 blue. A hand icon above the bag. `text` q: "Chance of blue = ?" tone `unknown`.

**Body:**

This bag has 3 red marbles and 1 blue marble, all the same size and feel. You shake the bag and take one without looking.

You cannot know for sure which colour you will get. But can you say <b>how likely</b> blue is, as a number?

**Changes:** `+ bag with 3 red and 1 blue marble`

**Metrics:** pBlue = ? · pNot = ? · trials = ? · exp = ?

### Step 2 · The scale · explore

**Title:** From impossible to certain

**Scene:** A `numberLine` from 0 to 1 below the bag, ticks at 0, $\frac{1}{4}$, $\frac{1}{2}$, $\frac{3}{4}$, 1 (also shown as 0, 0.25, 0.5, 0.75, 1). Word labels above: "impossible" at 0, "unlikely" near 0.2, "even chance" at 0.5, "likely" near 0.8, "certain" at 1. Three example `dot`s: "the sun rises tomorrow" at 1, "a coin lands heads" at 0.5, "picking a green marble from this bag" at 0.

**Body:**

<b>Probability</b> is a number that measures how likely something is. It goes from <b>0</b>, which means impossible, to <b>1</b>, which means certain.

There are no green marbles in the bag, so picking green has probability 0. A fair coin landing heads is an even chance: $\frac{1}{2}$. Everything else sits somewhere in between.

**Callout (concept):** A probability can be written as a fraction, a decimal or a percentage: $\frac{1}{2} = 0.5 = 50\%$. It can never be below 0 or above 1.

**Changes:** `+ probability scale 0 to 1 with words and three example dots`

**Metrics:** pBlue = ? · pNot = ? · trials = ? · exp = ?

### Step 3 · Equal shares · derive

**Title:** Count the equally likely outcomes

**Scene:** Example dots fade. The 4 marbles come out of the bag into a row, blue first: blue, red, red, red. A `bar` strip of length 1 (matching 0 to 1 on the scale) splits into 4 equal parts, one above each marble. The blue part (0 to $\frac{1}{4}$) is highlighted; its right edge lands on $\frac{1}{4}$ on the scale. `panel`: "Outcomes: 4 marbles, each equally likely" · "Blue: 1 of them" · "P(blue) $= \frac{1}{4}$".

**Body:**

Each possible result is called an <b>outcome</b>. Here there are 4 outcomes, one for each marble. The marbles feel the same, so each one is <b>equally likely</b> to be picked.

"Certain" is 1 whole. Shared equally between 4 marbles, each gets $\frac{1}{4}$. Blue is 1 of the 4 marbles, so the probability of blue is $\frac{1}{4}$, written P(blue) $= \frac{1}{4}$.

**Callout (concept):** When all outcomes are equally likely: $P(\text{event}) = \dfrac{\text{number of outcomes in the event}}{\text{total number of outcomes}}$.

**Changes:** `~ marbles out of the bag into a row` · `+ strip of 4 equal shares; blue share marked at 1/4`

**Metrics:** pBlue = $\frac{1}{4}$ · pNot = ? · trials = ? · exp = ?

### Step 4 · Not blue · predict

**Title:** What is the chance of NOT blue?

**Scene:** The 3 red shares of the strip light up together, covering $\frac{1}{4}$ to 1 on the scale. A bracket labelled "not blue". `panel` adds: "P(not blue) $= \frac{3}{4}$" · "$\frac{1}{4} + \frac{3}{4} = 1$".

**Body:**

"Not blue" means red here, which is 3 of the 4 marbles: $\frac{3}{4}$.

Look at the strip. Blue and not-blue together fill the whole strip, because every pick is one or the other, never both. So the two probabilities must add to 1, and P(not blue) $= 1 − \frac{1}{4} = \frac{3}{4}$.

**Callout (insight):** For any event A: P(not A) $= 1 − $ P(A). The event and its opposite always share the whole.

**Changes:** `+ "not blue" shares highlighted, landing at 3/4 width`

**Metrics:** pBlue = $\frac{1}{4}$ · pNot = $\frac{3}{4}$ · trials = ? · exp = ?

**Interaction:** `predict`: "What is the probability of NOT picking blue?" Choices: $\frac{3}{4}$ (correct) · $\frac{1}{3}$ · $\frac{1}{2}$. Hints: $\frac{1}{3}$ → "Compare with all 4 marbles, not with the other 3." · $\frac{1}{2}$ → "There are two colours, but 3 marbles are red."

### Step 5 · Two colours ≠ half · insight

**Title:** Two possible colours. Is it 50–50?

**Scene:** Two side-by-side views. Left: a coin with H and T, its strip split into 2 equal halves. Right: the bag's strip split by colour into red $\frac{3}{4}$ and blue $\frac{1}{4}$. Above the right strip, a crossed-out label "red or blue, so ½ each?".

**Body:**

A friend says, "It's either red or blue, so it's 50–50." That sounds sensible, but it is wrong.

Probability counts <b>equally likely</b> outcomes, not names. The coin's two sides really are equally likely. The bag's two colours are not: red has 3 marbles, blue has 1.

**Callout (warn):** "There are two possible results" does not mean each has probability $\frac{1}{2}$. Always ask: are the outcomes equally likely?

**Changes:** `+ coin strip beside the bag strip` · `+ crossed-out "½ each" label`

**Metrics:** pBlue = $\frac{1}{4}$ · pNot = $\frac{3}{4}$ · trials = ? · exp = ?

### Step 6 · Experiment · explore

**Title:** Try it 20 times

**Scene:** Coin view fades. Marbles return to the bag. A `table` of draws fills in, each draw shown as a small coloured dot in a 4 × 5 grid: 20 draws, 8 blue and 12 red (fixed sequence from the simulation seed). The marble is put back after each draw (shown by a small "return" arrow). `panel`: "Blue: 8 of 20 draws" · "Experimental probability $= \frac{8}{20} = 0.4$".

**Body:**

Now test it. Pick a marble, note its colour, <b>put it back</b>, shake, and repeat. Each go is called a <b>trial</b>. After 20 trials, you got blue 8 times.

The share of trials that gave blue is the <b>experimental probability</b> (also called relative frequency): $\frac{8}{20} = 0.4$. The probability from counting outcomes, $\frac{1}{4} = 0.25$, is the <b>theoretical probability</b>.

**Changes:** `+ 20 draws recorded: 8 blue, 12 red` · `+ experimental probability 0.4`

**Metrics:** pBlue = 0.25 · pNot = 0.75 · trials = 20 · exp = 0.4

### Step 7 · Many trials · explore

**Title:** What happens with more and more draws?

**Scene:** The draw grid is replaced by a `plot` on `axes`: x "number of draws" (log-spaced ticks 10, 100, 1000, 10 000), y "share that were blue" 0 to 1. A dashed horizontal line at 0.25 labelled "theory". A `slider` "draws" with stops 10, 20, 50, 100, 1000, 10 000. As it moves, a running line traces the experimental share: 10 → 0.4 (4 blue), 20 → 0.4 (8), 50 → 0.32 (16), 100 → 0.28 (28), 1000 → 0.262 (262), 10 000 → 0.2513 (2513).

**Body:**

Keep drawing and keep a running score. Drag the slider to add more draws.

With a few draws, the share of blue jumps around: 0.4, then 0.32. With thousands of draws it settles close to <b>0.25</b>: after 10 000 draws, 2513 were blue, a share of 0.2513.

**Callout (insight):** The more trials you do, the closer the experimental probability tends to get to the theoretical one. This is called the <b>law of large numbers</b>. It says nothing about any single draw.

**Callout (warn):** A few trials can be far off. 8 blue out of 20 does not mean the theory is wrong, and it does not mean the bag "owes" you red draws.

**Changes:** `− draw grid` · `+ running-share graph with a slider for number of draws`

**Metrics:** pBlue = 0.25 · pNot = 0.75 · trials = 10 000 · exp = 0.2513

**Interaction:** `slider` (stops 10, 20, 50, 100, 1000, 10 000): trials and exp metrics update with the fixed simulated values; the trace extends.

### Step 8 · When theory can't count · technique

**Title:** When outcomes are not equally likely

**Scene:** The bag fades. A drawing pin (thumbtack) icon with two landings: "point up" and "point down". A `table`: 200 throws · point up 120 · point down 80. `panel`: "Experimental P(point up) $= \frac{120}{200} = 0.6$" · "Expected point up in 50 throws $≈ 0.6 × 50 = 30$".

**Body:**

A drawing pin can land point up or point down. These two outcomes are not equally likely, and there is no way to count equal shares. So you must <b>experiment</b>.

In 200 throws it landed point up 120 times: an experimental probability of $\frac{120}{200} = 0.6$. You can use it to predict: in 50 throws, expect about $0.6 × 50 = 30$ point up.

**Callout (tip):** Use theoretical probability when outcomes are equally likely and you can count them. Use experimental probability, from many trials, when you cannot.

**Changes:** `− bag and graph` · `+ drawing pin with 200-throw results`

**Metrics:** pBlue = 0.25 · pNot = 0.75 · trials = 200 · exp = 0.6

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The probability scale 0 to 1 with dots at P(blue) $= 0.25$ and P(not blue) $= 0.75$, and a small copy of the running-share graph settling at 0.25.

**Body:**

- Probability runs from <b>0</b> (impossible) to <b>1</b> (certain).
- With equally likely outcomes: P = outcomes you want ÷ all outcomes.
- P(not A) $= 1 − $ P(A).
- Two possible results are not automatically 50–50.
- Experimental probability = successes ÷ trials. With many trials it tends to settle near the theoretical probability.

**Callout (next):** Next: grouping outcomes into sets, and Venn diagrams for "and" and "or".

**Changes:** `− pin` · `+ summary scale and graph`

**Metrics:** pBlue = 0.25 · pNot = 0.75 · trials = 10 000 · exp = 0.2513

## Recap

- Probability is a number from 0 (impossible) to 1 (certain).
- For equally likely outcomes, P(event) = favourable outcomes ÷ total outcomes.
- P(not A) = 1 − P(A), because an event and its opposite fill the whole.
- Only equally likely outcomes share probability equally.
- Experimental probability = number of successes ÷ number of trials; it tends towards the theoretical value as trials increase (law of large numbers).

## Practice

1. A fair six-sided die is rolled. What is P(4)? — **Answer:** $\frac{1}{6}$ — _Why:_ 6 equally likely faces, one of them is 4.
2. What is P(even number) on a fair die? — **Answer:** $\frac{1}{2}$ — _Why:_ 2, 4, 6 are 3 of the 6 faces; $\frac{3}{6} = \frac{1}{2}$.
3. The chance of rain tomorrow is 0.3. What is the chance of no rain? — **Answer:** 0.7 — _Why:_ $1 − 0.3 = 0.7$.
4. A bag has 5 red, 3 green and 2 yellow sweets. What is P(not green)? — **Answer:** $\frac{7}{10}$ — _Why:_ 10 sweets, 7 are not green; or $1 − \frac{3}{10}$.
5. A drawing pin landed point up 120 times in 200 throws. About how many times would you expect point up in 50 throws? — **Answer:** about 30 — _Why:_ experimental probability $\frac{120}{200} = 0.6$, and $0.6 × 50 = 30$.

## Visuals needed

- `group` styled as a bag; `counter` marbles that can leave and return.
- `numberLine` 0–1 with fraction and decimal ticks and word labels.
- `bar`: a strip of length 1 split into equal shares, aligned to the probability scale.
- `table` / small `grid` of recorded draws as coloured dots.
- `plot` on `axes` with a logarithmic x-axis: running experimental share vs number of draws, with a dashed theory line; a slider with fixed stops reveals precomputed values (seeded simulation: 10 → 4, 20 → 8, 50 → 16, 100 → 28, 1000 → 262, 10 000 → 2513 blue).
- Icons: coin, drawing pin.
- `panel`: probability workings.

## Next up

`sets-and-venn-diagrams`: outcomes can belong to groups that overlap; Venn diagrams make "A and B" and "A or B" visible.
