---
id: significant-figures-and-bounds
module: 02-fractions-ratios-percentages
title: Decimal places, significant figures, bounds
summary: Round decimals sensibly, and work out the smallest and largest a rounded measurement could really be.
level: beginner
minutes: 10
requires: [decimal-operations, rounding-and-estimation]
curricula:
  [
    CBSE 9–11 (physics,
    significant figures),
    ICSE 9,
    IGCSE 0580 (accuracy and bounds),
    GCSE,
    IB MYP 3–4
  ]
---

# Decimal places, significant figures, bounds

## Why this matters

A pencil is measured as 7.4 cm, to the nearest millimetre. Is it exactly 7.4 cm? Almost certainly not. Every measurement is rounded. This lesson shows how to round decimals, which digits really matter, and how to find the smallest and largest the true value could be.

## Goals

1. Round to a number of decimal places (ticks at step 2)
2. Find and round to significant figures, keeping placeholder zeros (ticks at step 5)
3. Find the lower and upper bounds of a rounded value (ticks at step 7)
4. Explain why the upper bound itself does not round to the value (ticks at step 8)

## Misconceptions this lesson fixes

- **"48,372 to 2 significant figures is 48"** → that changes the size of the number completely; zeros must hold the places: 48,000 (step 5).
- **"The upper bound of 7.4 is 7.44 (or 7.49)"** → 7.449 and 7.4499 also round to 7.4; there is no largest such number, so the bound is 7.45, with "less than" (step 8).
- **"2.96 to 1 d.p. is 2.10 or 3"** → it is 3.0; the zero shows the 1 decimal place (step 3).

## Metrics (HUD)

| key     | label   | meaning                   |
| ------- | ------- | ------------------------- |
| value   | Value   | the number or measurement |
| rounded | Rounded | the rounded value         |
| lower   | Lower   | lower bound               |
| upper   | Upper   | upper bound               |

## Storyboard

### Step 1 · The question · problem

**Title:** How long could the pencil really be?

**Scene:** A pencil lying above a ruler (cm with mm marks), its tip between 7.3 and 7.5. Label "7.4 cm (to the nearest mm)". `text` id `q`: "shortest? longest?" (tone unknown).

**Body:**

A pencil is measured as 7.4 cm, to the nearest millimetre. A millimetre is 0.1 cm.

The real length could be a tiny bit more or less than 7.4 cm. What is the shortest it could be? What is the longest?

**Changes:** `+ ruler and pencil` · `+ question`

**Metrics:** value = 7.4 · rounded = ? · lower = ? · upper = ?

### Step 2 · Decimal places · technique

**Title:** Round 3.276 to 1 decimal place

**Scene:** Ruler moves up. `numberLine` id `line` zoomed from 3.2 to 3.3 with hundredth ticks; halfway mark 3.25 bold. `dot` at 3.276 (between 3.27 and 3.28). An arrow points to the nearer end, 3.3.

**Body:**

<b>Decimal places</b> (d.p.) are the digits after the decimal point. To round 3.276 to 1 d.p., find the two 1-d.p. numbers either side: 3.2 and 3.3.

3.276 is past the halfway point, 3.25, so it is nearer 3.3. The quick test: look at the <b>next digit</b> (here 7). If it is 5 or more, round up; if it is less than 5, round down.

**Changes:** `+ zoomed number line 3.2–3.3` · `+ dot at 3.276`

**Metrics:** value = 3.276 · rounded = 3.3 · lower = ? · upper = ?

### Step 3 · A tricky one · predict

**Title:** 2.96 to 1 decimal place

**Scene:** `numberLine` 2.9 to 3.0 with hundredths; `dot` at 2.96. Labels hidden until reveal.

**Body:**

Round 2.96 to 1 decimal place. The next digit after the tenths is 6.

**Callout (tip):** Keep the zero in 3.0. It tells the reader the value is accurate to 1 decimal place.

**Changes:** `~ number line 2.9–3.0` · `~ dot at 2.96`

**Metrics:** value = 2.96 · rounded = ? · lower = ? · upper = ?

**Interaction:** `predict`: "2.96 to 1 d.p. = ?" Choices: **3.0** (correct) · 2.10 — hint: "Rounding up 9 tenths gives 10 tenths, which is 1 whole, not 10 in the tenths place." · 2.9 — hint: "The next digit is 6, which is 5 or more, so round up." · 3 — hint: "Close! 3 is the right size, but 1 d.p. means one digit after the point." Reveal: the dot snaps to 3.0.

### Step 4 · Significant figures · explore

