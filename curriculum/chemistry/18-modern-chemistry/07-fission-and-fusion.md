---
id: fission-and-fusion
module: 18-modern-chemistry
title: Fission and fusion
summary: Split every uranium-235 nucleus in one gram and you get as much heat as burning 2.5 tonnes of coal. Weigh the products and find where that energy comes from.
level: advanced
minutes: 10
requires: [radioactivity]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Fission and fusion

## Why this matters

India's nuclear power stations, from Tarapur to Kudankulam, get their heat from splitting uranium nuclei, and the Sun shines by joining hydrogen nuclei. Both give out millions of times more energy per gram than any fuel you can burn. This lesson balances the nuclear equations, weighs the products in grams per mole, and uses $E = mc^2$ to turn the missing mass into kJ/mol, the unit you use for chemical reactions.

## Goals

1. Balance a fission equation, keeping $A$ and $Z$ in step (ticks at step 2)
2. Find the mass lost per mole and use $E = mc^2$ to get the energy in kJ/mol (ticks at step 4)
3. Explain a chain reaction and how a reactor holds it at $k = 1$ (ticks at step 6)
4. Compare fusion with fission and say why fusion is so hard to do (ticks at step 8)

## Misconceptions this lesson fixes

- **Mass is always exactly conserved** → a mole of fissions loses 0.186 g; chemical reactions lose mass too, but far too little to weigh (step 3).
- **Nuclear energy is only a stronger kind of burning** → no electrons change partners; mass itself turns into energy, millions of times more per gram (steps 1 and 4).
- **A reactor can explode like an atom bomb** → its fuel has far too little uranium-235; it is held at $k = 1$ (step 6).
- **Small nuclei must join readily because they are simple** → both nuclei are positive and repel; they must collide in a gas over 100 million °C (step 8).

## Metrics (HUD)

| key | label        | meaning                                                |
| --- | ------------ | ------------------------------------------------------ |
| rx  | Reaction     | which nuclear reaction the numbers are about           |
| dm  | Mass lost    | mass that goes missing per mole of reactions           |
| E   | Energy       | energy given out per mole of reactions                 |
| k   | Chain number | new fissions set off by the neutrons from each fission |

Checks (python3), $c = 3.00 \times 10^8$ m/s and $N_A = 6.02 \times 10^{23}$ as in earlier lessons. Molar masses of the isotopes (g/mol, the same numbers as atomic masses in u, as in the physics lesson `fission-and-fusion`): uranium-235 235.0439, neutron 1.0087, barium-141 140.9144, krypton-92 91.9262, hydrogen-2 2.0141, hydrogen-3 3.0160, helium-4 4.0026. Fission: tops $1 + 235 = 141 + 92 + 3 = 236$, bottoms $0 + 92 = 56 + 36$; neutrons: U-235 143, Ba-141 85, Kr-92 56. Before $235.0439 + 1.0087 = 236.0526$ g; after $140.9144 + 91.9262 + 3.0260 = 235.8666$ g; lost 0.186 g (0.186033), $0.186 / 236.05 = 0.08\%$. $E = 1.86 \times 10^{-4} \times (3.00 \times 10^8)^2 = 1.67 \times 10^{13}$ J $= 1.67 \times 10^{10}$ kJ. With the pieces' later decays, about 200 MeV per fission: $200 \times 1.602 \times 10^{-13} \times 6.02 \times 10^{23} = 1.93 \times 10^{13}$ J $= 1.93 \times 10^{10}$ kJ/mol ($1.93 / 1.67 = 1.15$, "about 15% more"). Per gram $1.93 \times 10^{10} / 235 = 8.2 \times 10^7$ kJ; carbon $394 / 12.0 = 32.8$ kJ/g; ratio $2.5 \times 10^6$, so 1 g of uranium-235 ≈ 2.5 t of carbon. Per mole $1.93 \times 10^{10} / 394 = 4.9 \times 10^7$, "about 50 million". Carbon's mass loss $394\,000 / (3.00 \times 10^8)^2 = 4.4 \times 10^{-12}$ kg $= 4.4 \times 10^{-9}$ g; $0.186 / 4.4 \times 10^{-9} = 4.2 \times 10^7$. Chain from 4: $k = 0.5$: 4, 2, 1, 0, 0; $k = 1$: 4 × 5; $k = 2$: 4, 8, 16, 32, 64. Fusion: tops $2 + 3 = 4 + 1$, bottoms $1 + 1 = 2 + 0$; before $2.0141 + 3.0160 = 5.0302$ g (5.030151); after $4.0026 + 1.0087 = 5.0113$ g (5.011268); lost 0.0189 g; $E = 1.89 \times 10^{-5} \times 9.0 \times 10^{16} = 1.70 \times 10^{12}$ J $= 1.70 \times 10^9$ kJ/mol; per gram $1.70 \times 10^9 / 5.03 = 3.4 \times 10^8$ kJ; $3.4 \times 10^8 / 8.2 \times 10^7 = 4.1$. Sun: about $4 \times 10^9$ kg (4 million tonnes) of mass per second. Fuel: natural uranium 0.7% uranium-235, enriched fuel a few per cent; a bomb needs over 90%. Practice: $236 - 140 - 94 = 2$, $92 = 54 + 38$; $2.0 \times 10^{-4} \times 9.0 \times 10^{16} = 1.8 \times 10^{13}$ J; $2^{10} = 1024$; $890\,000 / 9.0 \times 10^{16} = 9.9 \times 10^{-12}$ kg; $3.4 \times 10^8 / 32.8 = 1.0 \times 10^7$.

