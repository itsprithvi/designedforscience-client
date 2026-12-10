---
id: binomial-distribution
module: 11-statistics-and-probability
title: The binomial distribution
summary: Guess every answer on a quiz. Count the paths on a tree to find the chance of each possible score.
level: advanced
minutes: 10
requires: [probability-trees, combinations, exponents]
curricula:
  [
    CBSE 12 Probability (Bernoulli trials,
    binomial),
    ISC 12,
    IB DP AA/AI SL,
    A-level Maths (Statistics),
    AP Statistics,
    Common Core HSS-MD.A.3,
    HSS-MD.A.4
  ]
---

# The binomial distribution

## Why this matters

A quiz has 4 questions, each with 4 options. You have not studied, so you guess every answer. What is the chance you get exactly 2 right? This pattern, "the same chance, tried a fixed number of times", is everywhere: penalty kicks, seeds sprouting, faulty phones off a production line.

## Goals

1. Recognise a binomial situation: fixed trials, two outcomes, same chance, independent (ticks at step 2)
2. Find the probability of one path by multiplying (ticks at step 3)
3. Count paths with combinations and get P(exactly k successes) (ticks at step 5)
4. Draw the whole distribution and find its mean, $np$ (ticks at step 8)
5. Find "at least one" correctly (ticks at step 7)

## Misconceptions this lesson fixes

- **P(at least one right) = $\frac{1}{4} + \frac{1}{4} + \frac{1}{4} + \frac{1}{4} = 1$, so you are certain to get one** → adding counts overlaps many times; the real chance is $1 − \left(\frac{3}{4}\right)^4 = \frac{175}{256} ≈ 68\%$ (step 7).
- **P(exactly 2) is the probability of one path** → there are 6 different paths with 2 rights, so multiply the path by 6 (step 5).
- **The mean score is certain to happen** → the mean is 1, but you get exactly 1 right only $\frac{108}{256} ≈ 42\%$ of the time (step 8).

## Metrics (HUD)

| key  | label    | meaning                                 |
| ---- | -------- | --------------------------------------- |
| path | One path | probability of one particular R/W order |
| ways | Ways     | number of paths with exactly 2 right    |
| p2   | P(X = 2) | probability of exactly 2 right          |
| mean | Mean     | expected number right, $np$             |

## Storyboard

### Step 1 · The quiz · problem

**Title:** Guess all 4 answers. Chance of exactly 2 right?

**Scene:** Four question cards in a row, Q1–Q4, each with options A, B, C, D. A pencil ticks a random option on each. Above: `text` q "P(exactly 2 right) = ?" tone `unknown`.

**Body:**

A quiz has 4 questions. Each has 4 options and only one is right. You guess every answer at random.

What is the chance you get <b>exactly 2</b> right? Not 1, not 3: exactly 2.

**Changes:** `+ four question cards with guessed answers`

**Metrics:** path = ? · ways = ? · p2 = ? · mean = ?

### Step 2 · One guess · explore

**Title:** Each guess is the same little experiment

**Scene:** Q1's card enlarges. A `bar` strip of length 1 split into 4 equal parts: 1 green "right" ($\frac{1}{4}$), 3 grey "wrong" ($\frac{3}{4}$). The other three cards show the same strip. A checklist `panel`: "✓ fixed number of tries: 4" · "✓ two outcomes each: right or wrong" · "✓ same chance each time: $\frac{1}{4}$" · "✓ independent: one guess does not affect another".

**Body:**

Each guess is a <b>trial</b> with two possible results: right (a "success") or wrong. The chance of success is $p = \frac{1}{4}$, and of failure $1 − p = \frac{3}{4}$.

There are $n = 4$ trials, every trial has the same chance, and they do not affect each other. When all four things are true, the number of successes follows a <b>binomial distribution</b>.

**Callout (concept):** <b>Binomial</b> means "two names": every trial ends in one of two results.

