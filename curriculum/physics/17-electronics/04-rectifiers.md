---
id: rectifiers
module: 17-electronics
title: 'Rectifiers: turning AC into DC'
summary: One diode keeps only the top halves of the mains wave; four diodes flip the bottom halves up too; a capacitor fills in the gaps. That is the inside of every charger.
level: advanced
minutes: 10
requires: [pn-junction, alternating-current]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Rectifiers: turning AC into DC

## Why this matters

The socket gives AC, swinging both ways 50 times a second, but a phone battery, a laptop or an LED strip needs current that flows one way. Every charger and power adapter contains a small circuit that does the turning: diodes to make the current one-way, and a capacitor to steady it. This lesson builds that circuit piece by piece.

## Goals

1. Explain how one diode makes half-wave DC from AC (ticks at step 3)
2. Trace the current through a bridge of four diodes (ticks at step 4)
3. Find the average output of half-wave and full-wave rectifiers (ticks at step 5)
4. Explain smoothing and estimate the ripple with $I/(fC)$ (ticks at step 7)

## Misconceptions this lesson fixes

- **A diode turns AC into steady DC** → one diode gives bumps with gaps; it is one-way, but far from steady (steps 2–3).
- **AC averages to zero, so a diode can't get anything out of it** → it passes every top half (step 2).
- **A 12 V transformer gives 12 V DC** → the smoothed output sits near the peak, about 15 V, not the rms value (step 7).
- **The bridge lets current through the load both ways** → in both halves the current crosses the load the same way (step 4).

## Metrics (HUD)

| key    | label          | meaning                                          |
| ------ | -------------- | ------------------------------------------------ |
| vin    | Input          | the transformer's AC voltage (now, or its swing) |
| vout   | Output         | the voltage across the load (now, or its range)  |
| avg    | Average output | the average (DC) value of the output             |
| ripple | Ripple         | how far the output dips between peaks            |

Model and checks (python3): transformer 12 V rms, peak $12\sqrt2 = 16.97$ V ("17.0 V"); $v = 16.97\sin(2\pi t/20\ \text{ms})$. Silicon diodes drop 0.7 V each (as in pn-junction). Half-wave out $\max(0, v - 0.7)$, peak 16.27 V ("16.3 V"); bridge out $\max(0, |v| - 1.4)$, peak 15.57 V ("15.6 V"). At 5 ms $v = +16.97$ V, at 15 ms −16.97 V. Averages with ideal diodes: full-wave $\tfrac{2}{\pi} \times 16.97 = 10.80$ V, half-wave $\tfrac{1}{\pi} \times 16.97 = 5.40$ V; mains check $\tfrac{2}{\pi} \times 325.3 = 207.1$ V (alternating-current). With the drops (numerical average over a cycle): full-wave 9.44 V ("about 9.4 V"; $10.80 - 1.4 = 9.40$), half-wave 5.06 V ("about 5.1 V"; $5.40 - 0.35 = 5.05$). Smoothing: load a steady 100 mA, capacitor discharges at $I/C$ between top-ups, simulated in 0.02 ms steps after a 20 ms warm-up. Estimate $\Delta V = I/(fC)$ with $f = 100$: 220 μF → 4.5 V, 470 μF → 2.1 V, 1000 μF → 1.0 V, 2200 μF → 0.45 V. Simulated (top 15.57 V): 220 μF 12.04–15.57 V (mean 13.9), 470 μF 13.77–15.57 (14.7), 1000 μF 14.68–15.57 (ripple 0.89, "about 0.9 V"; mean 15.1), 2200 μF 15.15–15.57 (15.4); no capacitor: mean 9.4 V. Ripple working: $Q = 0.1 \times 0.01 = 0.001$ C, $\Delta V = 0.001/0.001 = 1.0$ V. Practice: $9\sqrt2 - 0.7 = 12.73 - 0.7 = 12.0$ V; $2 \times 50 = 100$; $\tfrac{2}{\pi} \times 20 = 12.7$ V; $0.2/(100 \times 0.0022) = 0.91$ V; half-wave $0.2/(50 \times 0.0022) = 1.82$ V, and 4400 μF to get back to 0.91 V.

