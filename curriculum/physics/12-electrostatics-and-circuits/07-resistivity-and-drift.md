---
id: resistivity-and-drift
module: 12-electrostatics-and-circuits
title: Drift velocity and resistivity
summary: The electrons carrying 2 A through a wire crawl along at about a seventh of a millimetre each second. Work out that speed from scratch, and see how it leads to the resistance of any wire.
level: intermediate
minutes: 9
requires: [resistance-and-ohms-law, electric-field]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# Drift velocity and resistivity

## Why this matters

Switch on a lamp and it lights at once, yet the electrons in the wire crawl. In `current` you saw that they drift less than a millimetre each second. Now you can work out exactly how fast, from the size of the current and the wire. The same picture of electrons bumping through metal explains why copper is used for wiring, nichrome for heaters, and what a wire's resistance depends on.

## Goals

1. Picture the fast random motion of free electrons and the slow drift a field adds (ticks at step 2)
2. Derive $I = nAev$ and use it to find a drift speed (ticks at step 3)
3. Predict that a thinner wire carrying the same current has a faster drift (ticks at step 4)
4. Derive $R = \rho L/A$ with $\rho = m/(ne^2\tau)$ (ticks at step 5)
5. Tell resistance from resistivity, and compare copper, aluminium and nichrome (ticks at step 6)
6. Use $R = \rho L/A$ to design a heater element (ticks at step 7)

## Misconceptions this lesson fixes

- **Electrons race round the circuit at nearly the speed of light** → they zigzag fast but drift only 0.147 mm/s for 2 A in a 1 mm² copper wire; the field that starts them all moving is what travels fast (steps 2–3).
- **In a thinner wire the electrons go slower, because it resists more** → with the same current they must go faster: half the area, twice the drift speed (step 4).
- **Resistance and resistivity are the same thing** → resistance belongs to one wire and changes with its length and thickness; resistivity belongs to the material (step 6).
- **With no voltage, free electrons sit still** → they move at about $10^6$ m/s in random directions, so there is no net flow; a voltage adds a slow drift (step 2).

## Metrics (HUD)

| key  | label        | meaning                                         |
| ---- | ------------ | ----------------------------------------------- |
| i    | Current I    | current in the wire                             |
| area | Area A       | cross-section of the wire                       |
| vd   | Drift speed  | average speed of the electrons along the wire   |
| r    | Resistance R | resistance of the piece of wire being looked at |

Checked values (python3). Copper: $n = 8.5 \times 10^{28}$ free electrons per m³ (as in `current` and `semiconductors`), $e = 1.6 \times 10^{-19}$ C, $m = 9.11 \times 10^{-31}$ kg, $\rho = 1.7 \times 10^{-8}\ \Omega$ m (1.68, rounded). 2 A in 1 mm²: $v = 2 \div (8.5 \times 10^{28} \times 10^{-6} \times 1.6 \times 10^{-19}) = 1.47 \times 10^{-4}$ m/s = 0.147 mm/s; 1 m takes $1 \div 1.47 \times 10^{-4} = 6800$ s ≈ 1.9 h. 0.5 mm²: 0.294 mm/s. Mean time between bumps $\tau = m/(ne^2\rho) = 9.11 \times 10^{-31} \div (8.5 \times 10^{28} \times 2.56 \times 10^{-38} \times 1.7 \times 10^{-8}) = 2.5 \times 10^{-14}$ s. 1 m of 1 mm² wire: copper $1.7 \times 10^{-8} \div 10^{-6} = 0.017\ \Omega$; aluminium ($2.7 \times 10^{-8}$) 0.027 Ω; nichrome ($1.1 \times 10^{-6}$) 1.1 Ω. Heater: 1000 W at 230 V: $I = 4.35$ A, $R = 230 \div 4.348 = 52.9\ \Omega$; wire 0.5 mm across: $A = \pi \times (0.25 \times 10^{-3})^2 = 1.96 \times 10^{-7}$ m²; $L = 52.9 \times 1.96 \times 10^{-7} \div 1.1 \times 10^{-6} = 9.4$ m of nichrome; copper $52.9 \times 1.96 \times 10^{-7} \div 1.7 \times 10^{-8} = 610$ m. Random speed of free electrons in copper about $1.6 \times 10^6$ m/s (written "about $10^6$ m/s").

