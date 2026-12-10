---
id: transformers-and-mains
module: 06-electricity-and-magnetism
title: Transformers and the mains supply
summary: The grey box on the pole in your street takes in 11,000 V and sends 230 V to your home, with no moving parts. Find out how, and why power lines run at 400,000 V.
level: beginner
minutes: 10
requires: [generators, electrical-power]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Transformers and the mains supply

## Why this matters

Look up at the electric pole near your home and you may see a grey box humming quietly. It is a transformer. Wires bring it 11,000 V; it sends 230 V into your house. Nothing in it turns or slides. This lesson shows how it changes the voltage, why it only works with AC, and why the country's power lines carry hundreds of thousands of volts.

## Goals

1. Explain that a transformer only works when the current in its primary coil keeps changing, so it needs AC (ticks at step 3)
2. Use $V_s / V_p = N_s / N_p$ to find the output voltage (ticks at step 6)
3. Explain why electricity is sent at high voltage: less current, much less heat lost (ticks at step 7)
4. Describe the mains supply: 230 V AC at 50 Hz, with live, neutral and earth wires (ticks at step 8)

## Misconceptions this lesson fixes

- **A transformer works on a battery too** → a steady current makes a steady field, and a steady field makes no voltage (steps 2 and 3).
- **Current flows through the iron from one coil to the other** → the coils are not joined; only the changing magnetic field links them (step 2).
- **A step-up transformer gives you more energy for free** → the voltage goes up but the current goes down; power out is never more than power in (step 7).
- **High-voltage lines carry more power because the voltage is higher** → the same power is sent; higher voltage only means less current and less heat wasted (step 7).
- **The mains is a steady 230 V** → it swings between about +325 V and −325 V, 50 times a second; 230 V is its effective value (step 8).

## Metrics (HUD)

| key   | label            | meaning                                       |
| ----- | ---------------- | --------------------------------------------- |
| vin   | Voltage in       | the voltage fed to the primary coil           |
| vout  | Voltage out      | the voltage from the secondary coil           |
| turns | Turns (in : out) | turns on the primary : turns on the secondary |
| loss  | Heat lost        | power wasted as heat in the power lines       |

Checked values (python3): demo transformer $N_p = 460$ turns, $V_p = 230$ V, so $230 \div 460 = 0.5$ V per turn; $N_s$ = 24, 120, 230, 460, 920 → $V_s$ = 12, 60, 115, 230, 460 V (drawn loops 1, 2, 4, 8, 16 against 8 on the primary). Street: $11\,000 \div 230 = 47.8$, about 48 : 1. Adapter: $230 \times 60 \div 1150 = 12.0$ V ($230 \div 1150 = 0.2$ V per turn; the upside-down ratio gives $230 \times 1150 \div 60 = 4408$ V). Power lines: 11 MW sent, lines 2 Ω in all: $I = 11\,000\,000 \div V$; heat $= I^2 \times 2$: 11 kV → 1000 A, 2 000 000 W (2000 kW, 18 %); 33 kV → 333 A, 222 222 W (222 kW, 2.0 %); 132 kV → 83.3 A, 13 889 W (13.9 kW, 0.13 %); 400 kV → 27.5 A, 1512 W (1.5 kW, 0.014 %). Turns ratios 1 : 1, 1 : 3, 1 : 12, 11 : 400 (about 1 : 36). Mains peak $230 \times \sqrt2 = 325.3$ V ≈ 325 V; 50 Hz → one cycle 20 ms. Practice: $230 \times 400 \div 100 = 920$ V; $2000 \times 11.5 \div 230 = 100$ turns; $60 \div 12 = 5$ A, $60 \div 230 = 0.26$ A.

## Storyboard

### Step 1 · The box on the pole · problem

**Title:** How does a box with no moving parts change the voltage?

**Scene:** Left: an electric pole (`polygon` rect, x 190–206, y 70–420) with a crossarm at the top. Overhead wires (open `polygon`s) come in from both sides, labelled "11,000 V". A grey transformer box (`polygon` rect, x 210–290, y 170–280) hangs on the pole, joined to the crossarm by a lead, labelled "transformer", and "hums, but nothing moves" under it. A wire runs from the box to a house (`polygon`, x 540–700, y 240–410), labelled "230 V" above the wire and "your home" inside the house. At the top: "11,000 V in, 230 V out, nothing moving. How?" (tone `unknown`).

