---
id: extracting-metals
module: 06-metals-carbon-planet
title: Getting metals out of rock
summary: Aluminium is the most common metal in the ground, yet people were making iron 3000 years before they could make aluminium. The reactivity series explains why.
level: beginner
minutes: 9
requires: [reactivity-series, oxidation-and-reduction]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Getting metals out of rock

## Why this matters

There is more aluminium in the Earth's crust than any other metal, about 8 %. Yet people made iron tools 3000 years ago, while pure aluminium was first made in 1825 and was rarer than gold until 1886. The reason is the reactivity series: the more reactive a metal, the tighter its rock holds on to it, and the harder it is to get out.

## Goals

1. Say what an ore is, and why unreactive metals are found pure while reactive ones are locked in compounds (ticks at step 2)
2. Explain how heating with carbon takes oxygen away from a metal oxide (ticks at step 3)
3. Name the metal oxide as reduced and carbon as oxidised (ticks at step 4)
4. Use carbon's place in the series to choose carbon or electrolysis for a metal (ticks at step 6)
5. Work out the percentage of iron in iron oxide and the iron in a load of ore (ticks at step 7)

## Misconceptions this lesson fixes

- **Heating or melting an ore is enough to get the metal out** → molten iron oxide is still iron oxide; something must take the oxygen away (step 3).
- **"Reduced" means made smaller** → in chemistry, here, it means oxygen has been taken away (step 4).
- **Carbon can get any metal out of its oxide** → only metals below carbon in the series; aluminium oxide doesn't react (step 5).
- **The most common metal should be the cheapest and the first used** → aluminium is common but so reactive that it needed electricity (steps 1 and 6).

## Metrics (HUD)

| key    | label        | meaning                                 |
| ------ | ------------ | --------------------------------------- |
| metal  | Metal        | the metal we want                       |
| found  | Found as     | how it is found in the ground           |
| method | Extracted by | how it is got out                       |
| iron   | Iron you get | iron from the load of ore on the slider |

Checked values (python3, masses from the kit: Fe 55.8, O 16.0, Al 27.0): $\ce{Fe2O3}$ = 2 × 55.8 + 3 × 16.0 = 111.6 + 48.0 = 159.6; iron = 111.6 ÷ 159.6 = 69.92 % (69.9 %). Ore loads 100–1000 kg give 69.9, 139.8, …, 699.2 kg of iron (500 kg → 349.6 kg). $\ce{Al2O3}$: 54.0 ÷ 102.0 = 52.9 % aluminium. Crust: aluminium about 8 %, iron about 5 %. Equations balance: $\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$ (Fe 4, O 6, C 3 each side); $\ce{2CuO + C -> 2Cu + CO2}$ (Cu 2, O 2, C 1); $\ce{2ZnO + C -> 2Zn + CO2}$ (Zn 2, O 2, C 1).

## Storyboard

### Step 1 · Common but late · problem

**Title:** Why was the most common metal the last one we could make?

