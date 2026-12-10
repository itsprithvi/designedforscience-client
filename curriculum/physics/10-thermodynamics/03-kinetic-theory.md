---
id: kinetic-theory
module: 10-thermodynamics
title: 'Kinetic theory: pressure from molecules'
summary: Nobody can time a single air molecule, yet a pressure gauge and a pair of scales tell you how fast they fly. Build the gas laws from one molecule bouncing in a box.
level: intermediate
minutes: 10
requires: [ideal-gas-equation, momentum]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# Kinetic theory: pressure from molecules

## Why this matters

The air around you is made of molecules far too small to see, let alone time with a stopwatch. Yet with only a pressure gauge and a mass measurement you can work out that they fly at about 500 m/s, faster than sound. The same idea explains what temperature really is: the average kinetic energy of the molecules.

## Goals

1. Explain why doubling the molecules' speed makes the pressure four times bigger (ticks at step 3)
2. Derive $pV = \tfrac13 Nm\overline{c^2}$ from one molecule bouncing in a box (ticks at step 4)
3. Find the rms speed of air molecules from pressure and density (ticks at step 5)
4. Show that the average kinetic energy of a molecule is $\tfrac32 kT$ (ticks at step 6)

## Misconceptions this lesson fixes

- **Twice the speed, twice the pressure** → each hit is twice as hard and there are twice as many hits each second, so the pressure is 4 times bigger (steps 2–3).
- **All the molecules in a gas move at the same speed** → speeds are spread out; the rms speed is a kind of average (step 5).
- **Same temperature means same speed** → it means the same average kinetic energy; light hydrogen molecules move 3.7 times faster than nitrogen ones (step 7).
- **Heavier molecules carry more energy at the same temperature** → the average kinetic energy is $\tfrac32 kT$ for every gas (steps 6–7).

## Metrics (HUD)

| key | label       | meaning                                      |
| --- | ----------- | -------------------------------------------- |
| p   | Pressure    | pressure of the gas, or the push on one wall |
| rho | Density     | mass of each cubic metre of gas              |
| c   | Speed       | speed of the molecules (rms speed for a gas) |
| ke  | Energy each | average kinetic energy of one molecule       |

Checked values (python3). Air at 100 kPa and 290 K (17 °C), one mole 29 g: $\rho = 100\,000 \times 0.029 \div (8.31 \times 290) = 1.20$ kg/m³. rms speed $\sqrt{3p/\rho} = \sqrt{3 \times 100\,000 \div 1.2} = \sqrt{250\,000} = 500$ m/s; check with $\sqrt{3RT/M} = \sqrt{3 \times 8.31 \times 290 \div 0.029} = 499$ m/s. 500 m/s × 3.6 = 1800 km/h. One molecule in a 10 cm box: hits on one wall each second $= v \div 2L = v \div 0.2$: 250, 500, 750, 1000 m/s give 1250, 2500, 3750, 5000; push per hit ×1, ×2, ×3, ×4; force ×1, ×4, ×9, ×16. $k = 8.31 \div 6.02 \times 10^{23} = 1.38 \times 10^{-23}$ J/K. $\tfrac32 kT$: 290 K → $6.0 \times 10^{-21}$ J; 100 to 600 K → 2.07, 4.14, 6.21, 8.28, 10.35, 12.42 × 10⁻²¹ J. rms speeds $\sqrt{3RT/M}$: H₂ (0.002 kg/mol) at 100–600 K → 1116, 1579, 1934, 2233, 2496, 2735 m/s; N₂ (0.028 kg/mol) → 298, 422, 517, 597, 667, 731 m/s; ratio $\sqrt{14} = 3.74$. Practice: O₂ at 300 K 483 m/s; $\sqrt{3 \times 120\,000 \div 1.0} = 600$ m/s; $\tfrac32 \times 1.38 \times 10^{-23} \times 300 = 6.21 \times 10^{-21}$ J; N₂ 517 → 1034 m/s needs 4 × 300 = 1200 K = 927 °C.

## Storyboard

### Step 1 · How fast is air? · problem

