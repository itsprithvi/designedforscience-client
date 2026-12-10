---
id: heat-engines
module: 10-thermodynamics
title: Heat engines and efficiency
summary: A coal power station turns only a third of its heat into electricity and sends the rest up its cooling towers. Is that bad engineering, or is there a limit no engine can beat?
level: intermediate
minutes: 10
requires: [thermodynamic-processes, efficiency]
curricula: [CBSE 11, ISC 11, TN 11]
---

# Heat engines and efficiency

## Why this matters

A big coal power station takes in about 3000 MW of heat from burning coal, but sends out only about 1000 MW of electricity. The other 2000 MW warms the river or rises from the cooling towers as warm, damp air. Petrol and diesel engines do the same: most of the fuel's energy leaves as heat. This lesson shows that some of that waste is not bad engineering. Every engine that runs on heat has to give some of it away.

## Goals

1. Follow a gas round a cycle on a p–V diagram and find the net work as the area inside the loop (ticks at step 2)
2. Explain why an engine must give heat to a cold place to do net work (ticks at step 3)
3. Use $Q_H = W + Q_C$ and $\eta = W \div Q_H = 1 - Q_C \div Q_H$ (ticks at step 4)
4. Find the best possible efficiency, $\eta = 1 - T_C \div T_H$, and use it for a real power station (ticks at step 7)

## Misconceptions this lesson fixes

- **The heat an engine throws away is only a design fault** → with no cold side, the gas has to come back along the same path, and the net work is 0 J (step 3).
- **A perfect, frictionless engine would be 100% efficient** → even Carnot's perfect engine between 600 K and 300 K gives half its heat to the cold side (steps 5 and 6).
- **Efficiency can use temperatures in °C** → $1 - 27 \div 527$ gives 95%, which is wrong; in kelvin, $1 - 300 \div 800 = 62.5\%$ (step 7).

## Metrics (HUD)

| key | label      | meaning                                |
| --- | ---------- | -------------------------------------- |
| QH  | Heat in    | heat taken in from the hot side, $Q_H$ |
| W   | Work out   | net work done by the engine, $W$       |
| QC  | Heat out   | heat given to the cold side, $Q_C$     |
| eff | Efficiency | $\eta = W \div Q_H$, as a percentage   |

Checked values (python3). Toy engine, air, four strokes round a rectangle: A (1.0 L, 100 kPa, 300 K), B (1.0 L, 200 kPa, 600 K), C (2.0 L, 200 kPa, 1200 K), D (2.0 L, 100 kPa, 600 K); $T \propto pV$. For air $\Delta U = \tfrac52\,\Delta(pV)$ (1 kPa × 1 L = 1 J). A→B: ΔU = 2.5 × 100 = +250 J, W = 0, Q = +250 J. B→C: ΔU = 2.5 × 200 = +500 J, W = 200 × 1.0 = +200 J, Q = +700 J. C→D: ΔU = −500 J, W = 0, Q = −500 J. D→A: ΔU = −250 J, W = 100 × (−1.0) = −100 J, Q = −350 J. $Q_H = 250 + 700 = 950$ J, $Q_C = 500 + 350 = 850$ J, net W = 200 − 100 = 100 J = area 100 kPa × 1.0 L; 950 = 100 + 850 ✓; η = 100 ÷ 950 = 10.5%. Same path back (C→B→A): +200 − 200 = 0 J. Carnot limit for this engine's extremes, 1200 K and 300 K: 75%.
Carnot cycle drawn with $nR = 0.5$ J/K, $T_H = 400$ K, $T_C = 300$ K, $\gamma = 1.4$: A (1.0 L, 200 kPa), B (2.0 L, 100 kPa), C (4.11 L, 36.5 kPa), D (2.05 L, 73.1 kPa); adiabatic volume ratio $(400/300)^{2.5} = 2.053$. $Q_H = 200 \ln 2 = 138.6$ J, $Q_C = 150 \ln 2 = 104.0$ J, $W = 34.7$ J, η = 25% = 1 − 300 ÷ 400 ✓.
Best efficiency $1 - T_C/T_H$: 600/300 → 50%; 400/300 → 25%; 1200/300 → 75%; 1600/200 → 87.5%; 400/400 → 0%. Power station: 1000 ÷ 3000 = 33.3%; steam 800 K (527 °C), cooling water 300 K (27 °C): 1 − 300 ÷ 800 = 62.5%; with °C, 1 − 27 ÷ 527 = 94.9% (wrong). Wrong inputs: 37.5 (= 300 ÷ 800), 0.625, 266.7 (= 800 ÷ 300 × 100).