## Storyboard

### Step 1 · A crawling current · problem

**Title:** How fast do the electrons move?

**Scene:** Left: a close-up of a copper wire (`rect`, tone `given`, x 40–440, y 160–250), labelled "copper wire, close-up" above. Inside: 14 free electrons (`counter`, r 10, "−", tone `blue`) in two rows (y 185 and 225, x 70 to 406), and 6 fixed copper ions (`counter`, r 6, tone `muted`) in a row between them, inside the wire. Right: `text` "2 A in a wire 1 mm² across", "Drift speed of the electrons: ?" (tone `unknown`), "What sets its resistance: ?".

**Body:**

A lamp takes 2 A through a copper wire 1 mm² across, like the wiring in your walls. The wire is packed with <b>free electrons</b> that can wander through the metal, between fixed copper ions.

How fast do the electrons move along the wire to carry 2 A? And what decides how much the wire resists them?

**Callout (concept):** Copper has about $8.5 \times 10^{28}$ free electrons in every cubic metre: one for each atom.

**Changes:** `+ close-up of a copper wire` · `+ free electrons and ions` · `+ the questions`

**Metrics:** i = 2 A · area = 1 mm² · vd = ? · r = ?

### Step 2 · Zigzag and drift · explore

**Title:** A fast dance with a slow drift

**Scene:** The wire stays; the electrons fade, except one (tone `blue`, r 10) whose path is drawn as a zigzag (`polygon`, open, tone `blue`) from a dashed start circle. A `toggle` picks:

- **No voltage:** the zigzag wanders and ends next to where it began. No field arrow.
- **Voltage on:** a field arrow "$E$" points right above the wire; the same zigzag is stretched to the left each time, ending 112 units to the left, with a blue "drift" arrow under the wire.

Right: a `panel` (x 465, w 310): "random speed: about $10^6$ m/s", and "no voltage: no drift" or "voltage on: slow drift".

**Body:**

Even with no voltage, the free electrons dash about at around $10^6$ m/s, bouncing off the vibrating ions. But they go every way equally, so on average they get nowhere: no current.

Switch the voltage on. The field pushes every electron the opposite way to $E$ (it is negative). Between bumps each one gains a little speed that way, then loses it in the next bump. The result is a slow <b>drift</b> on top of the dance.

**Callout (tip):** The drift is drawn far bigger than real. The random speed is billions of times larger.

**Changes:** `~ electrons fade, one is tracked` · `+ its zigzag path` · `+ switch: voltage off or on`

**Metrics:** i = 2 A · area = 1 mm² · vd = ? · r = ? (no voltage: i = 0 A)

**Interaction:** `toggle`: "No voltage", "Voltage on". The path, field arrow, drift arrow, panel and current metric update.

### Step 3 · Count at a gate · derive

**Title:** $I = nAev$

**Scene:** The tracked path goes; all 14 electrons are back. A dashed "gate" line (`segment`) crosses the wire at x 360. The stretch of wire from x 250 to 360 is shaded (tone `accent`): "$v \times 1$ s" with a dimension arrow under it. The wire's end face is an ellipse at the left, labelled "area $A$". Right: a `panel` titled "Counting" (x 465, w 310): "slice of wire: volume $Av$", "charge in it: $nAve$", "$I = nAev$", "$v = \dfrac{I}{nAe}$", "$= \dfrac{2}{8.5 \times 10^{28} \times 10^{-6} \times 1.6 \times 10^{-19}}$", "$= 1.47 \times 10^{-4}$ m/s" (highlighted).

**Body:**

In one second every electron drifts a distance $v$. So the electrons that pass the gate in one second are the ones that started within $v$ of it: a slice of wire with volume $A \times v$, holding $nAv$ electrons and charge $nAve$. That is the current: <b>$I = nAev$</b>.