**Title:** How fast do air molecules fly?

**Scene:** Left: a box of gas (`rect`, x 60–360, y 90–390) with 14 air particles (`counter`, r 10, tone `muted`), each with a motion arrow (`segment`, arrow); burst marks (three short `segment`s, tone `accent`) where some hit the walls. Under it: "1 m³ of air". Right: a `panel` (x 420, w 350) titled "What you can measure": "Pressure: 100 kPa (gauge)", "Mass of 1 m³: 1.2 kg (scales)", "Temperature: 290 K (17 °C)", "Speed of a molecule: ? m/s" (highlighted, tone unknown).

**Body:**

The air in a room is at 100 kPa and 17 °C (290 K). A cubic metre of it has a mass of 1.2 kg, so its density is 1.2 kg/m³. Its molecules are far too small to see, and far too fast to time.

Can you work out <b>how fast they fly</b> from the pressure and the density alone?

**Callout (concept):** From Module 02: momentum is mass × velocity, $mv$. A force on something equals the change in its momentum each second.

**Changes:** `+ box of air molecules` · `+ what you can measure` · `+ the question`

**Metrics:** p = 100 kPa · rho = 1.2 kg/m³ · c = ? · ke = ?

### Step 2 · Twice as fast · predict

**Title:** Double the speed: what happens to the pressure?

**Scene:** The box stays; its motion arrows grow to twice their length. The panel changes to "Every molecule twice as fast" with lines "Speed: × 2", "Pressure: × ?" (tone unknown). After the reveal the panel shows "Each hit: × 2 as hard", "Hits each second: × 2", "Pressure: × 4" (highlighted, tone result).

**Body:**

Suppose every molecule in the box suddenly moves twice as fast, in the same directions. There are no more molecules than before. What happens to the pressure on the walls?

After the reveal:

Two things change. Each molecule hits the wall <b>twice as hard</b>, because its momentum is doubled. And it crosses the box in half the time, so it hits the wall <b>twice as often</b>.

Together that is $2 \times 2 = 4$ times the push each second: four times the pressure.

**Changes:** `~ motion arrows twice as long` · `~ panel: twice as fast` · `~ (after you answer) pressure × 4`

**Metrics:** p = ? · rho = 1.2 kg/m³ · c = × 2 · ke = ? (after the reveal: p = × 4)

**Interaction:** `predict`: "Every molecule moves twice as fast. The pressure…" Choices: (a) "doubles, because each molecule hits twice as hard" (b) "goes up 4 times" ✔ (c) "stays the same, because there are no more molecules". Hint for (a): "Faster molecules also reach the wall more often. Count both effects." Hint for (c): "The same molecules hit harder and more often, so the walls feel a bigger push."

### Step 3 · One molecule · explore

**Title:** Follow one molecule across a box

**Scene:** The box of air goes. Left: a box (`rect`, x 50–290, y 110–350) labelled "L = 10 cm" under it, with one molecule (`counter`, r 12, tone `blue`) near the right wall and a dashed path (`segment`, dashed) across the box, an arrow (`segment`, arrow) showing its velocity (length grows with speed) and a burst mark on the right wall. Right (x 340–770): three labelled bars (`rect`, filled) with values at their ends: "Push on each hit: $2mv$" (× 1 to × 4), "Hits on the wall each second: $v \div 2L$" (1250 to 5000), "Average force: $\frac{mv^2}{L}$" (× 1 to × 16, tone `accent`). A slider sets the speed: 250, 500, 750, 1000 m/s.

**Body:**

One molecule of mass $m$ flies across a box at speed $v$. It bounces off the right wall and comes back at $v$, so its momentum changes from $+mv$ to $-mv$: the wall gives it, and gets, a push of <b>$2mv$</b>.

It returns to that wall after a trip of $2L$, so it hits $v \div 2L$ times each second. Force = push per hit × hits per second $= 2mv \times \frac{v}{2L} = \frac{mv^2}{L}$. Slide the speed: <b>the force grows as $v^2$</b>.

