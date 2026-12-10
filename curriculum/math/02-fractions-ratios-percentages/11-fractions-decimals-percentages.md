---
id: fractions-decimals-percentages
module: 02-fractions-ratios-percentages
title: Converting fractions, decimals, percentages
summary: Three ways to write the same amount, all on one 10 × 10 grid.
level: beginner
minutes: 9
requires: [decimals-and-place-value, equivalent-fractions]
curricula: [CBSE 6–7, ICSE 6–7, IGCSE, IB MYP 1–2, Common Core 6.RP.3c, 7.NS.2d]
---

# Converting fractions, decimals, percentages

## Why this matters

Amit scored $\frac{3}{4}$ on a test, Bela scored 0.7, and Chen scored 72%. Who did best? The three scores are written in three different "languages". This lesson shows they are three names for amounts of one whole, and how to translate between them.

## Goals

1. Percent means "out of 100" (ticks at step 2)
2. Fraction → decimal → percent using hundredths (ticks at step 4)
3. Percent → fraction in simplest form (ticks at step 6)
4. Handle fractions that don't fit into 100, including recurring decimals (ticks at step 8)

## Misconceptions this lesson fixes

- **"0.7 = 7%"** → 0.7 is 7 tenths = 70 hundredths = 70%; 7% is 0.07 (step 5).
- **"Every fraction becomes a short decimal"** → $\frac{1}{3}$ shares 100 squares with 1 left over every time, so the 3s never stop (step 8).

## Metrics (HUD)

| key  | label    | meaning                  |
| ---- | -------- | ------------------------ |
| frac | Fraction | the amount as a fraction |
| dec  | Decimal  | the amount as a decimal  |
| pct  | Percent  | the amount as a percent  |

## Storyboard

### Step 1 · The question · problem

**Title:** Three scores, three languages

**Scene:** Three score cards in a row: "Amit: $\frac{3}{4}$", "Bela: 0.7", "Chen: 72%". `text` id `q`: "Who did best? ?" (tone unknown).

**Body:**

Three friends took the same test. Amit's score is $\frac{3}{4}$ of the marks. Bela's is 0.7. Chen's is 72%.

They can't compare, because each score is written differently. To compare, we need to write them all the same way.

**Changes:** `+ three score cards` · `+ question`

**Metrics:** frac = ? · dec = ? · pct = ?

### Step 2 · Out of 100 · explore

**Title:** One whole, 100 squares

**Scene:** Cards move up. A `grid` id `g` 10 × 10 labelled "1 whole = 100 squares". One square highlights, labelled "$\frac{1}{100}$ = 0.01 = 1%".

**Body:**

Take one whole and cut it into 100 equal squares. One square is $\frac{1}{100}$, which as a decimal is 0.01.

There is a third name for it: <b>1 percent</b>, written 1%. "Per cent" means "out of 100". So a <b>percentage</b> is a number of hundredths.

**Callout (concept):** $1\% = \frac{1}{100} = 0.01$. And $100\% = \frac{100}{100} = 1$ whole.

**Changes:** `+ 10 × 10 grid` · `+ one square highlighted`

**Metrics:** frac = 1/100 · dec = 0.01 · pct = 1%

### Step 3 · Three quarters · explore

**Title:** Shade three quarters

**Scene:** Bold lines split `g` into 4 equal 5 × 5 quadrants of 25 squares each. 3 quadrants shaded. Counter beside: "75 squares".

**Body:**

Amit's score is $\frac{3}{4}$. Cut the grid into 4 equal parts. Each part is $100 \div 4 = 25$ squares, so 3 parts are 75 squares.

So $\frac{3}{4}$ of the grid is 75 of the 100 squares.

**Changes:** `~ grid split into quarters` · `+ 75 squares shaded`

**Metrics:** frac = 3/4 · dec = ? · pct = ?

### Step 4 · Translate · derive

**Title:** Why $\frac{3}{4}$ = 0.75 = 75%

**Scene:** `panel` id `calc`: "$\frac{3}{4} = \frac{3 \times 25}{4 \times 25} = \frac{75}{100}$", "75 hundredths = 0.75", "75 hundredths = 75%". A `placeChart` (ones | tenths | hundredths) shows 0 . 7 5.

