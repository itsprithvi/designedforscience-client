---
id: calorimetry
module: 11-thermodynamics
title: Measuring ΔH with a coffee cup
summary: A polystyrene cup, a thermometer and two clear liquids. Turn a 6.8 °C rise into kJ per mole, and find out why your answer always comes out a little small.
level: intermediate
minutes: 10
requires: [enthalpy-change]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Measuring ΔH with a coffee cup

## Why this matters

Every ΔH in a data book was measured by someone. The simplest way needs only a polystyrene cup, a lid and a thermometer. Mix an acid and an alkali in the cup, watch the temperature climb, and with one formula you can turn degrees into kilojoules per mole.

## Goals

1. Explain why the water in the cup catches the heat of the reaction (ticks at step 2)
2. Use $q = m \times c \times \Delta T$ to find the heat absorbed by the water (ticks at step 3)
3. Turn the heat into ΔH per mole, with the right sign (ticks at step 5)
4. Explain why measured values come out too small, and do a calculation on your own (ticks at step 8)

## Misconceptions this lesson fixes

- **A bigger temperature rise means a bigger ΔH** → doubling both volumes doubles the heat and the water, so the rise stays 6.8 °C and ΔH is unchanged (step 4).
- **Stronger solutions have a more negative ΔH** → the rise grows with concentration, but ΔH stays −56.8 kJ/mol (step 6).
- **A temperature rise means ΔH is positive** → the water warmed because the chemicals lost energy, so ΔH is negative (step 5).
- **The experiment measures ΔH exactly** → heat leaks into the cup and the air, so the size of ΔH comes out too small (step 7).

## Metrics (HUD)

| key | label            | meaning                             |
| --- | ---------------- | ----------------------------------- |
| dT  | Temperature rise | ΔT of the solution, in °C           |
| q   | Heat, q          | heat absorbed by the water, in kJ   |
| n   | Moles            | moles of acid that reacted          |
| dh  | ΔH               | enthalpy change per mole, in kJ/mol |

Checked values (python3), specific heat of water 4.18 J/(g °C), density 1.00 g/cm³: 100 g warmed 6.8 °C → q = 100 × 4.18 × 6.8 = 2842.4 J ≈ 2.84 kJ; n = 1.0 × 0.050 = 0.050 mol; ΔH = −2842.4 ÷ 0.050 = −56 848 J/mol ≈ −56.8 kJ/mol (data book −57.1; with −57.1 the rise would be 6.83 °C). Grid: 10 g × 5 °C = 50 squares × 4.18 = 209 J. Doubled volumes: 200 g, 0.100 mol, q = 5684.8 J ≈ 5.68 kJ, rise 6.8 °C. Slider (50 cm³ each): 0.5, 1.0, 1.5, 2.0 mol/dm³ → n 0.025, 0.050, 0.075, 0.100 mol; ΔT 3.4, 6.8, 10.2, 13.6 °C; q 1421, 2842, 4264, 5685 J; ΔH −56.8 kJ/mol each time. Zinc: 50 g × 4.18 × 10.0 = 2090 J; n = 0.20 × 0.050 = 0.010 mol; ΔH = −209 kJ/mol (careful work about −217). Practice: 4180 J; NH4NO3 4.00 g ÷ 80.0 = 0.050 mol, 50 × 4.18 × 6.1 = 1274.9 J → +25.5 kJ/mol; 2855 J ÷ (50 × 4.18) = 13.7 °C; ethanol 0.46 ÷ 46.0 = 0.010 mol, 200 × 4.18 × 12.0 = 10 032 J → −1003 ≈ −1000 kJ/mol.

## Storyboard

### Step 1 · The cup test · problem

**Title:** How much heat does 1 mole of acid give?

**Scene:** Top: equation `text` $\ce{HCl(aq) + NaOH(aq) -> NaCl(aq) + H2O(l)}$ (y 45). Left: two `glass` measuring cylinders (bases (90, 380) and (180, 380)), half full, labelled "50 cm³ HCl" and "50 cm³ NaOH". An arrow (`segment`) to a polystyrene cup (`polygon`, wider at the top, base centre (430, 390)) with a lid (`rect`) and liquid inside, and a thermometer (tube `rect`, column `segment`, bulb `counter`) through the lid reading "27.8 °C". Right: `text` "start: 21.0 °C", "end: 27.8 °C" and, in `unknown` tone, "ΔH = ? kJ/mol".

