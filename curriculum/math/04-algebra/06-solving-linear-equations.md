---
id: solving-linear-equations
module: 04-algebra
title: Balancing linear equations
summary: Find the number hidden in the box by keeping a balance level.
level: intermediate
minutes: 9
requires: [the-equals-sign, simplifying-expressions]
curricula: [CBSE 7, CBSE 8, ICSE 7, IGCSE, IB MYP 2, Common Core 7.EE.B.4a, 8.EE.C.7]
---

# Balancing linear equations

## Why this matters

Three identical boxes and 4 marbles balance 19 marbles. How many marbles are in each box? You could guess, but guessing gets slow when numbers get big. The balance itself shows a method that always works.

## Goals

1. Doing the same thing to both sides keeps an equation true (ticks at step 2)
2. Undo operations to get the box alone (ticks at step 3)
3. Check a solution by putting it back in (ticks at step 4)
4. Solve equations with boxes on both sides (ticks at step 6)

## Misconceptions this lesson fixes

- **"Subtract 7 from the left side only"** → the balance tips; it must happen on both sides (step 5).
- **"Move it over and change the sign" is a magic rule** → it is a short way of saying "do the same to both sides" (step 5).
- **"An answer is right if it looks reasonable"** → put it back into the equation and see if both sides match (step 4).

## Metrics (HUD)

| key   | label     | meaning                            |
| ----- | --------- | ---------------------------------- |
| left  | Left pan  | what the left side shows           |
| right | Right pan | what the right side shows          |
| x     | Each box  | the number in each box, once found |

## Storyboard

### Step 1 · The question · problem

**Title:** How many marbles are in each box?

**Scene:** `balance` b1, level. Left pan: three `box`es labelled $x$ and 4 `counter`s (marbles). Right pan: 19 `counter`s in rows of 5. `text` eq: "$3x + 4 = 19$".

**Body:**

The balance is level. On the left: 3 identical boxes and 4 loose marbles. On the right: 19 marbles.

Each box holds the same number of marbles. <b>How many?</b>

**Changes:** `+ balance` · `+ boxes and marbles` · `+ equation`

**Metrics:** left = $3x + 4$ · right = 19 · x = ?

### Step 2 · Same on both sides · derive

**Title:** Take 4 marbles from each pan

**Scene:** 4 counters lift off the left pan and 4 off the right pan at the same time. Balance stays level. `panel` p1: "$3x + 4 = 19$" → "$3x + 4 - 4 = 19 - 4$" → "$3x = 15$".

**Body:**

The pans weigh the same. If you take the <b>same amount from both</b>, they still weigh the same, so the balance stays level.

Take 4 marbles off each side. Now 3 boxes balance 15 marbles: $3x = 15$.

**Callout (concept):** The golden rule: whatever you do to one side of an equation, do to the other. Then it stays true.

**Changes:** `− 4 counters left` · `− 4 counters right` · `+ panel p1`

**Metrics:** left = $3x$ · right = 15 · x = ?

### Step 3 · Share · technique

**Title:** Split both sides into 3 equal groups

**Scene:** Left: the 3 boxes, each in its own `group` ring. Right: 15 counters regroup into 3 `group`s of 5. Then two of the box-groups and two counter-groups fade together. One box balances 5 counters. `panel` p1 adds: "$3x \div 3 = 15 \div 3$" → "$x = 5$".

**Body:**

Three boxes balance 15 marbles. Share each side into <b>3 equal groups</b>. One box matches one group of 5.

Dividing both sides by 3 keeps the balance level. So $x = 5$: each box holds 5 marbles.

**Changes:** `+ groups of 3` · `− two groups each side` · `+ panel lines`

**Metrics:** left = $x$ · right = 5 · x = 5

### Step 4 · Check · prove

**Title:** Put 5 back in every box

**Scene:** Return to the original balance (3 boxes + 4, against 19). Each box opens showing 5 marbles. `text` check: "$3 \times 5 + 4 = 15 + 4 = 19$ ✓". The balance glows green.

**Body:**

Is 5 really right? Put it back. Three boxes of 5 is 15, plus 4 loose is 19.

Both sides are 19. The balance is level, so <b>$x = 5$ is the solution</b>: the number that makes the equation true.

**Changes:** `~ back to the original setup` · `~ boxes open` · `+ check line`

**Metrics:** left = 19 · right = 19 · x = 5

### Step 5 · Your move · predict

**Title:** What should you do first to $2x + 7 = 15$?

**Scene:** New `balance` b2: left two `box`es $x$ and 7 counters; right 15 counters. `text` eq "$2x + 7 = 15$". After the answer: 7 counters leave both pans; then 8 splits into 2 groups of 4. `panel` p2: "$2x = 8$" → "$x = 4$".

**Body:**

To get a box on its own, first remove what is around it. What is the best first move?

Take 7 from both sides: $2x = 8$. Then halve both: <b>$x = 4$</b>. Check: $2 \times 4 + 7 = 15$ ✓.

**Callout (warn):** Changing only one side tips the balance. "Move the 7 across and change its sign" is a shortcut for "take 7 from both sides". Do both sides and you never need the trick.

**Changes:** `− b1` · `+ balance b2` · `~ counters removed (after answer)` · `+ panel p2`

**Metrics:** left = $2x$ · right = 8 · x = 4

