---
id: blood-buffer
module: cases
category: body
uses: [buffers, ph-calculations]
title: Why your blood stays at pH 7.4
summary: A blood test gives two numbers: hydrogencarbonate and carbon dioxide. Put them in the buffer equation and out comes 7.40, and the reason you pant after a sprint.
level: intermediate
minutes: 7
requires: []
---

# Why your blood stays at pH 7.4

## Why this matters

Every hospital blood-gas report gives the same two numbers: hydrogencarbonate and carbon dioxide pressure. Two ideas from the course turn them into a pH: the buffer equation (the pH depends on the ratio of base to acid) and pH calculations ($[\ce{H+}] = 10^{-\mathrm{pH}}$, one pH step is ten times). They also explain why breathing changes your blood's pH.

## Metrics (HUD)

| key   | label        | meaning                                      |
| ----- | ------------ | -------------------------------------------- |
| ratio | Base : acid  | hydrogencarbonate ÷ dissolved carbon dioxide |
| ph    | Blood pH     | the pH from the buffer equation              |
| co2   | CO₂ pressure | the carbon dioxide pressure in the blood     |

## Storyboard

Pictures: blood is a kit `glass` test tube of dark-red liquid. The two stores are `rect` bars, 8 scene units per mmol/L. The kit's `phScale` is too coarse for 7.35–7.45, so steps 4–6 use a zoomed band built from `rect`s: pH 7.0–7.8 across x 60–740, the healthy 7.35–7.45 shaded (tone `result`), "too acidic" and "too alkaline" on either side, ticks every 0.2, and arrow pointers with their pH. Values are normal adult values: $[\ce{HCO3-}]$ 24 mmol/L, $p\ce{CO2}$ 40 mmHg, 0.03 mmol/L of dissolved $\ce{CO2}$ per mmHg, pKa 6.1 at 37 °C.

### Step 1 · A blood test · problem

**Title:** What sets your blood at pH 7.4?

**Scene:** Left: the test tube, "blood sample". Right: `panel` (title "Blood test"): "hydrogencarbonate, $\ce{HCO3-}$: 24 mmol/L", "carbon dioxide, $p\ce{CO2}$: 40 mmHg", "healthy: pH 7.35 to 7.45", "this blood: pH ?" (highlighted).

**Body:**

Healthy blood stays between <b>pH 7.35 and 7.45</b>. Outside that narrow range, enzymes stop working well, and you become seriously ill.

A hospital blood test measures two things: hydrogencarbonate, 24 mmol/L, and the pressure of carbon dioxide, 40 mmHg (normal values). Can you get the pH from those two numbers?

**Callout (concept):** Doctors measure blood gases in mmHg (millimetres of mercury). 40 mmHg is about 5.3 kPa. mmol/L is millimoles per litre (per dm³).

**Changes:** `+ a blood sample` · `+ the blood test` · `+ the question`

**Metrics:** ratio = ? · ph = ? · co2 = 40 mmHg

### Step 2 · Two stores · insight

**Title:** A weak acid and its base, in your blood

**Scene:** Top: "$\ce{CO2 + H2O <=> H2CO3 <=> H+ + HCO3-}$". Left: a short red bar "acid store, 1.2 mmol/L" and a tall blue bar "base store: 24 mmol/L" on a floor line. Right: `panel` (title "Blood’s buffer"): "acid: $0.03 \times 40 = 1.2$ mmol/L", "base: $\ce{HCO3-}$ = 24 mmol/L", "base : acid = $24 \div 1.2 = 20$" (highlighted), "pKa = 6.1 (at 37 °C)".

**Body:**

Carbon dioxide from your cells dissolves in blood and makes <b>carbonic acid</b>, a weak acid. Its conjugate base is hydrogencarbonate, $\ce{HCO3-}$. Together they are a buffer.

The acid store is the dissolved carbon dioxide: 0.03 mmol/L for every mmHg, so $0.03 \times 40 = 1.2$ mmol/L. The base store is 24 mmol/L, <b>20 times</b> bigger.

