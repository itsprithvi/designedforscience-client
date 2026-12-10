---
id: lcr-circuits
module: 13-magnetism-and-induction
title: LCR circuits and resonance
summary: The air around you carries dozens of radio stations at once, yet a turn of the knob picks out one. Find out how a coil and a capacitor oppose AC, why their voltages don't add up, and how resonance tunes a radio.
level: intermediate
minutes: 11
requires: [alternating-current, inductance, capacitors]
curricula: [CBSE 12, ISC 12, TN 12]
---

# LCR circuits and resonance

## Why this matters

Every radio, TV and phone has to pick one signal out of the many that reach its aerial. It does this with a coil and a capacitor. On AC, a coil and a capacitor each oppose the current in opposite ways, and at one frequency their effects cancel exactly. That cancelling is resonance, and it is how a radio tunes in.

## Goals

1. Explain why a capacitor passes AC though no charge crosses its gap (ticks at step 2)
2. Use the reactances $X_L = \omega L$ and $X_C = 1/(\omega C)$ (ticks at step 4)
3. Describe the quarter-cycle (90°) phase shifts in a coil and a capacitor (ticks at step 5)
4. Add series voltages as phasors and find the impedance $Z = \sqrt{R^2 + (X_L - X_C)^2}$ (ticks at step 7)
5. Find the resonant frequency $\omega_0 = 1/\sqrt{LC}$ and use it to tune a radio (ticks at step 9)

## Misconceptions this lesson fixes

- **A capacitor is a gap, so no current flows on AC** → the lamp lights; charge flows on and off the plates without crossing the gap (step 2).
- **Charge jumps across the capacitor's gap** → the gap is an insulator; current flows only in the wires (step 2).
- **A coil is only a piece of wire, so it lets AC through freely** → its reactance $\omega L$ grows with frequency: 50 Ω at 500 rad/s, 300 Ω at 3000 rad/s (step 3).
- **Voltages in series add up, as with DC** → 8 V, 8 V and 2 V across R, L and C come from a 10 V supply, not 18 V (step 6).
- **At resonance the coil and capacitor have no voltage across them** → each has 50 V, five times the supply; they cancel because they point opposite ways (step 8).

## Metrics (HUD)

| key | label               | meaning                                                      |
| --- | ------------------- | ------------------------------------------------------------ |
| w   | Frequency ω         | angular frequency of the AC supply, $\omega = 2\pi f$, rad/s |
| xl  | Coil reactance      | the coil's opposition to AC, $X_L = \omega L$, ohms          |
| xc  | Capacitor reactance | the capacitor's opposition to AC, $X_C = 1/(\omega C)$, ohms |
| i   | Current             | rms current in the circuit, mA                               |