**Callout (tip):** A real molecule does not fly straight across: it zig-zags in every direction. The next step deals with that.

**Changes:** `− box of air` · `+ one molecule in a box` · `+ bars: push, hits, force` · `+ speed slider`

**Metrics:** p = force × 1 · rho = one molecule · c = 250 m/s · ke = × 1 (live: 500 m/s → force × 4, ke × 4; 750 → × 9; 1000 → × 16)

**Interaction:** `slider`: speed, 250–1000 m/s in steps of 250 (starts at 250). The molecule's arrow, the bars, their values and the metrics update live.

### Step 4 · Every molecule · derive

**Title:** From one molecule to the whole gas

**Scene:** The box and bars go. Left: a cube box (front square x 60–260, y 160–360; dashed back square offset (60, −60); joining edges) with one molecule (`counter`, tone `blue`) at the centre, a velocity arrow $c$ (`segment`, arrow, tone `accent`), and its three parts as thinner arrows: $v_x$ across, $v_y$ up, $v_z$ out of the box towards you (diagonal, down-left), labelled; $c$ is their sum. Right: a `panel` (x 380, w 390) titled "Building the gas law": "One molecule: $F = \frac{m v_x^2}{L}$", "Pressure: $p = \frac{F}{L^2} = \frac{m v_x^2}{V}$", "$N$ molecules: $pV = Nm\,\overline{v_x^2}$", "No direction is special: $\overline{v_x^2} = \tfrac13\overline{c^2}$", "$pV = \tfrac13 Nm\,\overline{c^2}$" (highlighted).

**Body:**

Only the part of the velocity across the box, $v_x$, carries a molecule to the right wall, so one molecule pushes it with $\frac{mv_x^2}{L}$. Divide by the wall's area $L^2$ to get pressure; $L^3$ is the volume $V$. Add up all $N$ molecules, using the mean of $v_x^2$, written $\overline{v_x^2}$.

Each speed $c$ splits into three parts, with $c^2 = v_x^2 + v_y^2 + v_z^2$. The molecules fly every way equally, so on average each part is a third of $\overline{c^2}$. That gives <b>$pV = \tfrac13 Nm\,\overline{c^2}$</b>.

**Callout (concept):** $Nm$ is the total mass of the gas, so $\frac{Nm}{V}$ is its density $\rho$. Divide both sides by $V$: $p = \tfrac13\rho\,\overline{c^2}$.

**Changes:** `− box and bars` · `+ molecule in a cube with its velocity split into three parts` · `+ the derivation`

**Metrics:** p = 100 kPa · rho = 1.2 kg/m³ · c = ? · ke = ?

### Step 5 · 500 m/s · technique

**Title:** Air molecules fly at about 500 m/s

**Scene:** The cube goes. Left: the box of air from step 1 (scaled to x 40–280, y 110–350) with "1 m³ of air" under it. Right: a `panel` (x 330, w 440) titled "rms speed": "$p = \tfrac13\rho\,\overline{c^2}$, so $\overline{c^2} = \frac{3p}{\rho}$", "$\overline{c^2} = \frac{3 \times 100\,000}{1.2} = 250\,000$ m²/s²", "$c_{\text{rms}} = \sqrt{250\,000} = 500$ m/s" (highlighted), "$500$ m/s $= 1800$ km/h".

**Body:**

Put in the measurements: $\overline{c^2} = \frac{3p}{\rho} = \frac{3 \times 100\,000}{1.2} = 250\,000$ m²/s². Its square root is <b>500 m/s</b>, or 1800 km/h.

Not every molecule moves at 500 m/s: some are slow, some much faster. This is the <b>rms speed</b> (root mean square): square every speed, take the mean, then the square root.

**Callout (insight):** Sound in air travels at 343 m/s. That fits: sound is passed along by molecules bumping into each other, so it can't outrun them.

**Changes:** `− cube` · `+ box of air` · `+ rms working`

**Metrics:** p = 100 kPa · rho = 1.2 kg/m³ · c = 500 m/s · ke = ?

### Step 6 · What temperature is · derive

**Title:** Temperature measures kinetic energy