**Title:** Which digits really matter?

**Scene:** `placeChart` from ten-thousands to hundred-thousandths showing three numbers in rows: 48,372; 0.00406; 5.07. In each, the first non-zero digit is circled; digits from there on are highlighted and numbered 1st, 2nd, 3rd…; leading zeros are grey.

**Body:**

<b>Significant figures</b> (s.f.) are the digits that tell you about the size of a number, counting from the <b>first non-zero digit</b>. In 48,372 the first significant figure is 4 (it is worth 40,000).

In 0.00406 the zeros at the front only hold places, so they are not significant. The first significant figure is 4. The 0 between 4 and 6 <b>is</b> significant, because it sits between non-zero digits. So 0.00406 has 3 significant figures.

**Callout (concept):** Leading zeros are not significant. Zeros between non-zero digits are.

**Changes:** `− number line` · `+ place chart with three numbers`

**Metrics:** value = 0.00406 · rounded = ? · lower = ? · upper = ?

### Step 5 · Round to s.f. · technique

**Title:** Keep the size: placeholder zeros

**Scene:** `numberLine` 48,000 to 49,000 with `dot` at 48,372, snapping to 48,000. `panel`: "48,372 to 2 s.f.: next digit 3 → round down → 48,000", "0.004068 to 2 s.f.: next digit 6 → round up → 0.0041". A struck-out wrong answer "48" in red.

**Body:**

To round 48,372 to 2 s.f., keep the first two significant figures (4 and 8) and look at the next digit, 3. It is less than 5, so round down.

The answer is <b>48,000</b>, not 48. The zeros hold the places so the number keeps its size. In the same way, 0.004068 to 2 s.f. is 0.0041.

**Callout (warn):** Never drop the placeholder zeros. 48 is about a thousandth of 48,372; 48,000 is close to it.

**Changes:** `− place chart` · `+ number line 48,000–49,000` · `+ panel`

**Metrics:** value = 48,372 · rounded = 48,000 · lower = ? · upper = ?

### Step 6 · Back to the pencil · explore

**Title:** Which lengths round to 7.4?

**Scene:** `numberLine` 7.3 to 7.5 with hundredth ticks. An `interval` id `band` from 7.35 to 7.45, shaded. Sample `dot`s inside (7.36, 7.4, 7.44) labelled "→ 7.4"; dots outside (7.34 → 7.3, 7.46 → 7.5) in grey.

**Body:**

The pencil was rounded to 1 d.p. Which real lengths would round to 7.4?

Anything from <b>7.35</b> up to, but not including, <b>7.45</b>. 7.35 rounds up to 7.4. 7.36, 7.4 and 7.44 round to 7.4. But 7.34 rounds down to 7.3, and 7.46 rounds up to 7.5.

**Changes:** `− panel` · `+ number line 7.3–7.5` · `+ shaded band 7.35–7.45` · `+ sample dots`

**Metrics:** value = 7.4 · rounded = 7.4 · lower = ? · upper = ?

### Step 7 · Why half · derive

**Title:** Half a unit each side

**Scene:** On the band, two `jump`s from 7.4: one left to 7.35 labelled "− 0.05", one right to 7.45 labelled "+ 0.05". `panel`: "unit of rounding = 0.1", "half of 0.1 = 0.05", "lower bound = 7.4 − 0.05 = 7.35", "upper bound = 7.4 + 0.05 = 7.45", "$7.35 \le L < 7.45$".

**Body:**

Rounding to the nearest 0.1 means the true length is <b>at most half of 0.1</b> away from 7.4. Half of 0.1 is 0.05.

So the <b>lower bound</b> (smallest possible value) is $7.4 - 0.05 = 7.35$ cm and the <b>upper bound</b> is $7.4 + 0.05 = 7.45$ cm. We write $7.35 \le L < 7.45$, where $L$ is the length, "≤" means "less than or equal to", and "<" means "less than".

**Callout (concept):** Bounds = rounded value ± half of the unit you rounded to.

**Changes:** `+ two half-unit jumps` · `+ panel`

**Metrics:** value = 7.4 · rounded = 7.4 · lower = 7.35 · upper = 7.45

### Step 8 · The open end · insight

**Title:** Why "less than" 7.45, not 7.44

**Scene:** The right end of `band` zooms in repeatedly: 7.44, 7.449, 7.4499, 7.44999 appear as dots, each closer to 7.45, each labelled "→ 7.4". The endpoint 7.45 is drawn as an **open** circle; 7.35 is a **filled** circle.