**Body:**

Pour 50 cm³ of hydrochloric acid into a polystyrene cup, then 50 cm³ of sodium hydroxide solution. Both are 1.0 mol/dm³ (1.0 M) and both start at 21.0 °C. Stir, and the thermometer climbs to 27.8 °C.

Heat came out, so ΔH is negative. But how many kJ for each mole? A thermometer measures temperature, not kilojoules. How do you get from one to the other?

**Callout (concept):** Safety: use dilute solutions, small amounts and goggles. Even dilute acid and alkali sting if they get in your eyes.

**Changes:** `+ two cylinders of solution` · `+ polystyrene cup with a lid and a thermometer` · `+ the start and end temperatures`

**Metrics:** dT = ? · q = ? · n = ? · dh = ?

### Step 2 · Why a cup? · explore

**Title:** The water catches the heat

**Scene:** The cylinders and equation go. One big cup (base centre (230, 400), 220 tall) with lid, liquid and the thermometer. Inside the liquid, short red heat arrows (`segment`) point outward from the middle. Right: four labels (`text`, x 400) with thin leader lines (`segment`) to the thermometer, the lid, the cup wall and the liquid: "Thermometer: reads the temperature", "Lid: stops heat escaping upward", "Polystyrene: an insulator", "Solution, mostly water: catches the heat".

**Body:**

The reaction happens between particles dissolved in the water. The heat it gives out goes straight into that water, which warms up. So <b>the water is our heat catcher</b>: its temperature rise tells us how much heat came out.

A polystyrene cup with a lid is a cheap <b>calorimeter</b>, which means "heat measurer". Polystyrene is a poor conductor of heat, so little heat escapes before you read the thermometer.

**Callout (insight):** Here the reacting particles are the system and the water is the surroundings. Heat out of the system is heat into the water.

**Changes:** `− cylinders and equation` · `~ the cup grows` · `+ labels for each part` · `+ heat arrows into the water`

**Metrics:** dT = 6.8 °C · q = ? · n = ? · dh = ?

### Step 3 · Warming water · derive

**Title:** Heat = mass × 4.18 × temperature rise

**Scene:** The cup goes. Left: a `grid` 10 columns × 5 rows (cell 30, at (60, 120)), one cell shaded, `text` "10 g" above and "5 °C" to the left. Under it: "1 square = 1 g warmed by 1 °C = 4.18 J" and "50 squares × 4.18 J = 209 J". Right: a `panel` (x 400, w 370) titled "Heat into the water": "$q = m \times c \times \Delta T$", "$m = 100$ g (100 cm³ × 1.00 g/cm³)", "$c = 4.18$ J/(g °C)", "$\Delta T = 27.8 - 21.0 = 6.8$ °C", "$q = 100 \times 4.18 \times 6.8 = 2842$ J", "$q \approx 2.84$ kJ" (highlighted).

**Body:**

It takes 4.18 J to warm 1 g of water by 1 °C. This is the <b>specific heat capacity</b> of water, $c = 4.18$ J/(g °C). Each square in the grid is 1 g warmed by 1 °C, and costs 4.18 J.

10 g warmed by 5 °C is 50 squares: $50 \times 4.18 = 209$ J. In general, $q = m \times c \times \Delta T$.

Our cup holds 100 cm³ of solution. Treat it as water, 1.00 g/cm³, so $m = 100$ g and $q = 100 \times 4.18 \times 6.8 = 2842$ J, about 2.84 kJ.

**Changes:** `− the cup` · `+ grid of 1 g × 1 °C squares` · `+ heat working`

**Metrics:** dT = 6.8 °C · q = 2.84 kJ · n = ? · dh = ?

### Step 4 · Double it · predict

**Title:** Double both volumes. What happens to the rise?

**Scene:** The grid and panel go. Two cups side by side (base centres (220, 380) and (560, 380)), each with lid and thermometer. Left: less liquid, thermometer "27.8 °C", `text` "50 + 50 cm³: rise 6.8 °C" (y 410). Right: nearly full, thermometer "? °C", `text` "100 + 100 cm³: rise ?". After the reveal: the right thermometer reads 27.8 °C and its label "100 + 100 cm³: rise 6.8 °C".