Model: an ideal coil (no resistance of its own) and an ideal capacitor; every voltage and current is an rms value, as meters read. Lab circuit: $L = 0.10$ H, $C = 10\ \mu\text{F}$, supply 10 V rms. Checked values (python3): $X_L = 0.10\,\omega$, $X_C = 1/(10^{-5}\,\omega)$: ω = 200 → 20 Ω, 500 Ω; 500 → 50, 200 Ω; 1000 → 100, 100 Ω; 2000 → 200, 50 Ω; 3000 → 300, 33.3 Ω. $f = \omega/2\pi$: 500 rad/s → 79.6 Hz (80 Hz); 1000 rad/s → 159 Hz. Step 6 (R = 200 Ω, ω = 2000 rad/s): $Z = \sqrt{200^2 + 150^2} = 250$ Ω, $I = 10/250 = 0.040$ A = 40 mA; $V_R = 8.0$ V, $V_L = 0.040 \times 200 = 8.0$ V, $V_C = 0.040 \times 50 = 2.0$ V; $\sqrt{8^2 + 6^2} = 10$ V; $\tan\varphi = 150/200 = 0.75$, φ = 36.9° (37°). Resonance curve, $I = 10/\sqrt{R^2 + (X_L - X_C)^2}$: R = 20 Ω: ω = 500 → 151.3 Ω, 66 mA; 800 → 49.2 Ω, 203 mA; 1000 → 20 Ω, 500 mA; 1250 → 203 mA; 2000 → 66 mA; 3000 → 267.4 Ω, 37 mA. R = 50 Ω: 1000 → 200 mA, 500 → 63 mA. R = 200 Ω: 1000 → 50 mA, 500 → 40 mA. At resonance with 20 Ω: $V_L = V_C = 0.50 \times 100 = 50$ V. $\omega_0 = 1/\sqrt{0.10 \times 10^{-5}} = 1000$ rad/s. Radio: $L = 250\ \mu\text{H}$, $f = 1000$ kHz: $\omega = 2\pi \times 10^6 = 6.283 \times 10^6$ rad/s; $C = 1/(\omega^2 L) = 1.013 \times 10^{-10}$ F = 101 pF (using $f$ instead of ω gives $1/((10^6)^2 \times 250 \times 10^{-6}) = 4.0 \times 10^{-9}$ F = 4000 pF); $X_L = 6.283 \times 10^6 \times 250 \times 10^{-6} = 1571$ Ω. Practice: $0.20 \times 500 = 100$ Ω; $1/(2\pi \times 50 \times 20 \times 10^{-6}) = 159$ Ω; $\sqrt{30^2 + 40^2} = 50$ Ω, $10/50 = 0.20$ A; $1/\sqrt{0.50 \times 20 \times 10^{-6}} = 316$ rad/s, $316/2\pi = 50.3$ Hz; 250 μH with 40 pF → 1.59 MHz, with 400 pF → 503 kHz.

## Storyboard

### Step 1 · Tuning a radio · problem

**Title:** How does a radio pick one station?

**Scene:** Left: a radio (`rect` body x 60–360, y 190–390, tone `accent`, faint fill) with a round speaker (two `circle`s at (140, 290)), a dial window (`rect` x 230–340, y 220–260) with a red needle, a tuning knob (`circle` at (285, 330)) labelled "tuning knob", and an aerial (`segment` from (330, 190) to (380, 60)). Right: three waves (open `polygon` sines, x 430–640) at y 80, 150 and 220, with shorter wavelengths lower down, labelled "600 kHz", "1000 kHz" and "1400 kHz". Under them: "Turn the knob and only one station plays." and "Which one? Why?" (tone `unknown`), and "Inside: a coil and a capacitor" (muted).

**Body:**

Medium-wave radio stations all send their waves through the air at the same time: one at 600 kHz, one at 1000 kHz, one at 1400 kHz (1 kHz is a thousand waves a second). The radio's aerial picks up all of them together.

Yet when you turn the tuning knob, only <b>one station</b> plays. Inside the radio is a coil and a capacitor. How do they choose one frequency and ignore the rest?

**Callout (concept):** In this lesson every voltage and current is an rms value, the steady-DC equivalent you met with alternating current. Meters read rms values.

**Changes:** `+ radio with an aerial` · `+ waves from three stations`

**Metrics:** w = ? · xl = ? · xc = ? · i = ?

### Step 2 · A gap in the circuit · predict

**Title:** Does the lamp light?

**Scene:** The radio and waves go. A circuit loop (`segment` wires, x 60–400, y 140–330): a lamp (bulb symbol) on the top wire at x 160, a capacitor (two plates, `segment`s, x 294 and 306, y 118–162) on the top wire at x 300 labelled "capacitor" under it, and an AC supply (`circle` with "~") on the bottom wire at x 230, labelled "AC supply, 50 Hz". Right: "Two plates with a gap:" / "no charge can cross it." and "Lamp: on or off?" (tone `unknown`). After the reveal: the lamp glows, a two-headed arrow (`segment`, tone `blue`) on the left wire is labelled "back and forth", and "+" and "−" marks sit on the plates; the right text becomes "Charge flows on and off the plates, never across" (tone `result`).

