---
id: combinations
module: 09-sequences-vectors-matrices
title: "Combinations: order doesn't matter"
summary: Pick a team of 3 from 5 friends, and find the count by removing the orderings.
level: advanced
minutes: 9
requires: [permutations]
curricula: [CBSE 11, ICSE 11, IGCSE 0606, IB DP AA SL 1.9 / HL 1.10, Common Core HSS-CP.B.9 (+)]
---

# Combinations: order doesn't matter

## Why this matters

Picking a quiz team, choosing pizza toppings, shaking hands at a party: in all of these, only <b>who</b> or <b>what</b> is chosen matters, not the order. You can count them once you see that each group hides inside a bigger list of ordered choices.

## Goals

1. See that each group of $r$ appears $r!$ times in the ordered list (ticks at step 3)
2. Derive ${}^nC_r = \dfrac{{}^nP_r}{r!} = \dfrac{n!}{r!\,(n-r)!}$ (ticks at step 5)
3. Use the symmetry ${}^nC_r = {}^nC_{n-r}$ (ticks at step 6)
4. Decide between permutation and combination (ticks at step 7)

## Misconceptions this lesson fixes

- **"Permutations and combinations are the same count"** → the 60 ordered lists collapse into only 10 teams (steps 3–4).
- **"A combination lock uses combinations"** → its code 3-7-1 is different from 1-7-3, so order matters: it is really a permutation (step 7).

## Metrics (HUD)

| key     | label           | meaning                                 |
| ------- | --------------- | --------------------------------------- |
| ordered | Ordered lists   | ways to pick in order (permutations)    |
| repeats | Orders per team | how many orders each group appears in   |
| groups  | Groups          | ways to pick when order does not matter |

## Storyboard

### Step 1 · The question · problem

**Title:** How many different teams?

**Scene:** Five friend `counter`s in a row at y ≈ 120 with name labels Asha, Ben, Chen, Dev, Ela (initials A–E on the circles). Below, a `group` ring with three empty seats labelled "team of 3" and `text` "teams = ?" (tone `unknown`).

**Body:**

Five friends want to enter a quiz, but a team has only 3 members. Nobody in the team has a special role.

How many <b>different teams</b> could they make?

**Changes:** `+ 5 friends` · `+ empty team ring` · `+ question`

**Metrics:** ordered = ? · repeats = ? · groups = ?

### Step 2 · Pick in order first · explore

**Title:** Pretend order matters

**Scene:** Three slots labelled "1st pick", "2nd pick", "3rd pick" fill with 5, 4, 3. `panel`: "${}^5P_3 = 5 \times 4 \times 3 = 60$ ordered lists".

**Body:**

You already know how to count picks <b>in order</b>: 5 choices for the first pick, 4 for the second, 3 for the third.

That gives ${}^5P_3 = 60$ ordered lists. But many of them are the same team.

**Changes:** `+ three slots` · `+ panel`

**Metrics:** ordered = 60 · repeats = ? · groups = ?

### Step 3 · One team, many lists · derive

**Title:** The same team appears 6 times

**Scene:** Slots fade. One row of 6 list cards: ABC, ACB, BAC, BCA, CAB, CBA, all tinted the same colour and enclosed in a `group` ring labelled "team {A, B, C}". `text` "3 × 2 × 1 = 3! = 6".

**Body:**

Take the team Asha, Ben and Chen. In the ordered lists it shows up as ABC, ACB, BAC, BCA, CAB and CBA.

That is every way to order 3 people: <b>$3! = 6$</b>. Every team of 3 appears exactly 6 times among the 60 lists.

**Changes:** `− slots` · `+ 6 list cards for team ABC` · `+ ring`

**Metrics:** ordered = 60 · repeats = 6 · groups = ?

### Step 4 · Predict · predict

**Title:** How many teams?

**Scene:** All 60 list cards appear in a `grid` of 10 rows × 6 columns, each row a different colour. Row labels are "?".

**Body:**

