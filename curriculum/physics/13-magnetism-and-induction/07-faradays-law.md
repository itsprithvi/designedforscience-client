---
id: faradays-law
module: 13-magnetism-and-induction
title: "Faraday's law: changing flux makes voltage"
summary: A phone charges on a pad with no wire and nothing moving. Find out what really makes an induced voltage, and calculate exactly how big it is.
level: intermediate
minutes: 10
requires: [generators, field-of-a-current]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Faraday's law: changing flux makes voltage

## Why this matters

Lay a phone on a wireless charging pad and its battery fills up. No wire joins them, and nothing moves. In the generator lesson a magnet or a coil had to move to make a current. So what makes the voltage here? Michael Faraday found the one rule behind both, in 1831.

## Goals

1. Calculate magnetic flux with $\Phi = BA\cos\theta$ (ticks at step 3)
2. Use Faraday's law, $\varepsilon = N\,\Delta\Phi / \Delta t$, to find an induced EMF (ticks at step 4)
3. Explain that changing $B$, the area or the angle all induce an EMF, but a steady flux does not (ticks at step 6)

## Misconceptions this lesson fixes

- **A strong magnetic field through a coil makes a voltage** → a steady field, however strong, gives 0 V (steps 2 and 5).
- **Something has to move to induce a voltage** → turning up an electromagnet's field induces a voltage with nothing moving (steps 2 and 6).
- **The bigger the flux, the bigger the EMF** → the EMF depends on how fast the flux changes; when the flux is steady at its biggest, the EMF is zero (steps 5 and 8).
- **Switching the field off makes no voltage, because the field is gone** → the fall induces an EMF too, the other way round, and a fast fall induces a big one (step 7).

## Metrics (HUD)

| key  | label | meaning                                              |
| ---- | ----- | ---------------------------------------------------- |
| B    | Field | the magnetic field through the coil, tesla           |
| flux | Flux  | magnetic flux through one turn, milliwebers (mWb)    |
| time | Time  | how long the change takes, seconds                   |
| emf  | EMF   | the EMF induced in the whole coil (100 turns), volts |

Checked values (python3): lab coil 100 turns, 10 cm × 10 cm, so $A = 0.010\ \text{m}^2$; field $B = 0.40$ T. Flux $\Phi = BA\cos\theta$: 0° → 4.0 mWb, 30° → 3.46 ≈ 3.5 mWb, 45° → 2.83 ≈ 2.8 mWb, 60° → 2.0 mWb, 90° → 0. Switching on, 0 → 0.40 T: $\Delta\Phi = 0.0040$ Wb; one turn in 0.20 s: $0.0040 / 0.20 = 0.020$ V; 100 turns: 2.0 V. Switch-on time 0.05, 0.10, 0.20, 0.40, 0.80 s → $100 \times 0.0040 / \Delta t$ = 8.0, 4.0, 2.0, 1.0, 0.50 V. Pulling the coil into the field: 10 cm in 0.20 s (0.50 m/s), area inside goes 0 → 0.010 m², $\Delta\Phi = 0.0040$ Wb, 2.0 V. Turning a quarter turn (face-on to edge-on) in 0.20 s: 4.0 → 0 mWb, 2.0 V on average. Switching off in 0.050 s: $100 \times 0.0040 / 0.050 = 8.0$ V, the other way (one turn: 0.080 V; using 0.20 s: 2.0 V). Units: $1\ \text{Wb/s} = 1\ \text{T m}^2/\text{s} = 1$ V. Wireless (Qi) chargers run at about 100–200 kHz, so the current swings back and forth more than 100 000 times a second. Practice: $0.20 \times 0.050 = 0.010$ Wb; $\times \cos 60° = 0.0050$ Wb; $50 \times 0.030 / 0.10 = 15$ V; steady field → 0; $0.60 \times 0.0025 = 0.0015$ Wb, $200 \times 0.0015 / 0.050 = 6.0$ V.

## Storyboard

### Step 1 · No wire, no motion · problem

**Title:** How does the phone get its voltage?

**Scene:** Left: a charging pad (`polygon` rect, x 80–380, y 330–370, muted fill) labelled "charging pad" below. A flat coil inside the pad, seen side-on (`polygon` ellipse, centre (230, 322), 100 × 10, tone accent), and a phone lying above it (`polygon` rect, x 110–350, y 190–230), with its own flat coil (ellipse, centre (230, 222), 80 × 8, tone accent), labelled "phone" above. Five teal field arrows (`segment`s) run up from the pad's coil through the phone's coil (x 170–290, y 310 to 150). Right: notes (`text`): "Nothing moves.", "No wire joins them.", "The battery still charges.", and "Where does the voltage come from?" (tone `unknown`).

