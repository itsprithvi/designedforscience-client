---
id: titration-calculations
module: 07-mole-and-stoichiometry
title: Titration calculations
summary: A vinegar bottle says 5% acid. One titration and three lines of working tell you whether the label is true.
level: intermediate
minutes: 9
requires: [concentration, titration]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# Titration calculations

## Why this matters

In the titration lesson you learned to find a titre, the exact volume of alkali that neutralises an acid. That volume is only half the story. With concentration and the balanced equation, it becomes a number a food lab can act on: how much acid is really in a bottle of vinegar, a carton of milk or a factory's waste water.

## Goals

1. See that at the end point the moles of acid and alkali match the equation's ratio (ticks at step 3)
2. Use the three steps: $n = c \times V$ for the known solution, the mole ratio, $c = n \div V$ for the unknown (ticks at step 4)
3. Turn a concentration in mol/dm³ into g/dm³ to check a label (ticks at step 5)
4. Handle a 1 : 2 mole ratio, and use the mean of concordant titres (ticks at step 7)

## Misconceptions this lesson fixes

- **At the end point, equal volumes of acid and alkali have reacted** → 10.0 cm³ of vinegar needs 16.60 cm³ of alkali; it is the moles that match (step 3).
- **Acid and alkali always react 1 : 1** → sulfuric acid needs two sodium hydroxide for each acid; ignoring that doubles the answer (step 6).
- **Any titre will do, so use the first one** → the rough titre of 17.20 cm³ would make the vinegar look 4% stronger than it is (step 7).

## Metrics (HUD)

| key | label         | meaning                                            |
| --- | ------------- | -------------------------------------------------- |
| Vt  | Titre         | volume of alkali run in from the burette           |
| n   | Moles         | moles of the solution whose concentration you know |
| c   | Concentration | the concentration you are finding                  |

Constants and checks (python3): kit masses H 1.0, C 12.0, O 16.0, Na 23.0, S 32.1. $\ce{CH3COOH + NaOH -> CH3COONa + H2O}$: C 2 = 2, H 4 + 1 = 3 + 2, O 2 + 1 = 2 + 1, Na 1 = 1. $M(\ce{CH3COOH}) = 24 + 4 + 32 = 60.0$. Vinegar: 10.0 cm³ titrated with 0.500 mol/dm³ NaOH, titre 16.60 cm³: $n = 0.500 \times 0.01660 = 0.00830$ mol; ratio 1 : 1; $c = 0.00830 / 0.0100 = 0.830$ mol/dm³; $0.830 \times 60.0 = 49.8$ g/dm³ = 4.98 g per 100 cm³ ≈ 5%. Slider 0–24 cm³ in steps of 0.2: moles added $= 0.500 \times V / 1000$; at 16.6, 0.00830 mol. $\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}$: H 2 + 2 = 4, S 1, O 4 + 2 = 4 + 2, Na 2 = 2. 25.0 cm³ of 0.100 mol/dm³ NaOH = 0.00250 mol → 0.00125 mol $\ce{H2SO4}$ in 10.0 cm³ = 0.125 mol/dm³; wrong 0.250 (1 : 1), 0.500 (ratio upside down: 0.00500 mol), 0.00125 (moles). Results (as in `titration`, readings to 0.05 cm³): rough 17.20; runs 16.65, 16.55, 16.60, within 0.10 cm³ (concordant), mean $49.80 / 3 = 16.60$; with the rough titre $c = 0.500 \times 0.01720 / 0.0100 = 0.860$, $0.860 / 0.830 = 1.036$, "about 4% too high". Practice: $\ce{HCl + NaOH}$: $0.100 \times 0.0200 = 0.00200$ mol in 0.0250 dm³ = 0.0800 mol/dm³; 22.0 cm³ of 0.150 mol/dm³ HCl: 0.00330 mol in 25.0 cm³ = 0.132 mol/dm³; $\ce{H2SO4}$ 0.0500 mol/dm³, 20.0 cm³ = 0.00100 mol → 0.00200 mol NaOH in 25.0 cm³ = 0.0800 mol/dm³; volume of 0.200 mol/dm³ NaOH for 25.0 cm³ of 0.100 mol/dm³ $\ce{H2SO4}$: 0.00250 mol acid → 0.00500 mol NaOH → 0.0250 dm³ = 25.0 cm³; mean of 23.40, 23.30, 23.35 = 23.35 cm³.

