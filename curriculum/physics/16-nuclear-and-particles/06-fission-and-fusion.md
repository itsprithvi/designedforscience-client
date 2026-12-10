---
id: fission-and-fusion
module: 16-nuclear-and-particles
title: Fission and fusion
summary: In 1938 two chemists fired neutrons at uranium and found barium, an element far lighter. They had split the atom, and opened the way to nuclear power and to understanding the Sun.
level: advanced
minutes: 10
requires: [mass-energy]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Fission and fusion

## Why this matters

In Berlin in 1938, Otto Hahn and Fritz Strassmann fired slow neutrons at uranium. Among the products they found barium, with only 56 protons to uranium's 92. Lise Meitner and Otto Frisch worked out what had happened: the uranium nucleus had split in two. Splitting heavy nuclei now runs India's nuclear power stations, and joining light ones powers the Sun.

## Goals

1. Describe fission of uranium-235 and check that nucleons and protons balance (ticks at step 2)
2. Find the energy given out by one fission from the masses, about 200 MeV (ticks at step 3)
3. Explain a chain reaction and how a reactor keeps it steady (ticks at step 5)
4. Find the energy of a fusion reaction and compare it with fission (ticks at step 6)
5. Explain why fusion needs such enormous temperatures (ticks at step 7)

## Misconceptions this lesson fixes

- **The neutron smashes the nucleus like a bullet** → a slow neutron works best; it is absorbed, and the wobbling nucleus splits itself (step 2).
- **More neutrons always means more power, so a reactor should let the chain grow** → a growing chain runs away in a fraction of a second; a reactor holds it at exactly one new fission per fission (step 5).
- **A nuclear reactor can explode like an atom bomb** → reactor fuel has far too little uranium-235 for that; a reactor can overheat, but not blow up like a bomb (step 5).
- **Fusion is easy because small nuclei are simple** → both nuclei are positive and push each other away hard; they must be hotter than the centre of the Sun to touch (step 7).

## Metrics (HUD)

| key | label        | meaning                                               |
| --- | ------------ | ----------------------------------------------------- |
| rx  | Reaction     | which nuclear reaction the numbers are about          |
| E   | Energy each  | energy given out by one reaction, MeV                 |
| per | Per nucleon  | energy each, divided by the nucleons that go in, MeV  |
| k   | Chain number | new fissions caused by the neutrons from each fission |

Constants and checks (python3): 1 u ↔ 931.5 MeV, 1 MeV $= 1.6 \times 10^{-13}$ J (as in `mass-energy`); $k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$, $e = 1.6 \times 10^{-19}$ C. Atomic masses (the electrons cancel on both sides): uranium-235 235.043930 u, neutron 1.008665 u, barium-141 140.914411 u, krypton-92 91.926156 u. Balance: $1 + 235 = 141 + 92 + 3 = 236$; $92 = 56 + 36$. Before $235.0439 + 1.0087 = 236.0526$ u; after $140.9144 + 91.9262 + 3 \times 1.0087 = 235.8666$ u; missing $0.1860$ u (exact 0.186033) $\times 931.5 = 173$ MeV. The pieces' later beta decays (barium-141 → praseodymium-141: 3.2 + 2.5 + 0.6 MeV; krypton-92 → zirconium-92: 6.0 + 8.1 + 1.9 + 3.6 MeV) add about 26 MeV: total about 199, "about 200 MeV" (the NCERT value). Curve check: $236 \times (8.5 - 7.6) = 212$ MeV. Per nucleon of fuel: $200 \div 236 = 0.85$ MeV. Burning one carbon atom: 394 kJ/mol $\div 6.022 \times 10^{23} = 6.5 \times 10^{-19}$ J $= 4.1$ eV; $200 \times 10^6 / 4.1 = 4.9 \times 10^7$, "about 50 million times". 1 kg uranium-235: $1 / (235.04 \times 1.66 \times 10^{-27}) = 2.56 \times 10^{24}$ nuclei $\times 3.2 \times 10^{-11}$ J $= 8.2 \times 10^{13}$ J. Chain from 4 fissions, 5 generations: $k = 0.5$: 4, 2, 1, then none; $k = 1$: 4, 4, 4, 4, 4; $k = 2$: 4, 8, 16, 32, 64. Fusion: hydrogen-2 2.014102 u, hydrogen-3 3.016049 u, helium-4 4.002603 u. Before $2.01410 + 3.01605 = 5.03015$ u; after $4.00260 + 1.00867 = 5.01127$ u; missing $0.01888$ u $\times 931.5 = 17.6$ MeV; per nucleon $17.6 \div 5 = 3.5$ MeV; $3.5 \div 0.85 = 4.1$, "about 4 times". Repulsion at touching, $r = 3 \times 10^{-15}$ m: $ke^2/r = 9.0 \times 10^9 \times (1.6 \times 10^{-19})^2 / 3 \times 10^{-15} = 7.7 \times 10^{-14}$ J $= 0.48$ MeV. Sun's core about 15 million °C; ITER aims for 150 million °C. Practice: $236 - 140 - 94 = 2$ and $54 + 38 = 92$; $0.2 \times 931.5 = 186$ MeV; D–D: $2 \times 2.014102 - (3.016029 + 1.008665) = 0.003510$ u → 3.27 MeV; $2^{10} = 1024$; $3 \times 10^9 / 3.2 \times 10^{-11} = 9.4 \times 10^{19}$ fissions per second, $\times 86\,400 \times 235 \times 1.66 \times 10^{-27} = 3.2$ kg a day.

