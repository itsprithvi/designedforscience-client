---
id: ratios
module: 02-fractions-ratios-percentages
title: 'Ratios: mixing paint'
summary: Keep a colour exactly the same while making more of it, and learn to share money fairly in a ratio.
level: beginner
minutes: 10
requires: [equivalent-fractions]
curricula: [CBSE 6–7, ICSE 6–7, IGCSE, IB MYP 1–2, Common Core 6.RP.1, 6.RP.3]
---

# Ratios: mixing paint

## Why this matters

A green paint is made from 2 cups of blue and 3 cups of yellow. You need more of exactly the same green, and you have 6 cups of blue. How much yellow do you add? Recipes, maps, medicine doses and sharing money all depend on this idea: a **ratio**.

## Goals

1. A ratio compares amounts: "for every 2 blue, 3 yellow" (ticks at step 2)
2. Equivalent ratios: multiply or divide both parts by the same number (ticks at step 4)
3. A ratio's parts are not fractions of the whole until you add the parts (ticks at step 7)
4. Share an amount in a given ratio (ticks at step 8)

## Misconceptions this lesson fixes

- **"Add the same amount to both parts to keep the ratio"** (2:3 → 6:7) → 6:7 is a much bluer green (step 5).
- **"In 2:3, blue is $\frac{2}{3}$ of the paint"** → there are 5 cups in total, so blue is $\frac{2}{5}$ (step 7).
- **"Order doesn't matter in a ratio"** → 2:3 blue to yellow is a different colour from 3:2 (step 2).

## Metrics (HUD)

| key    | label  | meaning                       |
| ------ | ------ | ----------------------------- |
| blue   | Blue   | cups of blue                  |
| yellow | Yellow | cups of yellow                |
| total  | Total  | cups altogether               |
| ratio  | Ratio  | blue : yellow (simplest form) |

## Storyboard

### Step 1 · The question · problem

**Title:** Same green, more paint

**Scene:** Left: a recipe card "2 cups blue + 3 cups yellow = green". Right: 6 blue cups (`counter`s, blue) and a row of "?" yellow cups. A pot of green paint between them. `text` id `q`: "6 blue : ? yellow" (tone unknown).

**Body:**

A painter mixes 2 cups of blue with 3 cups of yellow to get a lovely green. She needs a lot more of exactly the same green.

She has 6 cups of blue. How many cups of yellow should she add?

**Changes:** `+ recipe card` · `+ 6 blue cups and ? yellow` · `+ question`

**Metrics:** blue = 6 · yellow = ? · total = ? · ratio = ?

### Step 2 · What a ratio says · explore

**Title:** For every 2 blue, 3 yellow

**Scene:** One batch: 2 blue `counter`s and 3 yellow `counter`s inside a `group` ring labelled "1 batch". `text` "blue : yellow = 2 : 3". A small swatch shows the green. A `toggle` swaps the order to 3 : 2 and the swatch turns blue-green, labelled "blue-green (bluer)": 3 blue to 2 yellow has more blue than yellow.

**Body:**

The recipe compares two amounts: <b>for every 2 cups of blue, there are 3 cups of yellow</b>. We write this as the <b>ratio</b> 2 : 3 and say "2 to 3".

Order matters. "blue : yellow = 2 : 3" is not the same paint as 3 : 2. Always say which amount comes first.

**Changes:** `+ one batch in a ring` · `+ ratio label` · `+ swatch`

**Metrics:** blue = 2 · yellow = 3 · total = 5 · ratio = 2 : 3

**Interaction:** `toggle` 2 : 3 / 3 : 2; the counters and swatch colour update.

### Step 3 · More batches · explore

**Title:** Double it, triple it

**Scene:** The batch ring is copied: 2 rings (4 blue, 6 yellow), then 3 rings (6 blue, 9 yellow). Every ring is identical. The swatch stays exactly the same green. A `table` grows: batches 1, 2, 3 | blue 2, 4, 6 | yellow 3, 6, 9.

**Body:**

To make more of the same green, make <b>more whole batches</b>. Two batches use 4 blue and 6 yellow. Three batches use 6 blue and 9 yellow.

The painter has 6 cups of blue, which is 3 batches. So she needs <b>9 cups of yellow</b>.

**Changes:** `~ 1 ring → 3 identical rings` · `+ table`

**Metrics:** blue = 6 · yellow = 9 · total = 15 · ratio = 2 : 3