## Storyboard

### Step 1 · One gram · problem

**Title:** How can 1 g of uranium match tonnes of coal?

**Scene:** Left: a tiny pellet (`rect`, 24 × 24, tone `accent`) at (150, 200), labelled "1 g of uranium-235" and "every nucleus split" under it. Middle: "=" (x 300). Right: a heap of coal (`polygon`, tone `ink`, about x 400–760, y 130–320), labelled "about 2.5 tonnes of coal, burned". Bottom: "Where does so much energy come from?" (tone `unknown`).

**Body:**

India's nuclear power stations run on uranium. Splitting every uranium-235 nucleus in <b>1 gram</b> gives out as much heat as burning about <b>2.5 tonnes</b> of coal (taken as pure carbon).

That is millions of times more energy per gram than any chemical reaction gives. Where can so much energy come from?

**Callout (concept):** In a chemical reaction only the outer electrons change partners. Here, as in the last two lessons, the nucleus itself changes.

**Changes:** `+ 1 g of uranium-235` · `+ 2.5 tonnes of coal`

**Metrics:** rx = ? · dm = ? · E = ? · k = ?

### Step 2 · Split in two · derive

**Title:** A neutron splits uranium-235

**Scene:** The pellet and coal go. Top row: a neutron (`counter`, r 12, tone `muted`) at (55, 130) with an arrow to a uranium-235 nucleus (`counter`, r 50, "92 p / 143 n") at (175, 130); an arrow on to a barium-141 nucleus ("56 p / 85 n", r 40, tone `accent`) at (360, 90) and a krypton-92 nucleus ("36 p / 56 n", r 34, tone `blue`) at (360, 190), named at their right; three neutrons (r 10) at (600, 95), (600, 135), (600, 175) with short arrows to the right and "3 neutrons" under them. Names under or beside each. Below: a `panel` (x 60, y 255, w 680) "Both rows balance": "$\ce{^{1}_{0}n + ^{235}_{92}U -> ^{141}_{56}Ba + ^{92}_{36}Kr + 3 ^{1}_{0}n}$", "tops: $1 + 235 = 141 + 92 + 3 = 236$", "bottoms: $0 + 92 = 56 + 36 + 0$".

**Body:**

In 1938 Otto Hahn and Fritz Strassmann fired slow neutrons at uranium and found barium among the products. Lise Meitner and Otto Frisch explained it: a uranium-235 nucleus <b>takes in a neutron and splits in two</b>, giving out 2 or 3 more neutrons.

This is <b>fission</b>. It is a nuclear equation, so the tops ($A$) and the bottoms ($Z$) balance, as for alpha and beta decay.

**Callout (tip):** Uranium-235 can split in many ways; barium and krypton is one of them. Every way balances, and each gives out 2 or 3 neutrons.

**Changes:** `− pellet and coal` · `+ a neutron splitting uranium-235` · `+ the equation, checked`

**Metrics:** rx = U-235 fission · dm = ? · E = ? · k = ?

### Step 3 · Weigh it · predict

**Title:** Is any mass lost?

**Scene:** The nuclei and equation go. Two `panel`s. Left (x 40, y 70, w 340) "Before (1 mol of fissions)": "uranium-235: 235.0439 g", "neutrons: 1.0087 g", "total: 236.0526 g". Right (x 420, y 70, w 340) "After": "barium-141: 140.9144 g", "krypton-92: 91.9262 g", "3 mol neutrons: 3.0260 g", "total: ?" (highlighted). After the reveal the last line reads "total: 235.8666 g" and "mass lost: 0.186 g per mole" (y 330, tone `result`) appears.