## Storyboard

### Step 1 · Barium from uranium · problem

**Title:** How did barium come out of uranium?

**Scene:** Left: a slow neutron (`counter`, r 9, tone `muted`) at (60, 200) with an arrow (`segment`) to a uranium-235 nucleus: a packed cluster of 19 small `counter`s (r 9; protons tone `error` with "+", neutrons tone `muted`) centred at (230, 200), labelled "uranium-235" and "92 protons" under it. An arrow on to a "?" (tone `unknown`) at (390, 200). Right: a `panel` "Berlin, 1938" (x 445–775): "fired: slow neutrons at uranium", "found: barium", "barium: 56 protons", "uranium: 92 protons".

**Body:**

In 1938, Otto Hahn and Fritz Strassmann fired slow neutrons at uranium. They expected to make elements a little heavier than uranium. Instead, they found <b>barium</b>.

Barium has only 56 protons; uranium has 92. Nothing they knew could knock 36 protons off a nucleus at once. <b>Where did the barium come from?</b>

**Callout (concept):** Pictures in this lesson show a nucleus as a cluster of balls. A real uranium nucleus has 235 nucleons, far too many to draw.

**Changes:** `+ a slow neutron` · `+ a uranium-235 nucleus` · `+ what Hahn and Strassmann found`

**Metrics:** rx = ? · E = ? · per = ? · k = ?

### Step 2 · Split in two · explore

**Title:** The nucleus splits in two

**Scene:** The "?" and the panel go. Top row (y about 135), left to right: the neutron and the uranium-235 cluster (centre (115, 135)); an arrow; the same nucleus after it takes in the neutron, stretched into a wobbling peanut shape (cluster of 20, `scaleX` 1.35, `scaleY` 0.8, centre (305, 135)), labelled "uranium-236, wobbling"; an arrow; a barium-141 cluster (11 counters, centre (485, 92)) and a krypton-92 cluster (8 counters, centre (485, 185)), each labelled at the right; three neutrons (`counter`, r 9) at x 685 flying right with short arrows. Below: a `panel` (x 60–740, y 250): "$^{1}_{0}\text{n} + {}^{235}_{92}\text{U} \to {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,{}^{1}_{0}\text{n}$", "nucleons: $1 + 235 = 141 + 92 + 3 = 236$", "protons: $92 = 56 + 36$".

**Body:**

Lise Meitner and Otto Frisch worked it out. The uranium-235 nucleus <b>takes in the slow neutron</b> and becomes uranium-236. It wobbles like a drop of water, stretches, and splits into two middle-sized nuclei, here barium and krypton, plus 3 spare neutrons.

They called it <b>fission</b>, splitting. Check the numbers: the nucleons and the protons are the same before and after.

**Callout (tip):** A slow neutron works better than a fast one. It is not a bullet smashing the nucleus: it is caught, and the nucleus splits itself.

**Changes:** `− the question` · `+ uranium-236 wobbling and splitting` · `+ barium, krypton and 3 neutrons` · `+ the equation, checked`

**Metrics:** rx = U-235 fission · E = ? · per = ? · k = ?

### Step 3 · About 200 MeV · derive

**Title:** How much energy does one fission give out?

**Scene:** The top row stays. The equation panel is replaced by a `panel` "Mass before and after" (x 60–740, y 240): "before: $235.0439 + 1.0087 = 236.0526$ u", "after: $140.9144 + 91.9262 + 3 \times 1.0087 = 235.8666$ u", "missing: $0.1860\ \text{u} \times 931.5 = 173$ MeV", "pieces' later decays: about 26 MeV more", "in all: about 200 MeV". Next to the barium and krypton: "fast!" (tone `result`).

**Body:**

