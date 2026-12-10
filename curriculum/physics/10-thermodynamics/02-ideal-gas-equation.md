---
id: ideal-gas-equation
module: 10-thermodynamics
title: 'The ideal gas equation: PV = nRT'
summary: A weather balloon rises 10 km, where the air is thin and freezing. Does it grow or shrink? One equation links a gas's pressure, volume, temperature and amount.
level: intermediate
minutes: 9
requires: [gas-pressure-and-volume]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# The ideal gas equation: PV = nRT

## Why this matters

Every day, weather stations across India launch balloons that carry instruments up through the sky. As a balloon climbs, the pressure around it falls and the air gets colder, both at once. To know what the balloon does, you need one rule that handles pressure, volume and temperature together. That rule, $pV = nRT$, also tells you how many particles are inside.

## Goals

1. Find Charles's law: at a fixed pressure, volume is proportional to temperature in kelvin (ticks at step 2)
2. Combine the three gas laws into $\frac{pV}{T}$ = constant and use it (ticks at step 4)
3. Explain why $\frac{pV}{T}$ depends only on the number of particles, and write $pV = nRT$ (ticks at step 6)
4. Find the amount of gas in moles, using SI units (ticks at step 7)

## Misconceptions this lesson fixes

- **A gas law can be used with °C** → putting 27 °C in place of 300 K makes the answer 11 times too big (step 7).
- **A heavier gas holds more particles in the same space** → equal volumes at the same temperature and pressure hold the same number of particles, whatever the gas (step 5).
- **Smaller molecules pack more into a flask** → in a gas the particles are tiny compared with the gaps, so their size hardly matters (step 5).
- **A balloon going up only feels the lower pressure** → the cold shrinks it too: 4.0 m³ becomes 12 m³, not 16 m³ (step 4).

## Metrics (HUD)

| key | label       | meaning                           |
| --- | ----------- | --------------------------------- |
| p   | Pressure    | pressure of the gas               |
| V   | Volume      | volume of the gas                 |
| T   | Temperature | temperature of the gas, in kelvin |
| n   | Amount      | amount of gas, in moles (mol)     |

Checked values (python3). Charles's law at 100 kPa: $V = 60 \times T \div 300$ mL, so 270, 300, 330, 360, 390 K give 54, 60, 66, 72, 78 mL. Balloon: $V_2 = 4.0 \times (100 \div 25) \times (225 \div 300) = 4.0 \times 4 \times 0.75 = 12.0$ m³; pressure alone would give 16 m³. Balloon radius in the picture grows as $\sqrt[3]{3} = 1.44$: 50 → 72 units. $R$: $101\,300 \times 0.0224 \div 273 = 8.31$ J/(mol·K). A 22.4 L cube is 28.2 cm on each side. Moles in the balloon: $n = 100\,000 \times 4.0 \div (8.31 \times 300) = 160.4$, about 160 mol; $160 \times 6.02 \times 10^{23} = 9.6 \times 10^{25}$ molecules. Mistakes: 27 in place of 300 K gives $400\,000 \div (8.31 \times 27) = 1783$ mol (11 times too many); 100 kPa written as 100 gives $0.160$ mol (1000 times too few). Practice: 3.0 L; 400 kPa; $2 \times 8.31 \times 300 \div 0.050 = 99\,720$ Pa; $2490 \div 2493 = 0.999$ mol; classroom $100\,000 \times 180 \div 2493 = 7220$ mol, $\times 0.029$ kg/mol $= 209$ kg.

## Storyboard

### Step 1 · Up, up and away · problem

**Title:** A weather balloon rises 10 km. What is its volume now?

