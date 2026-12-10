---
id: prime-factorisation
module: 01-number-sense
title: Factor trees
summary: Split any number again and again until only primes are left. However you split, you always reach the same primes.
level: beginner
minutes: 8
requires: [prime-and-composite, factors-and-multiples]
curricula:
  [CBSE 6, CBSE 10, ICSE 6, Cambridge Lower Secondary 8, IGCSE, IB MYP 2, Common Core 6.NS.4]
---

# Factor trees

## Why this matters

Every composite number can be split into smaller factors. Keep splitting and you end up with primes that cannot be split any more. They are like the basic bricks that every number is built from. In this lesson you build factor trees, and see that each number has its own recipe of primes.

## Goals

1. Split a number with a factor tree until every leaf is prime (ticks at step 3)
2. Write the prime factorisation and check it by multiplying (ticks at step 4)
3. Explain why every tree ends, and see that every tree gives the same primes (ticks at step 6)
4. Use repeated division as a second method (ticks at step 8)

## Misconceptions this lesson fixes

- **Stopping at a composite leaf** (e.g. leaving a 6) → every leaf must be prime; a 6 still splits (step 7).
- **Splitting off 1 × 60** → that does not make anything smaller, so the tree never ends (step 7).
- **"Different trees give different answers"** → the shapes differ but the primes are always the same (step 5).

## Metrics (HUD)

| key    | label        | meaning                                  |
| ------ | ------------ | ---------------------------------------- |
| n      | Number       | the number being factorised              |
| leaves | Prime leaves | primes found at the ends of the branches |
| check  | Check        | the leaves multiplied back together      |

## Storyboard

### Step 1 · The question · problem

**Title:** Which primes is 60 built from?

**Scene:** `text` large: "60 = ? × ? × …" (tone unknown). A row of small prime chips at the bottom as a "brick tray": 2, 3, 5, 7, 11, 13.

**Body:**

A <b>prime</b> has exactly two factors, so it cannot be split into smaller factors. A composite number can.

So can every number be built by multiplying primes together? And if so, which primes make 60?

**Changes:** `+ question 60 = ? × ? × …` · `+ tray of prime chips`

**Metrics:** n = 60 · leaves = ? · check = ?

### Step 2 · First split · explore

**Title:** Split 60 into any factor pair

**Scene:** `tree` factor tree: root node "60" at the top. Two branches down to "6" and "10". Neither leaf is circled yet.

**Body:**

Pick any factor pair of 60 except 1 × 60. Here, $60 = 6 \times 10$. Draw two branches down from 60.

This is a <b>factor tree</b>. The numbers at the ends of the branches are its <b>leaves</b>.

**Changes:** `+ root 60 with branches to 6 and 10`

**Metrics:** n = 60 · leaves = ? · check = ?

### Step 3 · Keep splitting · explore

**Title:** Split again until every leaf is prime

**Scene:** "6" branches to "2" and "3"; "10" branches to "2" and "5". The four new leaves are circled (tone result) as primes. Matching chips in the tray light up.

**Body:**

6 is composite, so split it: $6 = 2 \times 3$. 10 is composite too: $10 = 2 \times 5$.

Now every leaf is prime: 2, 3, 2 and 5. Circle them. A prime can't split, so <b>the tree is finished</b>.

**Changes:** `+ branches 6 → 2, 3 and 10 → 2, 5` · `~ prime leaves circled`

**Metrics:** n = 60 · leaves = 2, 3, 2, 5 · check = ?

### Step 4 · Write it down · technique

**Title:** The prime factorisation of 60

**Scene:** The circled leaves drop into a line, sorted: "2 × 2 × 3 × 5". `panel`: "2 × 2 = 4", "4 × 3 = 12", "12 × 5 = 60 ✓". `text` q: "60 = 2 × 2 × 3 × 5" (tone result).

**Body:**

Write the leaves as one multiplication, smallest first: $60 = 2 \times 2 \times 3 \times 5$. This is the <b>prime factorisation</b> of 60.

Check it by multiplying back: $2 \times 2 = 4$, $4 \times 3 = 12$, $12 \times 5 = 60$.

**Changes:** `+ sorted leaves 2 × 2 × 3 × 5` · `+ panel check`