**Body:**

On many electric poles in Indian towns there is a grey box. Wires bring it electricity at <b>11,000 V</b>. It sends <b>230 V</b> into your home.

It hums a little, but nothing inside it turns. A generator needs movement to make a voltage. How can a box that doesn't move change one?

**Callout (concept):** 230 V is the voltage on every appliance label in India: the mains supply. 11,000 V would be deadly in a house.

**Changes:** `+ electric pole with a transformer` · `+ wires to a house` · `+ the question`

**Metrics:** vin = 11,000 V · vout = 230 V · turns = ? · loss = ?

### Step 2 · Two coils, one core · predict

**Title:** Two coils on an iron ring

**Scene:** The pole goes. An iron core: a square ring of four grey bars (x 250–550, y 90–350), labelled "iron core" above. The primary coil (eight copper `polygon` ellipses) wraps the left side, labelled "primary coil" below; the secondary coil (four loops) wraps the right side, labelled "secondary coil". On the left, the primary is wired to a battery (a cell symbol: long and short `segment` plates), labelled "battery: steady DC". On the right, the secondary is wired to a lamp (`circle` with a cross filament) at (700, 220), labelled "lamp: ?". A dashed blue loop inside the core shows the magnetic field, labelled "steady field". After the reveal the lamp label says "lamp: dark".

**Body:**

A <b>transformer</b> is two coils of wire wound on one iron ring. The coils don't touch: no wire joins them.

A battery drives a <b>steady</b> current through the first coil, the <b>primary</b>. It turns the iron into a strong electromagnet. The field passes right through the second coil, the <b>secondary</b>. Does the lamp light?

After the reveal:

<b>No.</b> The lamp stays dark. The field through the secondary is strong, but it isn't changing, and as you saw with the generator, only a <b>changing</b> field makes a voltage.

**Callout (warn):** No current flows through the iron from one coil to the other. The only link between the coils is the magnetic field, and it only makes a voltage while it changes.

**Changes:** `− pole` · `+ iron core with two coils` · `+ battery and lamp` · `~ (after you answer) the lamp stays dark`

**Metrics:** vin = 6 V DC · vout = ? · turns = 460 : 230 · loss = — (after the reveal: vout = 0 V)

**Interaction:** `predict`: "With a steady current in the primary, the lamp…" Choices: (a) "glows steadily: the field passes through both coils" (b) "stays dark" ✔ (c) "glows, because current flows through the iron to the other coil". Hint for (a): "Remember the magnet held still in a coil. A field passing through is not enough." Hint for (c): "Iron isn't a path for this current: the coils are wrapped in insulation and never touch. Only the field links them."

### Step 3 · Make it change · explore

**Title:** Only a changing field works

**Scene:** As step 2. A `toggle` with three cases:

- **Steady DC:** battery, "steady field", lamp dark: "lamp: dark".
- **Switch on or off:** the battery with an open/closing switch drawn as an angled `segment`, the field loop labelled "field growing or dying", lamp lit (filled, tone `accent`): "lamp: one flash".
- **AC supply:** the battery becomes an AC source (`circle` with "~"), labelled "AC supply: 230 V", field loop labelled "field keeps changing", lamp lit: "lamp: glows".

**Body:**

Try each one. With steady DC the lamp stays dark. At the moment you <b>switch on or off</b>, the field grows or dies away, and the lamp gives one quick flash.

Now feed the primary with <b>AC</b>. Its current reverses 100 times a second, so the field in the iron keeps changing, and the lamp <b>glows</b> all the time.

**Callout (insight):** That is why the mains is AC. A transformer is a generator with no moving parts: instead of moving a magnet, the changing current changes the field.

**Changes:** `+ switch: steady DC, switch on or off, AC supply` · `~ the lamp lights`