**Body:**

A capacitor is two metal plates with an insulating gap. With a battery, it fills in a moment and then no more current flows. Now it is joined to a lamp and an <b>AC supply</b>, which swings back and forth 50 times a second.

Does the lamp light?

After the reveal:

The lamp <b>lights</b>. Each time the supply reverses, charge rushes off one plate, round through the lamp, and onto the other plate. No charge ever crosses the gap, but current flows back and forth in the wires all the time.

So a capacitor <b>blocks DC but passes AC</b>.

**Changes:** `− radio` · `+ capacitor and lamp on an AC supply` · `~ (after you answer) the lamp lights`

**Metrics:** w = ? · xl = ? · xc = ? · i = ?

**Interaction:** `predict`: "With the AC supply on, the lamp…" Choices: (a) "stays dark: the gap breaks the circuit" (b) "lights, because charge jumps across the gap" (c) "lights: charge rushes on and off the plates, back and forth" ✔. Hint for (a): "With a battery that is true: the plates fill once and the current stops. AC keeps reversing, so the plates keep filling, emptying and filling the other way." Hint for (b): "The gap is an insulator, and no charge ever crosses it. The current flows in the wires, on and off the plates."

### Step 3 · Faster and slower · explore

**Title:** How a coil and a capacitor treat frequency

**Scene:** The circuit goes. Left: `axes` (x 90–430, y 60–360) of reactance (0–500 Ω) against ω (0–3000 rad/s), with $X_L = 0.10\,\omega$ (a straight line, tone `accent`, labelled "coil, 0.10 H") and $X_C = 1/(10^{-5}\,\omega)$ (a falling curve, tone `blue`, labelled "capacitor, 10 μF"). Two dots (`point`) mark both at the slider's ω. Right: a `panel` (x 470, w 300) titled "Opposition to AC": "$\omega$ = 500 rad/s", "$f$ = 80 Hz", "Coil: $X_L$ = 50 Ω", "Capacitor: $X_C$ = 200 Ω".

**Body:**

Now a 0.10 H (henry) coil and a 10 μF capacitor each meet AC on their own. Each pushes back against the current. That opposition is called <b>reactance</b>, $X$, and it is measured in ohms, like resistance.

Drag the frequency. Faster AC makes the coil oppose <b>more</b>: it fights every change in current, and the changes come faster. The capacitor opposes <b>less</b>: its plates have no time to fill up before the current turns round.

**Callout (tip):** The frequency here is the angular frequency $\omega = 2\pi f$ from the AC lesson, in rad/s. 1000 rad/s is $f = 159$ Hz.

**Changes:** `− capacitor and lamp` · `+ graph of reactance against frequency` · `+ frequency slider`

**Metrics:** w = 500 rad/s · xl = 50 Ω · xc = 200 Ω · i = ? (live: 200 → 20 Ω, 500 Ω · 1000 → 100 Ω, 100 Ω · 2000 → 200 Ω, 50 Ω · 3000 → 300 Ω, 33 Ω)

**Interaction:** `slider`: ω from 200 to 3000 rad/s in steps of 100 (starts at 500). The dots, the panel and the metrics update live.

### Step 4 · Where they come from · derive

**Title:** Why $X_L = \omega L$ and $X_C = 1/(\omega C)$

**Scene:** The graph stays at 500 rad/s with its dots. The panel is replaced by a `panel` (x 455, w 325) titled "Peak voltage ÷ peak current": "Coil: $V = L\,\Delta I/\Delta t$", "$I_0 \sin\omega t$ changes at up to $\omega I_0$", "So $V_0 = \omega L I_0$: $X_L = \omega L$", "Capacitor: $V = Q/C$, $I_0 = \omega Q_0$", "So $V_0 = I_0/(\omega C)$: $X_C = 1/(\omega C)$" (highlighted).

**Body:**

