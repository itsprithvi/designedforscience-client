---
id: rounding-and-estimation
module: 01-number-sense
title: Rounding whole numbers and estimating
summary: Round by asking which landmark on the number line is closer, then use rounded numbers to catch mistakes in seconds.
level: beginner
minutes: 8
requires: [place-value, the-number-line]
curricula:
  [
    CBSE 4,
    CBSE 5,
    CBSE 6,
    ICSE 5,
    Cambridge Primary 4,
    Cambridge Primary 5,
    Common Core 3.NBT.1,
    Common Core 4.NBT.3
  ]
---

# Rounding whole numbers and estimating

## Why this matters

A newspaper says "about 35,000 fans" came to a match when the real count was 34,768. Is that fair? Rounding is how we say "roughly" in a careful, agreed way. And a quick rough answer, an estimate, can tell you when a calculator answer or a bill is badly wrong.

## Goals

1. Round to the nearest ten by finding the closer landmark on the number line (ticks at step 3)
2. Round to the nearest hundred or thousand by looking at one digit (ticks at step 6)
3. Avoid the "rounding in a chain" mistake (ticks at step 7)
4. Estimate a calculation and use it to check an answer (ticks at step 9)

## Misconceptions this lesson fixes

- **Rounding in a chain: 349 → 350 → 400** → on the number line 349 is much closer to 300 (step 7).
- **"Rounding 347 to the nearest ten gives 35"** → rounding keeps the size; 347 becomes 350, not 35 (step 2).
- **"An estimate is a guess"** → it is a calculation with rounded numbers, close enough to catch big mistakes (step 9).

## Metrics (HUD)

| key     | label   | meaning                                     |
| ------- | ------- | ------------------------------------------- |
| n       | Number  | the number being rounded                    |
| to      | Nearest | ten, hundred or thousand                    |
| half    | Halfway | the halfway point between the two landmarks |
| rounded | Rounded | the result                                  |

## Storyboard

### Step 1 · The question · problem

**Title:** Is "about 35,000" fair for 34,768?

**Scene:** `text`: "34,768 fans" and a newspaper card "About 35,000 fans!" with a "fair? ?" label (tone unknown).

**Body:**

The exact count at a match was 34,768 fans. A reporter wrote "about 35,000".

When is "about" fair, and when is it wrong? Let's start with a smaller number, 347, and a number line.

**Changes:** `+ exact count` · `+ newspaper headline` · `+ question`

**Metrics:** n = 34,768 · to = ? · half = ? · rounded = ?

### Step 2 · Two landmarks · explore

**Title:** Which ten is 347 nearest to?

**Scene:** `numberLine` from 340 to 350, ticks at every 1. Landmarks 340 and 350 drawn taller and labelled. `dot` at 347 (tone given). Two `jump`-style brackets measure the distances: "7" to the left, "3" to the right.

**Body:**

347 sits between two tens: 340 and 350. These are its <b>landmarks</b>.

From 347 back to 340 is 7 steps. Forward to 350 is only 3 steps. So 347 is closer to 350. <b>Rounding to the nearest ten</b> means replacing a number with the closer ten: $347 \approx 350$.

**Callout (concept):** The sign $\approx$ means "is approximately equal to". Rounding keeps the size of the number: 347 becomes 350, not 35.

**Changes:** `− headline` · `+ number line 340–350 with 347 and distances`

**Metrics:** n = 347 · to = ten · half = ? · rounded = 350

### Step 3 · The halfway point · derive

**Title:** Why the ones digit decides

**Scene:** The halfway tick 345 is drawn taller and coloured. The part of the line from 340 to 344 tints blue ("rounds down to 340"), 346 to 350 tints orange ("rounds up to 350"). Under the line, the ones digits 0–9 are written below each tick.

**Body:**

Halfway between 340 and 350 is 345. Anything left of 345 is closer to 340; anything right of it is closer to 350.

The ones digit tells you which side you are on. Ones digit 0, 1, 2, 3 or 4: <b>round down</b>. Ones digit 6, 7, 8 or 9: <b>round up</b>.

**Changes:** `+ halfway tick 345` · `~ two halves of the line tinted` · `+ ones digits under the ticks`

**Metrics:** n = 347 · to = ten · half = 345 · rounded = 350

