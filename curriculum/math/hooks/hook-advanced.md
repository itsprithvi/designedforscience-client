---
id: hook-advanced
module: hooks
title: The birthday puzzle
summary: In a class of 23, what are the chances two people share a birthday? Much higher than it feels.
level: advanced
minutes: 3
requires: []
curricula: [Hook for the Advanced layer (Modules 09–11)]
---

# The birthday puzzle

## Why this matters

Casinos, cryptography and medical tests all depend on counting chances correctly, and our gut is bad at it. The Advanced layer gives you counting, probability and the maths of change, so you can trust the numbers instead of the feeling.

## Metrics (HUD)

| key    | label  | meaning                                      |
| ------ | ------ | -------------------------------------------- |
| people | People | how many people are in the room              |
| pairs  | Pairs  | how many different pairs of people there are |
| chance | Chance | chance that at least two share a birthday    |

## Storyboard

### Step 1 · The puzzle · problem

**Title:** 23 people in a room

**Scene:** 23 `counter`s (style `person`) in a 6-column grid on the left (x 80–420, y 80–360), each with a small "?" tag for a birthday. Right: `text` "two share a birthday: chance = ?" (tone `unknown`).

**Body:**

A class has <b>23</b> students. What is the chance that at least two of them have the <b>same birthday</b> (the same day and month)?

To keep it fair, ignore 29 February and treat all 365 days as equally likely.

**Changes:** `+ 23 people` · `+ question`

**Metrics:** people = 23 · pairs = ? · chance = ?

### Step 2 · Your guess · predict

**Title:** What's the chance?

**Scene:** As step 1, with four answer cards.

**Body:**

There are 365 days and only 23 people. Make a guess.

**Interaction:** `predict`

- Question: "Chance that at least two of the 23 share a birthday?"
- "About 6% (23 out of 365)" — hint: "That is roughly the chance someone shares <b>your</b> birthday. But any two people can match, not only you."
- "About 25%" — hint: "Higher. Count how many pairs of people there are."
- "About 50%: a coin flip" ✓
- "Nearly 100%" — hint: "Not yet with 23. You need about 57 people for 99%."

**After the reveal:** "About <b>50.7%</b>: better than a coin flip. Let's add people and watch the chance climb."

**Changes:** `+ answer cards`

**Metrics:** people = 23 · pairs = ? · chance = ?

### Step 3 · Add people · explore

**Title:** Fill the room

**Scene:** `axes` (x 80–520, y 60–390): people 0–70 across, chance 0–100% up, gridlines every 10. The curve of the chance (tone `result`) drawn up to the slider value, with a `point` at the current n. A dashed `line` at 50%. Right: a small grid of people icons (up to 70, 10 per row) at x 560–760 that fills as n grows.

**Body:**

Drag the slider to add people. The chance climbs fast: it passes <b>50% at 23 people</b> and 99% at 57.

With 366 people a match is certain, because there are only 365 days. But you get close to certain long before that.

**Interaction:** `slider` people, 2–70, step 1, start 10.

**Changes:** `+ chance graph` · `+ people grid` · `+ slider`

**Metrics:** people = n · pairs = n(n − 1) ÷ 2 · chance = 1 − (365 × 364 × … × (366 − n)) ÷ 365ⁿ, as a percentage to 1 decimal place

Check values: 10 → 45 pairs, 11.7% · 20 → 190, 41.1% · 23 → 253, 50.7% · 30 → 435, 70.6% · 40 → 780, 89.1% · 50 → 1225, 97.0% · 57 → 1596, 99.0% · 70 → 2415, 99.9%.

### Step 4 · Count pairs, not people · derive

**Title:** 253 chances to match

**Scene:** Left: 5 of the people with all 10 lines between them drawn (a complete graph), labelled "5 people → 10 pairs". Right: a `panel`, lines revealed together: "23 people make $\dfrac{23 \times 22}{2} = 253$ pairs" · "all different: $\dfrac{365}{365} \times \dfrac{364}{365} \times \dots \times \dfrac{343}{365} \approx 0.493$" · "at least one match: $1 - 0.493 = 0.507$".

**Body:**

The trap is to compare everyone with <b>one</b> person. A match can be <b>any pair</b>, and 23 people make 253 pairs. That is a lot of chances.

To get the exact answer, find the chance that everyone is different: the second person avoids 1 day, the third avoids 2, and so on. Then take it away from 1.

**Callout (warn):** "23 out of 365" is the wrong picture. It counts people, but matches come from pairs, and pairs grow much faster than people.

**Changes:** `− graph` · `+ pairs picture` · `+ panel`

**Metrics:** people = 23 · pairs = 253 · chance = 50.7%

### Step 5 · Your Advanced path · recap

**Title:** What you'll learn next

**Scene:** Three module cards: "09 Sequences, counting, vectors & matrices: counting pairs and orders" · "10 Calculus: how things change" · "11 Statistics & probability: chances you can trust".

**Body:**

You just counted pairs and multiplied chances. The Advanced layer builds these ideas properly: counting and combinations, vectors and matrices, calculus, and probability and statistics.

<b>When your gut and the maths disagree, the maths wins.</b> This layer shows you how to check it.

**Callout (next):** Start with sequences: spotting the rule in a pattern.

**Changes:** `− panel` · `+ module cards`

**Metrics:** people = 23 · pairs = 253 · chance = 50.7%

## Visuals needed

- Chance curve on `axes` with `plot`, `point` and a dashed `line`.
- People icons (`counter` style `person`); complete graph of 5 people from `segment`s.
- Module cards.
