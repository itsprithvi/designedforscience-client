---
id: batteries-and-fuel-cells
module: 13-ionic-and-electrochemistry
title: Batteries and fuel cells
summary: An AA cell gives 1.5 V, a phone battery 3.7 V and a car battery 12 V. Electrode potentials explain each one, why some recharge, and how a fuel cell runs on hydrogen.
level: intermediate
minutes: 10
requires: [electrode-potentials]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Batteries and fuel cells

## Why this matters

A torch cell, a phone battery and a car battery all store chemical energy, yet they give different voltages, and only some can be recharged. Electrode potentials explain all of it. The same ideas power hydrogen buses and the fuel cell inside a roadside breath tester.

## Goals

1. Describe a dry cell as a primary cell (ticks at step 2)
2. Explain that voltage depends on the reactions, not the size (ticks at step 3)
3. Work out the voltage of a lead–acid cell and explain recharging (ticks at step 5)
4. Explain how a hydrogen fuel cell works and find its $E^\circ_{cell}$ (ticks at step 7)

## Misconceptions this lesson fixes

- **A bigger battery gives more volts** → a D cell and an AA cell both give 1.5 V (step 3).
- **Any battery can be recharged** → only cells whose reaction can be cleanly reversed (step 5).
- **A lithium-ion battery contains lithium metal** → it holds lithium ions that shuttle between graphite and a metal oxide (step 6).
- **A fuel cell makes energy from nothing** → the hydrogen must be made first (step 7).

## Metrics (HUD)

| key      | label        | meaning                         |
| -------- | ------------ | ------------------------------- |
| v        | Voltage      | the cell's voltage              |
| kind     | Type         | primary, secondary or fuel cell |
| recharge | Rechargeable | whether it can be recharged     |

Checks: lead–acid $E^\circ$ values (V): $\ce{PbSO4/Pb}$ −0.36, $\ce{PbO2/PbSO4}$ +1.69; $E^\circ_{cell} = 1.69 - (-0.36) = 2.05$ V; $6 \times 2.05 = 12.3 \approx 12$ V. $\ce{Pb + SO4^2- -> PbSO4 + 2e-}$ (charge $-2 = 0 - 2$); $\ce{PbO2 + 4H+ + SO4^2- + 2e- -> PbSO4 + 2H2O}$ (Pb 1, S 1, O 6 = 6, H 4 = 4; charge $4 - 2 - 2 = 0$); overall $\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$ (Pb 2, S 2, O 10, H 4). Fuel cell: $\ce{2H2 -> 4H+ + 4e-}$ (0 = +4 − 4); $\ce{O2 + 4H+ + 4e- -> 2H2O}$ (O 2, H 4; charge 0); overall $\ce{2H2 + O2 -> 2H2O}$; $E^\circ_{cell} = 1.23 - 0.00 = 1.23$ V. Lithium $E^\circ = -3.04$ V (as in electrode-potentials). Practice: $4 \times 1.5 = 6.0$ V; $4 \times 1.10 = 4.4$ V; $2.0 \times 3600 = 7200$ C, $\div 96{,}500 = 0.0746$ mol e⁻, $\div 2 = 0.0373$ mol $\ce{H2}$, $\times 2.0$ g/mol $= 0.0746 \approx 0.075$ g.

## Storyboard

### Step 1 · Three batteries · problem

**Title:** Why 1.5 V, 3.7 V and 12 V?

**Scene:** Three batteries built from `rect`s, side by side: an AA cell (tone `teal`, with a nub) "1.5 V", a flat phone battery (tone `blue`) "3.7 V" and a car battery (tone `muted`, two terminals) "12 V", labelled "AA cell", "phone battery", "car battery". Top: "Why these voltages? Why do two recharge?" (tone `unknown`).

**Body:**

An AA cell gives 1.5 V, a phone battery 3.7 V and a car battery 12 V. The AA cell is thrown away when flat; the other two can be recharged hundreds of times.

Every one of them is a galvanic cell. What decides its voltage, and what lets some run backwards?

**Callout (concept):** Strictly, a cell is one pair of electrodes and a battery is several cells joined together. A car battery is six cells.

**Changes:** `+ an AA cell, a phone battery and a car battery` · `+ the questions`

**Metrics:** v = ? · kind = ? · recharge = ?

### Step 2 · Inside an AA · explore

**Title:** Inside a dry cell