**Interaction:** `drag`: the learner drags the dot anywhere from 340 to 350; an arrow points to the landmark it would round to, and the Rounded metric updates.

### Step 4 · Exactly halfway · insight

**Title:** What about 345?

**Scene:** `dot` moves onto 345, exactly 5 from each landmark. An arrow goes to 350, labelled "agreed: round up". The orange region extends to include 345.

**Body:**

345 is exactly 5 away from both 340 and 350. Neither is closer, so people <b>agreed on a rule</b>: when a number is exactly halfway, round up.

So ones digit 5 rounds up too: $345 \approx 350$.

**Callout (tip):** This "round half up" rule is a choice, not a fact. It is the rule used in school everywhere. Some computers and scientists use other rules for exact halves.

**Changes:** `~ dot moves to 345` · `~ 345 joins the round-up region`

**Metrics:** n = 345 · to = ten · half = 345 · rounded = 350

### Step 5 · Nearest hundred · explore

**Title:** Zoom out to hundreds

**Scene:** `numberLine` rescales to 300–400, ticks every 10. Landmarks 300 and 400; halfway 350 coloured. `dot` at 347, a little left of the halfway tick. The tens digit "4" of 347 is highlighted.

**Body:**

Now round 347 to the <b>nearest hundred</b>. The landmarks are 300 and 400, and halfway is 350.

347 is a little left of 350, so it is closer to 300: $347 \approx 300$. This time the digit to look at is the <b>tens</b> digit, 4, the one right after the hundreds.

**Changes:** `~ number line zooms out to 300–400` · `~ halfway is now 350`

**Metrics:** n = 347 · to = hundred · half = 350 · rounded = 300

### Step 6 · Big numbers · technique

**Title:** 34,768 to the nearest thousand

**Scene:** `numberLine` 34,000–35,000, ticks every 100, halfway 34,500. `dot` at 34,768, right of halfway. `placeChart` above: 3 | 4 | 7 | 6 | 8 with the thousands digit boxed and the hundreds digit (7) highlighted. Result: "34,768 ≈ 35,000" (tone result). The headline returns with a ✓.

**Body:**

Rounding to the nearest thousand, the landmarks are 34,000 and 35,000. Look at the digit right after the thousands place: the hundreds digit is 7, which is 5 or more, so <b>round up</b>.

$34{,}768 \approx 35{,}000$. The reporter was fair. Every digit after the thousands becomes 0.

**Callout (tip):** Sometimes rounding up changes several digits: $9{,}962$ to the nearest hundred is $10{,}000$.

**Changes:** `~ number line 34,000–35,000` · `+ place chart with the deciding digit` · `~ headline gets ✓`

**Metrics:** n = 34,768 · to = thousand · half = 34,500 · rounded = 35,000

### Step 7 · The chain trap · predict

**Title:** Round 349 to the nearest hundred

**Scene:** `numberLine` 300–400, halfway 350. On reveal: `dot` at 349, one step left of 350, arrow to 300 (tone result). A ghost path in red: "349 → 350 → 400 ✗" with the first jump labelled "nearest ten first".

**Body:**

Round 349 to the nearest hundred.

After the reveal: 349 is 1 step left of the halfway point 350, so it is closer to 300. The answer is 300.

After the reveal: A common mistake is to round in a chain: first to the nearest ten (350), then to the nearest hundred (400). But each rounding moves the number a little, and the moves add up. <b>Always round the original number, in one go.</b>

**Callout (warn):** Look only at the digit right after the place you are rounding to. For 349 to the nearest hundred, that is the 4. The 9 doesn't matter.

**Changes:** `~ dot at 349` · `+ red chain path crossed out`

**Metrics:** n = 349 · to = hundred · half = 350 · rounded = 300

**Interaction:** `predict`: "Round 349 to the nearest hundred." Choices: 300 · 400 · 350. Correct: 300. Hints: 400 → "Did you round to 350 first? Put 349 on the line: which hundred is closer?" · 350 → "350 is a ten, not a hundred. The landmarks are 300 and 400."

### Step 8 · Estimating · explore

**Title:** About how much is 298 + 413?

**Scene:** `numberLine` 0–800, ticks every 100. A `jump` of 298 from 0, then a `jump` of 413, landing on 711 (tone given). Above them, ghost jumps of 300 and 400 land on 700, almost the same place. `panel`: "298 ≈ 300", "413 ≈ 400", "300 + 400 = 700", then "exact: 298 + 413 = 711".

