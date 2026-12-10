---
id: osmosis
module: 10-states-and-solutions
title: Osmotic pressure
summary: Raisins swell overnight in water, and salted cucumber slices sit in a puddle. Water moves through thin skins towards more dissolved particles, and it pushes surprisingly hard.
level: intermediate
minutes: 10
requires: [colligative-properties]
curricula: [CBSE 12, ISC 12, TN HSC 1]
---

# Osmotic pressure

## Why this matters

Soak kishmish (raisins) overnight and they swell; sprinkle salt on cucumber for achaar and water seeps out. Hospitals give saline drips of exactly 0.9 % salt, and many Indian homes drink water from an RO purifier. All of these come from osmosis: water moving through a thin skin towards the side with more dissolved particles. The push behind it, the osmotic pressure, is the last colligative property, and it is large enough to measure the mass of a protein.

## Goals

1. Explain why water crosses a membrane towards more dissolved particles (ticks at step 2)
2. Count particles, including ions, to predict the direction of flow (ticks at step 3)
3. Use $\pi = i \, c R T$ (ticks at step 4)
4. Explain what happens to a blood cell in different solutions (ticks at step 5)
5. Find a molar mass from an osmotic pressure, and explain reverse osmosis (ticks at step 7)

## Misconceptions this lesson fixes

- **In osmosis, water moves from the strong solution to the weak one** → water moves towards the side with more dissolved particles, making it more dilute (steps 2 and 5).
- **Equal concentrations mean no flow, whatever is dissolved** → 0.1 mol/dm³ of salt gives 0.2 mol/dm³ of ions, so water flows into it from 0.1 mol/dm³ of sugar (step 3).
- **Osmosis is a weak, slow effect** → a 0.1 mol/dm³ sugar solution has an osmotic pressure of 248 kPa, enough to hold up 25 m of water (step 4).

## Metrics (HUD)

| key  | label            | meaning                                    |
| ---- | ---------------- | ------------------------------------------ |
| c    | Particles        | dissolved particles, in mol/dm³            |
| pi   | Osmotic pressure | pressure needed to stop the flow of water  |
| flow | Water flows      | which way water moves through the membrane |

Checked values (python3). $R = 8.31$ J/(mol K); mol/dm³ × J/(mol K) × K = J/dm³ = kPa. 0.1 mol/dm³ sugar at 25 °C (298 K): $0.1 \times 8.31 \times 298 = 247.6$, about 248 kPa; water column $247\,600 \div (1000 \times 9.8) = 25.3$ m. Blood, about 0.30 mol/dm³ of particles at 37 °C (310 K): $0.30 \times 8.31 \times 310 = 773$ kPa. Saline 0.9 % = 9 g/dm³: $9 \div 58.5 = 0.154$ mol/dm³, ×2 = 0.308 mol/dm³ of ions, 793 kPa. 3 % salt: $30 \div 58.5 = 0.513$, ×2 = 1.03 mol/dm³, 2640 kPa. Protein: 1.00 g in 100 cm³ at 300 K, $\pi = 0.249$ kPa; $n = 0.249 \times 0.100 \div (8.31 \times 300) = 9.99 \times 10^{-6}$, about $1.0 \times 10^{-5}$ mol; $M = 1.0 \times 10^5$ g/mol; $\Delta T_f = 1.86 \times 10^{-4}$ °C; 249 Pa = 2.5 cm of water. Seawater about 35 g/dm³ salt ≈ 0.6 mol/dm³: $2 \times 0.6 \times 8.31 \times 298 = 2972$, about 3000 kPa. Practice: $0.2 \times 8.31 \times 300 = 498.6$; $2 \times 0.1 \times 8.31 \times 300 = 498.6$; $0.3 > 0.25$; $0.40 \times 0.500 \div (8.31 \times 300) = 8.02 \times 10^{-5}$ mol, $2.0 \div 8.02 \times 10^{-5} = 24\,900$ g/mol.

## Storyboard

### Step 1 · Swelling raisins · problem

**Title:** Where does the water go?

**Scene:** Left: a beaker of water (`glass`, beaker, base (170, 330), w 150, h 150, liquid `blue`) with three swollen raisins (`counter`, tone `accent`, r 15); title "raisins in water, overnight"; label "they swell". Right: a plate (`rect`, tone `muted`, x 460–720, y 300–316) with three cucumber slices (`counter`, tone `result`, r 26) and blue drops of water (`counter`, tone `blue`, r 6) around them; title "salted cucumber, 1 hour"; label "water seeps out". Bottom: `text` "Which way does water move, and why? ?" (tone `unknown`).

**Body:**

Drop kishmish (raisins) into a glass of water and leave them overnight. By morning they are <b>plump</b>: water has gone into them.

