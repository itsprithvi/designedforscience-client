---
id: errors-and-uncertainty
module: 00-measurement
title: 'Every measurement is a range: errors'
summary: Five friends time the same pendulum and get five different answers. Find the best value, say how sure you are, and spot the errors averaging can't fix.
level: beginner
minutes: 9
requires: [measuring-length, measuring-time]
curricula: [ICSE 9, IGCSE, CBSE 11, ISC 11, TN HSC 1, A Level 9702]
---

# Every measurement is a range: errors

## Why this matters

Time the same pendulum five times and you get five different answers. Nobody cheated and nobody was careless: every measurement has some doubt in it. Physics doesn't hide that doubt. It writes it down, as a range, so everyone knows how far to trust a number.

## Goals

1. Write a single reading as a range: value ± uncertainty (ticks at step 2)
2. Find the best value and its uncertainty from repeated readings (ticks at step 3)
3. Tell a random error from a systematic error (ticks at step 5)
4. Shrink the uncertainty by timing many swings, and find the percentage uncertainty (ticks at step 6)
5. Round a result so it keeps only the digits you can trust (ticks at step 7)

## Misconceptions this lesson fixes

- **An error means someone made a mistake** → in physics an error is the doubt every measurement has, even a careful one (steps 1–2).
- **A careful person can measure exactly** → a better ruler narrows the range, but it never shrinks to zero width (step 2).
- **More digits on the display means a more accurate result** → a 0.01 s stopwatch timed by a thumb is no better than a 0.1 s one (step 4).
- **Taking more readings fixes every error** → averaging cancels random errors, but not a systematic one such as a worn ruler end (step 5).
- **Write down every digit the calculator gives** → digits smaller than the uncertainty mean nothing (step 7).

## Metrics (HUD)

| key  | label       | meaning                                      |
| ---- | ----------- | -------------------------------------------- |
| best | Best value  | the value you would write down               |
| unc  | Uncertainty | how far the real value could be, either way  |
| pct  | Percentage  | the uncertainty as a percentage of the value |

Pendulum (1 m string, from `what-is-physics`): true swing $2\pi\sqrt{1/9.8} = 2.0071$ s, so 10 swings take 20.07 s. Five readings 20.1, 20.3, 19.9, 20.2, 20.0 s: sum 100.5, mean 20.1 s; spread 19.9–20.3 s, half of it 0.2 s; 20.1 ± 0.2 s contains 20.07 ✓; per swing 2.01 ± 0.02 s. Pencil: true length 7.43 cm. cm ruler: 7 ± 1 cm (6–8 cm, 14%); mm ruler: 7.4 ± 0.1 cm (7.3–7.5 cm, 1.4%); digital calliper: 7.43 ± 0.01 cm (7.42–7.44 cm, 0.13%). Random readings 7.4, 7.5, 7.4, 7.3, 7.5: mean 7.42 → 7.4 ± 0.1 cm, contains 7.43 ✓. Worn ruler (end 0.2 cm missing): 7.6, 7.6, 7.7, 7.6, 7.7: mean 7.64, half-spread 0.05 → 7.64 ± 0.05 cm (7.59–7.69), misses 7.43 ✗. Many swings with ± 0.2 s of thumb doubt: N = 1: 2.0 s ± 0.2 s (10%); 2: 4.0 s (one swing ± 0.1 s, 5%); 5: 10.0 s (± 0.04 s, 2%); 10: 20.1 s (± 0.02 s, 0.2 ÷ 20.1 = 0.995% ≈ 1.0%); 20: 40.1 s (± 0.01 s, 0.499% ≈ 0.5%). Rounding: 15 swings 30.1 s; 30.1 ÷ 15 = 2.006666…; 0.2 ÷ 15 = 0.0133 → ± 0.01 s; write 2.01 ± 0.01 s (2.00–2.02 contains 2.007 ✓); percentage 0.2 ÷ 30.1 = 0.66% ≈ 0.7%.