## Storyboard

### Step 1 · Is the label true? · problem

**Title:** Is this vinegar really 5% acid?

**Scene:** Left: a vinegar bottle (built from `rect`s: body x 100–210, y 200–370; neck; cap) with a label "vinegar" and "5% acid" (tone `unknown`). Right: a burette (`glass` 'burette', x 560, jet tip y 230, h 210, fill 0.9) labelled "0.500 mol/dm³ NaOH" (starting at x 585, y 50), over a conical flask (`glass` 'conical', x 560, base y 390, fill 0.3) labelled "10.0 cm³ of vinegar" (y 415). Middle: `text` "titre: 16.60 cm³" (x 350, y 230) and "concentration = ?" (x 350, y 280, tone `unknown`).

**Body:**

A bottle of vinegar says it is <b>5% acid</b>: 5 g of ethanoic acid (acetic acid), $\ce{CH3COOH}$, in every 100 cm³. A food lab checks it with a titration.

10.0 cm³ of the vinegar, with a few drops of phenolphthalein, needs <b>16.60 cm³</b> of 0.500 mol/dm³ sodium hydroxide to reach the end point. <b>What is the acid's concentration, and is the label true?</b>

**Callout (concept):** The reaction is $\ce{CH3COOH + NaOH -> CH3COONa + H2O}$. Phenolphthalein stays colourless in acid and turns pink once there is a drop of alkali to spare.

**Changes:** `+ vinegar bottle` · `+ burette over a flask of vinegar` · `+ the titre and the question`

**Metrics:** Vt = 16.60 cm³ · n = ? · c = ?

### Step 2 · Count the moles · explore

**Title:** Moles of alkali, drop by drop

**Scene:** The bottle goes. Left: the burette and flask (same ids) move to x 180; the burette's level falls as alkali is added, and the flask's liquid rises and turns pink at 16.6 cm³. Right: `panel` (x 340, y 90, w 430): "NaOH added: $V$ cm³", "$n = 0.500 \times V \div 1000$", "$= x$ mol of NaOH" (highlighted), and a status line: "acid still left: colourless", "end point: moles of acid = moles of NaOH", or "past the end point: pink". Under it (y 330): `text` "each cm³ of alkali adds 0.000500 mol" (tone `muted`).

**Body:**

Drag the slider to run in sodium hydroxide. Every cm³ from the burette carries $0.500 \times 0.001 = 0.000500$ mol of $\ce{NaOH}$, and each $\ce{NaOH}$ uses up one acid molecule.

The flask turns pink at <b>16.6 cm³</b>, when the last acid is used up. At that moment the moles of $\ce{NaOH}$ added, $0.500 \times 0.0166 = 0.00830$ mol, <b>equal the moles of acid that were in the flask</b>.

**Callout (tip):** The burette turns a volume into moles for you, because you know the alkali's concentration. That is why the alkali must be a standard solution, made up accurately.

**Changes:** `− the bottle` · `+ moles-added card` · `~ burette and flask follow the slider` · `+ volume slider`

**Metrics:** Vt = 0 cm³ · n = 0 mol · c = ? (live: Vt and n follow the slider)

**Interaction:** `slider`: NaOH added $V$, 0 to 24 cm³ in steps of 0.2 (start 0). The burette level, flask level and colour (pink from 16.6 cm³), moles added and status line update.

### Step 3 · At the end point · predict

**Title:** What is equal at the end point?

**Scene:** The card goes. Left: the flask at the end point (faint pink) with two bars above it (`rect`s, 10 units of width per cm³): "vinegar 10.0 cm³" (w 100) and "NaOH 16.60 cm³" (w 166), at x 360, y 135 and 210, each with its name above it. Right of each bar, before the reveal, "? mol" (tone `unknown`); after the reveal "0.00830 mol" on both (tone `result`), and "moles match, 1 : 1" (y 280, tone `result`).

**Body:**

At the end point, 10.0 cm³ of vinegar has reacted with 16.60 cm³ of sodium hydroxide. The equation is $\ce{CH3COOH + NaOH -> CH3COONa + H2O}$.