**Body:**

You repeat the experiment with 100 cm³ of each solution, the same 1.0 mol/dm³. Twice as much acid reacts. What happens to the temperature rise?

After the reveal:

Twice the moles give twice the heat, 5.68 kJ. But that heat is shared by twice the mass of water, 200 g. The two doublings cancel: the rise is still <b>6.8 °C</b>.

**Callout (warn):** A bigger temperature rise does not mean a bigger ΔH. The rise depends on how much water shares the heat; ΔH is per mole of reaction.

**Changes:** `− grid and working` · `+ two cups: 50 + 50 cm³ and 100 + 100 cm³` · `~ (after you answer) the second thermometer reads 27.8 °C`

**Metrics:** dT = 6.8 °C · q = 2.84 kJ · n = ? · dh = ? (after the reveal: q = 5.68 kJ for the big cup)

**Interaction:** `predict`: "With 100 cm³ of each solution, the temperature rises by…" Choices: (a) "13.6 °C, twice as much" (b) "6.8 °C, the same" ✔ (c) "3.4 °C, half as much". Hint for (a): "Twice the acid does give twice the heat. But that heat now warms 200 g of water instead of 100 g." Hint for (c): "The water doubled, but so did the heat. Half the rise would need the same heat in twice the water."

### Step 5 · Per mole · derive

**Title:** Divide by the moles, and add the sign

**Scene:** One cup returns on the left (base centre (180, 390)), thermometer 27.8 °C. Right: a `panel` (x 330, w 440) titled "From heat to ΔH": "$n = 1.0$ mol/dm³ × 0.050 dm³", "$n = 0.050$ mol of acid", "$q = 2.84$ kJ", "$\Delta H = -q \div n$", "$\Delta H = -2.84 \div 0.050$", "$\Delta H = -56.8$ kJ/mol" (highlighted).

**Body:**

Moles of acid = concentration × volume in dm³. 50 cm³ is 0.050 dm³, so $n = 1.0 \times 0.050 = 0.050$ mol. There is the same amount of NaOH, so they react exactly, making 0.050 mol of water.

0.050 mol gave 2.84 kJ, so 1 mol gives $2.84 \div 0.050 = 56.8$ kJ. The temperature <b>rose</b>, so the chemicals lost energy: $\Delta H = -56.8$ kJ/mol.

**Callout (tip):** ΔH = −q ÷ n. A temperature rise gives a minus sign (exothermic); a fall gives a plus sign (endothermic).

**Changes:** `− second cup` · `+ working from q to ΔH`

**Metrics:** dT = 6.8 °C · q = 2.84 kJ · n = 0.050 mol · dh = −56.8 kJ/mol

### Step 6 · Stronger solutions · explore

**Title:** Change the concentration, and ΔH stays put

**Scene:** The cup (base centre (180, 390)) with its thermometer reading 21.0 °C + the rise. Right: a `panel` (x 330, w 440) titled "50 cm³ of each": "Concentration: 1.0 mol/dm³", "Moles: 0.050 mol", "Rise: 6.8 °C", "$q = 100 \times 4.18 \times 6.8 = 2842$ J", "$\Delta H = -56.8$ kJ/mol" (highlighted). A slider sets the concentration of both solutions.

**Body:**

Drag the slider to use stronger or weaker solutions, still 50 cm³ of each. More moles react in the same 100 g of water, so the temperature rises further.

Heat and moles grow together, so <b>ΔH stays at −56.8 kJ/mol</b>. That is what makes ΔH useful: it belongs to the reaction, not to the amount you used.

**Callout (insight):** Any strong acid with any strong alkali gives about −57 kJ/mol, because every one of them is really the same reaction: $\ce{H+(aq) + OH-(aq) -> H2O(l)}$.

**Changes:** `+ slider for the concentration` · `~ the thermometer and the working update`