**Scene:** One big AA cell (`rect` x 150, y 90, 120 × 290, with a nub) reading "1.5 V", labelled "a zinc–carbon AA cell". Toggle "View": outside / cut open. Cut open: the case turns grey (zinc), with a moist paste layer (tone `given`), manganese dioxide (dark) and a black carbon rod up the middle; leader lines (`segment`s) to "carbon rod: cathode (+)", "manganese dioxide", "moist paste carries ions", "zinc case: anode (−)", and "case: $\ce{Zn -> Zn^2+ + 2e-}$" below.

**Body:**

An everyday zinc–carbon cell is a galvanic cell with no runny liquid: a <b>dry cell</b>. The zinc case is the anode. A carbon rod in the middle, packed in manganese dioxide, is the cathode, and a moist paste carries the ions.

Zinc atoms give up electrons, $\ce{Zn -> Zn^2+ + 2e-}$, and manganese dioxide takes them. When the chemicals are used up the cell is flat. It can't be recharged: it is a <b>primary cell</b>.

**Callout (tip):** Alkaline cells use the same zinc and manganese dioxide with a potassium hydroxide paste. They last longer, but they also give 1.5 V.

**Changes:** `− the three batteries` · `+ a big AA cell` · `+ view switch`

**Metrics:** v = 1.5 V · kind = primary · recharge = no

**Interaction:** `toggle` "View": outside / cut open. The layers and their labels appear.

### Step 3 · Bigger cell? · predict

**Title:** Does a bigger cell give more volts?

**Scene:** An AA cell (small) and a D cell (big) side by side, labelled "AA cell" and "D cell", each reading "? V" (tone `unknown`). After the reveal: both read "1.5 V" (tone `result`) and a caption appears: "same reactions, same voltage; the D cell lasts longer".

**Body:**

A big D cell for a torch holds far more zinc and manganese dioxide than an AA cell. What voltage does it give?

After the reveal:

<b>1.5 V, the same.</b> The voltage comes from the reactions, from the gap between the two electrode potentials. The size only decides how much reaction there is to use, so the D cell lasts longer.

To get a higher voltage you need a different pair of reactions, or cells joined in series.

**Callout (warn):** A bigger battery does not mean more volts. A D cell and an AA cell both give 1.5 V. Size sets how long a cell lasts; the chemistry sets its voltage.

**Changes:** `− the cut-open cell` · `+ an AA cell and a D cell` · `~ (after you answer) both voltages`

**Metrics:** v = ? (after: 1.5 V) · kind = primary · recharge = no

**Interaction:** `predict`: "A D cell gives…" Choices: (a) "1.5 V, the same as an AA" ✔ (b) "more than 1.5 V" (c) "less than 1.5 V". Hint for (b): "Voltage depends on which reactions happen, not on how much stuff there is." Hint for (c): "More zinc doesn't weaken the push. The same reactions give the same voltage."

### Step 4 · Lead–acid · derive

**Title:** The car battery: lead and lead dioxide

**Scene:** The cells go. Left: one lead–acid cell: a `glass` beaker (base (200, 360)) of sulfuric acid with a grey lead plate and a dark lead dioxide plate (`rect`s), wired to a bulb (`circle`, tone `given`); labels "lead (−)", "lead dioxide (+)", "sulfuric acid". Right: a `panel` (x 360, y 60, w 410): "anode (lead), $E^\circ = -0.36$ V:", "$\ce{Pb + SO4^2- -> PbSO4 + 2e-}$", "cathode (lead dioxide), $E^\circ = +1.69$ V:", "$\ce{PbO2 + 4H+ + SO4^2- + 2e- -> PbSO4 + 2H2O}$", "$E^\circ_{cell} = 1.69 - (-0.36) = 2.05$ V" (highlighted), "6 cells in series: about 12 V".

**Body:**

A car battery has plates of lead and lead dioxide in sulfuric acid. Both plates turn into lead sulfate as the cell works. Using the electrode potentials, $E^\circ_{cell} = 1.69 - (-0.36) = 2.05$ V.

One cell gives about 2 V, so six cells joined in series give the <b>12 V</b> a car needs. Voltages of cells in series add up.

**Callout (tip):** Car batteries hold strong sulfuric acid. They are sealed for a reason: never open one, and recycle old ones properly, because lead is toxic.

**Changes:** `− the AA and D cells` · `+ one lead–acid cell with a bulb` · `+ its half-equations`

**Metrics:** v = 2.05 V per cell · kind = ? · recharge = ?

### Step 5 · Recharging · explore

**Title:** Push the electrons back: recharging