**Body:**

Lay a phone on a wireless charging pad and its battery starts to fill. There is a flat coil of wire in the pad and another in the back of the phone.

No wire joins the two coils, and nothing moves. In the generator lesson, a magnet or a coil had to move to make a current. <b>So where does the phone's voltage come from?</b>

**Callout (concept):** The pad's coil carries a current, so it makes a magnetic field, as you saw in the field of a current. Some of that field passes through the phone's coil.

**Changes:** `+ charging pad and phone` · `+ field from the pad's coil` · `+ the question`

**Metrics:** B = ? · flux = ? · time = ? · emf = ?

### Step 2 · Your guess · predict

**Title:** A coil in an electromagnet's field

**Scene:** The charger goes. Left: a field box (`polygon` rect, x 40–400, y 60–400, faint blue) filled with × marks every 60 units, labelled "B into the screen, from an electromagnet". A square copper coil (`polygon` rect, x 120–320, y 140–340, tone accent, thick), labelled "coil: 100 turns, 10 cm × 10 cm". Two leads (open `polygon`s) run from the coil's right side out of the box to a meter on the right (box x 500–680, y 120–270, scale `arc`, red needle at zero). Under the meter: "B: 0 → 0.40 T in 0.20 s" and "reading: ?" (tone `unknown`). After the reveal: the needle swings right and the reading says "2.0 V while B grows, 0 V once steady".

**Body:**

Here is a model you can measure. A square coil of 100 turns sits still in the field of an electromagnet. Nothing in the picture can move.

Turn up the electromagnet's current: its field through the coil grows from 0 to 0.40 T in 0.20 s, then stays at 0.40 T. When does the meter show a voltage?

After the reveal:

The needle kicks to <b>2.0 V while the field grows</b>, and falls back to zero the moment the field stops changing. A steady 0.40 T, however long it lasts, gives nothing.

Nothing moved, yet a voltage appeared. What matters is not motion but <b>change</b>.

**Changes:** `− charger` · `+ coil in an electromagnet's field` · `+ meter` · `~ (after you answer) 2.0 V while B grows, 0 V once steady`

**Metrics:** B = 0 → 0.40 T · flux = ? · time = 0.20 s · emf = ? (after the reveal: 2.0 V)

**Interaction:** `predict`: "The meter shows a voltage…" Choices: (a) "once the field is strong and steady at 0.40 T" (b) "only while the field is growing" ✔ (c) "never: nothing is moving" (d) "never: a coil needs a battery to make a voltage". Hint for (a): "Hold the field steady at 0.40 T and the needle sits at zero. Strength alone does nothing." Hint for (c): "In the generator something moved. Here the needle kicks when you only turn up the electromagnet." Hint for (d): "A bicycle dynamo has no battery, and the coil inside it still makes a voltage."

### Step 3 · Counting field lines · explore

**Title:** Flux: how much field goes through

**Scene:** The face-on picture goes; now the coil is seen side-on. Left: 12 field lines (`segment` arrows, left to right, x 50–420, every 25 units from y 82.5 to 357.5), labelled "B = 0.40 T" above. The coil is a thick accent `segment`, 200 units long, centred at (235, 220), upright at θ = 0. A teal arrow sticks out of its face, the "normal", with an `angle` mark θ between it and the field. Lines that pass through the coil are drawn in blue, the rest muted. Right: `panel` "Flux" (x 450, w 320): "$\Phi = BA\cos\theta$", "$= 0.40 \times 0.010 \times \cos 0°$", "$= 4.0$ mWb" (live, highlighted), "1 Wb = 1 T m²". A slider turns the coil, θ = 0°, 30°, 45°, 60°, 90°.

**Body:**

Count the field lines that pass through the coil. Turn it and fewer get through; edge-on, none do. The amount of field passing through a loop is its <b>magnetic flux</b>, $\Phi$ (the Greek letter phi).

Face-on, $\Phi = B \times A$, where $A$ is the loop's area. Turned so its normal (a line straight out of its face) makes an angle $\theta$ with the field, only $A\cos\theta$ faces the field, so <b>$\Phi = BA\cos\theta$</b>. The unit is the weber (Wb): 1 Wb = 1 T m².

