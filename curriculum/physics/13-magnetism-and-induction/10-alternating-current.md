---
id: alternating-current
module: 13-magnetism-and-induction
title: 'Alternating current: rms values and phasors'
summary: The socket says 230 V, but the voltage swings up to 325 V and back down to −325 V fifty times a second. Find out what the 230 V really means, and how a turning arrow describes it.
level: intermediate
minutes: 10
requires: [generators, simple-harmonic-motion]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Alternating current: rms values and phasors

## Why this matters

Every rating plate in an Indian home says "230 V ~ 50 Hz". You met the 50 Hz with generators: the voltage swings back and forth 50 times a second. But if it swings, what is the "230"? It is not the top of the swing, and it is not the average either. This lesson finds the one number that tells you how hard AC heats, and a turning arrow that draws every AC voltage at once.

## Goals

1. Describe AC by its peak, its frequency and $\omega = 2\pi f$, using a turning arrow (a phasor) (ticks at step 2)
2. Explain why a heater's power averages half its peak power (ticks at step 4)
3. Use rms values: $V_{\text{rms}} = V_0/\sqrt2$ and $I_{\text{rms}} = I_0/\sqrt2$ (ticks at step 6)
4. Read a phase difference from two phasors and turn it into a time (ticks at step 7)

## Misconceptions this lesson fixes

- **230 V is the highest the mains voltage goes** → it peaks at 325 V; 230 V is the rms value (steps 1 and 5).
- **AC averages to zero, so it can't do any work** → the voltage averages to zero, but the heating power never goes negative (steps 3 and 4).
- **The "230" is the average of the ups** → that average is 207 V; heating depends on $v^2$, so the right average is the rms (step 3).
- **When the current flips, the heater cools for a moment** → power $v^2/R$ is never negative; it only dips to zero twice a cycle (step 4).

## Metrics (HUD)

| key  | label       | meaning                                          |
| ---- | ----------- | ------------------------------------------------ |
| f    | Frequency   | cycles per second, Hz                            |
| v    | Voltage now | the mains voltage at this instant, volts         |
| Vrms | rms voltage | the steady (DC) voltage that heats just as much  |
| P    | Power       | the geyser's heating power (now, or the average) |

Model: the 2000 W, 230 V geyser from the electrical power lesson is a plain resistor, $R = 230^2 \div 2000 = 26.45\ \Omega$. Checked values (python3): $V_0 = 230\sqrt2 = 325.3$ V (325 V); $\omega = 2\pi \times 50 = 314.2$ rad/s (314 rad/s); $T = 1/50 = 20$ ms; the phasor turns $360° \div 20 = 18°$ per ms. $v = 325.3\sin(18° \times t)$: 1 ms → 18°, 100.5 V; 2.5 ms → 45°, 230.0 V; 5 ms → 90°, 325.3 V; 7.5 ms → 135°, 230 V; 10 ms → 0; 12.5 ms → −230 V; 15 ms → −325.3 V; 17.5 ms → −230 V; 20 ms → 0. Power $v^2/R$: peak $325.3^2 / 26.45 = 4000$ W; 1 ms → 382 W; 2.5 ms → 2000 W; 5 ms → 4000 W; average $\tfrac12 \times 4000 = 2000$ W. Average of the ups: $\tfrac{2}{\pi} \times 325.3 = 207.1$ V (207 V). Geyser current: $I_{\text{rms}} = 230 / 26.45 = 8.70$ A; $I_0 = 8.70 \times \sqrt2 = 12.30$ A (12.3 A; wrong answers: $8.70 \div \sqrt2 = 6.15$, $2 \times 8.70 = 17.4$); $325.3 / 26.45 = 12.30$ A agrees. Phase lag $\varphi$ at 50 Hz: time $= \varphi/360° \times 20$ ms: 30° → 1.67 ms, 60° → 3.33 ms, 90° → 5.00 ms, 120° → 6.67 ms, 150° → 8.33 ms, 180° → 10.0 ms; second voltage at $t = 0$: $-325.3\sin\varphi$: −163, −282, −325, −282, −163, 0 V. Practice: $12\sqrt2 = 16.97$ V; $120\sqrt2 = 169.7$ V and $1/60 = 16.7$ ms; $230 \times 4.0 = 920$ W, peak $2 \times 920 = 1840$ W; $V_0 = 325$, $\omega = 314$; $90/360 \times 20 = 5.0$ ms.

