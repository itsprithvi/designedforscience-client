---
id: nitrogen-and-sulfur
module: 15-inorganic
title: Nitrogen, sulfur and their acids
summary: The air is 78% nitrogen, yet farmers buy nitrogen in sacks. Follow nitrogen and sulfur up a ladder of oxidation numbers to the two acids industry makes most.
level: advanced
minutes: 10
requires: [p-block, haber-process]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Nitrogen, sulfur and their acids

## Why this matters

Every breath you take is 78% nitrogen, and plants need nitrogen to grow, yet Indian farmers buy millions of tonnes of urea and ammonium nitrate each year. The nitrogen in air is locked behind one of the strongest bonds in chemistry. This lesson shows why, follows nitrogen from ammonia to nitric acid and sulfur to sulfuric acid, and uses oxidation numbers to keep track of every step.

## Goals

1. Explain why nitrogen gas is so unreactive, using the $\ce{N#N}$ bond enthalpy (ticks at step 2)
2. Work out oxidation numbers of nitrogen and sulfur in their compounds (ticks at step 4)
3. Follow the Ostwald process from ammonia to nitric acid with balanced equations (ticks at step 5)
4. Follow the Contact process from sulfur to sulfuric acid and explain its conditions (ticks at step 6)
5. Describe concentrated sulfuric acid as a dehydrating agent and how to dilute it safely (ticks at step 7)

## Misconceptions this lesson fixes

- **Plants can take nitrogen straight from the air** → the $\ce{N#N}$ triple bond needs 945 kJ/mol to break; only lightning, some bacteria and factories manage it (step 2).
- **An oxidation number is the real charge on the atom** → nitrogen in $\ce{HNO3}$ is +5 on paper, but there is no $\ce{N^5+}$ ion: the bonds are covalent (step 4).
- **Sulfur trioxide is dissolved straight in water to make the acid** → it would make a fog of acid droplets; it is absorbed in concentrated sulfuric acid first (step 6).
- **Water can be added to concentrated acid to dilute it** → the first drops boil and spit acid; acid is always added slowly to water (step 7).

## Metrics (HUD)

| key  | label      | meaning                                          |
| ---- | ---------- | ------------------------------------------------ |
| sub  | Substance  | the nitrogen or sulfur compound on the stage     |
| ox   | Ox. number | the oxidation number of N or S in it             |
| bond | N≡N bond   | energy to break the nitrogen triple bond, kJ/mol |

Checks (python3). Air: 78% N₂, 21% O₂, about 1% other (mostly argon). Bond enthalpies (kJ/mol): $\ce{N#N}$ 945, $\ce{O=O}$ 496, $\ce{H-H}$ 436; 945 / 496 = 1.9 (O=O 496 as in the bond-enthalpy lesson). Oxidation numbers (O −2, H +1, sum = charge): $\ce{NH3}$ −3, $\ce{N2}$ 0, $\ce{N2O}$ +1, $\ce{NO}$ +2, $\ce{NO2}$ +4, $\ce{HNO3}$ $+1 + x - 6 = 0$ → +5; $\ce{H2S}$ −2, $\ce{SO2}$ +4, $\ce{SO3}$ +6, $\ce{H2SO4}$ $+2 + x - 8 = 0$ → +6; $\ce{NH4+}$ $x + 4 = +1$ → −3. Equations balanced atom by atom: $\ce{4NH3 + 5O2 -> 4NO + 6H2O}$ (N 4, H 12, O 10); $\ce{2NO + O2 -> 2NO2}$; $\ce{4NO2 + O2 + 2H2O -> 4HNO3}$ (N 4, O 12, H 4); overall $\ce{NH3 + 2O2 -> HNO3 + H2O}$, so 4 mol $\ce{NH3}$ need $5 + 2 + 1 = 8$ mol $\ce{O2}$. $\ce{S + O2 -> SO2}$; $\ce{2SO2 + O2 <=> 2SO3}$, ΔH = −196 kJ/mol; $\ce{SO3 + H2SO4 -> H2S2O7}$; $\ce{H2S2O7 + H2O -> 2H2SO4}$ (H 4, S 2, O 8); $\ce{C12H22O11 -> 12C + 11H2O}$. $\ce{H2SO4}$ = 2(1.0) + 32.1 + 4(16.0) = 98.1 g/mol.

## Storyboard

### Step 1 · Air full of nitrogen · problem

**Title:** Why do farmers buy nitrogen?

**Scene:** Top: a title `text` "What air is made of" (y 55) over a bar (`rect`s at y 80, height 50, from x 60): nitrogen 468 wide (tone `blue`, 78%), oxygen 126 wide (tone `teal`, 21%), other 6 wide (tone `muted`); labels under: "nitrogen $\ce{N2}$: 78%", "oxygen: 21%". Bottom: green field (`rect`, x 40–760, y 330–400, tone `result`) with a fertiliser sack (`polygon`, x 180–260, y 236–330) labelled "urea". Middle right: `text` "plants need nitrogen" and "farmers buy it in sacks" (x 500, y 230 and 260) and a big "?" (tone `unknown`, (680, 250)).

**Body:**

Every breath you take is <b>78% nitrogen</b>. Plants need nitrogen too: it is in every protein and in the green chlorophyll of their leaves.

Yet farmers across India spread millions of tonnes of urea and ammonium nitrate on their fields each year. <b>Why can't crops use the nitrogen that surrounds them?</b>

**Callout (concept):** Nitrogen and sulfur are p-block non-metals, in groups 15 and 16. Both end up in acids that industry makes by the million tonnes: nitric acid and sulfuric acid.

**Changes:** `+ what air is made of` · `+ a field and a sack of urea`

**Metrics:** sub = ? · ox = ? · bond = ?

### Step 2 · A locked molecule · predict

**Title:** What stops plants using the nitrogen in air?

**Scene:** The bar and field go. Left: a nitrogen molecule, big (`molecule` preset nitrogen, letters, at (200, 200), spread 2.2), with a lone pair on each atom; label under it "$\ce{N#N}$: a triple bond". Right: a `panel` "Energy to break one mole of bonds" (x 400, y 120, w 370): "$\ce{N#N}$: ? kJ/mol", "$\ce{O=O}$: 496 kJ/mol", "$\ce{H-H}$: 436 kJ/mol". After the reveal the first line reads 945 kJ/mol and is highlighted.

**Body:**

The two atoms in a nitrogen molecule share <b>three pairs</b> of electrons, a triple bond. Each atom also keeps a lone pair.

Why can't a plant pull this molecule apart and use the nitrogen?

After the reveal:

<b>The triple bond is too strong to break.</b> It takes 945 kJ/mol, nearly twice as much as the double bond in oxygen. So nitrogen gas hardly reacts with anything at everyday temperatures.

Only three things break it on a large scale: lightning, bacteria in the root nodules of peas, beans and dal plants, and the Haber process, which makes ammonia with an iron catalyst at about 450 °C and 200 atm.

**Callout (insight):** Ammonia from the Haber process is the starting point. Turn it into nitric acid, and the two together make ammonium nitrate: $\ce{NH3 + HNO3 -> NH4NO3}$.

**Changes:** `− air bar and field` · `+ a nitrogen molecule` · `+ bond-energy panel` · `~ (after you answer) the N≡N energy fills in`

**Metrics:** sub = N₂ · ox = 0 · bond = ? (after the answer: bond = 945)

**Interaction:** `predict`: "Plants can't use the nitrogen in air because…" Choices: (a) "nitrogen gas is poisonous to plants" (b) "the N₂ molecule is too big to get into a leaf" (c) "the triple bond holding the two atoms together is very hard to break" ✔ (d) "there isn't much nitrogen in air". Hint for (a): "You breathe 78% nitrogen all day and it does you no harm. It isn't poisonous, it is unreactive." Hint for (b): "An N₂ molecule is tiny, about the size of a water molecule, and gets into leaves easily. The problem is what happens next." Hint for (d): "Look back at the bar: air is 78% nitrogen. There is plenty; it is locked away."

### Step 3 · Nitrogen's ladder · explore

**Title:** Nitrogen's ladder of oxidation numbers

**Scene:** The molecule and panel go. Left: a vertical ladder (`segment` x 140, y 60 to 400) with rungs from −3 (y 400) to +5 (y 60), 42.5 apart, each numbered at x 120 (anchor end). Six compounds sit on their rungs at x 165 (anchor start, muted): $\ce{NH3}$ (−3), $\ce{N2}$ (0), $\ce{N2O}$ (+1), $\ce{NO}$ (+2), $\ce{NO2}$ (+4), $\ce{HNO3}$ (+5). A marker (`counter`, tone `accent`) on the chosen rung; the chosen compound turns dark. Right: the chosen formula big (`text`, size 48, at (540, 150)), "oxidation number +4" (y 205, tone `accent`), its name (y 250) and where you meet it (y 285, muted).

**Body:**

Nitrogen forms compounds with oxidation numbers from <b>−3 to +5</b>. An oxidation number counts how many electrons an atom has, on paper, lost (+) or gained (−) compared with the free element.

Drag the slider up the ladder. Going up means losing electrons to oxygen: <b>oxidation</b>. Going down means gaining them: <b>reduction</b>. Nitric acid is at the very top: nitrogen has used all five of its outer electrons.

**Callout (tip):** The top of the ladder is the group's highest oxidation state, group − 10 = +5, as the p-block lesson showed. The bottom, −3, is where nitrogen has gained three electrons to fill its outer shell.

**Changes:** `− molecule and panel` · `+ oxidation-number ladder` · `+ chosen compound` · `+ ladder slider`

**Metrics:** sub = NO₂ · ox = +4 · bond = 945 (live: sub and ox follow the slider)

**Interaction:** `slider`: "Compound", 1 to 6 (start 5). 1 $\ce{NH3}$ −3 "ammonia" / "fertilisers, smelling salts"; 2 $\ce{N2}$ 0 "nitrogen gas" / "78% of the air"; 3 $\ce{N2O}$ +1 "nitrous oxide" / "laughing gas, used by dentists"; 4 $\ce{NO}$ +2 "nitrogen monoxide" / "made by lightning and engines"; 5 $\ce{NO2}$ +4 "nitrogen dioxide" / "the brown gas in city smog"; 6 $\ce{HNO3}$ +5 "nitric acid" / "makes fertilisers and dyes". The marker, the highlighted compound, the big formula, name, use and metrics update.

### Step 4 · Counting to +5 · derive

**Title:** Working out an oxidation number

**Scene:** The ladder shrinks to the left edge (x 60, labels only for the six compounds). Middle: a `panel` "Rules" (x 230, y 70, w 260): "free element: 0", "O in compounds: −2", "H with non-metals: +1", "all add up to the overall charge". Right: a `panel` "Worked" (x 510, y 70, w 265): "$\ce{HNO3}$: $1 + x - 6 = 0$", "so N = +5", "$\ce{H2SO4}$: $2 + x - 8 = 0$", "so S = +6" (highlighted). Below the middle and right: a row of sulfur compounds (`text`, y 330): "$\ce{H2S}$ −2", "$\ce{S}$ 0", "$\ce{SO2}$ +4", "$\ce{SO3}$ +6", "$\ce{H2SO4}$ +6".

**Body:**

Oxidation numbers follow a few rules. A free element is 0. Oxygen in a compound is almost always −2, and hydrogen bonded to a non-metal is +1. The numbers in a molecule <b>add up to zero</b>; in an ion, to its charge.

In nitric acid, $\ce{HNO3}$: $(+1) + x + 3 \times (-2) = 0$, so $x = +5$. In sulfuric acid, $\ce{H2SO4}$: $2 \times (+1) + x + 4 \times (-2) = 0$, so sulfur is <b>+6</b>, its highest state.

**Callout (warn):** An oxidation number is not a real charge. There is no $\ce{N^5+}$ ion inside nitric acid: its bonds are covalent. The number is bookkeeping that tracks where electrons have moved, which is what makes it so useful in redox.

**Changes:** `~ the ladder shrinks to the side` · `+ rules panel` · `+ worked panel` · `+ sulfur's oxidation numbers`

**Metrics:** sub = HNO₃ and H₂SO₄ · ox = +5 and +6 · bond = 945

### Step 5 · Ostwald process · technique

**Title:** From ammonia to nitric acid: the Ostwald process

**Scene:** The ladder and panels go. Top: four boxes in a row (`rect` 120 × 60 at x 40, 233, 426, 620; y 80) holding $\ce{NH3}$, $\ce{NO}$, $\ce{NO2}$, $\ce{HNO3}$, with "−3", "+2", "+4", "+5" under each (y 165, tone `accent`). Arrows (`segment`) between the boxes, with conditions above them (y 62, size 14): "Pt–Rh, 850 °C", "+ O₂, cool", "+ water, air". Bottom: a `panel` "Ostwald process" (x 60, y 210, w 680): "1. $\ce{4NH3 + 5O2 -> 4NO + 6H2O}$", "2. $\ce{2NO + O2 -> 2NO2}$", "3. $\ce{4NO2 + O2 + 2H2O -> 4HNO3}$".

**Body:**

Industry climbs nitrogen's ladder in three steps. Ammonia and air pass over a hot <b>platinum–rhodium gauze</b>, which catalyses the first step to nitrogen monoxide. On cooling, it reacts with more oxygen to give brown nitrogen dioxide.

Finally, nitrogen dioxide and air are bubbled through water to give <b>nitric acid</b>. Each step raises nitrogen's oxidation number: −3, +2, +4, +5.

**Callout (tip):** Check each equation by counting atoms. In step 1: 4 N, 12 H and 10 O on each side.

**Changes:** `− ladder and panels` · `+ four boxes with oxidation numbers` · `+ Ostwald equations`

**Metrics:** sub = NH₃ → HNO₃ · ox = −3 → +5 · bond = 945

### Step 6 · Contact process · technique

**Title:** From sulfur to sulfuric acid: the Contact process

**Scene:** The same four boxes slide in place and change: $\ce{S}$ (0), $\ce{SO2}$ (+4), $\ce{SO3}$ (+6), $\ce{H2SO4}$ (+6). Conditions: "burn in air", "V₂O₅, 450 °C", "via oleum". The `panel` becomes "Contact process": "1. $\ce{S + O2 -> SO2}$", "2. $\ce{2SO2 + O2 <=> 2SO3}$ ΔH = −196 kJ/mol", "3. $\ce{SO3 + H2SO4 -> H2S2O7}$", "4. $\ce{H2S2O7 + H2O -> 2H2SO4}$".

**Body:**

Sulfuric acid is made from sulfur in a very similar climb. Sulfur burns to sulfur dioxide. Then sulfur dioxide and oxygen meet a <b>vanadium(V) oxide</b> catalyst at about 450 °C and about 2 atm, giving sulfur trioxide.

Step 2 is a reversible, exothermic reaction, like the Haber process. A lower temperature would give more $\ce{SO3}$ at equilibrium, but too slowly. Around 450 °C with a catalyst is the <b>compromise</b>, and already converts about 99% of the $\ce{SO2}$.

**Callout (insight):** Sulfur trioxide is not put straight into water: the reaction gives out so much heat that it makes a fog of acid droplets. It is absorbed in concentrated sulfuric acid to make oleum, $\ce{H2S2O7}$, which is then diluted.

**Changes:** `~ the boxes change to sulfur compounds` · `~ the panel becomes the Contact process`

**Metrics:** sub = S → H₂SO₄ · ox = 0 → +6 · bond = 945

### Step 7 · Handle with care · insight

**Title:** Concentrated sulfuric acid grabs water

**Scene:** The boxes and panel go. Left: a beaker (`glass` beaker, base (170, 390), w 140, h 130) with white sugar at the bottom (`solid`) and a tall black column of carbon rising out of it (`rect`, x 140–200, y 150–370, dark), label "sugar + conc. $\ce{H2SO4}$" (teacher demo, fume cupboard). Right: a `panel` "Dehydration" (x 330, y 90, w 440): "$\ce{C12H22O11 -> 12C + 11H2O}$", "the acid takes the water out of sugar". Below it, a second beaker of water (`glass` beaker, base (520, 390), w 110, h 110, fill 0.6) with an arrow pouring into it (`segment`, from (610, 240) to (550, 300)) and, to its right, "acid into water, slowly, stirring".

**Body:**

Concentrated sulfuric acid pulls water out of almost anything. Pour it onto sugar and the sugar turns black, swells into a hot column of <b>carbon</b>, and gives off steam: the acid has removed the hydrogen and oxygen as water. It is a <b>dehydrating agent</b>.

Mixing it with water gives out a great deal of heat. So it is always diluted by adding the acid slowly to a lot of water, stirring all the time.

**Callout (warn):** Never add water to concentrated acid. The first drops of water boil on contact and spit hot acid out of the container. Teachers do the sugar demonstration in a fume cupboard, with goggles and gloves.

**Changes:** `− boxes and panel` · `+ sugar and acid beaker` · `+ dehydration equation` · `+ diluting safely`

**Metrics:** sub = H₂SO₄ · ox = +6 · bond = 945

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The beakers go. Left: the nitrogen molecule (`molecule` nitrogen, letters, at (200, 120)) with "945 kJ/mol" under it; below it the two routes as `text` (size 18): "$\ce{NH3 -> NO -> NO2 -> HNO3}$" (y 260) and "$\ce{S -> SO2 -> SO3 -> H2SO4}$" (y 320). Right: `panel` "Rules" (x 420, y 70, w 355): "$\ce{N#N}$: 945 kJ/mol, unreactive", "O −2, H +1, total = charge", "N: −3 to +5; S: −2 to +6", "Ostwald: Pt–Rh; Contact: V₂O₅", "Always add acid to water".

**Body:**

<ul class="takeaways"><li>Nitrogen gas is unreactive because the $\ce{N#N}$ triple bond needs <b>945 kJ/mol</b> to break.</li><li>Oxidation numbers: free element 0, O −2, H +1, and the total equals the overall charge. They are bookkeeping, not real charges.</li><li>Nitrogen runs from −3 ($\ce{NH3}$) to +5 ($\ce{HNO3}$); sulfur from −2 ($\ce{H2S}$) to +6 ($\ce{H2SO4}$).</li><li><b>Ostwald</b>: $\ce{NH3 -> NO -> NO2 -> HNO3}$ over a Pt–Rh catalyst. <b>Contact</b>: $\ce{S -> SO2 -> SO3 -> H2SO4}$ over $\ce{V2O5}$ at about 450 °C.</li><li>Concentrated sulfuric acid is a dehydrating agent; always add acid to water.</li></ul>

**Callout (next):** Next: the d-block, where metals like iron and copper switch between several oxidation states.

**Changes:** `− the beakers` · `+ nitrogen molecule and both routes` · `+ rules card`

**Metrics:** sub = HNO₃ and H₂SO₄ · ox = +5 and +6 · bond = 945

## Recap

- $\ce{N#N}$ bond: 945 kJ/mol, so $\ce{N2}$ is very unreactive; lightning, bacteria and the Haber process break it.
- Oxidation numbers: element 0, O −2, H +1, sum = charge.
- N: −3 ($\ce{NH3}$) to +5 ($\ce{HNO3}$); S: −2 ($\ce{H2S}$) to +6 ($\ce{H2SO4}$).
- Ostwald: $\ce{4NH3 + 5O2 -> 4NO + 6H2O}$, $\ce{2NO + O2 -> 2NO2}$, $\ce{4NO2 + O2 + 2H2O -> 4HNO3}$.
- Contact: $\ce{S + O2 -> SO2}$, $\ce{2SO2 + O2 <=> 2SO3}$ ($\ce{V2O5}$, about 450 °C), then via oleum to $\ce{H2SO4}$.

## Practice

1. What is the oxidation number of nitrogen in the ammonium ion, $\ce{NH4+}$? — **Answer:** −3 — _Why:_ $x + 4 \times (+1) = +1$, so $x = -3$.
2. What is the oxidation number of sulfur in sulfur dioxide, $\ce{SO2}$? — **Answer:** +4 — _Why:_ $x + 2 \times (-2) = 0$.
3. Balance: $\ce{NO + O2 -> NO2}$. — **Answer:** $\ce{2NO + O2 -> 2NO2}$ — _Why:_ 2 N and 4 O on each side.
4. Each sulfur atom ends up in one $\ce{H2SO4}$. What mass of sulfuric acid can 32.1 g of sulfur make? — **Answer:** 98.1 g — _Why:_ 32.1 g is 1 mol of S, which gives 1 mol of $\ce{H2SO4}$: $2(1.0) + 32.1 + 4(16.0) = 98.1$ g.
5. Add up the three Ostwald steps for 4 mol of ammonia. How many moles of oxygen are used in all? — **Answer:** 8 mol — _Why:_ $5 + 2 + 1 = 8$; overall $\ce{4NH3 + 8O2 -> 4HNO3 + 4H2O}$, which balances (N 4, H 12, O 16).

## Visuals needed

- `rect`s for the air bar and boxes; a `polygon` sack; a green `rect` field.
- `molecule`: nitrogen preset in letters mode with lone pairs.
- Oxidation-number ladder: a vertical `segment` with rung ticks, `text` labels and a `counter` marker.
- `panel`s for bond energies, rules, worked examples and process equations; `segment` arrows between boxes.
- `glass` beakers: sugar with a black carbon column (`rect`), water with a pouring arrow.

## Next up

`d-block`: transition metals, whose 3d and 4s electrons let them take several oxidation states, as vanadium's four colours show.
