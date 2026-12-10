---
id: resistance-and-ohms-law
module: 06-electricity-and-magnetism
title: "Resistance and Ohm's law"
summary: Slide a clip along a pencil lead and a bulb dims. Measure how hard each part pushes back against the current, and find the rule that links voltage, current and resistance.
level: beginner
minutes: 9
requires: [voltage]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Resistance and Ohm's law

## Why this matters

Wire a torch bulb to a cell through a pencil lead, with a clip you can slide along it. Slide the clip away and the bulb dims; slide it back and the bulb brightens. The cell hasn't changed, so something in the lead is holding the current back. That "holding back" is resistance, and it is how dimmers, heaters and every resistor in your phone work.

## Goals

1. Measure current at different voltages and see that, for a metal resistor, double the voltage gives double the current (ticks at step 2)
2. Define resistance $R = V \div I$ in ohms, and state Ohm's law (ticks at step 3)
3. Use $I = V \div R$ to predict a current (ticks at step 4)
4. Tell an ohmic resistor (straight-line graph) from a filament bulb (curve) (ticks at step 5)
5. Explain how length and thickness change resistance (ticks at step 6)
6. Rearrange $V = I \times R$ to find any one of the three (ticks at step 7)

## Misconceptions this lesson fixes

- **A battery always gives the same current, whatever it is joined to** → the same 6 V gives 1.5 A through 4 Ω but only 0.5 A through 12 Ω (step 4).
- **A resistor uses up current, so less comes out than goes in** → the current is the same on both sides; a bigger resistance makes the current smaller all round the loop (step 4).
- **Ohm's law ($V = IR$) works for everything** → $R = V \div I$ always defines resistance, but only some parts, like a metal wire kept at a steady temperature, give a straight line; a filament bulb's resistance rises as it heats up (step 5).
- **A thicker wire has more resistance because there is more material in the way** → a thicker wire gives more paths side by side, so its resistance is smaller (step 6).

## Metrics (HUD)

| key | label        | meaning                                            |
| --- | ------------ | -------------------------------------------------- |
| v   | Voltage V    | voltage across the part, in volts                  |
| i   | Current I    | current through the part, in amperes               |
| r   | Resistance R | volts needed for each amp: $V \div I$, in ohms (Ω) |

Checked values (python3). Resistor (steps 2–3): $R = 4\ \Omega$, $I = V \div 4$: 0, 0.25, 0.5, 0.75, 1, 1.25, 1.5 A at 0–6 V; $V \div I = 4$ for every row. Predict: $6 \div 12 = 0.5$ A (and $6 \div 4 = 1.5$ A, the wrong "same current" answer). Filament bulb model (step 5): $I = 0.25\,V^{0.6}$ A: 1 V → 0.25 A (4.0 Ω), 2 V → 0.38 A (5.3 Ω), 3 V → 0.48 A (6.2 Ω), 4 V → 0.57 A (7.0 Ω), 5 V → 0.66 A (7.6 Ω), 6 V → 0.73 A (8.2 Ω). Pencil lead model (step 6): 1 cm of one lead = 1 Ω, so $R = L \div n$ for length $L$ cm and $n$ leads side by side: 2 cm → 2 Ω, 6 cm → 6 Ω, 12 cm → 12 Ω (one lead); 12 cm with 2 leads → 6 Ω, with 3 leads → 4 Ω; 2 cm with 3 leads → 0.67 Ω. Technique: $3 \div 0.25 = 12\ \Omega$; $230 \div 23 = 10$ A. Practice: $12 \div 2 = 6\ \Omega$; $0.5 \times 10 = 5$ V; $9 \div 18 = 0.5$ A; $3 \times 6 = 18\ \Omega$, $6 \div 2 = 3\ \Omega$; $230 \div 1000 = 0.23$ A, $0.23 \div 0.05 = 4.6$.

## Storyboard

### Step 1 · Pencil dimmer · problem

**Title:** Why does sliding the clip dim the bulb?

**Scene:** A circuit (`segment` wires, x 110–520, y 130–350): a cell on the bottom wire ("cell: 3 V"), a bulb on the top wire (`circle` with a cross; amber glow, faint here). On the right a pencil lead (`rect`, dark, x 520–760, y 234–246), with "pencil lead" written under the circuit at the right. The top wire comes down to the lead's left end; the bottom wire comes up to a clip (a short `segment` bar, tone `accent`) across the lead, 10 cm along (20 units per cm). Above the lead a dimension line: "10 cm". At the top: "Why does sliding the clip dim the bulb?" (tone `unknown`).

