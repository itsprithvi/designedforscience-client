---
id: entropy
module: 11-thermodynamics
title: 'Entropy: why things spread out'
summary: An instant cold pack takes in heat, yet it works all by itself. Count the ways particles can be arranged and find the second thing, besides energy, that decides what happens.
level: intermediate
minutes: 10
requires: [enthalpy-change]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Entropy: why things spread out

## Why this matters

Squeeze an instant cold pack from a first-aid kit and it turns icy cold in seconds. Inside, a salt dissolves in water and takes in heat: an endothermic change. Ice melting in a warm room is endothermic too. If things always slid downhill in energy, neither would happen. They happen because there is a second rule: particles and energy spread out into the arrangements there are most of. That spreading is measured by entropy.

## Goals

1. Explain spreading out by counting arrangements: spread-out ones vastly outnumber bunched ones (ticks at step 2)
2. Use $S = k \ln W$ to find the entropy gained when a gas doubles its volume (ticks at step 4)
3. Compare the entropy of solids, liquids and gases and find ΔS of a reaction (ticks at step 6)
4. Use the total entropy of system and surroundings to decide whether a change happens (ticks at step 7)

## Misconceptions this lesson fixes

- **Endothermic changes only happen if you heat them** → the cold pack takes heat from its surroundings and dissolves on its own (step 3).
- **Particles spread out because they want to** → particles move at random; spread-out arrangements are far more numerous (step 2).
- **Elements have zero entropy, like their ΔfH°** → oxygen gas has S° = 205 J/(K mol); only a perfect crystal at 0 K has zero entropy (step 6).
- **Entropy always increases, so water can't freeze** → the water's entropy falls, but the surroundings gain more (step 7).

## Metrics (HUD)

| key  | label            | meaning                                            |
| ---- | ---------------- | -------------------------------------------------- |
| ways | Ways to arrange  | number of arrangements of the particles, W         |
| ds   | ΔS of the change | entropy change of the system, J/(K mol)            |
| tot  | ΔS total         | entropy change of system + surroundings, J/(K mol) |

Checked values (python3; R = 8.31 J/(mol K), N_A = 6.02 × 10²³ /mol; standard entropies S° in J/(K mol) from data books: H₂O(l) 69.9, H₂O(g) 188.8, CaCO₃(s) 92.9, CaO(s) 39.7, CO₂(g) 213.8, O₂(g) 205.2, N₂(g) 191.6, H₂(g) 130.7, NH₃(g) 192.8, C(diamond) 2.4, NaCl(s) 72.1). Ways: 2^N for N = 1…10 → 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. $k = R \div N_A = 8.31 \div 6.02 \times 10^{23} = 1.38 \times 10^{-23}$ J/K. Doubling a gas's volume: ΔS = R ln 2 = 8.31 × 0.693 = 5.76 J/(K mol). Ice at 0 °C: 69.95 − 75.3 ln(298/273) − 6010 ÷ 273 = 41.4 ≈ 41. Cold pack ($\ce{NH4NO3}$ dissolving): ΔH +25.7 kJ/mol (data book); S° NH₄⁺(aq) 113.4, NO₃⁻(aq) 146.4, NH₄NO₃(s) 151.1 → ΔS = +108.7. Limestone: 39.7 + 213.8 − 92.9 = +160.6. Ammonia: 2(192.8) − 191.6 − 3(130.7) = −198.1. Freezing water: ΔH = −6.01 kJ/mol; ΔS(water) = −6010 ÷ 273 = −22.0; surroundings +6010 ÷ 263 = +22.9 at −10 °C (total +0.9), +6010 ÷ 273 = +22.0 at 0 °C (total 0.0), +6010 ÷ 283 = +21.2 at +10 °C (total −0.8). Practice: 4 particles 16 ways, chance 1 in 16; −20 °C: 6010 ÷ 253 = 23.8, total +1.8.

## Storyboard

### Step 1 · Cold pack · problem

**Title:** Why does a change that takes in heat happen by itself?

