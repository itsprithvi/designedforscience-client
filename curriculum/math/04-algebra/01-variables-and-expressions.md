---
id: variables-and-expressions
module: 04-algebra
title: Mystery boxes: variables and expressions
summary: Learn to write down a number you cannot see yet, using a box with a name on it.
level: intermediate
minutes: 8
requires: [the-equals-sign, properties-of-operations]
curricula: [CBSE 6, ICSE 6, IGCSE, IB MYP 1, Common Core 6.EE.A.2]
---

# Mystery boxes: variables and expressions

## Why this matters

Your friend has a closed box of sweets and 3 more in her hand. You cannot see inside the box, but you still want to say how many she has. Algebra is the tool for talking about numbers you cannot see yet.

## Goals

1. A variable is a named box that holds a number (ticks at step 2)
2. An expression is a recipe made of numbers, boxes and operations (ticks at step 4)
3. $2x$ means $2 \times x$, not $2 + x$ (ticks at step 6)
4. Turn words like "5 more than" and "twice" into expressions (ticks at step 7)

## Misconceptions this lesson fixes

- **"$x$ is only a letter, it has no value"** → the letter is the name written on a box, and the box always holds a number (steps 2–3).
- **"$2x$ means $2 + x$" or "$2x$ with $x = 5$ is 25 or 52"** → two boxes side by side are $x + x = 2 \times x$ (steps 5–6).
- **"Different letters must hold different numbers, and the same letter can change halfway through"** → in one problem, the same name always means the same box (step 8).

## Metrics (HUD)

| key   | label  | meaning                          |
| ----- | ------ | -------------------------------- |
| box   | In box | the number hidden inside the box |
| loose | Loose  | sweets outside the box           |
| total | Total  | how many sweets altogether       |

## Storyboard

### Step 1 · The question · problem

**Title:** How many sweets, if you cannot see inside the box?

**Scene:** Centre-left: `box` b1 (closed, lid on, label `?`, tone `unknown`). To its right: three `counter` c1–c3 (sweets, tone `given`) in a row. Above, `text` q at top centre: "Total = ?" (size 40, tone `unknown`).

**Body:**

Meera has a closed box of sweets. She also holds 3 loose sweets in her hand.

You cannot see inside the box. How could you <b>write down</b> how many sweets she has altogether?

**Changes:** `+ closed box` · `+ 3 sweets` · `+ question`

**Metrics:** box = ? · loose = ? · total = ?

### Step 2 · Name the box · explore

**Title:** Give the hidden number a name

**Scene:** Same as step 1. `box` b1 label changes from `?` to `x` (tone `unknown`, italic letter on the lid).

**Body:**

We do not know the number in the box yet, so we give the box a name: $x$.

A <b>variable</b> is a box that holds a number we do not know yet, or a number that can change. The letter is only the name written on the box.

**Callout (concept):** The letter is not the number. It is the label on the box. Inside, there is always a number.

**Changes:** `~ box label ? → x`

**Metrics:** box = $x$ · loose = 3 · total = ?

### Step 3 · Open the box · explore

**Title:** Whatever is inside, the total is "the box plus 3"

**Scene:** `box` b1 opens (lid lifts) and shows its contents: `counter`s inside, count bound to the slider (start 4). `text` q changes to "Total = $x + 3$". Beside it, `text` val shows the live value, e.g. "$4 + 3 = 7$".

**Body:**

Peek inside. If the box holds 4 sweets, Meera has $4 + 3 = 7$. If it holds 10, she has $10 + 3 = 13$.

The total is always <b>"the box plus 3"</b>. We write that as $x + 3$. It works for every number the box could hold.

**Changes:** `~ box opens` · `~ q → Total = x + 3` · `+ live value`

**Metrics:** box = 4 · loose = 3 · total = 7

**Interaction:** `slider` "Sweets in the box", 0 to 10, step 1, start 4. Updates the counters inside b1, metric `box`, metric `total` (box + 3), and `text` val.

### Step 4 · Expression · insight

**Title:** $x + 3$ is a recipe, not an answer

**Scene:** Box closes again (label `x`). `text` q grows and moves to centre: "$x + 3$" (tone `result`). A small bracket under it labels the two parts: "box" under $x$, "number" under $3$.

**Body:**

$x + 3$ is called an <b>expression</b>: a recipe made of numbers, variables and operations ($+$, $-$, $\times$, $\div$). It has no "=" sign.

An expression does not give one answer. It tells you how to get the answer once you know what is in the box.

**Callout (tip):** Each part joined by $+$ or $-$ is called a **term**. $x + 3$ has two terms: $x$ and $3$.

**Changes:** `~ q becomes the main expression` · `+ part labels`

**Metrics:** box = $x$ · loose = 3 · total = $x + 3$

### Step 5 · Many boxes · derive

**Title:** Three boxes with the same name

**Scene:** Clear the sweets. Three `box` b1, b2, b3, all labelled `x`, in a row. `panel` p1 on the right reveals lines one by one: "$x + x + x$" → "$3 \times x$" → "$3x$".

**Body:**

Each box named $x$ holds the same number. Three of them make $x + x + x$.

Adding the same number 3 times is the same as multiplying by 3. So $x + x + x = 3 \times x$. Algebra drops the $\times$ sign: we write <b>$3x$</b>.

**Callout (concept):** A number written right in front of a box means "multiply". $3x$ means $3 \times x$. The number in front is called the **coefficient**.

**Changes:** `− sweets` · `+ boxes b2, b3` · `+ panel p1`

