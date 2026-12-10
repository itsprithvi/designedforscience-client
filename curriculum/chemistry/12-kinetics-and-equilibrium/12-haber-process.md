---
id: haber-process
module: 12-kinetics-and-equilibrium
title: 'Making ammonia: the Haber process'
summary: Air is mostly nitrogen, yet crops starve for it. See how one reaction at 450 °C and 200 atm feeds half the world, and why those are not the conditions that give the most ammonia.
level: intermediate
minutes: 11
requires: [le-chatelier, catalysts]
curricula: [CBSE 11, CBSE 12, ISC 12, TN HSC 1, A Level 9701]
---

# Making ammonia: the Haber process

## Why this matters

Plants need nitrogen to build proteins, and air is 78 % nitrogen, but almost no living thing can use $\ce{N2}$ directly. Ammonia made in the Haber process becomes urea and other fertilisers spread on fields from Punjab to Iowa. Scientists estimate that about half the nitrogen in the protein people eat passed through a Haber plant. Choosing its conditions uses everything in this module: rates, catalysts and equilibrium.

## Goals

1. Use Le Chatelier to explain why low temperature and high pressure favour ammonia (ticks at step 3)
2. Read equilibrium yields at different temperatures and pressures (ticks at step 4)
3. Explain why 450 °C, 200 atm and an iron catalyst are a compromise (ticks at step 5)
4. Work out the mass of ammonia from a mass of nitrogen (ticks at step 8)

## Misconceptions this lesson fixes

- **Higher temperature gives more ammonia** → the forward reaction is exothermic, so heating lowers the yield (step 2).
- **The best yield is the best choice** → at 200 °C the yield is 86 %, but the reaction is far too slow (step 5).
- **The iron catalyst increases the yield** → it gives the same equilibrium, sooner (step 6).
- **Only 15 % of the gas is ever used** → unreacted gas is recycled, so about 98 % ends up as ammonia (step 7).

## Metrics (HUD)

| key   | label              | meaning                                          |
| ----- | ------------------ | ------------------------------------------------ |
| T     | Temperature        | temperature of the converter                     |
| p     | Pressure           | pressure of the gases                            |
| yield | NH₃ at equilibrium | percentage of ammonia in the equilibrium mixture |

Checked values (python3): $\ce{N2 + 3H2 <=> 2NH3}$ (N 2, H 6 each side), ΔH = −92 kJ/mol (for 2 mol $\ce{NH3}$); 4 gas molecules → 2. Equilibrium % $\ce{NH3}$ (standard data table): 200 °C: 74.0 (50 atm), 81.5 (100), 85.8 (200), 89.0 (300); 300 °C: 39.5, 52.5, 62.8, 71.0; 400 °C: 14.7, 25.2, 36.3, 47.0; 500 °C: 5.6, 10.6, 17.6, 26.4; 600 °C: 2.3, 4.5, 8.3, 13.8. At 450 °C and 200 atm the equilibrium value lies between 36.3 and 17.6: roughly 25–30 % (linear 27, geometric 25). Rate shape: $e^{-E_a/RT}$ with $E_a$ = 50 kJ/mol (as in arrhenius-equation), as % of the 600 °C value: 200 °C 0.3, 300 °C 2.7, 400 °C 12.9, 450 °C 23.9, 500 °C 41.0, 600 °C 100. Masses from the kit: N 14.0, H 1.0; $\ce{N2}$ 28.0, $\ce{NH3}$ 17.0 g/mol. 28 tonnes = 2.8 × 10⁷ g ÷ 28.0 = 1.0 × 10⁶ mol $\ce{N2}$ → 2.0 × 10⁶ mol $\ce{NH3}$ × 17.0 = 3.4 × 10⁷ g = 34 tonnes; heat: 1.0 × 10⁶ × 92 kJ = 9.2 × 10⁷ kJ. Mass check: 28 t $\ce{N2}$ + 6 t $\ce{H2}$ (3.0 × 10⁶ mol × 2.0) = 34 t. Ammonia boils at −33 °C.

## Storyboard

### Step 1 · Bread from air · problem

**Title:** How do you turn air into fertiliser?

**Scene:** Left: a field drawn from `rect`s (green strip, brown soil) with a sack (`rect`, label "urea fertiliser"). Centre: $\ce{N2 + 3H2 <=> 2NH3}$ (size 24) at (400, 90), "ΔH = −92 kJ/mol" under it. Right: three `text` lines "temperature: ?", "pressure: ?", "catalyst: ?" (tone `unknown`). Bottom: "air: 78 % nitrogen, but plants can't use it" (muted).

**Body:**

