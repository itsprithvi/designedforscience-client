---
id: nuclear-fuel
module: cases
category: energy
uses: [fission-and-fusion, mass-energy]
title: 1 kg of uranium vs 2,700 tonnes of coal
summary: A lump of uranium smaller than a fist can give as much heat as a train of coal wagons. Count the nuclei and see why.
level: advanced
minutes: 7
requires: []
---

# 1 kg of uranium vs 2,700 tonnes of coal

## Why this matters

Coal and nuclear power stations both make heat to boil water. The difference is the fuel: burning a carbon atom gives a few eV, splitting a uranium-235 nucleus about 200 MeV (from the fission-and-fusion lesson). This case counts the nuclei in 1 kg of uranium-235, turns them into joules and tonnes of coal, checks the mass lost with $E = mc^2$ (from the mass-energy lesson), and ends with what real reactor fuel holds.

## Metrics (HUD)

| key  | label          | meaning                                            |
| ---- | -------------- | -------------------------------------------------- |
| E    | Heat from 1 kg | heat from splitting every nucleus in 1 kg of U-235 |
| coal | Coal to match  | coal giving the same heat                          |
| dm   | Mass turned    | mass turned into energy, by $E = mc^2$             |
| day  | Uranium a day  | uranium-235 a power station uses in one day        |

Checked with python3, with the values of the fission-and-fusion lesson. One fission about 200 MeV $\times 1.6 \times 10^{-13} = 3.2 \times 10^{-11}$ J. One nucleus $235 \times 1.66 \times 10^{-27} = 3.90 \times 10^{-25}$ kg, so 1 kg holds $2.56 \times 10^{24}$ nuclei → $8.2 \times 10^{13}$ J. Coal about 30 MJ/kg (a typical value for good coal): $8.2 \times 10^{13} \div 3.0 \times 10^7 = 2.73 \times 10^6$ kg, about 2,700 tonnes (README anchor 2,740 t), about 45 wagons of 60 t (typical load). Burning one carbon atom about 4 eV: $200 \times 10^6 \div 4 = 5 \times 10^7$ times less. Wrong answer: $E = mc^2$ for the whole kilogram $9 \times 10^{16} \div 3 \times 10^7 = 3 \times 10^9$ kg (3 million tonnes). Mass turned $8.2 \times 10^{13} \div 9 \times 10^{16} = 9.1 \times 10^{-4}$ kg (0.9 g); 1 kg of coal $3.3 \times 10^{-10}$ kg. A 1000 W heater: $8.2 \times 10^{13} \div 1000 \div 3.156 \times 10^7 = 2600$ years. U-235 about 18.8 g/cm³: 53 cm³, a cube about 4 cm on a side. A day at $P$ MW of heat: $P \times 10^6 \times 86\,400$ J; 3000 MW → $2.6 \times 10^{14}$ J → 3.16 kg of U-235 or 8,640 t of coal (144 wagons); 1500 MW → 1.58 kg, 4,320 t; 500 MW → 0.53 kg, 1,440 t. Natural uranium 0.72% U-235: $0.0072 \times 2730 = 19.7$, about 20 t of coal per kg, about 20,000 times 1 kg of coal.

## Storyboard

Model: every nucleus splits and every fission gives 200 MeV of heat; the warn in step 6 says why real fuel gives less.

### Step 1 · A kilogram of fuel · problem

**Title:** How much coal matches 1 kg of uranium?

**Scene:** Left: a small filled square (`rect`, tone `accent`) labelled "1 kg of / uranium-235", "=", and a dark coal heap (`polygon`) labelled "? tonnes of coal" (tone `unknown`). Right: a `panel` "What we know": "one fission: about 200 MeV", "1 MeV $= 1.6 \times 10^{-13}$ J", "coal: about 30 MJ per kg", "coal to match 1 kg: ?" (highlighted).

**Body:**

A coal power station burns coal to boil water. A nuclear one splits uranium-235 nuclei to do the same job. Good coal gives about <b>30 MJ</b> (30 million joules) of heat per kilogram (a typical value).

How many tonnes of coal give as much heat as <b>1 kg of uranium-235</b>, with every nucleus split?

**Changes:** `+ 1 kg of uranium-235` · `+ a heap of coal` · `+ what we know`

**Metrics:** E = ? · coal = ? · dm = ? · day = ?

