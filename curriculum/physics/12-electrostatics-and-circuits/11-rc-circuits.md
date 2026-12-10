---
id: rc-circuits
module: 12-electrostatics-and-circuits
title: Charging and discharging a capacitor
summary: Switch a phone charger off at the wall and its little light fades instead of going out at once. A capacitor is emptying through a resistor, and one number, RC, says how fast.
level: intermediate
minutes: 10
requires: [capacitors, kirchhoffs-laws]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# Charging and discharging a capacitor

## Why this matters

Switch off a phone charger at the wall and its little light doesn't go out at once: it fades over a second or two. Inside, a capacitor is emptying through a resistor. The same slow fill and slow fade sets the delay of a car's wipers, the wait before a camera flash is ready again and the tick of a heart pacemaker.

## Goals

1. Predict that the charging current starts big and dies away, fast at first and then slowly (ticks at step 2)
2. Explore how the capacitor's voltage and the resistor's voltage share the supply as the capacitor charges (ticks at step 3)
3. Use the time constant $RC$ and $V_C = \varepsilon\,(1 - e^{-t/RC})$ for charging (ticks at step 4)
4. Explain why a bigger resistor or a bigger capacitor makes the change slower (ticks at step 5)
5. Use $V_C = V_0\,e^{-t/RC}$ and the half-life $0.69\,RC$ for discharging (ticks at step 7)

## Misconceptions this lesson fixes

- **A capacitor fills at a steady rate, then stops** → the current is biggest at the start, 0.6 mA, and falls by the same fraction every second (steps 2–3).
- **The time constant is the time to fill or empty** → after one $RC$ it is only 63% full; it takes about $5RC$ to be 99% there (step 4).
- **A capacitor loses the same voltage every second** → it keeps the same fraction: 6 V → 2.21 V → 0.81 V, not 6 V → 2.21 V → 0 V (step 6).

## Metrics (HUD)

| key | label             | meaning                                           |
| --- | ----------------- | ------------------------------------------------- |
| t   | Time t            | time since the switch was moved, in seconds       |
| Vc  | Capacitor voltage | the voltage $V_C$ across the capacitor, in volts  |
| I   | Current           | the current through the resistor, in milliamperes |
| tau | Time constant RC  | resistance × capacitance, in seconds              |

Checked values (python3). Cell $\varepsilon = 6$ V (ideal), $R = 10$ kΩ, $C = 100$ μF (as in `capacitors`), so $RC = 10\,000 \times 100 \times 10^{-6} = 1.0$ s and $Q_\text{full} = 100\ \mu\text{F} \times 6\ \text{V} = 600\ \mu$C. Start current $6 \div 10\,000 = 0.6$ mA. Charging, $V_C = 6(1 - e^{-t})$, $I = 0.6e^{-t}$ mA, $Q = 600(1 - e^{-t})$ μC: t = 0.5 s → 2.36 V, 0.36 mA, 236 μC; 1 s → 3.79 V, 0.22 mA, 379 μC; 2 s → 5.19 V, 0.08 mA, 519 μC; 3 s → 5.70 V, 0.03 mA, 570 μC; 4 s → 5.89 V; 5 s → 5.96 V (99.3%). Units: Ω × F = (V/A) × (C/V) = C/A = s. Slider R (100 μF): 5 kΩ → RC 0.5 s, 1.2 mA; 10 → 1 s, 0.6 mA; 15 → 1.5 s, 0.4 mA; 20 → 2 s, 0.3 mA; 25 → 2.5 s, 0.24 mA; 30 → 3 s, 0.2 mA; at $t = RC$ always $V_C = 3.79$ V and $I = 0.37 \times$ the start current (5 kΩ: 0.44 mA; 10: 0.22; 15: 0.15; 20: 0.11; 25: 0.09; 30: 0.07 mA). Discharging from 6 V, $V_C = 6e^{-t}$: 1 s → 2.21 V (221 μC, 0.22 mA); 2 s → 0.81 V (81 μC, 0.08 mA); 3 s → 0.30 V; 5 s → 0.04 V (0.7% left). Half-life $\ln 2 \times RC = 0.693$ s: 6 → 3 V at 0.69 s, 1.5 V at 1.39 s, 0.75 V at 2.08 s. A steady 3.79 V per second would empty it at $6 \div 3.79 = 1.58$ s. Practice: $10\,000 \times 470 \times 10^{-6} = 4.7$ s; $9 \div 1000 = 9$ mA and $1000 \times 1000 \times 10^{-6} = 1$ s; $12 \times 0.632 = 7.6$ V; $10 e^{-3} = 0.50$ V; $RC = 3.5 \div 0.693 = 5.05$ s, $R = 5.05 \div 100 \times 10^{-6} = 50.5$ kΩ.