## Storyboard

### Step 1 · Five friends · problem

**Title:** Five friends, five answers: who is right?

**Scene:** Left: the 1 m pendulum from `what-is-physics` (ceiling `segment`, string `segment`, bob `counter`, faint ghost and dashed `arc` path), labelled "1 m". Middle: a `table` (x 300–580) "Friend | 10 swings": "Asha | 20.1 s", "Ravi | 20.3 s", "Mei | 19.9 s", "Tom | 20.2 s", "Zara | 20.0 s". Right: `text` "The real time" / "for 10 swings?" and a big "? s" (tone `unknown`).

**Body:**

Five friends time 10 swings of the same 1 m pendulum, one after another. They get five different answers, from 19.9 s to 20.3 s.

Nobody cheated, and nobody was careless. So <b>which answer is right?</b> And what should they write down?

**Callout (concept):** In physics an <b>error</b> is not a mistake. It is the doubt that every measurement has, however careful you are.

**Changes:** `+ pendulum` · `+ table of five times` · `+ the question`

**Metrics:** best = ? · unc = ? · pct = ?

### Step 2 · A reading is a range · explore

**Title:** Every reading is a range

**Scene:** The pendulum and table go. A `ruler` (x 50–750, y 220) from 0 to 10 cm. A pencil (`polygon` body and tip, tone `accent`) from 0 to 7.43 cm lying on top of it. Above the pencil's end, an `interval` band showing the range, labelled with it. Top: `text` naming the ruler. Bottom: the reading, big ("7.4 ± 0.1 cm"), and "the real length is somewhere from 7.3 cm to 7.5 cm". A `toggle` switches the ruler:

- **cm marks only:** ruler with no mm ticks. Band 6–8 cm. Reading "7 ± 1 cm", "somewhere from 6 cm to 8 cm".
- **mm marks:** ruler with mm ticks. Band 7.3–7.5 cm. Reading "7.4 ± 0.1 cm", "somewhere from 7.3 cm to 7.5 cm".
- **Digital calliper:** mm ruler plus a readout "7.43 cm". Band 7.42–7.44 cm (a thin sliver). Reading "7.43 ± 0.01 cm", "somewhere from 7.42 cm to 7.44 cm".

**Body:**

You can't read a ruler more finely than its smallest mark, called its <b>least count</b>. On a millimetre ruler the pencil's end is between 7.3 cm and 7.5 cm, so you write <b>7.4 ± 0.1 cm</b>. Say it as "7.4 plus or minus 0.1".

The 0.1 cm is the <b>uncertainty</b>: how far the real length could be from 7.4 cm, either way. Switch rulers. A finer scale gives a narrower range, but the range never shrinks to nothing.

**Callout (tip):** Some books use half a mark for one reading. A length needs two readings, one at each end, so here we use one whole mark.

**Changes:** `− pendulum and table` · `+ ruler and pencil` · `+ range band and reading` · `+ three rulers to switch between`

**Metrics:** best = 7.4 cm · unc = ± 0.1 cm · pct = ? (cm ruler: 7 cm · ± 1 cm; calliper: 7.43 cm · ± 0.01 cm)

**Interaction:** `toggle`: "cm marks", "mm marks", "Digital calliper" (starts on mm marks). The ruler, the band, the reading and the metrics update.

### Step 3 · Best value · derive

**Title:** The mean, plus or minus half the spread

**Scene:** The ruler goes. Top: a `panel` "Five readings": "mean = (20.1 + 20.3 + 19.9 + 20.2 + 20.0) ÷ 5 = 20.1 s", "spread: 19.9 s to 20.3 s, half of it = 0.2 s". Middle: a `numberLine` (x 100–700, y 230) from 19.7 s to 20.5 s, ticks every 0.1 s. Five `dot`s above it at the five readings, each labelled with the friend's name. Below: an `interval` band (closed ends) from 19.9 to 20.3 s, labelled "20.1 ± 0.2 s". Bottom: `text` "one swing: 2.01 ± 0.02 s".

