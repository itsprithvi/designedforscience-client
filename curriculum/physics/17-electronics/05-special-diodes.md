---
id: special-diodes
module: 17-electronics
title: LEDs, solar cells and Zener diodes
summary: A red LED lights at 1.9 V and a blue one needs 2.7 V. The energy gap explains why, and run backwards, the same junction becomes a solar cell.
level: advanced
minutes: 10
requires: [pn-junction, photons]
curricula: [ISC 12, TN 12, A Level 9702]
---

# LEDs, solar cells and Zener diodes

## Why this matters

Festival lights, phone screens, TV remotes, rooftop solar panels and phone chargers all use special p–n junctions. An LED turns electrons into light, a solar cell turns light into a current, and a Zener diode holds a voltage steady. All three follow from the energy gap and the junction you already know.

## Goals

1. Explain how an LED makes light and find its colour from the energy gap, $\lambda \approx 1240/E_g$ (ticks at step 2)
2. Explain why an LED's turn-on voltage is about $E_g/e$ (ticks at step 4)
3. Explain how a solar cell turns photons into a current, and why only photons above the gap count (ticks at step 5)
4. Describe how a Zener diode holds a voltage steady (ticks at step 7)

## Misconceptions this lesson fixes

- **More current or voltage changes an LED's colour** → doubling the current doubles the photons each second, but each still carries the gap's 1.9 eV, so a red LED stays red (step 3).
- **All LEDs need the same voltage** → each electron must bring at least the photon's energy, so red needs about 1.9 V and blue about 2.7 V (step 4).
- **Any light makes a solar cell work** → 1500 nm infrared photons carry 0.83 eV, less than silicon's 1.12 eV gap, and pass straight through (step 5).
- **Brighter sunlight raises a solar cell's voltage** → it raises the current; the voltage stays about 0.5 V (step 6).
- **Reverse breakdown always destroys a diode** → a Zener diode is built to work in breakdown, as long as a resistor limits the current (step 7).

## Metrics (HUD)

| key  | label      | meaning                                                             |
| ---- | ---------- | ------------------------------------------------------------------- |
| gap  | Energy gap | energy gap of the material, eV                                      |
| lam  | Wavelength | wavelength of the light given out or taken in, nm                   |
| volt | Voltage    | turn-on voltage of the LED, voltage of the cell, or Zener's voltage |

Constants and checks (python): $h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^8$ m/s, $e = 1.6 \times 10^{-19}$ C, $hc = 1243$ eV nm, rounded to 1240 as in `photons`. $\lambda = 1240/E_g$: 1.4 eV 886 nm (infrared), 1.5 eV 827 nm, 1.6 eV 775 nm, 1.7 eV 729 nm, 1.8 eV 689 nm, 1.9 eV 653 nm (red), 2.0 eV 620 nm, 2.1 eV 590 nm, 2.2 eV 564 nm, 2.3 eV 539 nm, 2.4 eV 517 nm, 2.5 eV 496 nm, 2.6 eV 477 nm, 2.7 eV 459 nm, 2.8 eV 443 nm, 2.9 eV 428 nm, 3.0 eV 413 nm, 3.1 eV 400 nm. Colour names as in `photons` (> 620 nm red, > 590 orange, > 570 yellow, > 495 green, ≥ 450 blue, ≥ 380 violet), with > 750 nm infrared. LEDs: red 650 nm → $1240/650 = 1.91$ eV; green 530 nm → 2.34 eV; blue 460 nm → 2.70 eV; so turn-on about 1.9 V, 2.3 V, 2.7 V. Silicon gap 1.12 eV → longest useful wavelength $1240/1.12 = 1107$ nm; 1500 nm → 0.83 eV. Solar cell 15.6 cm square: area $0.156^2 = 0.0243\ \text{m}^2$; full sun 1000 W/m² brings 24.3 W; current 9.0 A in full sun, in proportion to the light; voltage taken as 0.5 V while working (model: it drops a little in dim light); power $0.5 \times 9.0 = 4.5$ W; efficiency $4.5/24.3 = 18\%$. 60 cells in a row: 30 V, 270 W. Zener 5.1 V with 100 Ω: supply $V_s$ above 5.1 V gives $I = (V_s - 5.1)/100$: 6 V 9 mA, 9 V 39 mA, 12 V 69 mA (Zener power $5.1 \times 0.069 = 0.35$ W). Planck check: $h = eV\lambda/c = 1.6 \times 10^{-19} \times 2.1 \times 590 \times 10^{-9} / 3.00 \times 10^8 = 6.6 \times 10^{-34}$ J s. 405 nm → 3.06 eV; 1300 nm → 0.95 eV.