**Changes:** `+ right/wrong strip on each card` · `+ checklist of 4 conditions`

**Metrics:** path = ? · ways = ? · p2 = ? · mean = ?

### Step 3 · One path · technique

**Title:** The chance of one particular order

**Scene:** Cards move aside. A `tree` with 4 levels grows (16 ends), branches labelled R $\frac{1}{4}$ and W $\frac{3}{4}$. One path R → R → W → W glows. Its end label: "$\frac{1}{4} × \frac{1}{4} × \frac{3}{4} × \frac{3}{4} = \frac{9}{256}$". A small note: "$\left(\frac{1}{4}\right)^2$ means $\frac{1}{4} × \frac{1}{4}$".

**Body:**

Draw a tree: one fork per question, so 4 levels and $2 × 2 × 2 × 2 = 16$ ends. Follow the path "right, right, wrong, wrong" and multiply along it, as in any tree:

$\frac{1}{4} × \frac{1}{4} × \frac{3}{4} × \frac{3}{4} = \frac{1 × 1 × 3 × 3}{4 × 4 × 4 × 4} = \frac{9}{256}$.

**Callout (tip):** A small raised number is a shortcut for repeated multiplying: $\left(\frac{1}{4}\right)^2 = \frac{1}{4} × \frac{1}{4}$. So this path is $\left(\frac{1}{4}\right)^2 × \left(\frac{3}{4}\right)^2$.

**Changes:** `− cards` · `+ 4-level tree with path RRWW highlighted`

**Metrics:** path = $\frac{9}{256}$ · ways = ? · p2 = ? · mean = ?

### Step 4 · Other orders · predict

**Title:** How many paths have exactly 2 right?

**Scene:** The tree's 16 ends are listed as R/W strings. On reveal, the ones with exactly two Rs glow: RRWW, RWRW, RWWR, WRRW, WRWR, WWRR. Counter: "6 paths".

**Body:**

"Exactly 2 right" does not say <b>which</b> two. Right on Q1 and Q2 counts; so does right on Q2 and Q4.

Every such path has two R branches and two W branches, so every one has the same probability, $\frac{9}{256}$. You only need to know how many there are.

**Changes:** `+ list of 16 path strings; 6 with exactly 2 R highlighted`

**Metrics:** path = $\frac{9}{256}$ · ways = 6 · p2 = ? · mean = ?

**Interaction:** `predict` first: "How many paths have exactly 2 right?" Choices: 6 (correct) · 4 · 2. Hints: 4 → "Try listing them: RRWW, RWRW, … keep going." · 2 → "RRWW and WWRR are two, but the rights can also be split up, like RWRW." Reveal: the 6 paths glow one by one and the counter reaches 6.

### Step 5 · Count and multiply · derive

**Title:** Ways × one path

**Scene:** `panel`: "Ways to choose which 2 of the 4 questions are right: $\binom{4}{2} = {}^4C_2 = 6$" · "Each path: $\left(\frac{1}{4}\right)^2 \left(\frac{3}{4}\right)^2 = \frac{9}{256}$" · "P(X = 2) $= 6 × \frac{9}{256} = \frac{54}{256} ≈ 0.21$" · then the general line: "P(X = k) $= \binom{n}{k}\, p^k\, (1 − p)^{n − k}$".

**Body:**

Picking which 2 of the 4 questions are right is a <b>combination</b>: order does not matter. That is $\binom{4}{2}$ ("4 choose 2", also written ${}^4C_2$) $= 6$ ways. Add the 6 equal paths, which is the same as multiplying by 6:

P(exactly 2 right) $= 6 × \frac{9}{256} = \frac{54}{256} ≈ 0.21$, about 1 chance in 5.

**Callout (concept):** For $n$ trials with success chance $p$, the probability of exactly $k$ successes is P(X = k) $= \binom{n}{k} p^k (1 − p)^{n − k}$: the number of paths × the chance of one path. Here X stands for "the number of successes".