**Body:**

Weigh a mole of each substance before and after a mole of these fissions, that is $6.02 \times 10^{23}$ of them. The nucleons and protons balance. What about the mass?

After the reveal:

<b>A little less: 235.8666 g.</b> 0.186 g goes missing for every mole of uranium-235 split, about 0.08% of the mass.

Every nucleon is still there. They are held together more tightly in barium and krypton than in uranium, and that shows up as slightly less mass.

**Callout (warn):** Conservation of mass is still right for chemistry. Burning 12 g of carbon also loses mass, but only $4 \times 10^{-9}$ g, far too little to weigh. A nuclear change loses tens of millions of times more.

**Changes:** `− nuclei and equation` · `+ masses before and after` · `~ (after you answer) the mass lost`

**Metrics:** rx = U-235 fission · dm = ? (after the answer: 0.186 g/mol) · E = ? · k = ?

**Interaction:** `predict`: "Compared with the 236.0526 g before, the products weigh…" Choices: (a) "exactly the same: mass is always conserved" (b) "more: 3 neutrons come out" (c) "a little less" ✔ (d) "much less: part of the nucleus is destroyed". Hint for (a): "In chemistry that holds better than any balance can measure. Add up the After column." Hint for (b): "The 3 neutrons are already in the After column. Add it up." Hint for (d): "Every nucleon is still there: 236 before and 236 after. Only a tiny mass is missing."

### Step 4 · E = mc² · derive

**Title:** Lost mass becomes energy: E = mc²

**Scene:** The two panels go. Left: a `panel` (x 30, y 50, w 410) "Energy from 1 mol of fissions": "$E = mc^2$, with $c = 3.00 \times 10^8$ m/s", "$m = 0.186$ g $= 1.86 \times 10^{-4}$ kg", "$E = 1.86 \times 10^{-4} \times (3.00 \times 10^8)^2$", "$= 1.67 \times 10^{13}$ J $= 1.67 \times 10^{10}$ kJ", "the pieces decay later: about 15% more", "in all: $1.93 \times 10^{10}$ kJ per mole" (highlighted). Right: a `panel` (x 460, y 50, w 315) "Per gram": "carbon: $394 \div 12.0 = 32.8$ kJ", "U-235: $1.93 \times 10^{10} \div 235$", "$= 8.2 \times 10^7$ kJ", "$\dfrac{8.2 \times 10^7}{32.8} = 2.5$ million" (highlighted), "1 g of U-235 ≈ 2.5 t of carbon".

**Body:**

Einstein showed that mass is a form of energy: $E = mc^2$, where $c$ is the speed of light. $c^2$ is enormous, so <b>a tiny mass is a huge energy</b>.

The 0.186 g gives $1.67 \times 10^{10}$ kJ per mole at the moment of splitting, and the radioactive pieces give about 15% more as they decay. That is about <b>50 million times</b> the 394 kJ from burning a mole of carbon.

**Callout (insight):** Chemical energy obeys $E = mc^2$ too: the 394 kJ from burning a mole of carbon is the $4 \times 10^{-9}$ g that goes missing. Nuclear forces are far stronger, so far more mass turns into energy.

**Changes:** `− masses` · `+ energy from the lost mass` · `+ per gram: uranium against carbon`

**Metrics:** rx = U-235 fission · dm = 0.186 g/mol · E = $1.93 \times 10^{10}$ kJ/mol · k = ?

### Step 5 · Chain reaction · explore

**Title:** One fission can set off many more

**Scene:** The panels go. Five rows of dots (`counter`s, r 4, 9 apart), one per generation, centred on x 400 at y 90, 150, 210, 270 and 330, with "gen 0" … "gen 4" at the left (x 40) and the count at the right (x 740). Under them (y 395): a `text` describing the case. A toggle chooses $k$: 0.5 → rows 4, 2, 1, then "none", "none", "on average 0.5 more each: it dies out"; 1 → 4, 4, 4, 4, 4, "each fission sets off 1 more: it stays steady"; 2 → 4, 8, 16, 32, 64, "each fission sets off 2 more: it doubles".

**Body:**

Each fission gives out 2 or 3 neutrons, and each can split another uranium-235 nucleus: a <b>chain reaction</b>. What matters is how many new fissions each fission sets off on average, the <b>chain number</b> $k$.

Switch $k$. Start with 4 fissions: with $k = 2$ they double every generation, with $k = 0.5$ they die away, and with $k = 1$ they stay steady.

**Callout (concept):** Neutrons that escape from the fuel, or are soaked up by other nuclei, cause no fission. That is why $k$ can be less than the 2 or 3 neutrons each fission gives out.