## Storyboard

### Step 1 · Cooling towers · problem

**Title:** Why throw away two thirds of the heat?

**Scene:** A power station as three parts, left to right. A boiler (`rect`, tone `error`, x 40–200, y 150–290) labelled "boiler: steam at 800 K". A turbine and generator (`circle`, r 55, centre (400, 220)) labelled "turbine". A cooling tower (`polygon`, waisted shape, x 610–750, y 150–330) labelled "cooling water: 300 K", with puffs of vapour (`counter`, tone `muted`) above it. Fat arrows (`polygon`): boiler → turbine, 60 units wide, "3000 MW heat"; turbine → up, 20 units wide, "1000 MW electricity" (tone `result`); turbine → tower, 40 units wide, "2000 MW heat" (tone `error`). Bottom: `text` "Could a better engine use all 3000 MW?" (tone `unknown`).

**Body:**

A coal power station burns coal to boil water. The steam, at about 800 K, spins a turbine that drives a generator. Every second it takes in 3000 MJ of heat (3000 MW) but sends out only 1000 MW of electricity.

The other 2000 MW goes into cooling water at about 300 K, and up the cooling towers. <b>Could a better engine turn all 3000 MW into electricity?</b>

**Callout (concept):** A heat engine is any machine that takes in heat and turns some of it into work, again and again: steam turbines, car engines, jet engines.

**Changes:** `+ boiler, turbine and cooling tower` · `+ energy arrows: 3000 MW in, 1000 MW out as electricity, 2000 MW out as heat` · `+ the question`

**Metrics:** QH = 3000 MW · W = 1000 MW · QC = 2000 MW · eff = ?

### Step 2 · Round a loop · explore

**Title:** An engine takes its gas round a loop

**Scene:** The power station goes. Left: the pump-style cylinder from the last lesson (barrel `rect` x 50–340, y 150–230, 90 units per litre; piston `rect`, rod, handle; air particles `counter`), with a flame (`polygon`s, tone `error`) under it during heating or a cold block (`rect`, tone `blue`, "cold water") under it during cooling; readings "p = … kPa" and "T = … K" above it. Right: `axes` (x 480–760, y 50–350), volume 0–2.5 L across, pressure 0–250 kPa up, with the loop A (1.0 L, 100 kPa) → B (1.0, 200) → C (2.0, 200) → D (2.0, 100) → A, corners labelled. The current stroke is drawn thick in colour; the others dashed (tone `muted`). Bottom left: a `panel` (x 30, y 272, w 410) titled with the stroke: "What happens", "Heat: $Q = …$", "Work: $W = …$". A `toggle` picks the stroke:

- **1 Heat:** A→B, flame on, volume fixed: 100 → 200 kPa, 300 → 600 K. Q = +250 J, W = 0.
- **2 Push out:** B→C, flame on, pressure fixed: 1.0 → 2.0 L, 600 → 1200 K. Q = +700 J, W = +200 J.
- **3 Cool:** C→D, cold block, volume fixed: 200 → 100 kPa, 1200 → 600 K. Q = −500 J, W = 0.
- **4 Squeeze back:** D→A, cold block, pressure fixed: 2.0 → 1.0 L, 600 → 300 K. Q = −350 J, W = −100 J. The area inside the loop is shaded (tone `result`) and labelled "net work 100 J".

**Body:**

An engine has to work again and again, so its gas goes round a loop and ends where it started. Switch through the four strokes. In strokes 1 and 2 a flame heats the air: <b>950 J of heat goes in</b>, and the air pushes the piston out, doing 200 J of work.

To go again, the piston must come back. Strokes 3 and 4 cool the air and squeeze it back. That costs 100 J of work and gives <b>850 J of heat</b> to the cold water.

**Callout (insight):** The net work in one loop is the work out (area under B→C) minus the work in (area under D→A): the area inside the loop, $100\ \text{kPa} \times 1.0\ \text{L} = 100\ \text{J}$.

**Changes:** `− power station` · `+ cylinder with flame or cold block` · `+ the loop on a p–V diagram` · `+ four strokes to switch between`

**Metrics:** QH = 250 J · W = 0 J · QC = 0 J · eff = ? (live, running totals: stroke 2 → 950 / 200 / 0 J; stroke 3 → 950 / 200 / 500 J; stroke 4 → 950 / 100 / 850 J)

**Interaction:** `toggle`: "1 Heat" (starts here), "2 Push out", "3 Cool", "4 Squeeze back". The cylinder, flame or cold block, readings, loop, panel and metrics update.

### Step 3 · Skip the cooling? · predict

