---
id: divisibility-rules
module: 01-number-sense
title: Divisibility rules (2, 3, 4, 5, 6, 9, 10)
summary: Tell whether a huge number shares out evenly by looking only at its digits, and see why each test works.
level: beginner
minutes: 9
requires: [division-as-sharing, place-value]
curricula: [CBSE 6, ICSE 6, Cambridge Lower Secondary 7, IB MYP 1]
---

# Divisibility rules (2, 3, 4, 5, 6, 9, 10)

## Why this matters

A school has 7452 sweets to put into equal packs. Can they go into packs of 2, 3, 4, 5, 6, 9 or 10 with none left over? You could do seven long divisions. Or you could look at the digits for a few seconds. In this lesson you learn those quick tests and, more importantly, why they work.

## Goals

1. Explain the tests for 10, 2 and 5 using tens blocks (ticks at step 3)
2. Explain the test for 4 using hundreds (ticks at step 4)
3. Explain the digit-sum test for 3 and 9 (ticks at step 6)
4. Explain why 6 needs both the 2-test and the 3-test (ticks at step 8)

## Misconceptions this lesson fixes

- **"If the last digit divides by 4, the number does"** → 134 ends in 4 but leaves 2 over; you need the last two digits (step 7).
- **"Divisible by 3 means divisible by 9"** → 12 passes the 3-test but not the 9-test (step 6).
- **The rules are tricks to memorise** → every rule comes from how tens, hundreds and thousands share out (steps 2–8).

## Metrics (HUD)

| key    | label      | meaning                                |
| ------ | ---------- | -------------------------------------- |
| number | Number     | the number being tested                |
| last2  | Last two   | the number made by its last two digits |
| sum    | Digit sum  | the digits added together              |
| passes | Divides by | the divisors found so far              |

## Storyboard

### Step 1 · The question · problem

**Title:** Can 7452 sweets be packed evenly?

**Scene:** `placeChart` showing 7452 (thousands 7, hundreds 4, tens 5, ones 2). Below it a `table` with columns "Pack size" and "None left over?", rows 2, 3, 4, 5, 6, 9, 10, every answer "?" (tone unknown).

**Body:**

There are 7452 sweets. We want equal packs with nothing left over. A number <b>divides</b> another exactly when sharing leaves no remainder. Then we say the second number is <b>divisible</b> by the first.

Which pack sizes work? Let's find tests that only look at the digits.

**Changes:** `+ place chart for 7452` · `+ table of pack sizes, all "?"`

**Metrics:** number = 7452 · last2 = ? · sum = ? · passes = ?

### Step 2 · Tens · derive

**Title:** Why only the last digit matters for 10

**Scene:** `block`s for a smaller number, 347: 3 flats, 4 rods, 7 units. Every flat and rod gets a faint outline showing it is made of whole tens (a flat = 10 rods). Units sit apart, highlighted. `text`: "347 = 340 + 7".

**Body:**

Use a smaller number first: 347. Every hundred is 10 tens, so the flats and rods are all <b>whole tens</b>. They pack into 10s perfectly.

Only the ones are not yet in a ten. 347 has 7 ones, so 7 are left over. A number is divisible by 10 exactly when its <b>last digit is 0</b>.

**Changes:** `+ blocks for 347` · `+ outlines showing whole tens`

**Metrics:** number = 347 · last2 = ? · sum = ? · passes = ?

### Step 3 · Twos and fives · derive

**Title:** A ten splits into 2s and into 5s

**Scene:** One rod from 347 enlarges and splits two ways: into 5 pairs (`group` rings of 2) and into 2 fives (`group` rings of 5). `text` "10 = 5 × 2 = 2 × 5". Units (7) still highlighted.

**Body:**

Ten is 5 pairs, and it is also 2 fives. So every ten, and every hundred, packs perfectly into 2s and into 5s. Again, <b>only the ones can cause trouble</b>.

Divisible by 2: the last digit is 0, 2, 4, 6 or 8. These are the <b>even</b> digits: they split into pairs with none left over. The others (1, 3, 5, 7, 9) are <b>odd</b>. Divisible by 5: the last digit is 0 or 5. 347 ends in 7, so it passes neither.

**Changes:** `+ one rod split into pairs and into fives`

**Metrics:** number = 347 · last2 = ? · sum = ? · passes = none

### Step 4 · Fours · derive

**Title:** A hundred splits into 4s, a ten does not