**Interaction:** `slider` "batches" 1–5; rings, table row and metrics update; the swatch never changes.

### Step 4 · Why it works · derive

**Title:** Equivalent ratios

**Scene:** `panel`: "2 : 3", "× 3 → 6 : 9", "each batch is 2 : 3, so 3 batches are 6 : 9". Beside it, the three batch rings stay, with a "× 3" arrow from 2 blue to 6 blue and another from 3 yellow to 9 yellow.

**Body:**

Every batch has the same mix, so putting batches together can't change the colour. Three batches multiply <b>both</b> amounts by 3: 2 : 3 becomes 6 : 9.

Ratios that describe the same mix are called <b>equivalent ratios</b>. Like equivalent fractions, you get them by multiplying (or dividing) both numbers by the same number.

**Callout (concept):** $a : b = (a \times n) : (b \times n)$. Same mix, more of it.

**Changes:** `+ panel and × 3 arrows`

**Metrics:** blue = 6 · yellow = 9 · total = 15 · ratio = 2 : 3

### Step 5 · Add instead? · predict

**Title:** Is 6 : 7 the same green?

**Scene:** Two pots side by side. Left: 6 blue + 9 yellow (correct swatch). Right: 6 blue + 7 yellow (someone added 4 to both 2 and 3). Swatches hidden until reveal. Below, two `bar`s: 2 parts blue + 3 parts yellow vs 6 blue + 7 yellow, scaled to equal length.

**Body:**

Ravi has a different idea: "Start with 2 : 3 and add 4 cups to each. 6 : 7 should give the same green."

Will Ravi's paint be the same colour?

**Callout (warn):** Adding the same amount to both parts changes a ratio. Multiply or divide both parts instead.

**Changes:** `− panel and rings` · `+ two pots` · `+ comparison bars`

**Metrics:** blue = 6 · yellow = 7 · total = 13 · ratio = ?

**Interaction:** `predict`: "Is 6 : 7 the same colour as 2 : 3?" Choices: **No, it is bluer** (correct) · Yes — hint: "In 2 : 3, there is a lot more yellow than blue. In 6 : 7, blue and yellow are almost equal." · No, it is more yellow — hint: "Compare: 6 : 9 would be the same green. 6 : 7 has less yellow than that." Reveal: swatches show the right pot is visibly bluer; bars show blue takes nearly half of the right bar.

### Step 6 · Simplify · technique

**Title:** Write a ratio in its simplest form

**Scene:** 12 blue and 18 yellow `counter`s. They group into 6 identical rings of 2 blue + 3 yellow. `panel`: "12 : 18", "HCF of 12 and 18 = 6", "12 ÷ 6 : 18 ÷ 6 = 2 : 3".

**Body:**

A tin says it holds 12 cups of blue and 18 of yellow. Is it our green? Divide both by their HCF, 6: 12 : 18 = <b>2 : 3</b>. Yes, it is the same mix.

A ratio is in <b>simplest form</b> when its numbers are whole numbers with no common factor except 1.

**Changes:** `− pots and bars` · `+ 12 blue and 18 yellow in 6 rings` · `+ panel`

**Metrics:** blue = 12 · yellow = 18 · total = 30 · ratio = 2 : 3

### Step 7 · Part of the whole · insight

**Title:** What fraction of the paint is blue?

**Scene:** One `bar` id `mix` of 5 equal parts: 2 blue, 3 yellow. Bracket over the whole bar: "5 parts". Labels: "blue = $\frac{2}{5}$", "yellow = $\frac{3}{5}$". A faded wrong card: "blue = $\frac{2}{3}$?" with a red cross.

**Body:**

In the ratio 2 : 3, what fraction of the paint is blue? It is tempting to say $\frac{2}{3}$. But one batch has $2 + 3 = 5$ cups in total.

So blue is $\frac{2}{5}$ of the paint and yellow is $\frac{3}{5}$. The ratio compares <b>part to part</b>; a fraction compares <b>part to whole</b>.

**Callout (warn):** To turn a ratio into fractions, add the parts first. In 2 : 3, blue is $\frac{2}{5}$, not $\frac{2}{3}$.

**Changes:** `− counters` · `+ 5-part bar` · `+ wrong card`

**Metrics:** blue = 2 · yellow = 3 · total = 5 · ratio = 2 : 3

### Step 8 · Sharing · technique

**Title:** Share ₹500 in the ratio 2 : 3

