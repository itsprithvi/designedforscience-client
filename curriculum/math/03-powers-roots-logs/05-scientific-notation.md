---
id: scientific-notation
module: 03-powers-roots-logs
title: Standard form: from atoms to galaxies
summary: Write the distance to the Sun and the width of an atom in a few symbols, by counting how far the digits slide.
level: beginner
minutes: 9
requires: [laws-of-exponents, decimals-and-place-value]
curricula: [CBSE 8, ICSE 8, ICSE 9, Cambridge Lower Secondary 9, IGCSE, IB MYP 3, Common Core 8.EE.3, Common Core 8.EE.4]
---

# Standard form: from atoms to galaxies

## Why this matters

The Sun is about 150,000,000 km from Earth. A hydrogen atom is about 0.0000000001 m wide. Numbers like these are hard to read, and people often miscount the zeros. Scientists write them as a small number times a power of 10. In this lesson you learn this way of writing, called standard form or scientific notation, and how to calculate with it.

## Goals

1. Write a large number in standard form by counting place-value moves (ticks at step 3)
2. Write a small number in standard form with a negative power of 10 (ticks at step 5)
3. Compare numbers in standard form (ticks at step 7)
4. Multiply and divide in standard form using the laws of powers (ticks at step 9)

## Misconceptions this lesson fixes

- **"$45 \times 10^3$ is standard form"** → it equals 45,000, but the front number must be at least 1 and less than 10: $4.5 \times 10^4$ (step 4).
- **"$0.0003 = 3 \times 10^4$"** → numbers smaller than 1 need a negative power of 10 (step 6).
- **"$9 \times 10^4$ is bigger than $3 \times 10^5$ because 9 > 3"** → compare the powers first (step 7).

## Metrics (HUD)

| key   | label | meaning                                        |
| ----- | ----- | ---------------------------------------------- |
| a     | Front | the number in front (at least 1, less than 10) |
| n     | Power | the power of 10                                |
| moves | Moves | how many places the digits slid                |

## Storyboard

### Step 1 · The question · problem

**Title:** How do you write the very big and the very small?

**Scene:** Two cards. Left: a sun icon and "Earth to Sun ≈ 150,000,000 km". Right: an atom icon and "Hydrogen atom ≈ 0.0000000001 m wide". Under each: "= ? × 10^?" (tone unknown).

**Body:**

The Sun is about <b>150,000,000 km</b> away. A hydrogen atom is about <b>0.0000000001 m</b> across.

Quick: how many zeros does each have? Losing count is very common. Is there a shorter, safer way to write them?

**Changes:** `+ two cards with long numbers` · `+ "? × 10^?" under each`

**Metrics:** a = ? · n = ? · moves = ?

### Step 2 · Sliding digits · explore

**Title:** × 10 slides every digit one place left

**Scene:** Atom card dimmed. `placeChart` with columns from hundred-millions to tenths. Digits "1 5" start as 1.5 (ones 1, tenths 5). Each "× 10" press slides both digits one column left; a move counter runs 1 … 8, ending at 150,000,000 (empty places fill with 0).

**Body:**

Start with 1.5. Multiplying by 10 makes everything ten times bigger, so every digit <b>slides one place to the left</b>: 1.5 becomes 15.

Do it again and again. After 8 slides, 1.5 has become 150,000,000. So $150{,}000{,}000 = 1.5 \times 10 \times 10 \times \dots$ (eight 10s) $= 1.5 \times 10^8$.

**Changes:** `+ place chart` · `~ digits slide left 8 times`

**Metrics:** a = 1.5 · n = 8 · moves = 8

**Interaction:** `slider`: number of × 10 presses from 0 to 8; digits slide and the number below updates live.

### Step 3 · Standard form · insight

**Title:** A number from 1 to 10, times a power of 10

**Scene:** Sun card: "150,000,000 km = $1.5 \times 10^8$ km" (tone result). Labels: "1.5: at least 1, less than 10", "$10^8$: how many places". A ruler-style strip shows the allowed front numbers: a shaded `interval` from 1 (closed) to 10 (open).

**Body:**

This way of writing is called <b>standard form</b> (or <b>scientific notation</b>): a number that is at least 1 and less than 10, times a power of 10.

The front number keeps the digits that matter. The power says how many places they slid. In symbols: $a \times 10^n$, where $1 \le a < 10$.

**Callout (tip):** In the USA, "standard form" can mean a number written the ordinary way, like 150,000,000. "Scientific notation" means the same thing everywhere.

**Changes:** `+ standard form on the sun card` · `+ labels and the 1-to-10 interval`