**Body:**

Here a torch bulb is joined to a 3 V cell through a <b>pencil lead</b>, the grey graphite inside a pencil. A clip touches the lead, and the current has to flow through the lead as far as the clip.

Slide the clip far along and the bulb glows dimly. Slide it close and the bulb is bright. The cell is the same, so what is the lead doing to the current?

**Callout (concept):** Graphite conducts electricity, but much less well than the copper in the wires.

**Changes:** `+ cell, bulb and pencil lead with a clip` · `+ the question`

**Metrics:** v = 3 V (cell) · i = ? · r = ?

### Step 2 · Turn up the volts · explore

**Title:** Double the voltage, double the current

**Scene:** The pencil circuit goes. On the left a test circuit (x 60–360, y 150–340): a variable supply on the bottom wire ("supply: 3 V"), a resistor (`rect` 70 × 24) on the top wire labelled "resistor", an ammeter (`circle` "A") on the right wire with its reading beside it, and a voltmeter (`circle` "V") above the resistor, its leads on either side of it, with its reading. On the right a graph (`axes`, x 480–750, y 90–350): voltage 0–6 V across, current 0–1.5 A up. One `point` for each voltage from 0 V up to the slider's value.

**Body:**

To find out, test one part at a time. This <b>resistor</b> is a coil of metal wire made to hold back current. A voltmeter across it shows the voltage; an ammeter in the loop shows the current. Turn up the supply.

At 3 V the current is 0.75 A. At 6 V it is 1.5 A. <b>Double the voltage, double the current</b>: the points lie on a straight line through 0.

**Callout (concept):** Electrons drifting through a metal keep bumping into its vibrating atoms. Those bumps hold the current back, and turn some of the energy into heat.

**Changes:** `− pencil circuit` · `+ resistor with an ammeter and a voltmeter` · `+ current–voltage graph` · `+ supply slider`

**Metrics:** v = 3 V · i = 0.75 A · r = ? (live: 0 V → 0 A, 1 V → 0.25 A, 6 V → 1.5 A)

**Interaction:** `slider`: supply voltage, 0–6 V in steps of 1 V (starts at 3 V). The meter readings, the supply label, the points on the graph and the metrics update live.

### Step 3 · Volts per amp · derive

**Title:** Resistance = voltage ÷ current

**Scene:** The test circuit goes. The graph stays, now with all seven points and a straight line through them (`plot`, tone `accent`). On the left a `table` "V | I | V ÷ I": "2 V | 0.5 A | 4", "4 V | 1 A | 4", "6 V | 1.5 A | 4". Under it a `panel`: "$R = V \div I$", "$= 6\ \text{V} \div 1.5\ \text{A} = 4\ \Omega$" (highlighted).

**Body:**

Divide each voltage by its current: $2 \div 0.5$, $4 \div 1$ and $6 \div 1.5$ all give 4. This resistor needs <b>4 volts for every amp</b>. That number is its <b>resistance</b>: $R = V \div I$. Its unit is the <b>ohm</b> (Ω): 1 Ω means 1 volt for each amp.

When the current is proportional to the voltage, as here, we say the part obeys <b>Ohm's law</b>. Then $R$ stays the same, and $V = I \times R$.

**Callout (concept):** Ohm's law: for a metal wire kept at a steady temperature, the current is proportional to the voltage across it. Its current–voltage graph is a straight line through 0.

**Changes:** `− the test circuit` · `+ all seven points and the line` · `+ table: V ÷ I is always 4` · `+ $R = V \div I$`

**Metrics:** v = 6 V · i = 1.5 A · r = 4 Ω

### Step 4 · A bigger resistance · predict

**Title:** Same supply, three times the resistance

**Scene:** The table and graph go. The test circuit returns with the supply at 6 V and the resistor labelled "12 Ω" (it was 4 Ω). The voltmeter reads 6 V; the ammeter reads "?" (tone `unknown`). On the right: "with 4 Ω: 1.5 A" and "with 12 Ω: ?". After the reveal the ammeter reads "0.5 A" (tone `result`), and a `panel` shows "$I = V \div R$", "$= 6\ \text{V} \div 12\ \Omega = 0.5$ A".

**Body:**

Keep the supply at 6 V but swap in a <b>12 Ω</b> resistor, three times the resistance. With 4 Ω the current was 1.5 A. What does the ammeter read now?

After the reveal:

<b>0.5 A</b>. Rearrange $R = V \div I$ to get $I = V \div R = 6 \div 12 = 0.5$ A. Three times the resistance, one third of the current, and the same current all round the loop. The supply sets the voltage; the resistance decides the current.

