---
id: first-law
module: 11-thermodynamics
title: Internal energy and the first law
summary: Burn methane in open air and in a sealed steel bomb and you get slightly different amounts of heat. Follow heat and work in and out of a gas, and find out what ΔH really measures.
level: intermediate
minutes: 10
requires: [calorimetry]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Internal energy and the first law

## Why this matters

Food labs and fuel labs measure heat in a "bomb calorimeter": the fuel burns inside a sealed steel container sunk in water. Burn 1 mol of methane in a bomb and you get 885.3 kJ of heat. Burn it in open air, as in a gas stove, and you get 890.3 kJ. Same reaction, same start and finish, so where do the extra 5 kJ come from? The answer is work, and it shows exactly what ΔH means.

## Goals

1. Name the two ways to change a system's internal energy: heat and work (ticks at step 2)
2. Use the first law, ΔU = q + w, with the right signs (ticks at step 4)
3. Find the work done when a gas expands: w = −pΔV (ticks at step 5)
4. Explain why ΔH is the heat at constant pressure and ΔU the heat at constant volume, and convert between them with Δn RT (ticks at step 7)

## Misconceptions this lesson fixes

- **Only heat can change a substance's energy** → pushing a piston in warms a gas just as heating does (step 2).
- **When a gas expands, its work adds to its energy** → work done by the gas is energy leaving it: w = −40 J, so ΔU = +60 J, not +140 J (step 4).
- **ΔH and ΔU are the same thing** → they differ by the work of pushing the air back, pΔV; for methane 4.95 kJ/mol (step 7).
- **In a sealed container you measure ΔH** → nothing can move, so no work is done and the heat is ΔU (step 6).

## Metrics (HUD)

| key | label  | meaning                                                    |
| --- | ------ | ---------------------------------------------------------- |
| q   | Heat q | heat flowing into the system (negative if it flows out)    |
| w   | Work w | work done on the system (negative if the system does work) |
| du  | ΔU     | change in internal energy, ΔU = q + w                      |

Checked values (python3; R = 8.31 J/(mol K), T = 298 K, 1 kPa × 1 dm³ = 1 J as in `ideal-gas-equation`). Piston: q = +100 J, w = 0 → ΔU = +100; q = 0, w = +100 → +100; both → +200. Expansion: 100 kPa × 0.40 dm³ = 40 J; w = −40 J; ΔU = 100 − 40 = +60 J (mistakes: +140, +100). RT = 8.31 × 298 = 2476 J = 2.48 kJ/mol. Methane, $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$, ΔH = −890.3 kJ/mol (from `formation-and-combustion`): Δn(gas) = 1 − 3 = −2; ΔU = −890.3 − (−2)(2.476) = −890.3 + 4.95 = −885.3 kJ/mol; in open air w = +4.95 kJ, q = −890.3 kJ, q + w = −885.35. Ethanol, $\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}$, ΔH = −1366.7: Δn = 2 − 3 = −1; ΔU = −1366.7 + 2.48 = −1364.2. Mistakes: Δn sign wrong −1369.2; water as gas (Δn = +2) −1371.7; RT in J (2476) +1109.3. Practice: 250 − 100 = +150 J; 80 − 30 = +50 J; 100 × 2.0 = 200 J → w = −200 J; hydrogen −285.8 + 1.5 × 2.476 = −282.1; limestone 178.3 − 2.476 = +175.8 kJ/mol.

## Storyboard

### Step 1 · Bomb or open air · problem

**Title:** Same reaction, different heat?

**Scene:** Top: equation `text` $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$ (x 400, y 40). Left: "Open air" (x 180, y 85) over a Bunsen `burner` (base (180, 330), blue flame); "heat out: 890.3 kJ/mol" (x 180, y 380). Right: "Sealed steel bomb" (x 600, y 85) over a water bath (`glass` beaker, base (600, 340), w 200, h 200) with a steel bomb inside (`rect`, x 560–640, y 220–320, ink); "heat out: ?" (x 600, y 395, `unknown`).