From the inductance lesson, a coil's voltage is $L$ times how fast its current changes. A current $I_0\sin\omega t$ changes fastest as it passes zero, at a rate of $\omega I_0$. So the coil's peak voltage is $\omega L I_0$, and <b>$X_L = \omega L$</b>.

A capacitor's voltage is $Q/C$. To carry a current $I_0$, charge must flow on and off at a peak rate $\omega Q_0 = I_0$. So $V_0 = Q_0/C = I_0/(\omega C)$, and <b>$X_C = 1/(\omega C)$</b>.

Units: H × 1/s = (V s/A) × (1/s) = V/A = Ω.

**Callout (concept):** At 500 rad/s: $X_L = 500 \times 0.10 = 50$ Ω, and $X_C = 1 \div (500 \times 0.000010) = 200$ Ω, as the graph shows.

**Changes:** `− slider` · `+ why the formulas hold`

**Metrics:** w = 500 rad/s · xl = 50 Ω · xc = 200 Ω · i = ?

### Step 5 · Out of step · explore

**Title:** Voltage and current out of step

**Scene:** The graph and panel go. Left: `axes` (x 70–430, y 90–320) against time (0–2 cycles), labelled "time (cycles) →" under it, with the current (tone `blue`, $\sin$) and the voltage (tone `accent`, smaller) for the chosen part; key at the top: "current I" (blue) and "voltage V" (accent). Right: phasors from (590, 230): the current arrow (blue) to the right, labelled $I$; the voltage arrow (accent): to the right for the resistor, straight up for the coil, straight down for the capacitor, labelled $V$, with an `arc` "90°" for the coil and capacitor; "phasors" above. Bottom: a caption: "Resistor: V and I peak together" / "Coil: V peaks a quarter cycle before I" / "Capacitor: V peaks a quarter cycle after I".

**Body:**

The sine and the "rate of change" in the last step hide a surprise. Switch between a resistor, a coil and a capacitor, and watch when each voltage peaks.

In a resistor, voltage and current peak together. In a coil, the voltage peaks a <b>quarter of a cycle before</b> the current. In a capacitor, it peaks a quarter cycle <b>after</b>.

On the right, each is drawn as a <b>phasor</b>: an arrow that turns once per cycle, as in the AC lesson. A quarter cycle is 90°.

**Callout (tip):** Remember CIVIL: in a C, I comes before V; V comes before I in an L.

**Changes:** `− reactance graph` · `+ current and voltage against time` · `+ phasors` · `+ switch: resistor, coil, capacitor`

**Metrics:** w = 500 rad/s · xl = 50 Ω · xc = 200 Ω · i = ?

**Interaction:** `toggle`: "Resistor", "Coil", "Capacitor" (starts at "Resistor"). The voltage curve, the voltage phasor, the 90° arc and the caption update.

### Step 6 · Three voltmeters · predict

**Title:** What does the supply give?

**Scene:** The graphs go. Left: a series circuit (`segment` wires, x 60–400, y 140–330): a 200 Ω resistor (`rect`) at x 130, the coil (open `polygon` of four loops) at x 230 and the capacitor at x 330 on the top wire, labelled "200 Ω", "0.10 H", "10 μF" under them; the AC supply on the bottom wire at x 230, labelled "ω = 2000 rad/s". A voltmeter (`circle` "V") above each part with leads to both its ends, reading "8 V", "8 V" and "2 V". Right: "Supply: ? V" (tone `unknown`). After the reveal: a phasor triangle from (470, 340), 18 units per volt: $V_R$ = 8 V to the right, $V_L$ = 8 V up from its tip, $V_C$ = 2 V down beside it, and the resultant (tone `result`) from the start to the top of $V_C$, labelled "10 V".

**Body:**

Now all three are in a row: a 200 Ω resistor, the coil and the capacitor, on an AC supply at 2000 rad/s. The same current flows through all three. Voltmeters across them read 8 V, 8 V and 2 V.

What does a voltmeter across the supply read?

After the reveal:

