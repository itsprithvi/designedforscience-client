---
id: period-3-trends
module: 08-atomic-structure
title: Period 3 from sodium to argon
summary: Eight neighbours in one row of the table run from a soft metal to a green gas. Follow the electrons from sodium to argon and every change, from melting point to the pH of the oxides, makes sense.
level: intermediate
minutes: 10
requires: [electronegativity]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Period 3 from sodium to argon

## Why this matters

Sodium is a soft metal, silicon is the hard, shiny element inside computer chips, sulfur is a yellow powder and chlorine is a green gas. They sit side by side in period 3, each with one more proton and one more electron than the last. The trends of this module (radius, ionisation energy, electronegativity) explain how such neighbours can be so different, and predict how their oxides behave in water.

## Goals

1. Describe how radius, ionisation energy and electronegativity change across period 3 (ticks at step 2)
2. Explain the melting points of the elements with their structures (ticks at step 4)
3. Describe what the oxides of period 3 do in water (ticks at step 5)
4. Link the oxides' bonding and acidity to electronegativity (ticks at step 6)
5. Balance the equation for an oxide reacting with water (ticks at step 7)

## Misconceptions this lesson fixes

- **Metals always have the highest melting points** → silicon, not a metal, melts highest in period 3 (step 3).
- **Melting point rises steadily across a period** → it rises to silicon, then crashes for the elements made of small molecules (step 4).
- **An oxide that leaves water at pH 7 is a neutral oxide** → aluminium oxide doesn't dissolve, but it reacts with both acids and alkalis (step 5).

## Metrics (HUD)

| key    | label         | meaning                             |
| ------ | ------------- | ----------------------------------- |
| el     | Element       | the element in period 3             |
| struct | Structure     | how its atoms are held together     |
| mp     | Melting point | of the element, in °C               |
| ox     | Oxide         | its oxide and what it does in water |

Checked (python3). Values as in the earlier lessons: radius (pm) Na 186, Mg 160, Al 143, Si 117, P 110, S 104, Cl 99 (argon has no comparable value); first ionisation energy (kJ/mol) Na 496, Mg 738, Al 578, Si 787, P 1012, S 1000, Cl 1251, Ar 1521; electronegativity Na 0.9, Mg 1.2, Al 1.5, Si 1.8, P 2.1, S 2.5, Cl 3.0, Ar none. Melting points (°C, rounded): Na 98, Mg 650, Al 660, Si 1414, P (white) 44, S 115, Cl −101, Ar −189; highest Si. Electronegativity difference with oxygen (3.5): Na 2.6, Mg 2.3, Al 2.0, Si 1.7, P 1.4, S 1.0. Oxides in water (pH about): $\ce{Na2O}$ 14, $\ce{MgO}$ 9, $\ce{Al2O3}$ 7 (insoluble), $\ce{SiO2}$ 7 (insoluble), $\ce{P4O10}$ 2, $\ce{SO3}$ 1. Equations, atoms and charge checked: $\ce{Na2O + H2O -> 2NaOH}$ (Na 2/2, O 2/2, H 2/2); $\ce{MgO + H2O -> Mg(OH)2}$ (Mg 1/1, O 2/2, H 2/2); $\ce{P4O10 + 6H2O -> 4H3PO4}$ (P 4/4, O $10 + 6 = 16$ / $4 \times 4 = 16$, H 12/12); $\ce{SO3 + H2O -> H2SO4}$ (S 1/1, O 4/4, H 2/2); $\ce{O^2- + H2O -> 2OH-}$ (O 2/2, H 2/2, charge −2/−2). Delocalised electrons per atom: Na 1, Mg 2, Al 3. Plot frame x 100–720, y 70–350, 10.5 to 18.5 across, −400 to 1600 °C up: Na (139, 280), Mg (216, 203), Al (294, 202), Si (371, 96), P (449, 288), S (526, 278), Cl (604, 308), Ar (681, 320).

## Storyboard

### Step 1 · Eight neighbours · problem

**Title:** How can neighbours be so different?

