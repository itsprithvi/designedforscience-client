---
id: phone-charger
module: cases
category: tech
uses: [transformers-and-mains, rectifiers]
title: From 230 V AC to 5 V DC
summary: The socket gives 230 V that swings both ways 50 times a second. Your phone wants a steady 5 V. Open up the charger (on screen, never for real) and follow the voltage through it.
level: advanced
minutes: 6
requires: []
---

# From 230 V AC to 5 V DC

## Why this matters

A phone charger takes the 230 V AC mains and gives out a steady 5 V DC, in a box smaller than a matchbox. Two lessons explain how: a transformer steps the voltage down (transformers and the mains), and diodes with a capacitor turn it into one-way current (rectifiers). One more trick, switching very fast, is why chargers got so small.

## Metrics (HUD)

| key   | label       | meaning                                                  |
| ----- | ----------- | -------------------------------------------------------- |
| vin   | Input       | the mains voltage going in                               |
| vout  | Output      | the voltage at the stage you are looking at              |
| ratio | Turns ratio | primary turns : secondary turns                          |
| f     | Frequency   | how many times a second the transformer's field reverses |

Checked with python3. Mains 230 V AC, 50 Hz, peak $230\sqrt2 = 325.3$ V ("325 V"). Turns ratio $230 \div 5 = 46$, so 46 : 1; for example 2300 : 50 turns, $230 \div 2300 = 0.1$ V per turn, $50 \times 0.1 = 5$ V. Output 5 V rms, peak $5\sqrt2 = 7.07$ V ("7.1 V"). Bridge: two silicon diodes in the path, $2 \times 0.7 = 1.4$ V, peak $7.07 - 1.4 = 5.67$ V ("5.7 V"), 100 bumps a second. Smoothing (simulated in 0.02 ms steps, as in the rectifiers lesson): 1 A load (a basic 5 W charger), 20,000 μF: 5.23 to 5.67 V ("5.2 to 5.7 V"), ripple 0.44 V; estimate $I/(fC) = 1 \div (100 \times 0.02) = 0.5$ V. Switching at about 100 kHz (typical; chargers use roughly 50–150 kHz): $100\,000 \div 50 = 2000$ times the mains frequency. Masses: an old 50 Hz 5 V adapter a few hundred grams, a modern 5 W charger a few tens of grams (typical).

## Storyboard

Model: an ideal transformer; silicon diodes drop 0.7 V each; the control chip is treated as a box that holds its output at 5.0 V.

### Step 1 · AC in, DC out · problem

**Title:** What happens inside a charger?

**Scene:** Top: three boxes joined by arrows: "socket / 230 V AC", "charger / ?" (the "?" tone `unknown`), "phone / 5 V DC". Below left: `axes` 0–40 ms, −400 to 400 V, two cycles of the mains $325\sin(2\pi t/20\ \text{ms})$ (tone `accent`), caption "in: swings ±325 V, 50 times a second". Below right: `axes` 0–40 ms, −10 to 10 V, a flat line at 5 V (tone `result`), caption "out: a steady 5 V, one way".

**Body:**

The socket gives <b>230 V AC</b>: the voltage swings up to +325 V and down to −325 V, 50 times a second. A phone battery charges from a steady <b>5 V DC</b>: current that always flows one way.

The charger turns one into the other. What does it do to the voltage, and how?

**Changes:** `+ socket, charger and phone` · `+ the voltage in and out`

**Metrics:** vin = 230 V AC · vout = 5 V DC · ratio = ? · f = 50 Hz

### Step 2 · First, a transformer · predict

**Title:** What comes out of the transformer?

**Scene:** − the chain and graphs. Left: a transformer: a square iron core (four `rect` bars, labelled "iron core"), a primary coil of eight loops on the left bar and a secondary of three loops on the right bar (`polygon` ellipses), labelled "primary" / "230 V in" and "secondary" / "5 V out". Right: empty `axes` 0–40 ms, −10 to 10 V with a big "?" (tone `unknown`). After the reveal: the 5 V AC wave, peak 7.1 V (tone `result`), caption "5 V AC: swings ±7.1 V".

**Body:**

Inside an old-style charger, the first part is a transformer that steps 230 V down to 5 V.

**Interaction:** `predict`

- Question: "What comes out of the transformer's secondary coil?"
- "A steady 5 V DC, ready for the phone" — hint: "A transformer only changes the size of an AC voltage. The field in its core keeps reversing, so the output keeps reversing too."
- "Nothing: a transformer needs DC to work" — hint: "It is the other way round. Only a changing current makes a changing field, so a transformer needs AC."
- "230 V DC: the transformer only changes AC to DC" — hint: "A transformer changes the size of the voltage, set by its turns. It doesn't change the direction."
- "5 V AC, still swinging both ways" ✓

**After the reveal:** "<b>5 V AC.</b> The output swings both ways 50 times a second, like the mains, only smaller: its peak is $5 \times \sqrt2 \approx 7.1$ V. The phone can't use it yet."

**Changes:** `− the chain and graphs` · `+ a transformer` · `~ (after you answer) its output`

**Metrics:** vin = 230 V AC · vout = ? · ratio = ? · f = 50 Hz (after the answer: vout = 5 V AC)

### Step 3 · Turns ratio 46 : 1 · derive

**Title:** How many turns?

**Scene:** The transformer stays, labelled "2300 turns" and "50 turns". Right: a `panel` "Turns ratio": "$\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p}$", "$230 : 5 = 46 : 1$" (highlighted), "for example 2300 turns : 50 turns", "each turn: $230 \div 2300 = 0.1$ V", "secondary: $50 \times 0.1 = 5$ V".