## Storyboard

### Step 1 · Three LEDs · problem

**Title:** Why does each colour need its own voltage?

**Scene:** Three LED symbols in a row at y 160, x 160, 400 and 640: a short wire, a triangle pointing right, a bar, a short wire, and two small arrows leaving it. Behind each, a soft glow (`circle`, filled, faint) in its colour (tones `error`, `result`, `blue`). Under each: "red LED", "green LED", "blue LED" and "lights at 1.9 V", "lights at 2.3 V", "lights at 2.7 V". Bottom: `text` "Why a different voltage for each colour?" (tone `unknown`) and "What sets the colour?".

**Body:**

A string of festival lights has red, green and blue <b>LEDs</b> (light-emitting diodes). Each one is a p–n junction that glows when current flows forwards through it.

Turn the voltage up slowly and they don't all light together: red starts at about 1.9 V, green at 2.3 V and blue at 2.7 V. <b>Why does each colour need its own voltage?</b>

**Callout (concept):** An LED is a diode: it lets current through one way only, from p to n, like the diodes in a rectifier.

**Changes:** `+ three LEDs` · `+ their turn-on voltages` · `+ the question`

**Metrics:** gap = ? · lam = ? · volt = ?

### Step 2 · Light from the gap · explore

**Title:** An electron falls, a photon flies out

