---
id: partial-pressures
module: 10-states-and-solutions
title: Dalton's law of partial pressures
summary: The air on top of Mount Everest is still 21 % oxygen, yet climbers gasp for breath. Each gas in a mixture pushes on its own, and the pushes add up.
level: intermediate
minutes: 9
requires: [ideal-gas-equation]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Dalton's law of partial pressures

## Why this matters

Air is a mixture: mostly nitrogen, about a fifth oxygen, a little argon. Your lungs care about how hard the oxygen alone pushes, not about the air as a whole. Mountaineers, divers, doctors giving oxygen and chemists collecting gas over water all use one rule from John Dalton: in a mixture, every gas pushes as if it were alone.

## Goals

1. Explain why each gas in a mixture exerts its own pressure, and the pressures add up (ticks at step 3)
2. Use Dalton's law, $p_{total} = p_A + p_B + \dots$, and $p_A = x_A \, p_{total}$ (ticks at step 4)
3. Find the partial pressure of oxygen at different heights (ticks at step 5)
4. Correct for water vapour when a gas is collected over water (ticks at step 6)

## Misconceptions this lesson fixes

- **A second gas fits into the gaps of the first, so the pressure stays the same** → the new particles add their own hits on the walls, so the pressures add (step 3).
- **Air on a mountain has less oxygen in it** → it is still 21 % oxygen; there is less air altogether, so oxygen's partial pressure is lower (step 5).
- **Heavier gases in a mixture push harder** → partial pressure follows the share of moles, not the share of mass (step 7).

## Metrics (HUD)

| key   | label         | meaning                            |
| ----- | ------------- | ---------------------------------- |
| total | Total         | total pressure of the mixture      |
| pA    | Partial       | pressure of one gas in the mixture |
| x     | Mole fraction | that gas's share of the moles      |
| n     | Moles         | amount of gas, in moles            |

Checked values (python3). Model box: 8 nitrogen and 2 oxygen particles of 10 at 100 kPa: 80 + 20 = 100 kPa. Flask 24.0 dm³ at 289 K (16 °C): $1 \times 8.31 \times 289 \div 24.0 = 100.1$, about 100 kPa; 2 mol: 200.1, about 200 kPa. Air at 101 kPa (78 % $\ce{N2}$, 21 % $\ce{O2}$, 1 % Ar by moles): 78.8, 21.2, 1.0 kPa, about 79 + 21 + 1 = 101. Oxygen at height, $0.21 \times p$: sea level 101 → 21.2; Shimla (about 2200 m) 78 → 16.4; Leh (about 3500 m) 66 → 13.9; Everest summit (8849 m) 34 → 7.1 kPa; $7.1 \div 21.2 = 0.33$. Over water at 20 °C: water vapour 2.3 kPa; $p(\ce{H2}) = 101 - 2.3 = 98.7$ kPa; $n = 98.7 \times 0.120 \div (8.31 \times 293) = 0.00486$ mol; Mg $= 0.00486 \times 24.3 = 0.118$ g (ignoring the vapour gives 0.121 g). Heliox: 4.0 g He = 1.0 mol, 32.0 g $\ce{O2}$ = 1.0 mol; oxygen is $32 \div 36 = 89$ % of the mass but half the moles: 150 kPa each of 300 kPa. Practice: 100 and 50 kPa; 21.2 kPa; 96.8 kPa; 150 and 100 kPa; $0.21 \times 400 = 84$ kPa.

## Storyboard

### Step 1 · Thin air · problem

**Title:** Still 21 % oxygen, so why gasp?

**Scene:** Left: a mountain (`polygon`, tone `muted`, (30, 400), (260, 90), (490, 400)) with a snow cap (`polygon`, white fill). Labels: "summit: 34 kPa, 21 % oxygen" above the peak; "sea level: 101 kPa, 21 % oxygen" at the foot. Right: a `panel` (x 520, y 120, w 250) titled "Oxygen's push": "at sea level: ? kPa", "at the summit: ? kPa" (both "?" in tone `unknown`).

**Body:**

Air is a mixture: by moles, 78 % nitrogen, 21 % oxygen and about 1 % argon. At the top of Mount Everest (8849 m) the air is <b>still 21 % oxygen</b>. Yet climbers struggle for every breath, and most carry bottled oxygen.

The air pressure up there is only about 34 kPa, a third of the 101 kPa at sea level. How hard does the oxygen alone push, at the bottom and at the top?

**Callout (concept):** Mole percentages count particles: in every 100 particles of air, about 78 are nitrogen molecules and 21 are oxygen molecules.

**Changes:** `+ a mountain with pressures at the foot and the summit` · `+ the question`

**Metrics:** total = 101 kPa and 34 kPa · pA = ? · x = 0.21 · n = ?

### Step 2 · Each gas alone · explore

