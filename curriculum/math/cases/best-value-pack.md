---
id: best-value-pack
module: cases
category: money
uses: [proportion-and-unitary-method, rates-and-speed, decimal-operations]
title: Is the big pack really cheaper?
summary: 500 g of rice for ₹45, or 1.2 kg for ₹99? Compare the price of the same amount, and see when bigger is not better.
level: beginner
minutes: 6
requires: []
---

# Is the big pack really cheaper?

## Why this matters

Shops sell the same thing in different sizes at different prices. The smaller price tag is not always the better deal, and the bigger pack is not always cheaper either. One idea settles it every time: compare the price of the **same amount**.

## Metrics (HUD)

| key    | label       | meaning                            |
| ------ | ----------- | ---------------------------------- |
| small  | 500 g pack  | price of 100 g from the small pack |
| big    | 1.2 kg pack | price of 100 g from the big pack   |
| better | Better buy  | which pack costs less per 100 g    |

## Storyboard

### Step 1 · Two packs · problem

**Title:** Which pack is the better buy?

**Scene:** Two rice sacks (`polygon` sack shapes, tied at the top) standing on a shelf (`segment`). The small sack (x 200) reads "rice 500 g" with a price tag "₹45". The big sack (x 560) reads "rice 1.2 kg" with a price tag "₹99". Between them: "₹ per 100 g = ?" in the unknown tone.

**Body:**

In a shop, a 500 g pack of rice costs ₹45. A 1.2 kg pack of the same rice costs ₹99.

The small pack costs less money, but it also holds less rice. Which pack gives you rice at a lower price?

**Changes:** `+ shelf` · `+ small sack with tag ₹45` · `+ big sack with tag ₹99` · `+ "₹ per 100 g = ?"`

**Metrics:** small = ? · big = ? · better = ?

### Step 2 · Your guess · predict

**Title:** Make a guess

**Scene:** Same sacks. After the reveal a green tick appears over the big sack.

**Body:**

Before you calculate, make a guess.

**After the reveal:**

The big pack is the better buy here. But how much better? And how could you be sure? To compare fairly, find the price of the <b>same amount</b> of rice from each pack.

**Changes:** `+ (after the reveal) tick over the big sack`

**Metrics:** small = ? · big = ? · better = ? (after the reveal: better = 1.2 kg pack)

**Interaction:** `predict`: "Which pack is the better buy?" Choices: **The 1.2 kg pack** (correct) · The 500 g pack — hint: "₹45 is less money, but for less than half the rice. Compare the same amount of rice." · They cost the same — hint: "1.2 kg is 2.4 times 500 g. Is ₹99 exactly 2.4 times ₹45?"

### Step 3 · Same units · derive

**Title:** Cut both into 100 g scoops

**Scene:** Under the small sack, 5 scoops (`counter` style cup, given tone) in a row, labelled "5 scoops". Under the big sack, 12 scoops in two rows of 6, labelled "12 scoops". The big sack's label changes to "1,200 g".

**Body:**

The packs use different units: grams (g) and kilograms (kg). 1 kg = 1,000 g, so 1.2 kg = <b>1,200 g</b>.

Now split both packs into scoops of 100 g. The small pack fills 500 ÷ 100 = 5 scoops. The big pack fills 1,200 ÷ 100 = 12 scoops.

**Callout (warn):** Compare in the same unit. 1.2 kg is 1,200 g, not 12 g or 120 g. Mixing kg and g is the most common slip.

**Changes:** `~ "1.2 kg" → "1,200 g"` · `+ 5 scoops` · `+ 12 scoops`

**Metrics:** small = ? · big = ? · better = 1.2 kg pack

### Step 4 · Price per scoop · derive

**Title:** The price of 100 g

**Scene:** Each scoop now shows its price under the row: "₹45 ÷ 5 = ₹9.00 per 100 g" (small) and "₹99 ÷ 12 = ₹8.25 per 100 g" (big, result tone).

**Body:**