**Body:**

Is the upper bound 7.44? No: 7.449 also rounds to 7.4. So does 7.4499, and 7.44999. You can always get closer to 7.45, so there is <b>no largest number</b> that rounds to 7.4.

7.45 itself rounds up to 7.5, so it is not allowed. That is why we use 7.45 as the upper bound with "<", and draw an open circle there.

**Callout (warn):** The upper bound is 7.45, not 7.44 or 7.449. Use "<" for the upper bound and "≤" for the lower bound.

**Changes:** `~ zoom on the right end` · `+ open circle at 7.45` · `+ filled circle at 7.35`

**Metrics:** value = 7.4 · rounded = 7.4 · lower = 7.35 · upper = 7.45

### Step 9 · Other units · technique

**Title:** A bag of rice to the nearest kilogram

**Scene:** `numberLine` 4 to 6 kg. `interval` from 4.5 (filled) to 5.5 (open). `panel`: "5 kg to the nearest kg", "half of 1 kg = 0.5 kg", "$4.5 \le m < 5.5$". A `slider` changes the rounding unit (nearest 1 kg, 0.1 kg, 0.01 kg).

**Body:**

The same idea works for any unit. A bag of rice weighs 5 kg to the nearest kg. Half of 1 kg is 0.5 kg.

So the mass $m$ is between 4.5 kg and 5.5 kg: $4.5 \le m < 5.5$. The more precise the rounding, the narrower the band.

**Changes:** `~ new example: 5 kg` · `~ band 4.5–5.5` · `+ unit slider`

**Metrics:** value = 5 · rounded = 5 · lower = 4.5 · upper = 5.5

**Interaction:** `slider` over the rounding unit: 1 kg (value "5 kg"), 0.1 kg ("5.0 kg"), 0.01 kg ("5.00 kg"). The band and bounds update: $4.5 \le m < 5.5$; $4.95 \le m < 5.05$; $4.995 \le m < 5.005$.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The pencil band $7.35 \le L < 7.45$ with filled and open ends, plus a mini `panel` "48,372 → 48,000 (2 s.f.)".

**Body:**

- Decimal places count digits after the point. Look at the next digit: 5 or more rounds up.
- Significant figures start at the first non-zero digit. Leading zeros don't count; zeros in between do.
- Keep placeholder zeros so the number keeps its size.
- Bounds: rounded value ± half the rounding unit.
- Lower bound uses ≤; upper bound uses <.

**Callout (next):** Next: percentages of amounts on a 10 × 10 grid.

**Metrics:** value = 7.4 · rounded = 7.4 · lower = 7.35 · upper = 7.45

## Recap

- Round with the next digit: 0–4 down, 5–9 up.
- s.f. count from the first non-zero digit; keep zeros as placeholders.
- Lower bound = value − half unit; upper bound = value + half unit.
- $\text{lower} \le x < \text{upper}$.

## Practice

1. Round 6.348 to 2 decimal places. — **Answer:** 6.35 — _Why:_ the next digit is 8, so 6.34 rounds up to 6.35.
2. Round 0.07385 to 2 significant figures. — **Answer:** 0.074 — _Why:_ the significant figures start at 7; keep 7 and 3; the next digit is 8, so round up.
3. Round 52,649 to 3 significant figures. — **Answer:** 52,600 — _Why:_ keep 5, 2, 6; the next digit is 4, so round down; zeros hold the places.
4. A length is 12 cm to the nearest cm. Write its bounds. — **Answer:** $11.5 \le x < 12.5$ — _Why:_ half of 1 cm is 0.5 cm either side.
5. Two ropes are 4.6 m and 3.2 m, each to 1 decimal place. What is the upper bound of their total length? — **Answer:** 7.9 m — _Why:_ upper bounds are 4.65 and 3.25; $4.65 + 3.25 = 7.9$. The total is less than 7.9 m, but can be as close to it as you like.

## Visuals needed

- `numberLine`: zoomable to small intervals (hundredths, thousandths); repeated zoom into one end; large ranges with comma-formatted labels (48,000).
- `interval`: filled (closed) and open circle ends; shaded band.
- `dot`: sample points with "→ rounded value" labels, grey when outside the band.
- `placeChart`: ten-thousands to hundred-thousandths, with circled first significant figure and grey leading zeros.
- `jump`: ± half-unit arrows; `slider` bound to the rounding unit.
- Ruler with pencil: a `numberLine` styled as a ruler (cm and mm ticks).

## Next up

`percentages`: using hundredths to find percentages of amounts.
