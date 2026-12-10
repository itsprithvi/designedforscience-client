---
id: le-chatelier
module: 12-kinetics-and-equilibrium
title: 'Le Chatelier: push and it pushes back'
summary: The same sealed tube of brown gas turns pale in ice and dark brown in hot water. Learn the one principle that predicts how any equilibrium responds when you change it.
level: intermediate
minutes: 10
requires: [equilibrium-constant]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Le Chatelier: push and it pushes back

## Why this matters

Factories that make ammonia, sulfuric acid and fertilisers need as much product as possible from each equilibrium. Your blood relies on equilibria shifting to carry oxygen up a mountain. One rule, Le Chatelier's principle, predicts which way an equilibrium moves when you add something, squeeze it or heat it, and Q and K explain why it works.

## Goals

1. State Le Chatelier's principle and apply it to a change in concentration (ticks at step 2)
2. Explain a shift using Q and K (ticks at step 3)
3. Predict the effect of pressure from the number of gas molecules on each side (ticks at step 4)
4. Predict the effect of temperature from the sign of ΔH, and say that only temperature changes K (ticks at step 6)

## Misconceptions this lesson fixes

- **The equilibrium shifts all the way back to where it was** → after adding SCN⁻, Q goes from 50 back to 100, but the new mixture is different (step 3).
- **Squeezing a gas pushes it towards the side with more molecules** → it shifts to the side with fewer, $\ce{N2O4}$ (step 4).
- **Heating always gives more product** → heating favours the endothermic direction, which can be backwards (step 5).
- **A catalyst gives more product at equilibrium** → it reaches the same mixture sooner (step 6).

## Metrics (HUD)

| key    | label  | meaning                                  |
| ------ | ------ | ---------------------------------------- |
| change | Change | what you did to the equilibrium          |
| shift  | Shift  | which way the equilibrium moved          |
| K      | K      | whether the equilibrium constant changed |

Checked values (python3): $\ce{Fe^3+ + SCN- <=> [Fe(SCN)]^2+}$ (charge +3 − 1 = +2). Illustrative $K_c$ = 100 dm³/mol: equilibrium 0.010 each → 0.010 ÷ (0.010 × 0.010) = 100. Raise $[\ce{SCN-}]$ to 0.020: Q = 0.010 ÷ (0.010 × 0.020) = 50 < 100. New equilibrium: solve (0.010 + x) ÷ ((0.010 − x)(0.020 − x)) = 100 → x = 0.0027: $[\ce{[Fe(SCN)]^2+}]$ = 0.0127 (0.013), $[\ce{Fe^3+}]$ = 0.0073, $[\ce{SCN-}]$ = 0.0173 (0.017); check 0.01268 ÷ (0.00732 × 0.01732) = 100. $\ce{N2O4 <=> 2NO2}$, ΔH = +57 kJ/mol (forward endothermic); 1 gas molecule on the left, 2 on the right. Tube model (12 $\ce{N2O4}$ worth of atoms, as in dynamic-equilibrium): ice 11 $\ce{N2O4}$ + 2 $\ce{NO2}$; room 9 + 6; hot 6 + 12 (11 + 1 = 9 + 3 = 6 + 6 = 12). Squeeze to half volume (model): 9 + 6 → about 10 + 4 (10 + 2 = 12); $\ce{NO2}$ per unit volume 6 → 4 ÷ 0.5 = 8, so still darker than before. $\ce{2SO2 + O2 <=> 2SO3}$ (S 2, O 6), ΔH = −196 kJ/mol; 3 gas molecules → 2. Practice: Q = 0.010 ÷ (0.040 × 0.010) = 25.

## Storyboard

### Step 1 · Hot and cold · problem

**Title:** Why does the same gas change colour?

**Scene:** Two beakers (`glass` beaker 150 × 140, bases at x 200 and 560, y 330): left with pale blue water "ice water, 0 °C", right with warm water "hot water, 80 °C". In each stands a sealed tube (`glass` tube with stopper) of the brown gas: pale in the ice, dark brown in the hot water. Top: $\ce{N2O4 <=> 2NO2}$ and "Why?" (tone `unknown`).

**Body:**

Take two sealed tubes of the brown gas from the last lessons, $\ce{N2O4}$ and $\ce{NO2}$ at equilibrium. Stand one in ice water and one in hot water.

