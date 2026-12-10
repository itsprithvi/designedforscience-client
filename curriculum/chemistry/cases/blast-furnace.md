---
id: blast-furnace
module: cases
category: industry
uses: [extracting-metals, reacting-masses]
title: Making iron in a blast furnace
summary: A blast furnace turns rusty-red rock into molten iron. Work out how much iron oxide and carbon monoxide one tonne of iron needs, and what happens to the rock.
level: intermediate
minutes: 7
requires: []
---

# Making iron in a blast furnace

## Why this matters

Almost every steel spoon, rail and building frame began as iron oxide in a blast furnace. The furnace runs on one reduction reaction, and reacting masses tell a steel plant exactly how much ore and coke to feed it for every tonne of iron.

## Metrics (HUD)

| key | label           | meaning                                    |
| --- | --------------- | ------------------------------------------ |
| fe  | Iron            | the iron we want to make                   |
| ox  | Iron oxide      | the pure $\ce{Fe2O3}$ that holds that iron |
| co  | Carbon monoxide | the carbon monoxide needed to reduce it    |
| ore | Ore needed      | the rock dug up, which is not pure oxide   |

## Storyboard

Model for the whole case: haematite ore is iron(III) oxide, $\ce{Fe2O3}$, mixed with rock (mostly sand, silicon dioxide). Kit masses: Fe 55.8, O 16.0, C 12.0, so $\ce{Fe2O3}$ 159.6, CO 28.0, $\ce{CO2}$ 44.0; iron oxide is 69.9 % iron (extracting-metals lesson). The furnace is a math-2d `polygon` with `rect` layers of slag and molten iron; method cards are `card`s joined by arrow `segment`s, as in the reacting-masses lesson. Temperatures are rounded typical values.

### Step 1 · A tower of fire · problem

**Title:** How much iron oxide makes 1 tonne of iron?

**Scene:** Left: the blast furnace (`polygon`), “iron ore + coke + limestone” fed in at the top, “hot air” blown in near the bottom, a slag layer and a molten iron layer at the bottom, tapped off as “slag” and “molten iron”. Right: “1 tonne of iron”, “needs ? tonnes of iron oxide” (tone `unknown`), “about 200 °C at the top”, “about 2000 °C near the bottom” (tone `muted`).

**Body:**

A blast furnace is a steel tower about 30 m tall, filled from the top with <b>iron ore</b>, <b>coke</b> (almost pure carbon, made from coal) and <b>limestone</b>. Hot air is blown in near the bottom, and molten iron runs out of a tap.

The ore is iron oxide, $\ce{Fe2O3}$, mixed with rock. To make 1 tonne of iron, how much iron oxide must go in?

**Callout (concept):** A big blast furnace runs day and night for years and can make about 10 000 tonnes of iron a day.

**Changes:** `+ blast furnace with its inputs and outputs` · `+ the question`

**Metrics:** fe = 1 t · ox = ? · co = ? · ore = ?

### Step 2 · Coke makes the gas · insight

**Title:** Carbon monoxide takes the oxygen

**Scene:** The furnace stays. Right: `panel` “Inside the furnace”: “$\ce{C + O2 -> CO2}$”, “coke burns in the hot air: heat”, “$\ce{CO2 + C -> 2CO}$”, “more hot coke makes carbon monoxide”, “$\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$”, “carbon monoxide takes the oxygen” (line 5 highlighted). Bottom: “iron oxide is reduced; carbon monoxide is oxidised”.

**Body:**

Coke burns in the hot air and heats the furnace. The carbon dioxide made then meets more hot coke and becomes <b>carbon monoxide</b>, CO, a gas that rises through every gap in the ore.

Carbon monoxide pulls the oxygen off the iron oxide: $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$. The iron oxide loses oxygen, so it is <b>reduced</b>; the carbon monoxide gains oxygen, so it is oxidised.

**Callout (concept):** Check the balance: 2 Fe, 3 C and 6 O on each side.

**Changes:** `+ the three furnace reactions` · `+ reduced and oxidised`

**Metrics:** fe = 1 t · ox = ? · co = ? · ore = ?

### Step 3 · Your guess · predict

**Title:** 1 tonne of iron needs how much Fe₂O₃?

**Scene:** − the furnace and panel. A `card` “? t of $\ce{Fe2O3}$” (tone `unknown`), an arrow “in the furnace”, a `card` “1 t of iron”. Below: “iron oxide is 69.9 % iron”.

**Body:**

From the extracting-metals lesson: iron oxide is <b>69.9 % iron</b> by mass. The rest is oxygen, which leaves as carbon dioxide.

**Interaction:** `predict`

