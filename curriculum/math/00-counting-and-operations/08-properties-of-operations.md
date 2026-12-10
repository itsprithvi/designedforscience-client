---
id: properties-of-operations
module: 00-counting-and-operations
title: Order, grouping and splitting rules
summary: Three rules let you rearrange any sum or product into a friendlier one, and pictures show why each one must be true.
level: beginner
minutes: 9
requires: [multiplication-as-repeated-addition, subtraction-as-taking-away, division-as-sharing]
curricula: [CBSE 3–6, ICSE 4–6, Cambridge Primary 3–5, IB PYP / MYP 1, Common Core 1.OA.3, 3.OA.5]
---

# Order, grouping and splitting rules

## Why this matters

Say you know your 5 times table and your 2 times table, but 6 × 7 has slipped your mind. You can still find it, without counting 42 dots. People who are "fast at maths" mostly rearrange calculations into friendlier ones. This lesson shows the three rules that make that allowed, and why each one is true.

## Goals

1. Order doesn't matter for + and × (the commutative property) (ticks at step 3)
2. Order does matter for − and ÷ (ticks at step 4)
3. Grouping doesn't matter for + and × (the associative property) (ticks at step 6)
4. Splitting a multiplication into two smaller ones (the distributive property) (ticks at step 7)

## Misconceptions this lesson fixes

- **Every operation lets you swap the numbers** → 7 − 3 and 3 − 7 are different; 12 ÷ 3 and 3 ÷ 12 are different (step 4).
- **Brackets don't change anything** → for subtraction and division they do: (10 − 4) − 2 = 4 but 10 − (4 − 2) = 8 (step 5).
- **6 × 7 must be memorised or counted** → split it into 6 × 5 and 6 × 2 (step 7).

## Metrics (HUD)

| key    | label  | meaning                        |
| ------ | ------ | ------------------------------ |
| part1  | Part 1 | first part of the calculation  |
| part2  | Part 2 | second part of the calculation |
| result | Result | the final answer               |

## Storyboard

### Step 1 · Forgotten fact · problem

**Title:** Can you find 6 × 7 using only your 5s and 2s?

**Scene:** A `grid` array of 6 rows × 7 columns of dots (`array`), all grey. A `text` "6 × 7 = ?" in tone `unknown`. Two small cards in the corner: "I know: 6 × 5 = 30" and "I know: 6 × 2 = 12".

**Body:**

You remember 6 × 5 = 30 and 6 × 2 = 12. But 6 × 7? Gone.

Is there a way to get 6 × 7 from the facts you do know? There is. First we need three rules about how numbers can be moved around.

**Changes:** `+ 6 × 7 array` · `+ "6 × 7 = ?"` · `+ two known-fact cards`

**Metrics:** part1 = ? · part2 = ? · result = ?

### Step 2 · Order for adding · derive

**Title:** Order doesn't matter when you add

**Scene:** Array fades to the side. A row of beads: 3 red then 5 blue, labelled "3 + 5". The row rotates half a turn so it reads 5 blue then 3 red: "5 + 3". Both labels show "= 8".

**Body:**

Here are 3 red beads and 5 blue beads in a row: 3 + 5. Spin the row around. Now it reads 5 + 3.

Not one bead was added or removed, so the total is still 8. That works for any two numbers: <b>a + b = b + a</b>. Mathematicians call this the <b>commutative property</b> of addition ("commute" means to travel, here to swap places).

**Changes:** `~ array moves aside` · `+ bead row 3 + 5` · `~ row spins to 5 + 3`

**Metrics:** part1 = 3 · part2 = 5 · result = 8

### Step 3 · Order for multiplying · derive

**Title:** Order doesn't matter when you multiply

**Scene:** A 3 × 5 `grid` array rotates a quarter turn to become 5 × 3. Labels "3 × 5 = 15" and "5 × 3 = 15".

**Body:**

You saw this with arrays. 3 rows of 5, turned on its side, is 5 rows of 3. Same dots, so the same total, 15.

So <b>a × b = b × a</b>. Multiplication is commutative too.

**Changes:** `− bead row` · `+ 3 × 5 array rotating to 5 × 3`

**Metrics:** part1 = 3 · part2 = 5 · result = 15

### Step 4 · Subtract and divide · predict