## Storyboard

### Step 1 · What 230 V means · problem

**Title:** The socket says 230 V. Is it?

**Scene:** Left: a wall socket (`rect` plate x 50–170, y 150–290, three holes as `counter`s), labelled "230 V ~ 50 Hz" under it (y 316). A lead (open `polygon`) runs from the socket to the graph. Right: an oscilloscope screen: `axes` (x 330–760, y 90–330), time 0–40 ms (step 10), voltage −400 to 400 V (step 200), with two cycles of $v = 325\sin(2\pi t/20\ \text{ms})$ (`plot`, tone accent). Dashed `plot` lines at +325 V and −325 V, labelled "+325 V" and "−325 V" at the right end. Under the graph: "average over a cycle: 0 V" (muted) and "so what is the 230 V?" (tone `unknown`).

**Body:**

An electrician connects the mains, safely through a transformer, to an oscilloscope: a screen that draws voltage against time. The trace swings up to <b>+325 V</b>, down to <b>−325 V</b>, and back, 50 times a second.

Its average over a cycle is zero. Its top is 325 V. Yet the label on every appliance says 230 V. <b>Which voltage is the 230 V, and why that one?</b>

**Callout (concept):** You met this wave with generators: a coil turning 50 times a second makes 50 cycles a second, 50 Hz.

**Changes:** `+ socket` · `+ oscilloscope trace` · `+ the question`

**Metrics:** f = 50 Hz · v = −325 to +325 V · Vrms = ? · P = —

### Step 2 · A turning arrow · explore

**Title:** The wave is the shadow of a turning arrow

**Scene:** The socket goes. Left: a circle (`circle`, centre (160, 230), radius 114 = 325 V) with an arrow (`segment`, tone accent, the phasor) from the centre at angle $\theta$, anticlockwise from the right, with an `arc` and "θ" near the centre. A dashed `segment` runs across from the arrow's tip to a dot on the graph. Right: `axes` (x 330–760, y 90–370), time 0–20 ms (step 5), voltage −400 to 400 V (step 200); the full wave faint, the part up to the chosen time solid, and the dot at its end. Over the circle: "phasor: 325 V long". Under it (`text`, y 400 and 424): "t = 5.0 ms: turned 90°" and "v = 325 sin 90° = 325 V" (live). A slider sets the time, 0–20 ms.

**Body:**

Draw the voltage as an arrow 325 V long that turns anticlockwise, once per cycle. Its height is the voltage now: $v = V_0 \sin\theta$. This turning arrow is a <b>phasor</b>, just like the ball on a circle whose shadow made simple harmonic motion.

One turn takes $1/50$ s = 20 ms, so the arrow turns 18° every millisecond. Its angle is $\theta = \omega t$, with $\omega = 2\pi f = 2\pi \times 50 = 314$ rad/s. The mains is <b>$v = 325 \sin(314\,t)$ V</b>.

**Callout (tip):** Try 2.5 ms: the arrow is at 45° and the voltage is 230 V. Keep that in mind.

**Changes:** `− socket` · `+ phasor circle` · `+ one cycle of the wave` · `+ time slider`

**Metrics:** f = 50 Hz · v = 325 V · Vrms = ? · P = — (live: 2.5 ms → 230 V; 10 ms → 0 V; 15 ms → −325 V)

**Interaction:** `slider`: time 0–20 ms, step 0.5 (starts at 5). The arrow, the arc, the dashed line, the solid wave, the dot, the readouts and v update.

### Step 3 · Your guess · predict

**Title:** Which battery heats as much?