**Title:** Every gas hits the walls on its own

**Scene:** The mountain and panel go. Left: a box of air (`particleBox`, x 60–360, y 90–390, lid, heat 2, motion lines): 8 nitrogen particles (tone `blue`) and 2 oxygen particles (tone `error`), with only the chosen gas shown. Right: a `panel` (x 410, y 110, w 360) titled "A model box of air": "nitrogen alone: 80 kPa", "oxygen alone: 20 kPa", "both together: 100 kPa", with the line for the chosen case highlighted. A `toggle` picks what is in the box: nitrogen only, oxygen only, or both.

**Body:**

Here is a model box of air: 10 particles, 8 of nitrogen and 2 of oxygen, at 100 kPa. Switch off the oxygen. The nitrogen particles hit the walls as often as before, so they push with 80 kPa.

Now switch to oxygen only: 20 kPa. With both, the hits add: 80 + 20 = 100 kPa. Gas particles are far apart and don't pull on each other, so each gas <b>pushes as if it were alone</b>.

**Callout (concept):** The pressure one gas in a mixture would exert if it filled the container alone is its <b>partial pressure</b>.

**Changes:** `− the mountain` · `+ a model box of air` · `+ switch: nitrogen, oxygen, both`

**Metrics:** total = 100 kPa · pA = 80 + 20 kPa · x = 0.8 and 0.2 · n = 10 particles (nitrogen only: total = 80 kPa · pA = 80 kPa · x = 0.8 · n = 8 of 10; oxygen only: total = 20 kPa · pA = 20 kPa · x = 0.2 · n = 2 of 10)

**Interaction:** `toggle`: "Nitrogen only", "Oxygen only", "Both" (starts here). The particles, highlighted line and metrics change.

### Step 3 · Add a second gas · predict

**Title:** Pump oxygen into a flask of nitrogen

**Scene:** The box and panel go. Left box (`particleBox`, x 60–300, y 110–350, lid): 6 nitrogen particles (tone `blue`), labelled "1 mol $\ce{N2}$: 100 kPa". An arrow (`segment`, tone `accent`) to the right box, labelled "+ 1 mol $\ce{O2}$". Right box (x 480–720, same size): the same 6 nitrogen particles plus 6 oxygen particles (tone `error`), labelled "? kPa" (tone `unknown`). Above both: "24.0 dm³ flask at 289 K (16 °C)". After the reveal the right label becomes "100 + 100 = 200 kPa" (tone `result`).

**Body:**

A rigid 24.0 dm³ flask at 16 °C (289 K) holds 1 mol of nitrogen, at 100 kPa. You pump in 1 mol of oxygen as well, keeping the same flask and temperature. What is the pressure now?

After the reveal:

The nitrogen molecules hit the walls as often and as hard as before, pushing 100 kPa. The new oxygen molecules add <b>their own hits</b>: another 100 kPa, since $1 \times 8.31 \times 289 \div 24.0 = 100$ kPa.

Total: 200 kPa. The gas is mostly empty space, so a second gas doesn't hide in the gaps; it adds to the pushing.

**Changes:** `− the model box` · `+ a flask of nitrogen` · `+ the same flask with oxygen added` · `~ (after you answer) 200 kPa`

**Metrics:** total = ? · pA = 100 kPa (nitrogen) · x = ? · n = 2 mol (after the reveal: total = 200 kPa · x = 0.5)

**Interaction:** `predict`: "1 mol of $\ce{O2}$ is added to a flask holding 1 mol of $\ce{N2}$ at 100 kPa, same volume and temperature. The pressure becomes…" Choices: (a) "100 kPa: the oxygen fills the gaps" (b) "200 kPa" ✔ (c) "50 kPa for each gas, 100 kPa in all" (d) "more than 200 kPa: oxygen is heavier". Hint for (a): "A gas is mostly empty space, but every oxygen molecule still hits the walls. More molecules, more hits." Hint for (c): "The nitrogen molecules still hit the walls as often as before; adding oxygen doesn't slow them down." Hint for (d): "At the same temperature, heavier molecules move more slowly, so a mole of any gas pushes the same."

### Step 4 · Dalton's law · derive

**Title:** Pressures add; each share follows the moles

**Scene:** The boxes go. Left: a stacked bar (`rect`s, x 80–180, y 90–390) for air at 101 kPa, split by mole fraction: nitrogen 78 % (tone `blue`), oxygen 21 % (tone `error`), argon 1 % (tone `muted`), labelled at the right "$\ce{N2}$: 79 kPa", "$\ce{O2}$: 21 kPa", "Ar: 1 kPa" and above "air: 101 kPa". Right: a `panel` (x 360, y 80, w 410) titled "Dalton's law": "$p_{total} = p_A + p_B + \dots$", "$p_A = n_A RT \div V$", "$p_A \div p_{total} = n_A \div n_{total} = x_A$", "$p_A = x_A \, p_{total}$" (highlighted), "air: $p(\ce{O2}) = 0.21 \times 101 = 21$ kPa".