**Body:**

The five readings scatter around a middle value. The best value is their <b>mean</b>: add them and divide by 5. That gives 100.5 s ÷ 5 = 20.1 s.

For the uncertainty, take <b>half the spread</b>: the readings go from 19.9 s to 20.3 s, a spread of 0.4 s, so ± 0.2 s. Write 20.1 ± 0.2 s.

One swing is a tenth of that: 2.01 ± 0.02 s. The real time, 2.007 s, is inside the range.

**Changes:** `− ruler and pencil` · `+ five readings on a number line` · `+ mean and half-spread working` · `+ the range 20.1 ± 0.2 s`

**Metrics:** best = 20.1 s · unc = ± 0.2 s · pct = ?

### Step 4 · More digits? · predict

**Title:** Does the better stopwatch win?

**Scene:** The panel, dots and friends' range go; the number line stays. Top: two `card`s, "Riya's stopwatch shows 0.01 s: 20.13 s" and "Arjun's stopwatch shows 0.1 s: 20.1 s". Two rows above the line: Riya's reading (y 200) and Arjun's (y 130), each a single point labelled with the name and reading. After the reveal both points stretch into `interval` bands ± 0.2 s wide (19.93–20.33 s and 19.9–20.3 s), labelled "Riya: 20.13 ± 0.2 s" and "Arjun: 20.1 ± 0.2 s".

**Body:**

Riya's stopwatch shows hundredths of a second. Arjun's shows tenths. Both start and stop their watches with a thumb. Whose time for 10 swings is more certain?

After the reveal:

They are <b>about the same</b>. A thumb is about 0.2 s early or late, so both times are ± 0.2 s.

Riya's extra digit, the 3 in 20.13, is far smaller than that doubt, so it tells you nothing. More digits only help if the rest of the measurement is that good too.

**Changes:** `− the friends' readings` · `+ Riya's and Arjun's readings` · `~ (after you answer) each reading stretches into a ± 0.2 s range`

**Metrics:** best = 20.1 s · unc = ? · pct = ? (after the answer: ± 0.2 s)

**Interaction:** `predict`: "Whose time is more certain?" Choices: (a) "Riya's: her stopwatch shows more digits" (b) "Arjun's: fewer digits means fewer mistakes" (c) "About the same: both thumbs add about 0.2 s of doubt" ✔ (d) "Both are exact if they are careful". Hint for (a): "Her stopwatch is fine, but her thumb is still about 0.2 s early or late. That is the biggest doubt." Hint for (b): "Fewer digits don't make Arjun's thumb any quicker. Look for the biggest source of doubt." Hint for (d): "No measurement is exact. Even careful thumbs vary by about 0.2 s."

### Step 5 · Random or systematic · explore

**Title:** Errors that average out, and errors that don't

**Scene:** The stopwatch readings go. A `numberLine` (x 100–700, y 250) from 7.0 cm to 8.0 cm, ticks every 0.1 cm, labelled every 0.5 cm. A dashed `segment` at the true length 7.43 cm, labelled "true length 7.43 cm" above. Five reading `dot`s stacked above the line (equal readings stack upward). An `interval` band below the line for mean ± half-spread, labelled. Top: `text` describing the case. A `toggle` switches:

- **Random:** "Five people read the same pencil: readings scatter both ways." Dots at 7.4, 7.5, 7.4, 7.3, 7.5. Band 7.3–7.5, "7.4 ± 0.1 cm": it contains the true length.
- **Systematic:** "The ruler's end is worn off: every reading is pushed the same way." Dots at 7.6, 7.6, 7.7, 7.6, 7.7. Band 7.59–7.69, "7.64 ± 0.05 cm" (tone `error`): narrow, but it misses the true length.