## Storyboard

### Step 1 · A fading light · problem

**Title:** Why does the light fade instead of going out?

**Scene:** Left: a wall switchboard (`rect`, x 60–260, y 110–330) with a rocker switch (`rect`) and a socket (`circle`s); a phone charger (`rect`, x 280–380, y 170–270) plugged in by a short lead, with a small red LED (`counter` r 7, tone error) and a soft glow (`circle`, alpha 0.4) on its face; caption under it "switch off at the wall". Right: `text` "The light fades over about 2 seconds" and "Why not at once? ?" (tone `unknown`), and a row of five LED dots (`counter`) getting dimmer, labelled "0 s" to "2 s".

**Body:**

Switch off a phone charger at the wall and watch its little light. It doesn't go out at once: it <b>fades away over a second or two</b>.

The wall switch cut the supply instantly. So what keeps the light going, and why does it fade gradually instead of stopping all at once?

**Callout (concept):** You met capacitors earlier in this module: two plates that store $+Q$ and $-Q$, with $Q = CV$. This lesson asks how long filling and emptying them takes.

**Changes:** `+ switchboard and charger with its light` · `+ the light fading over 2 s` · `+ the question`

**Metrics:** t = ? · Vc = ? · I = ? · tau = ?

### Step 2 · Fill it up · predict

**Title:** How does the charging current change?

**Scene:** The switchboard and charger go. Left: a circuit loop (x 80–380, y 110–340): a 6 V cell on the left wire at y 225 (plates horizontal, long + plate on top), labelled "6 V"; a resistor box on the top wire at x 230 labelled "10 kΩ"; a capacitor on the right wire at y 225 (two horizontal plates, 60 wide, 16 apart) labelled "100 μF" inside the loop; a closed switch on the bottom wire at x 230. Charge labels beside the plates: "0 μC". A clock `text` under the circuit "t = 0 s". A current arrow (`segment`, tone blue) under the top wire, labelled "0.60 mA". Right: `axes` (x 540–760, y 70–350): time 0–5 s across, current 0–0.6 mA up; a `point` at (0, 0.6) and a "?" (tone `unknown`) over the rest. After the reveal, the curve $I = 0.6\,e^{-t}$ (tone blue) is drawn from 0 to 5 s.

**Body:**

A 6 V cell charges an empty 100 μF capacitor through a 10 kΩ resistor. At the moment the switch closes, the capacitor is empty, so all 6 V is across the resistor: the current is $6 \div 10\,000 = 0.6$ mA.

What happens to the current as the capacitor fills?

After the reveal:

<b>It falls fast at first, then more and more slowly</b>, dying away towards zero. The fuller the capacitor, the harder it pushes back, so the less current flows.

**Changes:** `− switchboard and charger` · `+ 6 V cell, 10 kΩ, 100 μF and switch` · `+ graph of current against time` · `~ (after you answer) the current curve`

**Metrics:** t = 0 s · Vc = 0 V · I = 0.6 mA · tau = ?

**Interaction:** `predict`: "As the capacitor fills, the current…" Choices: (a) "stays at 0.6 mA until the capacitor is full, then stops" (b) "falls fast at first, then more and more slowly" ✔ (c) "grows, because more charge is moving onto the plates". Hint for (a): "As charge builds up, the capacitor's own voltage pushes back against the cell. What does that do to the voltage left for the resistor?" Hint for (c): "The plates fill up, but the push driving charge onto them gets weaker. Current is how fast charge arrives, not how much has arrived."

### Step 3 · Watch it charge · explore

**Title:** The cell's 6 V is shared, and the share shifts