**Body:**

Burn 1 mol of methane in open air, as on a gas stove, and 890.3 kJ of heat comes out. Burn it in a <b>bomb calorimeter</b>, a sealed steel container sunk in water, and you measure a little less.

The reaction starts and ends with the same substances. So why should the heat be different? To find out, we need the second way energy can move: work.

**Callout (concept):** Bomb calorimeters are how food labels get their calorie values: a small sample burns in pure oxygen inside the thick steel bomb.

**Changes:** `+ the methane equation` · `+ burning in open air` · `+ burning in a sealed bomb`

**Metrics:** q = ? · w = ? · du = ?

### Step 2 · Heat or push · explore

**Title:** Two ways to give a gas energy

**Scene:** The burner and bomb go. Left: a cylinder (`segment` walls x 120 and 320, y 100–360, base y 360) closed by a piston (`rect`, x 122–318, 16 thick) holding gas (`particleBox`, heat 2, 14 particles, `error`). Heat arrows (three `segment`s, `error`, y 410 → 372) with "heat in" (x 340, y 395) when heating; a push arrow (`segment`, x 160, down onto the piston, `accent`) with "push" when pushing. Right: a `panel` (x 420, y 100, w 355) titled "Energy of the gas": "Heat in, $q$: …", "Work done on it, $w$: …", "Change, $\Delta U$: …" (highlighted). A `toggle` picks:

- **Heat it:** piston at y 170; heat arrows; q +100 J, w 0 J, ΔU +100 J.
- **Push the piston:** piston slides down to y 220; push arrow; q 0 J, w +100 J, ΔU +100 J.
- **Both:** piston at y 220; both arrows; q +100 J, w +100 J, ΔU +200 J.

**Body:**

The <b>internal energy</b>, $U$, of a system is all the energy inside it: the motion of its particles and the energy held in their bonds. Like enthalpy, it can't be measured itself, only its change, $\Delta U$.

Switch between the three. You can raise the gas's energy by <b>heating</b> it, or by <b>doing work</b> on it: pushing the piston in squeezes the particles and speeds them up. A bicycle pump gets warm this way.

**Callout (insight):** Heat is energy that flows because of a temperature difference. Work is energy passed on by a force moving something, like a piston.

**Changes:** `− burner and bomb` · `+ gas in a cylinder with a piston` · `+ energy card` · `+ switch: heat, push, both`

**Metrics:** q = +100 J · w = 0 J · du = +100 J (push: 0 J · +100 J · +100 J; both: +100 J · +100 J · +200 J)

**Interaction:** `toggle`: "Heat it", "Push the piston", "Both" (starts at Heat it). The piston, arrows, card and metrics update.

### Step 3 · The first law · derive

**Title:** ΔU = q + w

**Scene:** The cylinder stays as in "Both" (heat and push arrows). The `panel` is retitled "The first law": "Energy can't be made or destroyed", "Heat into the gas: $q$", "Work done on the gas: $w$", "$\Delta U = q + w$" (highlighted), "Energy in: + energy out: −".

**Body:**

Energy can't be made or destroyed, so the gas's internal energy changes by exactly what goes in as heat plus what goes in as work: <b>$\Delta U = q + w$</b>. This is the <b>first law of thermodynamics</b>.

As with ΔH, everything is counted from the system's point of view. Heat flowing in or work done on the system is positive. Heat flowing out, or work the system does on its surroundings, is negative.

**Callout (warn):** Some physics and engineering books write ΔU = q − w, where w is the work done <b>by</b> the gas. It is the same law with w counted the other way. NCERT and IUPAC use ΔU = q + w, as here.

**Changes:** `~ the cylinder shows heat and push together` · `~ the card becomes the first law`

**Metrics:** q = +100 J · w = +100 J · du = +200 J

### Step 4 · Gas pushes back · predict