**Callout (tip):** Our coil is 10 cm × 10 cm, so $A = 0.10 \times 0.10 = 0.010\ \text{m}^2$. Face-on in 0.40 T, each turn has a flux of 0.0040 Wb = 4.0 mWb.

**Changes:** `− face-on view` · `+ coil seen side-on` · `+ angle slider`

**Metrics:** B = 0.40 T · flux = 4.0 mWb (live) · time = — · emf = ?

**Interaction:** `slider` "angle θ", 0° to 90°, snaps 0, 30, 45, 60, 90 (starts at 0). The coil turns, the lines through it light up, and the panel and flux update: 4.0, 3.5, 2.8, 2.0, 0 mWb.

### Step 4 · Faraday's law · derive

**Title:** EMF is the rate of change of flux

**Scene:** The coil goes. Left: `axes` (x 70–400, y 80–330), time across (0–0.6 s), flux up (0–5 mWb). The flux line (`plot`, tone result) rises from 0 to 4.0 mWb between 0 and 0.20 s, then stays flat. Labels on the graph: "rising: EMF = 2.0 V" over the ramp and "flat: EMF = 0" over the flat part. A dashed rise-over-run triangle on the ramp, "4.0 mWb in 0.20 s". Right: `panel` "Faraday's law" (x 450, w 320): "One turn: $\varepsilon = \Delta\Phi / \Delta t$", "$= 0.0040 \div 0.20 = 0.020$ V", "100 turns: $\times\,100$", "$\varepsilon = N\,\Delta\Phi / \Delta t = 2.0$ V" (highlighted), "1 Wb/s = 1 V".

**Body:**

Faraday measured it carefully. The <b>EMF</b> (electromotive force: the voltage a source makes, the energy it gives each coulomb) in one loop equals how fast the flux through it changes, $\Delta\Phi / \Delta t$. On a graph of flux against time, that is the <b>slope</b>.

One turn: 0.0040 Wb in 0.20 s gives 0.020 V. A coil of $N$ turns is $N$ loops in series, like cells in a row, so their EMFs add: <b>$\varepsilon = N\,\Delta\Phi / \Delta t$</b> = 100 × 0.020 V = 2.0 V. Units: 1 Wb/s = 1 T m²/s = 1 V.

**Callout (concept):** The full law has a minus sign, $\varepsilon = -N\,\Delta\Phi / \Delta t$. It tells you which way the current flows. Lenz's law, next, explains it.

**Changes:** `− side-on coil` · `+ flux–time graph` · `+ Faraday's law worked out`

**Metrics:** B = 0 → 0.40 T · flux = 0 → 4.0 mWb · time = 0.20 s · emf = 2.0 V

### Step 5 · Faster and slower · explore

**Title:** Make the same change faster

**Scene:** As step 4, but the time axis runs to 1.0 s and a slider sets how long the switch-on takes. The ramp gets steeper or shallower; the top is always 4.0 mWb. A label on the ramp shows the EMF. Right: `panel` "Same change, new time": "$\Delta\Phi = 4.0$ mWb, always", "$\Delta t = 0.20$ s" (live), "$\varepsilon = 100 \times 0.0040 \div 0.20$" (live), "$= 2.0$ V" (live, highlighted).

**Body:**

The field always ends at 0.40 T, so the flux always changes by the same 4.0 mWb. Only the time changes. Halve the time, and the slope doubles, and so does the EMF.

Switch on in 0.05 s and you get 8.0 V. Take 0.80 s and you get only 0.50 V. <b>It's the speed of the change that counts</b>, not how much flux there is at the end.

**Callout (warn):** Big flux does not mean big EMF. On the flat part of the graph the flux is at its biggest, 4.0 mWb, and the EMF is zero.

**Changes:** `+ slider: switch-on time` · `~ the ramp's slope and the EMF`

**Metrics:** B = 0 → 0.40 T · flux = 0 → 4.0 mWb · time = 0.20 s (live) · emf = 2.0 V (live)

**Interaction:** `slider` "switch-on time", snaps 0.05, 0.10, 0.20, 0.40, 0.80 s (starts at 0.20). The ramp, the label, the panel and the metrics update: 8.0, 4.0, 2.0, 1.0, 0.50 V.

### Step 6 · Three ways to change Φ · insight

**Title:** Change B, the area or the angle