**Scene:** The "?" goes. The graph's vertical axis becomes voltage 0–6 V. Two curves drawn from 0 up to the slider's time: $V_C$ (tone teal), rising towards 6 V, and $V_R$ (tone accent), falling from 6 V, each with a `point` at the slider's time; a key under the graph: "capacitor $V_C$" (teal), "resistor $V_R$" (accent). In the circuit the charge labels ("+379 μC" by the top plate, "−379 μC" by the bottom plate), the current arrow and its label, and the clock follow the slider. Example at 1 s: $V_C$ = 3.79 V, $V_R$ = 2.21 V, 0.22 mA.

**Body:**

Drag the slider to run time forward. By the loop rule, the capacitor's voltage and the resistor's voltage always add up to the cell's 6 V: $V_C + V_R = 6$ V.

At first the capacitor has no charge, so the resistor gets all 6 V and the current is big. As charge piles up, $V_C$ grows, <b>less is left for the resistor</b>, and the current $I = V_R / R$ shrinks. So the filling slows down, and $V_C$ creeps up towards 6 V without ever quite reaching it.

**Callout (tip):** The resistor's curve is the current's curve: $V_R = I \times 10$ kΩ, so 6 V on it means 0.6 mA.

**Changes:** `− the "?"` · `~ graph now shows voltages` · `+ time slider`

**Metrics:** t = 1 s · Vc = 3.79 V · I = 0.22 mA · tau = ? (live: 0 s → 0 V, 0.6 mA; 0.5 s → 2.36 V, 0.36 mA; 2 s → 5.19 V, 0.08 mA; 3 s → 5.70 V, 0.03 mA; 5 s → 5.96 V, 0 mA to 2 decimals)

**Interaction:** `slider`: time, 0–5 s in steps of 0.1 s (starts at 1). The curves and points, the charge labels, the current arrow and label, the clock and the metrics update live.

### Step 4 · The time constant · derive

**Title:** Every $RC$ seconds, the gap shrinks to 37%

**Scene:** The circuit and slider go. Left: a `panel` (x 30, w 450) titled "Charging": "Loop rule: $6 = V_R + V_C$", "$I = \dfrac{6 - V_C}{R}$: falls as $V_C$ grows", "$RC = 10\,000\ \Omega \times 100 \times 10^{-6}\ \text{F} = 1$ s", "Each $RC$: the gap to 6 V × 0.37", "$V_C = 6\,(1 - e^{-t/RC})$" (highlighted). Right: the graph keeps only the full $V_C$ curve (0–5 s) with a dashed line at 6 V, and points at 1 s, 2 s and 3 s labelled "3.79 V", "5.19 V", "5.70 V".

**Body:**

The current is always proportional to the gap between $V_C$ and 6 V. So in each stretch of time the gap shrinks by the <b>same fraction</b>. The time for the gap to shrink to 37% of what it was is the <b>time constant</b>, $RC$: here $10\,000\ \Omega \times 100\ \mu\text{F} = 1$ s.

After 1 s the gap is 2.21 V, so $V_C = 3.79$ V (63% full). After 2 s the gap is 37% of that, 0.81 V, so $V_C = 5.19$ V. Shrinking by the same fraction again and again is what the exponential $e^{-t/RC}$ describes: $V_C = 6\,(1 - e^{-t/RC})$.

**Callout (warn):** $RC$ is not the time to fill up. After one $RC$ the capacitor is only 63% full. It takes about $5RC$, here 5 s, to reach 99%.

**Changes:** `− circuit and slider` · `+ panel: the time constant` · `~ graph: full charging curve with points at 1, 2 and 3 s`

**Metrics:** t = 1 s · Vc = 3.79 V · I = 0.22 mA · tau = 1 s

### Step 5 · Change the resistor · explore

**Title:** Bigger $R$ or bigger $C$: slower

**Scene:** The panel goes and the circuit returns, its resistor label following the slider ("R = 10 kΩ"); clock and charge labels show the moment $t = RC$. The graph shows the charging curve for the chosen resistor (tone teal), a dashed ghost of the 10 kΩ curve (tone muted), and a `point` on the curve at $t = RC$, labelled "RC". Under the graph: `text` "RC = 1 s".

**Body:**

Drag the slider to change the resistor. A bigger resistor lets less current through, so the same 600 μC takes longer to arrive: $RC$ grows and the curve stretches out. A smaller resistor squashes it.

A bigger capacitor would slow things down too, because it needs more charge to reach the same voltage. Whatever $R$ and $C$ are, at $t = RC$ the capacitor is always <b>63% full</b>.