**Title:** Why not come back without cooling?

**Scene:** The cylinder goes. The graph stays, with the heated strokes A→B→C drawn solid (tone `error`) and a dashed return path C→B→A (tone `unknown`) with a `text` "same way back?". The bottom-left panel is replaced by `text` "No cold water. Squeeze the gas back the way it came." After the reveal: the return arrow lies on top of B→C, the area under B→C is shaded (tone `accent`) and labelled "200 J out, 200 J back in", and a `text` "Net work: 0 J" (tone `result`). The "No cold water" text changes to "Same path back: / still 950 J of heat / must be taken out."

**Body:**

Cooling the gas sends 850 J of heat into the cold water. Why not skip it, and push the hot gas back along the same path, C → B → A? How much net work would one loop give?

After the reveal:

<b>0 J.</b> Pushing the piston back in at 200 kPa takes exactly the 200 J that the gas gave going out. The loop has no area inside it, so there is no net work. And even this path needs cooling: the gas only shrinks at a steady 200 kPa if heat is taken out of it, all 950 J again.

To get work out, the gas must come back at a <b>lower pressure</b> than it went out, so the squeeze costs less than the push gave. Lowering the pressure means cooling the gas: giving heat to something colder.

**Callout (warn):** The heat an engine gives to its cold side is not only a design fault. Without a cold side to take heat, an engine can do no net work at all.

**Changes:** `− cylinder and panel` · `+ return along the same path` · `~ (after you answer) net work 0 J`

**Metrics:** QH = 950 J · W = ? · QC = ? · eff = ? (after the reveal: W = 0 J · QC = 950 J · eff = 0%)

**Interaction:** `predict`: "Back the same way, the net work for one loop is…" Choices: (a) "0 J: the squeeze back costs all the work the push gave" ✔ (b) "200 J: no heat is wasted, so you keep all the work" (c) "100 J: the same as the real loop" (d) "400 J: the push out and the squeeze back both count". Hint for (b): "Going back along C→B means pushing the piston in at 200 kPa. How much work does that cost you?" Hint for (c): "The real loop came back at 100 kPa. This one comes back at 200 kPa. Does the squeeze cost more or less?" Hint for (d): "During the squeeze you do work on the gas. That work is taken away from the work the gas did, not added."

### Step 4 · Efficiency · derive

**Title:** Heat in = work out + heat out

**Scene:** The graph goes. Left: an engine diagram: a hot box (`rect`, tone `error`, x 40–300, y 40–100) "hot side (flame)"; an engine (`circle`, r 45, centre (170, 220)) "engine"; a cold box (`rect`, tone `blue`, x 40–300, y 340–400) "cold side (water)". Fat arrows (`polygon`): hot → engine, 60 units wide, "$Q_H$ = 950 J"; engine → right, 6 units wide, "$W$ = 100 J" (tone `result`); engine → cold, 54 units wide, "$Q_C$ = 850 J" (tone `blue`). Right: a `panel` (x 420, y 70, w 350) "One loop": "$Q_H = W + Q_C$", "$950 = 100 + 850$ J", "$\eta = W \div Q_H$", "$= 100 \div 950 = 10.5\%$" (highlighted), "$\eta = 1 - Q_C \div Q_H$".

**Body:**

Every heat engine can be drawn this way: heat $Q_H$ comes in from a hot place, some becomes work $W$, and the rest, $Q_C$, goes to a cold place. The gas ends each loop where it started, so its internal energy is back to the same value, and energy is conserved: <b>$Q_H = W + Q_C$</b>.

The efficiency (Greek letter $\eta$, "eta") is the useful work out divided by the heat in: $\eta = W \div Q_H = 100 \div 950 = 10.5\%$. Since $W = Q_H - Q_C$, you can also write <b>$\eta = 1 - Q_C \div Q_H$</b>.

**Callout (concept):** This is the efficiency from the energy module: useful energy out ÷ total energy in. For an engine, the useful part is the work and the input is the heat.

**Changes:** `− graph` · `+ engine diagram: hot side, engine, cold side` · `+ efficiency worked out`

**Metrics:** QH = 950 J · W = 100 J · QC = 850 J · eff = 10.5%

### Step 5 · The best engine · derive

**Title:** Carnot's engine: the best you can do