**Scene:** A row of eight element cards (`rect`s 88 wide, 6 apart, x 27–773, y 110–260), each with its symbol (y 150, size 28) and two short lines (y 200, 222, size 14): Na "soft" "metal", Mg "shiny" "metal", Al "light" "metal", Si "hard," "shiny", P "waxy" "solid", S "yellow" "powder", Cl "green" "gas", Ar "clear" "gas". Bottom: "metal → … → gas: what changes?" (y 320), "melting point: ? · oxides in water: ?" (y 370, tone `unknown`).

**Body:**

Walk along period 3. Sodium is a metal so soft you could cut it with a knife; it is stored under oil because it reacts with air and water. Silicon is the hard, shiny element in computer chips. Sulfur is a yellow powder, chlorine a poisonous green gas (a tiny amount keeps drinking water safe), and argon fills old-style light bulbs.

Each element has just one more proton and one more electron than the one before it. <b>How can neighbours be so different?</b>

**Callout (concept):** A period is a row of the periodic table. In period 3 the outer electrons fill the 3s and 3p subshells, from $[\text{Ne}]\,3s^1$ to $[\text{Ne}]\,3s^2\,3p^6$.

**Changes:** `+ eight element cards` · `+ the questions`

**Metrics:** el = Na → Ar · struct = ? · mp = ? · ox = ?

### Step 2 · Atom by atom · explore

**Title:** Across period 3, one electron at a time

**Scene:** The cards go. Top: the element and its configuration, e.g. "sodium: $[\text{Ne}]\,3s^1$" (y 55). Left: the atom drawn to scale (`circle`, 0.4 units per pm, centre (150, 210); for argon no circle, "argon: no bonds," / "no radius to compare" instead). Middle: its 3s and 3p `orbitalBoxes` (size 40, x 290, y 210). Right: a `table` (x 500, y 140, columns 170, 110): "radius" · "186 pm"; "1st IE" · "496 kJ/mol"; "electronegativity" · "0.9". Bottom: "across: radius ↓, ionisation energy ↑, electronegativity ↑" (y 390, tone `result`). A slider picks the element.

**Body:**

Drag the slider from sodium to argon. Each step adds a proton to the nucleus and an electron to the 3s or 3p subshell. The outer electrons stay in shell 3 while the core charge rises from +1 to +8.

So the atoms <b>shrink</b>, they hold their outer electrons <b>more tightly</b> (higher ionisation energy, apart from the dips at aluminium and sulfur), and they pull harder on shared electrons (higher <b>electronegativity</b>). Elements on the left give electrons away easily; those on the right grab them.

**Callout (tip):** That is the whole story of period 3: metals on the left lose electrons, non-metals on the right gain or share them, and argon, with a full shell, does neither.

**Changes:** `− the cards` · `+ one atom with its boxes and its three values` · `+ slider: element`

**Metrics:** el = sodium · struct = ? · mp = ? · ox = ? (live for each element from sodium to argon)

**Interaction:** `slider`: element (atomic number), 11 to 18, step 1, starts at 11. The heading, the circle, the boxes, the table and the metrics update.

### Step 3 · Highest melting? · predict

**Title:** Which element of period 3 melts at the highest temperature?

**Scene:** The atom and table go. A graph frame (`axes`, x 100–720, y 70–350, −400 to 1600 °C, ticks every 400, title "melting point (°C)") with the eight symbols under it (y 372, at x 139, 216, 294, 371, 449, 526, 604, 681), and "?" in the middle (x 410, y 180, tone `unknown`). After the answer the melting points appear as dots joined by a line (`plot`), each labelled with its value (98, 650, 660, 1414, 44, 115, −101, −189), silicon's dot highlighted, and the "?" goes.

**Body:**

Melting point tells you how hard it is to pull the particles of a solid apart. Which of the eight elements of period 3 needs the highest temperature to melt?

After the reveal:

<b>Silicon, at 1414 °C.</b> The metals melt lower (aluminium at 660 °C), and the elements to the right of silicon melt far lower still: phosphorus at 44 °C, and chlorine and argon are gases at room temperature.

**Callout (warn):** Metals do not always have the highest melting points. Silicon is not a metal, and it beats every metal in its period. What matters is how the particles are held together.

**Changes:** `− atom, boxes and table` · `+ empty melting-point graph` · `~ (after you answer) the melting points`

**Metrics:** el = ? · struct = ? · mp = ? · ox = ? (after the answer: el = silicon · mp = 1414 °C)

