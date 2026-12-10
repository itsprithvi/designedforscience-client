---
id: prime-and-composite
module: 01-number-sense
title: Primes and the Sieve of Eratosthenes
summary: Some numbers can be arranged into many rectangles, some into only one. Find every prime up to 100 with a 2,000-year-old sieve.
level: beginner
minutes: 9
requires: [divisibility-rules, factors-and-multiples]
curricula: [CBSE 6, ICSE 6, Cambridge Lower Secondary 7, IGCSE, IB MYP 1, Common Core 4.OA.4]
---

# Primes and the Sieve of Eratosthenes

## Why this matters

You can set out 12 chairs in neat rows in several ways: 2 rows of 6, 3 rows of 4. But 7 chairs only ever make one long row. Numbers like 7 are called primes, and every whole number bigger than 1 can be built by multiplying them. In this lesson you see what makes a number prime and find all of them up to 100.

## Goals

1. Use rectangles to compare the factors of 12 and 7 (ticks at step 3)
2. Tell prime, composite and the special number 1 apart (ticks at step 4)
3. Run the Sieve of Eratosthenes on 1–100 (ticks at step 7)
4. Explain why the sieve can stop after 7 (ticks at step 8)

## Misconceptions this lesson fixes

- **"1 is a prime number"** → 1 has only one factor, so it is neither prime nor composite (step 4).
- **"All odd numbers are prime"** → 9, 15, 21 and 91 are odd but make rectangles (steps 6 and 9).
- **"2 is not prime because it is even"** → 2 has exactly two factors, 1 and 2; it is the only even prime (step 5).

## Metrics (HUD)

| key     | label        | meaning                                        |
| ------- | ------------ | ---------------------------------------------- |
| n       | Number       | the number being studied                       |
| factors | Factors      | how many factors it has                        |
| left    | Not crossed  | numbers 1–100 not yet crossed out in the sieve |
| primes  | Primes found | primes circled so far                          |

## Storyboard

### Step 1 · The question · problem

**Title:** Why do 12 chairs make neat rows, but 7 don't?

**Scene:** Two sets of `counter`s (chairs). Left: 12 counters in one long row, labelled "12". Right: 7 counters in one long row, labelled "7". `text` q: "Other neat rectangles? 12: ? · 7: ?" (tone unknown).

**Body:**

You want to set out chairs in a <b>rectangle</b>: equal rows, every row full, at least one row.

12 chairs can do this in several ways. 7 chairs seem stuck in a single line. What is different about 7?

**Changes:** `+ 12 counters in a row` · `+ 7 counters in a row` · `+ question`

**Metrics:** n = ? · factors = ? · left = ? · primes = ?

### Step 2 · Rectangles of 12 · explore

**Title:** Every rectangle gives two factors

**Scene:** The 12 counters re-form, one after another, into `grid`s: 1 × 12, 2 × 6, 3 × 4 (each kept small and side by side, labelled). `panel`: "1 × 12 = 12", "2 × 6 = 12", "3 × 4 = 12". A row of chips below: "1, 2, 3, 4, 6, 12".

**Body:**

12 chairs make 1 row of 12, 2 rows of 6, or 3 rows of 4. Turning a rectangle on its side (6 rows of 2) gives the same pair again.

As you saw in the last lesson, the side lengths of these rectangles are the <b>factors</b> of 12: 1, 2, 3, 4, 6 and 12. That is 6 factors.

**Changes:** `~ 12 counters form three rectangles` · `+ factor chips 1, 2, 3, 4, 6, 12`

**Metrics:** n = 12 · factors = 6 · left = ? · primes = ?

### Step 3 · Rectangles of 7 · explore

**Title:** 7 makes only one rectangle

**Scene:** The 7 counters try 2 rows: 3 + 3 + 1 left over (red). 3 rows: 2 + 2 + 2 + 1 left over (red). Each failed attempt flashes and fades. Only "1 × 7" stays. Factor chips: "1, 7".

**Body:**

Try 7 chairs in 2 rows: one is left over. In 3 rows: one left over. 4, 5 and 6 rows fail too.