**Metrics:** box = $x$ · loose = 0 · total = $3x$

### Step 6 · Check yourself · predict

**Title:** If the box holds 5, what is $2x$?

**Scene:** Two `box`es b1, b2 labelled `x`. `text` q: "$x = 5$. $\;2x = ?$". After the answer, both boxes open showing 5 counters each, and q becomes "$2x = 2 \times 5 = 10$".

**Body:**

Each box holds 5. What is $2x$?

Two boxes of 5 make $5 + 5 = 10$. So $2x = 2 \times 5$, which is <b>10</b>.

**Callout (warn):** $2x$ never means $2 + x$, and it is not "2 next to 5" (52). It means two boxes: $2 \times x$.

**Changes:** `+ x = 5` · `~ boxes open (after answer)`

**Metrics:** box = 5 · loose = 0 · total = 10

**Interaction:** `predict`: "If $x = 5$, what is $2x$?" Choices: 7, 10, 52. Correct: 10. Hints: 7 → "That is $2 + 5$. But $2x$ means two boxes, $2 \times x$." 52 → "Writing 2 next to 5 makes 52, but $2x$ means $2 \times 5$."

### Step 7 · Words to symbols · technique

**Title:** Turning words into expressions

**Scene:** Boxes leave. `table` t1 appears with two columns, "Words" and "Expression", rows revealed one at a time: "5 more than $x$" → $x + 5$; "3 less than $x$" → $x - 3$; "twice $x$" → $2x$; "$x$ shared equally by 4" → $x \div 4$, also written $\frac{x}{4}$; "double $x$, then add 1" → $2x + 1$.

**Body:**

Many sentences hide an expression. "5 more than the box" is $x + 5$. "Twice the box" is $2x$.

"3 less than $x$" is $x - 3$: start with the box, then take 3 away. The order matters, because $3 - x$ is different.

**Callout (tip):** $\frac{x}{4}$ is another way to write $x \div 4$. The line means "divided by".

**Changes:** `− boxes` · `+ table t1`

**Metrics:** box = $x$ · loose = ? · total = ?

### Step 8 · Two different boxes · insight

**Title:** A second unknown gets a second name

**Scene:** `table` t1 shrinks to the left. Two boxes: b1 labelled `x` (blue) and b4 labelled `y` (orange). `text` q: "$x + y$". A `toggle` shows three fillings: (x 3, y 6), (x 4, y 4), (x 7, y 1); the boxes open to show the counters, q shows the value 9, 8 or 8.

**Body:**

Rahul also has a box, with a different unknown amount. We give it a different name: $y$. Together they have $x + y$.

Different names <b>may</b> hold different numbers, but they are allowed to be equal. One rule never changes: inside one problem, the same name is always the same box.

**Changes:** `+ box y` · `~ q → x + y`

**Metrics:** box = $x$, $y$ · loose = 0 · total = $x + y$

**Interaction:** `toggle` between three fillings: $x = 3, y = 6$ (total 9); $x = 4, y = 4$ (total 8); $x = 7, y = 1$ (total 8). Boxes open to show counters; q shows the total.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Box b1 (`x`) with 3 sweets beside it, and `text` "$x + 3$". Small `text` "$3x = x + x + x$" below.

**Body:**

- A <b>variable</b> is a named box holding a number we do not know yet.
- An <b>expression</b> is a recipe of numbers, variables and operations, with no "=".
- $3x$ means $3 \times x$, the same as $x + x + x$.
- "3 less than $x$" is $x - 3$; order matters.
- In one problem, the same letter always means the same number.

**Callout (next):** Next: put a number into the box and work out the value. That is substitution.

**Changes:** `~ summary view`

**Metrics:** box = $x$ · loose = 3 · total = $x + 3$

## Recap

- A variable is a box with a name, holding a number we do not know yet.
- An expression is a recipe like $x + 3$ or $2x + 1$; it has no equals sign.
- A number in front of a variable multiplies it: $3x = 3 \times x = x + x + x$.
- Translate words carefully: "3 less than $x$" is $x - 3$.
- The same letter in one problem always stands for the same number.

## Practice

1. Write "a number $n$ plus 7" as an expression. — **Answer:** $n + 7$ — _Why:_ start with the box $n$, then add 7.
2. Write "four times a number $y$". — **Answer:** $4y$ — _Why:_ four boxes of $y$ is $4 \times y$, written $4y$.
3. If $x = 6$, what are $x + 3$ and $3x$? — **Answer:** 9 and 18 — _Why:_ $6 + 3 = 9$ and $3 \times 6 = 18$.
4. A cinema ticket costs ₹50. Write the cost of $t$ tickets. — **Answer:** $50t$ rupees — _Why:_ $t$ tickets at ₹50 each is $50 \times t$.
5. Riya has $p$ pencils. Sam has 3 more than twice as many as Riya. Write Sam's number of pencils. — **Answer:** $2p + 3$ — _Why:_ twice Riya's is $2p$, then 3 more gives $2p + 3$.

## Visuals needed

- `box` (**new**): a closed box with a name on the lid (`?`, `x`, `y`…), tone, optional colour; can open to show counters or a number inside; several boxes with the same name animate identically.
- `counter`: sweets inside and beside the box; count bound to a slider.
- `text`: expressions with KaTeX; live value line.
- `panel`: three-line derivation $x + x + x \to 3 \times x \to 3x$.
- `table`: two-column words → expression table, rows revealed one by one.

## Next up

`substitution`: now that you can write recipes like $x + 3$ and $2x + 1$, you will put real numbers into the box and work out its value.