**Metrics:** a = 1.5 · n = 8 · moves = 8

### Step 4 · 45,000 · predict

**Title:** Write 45,000 in standard form

**Scene:** `placeChart` with 45,000. On reveal, digits slide right until the 4 sits in the ones place: 4.5, moves counted 4. Result "$4.5 \times 10^4$" (tone result). Beside it "$45 \times 10^3$" with a note "equal, but 45 is not less than 10".

**Body:**

Slide the digits of 45,000 to the right until only one digit is before the point: 4.5. That took 4 slides, so $45{,}000 = 4.5 \times 10^4$.

$45 \times 10^3$ is also equal to 45,000, but it isn't standard form, because 45 is not less than 10. Standard form means <b>everyone writes each number the same way</b>.

**Changes:** `~ place chart shows 45,000` · `+ result 4.5 × 10⁴`

**Metrics:** a = 4.5 · n = 4 · moves = 4

**Interaction:** `predict`: "Which is 45,000 in standard form?" Choices: $45 \times 10^3$ · $4.5 \times 10^4$ · $4.5 \times 10^3$. Correct: $4.5 \times 10^4$. Hints: $45 \times 10^3$ → "It is equal, but the front number must be less than 10." · $4.5 \times 10^3$ → "$4.5 \times 1000 = 4500$. Count the slides again."

### Step 5 · Small numbers · derive

**Title:** Numbers below 1: negative powers of 10

**Scene:** Atom card brightens. `placeChart` from ones to ten-billionths with "0.0003". Digits slide left four times (× 10 each): 0.003, 0.03, 0.3, 3. Worked lines: "$0.0003 \times 10^4 = 3$", so "$0.0003 = 3 \div 10^4 = 3 \times 10^{-4}$". The laws panel shows "$\frac{1}{10^4} = 10^{-4}$".

**Body:**

0.0003 is less than 1. Its 3 must slide <b>4 places left</b> to become 3, so $0.0003 \times 10^4 = 3$.

Turn that around: $0.0003 = 3 \div 10^4 = 3 \times \frac{1}{10^4}$. From the laws of powers, $\frac{1}{10^4} = 10^{-4}$. So $0.0003 = 3 \times 10^{-4}$.

**Changes:** `+ small number in the place chart` · `~ digits slide to make 3` · `+ worked lines`

**Metrics:** a = 3 · n = −4 · moves = 4

### Step 6 · The atom · insight

**Title:** Big numbers get positive powers, small ones negative

**Scene:** Atom card: "0.0000000001 m = $1 \times 10^{-10}$ m" (tone result), the 1 sliding 10 places. A ghost "$1 \times 10^{10}$ ✗" crossed out (tone warn). A `numberLine` marked 0, 1, 10 with "less than 1 → negative power" on the left part and "10 or more → positive power" on the right; "$10^0 = 1$" for front numbers already between 1 and 10.

**Body:**

The atom's width, 0.0000000001 m, needs its 1 to slide 10 places left to reach the ones place. So it is $1 \times 10^{-10}$ m.

A positive power means the number is big (10 or more). A <b>negative power means it is less than 1</b>. $1 \times 10^{10}$ would be ten billion metres, wider than the Sun.

**Callout (warn):** Check the sign of the power: is the original number bigger than 10 or smaller than 1? $0.0003 = 3 \times 10^{-4}$, never $3 \times 10^4$.

**Changes:** `+ atom in standard form` · `+ crossed-out positive power` · `+ number line with the sign rule`

**Metrics:** a = 1 · n = −10 · moves = 10

### Step 7 · Comparing · technique

**Title:** Compare the powers first

**Scene:** Two `bar`s on a shared scale: "$3 \times 10^5$ = 300,000" (long) and "$9 \times 10^4$ = 90,000" (shorter). Labels "power 5 > power 4" highlighted.

**Body:**

Which is bigger, $3 \times 10^5$ or $9 \times 10^4$? The front numbers suggest 9, but look at the powers first.

$3 \times 10^5 = 300{,}000$ and $9 \times 10^4 = 90{,}000$. Since every front number is less than 10, a <b>bigger power always wins</b>. Only when the powers are equal do you compare the front numbers.

**Changes:** `− place chart and line` · `+ two comparison bars`

**Metrics:** a = 3 · n = 5 · moves = ?

### Step 8 · Multiplying · derive

**Title:** Multiply the fronts, add the powers