**Scene:** The engine diagram goes. Right: `axes` (x 480–760, y 50–350), volume 0–4.5 L across, pressure 0–220 kPa up, with the Carnot loop: A (1.0 L, 200 kPa) → B (2.0, 100) along the 400 K isothermal (tone `error`, "400 K"); B → C (4.11, 36.5) adiabatic (tone `muted`); C → D (2.05, 73.1) along the 300 K isothermal (tone `blue`, "300 K"); D → A adiabatic. Corners labelled; the loop's inside shaded (tone `result`). Left: a `panel` (x 30, y 60, w 420) "Carnot engine": "A→B at $T_H$: heat in, $Q_H = nRT_H \ln 2$", "C→D at $T_C$: heat out, $Q_C = nRT_C \ln 2$", "So $Q_C \div Q_H = T_C \div T_H$", "$\eta = 1 - T_C \div T_H$" (highlighted), "400 K and 300 K: $\eta = 25\%$".

**Body:**

In 1824 Sadi Carnot found the best possible heat engine. It takes in heat only at the hot temperature $T_H$ (a slow isothermal expansion), cools by expanding adiabatically, gives out heat only at the cold temperature $T_C$ (a slow isothermal squeeze), then squeezes adiabatically back to the start.

Last lesson, an isothermal change took $nRT \ln(\text{volume ratio})$ of heat. The two adiabatic strokes make both volume ratios equal (2 here), so $Q_C \div Q_H = T_C \div T_H$, with temperatures in kelvin. So the best efficiency is <b>$\eta = 1 - T_C \div T_H$</b>.

**Callout (insight):** Between 400 K and 300 K, even Carnot's engine turns only 25% of its heat into work. The next lesson shows why no engine can beat it.

**Changes:** `− engine diagram` · `+ Carnot's loop on a p–V diagram` · `+ why η = 1 − T_C ÷ T_H`

**Metrics:** QH = 139 J · W = 35 J · QC = 104 J · eff = 25%

### Step 6 · Hotter and colder · explore

**Title:** What limits an engine?

**Scene:** The graph goes. The engine diagram from step 4 returns, now for a Carnot engine taking in $Q_H$ = 100 J each loop: the hot box reads "$T_H$ = 600 K", the cold box "$T_C$ = 300 K"; the $W$ arrow's width is $\eta \times 60$ units and the $Q_C$ arrow's width $(1 - \eta) \times 60$; labels show the joules. Right: a `panel` (x 420, y 70, w 350) "Best possible": "$\eta = 1 - T_C \div T_H$", "$= 1 - 300 \div 600$", "$= 50\%$" (highlighted), "Of 100 J: 50 J work, 50 J out". Two sliders: $T_H$ and $T_C$.

**Body:**

Drag the sliders. A hotter hot side or a colder cold side makes the engine better. With 600 K and 300 K, half the heat becomes work and half must go to the cold side.

To reach 100%, $T_C \div T_H$ would have to be 0: the cold side at 0 K, absolute zero, which nothing can reach. So <b>no heat engine can be 100% efficient</b>, however well it is made.

**Callout (insight):** That is why power stations use very hot, high-pressure steam, and why engineers keep looking for metals that can take higher temperatures.

**Changes:** `− Carnot loop` · `+ engine diagram for a perfect engine` · `+ sliders for the two temperatures`

**Metrics:** QH = 100 J · W = 50 J · QC = 50 J · eff = 50% (live: 400 K / 300 K → 25 J, 75 J, 25%; 1200 K / 300 K → 75 J, 25 J, 75%; 1600 K / 200 K → 87.5 J, 12.5 J, 87.5%; 400 K / 400 K → 0 J, 100 J, 0%)

**Interaction:** `slider`: $T_H$, 400–1600 K in steps of 100 K (starts at 600 K); $T_C$, 200–400 K in steps of 50 K (starts at 300 K). The labels, arrow widths, panel and metrics update live.

### Step 7 · The power station · technique

**Title:** How good could the power station be?

**Scene:** The power station from step 1 returns (boiler "steam at 800 K", turbine, cooling tower "cooling water: 300 K", the three arrows), without the question. Bottom: a `panel` (x 30, y 340, w 740) "Best possible: $\eta = 1 - T_C \div T_H$ = ? %". After the answer the panel reads "Best: $1 - 300 \div 800 = 62.5\%$" and "Real: $1000 \div 3000 = 33\%$" (highlighted).

**Body:**

The station's steam is at 800 K and its cooling water at 300 K. What is the best efficiency any engine could have between these two temperatures?

After the reveal:

<b>62.5%.</b> $1 - 300 \div 800 = 1 - 0.375 = 0.625$. The real station manages $1000 \div 3000 = 33\%$: friction, heat leaking out of pipes, and steam that is not as hot everywhere lose the rest.

Even a perfect station would have to send 37.5% of its heat, 1125 MW of the 3000 MW, to the cooling water.