**Metrics:** dT = 6.8 °C · q = 2.84 kJ · n = 0.050 mol · dh = −56.8 kJ/mol (live: 0.5 → 3.4 °C, 1.42 kJ, 0.025 mol; 1.5 → 10.2 °C, 4.26 kJ, 0.075 mol; 2.0 → 13.6 °C, 5.68 kJ, 0.100 mol; ΔH −56.8 kJ/mol each time)

**Interaction:** `slider`: concentration, 0.5–2.0 mol/dm³ in steps of 0.5 (starts at 1.0). The thermometer, the working and the metrics update live.

### Step 7 · Lost heat · insight

**Title:** Why the cup gives a slightly small answer

**Scene:** The slider goes; concentration back to 1.0 mol/dm³ (27.8 °C). Red arrows (`segment`) leave the cup through the wall, the lid and up the thermometer. Right: a `panel` (x 330, w 440) titled "Our answer vs the data book": "Our result: −56.8 kJ/mol", "Data book: −57.1 kJ/mol", "Lost: heat into cup, air, thermometer", "Assumed: 1.00 g/cm³ and 4.18 J/(g °C)".

**Body:**

Careful measurements give −57.1 kJ/mol. Ours is a little smaller because some heat leaked into the cup, the thermometer and the air. That heat never showed up on the thermometer.

We also treated the solution as pure water: 1.00 g/cm³ and 4.18 J/(g °C). Better calorimeters add insulation and a lid, read the temperature quickly, and correct for heat lost while the liquid cools.

**Callout (warn):** For a reaction that gives out heat, lost heat makes the rise smaller, so the size of ΔH comes out too small, never too big.

**Changes:** `− slider` · `+ heat escaping from the cup` · `+ comparison with the data book`

**Metrics:** dT = 6.8 °C · q = 2.84 kJ · n = 0.050 mol · dh = −56.8 kJ/mol

### Step 8 · Your turn · technique

**Title:** Zinc in copper sulfate: find ΔH

**Scene:** Equation `text` $\ce{Zn(s) + CuSO4(aq) -> ZnSO4(aq) + Cu(s)}$ (y 45). The cup (base centre (180, 390)) with blue liquid, grey zinc powder at the bottom and the thermometer reading 31.0 °C. Right: a `panel` (x 330, w 440) titled "Your data": "50 cm³ of 0.20 mol/dm³ $\ce{CuSO4}$", "Excess zinc powder", "Rise: 21.0 → 31.0 °C, so 10.0 °C", "$\Delta H = ?$ kJ/mol". After the reveal the panel shows the working: "$q = 50 \times 4.18 \times 10.0 = 2090$ J", "$n = 0.20 \times 0.050 = 0.010$ mol", "$\Delta H = -2.09 \div 0.010$", "$\Delta H = -209$ kJ/mol" (highlighted).

**Body:**

Your turn. 50 cm³ of 0.20 mol/dm³ copper(II) sulfate solution is put in the cup, and excess zinc powder is stirred in, so every copper ion reacts. The temperature rises from 21.0 °C to 31.0 °C.

Find ΔH in kJ per mole of copper sulfate. Treat the solution as water.

After the reveal:

$q = 50 \times 4.18 \times 10.0 = 2090$ J, about 2.09 kJ. Moles: $0.20 \times 0.050 = 0.010$ mol. So $\Delta H = -2.09 \div 0.010 = $ <b>−209 kJ/mol</b>. Careful work gives about −217 kJ/mol; again some heat escaped.

**Callout (tip):** Safety: copper sulfate is harmful if swallowed, and zinc powder must be kept away from flames. Goggles on, small amounts.

**Changes:** `+ blue copper sulfate with zinc powder` · `+ your data` · `~ (after you answer) the working`

**Metrics:** dT = 10.0 °C · q = ? · n = ? · dh = ? (after the reveal: q = 2.09 kJ · n = 0.010 mol · dh = −209 kJ/mol)

**Interaction:** `input`: "ΔH in kJ/mol (include the sign)". Answer −209, tolerance 1. Hint for 209: "Right size. The temperature rose, so the chemicals lost energy: what sign does ΔH take?" Hint for 2090 or 2.09: "That is q, the heat. Now divide by the moles: 0.20 × 0.050 = 0.010 mol." Hint for −418 or 418: "The cup holds 50 cm³ this time, so m = 50 g, not 100 g." Other answers: "q = 50 × 4.18 × 10.0 J. Then ΔH = −q ÷ n, with n = 0.010 mol."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The cup (base centre (180, 390)) with the thermometer at 27.8 °C. Right: three big `text` lines: "$q = m \times c \times \Delta T$" (y 150), "$n$ = concentration × volume" (y 230), "$\Delta H = -q \div n$" (y 310).