Now sprinkle salt on cucumber slices for achaar. Within an hour they are limp and sitting in a puddle: water has come <b>out</b>. Raisins gain water and cucumbers lose it. What decides the direction?

**Changes:** `+ raisins swelling in water` · `+ salted cucumber losing water` · `+ the question`

**Metrics:** c = ? · pi = ? · flow = ?

### Step 2 · Through the membrane · explore

**Title:** Water crosses towards the sugar

**Scene:** The raisins and cucumber go. Left: a tank (`polygon`, open at the top, x 60–420, y 100–380) split by a membrane (`segment`, dashed, x 240). Left half: pure water (`rect`, tone `blue`, faint) with water molecules (`counter`, tone `blue`, r 7). Right half: sugar solution with water molecules and sugar molecules (`counter`, tone `accent`, r 13). The water levels move with time: the left falls and the right rises. An arrow (`segment`, tone `accent`) across the membrane labelled "net flow" shrinks to nothing. Right: a `panel` (x 450, y 110, w 320) titled "Pure water | sugar solution": "time: … h", "height difference: … cm", "net flow: …" (highlighted). A slider sets the time.

**Body:**

The membrane, like a raisin's skin, has holes big enough for small water molecules but too small for sugar. Water molecules hit it from both sides. On the sugar side some hits are by sugar molecules, which bounce back, so <b>more water crosses into the sugar</b> than out of it.

Slide the time. The sugar side rises until the extra weight of liquid pushes water back as fast as it arrives. That moving of water through a membrane towards more particles is <b>osmosis</b>.

**Callout (concept):** A membrane that lets the solvent through but not the solute is called semipermeable. Cell walls, raisin skins and the film inside an RO purifier all work like this.

**Changes:** `− the raisins and cucumber` · `+ a tank split by a membrane` · `+ slider for the time`

**Metrics:** c = 0 and some · pi = ? · flow = into the sugar side (live: 0 h height difference 0 cm … 4 h 12 cm, flow stopped)

**Interaction:** `slider`: time, 0 to 4 hours (starts at 0). The levels, the net-flow arrow, the card and the metrics update live.

### Step 3 · Salt or sugar? · predict

**Title:** Same concentration, different particles

**Scene:** The tank stays, levels equal again. Left half: 3 sugar molecules (`counter`, tone `accent`, r 13), labelled below "0.1 mol/dm³ sugar". Right half: 3 salt pairs, each a sodium ion (`counter`, tone `accent`, r 9) touching a chloride ion (`counter`, tone `teal`, r 14), labelled "0.1 mol/dm³ salt". Right: a `panel` (x 450, y 110, w 320) titled "Particles": "sugar side: 0.1 mol/dm³", "salt side: ? mol/dm³". After the reveal: the pairs split into 6 ions, an arrow (`segment`, tone `accent`) points from the sugar side to the salt side, and the card reads "salt side: 0.2 mol/dm³", "water flows into the salt side" (highlighted).

**Body:**

The membrane now has 0.1 mol/dm³ of sugar on one side and 0.1 mol/dm³ of salt on the other. Which way does water flow?

After the reveal:

Into the salt. In water each $\ce{NaCl}$ splits into $\ce{Na+}$ and $\ce{Cl-}$, so the salt side has <b>0.2 mol/dm³ of particles</b> against the sugar side's 0.1. Water moves towards more particles, as in every colligative property.

**Changes:** `− the moving levels` · `+ sugar on one side, salt on the other` · `~ (after you answer) salt splits into ions and water flows in`

**Metrics:** c = 0.1 and ? mol/dm³ · pi = ? · flow = ? (after the reveal: c = 0.1 and 0.2 mol/dm³ · flow = into the salt side)

**Interaction:** `predict`: "0.1 mol/dm³ of sugar is on one side of a membrane and 0.1 mol/dm³ of salt ($\ce{NaCl}$) on the other. Water flows…" Choices: (a) "nowhere: the concentrations are equal" (b) "into the salt side" ✔ (c) "into the sugar side: big sugar molecules pull water harder" (d) "out of the salt side: water moves away from the stronger solution". Hint for (a): "Count particles, not formula units. What does salt do in water?" Hint for (c): "Size doesn't matter; only the number of dissolved particles does." Hint for (d): "Water moves towards the side with more dissolved particles, not away from it."

### Step 4 · How hard it pushes · derive

**Title:** Osmotic pressure: $\pi = i \, c R T$

**Scene:** The particles go back to the sugar tank at the end of step 2, with a red double arrow (`segment`, tone `error`) beside the tank between the two levels, labelled "$\pi$". Right: a `panel` (x 470, y 80, w 300) titled "Osmotic pressure": "$\pi V = n R T$, as for a gas", "$\pi = c R T$", "with ions: $\pi = i \, c R T$", "0.1 mol/dm³ sugar at 298 K:", "$\pi = 0.1 \times 8.31 \times 298 = 248$ kPa" (highlighted), "enough to hold up 25 m of water".