**Scene:** The phasor goes. Two rows. Top (y about 135): an AC source (`circle` with "~" at (80, 135)), labelled "mains: peaks 325 V" under it, a small sine (open `polygon`) above a cable (two `segment`s) running to a geyser (`rect` x 330–400, y 80–190, tone error, faint fill) labelled "geyser"; right of it "heats at 2000 W". Bottom (y about 330): a battery (two plates, long and short) at x 80, labelled "DC: ? V" (tone `unknown`), a cable to an identical geyser (y 275–385); right of it "heats at 2000 W too?" (tone `unknown`). After the reveal: "DC: 230 V" and "heats at 2000 W" (tone `result`).

**Body:**

The geyser heats at 2000 W on the mains. Now unplug it and run it from a big bank of batteries instead. Which steady DC voltage makes it heat at exactly the same rate?

After the reveal:

<b>230 V.</b> That is what the label means: 230 V AC heats a geyser, a bulb or an iron just as much as 230 V DC would. The steady voltage that heats the same is the AC's <b>rms value</b>. The next step shows why it comes out at 230 V and not 325 V.

**Changes:** `− phasor and wave` · `+ AC geyser and DC geyser` · `~ (after you answer) the DC voltage fills in`

**Metrics:** f = 50 Hz · v = — · Vrms = ? (after the answer: 230 V) · P = 2000 W

**Interaction:** `predict`: "To heat at the same 2000 W, the battery must give…" Choices: (a) "325 V: the peak" (b) "0 V: AC averages to zero" (c) "207 V: the average of the ups" (d) "230 V" ✔. Hint for (a): "The mains is only at 325 V for an instant each cycle. Most of the time it is lower, so a steady 325 V would heat more." Hint for (b): "The voltage averages to zero, but the geyser still gets hot. Heating doesn't care which way the current goes." Hint for (c): "Close, but heating goes as $v^2$, not $v$. The high parts count for more than their share."

### Step 4 · Never below zero · explore

**Title:** The geyser's power, moment by moment

**Scene:** The geysers go. Left: `axes` (x 80–500, y 80–340), time 0–20 ms (step 5), power 0–4500 W (step 1000), with $P = 4000\sin^2(18° \times t)$ (`plot`, tone error) and a dashed accent line at 2000 W labelled "average 2000 W". Between the curve and the line: the humps above it shaded (`polygon`, tone error, faint) and the dips below it shaded (`polygon`, tone blue, faint). A dot on the curve at the chosen time. Right: `panel` "Geyser: 26.45 Ω" (x 540, w 235): "t = 5.0 ms", "$v = 325$ V", "$P = v^2/R = 4000$ W" (live, highlighted), "average: 2000 W". A slider sets the time, 0–20 ms.

**Body:**

The heating power at each instant is $P = v^2/R$. When $v$ is negative, $v^2$ is still positive: the current runs the other way but heats just the same. So the power swings between 0 and <b>4000 W</b>, 100 times a second, and never goes below zero.

Look at the shading: the humps above 2000 W exactly fill the dips below it. The power curve is a sine squared, and its average is <b>half its peak</b>: 2000 W.

**Callout (insight):** A steady voltage gives the same 2000 W if $V^2/R = \tfrac12 V_0^2 / R$. That needs $V^2 = \tfrac12 V_0^2$, so $V = V_0/\sqrt2 = 325 \div 1.414 = 230$ V.

**Changes:** `− geysers` · `+ power graph with its average` · `+ time slider`

**Metrics:** f = 50 Hz · v = 325 V · Vrms = ? · P = 4000 W (live: 2.5 ms → 230 V, 2000 W; 10 ms → 0 V, 0 W; 15 ms → −325 V, 4000 W)

**Interaction:** `slider`: time 0–20 ms, step 0.5 (starts at 5). The dot, the panel's first three lines, v and P update.

### Step 5 · Root mean square · derive

**Title:** The rule: Vrms = V₀/√2

**Scene:** The power graph goes. Left: `axes` (x 60–420, y 80–360), time 0–20 ms (step 5), voltage −400 to 400 V (step 200), with one cycle of the mains (`plot`, tone accent). Dashed lines: at 325 V (muted) labelled "peak 325 V", and at 230 V (tone result) labelled "rms 230 V". Right: `panel` "rms value" (x 450, w 325): "Mean of $v$: 0", "Mean of $v^2$: $\tfrac12 V_0^2$", "Root of that: $V_{\text{rms}} = V_0/\sqrt2$" (highlighted), "$325 \div \sqrt2 = 230$ V", "Same for current: $I_{\text{rms}} = I_0/\sqrt2$".