The cold tube turns almost colourless. The hot one turns <b>dark brown</b>. Move them back to room temperature and both return to the same pale brown. The equilibrium has moved, and moved back. Why?

**Callout (concept):** Recall: $\ce{N2O4}$ is colourless, $\ce{NO2}$ is brown. More brown means more $\ce{NO2}$.

**Changes:** `+ tube in ice water` · `+ tube in hot water` · `+ the question`

**Metrics:** change = cool / heat · shift = ? · K = ?

### Step 2 · Add a reactant · explore

**Title:** Add more, and it uses some up

**Scene:** Beakers go. Left: one beaker (`glass` beaker 160 × 150, base (200, 340)) of the blood-red solution. Top: $\ce{Fe^3+ + SCN- <=> [Fe(SCN)]^2+}$ (size 20) with "pale yellow + colourless ⇌ blood red" (muted) under it. Right: `text` lines: "at equilibrium" / "colour: orange-red". A toggle picks "As it is", "Add SCN⁻" (deeper red; "shifts right →", tone `result`; "uses up some SCN⁻") and "Add Fe³⁺" (deeper red; "shifts right →"; "uses up some Fe³⁺").

**Body:**

Iron(III) ions and thiocyanate ions join into a blood-red ion. A few drops of each in water give an orange-red equilibrium mixture. Switch between adding more of one reactant or the other.

Either way the solution turns <b>deeper red</b>: the equilibrium shifts right and uses up part of what you added. This is <b>Le Chatelier's principle</b>: change an equilibrium, and it shifts to undo part of the change.

**Callout (tip):** Safe in class: dilute solutions, a few drops in a test tube, goggles on.

**Changes:** `− hot and cold tubes` · `+ the iron thiocyanate equilibrium` · `+ switch: what to add`

**Metrics:** change = none (live: add SCN⁻; add Fe³⁺) · shift = — (live: right, both) · K = same

**Interaction:** `toggle`: "As it is", "Add SCN⁻", "Add Fe³⁺". Colour, text and metrics update.

### Step 3 · Why it shifts · derive

**Title:** Q drops below K, so it goes forward

**Scene:** Left: the beaker, deep red. Right: `panel` "$K_c$ = 100" (x 330, y 60, w 450): "at equilibrium: $0.010 \div (0.010 \times 0.010) = 100$", "add $\ce{SCN-}$: its concentration → 0.020", "$Q = 0.010 \div (0.010 \times 0.020) = 50$", "$Q < K_c$: forward reaction wins", "new: $[\ce{[Fe(SCN)]^2+}]$ 0.013, $[\ce{Fe^3+}]$ 0.0073, $[\ce{SCN-}]$ 0.017" (highlighted).

**Body:**

Le Chatelier isn't magic; it follows from $K_c$. Before, the ratio equals $K_c$ = 100. Doubling $[\ce{SCN-}]$ doubles the bottom of the fraction, so $Q$ drops to 50.

$Q < K_c$, so the forward reaction runs faster than the backward one until the ratio is back to 100. That makes more red ion and uses up some $\ce{SCN-}$, but <b>not all</b> of the extra: it ends at 0.017, not 0.010.

**Callout (insight):** K is the same before and after. The concentrations rearrange themselves to fit it.

**Changes:** `~ beaker stays deep red` · `+ the Q and K working`

**Metrics:** change = add SCN⁻ · shift = right, Q 50 → 100 · K = 100, same

### Step 4 · Squeeze it · predict

**Title:** Squeeze the brown gas into half the space

**Scene:** Panel goes. A gas syringe drawn from `rect`s (barrel x 60–700, y 150–300; plunger pushed in so the gas fills x 60–380) holding the particle model: 9 $\ce{N2O4}$ pairs (grey) and 6 $\ce{NO2}$ (brown `counter`s), crowded. Above: $\ce{N2O4 <=> 2NO2}$, "1 molecule ⇌ 2 molecules". Under it: "just squeezed: 9 $\ce{N2O4}$, 6 $\ce{NO2}$" and "then: ?" (tone `unknown`). After the reveal: two $\ce{NO2}$ pair up into one $\ce{N2O4}$; "then: 10 $\ce{N2O4}$, 4 $\ce{NO2}$" (tone `result`) and "fewer molecules, less pressure" appears.

**Body:**

