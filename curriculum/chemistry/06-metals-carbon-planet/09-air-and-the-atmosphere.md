---
id: air-and-the-atmosphere
module: 06-metals-carbon-planet
title: Air, the greenhouse effect and pollution
summary: Carbon dioxide is only 4 parts in every 10,000 of the air, yet it is warming the whole planet. Find out how, and what else burning puts into the air.
level: beginner
minutes: 8
requires: [combustion]
curricula: [CBSE 8, ICSE 9, TN 9, IGCSE]
---

# Air, the greenhouse effect and pollution

## Why this matters

Every winter, smog hides the sky over many cities. Across the whole Earth, the average temperature has risen by about 1.1 °C since the 1800s. Both come from what we put into the air when we burn fuels. Carbon dioxide is only a tiny part of the air, so how can it change the climate of a whole planet?

## Goals

1. Describe air as a mixture: 78 % nitrogen, 21 % oxygen, about 1 % argon and 0.04 % carbon dioxide (ticks at step 2)
2. Explain the greenhouse effect: greenhouse gases absorb infrared from the warm ground (ticks at step 3)
3. Read the rise in carbon dioxide since 1750 as a percentage (ticks at step 4)
4. Work out the mass of carbon dioxide made by burning a fuel (ticks at step 5)
5. Name the main air pollutants from burning, where they come from and how to cut them (ticks at step 6)

## Misconceptions this lesson fixes

- **Carbon dioxide is too small a part of the air to matter** → it absorbs infrared strongly, while nitrogen and oxygen don't (step 3).
- **The greenhouse effect is caused by the ozone hole** → the ozone hole is a different problem (ultraviolet, CFCs); greenhouse gases absorb infrared (step 3).
- **The greenhouse effect is bad** → without it Earth would average about −18 °C; the problem is adding more greenhouse gas (step 3).
- **A fuel burns away to nothing, so it can't add much to the air** → one 14.2 kg LPG cylinder makes about 43 kg of carbon dioxide (step 5).

## Metrics (HUD)

| key | label          | meaning                           |
| --- | -------------- | --------------------------------- |
| n2  | Nitrogen       | share of the air that is nitrogen |
| o2  | Oxygen         | share of the air that is oxygen   |
| co2 | Carbon dioxide | carbon dioxide in the air, in ppm |

Checked values (python3): air by particles 78 % N₂, 21 % O₂, about 1 % Ar (same as the partial-pressures lesson); 0.04 % CO₂ is 0.04 of one square on a 100-square grid = 1/25 of a square; 420 ppm = 420 ÷ 1,000,000 = 0.042 %. Carbon dioxide record (ice cores and Mauna Loa, rounded): 1750 280 ppm, 1900 296, 1950 311, 1980 339, 2000 370, 2020 414; rises over 1750: 6 %, 11 %, 21 %, 32 %, 48 %. Earth's average surface temperature about 15 °C, about −18 °C without greenhouse gases; warming about 1.1 °C since 1850–1900. Kit masses C 12.0, H 1.0, O 16.0: $\ce{C4H10}$ = 58.0, $\ce{CO2}$ = 44.0. $\ce{2C4H10 + 13O2 -> 8CO2 + 10H2O}$: C 8 = 8, H 20 = 20, O 26 = 16 + 10. 116 g butane → 352 g CO₂; 352 ÷ 116 = 3.03; 14.2 × 3.03 = 43.1 ≈ 43 kg CO₂; oxygen used 14.2 × 416 ÷ 116 = 50.9 ≈ 51 kg; water 14.2 × 180 ÷ 116 = 22.0 kg; 14.2 + 50.9 = 65.1 = 43.1 + 22.0. Pollutant equations: $\ce{S + O2 -> SO2}$; $\ce{N2 + O2 -> 2NO}$; $\ce{2CO + 2NO -> 2CO2 + N2}$ (C 2, O 4, N 2 each side). Practice 5: $\ce{2C8H18 + 25O2 -> 16CO2 + 18H2O}$ (C 16, H 36, O 50 each side); 228 g → 704 g; 704 ÷ 228 = 3.09 kg per kg.

## Storyboard

### Step 1 · A thin blanket · problem

**Title:** How can a tiny bit of gas warm a planet?

**Scene:** The Earth (`circle`, x 400, y 270, r 120, tone blue) inside a thin dashed ring for the atmosphere (`circle`, r 132, tone teal), labelled "air" with a short pointer (`segment`). Right: `text` "carbon dioxide:", "4 parts in 10,000 of the air". Left: `text` "warmed by about", "1.1 °C since the 1800s" (tone error). Top: `text` "How can so little gas warm the whole planet?" (tone unknown).