**Callout (tip):** Units check: $\Omega \times \text{F} = \dfrac{\text{V}}{\text{A}} \times \dfrac{\text{C}}{\text{V}} = \dfrac{\text{C}}{\text{A}} = \text{s}$. A resistance times a capacitance really is a time.

**Changes:** `− panel` · `+ circuit with a resistor slider` · `~ graph: curve for the chosen R, with the 10 kΩ curve as a ghost`

**Metrics:** t = 1 s · Vc = 3.79 V · I = 0.22 mA · tau = 1 s (live: 5 kΩ → RC = 0.5 s, I = 0.44 mA at t = RC; 20 kΩ → 2 s, 0.11 mA; 30 kΩ → 3 s, 0.07 mA; Vc = 3.79 V at t = RC every time)

**Interaction:** `slider`: resistor, 5–30 kΩ in steps of 5 kΩ (starts at 10). The resistor label, the curve, the point, the RC readout, the clock, the charge labels and the metrics update live.

### Step 6 · Let it go · predict

**Title:** Emptying: what is left after 2 seconds?

**Scene:** The slider and ghost go. The resistor is back to 10 kΩ. The cell is taken out and its wire joined, so the full capacitor empties through the resistor; the current arrow now points the other way along the top wire. The clock reads "t = 1 s", charge labels "+221 μC" and "−221 μC", current "0.22 mA". The graph shows $V_C$ falling from 6 V (tone teal), drawn from 0 to 1 s, with a `point` at (1, 2.21) labelled "2.21 V" and a "?" (tone `unknown`) at t = 2 s. After the reveal the curve runs on to 5 s, a `point` at (2, 0.81) is labelled "0.81 V", and the circuit shows t = 2 s, "+81 μC", "0.08 mA".

**Body:**

Now take the cell out and join the wire, so the full capacitor (6 V, 600 μC) pushes its charge back round through the 10 kΩ resistor. After 1 s its voltage has fallen from 6 V to 2.21 V.

What will it be after 2 s?

After the reveal:

<b>0.81 V.</b> In the second second it keeps the same fraction that it kept in the first, 2.21 out of 6: $2.21 \times \dfrac{2.21}{6} = 0.81$ V. The emptying slows down as the voltage, and so the current, gets smaller.

**Changes:** `− cell (wire joined)` · `~ current reverses` · `~ graph: V_C falling from 6 V` · `~ (after you answer) the curve runs on to 5 s`

**Metrics:** t = 1 s · Vc = 2.21 V · I = 0.22 mA · tau = 1 s (after the answer: t = 2 s, Vc = 0.81 V, I = 0.08 mA)

**Interaction:** `predict`: "After 2 s, the capacitor's voltage is…" Choices: (a) "0 V: it loses the same 3.79 V every second, so it is empty" (b) "0.81 V: it keeps the same fraction every second" ✔ (c) "1.1 V: half of 2.21 V". Hint for (a): "It loses voltage fast only while the voltage is big. At 2.21 V the current is much smaller than at 6 V, so it empties more slowly." Hint for (c): "Not half: in each second it keeps the same fraction it kept in the first second, 2.21 out of 6."

### Step 7 · Half-life · insight

**Title:** It halves every 0.69 seconds

**Scene:** The circuit goes. Left: a `panel` (x 30, w 450) titled "Discharging": "$V_C = 6\,e^{-t/RC}$", "Half-life: $t_{1/2} = RC \ln 2 = 0.69\,RC$", "Here: $t_{1/2} = 0.69$ s", "6 V → 3 V → 1.5 V → 0.75 V", "After $5RC$: less than 1% left" (highlighted). Right: the full discharge curve with points (with guides) at 0.69 s, 1.39 s and 2.08 s labelled "3 V", "1.5 V", "0.75 V".

**Body:**

Emptying follows $V_C = 6\,e^{-t/RC}$. Because it keeps the same fraction in equal times, it also <b>halves in equal times</b>: every $0.69\,RC$, here every 0.69 s. After about $5RC$ less than 1% is left.

That is the charger's fading light. When the wall switch goes off, a capacitor inside keeps the light running and empties through it. The light fades quickly at first, then lingers, dimmer and dimmer, as the capacitor drains.