The only rectangle is 1 row of 7. So 7 has only two factors: 1 and 7.

**Changes:** `+ failed rectangle attempts (fade out)` · `+ factor chips 1, 7`

**Metrics:** n = 7 · factors = 2 · left = ? · primes = ?

### Step 4 · Names · insight

**Title:** Prime, composite, and the odd one out: 1

**Scene:** Three labelled boxes. "Prime: exactly 2 factors" holds 7 with its single 1 × 7 row. "Composite: more than 2 factors" holds 12 with its rectangles. "Neither" holds 1, a single counter with factor chip "1".

**Body:**

A <b>prime number</b> is a whole number with <b>exactly two</b> factors: 1 and itself. 7 is prime. A <b>composite number</b> has more than two factors, so it makes a real rectangle with at least 2 rows. 12 is composite.

What about 1? Its only factor is 1. One factor is not two, so <b>1 is not prime</b>. It is not composite either.

**Callout (warn):** 1 is neither prime nor composite. This is not a guess: with only one factor, it fails the "exactly two" test.

**Changes:** `+ three category boxes holding 7, 12 and 1`

**Metrics:** n = 1 · factors = 1 · left = ? · primes = ?

### Step 5 · The sieve: 2 · technique

**Title:** Cross out everything that 2 can split

**Scene:** `grid` sieve: 10 × 10 cells numbered 1–100 (row 1: 1–10). Cell 1 greyed out. Cell 2 circled (tone result). Then 4, 6, 8, …, 100 crossed out, column by column (columns 4, 6, 8, 10 and every even cell).

**Body:**

The <b>Sieve of Eratosthenes</b> (er-a-TOS-the-neez), from ancient Greece, finds primes by crossing out every number that can't be one. First cross out 1.

2 has factors 1 and 2 only, so circle it: <b>2 is prime</b>. Every other even number has 2 as a factor as well, so it has more than two factors. Cross them all out.

**Callout (tip):** 2 is the only even prime. Every other even number has at least three factors: 1, 2 and itself.

**Changes:** `+ 1–100 grid` · `~ 1 greyed` · `~ 2 circled` · `~ 49 even numbers crossed`

**Metrics:** n = 2 · factors = 2 · left = 50 · primes = 1

**Interaction:** `tap`: the learner taps a few multiples of 2 to cross them; after three correct taps the rest are crossed automatically.

### Step 6 · The sieve: 3 · explore

**Title:** Next, 3

**Scene:** 3 circled. Multiples of 3 not already crossed (9, 15, 21, 27, …, 99) are crossed in a second colour. 6, 12, 18 … flash briefly (already crossed). 4 is shown already crossed with a note "4 is gone: its multiples were crossed with 2".

**Body:**

The next number not crossed out is 3. Nothing smaller split it, so <b>3 is prime</b>. Circle it, then cross out its <b>multiples</b>, the numbers you land on counting in 3s, that are still there: 9, 15, 21, and so on.

Notice that odd numbers like 9, 15 and 21 have now gone. Being odd does not make a number prime. You can skip 4: anything that 4 splits, 2 already split.

**Changes:** `~ 3 circled` · `~ 16 more multiples of 3 crossed`

**Metrics:** n = 3 · factors = 2 · left = 34 · primes = 2

### Step 7 · The sieve: 5 and 7 · explore

**Title:** Then 5, then 7

**Scene:** 5 circled; 25, 35, 55, 65, 85, 95 crossed (third colour). Then 7 circled; 49, 77, 91 crossed (fourth colour). All other uncrossed numbers above 7 glow faintly.

**Body:**

Circle 5 and cross out the multiples of 5 that are still there: 25, 35, 55, 65, 85, 95.

Circle 7 and do the same: only 49, 77 and 91 are left to cross out. Every other multiple of 7 below 100 was already gone.

**Changes:** `~ 5 and 7 circled` · `~ 9 more numbers crossed`

**Metrics:** n = 7 · factors = 2 · left = 25 · primes = 4

### Step 8 · Why stop now · derive

**Title:** Why every number left is prime