**Changes:** `− energy working` · `+ five generations of fissions` · `+ toggle: chain number k`

**Metrics:** rx = U-235 fission · dm = 0.186 g/mol · E = $1.93 \times 10^{10}$ kJ/mol · k = 2 (live: 0.5, 1, 2)

**Interaction:** `toggle`: $k = 0.5$ / $k = 1$ / $k = 2$ (starts at 2). The rows of dots, their counts, the text and the $k$ metric update.

### Step 6 · Keep it steady · insight

**Title:** A reactor holds the chain at k = 1

**Scene:** The dots go. Left: a reactor core: a tank of water (`rect`, x 60–400, y 90–380, tone `teal`, fill 0.15); 4 fuel rods (`rect`s, 24 wide, x 100, 180, 260, 340, y 130–350, tone `accent`); 3 control rods (`rect`s, 16 wide, between them, y 90–230, tone `ink`). Labels: "control rods" above (y 65) and "fuel rods" and "water" under the tank (y 405). Right: a `panel` (x 440, y 90, w 335) "Reactor": "fuel: uranium oxide pellets", "control rods: soak up neutrons", "water: slows the neutrons", "the heat boils water for steam", "held at exactly $k = 1$" (highlighted).

**Body:**

A power station needs steady heat, so it holds its chain reaction at <b>exactly $k = 1$</b>. <b>Control rods</b> of boron or cadmium soak up spare neutrons: push them in and $k$ drops; pull them out and it rises.