**Callout (concept):** Nearly all the carbonic acid falls apart into $\ce{CO2}$ and water, so the dissolved $\ce{CO2}$ counts as the acid. Its pKa at body temperature is 6.1.

**Changes:** `− the sample and panel` · `+ the buffer equilibrium` · `+ the two stores as bars`

**Metrics:** ratio = 20 : 1 · ph = ? · co2 = 40 mmHg

### Step 3 · Your guess · predict

**Title:** Twenty times more base than acid

**Scene:** The equilibrium and the two bars; on the right "pH = ?" (tone `unknown`).

**Body:**

The pKa is 6.1, and there is 20 times more base than acid. Make a guess before you work it out.

**Interaction:** `predict`

- Question: "The pH of this blood is about…"
- "7.0: a buffer keeps things neutral" — hint: "A buffer holds the pH near its own pKa, shifted by the ratio. It has nothing special to do with 7."
- "6.1: a buffer’s pH equals its pKa" — hint: "Only when acid and base are equal, so the ratio is 1 and its log is 0. Here the ratio is 20."
- "7.4" ✓
- "About 26: add the 20 to the 6.1" — hint: "The buffer equation uses the log of the ratio. $\log_{10} 20$ is only 1.30."

**After the reveal:** "<b>pH 7.4.</b> The base store pushes the pH above the pKa, but only by $\log_{10} 20 = 1.30$, not by 20." "pH 7.40" (tone `result`).

**Changes:** `~ (after you answer) the pH appears`

**Metrics:** ratio = 20 : 1 · ph = ? · co2 = 40 mmHg

### Step 4 · The buffer equation · derive

**Title:** pH = pKa + log(base ÷ acid)

**Scene:** Top: `panel` (title "The buffer equation"): "$\mathrm{pH} = \mathrm{p}K_a + \log_{10}(\text{base} \div \text{acid})$", "$= 6.1 + \log_{10}(24 \div (0.03 \times 40))$", "$= 6.1 + \log_{10} 20 = 6.1 + 1.30 = 7.40$" (highlighted), "$[\ce{H+}] = 10^{-7.40} = 4.0 \times 10^{-8}$ mol/dm³". Below: the zoomed band with a pointer at 7.40 (tone `result`).

**Body:**

Use the buffer equation from the buffers lesson, with the dissolved carbon dioxide as the acid: $\mathrm{pH} = 6.1 + \log_{10}(24 \div 1.2) = 6.1 + \log_{10} 20 = 6.1 + 1.30 = $ <b>7.40</b>.

Back to hydrogen ions with $[\ce{H+}] = 10^{-\mathrm{pH}}$: $10^{-7.40} = 4.0 \times 10^{-8}$ mol/dm³. A fall of only 0.1 in pH means $10^{0.1} = 1.26$ times the $\ce{H+}$: 26 % more.

**Callout (warn):** Don’t put the 40 mmHg in as the acid. It is a pressure, not a concentration: $6.1 + \log_{10}(24 \div 40) = 5.88$, which no living person has. First turn it into mmol/L: $0.03 \times 40 = 1.2$.

**Changes:** `− the bars` · `+ the working` · `+ zoomed pH scale`

**Metrics:** ratio = 20 : 1 · ph = 7.40 · co2 = 40 mmHg

### Step 5 · Breathe in and out · explore

**Title:** Your breathing sets the acid store

**Scene:** Top left: `panel` (title "Your blood"): "$p\ce{CO2}$ = … mmHg", "dissolved $\ce{CO2}$: $0.03 \times … = …$ mmol/L", "pH $= 6.1 + \log_{10}(24 \div …) = …$" (highlighted). Top right: big "pH …" and "healthy" / "too acidic" / "too alkaline" in the matching tone. Bottom: the zoomed band with the pointer at the pH.

**Body:**