## Storyboard

### Step 1 · AC in, DC out · problem

**Title:** A phone wants one-way current

**Scene:** Top row: four boxes (`rect`) joined by arrows: "socket / 230 V AC", "transformer / → 12 V AC", "? / AC → DC" (tone `unknown`), "phone battery / needs DC". Below left: `axes` (x 80–350, y 210–360), time 0–40 ms, voltage −20 to 20 V, with two cycles of the 12 V AC (`plot`, tone accent): "in: swings ±17 V". Below right: the same axes with a dashed flat line at 15 V (tone `unknown`): "wanted: steady, one way".

**Body:**

A phone charger plugs into the 230 V mains. A transformer inside brings it down to a safer 12 V, but that is still <b>AC</b>: it swings up to +17 V and down to −17 V, 50 times a second. A phone battery needs current that always flows <b>one way</b>.

<b>What can go in the "?" box to turn the swinging voltage into a one-way one?</b>

**Callout (concept):** A transformer only changes the size of an AC voltage. 12 V is the rms value; the peak is $12 \times \sqrt2 = 17.0$ V.

**Changes:** `+ socket, transformer, ? and phone` · `+ the 12 V AC wave` · `+ the wanted output`

**Metrics:** vin = ±17.0 V · vout = ? · avg = ? · ripple = ?

### Step 2 · One diode · predict

**Title:** Put one diode in the way

**Scene:** The chain goes. Left: a circuit: an AC source (`circle` with "~", "12 V AC") on the left wire, a diode on the top wire pointing right ("diode"), a load (`rect` box) on the right wire ("load"). Right: `axes` (x 470–760, y 60–350), time 0–40 ms, voltage −20 to 20 V, with the input wave dashed (muted, "input (dashed)"). Under the graph: "across the load: ?" (tone `unknown`). After the reveal: the half-wave output (`plot`, tone `result`): the top halves, flat at zero in between; "across the load: top halves only".

**Body:**

Connect the 12 V AC to a load (the circuit you want to power) through a single diode. What voltage does the load get?

After the reveal:

During each top half the diode is forward biased and passes current; during each bottom half it is reverse biased and blocks. The load gets <b>bumps</b>, all the same way, with gaps between. This is <b>half-wave rectification</b>.

The current only ever flows one way, so it is DC, but it is far from steady: it comes in 50 bursts a second.

**Changes:** `− charger chain` · `+ AC source, diode and load` · `~ (after you answer) the load's voltage appears`

**Metrics:** vin = ±17.0 V · vout = ? · avg = ? · ripple = ? (after the answer: vout = 0 to 16.3 V)

**Interaction:** `predict`: "With one diode between the AC and the load, the load's voltage…" Choices: (a) "is a steady 17 V" (b) "follows the top halves and is zero in between" ✔ (c) "is zero: AC averages to zero, so nothing gets through" (d) "is the same AC wave, a little smaller". Hint for (a): "A diode can only pass or block. It can't fill in the moments when the input is low." Hint for (c): "During each top half the diode is forward biased, so current flows then." Hint for (d): "During the bottom halves the diode is reverse biased and blocks."

### Step 3 · Half-wave · explore

**Title:** Watch the diode switch

**Scene:** As step 2 after the reveal, but the output is traced only up to the chosen time, with a dot on the input (muted) and on the output (tone `result`) at that time; "t = 5 ms" under the graph. The diode's label reads "diode: on" (tone `result`) or "diode: off" (muted), and a current arrow (tone `blue`) on the top wire shows only while it is on. Under the circuit: "input 17.0 V → load 16.3 V" (live).

