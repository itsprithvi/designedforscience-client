---
id: thermodynamic-processes
module: 10-thermodynamics
title: 'PV diagrams: isothermal and adiabatic'
summary: Squeeze the air in a blocked bicycle pump slowly, then fast. Same squeeze, different pressure, and the fast one gets hot. A pressure–volume graph shows why.
level: intermediate
minutes: 10
requires: [first-law, ideal-gas-equation]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# PV diagrams: isothermal and adiabatic

## Why this matters

Block the end of a bicycle pump with your thumb and push. Push slowly and nothing much happens to the pump. Push hard and fast, again and again, and the barrel gets warm. The same squeeze can end at different pressures and temperatures, depending on whether heat has time to leak out. A graph of pressure against volume shows each process as a path, and the area under the path is the work done.

## Goals

1. Show that the work done by a gas is the area under its path on a p–V diagram (ticks at step 2)
2. Describe an isothermal squeeze: temperature fixed, heat flows out (ticks at step 3)
3. Predict and explain why a fast (adiabatic) squeeze ends hotter and at a higher pressure (ticks at step 5)
4. Compare isothermal, adiabatic, constant-pressure and constant-volume processes with the first law (ticks at step 6)

## Misconceptions this lesson fixes

- **The same squeeze always gives the same pressure** → squeezed fast, the gas reaches 264 kPa, not 200 kPa, because it heats up (step 4).
- **Isothermal means no heat flows** → in the slow squeeze 139 J of heat leaves the gas; that is what keeps its temperature fixed (steps 3 and 6).
- **Adiabatic means the temperature stays the same** → adiabatic means no heat flows; the temperature still changes, by 96 K here (steps 5 and 6).
- **Work is just force × distance, so it has nothing to do with a graph** → for a gas, $W = p\,\Delta V$, which is the area under the line on a p–V diagram (step 2).

## Metrics (HUD)

| key | label       | meaning                                                          |
| --- | ----------- | ---------------------------------------------------------------- |
| p   | Pressure    | pressure of the air in the pump, in kPa                          |
| V   | Volume      | volume of the air, in litres (L)                                 |
| T   | Temperature | temperature of the air, in K                                     |
| W   | Work by gas | work done by the air on the piston; negative when it is squeezed |

Checked values (python3). Air in the pump: $p_1 = 100$ kPa, $V_1 = 2.0$ L, $T_1 = 300$ K, so $p_1 V_1 = 200$ J (1 kPa × 1 L = 1000 Pa × 0.001 m³ = 1 J), $nR = 200 \div 300 = 0.667$ J/K ($n = 0.0802$ mol with $R = 8.31$ J/(mol·K)). Air has $\gamma = 1.4$ and $\Delta U = \tfrac52 nR\,\Delta T = 1.67$ J per K for this air.
Isothermal ($pV = 200$): V = 2.0, 1.8, 1.6, 1.5, 1.4, 1.2, 1.0 L → p = 100, 111, 125, 133, 143, 167, 200 kPa; work on the gas $200 \ln(2 \div V)$ = 0, 21, 45, 58, 71, 102, 139 J ($200 \ln 2 = 138.6$ J).
Adiabatic ($pV^{1.4}$ fixed): at 1.0 L, $p = 100 \times 2^{1.4} = 263.9$ kPa, $T = 300 \times 2^{0.4} = 395.9$ K (122.9 °C); work on the gas $= (263.9 \times 1.0 - 200) \div 0.4 = 159.8$ J; check $159.8 \div 1.667 = 95.9$ K. Intermediate: 1.5 L → 149.6 kPa, 336.6 K; 1.2 L → 204.5 kPa, 368.0 K.
Step 2: 100 kPa × (2.0 − 1.0) L = 100 J. Step 6, all from 100 kPa, 2.0 L, 300 K: isothermal to 1.0 L: Q = −139 J, ΔU = 0, W = −139 J; adiabatic to 1.0 L: Q = 0, ΔU = +160 J, W = −160 J; constant pressure, heated to 3.0 L: T = 450 K, W = 100 × 1.0 = +100 J, ΔU = 1.667 × 150 = +250 J, Q = +350 J; constant volume, heated to 150 kPa: T = 450 K, W = 0, ΔU = +250 J, Q = +250 J.
Diesel: $300 \times 20^{0.4} = 994$ K = 721 °C; $100 \times 20^{1.4} = 6629$ kPa (about 6600 kPa).

