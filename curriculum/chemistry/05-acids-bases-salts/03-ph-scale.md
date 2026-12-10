---
id: ph-scale
module: 05-acids-bases-salts
title: The pH scale from 0 to 14
summary: Lemon juice is pH 2 and black coffee is pH 5. Is the lemon juice a little more acidic, or a thousand times more?
level: beginner
minutes: 9
requires: [indicators, ions]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# The pH scale from 0 to 14

## Why this matters

Lemon juice has a pH of 2 and black coffee a pH of 5. The numbers are only 3 apart, so it is tempting to think lemon juice is a little more acidic. In fact it holds a thousand times as many hydrogen ions. The pH scale is how doctors, farmers, pool cleaners and toothpaste makers describe acids and alkalis.

## Goals

1. Read pH from universal indicator and say whether a liquid is acidic, neutral or alkaline (ticks at step 2)
2. Explain pH in terms of hydrogen ions and hydroxide ions (ticks at step 3)
3. Show that each step down the pH scale means 10 times as many hydrogen ions (ticks at step 5)
4. Predict how the pH changes when an acid is diluted (ticks at step 6)

## Misconceptions this lesson fixes

- **A higher pH means more acidic** → lower pH means more acidic (step 2).
- **Pure water has no ions in it** → it has a few $\ce{H+}$ and the same number of $\ce{OH-}$ (step 3).
- **pH 2 is 3 times as acidic as pH 5, or 2.5 times** → each step is ×10, so it is 10 × 10 × 10 = 1000 times (step 4).
- **Adding enough water turns an acid into an alkali** → the pH creeps up towards 7 but never passes it (step 6).

## Metrics (HUD)

| key  | label          | meaning                                 |
| ---- | -------------- | --------------------------------------- |
| ph   | pH             | the pH of the liquid on the stage       |
| kind | Acid or alkali | very acidic, acidic, neutral, alkaline… |
| h    | H⁺ compared    | how many hydrogen ions, compared        |