**Interaction:** `predict`: "Which melts at the highest temperature?" Choices: (a) "aluminium: a metal with the most free electrons" (b) "silicon" ✔ (c) "sulfur: it is a solid with big molecules". Hint for (a): "Aluminium's metallic bonding is strong, and it melts at 660 °C. But one element's atoms are all joined by covalent bonds in one giant network." Hint for (c): "Sulfur's molecules are big, but the forces between molecules are weak. Which element has no separate molecules at all?"

### Step 4 · Three structures · derive

**Title:** Metallic, giant covalent, small molecules

**Scene:** The graph stays with all its values. Under the symbols (y 410): "metallic" (x 216, tone `blue`), "giant covalent" (x 371, tone `result`), "small molecules" (x 565, tone `given`).

**Body:**

<b>Sodium, magnesium and aluminium</b> are metals: positive ions in a sea of shared (delocalised) electrons. Sodium gives 1 electron per atom to the sea, magnesium 2, aluminium 3, so the bonding gets stronger: 98, 650, 660 °C. <b>Silicon</b> is a giant covalent lattice: every atom is bonded to four others, so melting means breaking strong covalent bonds: 1414 °C.

<b>Phosphorus, sulfur, chlorine and argon</b> are small molecules ($\ce{P4}$, $\ce{S8}$, $\ce{Cl2}$) or single atoms (Ar). The bonds inside the molecules don't break when they melt; only the weak forces between molecules do. Bigger molecules attract more: $\ce{S8}$ (115 °C) melts above $\ce{P4}$ (44 °C), and argon lowest of all (−189 °C).

**Callout (insight):** The structure follows the electrons: atoms that lose electrons easily form metals, atoms that share four form a giant network, and atoms that need only one to three more electrons fill their shells inside small molecules.

**Changes:** `+ the three structures under the graph`

**Metrics:** el = Na → Ar · struct = metallic → giant covalent → molecules · mp = 98 → 1414 → −189 °C · ox = ?

### Step 5 · Oxides in water · explore

**Title:** What the oxides do in water

**Scene:** The graph goes. Left: a `glass` beaker (base centre (160, 260), fill 0.6) whose liquid is the universal-indicator colour of the solution. Right: the oxide (x 480, y 110, size 28), e.g. "$\ce{Na2O}$", its equation with water (x 480, y 170, size 19), e.g. "$\ce{Na2O + H2O -> 2NaOH}$" (or "does not dissolve"), and its verdict (x 480, y 225), e.g. "pH about 14: alkaline". Bottom: a `phScale` (x 100, y 320, w 600) with its pointer at the pH, labelled "pH 14", and the captions "acid", "neutral", "alkali". A slider picks the element, sodium to sulfur.

**Body:**

Each element from sodium to sulfur forms an oxide (burning sulfur gives $\ce{SO2}$, which a catalyst turns into $\ce{SO3}$). Your teacher can add a little of each oxide to water with universal indicator, wearing goggles, using small amounts and doing the sulfur oxide in a fume cupboard, since some of them react strongly. Slide from sodium to sulfur.

Sodium oxide and magnesium oxide make <b>alkaline</b> solutions. Aluminium oxide and silicon dioxide don't dissolve, so the water stays at pH 7. The oxides of phosphorus and sulfur make <b>acids</b>; sulfur dioxide from burning fuels does the same in rain.

**Callout (warn):** pH 7 does not make aluminium oxide a neutral oxide: it only shows it doesn't dissolve. Aluminium oxide reacts with acids <b>and</b> with alkalis, so it is called <b>amphoteric</b>.

**Changes:** `− the graph` · `+ a beaker of indicator` · `+ the oxide, its equation and the pH scale` · `+ slider: element`

**Metrics:** el = sodium · struct = metallic · mp = 98 °C · ox = Na₂O: pH 14 (live: Mg → MgO: pH 9; Al → Al₂O₃: insoluble, pH 7; Si → SiO₂: insoluble, pH 7; P → P₄O₁₀: pH 2; S → SO₃: pH 1)

**Interaction:** `slider`: element (atomic number), 11 to 16, step 1, starts at 11. The beaker colour, the oxide, the equation, the pointer and the metrics update.

### Step 6 · Why acid or alkali? · derive

