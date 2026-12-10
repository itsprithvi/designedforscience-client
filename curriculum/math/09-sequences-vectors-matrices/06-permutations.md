---
id: permutations
module: 09-sequences-vectors-matrices
title: 'Permutations: order matters'
summary: Count every possible podium in a race of 8 runners, and see where the formula comes from.
level: advanced
minutes: 9
requires: [counting-principle]
curricula: [CBSE 11, ICSE 11, IGCSE 0606, IB DP AA HL 1.10, Common Core HSS-CP.B.9 (+)]
---

# Permutations: order matters

## Why this matters

Eight runners race for gold, silver and bronze. How many different podiums could there be? When you pick some things and the <b>order</b> you place them in matters, you are counting permutations. Slots and factorials do all the work.

## Goals

1. Count ordered choices with slots (ticks at step 2)
2. Write the count as ${}^nP_r = n(n-1)\cdots(n-r+1)$ (ticks at step 4)
3. Derive ${}^nP_r = \dfrac{n!}{(n-r)!}$ (ticks at step 5)
4. Handle repeated letters by dividing out swaps (ticks at step 8)

## Misconceptions this lesson fixes

- **"Choosing 3 runners is the same as giving out 3 medals"** → gold A, silver B is a different podium from gold B, silver A; swapping changes the answer, so order matters (step 6).
- **"8 runners, 3 medals: 8 × 8 × 8"** → a runner cannot win two medals, so the options shrink (step 3).

## Metrics (HUD)

| key  | label        | meaning                             |
| ---- | ------------ | ----------------------------------- |
| n    | Items        | how many things you choose from     |
| r    | Places       | how many ordered places you fill    |
| ways | Arrangements | number of different ordered results |

## Storyboard

### Step 1 · The question · problem

**Title:** How many different podiums?

**Scene:** Eight runner `counter`s (numbered 1–8, distinct colours) in a row along y ≈ 110. Below, a podium made of three `block`-style steps at x ≈ 300–500: middle tallest "Gold", left "Silver", right "Bronze", each holding "?".

**Body:**

Eight runners are in a final. The first three get gold, silver and bronze.

How many <b>different podiums</b> are possible? A podium is who gets gold, who gets silver and who gets bronze.

**Changes:** `+ 8 runners` · `+ podium with 3 places`

**Metrics:** n = 8 · r = 3 · ways = ?

### Step 2 · A small case first · explore

**Title:** 4 runners, 2 medals

**Scene:** Runners shrink to 4 (A, B, C, D). A `grid` 4 × 4: rows = gold winner (A–D), columns = silver winner (A–D). Diagonal cells (AA, BB, CC, DD) crossed out in tone `error`; the other 12 cells filled with pairs like "A, B". `panel`: "4 × 3 = 12".

**Body:**

Start smaller: 4 runners, only gold and silver. Gold could go to any of 4. Silver goes to someone else: 3 options left.

The grid shows it: 16 cells, but the 4 on the diagonal are impossible (one runner cannot win both). That leaves <b>4 × 3 = 12</b> podiums.

**Changes:** `~ runners 8 → 4` · `+ 4 × 4 grid` · `+ diagonal crossed out` · `+ panel`

**Metrics:** n = 4 · r = 2 · ways = 12

### Step 3 · Predict · predict

**Title:** Back to 8 runners and 3 medals

**Scene:** Grid removed. Three slots (Gold, Silver, Bronze) under the 8 runners, each showing "?".

**Body:**

Use slots. How many runners could take gold? Once gold is taken, how many are left for silver? Then bronze?

**Changes:** `− grid` · `~ runners back to 8` · `+ three slots`

**Metrics:** n = 8 · r = 3 · ways = ?

**Interaction:** `predict`: "How many podiums with 8 runners?" Choices: **336** (correct), 512, 24, 56. Hints: 512 → "That is 8 × 8 × 8, as if one runner could win two medals." · 24 → "That is 4 × 3 × 2. Start from 8 runners." · 56 → "That counts groups of 3 without caring who got which medal. Here gold and silver are different." Reveal: slots fill 8, 7, 6; `panel` "8 × 7 × 6 = 336".

### Step 4 · Name it · derive

**Title:** Count down $r$ times

**Scene:** `panel`: "${}^8P_3 = 8 \times 7 \times 6 = 336$", "${}^nP_r = n \times (n-1) \times \dots$ (r numbers)", "last number = $n - r + 1$". The three slots keep 8, 7, 6 with a brace "3 slots".

**Body:**

An ordered choice of $r$ things from $n$ different things is called a <b>permutation</b>. We write the number of them as ${}^nP_r$ (also $P(n, r)$).

Fill $r$ slots, counting down by 1 each time: ${}^nP_r = n(n-1)(n-2)\cdots$, with exactly $r$ numbers. The last slot has $n - r + 1$ options: $8 - 3 + 1 = 6$. ✓

**Changes:** `~ panel to general rule` · `+ brace over slots`

**Metrics:** n = 8 · r = 3 · ways = 336

### Step 5 · Factorial form · derive

**Title:** Cut a full line-up short

**Scene:** Eight slots in a row: "8 7 6 | 5 4 3 2 1". The first three tinted tone `result`, the last five tone `muted` and labelled "the other 5 runners: 5!". `panel`: "$8! = 8 \times 7 \times 6 \times 5!$", "$8 \times 7 \times 6 = \dfrac{8!}{5!}$", "${}^nP_r = \dfrac{n!}{(n-r)!}$".

**Body:**

Imagine lining up <b>all</b> 8 runners: $8!$ ways. The podium only cares about the first 3 places. The other 5 runners can be in any of $5!$ orders, and the podium does not change.

