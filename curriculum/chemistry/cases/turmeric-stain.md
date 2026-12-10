---
id: turmeric-stain
module: cases
category: kitchen
uses: [indicators, ph-scale]
title: The haldi stain that turns red with soap
summary: A yellow turmeric stain turns red-brown the moment soap touches it. Turmeric is a pH indicator with a switch at about pH 8.6, and soap is past it.
level: beginner
minutes: 5
requires: []
---

# The haldi stain that turns red with soap

## Why this matters

Anyone who has spilt dal on a white shirt knows the surprise: soap turns the yellow haldi stain red-brown. The indicators lesson showed that turmeric is an indicator and soap is a base. This case puts a number on it with the pH scale: where turmeric switches, where soap sits, and what really gets the stain out.

## Metrics (HUD)

| key    | label           | meaning                                  |
| ------ | --------------- | ---------------------------------------- |
| ph     | pH              | the pH of the liquid on the stain        |
| colour | Turmeric colour | yellow, orange or red-brown              |
| switch | Turns red above | the pH above which turmeric is red-brown |

## Storyboard

Pictures: the shirt is the `polygon` from the indicators lesson. The stain is two `counter`s at the same spot, yellow (`given`) and red-brown (`accent`), cross-faded so it passes through orange. The pH scale is the kit's `phScale`. Values are typical and rounded: curcumin (the dye in turmeric) is yellow below about pH 7.4, red-brown above about pH 8.6; lemon juice about pH 2, vinegar about 3, tap water about 7, soap water about 9–10, washing soda (sodium carbonate) solution about 11.

### Step 1 · A red stain · problem

**Title:** Where on the pH scale does haldi turn red?

**Scene:** Left: shirt with a yellow stain, "haldi stain: yellow". Right: the same shirt with a red-brown stain, "with soap: red-brown". Arrow between, "soap". Bottom: `phScale`. Top: "At what pH does turmeric turn red?" (tone `unknown`).

**Body:**

Dal splashes a yellow turmeric (haldi) stain on a white shirt. Rub soap on it and the stain turns <b>red-brown</b>. In the indicators lesson you saw why: turmeric is an indicator, and soap is a base.

Now put a number on it. Lemon juice doesn’t turn turmeric red, and soap does. At what pH does the colour switch?

**Callout (concept):** An indicator is a dye with one colour in acids and another in bases. The yellow dye in turmeric is called curcumin.

**Changes:** `+ a yellow haldi stain` · `+ the same stain after soap` · `+ the question`

**Metrics:** ph = ? · colour = yellow → red-brown · switch = ?

### Step 2 · Which one turns it? · predict

**Title:** Four liquids from the kitchen and the laundry

**Scene:** "Dab each one on a haldi stain" on top; four beakers: "lemon juice: pH 2", "vinegar: pH 3", "tap water: pH 7", "washing soda: pH 11", each with a "?" under it.

**Body:**

You dab four liquids on four haldi stains. Their pH values are on the labels. Which one turns the stain red-brown?

**Interaction:** `predict`

- Question: "Which liquid turns a yellow haldi stain red-brown?"
- "Lemon juice: it is the strongest acid here" — hint: "Acids leave turmeric yellow. It changes in bases, not acids."
- "Vinegar: it is sour, like soap is bitter" — hint: "Vinegar is an acid too, at about pH 3. Turmeric stays yellow in acids."
- "Tap water: any wet stain goes darker" — hint: "Water is neutral, about pH 7. A wet haldi stain is still yellow."
- "Washing soda, at about pH 11" ✓

**After the reveal:** "<b>Only the washing soda.</b> It is an alkali at about pH 11. Lemon juice and vinegar are acids, and water is neutral, so the stain stays yellow in all three." Under each beaker a stain dot: three "stays yellow", one "red-brown".

**Changes:** `− the shirts` · `+ four liquids` · `~ (after you answer) the stain colours`

**Metrics:** ph = 2, 3, 7, 11 · colour = ? · switch = ? (after the reveal: colour = red only at 11)

### Step 3 · Slide the pH · explore

**Title:** Turmeric switches between about pH 7.4 and 8.6