**Title:** The gas expands: what is ΔU?

**Scene:** The cylinder with the piston risen to y 110; heat arrows below; an arrow (`segment`, x 160, up from the piston, `accent`) labelled "pushes the air back: 40 J" (x 175, y 70). The `panel` (x 420, y 100, w 355) titled "Energy of the gas": "Heat in, $q$: +100 J", "Work done on it, $w$: ?", "Change, $\Delta U$: ?" (highlighted). After the reveal: "$w$: −40 J" and "$\Delta U$: +60 J".

**Body:**

Now heat the gas with 100 J, but let the piston move. The gas expands and pushes the piston up against the air outside, doing 40 J of work on the air.

What is the change in the gas's internal energy?

After the reveal:

The gas did the work, so 40 J of energy left it: $w = -40$ J. Then $\Delta U = q + w = 100 - 40 = $ <b>+60 J</b>. Only 60 J of the heat stays in the gas.

**Changes:** `~ the piston rises` · `~ the push arrow turns upward: the gas pushes the air` · `~ (after you answer) w and ΔU`

**Metrics:** q = +100 J · w = ? · du = ? (after the reveal: w = −40 J · du = +60 J)

**Interaction:** `predict`: "The gas takes in 100 J of heat and does 40 J of work pushing the air back. ΔU is…" Choices: (a) "+140 J: heat and work both add energy" (b) "+100 J: only heat changes the energy" (c) "+60 J" ✔. Hint for (a): "Here the gas does the work, so energy leaves it: w = −40 J." Hint for (b): "Work counts too. Pushing the air back used up 40 J of the gas's energy."

### Step 5 · Work of expanding · derive

**Title:** Work done by a gas: $p\Delta V$

**Scene:** The same cylinder; a dashed `rect` shows the piston's old place (y 170); a dimension `segment` (both arrows, x 345, y 170 → 110) labelled "$d$"; "area $A$" (x 220, y 92). The `panel` (x 420, y 80, w 355) titled "Work against the air": "Force on the piston: $F = pA$", "Work = force × distance = $pAd$", "$Ad = \Delta V$, so the gas does $p\Delta V$", "Work done on the gas: $w = -p\Delta V$", "$w = -100 \text{ kPa} \times 0.40 \text{ dm}^3$", "$= -40$ J" (highlighted).

**Body:**

The air presses on the piston with force $F = pA$: pressure times area. Moving the piston a distance $d$ takes work $F \times d = pAd$. But $A \times d$ is the extra volume, $\Delta V$. So a gas expanding against pressure $p$ does work $p\Delta V$.