Push the plunger of a sealed gas syringe so the mixture has half the space. At first the gas looks darker, because the same molecules are squashed together. Then the colour changes a little. Which way does the equilibrium shift?

After the reveal:

<b>Towards $\ce{N2O4}$</b>, the side with fewer molecules. One $\ce{N2O4}$ fills the space of two $\ce{NO2}$, so pairing up lowers the pressure, undoing part of the squeeze.

The gas gets a little paler, but stays darker than before you pushed: the shift only undoes <b>part</b> of the change.

**Changes:** `− beaker and working` · `+ syringe of brown gas, squeezed` · `~ (after you answer) some NO₂ pairs up`

**Metrics:** change = half the volume · shift = ? (after: left, fewer molecules) · K = same

**Interaction:** `predict`: "After the squeeze, the equilibrium shifts towards…" (a) "$\ce{NO2}$, because squeezing pushes molecules apart" — hint: "Splitting makes more molecules, which would push the pressure up even more. Which side would ease it?" (b) "$\ce{N2O4}$, the side with fewer molecules" ✔ (c) "neither: K stays the same, so nothing shifts" — hint: "K stays the same, but squeezing changes every concentration, so Q no longer equals K." (d) "all the way to $\ce{N2O4}$" — hint: "The shift undoes only part of the squeeze. Both gases are still there."

### Step 5 · Heat it · explore

**Title:** Heat favours the direction that takes heat in

**Scene:** Syringe goes. Left: a box (`rect` outline x 60–420, y 80–330) with the particle model; right: the sealed tube with its colour. Top: $\ce{N2O4 <=> 2NO2}$ "ΔH = +57 kJ/mol" (forward takes heat in). Right: "room temperature", "9 $\ce{N2O4}$, 6 $\ce{NO2}$", "pale brown". A toggle picks "Ice water" (11 + 2, "almost colourless", "shifts left: gives out heat") , "Room" (9 + 6) or "Hot water" (6 + 12, "dark brown", "shifts right: takes in heat"; tone `result`).

**Body:**

Splitting $\ce{N2O4}$ into $\ce{NO2}$ breaks a bond, so it <b>takes in heat</b>: ΔH = +57 kJ/mol. Joining gives that heat out. Switch the temperature.

Heat it and the equilibrium shifts the way that uses up heat: more $\ce{NO2}$, darker brown. Cool it and it shifts the way that gives heat out: more $\ce{N2O4}$, almost colourless. That explains the two tubes.

**Callout (tip):** For an exothermic forward reaction (ΔH negative) it is the other way round: heating shifts it backwards, to the reactants.

**Changes:** `− syringe` · `+ particle box and tube` · `+ switch: temperature`

**Metrics:** change = room temperature (live: cool; heat) · shift = — (live: left; right) · K = 4 in the model (live: smaller; bigger)

**Interaction:** `toggle`: "Ice water", "Room", "Hot water". Particles, tube colour, text and metrics update.

### Step 6 · What changes K · insight

**Title:** Only temperature changes K

**Scene:** Box goes. A `table` (x 60, y 70, columns 230, 240, 150): "change" | "shift" | "K?"; "add a reactant" | "forward, uses some up" | "same"; "remove a product" | "forward, makes more" | "same"; "raise the pressure" | "to fewer gas molecules" | "same"; "heat it" | "the endothermic way" | "changes" (row highlighted); "add a catalyst" | "no shift, only faster" | "same".

**Body:**

Concentration and pressure changes move the mixture away from K, and it shifts back to fit the <b>same</b> K. Temperature is different: it changes K itself, so the equilibrium settles somewhere new.

A catalyst speeds up the forward and backward reactions by the same factor. The mixture reaches equilibrium sooner, but it is the <b>same</b> mixture.

**Callout (warn):** A catalyst never shifts an equilibrium or gives more product. And a shift only undoes part of a change: the new mixture is never exactly the old one.

**Changes:** `− particle box` · `+ table of changes`

**Metrics:** change = any · shift = to undo part of it · K = changes only with temperature

### Step 7 · Your turn · technique

**Title:** More sulfur trioxide, please

**Scene:** Table goes. Top: $\ce{2SO2 + O2 <=> 2SO3}$ (size 20) and "ΔH = −196 kJ/mol" and "3 gas molecules → 2". Six `card`s in two rows of three (x 160, 400, 640; y 200, 290): "raise the pressure", "lower the pressure", "heat it", "cool it", "add a catalyst", "remove SO₃". Tapped cards turn tone `given`; after all three right ones are tapped they turn `result` with a one-line reason under each.

