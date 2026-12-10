---
id: percentage-change
module: 02-fractions-ratios-percentages
title: Discounts, profit & loss, % increase/decrease
summary: A price drops 25% and then rises 25%. Why isn't it back where it started? The answer is always "a percentage of what?"
level: beginner
minutes: 10
requires: [percentages]
curricula: [CBSE 7–8, ICSE 7–8, IGCSE, IB MYP 2–3, Common Core 7.RP.3]
---

# Discounts, profit & loss, % increase/decrease

## Why this matters

A ₹800 jacket is 25% off. Later the shop raises the sale price by 25%. Is it back to ₹800? Most people say yes. It isn't. Sales, salaries, prices and news all use percentage change. This lesson shows the one question that avoids every trap: **a percentage of what?**

## Goals

1. Increase or decrease an amount by a percentage (ticks at step 2)
2. Use a multiplier: 25% off means × 0.75 (ticks at step 3)
3. Find a percentage change, always using the original as the base (ticks at step 5)
4. Work profit and loss percentages, and reverse a percentage change (ticks at step 9)

## Misconceptions this lesson fixes

- **"−25% then +25% gets you back to the start"** → the second 25% is of a smaller amount (step 4).
- **"A change of \$10 is the same percentage up or down"** → \$40 → \$50 is +25%, but \$50 → \$40 is −20%, because the base differs (step 5).
- **Reverse percentages: "after 20% off it costs ₹480, so the original was ₹480 + 20% of ₹480 = ₹576"** → ₹480 is 80% of the original, so the original is ₹600 (steps 8–9).

## Metrics (HUD)

| key        | label      | meaning                             |
| ---------- | ---------- | ----------------------------------- |
| original   | Original   | the starting amount (the 100%)      |
| change     | Change     | how much it went up or down         |
| newValue   | New        | the amount after the change         |
| multiplier | Multiplier | what the original was multiplied by |

## Storyboard

### Step 1 · The question · problem

**Title:** Down 25%, up 25%: back to the start?

**Scene:** A jacket with a price tag "₹800". Two arrows below: "−25%" then "+25%", ending at a tag "₹ ?". A `toggle` switches the currency to "\$80" (same percentages).

**Body:**

A jacket costs ₹800. In a sale, its price drops by 25%. After the sale, the shop raises the new price by 25%.

Is the jacket back to ₹800? Keep your guess; we will test it.

**Changes:** `+ jacket ₹800` · `+ two change arrows` · `+ question`

**Metrics:** original = 800 · change = ? · newValue = ? · multiplier = ?

**Interaction:** `toggle` ₹800 / \$80; the jacket numbers in steps 1–4 scale with it (₹600 ↔ \$60, ₹750 ↔ \$75).

### Step 2 · A discount · explore

**Title:** 25% off ₹800

**Scene:** `bar` id `price` labelled "100% = ₹800", cut into 4 equal parts of ₹200 (each "25%"). One part is cut off and slides away, tagged "discount ₹200". Remaining 3 parts tagged "sale price ₹600".

**Body:**

A <b>discount</b> is an amount taken off a price. 25% of ₹800 is $800 \div 4 = 200$, so the discount is ₹200.

The <b>sale price</b> is $800 - 200 =$ <b>₹600</b>.

**Changes:** `+ bar of ₹800` · `~ 25% part removed`

**Metrics:** original = 800 · change = −200 · newValue = 600 · multiplier = ?

### Step 3 · One step · derive

**Title:** The multiplier

**Scene:** The 3 remaining parts are labelled "75%". `panel`: "100% − 25% = 75%", "new price = 75% of 800 = 0.75 × 800 = 600". Second line pair: "increase by 25%: 100% + 25% = 125% → × 1.25".

**Body:**

What's left after taking 25% away? <b>75%</b> of the original. So you can find the sale price in one step: $0.75 \times 800 = 600$. The number 0.75 is called the <b>multiplier</b>.

An increase works the same way. Increasing by 25% leaves 100% and adds 25%: you get 125% of the original, so the multiplier is 1.25.

**Callout (concept):** Decrease by $p\%$: multiply by $(100 - p)\%$. Increase by $p\%$: multiply by $(100 + p)\%$.

**Changes:** `~ remaining parts labelled 75%` · `+ panel`

