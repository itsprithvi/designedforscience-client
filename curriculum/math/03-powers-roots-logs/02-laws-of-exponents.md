---
id: laws-of-exponents
module: 03-powers-roots-logs
title: Laws of powers, zero and negative exponents
summary: Count factors to discover the laws of powers, then follow a halving pattern to find out what 2⁰ and 2⁻³ have to mean.
level: beginner
minutes: 10
requires: [exponents, dividing-fractions, adding-and-subtracting-integers]
curricula:
  [CBSE 7, CBSE 8, ICSE 8, Cambridge Lower Secondary 8, IGCSE, IB MYP 3, Common Core 8.EE.1]
---

# Laws of powers, zero and negative exponents

## Why this matters

Multiplying $2^3$ by $2^4$ by writing out every 2 works, but it is slow. And what could $2^0$ mean? Zero 2s multiplied together sounds like nonsense. In this lesson you find shortcuts by counting factors, and then let a halving pattern tell you what zero and negative exponents must mean. Nothing here is a rule to memorise.

## Goals

1. Derive the product law $a^m \times a^n = a^{m+n}$ by counting factors (ticks at step 2)
2. Derive the power and quotient laws (ticks at step 4)
3. Show from a pattern that $a^0 = 1$ (ticks at step 6)
4. Show that a negative exponent means "1 divided by" a power (ticks at step 8)

## Misconceptions this lesson fixes

- **"$2^3 \times 2^4 = 2^{12}$"** → counting the 2s gives seven, so $2^7$; exponents add when you multiply (step 2).
- **"$2^0 = 0$"** → the halving pattern and the quotient law both give 1 (steps 5–6).
- **"$2^{-3}$ is a negative number"** → it is $\frac{1}{8}$, a small positive number (step 8).

## Metrics (HUD)

| key   | label  | meaning                    |
| ----- | ------ | -------------------------- |
| m     | m      | the first exponent         |
| n     | n      | the second exponent        |
| law   | Result | the exponent the law gives |
| value | Value  | the actual number          |

## Storyboard

### Step 1 · The question · problem

**Title:** Is there a shortcut for $2^3 \times 2^4$? And what is $2^0$?

**Scene:** `text` row 1: "$2^3 \times 2^4$ = ?" (tone unknown). Row 2: "$2^0$ = ?" (tone unknown). A `panel` titled "Laws found" is empty.

**Body:**

Powers are repeated multiplication: $2^3 = 2 \times 2 \times 2$. Now we want to multiply and divide powers without writing out every factor.

And there is a puzzle: $2^0$ would mean "zero 2s multiplied". What could that be? Let's find out by counting, not guessing.

**Changes:** `+ two questions` · `+ empty "Laws found" panel`

**Metrics:** m = 3 · n = 4 · law = ? · value = ?

### Step 2 · Multiplying powers · derive

**Title:** Count the factors: exponents add

**Scene:** `text` "$2^3 \times 2^4$" expands into chips: (2 × 2 × 2) × (2 × 2 × 2 × 2), the first group blue, the second orange. The brackets dissolve and the chips are counted 1–7. Result: "$2^7 = 128$" (tone result). Panel line 1: "$a^m \times a^n = a^{m+n}$".

**Body:**

$2^3$ is three 2s and $2^4$ is four 2s. Multiplying them puts all the 2s in one long row: $3 + 4 = 7$ of them. So $2^3 \times 2^4 = 2^7 = 128$.

This works for any base. Using letters to stand for any numbers: <b>$a^m \times a^n = a^{m+n}$</b>. When you multiply powers of the same base, add the exponents.

**Callout (warn):** Add the exponents, don't multiply them: $2^3 \times 2^4$ is $2^7$, not $2^{12}$. Count the chips if in doubt.

**Changes:** `~ product expands into 7 chips` · `+ panel line: product law`

**Metrics:** m = 3 · n = 4 · law = 7 · value = 128

### Step 3 · A power of a power · predict

**Title:** What is $(2^3)^2$?

**Scene:** `text` "$(2^3)^2$ = ?". On reveal: it becomes "$2^3 \times 2^3$", then two blue groups of three chips, counted 1–6. Result "$2^6 = 64$". Panel line 2: "$(a^m)^n = a^{m \times n}$".

**Body:**

$(2^3)^2$ means $2^3$ squared: $2^3 \times 2^3$. That is two groups of three 2s, so <b>$2 \times 3 = 6$</b> twos: $2^6 = 64$.

In general, $(a^m)^n$ is $n$ groups of $m$ copies, so $(a^m)^n = a^{m \times n}$. Here the exponents multiply, because you are counting groups of groups.

**Changes:** `~ new expression (2³)²` · `+ two groups of three chips` · `+ panel line: power law`

**Metrics:** m = 3 · n = 2 · law = 6 · value = 64

**Interaction:** `predict`: "What is $(2^3)^2$?" Choices: $2^5$ · $2^6$ · $2^9$. Correct: $2^6$. Hints: $2^5$ → "That adds 3 + 2. Write it out: $2^3 \times 2^3$. How many 2s?" · $2^9$ → "That is $3 \times 3$. There are only 2 groups of three."

