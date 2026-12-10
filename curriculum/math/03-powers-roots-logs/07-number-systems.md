---
id: number-systems
module: 03-powers-roots-logs
title: Natural, integer, rational, irrational, real
summary: Each family of numbers was invented to answer a question the last one couldn't. Together they fill the whole number line.
level: beginner
minutes: 9
requires: [irrational-numbers-and-surds, negative-numbers, visual-division]
curricula: [CBSE 9, ICSE 9, IGCSE, IB MYP 4, Common Core 8.NS.1]
---

# Natural, integer, rational, irrational, real

## Why this matters

$5$, $-3$, $\frac{3}{4}$, $0.333\ldots$, $\sqrt{2}$ and $\pi$ are all numbers, but they are different kinds. Mathematicians sort them into families, each one inside the next, like boxes inside boxes. In this lesson you see why each new family was needed, and where every number you know belongs.

## Goals

1. Describe natural numbers and integers, and why integers were needed (ticks at step 3)
2. Describe rational numbers and why their decimals end or repeat (ticks at step 5)
3. Place irrational numbers and see that rational + irrational = real numbers (ticks at step 6)
4. Sort any number into its smallest family (ticks at step 8)

## Misconceptions this lesson fixes

- **"$\pi = \frac{22}{7}$"** → $\frac{22}{7} = 3.142857\ldots$ but $\pi = 3.141592\ldots$; $\frac{22}{7}$ is only an approximation (step 9).
- **"$\sqrt{9}$ is irrational because it has a root sign"** → $\sqrt{9} = 3$, a natural number (step 8).
- **"Integers aren't rational"** → every integer is a fraction: $5 = \frac{5}{1}$ (step 4).

## Metrics (HUD)

| key    | label           | meaning                                       |
| ------ | --------------- | --------------------------------------------- |
| number | Number          | the number being sorted                       |
| family | Smallest family | the smallest family it belongs to             |
| sorted | Sorted          | how many of the nine numbers have been placed |

## Storyboard

### Step 1 · The question · problem

**Title:** Where does each number belong?

**Scene:** Nine number cards scattered: "5", "0", "−3", "$\frac{3}{4}$", "0.25", "$0.333\ldots$", "$\sqrt{2}$", "$\pi$", "$\sqrt{9}$". An empty set of nested boxes (new `nestedSets` entity) with four unlabelled rings, one inside the next, plus an unlabelled region in the outer ring. `text` "Which family? ?" (tone unknown).

**Body:**

All nine cards are numbers. But some are counting numbers, some are below zero, some are fractions, and some, like $\sqrt{2}$, can't be written as fractions at all.

Mathematicians group numbers into <b>families</b>, also called <b>sets</b>: collections of numbers that share a property. Which family does each card belong to?

**Changes:** `+ nine number cards` · `+ empty nested rings`

**Metrics:** number = ? · family = ? · sorted = 0

### Step 2 · Counting numbers · explore

**Title:** Natural numbers: 1, 2, 3, …

**Scene:** `numberLine` from −4 to 6. Blue `dot`s at 1, 2, 3, 4, 5 with an arrow "…" to the right. The innermost ring of `nestedSets` labels itself "ℕ natural numbers" and fills blue. The "5" card drops into it.

**Body:**

The first numbers anyone used were for counting: 1, 2, 3, 4… These are the <b>natural numbers</b>, written $\mathbb{N}$.

Add two natural numbers, or multiply them, and you always get another natural number. The card 5 goes here.

**Callout (tip):** Books disagree about 0. In India, natural numbers start at 1 and "whole numbers" are 0, 1, 2, 3…. Many other books include 0 in $\mathbb{N}$. Check which your course uses.

**Changes:** `+ number line with natural-number dots` · `~ inner ring labelled ℕ` · `~ card 5 placed`

**Metrics:** number = 5 · family = natural · sorted = 1

### Step 3 · Below zero · explore

**Title:** $3 - 5$ needs the integers

**Scene:** A `jump` from 3 left by 5 runs off the natural numbers and lands at −2. Dots appear at 0, −1, −2, −3, −4 (green). The second ring labels itself "ℤ integers" and fills green around ℕ. Cards "0" and "−3" drop into the green ring.

**Body:**

Natural numbers can't answer $3 - 5$. Walking 5 left from 3 takes you past 1, off the end of the natural numbers. So we add 0 and the negatives: …, −3, −2, −1, 0, 1, 2, 3, …

These are the <b>integers</b>, written $\mathbb{Z}$ (from the German word "Zahlen", meaning numbers). Every natural number is an integer too, so ℕ sits <b>inside</b> ℤ.

**Changes:** `+ jump 3 − 5` · `+ dots for 0 and negatives` · `~ second ring labelled ℤ` · `~ cards 0 and −3 placed`

**Metrics:** number = −3 · family = integer · sorted = 3

### Step 4 · Fractions · explore

**Title:** $3 \div 4$ needs the rationals

