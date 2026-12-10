---
id: calorimetry
module: 04-heat-and-matter
title: 'Mixing hot and cold: calorimetry'
summary: Pour hot water into cold and you get something in between. Work out exactly where it lands, and why ice cools a drink far better than ice-cold water.
level: beginner
minutes: 9
requires: [specific-heat, latent-heat]
curricula: [ICSE 10, TN 10, IGCSE, CBSE 11]
---

# Mixing hot and cold: calorimetry

## Why this matters

Your tea is too hot, so you add cold milk. You fill a bucket for a bath from a hot tap and a cold one. You drop ice into a glass of nimbu pani. Every time, hot and cold mix and settle at one temperature in between. One idea, energy lost = energy gained, tells you exactly what that temperature will be.

## Goals

1. Predict that a mix lands between the two temperatures, closer to the bigger mass (ticks at step 3)
2. Use heat lost by the hot = heat gained by the cold to work out a mix temperature (ticks at step 4)
3. Include the latent heat of melting when ice is added to a drink (ticks at step 6)
4. Explain why real mixes come out a little cooler, and how an insulated calorimeter helps (ticks at step 7)

## Misconceptions this lesson fixes

- **Temperatures add when you mix** → 80 °C water and 20 °C water make 44 °C, not 100 °C (step 2).
- **A mix always lands halfway** → only equal masses give halfway; 200 g at 80 °C and 300 g at 20 °C give 44 °C, closer to the bigger, colder mass (step 3).
- **Ice and ice-cold water cool a drink the same, since both are at 0 °C** → melting the ice takes 16 700 J out of the drink first: 14.4 °C against 25.7 °C (step 6).
- **The answer you work out is exactly what you will measure** → some energy warms the cup and the air, so a real mix comes out a little cooler (step 7).

## Metrics (HUD)

| key    | label               | meaning                                    |
| ------ | ------------------- | ------------------------------------------ |
| mix    | Mix temperature     | the temperature the mixture settles at, °C |
| lost   | Heat lost by hot    | energy the hot water gave out, in J        |
| gained | Heat gained by cold | energy the cold water took in, in J        |

Checked numbers (python3), all with $c = 4200$ J/(kg·°C), and milk, tea and juice treated as water. Main mix: $(200 \times 80 + 300 \times 20) \div 500 = 44$ °C; lost $0.2 \times 4200 \times 36 = 30\,240$ J; gained $0.3 \times 4200 \times 24 = 30\,240$ J. Algebra: $200(80 - T) = 300(T - 20)$ → $16\,000 - 200T = 300T - 6000$ → $22\,000 = 500T$ → $T = 44$. Balance slider (hot mass with 300 g at 20 °C): 100 g → 35 °C, 18 900 J; 150 g → 40 °C, 25 200 J; 200 g → 44 °C, 30 240 J; 300 g → 50 °C, 37 800 J; 450 g → 56 °C, 45 360 J; 600 g → 60 °C, 50 400 J. Tea: $(150 \times 90 + 50 \times 10) \div 200 = 70$ °C; tea lost $0.15 \times 4200 \times 20 = 12\,600$ J; milk gained $0.05 \times 4200 \times 60 = 12\,600$ J. Ice drink: $0.3 \times 4200 \times (30 - T) = 0.05 \times 334\,000 + 0.05 \times 4200 \times T$ → $37\,800 - 1260T = 16\,700 + 210T$ → $T = 21\,100 \div 1470 = 14.35$ °C (14.4 °C); energy each way 19 714 J. Ice-cold water instead: $300 \times 30 \div 350 = 25.71$ °C (25.7 °C). Real tumbler reading 42 °C: hot lost $0.2 \times 4200 \times 38 = 31\,920$ J, cold gained $0.3 \times 4200 \times 22 = 27\,720$ J, missing $4200$ J.

## Storyboard

### Step 1 · Hot meets cold · problem

**Title:** Mix hot and cold water. What temperature do you get?