For 2 A in 1 mm² of copper: $v = 1.47 \times 10^{-4}$ m/s, <b>0.147 mm each second</b>. To drift one metre takes almost two hours.

**Callout (insight):** So why does the lamp light at once? The wire is already full of electrons, and the field that pushes them spreads along it at nearly the speed of light, so they all start drifting together.

**Changes:** `− the zigzag` · `+ a counting gate and the slice of wire` · `+ $I = nAev$`

**Metrics:** i = 2 A · area = 1 mm² · vd = 0.147 mm/s · r = ?

### Step 4 · A thinner wire · predict

**Title:** Same current, half the area

**Scene:** The gate goes. Two wires: the 1 mm² wire on top (x 40–440, y 70–160, 14 electrons in two rows) labelled "1 mm² across", and a thinner 0.5 mm² wire below (x 40–440, y 260–305, 7 electrons in one row) labelled "0.5 mm² across". A blue drift arrow 40 units long under the top wire. Right: "both carry 2 A", "1 mm²: 0.147 mm/s", "0.5 mm²: ?" (tone `unknown`). After the reveal, a drift arrow 80 units long appears under the thin wire, and its text becomes "0.5 mm²: 0.294 mm/s" (tone `result`).

**Body:**

The same 2 A flows through a copper wire with half the cross-section, 0.5 mm². How fast do its electrons drift?

After the reveal:

<b>Twice as fast: 0.294 mm/s.</b> The same charge must pass every second through half the area, and the density of free electrons $n$ is the same copper value. From $v = I/(nAe)$, halving $A$ doubles $v$, like a river speeding up where it narrows.

**Changes:** `~ the wire moves up` · `+ a thinner wire` · `~ (after you answer) its drift arrow, twice as long`

**Metrics:** i = 2 A · area = 0.5 mm² · vd = ? (after the answer: 0.294 mm/s) · r = ?

**Interaction:** `predict`: "In the 0.5 mm² wire, the electrons drift…" Choices: (a) "slower: a thinner wire holds them back more" (b) "at the same speed: it is the same copper" (c) "twice as fast" ✔. Hint for (a): "The current is fixed at 2 A. The same charge has to get through every second, through a narrower space." Hint for (b): "Same copper means the same $n$. But $I = nAev$ has $A$ in it: if $A$ halves while $I$ stays, something else must double."

### Step 5 · Bumps make resistance · derive

**Title:** Why $R = \rho L/A$

**Scene:** The two wires go. Left: one wire of length $L$ (`rect`, tone `given`, x 60–360, y 190–240) with its end face (ellipse) labelled "area $A$", "+" at the left end and "−" at the right, a field arrow "$E = V/L$" above, a dimension arrow "$L$" below, and one electron with a short leftward drift arrow. Right: a `panel` titled "From drift to resistance" (x 420, w 350): "field: $E = \dfrac{V}{L}$", "between bumps: $v = \dfrac{eE\tau}{m}$", "$I = nAev = \dfrac{ne^2\tau}{m}\,\dfrac{A}{L}\,V$", "$R = \dfrac{V}{I} = \dfrac{m}{ne^2\tau}\,\dfrac{L}{A}$", "$R = \rho\,\dfrac{L}{A}$, with $\rho = \dfrac{m}{ne^2\tau}$" (highlighted).

**Body:**

A voltage $V$ across a wire of length $L$ makes a field $E = V/L$ inside it. Each electron accelerates at $eE/m$, but only for the short time $\tau$ (tau) between bumps, so its drift speed is $v = eE\tau/m$.