- Question: "What mass of pure iron oxide holds 1 tonne of iron?"
- "0.70 t: iron oxide is 69.9 % iron" — hint: "0.70 t is the iron inside 1 t of oxide. You need more oxide than the iron you want, not less."
- "1 t: the iron just comes out" — hint: "The oxide also holds oxygen. That mass leaves as carbon dioxide, so you need more than 1 t."
- "1.43 t" ✓
- "2 t: there are two Fe in each $\ce{Fe2O3}$" — hint: "The two Fe atoms are already counted in the 69.9 %. Use the masses, not the number of atoms."

**After the reveal:** "<b>1.43 t.</b> Only 69.9 % of the oxide is iron, so you need $1 \div 0.699 = 1.43$ t of it to hold 1 t of iron. The next step checks it with moles." The first card shows “1.43 t of $\ce{Fe2O3}$” (tone `result`).

**Changes:** `− the furnace and panel` · `+ oxide card → iron card` · `~ (after you answer) 1.43 t`

**Metrics:** fe = 1 t · ox = ? (after the reveal: 1.43 t) · co = ? · ore = ?

### Step 4 · Moles to masses · derive

**Title:** Work backwards from the iron

**Scene:** Top: “$\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$”. Method `card`s: “1 000 000 g Fe” → ÷ 55.8 → “17 900 mol Fe” → ÷ 2 (ratio 1 : 2) → “8960 mol $\ce{Fe2O3}$” → × 159.6 → “1.43 t $\ce{Fe2O3}$”. Below: `panel` “Check”: “$\ce{Fe2O3}$: $2 \times 55.8 + 3 \times 16.0 = 159.6$”, “$8960 \times 159.6 = 1\,430\,000$ g = 1.43 t”, “1 t ÷ 0.699 = 1.43 t”.

**Body:**

Mass → moles: 1 tonne is 1 000 000 g, and $1\,000\,000 \div 55.8 = 17\,900$ mol of iron. Each $\ce{Fe2O3}$ gives 2 Fe, so you need half as many: 8960 mol of iron oxide.

Moles → mass: $\ce{Fe2O3}$ is $2 \times 55.8 + 3 \times 16.0 = 159.6$ g/mol, and $8960 \times 159.6 = 1\,430\,000$ g = <b>1.43 t</b>. That agrees with $1 \div 0.699$.

**Callout (warn):** When you know the part and want the whole, divide by the percentage: 1 t ÷ 0.699. Multiplying (1 t × 0.699 = 0.70 t) gives the iron in 1 t of oxide, the opposite question.

**Changes:** `− the guess` · `+ the method cards` · `+ the check`

**Metrics:** fe = 1 t · ox = 1.43 t · co = ? · ore = ?

### Step 5 · The gas bill · technique

**Title:** How much carbon monoxide?

**Scene:** Two rows of 3 `card`s. “carbon monoxide needed”: “17 900 mol Fe” → × 3 ÷ 2 → “26 900 mol CO” → × 28.0 → “753 kg CO”. “carbon dioxide given off”: “17 900 mol Fe” → × 3 ÷ 2 → “26 900 mol $\ce{CO2}$” → × 44.0 → “1.18 t $\ce{CO2}$”. Bottom: “carbon in that CO: 26 900 × 12.0 g = 323 kg”.

**Body:**

The equation uses 3 CO for every 2 Fe, so 17 900 mol of iron needs $17\,900 \times 3 \div 2 = 26\,900$ mol of carbon monoxide: $26\,900 \times 28.0$ g ≈ <b>753 kg</b>. That carbon monoxide holds 323 kg of carbon from the coke.

Each CO leaves as one $\ce{CO2}$: about <b>1.18 t</b> of carbon dioxide for every tonne of iron, from this reaction alone.

**Callout (insight):** Real furnaces burn more coke than this, for heat. Making steel releases about 1.9 t of carbon dioxide per tonne on average around the world.

**Changes:** `− the method cards` · `+ carbon monoxide and carbon dioxide cards`

**Metrics:** fe = 1 t · ox = 1.43 t · co = 753 kg · ore = ?

### Step 6 · Rock in the ore · explore

**Title:** Drag the purity of the ore

**Scene:** Top: “ore that is 90 % iron oxide”, “ore for 1 t of iron: 1.43 ÷ 0.9 = 1.59 t” (tone `result`). A stacked bar, 250 scene units per tonne: “iron oxide: 1.43 t” (tone `error`) and “rock (mostly sand): 0.16 t” (tone `muted`), with those two labels under the bar. Bottom: “every bit of that rock has to come out of the furnace too”.

**Body:**

Ore is never pure iron oxide. Drag how much of the ore is iron oxide. The 1.43 t of iron oxide stays the same, but the less pure the ore, the more rock comes with it.