So $8 \times 7 \times 6 = \dfrac{8!}{5!}$. In general, <b>${}^nP_r = \dfrac{n!}{(n-r)!}$</b>. When $r = n$, this gives $\dfrac{n!}{0!} = n!$, because $0! = 1$.

**Changes:** `+ 8 full slots split 3 | 5` · `~ panel to factorial form`

**Metrics:** n = 8 · r = 3 · ways = 336

### Step 6 · Order matters · insight

**Title:** Swap two winners, new podium

**Scene:** Two podiums side by side: left "Gold A, Silver B, Bronze C", right "Gold C, Silver B, Bronze A". `text` between them "≠". Below, a `group` ring holding A, B, C labelled "team {A, B, C}" with "same team" beside it.

**Body:**

Gold A, silver B, bronze C is <b>not</b> the same result as gold C, silver B, bronze A. Ask the runners! Swapping places gives a different podium, so each order is counted separately.

But if three runners were picked for a relay team with no positions, both lists would be the same team. That is a different kind of count, coming next.

**Callout (warn):** Test: "If I swap two of the chosen items, is it a different result?" Yes → permutation (order matters). No → you are choosing a group, not an order.

**Changes:** `− slots` · `+ two podiums` · `+ team ring`

**Metrics:** n = 3 · r = 3 · ways = 6

### Step 7 · Letters · technique

**Title:** Arranging the letters of MATHS

**Scene:** Five letter tiles M, A, T, H, S (`counter` with letter labels). Five slots fill 5, 4, 3, 2, 1 → "5! = 120". Then a second row of three slots fills 5, 4, 3 → "${}^5P_3 = 60$".

**Body:**

All 5 letters of MATHS are different, so they can be arranged in $5! = $ <b>120</b> ways (most are not real words, but they still count).

If you use only 3 of the letters, in order, there are ${}^5P_3 = 5 \times 4 \times 3 = $ <b>60</b> arrangements.

**Changes:** `− podiums` · `+ letter tiles` · `+ two rows of slots`

**Metrics:** n = 5 · r = 3 · ways = 60

**Interaction:** `input`: "A club of 10 picks a president and a secretary. How many ways?" Answer 90 (tolerance 0).

### Step 8 · Repeated letters · derive

**Title:** BOOK has two O's

**Scene:** Tiles B, O₁, O₂, K (the two O's coloured slightly differently). A `table` of the 24 orders, arranged in 12 rows of 2, where each row pairs an order with the one that swaps O₁ and O₂ (e.g. "BO₁O₂K / BO₂O₁K"). Then the colours fade so both O's look the same and each row merges into one word. `panel`: "4! = 24", "each word counted twice", "24 ÷ 2! = 12".

**Body:**

If the two O's were different, BOOK would have $4! = 24$ arrangements. But swapping the two O's gives the same word, so every word was counted <b>twice</b>.

So there are $24 \div 2 = $ <b>12</b> different arrangements. In general, divide by $k!$ for a letter repeated $k$ times, because that is how many ways the copies could swap among themselves.

**Changes:** `− MATHS tiles` · `+ BOOK tiles` · `+ table of 24 → 12`

**Metrics:** n = 4 · r = 4 · ways = 12

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The 8-runner podium with slots 8 × 7 × 6 = 336, and `text` "${}^nP_r = \dfrac{n!}{(n-r)!}$".

**Body:**

- A <b>permutation</b> is an ordered choice: swapping items gives a new result.
- ${}^nP_r = n(n-1)\cdots(n-r+1)$: fill $r$ slots counting down.
- ${}^nP_r = \dfrac{n!}{(n-r)!}$: a full line-up, ignoring the order of the ones left out.
- Repeated items: divide by $k!$ for each item repeated $k$ times.

**Callout (next):** Next: when order does <b>not</b> matter, like picking a team. You will divide out the orderings.

**Changes:** `− BOOK table` · `+ podium summary`

**Metrics:** n = 8 · r = 3 · ways = 336

## Recap

- Order matters → permutation.
- ${}^nP_r = n(n-1)\cdots(n-r+1) = \dfrac{n!}{(n-r)!}$.
- ${}^nP_n = n!$ (since $0! = 1$).
- With repeats, divide by the factorial of each repeat count.

## Practice

1. Work out ${}^5P_2$. — **Answer:** 20 — _Why:_ $5 \times 4 = 20$.
2. In how many ways can 6 different books be arranged on a shelf? — **Answer:** 720 — _Why:_ $6! = 720$.
3. A club of 10 people chooses a president and a secretary (different people). How many ways? — **Answer:** 90 — _Why:_ ${}^{10}P_2 = 10 \times 9 = 90$.
4. How many 4-digit codes use no digit twice? — **Answer:** 5040 — _Why:_ ${}^{10}P_4 = 10 \times 9 \times 8 \times 7 = 5040$.
5. How many different arrangements are there of the letters of LEVEL? — **Answer:** 30 — _Why:_ $5! = 120$, divide by $2!$ for the two L's and $2!$ for the two E's: $120 \div 4 = 30$.

## Visuals needed

- `counter`: runners with numbers/letters; letter tiles; two copies of a letter with subscripts or tints that can fade to identical.
- `grid`: 4 × 4 with crossed-out diagonal and pair labels.
- New: `podium`: three steps (gold centre/tallest, silver left, bronze right), each can hold a `counter` or "?". (Could be three `block`s, but a named entity reads better.)
- `slot` row (as specified in `counting-principle`): numbers of options, split marker "|" and tint groups.
- `table`: 12 rows × 2 columns that can merge each row into one cell.
- `group`: ring for "same team".
- `panel`: up to 3 lines.

## Next up

`combinations`: when you only care which items are chosen, not their order, divide the permutations by the number of orderings.