At the end point, what is the same for the acid and the alkali?

After the reveal:

<b>The number of moles, in the ratio of the equation.</b> Here the ratio is 1 : 1, so 0.00830 mol of $\ce{NaOH}$ has met 0.00830 mol of acid. The volumes differ because the concentrations differ: the vinegar is more concentrated, so less of it holds the same number of moles.

**Callout (insight):** A titration counts particles, not cm³. The equation tells you how many of each must meet.

**Changes:** `− the card and slider` · `+ volume bars for acid and alkali` · `~ (after you answer) the moles appear`

**Metrics:** Vt = 16.60 cm³ · n = ? (after the answer: 0.00830 mol) · c = ?

**Interaction:** `predict`: "At the end point, the acid and the alkali have the same…" Choices: (a) "volume" (b) "concentration" (c) "number of moles, in the equation's ratio" ✔. Hint for (a): "Look at the bars: 10.0 cm³ of vinegar and 16.60 cm³ of alkali. The volumes are different." Hint for (b): "The concentrations can be anything. The indicator changes when one runs out of particles to react with."

### Step 4 · Three lines · derive

**Title:** From titre to concentration

**Scene:** The bars go. A row of four `card`s (w 150, h 70) at y 140, x centres 110, 300, 490, 680: "16.60 cm³ NaOH", "0.00830 mol NaOH", "0.00830 mol acid", "0.830 mol/dm³", with arrow labels above (y 82): "$n = c \times V$", "ratio 1 : 1", "$c = n \div V$". Under the gaps (y 230): "1. moles of known", "2. mole ratio", "3. c of unknown". Below: `panel` (x 160, y 270, w 480): "$n = 0.500 \times 0.01660 = 0.00830$ mol", "$c = 0.00830 \div 0.0100 = 0.830$ mol/dm³" (highlighted).

**Body:**

Every titration calculation takes three lines. <b>1.</b> Moles of the solution you know: $n = c \times V = 0.500 \times 0.01660 = 0.00830$ mol of $\ce{NaOH}$. <b>2.</b> The mole ratio from the equation, 1 : 1: 0.00830 mol of acid.

<b>3.</b> Concentration of the unknown: $c = n \div V = 0.00830 \div 0.0100 = $ <b>0.830 mol/dm³</b>. It is the reacting-mass method from earlier, with $c \times V$ in place of mass ÷ molar mass.

**Callout (tip):** Write every volume in dm³ before you use it: 16.60 cm³ = 0.01660 dm³ and 10.0 cm³ = 0.0100 dm³.

**Changes:** `− the bars` · `+ four cards: known → moles → moles → unknown` · `+ the working`

**Metrics:** Vt = 16.60 cm³ · n = 0.00830 mol · c = 0.830 mol/dm³

### Step 5 · Check the label · technique

**Title:** 0.830 mol/dm³ in grams

**Scene:** The cards go. Left: the vinegar bottle from step 1 (same ids), its label now "5% acid ✓" (tone `result`). Right: `panel` (x 330, y 100, w 440): "$M(\ce{CH3COOH}) = 60.0$ g/mol", "$0.830 \times 60.0 = 49.8$ g/dm³", "in 100 cm³: $49.8 \div 10 = 4.98$ g", "4.98 g per 100 cm³ ≈ 5%" (highlighted).

**Body:**

The label is in grams, so turn moles into grams. Ethanoic acid has $M = 60.0$ g/mol, so 0.830 mol/dm³ is $0.830 \times 60.0 = $ <b>49.8 g/dm³</b>.

100 cm³ is a tenth of a dm³, so it holds 4.98 g of acid: <b>5% to the nearest whole number</b>. The label is true.

**Callout (tip):** Concentration in g/dm³ = concentration in mol/dm³ × molar mass. It works the other way too: divide g/dm³ by $M$.

**Changes:** `− the cards` · `+ the vinegar bottle again` · `+ grams working` · `~ the label gets a tick`

**Metrics:** Vt = 16.60 cm³ · n = 0.00830 mol · c = 49.8 g/dm³

### Step 6 · A 1 : 2 acid · technique

**Title:** How concentrated is the sulfuric acid?

