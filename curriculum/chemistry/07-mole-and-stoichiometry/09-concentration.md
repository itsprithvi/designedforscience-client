---
id: concentration
module: 07-mole-and-stoichiometry
title: Concentration and molarity
summary: Less sugar can taste sweeter. Concentration says how much is dissolved in each litre, and chemists count it in moles.
level: intermediate
minutes: 9
requires: [molar-mass, solutions-and-solubility]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# Concentration and molarity

## Why this matters

A glass of sherbet, a packet of ORS and a bottle of lab acid all raise the same question: how strong is it? The answer is not how much solute you added, but how much there is in each litre. Chemists count that in moles, so they can tell how many particles are in any volume they pour.

## Goals

1. See that concentration depends on both the amount of solute and the volume of solution (ticks at step 2)
2. Use concentration in mol/dm³: $c = n \div V$ (ticks at step 3)
3. Make up a solution and find its concentration, with volumes in dm³ (ticks at step 5)
4. Find moles from concentration and volume, $n = c \times V$, and use it for dilution (ticks at step 7)

## Misconceptions this lesson fixes

- **More solute always means a more concentrated solution** → 10 g of sugar in 100 cm³ is sweeter than 30 g in 500 cm³ (step 2).
- **Pouring out part of a solution makes it weaker** → the cup has the same concentration as the jug; only the amount changes (step 4).
- **Volume in cm³ can go straight into $c = n \div V$** → it must be in dm³; 0.100 mol in 250 cm³ is 0.400 mol/dm³, not 0.0004 (step 5).

## Metrics (HUD)

| key | label         | meaning                               |
| --- | ------------- | ------------------------------------- |
| n   | Moles         | moles of solute (or its mass)         |
| V   | Volume        | volume of solution                    |
| c   | Concentration | how much solute in each dm³ (1 litre) |

Constants and checks (python3): 1 dm³ = 1 litre = 1000 cm³; kit masses H 1.0, C 12.0, O 16.0, Na 23.0, Cl 35.5. Sherbet: $10 / 0.100 = 100$ g/dm³; $30 / 0.500 = 60$ g/dm³. Sliders: $m$ 5–30 g, $V$ 100–500 cm³ in steps of 100; $c = m / (V / 1000)$, from 10 g/dm³ (5 g in 500) to 300 g/dm³ (30 g in 100). ORS (WHO formula): 13.5 g of glucose per litre; $M(\ce{C6H12O6}) = 72 + 12 + 96 = 180.0$; $13.5 / 180 = 0.075$ mol/dm³ (WHO lists glucose as 75 mmol/L). Half of 1.00 dm³: 0.0375 mol in 0.500 dm³ = 0.075 mol/dm³. $M(\ce{NaCl}) = 58.5$; $5.85 / 58.5 = 0.100$ mol; $0.100 / 0.250 = 0.400$ mol/dm³; wrong $0.100 / 250 = 0.0004$. $n = 0.100 \times 25.0 / 1000 = 0.00250$ mol; wrong: 2.5 (no ÷ 1000), $0.100 / 0.0250 = 4$, $25.0 / 0.100 = 250$. Dilution: $1.00 \times 10 / 1000 = 0.0100$ mol; $0.0100 / 0.100 = 0.100$ mol/dm³; $c_1V_1 = c_2V_2$: $1.00 \times 10 = 0.100 \times 100$. Practice: $0.5 / 2.0 = 0.25$ mol/dm³; $0.200 \times 0.500 = 0.100$ mol × 40.0 = 4.00 g NaOH ($M = 23 + 16 + 1 = 40.0$); $0.0500 / 0.250 = 0.200$ dm³ = 200 cm³; $2.00 \times 25 / 0.500 = 100$ cm³; 9.81 g $\ce{H2SO4}$ ($M = 2.0 + 32.1 + 64.0 = 98.1$) = 0.100 mol in 0.500 dm³ = 0.200 mol/dm³.

## Storyboard

### Step 1 · Which is sweeter? · problem

**Title:** Which drink is sweeter?

**Scene:** Left: a small glass (`glass` 'beaker', w 100, h 130, x 220, base y 320, fill 0.75, pale yellow) labelled "glass A" and "10 g of sugar in 100 cm³" (y 350, 380). Right: a jug (`glass` 'beaker', w 170, h 220, x 560, base y 320, fill 0.8) labelled "jug B" and "30 g of sugar in 500 cm³". Top: `text` "sweeter: A or B?" (y 60, tone `unknown`).

**Body:**

Two drinks of nimbu pani. Glass A has <b>10 g of sugar</b> stirred into 100 cm³. Jug B has <b>30 g of sugar</b> in 500 cm³, three times as much sugar.

Which one tastes sweeter? Each sip you take is a small volume, so think about how much sugar is in each sip.

