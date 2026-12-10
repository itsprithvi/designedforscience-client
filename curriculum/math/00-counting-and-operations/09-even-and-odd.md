---
id: even-and-odd
module: 00-counting-and-operations
title: Even and odd numbers
summary: Pair things up and see what's left over. That one test sorts every whole number, explains why zero is even, and predicts what happens when you add.
level: beginner
minutes: 8
requires: [division-as-sharing]
curricula: [CBSE 2–3, ICSE 2–3, Cambridge Primary 2, IB PYP, Common Core 2.OA.3]
---

# Even and odd numbers

## Why this matters

13 children want to play a game in pairs. Will someone be left out? You can answer without lining them up, once you know whether 13 is even or odd. This idea comes back everywhere: in dividing, in fractions, in patterns, even in how computers check for errors.

## Goals

1. Even means "pairs up with none left"; odd means "one left over" (ticks at step 2)
2. Even and odd numbers take turns as you count, and 0 is even (ticks at step 5)
3. The ones digit tells you whether any whole number is even or odd (ticks at step 6)
4. Predict whether a sum is even or odd (ticks at step 8)

## Misconceptions this lesson fixes

- **Zero is neither even nor odd** → 0 things make 0 pairs with nothing left over, so 0 is even (step 5).
- **A big number like 3,000,001 is hard to check** → only the ones digit matters, because every bundle of ten pairs up (step 6).
- **Odd + odd is odd** → the two leftover singles pair with each other, so odd + odd is even (step 7).

## Metrics (HUD)

| key   | label     | meaning                           |
| ----- | --------- | --------------------------------- |
| n     | Number    | how many objects                  |
| pairs | Pairs     | how many pairs can be made        |
| left  | Left over | how many have no partner (0 or 1) |

## Storyboard

### Step 1 · Partners · problem

**Title:** Will anyone be left without a partner?

**Scene:** 13 child `counter`s (simple person icons) standing in a loose crowd. `text` "13 children, play in pairs. Anyone left out? ?" with "?" in tone `unknown`.

**Body:**

13 children are going to play a game in pairs. Every child needs exactly one partner.

Will everyone get a partner, or will someone be left out?

**Changes:** `+ 13 children` · `+ question text`

**Metrics:** n = 13 · pairs = ? · left = ?

### Step 2 · Pair them up · explore

**Title:** Make pairs and look at what's left

**Scene:** Children step into pairs, two at a time, each pair enclosed by a small `group` ring. 6 pairs form. One child stands alone, highlighted tone `accent`. Beside it, a second picture of 12 children forms 6 pairs, none alone.

**Body:**

Pair them up. 13 children make 6 pairs, and <b>1</b> child is left over. If there were 12 children, they would make 6 pairs with nobody left.

A number that pairs up with <b>none left over</b> is called <b>even</b>. A number that leaves <b>one left over</b> is called <b>odd</b>. So 12 is even and 13 is odd.

**Changes:** `+ pair rings around 6 pairs` · `~ lone child highlighted` · `+ second picture of 12 in 6 pairs`

**Metrics:** n = 13 · pairs = 6 · left = 1

### Step 3 · Never two left · derive

**Title:** Why there's never more than one left over

**Scene:** Show a "wrong" picture: 5 pairs and 3 lone children for 13 (tone `error` on the 3). Two of the lone children join into a sixth pair. Now 1 is alone. Panel: "13 ÷ 2 = 6 r 1" and "12 ÷ 2 = 6 r 0".

**Body:**

Could two children be left over? Then those two could pair with each other. You keep pairing until fewer than two remain. So the leftover is always <b>0 or 1</b>.

This is division by 2 with a remainder. Even numbers give <b>remainder 0</b>, odd numbers give <b>remainder 1</b>. So an even number is always 2 × something: 12 = 2 × 6.

**Changes:** `+ wrong picture with 3 alone` · `~ two join a pair` · `+ panel lines "13 ÷ 2 = 6 r 1", "12 ÷ 2 = 6 r 0"`

**Metrics:** n = 13 · pairs = 6 · left = 1

### Step 4 · Taking turns · explore

**Title:** Even, odd, even, odd…

**Scene:** A row of 11 boxes (`grid`, 1 × 11) labelled 0 to 10. Above each box, a stack of that many counters arranged in pairs (two columns). Tapping a box colours it: even (blue) or odd (orange) based on whether the top counter has a partner.

**Body:**

Tap each number from 1 to 10 and see whether its counters pair up.

Notice the pattern: odd, even, odd, even… Each new number adds <b>one</b> counter. If the last counter had a partner, the new one is alone. If it was alone, the new one becomes its partner. So even and odd <b>take turns</b>.

**Changes:** `− children` · `+ row of numbers 0–10 with paired counter stacks` · `~ boxes colour as tapped`

**Metrics:** n = ? · pairs = ? · left = ?

**Interaction:** `tap`: tapping a number box 1–10 colours it blue (even) or orange (odd) and sets metrics n / pairs / left for that number (e.g. 7 → 3 pairs, 1 left). Box 0 stays grey until step 5.

### Step 5 · What about zero? · predict

**Title:** Is 0 even, odd, or neither?

**Scene:** Box 0 pulses. Its counter stack is empty. A `text` "0: even? odd? neither?".

**Body:**

The pattern goes odd, even, odd, even from 1. What about 0? No counters at all.

After the reveal: zero is <b>even</b>. With 0 counters you make 0 pairs, and <b>nothing is left over</b>. That is exactly the test for even. It also fits the pattern: 1 is odd, so the number before it must be even. And 0 ÷ 2 = 0 with remainder 0.