### Step 2 · Your guess · predict

**Title:** A kilogram against a heap

**Scene:** As step 1. After the reveal the heap's label becomes "about 2,700 tonnes" (tone `result`).

**Body:**

One fission gives out about 200 MeV, about 50 million times more than burning one carbon atom. But one nucleus is tiny.

**Interaction:** `predict`

- Question: "How much coal gives as much heat as 1 kg of uranium-235?"
- "About 1 kg: a kilogram of fuel is a kilogram of fuel" — hint: "Burning one carbon atom gives about 4 eV; one fission gives about 200 MeV, 50 million times as much. Atom for atom, uranium wins hugely."
- "About 30 tonnes" — hint: "Too few. Work it through: 1 kg holds $2.56 \times 10^{24}$ nuclei, each giving $3.2 \times 10^{-11}$ J."
- "About 2,700 tonnes" ✓
- "About 3 million tonnes: all 1 kg becomes energy" — hint: "$E = mc^2$ for the whole kilogram would be $9 \times 10^{16}$ J. But fission turns less than 0.1% of the mass into energy: the pieces still weigh almost 1 kg."

**After the reveal:** "<b>About 2,700 tonnes</b>: a long line of coal wagons, matched by a lump of uranium about 4 cm on each side. The next steps work it out."

**Changes:** `~ (after you answer) the coal heap's label`

**Metrics:** E = ? · coal = ? · dm = ? · day = ? (after the answer: coal = 2,700 t)

### Step 3 · Count the nuclei · derive

**Title:** The heat in 1 kg of uranium-235

**Scene:** − the coal and what we know. Left: the uranium. Right: a wide `panel` "1 kg of uranium-235": "one nucleus: $235 \times 1.66 \times 10^{-27} = 3.90 \times 10^{-25}$ kg", "nuclei: $1 \div 3.90 \times 10^{-25} = 2.56 \times 10^{24}$", "one fission: 200 MeV $= 3.2 \times 10^{-11}$ J", "heat: $2.56 \times 10^{24} \times 3.2 \times 10^{-11}$", "$= 8.2 \times 10^{13}$ J" (highlighted).

**Body:**

One uranium-235 nucleus has a mass of about 235 u, so 1 kg holds $1 \div (235 \times 1.66 \times 10^{-27}) = 2.56 \times 10^{24}$ nuclei.

Each fission gives out $200 \times 1.6 \times 10^{-13} = 3.2 \times 10^{-11}$ J. Altogether: $2.56 \times 10^{24} \times 3.2 \times 10^{-11} =$ <b>$8.2 \times 10^{13}$ J</b>.

**Callout (concept):** $8.2 \times 10^{13}$ J is 82 million million joules: enough to run a 1000 W heater for about 2,600 years.

**Changes:** `− the coal heap` · `− what we know` · `+ the heat worked out`

**Metrics:** E = 8.2 × 10¹³ J · coal = 2,700 t · dm = ? · day = ?

### Step 4 · Into coal · derive

**Title:** 2,700 tonnes of coal

**Scene:** Left: the uranium, small, "1 kg of uranium-235", "gives as much heat as", and a 3 × 9 dot `grid` with all 27 dots shaded (tone `ink`), "each dot: 100 tonnes of coal". Right: a `panel` "Matching coal": "heat from 1 kg: $8.2 \times 10^{13}$ J", "coal: $3.0 \times 10^7$ J per kg", "$8.2 \times 10^{13} \div 3.0 \times 10^7$", "$= 2.7 \times 10^6$ kg", "= about 2,700 tonnes" (highlighted).

**Body:**

Each kilogram of coal gives $3.0 \times 10^7$ J. Coal needed: $8.2 \times 10^{13} \div 3.0 \times 10^7 = 2.7 \times 10^6$ kg, <b>about 2,700 tonnes</b>.

That is about 45 railway wagons of coal, at about 60 tonnes each (a typical load).

**Callout (insight):** Where does so much energy come from? $E = mc^2$: the pieces of 1 kg of uranium-235 weigh 0.9 g less than the uranium did. Burning 1 kg of coal loses only $3.3 \times 10^{-10}$ kg.

**Changes:** `~ the uranium, smaller` · `+ coal as dots` · `~ the working`