**Scene:** The box goes. Left: a thermometer (tube `rect`, column `segment`, bulb `counter`, tone `error`) reading "290 K" at x 90, and beside it one molecule (`counter`, r 14, tone `blue`) with an arrow, labelled "average KE" / "$6.0 \times 10^{-21}$ J". Right: a `panel` (x 300, w 470) titled "Two ways to write pV": "Molecules: $pV = \tfrac13 Nm\,\overline{c^2}$", "Gas equation: $pV = nRT = NkT$", "$k = \frac{R}{N_A} = \frac{8.31}{6.02 \times 10^{23}} = 1.38 \times 10^{-23}$ J/K", "So $\tfrac13 m\overline{c^2} = kT$", "$\tfrac12 m\overline{c^2} = \tfrac32 kT$" (highlighted).

**Body:**

$N$ molecules make $n = N \div N_A$ moles, where $N_A = 6.02 \times 10^{23}$. So $nRT = NkT$, with $k = R \div N_A$, the <b>Boltzmann constant</b>. Set the two ways of writing $pV$ equal and divide by $N$.

Multiply by $\tfrac32$: the average kinetic energy of one molecule is <b>$\tfrac32 kT$</b>. Temperature in kelvin measures the molecules' average kinetic energy. At 290 K it is $6.0 \times 10^{-21}$ J.

**Callout (insight):** This is why gas laws need kelvin. At 0 K the molecules would have the least energy possible; double the kelvin temperature and you double their average kinetic energy.

**Changes:** `− box of air` · `+ thermometer and one molecule` · `+ the two ways to write pV`

**Metrics:** p = 100 kPa · rho = 1.2 kg/m³ · c = 500 m/s · ke = $6.0 \times 10^{-21}$ J

### Step 7 · Light and heavy · explore

**Title:** Hydrogen and nitrogen at the same temperature

**Scene:** The thermometer and panel go. Two rows of bars (x 60–560): "hydrogen, H₂ (2 g per mole)" with a blue bar and "nitrogen, N₂ (28 g per mole)" with an accent bar, each bar's length its rms speed (450 units = 3000 m/s) with the value at its end. Under them, a `panel` (x 60, y 290, w 480) "Average KE of each molecule" with the line "$\tfrac32 kT = \ldots$ J: the same for both" (highlighted). Right: a thermometer at x 680 reading "T K". A slider sets the temperature: 100 to 600 K in steps of 100.

**Body:**

Slide the temperature. At every temperature both gases have the same average kinetic energy, $\tfrac32 kT$. But a hydrogen molecule is 14 times lighter, so it must move $\sqrt{14} = 3.7$ times faster: <b>1934 m/s against 517 m/s at 300 K</b>.

Double the kelvin temperature and the energy doubles, but the speed grows only $\sqrt{2} = 1.41$ times. Hydrogen's fastest molecules can escape Earth's gravity, which is why the air holds almost none.

**Callout (warn):** The same temperature means the same average kinetic energy, not the same speed. Light molecules move faster.

**Changes:** `− thermometer and panel` · `+ speed bars for hydrogen and nitrogen` · `+ energy card` · `+ temperature slider`

**Metrics:** p = 100 kPa · rho = — · c = H₂ 1934 m/s, N₂ 517 m/s · ke = $6.21 \times 10^{-21}$ J (live: 100 K → 1116 / 298 m/s, $2.07 \times 10^{-21}$ J; 200 K → 1579 / 422, 4.14; 400 K → 2233 / 597, 8.28; 500 K → 2496 / 667, $1.04 \times 10^{-20}$ J; 600 K → 2735 / 731, $1.24 \times 10^{-20}$ J)

**Interaction:** `slider`: temperature, 100–600 K in steps of 100 (starts at 300 K). Both bars, their values, the energy card, the thermometer and the metrics update live.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The bars go. Left: the box of air from step 1 (scaled). Right: a `panel` (x 330, w 440) titled "Rules": "Pressure = molecules' momentum changes", "Twice the speed: 4 × the pressure", "$pV = \tfrac13 Nm\,\overline{c^2}$, $p = \tfrac13\rho\,\overline{c^2}$", "Air: $c_{\text{rms}} \approx 500$ m/s", "Average KE = $\tfrac32 kT$".