**Body:**

- A polystyrene cup with a lid is a simple <b>calorimeter</b>: the water catches the heat of the reaction.
- Heat absorbed by the water: <b>$q = m \times c \times \Delta T$</b>, with $c = 4.18$ J/(g °C) for water.
- ΔH per mole: <b>$\Delta H = -q \div n$</b>. Temperature rises → ΔH negative; falls → ΔH positive.
- Changing the amounts changes the rise, not ΔH.
- Heat lost to the cup and air makes measured values too small.

**Callout (next):** Next: some reactions can't be done in a cup at all. Hess's law finds their ΔH from reactions that can.

**Changes:** `− data panel and equation` · `+ the three formulas`

**Metrics:** dT = 6.8 °C · q = 2.84 kJ · n = 0.050 mol · dh = −56.8 kJ/mol

## Recap

- A calorimeter (a polystyrene cup with a lid) lets the water catch the heat of a reaction.
- q = m × c × ΔT, with c = 4.18 J/(g °C) and 1 cm³ of solution taken as 1 g.
- ΔH = −q ÷ n: divide the heat by the moles that reacted, and use a minus sign if the temperature rose.
- More or stronger solution changes ΔT but not ΔH.
- Heat losses make the measured size of ΔH too small.

## Practice

1. How much heat warms 200 g of water by 5.0 °C? — **Answer:** 4180 J (4.18 kJ) — _Why:_ q = 200 × 4.18 × 5.0 = 4180 J.
2. 4.00 g of ammonium nitrate ($\ce{NH4NO3}$, 80.0 g/mol) dissolves in 50 g of water and the temperature falls by 6.1 °C. Find ΔH of dissolving. — **Answer:** +25.5 kJ/mol — _Why:_ q = 50 × 4.18 × 6.1 = 1275 J; n = 4.00 ÷ 80.0 = 0.050 mol; the temperature fell, so ΔH = +1.275 ÷ 0.050 = +25.5 kJ/mol.
3. Why use a polystyrene cup with a lid rather than a glass beaker? — **Answer:** polystyrene is an insulator and the lid stops heat escaping upward — _Why:_ less heat is lost, so more of it shows up as a temperature rise.
4. 25 cm³ of 2.0 mol/dm³ HCl is mixed with 25 cm³ of 2.0 mol/dm³ NaOH. Using ΔH = −57.1 kJ/mol, what temperature rise do you expect? — **Answer:** about 13.7 °C — _Why:_ n = 2.0 × 0.025 = 0.050 mol; heat = 0.050 × 57 100 = 2855 J; ΔT = 2855 ÷ (50 × 4.18) = 13.7 °C.
5. A spirit lamp burns 0.46 g of ethanol (46.0 g/mol) under a can holding 200 g of water, which warms by 12.0 °C. Find ΔH of combustion. Why is the data-book value, −1367 kJ/mol, so much bigger? — **Answer:** about −1000 kJ/mol; most of the heat escapes into the air around the can — _Why:_ q = 200 × 4.18 × 12.0 = 10 032 J; n = 0.46 ÷ 46.0 = 0.010 mol; ΔH = −10.0 ÷ 0.010 ≈ −1000 kJ/mol. An open flame loses far more heat than a closed cup.

## Visuals needed

- Polystyrene cup (new, built from math-2d): a `polygon` wider at the top, a liquid `polygon` inside, a lid `rect`.
- Thermometer (built from math-2d, as in the physics course): tube `rect`, column `segment`, bulb `counter`, reading `text`; scale 15–35 °C.
- `glass` (measuring cylinder): the two solutions.
- `grid`: 10 × 5 squares of 1 g × 1 °C.
- `panel`: the working; `text` for formulas and labels.

## Next up

`hess-law`: some reactions can't be measured in a cup, so next you find their ΔH by adding up reactions that can.