**Body:**

The pressure needed to stop osmosis is the <b>osmotic pressure</b>, $\pi$ (pi). The dissolved particles behave like a gas spread through the water, and van 't Hoff found the same law: $\pi V = nRT$, so $\pi = cRT$, with $c$ in mol/dm³.

For 0.1 mol/dm³ of sugar at 25 °C: $\pi = 0.1 \times 8.31 \times 298 = $ <b>248 kPa</b>, more than twice the air's push. For salts, multiply by $i$, as before.

**Callout (tip):** With $c$ in mol/dm³, $R = 8.31$ and $T$ in kelvin, $\pi$ comes out in kPa, because 1 J/dm³ is 1 kPa.

**Changes:** `− the sugar and salt` · `+ the risen tank with the pressure marked` · `+ the osmotic pressure working`

**Metrics:** c = 0.1 mol/dm³ · pi = 248 kPa · flow = stopped by $\pi$

### Step 5 · Blood cells · explore

**Title:** Too much water, too little, just right

**Scene:** The tank goes. Left: a liquid (`rect`, tone `blue`, faint, x 60–400, y 90–390) with a red blood cell (`circle`, tone `error`) in the middle, its size set by the toggle (big, normal or small), and four arrows (`segment`) pointing in, none, or out. Label under the cell: "swells and can burst", "stays the same" or "shrinks". Right: a `panel` (x 450, y 110, w 320) titled with the liquid: "particles outside: … mol/dm³", "inside the cell: 0.30 mol/dm³", "outside $\pi$ at 37 °C: … kPa", "water flows: …" (highlighted). A toggle picks the liquid.

**Body:**

A red blood cell holds about 0.30 mol/dm³ of particles, an osmotic pressure of about 770 kPa at body temperature. In pure water, water rushes in and the cell <b>swells and can burst</b>. In 3 % salt water, water leaves and the cell shrinks.

A saline drip is 0.9 % salt: 0.154 mol/dm³ of $\ce{NaCl}$, or 0.308 mol/dm³ of ions, the same as the cell. No net flow, so the cells stay healthy. Such a solution is <b>isotonic</b>.

**Callout (warn):** Water does not move "from strong to weak". It moves towards the side with more dissolved particles, which is why raisins swell and salted cucumbers go limp.

**Changes:** `− the tank` · `+ a red blood cell in a liquid` · `+ switch: pure water, saline drip, 3 % salt`

**Metrics:** c = 0.308 mol/dm³ · pi = 793 kPa · flow = none (pure water: c = 0 · pi = 0 kPa · flow = into the cell; 3 % salt: c = 1.03 mol/dm³ · pi = 2640 kPa · flow = out of the cell)

**Interaction:** `toggle`: "Pure water", "Saline drip, 0.9 %" (starts here), "3 % salt water". The cell, the arrows, the card and the metrics change.

### Step 6 · Weighing a protein · technique

**Title:** A tiny pressure that is easy to measure

**Scene:** The cell goes. Two `panel`s side by side. Left (x 40, y 80, w 360), "Osmotic pressure": "1.00 g protein in 100 cm³, 300 K", "$\pi$ = 0.249 kPa (2.5 cm of water)", "$n = \pi V \div RT$", "$= 0.249 \times 0.100 \div (8.31 \times 300)$", "$= 1.0 \times 10^{-5}$ mol", "$M = 1.00 \div (1.0 \times 10^{-5}) = 1.0 \times 10^5$ g/mol" (highlighted). Right (x 420, y 80, w 350), "Freezing point instead": "$m \approx 1.0 \times 10^{-4}$ mol/kg", "$\Delta T_f = 1.86 \times 10^{-4}$ °C", "0.000186 °C: too small to measure" (highlighted).

**Body:**

A new protein has huge molecules, so 1.00 g of it in 100 cm³ of water gives very few particles. At 300 K its osmotic pressure is 0.249 kPa, which still lifts water <b>2.5 cm</b> up a thin tube: easy to see.

Rearrange: $n = \pi V \div RT = 1.0 \times 10^{-5}$ mol, so the molar mass is $1.00 \div (1.0 \times 10^{-5}) = 1.0 \times 10^5$ g/mol. The same solution would freeze only 0.000186 °C lower, far too little to measure.

**Callout (tip):** Use $V$ in dm³: 100 cm³ = 0.100 dm³.

**Changes:** `− the blood cell` · `+ the protein working` · `+ the freezing point for comparison`

**Metrics:** c = $1.0 \times 10^{-4}$ mol/dm³ · pi = 0.249 kPa · flow = into the protein

### Step 7 · Reverse osmosis · insight

**Title:** Push harder, and water flows back out pure