**Body:**

An <b>estimate</b> is a quick answer worked out with rounded numbers. Round each number to the nearest hundred: 298 is about 300, and 413 is about 400.

$300 + 400 = 700$, which you can do in your head: 3 hundreds and 4 hundreds make 7 hundreds. The exact answer is 711. The estimate is close, because each rounded jump is nearly the same length as the real one.

**Changes:** `~ number line 0–800` · `+ real jumps and rounded ghost jumps` · `+ panel`

**Metrics:** n = 298 + 413 · to = hundred · half = ? · rounded = 700

### Step 9 · Catching mistakes · technique

**Title:** Use an estimate to check an answer

**Scene:** Jumps removed. A calculator card shows "612 − 289 = 901" with a "?" badge. `panel`: "612 ≈ 600", "289 ≈ 300", "600 − 300 = 300", "901 is nowhere near 300 ✗", "exact: 612 − 289 = 323 ✓".

**Body:**

Someone worked out $612 - 289$ on a calculator and got 901. Is that right? Estimate: 612 is about 600, 289 is about 300, and $600 - 300 = 300$.

901 is nowhere near 300. In fact $612 + 289 = 901$: the wrong key was pressed. The real answer is 323. An estimate won't give the exact answer, but it <b>catches big mistakes</b> in seconds.

**Changes:** `− jumps` · `+ calculator card` · `~ panel shows the check`

**Metrics:** n = 612 − 289 · to = hundred · half = ? · rounded = 300

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The 340–350 line with its halfway point, and the 34,768 place chart with the deciding digit highlighted.

**Body:**

- Rounding replaces a number with the closer landmark (ten, hundred, thousand…).
- Look at the digit right after the place you round to: 0–4 round down, 5–9 round up.
- Exactly halfway rounds up, by agreement.
- Round the original number in one go, never in a chain.
- Estimate with rounded numbers to check that an answer is sensible.

**Callout (next):** Later, once you know decimals, you'll round to decimal places and significant figures, and find the smallest and largest values a rounded number could have been.

**Changes:** `~ summary view`

**Metrics:** n = 34,768 · to = thousand · half = 34,500 · rounded = 35,000

## Recap

- Find the two landmarks and the halfway point; pick the closer landmark.
- The deciding digit is the one right after the rounding place: 5 or more rounds up.
- Round once, from the original number.
- An estimate = the same calculation with rounded numbers.

## Practice

1. Round 63 to the nearest ten. — **Answer:** 60 — _Why:_ the ones digit 3 is less than 5, so round down.
2. Round 2450 to the nearest hundred. — **Answer:** 2500 — _Why:_ the tens digit is 5 (exactly halfway), so round up.
3. Round 7962 to the nearest hundred. — **Answer:** 8000 — _Why:_ the tens digit 6 rounds 79 hundreds up to 80 hundreds.
4. Estimate $3{,}912 + 4{,}875$ by rounding to the nearest thousand, then say whether 7,787 or 8,787 is the exact answer. — **Answer:** about 9,000, so 8,787 — _Why:_ $4{,}000 + 5{,}000 = 9{,}000$; 8,787 is close to it, but 7,787 is more than 1,000 away.
5. Priya has ₹700. She wants items costing ₹189, ₹412 and ₹78. Estimate the total to the nearest ten. Does she have enough? — **Answer:** about ₹680, so yes (exact ₹679) — _Why:_ $190 + 410 + 80 = 680$, which is less than 700.

## Visuals needed

- `numberLine`: rescalable range (340–350, 300–400, 34,000–35,000, 0–800); taller landmark ticks; a coloured halfway tick; left/right halves tinted; distance brackets; digits written under ticks.
- `dot`: draggable along the line with a live "rounds to" arrow.
- `placeChart`: boxed rounding place and highlighted deciding digit.
- `jump`: real jumps and slightly different "rounded" ghost jumps on the same line.
- `panel`, plus a simple calculator card (`text` in a card).

## Next up

`significant-figures-and-bounds`: once decimals are in place, the same landmark idea rounds to decimal places and significant figures, and tells you the bounds a rounded number came from.