**Callout (concept):** A solution is a solute (here sugar) dissolved in a solvent (here water). 100 cm³ is about half a glass.

**Changes:** `+ glass A` · `+ jug B` · `+ the question`

**Metrics:** n = ? · V = ? · c = ?

### Step 2 · Mass and volume · explore

**Title:** Sugar per litre

**Scene:** The two drinks go. Left: one beaker (`glass` 'beaker', w 200, h 300, x 220, base y 380) whose liquid height follows the volume ($V \div 500 \times 0.9$ of the beaker); sugar particles (`counter`s, r 6, tone `accent`) spread through the liquid, one for every 2.5 g. Right: `panel` (x 400, y 110, w 370): "sugar: $m$ g", "solution: $V$ cm³ $= V \div 1000$ dm³", "concentration = mass ÷ volume", "= $c$ g/dm³" (highlighted).

**Body:**

Drag the sliders. More sugar packs more particles into the same liquid; more water spreads the same particles out. What you taste depends on <b>how crowded</b> the particles are: the mass in each litre.

Glass A: $10 \div 0.100 = 100$ g/dm³. Jug B: $30 \div 0.500 = 60$ g/dm³. So <b>glass A is sweeter</b>, though it has less sugar. This is the <b>concentration</b>: the amount of solute in each dm³ of solution.

**Callout (tip):** Divide cm³ by 1000 to get dm³. 100 cm³ is 0.100 dm³.

**Changes:** `− two drinks` · `+ beaker with sugar particles` · `+ concentration card` · `+ sugar and volume sliders`

**Metrics:** n = 10 g · V = 100 cm³ · c = 100 g/dm³ (live: follow the sliders)

**Interaction:** `slider` ×2: sugar $m$, 5 to 30 g in steps of 5 (start 10); volume $V$, 100 to 500 cm³ in steps of 100 (start 100). The liquid height, the number of particles and $c = m \div (V \div 1000)$ update.

### Step 3 · Moles per litre · derive

**Title:** Count the particles: mol/dm³

**Scene:** The panel changes. The beaker (same ids) holds 1.00 dm³ (fill 0.9) with 12 particles, labelled "ORS made up to 1.00 dm³" (y 410). Right: `panel` (x 400, y 80, w 370): "glucose in the packet: 13.5 g", "$M(\ce{C6H12O6}) = 180$ g/mol", "$n = 13.5 \div 180 = 0.075$ mol", "$c = n \div V = 0.075 \div 1.00$", "$c$ = 0.075 mol/dm³" (highlighted). Under it (y 330): "$n = c \times V$ · $V = n \div c$" (tone `muted`).

**Body:**

Reactions happen between particles, so chemists measure concentration in <b>moles per dm³</b>, written mol/dm³ (also mol/L, or M for "molar"). It is the moles of solute divided by the volume of solution: <b>$c = n \div V$</b>.

A packet of ORS, oral rehydration salts, made up to 1 litre, holds 13.5 g of glucose. That is $13.5 \div 180 = 0.075$ mol, so the glucose concentration is <b>0.075 mol/dm³</b>. Rearranged, $n = c \times V$ gives the moles in any volume you pour.

**Callout (tip):** ORS is a mix of glucose and salts given for diarrhoea and dehydration. The amounts are set carefully, which is why the packet says exactly how much water to use.

**Changes:** `~ beaker: 1.00 dm³ of ORS` · `+ moles-per-litre working` · `+ the rearranged forms`

**Metrics:** n = 0.075 mol · V = 1.00 dm³ · c = 0.075 mol/dm³

### Step 4 · Pour half · predict

**Title:** Pour half the ORS into a glass

**Scene:** The panel goes. The jug (left, x 230) now holds 0.500 dm³ (fill 0.45) with 6 particles; a tall glass (`glass` 'beaker', w 100, h 300, x 560, base y 380, fill 0.9) holds the other 0.500 dm³, with "?" inside before the reveal. Labels (y 410): "jug: 0.500 dm³" and "glass: 0.500 dm³". After the reveal the other 6 particles appear in the glass (they slide across from the jug, same ids), and "0.075 mol/dm³" appears above both (y 50, tone `result`).

**Body:**

You pour exactly half of the 1 litre of ORS into a tall glass, so each holds 0.500 dm³.

What is the glucose concentration in the glass?

After the reveal:

<b>The same, 0.075 mol/dm³.</b> The glass has half the glucose, 0.0375 mol, but also half the volume: $0.0375 \div 0.500 = 0.075$ mol/dm³. Every sip has as many glucose particles as before. Only adding or removing water changes the concentration.

**Callout (insight):** Concentration is like the price per kg of rice: buying half as much doesn't change the price per kg.