The 60 ordered lists sort into rows. Each row holds the 6 orders of one team.

How many rows, so how many teams, are there?

**Changes:** `+ 10 × 6 grid of all 60 lists`

**Metrics:** ordered = 60 · repeats = 6 · groups = ?

**Interaction:** `predict`: "How many different teams of 3?" Choices: **10** (correct), 60, 20, 15. Hints: 60 → "That counts ABC and CBA as different teams. They are the same 3 people." · 20 → "Each team appears 6 times, not 3. Divide 60 by 6." · 15 → "Check: how many times does each team appear in the 60 lists?" Reveal: each row collapses to a single team card; labels read ABC, ABD, ABE, ACD, ACE, ADE, BCD, BCE, BDE, CDE.

### Step 5 · The formula · derive

**Title:** Divide out the orderings

**Scene:** `panel`: "${}^5C_3 = \binom{5}{3} = \dfrac{{}^5P_3}{3!} = \dfrac{60}{6} = 10$", "${}^nC_r = \dfrac{{}^nP_r}{r!}$", "${}^nC_r = \dfrac{n!}{r!\,(n-r)!}$". The 10 team cards stay on the left.

**Body:**

A choice of $r$ things from $n$ where order does not matter is a <b>combination</b>. We write the count as ${}^nC_r$, or as $\binom{n}{r}$: $n$ on top of $r$ inside tall round brackets, with no fraction line. Both are read "n choose r" and mean the same number.

Count in order, then divide by the $r!$ ways each group can be ordered: <b>${}^nC_r = \dfrac{{}^nP_r}{r!} = \dfrac{n!}{r!\,(n-r)!}$</b>.

**Callout (concept):** Two ways to write the same number: ${}^5C_3 = \binom{5}{3} = 10$. You will meet both in books and on calculators (some calculators show $C(n, r)$ or nCr).

**Changes:** `− grid` · `+ 10 team cards` · `+ panel`

**Metrics:** ordered = 60 · repeats = 6 · groups = 10

### Step 6 · Picking is leaving · insight

**Title:** Choosing 3 to go = choosing 2 to stay

**Scene:** The five friends. For one team, A, B, C move into the team ring while D and E move to a "stays home" ring. A `toggle` swaps the highlight between the two rings. `text` "${}^5C_3 = {}^5C_2 = 10$".

**Body:**

Every time you choose 3 people to go, you have also chosen the 2 who stay. Each team matches exactly one pair left behind.

So ${}^5C_3 = {}^5C_2 = 10$. In general, <b>${}^nC_r = {}^nC_{n-r}$</b>. The formula agrees: swapping $r$ and $n - r$ leaves $\dfrac{n!}{r!\,(n-r)!}$ unchanged.

**Changes:** `− team cards` · `+ "go" and "stay" rings`

**Metrics:** ordered = — · repeats = — · groups = 10

**Interaction:** `toggle`: highlight "go" (3 people) / "stay" (2 people); the count stays 10.

### Step 7 · Which one? · technique

**Title:** Does swapping change the answer?

**Scene:** Three cards in a column, each with a picture and a verdict tag that flips over on reveal: (1) "Handshakes among 6 people" → combination, ${}^6C_2 = 15$. (2) "Lock code of 3 different digits" → permutation, ${}^{10}P_3 = 720$. (3) "3 pizza toppings from 8" → combination, ${}^8C_3 = 56$.

**Body:**

Ask one question: <b>if I swap two chosen items, is it a different result?</b>

A handshake between Asha and Ben is the same as one between Ben and Asha: combination. A lock code 3-7-1 is not the same as 1-7-3: permutation, even though people call it a "combination lock".

**Callout (warn):** Same items, different order, different result → permutation. Same items, any order, same result → combination. Mixing these up is the most common counting mistake.

**Changes:** `− rings` · `+ three example cards`

**Metrics:** ordered = — · repeats = — · groups = —

**Interaction:** `tap`: tap each card to flip it and reveal "order matters" or "order doesn't matter" with its count.