**Scene:** Left: the ground (`segment`, y 410, x 40–420, tone `muted`) with a small weather balloon (`circle`, r 50, filled, tone `blue`, centre (130, 330)) on a string (`segment`) holding a box of instruments (`rect`). Label beside it: "Ground: 4.0 m³" / "100 kPa, 300 K". Up and to the right a dashed outline balloon (`circle`, dashed, tone `unknown`, centre (330, 130)) with "?" in it and a label "10 km up: 25 kPa, 225 K". A dashed arrow (`segment`) from the low balloon towards the high one. Right: a `panel` (x 470, w 300) titled "The balloon": "Ground: 100 kPa, 27 °C = 300 K", "10 km up: 25 kPa, −48 °C = 225 K", "Volume at ground: 4.0 m³", "Volume up there: ? m³" (tone unknown).

**Body:**

A weather balloon leaves the ground holding 4.0 m³ of helium at 100 kPa and 27 °C (300 K). It rises 10 km. Up there the pressure is only 25 kPa, and the air is −48 °C (225 K).

Lower pressure lets the balloon swell, but cold makes a gas shrink. <b>Which wins, and what is its volume now?</b>

**Callout (concept):** You met two gas laws: at a fixed temperature $pV$ stays the same (Boyle's law); at a fixed volume $p \div T$ stays the same, with $T$ in kelvin.

**Changes:** `+ balloon on the ground` · `+ outline of the balloon 10 km up` · `+ the question`

**Metrics:** p = 100 kPa → 25 kPa · V = 4.0 m³ → ? · T = 300 K → 225 K · n = ?

### Step 2 · Free plunger · explore

**Title:** Warm a gas at fixed pressure

**Scene:** The balloon and panel go. A syringe lies sideways in a water bath (`rect`, tone `blue`, fill, x 100–580, y 130–270) with a thermometer reading "T K" on its left. The barrel (`rect`, x 150–550, 5 units per mL, scale 10–80 mL) holds 10 air particles (`counter`, tone `muted`) and a plunger head that slides freely, with no hand on it. Label "Air: V mL at 100 kPa". Under it a `panel` (x 150, y 300, w 400) "V ÷ T" with one line "V mL ÷ T K = 0.2 mL per K" (highlighted). A slider sets the water temperature: 270, 300, 330, 360, 390 K. The plunger moves out as the water warms.

**Body:**

This syringe's plunger slides freely, so the air inside always stays at the outside pressure, 100 kPa. Warm the water bath and watch the plunger.

At 300 K the air takes 60 mL. At 330 K, a tenth hotter, it takes 66 mL, a tenth more. At a fixed pressure, <b>volume is proportional to temperature in kelvin</b>. This is <b>Charles's law</b>: $V \div T$ stays the same.

**Callout (insight):** Warmer particles hit the plunger harder. It slides out until the hits on each square centimetre are back down to 100 kPa.

**Changes:** `− balloon and panel` · `+ syringe in a water bath` · `+ slider for the temperature` · `+ V ÷ T card`

**Metrics:** p = 100 kPa · V = 60 mL · T = 300 K · n = fixed (live: 270 K → 54 mL; 330 K → 66 mL; 360 K → 72 mL; 390 K → 78 mL)

**Interaction:** `slider`: temperature, 270–390 K in steps of 30 K (starts at 300 K). The plunger, particles, thermometer, label, card and metrics update live.

### Step 3 · Three laws, one rule · derive

**Title:** Pressure × volume ÷ temperature stays the same

**Scene:** The syringe goes. Left: a `table` (x 40, y 80) with header "Keep fixed | What stays the same | Name" and rows "temperature | $pV$ | Boyle", "volume | $p \div T$ | pressure law", "pressure | $V \div T$ | Charles". Under it, `text` "All three: $\frac{pV}{T}$ stays the same" (tone `result`). Right: a `panel` (x 470, w 300) titled "Two moves": "1 → A: warm it, $V$ fixed", "$p_A = p_1 \times T_2 \div T_1$", "A → 2: squeeze it, $T$ fixed", "$p_2 V_2 = p_A V_1$", "$\frac{p_2 V_2}{T_2} = \frac{p_1 V_1}{T_1}$" (highlighted).

**Body:**

Each law holds one thing fixed. But you can reach any new state in two moves. First warm the gas to its new temperature in a rigid box: the pressure law gives its new pressure. Then squeeze it to its new volume at that temperature: Boyle's law takes over.

Put the two moves together and the result is one rule: for a fixed amount of gas, <b>$\frac{pV}{T}$ stays the same</b>.

**Callout (tip):** Each of the three laws is this one rule with one quantity held still. If $T$ doesn't change, it cancels and you get Boyle's law back.

**Changes:** `− syringe` · `+ table of the three laws` · `+ the two-move working`

**Metrics:** p = changes · V = changes · T = changes · n = fixed

### Step 4 · The balloon · technique

**Title:** The balloon grows three times bigger

**Scene:** The table and working go. The balloon picture from step 1 returns. The high balloon is now solid (`circle`, r 72, filled, tone `blue`, centre (330, 140)) with label "12 m³" (tone `result`). Right: a `panel` (x 470, w 300) titled "Combined gas law": "$\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$", "$V_2 = V_1 \times \frac{p_1}{p_2} \times \frac{T_2}{T_1}$", "$= 4.0 \times \frac{100}{25} \times \frac{225}{300}$", "$= 4.0 \times 4 \times 0.75$", "$= 12$ m³" (highlighted).

**Body:**

Rearrange the rule to find $V_2$. The pressure falls to a quarter, which on its own would make the balloon 4 times bigger. The temperature falls to 0.75 of its kelvin value, which shrinks it by that factor.

Together: $4.0 \times 4 \times 0.75 = 12$ m³. <b>The balloon grows to three times its volume.</b> The low pressure wins.

**Callout (insight):** Real weather balloons keep stretching as they climb, until the rubber bursts at about 30 km. The instruments then float down on a parachute.

**Changes:** `− table and working` · `+ balloon picture` · `~ high balloon: 12 m³` · `+ balloon working`

**Metrics:** p = 25 kPa · V = 12 m³ · T = 225 K · n = fixed

### Step 5 · Same space, same count · predict

**Title:** Which flask holds more molecules?

**Scene:** The balloons go. Two identical flasks (`rect`, x 110–330 and x 470–690, y 130–340), each labelled "1 L · 100 kPa · 300 K" above. Left flask: "hydrogen" under it; right flask: "carbon dioxide (22 × heavier)" under it. Inside each, a big "?" (tone `unknown`). After the reveal: the "?" go; the left flask holds 12 small particles (`counter`, r 6, tone `blue`) and the right one 12 bigger particles (`counter`, r 10, tone `accent`), and `text` "Same number of molecules" (tone `result`) under both.

**Body:**

Two flasks are the same size, at the same temperature and the same pressure. One holds hydrogen, the lightest gas. The other holds carbon dioxide, whose molecules are 22 times heavier. Which flask holds more molecules?

After the reveal:

<b>They hold the same number.</b> A heavy carbon dioxide molecule moves more slowly, so it hits the wall less often. But each hit is harder. At the same temperature the two effects cancel exactly; the next lesson shows why.

This is <b>Avogadro's law</b>: equal volumes of any gases, at the same temperature and pressure, hold equal numbers of particles. So $\frac{pV}{T}$ depends only on how many particles there are.

**Changes:** `− balloons` · `+ two identical flasks` · `~ (after you answer) the same number of particles in each`

**Metrics:** p = 100 kPa · V = 1 L · T = 300 K · n = ? (after the reveal: n = the same in both)

**Interaction:** `predict`: "Same size, same temperature, same pressure. Which flask holds more molecules?" Choices: (a) "the hydrogen flask: its molecules are smaller, so more fit in" (b) "the carbon dioxide flask: it is heavier, so it holds more" (c) "they hold the same number" ✔. Hint for (a): "In a gas the particles are tiny compared with the gaps between them, so their size hardly matters." Hint for (b): "The carbon dioxide flask is heavier because each molecule is heavier, not because there are more of them."

### Step 6 · Count in moles · derive

**Title:** $pV = nRT$

**Scene:** The flasks go. Left: a cube (`polygon`, front square x 80–280, y 150–350, with a dashed back square offset (50, −50) and joining edges, tone `muted`) labelled "1 mol of any gas" inside, "28 cm" under its front edge and "22.4 L at 273 K and 101.3 kPa" below. Right: a `panel` (x 400, w 370) titled "The gas constant": "1 mol at $T = 273$ K:", "$p = 101\,300$ Pa, $V = 0.0224$ m³", "$\frac{pV}{T} = \frac{101\,300 \times 0.0224}{273}$", "$= 8.31$ J/K for each mole", "$pV = nRT$" (highlighted).

**Body:**

Particles are counted in <b>moles</b>. One mole is $6.02 \times 10^{23}$ particles, the way one dozen is 12. Measure one mole of any gas at 273 K and 101.3 kPa (normal air pressure at sea level): it takes 22.4 L, a box 28 cm on each side.

So for one mole, $\frac{pV}{T} = 8.31$ J/K. This is the <b>gas constant</b> $R$. For $n$ moles there are $n$ times as many particles, so <b>$pV = nRT$</b>: the ideal gas equation.

**Callout (concept):** Units: Pa × m³ = $\frac{\text{N}}{\text{m}^2} \times \text{m}^3$ = N m = J. So $pV$ is measured in joules, and $R$ in J/(mol·K). An ideal gas is a model: its particles have no size and don't pull on each other. Real gases follow it closely unless they are very cold or squeezed hard.

**Changes:** `− flasks` · `+ one mole of gas as a cube` · `+ working for R`

**Metrics:** p = 101.3 kPa · V = 22.4 L · T = 273 K · n = 1 mol

### Step 7 · How much helium? · technique

**Title:** How many moles are in the balloon?

**Scene:** The cube goes. Left: the balloon on the ground (as step 1, centre (150, 300)) with labels "Balloon on the ground" and "4.0 m³, 100 kPa, 300 K" above it, on the left. Right: a `panel` (x 380, w 390) titled by the toggle case. A `toggle` picks the working:

- **SI units:** "$n = \frac{pV}{RT}$", "$= \frac{100\,000 \times 4.0}{8.31 \times 300}$", "$= 160$ mol" (highlighted, tone result), "$= 160 \times 6.02 \times 10^{23} = 9.6 \times 10^{25}$ molecules".
- **°C by mistake:** "$n = \frac{100\,000 \times 4.0}{8.31 \times 27}$", "$= 1783$ mol ✗", "11 times too many" (highlighted).
- **kPa by mistake:** "$n = \frac{100 \times 4.0}{8.31 \times 300}$", "$= 0.160$ mol ✗", "1000 times too few" (highlighted).

**Body:**

Rearrange $pV = nRT$ to $n = \frac{pV}{RT}$. Put every quantity in SI units: pressure in pascals, volume in cubic metres, temperature in kelvin.

The balloon holds <b>about 160 mol</b> of helium: nearly $10^{26}$ atoms. Switch to the wrong cases to see what happens if one unit slips.

**Callout (warn):** $R = 8.31$ only works with Pa, m³ and K. Change kPa to Pa (× 1000), litres to m³ (÷ 1000) and °C to K (+ 273) before you start.

**Changes:** `− cube` · `+ balloon on the ground` · `+ working for n` · `+ switch: right units or a slip`

**Metrics:** p = 100 kPa · V = 4.0 m³ · T = 300 K · n = 160 mol (°C by mistake: n = 1783 mol ✗; kPa by mistake: n = 0.160 mol ✗)

**Interaction:** `toggle`: "SI units" (starts here), "°C by mistake", "kPa by mistake". The panel and the n metric change.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The balloon at 10 km (12 m³) and on the ground (4.0 m³), as step 4, beside a `panel` (x 450, w 320) titled "Rules": "Fixed $p$: $V \div T$ stays the same", "$\frac{pV}{T}$ stays the same", "Same $p$, $V$, $T$: same count", "$pV = nRT$, $R = 8.31$ J/(mol·K)", "SI units: Pa, m³, K".

**Body:**

- <b>Charles's law:</b> at a fixed pressure, volume is proportional to temperature in kelvin.
- For a fixed amount of gas, <b>$\frac{pV}{T}$ stays the same</b>. The three gas laws are all part of it.
- Equal volumes of gases at the same temperature and pressure hold equal numbers of particles.
- <b>$pV = nRT$</b>, with $n$ in moles and $R = 8.31$ J/(mol·K). One mole is $6.02 \times 10^{23}$ particles.
- Use pascals, cubic metres and kelvin.

**Callout (next):** Next: why do gases obey this rule at all? Follow one molecule as it bounces around a box.

**Changes:** `− panel` · `+ both balloons` · `+ recap card`

**Metrics:** p = 25 kPa · V = 12 m³ · T = 225 K · n = 160 mol

## Recap

- Charles's law: at a fixed pressure, $V \div T$ stays the same ($T$ in kelvin).
- Combined gas law: $\frac{p_1 V_1}{T_1} = \frac{p_2 V_2}{T_2}$ for a fixed amount of gas.
- Avogadro's law: equal volumes at the same $T$ and $p$ hold equal numbers of particles.
- Ideal gas equation: $pV = nRT$, $R = 8.31$ J/(mol·K); one mole = $6.02 \times 10^{23}$ particles.
- Always use SI units: Pa, m³, K.

## Practice

1. Air in a syringe with a free plunger takes 2.0 L at 300 K. It is warmed to 450 K at the same pressure. What is its volume now? — **Answer:** 3.0 L — _Why:_ $V \div T$ stays the same: $2.0 \times 450 \div 300 = 3.0$ L.
2. A gas at 100 kPa, 6.0 L and 300 K is squeezed to 2.0 L and warms to 400 K. What is its pressure now? — **Answer:** 400 kPa — _Why:_ $p_2 = 100 \times \frac{6.0}{2.0} \times \frac{400}{300} = 100 \times 3 \times \tfrac43 = 400$ kPa.
3. 2.0 mol of gas is held in 0.050 m³ at 300 K. What is its pressure? — **Answer:** about 100 kPa — _Why:_ $p = \frac{nRT}{V} = \frac{2.0 \times 8.31 \times 300}{0.050} = 99\,720$ Pa.
4. How many moles of gas fill 24.9 L at 100 kPa and 300 K? — **Answer:** 1.0 mol — _Why:_ $n = \frac{100\,000 \times 0.0249}{8.31 \times 300} = \frac{2490}{2493} = 1.0$ mol.
5. A classroom is 10 m × 6 m × 3 m, full of air at 100 kPa and 27 °C. How many moles of air does it hold, and what is their mass? (One mole of air is 29 g.) — **Answer:** about 7200 mol, about 210 kg — _Why:_ $V = 180$ m³, $T = 300$ K: $n = \frac{100\,000 \times 180}{8.31 \times 300} = 7220$ mol; $7220 \times 0.029 = 209$ kg.

## Visuals needed

- Weather balloon: filled `circle` on a string (`segment`) with an instrument box (`rect`); a dashed `circle` for the unknown size.
- `syringe` (as in `gas-pressure-and-volume`, for `physics-2d`): a sideways barrel with a free plunger at a given volume and particles inside, lying in a water bath (`rect`) beside a thermometer (`rect` tube, `counter` bulb).
- `table`: the three gas laws.
- Two flasks (`rect`) with particles (`counter`) of two sizes.
- A cube for one mole: two squares and joining edges (`polygon`).
- `panel`: the working.

## Next up

`kinetic-theory`: follows one molecule bouncing around a box and builds $pV = nRT$ from Newton's laws, showing that temperature measures the particles' kinetic energy.