**Scene:** Three beakers (open `polygon`s with water `polygon`s) in a row, each with a thermometer (tube `rect`, column `segment`, bulb `counter`, 0–100 °C) standing in it and its reading above. Left (x 40–180): hot water, tone `error`, "80 °C", label underneath "200 g". Middle (x 230–370): cold water, tone `blue`, "20 °C", label "300 g". A plus sign between them. Right (x 520–760): an arrow (`segment`) from x 400 to x 490 labelled "pour together", and a big beaker of mixed water (tone `teal`) whose thermometer shows "? °C" (tone `unknown`), label "500 g".

**Body:**

You pour 200 g of hot water at 80 °C into 300 g of cold water at 20 °C, and stir. The hot water cools down, the cold water warms up, and soon all 500 g are at one temperature.

What temperature is it? Two of your guesses are probably wrong, and the right answer comes from one idea about energy.

**Changes:** `+ 200 g of water at 80 °C` · `+ 300 g of water at 20 °C` · `+ the mixture at ? °C`

**Metrics:** mix = ? · lost = ? · gained = ?

### Step 2 · Make a guess · predict

**Title:** Where does the mix land?

**Scene:** As step 1. After the reveal: the mixture's thermometer column rises to 44 °C and its reading changes from "? °C" to "44 °C" (tone `result`).

**Body:**

200 g at 80 °C and 300 g at 20 °C. Before working anything out, what do you expect the mix to read?

After the reveal:

The mix settles at <b>44 °C</b>. It lands between 20 °C and 80 °C, and closer to 20 °C, because there is more cold water than hot.

Temperatures never add when you mix. The hot water gives energy to the cold water until both are at the same temperature.

**Changes:** `~ (after you answer) mixture's thermometer: ? → 44 °C`

**Metrics:** mix = ? · lost = ? · gained = ? (after the reveal: mix = 44 °C)

**Interaction:** `predict`: "What temperature does the mix settle at?" Choices: (a) "100 °C: 80 + 20" (b) "50 °C: halfway between" (c) "44 °C: between, closer to 20 °C" ✔ (d) "60 °C: between, closer to 80 °C". Hint for (a): "Adding the temperatures would make the mix hotter than the hot water. Energy only flows from the hot water to the cold, so the mix can't be hotter than 80 °C." Hint for (b): "Halfway would be right for equal amounts. Here there is more cold water (300 g) than hot (200 g)." Hint for (d): "Between, yes. But which water is there more of? The bigger mass pulls the mix closer to its own temperature."

### Step 3 · The balance point · explore

**Title:** The bigger mass pulls the mix its way

**Scene:** The beakers go. A temperature beam (`segment`, x 100–700 for 0–100 °C, 6 units per °C, y 260) on a pivot (`polygon` triangle, tone `result`) that sits at the mix temperature, with a ground line (`segment`, y 300). On the beam: a cold block (`rect`, tone `blue`) at 20 °C and a hot block (`rect`, tone `error`) at the hot temperature, 80 °C, each 50 wide with height proportional to its mass (0.15 units per g), and the mass written beside it. Under the beam: "20 °C" and "80 °C" under the blocks, and the mix temperature under the pivot (tone `result`). Above: a dashed guide up from the pivot, and two arrows (`segment`, tone `accent`) from each block's temperature to the guide, labelled "rises 24 °C" and "falls 36 °C". At the bottom: `text` "200 g × 36 °C = 300 g × 24 °C".

**Body:**

Think of the mix as a balance. Each block's weight is its mass of water, and the pivot is the temperature where they balance. Change the mass of hot water and watch the pivot move.

With more hot water, the mix lands <b>closer to 80 °C</b>. With less, closer to 20 °C. Equal masses, 300 g each, balance exactly halfway, at 50 °C.

It balances when <b>mass × change</b> is the same on both sides: 200 g × 36 °C = 300 g × 24 °C = 7200.

**Callout (insight):** The mix always lands between the two starting temperatures, and closer to the one with more mass.

**Changes:** `− beakers` · `+ temperature balance` · `+ slider for the hot mass`