**Body:**

A <b>random error</b> pushes readings up sometimes and down sometimes. Averaging many readings cancels most of it.

A <b>systematic error</b> pushes every reading the same way. Here 2 mm of the ruler's end has worn off, so every reading is 0.2 cm too big. The readings agree closely with each other, yet all of them are wrong.

**Callout (warn):** More readings average out random errors, but not systematic ones. Check the zero of every instrument, and test it against something you trust.

**Changes:** `− stopwatch readings` · `+ pencil readings with the true length` · `+ random / systematic switch`

**Metrics:** best = 7.4 cm · unc = ± 0.1 cm · pct = ? (systematic: 7.64 cm · ± 0.05 cm)

**Interaction:** `toggle`: "Random", "Systematic". The dots, the band, its label and the metrics update.

### Step 6 · Time many swings · explore

**Title:** Share the doubt over many swings

**Scene:** The pencil readings go. Top: a `panel` "Timing N swings" with three lines: "N swings take … s ± 0.2 s", "one swing: ± 0.2 s ÷ N = ± … s", "percentage: 0.2 ÷ … × 100% = …%". Below: a `numberLine` (x 100–700, y 320) for one swing, 1.7 s to 2.3 s, ticks every 0.1 s, with a dashed `segment` at the real 2.007 s. Above it an `interval` band (closed ends), the range for one swing, labelled "one swing: 2.01 ± 0.02 s". The slider changes N.

| N   | N swings take | one swing     | percentage |
| --- | ------------- | ------------- | ---------- |
| 1   | 2.0 s         | 2.0 ± 0.2 s   | 10%        |
| 2   | 4.0 s         | 2.0 ± 0.1 s   | 5%         |
| 5   | 10.0 s        | 2.01 ± 0.04 s | 2%         |
| 10  | 20.1 s        | 2.01 ± 0.02 s | 1.0%       |
| 20  | 40.1 s        | 2.01 ± 0.01 s | 0.5%       |

**Body:**

Your thumb adds about ± 0.2 s whether you time 1 swing or 20. Time N swings and divide by N, and the doubt is divided by N too.

The <b>percentage uncertainty</b> compares the doubt with the measurement: uncertainty ÷ value × 100%. One swing: 0.2 ÷ 2.0 = 10%. Ten swings: 0.2 ÷ 20.1 ≈ 1%.

**Callout (insight):** This is why you timed 10 swings in the first lesson. Measuring something bigger makes the same doubt a smaller part of it.

**Changes:** `− pencil readings` · `+ range for one swing` · `+ "Timing N swings" working` · `+ swings slider`

**Metrics:** best = 2.01 s · unc = ± 0.02 s · pct = 1.0% (live: N = 1 → 2.0 s · ± 0.2 s · 10%; N = 20 → 2.01 s · ± 0.01 s · 0.5%)

**Interaction:** `slider`: number of swings timed, 1 to 20, snapping to 1, 2, 5, 10, 20 (starts at 10). The band, the panel and the metrics update live.

### Step 7 · Keep the right digits · technique

**Title:** Round to match the uncertainty

**Scene:** The number line goes. A `panel` "15 swings in 30.1 s" with four lines, the last highlighted: "one swing: 30.1 ÷ 15 = 2.006666667 s", "uncertainty: 0.2 ÷ 15 = 0.013 s", "round it: ± 0.01 s (one figure)", "write: 2.01 ± 0.01 s". Beside it a crossed-out `card` "2.006666667 s" labelled "digits smaller than the doubt", and below it the final "2.01 ± 0.01 s" (tone `result`).

**Body:**

Asha times 15 swings: 30.1 s. Her calculator says one swing is 2.006666667 s. Should she write all of that?

No. Her uncertainty is 0.2 s ÷ 15 ≈ 0.013 s. Round it to one figure, ± 0.01 s, then round the value to the <b>same decimal place</b>: 2.01 ± 0.01 s. The other digits are smaller than the doubt, so they mean nothing.

