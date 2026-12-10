---
id: sequences-and-patterns
module: 09-sequences-vectors-matrices
title: Sequences and the nth term
summary: Find the 50th shape in a matchstick pattern without building the first 49.
level: advanced
minutes: 8
requires: [substitution]
curricula: [CBSE 8, ICSE 8, IGCSE 0580 (sequences), IB MYP 3, Common Core 8.F / HSF-BF.A.2]
---

# Sequences and the nth term

## Why this matters

Patterns are everywhere: seats in a stadium, tiles on a floor, money saved each week. If you can find the rule behind a pattern, you can jump straight to the 50th or the 1000th step without counting all the ones before it.

## Goals

1. Name a sequence, its terms and their positions (ticks at step 2)
2. Find the term-to-term rule from the differences (ticks at step 3)
3. Build and use a position-to-term rule, the nth term (ticks at step 6)
4. Check whether a number belongs to a sequence (ticks at step 8)

## Misconceptions this lesson fixes

- **"The pattern goes up by 3, so the rule is n + 3"** → testing n + 3 at position 2 gives 5, but the real term is 7; the jump of 3 happens once per position, so it is 3 × n (step 7).
- **"To find the 50th term you must list all 50"** → the nth-term rule jumps straight there (step 6).

## Metrics (HUD)

| key  | label      | meaning                               |
| ---- | ---------- | ------------------------------------- |
| n    | Position   | which shape we are looking at         |
| term | Sticks     | how many matchsticks that shape needs |
| diff | Difference | how many sticks each new shape adds   |

## Storyboard

### Step 1 · The question · problem

**Title:** How many matchsticks for 50 squares?

**Scene:** Three matchstick pictures in a row along y ≈ 160. Each `segment` is a matchstick (tone `given`, length 40). Shape 1 at x ≈ 100: one square (4 sticks). Shape 2 at x ≈ 260: two squares side by side sharing a stick (7 sticks). Shape 3 at x ≈ 460: three squares in a row (10 sticks). Under each shape, `text` labels "1", "2", "3" and stick counts "4", "7", "10". At x ≈ 700, `text` "50 squares → ? sticks" (tone `unknown`, size 28).

**Body:**

Here are squares made from matchsticks, laid in a row. One square needs 4 sticks. Two squares need 7. Three squares need 10.

How many sticks would you need for a row of <b>50 squares</b>? You could build all 50… but there is a faster way.

**Changes:** `+ three matchstick shapes` · `+ question "50 squares → ? sticks"`

**Metrics:** n = ? · term = ? · diff = ?

### Step 2 · Name it · explore

**Title:** A list in order is a sequence

**Scene:** Shapes shrink and move up to y ≈ 90. Below them, a `table` at y ≈ 260 with two rows: "Position (n)" 1, 2, 3, 4, 5 and "Sticks" 4, 7, 10, ?, ?. The first three columns line up under the three shapes.

**Body:**

Write the stick counts in order: 4, 7, 10, … A list of numbers in a set order is called a <b>sequence</b>. Each number in it is a <b>term</b>.

Every term has a <b>position</b>: first, second, third. We use the letter $n$ for the position. So when $n = 3$, the term is 10.

**Callout (concept):** Sequence = an ordered list. Term = one number in the list. Position $n$ = where it sits in the list.

**Changes:** `+ table: position n and sticks`

**Metrics:** n = 3 · term = 10 · diff = ?

### Step 3 · Differences · explore

**Title:** What gets added each time?

**Scene:** Between each pair of table cells in the "Sticks" row, a `jump` arcs over the top labelled "+3" (from 4 to 7, from 7 to 10). In shape 3, the three newest sticks (top, bottom, right side of the last square) glow in tone `result`.

**Body:**

From 4 to 7 is +3. From 7 to 10 is +3. Look at the pictures: each new square adds a top stick, a bottom stick and a right-hand stick. That is 3 sticks every time.

The rule "add 3 to get the next term" is called the <b>term-to-term rule</b>. The amount added is the <b>difference</b>.