**Callout (insight):** Engineers pick $R$ and $C$ to set a delay: a car's intermittent wipers, a camera flash getting ready, a pacemaker's beat. Change $RC$ and you change the time.

**Changes:** `− circuit` · `+ panel: discharging and half-life` · `~ graph: halving points`

**Metrics:** t = 0.69 s · Vc = 3 V · I = 0.3 mA · tau = 1 s

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The graph shows both curves, charging (tone teal) and discharging (dashed, tone teal), with a point at $t = RC$ on each (3.79 V and 2.21 V). Left: a `panel` of rules.

**Body:**

- Through a resistor, a capacitor charges and discharges <b>fast at first, then more and more slowly</b>.
- The <b>time constant</b> $RC$ (in seconds) sets the pace: bigger $R$ or bigger $C$, slower.
- Charging: $V_C = \varepsilon\,(1 - e^{-t/RC})$. After $RC$ it is 63% full.
- Discharging: $V_C = V_0\,e^{-t/RC}$. After $RC$, 37% is left; it halves every $0.69\,RC$.
- After about $5RC$ the change is more than 99% done.

**Callout (next):** Next: magnetism. A moving charge feels a force in a magnetic field, and that force never speeds it up.

**Changes:** `− discharging panel` · `+ both curves and the rules`

**Metrics:** t = 1 s · Vc = 3.79 V · I = 0.22 mA · tau = 1 s

## Recap

- Charging: $q = Q(1 - e^{-t/RC})$, $V_C = \varepsilon(1 - e^{-t/RC})$, $I = I_0 e^{-t/RC}$ with $I_0 = \varepsilon/R$.
- Discharging: $q = Q_0 e^{-t/RC}$, $V_C = V_0 e^{-t/RC}$, $I = I_0 e^{-t/RC}$ (opposite direction).
- Time constant $\tau = RC$; after $\tau$: 63% charged or 37% left; half-life $t_{1/2} = \tau \ln 2 \approx 0.69\tau$.
- From the loop rule: $\varepsilon = IR + q/C$, so the current is proportional to what is left to go.

## Practice

1. Find the time constant of a 10 kΩ resistor with a 470 μF capacitor. — **Answer:** 4.7 s — _Why:_ $RC = 10\,000 \times 470 \times 10^{-6} = 4.7$ s.
2. A 9 V battery charges a 1000 μF capacitor through 1 kΩ. Find the current at the start and the time constant. — **Answer:** 9 mA; 1 s — _Why:_ $I_0 = 9 \div 1000 = 0.009$ A; $RC = 1000 \times 1000 \times 10^{-6} = 1$ s.
3. A capacitor charges from a 12 V supply. What is its voltage after one time constant? — **Answer:** about 7.6 V — _Why:_ $12 \times (1 - e^{-1}) = 12 \times 0.632 = 7.6$ V.
4. A capacitor charged to 10 V discharges through a resistor. What is its voltage after three time constants? — **Answer:** about 0.50 V — _Why:_ $10 \times e^{-3} = 10 \times 0.0498 = 0.50$ V.
5. A 100 μF capacitor discharging through a resistor halves its voltage every 3.5 s. Find the resistance. — **Answer:** about 50 kΩ — _Why:_ $t_{1/2} = 0.693\,RC$, so $RC = 3.5 \div 0.693 = 5.05$ s and $R = 5.05 \div (100 \times 10^{-6}) = 50\,500$ Ω.

## Visuals needed

- `circuit`: loop of `segment` wires, a cell with horizontal plates on the left wire, a `rect` resistor on the top wire, a capacitor (two horizontal `segment` plates) on the right wire and a switch (two contact dots and a lever) on the bottom wire, as in `series-and-parallel` and `capacitors`; a blue current-arrow `segment` whose length follows the current.
- Charger scene: `rect` switchboard, switch, charger and lead; `counter` LEDs with a `circle` glow, dimming in a row.
- `axes` + `plot` + `point`: current against time; $V_C$ and $V_R$ against time; curves for different $R$ with a dashed ghost; discharge curve with halving points (`guides`).
- `panel`: time constant working; discharging and half-life; recap rules.

## Next up

`magnetic-force-on-charges`: from electric fields to magnetic ones; a charge moving through a magnetic field feels a sideways force.
