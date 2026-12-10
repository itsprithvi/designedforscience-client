---
id: neutralisation
module: 05-acids-bases-salts
title: 'Neutralisation: acid + base → salt + water'
summary: Mix a burning acid with a burning alkali in the right amounts and you get salty water. Watch the ions that make it happen.
level: beginner
minutes: 9
requires: [ph-scale, balancing-equations]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Neutralisation: acid + base → salt + water

## Why this matters

Hydrochloric acid burns skin. So does sodium hydroxide. Yet if you mix them in exactly the right amounts, you get salt water: the same salt you sprinkle on food. The same reaction calms acidity in your stomach and fixes sour soil on a farm.

## Goals

1. Follow the pH as an alkali is added to an acid (ticks at step 2)
2. Say that acid + base → salt + water (ticks at step 3)
3. Write and balance the equation, and show that $\ce{H+ + OH- -> H2O}$ is the real change (ticks at step 4)
4. Name the salt made by any acid and base (ticks at step 5)
5. Give everyday uses of neutralisation (ticks at step 6)

## Misconceptions this lesson fixes

- **The pH rises steadily as you add alkali** → it barely moves until almost all the acid is gone, then jumps (step 2).
- **When an acid and a base cancel, nothing is left** → the atoms are all still there, as salt and water (step 3).
- **"Salt" means table salt** → a salt is any compound made this way, and some salts are poisonous (step 6).

## Metrics (HUD)

| key   | label        | meaning                                   |
| ----- | ------------ | ----------------------------------------- |
| added | Alkali added | cm³ of sodium hydroxide added to the acid |
| ph    | pH           | the pH of the mixture                     |
| salt  | Salt made    | the salt that forms                       |

Checked (python3): 10 cm³ of dilute hydrochloric acid (pH 1, that is 0.1 mol/dm³) with sodium hydroxide of the same concentration. pH after 0, 2, 4, 6, 8, 10, 12, 14 cm³: 1.00, 1.18, 1.37, 1.60, 1.95, 7, 11.96, 12.22, shown as 1.0, 1.2, 1.4, 1.6, 2.0, 7.0, 12.0, 12.2. Model: 1 counter = 2 cm³'s worth, so 5 $\ce{H+}$ and 5 $\ce{Cl-}$; each 2 cm³ adds one $\ce{Na+}$ and one $\ce{OH-}$. Equations (atoms each side): $\ce{NaOH + HCl -> NaCl + H2O}$ Na 1/1, O 1/1, H 2/2, Cl 1/1. $\ce{2NaOH + H2SO4 -> Na2SO4 + 2H2O}$ Na 2/2, O 6/6, H 4/4, S 1/1. $\ce{KOH + HNO3 -> KNO3 + H2O}$ K 1/1, O 4/4, H 2/2, N 1/1. $\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$ Mg 1/1, O 2/2, H 4/4, Cl 2/2. Ionic: $\ce{H+ + OH- -> H2O}$, charge 0 = 0. Practice 5: same concentrations, so 25 cm³ of alkali for 25 cm³ of acid.

## Storyboard

### Step 1 · Acid meets alkali · problem

**Title:** What happens when an acid meets an alkali?

**Scene:** Left: a beaker of "hydrochloric acid" (`glass` beaker, x 120, red universal-indicator colour) with "pH 1" under its label; next to it a beaker of "sodium hydroxide" (x 330, purple) with "pH 13". An arrow `segment` labelled "mix" points right to a third beaker (x 650) labelled "mixed" with a "?" (tone `unknown`) under it and a "?" in the liquid.

**Body:**

Dilute hydrochloric acid has a pH of 1. Dilute sodium hydroxide, an alkali, has a pH of 13. Both burn skin, so both are handled with goggles and gloves.

Pour one into the other in the right amounts and something surprising happens. What do they turn into, and what is the pH at the end?

**Callout (concept):** Last lesson: acids are full of $\ce{H+}$ ions, alkalis are full of $\ce{OH-}$ ions.

**Changes:** `+ acid at pH 1` · `+ alkali at pH 13` · `+ the mixture, with a ?`

**Metrics:** added = ? · ph = ? · salt = ?

### Step 2 · Add the alkali · explore

**Title:** Each $\ce{OH-}$ meets an $\ce{H+}$ and they become water