**Metrics:** vin = 6 V DC · vout = 0 V · turns = 460 : 230 · loss = — (switch on or off: 6 V DC, switched · a flash; AC: 230 V AC · 115 V AC)

**Interaction:** `toggle`: "Steady DC", "Switch on or off", "AC supply". The source, the field label, the lamp and the metrics update.

### Step 4 · Count the turns · explore

**Title:** More turns, more volts

**Scene:** AC supply on the left ("AC supply: 230 V"), the primary has eight loops labelled "460 turns". The lamp is replaced by a voltmeter (`circle` with "V") on the right, its reading under it ("115 V"). The secondary shows one loop for every 57.5 turns (at least one), labelled with its turns. At the top: "step-down: 230 V → 115 V" (or "step-up", or "same voltage"). A slider sets the secondary turns: 24, 120, 230, 460 or 920.

**Body:**

Change the number of turns on the secondary. With 230 turns, half as many as the primary, you get <b>half</b> the voltage: 115 V. That is a <b>step-down</b> transformer.

With 920 turns, twice as many as the primary, you get <b>twice</b> the voltage: 460 V. That is a <b>step-up</b> transformer. With 24 turns you get 12 V.

**Callout (tip):** Equal turns give the same voltage out as in. Only the ratio of the turns matters.

**Changes:** `− toggle` · `+ voltmeter instead of the lamp` · `+ turns slider`

**Metrics:** vin = 230 V · vout = 115 V · turns = 460 : 230 · loss = — (live: 24 → 12 V, 120 → 60 V, 460 → 230 V, 920 → 460 V)

**Interaction:** `slider`: secondary turns, stops at 24, 120, 230, 460, 920 (starts at 230). The coil, the label, the reading, the heading and the metrics update live.

### Step 5 · Volts per turn · derive

**Title:** Why the turns ratio sets the voltage

**Scene:** The transformer moves left (core x 100–400, no source or meter), labelled "230 V in", "460 turns", "230 turns" and "115 V out". On the right a `panel` "Volts per turn": "Each turn: $230 \div 460 = 0.5$ V", "Secondary: $230 \times 0.5 = 115$ V", "$\dfrac{V_s}{V_p} = \dfrac{N_s}{N_p}$" (highlighted), "Street: $11\,000 : 230 \approx 48 : 1$".

**Body:**

The same changing field passes through <b>every turn</b> of both coils, so every turn gets the same voltage. On the primary, 460 turns share the 230 V: <b>0.5 V per turn</b>.

The secondary's 230 turns each give 0.5 V too, and they add up: $230 \times 0.5 = 115$ V. Write it as a rule: <b>$V_s / V_p = N_s / N_p$</b>, where $V$ is voltage, $N$ is the number of turns, $p$ is primary and $s$ is secondary.

The box on the pole has about 48 times as many turns on its primary as on its secondary: $11\,000 \div 48 \approx 230$ V.

**Callout (concept):** Voltage out ÷ voltage in = turns out ÷ turns in. Twice the turns, twice the voltage: direct proportion.

**Changes:** `− slider and voltmeter` · `~ the transformer moves left` · `+ volts-per-turn working`

**Metrics:** vin = 230 V · vout = 115 V · turns = 460 : 230 · loss = —

### Step 6 · Your turn · technique

**Title:** A 12 V adapter

**Scene:** As step 5, but the labels change: "230 V in", "1150 turns", "60 turns", "? V out". The `panel` "Find $V_s$": "$V_s = V_p \times \dfrac{N_s}{N_p}$", "$V_s = ?$". After the answer: "$V_s = 230 \times \dfrac{60}{1150}$" and "$V_s = 12$ V" (highlighted), and the label becomes "12 V out".

**Body:**

An old-style adapter for an LED strip has a transformer with 1150 turns on its primary and 60 turns on its secondary. It plugs into the 230 V mains. What voltage does it give?

After the reveal:

$V_s = 230 \times \dfrac{60}{1150} = 12$ V. Check with volts per turn: $230 \div 1150 = 0.2$ V per turn, and $60 \times 0.2 = 12$ V.

**Changes:** `~ new turns: 1150 and 60` · `~ (after you answer) the working fills in`

