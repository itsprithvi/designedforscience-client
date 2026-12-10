---
id: rearranging-formulae
module: 04-algebra
title: Changing the subject of a formula
summary: Solve once with letters and answer every question of the same kind.
level: intermediate
minutes: 8
requires: [solving-linear-equations]
curricula: [CBSE 8, ICSE 8, IGCSE, IB MYP 3, Common Core A-CED.A.4]
---

# Changing the subject of a formula

## Why this matters

A taxi fare is $C = 30 + 10k$ rupees for $k$ km. That tells you the cost of a ride. But if you have ₹150, how far can you go? And ₹80? And ₹200? Rearranging the formula once answers all of these questions in one go.

## Goals

1. A formula links quantities; its subject is the letter on its own (ticks at step 2)
2. Rearrange with the same balancing moves used on numbers (ticks at step 4)
3. Undo operations in reverse order (ticks at step 7)
4. Check a rearranged formula with numbers (ticks at step 5)

## Misconceptions this lesson fixes

- **"Undo in the same order the formula is written"** → you must undo the last operation first, like taking off shoes before socks (step 7).
- **"$\frac{C - 30}{10}$ is the same as $C - 30 \div 10$"** → the fraction bar divides the whole top (step 4).
- **"From $A = lw$, $w = A - l$"** → $l$ multiplies $w$, so divide instead (step 6).

## Metrics (HUD)

| key | label    | meaning                   |
| --- | -------- | ------------------------- |
| C   | Money    | rupees you can spend      |
| k   | Distance | kilometres you can travel |

## Storyboard

### Step 1 · The question · problem

**Title:** How far can you go for ₹150?

**Scene:** Taxi icon (`counter`, kind car) at left. `text` f1: "$C = 30 + 10k$". Beside it, `text` labels: "$C$ = cost in ₹", "$k$ = distance in km". `text` q: "₹150 → $k = ?$" (tone `unknown`).

**Body:**

A taxi charges ₹30 to start plus ₹10 per km. For $k$ km, the cost is $C = 30 + 10k$ rupees.

You have ₹150. <b>How many kilometres can you travel?</b> And what if you had a different amount?

**Changes:** `+ taxi` · `+ formula` · `+ question`

**Metrics:** C = 150 · k = ?

### Step 2 · Formula and subject · explore

**Title:** Which letter is "on its own"?

**Scene:** `text` f1 grows. A highlight ring circles $C$ on the left side. Label: "subject".

**Body:**

A <b>formula</b> is an equation that links two or more quantities, like cost and distance.

The letter alone on one side is the <b>subject</b>. Here it is $C$. This formula is good for finding $C$. To find $k$ directly, we want $k$ to be the subject.

**Changes:** `+ ring around C` · `+ label "subject"`

**Metrics:** C = 150 · k = ? (still the ₹150 question from step 1)

### Step 3 · With numbers · technique

**Title:** First, solve it with ₹150

**Scene:** Left half: `panel` p1 (numbers): "$150 = 30 + 10k$" → "$120 = 10k$ (take 30 from both)" → "$12 = k$ (divide both by 10)".

**Body:**

Put in $C = 150$ and solve like last lesson. Take 30 from both sides: $120 = 10k$.

Divide both sides by 10: $k = 12$. With ₹150 you can travel <b>12 km</b>.

**Changes:** `+ panel p1`

**Metrics:** C = 150 · k = 12

### Step 4 · With letters · derive

**Title:** Now do exactly the same with $C$

**Scene:** Right half: `panel` p2 (letters), lines aligned with p1: "$C = 30 + 10k$" → "$C - 30 = 10k$" → "$\frac{C - 30}{10} = k$". Matching lines in p1 and p2 are joined by thin connectors, to show the same move on each line.

**Body:**

Keep $C$ as a letter and make the same moves. Take 30 from both sides: $C - 30 = 10k$.

Divide both sides by 10: <b>$k = \frac{C - 30}{10}$</b>. Now $k$ is the subject.

**Callout (concept):** The fraction bar means "divide the whole top by the bottom". So $\frac{C - 30}{10}$ means $(C - 30) \div 10$: subtract first, then divide.

**Changes:** `+ panel p2` · `+ connectors`

**Metrics:** C = $C$ · k = $\frac{C-30}{10}$

### Step 5 · Test it · prove

**Title:** Does the new formula give the right answers?

**Scene:** `text` f2: "$k = \frac{C - 30}{10}$" with a `slider` for $C$ (30 to 230, step 10). `text` live: "$k = \frac{C - 30}{10} = \ldots$". Below, a check line using the original: "$30 + 10k = \ldots$" which always equals $C$.

**Body:**

Test it. $C = 150$: $\frac{150 - 30}{10} = \frac{120}{10} = 12$ ✓. $C = 80$: $\frac{50}{10} = 5$ km. Check: $30 + 10 \times 5 = 80$ ✓.

Every value of $C$ gives a distance that <b>takes you back to $C$</b> in the original formula. The new formula is right.

**Changes:** `− panels` · `+ formula f2` · `+ slider` · `+ check line`

**Metrics:** C = 80 · k = 5

**Interaction:** `slider` $C$ from 30 to 230, step 10. Updates `k` metric, the live line and the check line (which always returns $C$).

### Step 6 · Your turn · predict

**Title:** Make $w$ the subject of $A = lw$