**Scene:** Left: a big beaker (`glass` beaker, base (210, 390), 320 × 280) of "hydrochloric acid + universal indicator", tinted with the mixture's colour. Inside, a model of the ions (`counter`, r 18): 5 $\ce{H+}$ (tone `error`) in the top row and 5 $\ce{Cl-}$ (tone `result`) below them. A slider adds sodium hydroxide, 0–14 cm³ in steps of 2: each step adds one $\ce{Na+}$ (tone `given`) and one $\ce{OH-}$. Each $\ce{OH-}$ joins an $\ce{H+}$, which turns into $\ce{H2O}$ (tone `teal`). Past 10 cm³, spare $\ce{OH-}$ (tone `blue`) appear. Right: a `panel` (x 400, w 370) titled "In the beaker": "Sodium hydroxide added: V cm³", "H⁺ left: n", "OH⁻ left: m", "pH p" (highlighted), and below it the `phScale` (x 400, w 375) with a pointer.

**Body:**

Drag the slider to add sodium hydroxide. Every hydroxide ion, $\ce{OH-}$, grabs a hydrogen ion, $\ce{H+}$, and the two become a <b>water molecule</b>, $\ce{H2O}$.

At 10 cm³ every $\ce{H+}$ is used up and nothing is spare: the liquid is <b>neutral</b>, pH 7. Add more and spare $\ce{OH-}$ make it alkaline. This cancelling is called <b>neutralisation</b>.

**Callout (insight):** The pH hardly moves at first: with only one $\ce{H+}$ in five left, it is still pH 2. The pH scale counts in tens, so it jumps only when the last of the acid goes.

**Changes:** `− three small beakers` · `+ big beaker of acid with its ions` · `+ slider: sodium hydroxide added` · `+ pH scale`

**Metrics:** added = 0 cm³ · ph = 1.0 · salt = ? (live: 2 → 1.2; 4 → 1.4; 6 → 1.6; 8 → 2.0; 10 → 7.0; 12 → 12.0; 14 → 12.2)

**Interaction:** `slider`: sodium hydroxide added, 0–14 cm³ in steps of 2 (starts at 0). The ions, the liquid colour, the panel, the pointer and the metrics update.

### Step 3 · What is left? · predict

**Title:** Boil off the water. What is left in the dish?

**Scene:** The beaker goes. An evaporating dish (`polygon`, centre x 400, rim at y 250) on a tripod (`segment`s) over a gentle Bunsen flame (`burner` bunsen, base (400, 420), flame 0.5). In the dish, the neutral liquid (pale, tone `blue`); label "the neutral liquid, pH 7" (left of the dish). After the reveal: the liquid is gone and small white crystals (`counter`, tone `muted`) sit in the dish; label "white crystals: sodium chloride".

**Body:**

Take the liquid made at exactly 10 cm³, pH 7. Heat it gently in an evaporating dish until all the water has gone. What will you find?

After the reveal:

<b>White crystals of salt</b>: sodium chloride, $\ce{NaCl}$, the same compound as table salt. The $\ce{Na+}$ from the alkali and the $\ce{Cl-}$ from the acid were in the water all along. Take the water away and they pack together into crystals.

So an acid and a base don't vanish. They make a <b>salt and water</b>.

**Callout (concept):** Wear goggles while evaporating, and never taste a salt made in a lab: it may hold traces of acid or alkali.

**Changes:** `− beaker, panel and scale` · `+ evaporating dish over a gentle flame` · `~ (after you answer) the water goes; white crystals appear`

**Metrics:** added = 10 cm³ · ph = 7.0 · salt = ? (after the reveal: salt = sodium chloride)

**Interaction:** `predict`: "After all the water has boiled off, the dish holds…" Choices: (a) "nothing: the acid and alkali destroyed each other" (b) "a mixture of acid crystals and alkali crystals" (c) "white crystals of a new substance: a salt" ✔. Hint for (a): "Atoms are never destroyed. The Na⁺ and Cl⁻ ions were still in the water." Hint for (b): "The H⁺ and OH⁻ joined to make water. Without them, it is not an acid or an alkali any more."

### Step 4 · The equation · derive

**Title:** Acid + base → salt + water, atom by atom