Share each price equally between its scoops. Small pack: ₹45 ÷ 5 = <b>₹9.00</b> for 100 g. Big pack: ₹99 ÷ 12 = <b>₹8.25</b> for 100 g.

This is called the <b>unit price</b>: the price of one fixed amount, here 100 g. It is a rate, like a speed. Speed is kilometres per hour; unit price is rupees per 100 g.

**Callout (concept):** Unit price = price ÷ number of units. The lower unit price is the better buy.

**Changes:** `+ unit price under each row`

**Metrics:** small = ₹9.00 · big = ₹8.25 · better = 1.2 kg pack

### Step 5 · Change the price · explore

**Title:** When does the big pack stop winning?

**Scene:** A bar `chart` at left (x 110, y 100, w 360, h 240), "₹ per 100 g": one bar for each pack, with its price on top. The cheaper bar is green, the dearer one red. The big sack with its tag at right, and a line of text saying which pack wins.

**Body:**

Suppose the shop changes the price of the big pack. Move the slider. At what price does the big pack stop being the better buy?

12 scoops at the small pack's ₹9 each cost 12 × ₹9 = ₹108. So at ₹108 the packs are equal. Above ₹108, the small pack wins.

**Changes:** `− scoops` · `+ chart of the two unit prices` · `~ big tag follows the slider`

**Metrics:** small = ₹9.00 · big and better follow the slider (start: ₹8.25 · 1.2 kg pack)

**Interaction:** `slider` "big pack price (₹)" 80–120, step 1, starts at 99. The big bar, its label, the tag and the winner update. At 108: "same price per 100 g".

### Step 6 · Not always · insight

**Title:** Bigger is not always cheaper

**Scene:** Two juice bottles (`polygon`): "1 L" with tag "\$2.40" and "1.5 L" with tag "\$3.75". Under them: "\$2.40 ÷ 10 = \$0.24 per 100 mL" and "\$3.75 ÷ 15 = \$0.25 per 100 mL" (error tone), and a tick over the small bottle.

**Body:**

In another shop, 1 litre of juice costs \$2.40 and a 1.5 litre bottle costs \$3.75. A litre (L) is 1,000 millilitres (mL), so the bottles hold 10 and 15 lots of 100 mL.

\$2.40 ÷ 10 = \$0.24 per 100 mL. \$3.75 ÷ 15 = \$0.25 per 100 mL. Here the <b>smaller</b> bottle is the better buy. A bigger pack also saves money only if you use it all before it goes off.

**Callout (tip):** Many shelf labels print the unit price in small type, like "₹8.25 / 100 g". Check that the labels you compare use the same unit.

**Changes:** `− rice and chart` · `+ two juice bottles with tags` · `+ unit prices`

**Metrics:** small = ₹9.00 · big = ₹8.25 · better = 1.2 kg pack

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The two rice sacks with "₹9.00 / 100 g" and "₹8.25 / 100 g" under them, and a tick over the big sack.

**Body:**

<ul class="takeaways"><li>To compare packs, find the price of the same amount: the unit price.</li><li>Change everything to the same unit first: 1.2 kg = 1,200 g.</li><li>Unit price = price ÷ number of units. Lower is better: ₹8.25 beats ₹9.00 per 100 g.</li><li>Bigger is not always cheaper. Check every time.</li></ul>

<b>Maths used:</b> proportion and the unitary method (the price of one unit), rates (rupees per 100 g, like km per hour) and decimal division (₹99 ÷ 12 = ₹8.25).

**Changes:** `− juice` · `+ both sacks with unit prices`

**Metrics:** small = ₹9.00 · big = ₹8.25 · better = 1.2 kg pack

## Visuals needed

- `polygon` rice sack (tied neck) and juice bottle, built in the case file, with a `text` label on each.
- `polygon` price tag with a `circle` hole, built in the case file.
- `counter` style cup as 100 g scoops.
- `chart` with `marks` (₹ prices on top) and `catTones` (green = cheaper, red = dearer).