**Scene:** The segment from 0 to 1 is cut into 4 equal parts; a dot at $\frac{3}{4}$ (purple). More purple dots fill in: $-\frac{1}{2}$, $\frac{1}{3}$, $1\frac{1}{2}$. The third ring labels itself "ℚ rational numbers" and fills purple. Cards "$\frac{3}{4}$" and "0.25" drop in. A small note on "5": "$5 = \frac{5}{1}$".

**Body:**

Integers can't answer $3 \div 4$. We need fractions. A <b>rational number</b> is any number that can be written as $\frac{p}{q}$, where $p$ and $q$ are integers and $q$ is not 0. They are written $\mathbb{Q}$, for "quotient", the answer to a division.

$\frac{3}{4}$ is rational, and so is $0.25 = \frac{1}{4}$. Every integer is rational too: $5 = \frac{5}{1}$ and $-3 = \frac{-3}{1}$. So ℤ sits inside ℚ.

**Changes:** `+ quarter divisions and rational dots` · `~ third ring labelled ℚ` · `~ cards ¾ and 0.25 placed`

**Metrics:** number = 3/4 · family = rational · sorted = 5

### Step 5 · Ending or repeating · derive

**Title:** Why a fraction's decimal must end or repeat

**Scene:** `panel` with the long division of 1 ÷ 7. Each line shows the remainder, which is also added to a remainder tracker: 1, 3, 2, 6, 4, 5, then 1 again (highlighted). The digits 1, 4, 2, 8, 5, 7 then repeat: "$\frac{1}{7} = 0.142857\,142857\ldots$". Card "$0.333\ldots$" drops into ℚ with "= $\frac{1}{3}$".

**Body:**

Work out $1 \div 7$ by long division. Each step leaves a remainder smaller than 7, so it can only be 0, 1, 2, 3, 4, 5 or 6. If it is ever 0, the decimal ends.

If not, there are only 6 possible remainders, so one <b>must come back</b>, and from then on the same digits repeat forever. Dividing by any whole number works the same way, so every fraction's decimal either ends or repeats. That's why $0.333\ldots = \frac{1}{3}$ is rational.

**Changes:** `+ long division of 1 ÷ 7 with remainder tracker` · `~ card 0.333… placed`

**Metrics:** number = 0.333… · family = rational · sorted = 6

### Step 6 · The gaps · explore

**Title:** Irrationals fill the gaps: the real numbers

**Scene:** Back to the `numberLine`. Even though rational dots are packed tightly, the diagonal arc from the √2 lesson lands on $\sqrt{2}$ in a gap (orange dot). More orange dots: $\pi$, $-\sqrt{3}$. The outermost ring labels itself "ℝ real numbers"; the part of ℝ outside ℚ shades orange, labelled "irrational". Cards "$\sqrt{2}$" and "$\pi$" drop into the orange part.

**Body:**

You proved $\sqrt{2}$ is not a fraction. Yet it is a point on the line. Numbers like this, with decimals that never end and never repeat, are the <b>irrational numbers</b>. $\pi$ is one too.

Put the rationals and the irrationals together and every point on the number line has a number. All of them together are the <b>real numbers</b>, written $\mathbb{R}$.

**Changes:** `~ number line gains irrational dots` · `~ outer ring labelled ℝ, irrational part shaded` · `~ cards √2 and π placed`

**Metrics:** number = √2 · family = irrational · sorted = 8

### Step 7 · The whole picture · insight

**Title:** Boxes inside boxes

**Scene:** `nestedSets` fully labelled: ℕ inside ℤ inside ℚ inside ℝ, with the irrational region as the part of ℝ outside ℚ. Arrows between rings labelled with the question that forced each new family: "3 − 5?", "3 ÷ 4?", "√2?".

**Body:**

Each family sits inside the next: <b>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ</b> (the sign ⊂ means "sits inside"). Each new family was needed to answer a question the one before couldn't.

The irrational numbers are not inside ℚ. They are the <b>rest of ℝ</b>: every real number is either rational or irrational, never both.

**Changes:** `− number line` · `~ nested rings fully labelled` · `+ arrows with the questions`

**Metrics:** number = — · family = — · sorted = 8

### Step 8 · $\sqrt{9}$ · predict

**Title:** Where does $\sqrt{9}$ go?

**Scene:** The last card "$\sqrt{9}$" hovers above the rings. On reveal it flips to "3" and drops into ℕ (blue).

**Body:**

$\sqrt{9}$ has a root sign, like $\sqrt{2}$. But $3 \times 3 = 9$, so $\sqrt{9} = 3$.

3 is a counting number, so $\sqrt{9}$ belongs in <b>ℕ</b>, the innermost family. Always work out what a number <b>is</b> before you sort it.

**Changes:** `~ card √9 flips to 3 and drops into ℕ`

**Metrics:** number = √9 · family = natural · sorted = 9