**Scene:** Top: `text` "sodium hydroxide + hydrochloric acid → sodium chloride + water" and, under it, the equation $\ce{NaOH + HCl -> NaCl + H2O}$ (size 26). Left: a `table` (x 40, y 160) counting atoms: "Atom", "Left", "Right": Na 1 1, O 1 1, H 2 2, Cl 1 1. Right: a `panel` (x 420, w 350) titled "The real change": "$\ce{H+ + OH- -> H2O}$" (highlighted), "$\ce{Na+}$ and $\ce{Cl-}$ don't change", "Dry them out: $\ce{NaCl}$ crystals".

**Body:**

Write it as an equation. Count each kind of atom on both sides: one Na, one O, two H and one Cl on each side. It <b>balances</b>, so no atoms are made or lost.

The only real change is $\ce{H+ + OH- -> H2O}$: the acid's hydrogen ion and the alkali's hydroxide ion join to make water. The other two ions, $\ce{Na+}$ and $\ce{Cl-}$, are the <b>salt</b>.

**Callout (concept):** A salt is the compound made when the hydrogen of an acid is replaced by a metal. Here sodium takes the place of the hydrogen in HCl.

**Changes:** `− dish and burner` · `+ word equation and balanced equation` · `+ atom count` · `+ the real change`

**Metrics:** added = 10 cm³ · ph = 7.0 · salt = sodium chloride

### Step 5 · Naming salts · technique

**Title:** The metal comes from the base, the ending from the acid

**Scene:** Top: the word equation and balanced equation for the chosen pair (`text`, size 18 and 24). Left: a `table` (x 40, y 170) "Acid" → "Salt ends in": "hydrochloric acid" → "chloride", "sulfuric acid" → "sulfate", "nitric acid" → "nitrate", with the current acid's row highlighted. Right: a `panel` (x 460, w 310) titled "The salt": "Metal from the base: …", "Ending from the acid: …", "Salt: …" (highlighted). A `toggle` picks the pair:

- **NaOH + HCl:** $\ce{NaOH + HCl -> NaCl + H2O}$; sodium · chloride · sodium chloride.
- **NaOH + H₂SO₄:** $\ce{2NaOH + H2SO4 -> Na2SO4 + 2H2O}$; sodium · sulfate · sodium sulfate.
- **KOH + HNO₃:** $\ce{KOH + HNO3 -> KNO3 + H2O}$; potassium · nitrate · potassium nitrate.
- **Mg(OH)₂ + HCl:** $\ce{Mg(OH)2 + 2HCl -> MgCl2 + 2H2O}$; magnesium · chloride · magnesium chloride (the antacid in your stomach).

**Body:**

Switch between the pairs. The salt's name has two parts: the <b>metal from the base</b>, then an ending from the acid. Hydrochloric acid makes chlorides, sulfuric acid makes sulfates and nitric acid makes nitrates.

Every equation still balances. Sulfuric acid, $\ce{H2SO4}$, has two hydrogens to replace, so it needs two $\ce{NaOH}$ and makes two waters.

**Callout (tip):** Check a balanced equation by counting each atom on both sides, as in the last step.

**Changes:** `~ the equation is for the chosen pair` · `+ acid-to-ending table` · `+ switch: four acid and base pairs`

**Metrics:** added = – · ph = 7.0 · salt = sodium chloride (live: sodium sulfate; potassium nitrate; magnesium chloride)

**Interaction:** `toggle`: "NaOH + HCl", "NaOH + H₂SO₄", "KOH + HNO₃", "Mg(OH)₂ + HCl". The equations, the highlighted table row, the panel and the `salt` metric change.

### Step 6 · Everyday uses · insight

**Title:** Neutralisation at home, on the farm and in your mouth

**Scene:** A `table` (x 40, y 60, columns 380 and 340): "Problem" / "Base that fixes it": "acidity after a spicy meal" / "antacid, $\ce{Mg(OH)2}$"; "soil too acidic for crops" / "chuna (slaked lime), $\ce{Ca(OH)2}$"; "acid from sweets attacks teeth" / "toothpaste (alkaline)"; "ant bite (methanoic acid)" / "baking soda paste". Below: `text` "Neutralisation gives out heat: the beaker gets warm."

**Body:**

Too much stomach acid? An antacid neutralises some of it. Soil too acidic for crops? Farmers spread chuna, slaked lime. After sweets, bacteria in your mouth make acid that attacks teeth; alkaline toothpaste neutralises it.