**Metrics:** mix = 44 °C · lost = 30 240 J · gained = 30 240 J (live: 100 g → 35 °C, 18 900 J; 150 g → 40 °C, 25 200 J; 300 g → 50 °C, 37 800 J; 450 g → 56 °C, 45 360 J; 600 g → 60 °C, 50 400 J)

**Interaction:** `slider`: "Hot water (g)", 100 to 600, snapping to 100, 150, 200, 300, 450 and 600, starts at 200. The hot block's height and label, the pivot, the mix label, the two arrows and their labels, the bottom line and all three metrics update live.

### Step 4 · Lost = gained · derive

**Title:** Heat lost by the hot = heat gained by the cold

**Scene:** The balance goes. Left: the big mixed beaker again (x 40–280), thermometer at 44 °C, with `text` above "hot: 80 → 44 °C" (tone `error`) and "cold: 20 → 44 °C" (tone `blue`). Right: a `panel` (x 320, w 450) titled "Heat lost = heat gained", lines revealed together: "$0.2 \times 4200 \times (80 - T) = 0.3 \times 4200 \times (T - 20)$", "$200(80 - T) = 300(T - 20)$", "$16\,000 - 200T = 300T - 6000$", "$22\,000 = 500T$", "$T = 44$ °C" (highlighted), "Lost: $0.2 \times 4200 \times 36 = 30\,240$ J", "Gained: $0.3 \times 4200 \times 24 = 30\,240$ J".

**Body:**

Energy is never made or destroyed. If no energy escapes, every joule the hot water loses is gained by the cold water: <b>heat lost by the hot = heat gained by the cold</b>.

Call the mix temperature $T$. Using $Q = mc\Delta T$, the hot water falls by $80 - T$ and the cold rises by $T - 20$. Set the two energies equal and solve: $T = 44$ °C.

Check: the hot water lost 30 240 J and the cold water gained 30 240 J. Working out heat flows like this is called <b>calorimetry</b>.

**Callout (tip):** When water mixes with water, the 4200 is on both sides and cancels. That is why the balance in step 3 needed only the masses and the temperature changes.

**Changes:** `− balance` · `+ mixed beaker` · `+ heat lost = heat gained working`

**Metrics:** mix = 44 °C · lost = 30 240 J · gained = 30 240 J

### Step 5 · Milk in your chai · technique

**Title:** Cooling tea with milk

**Scene:** The panel and beaker go. Left: a cup of tea (open `polygon` with a `polygon` handle, tea tone `accent`) labelled "150 g of tea at 90 °C". Middle: a small jug of milk (`polygon`, tone `muted`) labelled "50 g of milk at 10 °C". Right: the mixed cup with a thermometer reading "? °C" (tone `unknown`), labelled "200 g of chai". After the answer: the thermometer reads 70 °C (tone `result`) and a `panel` (x 560, w 210) appears: "Tea lost: 12 600 J", "Milk gained: 12 600 J".

**Body:**

Your chai is too hot to drink: 150 g at 90 °C. You stir in 50 g of cold milk from the fridge, at 10 °C. Treat both as water. What temperature is the chai now?

After the answer:

<b>70 °C.</b> The tea fell 20 °C and the milk rose 60 °C. There is 3 times as much tea, so the milk's change is 3 times as big: $150 \times 20 = 50 \times 60 = 3000$.

In energy: the tea lost $0.15 \times 4200 \times 20 = 12\,600$ J, and the milk gained $0.05 \times 4200 \times 60 = 12\,600$ J.

**Callout (tip):** A shortcut for water with water: mix temperature = (mass × temperature + mass × temperature) ÷ total mass. Here, $(150 \times 90 + 50 \times 10) \div 200 = 70$.

**Changes:** `− panel and beaker` · `+ tea, milk and the mixed chai` · `~ (after you answer) 70 °C and the energy check`

**Metrics:** mix = ? · lost = ? · gained = ? (after the answer: mix = 70 °C · lost = 12 600 J · gained = 12 600 J)