**Title:** Can you swap the numbers in 7 − 3?

**Scene:** Two cards. "7 − 3": 7 counters, 3 crossed out, 4 left. "3 − 7": 3 counters, then 7 crosses, the last 4 crosses hanging over empty space marked "?". Below, "12 ÷ 3 = 4" (12 counters in 3 groups of 4) beside "3 ÷ 12" (3 counters, 12 empty plates, "?").

**Body:**

Does swapping work for subtraction? Is 7 − 3 the same as 3 − 7?

After the reveal: no. 7 − 3 = 4. But 3 − 7 asks you to take 7 from only 3. Whatever its answer is (you will meet numbers below zero later), it is not 4. Division is the same: 12 ÷ 3 = 4, but 3 ÷ 12 shares 3 things among 12 people, and nobody gets a whole one.

**Callout (warn):** The swap rule is only for + and ×. Never swap the numbers in a subtraction or a division.

**Changes:** `− array` · `+ subtraction cards` · `+ division cards`

**Metrics:** part1 = 7 · part2 = 3 · result = 4

**Interaction:** `predict`: "Is 7 − 3 the same as 3 − 7?" Choices: (a) yes, both are 4 (b) no ✔. Hint for (a): "Start with 3 counters and try to cross out 7. Do you get 4 left?"

### Step 5 · Brackets · technique

**Title:** Brackets mean "do this part first"

**Scene:** Beads: 2 red, 3 blue, 4 green in a row. First grouping: a `group` ring around red + blue, labelled "(2 + 3) + 4 → 5 + 4 = 9". Then the ring slides to enclose blue + green: "2 + (3 + 4) → 2 + 7 = 9". The beads never move.

**Body:**

<b>Brackets</b> ( ) mark the part to work out first. (2 + 3) + 4 means: do 2 + 3 = 5, then add 4. You get 9.

2 + (3 + 4) means: do 3 + 4 = 7, then add 2. Still 9. The ring moved, but the beads did not. So for addition, <b>how you group doesn't change the total</b>. This is the <b>associative property</b>.

**Callout (tip):** Grouping does matter for subtraction: (10 − 4) − 2 = 6 − 2 = 4, but 10 − (4 − 2) = 10 − 2 = 8. Division too: (12 ÷ 6) ÷ 2 = 1, but 12 ÷ (6 ÷ 2) = 4.

**Changes:** `− cards` · `+ 9-bead row` · `+ bracket ring that slides from (2 + 3) to (3 + 4)`

**Metrics:** part1 = 5 · part2 = 4 · result = 9

### Step 6 · Grouping for multiplying · derive

**Title:** Grouping doesn't matter when you multiply

**Scene:** Two trays (`tray1`, `tray2`), each holding a 3 × 4 `grid` array of dots. Toggle between two readings. Reading A: the trays stack into one tall 6 × 4 array: "(2 × 3) × 4 = 6 × 4 = 24". Reading B: each tray is a block of 12: "2 × (3 × 4) = 2 × 12 = 24".

**Body:**

Here are 2 trays, each with 3 rows of 4 dots. Count them two ways.

Way A: 2 trays of 3 rows makes 6 rows, and 6 rows of 4 is 24. That is (2 × 3) × 4. Way B: each tray has 3 × 4 = 12, and 2 trays of 12 is 24. That is 2 × (3 × 4). Same dots, same 24. <b>Multiplication is associative</b> too.

**Changes:** `− bead row` · `+ two trays of 3 × 4 dots` · `~ trays alternate between "6 rows" and "2 blocks of 12"`

**Metrics:** part1 = 6 · part2 = 4 · result = 24

**Interaction:** `toggle`: "(2 × 3) × 4" / "2 × (3 × 4)". The scene regroups the same 24 dots; metrics show part1/part2 = 6/4 or 2/12, result 24 both times.

### Step 7 · Splitting · prove

**Title:** Split 6 × 7 into pieces you know

**Scene:** Back to the 6 × 7 array from step 1. A vertical cut `segment` slices it after column 5. The left block (6 × 5) turns blue, labelled "6 × 5 = 30"; the right block (6 × 2) turns orange, labelled "6 × 2 = 12". Panel: "6 × 7 = 6 × 5 + 6 × 2 = 30 + 12 = 42". The step-1 "?" becomes "42".