**Scene:** Left: the shirt and its stain. Right: `panel` (title "The stain, wetted"): "pH: …", "Example: …" (the pH-scale lesson's example for the nearest whole pH), "Turmeric: …". Bottom: `phScale` with a pointer; under it a double arrow from 7.4 to 8.6 (tone `accent`), "turmeric changes: pH 7.4 to 8.6".

**Body:**

Drag the slider to wet the stain with liquids of different pH. All the way from pH 0 up to 7, it stays <b>yellow</b>. Acids and water make no difference.

Just above 7 it starts to change. Through about pH 7.4 to 8.6 it turns orange, and above about <b>pH 8.6</b> it is red-brown. Every alkali stronger than that turns it the same red-brown.

**Interaction:** `slider` pH, 0 to 14, step 0.1, start 7. The stain cross-fades from yellow to red-brown between 7.4 and 8.6; the pointer, panel and metrics update.

**Changes:** `− the four liquids` · `+ the stain and a pH slider` · `+ the change-over range`

**Metrics:** ph = live · colour = live · switch = about pH 8.6

### Step 4 · Soap is past it · derive

**Title:** Soap water sits above the switch

**Scene:** `table` Liquid / pH / Turmeric: lemon juice, about 2, yellow · tap water, about 7, yellow · soap water, 9 to 10, red-brown (highlighted) · washing soda, about 11, red-brown. Below: "Above about pH 8.6: red-brown. Below about 7.4: yellow.", "Rinse the soap out: back to about pH 7, yellow again", "Same dye both times: in alkali it gives up an $\ce{H+}$" (tone `muted`).

**Body:**

Soap is made from fats and a strong alkali, and soapy water has a pH of about 9 to 10. That is above 8.6, so the stain turns <b>red-brown</b>. Washing soda, at about 11, is further past it.

Rinse the shirt well and the soap washes away. The cloth is back to about pH 7, below 7.4, so the stain is <b>yellow again</b>. The dye was never destroyed.

**Callout (insight):** Why the colour changes: in an alkali, each curcumin molecule gives up a hydrogen ion, $\ce{H+}$. The changed molecule absorbs different light, so it looks red. Take the alkali away and it takes the $\ce{H+}$ back.

**Changes:** `− the slider` · `+ table: liquid, pH, turmeric colour` · `+ the rule`

**Metrics:** ph = soap: 9–10 · colour = red-brown · switch = about pH 8.6

### Step 5 · Getting it out · insight

**Title:** Red, then yellow again: what really removes it

**Scene:** Three smaller shirts: yellow → (arrow "soap") red-brown "red-brown: pH 9–10" → (arrow "rinse", tone `blue`) yellow "yellow again: pH 7". Below: "Dry it in sunlight: light slowly breaks the dye down" (tone `result`).

**Body:**

Soap turns the stain red and rinsing turns it yellow, but neither colour change gets rid of the dye. It is still there, in the cloth.

What does work is <b>sunlight</b>. Light slowly breaks curcumin apart. That is why people dry a washed, haldi-stained shirt in the sun, and the stain fades over a day or two.

**Callout (warn):** The red is not a new, worse stain, and the soap has not burned the cloth. It is the same dye showing that the cloth is alkaline. Rinse the soap out and the yellow comes back.

**Changes:** `− the table` · `+ soap, then rinse` · `+ sunlight fades the dye`

**Metrics:** ph = soap: 9–10 · colour = red-brown · switch = about pH 8.6

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** `phScale` with markers lemon (2), water (7), soap (9.5), washing soda (11) and captions acid / neutral / alkali; "Turmeric: yellow up to about 7.4, red-brown above about 8.6"; "Soap water, about pH 9–10, is past the switch".

**Body:**

- Turmeric is an <b>indicator</b>: yellow in acids and neutral liquids, red-brown in bases.
- It changes between about pH 7.4 and 8.6; above about <b>pH 8.6</b> it is red-brown.
- Soap water is about pH 9 to 10, so it turns a haldi stain red-brown. Rinse it out and the stain is yellow again.
- Sunlight, not soap, fades the dye.
- Chemistry used: indicators; the pH scale.

**Callout (insight):** You can use this at home: a strip of paper dipped in haldi paste and dried is turmeric paper. It turns red-brown in anything more alkaline than about pH 8.6.

**Changes:** `− the shirts` · `+ pH scale with the switch`

**Metrics:** ph = soap: 9–10 · colour = red-brown · switch = about pH 8.6

## Checks

- Change-over 7.4–8.6 and soap 9–10: soap is 0.4 to 1.4 pH steps past 8.6. Washing soda about 11. Lemon 2, vinegar 3, water 7 all below 7.4.

## Visuals needed

- Shirt `polygon` (scalable) with two cross-faded stain `counter`s.
- Four kit `glass` beakers; `table`; `phScale` with pointer and markers; a double-arrow `segment` for the change-over range.
