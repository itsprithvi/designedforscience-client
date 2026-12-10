---
id: forming-equations
module: 04-algebra
title: Turning words into equations
summary: Translate a word puzzle, phrase by phrase, into a balance that maths can solve.
level: intermediate
minutes: 8
requires: [variables-and-expressions]
curricula: [CBSE 7, ICSE 7, IGCSE, IB MYP 2, Common Core 6.EE.B.7]
---

# Turning words into equations

## Why this matters

"I think of a number, double it, add 5, and get 17." Puzzles and real problems arrive as words. Before you can solve them, you need to write them in maths. This lesson is about that translation, and about checking that you got it right.

## Goals

1. Name the unknown with a variable and say what it stands for (ticks at step 2)
2. An equation says two expressions are equal, like a level balance (ticks at step 4)
3. Translate phrases like "more than", "less than" and "times as many" (ticks at step 6)
4. Test a translation with a small number (ticks at step 7)

## Misconceptions this lesson fixes

- **"5 times as many students as teachers" → $5s = t$** → test with 2 teachers: there must be 10 students, so $s = 5t$ (step 5).
- **"5 less than $n$" → $5 - n$** → with $n = 12$, 5 less is 7, which is $12 - 5$ (step 7).
- **"An expression and an equation are the same thing"** → an equation has an "=" and can be true or false (step 4).

## Metrics (HUD)

| key   | label     | meaning                     |
| ----- | --------- | --------------------------- |
| n     | Guess     | the number tried in the box |
| left  | Left pan  | value of the left side      |
| right | Right pan | value of the right side     |

## Storyboard

### Step 1 · The question · problem

**Title:** Can you write this puzzle in maths?

**Scene:** `text` s1, a speech bubble: "I think of a number. I double it, then add 5. I get 17." Below, `text` q: "In maths: ?" (tone `unknown`).

**Body:**

Asha says: "I think of a number. I double it, then add 5. I get 17."

Before finding her number, we need to <b>write the puzzle in maths</b>. How?

**Changes:** `+ speech bubble` · `+ question`

**Metrics:** n = ? · left = ? · right = ?

### Step 2 · Name it · explore

**Title:** Give the unknown a name

**Scene:** A `box` n appears under the words "a number" in s1, with an arrow from the words to the box. `text` key: "Let $n$ = Asha's number".

**Body:**

The unknown is Asha's number. Put it in a box and call it $n$.

Always write down <b>what your letter stands for</b>, in a full sentence: "Let $n$ be Asha's number." If there are units, include them, like "$n$ cm".

**Changes:** `+ box n` · `+ key sentence`

**Metrics:** n = ? · left = ? · right = ?

### Step 3 · Build it · technique

**Title:** Follow the words one phrase at a time

**Scene:** `machine` m1 with two stages: input `box` n → "double" → "add 5" → output. Under each stage, `text` shows the expression so far: "$n$" → "$2n$" → "$2n + 5$". At the end, "$= 17$" appears. `text` q becomes "$2n + 5 = 17$".

**Body:**

Read the words in order. "A number": $n$. "Double it": $2n$. "Then add 5": $2n + 5$.

"I get 17" says the result equals 17. So the puzzle is <b>$2n + 5 = 17$</b>.

**Changes:** `+ machine m1` · `~ q → 2n + 5 = 17`

**Metrics:** n = ? · left = $2n + 5$ · right = 17

### Step 4 · Equation · insight

**Title:** An equation is a balance

**Scene:** `machine` shrinks to the corner. `balance` b1: left pan holds two `box`es labelled $n$ and 5 `counter`s; right pan holds 17 `counter`s. A `slider` "Try a number" puts that many counters in each box; the balance tilts. At $n = 6$ it sits level and glows green.

**Body:**

An <b>equation</b> says two expressions are equal. Think of a balance: the left pan holds $2n + 5$, the right pan holds 17.

The equation is only true when the pans are level. Try numbers in the box. Only $n = 6$ balances: $2 \times 6 + 5 = 17$.

**Callout (concept):** $2n + 5$ is an expression (a recipe). $2n + 5 = 17$ is an equation (a statement that can be true or false).

**Changes:** `+ balance b1` · `+ slider`