**Callout (warn):** Lots of people think 0 is neither even nor odd. But 0 passes the even test perfectly: no counter is without a partner.

**Changes:** `+ question on box 0` · `~ (on reveal) box 0 turns blue`

**Metrics:** n = 0 · pairs = 0 · left = 0

**Interaction:** `predict`: "0 is…" Choices: (a) even ✔ (b) odd (c) neither. Hint for (b): "Is anything left over when you have 0 counters?" Hint for (c): "Use the test: pairs with none left over means even. Does 0 pass?"

### Step 6 · Big numbers · derive

**Title:** Only the last digit matters

**Scene:** 34 counters: 3 bundles of ten (each a `block` rod, drawn as 5 pairs inside) plus 4 loose ones (2 pairs). Beside it, 57: 5 rods of ten plus 7 loose (3 pairs + 1 alone, tone `accent`). Labels "34: even", "57: odd".

**Body:**

In 34, the 3 counts bundles of ten and the 4 counts single ones. Each bundle of ten is 5 pairs, so <b>every ten pairs up</b> with nothing left. Only the 4 singles decide. 4 pairs up, so 34 is even.

57 is 5 tens and 7 singles. The tens all pair up; 7 leaves one over, so 57 is odd. Bigger bundles (hundreds, thousands) are made of tens, so they pair up too. For any whole number (0, 1, 2, 3, …), look at the <b>last digit</b>, called the ones digit: 0, 2, 4, 6, 8 means even; 1, 3, 5, 7, 9 means odd.

**Changes:** `− number row` · `+ 34 as 3 rods + 4 units, paired` · `+ 57 as 5 rods + 7 units, paired`

**Metrics:** n = 57 · pairs = 28 · left = 1

### Step 7 · Odd plus odd · predict

**Title:** What do you get when you add two odd numbers?

**Scene:** Two paired stacks: 5 (2 pairs + 1 alone) and 7 (3 pairs + 1 alone), each lone counter in tone `accent`. A `text` "odd + odd = ?".

**Body:**

Take 5 and 7. Both are odd: each has one counter without a partner. Push the two stacks together. Is the total even or odd?

After the reveal: the two lonely counters <b>pair with each other</b>. Everything is paired: 5 + 7 = 12, which is even. That happens for any two odd numbers, because there are always exactly two singles to pair up.

**Changes:** `− 34 and 57` · `+ stacks of 5 and 7` · `~ (on reveal) stacks merge, the two singles pair up`

**Metrics:** n = 12 · pairs = 6 · left = 0

**Interaction:** `predict`: "odd + odd is…" Choices: (a) odd (b) even ✔ (c) it depends. Hint for (a): "Look at the two lonely counters. What happens when they meet?" Hint for (c): "Every odd number has exactly one single. Two odd numbers bring exactly two."

### Step 8 · All the cases · derive

**Title:** Even and odd sums, all three cases

**Scene:** A `table` with three rows, each with a small paired-stack picture: "even + even → even (no singles)", "even + odd → odd (one single)", "odd + odd → even (two singles pair)". Examples: 4 + 6 = 10, 4 + 5 = 9, 5 + 7 = 12.

**Body:**

Count the singles. Even + even: no singles, so even. Even + odd: one single, so odd. Odd + odd: two singles that pair up, so even.

You can now check a sum without working it out. 37 + 48 must be odd, because one is odd and one is even. (It is 85.)

**Changes:** `− merged stack` · `+ three-row table with pictures`

**Metrics:** n = 85 · pairs = 42 · left = 1

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The table and the number row 0–10 coloured blue/orange.

**Body:**

- <b>Even</b>: pairs up with none left over (÷ 2 leaves remainder 0).
- <b>Odd</b>: one left over (÷ 2 leaves remainder 1).
- Even and odd take turns, and <b>0 is even</b>.
- The <b>ones digit</b> decides: 0, 2, 4, 6, 8 even; 1, 3, 5, 7, 9 odd.
- even + even = even, even + odd = odd, odd + odd = even.

**Callout (next):** Next: why the ones digit matters so much. Place value, and how ten digits can write any number.

**Changes:** `+ coloured number row` · `+ recap panel`

**Metrics:** n = 13 · pairs = 6 · left = 1

## Recap

- Even numbers pair up exactly; odd numbers leave one over.
- 0 is even.
- Even and odd alternate when counting.
- The last digit decides even or odd.
- even + even = even; even + odd = odd; odd + odd = even.

## Practice

1. Is 9 even or odd? — **Answer:** odd — _Why:_ 9 makes 4 pairs with 1 left over.
2. Is 40 even or odd? — **Answer:** even — _Why:_ its last digit is 0, which is even.
3. Is 0 even or odd? — **Answer:** even — _Why:_ 0 objects make 0 pairs with nothing left over.
4. Without adding, is 23 + 19 even or odd? — **Answer:** even — _Why:_ odd + odd is even (check: 23 + 19 = 42).
5. A train has 27 seats, each for 2 people. 53 people get on. Does every seat end up full, or is one seat half empty? — **Answer:** one seat is half empty — _Why:_ 53 is odd, so pairs leave 1 person over: 26 full seats and one seat with 1 person (2 × 26 + 1 = 53).

## Visuals needed

- `counter`: child icon; counters arranged in two columns so pairs are visible; lone counter highlight.
- `group`: small ring around each pair.
- `block`: ten-rod drawn as 5 pairs, units.
- `grid`: 1 × 11 number row with tap-to-colour cells.
- `table`: three-row even/odd sum table with small pictures.
- `panel`: remainder lines.

## Next up

`place-value`: discover how bundles of ten, ten tens and so on let ten digits write any number, from 7 to one crore.