**Body:**

Drag the time. While the input is above about 0.7 V, the diode is on and the load gets the input minus 0.7 V. The rest of the time the diode is off and the load gets nothing.

So the output peaks at $17.0 - 0.7 = 16.3$ V, and <b>half of every cycle is thrown away</b>.

**Callout (tip):** At 5 ms the input is at its peak, +17.0 V. At 15 ms it is at −17.0 V, and the diode blocks all of it.

**Changes:** `+ time slider` · `+ the output traced as time goes on`

**Metrics:** vin = 17.0 V · vout = 16.3 V · avg = ? · ripple = ? (live: 0 ms → 0.0, 0.0; 15 ms → −17.0 V, 0.0 V; 25 ms → 17.0 V, 16.3 V)

**Interaction:** `slider`: time 0–40 ms, step 1 ms (starts at 5). The traced output, the dots, the diode label, the current arrow, the readout and the metrics update live.

### Step 4 · Four diodes · insight

**Title:** A bridge of four diodes

**Scene:** The single-diode circuit goes. Left: an AC source at (55, 230), wired to the top (250, 110) and bottom (250, 350) corners of a diamond of four diodes; the side corners are (130, 230) and (370, 230). Diodes: left→top, top→right, left→bottom, bottom→right. The load (`rect`, "load") sits across the middle, from the right corner to the left, with a current arrow above it pointing left (tone `blue`). "+" and "−" beside the source show which end is positive. The two diodes that conduct are drawn in tone `result` on blue wires; the other two are faint. Right: the graph with the input dashed, the full-wave output (faint) and the bump for the chosen half drawn bold; under it "first half: top of supply +" or "second half: bottom +".

**Body:**

To use the bottom halves too, arrange four diodes in a diamond, a <b>bridge</b>, with the load across the middle. Switch between the two halves of the cycle and follow the blue path.

In each half, two diodes are on and two are off, and the current always crosses the load <b>the same way</b>, right to left. The bottom halves are flipped up: this is <b>full-wave rectification</b>, 100 bumps a second.

**Callout (insight):** The current passes through two diodes in each half, so the bridge loses $2 \times 0.7 = 1.4$ V: the output peaks at $17.0 - 1.4 = 15.6$ V.

**Changes:** `− single diode` · `+ bridge of four diodes with the load inside` · `+ half-cycle switch`

**Metrics:** vin = +17.0 V peak · vout = 15.6 V peak · avg = ? · ripple = ? (second half: vin = −17.0 V peak)

**Interaction:** `toggle`: "First half", "Second half" (starts on First half). The + and − labels, the conducting diodes and wires, the bold bump and the note update.

### Step 5 · Average output · derive

**Title:** How much DC do you get?

**Scene:** The bridge goes. Left: two graphs, 0–40 ms, 0–20 V: top "half-wave" (x 80–410, y 45–185), bottom "full-wave" (y 240–380), drawn with ideal diodes (peaks 17.0 V), each with a dashed average line (tone `blue`) labelled "5.4 V" and "10.8 V". Right: `panel` "Average output" (x 490–775): "ideal diodes, peak 17.0 V", "one bump: average $\tfrac{2}{\pi} \times$ peak", "full-wave: $\tfrac{2}{\pi} \times 17.0 = 10.8$ V" (highlighted), "half-wave: bump + gap", "$\tfrac{1}{\pi} \times 17.0 = 5.4$ V".

**Body:**

Ignore the diode drops for a moment. In alternating current you found that one top half of a sine wave averages $\tfrac{2}{\pi}$ of its peak (207 V for the 325 V mains). Full-wave output is nothing but these bumps, so it averages $\tfrac{2}{\pi} \times 17.0 = 10.8$ V.

Half-wave output is the same bump followed by an equal gap, so its average is half that: $\tfrac{1}{\pi} \times 17.0 = 5.4$ V. The bridge gives <b>twice the DC</b> from the same transformer.