**Changes:** `+ jumps "+3" between terms` · `~ newest 3 sticks highlighted`

**Metrics:** n = 3 · term = 10 · diff = 3

### Step 4 · Predict · predict

**Title:** What is the 10th term?

**Scene:** Table extends to 10 columns; columns 4–10 show "?". The "+3" jumps continue faintly along the row.

**Body:**

Use the term-to-term rule. Keep adding 3, starting from 10 at position 3.

How many sticks does shape 10 need?

**Changes:** `+ table columns 4–10 with ?`

**Metrics:** n = 10 · term = ? · diff = 3

**Interaction:** `predict`: "How many sticks for 10 squares?" Choices: **31** (correct), 30, 13, 40. Hints: 30 → "Count your +3 jumps again. From position 1 to position 10 there are 9 jumps, starting at 4." · 13 → "13 is the 4th term. Keep going to position 10." · 40 → "That would be 10 squares with 4 separate sticks each. Neighbouring squares share a stick." Reveal: cells fill 13, 16, 19, 22, 25, 28, 31.

### Step 5 · Why the rule · derive

**Title:** Count the sticks a smarter way

**Scene:** Back to shape 3 drawn large at centre (x 250–550, y 150–270). The leftmost vertical stick turns tone `given` (grey-blue) and gets label "1". The other 9 sticks are ringed into three `group`s of 3 (top + bottom + right of each square), each labelled "3". A `panel` at right, line 1: "Shape 3 = 1 + 3 + 3 + 3".

**Body:**

Take the first stick on the left on its own. Every square then adds its own top, bottom and right side: <b>3 sticks per square</b>.

Shape 3 is 1 + 3 + 3 + 3 = 1 + 3 × 3 = 10. Shape 50 would be 1 stick plus 50 groups of 3.

**Changes:** `~ shape 3 enlarged` · `+ first stick marked "1"` · `+ three groups of 3` · `+ panel line 1`

**Metrics:** n = 3 · term = 10 · diff = 3

### Step 6 · The nth term · derive

**Title:** A rule that jumps to any position

**Scene:** `panel` adds line 2: "Shape n = 1 + 3 × n", line 3: "nth term = 3n + 1". A `slider` for n (1 to 12) sits under the picture; the matchstick row redraws with n squares, groups of 3 update, and a `text` shows "3 × n + 1 = …".

**Body:**

For shape $n$ there are $n$ squares, so the sticks are $1 + 3 \times n$. We write it as <b>$3n + 1$</b>, the <b>nth term</b>: a position-to-term rule.

Check it: $n = 3$ gives $3 \times 3 + 1 = 10$. ✓ Now substitute $n = 50$: $3 \times 50 + 1 = 151$ sticks.

**Callout (insight):** The difference (3) becomes the number in front of $n$. The extra 1 is the stick that starts the row.

**Changes:** `+ panel lines 2–3` · `+ slider for n`

**Metrics:** n = 50 · term = 151 · diff = 3

**Interaction:** `slider` bound to n (1–12): the row redraws with n squares, the term metric updates to 3n + 1.

### Step 7 · A common trap · insight

**Title:** "Add 3" does not mean "n + 3"

**Scene:** `table` with columns n = 1, 2, 3. Two rows compare: "real sticks" 4, 7, 10 and "n + 3" 4, 5, 6. Mismatched cells (5 and 6) flash tone `error`. `text` "3n + 1 → 4, 7, 10 ✓" below in tone `result`.

**Body:**

A very common mistake is to see "+3" and write the rule as $n + 3$. It works for the first term (4) but then gives 5 and 6, not 7 and 10.

The 3 is added <b>once for every square</b>, so it must be multiplied by $n$. Always test your rule on two or three terms.

**Callout (warn):** The difference goes <b>in front of</b> $n$ (3n), not after it (n + 3).

**Changes:** `+ comparison row "n + 3"` · `+ error highlights on 5 and 6`

**Metrics:** n = 3 · term = 10 · diff = 3