**Changes:** `~ jug: half the ORS` · `+ a tall glass with the other half` · `~ (after you answer) particles appear in the glass`

**Metrics:** n = ? (after the answer: 0.0375 mol) · V = 0.500 dm³ · c = ? (after the answer: 0.075 mol/dm³)

**Interaction:** `predict`: "The concentration in the glass is…" Choices: (a) "half: 0.0375 mol/dm³" (b) "the same: 0.075 mol/dm³" ✔ (c) "double: 0.150 mol/dm³". Hint for (a): "Half the glucose, yes, but also half the volume. Divide moles by volume." Hint for (c): "Pouring adds no glucose. The particles are as crowded in the glass as in the jug."

### Step 5 · Make a solution · technique

**Title:** 5.85 g of salt in a 250 cm³ flask

**Scene:** The jug and glass go. Left: a volumetric flask (`glass` 'round', x 180, base y 360, w 130, h 220, fill 0.6) with a mark line (`segment`) on its neck, labelled "250 cm³ volumetric flask" (y 395). Right: `panel` (x 360, y 90, w 410): "$n = 5.85 \div 58.5 = 0.100$ mol", "$V = 250 \div 1000 = 0.250$ dm³", "$c = 0.100 \div 0.250$", "$c$ = 0.400 mol/dm³" (highlighted).

**Body:**

To make a solution of known concentration, a chemist dissolves 5.85 g of salt, sodium chloride, in a little water in a <b>volumetric flask</b>, then adds water until the bottom of the curved surface sits on the mark: exactly 250 cm³ of solution.

$M(\ce{NaCl}) = 58.5$, so that is 0.100 mol. The volume is 0.250 dm³. So $c = 0.100 \div 0.250 = $ <b>0.400 mol/dm³</b>.

**Callout (warn):** Turn cm³ into dm³ before you divide. $0.100 \div 250 = 0.0004$ is a thousand times too small. And "made up to 250 cm³" means the solution, not the water added, is 250 cm³.

**Changes:** `− jug and glass` · `+ a volumetric flask` · `+ the working`

**Metrics:** n = 0.100 mol · V = 0.250 dm³ · c = 0.400 mol/dm³

### Step 6 · Moles in a sample · technique

**Title:** How many moles in 25.0 cm³?

**Scene:** The flask and panel go. Left: a bottle (`glass` 'beaker', x 160, base y 340, liquid) labelled "0.100 mol/dm³ hydrochloric acid" (y 370). Middle: a measuring cylinder (`glass` 'cylinder', x 380, base y 340, fill 0.5, ticks) labelled "25.0 cm³" (y 370). Right: `text` lines at x 610: "$n = c \times V$" (y 150), "$= 0.100 \times 25.0 \div 1000$" (y 200), "= ? mol" (y 260, tone `unknown`). After the reveal: "= 0.00250 mol" (tone `result`).

**Body:**

You measure out 25.0 cm³ of hydrochloric acid whose label says 0.100 mol/dm³. This is the starting point of every titration calculation.

How many moles of HCl are in the 25.0 cm³?

After the reveal:

<b>0.00250 mol.</b> $V = 25.0 \div 1000 = 0.0250$ dm³, and $n = c \times V = 0.100 \times 0.0250 = 0.00250$ mol.

**Callout (tip):** Dilute hydrochloric acid still stings in a cut or an eye: wear goggles, and wipe up spills at once.

**Changes:** `− the flask` · `+ acid bottle and measuring cylinder` · `+ $n = c \times V$` · `~ (after you answer) the moles appear`

**Metrics:** n = ? (after the answer: 0.00250 mol) · V = 25.0 cm³ · c = 0.100 mol/dm³

**Interaction:** `input`: "Moles of HCl: … mol" Answer 0.0025, tolerance 0.00003. Hint for 2.5: "You used 25.0 as dm³. Divide by 1000 first: 25.0 cm³ = 0.0250 dm³." Hint for 4: "That is $c \div V$. Moles are concentration times volume." Hint for 250: "That is $V \div c$. Multiply concentration by volume instead." Other: "Turn 25.0 cm³ into dm³, then multiply by 0.100 mol/dm³."

### Step 7 · Adding water · insight

**Title:** Dilution: same moles, more volume

**Scene:** Left: a small beaker (`glass` 'beaker', w 80, h 100, x 120, base y 320, fill 0.675) with 10 particles packed in, labelled "10 cm³ of 1.00 mol/dm³" (y 350). An arrow (`segment`) from x 200 to 340 at y 260 labelled "add water to 100 cm³". Right: a large beaker (w 200, h 300, x 470, base y 380, fill 0.9) with the same 10 particles spread out, labelled "100 cm³ of 0.100 mol/dm³" (y 410). Top right: `panel` (x 600, y 60, w 175): "moles: 0.0100", "both", "$c_1V_1 = c_2V_2$" (highlighted).