**Scene:** The graph goes. Left: the field box (x 40–340, y 80–400) of × marks and a square coil (x 110–270, y 160–320). A toggle picks how the flux changes. "Change B": the coil stays still; label "B: 0 → 0.40 T in 0.20 s". "Change area": the field stays at 0.40 T and the coil is half inside the box's right edge (x 260–420), with a teal arrow pointing left, "pulled in: 10 cm in 0.20 s". "Turn the coil": the coil is drawn narrower (it is turning about an upright axis), with a faint dashed copy of the face-on square, a curved arrow and "a quarter turn in 0.20 s". The label sits under the box. Right: `panel` "Three ways" (x 455, w 315): "$\Phi = BA\cos\theta$", "What changes: $B$" (or "the area $A$ inside" or "the angle $\theta$"), "$\Delta\Phi = 4.0$ mWb in 0.20 s", "$\varepsilon = 2.0$ V" (highlighted).

**Body:**

$\Phi = BA\cos\theta$ has three parts, and changing any one of them changes the flux. Grow the field. Pull the coil into the field, so more area is inside. Or turn the coil, so the angle changes.

Each change here takes the flux through 4.0 mWb in 0.20 s, so each gives 2.0 V. The generators you met earlier moved a magnet or spun a coil: those are <b>ways of changing flux</b>. Faraday's law covers them all.

**Callout (insight):** Turning the coil gives 2.0 V on average. The EMF grows as it turns and is biggest as the coil comes edge-on, where the flux changes fastest.

**Changes:** `− graph` · `+ coil in the field again` · `+ toggle: change B, change area, turn the coil`

**Metrics:** B = 0 → 0.40 T · flux = 0 → 4.0 mWb · time = 0.20 s · emf = 2.0 V

**Interaction:** `toggle`: "change B", "change area", "turn the coil" (starts at "change B"). The coil, the motion label and the panel's first line update.

### Step 7 · Switch it off · technique

**Title:** What happens when the field is switched off?

**Scene:** The coil goes; the flux–time graph returns (x 70–400, time 0–0.6 s, flux 0–5 mWb). The flux rises to 4.0 mWb in 0.20 s, stays flat, then falls to 0 between 0.45 s and 0.50 s; the fall is drawn in red, labelled "switch off: 0.050 s". Right: `panel` "Find the EMF": "$B$: 0.40 T → 0 in 0.050 s", "$\varepsilon = N\,\Delta\Phi/\Delta t = ?$". After the answer: "$\Delta\Phi = 0.40 \times 0.010 = 0.0040$ Wb", "$\varepsilon = 100 \times 0.0040 \div 0.050$", "$= 8.0$ V, the other way" (highlighted), and the fall is labelled "EMF = 8.0 V, reversed".

**Body:**

Now switch the electromagnet off. Its field falls from 0.40 T to zero in 0.050 s. The field ends at nothing, but the flux has changed by 4.0 mWb.

<b>What EMF does the coil make while the field falls?</b>

After the reveal:

<b>8.0 V</b>: four times the switch-on EMF, because the flux falls four times as fast. The needle kicks the <b>other way</b>: falling flux drives current the opposite way round.

**Changes:** `− coil` · `+ graph with a switch-off` · `~ (after you answer) 8.0 V, reversed`

**Metrics:** B = 0.40 T → 0 · flux = 4.0 mWb → 0 · time = 0.050 s · emf = ? (after the answer: 8.0 V)

**Interaction:** `input`: "EMF, in volts" (answer 8.0, tolerance 0.1). Hints: 0.08 → "That is one turn. The coil has 100 turns in series, so multiply by 100."; 2 → "That was switching on in 0.20 s. This fall takes only 0.050 s."; 0 → "The field ends at zero, but the flux changed by 4.0 mWb. It's the change that counts." Otherwise: "$\Delta\Phi = 0.40 \times 0.010 = 0.0040$ Wb. Then $\varepsilon = 100 \times 0.0040 \div 0.050$."

### Step 8 · Back to the phone · insight

**Title:** A field that never stops changing

**Scene:** The graph goes; the charging pad and phone from step 1 return on the left, with their field arrows. Right: a small `axes` (x 440–760, y 110–300), "flux in the phone's coil" up, time across, with a smooth wave (`plot`, tone result) for the flux. A muted `point` A at a peak and an accent `point` B where the wave crosses zero. Under the graph: "A: steady for an instant, EMF = 0", "B: changing fastest, biggest EMF" and "more than 100 000 swings a second" (tone result).