Crops need nitrogen, and the air is full of it. But the two atoms in $\ce{N2}$ are held by a very strong triple bond, so plants can't use it. Farmers spread fertilisers made from <b>ammonia</b>, $\ce{NH3}$.

Ammonia is made from nitrogen and hydrogen in a reversible reaction that gives out heat. To make as much as possible, as fast as possible, what temperature, pressure and catalyst should a factory use?

**Callout (concept):** Hydrogen comes from natural gas and steam; nitrogen comes from the air.

**Changes:** `+ field and fertiliser` · `+ the equation and ΔH` · `+ three unknown conditions`

**Metrics:** T = ? · p = ? · yield = ?

### Step 2 · Hot or cold? · predict

**Title:** Hot or cold for the most ammonia?

**Scene:** Field goes. The equation stays. Below it two arrows: "forward: gives out 92 kJ" (tone `result`) and "backward: takes in 92 kJ". Right: "for the most $\ce{NH3}$:" / "hot or cold?" (tone `unknown`). After the reveal: "cold" (tone `result`) and "300 °C: 63 %, 500 °C: 18 % (at 200 atm)" (size 16).

**Body:**

The forward reaction gives out heat. If you only cared about how much ammonia the equilibrium mixture holds, should the converter be hot or cold?

After the reveal:

<b>Cold.</b> Le Chatelier: heating favours the direction that takes heat in, which here is the backward one. At 200 atm the mixture holds 63 % ammonia at 300 °C but only 18 % at 500 °C.

**Changes:** `− field` · `+ which direction gives out heat` · `~ (after you answer) the yields appear`

**Metrics:** T = ? (after: lower is better for yield) · p = ? · yield = ? (after: 63 % at 300 °C, 18 % at 500 °C)

**Interaction:** `predict`: "For the most ammonia at equilibrium, the converter should be…" (a) "hot: heat makes reactions go further" — hint: "Heat makes reactions faster, not further. Which direction takes heat in?" (b) "cold: the forward reaction gives out heat" ✔ (c) "it makes no difference to the amount" — hint: "Temperature is the one change that alters K itself."

### Step 3 · Count molecules · derive

**Title:** Four molecules become two

**Scene:** Arrows go. Left: one $\ce{N2}$ and three $\ce{H2}$ molecules (`molecule` presets nitrogen and hydrogen, ball mode) with "4 gas molecules" under them; an arrow; right: two $\ce{NH3}$ (`molecule` preset ammonia) with "2 gas molecules". Below: `panel` (x 120, y 290, w 560): "fewer molecules → lower pressure", "high pressure favours the right-hand side", "high pressure: more $\ce{NH3}$" (highlighted).

**Body:**

Count the gas molecules. On the left, 1 nitrogen + 3 hydrogen = <b>4</b>. On the right, <b>2</b> ammonia. Every time the forward reaction happens, the number of molecules halves.

Squeeze the gases to a high pressure, and the equilibrium shifts to undo part of it, towards the side with fewer molecules. So <b>high pressure</b> gives more ammonia, and it also speeds the reaction up by crowding the molecules together.

**Callout (tip):** High pressure helps twice: a better yield and a faster rate. Its drawback is cost, not chemistry.

**Changes:** `− arrows` · `+ molecules on each side` · `+ what pressure does`

**Metrics:** T = lower for yield · p = higher for yield · yield = ?

### Step 4 · Yield map · explore

**Title:** Read the yield at any conditions

**Scene:** Molecules go. Left: `axes` temperature 200–600 °C, "% ammonia at equilibrium" 0–100, with the five measured points for the chosen pressure joined by a line (blue) and the chosen temperature as a highlighted dot. Right: a tall bar (`rect`, 2.4 px per %) for the chosen point with its value, and text "200 atm, 400 °C" / "36 % ammonia". Two sliders: temperature 200–600 °C (step 100) and pressure (50, 100, 200, 300 atm).

**Body:**

These are measured equilibrium yields. Drag the temperature and the pressure and read how much of the mixture is ammonia.

Cold and high pressure win: 200 °C at 300 atm gives <b>89 %</b>. Hot and low pressure lose: 600 °C at 50 atm gives only 2 %. Every reading agrees with Le Chatelier.

**Callout (insight):** The real plant runs at about 450 °C and 200 atm, where the equilibrium mixture holds only about a quarter ammonia. Why choose that?

**Changes:** `− molecules` · `+ yield graph and bar` · `+ sliders: temperature and pressure`

**Metrics:** T = 400 °C (live) · p = 200 atm (live) · yield = 36 % (live, from the table)

**Interaction:** `slider`: temperature 200–600 °C step 100; pressure snaps 50, 100, 200, 300 atm. Graph, bar, text and metrics update.

### Step 5 · Too slow · insight

**Title:** The best yield is far too slow