**Scene:** Left: an instant cold pack (`rect` pouch, x 60–260, y 120–330, `blue`, rounded look from a dashed inner `rect` x 80–240, y 150–300 for the water bag) with frost `text` "icy cold!" (x 160, y 360, `blue`). Right: equation `text` $\ce{NH4NO3(s) -> NH4+(aq) + NO3-(aq)}$ (x 540, y 90), "$\Delta H = +25.7$ kJ/mol" (y 140), muted "takes in heat: endothermic" (y 180), "Ice melting: +6.01 kJ/mol" (y 240), "So why do they happen on their own?" (y 320, `unknown`).

**Body:**

An instant cold pack holds a salt, ammonium nitrate, and a sealed bag of water. Squeeze it, the bag bursts, the salt dissolves, and the pack turns icy cold. Never open one: the contents are not safe to eat.

Dissolving takes in 25.7 kJ/mol of heat, so the change goes <b>uphill</b> in enthalpy. Ice melting on a warm day does too. Balls don't roll uphill on their own. So why do these changes happen?

**Callout (concept):** You could measure this ΔH with the polystyrene-cup method from the calorimetry lesson: the temperature falls. Data books give +25.7 kJ/mol.

**Changes:** `+ cold pack` · `+ the dissolving equation, uphill in enthalpy` · `+ the question`

**Metrics:** ways = ? · ds = ? · tot = ?

### Step 2 · Count the ways · explore

**Title:** Spread-out arrangements win by numbers

**Scene:** The pack and text go. Left: a box (`rect`, x 40–440, y 90–330) split by a dashed line (`segment`, x 240) into "left" and "right" halves (muted `text` above at y 72). N particles (`counter`s, r 12) shown spread over both halves. Right: a `panel` (x 470, y 90, w 305) titled "N particles": "Each one: left or right", "Ways: $2^N$ = …", "All on the left: 1 way", "Chance: 1 in …" (highlighted). A slider sets N from 1 to 10.

**Body:**

Each particle moves at random, so it is as likely to be in the left half as the right. With 2 particles there are $2 \times 2 = 4$ arrangements; with N there are $2^N$. Only <b>one</b> of them has every particle on the left. Drag the slider.

With 10 particles, all of them are on the left only 1 time in 1024. A mole has $6.02 \times 10^{23}$ particles: it never happens. Particles don't want to spread; <b>spread-out arrangements are far more numerous</b>.

**Callout (insight):** That is why a drop of perfume fills a room, and why it never gathers itself back into the bottle.

**Changes:** `− cold pack` · `+ a box with two halves` · `+ slider: number of particles` · `+ counting card`

**Metrics:** ways = 16 (live: $2^N$) · ds = ? · tot = ?

**Interaction:** `slider`: "Particles, N", 1 to 10, step 1, starts at 4. The particles shown, the card's numbers and `ways` update: 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024.

### Step 3 · Why it dissolves · predict

**Title:** The cold pack: what makes it go?

**Scene:** The box goes. Left: a beaker (`glass`, base (230, 380), w 260, h 260, water fill 0.75) with 12 ions (`counter`s: 6 $\ce{NH4+}$ `accent` r 12 "+", 6 $\ce{NO3-}$ `teal` r 14 "−") packed in a 4 × 3 crystal on the bottom. Right: muted `text` "$\Delta H = +25.7$ kJ/mol: uphill" (x 600, y 120). After the reveal: the ions slide apart through the water and `text` "far more ways to arrange them" (x 600, y 200, `result`) appears.

**Body:**

Dissolving ammonium nitrate takes in heat, so its products have more enthalpy. Yet the salt dissolves completely, all by itself. What makes it go?

After the reveal:

In the crystal, each ion has one fixed place. Dissolved, the ions can be anywhere in the water: there are <b>vastly more ways to arrange them</b>. That spreading wins, even though the change costs a little energy.

**Changes:** `− the box and slider` · `+ a crystal in a beaker of water` · `~ (after you answer) the ions spread through the water`