<b>10 V.</b> Draw each voltage as a phasor. The resistor's 8 V points along the current. The coil's 8 V points up and the capacitor's 2 V points down: together, 6 V up.

The supply is the sum of the arrows: $\sqrt{8^2 + 6^2} = 10$ V.

**Callout (warn):** Never add the voltages in an AC series circuit as plain numbers. They peak at different moments, so you add them as arrows.

**Changes:** `− time graphs and phasors` · `+ R, L and C in series with three voltmeters` · `~ (after you answer) the phasor triangle`

**Metrics:** w = 2000 rad/s · xl = 200 Ω · xc = 50 Ω · i = 40 mA

**Interaction:** `predict`: "The supply voltage is…" Choices: (a) "18 V: add the three readings" (b) "14 V: 8 + 8 − 2" (c) "10 V" ✔. Hint for (a): "Adding works for DC. Here the three voltages peak at different moments, so they are never all at their peaks together." Hint for (b): "The coil and capacitor do partly cancel, but the resistor's voltage is a quarter cycle away from both of them."

### Step 7 · Impedance · derive

**Title:** Impedance: the circuit's total opposition

**Scene:** The circuit and voltmeters stay; the triangle goes. Right: a `panel` (x 440, w 340) titled "Divide every arrow by $I$": "$V_R = IR$, $V_L = IX_L$, $V_C = IX_C$", "$V = I\sqrt{R^2 + (X_L - X_C)^2}$", "$Z = \sqrt{R^2 + (X_L - X_C)^2}$" (highlighted), "$Z = \sqrt{200^2 + 150^2} = 250$ Ω", "$I = V/Z = 10 \div 250 = 0.040$ A".

**Body:**

Each voltage is the same current times an opposition: $V_R = IR$, $V_L = IX_L$ and $V_C = IX_C$. So the triangle of voltages is a triangle of oppositions, all multiplied by $I$.

Its long side is the <b>impedance</b> $Z$, the whole circuit's opposition to AC: <b>$Z = \sqrt{R^2 + (X_L - X_C)^2}$</b>, and $I = V/Z$. Here $X_L = 200$ Ω and $X_C = 50$ Ω, so $Z = \sqrt{200^2 + 150^2} = 250$ Ω and $I = 40$ mA.

**Callout (concept):** The supply's voltage is out of step with the current by the angle φ of the triangle: $\tan\varphi = (X_L - X_C)/R = 0.75$, so φ = 37°.

**Changes:** `− phasor triangle` · `+ the impedance worked out`

**Metrics:** w = 2000 rad/s · xl = 200 Ω · xc = 50 Ω · i = 40 mA

### Step 8 · Resonance · explore

**Title:** Resonance: the current peaks

**Scene:** The voltmeters and panel go. The circuit stays with an ammeter (`circle` "A") on the left wire; the resistor's label follows its slider and the supply reads "10 V, ω = 500 rad/s". Right: `axes` (x 490–760, y 50–255) of current (0–550 mA) against ω (0–3000 rad/s) with the curve for the chosen resistor (tone `accent`) and a dot at the slider's ω. Below: a `panel` (x 450, y 318, w 330) with two lines: "$X_L$ = 50 Ω, $X_C$ = 200 Ω" and "$Z$ = 151 Ω, $I$ = 66 mA".

**Body:**

Back to 10 V, with a 20 Ω resistor. Sweep the frequency. At low frequencies the capacitor blocks; at high frequencies the coil blocks. In between, at <b>1000 rad/s</b>, the current leaps to 500 mA.

There $X_L = X_C = 100$ Ω, so the coil's and the capacitor's voltages cancel exactly: $Z = R$ and $I = V/R$. This is <b>resonance</b>, like a swing pushed in time. Try a bigger resistor: the peak gets lower and wider.

**Callout (insight):** At resonance the coil and the capacitor each have $0.50\ \text{A} \times 100\ \Omega = 50$ V across them, five times the supply. They cancel because they point in opposite directions.