**Changes:** `~ the resistor is now 12 Ω` · `~ (after you answer) the ammeter shows its reading`

**Metrics:** v = 6 V · i = ? · r = 12 Ω (after the reveal: i = 0.5 A)

**Interaction:** `predict`: "With 12 Ω, the ammeter reads…" Choices: (a) "1.5 A: a 6 V supply always gives the same current" (b) "0.5 A" ✔ (c) "1.5 A going in, less coming out of the resistor". Hint for (a): "The supply gives each coulomb the same energy, but a bigger resistance holds the flow back. Try $I = V \div R$." Hint for (c): "Current is never used up: the ammeter reads the same on both sides. A bigger resistance makes the current smaller everywhere in the loop."

### Step 5 · Bulbs bend the line · explore

**Title:** Not everything obeys Ohm's law

**Scene:** The circuit goes. The graph returns (voltage 0–6 V, current 0–1.5 A). On the left, the part being tested, drawn large, with its name and two readouts. A `toggle` picks the part:

- **Resistor:** a resistor (`rect`); seven points on a straight line (tone `accent`); "at 1 V: $R = 4\ \Omega$", "at 6 V: $R = 4\ \Omega$"; "stays cool: R stays the same".
- **Filament bulb:** a bulb symbol with a glow; seven points on a curve that bends over (tone `error`), with the resistor's line faint behind it; "at 1 V: $R = 4\ \Omega$", "at 6 V: $R = 8.2\ \Omega$"; "gets hot: R rises".

**Body:**

Now test a <b>filament bulb</b>, the old kind with a thin glowing wire. At low voltage it behaves like the resistor. But as the voltage rises, the filament gets white-hot, its atoms vibrate harder, and the electrons bump into them more. Its <b>resistance rises</b>, from 4 Ω at 1 V to 8.2 Ω at 6 V, so the graph bends over.

**Callout (warn):** $R = V \div I$ works for every part at every moment: it is what resistance means. But Ohm's law, a straight line with $R$ fixed, is only true for some parts, like a metal wire kept at a steady temperature. A filament bulb does not obey it.

**Changes:** `− the test circuit` · `+ the graph again` · `+ switch: resistor or filament bulb`

**Metrics:** v = 6 V · i = 1.5 A · r = 4 Ω (filament bulb: i = 0.73 A · r = 8.2 Ω)

**Interaction:** `toggle`: "Resistor", "Filament bulb". The part, the points, the readouts and the metrics update.

### Step 6 · Longer and thicker · insight

**Title:** Longer means more resistance; thicker means less

**Scene:** The graph goes. The pencil circuit from step 1 returns, with a cell ("cell: 3 V") and the bulb. Its lead can now be 1, 2 or 3 leads side by side (`rect`s at y 240, 262 and 284, joined at the left end by a wire), and the clip is a short bar (`segment`, tone `accent`) across all of them. The dimension line shows the length; the readout under it says "pencil lead: 12 Ω". The bulb's glow (`alpha`) is brighter when the lead's resistance is smaller. Two sliders: length and number of leads.

**Body:**

Slide the clip. The current must travel through more lead, and every centimetre adds more atoms to bump into: <b>twice the length, twice the resistance</b>. The bulb gets less current and dims. That is the pencil dimmer from the start.

Now lay leads side by side. The electrons get extra paths, like extra lanes on a road: a lead with twice the cross-section has <b>half the resistance</b>. The material matters too: copper hardly resists at all, graphite much more.

**Callout (tip):** In this model, 1 cm of one lead has a resistance of 1 Ω. A variable resistor, or rheostat, works the same way: turning its knob changes the length of resistance wire the current goes through.

**Changes:** `− the graph` · `+ the pencil circuit` · `+ length and number-of-leads sliders`

**Metrics:** v = 3 V (cell) · i = — · r = 12 Ω (live: $R = L \div n$, e.g. 6 cm, 1 lead → 6 Ω; 12 cm, 3 leads → 4 Ω; 2 cm, 3 leads → 0.67 Ω)

**Interaction:** `slider`: length $L$, 2–12 cm in steps of 2 cm (starts at 12 cm); leads side by side $n$, 1–3 (starts at 1). The clip, the dimension line, the readout, the glow and the metrics update live.

### Step 7 · Three in one · technique

**Title:** V = I × R, three ways round