Good ore, like much Indian haematite, is about 90 % iron oxide (about 62 % iron). Then 1 t of iron needs about <b>1.6 t of ore</b>.

**Interaction:** `slider` iron oxide in the ore, 60 to 100 %, step 10, start 90. Working, bar and metrics update.

| % oxide  | 60   | 70   | 80   | 90   | 100  |
| -------- | ---- | ---- | ---- | ---- | ---- |
| ore (t)  | 2.38 | 2.04 | 1.79 | 1.59 | 1.43 |
| rock (t) | 0.95 | 0.61 | 0.36 | 0.16 | 0    |

**Changes:** `− the gas cards` · `+ ore slider` · `+ oxide and rock bar`

**Metrics:** fe = 1 t · ox = 1.43 t · co = 753 kg · ore = live

### Step 7 · Limestone and slag · insight

**Title:** Limestone carries the rock away

**Scene:** The furnace returns, slag and iron layers outlined. Right: `panel` “Removing the sand”: “$\ce{CaCO3 -> CaO + CO2}$”, “limestone breaks down in the heat”, “$\ce{CaO + SiO2 -> CaSiO3}$”, “calcium oxide + sand → slag”, “slag floats off the molten iron” (line 3 highlighted).

**Body:**

The sand in the ore would clog the furnace. Limestone, calcium carbonate, breaks down in the heat into <b>calcium oxide</b>, which reacts with the sand to make molten calcium silicate: <b>slag</b>.

Slag is lighter than iron, so it floats on top and is tapped off separately. It is not wasted: it goes into cement and road building.

**Callout (insight):** The iron from a blast furnace still holds about 4 % carbon, which makes it brittle. Blowing oxygen through it burns most of that carbon away and turns it into steel.

**Changes:** `− the slider and bar` · `+ the furnace` · `+ the slag reactions`

**Metrics:** fe = 1 t · ox = 1.43 t · co = 753 kg · ore = 1.59 t

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** A row of `card`s: “1.59 t of ore” → remove 0.16 t of rock → “1.43 t $\ce{Fe2O3}$” → + 753 kg CO → “1 t of iron”. Below: “$\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$” and “iron oxide is reduced by carbon monoxide”.

**Body:**

- Coke burns to make heat and carbon monoxide; carbon monoxide reduces the iron oxide: $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$.
- 1 t of iron needs 1.43 t of pure $\ce{Fe2O3}$: divide by 69.9 %, or go mass → moles → ratio → mass.
- The same reaction needs 753 kg of carbon monoxide and gives off 1.18 t of carbon dioxide.
- Limestone turns the sand in the ore into slag, which floats off the molten iron.
- Chemistry used: extracting metals; reacting masses.

**Callout (insight):** Steel plants are testing hydrogen instead of carbon monoxide: $\ce{Fe2O3 + 3H2 -> 2Fe + 3H2O}$ gives off water, not carbon dioxide.

**Changes:** `− the furnace` · `+ the whole chain on cards`

**Metrics:** fe = 1 t · ox = 1.43 t · co = 753 kg · ore = 1.59 t

## Visuals needed

- Blast furnace from math-2d `polygon`, `rect` and arrow `segment`s; method cards from `card`; ore bar from `rect`.

## Numbers (checked with python3)

- $\ce{Fe2O3}$ = 2 × 55.8 + 3 × 16.0 = 159.6; iron fraction 111.6 / 159.6 = 0.699.
- $1\,000\,000 \div 55.8 = 17\,921$ mol Fe; ÷ 2 = 8961 mol; × 159.6 = 1 430 108 g = 1.43 t. $1 / 0.6992 = 1.430$.
- CO: 17 921 × 1.5 = 26 882 mol; × 28.0 = 752.7 kg; × 44.0 = 1182.8 kg $\ce{CO2}$; × 12.0 = 322.6 kg C.
- Ore: 1.4301 / f for f = 0.6–1.0: 2.38, 2.04, 1.79, 1.59, 1.43; rock = ore − 1.43: 0.95, 0.61, 0.36, 0.16, 0. 62 % Fe ore: 0.62 / 0.699 = 0.89 oxide.
- Balances: $\ce{C + O2 -> CO2}$; $\ce{CO2 + C -> 2CO}$ (C 2, O 2); $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$ (Fe 2, C 3, O 6); $\ce{CaCO3 -> CaO + CO2}$; $\ce{CaO + SiO2 -> CaSiO3}$ (Ca 1, Si 1, O 3); $\ce{Fe2O3 + 3H2 -> 2Fe + 3H2O}$ (Fe 2, H 6, O 3).