**Metrics:** ways = ? · ds = ? · tot = ?

**Interaction:** `predict`: "Dissolving takes in heat, yet it happens on its own. Why?" Choices: (a) "heat from your hand pushes it along" (b) "the dissolved ions end up with lower energy" (c) "the ions spread through the water, so there are far more ways to arrange them" ✔. Hint for (a): "Nothing heats the pack. It takes heat from whatever touches it, which is why it feels cold." Hint for (b): "ΔH is +25.7 kJ/mol: the dissolved ions have more enthalpy, not less."

### Step 4 · Measure the spreading · derive

**Title:** Entropy: $S = k \ln W$

**Scene:** The beaker goes. Left: a box of gas (`particleBox`, x 40, y 110, w 340, h 220, heat 2, 14 particles) filling both halves, the dashed halfway line still drawn (`segment`, x 210). Muted `text` "the gas doubles its volume" (x 210, y 360). Right: a `panel` (x 410, y 70, w 365) titled "Entropy": "$S = k \ln W$", "Double the volume: $W \to W \times 2^N$", "$\Delta S = k \ln 2^N = Nk \ln 2$", "1 mol: $N_A k = R$", "$\Delta S = R \ln 2 = 8.31 \times 0.693$", "$= +5.76$ J/(K mol)" (highlighted).

**Body:**

<b>Entropy</b>, $S$, measures how many ways $W$ the particles and their energy can be arranged: $S = k \ln W$. Here $k = R \div N_A = 1.38 \times 10^{-23}$ J/K, and ln is the natural logarithm, which turns multiplying into adding: $\ln 2^N = N \ln 2$.

When a gas spreads into twice the space, each particle has twice the places, so $W$ grows by $2^N$. For 1 mol the entropy rises by $R \ln 2 = $ <b>+5.76 J/(K mol)</b>.

**Callout (concept):** Ludwig Boltzmann found this formula in the 1870s; it is carved on his gravestone in Vienna. Entropy is measured in J/(K mol): joules per kelvin, per mole.

**Changes:** `− beaker` · `+ gas filling both halves` · `+ entropy working`

**Metrics:** ways = $2^N$ times more · ds = +5.76 J/(K mol) · tot = ?

### Step 5 · Solid, liquid, gas · explore

**Title:** Gases have by far the most entropy

**Scene:** The gas box and panel go. Left: a `particleBox` (x 40, y 100, w 320, h 260, 24 particles, `blue`) whose `heat` follows the switch, with a muted caption under it (y 390). Right: a bar chart of the entropy of 1 mol of water (`rect`s, bottom y 360, width 70, x 500, 600, 700; 1.4 units per J/(K mol)): ice 41, liquid 70, steam 189, values above and names below (y 385); the chosen bar `accent`, the others `muted`. Title "Entropy of 1 mol of water, J/(K mol)" (x 600, y 50). A `toggle` picks:

- **Ice:** heat 0; "ice at 0 °C: fixed places, only vibrating".
- **Liquid water:** heat 1; "liquid: particles slide past each other".
- **Steam:** heat 2; "gas: particles fly anywhere in the box".

**Body:**

Switch between ice, water and steam. In ice each particle stays in its place. In the liquid they can swap places. In a gas they can be <b>anywhere</b>, so the number of arrangements jumps.

That is why melting raises entropy a little (41 to 70 J/(K mol)) and boiling raises it a lot (70 to 189). <b>Gases have far more entropy than liquids and solids.</b>

**Callout (tip):** Warming any substance also raises its entropy: faster particles can share out their energy in more ways.

**Changes:** `− gas box and working` · `+ particles of water` · `+ entropy bars` · `+ switch: ice, liquid, steam`

**Metrics:** ways = ? · ds = +5.76 J/(K mol) · tot = ?

**Interaction:** `toggle`: "Ice", "Liquid water", "Steam" (starts at Liquid water). The particles freeze, flow or fly; the caption and the highlighted bar change.

### Step 6 · ΔS of a reaction · technique