**Scene:** The bottle and panel go. Top: "$\ce{H2SO4 + 2NaOH -> Na2SO4 + 2H2O}$" (size 22, y 40). The card row (same ids) with new values: "25.0 cm³ NaOH", "0.00250 mol NaOH", "? mol acid", "? mol/dm³"; arrow labels "$n = c \times V$", "ratio 2 : 1, so ÷ 2", "÷ 0.0100 dm³". Under them (y 290): "0.100 mol/dm³ NaOH · 10.0 cm³ of acid needed" (tone `muted`). After the reveal the last cards read "0.00125 mol acid" and "0.125 mol/dm³" (tone `result`).

**Body:**

25.0 cm³ of 0.100 mol/dm³ sodium hydroxide is neutralised by 10.0 cm³ of sulfuric acid. Each $\ce{H2SO4}$ reacts with <b>two</b> $\ce{NaOH}$.

What is the concentration of the sulfuric acid, in mol/dm³?

After the reveal:

<b>0.125 mol/dm³.</b> $n(\ce{NaOH}) = 0.100 \times 0.0250 = 0.00250$ mol. Two alkali for each acid, so $0.00250 \div 2 = 0.00125$ mol of $\ce{H2SO4}$. $c = 0.00125 \div 0.0100 = 0.125$ mol/dm³.

**Callout (warn):** Don't assume 1 : 1. Read the ratio from the balanced equation every time: here a 1 : 1 guess gives 0.250 mol/dm³, twice the real answer.

**Changes:** `~ the cards: sulfuric acid` · `+ the 1 : 2 equation` · `~ (after you answer) the acid cards fill in`

**Metrics:** Vt = 10.0 cm³ · n = 0.00250 mol · c = ? (after the answer: 0.125 mol/dm³)

**Interaction:** `input`: "Concentration of $\ce{H2SO4}$: … mol/dm³" Answer 0.125, tolerance 0.002. Hint for 0.25: "That treats the reaction as 1 : 1. Each acid needs two NaOH, so halve the moles." Hint for 0.5: "The ratio is the other way round: there are half as many acid moles as NaOH moles, not twice as many." Hint for 0.00125: "That is the moles of acid. Divide by the acid's volume, 0.0100 dm³." Other: "Moles of NaOH = 0.100 × 0.0250. Halve for the acid, then divide by 0.0100 dm³."

### Step 7 · Which titre? · insight

**Title:** Use the mean of the concordant titres

**Scene:** The cards go. Left: `table` (x 40, y 80, columns 150, 120): "run | titre (cm³)"; "rough | 17.20"; "1 | 16.65"; "2 | 16.55"; "3 | 16.60"; "mean of 1–3 | 16.60" (last row highlighted). Right: two `panel`s: "with the mean" (x 390, y 80, w 380): "$c = 0.500 \times 0.01660 \div 0.0100$", "= 0.830 mol/dm³" (highlighted); "with the rough titre" (x 390, y 230, w 380): "$c = 0.500 \times 0.01720 \div 0.0100$", "= 0.860 mol/dm³: 4% too high".

**Body:**

As in the titration lesson, the first, rough run overshoots, and you repeat until the titres are <b>concordant</b>, within 0.10 cm³ of each other. Runs 1–3 are 16.65, 16.55 and 16.60 cm³; their mean is <b>16.60 cm³</b>, the titre used all through this lesson.

Using the rough 17.20 cm³ instead would give 0.860 mol/dm³: the vinegar would seem about 4% stronger than it really is. The care at the burette decides the answer in the calculation.

**Callout (tip):** Measure the vinegar with a pipette and a pipette filler, never by mouth, and wear goggles: 0.500 mol/dm³ sodium hydroxide harms eyes.

**Changes:** `~ the cards: replaced by a results table` · `+ answers with the mean and with the rough titre`

**Metrics:** Vt = 16.60 cm³ (mean) · n = 0.00830 mol · c = 0.830 mol/dm³

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the four cards from step 4 in a column (x 170, w 260; y 90, 170, 250, 330) with arrows between them: "known: $c$ and $V$", "$n = c \times V$", "× mole ratio", "unknown: $c = n \div V$". Right: `panel` "Rules" (x 420, y 60, w 355): "End point: moles match the ratio", "1. $n = c \times V$ (known)", "2. use the equation's ratio", "3. $c = n \div V$ (unknown)", "Volumes in dm³ (cm³ ÷ 1000)", "g/dm³ = mol/dm³ × M".