Water (heavy water in most of India's reactors) slows the neutrons down, because uranium-235 catches slow neutrons best. The heat boils water, and the steam turns a turbine.

**Callout (warn):** A reactor cannot explode like an atom bomb. Its fuel has far too little uranium-235 (0.7% to a few per cent; a bomb needs over 90%). It can overheat if its cooling fails, so it has many layers of safety.

**Changes:** `− generations` · `+ a reactor core` · `+ what each part does`

**Metrics:** rx = U-235 fission · dm = 0.186 g/mol · E = $1.93 \times 10^{10}$ kJ/mol · k = 1

### Step 7 · Join together · derive

**Title:** Fusion: joining light nuclei

**Scene:** The reactor goes. Top row (y 120): a hydrogen-2 nucleus ("1 p / 1 n", r 30) at x 80, "+", a hydrogen-3 nucleus ("1 p / 2 n", r 34) at x 215, an arrow, a helium-4 nucleus ("2 p / 2 n", r 36, tone `result`) at x 410, "+", a neutron (r 14) at x 520, and "+ energy" (tone `result`) at x 650. Names under each (y 175). Below: a `panel` (x 60, y 215, w 680) "Mass before and after (per mole)": "$\ce{^{2}_{1}H + ^{3}_{1}H -> ^{4}_{2}He + ^{1}_{0}n}$", "before: $2.0141 + 3.0160 = 5.0302$ g; after: $4.0026 + 1.0087 = 5.0113$ g", "lost 0.0189 g: $E = 1.89 \times 10^{-5} \times (3.00 \times 10^8)^2 = 1.70 \times 10^{12}$ J", "per gram of fuel: $1.70 \times 10^9 \div 5.03 = 3.4 \times 10^8$ kJ, 4 × fission" (highlighted).

**Body:**

Light nuclei give out energy by <b>joining</b>. Hydrogen-2 (deuterium) and hydrogen-3 (tritium) fuse into helium-4 and a neutron. This is <b>fusion</b>, the kind of reaction that powers the Sun.

Here 0.0189 g goes missing per mole: $1.70 \times 10^9$ kJ/mol. That is less than fission per mole, but the fuel is so light that <b>per gram, fusion gives about 4 times as much</b>.

**Callout (concept):** The Sun fuses ordinary hydrogen into helium in several steps. Every second it turns about 4 million tonnes of mass into energy.

**Changes:** `− reactor` · `+ hydrogen-2 and hydrogen-3 joining` · `+ mass before and after`

**Metrics:** rx = D–T fusion · dm = 0.0189 g/mol · E = $1.70 \times 10^9$ kJ/mol · k = —

### Step 8 · Side by side · insight

**Title:** Fission and fusion side by side

**Scene:** The nuclei and panel go. A `table` (x 40, y 50, columns 200, 260, 260, row height 46): header " | fission | fusion"; "what happens | a heavy nucleus splits | light nuclei join"; "fuel | uranium-235 | hydrogen-2 and -3"; "energy per gram | $8.2 \times 10^7$ kJ | $3.4 \times 10^8$ kJ"; "leftovers | radioactive pieces | helium"; "needs | a chain of neutrons | over 100 million °C"; "in use | power stations | the Sun; experiments". The "needs" row highlighted.

**Body:**

Fission already makes electricity: India's first nuclear power station, at Tarapur, started in 1969. Its leftovers are radioactive and must be stored safely for thousands of years.

Fusion gives more per gram and leaves helium, but both nuclei are positive and <b>repel each other</b>. They touch only if they collide extremely fast, in a gas hotter than 100 million °C, held away from any wall by magnets. No power station runs on fusion yet.

**Callout (insight):** India is a partner in ITER, the giant fusion experiment being built in France. The Sun manages at about 15 million °C because it is huge and dense.

**Changes:** `− fusion working` · `+ table comparing fission and fusion`

**Metrics:** rx = both · dm = 0.186 or 0.0189 g/mol · E = per gram, fusion ≈ 4 × fission · k = —

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Left: the fission equation (y 100) with "fission: a heavy nucleus splits" (y 135, tone `accent`) and the fusion equation (y 220) with "fusion: light nuclei join" (y 255, tone `result`), and "$E = mc^2$" (y 330, large). Right: a `panel` "Rules" (x 400, y 40, w 380).

**Body:**

- <b>Fission</b>: a slow neutron splits a heavy nucleus such as uranium-235 into two middle-sized nuclei and 2 or 3 neutrons.
- <b>Fusion</b>: light nuclei such as hydrogen-2 and hydrogen-3 join to make helium.
- Nuclear equations balance: the tops ($A$) and the bottoms ($Z$).
- The products weigh a little less; the lost mass becomes energy, $E = mc^2$: millions of times more per gram than burning.
- A chain reaction with $k = 1$ runs a reactor; control rods soak up spare neutrons.

**Callout (next):** Next: nanomaterials. Back to electrons and bonds: carbon atoms arranged as sheets, tubes and footballs only a few nanometres across.

**Changes:** `− table` · `+ the two equations` · `+ rules`

**Metrics:** rx = both · dm = mass → energy · E = $E = mc^2$ · k = 1 in a reactor

## Recap

- Fission: a neutron splits uranium-235 into two smaller nuclei and 2 or 3 neutrons.
- Fusion: light nuclei join; per gram it gives about 4 times as much as fission.
- Tops and bottoms of nuclear equations balance.
- Mass lost × $c^2$ = energy given out; nuclear energies are millions of times chemical ones.
- Reactors keep the chain number at $k = 1$.

## Practice

1. Balance: $\ce{^{1}_{0}n + ^{235}_{92}U -> ^{140}_{54}Xe + ^{94}_{38}Sr + ?\ ^{1}_{0}n}$. How many neutrons come out? — **Answer:** 2 — _Why:_ tops $1 + 235 = 236 = 140 + 94 + 2$; bottoms $92 = 54 + 38$.
2. In another fission, 0.20 g of mass is lost per mole. How much energy is given out per mole? — **Answer:** $1.8 \times 10^{10}$ kJ — _Why:_ $E = 2.0 \times 10^{-4}\ \text{kg} \times (3.00 \times 10^8)^2 = 1.8 \times 10^{13}$ J.
3. A chain starts with 1 fission and $k = 2$. How many fissions are in the 10th generation after it? — **Answer:** 1024 — _Why:_ it doubles 10 times: $2^{10} = 1024$.
4. Burning a mole of methane gives out 890 kJ. How much mass is lost? — **Answer:** about $1 \times 10^{-8}$ g — _Why:_ $m = E/c^2 = 890\,000 \div (3.00 \times 10^8)^2 = 9.9 \times 10^{-12}$ kg; far too little to weigh.
5. Per gram, how many times more energy does deuterium–tritium fusion give than burning carbon? — **Answer:** about 10 million times — _Why:_ $3.4 \times 10^8 \div 32.8 = 1.0 \times 10^7$.

## Visuals needed

- Nuclei as `counter`s with proton and neutron counts as `text` (as in `radioactivity`); neutrons as small `counter`s; arrows as `segment`s.
- Nuclear equations in mhchem isotope notation.
- `panel`s for masses and energy working; a coal heap and a fuel pellet from `polygon` and `rect`.
- Rows of small `counter`s for generations of a chain reaction.
- Reactor core from `rect`s (tank, fuel rods, control rods).
- `table` comparing fission and fusion.

## Next up

`nanomaterials`: from the nucleus back to electrons and bonds: graphene, nanotubes and buckyballs, where size itself changes how a material behaves.
