---
id: tamarind-brass
module: cases
category: home
uses: [neutralisation, acids-and-metals]
title: How tamarind cleans a brass lamp
summary: Rub a dull brown brass lamp with tamarind and it shines gold again. The acid in tamarind neutralises the copper oxide on the surface and leaves the brass alone.
level: beginner
minutes: 6
requires: []
---

# How tamarind cleans a brass lamp

## Why this matters

Before every festival, brass lamps and vessels across India are rubbed with tamarind (or lemon) until they shine. It works because the dull layer is copper oxide, a base, and tamarind's acid neutralises it, while the copper itself sits below hydrogen and doesn't react. The same chemistry explains why brass pots for sour food were lined with tin.

## Metrics (HUD)

| key   | label             | meaning                                       |
| ----- | ----------------- | --------------------------------------------- |
| cuo   | Copper oxide left | units of the dull layer still on the brass    |
| hplus | H⁺ added          | hydrogen ions from the tamarind, in the model |
| extra | Extra acid        | H⁺ left over once the oxide is gone           |

## Storyboard

Pictures: the brass lamp (a kuthu vilakku) is a `polygon` base, a `rect` stem and a half-ellipse `polygon` bowl in tone `given`, with a brown `accent` copy on top whose `alpha` is the dull layer. The close-up is a brass slab (`rect`) with six copper oxide `counter`s on it; tamarind pulp is a faint `rect` above. Model: 6 units of copper oxide, each needing 2 H⁺; each ball stands for billions. Real tarnish on brass is mostly copper oxide, with some zinc oxide and other copper compounds.

### Step 1 · A dull lamp · problem

**Title:** Why does tamarind make brass shine?

**Scene:** Left: the lamp, dull and brown, "dull and brown". Right: the same lamp shiny, "shiny again" (tone `result`). Between: a lump of tamarind and an arrow, "rub with tamarind". Top: "What does the tamarind take off?" (tone `unknown`).

**Body:**

A brass lamp that stands for a few months goes dull and brown. Rub it with a lump of soaked tamarind, rinse it, and it shines gold again.

Tamarind is sour, so it holds an acid. What does the acid take off the lamp, and why doesn’t it eat the brass too?

**Callout (concept):** Brass is an alloy, a mixture of metals: mostly copper with some zinc.

**Changes:** `+ a dull brass lamp` · `+ the same lamp after tamarind` · `+ the question`

**Metrics:** cuo = ? · hplus = 0 · extra = ?

### Step 2 · The dull layer · insight

**Title:** The dull layer is copper oxide

**Scene:** Close-up: brass slab "brass: copper and zinc" with six copper oxide balls on it, "dull layer: copper oxide" (tone `accent`); above, three $\ce{O2}$ molecules with dashed arrows down, "oxygen in the air". Right: $\ce{2Cu + O2 -> 2CuO}$, "copper + oxygen → copper oxide", "A metal oxide is a base." (tone `blue`).

**Body:**

Over months, copper atoms on the surface join with oxygen from the air. They make a thin brown-black layer of <b>copper oxide</b>, which hides the gold colour underneath.

Copper oxide is a <b>metal oxide</b>, and metal oxides are <b>bases</b>. That is the clue: a base is something an acid can cancel.

**Callout (insight):** Real tarnish on brass is mostly copper oxide, with a little zinc oxide and other copper compounds. We draw it as copper oxide.

**Changes:** `− the lamps` · `+ close-up of the brass surface` · `+ the copper oxide layer`

**Metrics:** cuo = 6 of 6 · hplus = 0 · extra = ?

### Step 3 · Your guess · predict

**Title:** How does the tamarind clean it?

**Scene:** The dull lamp, the tamarind, and a big "?" (tone `unknown`).

**Body:**

You rub the lamp with tamarind pulp and it comes up shiny. Make a guess before you look closer.

**Interaction:** `predict`

- Question: "Why does rubbing with tamarind make the brass shine?"
- "It scrubs the dirt off, like sandpaper" — hint: "Soft pulp is a poor scrubber. Rub with a wet cloth alone and the lamp stays dull."
- "The acid dissolves a thin layer of the brass" — hint: "Copper is below hydrogen in the reactivity series, so dilute acid doesn’t react with it."
- "The acid reacts with the copper oxide, a base" ✓
- "Tamarind paints a shiny coat on top" — hint: "Rinse the lamp and nothing of the tamarind is left. Something was taken off, not added."

**After the reveal:** "<b>It neutralises the copper oxide.</b> The acid reacts with the base on the surface and turns it into a salt and water, which rinse away. The copper underneath doesn’t react with the acid at all." The lamp turns shiny; "acid + copper oxide (a base) → salt + water" (tone `result`).

**Changes:** `− the close-up` · `+ the lamp and the tamarind` · `~ (after you answer) the answer`

**Metrics:** cuo = 6 of 6 · hplus = 0 · extra = ? (after the reveal: cuo = 0 of 6 · hplus = 12 · extra = none)

### Step 4 · Add the acid · explore

**Title:** Each copper oxide needs two hydrogen ions