**Callout (insight):** Real silicon diodes take a little off. The bridge loses 1.4 V nearly all the time, leaving about 9.4 V; half-wave loses 0.7 V for half the time, leaving about 5.1 V.

**Changes:** `− bridge` · `+ half-wave and full-wave graphs with their averages` · `+ working panel`

**Metrics:** vin = ±17.0 V · vout = 15.6 V peak · avg = 9.4 V · ripple = 15.6 V

### Step 6 · Smoothing · explore

**Title:** Fill the gaps with a capacitor

**Scene:** The two graphs go. Left: `axes` (x 80–460, y 60–350), 0–40 ms, 0–20 V: the bridge's bumps dashed (muted) and the output with the capacitor (`plot`, tone `result`), simulated for a steady 100 mA load. Right: `panel` "Smoothing" (x 500–775): "C = 1000 μF, load 100 mA", "ripple ≈ $I \div (fC)$", "$= 0.1 \div (100 \times 0.001)$", "$\approx 1.0$ V" (highlighted); with no capacitor: "no capacitor", "load: 100 mA", "output: bumps", "from 0 to 15.6 V". Under the panel: a capacitor symbol (two plates) labelled with its value.

**Body:**

Put a big <b>capacitor</b> across the bridge's output. Near each peak it charges up; in between, while the bumps fall away, it keeps feeding the load. Drag the capacitance and watch the gaps fill in.

The voltage still dips a little between top-ups. This leftover wobble is the <b>ripple</b>. A bigger capacitor holds more charge, so the ripple is smaller.

**Callout (concept):** A capacitor stores charge: $Q = CV$. You met it charging and discharging in RC circuits.

**Changes:** `− averages` · `+ full-wave output with a capacitor` · `+ capacitance slider`

**Metrics:** vin = ±17.0 V · vout = 0 to 15.6 V · avg = 9.4 V · ripple = 15.6 V (live: 220 μF → 12.0 to 15.6 V, 13.9 V, ≈ 4.5 V; 470 μF → 13.8 to 15.6 V, 14.7 V, ≈ 2.1 V; 1000 μF → 14.7 to 15.6 V, 15.1 V, ≈ 1.0 V; 2200 μF → 15.1 to 15.6 V, 15.4 V, ≈ 0.45 V)

**Interaction:** `slider`: capacitance, stops at 0, 220, 470, 1000, 2200 μF (starts at 0). The output curve, the panel, the capacitor label and the metrics update live.

### Step 7 · The ripple · derive

**Title:** How big is the ripple?

**Scene:** Left: `axes` (x 80–460, y 60–350), 0–30 ms, 12–17 V (zoomed in), with the 1000 μF output (`plot`, tone `result`), a dashed line at its top (15.6 V), and a double-headed arrow (tone `blue`) from the top line down to the lowest point before the second top-up, "ripple 0.9 V" under it. Labels "top-up" at the first peak and "capacitor feeds the load" under the falling part. Right: `panel` "C = 1000 μF": "load: $I = 0.1$ A", "gap: up to 10 ms = 0.01 s", "$Q = It = 0.001$ C", "$\Delta V = Q/C = 0.001 \div 0.001$", "$\Delta V \approx 1.0$ V" (highlighted).

**Body:**

Between top-ups the capacitor alone feeds the load. At 100 mA for up to 10 ms (the gap between full-wave bumps), it hands out $Q = It = 0.1 \times 0.01 = 0.001$ C. Losing that charge drops its voltage by $\Delta V = Q/C = 0.001 \div 0.001 = 1.0$ V.

In general, <b>ripple ≈ $I/(fC)$</b>, where $f$ is the number of bumps per second: 100 for full-wave, 50 for half-wave. The graph dips a little less, about 0.9 V, because the next bump starts topping up before the 10 ms are over.