**Scene:** One flat splits into 4 equal strips of 25 (`group` rings, each labelled 25). Then one rod tries to split into 4s: 2 groups of 4 and 2 units left over, shown in red. `text`: "100 = 4 × 25 ✓ · 10 = 4 × 2 + 2 ✗".

**Body:**

A hundred is 4 groups of 25, so <b>every hundred packs into 4s</b>. So does every thousand, which is 10 hundreds.

But a ten does not: 10 is two 4s and 2 left over. So the tens can cause trouble too. For 4, check the number made by the <b>last two digits</b>.

**Changes:** `− 347 blocks` · `+ a flat split into four 25s` · `+ a rod failing to split into 4s`

**Metrics:** number = 7452 · last2 = 52 · sum = ? · passes = ?

### Step 5 · Test 7452 for 4 · predict

**Title:** Which part of 7452 decides the 4-test?

**Scene:** `placeChart` 7452 returns. On reveal, the hundreds and thousands columns fade (labelled "7400: packs into 4s") and the tens and ones columns glow, labelled "52". `text`: "52 = 4 × 13 ✓". Table rows 2, 5, 10 and 4 fill in: 2 ✓, 5 ✗, 10 ✗, 4 ✓.

**Body:**

To test 7452 for 4, which do you check?

After the reveal: 7452 is 7400 + 52. The 7400 is made of whole hundreds, so it packs into 4s. Only 52 needs checking, and $52 = 4 \times 13$.

After the reveal: So 7452 is divisible by 4. It ends in 2, so it is also divisible by 2, but not by 5 or 10.

**Changes:** `~ place chart: last two digits glow` · `~ table rows 2, 4, 5, 10 filled`

**Metrics:** number = 7452 · last2 = 52 · sum = ? · passes = 2, 4

**Interaction:** `predict`: "To test 7452 for 4, which do you check?" Choices: the last digit, 2 · the last two digits, 52 · all the digits added, 18. Correct: 52. Hints: "the last digit" → "A ten does not pack into 4s, so the tens digit matters too." · "all the digits" → "Adding digits is a different test. A hundred packs into 4s, so only the last two digits matter."

### Step 6 · Threes and nines · derive

**Title:** Every block is a pile of 9s plus one

**Scene:** `block`s for 7452 (7 cubes, 4 flats, 5 rods, 2 units). Each block splits into a big part and one single unit: cube = 999 + 1, flat = 99 + 1, rod = 9 + 1. The 999s, 99s and 9s fade into a "packs into 9s" tray. The single units slide together: 7 + 4 + 5 + 2 = 18 units (tone result). `text`: "7 + 4 + 5 + 2 = 18".

**Body:**

$10 = 9 + 1$, $100 = 99 + 1$ and $1000 = 999 + 1$. The 9, 99 and 999 parts all pack into 9s, and into 3s, perfectly.

So each block leaves exactly <b>one</b> extra unit. The leftovers are one per block, which is the <b>digit sum</b>: $7 + 4 + 5 + 2 = 18$. Since 18 packs into 9s and 3s, so does 7452.

**Callout (tip):** Divisible by 3: the digit sum is divisible by 3. Divisible by 9: the digit sum is divisible by 9. But 12 has digit sum 3, so it passes the 3-test and fails the 9-test.

**Changes:** `+ blocks for 7452 split into 9s and single units` · `~ single units gather into 18` · `~ table rows 3 and 9 filled ✓`

**Metrics:** number = 7452 · last2 = 52 · sum = 18 · passes = 2, 3, 4, 9

### Step 7 · The trap · insight

**Title:** Ending in 4 is not enough

**Scene:** `text` "134" with its last digit circled; a ghost tick "ends in 4 ✓?" crossed out. `block`s: 1 flat (packs into 4s, faded), 3 rods + 4 units = 34 glowing. 34 counters into `group`s of 4: 8 groups and 2 left over (red). `text` "134 = 4 × 33 + 2 ✗" (tone error).

**Body:**

Does 134 divide by 4? It ends in 4, so it is tempting to say yes.

But tens do not pack into 4s, so you must check 34, not 4. 34 is eight 4s and 2 left over. So 134 is <b>not</b> divisible by 4.

**Callout (warn):** For 4, always check the last <b>two</b> digits. A last digit that divides by 4 proves nothing.

**Changes:** `+ 134 with blocks` · `+ 34 split into 4s with 2 left over`

**Metrics:** number = 134 · last2 = 34 · sum = 8 · passes = 2