**Body:**

The average of $v$ is zero, so it is useless. Instead, <b>square</b> the voltage, take the <b>mean</b> over a cycle, then take the square <b>root</b>: the <b>root mean square</b>, or rms.

The mean of $v^2$ is $\tfrac12 V_0^2$, so <b>$V_{\text{rms}} = V_0/\sqrt2 \approx 0.707\,V_0$</b>. For the mains, $325 \div \sqrt2 = 230$ V. The current follows the same rule: $I_{\text{rms}} = I_0/\sqrt2$, and the average power is $V_{\text{rms}} I_{\text{rms}}$, exactly as for DC.

**Callout (warn):** AC meters and rating plates give rms values, but insulation, switches and capacitors on the mains must survive the <b>peak</b>, 325 V. "230 V" never means the voltage stays below 230 V.

**Changes:** `− power graph` · `+ voltage with peak and rms lines` · `+ the rule`

**Metrics:** f = 50 Hz · v = — · Vrms = 230 V · P = 2000 W

### Step 6 · Your turn · technique

**Title:** The geyser's peak current

**Scene:** The panel goes. Left: `axes` (x 60–420, y 80–360), time 0–20 ms (step 5), current −15 to 15 A (step 5), with one cycle of the current (`plot`, tone blue) and a dashed result line at 8.7 A labelled "rms 8.7 A". "peak = ?" (tone `unknown`) beside the top of the wave. Right: `panel` "Peak current" (x 450, w 325): "Geyser: 8.70 A rms", "$I_0 = I_{\text{rms}} \times \sqrt2 = ?$". After the answer: "$I_0 = 8.70 \times 1.414$", "$I_0 = 12.3$ A" (highlighted), and the label on the graph becomes "peak 12.3 A" (tone result).

**Body:**

On 230 V the geyser draws 8.70 A, an rms value like every AC reading. What is the biggest current that actually flows through it, at the top of each cycle?

After the reveal:

$I_0 = I_{\text{rms}} \times \sqrt2 = 8.70 \times 1.414 = 12.3$ A. Check with the peak voltage: $325 \div 26.45 = 12.3$ A. Each cycle the current rises to 12.3 A one way, then 12.3 A the other.

**Changes:** `− voltage graph` · `+ current graph` · `~ (after you answer) the peak fills in`

**Metrics:** f = 50 Hz · v = — · Vrms = 230 V · P = 2000 W

**Interaction:** `input`: "Peak current, in amperes". Answer 12.3, tolerance 0.15. Hint for 6.15: "The peak is bigger than the rms value. Multiply by $\sqrt2$, don't divide." Hint for 8.7: "8.70 A is the rms value. The peak is $\sqrt2$ times bigger." Hint for 17.4: "Multiply by $\sqrt2 \approx 1.414$, not by 2." Any other answer: "$I_0 = 8.70 \times \sqrt2$."

### Step 7 · Out of step · explore

**Title:** Two phasors: a phase difference

**Scene:** As step 2, frozen at $t = 0$. Two phasors from the circle's centre, both 325 V long: A (tone accent) pointing right, B (tone blue) turned clockwise by the chosen angle $\varphi$, with an `arc` between them labelled with the angle. Dashed `segment`s from both tips across to the graph's left edge. The graph shows wave A (accent) and wave B (blue), B starting lower and peaking later. Over the circle: "A" and "B" keys. Under it (`text`, y 400 and 424): "B lags A by 90°" and "90° ÷ 360° × 20 ms = 5.0 ms" (live). A slider sets $\varphi$, 0° to 180°.

**Body:**

Two AC voltages can have the same size and frequency but be <b>out of step</b>. Draw both as phasors turning together; the angle between them stays fixed. That angle is the <b>phase difference</b>, $\varphi$.

B is behind A, so it <b>lags</b> A: each of its peaks comes $\varphi/360°$ of a cycle later. At 90°, that is a quarter of 20 ms: 5.0 ms. At 180°, B is up exactly when A is down.