### Step 8 · Is it in there? · technique

**Title:** Can you use exactly 100 sticks? Or 200?

**Scene:** `panel` lines: "100 − 1 = 99 = 3 × 33 ✓ → shape 33", "200 − 1 = 199 = 3 × 66 + 1 ✗". A `numberLine` from 0 to 210 at y ≈ 360 with dots at every term 4, 7, 10, …; 100 lands on a dot (tone `result`), 200 lands between 199 and 202 (tone `error`).

**Body:**

Every term is 1 more than a multiple of 3. So take away the starting 1 and see if 3 divides the rest.

$100 - 1 = 99 = 3 \times 33$, so 100 sticks make <b>shape 33</b>. But $200 - 1 = 199$, and 3 does not divide 199 exactly. So 200 is <b>not</b> in the sequence: it falls between 199 and 202.

**Changes:** `+ panel with two checks` · `+ number line with term dots`

**Metrics:** n = 33 · term = 100 · diff = 3

**Interaction:** `input`: "Which shape uses 100 sticks?" Answer 33 (tolerance 0).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The `table` (positions 1–5, terms 4, 7, 10, 13, 16) with "+3" jumps, and `text` "nth term = 3n + 1" in tone `result`.

**Body:**

- A <b>sequence</b> is a list of numbers in order; each one is a <b>term</b> at position $n$.
- The <b>term-to-term rule</b> tells you how to get the next term.
- The <b>nth term</b> is a position-to-term rule: substitute $n$ to jump straight to any term.
- If the difference is always $d$, the nth term starts with $d \times n$. Find the rest by checking $n = 1$.

**Callout (next):** Next: sequences that always add the same amount have a name, and a quick way to add them all up.

**Changes:** `− panel` · `− number line` · `~ table back to 5 columns`

**Metrics:** n = 50 · term = 151 · diff = 3

## Recap

- A sequence is an ordered list; each number is a term at position $n$.
- Differences between terms give the term-to-term rule.
- The nth term lets you find any term by substituting $n$.
- A constant difference $d$ gives an nth term $dn + (\text{something})$; test it on the first few terms.
- A number is in the sequence only if some whole-number position gives it.

## Practice

1. Write the next two terms: 5, 9, 13, 17, … — **Answer:** 21, 25 — _Why:_ the difference is +4, so 17 + 4 = 21 and 21 + 4 = 25.
2. Find the nth term of 2, 4, 6, 8, … — **Answer:** $2n$ — _Why:_ difference 2 gives $2n$; at $n = 1$, $2 \times 1 = 2$ ✓, so nothing extra is needed.
3. Find the nth term of 5, 9, 13, 17, … — **Answer:** $4n + 1$ — _Why:_ difference 4 gives $4n$; $4 \times 1 = 4$ but the first term is 5, so add 1.
4. Find the 100th term of 7, 12, 17, 22, … — **Answer:** 502 — _Why:_ nth term is $5n + 2$, and $5 \times 100 + 2 = 502$.
5. A hall has 12 seats in row 1, and each row has 2 more seats than the row in front. How many seats are in row 25? Is there a row with exactly 41 seats? — **Answer:** 60 seats; no — _Why:_ nth term $2n + 10$, so row 25 has $50 + 10 = 60$; every term is even, so 41 never appears.

## Visuals needed

- `segment`: matchstick style (thick, rounded ends, tone switchable); shapes built from 4 + 3(n − 1) segments, redrawn from n.
- `table`: two rows, up to 10 columns, cells that can show "?", fill in, and flash `error`.
- `jump`: small arcs between neighbouring table cells with a label ("+3").
- `group`: ring around 3 segments.
- `panel`: up to 3 lines revealed one per step.
- `numberLine` with dots: range 0–210, dots at 4, 7, 10, …, highlight a chosen value.
- `slider` on n driving the matchstick row and the term metric.

## Next up

`arithmetic-progressions`: sequences that add the same amount every time are arithmetic progressions, and you will find a neat way to add up all their terms at once.