## Storyboard

### Step 1 · Slow or fast · problem

**Title:** Same squeeze, same pressure?

**Scene:** Left: a bicycle-pump barrel drawn sideways (`rect`, x 50–340, y 150–230, closed at the left end, 90 units per litre) with the outlet blocked; a piston (`rect`, accent) at 2.0 L (x 230) with a rod (`segment`) and a handle on the right. Ten air particles (`counter`, r 7, tone `muted`) inside. Readings above the barrel: "100 kPa" and "300 K"; under it "2.0 L". A dashed outline of the piston at 1.0 L (x 140) labelled "push to here". Right: `text` "Push from 2.0 L to 1.0 L", then two lines "Slowly: ? kPa" and "Fast: ? kPa" (the "?" tone `unknown`).

**Body:**

Block the end of a bicycle pump and trap 2.0 L of air at 100 kPa and 300 K (27 °C). Now push the piston in until the air fills only 1.0 L.

Do it once slowly, and once as fast as you can. <b>Does the air end at the same pressure both times?</b> And why does the pump get warm when you pump fast?

**Callout (concept):** A litre (L) is 0.001 m³. A kilopascal (kPa) is 1000 Pa.

**Changes:** `+ blocked pump with 2.0 L of air` · `+ target: 1.0 L` · `+ the question`

**Metrics:** p = 100 kPa · V = 2.0 L · T = 300 K · W = ?

### Step 2 · Work is an area · derive

**Title:** Work done by a gas is the area under its graph

**Scene:** The question text goes. The pump stays; its piston sits at 2.0 L with a dashed outline at 1.0 L, a double arrow (`segment`, both ends) between them labelled "d", and a force arrow (`segment`, arrow, tone `accent`) on the piston labelled "F = pA". Right: `axes` (x 480–760, y 50–350), volume 0–3.5 L across, pressure 0–300 kPa up. A horizontal line at 100 kPa from 1.0 L to 2.0 L, with the rectangle under it shaded (`polygon` on the frame, tone `accent`) and labelled "100 J". Bottom left: a `panel` (x 30, y 280, w 410) "Work by the gas": "$F = pA$", "$W = Fd = pAd = p\,\Delta V$", "$100\ \text{kPa} \times 1.0\ \text{L} = 100\ \text{J}$" (highlighted).

**Body:**

Suppose the air pushes the piston out from 1.0 L to 2.0 L at a steady 100 kPa. It pushes on the piston's area $A$ with force $F = pA$. Moving the piston a distance $d$, it does work $W = Fd = pAd$. And $Ad$ is the change in volume, so <b>$W = p\,\Delta V$</b>.

On a graph of pressure against volume (a <b>p–V diagram</b>), $p\,\Delta V$ is the area of the shaded rectangle: $100\ \text{kPa} \times 1.0\ \text{L} = 100\ \text{J}$.

**Callout (insight):** When the pressure changes as the volume changes, the work is still the area under the curve. Cut it into thin strips and add them up: that is what an integral does.

**Changes:** `− the question` · `+ p–V diagram with the work as an area` · `+ W = pΔV worked out`

**Metrics:** p = 100 kPa · V = 2.0 L · T = 300 K · W = +100 J (for this push out)

### Step 3 · The slow squeeze · explore

**Title:** Squeeze slowly: the temperature stays put

**Scene:** The rectangle and panel go. The graph shows the curve $p = 200 \div V$ from 1.0 to 2.0 L (dashed, tone `blue`), with a solid `plot` from 2.0 L to the slider volume and a `point` there; the area under the solid part is shaded (tone `blue`). The pump follows the slider: the piston moves, particles crowd closer, the readings show the pressure and "300 K". Red arrows (`segment`, arrow, tone `error`) leave the barrel wall labelled "heat out" once the piston has moved. Bottom left: a `panel` (x 30, y 280, w 410) "Slow squeeze": "Temperature stays 300 K", "$pV = 200$ J stays the same", "Work you do = area: 139 J" (live value), "Heat out = work you do".