**Callout (insight):** Set 120°. Power stations send out three voltages like this, 120° apart: the three phases of the supply. Each house usually gets one of them.

**Changes:** `+ second phasor` · `+ second wave` · `+ phase slider`

**Metrics:** f = 50 Hz · v = A: 0 V, B: −325 V · Vrms = 230 V · P = — (live: 30° → B −163 V, 1.67 ms; 120° → B −282 V, 6.67 ms; 180° → B 0 V, 10.0 ms)

**Interaction:** `slider`: phase difference 0–180°, step 30 (starts at 90). Phasor B, the arc and its label, B's dashed line and wave, the readouts and v update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The phasor circle on the left, at 45° with "230 V" by the dashed line's end; a `panel` "Rules" on the right.

**Body:**

- AC is a wave: $v = V_0 \sin\omega t$, with $\omega = 2\pi f$. Indian mains: $V_0 = 325$ V, $f = 50$ Hz, $\omega = 314$ rad/s.
- A <b>phasor</b> is an arrow of length $V_0$ turning once per cycle; its height is the voltage now.
- Heating power $v^2/R$ never goes negative, and averages half its peak.
- <b>rms</b> = the steady voltage that heats the same: $V_{\text{rms}} = V_0/\sqrt2$. 230 V is the rms value of a 325 V peak.
- Two phasors at an angle $\varphi$ are out of step by $\varphi/360°$ of a cycle.

**Callout (next):** Next: put a coil and a capacitor in an AC circuit. Their phasors point in different directions, and that is how a radio tunes in one station.

**Changes:** `− second phasor and waves` · `+ recap card`

**Metrics:** f = 50 Hz · v = 325 V peak · Vrms = 230 V · P = 2000 W

## Recap

- AC: $v = V_0\sin\omega t$, $\omega = 2\pi f$; Indian mains peaks at 325 V, 50 Hz.
- A phasor is a turning arrow whose height is the instantaneous value.
- $P = v^2/R$ is never negative; its average is half its peak.
- $V_{\text{rms}} = V_0/\sqrt2$, $I_{\text{rms}} = I_0/\sqrt2$; meters and labels give rms; insulation must survive the peak.
- Phase difference $\varphi$: a time lag of $\varphi/360°$ of a period.

## Practice

1. A transformer gives 12 V rms. What is its peak voltage? — **Answer:** 17 V — _Why:_ $V_0 = 12 \times \sqrt2 = 16.97$ V.
2. In the USA the mains is 120 V rms at 60 Hz. Find its peak voltage and the time for one cycle. — **Answer:** 170 V and 16.7 ms — _Why:_ $120\sqrt2 = 169.7$ V; $T = 1/60$ s = 16.7 ms.
3. A heater on the 230 V mains draws 4.0 A rms. Find its average power and its peak power. — **Answer:** 920 W and 1840 W — _Why:_ average $230 \times 4.0 = 920$ W; the power averages half its peak, so the peak is $2 \times 920 = 1840$ W.
4. Write the Indian mains voltage as $v = V_0\sin\omega t$ with numbers. — **Answer:** $v = 325\sin(314\,t)$ V — _Why:_ $V_0 = 230\sqrt2 = 325$ V; $\omega = 2\pi \times 50 = 314$ rad/s.
5. Two 50 Hz voltages have phasors 90° apart. How long after the first one peaks does the second one peak? — **Answer:** 5.0 ms — _Why:_ 90° is a quarter of a cycle; $\tfrac14 \times 20$ ms = 5.0 ms.

## Visuals needed

- Phasor: `circle` of radius $V_0$, `segment` arrow from the centre, `arc` for the angle; dashed `segment` across to the graph so the tip's height meets the wave.
- Waves and power: `axes` + `plot` (`sample`); shaded humps and dips as `polygon`s between the curve and the average line.
- Socket: `rect` plate with `counter` holes; geyser: `rect` tank; AC source: `circle` with "~"; battery: two plates as `segment`s; cables as `segment`s.

## Next up

`lcr-circuits`: put a resistor, a coil and a capacitor on AC; their voltages are phasors pointing different ways, and at resonance a radio picks out one station.