**Scene:** Bar goes. `axes` temperature 200–600 °C, 0–100: the 200 atm yield curve (blue, falling) and a rate curve (orange, rising steeply, "rate, shape only"). A shaded band at 400–500 °C and a dashed line at 450 °C labelled "450 °C: compromise". Labels "yield" and "rate" by their curves. Right: `panel` (x 470, y 80, w 310): "200 °C: 86 %, but very slow", "600 °C: fast, but 8 %", "450 °C: fast enough,", "roughly 25–30 %" (highlighted).

**Body:**

The yield is best when cold, but at 200 °C the molecules rarely collide hard enough, even with a catalyst. The ammonia would take far too long to form.

Hotter is faster but gives less. <b>About 450 °C</b> is the compromise: a smaller yield, made quickly. Making 25 % in a minute beats making 86 % in a week.

**Callout (concept):** In the same way, 200 atm is a compromise on cost: higher pressures need thicker steel, bigger compressors and more energy, and are more dangerous.

**Changes:** `− yield bar` · `+ yield and rate on one graph` · `+ the compromise`

**Metrics:** T = 450 °C · p = 200 atm · yield = roughly 25–30 %

### Step 6 · Iron catalyst · insight

**Title:** The catalyst gets there sooner

**Scene:** Graph goes. Left: `energyProfile` (x 90, y 60, w 380, h 300) with reactants 0, products −92, peak 230 (solid) and catalysed hump (dashed), ΔH arrow labelled "−92". Labels as separate `text`s: "$\ce{N2 + 3H2}$" at the left level and "$\ce{2NH3}$" at the right level. Right: "solid: no catalyst", "dashed: iron catalyst" (tone `result`), "lower hill: faster", "same ΔH, same yield".

**Body:**