Neutralisation also gives out <b>heat</b>: mix an acid and an alkali and the beaker gets slightly warm.

**Callout (warn):** "Salt" does not only mean table salt. Any compound made from an acid and a base is a salt, and many are harmful: copper sulfate is poisonous.

**Changes:** `− equations and panel` · `+ table of everyday neutralisations`

**Metrics:** added = – · ph = towards 7 · salt = depends on the acid and base

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The big beaker from step 2 at 10 cm³: pH 7, holding 5 $\ce{H2O}$, 5 $\ce{Cl-}$ and 5 $\ce{Na+}$. Right: `text` lines "acid + base → salt + water", "$\ce{H+ + OH- -> H2O}$", "salt = metal + acid ending", "neutral: pH 7".

**Body:**

- <b>Neutralisation:</b> acid + base → salt + water.
- The real change is $\ce{H+ + OH- -> H2O}$. The other ions make the salt.
- At exactly the right amount the mixture is neutral, pH 7. The pH jumps there.
- A salt is named from the metal in the base and the acid: chloride, sulfate, nitrate.
- Antacids, chuna on soil and toothpaste all work by neutralisation.

**Callout (next):** Next: acids also react with metals and with carbonates like marble. What gas fizzes out?

**Changes:** `− table` · `+ the neutral beaker` · `+ the rules`

**Metrics:** added = 10 cm³ · ph = 7.0 · salt = sodium chloride

## Recap

- Acid + base → salt + water.
- The real change is $\ce{H+ + OH- -> H2O}$; the leftover metal ion and acid ion make the salt.
- With exactly the right amounts the mixture is neutral (pH 7); the pH jumps near that point.
- Hydrochloric acid makes chlorides, sulfuric acid sulfates, nitric acid nitrates.
- Neutralisation gives out heat and has many everyday uses.

## Practice

1. Which salt forms when potassium hydroxide neutralises hydrochloric acid? — **Answer:** potassium chloride, $\ce{KCl}$ — _Why:_ potassium from the base, chloride from hydrochloric acid: $\ce{KOH + HCl -> KCl + H2O}$.
2. Balance: $\ce{? NaOH + H2SO4 -> Na2SO4 + ? H2O}$. — **Answer:** 2 and 2 — _Why:_ two Na on the right need $\ce{2NaOH}$; then there are 4 H on the left, so $\ce{2H2O}$.
3. You add sodium hydroxide to acid containing universal indicator until there is too much. What colours do you see, in order? — **Answer:** red, then green, then blue-purple — _Why:_ acidic (red), neutral at pH 7 (green), then alkaline once OH⁻ is spare (blue to purple).
4. Why do farmers spread chuna (slaked lime, $\ce{Ca(OH)2}$) on acidic soil? — **Answer:** it is a base that neutralises the acid in the soil — _Why:_ its $\ce{OH-}$ ions join the soil's $\ce{H+}$ to make water, raising the pH towards 7.
5. 10 cm³ of an acid is neutralised by 10 cm³ of an alkali. How much of the same alkali neutralises 25 cm³ of the same acid? — **Answer:** 25 cm³ — _Why:_ 2.5 times as much acid has 2.5 times as many $\ce{H+}$, so it needs 2.5 × 10 cm³ = 25 cm³ of alkali.

## Visuals needed

- `glass` (beaker): acid, alkali and mixture coloured with `phColor`; the big beaker in step 2 tinted with the mixture's pH.
- `counter`: ions $\ce{H+}$ (tone `error`), $\ce{Cl-}$ (tone `result`), $\ce{Na+}$ (tone `given`), $\ce{OH-}$ (tone `blue`) and water $\ce{H2O}$ (tone `teal`), keeping ids so an $\ce{H+}$ turns into water in place.
- `phScale`: a short scale (w 375) with a pointer that follows the slider.
- Evaporating dish (new): a bowl built from a `polygon` (half an ellipse), on a tripod of `segment`s over a `burner`; crystals as small `counter`s.
- `table`: atom count, acid endings, everyday uses; `panel`: the beaker readings, the real change and the salt name.

## Next up

`acids-and-metals`: acids also react with metals, giving a salt and hydrogen, and with carbonates, giving a salt, water and carbon dioxide.