**Interaction:** `predict`: "What is the smallest family that $\sqrt{9}$ belongs to?" Choices: natural · rational · irrational. Correct: natural. Hints: rational → "It is rational, but there's a smaller family. What is $\sqrt{9}$?" · irrational → "Work it out first: which number times itself is 9?"

### Step 9 · π is not 22/7 · insight

**Title:** $\frac{22}{7}$ is close to $\pi$, not equal

**Scene:** `numberLine` zoomed in from 3.140 to 3.144. `dot` "$\pi = 3.14159\ldots$" (orange) and `dot` "$\frac{22}{7} = 3.142857\ldots$" (purple), a visible gap between them. `text` "π = 22/7 ✗" crossed out (tone warn).

**Body:**

You may have been told to use $\frac{22}{7}$ for $\pi$. That is a handy approximation, but $\frac{22}{7} = 3.142857\ldots$ while $\pi = 3.141592\ldots$. They differ in the third decimal place.

$\frac{22}{7}$ is a fraction, so its decimal repeats. $\pi$ is irrational, so <b>no fraction equals it exactly</b>.

**Callout (warn):** "Use $\frac{22}{7}$ for $\pi$" means "use it as an approximation". $\pi$ itself is irrational.

**Changes:** `+ zoomed number line with π and 22/7` · `+ crossed-out π = 22/7`

**Metrics:** number = π · family = irrational · sorted = 9

**Interaction:** `drag`: before the recap, the learner can drag any card (one handle per card) back out and re-drop it; a wrong drop turns the card red with a one-line hint: 5 → "5 is a counting number. Which family is innermost?" · 0 → "0 is not a counting number. Is it an integer?" · −3 → "−3 is below zero. Which family has negatives?" · $\frac{3}{4}$ → "3/4 is a fraction. Which family holds fractions?" · 0.25 → "0.25 = 1/4. Is that a fraction?" · $0.333\ldots$ → "0.333… = 1/3. Is that a fraction?" · $\sqrt{2}$ → "√2 is not a fraction. Where do irrationals go?" · $\pi$ → "π is not a fraction. Where do irrationals go?" · 3 ($\sqrt{9}$) → "√9 = 3. What is the smallest family for 3?"

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The full `nestedSets` with all nine cards in place, and the number line beneath with dots coloured by family.

**Body:**

- Natural numbers ℕ: 1, 2, 3, … (some books include 0).
- Integers ℤ: the naturals, 0 and the negatives.
- Rationals ℚ: anything written $\frac{p}{q}$ (integers, $q \neq 0$); decimals end or repeat.
- Irrationals: real numbers that are not fractions; decimals never end or repeat.
- Reals ℝ: rationals and irrationals together fill the whole line. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ.

**Callout (next):** Later: even the real numbers can't answer every question. Complex numbers step off the line into a plane.

**Changes:** `~ summary view`

**Metrics:** number = — · family = — · sorted = 9

## Recap

- ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ, and the irrationals are the part of ℝ outside ℚ.
- A number is rational exactly when its decimal ends or repeats.
- Simplify a number before sorting it: $\sqrt{9} = 3$, $0.25 = \frac14$.
- $\frac{22}{7}$ is only an approximation to $\pi$.

## Practice

1. What is the smallest family that $-7$ belongs to? — **Answer:** the integers ℤ — _Why:_ it is below zero, so not natural, and it is a whole number.
2. Is 0.75 rational? — **Answer:** yes — _Why:_ $0.75 = \frac{3}{4}$, and the decimal ends.
3. Give a number that is rational but not an integer, and one that is an integer but not natural. — **Answer:** for example $\frac{1}{2}$ and $-4$ — _Why:_ $\frac12$ is a fraction between whole numbers; $-4$ is below zero.
4. Is $0.101001000100001\ldots$ (one more 0 each time) rational? — **Answer:** no, irrational — _Why:_ the gaps keep growing, so no block of digits ever repeats, and the decimal never ends.
5. Asha says $\pi = \frac{22}{7}$ exactly. Show she is wrong using decimals. — **Answer:** $\frac{22}{7} = 3.142857\ldots$ but $\pi = 3.141592\ldots$ — _Why:_ they differ in the third decimal place; and $\pi$ is irrational, so no fraction can equal it.

## Visuals needed

- **New** `nestedSets`: up to four concentric labelled regions (ℕ, ℤ, ℚ, ℝ) with a shaded region "ℝ outside ℚ" for irrationals; regions fill in one per step; number cards drop into regions; drag-to-sort with bounce-back hints. (`venn` handles overlapping sets; this needs strict nesting.)
- `numberLine`, `dot`, `jump`: dots coloured by family; a zoom from 3.140 to 3.144.
- `panel`: long division of 1 ÷ 7 with a remainder tracker that highlights the first repeat.
- Number cards (`text` in a card) that flip ($\sqrt9 \to 3$).

## Next up

`logarithms`: now that every real number has a home, we turn powers around and ask “what power gives this number?”. (Much later, `complex-numbers` adds one more family: numbers that square to $-1$.)