**Scene:** LEDs go. An energy axis (`segment` with arrow, x 50, y 410 → 110, "energy"). A full band (`polygon` rectangle, x 90–350, y 360–410, accent) and an empty band above it (muted outline, 50 high), 60 scene units per eV above the full band, labelled inside. An electron (`counter`) in the empty band and a hole (dashed `circle`) in the full band, with a falling arrow between them at x 220. A double arrow at x 375 marks the gap, with its size beside it. A photon (`plot` wave packet, in the light's colour, wavelength drawn in proportion) leaves at x 440–560. Right: `panel` (x 590–775) titled with the colour ("Red light"): "$E_g$ = 1.9 eV", "$\lambda \approx 1240 / E_g$", "= 653 nm".

**Body:**

At the junction of a forward-biased LED, electrons from the n side meet holes from the p side. An electron in the empty band <b>falls into a hole</b> in the full band and loses energy equal to the gap. That energy leaves as one <b>photon</b>.

Drag the slider to try materials with different gaps. A photon's energy is $E = hf$, so with $\lambda$ in nm, $\lambda \approx 1240/E_g$. A bigger gap gives a bluer photon.

**Callout (concept):** Makers choose the gap by choosing the material: gallium arsenide (1.4 eV) gives the infrared in a TV remote; indium gallium nitride (2.7 eV) gives blue.

**Changes:** `− LEDs` · `+ bands with an electron falling into a hole` · `+ the photon it gives out` · `+ gap slider`

**Metrics:** gap = 1.9 eV · lam = 653 nm · volt = ? (live: gap and lam follow the slider)

**Interaction:** `slider`: energy gap, 1.4–3.1 eV in steps of 0.1 eV (starts at 1.9 eV). The empty band, the gap arrow, the photon's colour and wavelength, the panel and the metrics update live.

### Step 3 · More current · predict

**Title:** Double the current: what changes?

**Scene:** Bands go. Left: the red LED symbol (x 100–320, y 190), with its glow, and above it "10 mA → 20 mA". Right: two `card`s (x 470–770, y 150 and 270): "Colour: ?" and "Brightness: ?". After the reveal they flip: "Colour: still red, 653 nm" (tone `error`) and "Brightness: about double" (tone `result`), and the glow gets stronger.

**Body:**

You double the current through the red LED, from 10 mA to 20 mA. What happens to its light?

After the reveal:

<b>It gets brighter, but stays the same red.</b> Twice the current means twice as many electrons fall across the gap each second, so twice as many photons.

Each photon still carries the gap's energy, 1.9 eV, so the colour can't change. You met this with photons: a stronger source sends more photons, not bigger ones.

**Changes:** `− bands` · `+ red LED, current doubled` · `~ (after you answer) the cards turn over`

**Metrics:** gap = 1.9 eV · lam = ? · volt = ? (after the answer: lam = 653 nm)

**Interaction:** `predict`: "Twice the current through a red LED…" Choices: (a) "it turns orange or blue: more current gives more energetic light" (b) "it gets brighter and stays the same red" ✔ (c) "it stays as bright but turns a deeper red". Hint for (a): "Each photon's energy is the fall across the gap, and the gap hasn't changed." Hint for (c): "More electrons crossing each second means more falls, so more photons each second."

### Step 4 · Why 1.9 V? · derive

**Title:** Each electron must pay for a photon

**Scene:** LED and cards go. A `table` (x 90–710, y 70): "LED" | "wavelength" | "$E_g = 1240/\lambda$" | "turns on at"; rows "red | 650 nm | 1.91 eV | about 1.9 V", "green | 530 nm | 2.34 eV | about 2.3 V", "blue | 460 nm | 2.70 eV | about 2.7 V", each row's colour name in its tone. Below: big `text` "$eV \geq E_g$, so $V \approx E_g / e$" and "1 V gives each electron 1 eV".

**Body:**

A battery of voltage $V$ gives each electron that passes through it an energy $eV$: 1 eV for every volt. To make a photon of energy $E_g$, an electron must bring at least $E_g$.

So an LED lights only once $V$ reaches about $E_g/e$: <b>1.9 V for red, 2.3 V for green, 2.7 V for blue</b>. A bigger gap means bluer light and a higher turn-on voltage. That answers the question from the start.

**Callout (tip):** Real LEDs need a little more than $E_g/e$ (a blue one about 3 V), because some energy is lost as heat on the way.

**Changes:** `− LED and cards` · `+ table of gaps and turn-on voltages` · `+ the rule`

**Metrics:** gap = 1.9 eV · lam = 653 nm · volt = 1.9 V

### Step 5 · Run it backwards · insight

**Title:** A solar cell: light in, current out

**Scene:** Table goes. A silicon p–n junction: p block (`polygon` rectangle, x 80–310, y 150–260, tone `accent`, faint, "p") and n block (x 310–540, tone `blue`, faint, "n"), with the junction (dashed rectangle, x 280–340) and its field arrow (from n to p, "field") above it. A wire loop under it (from the p end down to y 360, across, up to the n end) with a lamp at x 310. A photon (`plot` wave packet) comes down onto the junction from above. Right: `panel` (x 560–775).

- **Red light, 650 nm:** an electron (`counter`) moves into the n block and a hole (dashed `circle`) into the p block, with arrows; the lamp glows; "current flows" under the loop. Panel: "photon: 1.91 eV", "gap: 1.12 eV", "more than the gap:", "frees an electron".
- **Infrared, 1500 nm:** the photon passes straight through and out below the block; no pair; the lamp is dark; "no current". Panel: "photon: 0.83 eV", "gap: 1.12 eV", "less than the gap:", "it passes through".

**Body:**

An LED turns current into light. A <b>solar cell</b> does the reverse. It is a wide silicon p–n junction with light falling on it.

A photon with more energy than the gap lifts an electron across it, making an electron and a hole. The junction's electric field pushes the electron to the n side and the hole to the p side, so <b>current flows round the circuit</b>. Switch to infrared and see what happens.

**Callout (concept):** Silicon can only use photons above 1.12 eV: wavelengths shorter than $1240/1.12 = 1107$ nm. Most of sunlight is like that.

**Changes:** `− table` · `+ silicon junction in a circuit, lit by one photon` · `+ red / infrared switch`

**Metrics:** gap = 1.12 eV · lam = 650 nm · volt = ? (infrared: lam = 1500 nm)

**Interaction:** `toggle`: "Red light, 650 nm", "Infrared, 1500 nm" (starts on red). The photon, the electron and hole, the lamp, the panel and the metrics update.

### Step 6 · More sunlight · explore

**Title:** More light, more current

**Scene:** Junction goes. Left: one solar cell (`polygon` square, x 60–240, y 140–320, tone `blue`, with thin silver lines across it) and "one cell, 15.6 cm square" under it; above it, sun rays (`segment`s with arrows, tone `given`) whose brightness follows the slider. Middle: `axes` (x 330–550, y 80–320): sunlight 0–1000 W/m² across, "current (A)" 0–10 up, a `plot` of $I = 9.0 \times$ sunlight/1000 and a `point` at the slider. Right: `panel` (x 585–775) titled "Sunlight: 500 W/m²": "current: 4.5 A", "voltage: ≈ 0.5 V", "power: 2.25 W". Bottom: "A panel joins 60 cells in a row: 30 V, 270 W in full sun."

**Body:**

Drag the sunlight. Each photon absorbed sends about one electron round the circuit, so <b>the current grows in step with the light</b>: 9 A from one cell in full sun (1000 W/m²).

The voltage hardly changes. It is set by the gap: a working silicon cell gives about 0.5 V. To get a useful voltage, a panel joins many cells in a row: 60 cells give 30 V. (We treat the voltage as fixed; in dim light it drops a little.)

**Callout (insight):** Full sun brings $1000 \times 0.0243 = 24$ W onto the cell, and it delivers 4.5 W: about 18%. The rest warms the cell.

**Changes:** `− junction` · `+ one solar cell, graph of current against sunlight` · `+ sunlight slider`

**Metrics:** gap = 1.12 eV · lam = under 1107 nm · volt = 0.5 V

**Interaction:** `slider`: sunlight, 0–1000 W/m² in steps of 100 (starts at 500). The rays, the point, the panel update live.

### Step 7 · Zener diode · explore

**Title:** A diode that holds the voltage steady

**Scene:** Cell and graph go. A circuit (x 60–520): a supply (cell symbol) on the left wire at x 100 with its voltage beside it, a 100 Ω resistor on the top wire (x 250), a Zener diode on the wire at x 400 pointing up (connected backwards: its bar towards +), and a voltmeter (`circle` "V") across it at x 510, with its reading ("output") to its right. The current is shown above the resistor. Right: `axes` (x 600–760, y 100–300): supply 0–12 V across, "output (V)" 0–8 up, a `plot` that rises along $V_{out} = V_s$ and turns flat at 5.1 V, and a `point` at the slider.

**Body:**

A diode connected backwards blocks. But push harder and at a certain reverse voltage, the <b>breakdown voltage</b>, it suddenly lets current through. A <b>Zener diode</b> is made to break down at an exact voltage, here 5.1 V.

Drag the supply. Below 5.1 V nothing flows and the output follows the supply. Above it, the Zener lets through just enough current to keep its own voltage at 5.1 V, and the resistor takes the rest. This keeps a charger's output steady.

**Callout (warn):** Breakdown doesn't wreck a Zener diode: it is built to work there. The resistor keeps the current small; without it the current would grow until the diode overheated.

**Changes:** `− solar cell and graph` · `+ Zener circuit and output graph` · `+ supply slider`

**Metrics:** gap = 1.12 eV · lam = none · volt = 5.1 V (live: below 5.1 V, volt = the supply)

**Interaction:** `slider`: supply, 0–12 V in steps of 1 V (starts at 9 V). The current, the voltmeter reading, the point and the metrics update live (9 V: 39 mA; 12 V: 69 mA).

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the three symbols, small, one above the other: LED ("light out"), solar cell ("light in"), Zener ("holds 5.1 V"). Right: a `panel` of rules.

**Body:**

- In an <b>LED</b>, electrons fall across the gap and each gives out a photon of energy $E_g$: $\lambda \approx 1240/E_g$ nm.
- A bigger gap gives bluer light and a higher turn-on voltage, $V \approx E_g/e$. More current gives more photons: brighter, same colour.
- A <b>solar cell</b> runs backwards: photons above the gap make electron–hole pairs, and the junction's field drives them round the circuit.
- A <b>Zener diode</b> breaks down at an exact reverse voltage and holds it steady.

**Callout (next):** Next: put two junctions back to back, and a tiny current can control a big one. That is the transistor.

**Changes:** `− Zener circuit and graph` · `+ the three symbols` · `+ recap card`

**Metrics:** gap = 1.9 eV · lam = 653 nm · volt = 1.9 V

## Recap

- LED: an electron falls across the gap and gives out one photon; $\lambda \approx 1240/E_g$ nm.
- Turn-on voltage $\approx E_g/e$: red 1.9 V, green 2.3 V, blue 2.7 V.
- More current: more photons, same colour.
- Solar cell: photons above the gap (silicon: shorter than 1107 nm) make a current; more light, more current; about 0.5 V per cell.
- Zener diode: breaks down at a set reverse voltage and holds it.

## Practice

1. An LED is made from a material with a 1.4 eV gap. What wavelength does it give out, and can you see it? — **Answer:** about 886 nm; no, it is infrared — _Why:_ $1240 / 1.4 = 886$ nm, beyond red (about 750 nm). TV remotes use LEDs like this.
2. A violet LED gives out 405 nm. About what voltage does it need before it lights? — **Answer:** about 3.1 V — _Why:_ $E_g = 1240/405 = 3.06$ eV, so $V \approx E_g/e \approx 3.1$ V.
3. An amber LED (590 nm) starts to glow at 2.1 V. Use $eV = hc/\lambda$ to estimate Planck's constant. — **Answer:** about $6.6 \times 10^{-34}$ J s — _Why:_ $h = eV\lambda/c = 1.6 \times 10^{-19} \times 2.1 \times 590 \times 10^{-9} / 3.00 \times 10^8 = 6.6 \times 10^{-34}$ J s.
4. Will a silicon solar cell give any current in light of wavelength 1300 nm? — **Answer:** no — _Why:_ each photon carries $1240/1300 = 0.95$ eV, less than silicon's 1.12 eV gap, so it can't make an electron–hole pair.
5. A 5.1 V Zener diode and a 100 Ω resistor are connected to a 12 V supply. What current flows, and what power does the Zener take? — **Answer:** 69 mA; about 0.35 W — _Why:_ the resistor has $12 - 5.1 = 6.9$ V across it, so $I = 6.9/100 = 0.069$ A; $P = 5.1 \times 0.069 = 0.35$ W.

## Visuals needed

- `circuit` (kit `physics-2d`): diode, LED (diode with two arrows out), Zener (bar with bent ends), cell, resistor, lamp, voltmeter. Until it exists: `segment`s, `polygon` triangles and outlines, `circle`s, as in `emf-and-internal-resistance`.
- `energyBands`: full and empty bands, gap arrow, an electron falling into a hole (as in `semiconductors`).
- `wave` packet for a photon: `plot` on a scene-unit frame (as in `photons`).
- `card`: two result cards that flip after the prediction.
- `axes` + `plot` + `point`: solar-cell current against sunlight; Zener output against supply.
- `table`, `panel`: gaps and turn-on voltages, working, recap rules.

## Next up

`transistors`: two p–n junctions back to back make a device in which a tiny base current controls a collector current about 100 times bigger, as a switch or an amplifier.