**Metrics:** E = 8.2 × 10¹³ J · coal = 2,700 t · dm = 0.9 g · day = ?

### Step 5 · A day's fuel · explore

**Title:** Feeding a power station for a day

**Scene:** Left: a uranium cube whose side grows with the cube root of the mass, labelled "uranium-235:" and the kilograms. Right: "or coal: 8,640 tonnes", a 6 × 20 dot `grid` (one shaded dot per 100 tonnes), "each dot: 100 tonnes of coal", "heat in one day: $2.6 \times 10^{14}$ J", "about 1,000 MW of electricity".

**Body:**

A big power station makes about 3000 MW of heat, and turns about a third of it into 1000 MW of electricity (typical figures). Drag the slider to change its heat output and see a day's fuel.

A day at 3000 MW is $3.0 \times 10^9 \times 86\,400 = 2.6 \times 10^{14}$ J: <b>3.2 kg of uranium-235</b>, or <b>8,640 tonnes of coal</b>.

**Interaction:** `slider`: heat output, 500 to 3000 MW in steps of 500 (starts at 3000). The cube, its mass, the coal dots and the readouts update (values in the checked numbers above).

**Callout (insight):** That much coal fills about 140 wagons every day, against a few kilograms of uranium-235.

**Changes:** `− the working` · `+ heat output you choose` · `+ a day's uranium and coal`

**Metrics:** E = 8.2 × 10¹³ J · coal = 2,700 t · dm = 0.9 g · day = live

### Step 6 · Real fuel · insight

**Title:** Real reactor fuel

**Scene:** − the day's fuel. Left: a 10 × 14 dot `grid` with one dot shaded (tone `accent`), "natural uranium: about 1 atom / in 140 is uranium-235 (coloured)". Right: a `panel` "Natural uranium": "natural uranium: 0.72% U-235", "in 1 kg: 7.2 g of U-235", "if it all split: $0.0072 \times 2730$", "= about 20 tonnes of coal" (highlighted).

**Body:**

Real fuel is not pure uranium-235. Natural uranium is only <b>0.7% uranium-235</b>; the rest is uranium-238, which hardly splits with slow neutrons.

Most of India's reactors burn natural uranium. If all of its uranium-235 split, 1 kg would match $0.0072 \times 2730 \approx 20$ tonnes of coal: still about 20,000 times more than 1 kg of coal.

**Callout (warn):** "1 kg of uranium = 2,700 tonnes of coal" is for pure uranium-235, with every nucleus split. Real fuel has much less uranium-235, and not all of it splits before the fuel is changed.

**Changes:** `− the power station's fuel` · `+ natural uranium as dots` · `+ the real figure`

**Metrics:** E = 8.2 × 10¹³ J · coal = 2,700 t · dm = 0.9 g · day = 3.2 kg

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Left: the uranium. Right: a `panel` "Nuclear fuel": "heat = nuclei × energy of one fission", "1 kg of uranium-235: $8.2 \times 10^{13}$ J", "coal to match: heat ÷ 30 MJ per kg", "only 0.9 g of mass becomes energy", "real fuel: 0.7% uranium-235".

**Body:**

- One fission gives about 200 MeV $= 3.2 \times 10^{-11}$ J.
- 1 kg of uranium-235 holds $2.56 \times 10^{24}$ nuclei: split them all for $8.2 \times 10^{13}$ J.
- At about 30 MJ per kg, that matches about 2,700 tonnes of coal.
- Only 0.9 g of the 1 kg turns into energy, by $E = mc^2$; burning coal turns far less.
- A 3000 MW station uses about 3.2 kg of uranium-235 a day, or 8,640 tonnes of coal.
- Physics used: fission and fusion; $E = mc^2$ and binding energy.

**Callout (insight):** Fission's waste is radioactive and must be stored safely for a very long time. Coal's waste goes into the air as carbon dioxide.

**Changes:** `− natural uranium` · `+ the uranium` · `+ the rules`

**Metrics:** E = 8.2 × 10¹³ J · coal = 2,700 t · dm = 0.9 g · day = 3.2 kg

## Visuals needed

- Uranium: a filled `rect` square (tone `accent`).
- Coal: a dark `polygon` heap; amounts of coal as dot `grid`s, each dot 100 tonnes.
- Natural uranium: a 10 × 14 dot `grid` with one dot shaded.