**Scene:** The same cell with electron arrows (`segment`, tone `blue`) beside the wires. Toggle "Mode": running / charging. Running: the bulb is lit, electrons leave the lead plate, both plates carry a grey lead sulfate coat (`rect`), and the panel reads "running (discharging):", "$\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$" (highlighted), "both plates coat with $\ce{PbSO4}$", "electricity out". Charging: a "charger" box replaces the bulb, the arrows reverse, the coats fade, and the panel reads "charging:", "$\ce{2PbSO4 + 2H2O -> Pb + PbO2 + 2H2SO4}$", "back to Pb and $\ce{PbO2}$", "electricity in: this is electrolysis".

**Body:**

As the car runs, both plates become lead sulfate. But lead sulfate stays stuck to the plates, so the reaction can be pushed back. The car's alternator, a generator, forces electrons the other way.

Charging is electrolysis: it turns lead sulfate back into lead and lead dioxide. A cell that can be recharged like this is a <b>secondary cell</b>.

**Callout (insight):** A cell is rechargeable only if its reaction can be cleanly reversed, with the products kept on the electrodes. In a zinc–carbon cell they can't, so it is thrown away.

**Changes:** `~ the half-equations become the overall reaction` · `+ electron arrows` · `+ mode switch`

**Metrics:** v = 2.05 V per cell · kind = secondary · recharge = yes

**Interaction:** `toggle` "Mode": running / charging. The bulb or charger, the arrows, the coats and the panel update.

### Step 6 · Lithium-ion · insight

**Title:** Lithium-ion: ions shuttle back and forth

**Scene:** The lead–acid cell goes. A long box (`rect` outline): left, graphite drawn as five stacked `segment` layers, labelled "graphite (−)"; right, a metal oxide as a grid of grey `counter`s, labelled "metal oxide (+)"; a dashed separator in the middle; three "Li" `counter`s (label "+", tone `accent`) between them. Above: an arrow, "running: $\ce{Li+}$ moves to the oxide"; below (muted): "charging: $\ce{Li+}$ is pushed back into the graphite".

**Body:**

A phone battery uses lithium, the metal at the very bottom of the electrochemical series ($E^\circ = -3.04$ V). That huge gap gives about <b>3.7 V</b> from one cell.

There is no lithium metal and no water inside. Lithium ions slip in between layers of graphite as the phone charges, and move back into a metal oxide as it runs. Light and powerful, it runs phones, laptops and electric scooters.

**Callout (tip):** A damaged or swollen lithium battery can catch fire. Never pierce or crush one, use the right charger, and recycle old ones.

**Changes:** `− the lead–acid cell` · `+ graphite and metal oxide electrodes` · `+ lithium ions moving between them`

**Metrics:** v = 3.7 V · kind = secondary · recharge = yes

### Step 7 · Fuel cell · technique

**Title:** A fuel cell runs on hydrogen

**Scene:** Left: a hydrogen fuel cell: a box (`rect`) with an anode plate (−), a membrane (tone `teal`) and a cathode plate (+); "$\ce{H2}$" arrow in on the left, "$\ce{O2}$" arrow in on the right, "$\ce{H2O}$ out" arrow below, "membrane lets $\ce{H+}$ through"; a wire over the top through a lit bulb with an electron arrow. Right: a `panel` (x 465, y 80, w 310): "−: $\ce{2H2 -> 4H+ + 4e-}$", "+: $\ce{O2 + 4H+ + 4e- -> 2H2O}$", "$E^\circ$: 0.00 V and +1.23 V", "$E^\circ_{cell} = \ ?$ V". After the answer: "$E^\circ_{cell} = 1.23 - 0.00 = 1.23$ V" (highlighted), "overall: $\ce{2H2 + O2 -> 2H2O}$".

**Body:**

A fuel cell never goes flat: fuel and oxygen are fed in all the time. In a hydrogen fuel cell, hydrogen gives electrons at the anode, $\ce{2H2 -> 4H+ + 4e-}$, and oxygen takes them at the cathode, $\ce{O2 + 4H+ + 4e- -> 2H2O}$.

The hydrogen half-cell is the standard hydrogen electrode, 0.00 V, and $E^\circ$ for oxygen is +1.23 V. What is $E^\circ_{cell}$?

After the reveal:

<b>1.23 V.</b> $E^\circ_{cell} = 1.23 - 0.00 = 1.23$ V. The overall reaction is $\ce{2H2 + O2 -> 2H2O}$: the only product is water.

Hydrogen buses and the spacecraft that flew to the Moon used fuel cells. Roadside breath testers use a tiny one that runs on alcohol instead of hydrogen.

