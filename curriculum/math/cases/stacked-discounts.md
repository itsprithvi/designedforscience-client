---
id: stacked-discounts
module: cases
category: money
uses: [percentages, percentage-change]
title: 20% off, then 10% more: is it 30%?
summary: A shop takes 20% off, then 10% more at the till. Find out why that is not 30% off, and what it really is.
level: beginner
minutes: 6
requires: []
---

# 20% off, then 10% more: is it 30%?

## Why this matters

Shops love two discounts in a row: "20% off, plus an extra 10% at the till". Most people add them and expect 30% off. The real discount is smaller, and the reason is the most useful question about percentages: **a percentage of what?**

## Metrics (HUD)

| key   | label     | meaning                               |
| ----- | --------- | ------------------------------------- |
| price | You pay   | the price after the discounts so far  |
| saved | Saved     | how much money the discounts took off |
| pct   | Total off | the saving as a percentage of ₹2,000  |

## Storyboard

### Step 1 · Two discounts · problem

**Title:** 20% off, then 10% more

**Scene:** A big blue `counter` (style shoe, r 70) at left on a shelf line. A price tag (`polygon` tag shape with a hole, text "₹2,000") hangs beside it. Two sale stickers (`card`, accent): "20% off" and "extra 10% off at the till". At right, a big tag "you pay ₹ ?" and "total off = ? %" in the unknown tone.

**Body:**

A pair of trainers costs ₹2,000. The shop has a sale: <b>20% off</b>. Then, at the till, you get an <b>extra 10% off</b>.

20 + 10 = 30. So is it 30% off? Let's work out what you really pay.

**Changes:** `+ trainers` · `+ price tag ₹2,000` · `+ two sale stickers` · `+ "you pay ₹ ?"`

**Metrics:** price = ? · saved = ? · pct = ?

### Step 2 · First discount · explore

**Title:** Take off 20%

**Scene:** The trainers and tag shrink to the top left. A `bar` id `full` (x 100, y 210, w 600, h 60) labelled "₹2,000 = 100%", cut into 10 equal parts, each labelled "₹200". The last 2 parts are shaded (error tone) and labelled below "20% = ₹400 off". A tag at right: "₹1,600".

**Body:**

<b>Per cent</b> means "out of 100". So 20% means 20 out of every 100. Cut the price into 10 equal parts of ₹200: each part is 10% of the price.

20% is 2 parts, which is ₹400. Take them off and the price is <b>₹1,600</b>.

**Changes:** `~ trainers move up` · `+ bar of ₹2,000 in 10 parts` · `~ 2 parts shaded: −₹400`

**Metrics:** price = ₹1,600 · saved = ₹400 · pct = 20%

### Step 3 · Second discount · predict

**Title:** Now 10% off ₹1,600

**Scene:** The ₹2,000 bar fades to the top (y 150). A second `bar` id `sale` below it (y 290), only 480 units long, labelled "₹1,600 = 100%", in 10 equal parts with "?" in each part. After the reveal: each part reads "₹160", the last part is shaded, and the text under it reads "10% = ₹160 off".

**Body:**

At the till, the extra 10% comes off. What do you pay now?

**After the reveal:**

10% of ₹1,600 is ₹1,600 ÷ 10 = ₹160. So you pay ₹1,600 − ₹160 = <b>₹1,440</b>.

The second 10% was taken from a <b>smaller</b> price. So it saved only ₹160, not ₹200.

**Callout (warn):** Every percentage is a percentage of something. The 20% was of ₹2,000. The extra 10% was of ₹1,600, the price at the till.

**Changes:** `~ ₹2,000 bar fades` · `+ ₹1,600 bar in 10 parts` · `~ (after the reveal) one part of ₹160 shaded`

**Metrics:** price = ? · saved = ? · pct = ? (after the reveal: price = ₹1,440 · saved = ₹560 · pct = ?)

**Interaction:** `predict`: "You pay…" Choices: **₹1,440** (correct) · ₹1,400 — hint: "That takes 10% of ₹2,000. But the till only sees the sale price, ₹1,600." · ₹1,500 — hint: "10% of ₹1,600 is ₹1,600 ÷ 10. Is that ₹100?"