**Title:** ΔS = S of products − S of reactants

**Scene:** The particles and bars go. Top: equation `text` $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$ (x 400, y 60) with muted "making chuna" (y 100). Left: a `table` (x 50, y 130; columns 190, 170; row height 40): "Substance | S°, J/(K mol)"; "$\ce{CaCO3(s)}$ | 92.9"; "$\ce{CaO(s)}$ | 39.7"; "$\ce{CO2(g)}$ | 213.8"; "$\ce{O2(g)}$ | 205.2". Right: a `panel` (x 450, y 130, w 320) titled "Products − reactants": "$\Delta S = (39.7 + 213.8) - 92.9$", "$= +160.6$ J/(K mol)" (highlighted), "0 mol gas → 1 mol gas". Bottom `text` "More moles of gas: ΔS positive" (x 400, y 390).

**Body:**

Data books list a <b>standard entropy</b>, S°, for each substance: the entropy of 1 mol at 298 K and 100 kPa. As with enthalpies of formation, ΔS of a reaction is the products' total minus the reactants' total.

Making chuna from limestone: $(39.7 + 213.8) - 92.9 = $ <b>+160.6 J/(K mol)</b>. The reaction makes a gas from solids, so entropy rises a lot.

**Callout (warn):** Elements do not have zero entropy: oxygen gas has S° = 205.2 J/(K mol). Only a perfect crystal at 0 K has zero entropy, so every substance at 298 K has a positive S°.

**Changes:** `− particles and bars` · `+ limestone equation` · `+ entropy table` · `+ working`

**Metrics:** ways = ? · ds = +160.6 J/(K mol) · tot = ?

### Step 7 · Count the surroundings · derive

**Title:** Water freezes even though its entropy falls

**Scene:** The table and panel go. Left: a freezer box (`rect`, x 50–330, y 100–360, muted) with a beaker (`glass`, base (190, 320), w 130, h 150) of water that is liquid (`blue`, liquid) or ice (`solid`); the temperature `text` above (x 190, y 80) and "ice", "ice + water" or "water" under the beaker (y 345). Heat arrows (`segment`s, `error`) pointing out of the beaker labelled "6.01 kJ/mol out" (x 190, y 390). Right: a `panel` (x 370, y 90, w 405) titled "Entropy changes, J/(K mol)": "Water: $-6010 \div 273 = -22.0$", "Surroundings: $+6010 \div T$", "$= \dots$", "Total: …" (highlighted). A `toggle` picks the freezer temperature:

- **−10 °C:** T = 263 K; surroundings +22.9; total +0.9; "it freezes"; ice drawn.
- **0 °C:** T = 273 K; surroundings +22.0; total 0.0; "ice and water stay as they are"; half ice.
- **+10 °C:** T = 283 K; surroundings +21.2; total −0.8; "it stays liquid"; water drawn.

**Body:**

When water freezes, its entropy falls by 22.0 J/(K mol). But freezing gives out 6.01 kJ/mol of heat, and that heat spreads into the surroundings, raising <b>their</b> entropy by $\Delta S_\text{surr} = -\Delta H \div T$.

Dividing by T matters: the same heat makes more difference to cold surroundings. Switch the freezer's temperature. Water freezes only when the <b>total</b> entropy, water plus surroundings, goes up. This is the <b>second law of thermodynamics</b>.

**Callout (warn):** The entropy of one part can go down: water freezes, plants grow. Only the total, system plus surroundings, must go up in a change that happens on its own.

**Changes:** `− limestone working` · `+ water in a freezer` · `+ entropy card` · `+ switch: −10 °C, 0 °C, +10 °C`

**Metrics:** ways = ? · ds = −22.0 J/(K mol) · tot = +0.9 J/(K mol) (0 °C: 0.0; +10 °C: −0.8 J/(K mol))