**Body:**

Cut the 6 × 7 array after the fifth column. On the left: 6 rows of 5, which is 30. On the right: 6 rows of 2, which is 12. No dot was lost in the cut, so the whole array is 30 + 12 = <b>42</b>.

7 split into 5 + 2, so 6 × 7 split into 6 × 5 plus 6 × 2. This is the <b>distributive property</b>: 6 × (5 + 2) = 6 × 5 + 6 × 2. The multiplication is "distributed" to each part.

**Callout (insight):** You can split either number any way you like. 6 × 7 is also 3 × 7 + 3 × 7 = 21 + 21 = 42.

**Changes:** `− trays` · `+ 6 × 7 array` · `+ cut line after column 5` · `~ blocks coloured and labelled` · `~ "?" → "42"`

**Metrics:** part1 = 30 · part2 = 12 · result = 42

### Step 8 · Put them to work · technique

**Title:** Rearrange to make it friendlier

**Scene:** `panel` with two worked examples revealed line by line. Example 1: "25 + 38 + 75" → "25 + 75 + 38" (swap) → "(25 + 75) + 38" (group) → "100 + 38 = 138". Example 2: "4 × 7 × 25" → "7 × 4 × 25" → "7 × (4 × 25)" → "7 × 100 = 700".

**Body:**

The rules let you rearrange a sum or product into a friendlier order. In 25 + 38 + 75, put 25 and 75 together first: they make 100. Then 100 + 38 = <b>138</b>.

In 4 × 7 × 25, group 4 and 25: 4 × 25 = 100. Then 7 × 100 = <b>700</b>. Look for pairs that make 10, 100 or 1000.

**Changes:** `− array` · `+ panel with two worked examples`

**Metrics:** part1 = 100 · part2 = 38 · result = 138

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The split 6 × 7 array beside a `panel` of the three rules.

**Body:**

- <b>Order</b> (commutative): a + b = b + a and a × b = b × a. Not for − or ÷.
- <b>Grouping</b> (associative): (a + b) + c = a + (b + c), and the same for ×. Not for − or ÷.
- <b>Splitting</b> (distributive): a × (b + c) = a × b + a × c.
- <b>Brackets</b> mean "work this out first".

**Callout (next):** Next: which numbers can be split into pairs with none left over? Even and odd numbers.

**Changes:** `− examples` · `+ recap panel`

**Metrics:** part1 = 30 · part2 = 12 · result = 42

## Recap

- Commutative: you can swap the order in + and ×, but not in − or ÷.
- Associative: you can regroup with brackets in + and ×, but not in − or ÷.
- Distributive: a × (b + c) = a × b + a × c (cut an array in two).
- Brackets mean "do this first".

## Practice

1. 9 + 6 = 6 + ☐ — **Answer:** 9 — _Why:_ order doesn't matter in addition.
2. True or false: 10 − 6 = 6 − 10 — **Answer:** false — _Why:_ 10 − 6 = 4, and taking 10 from 6 cannot leave 4; order matters in subtraction.
3. Work out (5 × 2) × 9 and 5 × (2 × 9). — **Answer:** both 90 — _Why:_ 10 × 9 = 90 and 5 × 18 = 90; grouping doesn't change a product.
4. Use splitting to find 8 × 6, given 8 × 5 = 40. — **Answer:** 48 — _Why:_ 8 × 6 = 8 × 5 + 8 × 1 = 40 + 8 = 48.
5. A shop sells 4 boxes of 25 pencils and 3 boxes of 25 pens. Write one calculation using splitting, and find the total number of items. — **Answer:** 175 — _Why:_ 4 boxes of 25 and 3 more boxes of 25 make 7 boxes of 25, so 4 × 25 + 3 × 25 = 7 × 25. Split 7 × 25 as 4 × 25 + 3 × 25 = 100 + 75 = 175.

## Visuals needed

- `counter`: beads in three colours.
- `group`: a bracket ring that slides between groupings without moving the counters.
- `grid`: arrays that rotate, stack (two 3 × 4 into 6 × 4), and split by a cut line into two coloured blocks with labels.
- `segment`: the cut line.
- `panel`: worked rearrangements.

## Next up

`even-and-odd`: some numbers split into pairs with none left over. Find out which ones, and what happens when you add them.