**Body:**

Every winter, smog hides the sky over many cities. And across the whole Earth, the average temperature has risen by about <b>1.1 °C</b> since the 1800s, enough to melt glaciers and make heatwaves worse.

Carbon dioxide is only about 4 parts in every 10,000 of the air. How can so little gas warm a whole planet? And what else does burning put into the air?

**Callout (concept):** The atmosphere is the layer of air around the Earth. Compared with the size of the Earth, it is as thin as the skin on an apple.

**Changes:** `+ the Earth and its thin layer of air` · `+ the two facts` · `+ the question`

**Metrics:** n2 = ? · o2 = ? · co2 = ?

### Step 2 · What air is made of · insight

**Title:** Air is a mixture of gases

**Scene:** The Earth goes. Left: a 10 × 10 `grid` (x 60, y 70, cell 28) for 100 particles of air: 78 squares blue (nitrogen), 21 red (oxygen), 1 grey (argon and others). Right (x 380): `text` key lines "nitrogen, $\ce{N2}$: 78 %" (tone blue), "oxygen, $\ce{O2}$: 21 %" (tone error), "argon and others: about 1 %" (tone muted), and "carbon dioxide, $\ce{CO2}$: 0.04 %", "= 1/25 of one square" (tone result).

**Body:**

Air is a <b>mixture</b>. Out of every 100 particles, about 78 are nitrogen, 21 are oxygen and about 1 is argon. There is also some water vapour, which changes with the weather.

Carbon dioxide is only about <b>0.04 %</b>, or about 420 parts per million. On this grid it would fill one twenty-fifth of a single square.

**Callout (concept):** ppm means parts per million: 420 ppm is 420 out of every 1,000,000 particles, which is 0.042 %.

**Changes:** `− the Earth` · `+ a 100-square grid of air` · `+ the key`

**Metrics:** n2 = 78 % · o2 = 21 % · co2 = 420 ppm

### Step 3 · Heat going out · predict

**Title:** What does carbon dioxide do to heat?

**Scene:** The grid goes. Top left: the Sun (`circle`, filled, tone accent, x 90, y 85). Two sunlight arrows (`segment`, tone accent) reach the ground (`rect` y 370–420, tone given), labelled "sunlight". Three carbon dioxide molecules (`molecule` preset, ball mode, small) float at y 200, labelled "$\ce{CO2}$ in the air". From the ground at x 560, an infrared arrow (`segment`, tone error, dashed) rises to the top with a "?" (tone unknown); label "infrared". After the reveal: the arrow stops at the molecules; one arrow comes back down ("some heat comes back down") and a thinner one goes on up ("some escapes").

**Body:**

Sunlight passes through the air and warms the ground. The warm ground then gives off <b>infrared</b>, invisible heat radiation, upwards. What does the carbon dioxide in the air do to it?

After the reveal:

Carbon dioxide molecules <b>absorb infrared</b> and give it out again in all directions, so some of the heat comes back down. The air near the ground stays warmer. This is the <b>greenhouse effect</b>.

Nitrogen and oxygen let infrared pass straight through. Carbon dioxide, water vapour and methane absorb it: they are <b>greenhouse gases</b>.

**Callout (warn):** The greenhouse effect itself is not bad: without it, Earth's average temperature would be about −18 °C instead of 15 °C. The problem is adding more greenhouse gas, which traps more heat.

**Changes:** `− the grid` · `+ the Sun, the ground, carbon dioxide and the infrared arrow` · `~ (after you answer) some infrared is sent back down`

**Metrics:** n2 = 78 % · o2 = 21 % · co2 = 420 ppm

**Interaction:** `predict`: "The warm ground gives off infrared. What does carbon dioxide in the air do?" Choices: (a) "It blocks sunlight from coming in" (b) "It absorbs the infrared going out and sends some back down" ✔ (c) "It makes a hole in the ozone layer that lets extra heat in" (d) "Nothing: there is too little of it to matter". Hint for (a): "Sunlight passes through carbon dioxide almost untouched: that is why the ground warms at all." Hint for (c): "The ozone hole is a different problem, caused by other gases (CFCs). It lets in ultraviolet; it does not trap heat." Hint for (d): "A little can matter if it absorbs strongly. Carbon dioxide absorbs infrared strongly; nitrogen and oxygen don't."

### Step 4 · The CO₂ record · explore

**Title:** Carbon dioxide since 1750