**Title:** Electronegativity decides the oxide

**Scene:** The beaker and scale go. A `table` (x 85, y 40, rows 40 high, columns 80, 60, 90, 200, 200): "element" · "EN" · "O − EN" · "oxide bonding" · "in water"; Na · 0.9 · 2.6 · ionic · alkaline; Mg · 1.2 · 2.3 · ionic · alkaline; Al · 1.5 · 2.0 · in between · amphoteric; Si · 1.8 · 1.7 · giant covalent · insoluble (acidic); P · 2.1 · 1.4 · covalent molecules · acidic; S · 2.5 · 1.0 · covalent molecules · acidic. Below: "$\ce{O^2- + H2O -> 2OH-}$: ionic oxides make alkalis" (y 345), "covalent oxides react with water to give $\ce{H+}$: acids" (y 390, tone `result`).

**Body:**

Oxygen's electronegativity is 3.5. Sodium's is only 0.9, a difference of 2.6, so oxygen takes sodium's electrons completely: sodium oxide is <b>ionic</b>, made of $\ce{Na+}$ and $\ce{O^2-}$ ions. In water each oxide ion takes a hydrogen ion from a water molecule, $\ce{O^2- + H2O -> 2OH-}$, and the hydroxide ions make the solution alkaline.

Across the period the difference shrinks. Phosphorus and sulfur share electrons with oxygen in <b>covalent</b> molecules, and these react with water to release $\ce{H+}$ ions: acids. Aluminium, with a difference of 2.0, sits on the border, which is why its oxide behaves both ways.

**Callout (insight):** Metal oxides are basic, non-metal oxides are acidic, and the change across the period follows electronegativity.

**Changes:** `− beaker and pH scale` · `+ table of oxides and electronegativity differences` · `+ why ionic oxides are alkaline`

**Metrics:** el = Na → S · struct = ionic → covalent oxides · mp = — · ox = alkaline → amphoteric → acidic

### Step 7 · Your turn · technique

**Title:** Balance phosphorus oxide with water

**Scene:** The table goes. Top: "$\ce{P4O10 + ?H2O -> 4H3PO4}$" (y 80, size 26). Middle: a `table` (x 200, y 140, columns 120, 140, 140): "atom" · "left" · "right"; "P" · "4" · "4"; "O" · "10 + ?" · "16"; "H" · "2 × ?" · "12". After the answer the "?"s become 6, the counts read "10 + 6 = 16" and "2 × 6 = 12" (highlighted), the equation at the top shows the 6, and "balanced: 6 water molecules" appears (y 360, tone `result`).

**Body:**

Phosphorus burns to give a white oxide, $\ce{P4O10}$ (a teacher does this in a fume cupboard). With water it makes phosphoric acid, $\ce{H3PO4}$:

$\ce{P4O10 + ?H2O -> 4H3PO4}$. How many water molecules make the equation balance?

After the reveal:

<b>6.</b> On the right, $4 \times 3 = 12$ hydrogen atoms, and 6 water molecules bring $6 \times 2 = 12$. Check oxygen: $10 + 6 = 16$ on the left and $4 \times 4 = 16$ on the right. Phosphorus: 4 on each side.

**Callout (tip):** Balance the element that appears in only one compound on each side first (here hydrogen), then check the rest.

**Changes:** `− the oxide table` · `+ the equation and an atom count` · `~ (after you answer) the balanced equation`

**Metrics:** el = phosphorus · struct = $\ce{P4}$ molecules · mp = 44 °C · ox = ? (after the answer: ox = P₄O₁₀ + 6H₂O → 4H₃PO₄)

**Interaction:** `input`: "Water molecules needed: …" Answer 6, tolerance 0. Hint for 12: "12 is the number of hydrogen atoms. Each water molecule brings 2 of them." Hint for 4: "4 waters bring only 8 hydrogen atoms; the right side has $4 \times 3 = 12$." Hint for 3: "3 waters bring 6 hydrogen atoms, but the right side has 12." Any other answer: "Count hydrogen: $4 \times 3 = 12$ on the right. Each $\ce{H2O}$ brings 2."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** A `table` (x 30, y 50, columns 108, then 80 for each element, rows 44): "" · Na · Mg · Al · Si · P · S · Cl · Ar; "structure" · "metal" · "metal" · "metal" · "giant" · "P₄" · "S₈" · "Cl₂" · "Ar"; "mp (°C)" · 98 · 650 · 660 · 1414 · 44 · 115 · −101 · −189; "oxide" · "alkali" · "alkali" · "both" · "acidic" · "acid" · "acid" · "acid" · "—". Below: "radius ↓ ionisation energy ↑ electronegativity ↑" (y 280, size 18), "metals → giant covalent → small molecules" (y 325), "basic oxides → amphoteric → acidic oxides" (y 370, tone `result`).