**Interaction:** `toggle`: "−10 °C", "0 °C", "+10 °C" (starts at −10 °C). The beaker, the card and `tot` update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The freezer goes. Three `text` lines: "$S = k \ln W$" (x 400, y 120, size 30), "$\Delta S = \Sigma S^\circ(\text{products}) - \Sigma S^\circ(\text{reactants})$" (y 210), "$\Delta S_\text{total} = \Delta S + \Delta S_\text{surr} > 0$" (y 290, `result`), muted "$\Delta S_\text{surr} = -\Delta H \div T$" (y 350).

**Body:**

- <b>Entropy</b>, S, counts the ways particles and energy can be arranged: $S = k \ln W$.
- Things spread out because spread-out arrangements vastly outnumber bunched ones.
- Gases have far more entropy than liquids and solids; making gas raises entropy.
- ΔS of a reaction = S° of products − S° of reactants, in J/(K mol).
- <b>Second law:</b> a change happens on its own only if the total entropy of system and surroundings goes up. The surroundings gain $-\Delta H \div T$.

**Callout (next):** Next: Gibbs free energy. One number, ΔG, combines ΔH and ΔS and tells you at once whether a reaction will go.

**Changes:** `− freezer` · `+ the three entropy rules`

**Metrics:** ways = ? · ds = −22.0 J/(K mol) · tot = +0.9 J/(K mol)

## Recap

- Entropy measures the number of ways, W, to arrange particles and energy: $S = k \ln W$, $k = 1.38 \times 10^{-23}$ J/K.
- Doubling the volume of 1 mol of gas raises its entropy by $R \ln 2 = 5.76$ J/(K mol).
- Solid < liquid < gas; reactions that make more moles of gas have positive ΔS.
- ΔS = ΣS°(products) − ΣS°(reactants); S° of an element is not zero.
- Second law: $\Delta S_\text{total} = \Delta S + \Delta S_\text{surr} > 0$, with $\Delta S_\text{surr} = -\Delta H \div T$.

## Practice

1. Four particles can each be in the left or right half of a box. How many arrangements are there, and what is the chance that all four are on the left? — **Answer:** 16; 1 in 16 — _Why:_ $2 \times 2 \times 2 \times 2 = 16$, and only one arrangement has all four on the left.
2. Which has more entropy: 1 mol of liquid water or 1 mol of steam? — **Answer:** steam — _Why:_ gas particles can be anywhere in their container, so there are far more arrangements (189 against 70 J/(K mol)).
3. Without numbers, predict the sign of ΔS for $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$. — **Answer:** negative — _Why:_ 4 mol of gas become 2 mol, so there are fewer particles to arrange.
4. Use S°: $\ce{N2(g)}$ 191.6, $\ce{H2(g)}$ 130.7, $\ce{NH3(g)}$ 192.8 J/(K mol) to find ΔS for the reaction in question 3. — **Answer:** −198.1 J/(K mol) — _Why:_ 2(192.8) − 191.6 − 3(130.7) = 385.6 − 191.6 − 392.1 = −198.1.
5. Water freezing has ΔS = −22.0 J/(K mol) and gives out 6.01 kJ/mol. Does water freeze in a freezer at −20 °C (253 K)? — **Answer:** yes, total ΔS = +1.8 J/(K mol) — _Why:_ surroundings gain 6010 ÷ 253 = +23.8; total −22.0 + 23.8 = +1.8, which is positive.

## Visuals needed

- Cold pack (built from math-2d): `rect` pouch with a dashed inner bag.
- Two-halves box (built from math-2d): `rect`, dashed `segment`, `counter` particles that appear with the slider.
- `glass` beaker with `counter` ions sliding from a crystal into the water (stable ids).
- `particleBox`: a gas filling a box; water as solid, liquid and gas (`heat` 0, 1, 2).
- Entropy bar chart (built from `rect`s and `text`), chosen state highlighted.
- `table` of standard entropies; `panel` for the working and the entropy card.
- Freezer (built from math-2d): `rect` box, `glass` beaker with `liquid` or `solid`, heat arrows.

## Next up

`gibbs-free-energy`: ΔG = ΔH − TΔS rolls the system and its surroundings into one number that says whether a reaction will go.