**Scene:** `bar` id `share` labelled "₹500", cut into 5 equal parts: 2 parts tagged "Ravi", 3 parts tagged "Mia". Each part fills with "₹100". Totals: "Ravi ₹200", "Mia ₹300". A `toggle` switches to "\$500" with the same numbers.

**Body:**

Ravi and Mia share ₹500 in the ratio 2 : 3. Draw a bar of $2 + 3 = 5$ equal parts. Each part is $500 \div 5 = 100$.

Ravi gets 2 parts: <b>₹200</b>. Mia gets 3 parts: <b>₹300</b>. Check: $200 + 300 = 500$ ✓, and 200 : 300 simplifies to 2 : 3 ✓.

**Changes:** `~ bar → ₹500 shared in 5 parts`

**Metrics:** blue = 200 (Ravi's share) · yellow = 300 (Mia's share) · total = 500 · ratio = 2 : 3

**Interaction:** `toggle` ₹ / \$.

### Step 9 · Same units · technique

**Title:** Compare in the same units

**Scene:** A 50 cm stick next to a 2 m stick. `panel`: "50 cm : 2 m", "2 m = 200 cm", "50 : 200", "÷ 50 → 1 : 4". The 2 m stick is marked into four 50 cm pieces.

**Body:**

A ratio compares amounts of the same kind, so write them in the <b>same units</b> first. Compare 50 cm with 2 m. One metre is 100 cm, so 2 m is 200 cm.

50 : 200 simplifies to <b>1 : 4</b>. The picture agrees: four 50 cm pieces fit along the 2 m stick. Writing "50 : 2" would be wrong.

**Callout (tip):** Convert to the same unit, then drop the unit and simplify.

**Changes:** `− money bar` · `+ two sticks` · `~ panel`

**Metrics:** blue = — · yellow = — · total = — · ratio = 1 : 4

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The three identical batch rings (6 blue, 9 yellow) with the green swatch, and the 5-part bar "blue $\frac{2}{5}$, yellow $\frac{3}{5}$".

**Body:**

- A ratio $a : b$ means "for every $a$ of one, $b$ of the other". Order matters.
- Equivalent ratios: multiply or divide both parts by the same number.
- Adding the same amount to both parts changes the ratio.
- Simplest form: divide by the HCF.
- Part of the whole: add the parts. In 2 : 3, the first is $\frac{2}{5}$ of the total.
- To share in a ratio: total ÷ number of parts, then give out parts.

**Callout (next):** Next: proportion and the unitary method: finding the value of one first.

**Metrics:** blue = 6 · yellow = 9 · total = 15 · ratio = 2 : 3

## Recap

- $a : b = an : bn$ (for any $n$ except 0).
- Fraction of the total for the first part = $\frac{a}{a + b}$.
- Sharing $T$ in $a : b$: one part = $T \div (a + b)$.
- Same units before comparing.

## Practice

1. Simplify 15 : 25. — **Answer:** 3 : 5 — _Why:_ HCF is 5.
2. Fill the gap: 3 : 4 = 12 : ?. — **Answer:** 16 — _Why:_ $3 \times 4 = 12$, so $4 \times 4 = 16$.
3. Juice and water are mixed 2 : 7. What fraction of the drink is juice? — **Answer:** $\frac{2}{9}$ — _Why:_ $2 + 7 = 9$ parts in total, 2 of them juice.
4. Share ₹720 in the ratio 4 : 5. — **Answer:** ₹320 and ₹400 — _Why:_ 9 parts; $720 \div 9 = 80$; $4 \times 80$ and $5 \times 80$.
5. Write 40 cm : 2 m in simplest form. — **Answer:** 1 : 5 — _Why:_ 2 m = 200 cm; 40 : 200, divide by 40.

## Visuals needed

- `counter`: blue and yellow cups; `group` rings for batches that can be copied.
- Colour swatch (new, small): a filled rounded square whose colour is the mix of two colours in a given ratio. Spec: `swatch({ a, b, colourA, colourB })` blends colours by weight $a/(a+b)$.
- `bar`: multi-coloured parts (blue/yellow); owner tags on parts; value labels filling in.
- `table`: batches vs amounts, row added per batch; `slider` bound to batches.
- Sticks: `segment`s with length labels and tick marks.
- `panel`, `toggle` (₹ / \$): standard.

## Next up

`proportion-and-unitary-method`: use "the value of one" to scale any recipe or price up or down.