**Metrics:** n = 3 · left = 11 · right = 17 (the slider's start; they follow the slider)

**Interaction:** `slider` "Try a number" 0 to 10, step 1, start 3. Updates counters in both boxes, metrics `left` ($2n + 5$) and `right` (17); the balance tilts left if left > right, right if left < right, level at $n = 6$.

### Step 5 · Careful words · predict

**Title:** "5 times as many students as teachers"

**Scene:** Balance fades. Two `group`s: g1 "teachers" with 2 `counter`s (adult icon), g2 "students" with 10 `counter`s (child icon), hidden until the reveal. `text` q: "$s$ = students, $t$ = teachers. Which equation?"

**Body:**

A school has 5 times as many students as teachers. Let $s$ be the number of students and $t$ the number of teachers.

Which equation is right? Think before you choose.

**Callout (warn):** Test with a small number. If there are 2 teachers, there are 10 students. $s = 5t$ gives $10 = 5 \times 2$ ✓. $5s = t$ would give 50 = 2 ✗.

**Changes:** `− balance` · `+ teacher and student groups (after answer)` · `+ q`

**Metrics:** n = – · left = – · right = – (no balance in this step)

**Interaction:** `predict`: "Which equation says there are 5 times as many students as teachers?" Choices: $5s = t$, $s = 5t$, $s + 5 = t$. Correct: $s = 5t$. Hints: $5s = t$ → "Try 2 teachers. Then $5s = 2$ would mean fewer students than teachers." $s + 5 = t$ → "'Times as many' means multiply, and there are more students, not more teachers."

### Step 6 · Word list · technique

**Title:** Common phrases and their symbols

**Scene:** `table` t1, rows revealed one by one: "is, equals, gives, makes" → $=$; "more than, plus, increased by, total" → $+$; "less than, minus, decreased by, difference" → $-$; "times, twice, double, product, of" → $\times$; "shared equally, divided by, half of" → $\div$.

**Body:**

Many words point to the same symbol. Here are the common ones.

Use the table as a guide, not a rule to memorise. <b>Always ask what the sentence means</b>, then check with a number.

**Changes:** `− groups` · `+ table t1`

**Metrics:** n = – · left = – · right = –

### Step 7 · Order matters · prove

**Title:** Why "5 less than $n$" is $n - 5$

**Scene:** `numberLine` l1 from 0 to 15. `dot` at 12 labelled "$n = 12$". `jump` 5 steps left to 7, labelled "5 less". `text` row: "$n - 5 = 12 - 5 = 7$ ✓" and "$5 - n = 5 - 12$: goes below 0, not 7 ✗" (in grey).

**Body:**

"5 less than $n$" means start at $n$ and go down 5. Test with $n = 12$: 5 less than 12 is 7.

$12 - 5 = 7$ matches. $5 - 12$ would start at 5 and go down 12, far below 7, so it does not match. So "5 less than $n$" is <b>$n - 5$</b>. The test number told us which order is right.

**Changes:** `− table` · `+ number line` · `+ jump` · `+ test rows`

**Metrics:** n = 12 · left = 7 · right = 7

### Step 8 · A real one · technique

**Title:** Pens and a notebook

**Scene:** Shop shelf: 4 `counter`s (pens, each tagged "₹$p$") and 1 notebook tagged "₹20". Receipt `text`: "Total ₹100". `panel` p1: "Let $p$ = price of one pen in ₹" → "4 pens: $4p$" → "plus notebook: $4p + 20$" → "$4p + 20 = 100$".

**Body:**

Four pens and a ₹20 notebook cost ₹100 altogether. All the pens cost the same.

Let $p$ be the price of one pen in rupees. Four pens cost $4p$, add the notebook: $4p + 20$. That equals the bill: <b>$4p + 20 = 100$</b>.

**Changes:** `− number line` · `+ shop shelf` · `+ panel p1`

**Metrics:** n = – · left = $4p + 20$ · right = 100

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Balance b1 (level) with $2n + 5$ and 17, and `text` "Let $n$ = Asha's number".

**Body:**

- Start with "Let $n$ be …" and say what the letter means.
- Translate <b>phrase by phrase</b>, in order.
- An equation says two sides are equal, like a level balance.
- "5 less than $n$" is $n - 5$; "5 times as many $s$ as $t$" is $s = 5t$.
- <b>Test with a small number</b> to catch mistakes.

**Callout (next):** Next: find the number in the box by keeping the balance level.

**Changes:** `~ summary view`

**Metrics:** n = 6 · left = 17 · right = 17

## Recap

- Name the unknown and say what it stands for, with units.
- Build the expression phrase by phrase, then join the two sides with "=".
- An equation is a balance: true only when both sides have the same value.
- Order matters for "less than"; "times as many" needs care.
- Check your equation by testing a small number.

## Practice

1. A number plus 8 is 15. Write an equation. — **Answer:** $n + 8 = 15$ — _Why:_ start with $n$, add 8, and "is" means $=$.
2. Three times a number is 21. — **Answer:** $3n = 21$ — _Why:_ "three times" is $3 \times n$.
3. 4 less than a number is 10. — **Answer:** $n - 4 = 10$ — _Why:_ start at $n$ and go down 4.
4. Sara has $x$ stickers. Tom has twice as many. Together they have 36. — **Answer:** $x + 2x = 36$ (or $3x = 36$) — _Why:_ Tom has $2x$, and the total is $x + 2x$.
5. A taxi charges ₹40 plus ₹15 per km. A ride cost ₹160. Write an equation for the distance $k$ km. — **Answer:** $40 + 15k = 160$ — _Why:_ $k$ km cost $15k$, plus the ₹40 start, equals ₹160.

## Visuals needed

- `box` (new, from `variables-and-expressions`): sits on balance pans; fills with counters from a slider.
- `balance`: pans hold boxes and counters; tilts live as the slider changes; glows when level.
- `machine`: two-stage word machine showing the expression growing.
- `numberLine`, `dot`, `jump`: "5 less than 12".
- `table`: phrase → symbol list.
- `group`, `counter`: teachers and students.

## Next up

`solving-linear-equations`: now that the puzzle is a balance, you will find the number in the box by doing the same thing to both pans.