**Scene:** `polygon` r1: rectangle with sides $l$ and $w$, inside "$A$". `text` f3: "$A = lw$". After the answer: `panel` p3 "$A = l \times w$" → "$\frac{A}{l} = w$ (divide both by $l$)". Then check with $l = 6$, $w = 4$, $A = 24$: "$\frac{24}{6} = 4$ ✓".

**Body:**

The area $A$ of a rectangle is length × width: $A = lw$. Make $w$ the subject.

$w$ is <b>multiplied</b> by $l$. To undo that, divide both sides by $l$: $w = \frac{A}{l}$. Check: a 6 by 4 rectangle has $A = 24$, and $\frac{24}{6} = 4$ ✓.

**Changes:** `− f2 and slider` · `+ rectangle r1` · `+ f3` · `+ panel p3 (after answer)`

**Metrics:** C = – · k = –

**Interaction:** `predict`: "$A = lw$. What is $w$?" Choices: $w = A - l$, $w = \frac{A}{l}$, $w = \frac{l}{A}$. Correct: $\frac{A}{l}$. Hints: $A - l$ → "$l$ multiplies $w$; subtracting undoes adding, not multiplying." $\frac{l}{A}$ → "Try $l = 6$, $A = 24$: $\frac{6}{24}$ is not 4."

### Step 7 · Reverse order · insight

**Title:** Undo the last thing first

**Scene:** `machine` m1: $k$ → "$\times 10$" → "$+30$" → $C$. Below, a reversed machine: $C$ → "$-30$" → "$\div 10$" → $k$. A shoes-and-socks icon pair: put on socks then shoes; take off shoes then socks. A grey wrong line: "$C \div 10 - 30$ with $C = 150$: $15 - 30$ goes below zero ✗".

**Body:**

To make $C$, the formula first multiplies $k$ by 10, then adds 30. To go back, <b>undo in reverse order</b>: take away 30 first, then divide by 10.

It is like socks and shoes: socks go on first, but come off last.

**Callout (warn):** Wrong order gives nonsense. Dividing first gives $150 \div 10 = 15$, and then $15 - 30$ goes below zero. A distance below zero is a sign something went wrong.

**Changes:** `− rectangle` · `+ machine and reverse machine` · `+ socks/shoes icons` · `+ wrong line`

**Metrics:** C = 150 · k = 12

### Step 8 · Brackets · technique

**Title:** Perimeter: make $l$ the subject of $P = 2(l + w)$

**Scene:** `polygon` r2: rectangle, sides $l$ and $w$, perimeter traced. `panel` p4: "$P = 2(l + w)$" → "$\frac{P}{2} = l + w$ (divide both by 2)" → "$\frac{P}{2} - w = l$ (take $w$ from both)". Check line: "$P = 20$, $w = 3$: $10 - 3 = 7$; and $2(7 + 3) = 20$ ✓".

**Body:**

The perimeter of a rectangle (the distance all the way round) is $P = 2(l + w)$, which means 2 times the whole of $l + w$. The last thing done to $l$ was "times 2", so undo that first: $\frac{P}{2} = l + w$.

Then take $w$ from both sides: <b>$l = \frac{P}{2} - w$</b>. Check: a perimeter of 20 cm with width 3 cm gives length 7 cm ✓.

**Changes:** `− machines` · `+ rectangle r2` · `+ panel p4` · `+ check line`

**Metrics:** C = – · k = –

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Panels p1 and p2 side by side (numbers vs letters), with the reversed machine below.

**Body:**

- The <b>subject</b> is the letter alone on one side.
- Rearrange with the balancing moves: same thing to both sides.
- <b>Undo in reverse order</b>: last done, first undone.
- The fraction bar divides the whole top.
- Test the new formula with numbers.

**Callout (next):** Next: special products like $(a + b)^2$ that you can see as areas.

**Changes:** `~ summary view`

**Metrics:** C = 150 · k = 12

## Recap

- A formula links quantities; its subject is the variable on its own.
- Changing the subject uses the same moves as solving an equation.
- Undo operations in the reverse order to how they were done.
- Check the rearranged formula by putting in numbers.

## Practice

1. Make $x$ the subject of $y = x + 7$. — **Answer:** $x = y - 7$ — _Why:_ take 7 from both sides.
2. Make $h$ the subject of $A = 5h$. — **Answer:** $h = \frac{A}{5}$ — _Why:_ divide both sides by 5.
3. Make $x$ the subject of $y = 3x - 4$. — **Answer:** $x = \frac{y + 4}{3}$ — _Why:_ add 4 to both sides, then divide both by 3.
4. Make $l$ the subject of $P = 2l + 2w$. — **Answer:** $l = \frac{P - 2w}{2}$ (same as $\frac{P}{2} - w$) — _Why:_ take $2w$ from both sides, then divide both by 2.
5. A party for $n$ guests costs $C = 50 + 8n$ rupees. Make $n$ the subject, then find $n$ for a budget of ₹450. — **Answer:** $n = \frac{C - 50}{8}$; 50 guests — _Why:_ $\frac{450 - 50}{8} = \frac{400}{8} = 50$.

## Visuals needed

- `panel`: two aligned panels (numbers / letters) with connectors linking matching lines (new prop: `linkedTo`).
- `machine`: forward machine and reversed "undo" machine.
- `polygon`: rectangles with side labels and a traced perimeter.
- `text`: formula with a live value line bound to a slider.
- Small icons (socks, shoes) via `counter` kinds.

## Next up

`algebraic-identities`: some expansions come up so often that they get names; you will see them as cut-up squares.