### Step 4 · Dividing powers · derive

**Title:** Cancel the factors: exponents subtract

**Scene:** A fraction: numerator 2 × 2 × 2 × 2 × 2, denominator 2 × 2. Pairs of matching 2s (one top, one bottom) are linked and fade out together, each pair labelled "2 ÷ 2 = 1". Three 2s remain on top. Result: "$2^5 \div 2^2 = 2^3 = 8$". Panel line 3: "$a^m \div a^n = a^{m-n}$".

**Body:**

$2^5 \div 2^2$ can be written as a fraction with five 2s on top and two 2s below. Each 2 on the bottom cancels one 2 on top, because $2 \div 2 = 1$.

Two pairs cancel, leaving $5 - 2 = 3$ twos: $2^3 = 8$. So <b>$a^m \div a^n = a^{m-n}$</b>: dividing powers of the same base subtracts the exponents.

**Changes:** `− groups` · `+ fraction of chips with cancelling pairs` · `+ panel line: quotient law`

**Metrics:** m = 5 · n = 2 · law = 3 · value = 8

### Step 5 · The pattern · derive

**Title:** Walk down the powers of 2

**Scene:** `table` with columns "Power" and "Value": $2^4$ = 16, $2^3$ = 8, $2^2$ = 4, $2^1$ = 2, and a new row "$2^0$ = ?" (tone unknown). Between rows, arrows labelled "÷ 2". On reveal, "?" becomes "1".

**Body:**

Write the powers of 2 in a column, biggest first. Each time the exponent goes down by 1, you remove one factor of 2, so the value is <b>divided by 2</b>: 16, 8, 4, 2.

Keep the pattern going one more step. The exponent goes from 1 to 0, so divide by 2 once more: $2 \div 2 = 1$. The pattern says <b>$2^0 = 1$</b>.

**Changes:** `− fraction` · `+ table of powers of 2 with ÷ 2 arrows` · `~ 2⁰ row filled with 1`

**Metrics:** m = 0 · n = ? · law = 0 · value = 1

### Step 6 · Zero exponent · insight

**Title:** Two routes, same answer: $a^0 = 1$

**Scene:** Beside the table, a fraction: three 2s over three 2s; all three pairs cancel, leaving "1". Two arrows meet at "$2^0 = 1$": one from the quotient law "$2^3 \div 2^3 = 2^{3-3} = 2^0$", one from "anything ÷ itself = 1". A crossed-out ghost "$2^0 = 0$ ✗" (tone warn). Panel line 4: "$a^0 = 1$ (for any base except 0)".

**Body:**

Check with the quotient law. $2^3 \div 2^3 = 2^{3-3} = 2^0$. But any number divided by itself is 1. So $2^0$ <b>has to be 1</b> for the law to keep working.

The same reasoning works for any base that is not 0: $5^0 = 1$, $10^0 = 1$. (Dividing by 0 makes no sense, so 0 is left out.)

**Callout (warn):** $2^0$ is 1, not 0. "Zero 2s" means every 2 has cancelled away, as in $2^3 \div 2^3$, and what is left is 1.

**Changes:** `+ cancelling fraction 2³ ÷ 2³` · `+ two routes meeting at 2⁰ = 1` · `+ panel line: zero exponent`

**Metrics:** m = 3 · n = 3 · law = 0 · value = 1

### Step 7 · Below zero · derive

**Title:** Keep halving: negative exponents

**Scene:** The `table` extends downward: "$2^{-1}$ = $\frac{1}{2}$", "$2^{-2}$ = $\frac{1}{4}$", "$2^{-3}$ = $\frac{1}{8}$", each row arriving with a "÷ 2" arrow. A `bar` beside each value shrinks by half each row (whole, half, quarter, eighth).

**Body:**

Nothing stops the pattern at 0. Each step down still divides by 2. So $2^{-1} = 1 \div 2 = \frac{1}{2}$. Then $2^{-2} = \frac{1}{4}$ and $2^{-3} = \frac{1}{8}$.

Look at the denominators: 2, 4, 8, which are $2^1$, $2^2$, $2^3$. So <b>$2^{-3} = \frac{1}{2^3}$</b>. A negative exponent means "1 divided by the power".

**Changes:** `~ table extends to 2⁻¹, 2⁻², 2⁻³` · `+ halving bars`

**Metrics:** m = −3 · n = ? · law = −3 · value = 1/8

### Step 8 · Check with the law · insight

**Title:** $2^2 \div 2^5$ agrees

**Scene:** Fraction: 2 × 2 on top, 2 × 2 × 2 × 2 × 2 below. Two pairs cancel, leaving "1" on top and 2 × 2 × 2 below: "$\frac{1}{8}$". Quotient law alongside: "$2^{2-5} = 2^{-3}$". Both meet at "$2^{-3} = \frac{1}{8}$". Panel line 5: "$a^{-n} = \frac{1}{a^n}$". A ghost "$2^{-3} = -8$ ✗" crossed out.