**Body:**

Equivalent fractions do the translating. Multiply top and bottom by 25 to get hundredths: $\frac{3}{4} = \frac{75}{100}$.

75 hundredths is written <b>0.75</b> as a decimal, and <b>75%</b> as a percentage. Three names, one amount. Every conversion goes through hundredths.

**Callout (concept):** Fraction → hundredths → decimal (0.75) and percent (75%). Decimal → percent: count the hundredths, which is the same as × 100.

**Changes:** `+ panel` · `+ place chart 0.75`

**Metrics:** frac = 3/4 · dec = 0.75 · pct = 75%

### Step 5 · Bela's score · predict

**Title:** What percent is 0.7?

**Scene:** A second `grid` id `g2` beside `g`, unshaded. `placeChart` shows "0 . 7". Label "Bela: 0.7 = ?%".

**Body:**

Bela scored 0.7. Write it as a percentage. Think about what the 7 is worth.

**Callout (warn):** 0.7 is 7 tenths = 70 hundredths = 70%. It is not 7%. 7% is 0.07.

**Changes:** `+ second grid` · `~ place chart 0.7`

**Metrics:** frac = ? · dec = 0.7 · pct = ?

**Interaction:** `predict`: "0.7 = ?" Choices: **70%** (correct) · 7% — hint: "The 7 is in the tenths place. One tenth is 10 squares, so 7 tenths is how many squares?" · 0.7% — hint: "0.7% would be less than one square. 0.7 is most of the grid." Reveal: 7 full columns of `g2` shade (70 squares).

### Step 6 · Back again · technique

**Title:** Percent to fraction, and the answer

**Scene:** A third `grid` id `g3`: 72 squares shaded (7 columns + 2). `panel`: "72% = $\frac{72}{100}$", "HCF of 72 and 100 is 4", "$\frac{72}{100} = \frac{18}{25}$". Score cards update: "Amit 75%", "Chen 72%", "Bela 70%", with Amit's card highlighted.

**Body:**

Chen scored 72%, which is $\frac{72}{100}$. To simplify, divide top and bottom by the HCF, 4: $\frac{18}{25}$. As a decimal it is 0.72.

Now all three are in hundredths: 75%, 72%, 70%. <b>Amit did best</b>, then Chen, then Bela.

**Changes:** `+ third grid 72%` · `~ panel` · `~ score cards in percent`

**Metrics:** frac = 18/25 · dec = 0.72 · pct = 72%

### Step 7 · Not out of 100 · explore

**Title:** Three eighths: go to thousandths

**Scene:** Grids shrink to the corner. `panel`: "8 doesn't go into 100 exactly", "8 goes into 1000: $1000 \div 8 = 125$", "$\frac{3}{8} = \frac{3 \times 125}{8 \times 125} = \frac{375}{1000} = 0.375$", "0.375 = 37.5 hundredths = 37.5%". A 10 × 10 `grid` shows 37 full squares and half of the 38th shaded.

**Body:**

$\frac{3}{8}$ is harder: 8 does not divide 100 exactly. But 8 does divide 1000: $1000 \div 8 = 125$. So $\frac{3}{8} = \frac{375}{1000} = 0.375$.

In hundredths that is 37.5, so $\frac{3}{8} = 37.5\%$: 37 and a half squares of the grid. Percentages can have decimals too.

**Changes:** `+ 3/8 example with thousandths` · `+ grid with 37.5 squares`

**Metrics:** frac = 3/8 · dec = 0.375 · pct = 37.5%

### Step 8 · Never ending · explore

**Title:** One third goes on forever

**Scene:** 100 squares share out into 3 `group` rings: 33 each, 1 square left (highlighted). The leftover square splits into 10 tiny strips: 3 each, 1 left. Again: 3 each, 1 left. `panel`: "0.3", "0.33", "0.333…", "$\frac{1}{3} = 0.\dot{3} = 33.\dot{3}\%$".

**Body:**

Try $\frac{1}{3}$: share 100 squares among 3. Each gets 33, with 1 square left. Cut that square into 10 strips: each gets 3 more, with 1 strip left. It happens <b>every time</b>.