Add up the masses before and after. After the split, <b>0.1860 u is missing</b>. Using 1 u = 931.5 MeV from the last lesson, that is 173 MeV, given out at once as the motion of the two flying pieces.

The pieces are radioactive and decay later, giving out about 26 MeV more. In all, <b>one fission gives out about 200 MeV</b>, or $200 \div 236 = 0.85$ MeV for each nucleon that went in.

**Callout (insight):** Burning one carbon atom in coal gives out about 4 eV. One fission gives out about 50 million times as much. So 1 kg of uranium-235 gives $8.2 \times 10^{13}$ J.

**Changes:** `− the equation` · `+ mass before and after` · `+ the energy of one fission`

**Metrics:** rx = U-235 fission · E = 200 MeV · per = 0.85 MeV · k = ?

### Step 4 · Chain reaction · explore

**Title:** One fission can start many more

**Scene:** The nuclei and the panel go. Five rows of dots, one per generation (`grid`, 1 row, dots, cell 10, tone `accent`), centred on x 400 at y 80, 140, 200, 260 and 320, with "gen 0" … "gen 4" at the left (x 50) and the count at the right of each row. Under them (y 385): a `text` describing the case. The toggle chooses the chain number $k$: 0.5 → rows 4, 2, 1, then "none", "none", text "on average 0.5 more each: it dies out"; 1 → 4, 4, 4, 4, 4, "each fission sets off 1 more: it stays steady"; 2 → 4, 8, 16, 32, 64, "each fission sets off 2 more: it doubles".

**Body:**

Each fission gives out 2 or 3 neutrons, and each can split another uranium-235 nucleus. That gives a <b>chain reaction</b>. What matters is how many new fissions each fission sets off on average: the <b>chain number</b> $k$.

Use the toggle. Start with 4 fissions. With $k = 2$ the count doubles every generation; with $k = 0.5$ it halves and dies away; with $k = 1$ it stays the same.

**Callout (concept):** Neutrons that escape from the fuel, or are caught by other nuclei, don't cause a fission. That is why $k$ can be less than the 2 or 3 neutrons each fission gives out.

**Changes:** `− the nuclei and masses` · `+ five generations of fissions` · `+ toggle: chain number k`

**Metrics:** rx = U-235 fission · E = 200 MeV · per = 0.85 MeV · k = 2 (live: 0.5, 1, 2)

**Interaction:** `toggle`: chain number $k$: 0.5 / 1 / 2 (starts at 2). The rows of dots, their counts, the text under them and the $k$ metric update.

### Step 5 · Keep it steady · predict

**Title:** What does a power station need?

**Scene:** The dots go. Left: a reactor core drawn from pieces: a tank of water (`rect`, x 60–420, y 90–380, tone `teal`, fill 0.18); 4 fuel rods (`rect`s, 24 wide, x 100, 180, 260, 340, y 130–350, tone `accent`); 3 control rods (`rect`s, 16 wide, between the fuel rods, tone `ink`) hanging from the top down to y 230. Labels above: "fuel rods", "control rods". Right: a `panel` "Reactor" (x 460–775): "fuel: uranium", "control rods: ?", "water: ?". After the reveal the panel reads: "fuel: uranium", "control rods: soak up neutrons", "heavy water: slows neutrons", "keeps $k$ at exactly 1", and the water is labelled "heavy water".

**Body:**

A generation of fissions lasts less than a thousandth of a second. A nuclear power station uses the heat from fission to boil water and turn a turbine. How must it run its chain reaction?

After the reveal:

<b>Steady, at exactly $k = 1$.</b> Each fission sets off one more, so the heat comes out at a steady rate. <b>Control rods</b> of boron or cadmium soak up spare neutrons: lower them and $k$ drops, raise them and it rises.

Most of India's reactors use <b>heavy water</b>, from the isotopes lesson, to slow the neutrons down, because uranium-235 catches slow neutrons best.

**Callout (warn):** A reactor cannot blow up like an atom bomb. Most of India's reactors use natural uranium, only 0.7% uranium-235; a bomb needs over 90%. A reactor can overheat if its cooling fails, so it has many safety systems.

**Changes:** `− the generations` · `+ a reactor core` · `~ (after you answer) control rods and heavy water explained`

**Metrics:** rx = U-235 fission · E = 200 MeV · per = 0.85 MeV · k = ? (after the answer: k = 1)