**Body:**

Drag the volume slider from 2.0 L to 1.0 L. Pushed slowly, the warm air has time to pass heat to the barrel and the room, so it stays at 300 K. A process at a fixed temperature is <b>isothermal</b>. Here $pV$ stays 200 J, so at 1.0 L the pressure is 200 kPa.

The shaded area is the work you do on the air: 139 J at 1.0 L. The temperature does not change, so the internal energy does not change ($\Delta U = 0$). By the first law, $Q = \Delta U + W = 0 + (-139) = -139$ J: <b>139 J of heat flows out</b>.

**Callout (tip):** The area under $p = 200 \div V$ from 1.0 L to 2.0 L is $200 \ln 2 = 139$ J. The area under a $1/V$ curve needs the natural logarithm, ln.

**Changes:** `− rectangle and panel` · `+ isothermal curve and its area` · `+ heat leaving the barrel` · `+ volume slider`

**Metrics:** p = 100 kPa · V = 2.0 L · T = 300 K · W = 0 J (live: 1.5 L → 133 kPa, −58 J; 1.2 L → 167 kPa, −102 J; 1.0 L → 200 kPa, −139 J)

**Interaction:** `slider`: volume, 1.0–2.0 L in steps of 0.1 L (starts at 2.0 L). The piston, particles, readings, curve, shaded area, heat arrows, panel and metrics update live.

### Step 4 · The fast squeeze · predict

**Title:** Squeeze fast: what is the pressure at 1.0 L?

**Scene:** The heat arrows and slider go. The pump sits at 1.0 L with readings "? kPa" and "? K" (tone `unknown`). The graph keeps the isothermal curve (solid `blue`, labelled "slow"), with a `text` "fast?" (tone `unknown`) at 1.0 L. Bottom left: a `panel` "Fast squeeze": "Over in a fraction of a second", "No time for heat to leave". After the reveal: a steeper `plot` (tone `error`, labelled "fast") from (2.0 L, 100 kPa) to (1.0 L, 264 kPa) with a `point`; the readings become "264 kPa" and "396 K"; particles turn tone `error`.

**Body:**

Now push from 2.0 L to 1.0 L in a fraction of a second, so no heat has time to leave. What is the pressure at 1.0 L?

After the reveal:

<b>More than 200 kPa: about 264 kPa.</b> With no time for heat to leave, all the work you do stays in the air as internal energy. The air warms to about 396 K (123 °C), and hotter particles hit the piston harder.

A process in which no heat flows in or out is <b>adiabatic</b>. On the graph its curve is steeper than the isothermal one.

**Changes:** `− heat arrows` · `+ fast squeeze to 1.0 L` · `~ (after you answer) the adiabatic curve, 264 kPa and 396 K`

**Metrics:** p = ? · V = 1.0 L · T = ? · W = ? (after the reveal: p = 264 kPa · T = 396 K · W = −160 J)

**Interaction:** `predict`: "Squeezed fast to 1.0 L, the pressure is…" Choices: (a) "200 kPa, the same as the slow squeeze: same air, same volume" (b) "more than 200 kPa" ✔ (c) "less than 200 kPa: the air had less time to push back". Hint for (a): "Boyle's law needs a fixed temperature. In a fast squeeze, where does the work you do go?" Hint for (c): "The particles hit the piston millions of times in that fraction of a second. If they gain energy, do they push harder or softer?"

### Step 5 · Why it heats up · derive

**Title:** No heat out, so the work warms the air

**Scene:** The pump goes. Left: a `panel` (x 30, y 60, w 410) "Fast squeeze": "No heat flows: $Q = 0$", "First law: $0 = \Delta U + W$", "You do 160 J of work: $\Delta U = +160$ J", "This air: 1.67 J per kelvin", "$160 \div 1.67 = 96$ K: 300 K → 396 K", "Adiabatic: $pV^{1.4}$ stays the same" (highlighted). Right: the graph with both curves, the area under the adiabatic one shaded (tone `error`, labelled "160 J") and the isothermal one's edge kept dashed.

**Body:**

The fast squeeze is adiabatic, so $Q = 0$ and the first law becomes $\Delta U = -W$. The air does −160 J of work (you do 160 J on it), so its internal energy <b>rises by 160 J</b>.

