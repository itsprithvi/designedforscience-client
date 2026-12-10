---
id: counting-principle
module: 09-sequences-vectors-matrices
title: The counting principle and factorials
summary: Count outfits, PINs and queues without listing a single one.
level: advanced
minutes: 8
requires: [multiplication-as-repeated-addition]
curricula: [CBSE 11, ICSE 11, IGCSE 0606, IB DP AA HL 1.10, Common Core 7.SP.C.8 / HSS-CP.B.9 (+)]
---

# The counting principle and factorials

## Why this matters

How many different outfits can you make from a few clothes? How many PIN codes can a bank card have? How many ways can 4 friends stand in a queue? Listing them all takes forever. One idea, multiplying choices, answers all three.

## Goals

1. Count combined choices with a tree and a grid (ticks at step 3)
2. Use the counting principle: "this AND then that" multiplies (ticks at step 4)
3. Count arrangements with factorials, $n!$ (ticks at step 7)

## Misconceptions this lesson fixes

- **"3 shirts and 2 trousers make 5 outfits"** → the grid shows every shirt pairs with every pair of trousers: 3 × 2 = 6 (steps 3–4).
- **"0! must be 0"** → the pattern $n! = n \times (n - 1)!$ forces $0! = 1$ (step 8).

## Metrics (HUD)

| key    | label      | meaning                                |
| ------ | ---------- | -------------------------------------- |
| first  | 1st choice | number of options for the first choice |
| second | 2nd choice | number of options for the next choice  |
| total  | Total ways | number of possible results             |

## Storyboard

### Step 1 · The question · problem

**Title:** How many outfits?

**Scene:** Left: three T-shirt `counter`s (icon shirt) at x ≈ 120, y = 120/200/280, coloured red, blue, green. Middle: two trouser `counter`s (icon trousers) at x ≈ 300, y = 160/240, coloured black and grey. Right: `text` "outfits = ?" (tone `unknown`).

**Body:**

You have 3 T-shirts (red, blue, green) and 2 pairs of trousers (black, grey). An outfit is one T-shirt <b>and</b> one pair of trousers.

How many different outfits can you make?

**Changes:** `+ 3 shirts` · `+ 2 trousers` · `+ question`

**Metrics:** first = ? · second = ? · total = ?

### Step 2 · List them with a tree · explore

**Title:** Branch for each choice

**Scene:** A `tree` grows left to right from a root at (80, 225). Level 1: three branches to red, blue, green shirts (x ≈ 260). Level 2: each shirt branches to black and grey (x ≈ 440). Six leaves at x ≈ 600, each with a small outfit picture and a number 1–6.

**Body:**

Draw a branch for each shirt. From each shirt, draw a branch for each pair of trousers. Every path from left to right is one outfit.

Count the ends of the branches: <b>6 outfits</b>.

**Changes:** `− loose counters` · `+ tree with 3 then 6 branches` · `+ leaf numbers`

**Metrics:** first = 3 · second = 2 · total = 6

### Step 3 · Why multiply · derive

**Title:** Every shirt meets every trouser

**Scene:** Tree slides left and fades. A `grid` 3 rows × 2 columns appears at centre: row headers are the 3 shirts, column headers the 2 trousers. Each cell fills with the outfit picture. `text` "3 rows × 2 columns = 6".

**Body:**

Put shirts down the side and trousers across the top. Each cell is one shirt with one pair of trousers, and every possible pair gets exactly one cell.

That is an array with 3 rows of 2, so there are <b>3 × 2 = 6</b> outfits.

**Changes:** `− tree` · `+ 3 × 2 grid of outfits`

**Metrics:** first = 3 · second = 2 · total = 6

### Step 4 · Predict · predict

**Title:** Add shoes

**Scene:** Two shoe `counter`s (white trainers, brown sandals) appear beside the grid. `text` "outfits with shoes = ?".

**Body:**

Now you also choose shoes: trainers or sandals. Every one of the 6 shirt-and-trouser outfits can go with either pair.

How many complete outfits are there now?

**Changes:** `+ 2 shoes` · `~ question`

**Metrics:** first = 6 · second = 2 · total = ?

**Interaction:** `predict`: "How many outfits with shoes?" Choices: **12** (correct), 8, 7. Hints: 8 → "That is 6 + 2. But each of the 6 outfits can take either pair of shoes. That is 6 groups of 2." · 7 → "That is 3 + 2 + 2, adding the items. Count the outfits, not the clothes." Reveal: the grid becomes a stack of 2 layers (one per shoe), 3 × 2 × 2 = 12 cells.

**Callout (warn):** "This AND then that" multiplies. You add only when you pick <b>one or the other</b>, for example a T-shirt OR a jumper.

### Step 5 · The counting principle · insight

**Title:** Multiply the number of options

**Scene:** `panel`: "shirts × trousers × shoes", "3 × 2 × 2 = 12". Three choice "slots" drawn as boxes in a row labelled shirt, trousers, shoes with "3", "2", "2" inside and "×" signs between.

**Body:**

If one choice can be made in $m$ ways, and the next in $n$ ways whatever you picked first, then together there are <b>$m \times n$</b> ways. This is the <b>counting principle</b>. It works for any number of choices in a row.

**Callout (concept):** Draw one box (a "slot") for each choice. Write how many options go in each box. Multiply.

**Changes:** `− grid layers` · `+ three slots` · `+ panel`

**Metrics:** first = 3 · second = 2 · total = 12