**Scene:** A `table` (x 70, y 70, 3 columns: metal, in the Earth's crust, first made pure). Rows: gold · a tiny trace · over 6000 years ago; copper · a tiny trace · about 7000 years ago; iron · about 5 % · about 3000 years ago; aluminium · about 8 % · 1825 (cheap only after 1886). The aluminium row is highlighted. Below: `text` "Most aluminium, yet made last. Why?" (tone unknown).

**Body:**

Aluminium is the most common metal in the Earth's crust: about 8 % of it. Iron is about 5 %, and gold and copper are only tiny traces.

Yet people were making copper 7000 years ago and iron 3000 years ago. Pure aluminium was first made in 1825, and for 60 years it was <b>more precious than gold</b>. Why was the most common metal the hardest to get?

**Callout (concept):** The Earth's crust is the thin rocky outer layer of the planet, the part we can dig into.

**Changes:** `+ table of four metals: how common, when first made` · `+ the question`

**Metrics:** metal = ? · found = ? · method = ? · iron = ?

### Step 2 · Locked in rock · explore

**Title:** Some metals are found pure; most are locked in compounds

**Scene:** The table goes. Left: a rock (`polygon`, x 80–360, y 90–270) whose look changes with the toggle; under it `text` with the sample name, its formula and "Found as: …". Right: the reactivity ladder from the last lesson, 11 `card`s (x 590, w 150, h 25, 29 apart from y 72), with the chosen metal highlighted. A `toggle` picks the sample:

- **Gold in quartz:** a grey rock with a gold nugget; "gold nugget", "$\ce{Au}$, the pure metal", "Found as: the metal itself"; gold highlighted.
- **Haematite:** a red-brown rock; "haematite (iron ore)", "$\ce{Fe2O3}$, iron oxide", "Found as: a compound"; iron highlighted.
- **Bauxite:** a tan rock; "bauxite (aluminium ore)", "$\ce{Al2O3}$, aluminium oxide", "Found as: a compound"; aluminium highlighted.

**Body:**

Gold is so unreactive that it sits in rock as the pure metal. You only have to dig it out and wash it.

Iron and aluminium react with oxygen, so in the ground they are joined to it as <b>oxides</b>. A rock with enough of a metal compound to be worth mining is called an <b>ore</b>. Switch between the three rocks and see where each metal sits on the ladder.

**Callout (insight):** The higher a metal is in the series, the more tightly it holds on to the oxygen, and the harder it is to pull away.

**Changes:** `− table` · `+ a rock sample and the reactivity ladder` · `+ switch: gold, haematite, bauxite`

**Metrics:** metal = gold · found = the pure metal · method = ? · iron = ? (haematite: iron · iron oxide; bauxite: aluminium · aluminium oxide)

**Interaction:** `toggle`: "Gold", "Haematite", "Bauxite". The rock, its labels, the highlighted card and the metrics update.

### Step 3 · Pull off the oxygen · predict

**Title:** How do you get iron out of iron oxide?

**Scene:** The rock and ladder go. Left: iron oxide drawn as particles in two rows (`circle`s with text: 4 "Fe", grey, and 6 "O", red), labelled "iron oxide, $\ce{Fe2O3}$". Right: three carbon atoms ("C", ink) labelled "carbon", with "+ heat" between. A big "?" under them. After the reveal: the oxygen atoms slide over to the carbon atoms and form three $\ce{CO2}$ molecules (top right, "carbon dioxide"), leaving four iron atoms in a row at the bottom left ("iron"), and the equation $\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$ appears at the bottom.

**Body:**

In iron ore, iron atoms are joined to oxygen atoms. To get iron, you must take the oxygen away. What could do that?

After the reveal:

Heat the ore with <b>carbon</b> (charcoal or coke). Carbon pulls the oxygen off the iron and leaves as carbon dioxide gas. What is left behind is iron metal.

This is what the first iron makers did in charcoal fires 3000 years ago, and what a blast furnace does today, at well over 1000 °C.

**Callout (warn):** Heating iron ore on its own does not give iron: melt it and you get molten iron oxide. The oxygen is bonded to the iron, so something has to pull it away.

**Changes:** `+ iron oxide as particles` · `+ carbon atoms and heat` · `~ (after you answer) the oxygen moves to the carbon; iron is left`

**Metrics:** metal = iron · found = iron oxide · method = ? · iron = ? (after the reveal: method = heat with carbon)

**Interaction:** `predict`: "What takes the oxygen away from iron oxide?" Choices: (a) "Heating it very strongly on its own" (b) "Heating it with carbon" ✔ (c) "Dissolving it in water" (d) "Crushing it into a fine powder". Hint for (a): "Heat alone only melts it. Molten iron oxide is still iron oxide." Hint for (c): "Iron oxide doesn't dissolve in water: rust doesn't wash off a bike." Hint for (d): "Crushing makes smaller pieces of iron oxide, not iron."

### Step 4 · Reduced and oxidised · insight

**Title:** The oxide is reduced; the carbon is oxidised

**Scene:** The particles go. Top: the equation $\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$ (size 30, y 90). Two `panel`s below: left (x 60, w 320) titled "iron oxide → iron": "loses oxygen", "is reduced"; right (x 420, w 320) titled "carbon → carbon dioxide": "gains oxygen", "is oxidised". Under them: `text` "Both happen together: a redox reaction".

**Body:**

Look at what happens to each substance. The iron oxide <b>loses oxygen</b>: chemists say it is <b>reduced</b>. The carbon <b>gains oxygen</b>: it is <b>oxidised</b>.

One can't happen without the other, because the oxygen has to go somewhere. That is why it is called a <b>redox</b> reaction: reduction and oxidation together.

**Callout (warn):** "Reduced" doesn't mean made smaller. Here it means oxygen has been taken away. Getting a metal from its oxide is always a reduction.

**Changes:** `− particles` · `+ the equation` · `+ what happens to each side: reduced and oxidised`

**Metrics:** metal = iron · found = iron oxide · method = reduction with carbon · iron = ?

### Step 5 · Carbon's place · derive

**Title:** Carbon only beats metals below it

**Scene:** The panels go. Right: the ladder returns, with a teal `card` "carbon (C)" sliding in between aluminium and zinc (12 cards, 27 apart from y 70, h 23). Left: a `glass` tube (x 110, base y 250) holding the oxide powder mixed with carbon, over a Bunsen `burner` (x 110, base y 420). Beside it: `text` with the experiment, the result and the equation. A `toggle` picks the oxide:

- **Copper oxide:** black powder; copper is below carbon → "Red-brown copper forms"; $\ce{2CuO + C -> 2Cu + CO2}$.
- **Iron oxide:** red-brown powder; iron is below carbon → "Iron forms"; $\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$.
- **Aluminium oxide:** white powder; aluminium is above carbon → "No reaction".

**Body:**

Taking oxygen from a metal oxide is a contest, like displacement. Carbon wins only against a metal that holds oxygen less tightly than carbon does. So chemists put <b>carbon in the series</b>, between aluminium and zinc.

Switch between the three oxides. Carbon takes the oxygen from copper oxide and iron oxide, which are below it, but it <b>can't</b> take it from aluminium oxide.

**Callout (insight):** Below carbon: heat with carbon. Above carbon: carbon is not strong enough.

**Changes:** `− the panels` · `+ carbon slides into the ladder` · `+ switch: three oxides heated with carbon`

**Metrics:** metal = copper · found = copper oxide · method = heat with carbon · iron = ? (iron: iron · iron oxide · heat with carbon; aluminium: aluminium · aluminium oxide · not carbon)

**Interaction:** `toggle`: "Copper oxide", "Iron oxide", "Aluminium oxide". The powder colour, highlighted cards, result and equation update.

### Step 6 · Too reactive for carbon · insight

**Title:** Aluminium needs electricity

**Scene:** The tube and burner go. Left: an electrolysis cell built from `rect`s: a steel tank lined with carbon (labelled "− lining"), molten aluminium oxide inside (tone given, "molten aluminium oxide"), carbon blocks dipping in from above ("+"), and a silver pool of aluminium at the bottom ("aluminium collects here"). Right: the ladder stays, with brackets (`segment`s) and labels: K to Al "electricity", Zn to Cu "heat with carbon", Ag and Au "found pure".

**Body:**

Aluminium is above carbon, so no furnace can free it. Instead, aluminium oxide is melted and a huge electric current is passed through it. This is <b>electrolysis</b>: splitting a compound with electricity. Aluminium metal collects at the bottom.

A cheap way to do this was only found in 1886, which is why aluminium was so precious before then. The same goes for sodium, magnesium and the other metals at the top.

**Callout (concept):** A metal's place in the series picks the method: electricity for the top, carbon for the middle, and a spade for the bottom.

**Changes:** `− tube and burner` · `+ electrolysis cell for aluminium` · `+ the ladder split into three methods`

**Metrics:** metal = aluminium · found = aluminium oxide · method = electrolysis · iron = ?

### Step 7 · How much iron? · technique

**Title:** Iron oxide is 69.9 % iron

**Scene:** The cell and ladder go. Top: a `panel` (x 60, y 40, w 680) of working: "$\ce{Fe2O3}$: 2 × 55.8 + 3 × 16.0 = 159.6", "iron in it: 2 × 55.8 = 111.6", "111.6 ÷ 159.6 = 0.699 = 69.9 %", and the live line "500 kg of ore → 349.6 kg of iron" (highlighted). Below: a bar (`rect`s, x 60, y 300, 0.68 units per kg) for the load of ore, split into an iron part (grey, 69.9 %) and an oxygen part (red, 30.1 %), labelled "iron 349.6 kg" above and "oxygen 150.4 kg" beside it. A slider sets the load: 100 to 1000 kg in steps of 100 (starts at 500).

**Body:**

How much iron can you get from iron ore? Use the masses from the periodic table: iron 55.8, oxygen 16.0. One unit of $\ce{Fe2O3}$ has a mass of 159.6, and 111.6 of that is iron.

So <b>69.9 %</b> of iron oxide is iron, whatever the amount. Slide the load of ore and watch the iron part of the bar grow in step.

**Callout (tip):** To find a percentage of a mass, multiply by the percentage and divide by 100: 69.9 % of 500 kg is 500 × 69.9 ÷ 100 = 349.5 kg (349.6 kg if you keep every digit of 69.92 %).

**Changes:** `− cell and ladder` · `+ percentage working` · `+ bar for the load of ore, split into iron and oxygen` · `+ slider for the load`

**Metrics:** metal = iron · found = iron oxide · method = heat with carbon · iron = 349.6 kg (live: 69.9 kg at 100 kg … 699.2 kg at 1000 kg)

**Interaction:** `slider`: load of pure iron oxide, 100–1000 kg in steps of 100 (starts at 500). The bar, its labels, the last panel line and the iron metric update. Values: 100 → 69.9, 200 → 139.8, 300 → 209.8, 400 → 279.7, 500 → 349.6, 600 → 419.5, 700 → 489.5, 800 → 559.4, 900 → 629.3, 1000 → 699.2 kg.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The bar and panel go. The ladder with carbon returns with its three brackets on the right. Left: a `panel` (x 40, y 80, w 400) titled "Getting metals out": "Ore: rock with a metal compound", "Below carbon: heat with carbon", "Above carbon: electrolysis", "Losing oxygen = reduction".

**Body:**

- An <b>ore</b> is rock with enough of a metal compound to be worth mining. Very unreactive metals, like gold, are found pure.
- Getting a metal from its oxide means taking the oxygen away: the oxide is <b>reduced</b>.
- Metals below carbon in the series are extracted by heating the oxide with carbon: $\ce{2Fe2O3 + 3C -> 4Fe + 3CO2}$.
- Metals above carbon, like aluminium, need <b>electrolysis</b>, which is why they were made so late.
- Iron oxide is 69.9 % iron by mass.

**Callout (next):** Next: iron is easy to make but slowly turns back into iron oxide. That is rusting, and you will see how to stop it.

**Changes:** `− bar and working` · `+ the summary panel`

**Metrics:** metal = all · found = pure or in ores · method = carbon or electrolysis · iron = 69.9 % of the ore

## Recap

- An ore is a rock with enough of a metal compound to be worth mining; the least reactive metals are found pure.
- Extracting a metal from its oxide is reduction: the oxide loses oxygen, and whatever takes the oxygen is oxidised.
- Carbon sits between aluminium and zinc in the reactivity series: it can reduce the oxides of metals below it.
- Metals above carbon (K, Na, Ca, Mg, Al) are extracted by electrolysis.
- Percentage of a metal in a compound = mass of the metal atoms ÷ mass of the formula × 100 %; iron oxide is 69.9 % iron.

## Practice

1. Why is gold found as nuggets, but sodium is never found as the metal? — **Answer:** gold is at the bottom of the series and hardly reacts; sodium is near the top and reacts with oxygen and water — _Why:_ reactive metals end up joined to other elements in compounds.
2. How would you extract zinc from zinc oxide? Write a balanced equation. — **Answer:** heat it with carbon; $\ce{2ZnO + C -> 2Zn + CO2}$ — _Why:_ zinc is below carbon in the series; each side has 2 Zn, 2 O and 1 C.
3. In $\ce{2CuO + C -> 2Cu + CO2}$, which substance is reduced and which is oxidised? — **Answer:** copper oxide is reduced; carbon is oxidised — _Why:_ copper oxide loses oxygen, carbon gains it.
4. Why can't magnesium be made by heating magnesium oxide with carbon? — **Answer:** magnesium is above carbon in the series, so carbon can't take its oxygen; electrolysis is used — _Why:_ carbon only wins against metals below it.
5. A steel works has 500 kg of pure iron oxide. How much iron can it get? — **Answer:** about 349.6 kg (350 kg) — _Why:_ iron oxide is 111.6 ÷ 159.6 = 69.9 % iron, and 500 × 111.6 ÷ 159.6 ≈ 349.6 kg.

## Visuals needed

- `table`: four metals, how common they are and when they were first made.
- `polygon`: rock samples (grey with a gold nugget, red-brown haematite, tan bauxite).
- `card`: the reactivity ladder, with carbon inserted (teal) in step 5.
- `circle` + `text`: iron, oxygen and carbon atoms that slide into $\ce{CO2}$ molecules.
- `glass` tube and `burner`: oxide and carbon heated.
- `rect`s: the electrolysis cell (tank, molten oxide, carbon blocks, aluminium pool); the percentage bar.
- `segment`: brackets on the ladder for the three methods.
- `panel`: redox panels, percentage working, recap.

## Next up

`rusting-and-corrosion`: iron made in a furnace slowly turns back into iron oxide in damp air; you will see why, and how paint, oil and zinc stop it.