For air, $\Delta U = \tfrac52 nR\,\Delta T$, which for this 2.0 L of air is 1.67 J for each kelvin. So 160 J warms it by 96 K, to 396 K. Hotter air at the same volume has a higher pressure, which is why the adiabatic curve is steeper. Its rule is $pV^{\gamma}$ = constant, with $\gamma = 1.4$ for air: $100 \times 2^{1.4} = 264$ kPa.

**Callout (concept):** The fast squeeze takes more work than the slow one, 160 J against 139 J: the area under the steeper curve is bigger.

**Changes:** `− pump` · `+ first-law working for the fast squeeze` · `~ area under the adiabatic curve`

**Metrics:** p = 264 kPa · V = 1.0 L · T = 396 K · W = −160 J

### Step 6 · Four processes · explore

**Title:** Four ways to change a gas

**Scene:** The graph shows one path from the start point A (2.0 L, 100 kPa), chosen by a `toggle`, with the area under it shaded; the other paths are not drawn. Left: a `panel` (x 30, y 60, w 410) titled with the process: "Fixed: …", "$Q = …$", "$\Delta U = …$", "$W = …$", "$Q = \Delta U + W$ ✓".

- **Isothermal (slow squeeze):** curve to (1.0 L, 200 kPa). Fixed: temperature. Q = −139 J, ΔU = 0, W = −139 J.
- **Adiabatic (fast squeeze):** steeper curve to (1.0 L, 264 kPa). Fixed: no heat flows. Q = 0, ΔU = +160 J, W = −160 J.
- **Constant pressure (isobaric):** heated, it expands along a flat line to (3.0 L, 100 kPa), 450 K. Q = +350 J, ΔU = +250 J, W = +100 J.
- **Constant volume (isochoric):** heated in a locked cylinder, straight up to (2.0 L, 150 kPa), 450 K. Q = +250 J, ΔU = +250 J, W = 0, no area.

**Body:**

Switch between the four processes. Each has one thing held fixed: the temperature, the heat (none), the pressure or the volume. In each, the first law balances: <b>$Q = \Delta U + W$</b>.

Compare the last two. Both end at 450 K, so both gain 250 J of internal energy. But the expanding gas also does 100 J of work, so it needs 350 J of heat, not 250 J.

**Callout (warn):** Isothermal does not mean no heat flows: in the slow squeeze 139 J of heat leaves. Adiabatic means no heat flows, and yet the temperature still changes: up 96 K here.

**Changes:** `− first-law working` · `+ four processes to switch between` · `+ panel for each one`

**Metrics:** p = 200 kPa · V = 1.0 L · T = 300 K · W = −139 J (live: adiabatic 264 kPa, 1.0 L, 396 K, −160 J; constant pressure 100 kPa, 3.0 L, 450 K, +100 J; constant volume 150 kPa, 2.0 L, 450 K, 0 J)

**Interaction:** `toggle`: "Isothermal" (starts here), "Adiabatic", "Constant p", "Constant V". The path, shaded area, panel and metrics change.

### Step 7 · Diesel engines · insight

**Title:** An engine with no spark plug

**Scene:** The graph and panel go. Left: two long barrels (`rect`): the top one (y 120–180, x 40–440) full of air with its piston at the right end, labelled "Start: 20 parts of air, 300 K"; the bottom one (y 260–320) with its piston at x 62, the air squeezed into the first part (tone `error`), a fuel spray (`segment`s, tone `accent`) coming in at the end, labelled "Squeezed fast to 1 part". Right: a `panel` (x 470, y 100, w 300) "Diesel engine": "Squeeze to $\tfrac{1}{20}$ of the volume", "$T = 300 \times 20^{0.4} = 994$ K", "about 720 °C", "Fuel sprayed in catches fire" (highlighted).

**Body:**

A diesel engine uses an adiabatic squeeze instead of a spark. Its piston squeezes air to about one twentieth of its volume, so fast that little heat escapes. The air gets hotter than 700 °C.

Diesel fuel sprayed into that air <b>catches fire by itself</b>. Your bicycle pump does the same thing on a small scale: every fast push warms the air, and the warm air warms the barrel.