**Interaction:** `input`: "The chai settles at … °C." Answer 70, tolerance 0.5. Hint for 50: "That is halfway between 90 °C and 10 °C. But there is 3 times as much tea as milk, so the mix stays closer to 90 °C." Hint for 100: "Temperatures don't add. The mix must land between 10 °C and 90 °C." Other answers: "Set heat lost = heat gained: $150 \times (90 - T) = 50 \times (T - 10)$, and solve for $T$."

### Step 6 · Ice in a drink · predict

**Title:** Ice or ice-cold water?

**Scene:** The cups go. Two tall glasses (open `polygon`s with drink `polygon`s, tone `accent`), each with a thermometer. Left glass: three ice cubes (`rect`, tone `blue`) floating at the top, labelled "300 g at 30 °C" and "+ 50 g of ice at 0 °C". Right glass: no cubes, labelled "300 g at 30 °C" and "+ 50 g of water at 0 °C". Both thermometers read "? °C" (tone `unknown`). After the reveal: the ice cubes go; the left thermometer reads 14.4 °C and the right 25.7 °C (tone `result`); under the left glass, `text` "16 700 J to melt the ice" (tone `accent`).

**Body:**

On a hot day you have two glasses of nimbu pani, 300 g each at 30 °C. Into one you drop 50 g of ice at 0 °C. Into the other you pour 50 g of ice-cold water, also at 0 °C. Which drink ends up colder?

After the reveal:

The ice wins by far. Before it can warm up at all, the ice must <b>melt</b>, and that takes its latent heat out of the drink: $0.05 \times 334\,000 = 16\,700$ J. Only then does the melted ice warm up like the cold water.

Heat lost by the drink = heat to melt the ice + heat to warm the melted ice. Solving gives <b>14.4 °C</b>, against 25.7 °C with ice-cold water.

**Changes:** `− tea, milk and chai` · `+ two glasses: ice and ice-cold water` · `~ (after you answer) 14.4 °C and 25.7 °C`

**Metrics:** mix = ? · lost = ? · gained = ? (after the reveal: mix = 14.4 °C · lost = 19 714 J · gained = 19 714 J)

**Interaction:** `predict`: "Which drink ends up colder?" Choices: (a) "The same: both were at 0 °C" (b) "The one with ice" ✔ (c) "The one with ice-cold water: it mixes in faster". Hint for (a): "Both start at 0 °C, but the ice must melt first. Melting takes 334 000 J for every kilogram, all taken from the drink." Hint for (c): "Mixing faster only gets to the end sooner. Where it ends depends on energy, and melting the ice takes a lot of energy out of the drink."

### Step 7 · Real cups leak · insight

**Title:** Why a real mix comes out a little cooler

**Scene:** The glasses go. Left: an open steel tumbler (open `polygon`, tone `muted`) of mixed water with a thermometer reading 42 °C, and four energy arrows (`segment`, tone `error`) leaving through its walls and open top, labelled "energy escapes". Label underneath: "steel tumbler: 42 °C". Right: a calorimeter: a thick insulated cup (outer and inner `polygon`s with the gap shaded, tone `muted`) with a lid (`rect`) that the thermometer passes through, reading 44 °C, labelled "insulated, with a lid: close to 44 °C". Far right: a `panel` (x 560, w 215): "Hot lost: 31 920 J", "Cold gained: 27 720 J", "Missing: 4200 J" (highlighted).

**Body:**

Try the 200 g + 300 g mix in an ordinary steel tumbler and the thermometer might read 42 °C instead of 44 °C. The hot water lost 31 920 J, but the cold water gained only 27 720 J.

The missing 4200 J warmed the tumbler itself and escaped into the air. To get close to the worked-out answer, scientists use a <b>calorimeter</b>: an insulated cup with a lid, so very little energy escapes.

**Callout (warn):** Heat lost = heat gained is exactly true only when no energy escapes. In a real cup, some energy always warms the cup and the air, so a mix of hot and cold ends up a little cooler than you work out.