**Scene:** A `grid` rectangle of 11 × 11 = 121 counters appears beside the sieve, too big to fit under 100 (labelled "smallest rectangle with both sides 11 or more: 121"). Then all 21 uncrossed numbers above 7 are circled at once. `text`: "25 primes below 100".

**Body:**

A composite number makes a rectangle with at least 2 rows. Its <b>shorter side</b> is at most as long as its longer side. If the shorter side were 11 or more, the rectangle would hold at least $11 \times 11 = 121$ counters. That is more than 100.

So every composite number up to 100 has a shorter side from 2 to 10. Each of 2, 3, …, 10 is a multiple of 2, 3, 5 or 7, so the composite number is too, and it has been crossed out. Whatever is left must be prime. There are <b>25 primes</b> below 100.

**Changes:** `+ 11 × 11 rectangle` · `~ remaining 21 numbers circled`

**Metrics:** n = ? · factors = ? · left = 25 · primes = 25

### Step 9 · Is 91 prime? · predict

**Title:** Is 91 prime?

**Scene:** `text` "91" large. On reveal, 91 counters form a `grid` of 7 × 13. The sieve cell 91 pulses, showing its 7-colour cross.

**Body:**

91 is odd. It fails the tests for 2, 3 (digit sum 10) and 5. It looks prime.

But it makes a rectangle: <b>7 rows of 13</b>. So 91 is composite. The sieve caught it in the 7 round.

**Callout (insight):** To check a number, try dividing by the primes 2, 3, 5, 7, … and stop when the prime times itself is bigger than the number.

**Changes:** `+ 91 as a 7 × 13 rectangle`

**Metrics:** n = 91 · factors = 4 · left = 25 · primes = 25

**Interaction:** `predict`: "Is 91 prime?" Choices: Yes · No. Correct: No. Hint for Yes: "Try dividing by 7."

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The finished sieve with the 25 primes circled: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97.

**Body:**

- A factor divides a number with nothing left over.
- Prime: exactly two factors (1 and itself). Composite: more than two.
- 1 is neither. 2 is the only even prime.
- The sieve circles each prime and crosses out its multiples.
- Up to 100 you only need 2, 3, 5 and 7, because $11 \times 11 = 121$. There are 25 primes below 100.

**Callout (next):** Next: break any number down into its primes with a factor tree.

**Changes:** `~ final sieve`

**Metrics:** n = ? · factors = ? · left = 25 · primes = 25

## Recap

- A factor of a number divides it exactly.
- Prime = exactly 2 factors; composite = more than 2; 1 = neither.
- Sieve: circle the next uncrossed number, cross out its multiples, repeat.
- To test a number, try primes until prime × prime is bigger than the number.

## Practice

1. List the factors of 18. Is it prime or composite? — **Answer:** 1, 2, 3, 6, 9, 18; composite — _Why:_ rectangles 1 × 18, 2 × 9, 3 × 6.
2. Is 29 prime? — **Answer:** yes — _Why:_ 2, 3 and 5 don't divide it, and $7 \times 7 = 49$ is already more than 29.
3. Is 51 prime? — **Answer:** no — _Why:_ digit sum 6, so 3 divides it: $51 = 3 \times 17$.
4. How many primes are there between 20 and 40? — **Answer:** 4 (23, 29, 31, 37) — _Why:_ every other number in that range is crossed by 2, 3, 5 or 7.
5. A teacher wants to put 97 chairs in equal rows, with more than one row and more than one chair in each row. Can she? — **Answer:** no — _Why:_ 2, 3, 5 and 7 leave remainders, and $11 \times 11 = 121 > 97$, so 97 is prime.

## Visuals needed

- `counter`: chairs that re-form into rows; failed attempts show red leftovers.
- `grid`: rectangles of counters (1 × 12, 2 × 6, 3 × 4, 7 × 13, 11 × 11); the 10 × 10 sieve with numbered cells, circle/cross/grey states and one cross colour per prime; tap-to-cross.
- `panel`: factor pairs.
- `text`: category labels and the "25 primes" result.

## Next up

`prime-factorisation`: keep splitting a number into factors until only primes are left, using a factor tree, and see that every number has exactly one set of prime building blocks.