**Body:**

From the transformers lesson, $V_s / V_p = N_s / N_p$. To go from 230 V to 5 V, the primary needs $230 \div 5 =$ <b>46 times</b> as many turns as the secondary: a turns ratio of <b>46 : 1</b>.

With 2300 turns on the primary, each turn gets $230 \div 2300 = 0.1$ V. The secondary's 50 turns add up to $50 \times 0.1 = 5$ V.

**Callout (concept):** 5 V here is the effective (rms) value. The peak is $5 \times \sqrt2 \approx 7.1$ V, which matters in the next step.

**Changes:** `~ the coils get their turns` · `+ turns-ratio working`

**Metrics:** vin = 230 V AC · vout = 5 V AC · ratio = 46 : 1 · f = 50 Hz

### Step 4 · AC to DC · explore

**Title:** Follow the voltage, stage by stage

**Scene:** − the transformer and panel. Top: four boxes joined by arrows: "transformer", "bridge", "capacitor", "control chip"; the chosen stage in tone `result`, the ones before it `given`, the ones after faint. Below: `axes` 0–40 ms, −8 to 8 V, the output of the chosen stage (tone `result`) over the stage before it (dashed, `muted`). Caption under the graph. Stages:

- **Transformer:** 5 V AC, $7.07 \sin(2\pi t/20\ \text{ms})$: "after the transformer: 5 V AC, swings ±7.1 V".
- **Bridge:** $\max(0, |v| - 1.4)$: "after the bridge: one-way bumps, 0 to 5.7 V, 100 a second".
- **Capacitor:** smoothed, 1 A load, 20,000 μF: "with a capacitor: 5.2 to 5.7 V (1 A load, 20,000 μF)".
- **Control chip:** a flat 5.0 V: "after the chip: a steady 5.0 V DC".

**Body:**

Use the toggle to follow the voltage. A <b>bridge</b> of four diodes flips the bottom halves up, so the current only flows one way. Two diodes are in the path at a time, so it loses $2 \times 0.7 = 1.4$ V: the bumps peak at $7.1 - 1.4 = 5.7$ V.

A big <b>capacitor</b> fills the gaps between bumps. A small control chip trims what is left to a steady <b>5.0 V</b>.

**Callout (tip):** Real designs give the secondary a few more turns than 46 : 1 would, so the chip always has a little spare voltage to trim away.

**Interaction:** `toggle`: "Transformer", "Bridge", "Capacitor", "Control chip" (starts on Transformer). The highlighted box, the curves, the caption and the metrics update.

**Changes:** `− the transformer` · `+ the four stages` · `+ graph of the voltage at each stage`

**Metrics:** vin = 230 V AC · vout = live (5 V AC; 0 to 5.7 V; 5.2 to 5.7 V; 5.0 V DC) · ratio = 46 : 1 · f = 50 Hz

### Step 5 · Why chargers shrank · insight

**Title:** Switching fast makes the transformer tiny

**Scene:** − the stages and graph. Left: an old adapter (a big `rect` with a chunky iron core inside), labelled "old adapter: 50 Hz" and "a few hundred grams"; beside it a modern charger (a small `rect` with a tiny core), labelled "modern charger" and "a few tens of grams". Right: a `panel` "Inside a modern charger": "1. diodes: 230 V AC → 325 V DC", "2. chop it: 100,000 times a second", "3. a tiny transformer steps it down", "4. diodes and a capacitor: 5 V DC". Under it "$100\,000 \div 50 = 2000$ times faster" and "far less iron needed" (muted).

**Body:**

A 50 Hz transformer needs a heavy iron core. Each turn's voltage comes from how fast the field in the core changes, and at 50 Hz it changes slowly.

A modern charger first rectifies the mains, then switches it on and off about <b>100,000 times a second</b> (a typical figure). The field changes 2000 times faster, so a far smaller core gives each turn its voltage, and the transformer fits in your palm.

**Callout (warn):** Never open a charger, even unplugged. Its first capacitor charges to about 325 V, the mains peak, and it can hold a dangerous charge for a while after you pull the plug.

**Changes:** `− the stages` · `+ old and modern chargers` · `+ inside a modern charger`

**Metrics:** vin = 230 V AC · vout = 5.0 V DC · ratio = 46 : 1 · f = about 100 kHz

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** Left: the modern charger, labelled "230 V AC in" and "5 V DC out". Right: a `panel` "From 230 V AC to 5 V DC": "transformer: $230 : 5 = 46 : 1$", "bridge of diodes: one way only", "capacitor: fills the gaps", "fast switching: tiny transformer".

**Body:**

- A transformer steps 230 V AC down to 5 V AC with a turns ratio of $230 : 5 = 46 : 1$. It can't make DC.
- A bridge of four diodes makes the current one-way; it costs about 1.4 V.
- A capacitor fills the gaps, and a control chip holds a steady 5 V.
- Modern chargers switch about 100,000 times a second, so their transformer can be tiny.
- Physics used: transformers and the mains; rectifiers.

**Changes:** `− the old adapter` · `+ the rules`

**Metrics:** vin = 230 V AC · vout = 5.0 V DC · ratio = 46 : 1 · f = about 100 kHz

## Visuals needed

- Transformer: four `rect` core bars, coils as `polygon` ellipses, as in the transformers lesson.
- Stage chain: `rect` boxes with `text` and arrowed `segment`s.
- Graphs: `axes` and `plot`; the smoothed curve computed by stepping the capacitor's discharge, as in the rectifiers lesson.
- Chargers: `rect` boxes with small `rect` core bars inside.