**Changes:** `+ panel deriving P(X = 2) and the general formula`

**Metrics:** path = $\frac{9}{256}$ · ways = 6 · p2 = $\frac{54}{256} ≈ 0.21$ · mean = ?

### Step 6 · Every score · explore

**Title:** The whole distribution

**Scene:** A `chart` (kind: bar) grows: x "number right" 0, 1, 2, 3, 4; y "probability" 0 to 0.5. Bars: 0 → $\frac{81}{256} ≈ 0.32$, 1 → $\frac{108}{256} ≈ 0.42$, 2 → $\frac{54}{256} ≈ 0.21$, 3 → $\frac{12}{256} ≈ 0.05$, 4 → $\frac{1}{256} ≈ 0.004$. A `table` under it: k · ways · one path · probability: 0 · 1 · $\frac{81}{256}$ · 0.32 | 1 · 4 · $\frac{27}{256}$ · 0.42 | 2 · 6 · $\frac{9}{256}$ · 0.21 | 3 · 4 · $\frac{3}{256}$ · 0.05 | 4 · 1 · $\frac{1}{256}$ · 0.004.

**Body:**

Use the same idea for every possible score, from 0 right to 4 right. The numbers of ways are 1, 4, 6, 4, 1.

The probabilities add up to exactly 1: $81 + 108 + 54 + 12 + 1 = 256$. Getting all 4 right by guessing has a chance of only $\frac{1}{256}$.

**Changes:** `+ bar chart of P(X = k) for k = 0 to 4` · `+ table of ways and probabilities`

**Metrics:** path = — · ways = 1, 4, 6, 4, 1 · p2 = 0.21 · mean = ?

### Step 7 · At least one · insight

**Title:** Are you sure to get at least one right?

**Scene:** A crossed-out line: "$\frac{1}{4} + \frac{1}{4} + \frac{1}{4} + \frac{1}{4} = 1$ → certain? ✗". On the bar chart, the 0 bar is highlighted orange, the other four bars green. `panel`: "P(none right) $= \left(\frac{3}{4}\right)^4 = \frac{81}{256}$" · "P(at least one) $= 1 − \frac{81}{256} = \frac{175}{256} ≈ 0.68$".

**Body:**

A friend reasons: "Each question gives a $\frac{1}{4}$ chance, and there are 4, so $\frac{1}{4} × 4 = 1$. I am certain to get one right." But the bar chart shows a 32% chance of getting <b>none</b>.

Adding counts the paths with two or more rights several times, like the overlap in a Venn diagram. Instead, use the opposite: P(at least one) $= 1 − $ P(none) $= 1 − \frac{81}{256} = \frac{175}{256} ≈ 68\%$.

**Callout (warn):** For "at least one", do not add the chances of each trial. Find P(none) by multiplying, then take it away from 1.

**Changes:** `+ wrong "add" line, crossed out` · `~ 0 bar highlighted` · `+ panel with 1 − P(none)`

**Metrics:** path = — · ways = — · p2 = 0.21 · mean = ?

### Step 8 · Mean and shape · explore

**Title:** On average, how many right?

**Scene:** On the bar chart, a `fulcrum` slides under the bars and balances at 1, labelled "mean = $np = 4 × \frac{1}{4} = 1$". Then a `slider` "number of questions, n" from 4 to 20 (p fixed at $\frac{1}{4}$). As n grows, the bar chart rebuilds; at n = 20 the bars peak at 5 (P ≈ 0.20) with the fulcrum at $20 × \frac{1}{4} = 5$.

**Body:**

On average, guessing 4 questions with a $\frac{1}{4}$ chance gets $4 × \frac{1}{4} = 1$ right. The <b>mean</b> of a binomial distribution is $np$. It is the balance point of the bars.

But exactly 1 right happens only about 42% of the time. Drag n up to 20: the mean becomes 5, and the bars spread out into a hump around it.