**Changes:** `− voltmeters and working` · `+ graph of current against frequency` · `+ frequency and resistance sliders`

**Metrics:** w = 500 rad/s · xl = 50 Ω · xc = 200 Ω · i = 66 mA (live, 20 Ω: 1000 → 500 mA · 800 → 203 mA · 2000 → 66 mA; at 1000 rad/s: 50 Ω → 200 mA, 200 Ω → 50 mA)

**Interaction:** `slider`: ω from 200 to 3000 rad/s in steps of 100 (starts at 500), and resistance R with stops at 20, 50 and 200 Ω (starts at 20). The curve, the dot, the labels, the panel and the metrics update live.

### Step 9 · Tune the radio · technique

**Title:** Which capacitor picks 1000 kHz?

**Scene:** The graph goes. Left: a tuner loop (x 60–360, y 150–330) with an aerial on its top-left corner, a coil on the top wire at x 150 labelled "L = 250 μH", and a variable capacitor (plates with a diagonal arrow) at x 280 labelled "C = ?". Under it: "600 kHz", "1000 kHz" (tone `result`) and "1400 kHz". Right: a `panel` (x 410, w 370) titled "Tune to 1000 kHz": "Resonance: $\omega_0 L = 1/(\omega_0 C)$", "$\omega_0 = 1/\sqrt{LC}$", "$\omega = 2\pi \times 10^6 = 6.28 \times 10^6$ rad/s", "$C = 1/(\omega^2 L) = ?$". After the answer the last line becomes "$C = 1 \div ((6.28 \times 10^6)^2 \times 250 \times 10^{-6})$", a new line "$C = 1.01 \times 10^{-10}$ F $= 101$ pF" (highlighted) appears, and the capacitor's label becomes "C = 101 pF".

**Body:**

At resonance $X_L = X_C$, so $\omega_0 L = 1/(\omega_0 C)$. That gives <b>$\omega_0 = 1/\sqrt{LC}$</b>, or $f_0 = 1/(2\pi\sqrt{LC})$. For the lab circuit, $1/\sqrt{0.10 \times 0.000010} = 1000$ rad/s, as the graph showed.

The radio's coil is 250 μH (microhenry). Turning the knob changes $C$. What capacitance tunes it to the 1000 kHz station? Give it in pF (picofarads, $10^{-12}$ F).

After the answer:

$C = 1/(\omega^2 L) = 1 \div ((2\pi \times 10^6)^2 \times 250 \times 10^{-6}) = 1.01 \times 10^{-10}$ F = <b>101 pF</b>.

Only the 1000 kHz station now drives a big current in the tuner. The 600 kHz and 1400 kHz stations meet a large impedance and fade away.

**Changes:** `− graph` · `+ the radio's tuner` · `~ (after you answer) the working fills in`

**Metrics:** w = 6.28 × 10⁶ rad/s · xl = 1571 Ω · xc = ? · i = ? (after the answer: xc = 1571 Ω · i = biggest)

**Interaction:** `input`: "C = … pF". Answer 101.3, tolerance 1.5. Hint for 4000: "You used f instead of ω. Multiply the frequency by 2π first: ω = 2π × 10⁶ rad/s." Hint for 1 or 1.01: "That is in units of 10⁻¹⁰ F. One pF is 10⁻¹² F, so it is 100 times that number." Any other answer: "Work out C = 1 ÷ ((2π × 1 000 000)² × 0.000250) in farads, then divide by 10⁻¹² to get pF."

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The series circuit (20 Ω, 0.10 H, 10 μF, supply "10 V, ω₀ = 1000 rad/s") on the left; a `panel` of rules on the right (x 440, w 340).

**Body:**