**Scene:** The pencil circuit goes. On the left a formula triangle (`polygon`): V at the top, I and R at the bottom with "×" between them, a line across the middle. On the right a `panel`: "$V = I \times R$", "$I = V \div R$", "$R = V \div I$", "bulb: $3\ \text{V} \div 0.25\ \text{A} = 12\ \Omega$", "kettle: $230\ \text{V} \div 23\ \Omega = 10$ A".

**Body:**

One rule, three ways round. Cover the one you want in the triangle: cover V and you see I × R; cover I and you see V over R; cover R and you see V over I.

A torch bulb takes 0.25 A from 3 V, so its resistance is $3 \div 0.25 = 12\ \Omega$. A kettle's heating element of 23 Ω on the 230 V mains takes $I = 230 \div 23 = 10$ A.

**Callout (tip):** Use volts, amps and ohms. Change 250 mA (milliamps) to 0.25 A before you divide.

**Changes:** `− the pencil circuit` · `+ formula triangle` · `+ two worked examples`

**Metrics:** v = I × R · i = V ÷ R · r = V ÷ I

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The triangle goes. The graph with the resistor's straight line (tone `accent`, "resistor") and the bulb's curve (tone `error`, "filament bulb"). On the left a `panel`: "$R = V \div I$", "1 Ω = 1 V per A", "$V = I \times R$", "longer: more R", "thicker: less R".

**Body:**

- <b>Resistance</b> is how much a part holds back the current: $R = V \div I$, in ohms. 1 Ω needs 1 V for each amp.
- <b>Ohm's law:</b> for a metal wire at a steady temperature, current is proportional to voltage. Its graph is a straight line through 0.
- $V = I \times R$, $I = V \div R$, $R = V \div I$. The supply sets the voltage; the resistance decides the current.
- A filament bulb's resistance rises as it heats up, so its graph curves.
- Longer wire: more resistance. Thicker wire: less.

**Callout (next):** Next: join two bulbs or resistors in a row, or side by side. What happens to the current and the voltage then?

**Changes:** `− the triangle` · `+ both graphs` · `+ the rules`

**Metrics:** v = I × R · i = V ÷ R · r = V ÷ I

## Recap

- Resistance $R = V \div I$, measured in ohms (Ω).
- Ohm's law: for a metal conductor at constant temperature, $I \propto V$; the I–V graph is a straight line through the origin.
- $V = IR$ can be rearranged to $I = V \div R$ and $R = V \div I$.
- A filament bulb is non-ohmic: its resistance rises as it gets hotter.
- Resistance rises with length and falls with cross-section area; it also depends on the material.

## Practice

1. A resistor has 12 V across it and 2 A through it. What is its resistance? — **Answer:** 6 Ω — _Why:_ $R = V \div I = 12 \div 2 = 6\ \Omega$.
2. A current of 0.5 A flows through a 10 Ω resistor. What is the voltage across it? — **Answer:** 5 V — _Why:_ $V = I \times R = 0.5 \times 10 = 5$ V.
3. A 9 V battery is joined to an 18 Ω resistor. What current flows? — **Answer:** 0.5 A — _Why:_ $I = V \div R = 9 \div 18 = 0.5$ A.
4. A 1 m piece of wire has a resistance of 6 Ω. What is the resistance of 3 m of the same wire? And of 1 m of a wire with twice the cross-section? — **Answer:** 18 Ω and 3 Ω — _Why:_ three times the length gives three times the resistance, $3 \times 6 = 18\ \Omega$; twice the cross-section halves it, $6 \div 2 = 3\ \Omega$.
5. With wet hands, the resistance of a person's body from one hand to the other can be as low as about 1000 Ω. What current would 230 V push through it? How does that compare with 0.05 A, enough to stop a heart? — **Answer:** 0.23 A, more than 4 times as much — _Why:_ $I = V \div R = 230 \div 1000 = 0.23$ A, and $0.23 \div 0.05 = 4.6$.

## Visuals needed

- `circuit` (planned for `physics-2d`): cell or variable supply, resistor (`rect`), bulb, ammeter and voltmeter with leads. Until the kit exists: `segment` wires broken around each part, as in `current` and `voltage`.
- Pencil-lead dimmer: dark `rect` leads (1–3 side by side), a clip (`counter` or a `segment` bar) that slides, a dimension `segment`, and a bulb glow whose `alpha` follows the lead's resistance.
- Current–voltage graph: `axes`, `point`s, and `plot` lines for the resistor (straight) and filament bulb (curve, $I = 0.25\,V^{0.6}$).
- Formula triangle: `polygon` with `text` letters.

## Next up

`series-and-parallel`: with resistance and $V = IR$ in hand, see what happens to current and voltage when parts are joined in a row or side by side.