The $\ce{N#N}$ triple bond makes the uncatalysed hill very high. Finely divided <b>iron</b> gives a route with a much lower hill: the gases stick to the iron surface, the bonds weaken, and the reaction runs fast at 450 °C.

The start and end levels stay where they are, so ΔH is still −92 kJ/mol and the equilibrium mixture is the same. The catalyst lets the plant reach it in seconds instead of years.

**Callout (warn):** The iron catalyst does not increase the yield. It speeds up the forward and backward reactions equally, so equilibrium arrives sooner, with the same amount of ammonia.

**Changes:** `− yield and rate graph` · `+ energy profile with the iron route`

**Metrics:** T = 450 °C · p = 200 atm · yield = same, sooner

### Step 7 · The loop · insight

**Title:** Nothing is wasted: the recycling loop

**Scene:** Profile goes. A flow diagram from `rect`s, `text`s and `segment` arrows: "N₂ + H₂ in" → "compressor: 200 atm" → "converter: iron, 450 °C" → "cooler". From the cooler an arrow down to "liquid ammonia out" (tone `result`), and a recycle arrow back to the compressor labelled "unreacted N₂ + H₂ recycled". Bottom: "about 15 % per pass → about 98 % overall" (size 17).

**Body:**

The gases pass through the converter too fast to reach equilibrium: only about 15 % becomes ammonia on each pass. Then they are cooled. Ammonia boils at −33 °C, so it <b>condenses</b> into a liquid and is run off.

The nitrogen and hydrogen left over go back round for another try. Removing the ammonia also pulls the equilibrium to the right. With recycling, about <b>98 %</b> of the gas ends up as ammonia.

**Callout (insight):** The heat given out by the reaction is used to warm the incoming gases, so the plant saves energy too.

**Changes:** `− energy profile` · `+ the plant as a loop`

**Metrics:** T = 450 °C · p = 200 atm · yield = 15 % per pass, 98 % overall

### Step 8 · Your turn · technique

**Title:** How much ammonia from 28 tonnes of nitrogen?

**Scene:** Loop goes. Left: `panel` "Your turn" (x 50, y 60, w 440): "$\ce{N2 + 3H2 -> 2NH3}$", "28 tonnes of $\ce{N2}$, all converted", "$\ce{N2}$ = 28.0 g/mol, $\ce{NH3}$ = 17.0 g/mol", "mass of $\ce{NH3}$ = ? tonnes". After the answer: "$2.8 \times 10^{7}$ g ÷ 28.0 = $1.0 \times 10^{6}$ mol $\ce{N2}$", "× 2 = $2.0 \times 10^{6}$ mol $\ce{NH3}$", "× 17.0 = $3.4 \times 10^{7}$ g = 34 tonnes" (highlighted). Right: a tank (`rect`) labelled "? tonnes $\ce{NH3}$", after the answer "34 tonnes $\ce{NH3}$" (tone `result`).

**Body:**

With recycling, almost all the nitrogen ends up as ammonia. A plant uses 28 tonnes of nitrogen in a day. What mass of ammonia does it make, in tonnes?

After the reveal:

28 tonnes is $2.8 \times 10^{7}$ g, which is $1.0 \times 10^{6}$ mol of $\ce{N2}$. Each $\ce{N2}$ gives two $\ce{NH3}$: $2.0 \times 10^{6}$ mol × 17.0 g/mol = <b>34 tonnes</b>. That matches the mass of the 28 t of nitrogen plus the 6 t of hydrogen it reacts with.

**Changes:** `− loop` · `+ working` · `+ ammonia tank` · `~ (after you answer) the working fills in`

**Metrics:** T = 450 °C · p = 200 atm · yield = ? (after: 34 tonnes from 28)

**Interaction:** `input`: "Mass of ammonia = … tonnes", answer 34 (tolerance 0.5). Hints: 17 → "Each $\ce{N2}$ makes two $\ce{NH3}$. Double the moles."; 56 → "Use the mass of $\ce{NH3}$, 17.0 g/mol, not 28.0."; 28 → "Mass is conserved, but hydrogen is added too. Work in moles."; other → "Moles of $\ce{N2}$ = mass ÷ 28.0; moles of $\ce{NH3}$ = twice that; mass = moles × 17.0."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Top: $\ce{N2 + 3H2 <=> 2NH3}$ ΔH = −92 kJ/mol (size 20). A `table` (x 60, y 100, columns 150, 200, 200, 200): "condition" | "best yield" | "best rate" | "chosen"; "temperature" | "low" | "high" | "450 °C"; "pressure" | "high" | "high" | "200 atm (cost)"; "catalyst" | "no effect" | "iron" | "iron"; "ammonia" | "remove it" | "—" | "condense, recycle gas".

**Body:**

- <b>Haber process</b>: $\ce{N2 + 3H2 <=> 2NH3}$, ΔH = −92 kJ/mol.
- Low temperature favours ammonia (exothermic), but is too slow: <b>450 °C</b> is a compromise.
- High pressure favours ammonia (4 molecules → 2) and speeds it up: <b>200 atm</b> is a compromise on cost and safety.
- An <b>iron catalyst</b> makes it fast enough; it does not change the yield.
- Ammonia is condensed out and the leftover gases recycled, so nearly all of them are used.

**Callout (next):** Next module: acids and bases as equilibria, where K tells you how strong an acid is.

**Changes:** `− working` · `+ the conditions table`

**Metrics:** T = 450 °C · p = 200 atm · yield = about 15 % per pass, 98 % overall

## Recap

- $\ce{N2 + 3H2 <=> 2NH3}$, ΔH = −92 kJ/mol; 4 gas molecules → 2.
- Yield is best at low temperature and high pressure (Le Chatelier).
- Rate needs a higher temperature and a catalyst: about 450 °C, iron.
- Pressure about 200 atm balances yield against cost and safety.
- Liquid ammonia is removed; unreacted gases are recycled.

## Practice

1. Why does raising the pressure increase the yield of ammonia? — **Answer:** the right-hand side has fewer gas molecules — _Why:_ 4 molecules become 2, so the equilibrium shifts right to reduce the pressure.
2. Why isn't the Haber process run at 200 °C, where the yield is 86 % at 200 atm? — **Answer:** the reaction would be far too slow — _Why:_ few collisions have enough energy, even with the catalyst.
3. What does the iron catalyst do to the percentage of ammonia at equilibrium? — **Answer:** nothing — _Why:_ it speeds up both directions equally; the equilibrium is reached sooner.
4. From the table, what is the equilibrium yield at 400 °C and 100 atm? What happens if the pressure is raised to 300 atm? — **Answer:** 25 %; it rises to 47 % — _Why:_ higher pressure favours the side with fewer molecules.
5. How much heat is given out when 34 tonnes of ammonia form? — **Answer:** about $9.2 \times 10^{7}$ kJ — _Why:_ 34 t = $2.0 \times 10^{6}$ mol $\ce{NH3}$; 92 kJ per 2 mol, so $1.0 \times 10^{6} \times 92 = 9.2 \times 10^{7}$ kJ.

## Visuals needed

- Field, sack, tank and flow diagram from `rect`, `text` and `segment` (no kit entity for plant equipment).
- `molecule` presets nitrogen, hydrogen and ammonia.
- `axes` + `plot` for equilibrium yields (data table) and a rate curve; framed `polygon` for the compromise band.
- `energyProfile` with a catalysed route; reactant and product labels as separate `text`s.
- `table` for the recap.

## Next up

`bronsted-lowry`: acids and bases seen as proton transfers, many of them equilibria, where everything about K and Le Chatelier applies again.
