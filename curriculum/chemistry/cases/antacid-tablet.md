---
id: antacid-tablet
module: cases
category: body
uses: [neutralisation, reacting-masses]
title: How an antacid settles your stomach
summary: One 500 mg chalky tablet eases heartburn. A balanced equation and a few molar masses tell you how much stomach acid it can cancel: more than a cupful.
level: intermediate
minutes: 6
requires: []
---

# How an antacid settles your stomach

## Why this matters

Antacid tablets are sold everywhere for heartburn, and many are 500 mg of calcium carbonate, the same compound as chalk and limestone. Two ideas from the course explain how much they can do: neutralisation (a base cancels an acid's hydrogen ions) and reacting masses (a balanced equation plus molar masses turns grams into moles).

## Metrics (HUD)

| key | label          | meaning                                         |
| --- | -------------- | ----------------------------------------------- |
| n   | Base in tablet | moles of base in the tablet                     |
| h   | Acid cancelled | moles of HCl it neutralises                     |
| v   | Stomach acid   | volume of stomach acid that holds that much HCl |

## Storyboard

Pictures: the stomach is a kit `glass` beaker of acid (liquid `phColor(1.5)`), the tablet a large grey `counter`. The method is a row of four `card`s joined by arrow `segment`s, as in the reacting-masses lesson. The antacid comparison is four `rect` bars, 270 scene units for 600 cm³. Values: stomach acid taken as 0.032 mol/dm³ HCl (typical, about pH 1.5: $10^{-1.5} = 0.0316$); relative atomic masses from the kit (Ca 40.1, Mg 24.3, Na 23.0, Al 27.0, C 12.0, O 16.0, H 1.0).

### Step 1 · Heartburn · problem

**Title:** How much stomach acid can one tablet cancel?

**Scene:** Left: the tablet, "tablet: 500 mg", an arrow down into a beaker "stomach acid" with "? cm³" (tone `unknown`) on the liquid. Right: `panel` (title "The antacid"): "tablet: 500 mg $\ce{CaCO3}$", "acid: $\ce{HCl}$, 0.032 mol/dm³", "(about pH 1.5)", "acid neutralised: ? cm³" (highlighted).

**Body:**

Your stomach makes hydrochloric acid, $\ce{HCl}$, to digest food and kill germs. Sometimes it splashes up and burns: <b>heartburn</b>. A common antacid tablet holds 500 mg of calcium carbonate, $\ce{CaCO3}$, a base.

Take stomach acid as 0.032 mol/dm³ of $\ce{HCl}$ (a typical value, about pH 1.5). How much of it can one tablet neutralise?

**Changes:** `+ a tablet` · `+ a beaker of stomach acid` · `+ the question`

**Metrics:** n = ? · h = ? · v = ?

### Step 2 · Your guess · predict

**Title:** A tiny tablet against a stomach of acid

**Scene:** The tablet and beaker, "?" on the liquid.

**Body:**

The tablet weighs half a gram. Make a guess before you work it out.

**Interaction:** `predict`

- Question: "One 500 mg calcium carbonate tablet can neutralise about…"
- "About 5 cm³: the tablet is tiny" — hint: "Mass alone doesn’t decide it. Count moles: 500 mg of calcium carbonate is 5 mmol, and stomach acid holds only 0.032 mol in a whole litre."
- "About 300 cm³, more than a cupful" ✓
- "All of it: after one tablet no acid is left" — hint: "The stomach keeps making acid, and one tablet can only cancel a fixed number of moles. It eases the burn; it doesn’t empty the stomach of acid."
- "None: it only coats the stomach" — hint: "Calcium carbonate is a base. It reacts with the acid, and you can hear the carbon dioxide fizz if you drop one in vinegar."

**After the reveal:** "<b>About 310 cm³</b>, more than a cupful. Stomach acid is fairly dilute, so half a gram of base goes a long way. The rest of this case works it out." The beaker reads "about 310 cm³" (tone `result`).

**Changes:** `− the panel` · `~ (after you answer) the volume appears`

**Metrics:** n = ? · h = ? · v = ?

### Step 3 · The equation · derive

**Title:** One CaCO₃ cancels two HCl

**Scene:** Top: "$\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$". Left: a beaker of acid with a white solid layer and bubbles, "tablet in acid: fizz". Right: `panel` (title "Atoms on each side"): "Ca: 1 → 1 C: 1 → 1", "O: 3 → 1 + 2 = 3", "H: 2 → 2 Cl: 2 → 2", "real change: $\ce{CO3^2- + 2H+ -> H2O + CO2}$" (highlighted).

**Body:**

Calcium carbonate is a base, so it neutralises the acid: acid + base → salt + water, and with a carbonate, carbon dioxide too. Count the atoms: 1 Ca, 1 C, 3 O, 2 H and 2 Cl on each side. It <b>balances</b>.

The real change is $\ce{CO3^2- + 2H+ -> H2O + CO2}$. Each carbonate ion takes <b>two</b> hydrogen ions, so the mole ratio is 1 : 2.

**Changes:** `− the beaker and tablet` · `+ the balanced equation` · `+ the atom count`

**Metrics:** n = ? · h = ? · v = ?

### Step 4 · Mass to moles · derive

**Title:** From 500 mg to millilitres of acid

**Scene:** Top: four `card`s "500 mg $\ce{CaCO3}$" → "5.00 mmol $\ce{CaCO3}$" → "10.0 mmol $\ce{HCl}$" → "310 cm³ of acid" (last tone `result`), arrows labelled "÷ 100.1", "× 2", "÷ 0.032". Below: `panel` (title "Working"): "$n(\ce{CaCO3}) = 0.500 \div 100.1 = 0.00500$ mol", "ratio 1 : 2, so $n(\ce{HCl}) = 0.0100$ mol", "$V = n \div c = 0.0100 \div 0.032 = 0.31$ dm³ ≈ 310 cm³" (highlighted), "$\ce{CO2}$ made: $0.00500 \times 44.0 = 0.22$ g".

**Body:**

Use the three steps. <b>1.</b> Mass to moles: $0.500 \div 100.1 = 0.00500$ mol of $\ce{CaCO3}$ (5.00 mmol). <b>2.</b> Mole ratio 1 : 2: 0.0100 mol of $\ce{HCl}$.

<b>3.</b> Volume = moles ÷ concentration: $0.0100 \div 0.032 = 0.31$ dm³, about <b>310 cm³</b>. The tablet also makes $0.00500 \times 44.0 = 0.22$ g of carbon dioxide, which is why antacids can make you burp.

**Callout (concept):** Concentration in mol/dm³ (mol/L) is moles in each litre, so moles ÷ concentration gives litres. 1 dm³ = 1000 cm³.

**Changes:** `− the atom count` · `+ four cards: mass → moles → moles → volume` · `+ the working`

**Metrics:** n = 5.00 mmol · h = 10.0 mmol · v = about 310 cm³

### Step 5 · Other antacids · explore

**Title:** Which antacid cancels the most acid?

**Scene:** Top: the chosen base's balanced equation. Left: `panel` with its working. Right: four bars, one per antacid, labelled "$\ce{CaCO3}$: 310 cm³", "$\ce{Mg(OH)2}$: 540 cm³", "$\ce{NaHCO3}$: 190 cm³", "$\ce{Al(OH)3}$: 600 cm³"; the chosen one in tone `accent`, the rest `muted`.

**Body:**

Switch between four bases found in antacids, 500 mg of each. Each has its own molar mass and its own mole ratio from its balanced equation.

A lighter formula gives <b>more moles</b> in 500 mg, and a base that takes three $\ce{H+}$ instead of one cancels three times as much per mole. Magnesium hydroxide is the lightest, but aluminium hydroxide, taking three $\ce{H+}$ each, cancels the most.

**Interaction:** `toggle` antacid: CaCO₃ / Mg(OH)₂ / NaHCO₃ / Al(OH)₃ (500 mg each). The equation, the panel (title "500 mg of …": "$M$", "$n = 0.500 \div M$ mmol", "ratio 1 : k, so … mmol $\ce{HCl}$", "acid: … dm³ ≈ … cm³"), the highlighted bar and the metrics update. Values: $\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$, 100.1 g/mol, 5.00 mmol, 10.0 mmol, 0.31 dm³ ≈ 310 cm³; $\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$, 58.3, 8.58, 17.2, 0.54 dm³ ≈ 540 cm³; $\ce{NaHCO3 + HCl -> NaCl + H2O + CO2}$, 84.0, 5.95, 5.95, 0.19 dm³ ≈ 190 cm³; $\ce{Al(OH)3 + 3HCl -> AlCl3 + 3H2O}$, 78.0, 6.41, 19.2, 0.60 dm³ ≈ 600 cm³.

**Changes:** `− the cards` · `~ the equation is for the chosen base` · `+ switch: four antacids`

**Metrics:** n = 5.00 mmol · h = 10.0 mmol · v = 310 cm³

### Step 6 · Not to pH 7 · insight

**Title:** An antacid only takes the edge off

**Scene:** `phScale` with markers "empty stomach" (1.5), "after a tablet (typical)" (3.5) and "neutral" (7); an arrow from 1.5 to 3.5 labelled "one tablet" (tone `accent`); below: "The stomach makes more acid, and it needs it."

**Body:**

An empty stomach is about pH 1.5. One tablet cancels some of the acid and raises the pH for a while, typically to about 3 to 4, enough to stop the burn. Then the stomach makes more acid.

That is what you want. Your stomach <b>needs</b> its acid to digest protein and to kill germs in food.

**Callout (warn):** Neutralising is not “the more, the better”. Antacids are not meant to make your stomach neutral, and swallowing many tablets is unsafe. Follow the dose on the packet, and see a doctor if heartburn keeps coming back.

**Changes:** `− the bars` · `+ pH scale: before and after a tablet`

**Metrics:** n = 5.00 mmol · h = 10.0 mmol · v = about 310 cm³

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The tablet and beaker "about 310 cm³"; `panel` (title "Rules"): "base + acid → salt + water", "$\ce{CaCO3}$ : $\ce{HCl}$ = 1 : 2", "mass → moles → ratio → volume", "500 mg cancels 310 cm³".

**Body:**

- An antacid is a base: it <b>neutralises</b> some stomach acid, making a salt and water.
- $\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$: one $\ce{CaCO3}$ cancels two $\ce{HCl}$.
- 500 mg is 5.00 mmol, which cancels 10.0 mmol of $\ce{HCl}$: about 310 cm³ of 0.032 mol/dm³ stomach acid.
- More moles per gram, or a bigger mole ratio, means more acid cancelled.
- Chemistry used: neutralisation; reacting masses.

**Callout (insight):** Farmers do the same on a bigger scale: they spread powdered limestone, also calcium carbonate, to neutralise acidic soil.

**Changes:** `− the pH scale` · `+ the tablet and the rules`

**Metrics:** n = 5.00 mmol · h = 10.0 mmol · v = about 310 cm³

## Visuals needed

- Kit: `glass` beaker (liquid, bubbles, solid layer), `phScale` with `items`.
- Tablet: a `counter`.
- Method row: four `card`s and arrow `segment`s.
- Comparison: four `rect` bars with `text` labels.