**Body:**

- Gas pressure comes from molecules' momentum changing as they bounce off the walls.
- Each hit gives $2mv$, and faster molecules hit more often, so pressure grows as speed squared.
- <b>$pV = \tfrac13 Nm\,\overline{c^2}$</b>, or $p = \tfrac13\rho\,\overline{c^2}$. Air molecules fly at about 500 m/s.
- The average kinetic energy of a molecule is <b>$\tfrac32 kT$</b>, with $k = 1.38 \times 10^{-23}$ J/K.
- Same temperature, same average energy: lighter molecules move faster.

**Callout (next):** Next: heat a gas and let it push a piston. Where does the energy go?

**Changes:** `− bars` · `+ box of air` · `+ recap card`

**Metrics:** p = 100 kPa · rho = 1.2 kg/m³ · c = 500 m/s · ke = $6.0 \times 10^{-21}$ J

## Recap

- Pressure: molecules bouncing off walls; each hit changes momentum by $2mv$.
- $pV = \tfrac13 Nm\overline{c^2}$ and $p = \tfrac13\rho\overline{c^2}$.
- $c_{\text{rms}} = \sqrt{3p/\rho} = \sqrt{3RT/M}$; about 500 m/s for air at room temperature.
- Average kinetic energy of a molecule: $\tfrac32 kT$, $k = R/N_A = 1.38 \times 10^{-23}$ J/K.
- Same $T$: same average kinetic energy; lighter molecules have higher speeds.

## Practice

1. Oxygen has a molar mass of 0.032 kg/mol. What is the rms speed of its molecules at 300 K? — **Answer:** about 483 m/s — _Why:_ $c_{\text{rms}} = \sqrt{3RT/M} = \sqrt{3 \times 8.31 \times 300 \div 0.032} = \sqrt{233\,700} = 483$ m/s.
2. A gas at 120 kPa has a density of 1.0 kg/m³. What is the rms speed of its molecules? — **Answer:** 600 m/s — _Why:_ $\sqrt{3p/\rho} = \sqrt{3 \times 120\,000 \div 1.0} = \sqrt{360\,000} = 600$ m/s.
3. A gas is heated from 300 K to 600 K. By what factor do the average kinetic energy and the rms speed of its molecules change? — **Answer:** energy × 2, speed × 1.41 — _Why:_ energy is proportional to $T$; speed to $\sqrt{T}$, and $\sqrt{2} = 1.41$.
4. What is the average kinetic energy of a gas molecule at 27 °C? — **Answer:** $6.21 \times 10^{-21}$ J — _Why:_ $T = 300$ K, so $\tfrac32 kT = 1.5 \times 1.38 \times 10^{-23} \times 300 = 6.21 \times 10^{-21}$ J.
5. Nitrogen molecules have an rms speed of 517 m/s at 27 °C. At what temperature would their rms speed be 1034 m/s? — **Answer:** 1200 K (927 °C) — _Why:_ twice the speed needs $2^2 = 4$ times the kelvin temperature: $4 \times 300 = 1200$ K, and $1200 - 273 = 927$ °C.

## Visuals needed

- `particles` (for `physics-2d`): a box of gas molecules with motion arrows and burst marks where they hit the walls. Until then: `rect`, `counter`, `segment` (as in `gas-pressure-and-volume`).
- One molecule in a box with its velocity arrow and a dashed path.
- Horizontal bars (`rect`, filled) with values at their ends, for push, hits and force, and for rms speeds.
- A cube (two squares and joining edges) with a velocity `vector` split into $v_x$, $v_y$, $v_z$.
- `thermometer` (planned for `physics-2d`): tube, column and bulb, with a reading.
- `panel`: the derivation and the working.

## Next up

`first-law`: heat a gas so its molecules speed up and push a piston out; the energy splits between the work done and the gas's internal energy.