Drag the slider to change the carbon dioxide in your blood. Breathe slowly, or hold your breath, and carbon dioxide builds up. Breathe fast and you blow it off.

More carbon dioxide means a bigger acid store and a <b>lower pH</b>. At 50 mmHg the blood is already at 7.30, too acidic. At 30 mmHg it is 7.53, too alkaline.

**Interaction:** `slider` CO₂ pressure, 20 to 80 mmHg, step 5, start 40. The panel, the big pH, its state and the pointer update. Values: 20 → 7.70, 25 → 7.61, 30 → 7.53, 35 → 7.46 (too alkaline), 40 → 7.40, 45 → 7.35 (healthy), 50 → 7.30, 60 → 7.22, 70 → 7.16, 80 → 7.10 (too acidic).

**Changes:** `− the working` · `+ slider: carbon dioxide pressure` · `~ the pH follows`

**Metrics:** ratio = 20.0 : 1 · ph = 7.40 · co2 = 40 mmHg

### Step 6 · After a sprint · insight

**Title:** Why you pant after a sprint

**Scene:** Top: `panel` (title "After a sprint"): "lactic acid uses up $\ce{HCO3-}$: 24 → 19 mmol/L", "same breathing: $6.1 + \log_{10}(19 \div 1.2) = 7.30$", "panting, 32 mmHg: $0.03 \times 32 = 0.96$ mmol/L", "$6.1 + \log_{10}(19 \div 0.96) = 7.40$" (highlighted). Bottom: the band with two pointers, "7.30" (tone `error`) and "7.40" (tone `result`).

**Body:**

Sprinting muscles make lactic acid. Its $\ce{H+}$ is mopped up by hydrogencarbonate, so the base store falls: say from 24 to 19 mmol/L (an example). With the same breathing, the pH would drop to 7.30.

So you <b>pant</b>. Fast breathing blows off carbon dioxide, down to about 32 mmHg, and the acid store shrinks to 0.96 mmol/L. The ratio is back near 20, and the pH back to 7.40.

**Callout (insight):** Your lungs fix the acid store in minutes. Over hours and days, your kidneys adjust the base store too.

**Changes:** `− the slider` · `+ a sprint: base store 24 → 19` · `+ two pointers: before and after panting`

**Metrics:** ratio = 20 : 1 · ph = 7.30 → 7.40 · co2 = 40 → 32 mmHg

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The test tube; `panel` (title "Rules"): "acid: dissolved $\ce{CO2}$ = $0.03 \times p\ce{CO2}$", "base: $\ce{HCO3-}$, about 24 mmol/L", "$\mathrm{pH} = 6.1 + \log_{10}(\text{base} \div \text{acid})$", "more $\ce{CO2}$ → lower pH".

**Body:**

- Blood is buffered by dissolved <b>carbon dioxide</b> (the acid) and <b>hydrogencarbonate</b> (the base).
- Acid store: $0.03 \times p\ce{CO2}$ = 1.2 mmol/L. Base store: 24 mmol/L. Ratio 20.
- $\mathrm{pH} = 6.1 + \log_{10} 20 = 7.40$, and $[\ce{H+}] = 4.0 \times 10^{-8}$ mol/dm³.
- Breathing changes the acid store: more $\ce{CO2}$, lower pH. Panting brings the pH back after a sprint.
- Chemistry used: buffers; pH calculations.

**Callout (insight):** Breathing into a paper bag used to be advice for over-breathing, to keep carbon dioxide in. Doctors no longer recommend it, but the chemistry behind the idea is this buffer.

**Changes:** `− the sprint working` · `+ the blood sample and the rules`

**Metrics:** ratio = 20 : 1 · ph = 7.40 · co2 = 40 mmHg

## Visuals needed

- Kit: `glass` test tube with a dark-red liquid.
- Stores: two `rect` bars on a `segment` floor.
- Zoomed pH band (7.0–7.8): `rect`s, tick `segment`s, `text`, arrow `segment` pointers.