**Metrics:** n = 60 · leaves = 2, 2, 3, 5 · check = 60

### Step 5 · A different tree · predict

**Title:** Start with 4 × 15 instead. What happens?

**Scene:** A second `tree` appears to the right: 60 → 4 and 15; 4 → 2 and 2; 15 → 3 and 5. Its leaves are revealed after the prediction and sorted: "2 × 2 × 3 × 5". Both sorted rows line up and glow.

**Body:**

Try a different first split: $60 = 4 \times 15$. Then $4 = 2 \times 2$ and $15 = 3 \times 5$.

The tree has a different shape, but the leaves are <b>the same primes</b>: two 2s, one 3, one 5.

**Changes:** `+ second tree starting 4 × 15` · `+ its sorted leaves`

**Metrics:** n = 60 · leaves = 2, 2, 3, 5 · check = 60

**Interaction:** `predict`: "If you start with 60 = 4 × 15, which primes will the leaves be?" Choices: 2, 2, 3, 5 · 2, 3, 5 · 4, 3, 5. Correct: 2, 2, 3, 5. Hints: "2, 3, 5" → "Multiply them: 2 × 3 × 5 = 30, not 60. One prime is missing." · "4, 3, 5" → "4 is not prime: it still splits into 2 × 2."

### Step 6 · Why it always works · derive

**Title:** Every tree ends, and always with the same primes

**Scene:** Tree for 60 (6 × 10 version) with each level labelled by its numbers getting smaller: "60" → "6, 10" → "2, 3, 2, 5". A down arrow beside it: "numbers shrink, but never below 2". `text` below: "Every whole number above 1 has exactly one prime factorisation."

**Body:**

Why does a tree always finish? Each split turns a number into two <b>smaller</b> numbers, each at least 2. Numbers can't keep shrinking forever without going below 2, so the splitting must stop. It stops only when no leaf can split, which means every leaf is prime.

You also saw that different trees gave the same primes. That is always true. Mathematicians have proved that <b>every whole number bigger than 1 has exactly one set of prime factors</b>. It is called the Fundamental Theorem of Arithmetic.

**Callout (insight):** Each number has its own unique prime "recipe", like a fingerprint.

**Changes:** `− second tree` · `+ "shrinking" labels` · `+ theorem statement`

**Metrics:** n = 60 · leaves = 2, 2, 3, 5 · check = 60

**Interaction:** `toggle`: first split 6 × 10 / 4 × 15 / 2 × 30 / 3 × 20. The tree redraws each time; the sorted leaf row "2 × 2 × 3 × 5" never changes.

### Step 7 · Common mistakes · insight

**Title:** Two ways a tree goes wrong

**Scene:** Two small trees, side by side, each with a red ✗. Left: 60 → 2 and 30; 30 → 5 and 6; leaves 2, 5, 6 with "6" flashing red: "not prime yet". Right: 60 → 1 and 60; 60 → 1 and 60 … repeating, labelled "never ends".

**Body:**

Left: someone stopped with a 6 still on the tree. 6 is not prime, so it must split into $2 \times 3$. Then the leaves are 2, 5, 2 and 3: the same primes as before.

Right: splitting $60 = 1 \times 60$ gives back 60 itself. Nothing gets smaller, so the tree goes on forever. 1 is not prime and never appears as a leaf.

**Callout (warn):** Only stop when <b>every</b> leaf is prime. Never use 1 as a branch.

**Changes:** `+ tree with a composite leaf` · `+ tree using 1 × 60`

**Metrics:** n = 60 · leaves = ? · check = ?

### Step 8 · Repeated division · technique

**Title:** A second method: divide by primes in order

**Scene:** Mistake trees removed. A division ladder `panel` for 84: "2 | 84", "2 | 42", "3 | 21", "7 | 7", " | 1". The divisors in the left column are highlighted and collected: "84 = 2 × 2 × 3 × 7". Beside it, the matching `tree` (84 → 2, 42 → 2, 21 → 3, 7) grows one branch per ladder line.

**Body:**

Many schools use a ladder instead of a tree. Divide by the smallest prime that works, write the answer below, and repeat. 84 ÷ 2 = 42, 42 ÷ 2 = 21, 21 ÷ 3 = 7, and 7 ÷ 7 = 1.