**Body:**

The pad's coil carries an alternating current that swings back and forth more than 100 000 times a second. So the flux through the phone's coil <b>never stops changing</b>, and the phone's coil always has an EMF.

The field is weak, but it changes very fast, so $\Delta\Phi / \Delta t$ is large. At each moment the EMF follows the slope of the flux graph: zero at the peaks, biggest where the flux passes through zero.

**Callout (insight):** A transformer works the same way: two coils on one iron core, with alternating current in one. That is how a charger brick turns 230 V mains into a few volts.

**Changes:** `− switch-off graph` · `+ the charger again` · `+ graph of the flux in the phone's coil`

**Metrics:** B = 0.40 T → 0 · flux = 4.0 mWb → 0 · time = 0.050 s · emf = 8.0 V

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The charger and phone stay on the left; the graph goes. Right: `panel` "Rules" (x 430, w 345): "$\Phi = BA\cos\theta$, in Wb", "$\varepsilon = N\,\Delta\Phi / \Delta t$", "Change $B$, $A$ or $\theta$", "Steady flux: no EMF", "Faster change: bigger EMF".

**Body:**

- Magnetic flux is the field passing through a loop: $\Phi = BA\cos\theta$, measured in webers (1 Wb = 1 T m²).
- Faraday's law: a changing flux induces an EMF, $\varepsilon = N\,\Delta\Phi / \Delta t$.
- Changing the field, the area inside the field or the angle all change the flux.
- A steady flux, however big, induces nothing.
- The faster the change, the bigger the EMF; a falling flux drives the current the other way.

**Callout (next):** Next: which way does the induced current flow? Lenz's law answers it, and explains why a magnet falls slowly down a copper pipe.

**Changes:** `− flux graph` · `+ recap card`

**Metrics:** B = 0.40 T → 0 · flux = 4.0 mWb → 0 · time = 0.050 s · emf = 8.0 V

## Recap

- Magnetic flux: $\Phi = BA\cos\theta$, in webers (1 Wb = 1 T m²).
- Faraday's law: $\varepsilon = N\,\Delta\Phi / \Delta t$ (with a minus sign for the direction).
- Change $B$, the area or the angle, and the flux changes.
- Steady flux, however big: no EMF.
- Faster change, bigger EMF; a falling flux reverses it.

## Practice

1. A loop of area 0.050 m² faces a field of 0.20 T face-on. What is the flux through it? — **Answer:** 0.010 Wb — _Why:_ $\Phi = BA = 0.20 \times 0.050 = 0.010$ Wb.
2. The same loop is turned so its normal makes 60° with the field. What is the flux now? — **Answer:** 0.0050 Wb — _Why:_ $0.010 \times \cos 60° = 0.010 \times 0.5$.
3. The flux through each turn of a 50-turn coil grows from 0 to 0.030 Wb in 0.10 s. What EMF is induced? — **Answer:** 15 V — _Why:_ $\varepsilon = 50 \times 0.030 \div 0.10 = 15$ V.
4. A coil sits still in a steady 1.2 T field. What EMF is induced in it? — **Answer:** 0 V — _Why:_ the flux is not changing, so $\Delta\Phi = 0$.
5. A 200-turn coil of area 25 cm² is face-on to a 0.60 T field. You flip it to edge-on in 0.050 s. What average EMF is induced? — **Answer:** 6.0 V — _Why:_ 25 cm² = 0.0025 m²; $\Delta\Phi = 0.60 \times 0.0025 = 0.0015$ Wb; $\varepsilon = 200 \times 0.0015 \div 0.050 = 6.0$ V.

## Visuals needed

- Charging pad and phone: `polygon` rects, flat coils as `polygon` ellipses side-on, field as teal `segment` arrows.
- Field into the screen: a faint `polygon` box of `text` "×" marks, as in `magnetic-force-on-charges` and `lenzs-law`.
- Coil face-on: thick `polygon` rect; side-on: a thick `segment` with a normal arrow and an `angle` mark; turning: a narrower `polygon` with a dashed copy.
- Meter: box, `arc` scale and `segment` needle, as in `generators`.
- Flux–time graphs: `axes` and `plot`, with `point`s marking peaks and zero crossings.

## Next up

`lenzs-law`: Faraday's law says how big the induced EMF is; Lenz's law says which way it pushes, and why it always opposes the change.