**Scene:** The brass slab under a band of tamarind pulp, "tamarind pulp (watery acid)". Each copper oxide that reacts slides up into the pulp as a $\ce{Cu^2+}$ ion (tone `blue`) with a $\ce{H2O}$ (tone `teal`) above it; extra $\ce{H+}$ (tone `error`) appear near the top once the layer is gone. Right: `panel` (title "On the surface"): "$\ce{H+}$ added: …", "Copper oxide left: … of 6", "Made: … $\ce{Cu^2+}$ + … $\ce{H2O}$", then "Layer still dull", "Layer gone: shiny brass" or "Extra acid: … $\ce{H+}$". Under it a key to the four kinds of ball (copper oxide, copper ion, water, hydrogen ion) and "Each ball stands for billions."

**Body:**

Drag the slider to add hydrogen ions, $\ce{H+}$, from the tamarind. Each copper oxide on the surface takes <b>two</b> of them and becomes a copper ion, $\ce{Cu^2+}$, and a water molecule. Both drift off into the pulp.

Twelve $\ce{H+}$ clear all six. Keep adding and the extra acid has no oxide left to react with: it sits on the bare brass.

**Interaction:** `slider` H⁺ added, 0 to 16, step 2, start 0. Values: 4 → 4 of 6 left; 8 → 2 left; 12 → 0 left, shiny; 16 → 0 left, 4 extra H⁺.

**Changes:** `− the lamp` · `+ the brass surface under the pulp` · `+ slider: H⁺ added`

**Metrics:** cuo = live · hplus = live · extra = live

### Step 5 · The equation · derive

**Title:** Acid + metal oxide → salt + water

**Scene:** Top: $\ce{CuO + 2H+ -> Cu^2+ + H2O}$ (tone `result`). Left: `table` counting left / right: Cu 1, 1 · O 1, 1 · H 2, 2 · charge 2+, 2+. Right: `panel` (title "With the acid in tamarind"): "tartaric acid: $\ce{C4H6O6}$", "each molecule gives 2 $\ce{H+}$", "$\ce{CuO + C4H6O6 -> CuC4H4O6 + H2O}$", "base + acid → salt + water". Bottom: "The salt, copper tartrate, washes away with the pulp."

**Body:**

The change on the surface is $\ce{CuO + 2H+ -> Cu^2+ + H2O}$. Count it: one copper, one oxygen and two hydrogen on each side, and a charge of 2+ on each side. It balances.

The acid in tamarind is mostly <b>tartaric acid</b>, $\ce{C4H6O6}$, and each molecule can give two $\ce{H+}$. Written in full, acid + base gives a <b>salt and water</b>: neutralisation, the same as acid and alkali.

**Callout (tip):** Lemon juice works too, with citric acid. Any acid you can eat will do, because it is the $\ce{H+}$ that does the job.

**Changes:** `− the slider` · `+ the equation, counted` · `+ the full equation with tartaric acid`

**Metrics:** cuo = 0 of 6 · hplus = 12 · extra = none

### Step 6 · Rinse it off · insight

**Title:** Rinse the acid away when you are done

**Scene:** Left: the shiny lamp, "rinse and dry it" (tone `result`). Right: a brass pot (half-ellipse `polygon`) with a grey inner lining, "tin lining (kalai)", "brass pot for sour food".

**Body:**

Rinse the lamp well and dry it. Brass is part zinc, and zinc is <b>above hydrogen</b> in the reactivity series, so acid left on the bare metal slowly starts on the zinc.

This is also why brass and copper pots for sour food, like tamarind rasam, are traditionally lined with <b>tin</b> (kalai). Without it, the acid would carry copper into the food, and too much copper makes you ill.

**Callout (warn):** The acid cleans brass by reacting with the oxide, a base, not by eating the metal. Once the oxide is gone, though, leftover acid has only the metal to work on. Rinse it off.

**Changes:** `− the equations` · `+ the clean lamp` · `+ a tin-lined brass pot`

**Metrics:** cuo = 0 of 6 · hplus = 12 · extra = none

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The shiny lamp; `panel` (title "Rules"): "dull layer: copper oxide, a base", "acid + base → salt + water", "$\ce{CuO + 2H+ -> Cu^2+ + H2O}$".

**Body:**

- Brass goes dull as its copper joins with oxygen: a layer of <b>copper oxide</b>.
- Copper oxide is a base. The acid in tamarind neutralises it: $\ce{CuO + 2H+ -> Cu^2+ + H2O}$.
- Copper is below hydrogen, so the acid leaves the copper itself alone.
- Rinse the acid off afterwards: the zinc in brass does react with acid.
- Chemistry used: neutralisation; acids and metals.

**Callout (insight):** Copper roofs and statues turn green for a similar reason: the copper slowly reacts with air and water to make new compounds on its surface.

**Changes:** `− the pot` · `+ rules`

**Metrics:** cuo = 0 of 6 · hplus = 12 · extra = none

## Checks

- $\ce{2Cu + O2 -> 2CuO}$: Cu 2 = 2, O 2 = 2.
- $\ce{CuO + 2H+ -> Cu^2+ + H2O}$: Cu 1, O 1, H 2 each side; charge 2+ = 2+.
- $\ce{CuO + C4H6O6 -> CuC4H4O6 + H2O}$: Cu 1, C 4, H 6, O 7 each side.
- Model: 6 CuO × 2 H⁺ = 12 H⁺ to clear the layer.

## Visuals needed

- Lamp from `polygon`s and `rect`s with a brown overlay copy (`alpha`); tamarind lump `polygon`; tin-lined pot from two half-ellipse `polygon`s.
- Close-up: slab `rect`, pulp `rect`, `counter`s for CuO, Cu²⁺, H₂O and H⁺ with stable ids.
- `table` for the atom and charge count; `panel`s.