**Interaction:** `predict`: "A power station must keep its chain reaction…" Choices: (a) "growing, for as much power as possible" (b) "steady: each fission sets off exactly one more" ✔ (c) "dying away, to be safe" (d) "none needed: uranium splits by itself". Hint for (a): "A generation lasts under a thousandth of a second. Doubling that often, the heat would run away in moments." Hint for (c): "With $k$ below 1 the fissions die out in a few generations, and the station makes no power." Hint for (d): "Uranium-235 splits by itself only very rarely. It is the neutrons that keep the splitting going."

### Step 6 · Join together · derive

**Title:** Fusion: joining light nuclei

**Scene:** The reactor and panel go. Top row (y 140): a hydrogen-2 nucleus (1 proton, 1 neutron; `counter`s r 14) at x 90, "+", a hydrogen-3 nucleus (1 proton, 2 neutrons) at x 210, an arrow, a helium-4 nucleus (2 × 2 block) at x 420, "+", a neutron at x 520 with a short arrow, and "+ 17.6 MeV" (tone `result`) at x 650. Names under each. Below: a `panel` "Mass before and after" (x 60–740, y 230): "before: $2.01410 + 3.01605 = 5.03015$ u", "after: $4.00260 + 1.00867 = 5.01127$ u", "missing: $0.01888\ \text{u} \times 931.5 = 17.6$ MeV", "per nucleon: $17.6 \div 5 = 3.5$ MeV".

**Body:**

At the other end of the curve, light nuclei can <b>join</b>. Hydrogen-2 (deuterium) and hydrogen-3 (tritium) fuse into helium-4 and a spare neutron. This is <b>fusion</b>.

The masses show 0.01888 u missing: 17.6 MeV. That is less than one fission, but only 5 nucleons go in. Per nucleon it is <b>3.5 MeV, about 4 times fission's 0.85 MeV</b>, so a kilogram of fusion fuel gives about 4 times as much energy.

**Callout (concept):** The Sun fuses ordinary hydrogen into helium in several steps. The total is the same as in the last lesson: about $4 \times 10^9$ kg of mass turned into energy every second.

**Changes:** `− the reactor` · `+ hydrogen-2 and hydrogen-3 joining` · `+ mass before and after`

**Metrics:** rx = D–T fusion · E = 17.6 MeV · per = 3.5 MeV · k = —

### Step 7 · Why it's hard · insight

**Title:** Why is fusion so hard to do?

**Scene:** Left: the hydrogen-2 and hydrogen-3 nuclei close together (centres (130, 180) and (270, 180)), with red arrows (`segment`, tone `error`) pushing each away from the other, labelled "both positive: they repel". A dashed `circle` round each (r 46, tone `muted`), labelled "strong force reaches only this far" under them. Right: a `panel` "Getting close enough" (x 400–775): "to touch: $r = 3 \times 10^{-15}$ m", "$U = \dfrac{ke^2}{r} = 7.7 \times 10^{-14}$ J", "$= 0.48$ MeV of push to beat", "Sun's centre: 15 million °C", "on Earth: 150 million °C".

**Body:**

Both nuclei are positive, so they <b>push each other away</b>. The strong force that joins them only reaches about $3 \times 10^{-15}$ m. To get that close, they must hit head-on at enormous speed: 0.48 MeV of energy each time.

That means a gas <b>hotter than the centre of the Sun</b>, around 150 million °C, held away from any wall by magnets. The Sun manages at 15 million °C because it is huge and dense, and a few nuclei slip through the barrier by quantum tunnelling.

**Callout (insight):** India is a partner in ITER, the giant fusion experiment being built in France. Its goal is to get ten times more energy out of fusion than it puts in to heat the gas.

**Changes:** `− the fusion equation` · `+ two nuclei repelling` · `+ the energy needed to touch`

**Metrics:** rx = D–T fusion · E = 17.6 MeV · per = 3.5 MeV · k = —

### Step 8 · Side by side · insight

**Title:** Fission and fusion side by side

**Scene:** The nuclei and panel go. A `table` (x 60, y 70, columns 200, 250, 250, row height 48): header " | Fission | Fusion"; "What happens | a heavy nucleus splits | light nuclei join"; "Fuel | uranium-235 | hydrogen-2 and -3"; "Per nucleon | 0.85 MeV | 3.5 MeV"; "Leftovers | radioactive pieces | helium"; "Used | power stations | the Sun; experiments". The "Per nucleon" row highlighted.

**Body:**

Both climb the binding-energy curve towards iron, and both turn lost mass into energy. <b>Fission</b> already makes electricity: India's first nuclear power station, at Tarapur, started in 1969.

<b>Fusion</b> gives more energy per kilogram, its fuel can be made from sea water and lithium, and it leaves helium rather than long-lived radioactive waste. But nobody has yet run it as a power station.