**Body:**

Try $2^2 \div 2^5$ by cancelling. Two 2s cancel, leaving 1 on top and three 2s below: $\frac{1}{8}$. The quotient law says $2^{2-5} = 2^{-3}$. Both routes agree.

So <b>$a^{-n} = \frac{1}{a^n}$</b>. A negative exponent makes a small positive fraction, not a negative number.

**Callout (tip):** The minus sign in the exponent means "divide", not "below zero": $2^{-3} = \frac{1}{8}$, never $-8$.

**Changes:** `~ table hidden` · `+ cancelling fraction 2² ÷ 2⁵` · `+ panel line: negative exponent`

**Metrics:** m = 2 · n = 5 · law = −3 · value = 1/8

**Interaction:** `slider`: exponent from −4 to 4 on the base-2 table. The highlighted row, the bar and the Value metric update; a note shows how many ÷ 2 or × 2 steps from $2^0 = 1$.

### Step 9 · Same exponent · derive

**Title:** $2^3 \times 5^3 = 10^3$

**Scene:** Chips: (2 × 2 × 2) × (5 × 5 × 5). The 2s and 5s pair up into three linked pairs, each pair labelled "2 × 5 = 10". Result: "$10 \times 10 \times 10 = 10^3 = 1000$". Panel line 6: "$a^n \times b^n = (a \times b)^n$". A small note: "$2^3 \times 3^2$: different bases and exponents, no shortcut; work it out: 8 × 9 = 72".

**Body:**

$2^3 \times 5^3$ has three 2s and three 5s. Multiplication can be done in any order, so pair each 2 with a 5. Each pair is 10, and there are 3 pairs: $10^3 = 1000$.

So <b>$a^n \times b^n = (a \times b)^n$</b> when the exponents match. If neither the bases nor the exponents match, there is no shortcut: work each power out.

**Changes:** `− fraction` · `+ 2s and 5s pairing into 10s` · `+ panel line: same exponent law`

**Metrics:** m = 3 · n = 3 · law = 3 · value = 1000

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The full "Laws found" panel, each line next to a tiny chip picture of its reason; the halving table from $2^4$ down to $2^{-3}$.

**Body:**

- $a^m \times a^n = a^{m+n}$: multiplying puts the factors in one row.
- $(a^m)^n = a^{m \times n}$: groups of groups.
- $a^m \div a^n = a^{m-n}$: matching factors cancel.
- $a^0 = 1$ and $a^{-n} = \frac{1}{a^n}$ (base not 0): each step down the pattern divides by $a$.
- $a^n \times b^n = (a \times b)^n$.

**Callout (next):** Next: standard form, which uses powers of 10 to write huge and tiny numbers.

**Changes:** `~ summary view`

**Metrics:** m = ? · n = ? · law = ? · value = ?

## Recap

- Same base, multiply → add exponents.
- Power of a power → multiply exponents.
- Same base, divide → subtract exponents.
- $a^0 = 1$; $a^{-n} = \frac{1}{a^n}$ (for $a \neq 0$).
- Same exponent → $a^n \times b^n = (a \times b)^n$.

## Practice

1. Write $3^4 \times 3^2$ as a single power and work it out. — **Answer:** $3^6 = 729$ — _Why:_ four 3s and two 3s make six 3s.
2. Simplify $5^7 \div 5^4$. — **Answer:** $5^3 = 125$ — _Why:_ four pairs of 5s cancel, leaving $7 - 4 = 3$.
3. Simplify $(2^4)^3$. — **Answer:** $2^{12} = 4096$ — _Why:_ three groups of four 2s is $3 \times 4 = 12$ twos.
4. Work out $7^0$ and $10^{-2}$. — **Answer:** 1 and $\frac{1}{100}$ — _Why:_ any non-zero base to the power 0 is 1; $10^{-2} = \frac{1}{10^2}$.
5. Some cells double in number every hour. There are $2^{10}$ cells now. Write, as powers of 2 and as numbers, how many there were 3 hours ago and how many there will be 5 hours from now. — **Answer:** $2^7 = 128$ and $2^{15} = 32{,}768$ — _Why:_ going back 3 hours divides by $2^3$ ($2^{10-3}$); going forward 5 hours multiplies by $2^5$ ($2^{10+5}$).

## Visuals needed

- Factor chips (`counter` with a number label): expand a power into chips; colour groups; count; pair chips across a multiplication; cancel matching pairs across a fraction bar (new behaviour: linked top/bottom pairs fading together).
- `table`: powers of 2 from $2^4$ to $2^{-3}$ with "÷ 2" arrows between rows; highlighted row bound to a slider.
- `bar`: halving bars (whole, ½, ¼, ⅛).
- `panel`: the growing "Laws found" list.
- `text`: crossed-out ghost answers (tone warn).

## Next up

`scientific-notation`: powers of 10, including negative exponents, let you write the size of an atom or a galaxy in a few symbols.