**Metrics:** original = 800 · change = −200 · newValue = 600 · multiplier = 0.75

### Step 4 · Back up · predict

**Title:** Raise ₹600 by 25%

**Scene:** A new `bar` labelled "100% = ₹600" (shorter than the ₹800 bar, which stays faded above for comparison). Its 4 equal parts each ₹150. One more part of ₹150 is added on the end. Labels hidden until reveal.

**Body:**

Now the shop raises the sale price, ₹600, by 25%. What is the new price?

**Callout (warn):** Every percentage is a percentage **of something**. The 25% off was of ₹800; the 25% rise was of ₹600. Different bases give different amounts.

**Changes:** `~ new bar of ₹600 under the faded ₹800 bar`

**Metrics:** original = 600 · change = ? · newValue = ? · multiplier = 1.25

**Interaction:** `predict`: "₹600 + 25% = ?" Choices: **₹750** (correct) · ₹800 — hint: "25% of what? This time the 25% is of ₹600, not ₹800." · ₹775 — hint: "25% of 600 is 600 ÷ 4. Work that out first." Reveal: the extra part is ₹150; total ₹750, still short of the faded ₹800 bar by ₹50.

### Step 5 · Percentage change · technique

**Title:** Same change, different percentages

**Scene:** Two `bar`s: "\$40 → \$50" (bar of \$40 plus an extra \$10 piece) and "\$50 → \$40" (bar of \$50 with a \$10 piece removed). `panel`: "change ÷ original × 100%", "$\frac{10}{40} \times 100\% = 25\%$ increase", "$\frac{10}{50} \times 100\% = 20\%$ decrease".

**Body:**

To find a percentage change, compare the change with the <b>original</b> amount: change ÷ original × 100%.

A price goes from \$40 to \$50: the change is \$10, and $\frac{10}{40} = 25\%$. A price goes from \$50 to \$40: still a \$10 change, but $\frac{10}{50} = 20\%$. <b>The base is always the amount you started from.</b>

**Callout (concept):** Percentage change = $\frac{\text{change}}{\text{original}} \times 100\%$.

**Changes:** `− jacket bars` · `+ two dollar bars` · `~ panel`

**Metrics:** original = 40 · change = +10 · newValue = 50 · multiplier = 1.25

### Step 6 · Profit and loss · explore

**Title:** A shopkeeper's profit

**Scene:** Two price tags on a cricket bat: "cost price ₹400" and "selling price ₹500". `bar` of ₹400 (100%) with an extra ₹100 piece labelled "profit". `panel`: "profit = 500 − 400 = ₹100", "profit % = $\frac{100}{400} \times 100\% = 25\%$".

**Body:**

A shopkeeper buys a cricket bat for ₹400. That is the <b>cost price</b> (CP). She sells it for ₹500, the <b>selling price</b> (SP). Her <b>profit</b> is the extra: ₹100.

Profit percentage uses the cost price as the base, because that is the original: $\frac{100}{400} = 25\%$. If she had sold it for less than ₹400, the difference would be a <b>loss</b>, found the same way.

**Callout (tip):** Profit % and loss % are percentage changes from the cost price.

**Changes:** `− dollar bars` · `+ cricket bat with CP and SP` · `~ panel`

**Metrics:** original = 400 · change = +100 · newValue = 500 · multiplier = 1.25

### Step 7 · Going backwards · explore

**Title:** After 20% off it costs ₹480. What was the original?

**Scene:** Tag "sale price ₹480 (20% off)". A `bar` labelled "original = ?" with one fifth marked "20% off" and four fifths shaded. A faded wrong card: "480 + 20% of 480 = 576?".

**Body:**

Now the reverse. A pair of shoes is 20% off and costs ₹480. What was the original price?

A common answer is to add 20% of ₹480: $480 + 96 = 576$. But the 20% was taken off the <b>original</b> price, not off ₹480. Which part of the bar is ₹480?

**Changes:** `− bat` · `+ shoes ₹480` · `+ bar with unknown original` · `+ wrong card`

**Metrics:** original = ? · change = ? · newValue = 480 · multiplier = 0.8

### Step 8 · Reverse · predict

**Title:** Which is the original price?

**Scene:** The bar: 5 equal parts each "20%", 4 shaded and bracketed "80% = ₹480". Part values hidden until reveal.

**Body:**