**Metrics:** vin = 230 V · vout = ? (after the answer: 12 V) · turns = 1150 : 60 · loss = —

**Interaction:** `input`: "Output voltage, in volts". Answer 12, tolerance 0.1. Hint for 4408: "Upside down: fewer turns on the secondary means fewer volts. Multiply by 60 and divide by 1150." Hint for 0.2: "That is the voltage of one turn. The secondary has 60 turns." Any other answer: "Multiply 230 V by the turns ratio, 60 ÷ 1150."

### Step 7 · Why 400,000 V? · explore

**Title:** High voltage, low current, little waste

**Scene:** The transformer goes. Left: a power station (`polygon` rect, x 30–150, y 150–260) labelled "power station" and "11 MW at 11,000 V". A small step-up transformer (two overlapping `circle`s) at (190, 205). Two power lines (`segment`s, y 190 and 220) to a step-down transformer at (610, 205) and a town (`polygon` rect, x 650–770). Over the lines a thick red glow (`segment`, tone `error`) whose opacity grows with the heat lost; above them "power lines: 2 Ω". Below, a `panel` (x 150–650): the current $I = P \div V$, the heat $I^2 R$, and the share of the power lost. A slider sets the line voltage: 11, 33, 132 or 400 kV (kilovolts: thousands of volts).

**Body:**

A power station sends 11 MW (megawatts: millions of watts) to a town. Power is voltage × current, $P = VI$, so the same power can go as a big current at low voltage or a small current at high voltage.

The wires waste power as heat: $I^2R$. At 11,000 V the current is 1000 A and the lines lose <b>2000 kW</b>, nearly a fifth of everything sent. Step it up to 33,000 V: a third of the current, but a <b>ninth</b> of the heat. At 400,000 V almost nothing is lost.

**Callout (warn):** A step-up transformer gives no extra energy. Three times the voltage means a third of the current: the power stays the same (a little less, in a real transformer). India's national grid uses lines at 400,000 V and even 765,000 V for this reason.

**Changes:** `− transformer and panel` · `+ power station, lines and town` · `+ line-voltage slider`

**Metrics:** vin = 11,000 V · vout = 33,000 V · turns = 1 : 3 · loss = 222 kW (live: 11 kV → 1 : 1, 2000 kW; 132 kV → 1 : 12, 13.9 kW; 400 kV → about 1 : 36, 1.5 kW)

**Interaction:** `slider`: line voltage, stops at 11, 33, 132, 400 kV (starts at 33). The glow, the panel and the metrics update live.

### Step 8 · At your socket · insight

**Title:** The mains: 230 V AC at 50 Hz

**Scene:** Left: a graph (`axes`, time 0–40 ms in steps of 10, voltage −400 to 400 V in steps of 200) of the mains voltage, $325\sin(2\pi t / 20\ \text{ms})$: two cycles. Dashed lines at +325 V and −325 V, labelled "+325 V" and "−325 V". Right: the end of a cable with three coloured wires (`segment`s): "live (brown or red)", "neutral (blue or black)", "earth (green)", each with a short note: "swings ±325 V", "stays near 0 V", "safety: to the ground".

**Body:**

The supply at your socket is <b>AC at 50 Hz</b>. The live wire's voltage swings from about +325 V to −325 V and back, 50 times a second. The <b>230 V</b> on labels is its effective value: the steady voltage that would heat a geyser by the same amount.

The <b>live</b> wire carries this changing voltage. The <b>neutral</b> wire stays close to 0 V and completes the circuit. The <b>earth</b> wire connects the metal case of an appliance to the ground, so a fault can't leave the case live.

**Callout (tip):** New Indian wiring uses brown for live, blue for neutral and green (or green and yellow) for earth. Older homes use red, black and green. Never open a socket: 230 V can kill.

**Changes:** `− power lines` · `+ graph of the mains voltage` · `+ live, neutral and earth wires`