**Body:**

Adding water to a solution is called <b>dilution</b>. The solute particles don't change, they only spread out. 10 cm³ of 1.00 mol/dm³ acid holds $1.00 \times 0.010 = 0.0100$ mol. Make it up to 100 cm³ and the same 0.0100 mol is in ten times the volume: <b>0.100 mol/dm³</b>.

Because the moles stay the same, $c_1 V_1 = c_2 V_2$: $1.00 \times 10 = 0.100 \times 100$. Squash bottles that say "1 part to 9 parts water" ask you to dilute ten times in the same way.

**Callout (tip):** To dilute an acid safely, always add the acid slowly to the water, never water to concentrated acid, which can spit hot acid.

**Changes:** `− bottle and cylinder` · `+ small and large beakers` · `+ the dilution rule`

**Metrics:** n = 0.0100 mol · V = 10 → 100 cm³ · c = 1.00 → 0.100 mol/dm³

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the beaker from step 3 (same ids, 1.00 dm³ with 12 particles), labelled "0.075 mol/dm³ glucose" (y 410). Right: `panel` "Rules" (x 420, y 60, w 355): "Concentration: solute per dm³", "$c = n \div V$ (V in dm³)", "$n = c \times V$", "cm³ ÷ 1000 = dm³", "Pouring out: same c", "Diluting: $c_1V_1 = c_2V_2$".

**Body:**

<ul class="takeaways"><li><b>Concentration</b> is the amount of solute in each dm³ of solution: it depends on the solute and the volume.</li><li>In moles: <b>$c = n \div V$</b>, in mol/dm³ (mol/L, M), with $V$ in dm³.</li><li><b>$n = c \times V$</b> gives the moles in any volume: 25.0 cm³ of 0.100 mol/dm³ holds 0.00250 mol.</li><li>Pouring out part of a solution leaves its concentration the same.</li><li>Diluting keeps the moles and adds volume: $c_1 V_1 = c_2 V_2$.</li></ul>

**Callout (next):** Next: a titration uses $n = c \times V$ twice to find an unknown concentration, like how strong a bottle of vinegar really is.

**Changes:** `− dilution beakers` · `+ the ORS beaker` · `+ recap card`

**Metrics:** n = 0.075 mol · V = 1.00 dm³ · c = 0.075 mol/dm³

## Recap

- Concentration = amount of solute ÷ volume of solution.
- $c = n \div V$, in mol/dm³; $V$ must be in dm³ (cm³ ÷ 1000).
- $n = c \times V$ gives moles from a measured volume.
- Pouring out part of a solution doesn't change its concentration.
- Dilution: moles stay the same, so $c_1V_1 = c_2V_2$.

## Practice

1. 0.5 mol of sugar is dissolved to make 2.0 dm³ of solution. What is its concentration? — **Answer:** 0.25 mol/dm³ — _Why:_ $c = 0.5 \div 2.0 = 0.25$ mol/dm³.
2. What mass of sodium hydroxide, NaOH, is needed to make 500 cm³ of 0.200 mol/dm³ solution? — **Answer:** 4.00 g — _Why:_ $n = 0.200 \times 0.500 = 0.100$ mol; $M = 23.0 + 16.0 + 1.0 = 40.0$; $0.100 \times 40.0 = 4.00$ g.
3. What volume of 0.250 mol/dm³ solution holds 0.0500 mol? — **Answer:** 200 cm³ — _Why:_ $V = n \div c = 0.0500 \div 0.250 = 0.200$ dm³ = 200 cm³.
4. 25 cm³ of 2.00 mol/dm³ acid is diluted to 0.500 mol/dm³. What is the final volume? — **Answer:** 100 cm³ — _Why:_ $c_1V_1 = c_2V_2$: $2.00 \times 25 = 0.500 \times V_2$, so $V_2 = 100$ cm³.
5. 9.81 g of sulfuric acid, $\ce{H2SO4}$, is made up to 500 cm³. What is the concentration? — **Answer:** 0.200 mol/dm³ — _Why:_ $M = 2.0 + 32.1 + 64.0 = 98.1$; $9.81 \div 98.1 = 0.100$ mol; $0.100 \div 0.500 = 0.200$ mol/dm³.

## Visuals needed

- `glass`: beakers of several sizes (liquid height follows the volume), a tall glass, a round flask with a mark line as a volumetric flask, a measuring cylinder with ticks.
- Solute particles as small `counter`s on a grid that fits the liquid, so crowding shows concentration; the same ids slide between containers when pouring.
- `panel`s for working; `segment` arrows.

## Next up

`titration-calculations`: a titration measures two volumes, and $n = c \times V$ with the equation's mole ratio turns them into an unknown concentration.