Put that into $I = nAev$. The current comes out proportional to $V$ (Ohm's law), and $R = V/I = \rho\,\dfrac{L}{A}$. The <b>resistivity</b> $\rho = \dfrac{m}{ne^2\tau}$ depends only on the material: how many free electrons it has, and how often they bump.

**Callout (concept):** For copper, $\tau$ is about $2.5 \times 10^{-14}$ s. Heat the wire and its ions vibrate harder, so the bumps come sooner, $\tau$ falls and $\rho$ rises. That is why a filament bulb's resistance grows as it glows.

**Changes:** `− the two wires` · `+ a wire of length L across a voltage` · `+ the derivation`

**Metrics:** i = 2 A · area = 1 mm² · vd = 0.147 mm/s · r = ρL/A

### Step 6 · Three metals · explore

**Title:** Resistance and resistivity are different

**Scene:** The same wire, now labelled "1 m long, 1 mm² across" (dimension "1 m"); its colour follows the metal. A `toggle` picks the metal: **Copper** (tone `given`), **Aluminium** (tone `muted`), **Nichrome** (tone `error`). Right: a `panel` titled with the metal (x 420, w 350): "$\rho = 1.7 \times 10^{-8}\ \Omega$ m", "$R = \dfrac{\rho L}{A} = \dfrac{1.7 \times 10^{-8} \times 1}{10^{-6}}$", "$R = 0.017\ \Omega$" (highlighted), "used for: house wiring". Aluminium: $2.7 \times 10^{-8}$ Ω m, 0.027 Ω, "overhead power lines (light)". Nichrome: $1.1 \times 10^{-6}$ Ω m, 1.1 Ω, "heater and toaster coils".

**Body:**

Switch between three metals, each a 1 m wire, 1 mm² across. Copper resists least: 0.017 Ω. Aluminium is a little worse but much lighter, so it is used for overhead power lines. Nichrome, an alloy of nickel and chromium, has about 65 times the resistivity of copper: 1.1 Ω. It is used where you <b>want</b> heat.

**Callout (warn):** Resistance belongs to one particular wire; resistivity belongs to the material. Cut the copper wire in half and its resistance halves, but its resistivity is still $1.7 \times 10^{-8}\ \Omega$ m. The unit of $\rho$ is the ohm metre (Ω m), not the ohm.

**Changes:** `− the derivation` · `~ the wire is 1 m long` · `+ three metals to switch between`

**Metrics:** i = — · area = 1 mm² · vd = — · r = 0.017 Ω (aluminium: 0.027 Ω; nichrome: 1.1 Ω)

**Interaction:** `toggle`: "Copper", "Aluminium", "Nichrome". The wire's colour, the panel and the resistance metric update.

### Step 7 · Design a heater · technique

**Title:** How long is a heater's wire?

**Scene:** The wire goes. Left: a heater element: a ceramic rod (`rect`, tone `muted`, x 60–380, y 200–240) with a nichrome coil wound round it (an open zigzag `polygon`, tone `error`), labelled "nichrome wire, 0.5 mm thick" above and "about 9.4 m of it, coiled up" below. Right: a `panel` titled "1000 W heater on 230 V" (x 420, w 350): "$I = P/V = 1000 \div 230 = 4.35$ A", "$R = V/I = 230 \div 4.35 = 52.9\ \Omega$", "$A = \pi r^2 = 1.96 \times 10^{-7}\ \text{m}^2$", "$L = \dfrac{RA}{\rho} = \dfrac{52.9 \times 1.96 \times 10^{-7}}{1.1 \times 10^{-6}}$", "$L = 9.4$ m" (highlighted), "copper would need about 610 m".

**Body:**

A 1000 W room heater runs on the 230 V mains. It takes $1000 \div 230 = 4.35$ A, so its element needs $R = 230 \div 4.35 = 52.9\ \Omega$.

Make it from nichrome wire 0.5 mm across. Rearrange $R = \rho L/A$ to $L = RA/\rho$: you need <b>9.4 m</b>, coiled tightly round a rod. In copper you would need about 610 m, which is why heaters use nichrome.

**Callout (tip):** Change everything to metres first: 0.5 mm across means a radius of $0.25 \times 10^{-3}$ m, and 1 mm² is $10^{-6}$ m².

**Changes:** `− the straight wire` · `+ a coiled heater element` · `+ the design working`

**Metrics:** i = 4.35 A · area = 0.196 mm² · vd = — · r = 52.9 Ω

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The copper close-up from step 3 (14 electrons, ions, a drift arrow under it) on the left, beside a `panel` of rules.

**Body:**

- Free electrons dash about at around $10^6$ m/s; a field adds a slow <b>drift</b> against $E$.
- $I = nAev$: for 2 A in 1 mm² of copper, $v = 0.147$ mm/s. Thinner wire, same current: faster drift.
- Between bumps an electron gains $v = eE\tau/m$. This gives Ohm's law and $R = \rho\,\dfrac{L}{A}$.
- <b>Resistivity</b> $\rho = m/(ne^2\tau)$ belongs to the material, in Ω m. Copper $1.7 \times 10^{-8}$, nichrome $1.1 \times 10^{-6}$.
- Hotter metal: more bumps, higher $\rho$.

**Callout (next):** Next: a real battery has resistance inside it too. Why does a car's headlight dim when the starter motor turns?

**Changes:** `− the heater` · `+ the rules`

**Metrics:** i = 2 A · area = 1 mm² · vd = 0.147 mm/s · r = ρL/A

## Recap

- Drift velocity: $I = nAev_d$; $v_d$ is tiny (fractions of a mm/s) compared with the random speed (about $10^6$ m/s).
- $v_d = eE\tau/m$, with $\tau$ the mean time between collisions.
- $R = \rho L/A$, $\rho = m/(ne^2\tau)$; conductivity $\sigma = 1/\rho$; in a metal $\rho$ rises with temperature.
- Resistance depends on the sample; resistivity on the material (and its temperature).

## Practice

1. A current of 1 A flows in a copper wire 1 mm² across. Find the drift speed. — **Answer:** $7.4 \times 10^{-5}$ m/s (0.074 mm/s) — _Why:_ $v = I/(nAe) = 1 \div (8.5 \times 10^{28} \times 10^{-6} \times 1.6 \times 10^{-19}) = 7.4 \times 10^{-5}$ m/s.
2. The same current flows through a copper wire with 3 times the cross-section. What happens to the drift speed? — **Answer:** it becomes a third — _Why:_ $v = I/(nAe)$ with $I$, $n$ and $e$ unchanged, so $v \propto 1/A$.
3. Find the resistance of 2 m of copper wire 0.5 mm² across ($\rho = 1.7 \times 10^{-8}\ \Omega$ m). — **Answer:** 0.068 Ω — _Why:_ $R = \rho L/A = 1.7 \times 10^{-8} \times 2 \div (0.5 \times 10^{-6}) = 0.068\ \Omega$.
4. A wire is stretched to twice its length. Its volume stays the same. What happens to its resistance? — **Answer:** it becomes 4 times bigger — _Why:_ same volume and twice the length means half the area; $R = \rho L/A$ gets $\times 2$ from $L$ and $\times 2$ from $A$.
5. A wire 50 cm long and 0.2 mm² across has a resistance of 2.75 Ω. Find its resistivity, and say which metal from the lesson it could be. — **Answer:** $1.1 \times 10^{-6}\ \Omega$ m, nichrome — _Why:_ $\rho = RA/L = 2.75 \times 0.2 \times 10^{-6} \div 0.5 = 1.1 \times 10^{-6}\ \Omega$ m.

## Visuals needed

- Wire close-up: a `rect` tube with free electrons (`counter`, "−", tone `blue`) and fixed ions (small grey `counter`s); its end face an ellipse (a `polygon`).
- One electron's zigzag path: an open `polygon`, stretched sideways when the field is on; a field arrow "$E$" and a drift arrow (`segment`s).
- Counting gate: a dashed `segment` with a shaded slice (`rect`) and a dimension arrow.
- Heater element: a ceramic `rect` with a zigzag `polygon` coil.
- `panel`: counting, the derivation, the three metals, heater design, recap rules.

## Next up

`emf-and-internal-resistance`: with resistance understood down to the electrons, look inside the battery itself, which has resistance of its own.