**Callout (tip):** The uncertainty decides how many digits are worth keeping. This is why a result like 2.0066667 s looks careful but is not.

**Changes:** `− number line and range` · `+ rounding working` · `+ calculator digits, crossed out`

**Metrics:** best = 2.01 s · unc = ± 0.01 s · pct = 0.7%

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The friends' readings from step 3 (number line, dots and the 20.1 ± 0.2 s band) below a `panel` of rules.

**Body:**

- Every measurement is a range: write <b>value ± uncertainty</b>, like 7.4 ± 0.1 cm.
- One reading is good to about its instrument's smallest mark, its <b>least count</b>.
- Repeated readings: best value = the <b>mean</b>, uncertainty ≈ <b>half the spread</b>.
- <b>Random errors</b> average out. <b>Systematic errors</b> push every reading the same way: check the zero.
- Percentage uncertainty = uncertainty ÷ value × 100%. Keep only the digits the uncertainty allows.

**Callout (next):** Next: before you trust a formula, check that its units even make sense.

**Changes:** `− rounding working` · `+ recap card`

**Metrics:** best = 20.1 s · unc = ± 0.2 s · pct = 1.0%

## Recap

- A measurement is a range: value ± uncertainty.
- A single reading's uncertainty is about the least count (one smallest mark).
- From repeated readings: mean ± half the spread.
- Random errors scatter both ways and average out; systematic errors shift every reading the same way and don't.
- Percentage uncertainty = uncertainty ÷ value × 100%; round the value to the uncertainty's decimal place.

## Practice

1. A millimetre ruler measures a leaf as 6.3 cm. Write the length with its uncertainty, and give its range. — **Answer:** 6.3 ± 0.1 cm, from 6.2 cm to 6.4 cm — _Why:_ the least count of a millimetre ruler is 1 mm = 0.1 cm.
2. Five timings of a ball rolling down a slope: 4.2 s, 4.5 s, 4.4 s, 4.3 s, 4.6 s. Write the result. — **Answer:** 4.4 ± 0.2 s — _Why:_ mean = 22.0 ÷ 5 = 4.4 s; spread 4.2 s to 4.6 s is 0.4 s, half of it 0.2 s.
3. A desk is 50.0 ± 0.5 cm wide. What is the percentage uncertainty? — **Answer:** 1% — _Why:_ 0.5 ÷ 50.0 × 100% = 1%.
4. A thermometer always reads 1 °C too high. Is that a random or a systematic error, and will averaging many readings fix it? — **Answer:** systematic; no — _Why:_ every reading is pushed up by the same 1 °C, so the average is 1 °C too high too; subtract 1 °C from each reading instead.
5. Kabir times 20 swings of a pendulum: 36.0 s, with a thumb doubt of ± 0.2 s. Find one swing with its uncertainty, and the percentage uncertainty. — **Answer:** 1.80 ± 0.01 s, about 0.6% — _Why:_ 36.0 ÷ 20 = 1.80 s; 0.2 ÷ 20 = 0.01 s; 0.2 ÷ 36.0 × 100% = 0.56% ≈ 0.6%.

## Visuals needed

- `errorBar` (new, for kit `physics-2d`): a value with a ± range on a number line, with end caps and a label; can collapse to a point and stretch out. Until the kit exists: `interval` (band, closed ends).
- `pendulum` (as in `what-is-physics`): built from `segment`, `counter` and `arc`.
- `ruler` (cm-only and mm versions) with a pencil drawn as a `polygon`.
- `numberLine` + `dot`: readings, stacked when equal; a dashed `segment` for the true value.
- `card`: stopwatch readouts; calculator digits (crossed). `panel`: workings and recap. `table`: five friends' times.

## Next up

`dimensional-analysis`: you can now say how sure a measurement is; next you check whether a formula even makes sense, using only its units.