**Callout (tip):** A fuel cell is not free energy: the hydrogen has to be made first, ideally by electrolysis of water using solar or wind power.

**Changes:** `− the lithium-ion cell` · `+ a hydrogen fuel cell` · `+ its half-equations` · `~ (after you answer) the cell voltage`

**Metrics:** v = ? (after: 1.23 V) · kind = fuel cell · recharge = refuel

**Interaction:** `input`: "E°cell = ? V" Answer 1.23, tolerance 0.01. Hint for −1.23: "Oxygen's half-cell is the cathode (higher up), so it goes first: 1.23 − 0.00." Hint for 2.46: "Don't double E° for the 2 in the equation: a voltage doesn't depend on how many molecules react." Other: "Cathode minus anode: 1.23 − 0.00."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The fuel cell goes. A `table` (x 100, y 70): cell / voltage / recharge?; zinc–carbon (AA) / 1.5 V / no; lead–acid (car) / 2 V × 6 = 12 V / yes; lithium-ion (phone) / 3.7 V / yes; hydrogen fuel cell / 1.23 V at most / refuel. Below: "voltage = the gap between the two $E^\circ$ values" (tone `result`) and "size = how long it lasts" (muted).

**Body:**

<ul class="takeaways"><li>Every battery is a galvanic cell: its voltage is the <b>gap between two electrode potentials</b>, and cells in series add up.</li><li>Size sets how long a cell lasts, not its voltage.</li><li>A <b>primary cell</b> (zinc–carbon) is used once; a <b>secondary cell</b> (lead–acid, lithium-ion) is recharged by electrolysis.</li><li>Lithium's very negative $E^\circ$ gives lithium-ion cells about 3.7 V.</li><li>A <b>fuel cell</b> is fed fuel and oxygen all the time; hydrogen and oxygen give 1.23 V and only water.</li></ul>

**Callout (next):** Next: a new module. Carbon builds millions of compounds, and you'll start by learning to draw them.

**Changes:** `− the fuel cell` · `+ table of cells` · `+ the rule for voltage`

**Metrics:** v = 1.5 to 12 V · kind = all · recharge = some

## Recap

- Battery voltage = gap between the two electrode potentials; cells in series add.
- Size changes how long a cell lasts, not its voltage.
- Primary cells (zinc–carbon) are used once; secondary cells (lead–acid, lithium-ion) are recharged by electrolysis.
- Lead–acid: 2.05 V per cell, six cells ≈ 12 V. Fuel cell: $\ce{2H2 + O2 -> 2H2O}$, 1.23 V.

## Practice

1. A torch holds four 1.5 V cells in series. What voltage does it get? — **Answer:** 6.0 V — _Why:_ voltages in series add: $4 \times 1.5 = 6.0$ V.
2. Is a phone's lithium-ion battery a primary or a secondary cell? — **Answer:** secondary — _Why:_ its reaction can be reversed by charging.
3. Why does a lithium cell give a higher voltage than a zinc cell? — **Answer:** lithium's $E^\circ$ (−3.04 V) is far more negative than zinc's (−0.76 V) — _Why:_ the gap to the cathode's $E^\circ$ is bigger, so the voltage is bigger.
4. How many 1.10 V zinc–copper cells must be joined in series to give 4.4 V? — **Answer:** 4 — _Why:_ $4.4 \div 1.10 = 4$.
5. A hydrogen fuel cell gives 2.0 A for 1 hour. What mass of hydrogen does it use? — **Answer:** about 0.075 g — _Why:_ $Q = 2.0 \times 3600 = 7200$ C; $7200 \div 96{,}500 = 0.0746$ mol e⁻; 2 electrons per $\ce{H2}$, so 0.0373 mol × 2.0 g/mol = 0.0746 g.

## Visuals needed

- Batteries (AA, D, phone, car) from `rect`s with nubs and terminals; the cut-open dry cell from nested `rect`s with `segment` leader lines.
- Lead–acid cell from a `glass` beaker, `rect` plates, a bulb `circle` or charger `rect`, blue `segment` electron arrows and fading `rect` sulfate coats.
- Lithium-ion cell from `segment` graphite layers, a grid of `counter`s and "Li" `counter`s.
- Fuel cell from `rect`s, `segment` arrows and a bulb `circle`; `panel`s and a `table`.

## Next up

`drawing-organic-molecules`: the next module turns to carbon, which builds millions of compounds, starting with how to draw them quickly and neatly.