**Body:**

<ul class="takeaways"><li>At the end point, the moles of acid and alkali match the <b>ratio in the balanced equation</b>, not their volumes.</li><li>Three lines: <b>$n = c \times V$</b> for the solution you know; × the mole ratio; <b>$c = n \div V$</b> for the unknown.</li><li>Put every volume in dm³: 16.60 cm³ = 0.01660 dm³.</li><li>Multiply mol/dm³ by the molar mass to get g/dm³: the vinegar's 0.830 mol/dm³ is 49.8 g/dm³, about 5%.</li><li>Use the mean of concordant titres, and check the ratio: sulfuric acid reacts 1 : 2 with sodium hydroxide.</li></ul>

**Callout (next):** Next: you can now count particles by mass, by gas volume and in solution. The next module looks inside the atom to see why elements behave as they do.

**Changes:** `− the results table` · `+ the method as a column of cards` · `+ recap card`

**Metrics:** Vt = 16.60 cm³ · n = 0.00830 mol · c = 0.830 mol/dm³

## Recap

- At the end point, moles of acid and alkali are in the equation's ratio.
- Step 1: $n = c \times V$ for the known solution.
- Step 2: use the mole ratio from the balanced equation.
- Step 3: $c = n \div V$ for the unknown; volumes in dm³.
- g/dm³ = mol/dm³ × molar mass; use the mean of concordant titres.

## Practice

1. 25.0 cm³ of sodium hydroxide is neutralised by 20.0 cm³ of 0.100 mol/dm³ hydrochloric acid, $\ce{HCl + NaOH -> NaCl + H2O}$. What is the concentration of the sodium hydroxide? — **Answer:** 0.0800 mol/dm³ — _Why:_ $n(\ce{HCl}) = 0.100 \times 0.0200 = 0.00200$ mol → 0.00200 mol NaOH; $0.00200 \div 0.0250 = 0.0800$ mol/dm³.
2. 25.0 cm³ of an alkali needs 22.0 cm³ of 0.150 mol/dm³ HCl (1 : 1). What is the alkali's concentration? — **Answer:** 0.132 mol/dm³ — _Why:_ $0.150 \times 0.0220 = 0.00330$ mol; $0.00330 \div 0.0250 = 0.132$ mol/dm³.
3. 20.0 cm³ of 0.0500 mol/dm³ sulfuric acid neutralises 25.0 cm³ of sodium hydroxide. What is the concentration of the sodium hydroxide? — **Answer:** 0.0800 mol/dm³ — _Why:_ $n(\ce{H2SO4}) = 0.0500 \times 0.0200 = 0.00100$ mol → $2 \times 0.00100 = 0.00200$ mol NaOH; $0.00200 \div 0.0250 = 0.0800$ mol/dm³.
4. What volume of 0.200 mol/dm³ sodium hydroxide neutralises 25.0 cm³ of 0.100 mol/dm³ sulfuric acid? — **Answer:** 25.0 cm³ — _Why:_ acid: $0.100 \times 0.0250 = 0.00250$ mol → 0.00500 mol NaOH; $V = 0.00500 \div 0.200 = 0.0250$ dm³ = 25.0 cm³.
5. A student's titres are 24.50 (rough), 23.40, 23.30 and 23.35 cm³. Which titre goes into the calculation? — **Answer:** 23.35 cm³ — _Why:_ leave out the rough run; 23.40, 23.30 and 23.35 are within 0.10 cm³, and their mean is $70.05 \div 3 = 23.35$ cm³.

## Visuals needed

- `glass`: burette (level falls with the slider) over a conical flask (level rises; colourless, then faint pink with phenolphthalein).
- Vinegar bottle built from `rect`s and `text`.
- Volume bars as `rect`s; `card`s and arrow `segment`s for the three-line method (same ids between steps 4, 6 and 8); `table` of titres; `panel`s for working.

## Next up

`line-spectra`: with particles counted every way, the next module looks inside the atom, starting with the coloured lines each element gives out when heated.