**Scene:** `panel`: "$(3 \times 10^4) \times (2 \times 10^5)$" → regroup arrows → "$(3 \times 2) \times (10^4 \times 10^5)$" → "$6 \times 10^9$". Second example: "$(5 \times 10^3) \times (4 \times 10^6) = 20 \times 10^9$" → "$20 = 2 \times 10^1$" → "$2 \times 10^{10}$". The product law from the last lesson glows.

**Body:**

Multiplication can be done in any order, so group the front numbers together and the powers of 10 together. $3 \times 2 = 6$, and $10^4 \times 10^5 = 10^{9}$ by adding exponents. The answer is $6 \times 10^9$.

Sometimes the front comes out 10 or more: $5 \times 4 = 20$. Write $20 = 2 \times 10^1$ and add 1 more to the power: $2 \times 10^{10}$.

**Changes:** `− bars` · `+ two worked multiplications`

**Metrics:** a = 2 · n = 10 · moves = ?

### Step 9 · Atoms across 1 mm · explore

**Title:** How many atoms fit across 1 mm?

**Scene:** A 1 mm `segment` magnified, with tiny circles (atoms) lined up along it. `panel`: "1 mm = 0.001 m = $1 \times 10^{-3}$ m", "$\dfrac{1 \times 10^{-3}}{1 \times 10^{-10}} = 10^{-3 - (-10)} = 10^{7}$". Result "10,000,000 atoms" (tone result).

**Body:**

1 millimetre is 0.001 m, which is $1 \times 10^{-3}$ m. Dividing by the atom's width: divide the fronts ($1 \div 1 = 1$) and subtract the powers: $-3 - (-10) = 7$.

So about <b>$10^7$ atoms</b>, ten million, fit side by side across one millimetre. Standard form made that a two-line calculation.

**Changes:** `− multiplications` · `+ magnified millimetre with atoms` · `+ division worked in standard form`

**Metrics:** a = 1 · n = 7 · moves = ?

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The two cards from step 1, now reading "$1.5 \times 10^8$ km" and "$1 \times 10^{-10}$ m".

**Body:**

- Standard form: $a \times 10^n$ with $1 \le a < 10$.
- The power counts how many places the digits slide.
- Numbers of 10 or more get a positive power; numbers less than 1 get a negative power.
- Compare powers first, then front numbers.
- Multiply: multiply fronts, add powers. Divide: divide fronts, subtract powers. Then fix the front if needed.

**Callout (next):** Next: square roots that never come out exactly, like $\sqrt{2}$, and why they can't be written as fractions.

**Changes:** `~ summary view`

**Metrics:** a = 1.5 · n = 8 · moves = 8

## Recap

- $a \times 10^n$, with $a$ at least 1 and less than 10.
- Big numbers → positive $n$; numbers below 1 → negative $n$.
- Bigger power = bigger number (when both are in standard form).
- Multiply/divide: handle fronts and powers separately, then tidy the front.

## Practice

1. Write 7,000,000 in standard form. — **Answer:** $7 \times 10^6$ — _Why:_ the 7 slides 6 places from the ones place.
2. Write 0.00052 in standard form. — **Answer:** $5.2 \times 10^{-4}$ — _Why:_ the 5 must slide 4 places left to reach the ones place.
3. Write $3.04 \times 10^5$ as an ordinary number. — **Answer:** 304,000 — _Why:_ slide the digits 3, 0, 4 five places left and fill with zeros.
4. Work out $(6 \times 10^7) \times (5 \times 10^{-3})$ in standard form. — **Answer:** $3 \times 10^5$ — _Why:_ $6 \times 5 = 30$, $10^{7 + (-3)} = 10^4$; $30 \times 10^4 = 3 \times 10^5$.
5. The Milky Way is about 100,000 light-years across. One light-year is about $9.46 \times 10^{12}$ km. About how many km across is the Milky Way? — **Answer:** about $9.46 \times 10^{17}$ km — _Why:_ $100{,}000 = 10^5$, and $9.46 \times 10^{12} \times 10^5 = 9.46 \times 10^{17}$.

## Visuals needed

- `placeChart`: wide range (hundred-millions to ten-billionths); digits slide left/right one column per step with a move counter, empty places filling with 0; bound to a slider.
- `interval`: the allowed front numbers $[1, 10)$.
- `numberLine`: regions "less than 1" and "10 or more".
- `bar`: two comparison bars on one scale.
- `segment`: a magnified 1 mm line with tiny atom circles.
- `panel`, plus card visuals (sun / atom icons) with `text`.

## Next up

`irrational-numbers-and-surds`: some numbers, like $\sqrt{2}$, have decimals that never end or repeat; you'll find $\sqrt{2}$ on the number line and prove it isn't a fraction.
