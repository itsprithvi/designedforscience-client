---
id: probability-trees
module: 11-statistics-and-probability
title: Probability trees and sample spaces
summary: List every outcome, grow a tree, and see why you multiply along branches and add across them.
level: advanced
minutes: 10
requires: [sets-and-venn-diagrams, multiplying-fractions]
curricula:
  [
    CBSE 10–11 Probability,
    ICSE 10,
    IGCSE 0580 (tree diagrams),
    GCSE Higher (tree diagrams,
    dependent events),
    IB MYP 4–5,
    Common Core 7.SP.C.8,
    HSS-CP.A.2,
    HSS-CP.B.8
  ]
---

# Probability trees and sample spaces

## Why this matters

Flip a coin twice. What is the chance of two heads? Many people say $\frac{1}{3}$, because the results seem to be "two heads, two tails, or one of each". That is wrong, and finding out why leads to one of the most useful pictures in probability: the tree.

## Goals

1. List a sample space of equally likely outcomes (ticks at step 2)
2. Draw a probability tree for two events (ticks at step 3)
3. Multiply along branches for "this and then that" (ticks at step 5)
4. Add the ends of branches for "either of these" (ticks at step 6)
5. Handle "without putting back", where the second branches change (ticks at step 7)

## Misconceptions this lesson fixes