After taking 20% off, 80% of the original is left, and that is ₹480. Choose the original price.

**Callout (warn):** In a reverse percentage, the amount you know is **not** 100%. Find what percentage it is first (here 80%), then work back to 100%.

**Changes:** `~ bar split into five 20% parts, 4 bracketed as ₹480`

**Metrics:** original = ? · change = ? · newValue = 480 · multiplier = 0.8

**Interaction:** `predict`: "Original price = ?" Choices: **₹600** (correct) · ₹576 — hint: "That adds 20% of ₹480. But ₹480 is not the 100%. Check: 20% off ₹576 is ₹460.80, not ₹480." · ₹500 — hint: "4 parts are ₹480, so 1 part is ₹120. How much are 5 parts?" Reveal: each part fills with ₹120; 5 parts = ₹600.

### Step 9 · Use the multiplier · derive

**Title:** Undo the multiplier by dividing

**Scene:** `panel`: "original × 0.8 = 480", "original = 480 ÷ 0.8 = 600", "check: 0.8 × 600 = 480 ✓". Second example card: "price with 10% tax: \$66", "original × 1.1 = 66 → 66 ÷ 1.1 = \$60". A `machine`: input "original" → "× 0.8" → output 480, then the arrow reverses: 480 → "÷ 0.8" → 600.

**Body:**

The sale price came from original × 0.8. To go back, <b>divide by the multiplier</b>: $480 \div 0.8 = 600$. Check: 20% of 600 is 120, and $600 - 120 = 480$. ✓

It works for increases too. A price including 10% tax is \$66. The original × 1.1 = 66, so the original is $66 \div 1.1 =$ \$60.

**Callout (concept):** Original = new amount ÷ multiplier.

**Changes:** `+ machine forward and backward` · `~ panel`

**Metrics:** original = 600 · change = −120 · newValue = 480 · multiplier = 0.8

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The faded ₹800 bar above the ₹600 and ₹750 bars from steps 2–4, and the `machine` "× multiplier / ÷ multiplier".

**Body:**

- Always ask: a percentage <b>of what</b>?
- Decrease by $p\%$: × $(100 - p)\%$. Increase by $p\%$: × $(100 + p)\%$.
- Percentage change = change ÷ original × 100%.
- Profit % and loss % use the cost price as the base.
- Reverse: original = new amount ÷ multiplier.
- −25% then +25% does not return to the start.

**Callout (next):** Later: money in a bank that grows by a percentage every year.

**Metrics:** original = 800 · change = −50 · newValue = 750 · multiplier = 0.9375

## Recap

- New = original × multiplier.
- % change = $\frac{\text{change}}{\text{original}} \times 100\%$.
- Profit/loss % = $\frac{\text{profit or loss}}{\text{CP}} \times 100\%$.
- Original = new ÷ multiplier.

## Practice

1. Increase ₹250 by 20%. — **Answer:** ₹300 — _Why:_ $250 \times 1.2 = 300$.
2. Decrease \$90 by 30%. — **Answer:** \$63 — _Why:_ $90 \times 0.7 = 63$.
3. A price rises from ₹60 to ₹75. What is the percentage increase? — **Answer:** 25% — _Why:_ change 15; $\frac{15}{60} = \frac{1}{4} = 25\%$.
4. A shopkeeper buys a phone for ₹1,200 and sells it for ₹1,050. What is the loss percentage? — **Answer:** 12.5% — _Why:_ loss ₹150; $\frac{150}{1200} = \frac{1}{8} = 12.5\%$.
5. After a 15% increase, a ticket costs \$46. What was the price before? — **Answer:** \$40 — _Why:_ $46 \div 1.15 = 40$; check $40 \times 1.15 = 46$.

## Visuals needed

- `bar`: a price bar split into equal % parts; parts that slide off (decrease) or attach (increase); faded comparison bar above; bracket with "80% = ₹480"; part values that fill in on reveal.
- `machine`: input → "× 0.8" → output, with the arrow able to reverse to "÷ 0.8".
- Price tags and product icons (jacket, cricket bat, shoes): `text` tag style with a small icon.
- Currency `toggle` (₹ / \$) scaling the jacket example by 10.
- `panel`: standard.

## Next up

`simple-and-compound-interest`: interest is a percentage increase on money; repeating it year after year means using the multiplier again and again.