### Step 6 · PIN codes · technique

**Title:** How many 4-digit PINs?

**Scene:** Four slots in a row (`grid` 1 × 4, cells 80 px), labelled 1st, 2nd, 3rd, 4th digit. Each fills with "10". `panel`: "10 × 10 × 10 × 10 = 10 000". Below, a `text` "0000, 0001, …, 9999".

**Body:**

A PIN has 4 digits, and each can be any of 0–9: 10 options per slot. Digits may repeat.

So there are $10 \times 10 \times 10 \times 10 = $ <b>10 000</b> PINs. That matches counting 0000 up to 9999.

**Changes:** `− shirt slots` · `+ four digit slots` · `+ panel`

**Metrics:** first = 10 · second = 10 · total = 10 000

**Interaction:** `input`: "How many 3-letter codes can you make from A–Z if letters may repeat?" Answer 17576 (tolerance 0).

### Step 7 · Line them up · derive

**Title:** 4 friends in a queue

**Scene:** Four `counter`s with names Asha, Ben, Chen, Dev at the top. Four slots below (1st, 2nd, 3rd, 4th in the queue). Animation: slot 1 shows "4", one friend moves in; slot 2 "3", next moves in; slot 3 "2"; slot 4 "1". `panel`: "4 × 3 × 2 × 1 = 24", "= 4!".

**Body:**

Who stands first? Any of the 4. Once someone is first, only <b>3</b> people are left for second place, then 2, then 1.

So there are $4 \times 3 \times 2 \times 1 = 24$ queues. Multiplying all the whole numbers from $n$ down to 1 is called <b>$n$ factorial</b>, written $n!$. So $4! = 24$.

**Callout (insight):** The numbers go down because each person can only stand in one place.

**Changes:** `− digit slots` · `+ four friends` · `+ queue slots filling 4, 3, 2, 1` · `~ panel`

**Metrics:** first = 4 · second = 3 · total = 24

### Step 8 · Factorials grow fast · insight

**Title:** From $1!$ to $10!$, and $0!$

**Scene:** `table` with rows n = 1 … 6 and n = 10: n! = 1, 2, 6, 24, 120, 720, …, 3 628 800. Arrows between rows labelled "× 2", "× 3", "× 4", … Then a new top row appears: n = 0, n! = ? which fills with 1. `panel`: "$n! = n \times (n - 1)!$", "$1! = 1 \times 0!$, so $0! = 1$".

**Body:**

Each factorial is the one before times the next number: $5! = 5 \times 4! = 120$. They grow very fast: $10! = 3\,628\,800$.

What about $0!$? The pattern says $1! = 1 \times 0!$. Since $1! = 1$, we need <b>$0! = 1$</b>. It also makes sense: there is exactly one way to line up nobody.

**Changes:** `− friends and slots` · `+ factorial table` · `+ row for 0!`

**Metrics:** first = — · second = — · total = 3 628 800

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Three slot rows stacked: outfits (3 × 2 × 2 = 12), PIN (10 × 10 × 10 × 10 = 10 000), queue (4 × 3 × 2 × 1 = 24).

**Body:**

- <b>Counting principle:</b> $m$ ways, then $n$ ways, gives $m \times n$ ways in total.
- Draw a slot for each choice, write the options in it, multiply.
- If items cannot be reused, the options shrink by 1 each slot.
- $n! = n \times (n - 1) \times \dots \times 1$ counts the ways to line up $n$ things; $0! = 1$.

**Callout (next):** Next: what if only some of the friends get a place, like gold, silver and bronze? That is a permutation.

**Changes:** `− table` · `+ three summary slot rows`

**Metrics:** first = — · second = — · total = —

## Recap

- "This AND then that": multiply the numbers of options.
- "This OR that" (one or the other, not both): add.
- Slots: one box per choice; options shrink if things cannot repeat.
- $n!$ = ways to arrange $n$ different things in a row; $0! = 1$.

## Practice

1. A café has 4 starters and 3 main dishes. How many starter-and-main meals are possible? — **Answer:** 12 — _Why:_ $4 \times 3 = 12$.
2. Work out $5!$. — **Answer:** 120 — _Why:_ $5 \times 4 \times 3 \times 2 \times 1 = 120$.
3. How many 3-letter codes can be made from A–Z if letters may repeat? — **Answer:** 17 576 — _Why:_ $26 \times 26 \times 26 = 17\,576$.
4. In how many ways can 6 runners finish a race (no ties)? — **Answer:** 720 — _Why:_ $6! = 720$.
5. How many 3-digit numbers have all different digits? — **Answer:** 648 — _Why:_ first digit 1–9 (9 ways, it cannot be 0), second any of the 9 digits left (0 is now allowed), third 8 left: $9 \times 9 \times 8 = 648$.

## Visuals needed

- `counter` with icons: shirt, trousers, shoe, person (with name label).
- `tree`: horizontal branching, 2 levels, leaves with small composite pictures and index numbers.
- `grid`: 3 × 2 with row/column header pictures; can stack into 2 layers (drawn as offset copies).
- New: `slot`: an empty box with a caption below ("1st") that shows a number of options and can receive a `counter` sliding into it; slots in a row with "×" between them. (A 1-row `grid` can stand in if needed.)
- `table`: factorial table with arrows between rows.
- `panel`: up to 2 lines.

## Next up

`permutations`: use slots and factorials to count ordered choices, like medal podiums, when only some items get a place.