**Changes:** `− glasses` · `+ steel tumbler losing energy` · `+ insulated calorimeter` · `+ energy check`

**Metrics:** mix = 42 °C · lost = 31 920 J · gained = 27 720 J

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The tumbler, calorimeter and panel go. Left: the temperature balance from step 3 at 200 g (pivot at 44 °C), squeezed to x 40–440. Right: a `panel` (x 470, w 300) titled "Calorimetry": "Heat lost = heat gained", "$Q = mc\Delta T$ for warming", "$Q = mL$ for melting", "Mix lands nearer the bigger mass".

**Body:**

- When hot and cold mix, energy flows from hot to cold until both are at <b>one temperature</b>.
- If no energy escapes, <b>heat lost by the hot = heat gained by the cold</b>.
- The mix lands between the two temperatures, closer to the bigger mass. 200 g at 80 °C + 300 g at 20 °C → 44 °C.
- Ice cools a drink much more than ice-cold water, because melting takes $Q = mL$ out of the drink first.
- Real cups and air take some energy, so an insulated <b>calorimeter</b> with a lid gives the best results.

**Callout (next):** Next: how does the energy actually travel from hot to cold? Conduction, convection and radiation.

**Changes:** `− tumbler and calorimeter` · `+ temperature balance` · `+ recap card`

**Metrics:** mix = 44 °C · lost = 30 240 J · gained = 30 240 J

## Recap

- Energy flows from hot to cold until both reach the same temperature.
- With no losses, heat lost by the hot = heat gained by the cold; use $Q = mc\Delta T$ for each side.
- For water with water: mix temperature = (sum of mass × temperature) ÷ total mass.
- Melting ice also takes $Q = mL$ from its surroundings, so ice cools a drink far more than water at 0 °C.
- Real mixes lose some energy to the container and the air; a calorimeter keeps that small.

## Practice

1. You mix 100 g of water at 60 °C with 100 g of water at 20 °C. What is the final temperature? — **Answer:** 40 °C — _Why:_ equal masses balance halfway: $(60 + 20) \div 2 = 40$ °C.
2. You mix 400 g of water at 50 °C with 100 g of water at 0 °C. What is the final temperature? — **Answer:** 40 °C — _Why:_ $(400 \times 50 + 100 \times 0) \div 500 = 20\,000 \div 500 = 40$ °C.
3. In question 2, how much energy did the warm water lose, and how much did the cold water gain? — **Answer:** 16 800 J each — _Why:_ lost $0.4 \times 4200 \times 10 = 16\,800$ J; gained $0.1 \times 4200 \times 40 = 16\,800$ J.
4. Why does a calorimeter have insulated walls and a lid? — **Answer:** so that almost no energy escapes to the cup or the air — _Why:_ then heat lost by the hot really does equal heat gained by the cold.
5. You drop 20 g of ice at 0 °C into 200 g of water at 25 °C. What temperature does it settle at, once all the ice has melted? — **Answer:** about 15.5 °C — _Why:_ $0.2 \times 4200 \times (25 - T) = 0.02 \times 334\,000 + 0.02 \times 4200 \times T$, so $21\,000 - 840T = 6680 + 84T$, $924T = 14\,320$, $T = 15.5$ °C.

## Visuals needed

- Beakers, cups, a milk jug, tall glasses, a steel tumbler and an insulated calorimeter with a lid: open `polygon`s with filled liquid `polygon`s, `rect` ice cubes.
- `thermometer` (planned for `physics-2d`): tube `rect`, column `segment`, bulb `counter`, reading `text`, 0–100 °C, as in `thermal-equilibrium`.
- Temperature balance (new): a beam `segment` on a 0–100 °C scale, mass blocks (`rect`) whose heights follow the mass, a pivot `polygon` at the mix temperature, arrows (`segment`) for each temperature change.
- `panel`: the heat lost = heat gained working; energy checks; recap.

## Next up

`conduction-convection-radiation`: you know how much energy flows from hot to cold; next, the three ways it gets there.