**Body:**

<b>Dalton's law</b>: the total pressure of a mixture is the sum of the partial pressures, $p_{total} = p_A + p_B + \dots$. Each gas obeys $pV = nRT$ on its own, so its partial pressure is $n_A RT \div V$.

Divide by the total: $p_A \div p_{total} = n_A \div n_{total}$. That share of the moles is the <b>mole fraction</b>, $x_A$. So $p_A = x_A \, p_{total}$: in air at 101 kPa, oxygen pushes $0.21 \times 101 = 21$ kPa.

**Callout (tip):** Mole fractions of all the gases in a mixture add up to 1, in the same way that the partial pressures add up to the total.

**Changes:** `− the flasks` · `+ a bar of air split by mole fraction` · `+ Dalton's law working`

**Metrics:** total = 101 kPa · pA = 21 kPa (oxygen) · x = 0.21 · n = any

### Step 5 · Climb the mountain · explore

**Title:** Less air, less oxygen push

**Scene:** The bar and panel go. The mountain from step 1 returns. A climber dot (`counter`, tone `accent`) sits on its left slope at the chosen height. Right: a `panel` (x 520, y 100, w 250) titled with the place: "height: … m", "total: … kPa", "oxygen: 21 %", "$p(\ce{O2}) = 0.21 \times$ …", "= … kPa" (highlighted). A slider picks the place: sea level (Mumbai), Shimla (about 2200 m), Leh (about 3500 m) or the Everest summit (8849 m).

**Body:**

Climb the mountain. Oxygen stays 21 % of the air all the way up, but the total pressure falls, so oxygen's partial pressure falls with it: 21.2 kPa at sea level, 13.9 kPa in Leh and only <b>7.1 kPa</b> on the summit of Everest, a third of sea level.

Your lungs take in oxygen faster when its partial pressure is higher. That is why visitors to Leh rest for a day or two when they arrive, and why most climbers breathe bottled oxygen near the top of Everest.

**Callout (warn):** Mountain air does not contain a smaller share of oxygen. It is still 21 % oxygen; there is less air in every breath, so the oxygen pushes less.

**Changes:** `− the bar and working` · `+ the mountain with a climber` · `+ slider for the height`

**Metrics:** total = 101 kPa · pA = 21.2 kPa · x = 0.21 · n = less air higher up (live: Shimla 78 kPa → 16.4 kPa; Leh 66 → 13.9; Everest 34 → 7.1)

**Interaction:** `slider`: place, 4 positions (Mumbai, Shimla, Leh, Everest summit), starts at Mumbai. The climber, card and metrics update live.

### Step 6 · Gas over water · technique

**Title:** Hydrogen collected over water is never pure

**Scene:** The mountain goes. Left: a conical flask (`glass`, conical, base (110, 390), with liquid and bubbles) labelled "magnesium + dilute acid"; a delivery tube (`segment`s) runs from it into a water trough (`rect`, tone `blue`, x 220–420, y 300–400) and up into an upside-down measuring cylinder (`rect`, x 270–330, y 110–380) holding gas at the top (`particleBox`, no outline) and water below. Label "120 cm³ of gas at 20 °C" above the cylinder. Right: a `panel` (x 450, y 70, w 320) titled "Wet hydrogen": "$\ce{Mg + 2HCl -> MgCl2 + H2}$", "total: 101 kPa", "water vapour: 2.3 kPa", "$p(\ce{H2}) = 101 - 2.3 = 98.7$ kPa", "$n = 98.7 \times 0.120 \div (8.31 \times 293)$", "$n = 0.00486$ mol of $\ce{H2}$" (highlighted).

**Body:**

Magnesium reacts with dilute hydrochloric acid, and the hydrogen bubbles into an upside-down cylinder of water. But water evaporates into the gas, so the cylinder holds hydrogen <b>and water vapour</b>. At 20 °C the water vapour pushes 2.3 kPa.

The total inside matches the air outside, 101 kPa, so the hydrogen's partial pressure is $101 - 2.3 = 98.7$ kPa. Then $n = pV \div RT = 0.00486$ mol of $\ce{H2}$, which came from $0.00486 \times 24.3 = 0.118$ g of magnesium.

**Callout (tip):** This is safe in a school lab with small pieces of magnesium, dilute acid, goggles and no flames nearby: hydrogen burns.

**Changes:** `− the mountain` · `+ hydrogen collected over water` · `+ working with the water vapour taken away`

**Metrics:** total = 101 kPa · pA = 98.7 kPa (hydrogen) · x = 0.977 · n = 0.00486 mol