**Body:**

- Across period 3 the core charge rises with the same shell: <b>radius falls</b>, <b>ionisation energy and electronegativity rise</b>.
- The elements go from <b>metals</b> (Na, Mg, Al) to a <b>giant covalent</b> lattice (Si) to <b>small molecules</b> (P₄, S₈, Cl₂) and single atoms (Ar).
- Melting point rises to silicon (1414 °C), then falls to argon (−189 °C).
- The oxides go from <b>basic</b> (ionic $\ce{Na2O}$, $\ce{MgO}$) through <b>amphoteric</b> $\ce{Al2O3}$ to <b>acidic</b> (covalent $\ce{P4O10}$, $\ce{SO3}$), following the electronegativity difference with oxygen.

**Callout (next):** Next: drawing the shared and lone pairs in molecules like $\ce{Cl2}$ and $\ce{H2O}$ with Lewis structures, using the electron configurations from this module.

**Changes:** `− the equation` · `+ summary table of period 3` · `+ the three trends`

**Metrics:** el = Na → Ar · struct = metal → giant → molecules · mp = up to Si, then down · ox = basic → acidic

## Recap

- Same shell, rising core charge: radius ↓, ionisation energy ↑, electronegativity ↑.
- Structures: metallic (Na, Mg, Al), giant covalent (Si), simple molecular (P₄, S₈, Cl₂, Ar atoms).
- Melting point peaks at silicon.
- Oxides: basic and ionic on the left, amphoteric $\ce{Al2O3}$, acidic and covalent on the right.

## Practice

1. Which period 3 element has the largest atoms (ignoring argon)? — **Answer:** sodium (186 pm) — _Why:_ it has the smallest core charge (+1) pulling on shell 3.
2. Why does magnesium (650 °C) melt much higher than sodium (98 °C)? — **Answer:** stronger metallic bonding — _Why:_ each magnesium atom gives 2 electrons to the sea and forms $\ce{Mg^2+}$ ions, against 1 and $\ce{Na+}$ for sodium.
3. Why does sulfur (115 °C) melt above phosphorus (44 °C)? — **Answer:** its molecules are bigger — _Why:_ $\ce{S8}$ has more electrons than $\ce{P4}$, so the forces between molecules are stronger.
4. Write the equation for sodium oxide reacting with water, and say whether the solution is acidic or alkaline. — **Answer:** $\ce{Na2O + H2O -> 2NaOH}$; alkaline (pH about 14) — _Why:_ the ionic oxide makes hydroxide ions.
5. Sulfur trioxide reacts with water: $\ce{SO3 + H2O -> H2SO4}$. Explain, using electronegativity, why this oxide is acidic while magnesium oxide is basic. — **Answer:** S–O bonds are covalent, Mg–O bonds ionic — _Why:_ the difference with oxygen is $3.5 - 2.5 = 1.0$ for sulfur (covalent molecule that releases $\ce{H+}$ in water) but $3.5 - 1.2 = 2.3$ for magnesium (ionic, its $\ce{O^2-}$ ions make $\ce{OH-}$).

## Visuals needed

- `rect` cards for the eight elements.
- `circle` atoms to scale, `orbitalBoxes` for 3s and 3p, `table` of radius, ionisation energy and electronegativity (slider).
- `axes` + `plot` of melting points with negative values, with `text` labels for symbols, values and structures.
- `glass` beaker coloured with `phColor`, `phScale` with a pointer.
- `table` of oxides and electronegativity differences; `table` for the atom count; recap `table`.

## Next up

`lewis-structures`: shared pairs and lone pairs drawn as dots, building on the electron configurations and electronegativities of this module.