**Callout (warn):** The smoothed output sits near the <b>peak</b>, about 15 V, not near 12 V. A "12 V" transformer gives about 15 V of smoothed DC, and the capacitor must be rated for more than that.

**Changes:** `− capacitance slider` · `+ close-up of the ripple at 1000 μF` · `+ working panel`

**Metrics:** vin = ±17.0 V · vout = 14.7 to 15.6 V · avg = 15.1 V · ripple = ≈ 1.0 V

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: three boxes "AC 17 V" → "bridge" (tone `result`) → "C" (tone `blue`), and under them the bumps (dashed) with the smoothed output on top: "bumps → smoothed DC". Right: `panel` "Rules".

**Body:**

- A <b>rectifier</b> turns AC into one-way current using diodes.
- <b>Half-wave</b> (one diode): only the top halves get through; the average is $\tfrac{1}{\pi}$ of the peak.
- <b>Full-wave</b> (a bridge of four diodes): both halves come out the same way, 100 bumps a second; the average is $\tfrac{2}{\pi}$ of the peak.
- Each silicon diode in the path takes about 0.7 V.
- A <b>smoothing capacitor</b> fills the gaps; the ripple is about $I/(fC)$, and the output sits near the peak.

**Callout (next):** Next: diodes that give out light, diodes that make electricity from sunlight, and a diode that holds a voltage steady.

**Changes:** `− ripple close-up` · `+ the whole chain` · `+ recap card`

**Metrics:** vin = ±17.0 V · vout = 14.7 to 15.6 V · avg = 15.1 V · ripple = ≈ 1.0 V

## Recap

- One diode: half-wave, 50 bumps a second, average $\tfrac{1}{\pi}$ of the peak.
- Bridge of four diodes: full-wave, 100 bumps a second, average $\tfrac{2}{\pi}$ of the peak.
- Each diode in the current's path takes about 0.7 V.
- A smoothing capacitor holds the output near the peak; ripple ≈ $I/(fC)$.

## Practice

1. A half-wave rectifier runs from a 9 V rms transformer with one silicon diode. What is the peak output? — **Answer:** about 12.0 V — _Why:_ peak input $9 \times \sqrt2 = 12.7$ V, minus 0.7 V for the diode.
2. On 50 Hz mains, how many bumps per second come out of a bridge rectifier? — **Answer:** 100 — _Why:_ each cycle has two halves and the bridge passes both, so $2 \times 50 = 100$.
3. An ideal full-wave rectifier gives bumps with a peak of 20 V. What is the average output? — **Answer:** about 12.7 V — _Why:_ $\tfrac{2}{\pi} \times 20 = 12.7$ V.
4. A bridge rectifier with a 2200 μF capacitor feeds a 200 mA load from 50 Hz mains. Estimate the ripple. — **Answer:** about 0.9 V — _Why:_ $I/(fC) = 0.2 \div (100 \times 0.0022) = 0.91$ V.
5. The same load and capacitor on a half-wave rectifier: what is the ripple, and what capacitor would bring it back to 0.9 V? — **Answer:** about 1.8 V; about 4400 μF — _Why:_ half-wave gives only 50 top-ups a second: $0.2 \div (50 \times 0.0022) = 1.82$ V; doubling C halves it.

## Visuals needed

- `circuit` pieces: AC source (`circle` with ~), diodes (filled `polygon` triangle and bar, at any angle, as in special-diodes and pn-junction), a box resistor, capacitor plates, wires (`segment`) that light up blue along the conducting path.
- `axes` + `plot`: the AC input, half-wave and full-wave outputs, averages, and the smoothed output computed by stepping the capacitor's discharge through each cycle; a dot (`point`) at the chosen time.
- `panel`: averages, smoothing and ripple working, recap rules.

## Next up

`special-diodes`: the same p–n junction can give out light (LEDs), turn light into electricity (solar cells), or hold a voltage steady when reverse biased (Zener diodes).