### Step 8 · Two choices at once · technique

**Title:** 3 boys and 2 girls

**Scene:** Two pools of `counter`s: 5 boys (blue), 4 girls (orange). Two rings: "3 boys" and "2 girls". `panel`: "${}^5C_3 = 10$", "${}^4C_2 = 6$", "10 × 6 = 60 teams".

**Body:**

A team needs 3 boys from 5 and 2 girls from 4. Choose the boys: ${}^5C_3 = 10$ ways. Choose the girls: ${}^4C_2 = 6$ ways.

Any boys' group can go with any girls' group, so the counting principle multiplies: <b>10 × 6 = 60</b> teams.

**Changes:** `− example cards` · `+ two pools and rings` · `+ panel`

**Metrics:** ordered = — · repeats = — · groups = 60

**Interaction:** `input`: "How many handshakes if 10 people each shake hands once with everyone else?" Answer 45 (tolerance 0).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The 10 × 6 grid of ordered lists with each row merged into one team, and `text` "${}^nC_r = \dfrac{{}^nP_r}{r!}$".

**Body:**

- A <b>combination</b> is a choice where order does not matter.
- Each group of $r$ appears $r!$ times in the ordered list, so ${}^nC_r = \dfrac{{}^nP_r}{r!} = \dfrac{n!}{r!\,(n-r)!}$.
- Choosing $r$ to take is choosing $n - r$ to leave: ${}^nC_r = {}^nC_{n-r}$.
- Swap test: different result → permutation; same result → combination.

**Callout (next):** Next: these "choose" numbers make a famous triangle, and they are the numbers in front of every term when you expand $(a + b)^n$.

**Changes:** `− pools` · `+ summary grid`

**Metrics:** ordered = 60 · repeats = 6 · groups = 10

## Recap

- Order doesn't matter → combination, written ${}^nC_r$ or $\binom{n}{r}$ ("n choose r").
- ${}^nC_r = \dfrac{{}^nP_r}{r!} = \dfrac{n!}{r!\,(n-r)!}$.
- ${}^nC_r = {}^nC_{n-r}$.
- Use the swap test to choose between ${}^nP_r$ and ${}^nC_r$.

## Practice

1. Work out ${}^4C_2$. — **Answer:** 6 — _Why:_ $\dfrac{4 \times 3}{2 \times 1} = 6$.
2. Work out ${}^6C_3$. — **Answer:** 20 — _Why:_ $\dfrac{6 \times 5 \times 4}{3 \times 2 \times 1} = \dfrac{120}{6} = 20$.
3. 10 people each shake hands once with every other person. How many handshakes? — **Answer:** 45 — _Why:_ a handshake is a pair, order doesn't matter: ${}^{10}C_2 = \dfrac{10 \times 9}{2} = 45$.
4. From 7 people, how many ways to choose (a) a 2-person committee, (b) a captain and a vice-captain? — **Answer:** (a) 21, (b) 42 — _Why:_ (a) ${}^7C_2 = 21$; (b) order matters, ${}^7P_2 = 7 \times 6 = 42$, twice as many.
5. A team of 5 needs 3 boys chosen from 5 boys and 2 girls chosen from 4 girls. How many teams are possible? — **Answer:** 60 — _Why:_ ${}^5C_3 \times {}^4C_2 = 10 \times 6 = 60$.

## Visuals needed

- `counter`: people with initials; two colours for boys/girls pools.
- `slot` row (see `counting-principle`).
- New: `card`: small rounded rectangle with a short label (e.g. "ABC"), tintable; can sit in a `grid`, merge with neighbours in its row into one card, and flip to show a back face (verdict). Used for ordered lists and example cards.
- `grid`: 10 × 6 of cards; rows collapse.
- `group`: rings "team", "go", "stay".
- `toggle`, `tap`, `input` as described.
- `panel`: up to 3 lines.

## Next up

`binomial-theorem`: arrange the ${}^nC_r$ numbers into Pascal's triangle and use them to expand $(a + b)^n$ in one go.
