---
id: substitution
module: 04-algebra
title: Substituting values
summary: Put a real number into the box and watch a recipe turn into an answer.
level: intermediate
minutes: 8
requires: [variables-and-expressions, order-of-operations]
curricula: [CBSE 6, ICSE 6, IGCSE, IB MYP 1, Common Core 6.EE.A.2c]
---

# Substituting values

## Why this matters

A taxi charges ₹30 to start, plus ₹12 for every kilometre. The fare is the recipe $30 + 12k$. To know what a 5 km ride costs, you need to put 5 into the box. That move is called substitution, and you will use it in every part of maths.

## Goals

1. Substituting means replacing every copy of a box with its number (ticks at step 2)
2. Use the order of operations after substituting (ticks at step 3)
3. Wrap the number in brackets so negatives behave (ticks at step 5)
4. Substitute into expressions with two variables (ticks at step 7)

## Misconceptions this lesson fixes

- **"If $x = 4$, then $3x$ is 34"** → $3x$ means $3 \times x$, so it is $3 \times 4 = 12$ (step 2).
- **"Work left to right: $10 - 2x$ with $x = 4$ is $8 \times 4 = 32$"** → multiplication comes before subtraction (step 4).
- **"With $x = -3$, $10 - x$ is $10 - 3$"** → put the number in brackets: $10 - (-3) = 13$ (step 5).

## Metrics (HUD)

| key  | label    | meaning                          |
| ---- | -------- | -------------------------------- |
| k    | Distance | the number put into the box (km) |
| fare | Fare     | value of the expression (₹)      |

## Storyboard

### Step 1 · The question · problem

**Title:** What does a 5 km taxi ride cost?

**Scene:** Left: a taxi icon (`counter`, kind car). Centre: `text` e1 "Fare $= 30 + 12k$" where $k$ is drawn as a small `box` labelled `k`. Below it `text` q "$k = 5$ km. Fare $= ?$" (tone `unknown`).

**Body:**

A taxi charges ₹30 to start, plus ₹12 for each kilometre. If the ride is $k$ km, the fare is $30 + 12k$ rupees.

Your ride is 5 km. <b>How much will it cost?</b>

**Changes:** `+ taxi` · `+ fare expression` · `+ question`

**Metrics:** k = ? · fare = ?

### Step 2 · Swap in the number · technique

**Title:** Take out the box, put in the number

**Scene:** The `box` k in e1 lifts out and a number tile "(5)" slides into its place. `text` e1 becomes "$30 + 12 \times (5)$". `panel` p1 appears on the right with line 1: "$30 + 12k$" and line 2: "$= 30 + 12 \times (5)$".

**Body:**

To <b>substitute</b> means to replace the box with the number it holds. Here $k$ holds 5.

Remember that $12k$ means $12 \times k$. When the box leaves, the hidden $\times$ comes back: $12 \times (5)$.

**Callout (warn):** $12k$ with $k = 5$ is $12 \times 5$, not 125. Writing the number next to 12 would make a different number.

**Changes:** `− box k` · `+ number (5)` · `+ panel line 2`

**Metrics:** k = 5 · fare = ?

### Step 3 · Work it out · technique

**Title:** Now follow the order of operations

**Scene:** `exprTree` t1 replaces e1: root "+", left leaf 30, right node "×" with leaves 12 and 5. The "×" node collapses to 60, then the root collapses to 90. `panel` p1 adds "$= 30 + 60$" and "$= 90$". The taxi gets a price tag "₹90".

**Body:**

Now it is an ordinary calculation. Multiplication comes before addition (BODMAS / PEMDAS): $12 \times 5 = 60$.

Then $30 + 60 = 90$. The 5 km ride costs <b>₹90</b>.

**Changes:** `+ exprTree` · `~ tree collapses` · `+ panel lines 3–4`

**Metrics:** k = 5 · fare = 90

### Step 4 · Try one · predict

**Title:** If $x = 4$, what is $10 - 2x$?

**Scene:** Taxi and tree move away. `text` e2 "$10 - 2x$" with `box` x; `text` q "$x = 4$". After the answer, the box becomes "(4)" and an `exprTree` collapses: $2 \times 4 = 8$, then $10 - 8 = 2$.

**Body:**

Put 4 into the box. What is the value of $10 - 2x$?

After substituting we get $10 - 2 \times (4)$. Multiply first: $2 \times 4 = 8$. Then $10 - 8 =$ <b>2</b>.

**Changes:** `+ new expression` · `~ tree collapses (after answer)`

**Metrics:** k = – · fare = –

**Interaction:** `predict`: "If $x = 4$, what is $10 - 2x$?" Choices: 32, 2, 6. Correct: 2. Hints: 32 → "You did $10 - 2$ first. Multiplication comes before subtraction." 6 → "That is $10 - 4$. Remember $2x$ means $2 \times x$, which is 8."

### Step 5 · Why brackets? · derive

**Title:** Brackets keep a negative number in one piece