**Scene:** The greenhouse picture goes. `axes` (frame x 100, y 80, w 420, h 270; years 1750–2030, 250–450 ppm; xstep 50, ystep 50). `point`s for 1750, 1900, 1950, 1980, 2000, 2020 appear up to the chosen year; the chosen one large (tone result). Right (x 570): `text` year, "… ppm" and "+…% since 1750" (tone result). A slider picks the year (snaps to 1750, 1900, 1950, 1980, 2000, 2020; starts at 2020).

**Body:**

Air bubbles trapped in old ice show that carbon dioxide stayed near <b>280 ppm</b> for thousands of years. Then people began burning coal, oil and gas on a huge scale.

Drag through the years. By 2020 it had reached about 414 ppm: 134 ppm more, a rise of <b>48 %</b>. Today it is about 420 ppm.

**Callout (insight):** Burning fossil fuels puts carbon back into the air that plants and sea creatures locked away over millions of years. We are releasing it in about two centuries.

**Changes:** `− the greenhouse picture` · `+ graph of carbon dioxide against year` · `+ slider: year`

**Metrics:** n2 = 78 % · o2 = 21 % · co2 = 414 ppm (live: 1750 → 280; 1900 → 296, +6 %; 1950 → 311, +11 %; 1980 → 339, +21 %; 2000 → 370, +32 %; 2020 → 414, +48 %)

**Interaction:** `slider`: year, 1750–2020, snapping to 1750, 1900, 1950, 1980, 2000, 2020 (starts at 2020). The points, the text and the metric update.

### Step 5 · One cylinder's worth · derive

**Title:** How much carbon dioxide does one LPG cylinder make?

**Scene:** The graph goes. Left: an LPG cylinder (`rect` x 70–170, y 90–260, tone error) labelled "14.2 kg of LPG". An arrow (`segment`) points right to `text` "about 43 kg of $\ce{CO2}$" (tone result, size 24) and "and about 22 kg of water" (tone muted). Below: a `panel` (x 60, y 280, w 680): "$\ce{2C4H10 + 13O2 -> 8CO2 + 10H2O}$", "2 × 58.0 = 116 g of butane → 8 × 44.0 = 352 g of $\ce{CO2}$", "1 kg of butane → 352 ÷ 116 = 3.03 kg of $\ce{CO2}$", "14.2 kg → 14.2 × 3.03 ≈ 43 kg of $\ce{CO2}$" (highlighted).

**Body:**

A full LPG cylinder for an Indian kitchen holds <b>14.2 kg</b> of gas. Treat it as butane, $\ce{C4H10}$. How much carbon dioxide does it make when all of it burns?

Every carbon atom in the fuel becomes one $\ce{CO2}$ molecule, and each picks up two oxygen atoms from the air. So the carbon dioxide weighs about three times as much as the fuel: about <b>43 kg</b> from one cylinder.

**Callout (insight):** The extra mass is oxygen taken from the air: about 51 kg of it. Check: 14.2 + 51 = 65 kg of reactants, and 43 + 22 = 65 kg of products.

**Changes:** `− the graph` · `+ an LPG cylinder and the carbon dioxide it makes` · `+ the calculation`

**Metrics:** n2 = 78 % · o2 = 21 % · co2 = 420 ppm

### Step 6 · Other pollutants · explore

**Title:** What else burning puts into the air

**Scene:** The cylinder and panel go. Top: a `card` (x 400, y 85, 560 × 64) with the pollutant's name. Below: a `panel` (x 60, y 150, w 680) with four lines: where it comes from, its equation, the harm, how to cut it. A `toggle` switches between:

- **Carbon monoxide:** "From: incomplete burning in engines and stoves"; $\ce{2CH4 + 3O2 -> 2CO + 4H2O}$; "Harm: poison; stops blood carrying oxygen"; "Cut it: catalytic converters, fresh air for stoves".
- **Soot:** "soot and fine dust (PM2.5)"; "From: diesel engines, burning crop stubble and wood"; $\ce{CH4 + O2 -> C + 2H2O}$; "Harm: tiny specks go deep into lungs; winter smog"; "Cut it: CNG buses, filters, no stubble burning".
- **Sulfur dioxide:** "From: sulfur in coal and diesel burning"; $\ce{S + O2 -> SO2}$; "Harm: acid rain; eats marble, harms lakes and trees"; "Cut it: low-sulfur fuel, scrubbers in power stations".
- **Nitrogen oxides:** "From: hot engines make $\ce{N2}$ and $\ce{O2}$ react"; $\ce{N2 + O2 -> 2NO}$; "Harm: acid rain, smog, breathing problems"; "Cut it: catalytic converter: $\ce{2CO + 2NO -> 2CO2 + N2}$".