### Step 7 · Moles, not mass · insight

**Title:** The heavy gas doesn't push harder

**Scene:** The apparatus and panel go. Two stacked bars side by side (`rect`s, w 120, y 100–360): "by mass" at x 160 (oxygen 89 %, tone `error`; helium 11 %, tone `teal`) and "by moles" at x 420 (oxygen 50 %, helium 50 %). Labels beside each part. Right: a `panel` (x 555, y 100, w 220) titled "Heliox at 300 kPa": "4.0 g He = 1.0 mol", "32.0 g $\ce{O2}$ = 1.0 mol", "150 kPa each" (highlighted).

**Body:**

Deep-sea divers sometimes breathe heliox, a mixture of helium and oxygen. Take 4.0 g of helium and 32.0 g of oxygen: 1.0 mol of each. By mass the mixture is 89 % oxygen, but by moles it is half and half.

At a total of 300 kPa each gas pushes <b>150 kPa</b>. Partial pressure follows the share of moles, because pressure comes from the number of hits, and the heavy molecules move more slowly.

**Callout (warn):** Always use mole fractions, not mass fractions, for partial pressures. Convert grams to moles first.

**Changes:** `− the apparatus` · `+ heliox split by mass and by moles` · `+ heliox working`

**Metrics:** total = 300 kPa · pA = 150 kPa each · x = 0.5 · n = 1.0 mol each

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The bars go. The stacked bar of air from step 4 returns on the left. Right: a `panel` (x 360, y 90, w 410): "$p_{total} = p_A + p_B + \dots$", "$p_A = x_A \, p_{total}$", "$x_A = n_A \div n_{total}$", "over water: subtract water vapour".

**Body:**

- In a mixture, each gas exerts its own <b>partial pressure</b>, as if it were alone.
- <b>Dalton's law:</b> the total pressure is the sum of the partial pressures.
- A gas's partial pressure is its <b>mole fraction</b> × the total pressure: moles, not mass.
- Gas collected over water also holds water vapour: subtract its pressure.

**Callout (next):** Next in this module: crystals and unit cells, how particles stack when a substance turns solid.

**Changes:** `− the heliox bars` · `+ the air bar and the rules`

**Metrics:** total = sum of partials · pA = x × total · x = $n_A \div n_{total}$ · n = any

## Recap

- Each gas in a mixture exerts a partial pressure as if it filled the container alone.
- Dalton's law: $p_{total} = p_A + p_B + \dots$
- $p_A = x_A \, p_{total}$, where $x_A = n_A \div n_{total}$ is the mole fraction.
- For a gas collected over water: $p_{gas} = p_{total} - p_{water\ vapour}$.

## Practice

1. A flask holds 2 mol of nitrogen and 1 mol of oxygen at a total of 150 kPa. Find each partial pressure. — **Answer:** nitrogen 100 kPa, oxygen 50 kPa — _Why:_ mole fractions are 2/3 and 1/3; $\tfrac23 \times 150 = 100$ and $\tfrac13 \times 150 = 50$.
2. What is the partial pressure of oxygen in air at 101 kPa? — **Answer:** about 21.2 kPa — _Why:_ $0.21 \times 101 = 21.2$ kPa.
3. Oxygen is collected over water at 25 °C. The total pressure is 100 kPa and water vapour at 25 °C pushes 3.2 kPa. What is the partial pressure of the oxygen? — **Answer:** 96.8 kPa — _Why:_ $100 - 3.2 = 96.8$ kPa.
4. A mixture of 0.20 mol of hydrogen and 0.30 mol of helium is at 250 kPa. Find the partial pressure of each. — **Answer:** helium 150 kPa, hydrogen 100 kPa — _Why:_ $x(\ce{He}) = 0.30 \div 0.50 = 0.6$, so $0.6 \times 250 = 150$ kPa; the hydrogen has the other 100 kPa.
5. A diver 30 m under the sea breathes air at about 400 kPa. What is the partial pressure of oxygen in that air, and how does it compare with sea level? — **Answer:** about 84 kPa, four times sea level — _Why:_ $0.21 \times 400 = 84$ kPa, against 21 kPa at the surface; too much oxygen is harmful, so deep divers change their mixture.

## Visuals needed

- `particleBox`: a model box of air with two kinds of particle (`n`, `n2`), and flasks before and after a second gas is added.
- `polygon`: a mountain with a snow cap; `counter` for a climber whose height follows a slider.
- `rect` stacked bars: air split by mole fraction; heliox split by mass and by moles.
- `glass` (conical) + `rect` + `segment` + `particleBox`: hydrogen collected over water in an upside-down measuring cylinder.
- `panel`: Dalton's law, the oxygen at each place, the wet-gas working.

## Next up

`crystal-lattices`: from gases to solids, how particles stack into crystals and unit cells.