The primes down the left side are the factorisation: $84 = 2 \times 2 \times 3 \times 7$. It is the same as a tree that always splits off the smallest prime.

**Changes:** `− mistake trees` · `+ division ladder for 84` · `+ matching tree`

**Metrics:** n = 84 · leaves = 2, 2, 3, 7 · check = 84

**Interaction:** `input`: the learner types each next line of the ladder (42, 21, 7, 1); a wrong entry shakes with the hint "Divide by the same prime again if it still works."

### Step 9 · What it tells you · insight

**Title:** Every factor is made from the same bricks

**Scene:** "60 = 2 × 2 × 3 × 5" with the four prime chips. Chips snap together in different sub-groups: "2 × 2 × 3 = 12 ✓ factor", "3 × 5 = 15 ✓ factor", "2 × 5 = 10 ✓ factor". A "7" chip tries to join and bounces off: "no 7 brick, so 7 is not a factor".

**Body:**

Any factor of 60 is built from some of the same bricks. $2 \times 2 \times 3 = 12$ is a factor. So is $3 \times 5 = 15$.

7 is not among the bricks, so 7 cannot be a factor of 60. So the prime factorisation tells you <b>every factor</b>: each one is built from some of these bricks, and nothing else divides the number.

**Changes:** `− ladder` · `+ prime chips grouping into factors` · `+ 7 chip bouncing off`

**Metrics:** n = 60 · leaves = 2, 2, 3, 5 · check = 60

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The two trees for 60 side by side, both feeding the row "2 × 2 × 3 × 5".

**Body:**

- Split a number into any factor pair (not 1 × itself), then split again.
- Stop when every leaf is prime. Write the leaves, smallest first.
- Check by multiplying back.
- Every tree ends, and every tree gives the same primes.
- Repeated division by the smallest prime gives the same answer.

**Callout (next):** Next: comparing two prime recipes to find the HCF and LCM.

**Changes:** `~ summary view`

**Metrics:** n = 60 · leaves = 2, 2, 3, 5 · check = 60

## Recap

- A factor tree splits a number until every leaf is prime.
- Prime factorisation: the leaves multiplied, smallest first ($60 = 2 \times 2 \times 3 \times 5$).
- Every whole number above 1 has exactly one prime factorisation.
- Every factor of a number is built from some of its prime factors.

## Practice

1. Write the prime factorisation of 18. — **Answer:** $2 \times 3 \times 3$ — _Why:_ $18 = 2 \times 9$ and $9 = 3 \times 3$.
2. Write the prime factorisation of 100. — **Answer:** $2 \times 2 \times 5 \times 5$ — _Why:_ $100 = 10 \times 10$, and each $10 = 2 \times 5$.
3. Use repeated division to factorise 90. — **Answer:** $2 \times 3 \times 3 \times 5$ — _Why:_ $90 \to 45 \to 15 \to 5 \to 1$, dividing by 2, 3, 3, 5.
4. Write the prime factorisation of 360. — **Answer:** $2 \times 2 \times 2 \times 3 \times 3 \times 5$ — _Why:_ $360 = 36 \times 10 = (2 \times 2 \times 3 \times 3) \times (2 \times 5)$.
5. $210 = 2 \times 3 \times 5 \times 7$. A baker wants to pack 210 biscuits in equal boxes of between 2 and 10 biscuits. Which box sizes work? — **Answer:** 2, 3, 5, 6, 7, 10 — _Why:_ each is built from the bricks ($6 = 2 \times 3$, $10 = 2 \times 5$); 4, 8 and 9 need a second 2 or a second 3, which 210 doesn't have.

## Visuals needed

- `tree`: factor tree growing branch by branch; prime leaves circled; composite leaves flashable red; a "repeating forever" variant; toggle between first splits with the sorted leaf row fixed.
- `panel`: multiply-back check and the division ladder (with `input` per line).
- Prime chips (`counter` with number labels) that sort into a row and snap into sub-groups; a chip that bounces off.

## Next up

`hcf-and-lcm`: put the prime factors of two numbers in a Venn diagram to find their highest common factor and lowest common multiple.