That work leaves the gas, so <b>$w = -p\Delta V$</b>. Against 100 kPa (about the air's pressure), growing by 0.40 dm³: $w = -100 \times 0.40 = -40$ J.

**Callout (tip):** From the ideal gas lesson: 1 kPa × 1 dm³ = 1 J. So kPa times dm³ gives joules directly.

**Changes:** `+ the piston's old place, dashed` · `+ distance d and area A` · `~ the card becomes the work working`

**Metrics:** q = +100 J · w = −40 J · du = +60 J

### Step 6 · ΔH: heat at fixed p · insight

**Title:** Open cup measures ΔH; sealed bomb measures ΔU

**Scene:** The cylinder goes. Centre: big `text` "$H = U + pV$" (x 400, y 200, `result`). Left column (x 200): "Open: constant pressure" (y 80), a coffee-cup `glass` beaker (base (200, 320), w 140, h 150), "gas can push the air back" (y 355), "heat measured = ΔH" (y 395, `result`). Right column (x 600): "Sealed: constant volume" (y 80), the bomb in its water bath (`glass` beaker w 140, h 150, steel `rect` inside), "nothing can move: $w = 0$" (y 355), "heat measured = ΔU" (y 395, `result`).

**Body:**

Enthalpy is defined as $H = U + pV$. In an open beaker the pressure stays fixed, so $\Delta H = \Delta U + p\Delta V$. And by the first law, the heat is $q = \Delta U - w = \Delta U + p\Delta V$. They are the same: <b>at constant pressure, the heat is ΔH</b>. That is why the coffee-cup calorimeter gave ΔH.

In a sealed steel bomb the volume can't change, so no work is done: $w = 0$ and <b>the heat is ΔU</b>.

**Callout (concept):** This is the "heat flow at constant pressure" from the first lesson of this module. Now you know why: enthalpy adds the work of pushing the air back to the internal energy.

**Changes:** `− cylinder` · `+ H = U + pV` · `+ open cup and sealed bomb side by side`

**Metrics:** q = +100 J · w = −40 J · du = +60 J

### Step 7 · Bomb versus air · derive

**Title:** ΔH − ΔU = Δn(gas) RT

**Scene:** The cups go. Top: equation `text` $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$ (x 400, y 60); muted "gas: 1 + 2 = 3 mol" (x 250, y 105) and "gas: 1 mol (water is liquid)" (x 570, y 105). A `panel` (x 110, y 140, w 580) titled "From ΔH to ΔU": "$\Delta H - \Delta U = p\Delta V = \Delta n_\text{gas} RT$", "$\Delta n_\text{gas} = 1 - 3 = -2$", "$RT = 8.31 \times 298 = 2476$ J $= 2.48$ kJ", "$\Delta U = -890.3 - (-2)(2.48)$", "$\Delta U = -885.3$ kJ/mol" (highlighted).

**Body:**

For gases, $pV = nRT$, so the volume change is set by the change in moles of gas: $p\Delta V = \Delta n_\text{gas} RT$. Burning methane turns 3 mol of gas into 1 mol, so $\Delta n_\text{gas} = -2$.

$\Delta U = \Delta H - \Delta n_\text{gas} RT = -890.3 + 4.95 = $ <b>−885.3 kJ/mol</b>: the heat the bomb measures. In open air the gas shrinks and the atmosphere pushes in, doing 4.95 kJ of work on the system, which comes out as extra heat: 890.3 kJ.

**Callout (insight):** The difference is under 1 %. When the moles of gas don't change, ΔH and ΔU are equal.

**Changes:** `− cups` · `+ the methane equation with gas moles counted` · `+ working from ΔH to ΔU`

**Metrics:** q = −890.3 kJ (open air) · w = +4.95 kJ · du = −885.3 kJ/mol

### Step 8 · Your turn: ethanol · technique

**Title:** What does a bomb measure for ethanol?

**Scene:** The working goes. Top: equation `text` $\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}$ (x 400, y 70). `text` rows: "$\Delta_c H^\circ = -1366.7$ kJ/mol" (y 130), "$RT = 2.48$ kJ/mol at 298 K" (y 170), "$\Delta U = ?$" (y 220, `unknown`). After the reveal, a `panel` (x 150, y 260, w 500): "$\Delta n_\text{gas} = 2 - 3 = -1$", "$\Delta U = -1366.7 - (-1)(2.48)$", "$= -1364.2$ kJ/mol" (highlighted).

**Body:**

Ethanol's enthalpy of combustion is −1366.7 kJ/mol. What heat change would a bomb calorimeter measure, that is, what is ΔU?

Hint: count the moles of gas on each side. Ethanol and water are liquids.

After the reveal:

Gas goes from 3 mol to 2 mol: $\Delta n_\text{gas} = -1$. $\Delta U = -1366.7 + 2.48 = $ <b>−1364.2 kJ/mol</b>, a little less heat than in open air.

**Changes:** `− methane working` · `+ ethanol data` · `~ (after you answer) the working`

**Metrics:** q = ? · w = ? · du = ? (after the reveal: q = −1366.7 kJ (open air) · w = +2.48 kJ · du = −1364.2 kJ/mol)