Checked (python3): pH 2 vs pH 5: $10^{5-2} = 10^3 = 1000$. pH 1 vs pH 7: $10^6 = 1\,000\,000$. Practice: pH 3 vs pH 6: $10^3 = 1000$; pH 4 vs pH 6: $10^2 = 100$. Dilution of a strong acid (dilute hydrochloric acid, pH 1): each tenfold dilution divides $[\ce{H+}]$ by 10, so pH 1, 2, 3, 4, 5 at 1, 10, 100, 1000, 10 000 times diluted (at 10 000 times, pH 4.996 including the water's own ions, which rounds to 5.0). Typical pH values: battery acid about 0, stomach acid 1–2, lemon juice 2, vinegar 3, tomato juice 4, black coffee 5, milk about 6.5, pure water 7, baking soda solution 8.3, toothpaste about 9, soap water about 10, household ammonia 11, limewater (chuna) about 12.4, bleach about 13, drain cleaner 14.

## Storyboard

### Step 1 · Lemon or coffee · problem

**Title:** How much more acidic is lemon juice than coffee?

**Scene:** Two beakers (`glass` beaker, 140 × 150): left "lemon juice: pH 2" (x 220, red-orange universal-indicator colour), right "black coffee: pH 5" (x 580, yellow). Bottom: `text` "How many times more acidic?" (tone `unknown`).

**Body:**

A few drops of <b>universal indicator</b> in lemon juice turn it red-orange: pH 2. In black coffee it turns yellow: pH 5.

Both are acids, and lemon juice is more acidic. But how much more? Twice as acidic? Three times? To answer, you need to know what the pH number actually counts.

**Callout (concept):** Universal indicator is a mixture of several indicators, so it has a different colour for each pH.

**Changes:** `+ lemon juice at pH 2` · `+ black coffee at pH 5` · `+ the question`

**Metrics:** ph = 2 and 5 · kind = ? · h = ?

### Step 2 · The pH scale · explore

**Title:** pH runs from 0 to 14: low is acidic, high is alkaline

**Scene:** Left: one beaker (`glass` beaker, base (160, 280), 160 × 170) whose liquid shows the universal-indicator colour, labelled with an everyday example. Right: a `panel` (x 330, w 430): "pH 2", "Example: lemon juice", "Universal indicator: red", "Very acidic". Bottom: the `phScale` (x 40, w 720, y 370) with a pointer at the current pH. A slider sets the pH from 0 to 14. Examples: 0 battery acid, 1 stomach acid, 2 lemon juice, 3 vinegar, 4 tomato juice, 5 black coffee, 6 milk, 7 pure water, 8 baking soda water, 9 toothpaste, 10 soap water, 11 ammonia cleaner, 12 limewater (chuna), 13 bleach, 14 drain cleaner.

**Body:**

Drag the slider along the <b>pH scale</b>. Below 7 is <b>acidic</b>. Exactly 7 is <b>neutral</b>, like pure water. Above 7 is <b>alkaline</b>.

The further from 7, the stronger the effect. Stomach acid, at pH 1 to 2, is far more acidic than milk at about 6.5. Drain cleaner at 14 is far more alkaline than baking soda water at about 8.

**Callout (warn):** The scale runs "backwards" for acids: a lower pH means more acidic, not less. pH 1 is much more acidic than pH 6.

**Changes:** `− the two beakers` · `+ one beaker in universal indicator` · `+ pH scale with a slider`

**Metrics:** ph = 2 · kind = very acidic · h = ? (live: 0–3 very acidic, 4–6 acidic, 7 neutral, 8–10 alkaline, 11–14 very alkaline)

**Interaction:** `slider`: pH, 0–14 in steps of 1 (starts at 2). The beaker colour, the example, the panel, the pointer and the metrics update.

### Step 3 · Counting ions · insight

**Title:** pH tells you how many hydrogen ions there are

**Scene:** Three beakers (`glass` beaker, 180 × 200, bases at y 330, x 140, 400, 660), faintly tinted for pH 2, 7 and 12. In each, six `counter`s: $\ce{H+}$ (tone `error`) and $\ce{OH-}$ (tone `blue`). Acid: 5 $\ce{H+}$ and 1 $\ce{OH-}$. Neutral: 3 and 3. Alkali: 1 and 5. Labels under each: "acid, pH 2", "neutral, pH 7", "alkali, pH 12", and below them "more H⁺ than OH⁻", "equal numbers", "more OH⁻ than H⁺". Top: `text` "A model: real liquids hold billions of ions".

**Body:**

Every watery liquid holds some hydrogen ions, $\ce{H+}$, and some hydroxide ions, $\ce{OH-}$. Acids give away extra $\ce{H+}$. Alkalis give extra $\ce{OH-}$.

In an <b>acid</b>, $\ce{H+}$ outnumber $\ce{OH-}$. In a <b>neutral</b> liquid the numbers are equal. In an <b>alkali</b>, $\ce{OH-}$ outnumber $\ce{H+}$. The pH is a measure of how many $\ce{H+}$ there are: the <b>lower the pH, the more $\ce{H+}$</b>.

**Callout (insight):** Even pure water has a few $\ce{H+}$ and $\ce{OH-}$ ions. It is neutral because it has the same number of each, not because it has none.

**Changes:** `− slider, beaker and scale` · `+ three beakers with H⁺ and OH⁻ ions`

**Metrics:** ph = 2, 7, 12 · kind = acid, neutral, alkali · h = lower pH, more H⁺

### Step 4 · How many times? · predict

**Title:** Lemon juice against coffee, counted in ions

**Scene:** The two beakers from step 1 come back: "lemon juice: pH 2" and "black coffee: pH 5", with a big "?" between them (tone `unknown`). After the reveal: an arrow `segment` from coffee to lemon juice labelled "1000 × as many H⁺" (tone `accent`).

**Body:**

Lemon juice is pH 2. Black coffee is pH 5. How many times as many hydrogen ions does the lemon juice hold?

After the reveal:

<b>1000 times</b> as many. The pH scale doesn't go up in equal steps of "a bit more acid". Each step is ten times as many $\ce{H+}$ as the one above it.

**Changes:** `− the three beakers` · `+ lemon juice and coffee` · `~ (after you answer) the 1000 × arrow`

**Metrics:** ph = 2 and 5 · kind = acidic · h = ? (after the reveal: h = lemon: 1000 × coffee)

**Interaction:** `predict`: "Lemon juice (pH 2) holds how many times as many H⁺ as black coffee (pH 5)?" Choices: (a) "3 times: the pH numbers are 3 apart" (b) "2.5 times, because 5 ÷ 2 = 2.5" (c) "1000 times" ✔ (d) "Lemon juice has fewer, because 2 is less than 5". Hint for (a): "Each step on the scale is not an equal amount. Try 10 times per step." Hint for (b): "pH is not a fraction of acid. Each step down is 10 times as many H⁺." Hint for (d): "Lower pH means more acidic, so lemon juice has more H⁺, not fewer."

### Step 5 · Ten times a step · derive

**Title:** Each step down the scale is 10 times as many H⁺

**Scene:** Top: a `panel` (x 40, w 720): "pH 5 → 4 → 3 → 2: three steps down", "Each step: 10 times as many H⁺", "$10 \times 10 \times 10 = 10^3 = 1000$" (highlighted). Middle: the `phScale` (x 40, w 720, y 240), with three arrows `segment` above it from 5 to 4, 4 to 3 and 3 to 2, each labelled "×10". Below: `text` "pH 1 compared with pH 7: $10^6$ = 1 000 000 times as many H⁺" and "Each step up: 10 times fewer H⁺".

**Body:**

Go down the scale from coffee to lemon juice: pH 5, 4, 3, 2. That is three steps, and each one means <b>10 times as many</b> $\ce{H+}$.

So lemon juice holds $10 \times 10 \times 10 = 10^3 = 1000$ times as many $\ce{H+}$ as coffee. Stomach acid at pH 1 holds $10^6$, a million times as many as pure water at pH 7.

**Callout (concept):** $10^3$ is scientific notation for $10 \times 10 \times 10$: a 1 followed by three zeros.

**Changes:** `− beakers` · `+ pH scale with ×10 arrows` · `+ working: 10 × 10 × 10 = 1000`

**Metrics:** ph = 2 and 5 · kind = acidic · h = lemon: 1000 × coffee

### Step 6 · Add water · explore

**Title:** Diluting an acid raises its pH towards 7

**Scene:** Left: a beaker (`glass` beaker, base (160, 280), 160 × 170) of "dilute hydrochloric acid" in universal-indicator colour. Right: a `panel` (x 330, w 430): "Not diluted yet" (later "Diluted 10 times" and so on), "H⁺ in each drop: all of the start", "pH 1". Bottom: the `phScale` with a pointer. A slider sets how many times the acid is diluted: 1, 10, 100, 1000 or 10 000 times. The pH goes 1, 2, 3, 4, 5; the colour goes from red through orange to yellow.

**Body:**

Start with dilute hydrochloric acid at pH 1. Dilute it 10 times: 1 drop of acid made up to 10 drops with water. Each drop now holds a tenth of the $\ce{H+}$, so the pH goes up by <b>1</b>.

Drag the slider. Every tenfold dilution raises the pH by one step: 10 times gives pH 2, 100 times pH 3, and 10 000 times pH 5.

**Callout (insight):** Keep adding water and the pH creeps closer and closer to 7, but never passes it. Water alone can't turn an acid into an alkali.

**Changes:** `+ dilute hydrochloric acid` · `+ slider: times diluted` · `~ pH scale with a pointer`

**Metrics:** ph = 1 · kind = very acidic · h = all of the start (live: 10 → 2 · very acidic · 1/10; 100 → 3 · very acidic · 1/100; 1000 → 4 · acidic · 1/1000; 10 000 → 5 · acidic · 1/10 000 of the start)

**Interaction:** `slider`: times diluted, stops at 1, 10, 100, 1000, 10 000 (starts at 1). The beaker colour, the panel, the pointer and the metrics update.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The `phScale` (x 40, w 720, y 170) with everyday items marked: stomach acid 1, lemon 2, vinegar 3, coffee 5, water 7, baking soda 8, soap 10, chuna 12, bleach 13; captions "acid", "neutral", "alkali". Below: `text` "Each step down: 10 times as many H⁺" and "pH 7 is neutral: equal H⁺ and OH⁻".

**Body:**

- The <b>pH scale</b> runs from 0 to 14. Below 7 is acidic, 7 is neutral, above 7 is alkaline.
- Universal indicator shows the pH by its colour: red for very acidic, green for neutral, purple for very alkaline.
- Lower pH means more hydrogen ions, $\ce{H+}$. Neutral means equal $\ce{H+}$ and $\ce{OH-}$.
- Each step down the scale is <b>10 times</b> as many $\ce{H+}$: pH 2 has 1000 times as many as pH 5.
- Diluting an acid tenfold raises its pH by about 1, but never past 7.

**Callout (next):** Next: mix an acid with an alkali and watch the pH head for 7. What do they turn into?

**Changes:** `− beaker and slider` · `+ pH scale with everyday items`

**Metrics:** ph = 0–14 · kind = acid · neutral · alkali · h = ×10 per step

## Recap

- pH runs from 0 to 14: below 7 acidic, 7 neutral, above 7 alkaline.
- Universal indicator has a colour for each pH.
- The lower the pH, the more hydrogen ions; neutral liquids have equal H⁺ and OH⁻.
- Each step down the scale means 10 times as many H⁺ ions.
- Diluting an acid raises its pH towards 7, but never above it.

## Practice

1. Which is more acidic, a liquid at pH 3 or one at pH 6? How many times as many H⁺ does it have? — **Answer:** pH 3, with 1000 times as many H⁺ — _Why:_ 6 − 3 = 3 steps, and $10 \times 10 \times 10 = 1000$.
2. Universal indicator turns green in a liquid. What is its pH, and is it acidic, neutral or alkaline? — **Answer:** pH 7, neutral — _Why:_ green is the neutral colour of universal indicator.
3. How many times as many H⁺ ions are in a liquid at pH 4 as in one at pH 6? — **Answer:** 100 times — _Why:_ two steps: $10 \times 10 = 100$.
4. Stomach acid is about pH 1. How many times as many H⁺ does it hold as pure water at pH 7? — **Answer:** 1 000 000 times ($10^6$) — _Why:_ 7 − 1 = 6 steps, each ×10, so $10^6$.
5. A strong acid has pH 2. You dilute it 1000 times. What is the new pH? Could adding even more water make it pH 8? — **Answer:** pH 5; no — _Why:_ 1000 = $10^3$, three tenfold dilutions, so the pH rises by 3; with more water it approaches 7 but water can't make it alkaline.

## Visuals needed

- `phScale`: a pointer that follows a slider (steps 2 and 6), ×10 arrows above cells 5 → 2 (step 5, built from `segment`s), and everyday items with captions (step 7).
- `glass` (beaker): liquid coloured with `phColor(pH)`.
- `counter`: $\ce{H+}$ (tone `error`) and $\ce{OH-}$ (tone `blue`) ions in three beakers.
- `panel`: the current pH, example and colour; the ×10 working; the dilution.

## Next up

`neutralisation`: add an alkali to an acid, watch the pH climb to 7, and find the salt and water they make.