**Scene:** The panels go. The tank returns with seawater on the right (`counter` ions, tones `accent` and `teal`) and pure water on the left. A piston (`rect`, tone `muted`) presses down on the seawater, with a big arrow (`segment`, tone `error`) labelled "push > 3000 kPa". An arrow (`segment`, tone `blue`) points from the seawater side to the pure side, labelled "pure water". Right: a `panel` (x 470, y 90, w 300) titled "Reverse osmosis": "seawater: about 0.6 mol/dm³ NaCl", "$\pi = 2 \times 0.6 \times 8.31 \times 298$", "$\pi \approx 3000$ kPa", "push harder: pure water comes out" (highlighted), "home RO purifiers work the same way".

**Body:**

Seawater is about 0.6 mol/dm³ of salt, so its osmotic pressure is about $2 \times 0.6 \times 8.31 \times 298 \approx 3000$ kPa, thirty times the air's push. Press on seawater harder than that, and water is forced <b>backwards</b> through the membrane, leaving the salt behind.

This is reverse osmosis. Desalination plants near Chennai make drinking water from the sea this way, and the RO purifier in a kitchen pushes tap water through a similar membrane.

**Callout (concept):** Reverse osmosis needs a pump because it runs against the natural direction: from more particles to fewer.

**Changes:** `− the protein working` · `+ seawater under a piston` · `+ pure water pushed out`

**Metrics:** c = 1.2 mol/dm³ · pi = about 3000 kPa · flow = out of the seawater (pushed)

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The piston goes. The tank from step 4 returns on the left. Right: a `panel` (x 470, y 90, w 300): "water flows towards more particles", "$\pi = i \, c R T$", "same particles: no net flow", "push > $\pi$: reverse osmosis".

**Body:**

- In <b>osmosis</b>, water crosses a semipermeable membrane towards the side with more dissolved particles.
- The <b>osmotic pressure</b> that stops it is $\pi = i \, c R T$.
- Count ions: 0.1 mol/dm³ of salt is 0.2 mol/dm³ of particles.
- Equal particles on both sides (isotonic): no net flow.
- Push harder than $\pi$ and water flows backwards: reverse osmosis.

**Callout (next):** Next in the course: energetics, where the energy of every change you have seen gets measured.

**Changes:** `− the reverse osmosis rig` · `+ the tank and the rules`

**Metrics:** c = mol/dm³ of particles · pi = $i c R T$ · flow = towards more particles

## Recap

- Osmosis: water crosses a semipermeable membrane towards more dissolved particles.
- Osmotic pressure: $\pi = i \, c R T$ ($c$ in mol/dm³, $R = 8.31$, $T$ in K, $\pi$ in kPa).
- Isotonic solutions have the same particle concentration: no net flow.
- Reverse osmosis: pressing harder than $\pi$ pushes pure water out of a solution.

## Practice

1. Find the osmotic pressure of 0.2 mol/dm³ glucose at 300 K. — **Answer:** about 499 kPa — _Why:_ $0.2 \times 8.31 \times 300 = 498.6$ kPa.
2. Find the osmotic pressure of 0.1 mol/dm³ NaCl at 300 K. — **Answer:** about 499 kPa — _Why:_ $i = 2$: $2 \times 0.1 \times 8.31 \times 300 = 498.6$ kPa, the same as 0.2 mol/dm³ of glucose.
3. Why do raisins swell in water? — **Answer:** the inside of a raisin has far more dissolved particles (sugars) than water does — _Why:_ water moves through the skin towards more particles.
4. A membrane separates 0.1 mol/dm³ $\ce{CaCl2}$ from 0.25 mol/dm³ glucose. Which way does water flow? — **Answer:** into the calcium chloride — _Why:_ $\ce{CaCl2}$ gives 3 ions: 0.3 mol/dm³ of particles, more than 0.25.
5. 2.0 g of a polymer in 0.500 dm³ of solution has an osmotic pressure of 0.40 kPa at 300 K. Find its molar mass. — **Answer:** about 25 000 g/mol — _Why:_ $n = 0.40 \times 0.500 \div (8.31 \times 300) = 8.02 \times 10^{-5}$ mol; $2.0 \div 8.02 \times 10^{-5} = 24\,900$ g/mol.

## Visuals needed

- `glass` beaker with `counter` raisins; `rect` plate with `counter` cucumber slices and drops.
- A tank built from an open `polygon` with a dashed `segment` membrane, water `rect`s whose heights follow a slider, `counter` water, sugar and ion particles, and arrow `segment`s for the flow.
- `circle` blood cell whose size follows a toggle, with arrow `segment`s in or out.
- `rect` piston and arrows for reverse osmosis.
- `panel`: flow card, particle count, osmotic pressure, blood cell, protein and seawater working.

## Next up

`enthalpy-change` (next module): from what dissolves and where water moves, to how much energy every change takes in or gives out.