- **Two heads, two tails and one of each are equally likely** → listing the sample space shows "one of each" happens in two ways, HT and TH, so P(two heads) $= \frac{1}{4}$ (step 2).
- **P(A and then B) = P(A) + P(B)** → adding $\frac{3}{5} + \frac{3}{5} = \frac{6}{5}$ is more than 1; the grid shows it is $\frac{3}{5}$ of $\frac{3}{5}$, which is $\frac{9}{25}$ (step 5).
- **After five heads, tails is "due" (the gambler's fallacy)** → every flip gets its own identical pair of branches; the coin has no memory (step 8).

## Metrics (HUD)

| key  | label          | meaning                                |
| ---- | -------------- | -------------------------------------- |
| hh   | P(HH)          | two heads in two flips                 |
| rr   | P(red, red)    | two reds, with replacement             |
| mix  | P(one each)    | one red and one blue, with replacement |
| rrNo | P(RR) no repl. | two reds, without replacement          |

## Storyboard

### Step 1 · Two flips · problem

**Title:** Flip a coin twice. What is the chance of two heads?

**Scene:** Two `counter`s drawn as coins, side by side, both showing "?". `text` q: "P(two heads) = ?" tone `unknown`.

**Body:**

You flip a fair coin, then flip it again. "Fair" means heads and tails are equally likely each time.

What is the chance that <b>both</b> flips land heads?

**Changes:** `+ two coins showing ?`

**Metrics:** hh = ? · rr = ? · mix = ? · rrNo = ?

### Step 2 · List everything · predict

**Title:** List every possible outcome

**Scene:** A 2 × 2 `grid`: rows "1st flip: H, T", columns "2nd flip: H, T". Cells fill in: HH, HT, TH, TT. The HT and TH cells glow in the same colour, labelled "one of each: 2 ways". The HH cell glows green.

**Body:**

List every result, in order. First flip H then H, H then T, T then H, T then T. There are <b>4</b> outcomes, all equally likely.

This full list is the <b>sample space</b>. Only one of the 4 is two heads, so P(HH) $= \frac{1}{4}$. "One of each" happens in <b>two</b> ways, HT and TH, so it has probability $\frac{2}{4} = \frac{1}{2}$.

**Changes:** `+ 2 × 2 sample-space grid: HH, HT, TH, TT`

**Metrics:** hh = $\frac{1}{4}$ · rr = ? · mix = ? · rrNo = ?

**Interaction:** `predict` before the grid fills: "What is P(two heads)?" Choices: $\frac{1}{4}$ (correct) · $\frac{1}{3}$ · $\frac{1}{2}$. Hints: $\frac{1}{3}$ → "You listed 'one of each' once. Flip 1 heads, flip 2 tails is different from flip 1 tails, flip 2 heads." · $\frac{1}{2}$ → "That is the chance of heads on one flip. Both flips need to be heads."

### Step 3 · Grow a tree · technique

**Title:** The same outcomes as a tree

**Scene:** Beside the grid, a `tree` grows from a start node: two branches "H" and "T", each labelled $\frac{1}{2}$; from each, two more branches "H" and "T" labelled $\frac{1}{2}$. Four ends labelled HH, HT, TH, TT, each with "$\frac{1}{4}$".

**Body:**

A <b>probability tree</b> shows events one after another. Each fork is one event. Each branch is one outcome, labelled with its probability.

Follow a path from the start to an end to read one outcome. The four ends match the four cells of the grid.

**Callout (tip):** The branches from any one fork always add up to 1, because one of them must happen.

**Changes:** `+ two-level coin tree with 4 ends`

**Metrics:** hh = $\frac{1}{4}$ · rr = ? · mix = ? · rrNo = ?

### Step 4 · Marbles · explore

**Title:** Unequal branches: two picks from a bag

**Scene:** Coin grid and tree fade. A bag (`group`) with 5 `counter` marbles: 3 red, 2 blue. A 5 × 5 `grid` appears: rows are the 5 marbles of the first pick (3 red rows, 2 blue rows), columns the 5 marbles of the second pick (3 red, 2 blue). The 3 × 3 block where both are red is shaded red: 9 cells. Label: "25 equally likely pairs".

**Body:**

A bag has 3 red and 2 blue marbles. Pick one, note it, <b>put it back</b>, then pick again.

Each pick has 5 equally likely marbles, so there are $5 × 5 = 25$ equally likely pairs. The pairs with red then red fill a 3 × 3 block: 9 of the 25. So P(red, red) $= \frac{9}{25}$.

**Changes:** `− coin pictures` · `+ bag of 3 red, 2 blue` · `+ 5 × 5 grid of pairs, 9 red-red cells shaded`

**Metrics:** hh = $\frac{1}{4}$ · rr = $\frac{9}{25}$ · mix = ? · rrNo = ?

### Step 5 · Multiply along · derive

**Title:** Why you multiply along the branches

**Scene:** The 5 × 5 grid morphs into a unit square (an area model): the left $\frac{3}{5}$ of the width shaded light red ("1st red"), and inside it, the top $\frac{3}{5}$ of the height shaded dark red ("2nd red too"). Beside it, a `tree`: first fork R $\frac{3}{5}$, B $\frac{2}{5}$; second forks R $\frac{3}{5}$, B $\frac{2}{5}$ each. The path R → R glows, end label "$\frac{3}{5} × \frac{3}{5} = \frac{9}{25}$". A crossed-out note: "$\frac{3}{5} + \frac{3}{5} = \frac{6}{5}$ ✗ more than 1".

**Body:**

First red happens $\frac{3}{5}$ of the time. Of <b>those</b> times, the second pick is red $\frac{3}{5}$ of the time. So both happen $\frac{3}{5}$ <b>of</b> $\frac{3}{5}$ of the time, and "of" means multiply: $\frac{3}{5} × \frac{3}{5} = \frac{9}{25}$.

That is why you <b>multiply along a path</b> to get the probability of "this, then that".

**Callout (warn):** Never add for "and then". $\frac{3}{5} + \frac{3}{5} = \frac{6}{5}$ is more than 1, which is impossible. Both things happening can be no more likely than the first one alone, so the answer can be no bigger than $\frac{3}{5}$.

**Changes:** `~ grid becomes area model` · `+ marble tree with R → R path multiplied`

**Metrics:** hh = $\frac{1}{4}$ · rr = $\frac{9}{25}$ · mix = ? · rrNo = ?

### Step 6 · Add across · technique

**Title:** One of each colour

**Scene:** All four tree ends get labels: RR $\frac{9}{25}$, RB $\frac{6}{25}$, BR $\frac{6}{25}$, BB $\frac{4}{25}$. The RB and BR ends glow. `panel`: "RB: $\frac{3}{5} × \frac{2}{5} = \frac{6}{25}$" · "BR: $\frac{2}{5} × \frac{3}{5} = \frac{6}{25}$" · "One of each: $\frac{6}{25} + \frac{6}{25} = \frac{12}{25}$" · "Check: $9 + 6 + 6 + 4 = 25$, so the ends add to 1".

**Body:**

"One of each colour" can happen in two different ways: red then blue, or blue then red. These are separate paths: you cannot follow both.

So find each path by multiplying, then <b>add the ends</b>: $\frac{6}{25} + \frac{6}{25} = \frac{12}{25}$. All four ends add to 1, because one of the four paths must happen.

**Callout (concept):** Multiply <b>along</b> a path (this and then that). Add <b>across</b> different ends (this path or that path).

**Changes:** `+ all four end probabilities` · `+ panel adding RB and BR`

**Metrics:** hh = $\frac{1}{4}$ · rr = $\frac{9}{25}$ · mix = $\frac{12}{25}$ · rrNo = ?

### Step 7 · No putting back · predict

**Title:** What if you keep the first marble?

**Scene:** The bag shows one red marble lifted out and held aside. The tree's second-level branches change: after R, the bag has 2 red, 2 blue → branches R $\frac{2}{4}$, B $\frac{2}{4}$; after B, the bag has 3 red, 1 blue → R $\frac{3}{4}$, B $\frac{1}{4}$. Ends: RR $\frac{3}{5} × \frac{2}{4} = \frac{6}{20} = \frac{3}{10}$, RB $\frac{3}{10}$, BR $\frac{3}{10}$, BB $\frac{2}{5} × \frac{1}{4} = \frac{1}{10}$.

**Body:**

Now pick a marble and <b>do not</b> put it back. If the first was red, only 4 marbles are left: 2 red and 2 blue. The second branches must change.

P(red, red) $= \frac{3}{5} × \frac{2}{4} = \frac{6}{20} = \frac{3}{10}$. When the first result changes the chances for the second, the events are called <b>dependent</b>. With the marble put back, they were <b>independent</b>: the first pick did not change anything.

**Changes:** `~ second-level branch probabilities change (without replacement)` · `~ end probabilities`

**Metrics:** hh = $\frac{1}{4}$ · rr = $\frac{9}{25}$ · mix = $\frac{12}{25}$ · rrNo = $\frac{3}{10}$

**Interaction:** `predict`: "After a red is taken out and kept, what is the chance the second marble is red?" Choices: $\frac{2}{4}$ (correct) · $\frac{3}{5}$ · $\frac{2}{5}$. Hints: $\frac{3}{5}$ → "That was before. One red marble is gone now." · $\frac{2}{5}$ → "Only 4 marbles are left in the bag, not 5."

### Step 8 · No memory · insight

**Title:** Five heads in a row. Is tails "due"?

**Scene:** A row of 5 coins all showing H. A sixth coin showing "?". Above the sixth coin, its own small fork: H $\frac{1}{2}$, T $\frac{1}{2}$, identical to every earlier fork. Below, a long faint `tree` path H → H → H → H → H → H with end label "$\left(\frac{1}{2}\right)$ six times $= \frac{1}{64}$" and a separate label on the last fork only: "next flip: $\frac{1}{2}$".

**Body:**

A coin lands heads 5 times in a row. Many people feel tails must be "due" next. Is it?

The coin has <b>no memory</b>. Coin flips are independent: every flip gets the same fork, $\frac{1}{2}$ heads and $\frac{1}{2}$ tails, whatever came before. Before you started, six heads in a row was unlikely, $\frac{1}{64}$. But five heads have <b>already happened</b>, so only the last fork is left, and it is still $\frac{1}{2}$.

**Callout (warn):** Believing that past results change the chances of independent events is called the <b>gambler's fallacy</b>. Dice, coins and lottery balls do not "balance out" by changing their odds.

**Changes:** `+ five heads and a sixth unknown flip with its own ½ fork`

**Metrics:** hh = $\frac{1}{4}$ · rr = $\frac{9}{25}$ · mix = $\frac{12}{25}$ · rrNo = $\frac{3}{10}$

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The with-replacement and without-replacement marble trees side by side, with path products at the ends. `text` tone `result`: "Multiply along · Add across".

**Body:**

- The <b>sample space</b> lists every equally likely outcome; order matters (HT and TH are different).
- A <b>probability tree</b> has one fork per event; branches at a fork add to 1.
- <b>Multiply along</b> a path for "this and then that".
- <b>Add across</b> separate ends for "this way or that way".
- Without putting back, second branches change (dependent). Independent events have no memory.

**Callout (next):** Next: what if you already know something happened? Conditional probability, and the surprising maths of medical tests.

**Changes:** `− coin row` · `+ both marble trees`

**Metrics:** hh = $\frac{1}{4}$ · rr = $\frac{9}{25}$ · mix = $\frac{12}{25}$ · rrNo = $\frac{3}{10}$

## Recap

- A sample space lists all equally likely outcomes; count the ones you want.
- On a tree, branches from one fork add to 1.
- P(A and then B) = P(A) × P(B after A): multiply along the path.
- Different paths that give the result you want: add their probabilities.
- Independent: the first result does not change the second's chances. Dependent (e.g. no replacement): it does.
- Past results of independent events do not change future chances (gambler's fallacy).

## Practice

1. Flip a fair coin twice. What is P(at least one head)? — **Answer:** $\frac{3}{4}$ — _Why:_ HH, HT, TH are 3 of the 4 equally likely outcomes.
2. A spinner lands on red with probability $\frac{1}{3}$. It is spun twice. What is P(red both times)? — **Answer:** $\frac{1}{9}$ — _Why:_ $\frac{1}{3} × \frac{1}{3} = \frac{1}{9}$.
3. A bag has 3 red and 2 blue marbles. Pick two, putting the first back. What is P(blue, blue)? — **Answer:** $\frac{4}{25}$ — _Why:_ $\frac{2}{5} × \frac{2}{5} = \frac{4}{25}$.
4. Same bag, but the first marble is not put back. What is P(blue, blue)? — **Answer:** $\frac{1}{10}$ — _Why:_ $\frac{2}{5} × \frac{1}{4} = \frac{2}{20} = \frac{1}{10}$.
5. A fair die is rolled twice. What is the probability of exactly one six? — **Answer:** $\frac{5}{18}$ — _Why:_ six then not-six is $\frac{1}{6} × \frac{5}{6} = \frac{5}{36}$; not-six then six is also $\frac{5}{36}$; add: $\frac{10}{36} = \frac{5}{18}$.

## Visuals needed

- `grid`: 2 × 2 and 5 × 5 sample-space grids with row/column headers and shadable blocks; can morph into a unit-square area model with fractional shading.
- `tree`: two-level (and a long single-path) probability tree; branch labels with fractions; end labels with products; branches can change their labels in place (without replacement); one path can glow.
- `counter`: coins (H/T/?) and marbles; a marble can be lifted out of the `group` bag and held aside.
- `panel`: path products and sums.

## Next up

`conditional-probability-and-bayes`: the tree's second branches were already "probability given the first result"; next you turn that idea around.