### Step 4 · The real discount · derive

**Title:** ₹560 off ₹2,000 is 28%

**Scene:** One `bar` (x 60, y 150, w 680) of the full ₹2,000 split into three unequal parts in the ratio 1440 : 400 : 160, labelled "you pay ₹1,440", "₹400", "₹160"; the last two shaded. Below the bar: "28% off". A `panel` below: "saved = 400 + 160 = ₹560", "$560 \div 2000 = 0.28 = 28\%$", "$0.8 \times 0.9 = 0.72$", "you pay 72%, so 28% off".

**Body:**

In all, you saved ₹400 + ₹160 = ₹560. As a part of the first price, that is $560 \div 2000 = 0.28$, which is <b>28%</b>.

There is a quicker way. 20% off leaves 80%, so multiply by 0.8. 10% off leaves 90%, so multiply by 0.9. Together, $0.8 \times 0.9 = 0.72$. You pay 72% of the price, so the discount is 28%.

**Callout (concept):** Discounts one after another multiply. They do not add.

**Changes:** `− the two bars` · `+ one bar split into ₹1,440, ₹400 and ₹160` · `+ panel`

**Metrics:** price = ₹1,440 · saved = ₹560 · pct = 28%

### Step 5 · Any two sales · explore

**Title:** Make your own sale

**Scene:** Three bars stacked, all at the same scale (₹2,000 = 600 units): "start ₹2,000", "after the first discount", "after the second discount", each with its price at the right end. Below: "added together: a% + b%" and "real discount: …%".

**Body:**

Move the two sliders to make your own sale. Watch the final price, and compare the real discount with the two percentages added together.

Try 50% off and then another 50% off. Is it free?

**Callout (insight):** 50% off, then 50% off, leaves $0.5 \times 0.5 = 0.25$ of the price. That is 75% off, not 100%.

**Changes:** `− panel` · `+ three bars that follow the sliders`

**Metrics:** price, saved and pct follow the sliders (start: ₹1,440 · ₹560 · 28%).

**Interaction:** `slider` "first discount" 0–50%, step 5, starts at 20; `slider` "second discount" 0–50%, step 5, starts at 10. The bars, the prices and both percentages update.

### Step 6 · Order · explore

**Title:** Does the order matter?

**Scene:** The same three bars, for the chosen order. Text at the bottom: the multiplication and the final price.

**Body:**

What if the shop took 10% off first, and then 20%? Switch between the choices and compare.

10% off ₹2,000 leaves ₹1,800. Then 20% of ₹1,800 is ₹360, which leaves ₹1,440 again. Multiplying works in any order: $0.9 \times 0.8 = 0.72$. Only a single 30% cut gets you to ₹1,400.

**Callout (tip):** It works the same in dollars. A \$50 jacket at 20% off and then 10% off costs \$50 × 0.72 = \$36.

**Changes:** `~ bars follow the chosen order`

**Metrics:** "20% then 10%": ₹1,440 · ₹560 · 28%. "10% then 20%": ₹1,440 · ₹560 · 28%. "30% at once": ₹1,400 · ₹600 · 30%.

**Interaction:** `toggle` "20% then 10%" / "10% then 20%" / "30% at once".

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The trainers with a crossed-out tag "₹2,000" and a new tag "₹1,440". Text: "$0.8 \times 0.9 = 0.72$ → 28% off".

**Body:**

<ul class="takeaways"><li>A percentage is always a percentage of something. A second discount is taken from the lower price.</li><li>20% off, then 10% off, is 28% off, not 30%: $0.8 \times 0.9 = 0.72$.</li><li>Discounts in a row multiply, and the order does not matter.</li></ul>

<b>Maths used:</b> percentages (what "per cent" means) and percentage change (multipliers like 0.8).

**Changes:** `− bars` · `+ trainers with old and new price tags`

**Metrics:** price = ₹1,440 · saved = ₹560 · pct = 28%

## Visuals needed

- `polygon` price tag: a five-sided tag shape with a small `circle` hole and centred `text`. Built in the case file.
- `counter` style shoe, large (r 70), as the trainers.
- `bar` with unequal `widths` to show ₹1,440, ₹400 and ₹160 as parts of ₹2,000.