**Body:**

Sulfuric acid is made from sulfur trioxide, which forms in this equilibrium. The forward reaction gives out heat, and turns 3 gas molecules into 2. Tap <b>every</b> change that gives more $\ce{SO3}$ at equilibrium.

After the reveal:

Raising the pressure favours the side with fewer molecules; cooling favours the exothermic direction; removing $\ce{SO3}$ makes the reaction replace some. A catalyst only gets there faster.

**Changes:** `− table` · `+ the sulfur trioxide equilibrium` · `+ six changes to tap`

**Metrics:** change = your choice · shift = ? (after: right for 3 of them) · K = ? (after: only cooling changes it)

**Interaction:** `tap` (many): answer "raise the pressure", "cool it", "remove SO₃". Hints: "lower the pressure" → "Fewer molecules are on the right. Lower pressure favours the side with more."; "heat it" → "The forward reaction gives out heat. Heating favours the backward direction."; "add a catalyst" → "A catalyst gets to the same mixture sooner. It doesn't shift it."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: big `text` "push → it pushes back" (size 26) at (210, 120) and $\ce{N2O4 <=> 2NO2}$ under it. Right: `panel` "Rules" (x 420, y 60, w 360): "add: it uses some up", "remove: it makes more", "pressure up: fewer gas molecules", "heat: the endothermic way", "catalyst: no shift; only T changes K".

**Body:**

- <b>Le Chatelier's principle</b>: change an equilibrium and it shifts to undo part of the change.
- Add a substance and the equilibrium uses some up; remove one and it makes more.
- Raise the pressure and it shifts to the side with fewer gas molecules.
- Heat it and it shifts in the endothermic direction; cool it, the exothermic direction.
- Only temperature changes K. A catalyst changes no position, only the speed.

**Callout (next):** Next: the Haber process, where all of this decides how the world makes ammonia.

**Changes:** `− cards` · `+ the principle` · `+ rules`

**Metrics:** change = push · shift = pushes back · K = only T changes it

## Recap

- Le Chatelier: a system at equilibrium responds to a change by shifting to oppose part of it.
- Concentration: add → shifts away from it; remove → shifts towards it. K unchanged (Q moves away from K, then back).
- Pressure (gases): higher pressure → side with fewer gas molecules. K unchanged.
- Temperature: higher T → endothermic direction. K changes.
- Catalyst: no shift; equilibrium reached sooner.

## Practice

1. Does raising the pressure shift $\ce{H2 + I2 <=> 2HI}$? — **Answer:** no — _Why:_ 2 gas molecules on each side, so neither side lowers the pressure.
2. $\ce{N2O4 <=> 2NO2}$ has ΔH = +57 kJ/mol. What happens to the colour when the tube is cooled? — **Answer:** it gets paler — _Why:_ cooling favours the exothermic direction, $\ce{2NO2 -> N2O4}$, so there is less brown $\ce{NO2}$.
3. In $\ce{N2 + 3H2 <=> 2NH3}$, ammonia is removed as it forms. Which way does the equilibrium shift? — **Answer:** to the right — _Why:_ removing a product makes the reaction replace some of it.
4. Which of these changes $K_c$: adding a catalyst, raising the temperature, adding more reactant? — **Answer:** raising the temperature — _Why:_ only temperature changes K; the others only move the mixture.
5. In the iron thiocyanate equilibrium ($K_c$ = 100), each concentration is 0.010 mol/dm³. $[\ce{Fe^3+}]$ is raised to 0.040. Find Q and say which way it goes. — **Answer:** Q = 25; forward, deeper red — _Why:_ 0.010 ÷ (0.040 × 0.010) = 25 < 100.

## Visuals needed

- `glass` beakers with sealed `glass` tubes of brown gas (colour strength by alpha).
- `glass` beaker whose liquid colour deepens (CSS reds).
- A gas syringe from `rect`s; `counter` pairs ($\ce{N2O4}$) and singles ($\ce{NO2}$).
- `table` of changes; `card`s for the tap step.

## Next up

`haber-process`: choosing the temperature, pressure and catalyst for $\ce{N2 + 3H2 <=> 2NH3}$, balancing yield against rate and cost.