### Step 8 · Sixes · derive

**Title:** 6 needs both 2 and 3

**Scene:** `numberLine` 0–30 with multiples of 3 marked by `dot`s: 3, 6, 9, …, 30. Odd ones (3, 9, 15, 21, 27) grey; even ones (6, 12, 18, 24, 30) orange. `text`: "even multiples of 3 = multiples of 6". 7452 table row 6 fills ✓.

**Body:**

Count in 3s: 3, 6, 9, 12, 15, 18… They go odd, even, odd, even. Each step adds 3, which is one pair plus one single. That single either partners a lone counter or is left alone, so odd and even take turns.

The even ones are 6, 12, 18, 24, 30, which is counting in 6s. So a number is divisible by 6 exactly when it passes <b>both</b> the 2-test and the 3-test. 7452 is even with digit sum 18, so it passes.

**Callout (tip):** Two tests together don't always combine this way: 12 passes both the 2-test and the 4-test, but $12 \div 8$ leaves 4 over.

**Changes:** `− 134 scene` · `+ number line with multiples of 3, even ones coloured` · `~ table row 6 filled ✓`

**Metrics:** number = 7452 · last2 = 52 · sum = 18 · passes = 2, 3, 4, 6, 9

**Interaction:** `slider`: bound to a number from 1 to 60. A dot moves on the line; badges show "even?", "digit sum ÷ 3?" and "÷ 6?", which all light together exactly on the multiples of 6.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The completed table: 2 ✓, 3 ✓, 4 ✓, 5 ✗, 6 ✓, 9 ✓, 10 ✗, each with its one-line reason.

**Body:**

- 10: last digit 0. 2: last digit even. 5: last digit 0 or 5. (Tens always pack, so only the ones matter.)
- 4: the last two digits divide by 4. (Hundreds always pack into 4s.)
- 3 and 9: the digit sum divides by 3 or by 9. (Each block is a pile of 9s plus one.)
- 6: passes the 2-test and the 3-test.
- So 7452 sweets pack evenly into 2s, 3s, 4s, 6s and 9s, but not 5s or 10s.

**Callout (next):** Next: factors and multiples, every way a number can be split into equal groups.

**Changes:** `~ table complete`

**Metrics:** number = 7452 · last2 = 52 · sum = 18 · passes = 2, 3, 4, 6, 9

## Recap

- Divisible by 10 ⇔ last digit 0; by 2 ⇔ last digit even; by 5 ⇔ last digit 0 or 5.
- Divisible by 4 ⇔ the last two digits make a number divisible by 4.
- Divisible by 3 (or 9) ⇔ the digit sum is divisible by 3 (or 9).
- Divisible by 6 ⇔ divisible by 2 and by 3.

## Practice

1. Is 135 divisible by 2? By 5? — **Answer:** not by 2; yes by 5 — _Why:_ the last digit 5 is odd, and it is 5.
2. Is 2718 divisible by 9? — **Answer:** yes — _Why:_ $2 + 7 + 1 + 8 = 18$, which divides by 9 ($2718 = 9 \times 302$).
3. Is 316 divisible by 4? — **Answer:** yes — _Why:_ the last two digits make 16 $= 4 \times 4$ ($316 = 4 \times 79$).
4. Which of 2, 3, 4, 5, 6, 9, 10 divide 1530? — **Answer:** 2, 3, 5, 6, 9, 10 — _Why:_ ends in 0 (2, 5, 10); digit sum 9 (3, 9); even and 3 gives 6; 30 is not divisible by 4.
5. 1236 students must form equal teams with nobody left out. Can the teams have 6 players? 9 players? — **Answer:** 6 yes (206 teams); 9 no — _Why:_ 1236 is even with digit sum 12, which divides by 3 but not by 9.

## Visuals needed

- `placeChart`: highlight chosen columns; fade others with a caption.
- `block`: split a cube/flat/rod into "999 + 1", "99 + 1", "9 + 1"; split a flat into four 25s; split a rod into 2s or 5s; collect single units into a tray.
- `group`: rings of 2, 4, 5 with leftovers coloured red.
- `numberLine`, `dot`: multiples of 3 coloured by odd/even; dot bound to a slider with live badges.
- `table`: pack sizes with ✓ / ✗ / ? and short reasons.

## Next up

`factors-and-multiples`: find every way to split a number into equal groups, using rectangles, and see how the tests from this lesson speed up the search.