**Callout (tip):** The radioactive pieces left by fission must be stored safely for a very long time. The next lesson is about living safely with radiation.

**Changes:** `− the nuclei` · `+ a table comparing fission and fusion`

**Metrics:** rx = both · E = 200 MeV or 17.6 MeV · per = 0.85 or 3.5 MeV · k = —

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: the fission picture small (uranium cluster → barium + krypton + neutrons) at the top (y 110), the fusion picture small (hydrogen-2 + hydrogen-3 → helium-4 + neutron) under it (y 260). Right: a `panel` "Rules" (x 380–775): "Fission: heavy nucleus splits", "One fission: about 200 MeV", "Chain reaction: keep $k = 1$", "Fusion: light nuclei join", "Fusion: more energy per nucleon".

**Body:**

- <b>Fission</b>: a slow neutron makes uranium-235 split into two middle-sized nuclei and 2 or 3 neutrons. Nucleons and protons balance.
- The missing mass makes <b>about 200 MeV</b> per fission, about 50 million times a chemical reaction.
- The neutrons can cause a <b>chain reaction</b>. A reactor uses control rods to hold it at $k = 1$.
- <b>Fusion</b>: light nuclei join. Hydrogen-2 + hydrogen-3 gives 17.6 MeV, 3.5 MeV per nucleon.
- Fusion needs over 100 million °C on Earth, because both nuclei are positive and repel.

**Callout (next):** Next: using radiation safely, in hospitals, factories and homes.

**Changes:** `− the table` · `+ fission and fusion, small` · `+ recap card`

**Metrics:** rx = both · E = 200 MeV or 17.6 MeV · per = 0.85 or 3.5 MeV · k = —

## Recap

- Fission: uranium-235 takes in a slow neutron and splits into two middle-sized nuclei and 2 or 3 neutrons.
- One fission gives out about 200 MeV (0.85 MeV per nucleon), from the missing mass.
- A chain reaction grows if $k > 1$, dies out if $k < 1$; a reactor holds $k = 1$ with control rods and slows neutrons with a moderator such as heavy water.
- Fusion: hydrogen-2 + hydrogen-3 → helium-4 + a neutron + 17.6 MeV (3.5 MeV per nucleon).
- Fusion needs extreme temperatures because both nuclei are positive and repel.

## Practice

1. Uranium-235 takes in a neutron and splits into xenon-140 ($Z = 54$) and strontium-94 ($Z = 38$). How many neutrons come out? — **Answer:** 2 — _Why:_ nucleons $1 + 235 = 236 = 140 + 94 + 2$; protons $54 + 38 = 92$, as for uranium.
2. In a nuclear reaction 0.2 u of mass goes missing. How much energy is given out? — **Answer:** about 186 MeV — _Why:_ $0.2 \times 931.5 = 186$ MeV.
3. Two hydrogen-2 nuclei (2.014102 u each) fuse into helium-3 (3.016029 u) and a neutron (1.008665 u). Find the energy given out. — **Answer:** 3.27 MeV — _Why:_ missing $4.028204 - 4.024694 = 0.003510$ u, and $0.003510 \times 931.5 = 3.27$ MeV.
4. A chain reaction starts with 1 fission and has $k = 2$. How many fissions happen in generation 10? — **Answer:** 1024 — _Why:_ it doubles each generation: $2^{10} = 1024$.
5. A reactor gives out 3000 MW of heat. How many fissions happen each second, at 200 MeV each? — **Answer:** about $9.4 \times 10^{19}$ — _Why:_ 200 MeV $= 200 \times 1.6 \times 10^{-13} = 3.2 \times 10^{-11}$ J, and $3 \times 10^9 \div 3.2 \times 10^{-11} = 9.4 \times 10^{19}$ per second: about 3 kg of uranium-235 a day.

## Visuals needed

- `nucleus`: packed clusters of `counter`s (protons tone `error` with "+", neutrons tone `muted`), as in `isotopes`; heavy nuclei drawn with 19–20 counters, a note says not every nucleon is drawn. The wobbling uranium-236 is the same cluster with `scaleX`/`scaleY`.
- `neutron`: a small `counter` with a short `segment` arrow for its motion.
- `grid` (one row, dots) for each generation of the chain reaction.
- `reactor`: a teal `rect` tank, `rect` fuel rods (tone `accent`) and control rods (tone `ink`).
- Repulsion arrows (`segment`, tone `error`) and dashed `circle`s for the strong force's reach.
- `table`: fission against fusion. `panel`: equations and mass working.

## Next up

`radiation-uses-and-safety`: fission leaves radioactive pieces; next you see how radiation is put to work in hospitals and factories, and how to stay safe around it.