- Coils and capacitors oppose AC with a <b>reactance</b>: $X_L = \omega L$ grows with frequency; $X_C = 1/(\omega C)$ shrinks.
- A capacitor blocks DC but passes AC: charge flows on and off its plates, never across the gap.
- A coil's voltage peaks a quarter cycle (90°) before the current; a capacitor's, 90° after.
- In series, add voltages as phasors: $Z = \sqrt{R^2 + (X_L - X_C)^2}$ and $I = V/Z$.
- <b>Resonance</b> at $\omega_0 = 1/\sqrt{LC}$: $X_L = X_C$, $Z = R$ and the current peaks. That is how a radio tunes.

**Callout (next):** Next: Maxwell's equations. A changing electric field makes a magnetic field, and the two together travel as light.

**Changes:** `− tuner` · `+ recap card`

**Metrics:** w = 1000 rad/s · xl = 100 Ω · xc = 100 Ω · i = 500 mA

## Recap

- Reactance: $X_L = \omega L$, $X_C = 1/(\omega C)$, both in ohms.
- A capacitor passes AC without any charge crossing its gap.
- Coil: V leads I by 90°. Capacitor: V lags I by 90°. Resistor: in step.
- Series LCR: $Z = \sqrt{R^2 + (X_L - X_C)^2}$, $I = V/Z$; voltages add as phasors, not as numbers.
- Resonance: $\omega_0 = 1/\sqrt{LC}$, where $Z = R$ and the current is largest.

## Practice

1. Find the reactance of a 0.20 H coil at $\omega = 500$ rad/s. — **Answer:** 100 Ω — _Why:_ $X_L = \omega L = 500 \times 0.20 = 100$ Ω.
2. Find the reactance of a 20 μF capacitor on the 50 Hz mains. — **Answer:** 159 Ω — _Why:_ $\omega = 2\pi \times 50 = 314$ rad/s, so $X_C = 1 \div (314 \times 20 \times 10^{-6}) = 159$ Ω.
3. A series circuit has $R = 30$ Ω, $X_L = 60$ Ω and $X_C = 20$ Ω on a 10 V supply. Find the impedance and the current. — **Answer:** 50 Ω and 0.20 A — _Why:_ $Z = \sqrt{30^2 + (60 - 20)^2} = \sqrt{900 + 1600} = 50$ Ω; $I = 10 \div 50 = 0.20$ A.
4. Find the resonant frequency of a 0.50 H coil with a 20 μF capacitor, in rad/s and in Hz. — **Answer:** 316 rad/s, 50.3 Hz — _Why:_ $\omega_0 = 1/\sqrt{0.50 \times 20 \times 10^{-6}} = 1/\sqrt{10^{-5}} = 316$ rad/s; $f_0 = 316 \div 2\pi = 50.3$ Hz.
5. A radio's tuner has a 250 μH coil and a capacitor that turns from 40 pF to 400 pF. What range of stations can it tune? — **Answer:** about 503 kHz to 1590 kHz — _Why:_ $f_0 = 1/(2\pi\sqrt{LC})$: with 400 pF, $1/(2\pi\sqrt{250 \times 10^{-6} \times 400 \times 10^{-12}}) = 503$ kHz; with 40 pF, 1.59 MHz. That covers the medium-wave band.

## Visuals needed

- `circuit` (planned for `physics-2d`): wires that stop at each symbol; resistor box; coil as an open `polygon` of four loops; capacitor as two plates (a diagonal arrow through them when variable); AC supply as a `circle` with "~"; bulb symbol with a glow; voltmeter and ammeter `circle`s with leads.
- `axes` + `plot`: reactance against ω (two curves, two dots); current and voltage against time; current against ω for three resistors, with a moving dot.
- Phasors: `segment` arrows from one point, an `arc` for 90°; the phasor triangle for step 6.
- Radio: `rect` body, `circle` speaker and knob, `segment` aerial; waves as open `polygon` sines.
- `panel`s for the readouts, the derivations, the impedance, the radio problem and the recap.

## Next up

`electromagnetic-waves`: a changing electric field makes a magnetic field, and Maxwell found that the two can travel together as a wave at the speed of light.