**Metrics:** vin = 230 V AC, 50 Hz · vout = peaks of ±325 V · turns = — · loss = —

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** A chain of four boxes: "power station: 11,000 V" → (arrow "step up") → "grid lines: 400,000 V" → (arrow down, "step down") → "street lines: 11,000 V" → (arrow "pole transformer") → "your home: 230 V". Under them: "AC all the way, 50 Hz".

**Body:**

- A transformer is two coils on an iron core. A <b>changing</b> current in the primary makes a changing field, which makes a voltage in the secondary.
- It needs <b>AC</b>: steady DC makes no output.
- <b>$V_s / V_p = N_s / N_p$</b>: more turns on the secondary steps the voltage up, fewer steps it down.
- Power is sent at high voltage, so the current is small and the heat lost, $I^2R$, is tiny. The power itself stays the same.
- Indian mains: <b>230 V AC, 50 Hz</b>, with live, neutral and earth wires.

**Callout (next):** That completes electricity and magnetism. Next, the course turns to vectors and motion in two dimensions.

**Changes:** `− graph and wires` · `+ the journey from power station to home`

**Metrics:** vin = 11,000 V · vout = 230 V · turns = about 48 : 1 · loss = small, at high voltage

## Recap

- A changing current in the primary coil → a changing magnetic field in the iron core → a voltage in the secondary coil.
- Transformers work only with AC (or a changing current); steady DC gives nothing.
- $V_s / V_p = N_s / N_p$; step-up has more secondary turns, step-down fewer.
- An ideal transformer wastes no power: if the voltage goes up, the current goes down.
- High-voltage transmission means less current, and the heat lost ($I^2R$) falls with the square of the current.
- Mains in India: 230 V AC, 50 Hz (peaks about ±325 V); live, neutral and earth.

## Practice

1. A transformer has 100 turns on its primary and 400 on its secondary. It is fed with 230 V AC. What is the output voltage? Is it step-up or step-down? — **Answer:** 920 V, step-up — _Why:_ $V_s = 230 \times 400 \div 100 = 920$ V; more turns on the secondary.
2. A transformer steps 230 V down to 11.5 V. Its primary has 2000 turns. How many turns does the secondary have? — **Answer:** 100 — _Why:_ $230 \div 2000 = 0.115$ V per turn; $11.5 \div 0.115 = 100$ turns.
3. Why doesn't a transformer work with a car battery? — **Answer:** a battery gives a steady current, so the field in the core doesn't change and no voltage is made in the secondary — _Why:_ only a changing field makes a voltage.
4. The voltage on a power line is raised 10 times while the same power is sent. What happens to the current, and to the heat lost in the line? — **Answer:** the current falls to a tenth; the heat lost falls to a hundredth — _Why:_ $I = P \div V$, and heat $= I^2R$, so $(1/10)^2 = 1/100$.
5. An ideal transformer steps 230 V down to 12 V for a 60 W lamp. Find the current in the lamp and the current taken from the mains. — **Answer:** 5 A in the lamp, about 0.26 A from the mains — _Why:_ $I = P \div V$: $60 \div 12 = 5$ A; power in = power out, so $60 \div 230 \approx 0.26$ A.

## Visuals needed

- `transformer` (new, for kit `physics-2d`): a square iron core with a primary and a secondary coil (set number of drawn loops), and a dashed field loop in the core. Until the kit exists: four `polygon` rect bars, copper `polygon` ellipses, a dashed `polygon` loop.
- Circuit symbols: cell (two `segment` plates), switch (angled `segment`), AC source (`circle` with "~"), lamp (`circle` with a cross filament), voltmeter (`circle` with "V"); wires as open `polygon`s.
- Electric pole, transformer box and house: `polygon` rects and a pentagon, wires as open `polygon`s.
- Power station, step-up/step-down symbols (two overlapping `circle`s), power lines (`segment`s) with a red glow `segment` whose opacity shows the heat lost; `panel` for the working.
- Mains graph: `axes`, `plot`, dashed `segment`s at ±325 V. Cable wires: coloured `segment`s with `text`.
- Recap chain: `polygon` rect boxes, `text` and arrowed `segment`s.

## Next up

`vectors-in-physics`: the next module leaves circuits behind and adds direction to motion: arrows that point anywhere on a page, not only along a line.