**Callout (warn):** Always use kelvin. In °C you would get $1 - 27 \div 527 = 95\%$, which is far too high.

**Changes:** `− sliders and engine diagram` · `+ the power station again` · `~ (after you answer) best 62.5%, real 33%`

**Metrics:** QH = 3000 MW · W = 1000 MW · QC = 2000 MW · eff = ? (after the answer: eff = 33% (best 62.5%))

**Interaction:** `input`: "Best possible efficiency: … %". Answer 62.5, tolerance 0.6. Hint for 37.5: "That is $T_C \div T_H$, the share that must go to the cold side. Take it away from 1." Hint for 0.625: "Right as a fraction! Now write it as a percentage: × 100." Hint for 266.7: "You divided $T_H$ by $T_C$. Work out $1 - T_C \div T_H$ instead." Hint for 95: "Those are °C. Use kelvin: 800 K and 300 K." Any other answer: "Work out $1 - 300 \div 800$, then multiply by 100."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The engine diagram (as in step 4) on the left, beside a `panel` of rules.

**Body:**

- A heat engine takes its gas round a <b>loop</b>. The net work in one loop is the area inside the loop on the p–V diagram.
- It takes heat $Q_H$ from a hot side, does work $W$, and gives heat $Q_C$ to a cold side: <b>$Q_H = W + Q_C$</b>.
- Without a cold side, the gas would come back the way it went, and the net work would be zero.
- Efficiency: $\eta = W \div Q_H = 1 - Q_C \div Q_H$.
- The best possible (Carnot) efficiency is <b>$1 - T_C \div T_H$</b>, in kelvin. It is below 100% for every real engine.

**Callout (next):** Next: run an engine backwards and it moves heat from cold to hot. That is a refrigerator, and it leads to the second law.

**Changes:** `− power station` · `+ engine diagram` · `+ recap card`

**Metrics:** QH = 950 J · W = 100 J · QC = 850 J · eff = 10.5%

## Recap

- A heat engine works in a cycle: hot side → engine → work + cold side.
- Net work per cycle = area inside the loop on a p–V diagram.
- $Q_H = W + Q_C$; efficiency $\eta = W \div Q_H = 1 - Q_C \div Q_H$.
- An engine must give some heat to a cold side; with none, it does no net work.
- Carnot (best possible) efficiency: $\eta = 1 - T_C \div T_H$, temperatures in kelvin.

## Practice

1. An engine takes in 2000 J of heat and does 500 J of work in each cycle. How much heat does it give out, and what is its efficiency? — **Answer:** 1500 J; 25% — _Why:_ $Q_C = 2000 - 500 = 1500$ J; $\eta = 500 \div 2000 = 0.25$.
2. An engine is 30% efficient and takes in 1000 J of heat. How much work does it do? — **Answer:** 300 J — _Why:_ $W = 0.30 \times 1000 = 300$ J (and 700 J goes to the cold side).
3. What is the best possible efficiency of an engine working between 500 K and 300 K? — **Answer:** 40% — _Why:_ $1 - 300 \div 500 = 1 - 0.6 = 0.4$.
4. The hot gas in a car engine reaches about 1500 K, and the air outside is at 300 K. What is the best efficiency the engine could have? Real car engines reach about 25–30%. — **Answer:** 80% — _Why:_ $1 - 300 \div 1500 = 0.8$; friction, heat leaks and a cycle that is not Carnot's lose the rest.
5. A power station is 40% efficient and sends out 600 MW of electricity. How much heat does it take in, and how much does it give to its cooling water? — **Answer:** 1500 MW in; 900 MW to the cooling water — _Why:_ $Q_H = 600 \div 0.40 = 1500$ MW; $Q_C = 1500 - 600 = 900$ MW.

## Visuals needed

- Cylinder with flame or cold block (pump style, as in `thermodynamic-processes`): `rect`, `segment`, `counter`, flame `polygon`s.
- `axes` + `plot`: a rectangular loop with corners labelled and one stroke highlighted; Carnot's loop (two isothermals, two adiabatics); the area inside a loop as a filled `polygon` on the frame.
- Engine diagram (for kit `physics-2d`): hot box, engine circle, cold box, and fat arrows whose widths show $Q_H$, $W$ and $Q_C$. Until then: `rect`, `circle`, `polygon` arrows.
- Power station: boiler `rect`, turbine `circle`, cooling tower `polygon`, vapour `counter`s, fat arrows.
- `panel`: stroke facts, efficiency working, Carnot working, rules.

## Next up

`second-law`: a heat engine run backwards is a refrigerator; the reason no engine beats Carnot is the second law of thermodynamics.