**Body:**

Burning does more than add carbon dioxide. Switch between four pollutants to see where each comes from, what it does and how to cut it.

Sulfur dioxide and nitrogen oxides dissolve in rain to make <b>acid rain</b>. Soot and fine dust make the winter <b>smog</b> over many cities.

**Callout (tip):** A catalytic converter in a car's exhaust turns two pollutants into gases that are far less harmful: carbon monoxide becomes carbon dioxide, and nitrogen monoxide becomes nitrogen.

**Changes:** `− the cylinder and panel` · `+ a card and panel for one pollutant` · `+ switch: four pollutants`

**Metrics:** n2 = 78 % · o2 = 21 % · co2 = 420 ppm

**Interaction:** `toggle`: "Carbon monoxide", "Soot", "Sulfur dioxide", "Nitrogen oxides". The card and panel update.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The card and panel go. The greenhouse picture from step 3 returns, after the reveal (same ids). Top: `text` "more $\ce{CO2}$ → more heat sent back → a warmer Earth" (tone result).

**Body:**

- Air is a mixture: 78 % nitrogen, 21 % oxygen, about 1 % argon and about 0.04 % carbon dioxide (420 ppm).
- Greenhouse gases (carbon dioxide, water vapour, methane) absorb infrared from the warm ground and send some back: the <b>greenhouse effect</b>.
- Burning fossil fuels has raised carbon dioxide from 280 ppm to about 420 ppm, and Earth has warmed by about 1.1 °C.
- Burning a fuel makes more mass of carbon dioxide than the fuel itself, because oxygen joins it.
- Carbon monoxide, soot, sulfur dioxide and nitrogen oxides pollute the air; the last two cause acid rain.

**Callout (next):** Next: water, the other thing we can't live without, and how a city cleans river water until it is safe to drink.

**Changes:** `− card and panel` · `+ the greenhouse picture and the chain of cause`

**Metrics:** n2 = 78 % · o2 = 21 % · co2 = 420 ppm

## Recap

- Air: 78 % nitrogen, 21 % oxygen, about 1 % argon, about 0.04 % carbon dioxide.
- Greenhouse gases absorb infrared from the warm Earth and send some back down; this keeps Earth warm, and more of them make it warmer.
- Carbon dioxide has risen 48 % since 1750 (280 → 414 ppm by 2020), mainly from burning fossil fuels.
- 1 kg of butane burns to about 3 kg of carbon dioxide.
- Sulfur dioxide and nitrogen oxides cause acid rain; carbon monoxide is poisonous; soot causes smog. Cleaner fuels, filters and catalytic converters cut them.

## Practice

1. Which gas makes up most of the air, and about what percentage? — **Answer:** nitrogen, 78 % — _Why:_ out of every 100 particles of air, about 78 are nitrogen.
2. Name two greenhouse gases. — **Answer:** carbon dioxide and methane (water vapour is one too) — _Why:_ they absorb infrared; nitrogen and oxygen don't.
3. Why do we need some greenhouse effect? — **Answer:** without it Earth's average temperature would be about −18 °C — _Why:_ greenhouse gases send some of the ground's heat back down; today's average is about 15 °C.
4. Coal contains a little sulfur. Explain how burning it can lead to acid rain. — **Answer:** the sulfur burns to sulfur dioxide, which dissolves in rain to make it acidic — _Why:_ $\ce{S + O2 -> SO2}$.
5. A scooter burns 1.0 kg of petrol. Treat petrol as octane, $\ce{C8H18}$. About what mass of carbon dioxide is made? — **Answer:** about 3.1 kg — _Why:_ $\ce{2C8H18 + 25O2 -> 16CO2 + 18H2O}$: 2 × 114.0 = 228 g of octane → 16 × 44.0 = 704 g of $\ce{CO2}$; 704 ÷ 228 = 3.09.

## Visuals needed

- `circle`, `segment`, `text`: the Earth and its thin atmosphere.
- `grid` with `regions`: 100 squares of air coloured by gas.
- `circle`, `rect`, `segment`, `molecule` (carbon-dioxide preset, ball mode): Sun, ground, sunlight and infrared arrows, carbon dioxide molecules.
- `axes`, `point`: carbon dioxide against year.
- `rect`, `panel`: the LPG cylinder and the calculation.
- `card`, `panel`: one pollutant at a time.

## Next up

`water-treatment`: from the air to water; next you follow river water through a treatment works to the tap.