So $\frac{1}{3} = 0.333…$, with 3s that never stop. This is a <b>recurring decimal</b>, written $0.\dot{3}$ (a dot over the repeating digit). As a percentage, $\frac{1}{3} \approx 33.3\%$ (≈ means "about").

**Callout (insight):** Write the fraction in simplest form first. If its denominator does not divide any of 10, 100, 1000… exactly, the decimal never ends; it repeats.

**Changes:** `+ sharing animation for 1/3` · `~ panel`

**Metrics:** frac = 1/3 · dec = 0.333… · pct = 33.3…%

### Step 9 · Useful ones · insight

**Title:** A table worth knowing

**Scene:** `table` id `common` with columns Fraction | Decimal | Percent and rows: $\frac{1}{2}$ | 0.5 | 50%; $\frac{1}{4}$ | 0.25 | 25%; $\frac{3}{4}$ | 0.75 | 75%; $\frac{1}{5}$ | 0.2 | 20%; $\frac{1}{10}$ | 0.1 | 10%; $\frac{1}{3}$ | $0.\dot{3}$ | 33.3…%. Tapping a row shades a small 10 × 10 grid beside the table.

**Body:**

Some conversions come up all the time. You don't need to memorise them: each one can be rebuilt on the grid in a few seconds.

But after a little practice you will start to recognise them, and that makes estimating with money and data much faster.

**Changes:** `+ common conversions table` · `+ mini grid`

**Metrics:** frac = 1/2 · dec = 0.5 · pct = 50%

**Interaction:** `tap` a row: the mini grid shades that many squares and the metrics show the row's values.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The three score cards in percent with Amit highlighted, and the 75-square grid labelled "$\frac{3}{4}$ = 0.75 = 75%".

**Body:**

- Percent means "out of 100": $1\% = \frac{1}{100} = 0.01$.
- Fraction → decimal/percent: rename to hundredths (or thousandths).
- Decimal → percent: count hundredths (× 100). 0.7 = 70%, 0.07 = 7%.
- Percent → fraction: write over 100, then simplify.
- Some fractions, like $\frac{1}{3}$, give recurring decimals.

**Callout (next):** Next: finding a percentage of an amount, like 15% of ₹600.

**Metrics:** frac = 3/4 · dec = 0.75 · pct = 75%

## Recap

- One whole = 100% = 1.
- $\frac{a}{b}$ → make the denominator 100 (or 1000) → decimal and percent.
- Percent → fraction: over 100, then simplify with the HCF.
- Recurring decimals: digits that repeat forever, shown with a dot.

## Practice

1. Write 0.45 as a percentage and as a fraction in simplest form. — **Answer:** 45%, $\frac{9}{20}$ — _Why:_ 45 hundredths; HCF of 45 and 100 is 5.
2. Write $\frac{3}{5}$ as a decimal and a percentage. — **Answer:** 0.6, 60% — _Why:_ $\frac{3 \times 20}{5 \times 20} = \frac{60}{100}$.
3. Write 8% as a decimal and as a fraction in simplest form. — **Answer:** 0.08, $\frac{2}{25}$ — _Why:_ 8 hundredths; $\frac{8 \div 4}{100 \div 4}$.
4. Write $\frac{7}{8}$ as a decimal and a percentage. — **Answer:** 0.875, 87.5% — _Why:_ $\frac{7 \times 125}{8 \times 125} = \frac{875}{1000}$.
5. Put in order, smallest first: $\frac{2}{3}$, 0.6, 65%. — **Answer:** 0.6, 65%, $\frac{2}{3}$ — _Why:_ as percents: 60%, 65%, 66.6…%.

## Visuals needed

- `grid`: 10 × 10 with shading by count (including half a square for 37.5%); bold dividing lines into equal blocks; sharing animation into rings with a leftover square that subdivides into 10 strips.
- `placeChart`: ones to thousandths.
- `table`: tappable rows linked to a mini grid.
- `panel`: KaTeX including recurring-dot notation $0.\dot{3}$.
- Score cards: `text` with card outline.

## Next up

`percentages`: now that you can read a percent as hundredths, you will find percentages of amounts on the 10 × 10 grid.