**Interaction:** `predict`: "First move for $2x + 7 = 15$?" Choices: "Take 7 from both sides", "Take 7 from the left side only", "Add 7 to both sides". Correct: first. Hints: "left only" → "Watch the balance: it tips. Both sides must change." "Add 7" → "That gives $2x + 14 = 22$. The box is less alone than before."

### Step 6 · Boxes on both sides · technique

**Title:** $5x + 2 = 2x + 14$

**Scene:** `balance` b3: left five boxes + 2 counters; right two boxes + 14 counters. Two boxes leave each pan (step-by-step animation). Then 2 counters leave each pan. Then the 3 left boxes and 12 counters split into 3 groups. `panel` p3: "$5x + 2 = 2x + 14$" → "$3x + 2 = 14$" → "$3x = 12$" → "$x = 4$".

**Body:**

Boxes on both sides? Remove the <b>same number of boxes</b> from each pan. Take 2 boxes off each: $3x + 2 = 14$.

Now carry on as before. Take 2 marbles from each: $3x = 12$. Share into 3: $x = 4$. Check: $5 \times 4 + 2 = 22$ and $2 \times 4 + 14 = 22$ ✓.

**Changes:** `− b2` · `+ balance b3` · `~ boxes and counters removed` · `+ panel p3`

**Metrics:** left = 22 · right = 22 · x = 4

### Step 7 · Undoing · derive

**Title:** Every operation has an undo

**Scene:** `machine` m1: input `box` $x$ → "$-3$" → output 9 (for $x - 3 = 9$). An arrow runs backwards through an "undo" machine: 9 → "$+3$" → 12. A second pair below: $x \div 4 = 3$; undo: 3 → "$\times 4$" → 12. `table` t1: "$+$ undoes $-$", "$-$ undoes $+$", "$\times$ undoes $\div$", "$\div$ undoes $\times$".

**Body:**

Sometimes the box has something taken away, like $x - 3 = 9$. Adding 3 to both sides undoes it: $x = 12$.

Each operation has an opposite that undoes it. To free the box, <b>undo what was done to it</b>, on both sides. For $x \div 4 = 3$, multiply both sides by 4: $x = 12$.

**Changes:** `− balance` · `+ machine and undo machine` · `+ table t1`

**Metrics:** left = $x$ · right = 12 · x = 12

### Step 8 · Back to the shop · technique

**Title:** Solving the pens problem

**Scene:** A shop shelf: 4 `counter`s (pens, each tagged "₹$p$") and a notebook tagged "₹20". `panel` p4: "$4p + 20 = 100$" → "$4p = 80$ (take 20 from both)" → "$p = 20$ (divide both by 4)" → "Check: $4 \times 20 + 20 = 100$ ✓". Each pen's price tag changes from "₹$p$" to "₹20".

**Body:**

Four pens and a ₹20 notebook cost ₹100. If one pen costs ₹$p$, then four pens cost $4p$, so $4p + 20 = 100$.

Take 20 from both sides: $4p = 80$. Divide both by 4: $p = 20$. Each pen costs <b>₹20</b>. Check: $80 + 20 = 100$ ✓.

**Changes:** `− machines` · `+ shop shelf` · `+ panel p4` · `~ price tags`

**Metrics:** left = 100 · right = 100 · x = 20

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Original balance b1 level, boxes open showing 5, with panel p1 visible beside it.

**Body:**

- An equation is a level balance.
- <b>Do the same thing to both sides</b> and it stays level.
- Undo what was done to the box: $+$ with $-$, $\times$ with $\div$.
- Boxes on both sides? Remove the same number of boxes from each.
- Always check by putting your answer back in.

**Callout (next):** Next: use the same moves on whole formulas, like turning $C = 30 + 10k$ into "$k = \ldots$".

**Changes:** `~ summary view`

**Metrics:** left = 19 · right = 19 · x = 5

## Recap

- Whatever you do to one side of an equation, do to the other.
- Undo operations in turn until the variable is alone.
- With the variable on both sides, first remove it from one side.
- Check by substituting the answer into the original equation.

## Practice

1. Solve $x + 6 = 11$. — **Answer:** $x = 5$ — _Why:_ take 6 from both sides.
2. Solve $4x = 28$. — **Answer:** $x = 7$ — _Why:_ divide both sides by 4.
3. Solve $2x + 5 = 17$. — **Answer:** $x = 6$ — _Why:_ $2x = 12$, then $x = 6$.
4. Solve $6x + 1 = 2x + 21$. — **Answer:** $x = 5$ — _Why:_ take $2x$ from both: $4x + 1 = 21$, so $4x = 20$.
5. A taxi charges ₹40 plus ₹15 per km. A ride cost ₹160. How far was it? — **Answer:** 8 km — _Why:_ $40 + 15k = 160$, so $15k = 120$ and $k = 8$.

## Visuals needed

- `balance`: pans with boxes and counters; items leave both pans in sync; stays level; glows on a correct check.
- `box` (new, from `variables-and-expressions`): opens to show its contents during a check.
- `group`: equal-sharing rings on both pans.
- `machine`: forward machine plus a reversed "undo" machine.
- `table`: operation ↔ undo pairs.
- `panel`: solution lines.

## Next up

`rearranging-formulae`: the same balancing moves work on formulas with only letters, so you can solve a whole family of problems at once.