**Interaction:** `input`: "ΔU in kJ/mol (include the sign)". Answer −1364.2, tolerance 0.1. Hint for −1369.2: "Check the sign: Δn is −1, so −Δn RT = +2.48." Hint for −1371.7: "Water is a liquid at 298 K. Count only CO₂ and O₂: 2 − 3 = −1." Hint for 1109.3: "RT is 2476 J, which is 2.48 kJ. Use kJ throughout." Other answers: "ΔU = ΔH − Δn(gas) RT, with Δn(gas) = 2 − 3."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The ethanol rows go. Four `text` lines (x 400): "$\Delta U = q + w$" (y 100, size 28, `result`), "$w = -p\Delta V$" (y 180), "$\Delta H = \Delta U + p\Delta V$: heat at constant pressure" (y 250), "$\Delta H = \Delta U + \Delta n_\text{gas} RT$" (y 320).

**Body:**

- <b>Internal energy</b>, U: all the energy inside a system. It changes by heat and by work.
- <b>First law:</b> $\Delta U = q + w$, counting energy into the system as positive.
- A gas expanding against pressure p does work: $w = -p\Delta V$.
- $H = U + pV$: at constant pressure the heat is ΔH; at constant volume (a bomb) it is ΔU.
- $\Delta H = \Delta U + \Delta n_\text{gas} RT$; they are equal when the moles of gas don't change.

**Callout (next):** This finishes energetics. Next module: how fast reactions go, and how far.

**Changes:** `− ethanol data` · `+ the four rules`

**Metrics:** q = −890.3 kJ (open air) · w = +4.95 kJ · du = −885.3 kJ/mol

## Recap

- Internal energy U changes by heat q and work w: ΔU = q + w (first law).
- Energy into the system is positive; energy out is negative.
- Work done on a gas: w = −pΔV (kPa × dm³ = J).
- H = U + pV, so ΔH is the heat at constant pressure; ΔU is the heat at constant volume.
- ΔH = ΔU + Δn(gas)RT.

## Practice

1. A gas takes in 250 J of heat and does 100 J of work on its surroundings. Find ΔU. — **Answer:** +150 J — _Why:_ q = +250, w = −100; ΔU = 250 − 100 = +150.
2. A gas is squeezed by 80 J of work and gives out 30 J of heat. Find ΔU. — **Answer:** +50 J — _Why:_ w = +80, q = −30; ΔU = 80 − 30 = +50.
3. A gas expands by 2.0 dm³ against a pressure of 100 kPa. Find w. — **Answer:** −200 J — _Why:_ w = −pΔV = −100 × 2.0 = −200 J (kPa × dm³ = J).
4. Hydrogen burns: $\ce{H2(g) + 1/2O2(g) -> H2O(l)}$, ΔH = −285.8 kJ/mol. Find ΔU at 298 K. — **Answer:** −282.1 kJ/mol — _Why:_ Δn(gas) = 0 − 1.5 = −1.5; ΔU = −285.8 − (−1.5)(2.476) = −285.8 + 3.7 = −282.1.
5. Making chuna, $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, has ΔH = +178.3 kJ/mol. Find ΔU at 298 K, and say why it is smaller. — **Answer:** +175.8 kJ/mol — _Why:_ Δn(gas) = +1; ΔU = 178.3 − 2.48 = +175.8. In open air the new CO₂ must push the air back, which costs 2.48 kJ more than in a sealed container.

## Visuals needed

- `burner` (Bunsen) and `glass` beakers; a steel bomb as a `rect` inside a water bath.
- Cylinder and piston (built from math-2d): `segment` walls, `rect` piston that slides (stable id), `particleBox` gas whose height follows the piston, heat and push arrows as `segment`s.
- Dimension marker: double-headed `segment` with label; dashed `rect` for the piston's old place.
- `panel`: the energy card, the first law, the work working, ΔH to ΔU.

## Next up

`rate-of-reaction` (next module): energetics says whether a reaction can go; kinetics asks how fast it goes.