**Scene:** `text` e3 "$10 - x$" with `box` x. `toggle` between two versions with $x = -3$: (A) "without brackets: $10 - -3$" (shown with a red question mark); (B) "with brackets: $10 - (-3)$". A `numberLine` (−5 to 15) shows the walk for B: `dot` at 10, `jump` 3 steps right to 13.

**Body:**

Now let $x = -3$. Without brackets we get "$10 - -3$": two signs crash together, and many people drop one and get 7.

With brackets, $10 - (-3)$ is clear. Taking away a negative moves right: $10 - (-3) = 13$. So <b>always wrap the number in brackets</b> when it goes into a box.

**Callout (tip):** Same with multiplication: $2x$ with $x = -3$ is $2 \times (-3)$, two lots of $-3$, which is $-6$. Without brackets, "$2 - 3$" looks like a subtraction.

**Changes:** `+ toggle A/B` · `+ number line walk`

**Metrics:** k = – · fare = – (no taxi ride in this step)

**Interaction:** `toggle` A (no brackets, shows the tempting wrong 7) / B (brackets, shows 13 on the number line).

### Step 6 · Same box, same number · prove

**Title:** Every copy of the box gets the same number

**Scene:** Two rows. Row 1: `box` x, "+", `box` x, all labelled $x$, then "$= 2x$" (from the last lesson). Row 2 shows both forms with $x = 5$: "$(5) + (5) = 10$" and "$2 \times (5) = 10$". A `slider` changes $x$; both rows always show the same value.

**Body:**

If $x$ appears twice, both copies get the same number. Here is why it must be so.

We know $x + x = 2x$. If we put 5 in the first box and something else in the second, the two sides would stop matching. Putting <b>the same number in every copy</b> keeps $x + x$ and $2x$ equal.

**Changes:** `− number line` · `+ two rows` · `+ slider`

**Metrics:** k = – · fare = – (no taxi ride in this step)

**Interaction:** `slider` $x$ from −5 to 10, step 1. Both rows update; their values always match.

### Step 7 · Two boxes · technique

**Title:** A recipe with two variables

**Scene:** `polygon` r1: a rectangle, top/bottom sides labelled $l$, left/right labelled $w$. `text` e4 "$P = 2l + 2w$". `panel` p2 reveals: "$l = 7$, $w = 3$" → "$2 \times (7) + 2 \times (3)$" → "$= 14 + 6$" → "$= 20$". The side labels change to 7 and 3.

**Body:**

The <b>perimeter</b> of a shape is the distance all the way round it. For a rectangle with length $l$ and width $w$, it is $P = 2l + 2w$.

Two boxes, two numbers. With $l = 7$ cm and $w = 3$ cm: $2 \times 7 + 2 \times 3 = 14 + 6 = 20$ cm.

**Changes:** `− rows` · `+ rectangle` · `+ panel p2`

**Metrics:** k = – · fare = –

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The taxi with price tag ₹90 and `text` "$30 + 12 \times (5) = 90$". Small reminder `text` "$x = -3$: $10 - (-3) = 13$".

**Body:**

- To <b>substitute</b>, replace the box with its number.
- The hidden $\times$ comes back: $12k$ becomes $12 \times (5)$.
- Put the number in <b>brackets</b>, especially if it is negative.
- Then follow the order of operations.
- The same letter gets the same number everywhere.

**Callout (next):** Next: function machines, where a number goes in, a rule is applied, and a number comes out.

**Changes:** `~ summary view`

**Metrics:** k = 5 · fare = 90

## Recap

- Substituting means replacing a variable with the number it holds.
- After substituting, $3x$ becomes $3 \times (\text{number})$, never a number written next to 3.
- Always use brackets around the number you put in.
- Use the order of operations (BODMAS / PEMDAS) to finish the calculation.
- Every copy of the same letter gets the same number.

## Practice

1. If $a = 3$, find $a + 9$. — **Answer:** 12 — _Why:_ $3 + 9 = 12$.
2. If $x = 5$, find $4x - 3$. — **Answer:** 17 — _Why:_ $4 \times 5 = 20$, then $20 - 3 = 17$.
3. If $y = -2$, find $3y + 10$. — **Answer:** 4 — _Why:_ $3 \times (-2)$ is three lots of $-2$, which is $-6$; then $-6 + 10 = 4$.
4. If $p = 4$ and $q = 1$, find $5p - 2q$. — **Answer:** 18 — _Why:_ $5 \times 4 - 2 \times 1 = 20 - 2 = 18$.
5. A party for $n$ guests costs $500 + 120n$ rupees. What does it cost for 15 guests? — **Answer:** ₹2300 — _Why:_ $120 \times 15 = 1800$, then $500 + 1800 = 2300$.

## Visuals needed

- `box` (new, from `variables-and-expressions`): lifts out of an expression and is replaced by a number tile in brackets.
- `exprTree`: collapses $30 + 12 \times 5$ node by node.
- `numberLine`, `dot`, `jump`: the walk $10 - (-3) = 13$.
- `polygon`: rectangle with side labels that change from letters to numbers.
- `panel`: step-by-step substitution lines.

## Next up

`what-is-a-function`: a function is a machine that substitutes for you: put a number in, follow the recipe, and one number comes out.