**Callout (tip):** The mean $np$ is what you expect on average over many quizzes, not a promise about one quiz.

**Changes:** `+ balance point at the mean` · `+ slider for n, from 4 to 20`

**Metrics:** path = — · ways = — · p2 = 0.21 · mean = 1 (n = 4) → 5 (n = 20)

**Interaction:** `slider` on n (4 to 20, p = $\frac{1}{4}$): bars recompute; mean metric shows $n ÷ 4$.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The n = 4 bar chart (0.32, 0.42, 0.21, 0.05, 0.004) with the tree faintly behind. `text` tone `result`: "P(exactly 2 right) = 54/256 ≈ 0.21".

**Body:**

- Binomial: $n$ independent trials, each a success with the same chance $p$.
- One path with $k$ successes: $p^k (1 − p)^{n − k}$.
- Number of such paths: $\binom{n}{k}$.
- P(X = k) $= \binom{n}{k} p^k (1 − p)^{n − k}$; all the probabilities add to 1.
- P(at least one) $= 1 − $ P(none). Mean $= np$.

**Callout (next):** Next: make the number of trials huge, and the bars smooth out into a famous shape, the bell curve.

**Changes:** `− slider and fulcrum` · `+ summary`

**Metrics:** path = $\frac{9}{256}$ · ways = 6 · p2 = 0.21 · mean = 1

## Recap

- A binomial situation: fixed number of trials $n$, two outcomes, same success chance $p$, trials independent.
- P(X = k) = (number of paths) × (chance of one path) $= \binom{n}{k} p^k (1 − p)^{n − k}$.
- The probabilities for k = 0 to n add up to 1.
- P(at least one) = 1 − P(none); never add the single-trial chances.
- Mean number of successes = $np$.

## Practice

1. A fair coin is flipped 3 times. What is P(exactly 2 heads)? — **Answer:** $\frac{3}{8}$ — _Why:_ $\binom{3}{2} = 3$ paths, each $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$.
2. Guessing 4 quiz questions with $p = \frac{1}{4}$, what is P(none right)? — **Answer:** $\frac{81}{256}$ — _Why:_ one path, $\left(\frac{3}{4}\right)^4 = \frac{81}{256}$.
3. A die is rolled 5 times and you count the sixes. What are $n$, $p$ and the mean? — **Answer:** $n = 5$, $p = \frac{1}{6}$, mean $= \frac{5}{6}$ — _Why:_ 5 trials, a six has chance $\frac{1}{6}$; mean $= np = 5 × \frac{1}{6}$.
4. A die is rolled 4 times. What is P(at least one six)? — **Answer:** $\frac{671}{1296} ≈ 0.52$ — _Why:_ P(no six) $= \left(\frac{5}{6}\right)^4 = \frac{625}{1296}$; $1 − \frac{625}{1296} = \frac{671}{1296}$.
5. A footballer scores a penalty with probability 0.8. She takes 5 penalties. What is P(exactly 4 goals)? — **Answer:** 0.4096 — _Why:_ $\binom{5}{4} × 0.8^4 × 0.2 = 5 × 0.4096 × 0.2 = 0.4096$.

## Visuals needed

- `tree`: 4-level binary tree (16 ends) with branch labels, one highlightable path, and end labels as R/W strings that can glow one by one.
- `bar`: success/failure strip of length 1 on each trial card.
- `chart` (kind: bar): probability distribution with bars that rebuild live from a slider on $n$ (up to 20); a bar can be highlighted separately.
- `fulcrum` (new, from the mean-median-mode lesson): balance point under the bar chart at the mean.
- `table`: k, ways, one-path probability, total probability.
- `panel`: derivation of P(X = 2), general formula and the "at least one" working.
- Simple question-card icons with options A–D.

## Next up

`normal-distribution`: a binomial with many trials and $p = \frac{1}{2}$ is a Galton board, and its shape becomes the bell curve.