**Callout (tip):** For an adiabatic squeeze of air, $T$ rises by a factor of (volume ratio)$^{0.4}$: twice the squeeze, $2^{0.4} = 1.32$ times the temperature in kelvin.

**Changes:** `− graph and panel` · `+ diesel cylinder before and after` · `+ diesel numbers`

**Metrics:** p = about 6600 kPa · V = 1/20 of the start · T = 994 K · W = below 0 (work is done on the air)

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Right: the graph with the isothermal (blue, "slow") and adiabatic (red, "fast") curves from (2.0 L, 100 kPa). Left: a `panel` of rules.

**Body:**

- On a <b>p–V diagram</b>, the work done by a gas is the area under its path: $W = p\,\Delta V$ for a flat line.
- <b>Isothermal:</b> temperature fixed, $pV$ fixed, $\Delta U = 0$, so heat out = work done on the gas.
- <b>Adiabatic:</b> no heat flows, so $\Delta U = -W$: squeezed, the gas warms; $pV^{\gamma}$ is fixed and the curve is steeper.
- Constant pressure: $W = p\,\Delta V$. Constant volume: $W = 0$, so $Q = \Delta U$.
- Every process obeys the first law, $Q = \Delta U + W$.

**Callout (next):** Next: take a gas round a loop of these processes, again and again. That is a heat engine.

**Changes:** `− diesel cylinder` · `+ both curves` · `+ recap card`

**Metrics:** p = 264 kPa · V = 1.0 L · T = 396 K · W = −160 J

## Recap

- Work done by a gas = area under its path on a p–V diagram; $W = p\,\Delta V$ at constant pressure.
- Isothermal: $T$ fixed, $pV$ = constant, $\Delta U = 0$, $Q = W$.
- Adiabatic: $Q = 0$, $\Delta U = -W$, $pV^{\gamma}$ = constant ($\gamma = 1.4$ for air); a fast squeeze heats the gas.
- Isobaric: $p$ fixed, $W = p\,\Delta V$. Isochoric: $V$ fixed, $W = 0$, $Q = \Delta U$.
- 1 kPa × 1 L = 1 J.

## Practice

1. A gas expands at a steady 150 kPa from 2.0 L to 5.0 L. How much work does it do? — **Answer:** 450 J — _Why:_ $W = p\,\Delta V = 150\ \text{kPa} \times 3.0\ \text{L} = 450$ J.
2. 3.0 L of air at 100 kPa is squeezed slowly, at a fixed temperature, to 1.5 L. What is its new pressure? — **Answer:** 200 kPa — _Why:_ isothermal, so $pV$ stays 300 J: $300 \div 1.5 = 200$ kPa.
3. A sealed rigid can of gas is given 300 J of heat. How much work does the gas do, and what is $\Delta U$? — **Answer:** $W = 0$, $\Delta U = +300$ J — _Why:_ the volume can't change, so no work is done and $Q = \Delta U$.
4. A gas expands adiabatically and does 120 J of work. What is $\Delta U$, and does the gas warm or cool? — **Answer:** −120 J; it cools — _Why:_ $Q = 0$, so $\Delta U = -W = -120$ J: the energy for the work comes out of the gas.
5. Air at 300 K is squeezed adiabatically to a quarter of its volume. What is its temperature now? — **Answer:** about 522 K (249 °C) — _Why:_ $T = 300 \times 4^{0.4} = 300 \times 1.74 = 522$ K.

## Visuals needed

- Pump or cylinder (for kit `physics-2d`): a sideways barrel with a piston at a given volume, particles inside that crowd closer, readings for pressure and temperature. Until then: `rect`, `segment`, `counter`, `text`.
- `axes` + `plot` + `point`: p–V curves (isothermal $p = 200/V$, adiabatic $p = 100 \times (2/V)^{1.4}$, flat and vertical lines), drawn up to a slider value.
- Shaded area under a curve: a `polygon` on the frame, filled.
- Heat arrows leaving the barrel: `segment` with arrows.
- `panel`: working and rules.

## Next up

`heat-engines`: a heat engine takes a gas round a closed loop on the p–V diagram; the area inside the loop is the useful work it does each cycle.
