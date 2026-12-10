---
id: simple-molecules
module: 03-bonding
title: 'Simple molecules: why water boils at 100 °C'
summary: Water's bonds need over 2000 °C to break, yet a kettle boils it at 100 °C. Find out what boiling really pulls apart, and why LPG is a gas.
level: beginner
minutes: 8
requires: [covalent-bonding, changes-of-state]
curricula: [CBSE 10, ICSE 10, TN 9, IGCSE]
---

# Simple molecules: why water boils at 100 °C

## Why this matters

The covalent bonding lesson showed that water's O–H bonds are strong: water only starts to fall apart into atoms above about 2000 °C. Yet a kettle boils it at 100 °C and ice melts at 0 °C. The answer, that boiling separates whole molecules without breaking a single bond, explains why oxygen is a gas, why LPG boils out of its cylinder, why petrol is a liquid and why none of them conducts electricity.

## Goals

1. See that melting and boiling separate whole molecules (ticks at step 2)
2. Say what the bubbles in boiling water are made of (ticks at step 3)
3. Explain why simple molecular substances melt and boil at low temperatures (ticks at step 4)
4. Describe how boiling points rise as molecules get bigger (ticks at step 5)
5. List the properties of simple molecular substances, including that they do not conduct (ticks at step 7)

## Misconceptions this lesson fixes

- **Boiling water splits into hydrogen and oxygen** → the bubbles are steam, whole $\ce{H2O}$ molecules; splitting needs over 2000 °C (step 3).
- **A low boiling point means weak covalent bonds** → boiling beats only the weak pulls between molecules, about 1/23 of the energy needed to break the bonds (step 4).
- **Bubbles in boiling water are air or "heat"** → air comes out early and heat is not a substance; the steady bubbles are steam (step 3).
- **Molecules break up or get bigger when heated** → every molecule stays whole; only the spacing changes (step 2).

## Metrics (HUD)

| key     | label                   | meaning                                             |
| ------- | ----------------------- | --------------------------------------------------- |
| inside  | Bonds broken inside     | covalent bonds broken inside the molecules          |
| between | Pulls between molecules | how many of the weak pulls between molecules remain |
| bp      | Boiling point           | the boiling point at normal air pressure            |

Checked values (python3): average O–H bond energy 463 kJ/mol, so splitting water into atoms takes 2 × 463 = 926 kJ/mol; boiling it takes 40.7 kJ/mol (at 100 °C); 926 ÷ 40.7 = 22.8, "about 23 times as much energy". Boiling points at 1 atm (°C): methane −162 (−161.5), ethane −89, propane −42, butane −0.5, pentane 36, hexane 69, heptane 98, octane 126; formulas $\ce{C_nH_{2n+2}}$ (CH₄, C₂H₆, C₃H₈, C₄H₁₀, C₅H₁₂, C₆H₁₄, C₇H₁₆, C₈H₁₈). First four boil below 25 °C (gases at room temperature), the rest above (liquids). Methane −162 °C vs water 100 °C: 100 − (−162) = 262 °C apart; relative masses 16 and 18. Oxygen melts −218 °C, boils −183 °C; carbon dioxide sublimes at −78 °C (−78.5); iodine melts 114 °C, boils 184 °C. Pressure cooker about 120 °C (at about 2 atm). Chart scale: 140 °C at y 215, 190/320 = 0.594 units per °C, so 0 °C at y 298 and 25 °C at y 283.

## Storyboard

### Step 1 · Strong but boils · problem

**Title:** Strong bonds, so why such a low boiling point?

**Scene:** Left: a beaker of boiling water (`glass` beaker at (190, 240), fill 0.75, bubbles) above a Bunsen flame (`burner` at (190, 425)), label "boiling water, 100 °C". Right (x 560): `text` lines "O–H bonds break: over 2000 °C", "salt melts: 801 °C", "ice melts: 0 °C", "water boils: 100 °C", and "What breaks at 100 °C?" (tone `unknown`).

**Body:**

Water's O–H bonds are strong covalent bonds: water only starts to fall apart into atoms above about 2000 °C. Salt melts at 801 °C.

Yet ice melts at 0 °C, and a kettle or pressure cooker boils water at around 100 °C. <b>If the bonds are so strong, what is breaking at 100 °C?</b>

**Callout (concept):** Water boils at 100 °C at normal air pressure. A pressure cooker raises the pressure, so water inside boils at about 120 °C.

**Changes:** `+ boiling water on a burner` · `+ the question`

**Metrics:** inside = ? · between = ? · bp = 100 °C

### Step 2 · Ice, water, steam · explore

**Title:** Heating moves whole molecules apart

**Scene:** The burner and facts go. A box (`rect` x 120, y 70, 360 × 280) holds seven small water molecules (`molecule` water, ball, r 12) with dashed accent `segment`s between neighbours for the weak pulls. Right: `text` (630, 120) the state, (630, 160) the temperature, (630, 215) "every molecule still $\ce{H2O}$" (tone `result`), and a key "weak pull". A slider sets the temperature:

- **−10 °C, ice (solid):** a neat hexagon, every neighbour joined by a pull (12 pulls).
- **50 °C, water (liquid):** a jumbled cluster at the bottom, 7 pulls.
- **120 °C, steam (gas):** molecules spread through the box, no pulls.

**Body:**

Drag the temperature from ice to steam. Each water molecule is held together by strong covalent bonds. Between the molecules there are only <b>weak pulls</b>, drawn as dashed lines.

Melting breaks some of the weak pulls, so molecules can slide past each other. Boiling breaks the rest, and the molecules fly apart. <b>Every molecule stays whole</b> the whole time.

**Callout (concept):** A substance made of separate small molecules, like water, oxygen or sugar, is called a simple molecular substance.

**Changes:** `− the burner and facts` · `+ seven water molecules in a box` · `+ weak pulls between them` · `+ slider for the temperature`

**Metrics:** inside = 0 · between = all held · bp = ? (live: 50 °C → some held; 120 °C → none held)

**Interaction:** `slider`: temperature −10, 50 or 120 °C (starts at −10). The molecules slide, the pulls vanish, the text and metrics change.

### Step 3 · The bubbles · predict

**Title:** What is inside the bubbles?

**Scene:** The box goes. The boiling beaker and burner from step 1 on the left; two dashed zoom lines to a magnifier `circle` (centre (530, 220), r 110) with a big "?" (tone `unknown`) and "inside one bubble" under it. After the reveal: four whole water molecules inside the circle and `text` "steam: whole $\ce{H2O}$ molecules" (tone `result`).

**Body:**

Big bubbles rise all through a pan of boiling water. Each bubble is full of gas. What gas is it?

After the reveal:

The bubbles are <b>steam</b>: water molecules that have broken free of their neighbours. Each one is still a whole $\ce{H2O}$ molecule.

If the bubbles were hydrogen and oxygen, the O–H bonds would have to break. A kettle is nowhere near hot enough for that.

**Changes:** `− the molecules in a box` · `+ boiling water and a magnifier on one bubble` · `~ (after you answer) the molecules inside the bubble`

**Metrics:** inside = ? · between = none held · bp = 100 °C (after the reveal: inside = 0)

**Interaction:** `predict`: "The bubbles in boiling water are made of…" Choices: (a) "hydrogen and oxygen gas" — hint: "That would need the O–H bonds to break, which takes over 2000 °C. The water is at 100 °C." (b) "air that was dissolved in the water" — hint: "Small air bubbles do appear when you start heating, but big bubbles keep coming long after that air has gone." (c) "water molecules: steam" ✔ (d) "heat" — hint: "Heat is energy, not a substance. It cannot fill a bubble; something made of particles must."

### Step 4 · Weak pulls · derive

**Title:** Boiling only has to beat the weak pulls

**Scene:** The beaker and magnifier go. Two energy bars (`rect`, drawn to scale): "boil: pull whole molecules apart" (teal, 20 long, at y 135) with "1 part"; "break every O–H bond into atoms" (accent, 455 long, at y 250) with "23 parts". `text` (400, 370) "Boiling breaks only the weak pulls between molecules" (tone `result`).

**Body:**

Compare the energy needed. To boil some water, you only pull the molecules away from each other. To break the same water into atoms, you must break every O–H bond: about <b>23 times as much energy</b>.

So the temperature a simple molecular substance melts or boils at depends on the <b>weak pulls between molecules</b>, not on its strong bonds. Weak pulls give low melting and boiling points.

**Callout (warn):** Melting or boiling a simple molecular substance never breaks its covalent bonds. If it did, steam would be hydrogen and oxygen, and ice would melt into atoms.

**Changes:** `− the boiling water and the magnifier` · `+ energy bars: boiling against breaking bonds`

**Metrics:** inside = 0 · between = weak · bp = 100 °C

### Step 5 · Bigger molecules · explore

**Title:** Bigger molecules pull harder

**Scene:** The bars go. Top: a straight-chain alkane (`molecule`, ball, r 11; carbons in a row 40 apart with hydrogens above, below and at the ends) centred at (400, 110); `text` (400, 185) "methane, $\ce{CH4}$: boils at −162 °C". Below: a bar chart of the eight boiling points built from `rect`s (bars 40 wide at x 160, 230, … 650; 0 °C line at y 298; 0.594 units per °C), "1 C" … "8 C" under the bars (y 418); a dashed blue line at 25 °C, "room temperature (25 °C)". The chosen bar is highlighted (accent). A slider sets the number of carbons, 1–8.

**Body:**

Drag the slider to make the molecule longer. These are the alkanes, made of carbon and hydrogen. Methane is natural gas; propane and butane are in LPG; octane is in petrol.

Bigger molecules have more electrons and more surface to touch their neighbours, so the <b>pulls between them are stronger</b> and the boiling point rises. The first four boil below room temperature, so they are gases.

**Callout (tip):** An LPG cylinder holds butane as a liquid because it is squashed under pressure. Open the valve and it boils into a gas, even on a cold morning.

**Changes:** `− the energy bars` · `+ a chain molecule` · `+ chart of boiling points` · `+ slider for the number of carbons`

**Metrics:** inside = 0 · between = weak · bp = −162 °C (live: −89, −42, −0.5, 36, 69, 98, 126 °C; between = stronger from 5 carbons)

**Interaction:** `slider`: carbon atoms 1–8 (starts at 1). The molecule, its name, formula and boiling point, and the highlighted bar change.

### Step 6 · Water is special · insight

**Title:** Why water boils so high

**Scene:** The chain and chart go. Left: methane (`molecule`, ball) at (200, 190), "methane, $\ce{CH4}$" / "boils at −162 °C". Right: two water molecules (ball) at (470, 190) and (610, 215), a dashed accent pull from a hydrogen of the first to the oxygen of the second; "water, $\ce{H2O}$" / "boils at 100 °C" (accent). `text` (400, 395) "about the same size, 262 °C apart" (tone `result`).

**Body:**

Methane and water molecules are about the same size, so you would expect similar boiling points. But methane boils at −162 °C and water at 100 °C.

Water's molecules pull on each other <b>extra strongly</b>: the oxygen of one molecule holds the hydrogen of the next. These special pulls are called <b>hydrogen bonds</b>, and a later lesson explains them.

**Callout (insight):** Without hydrogen bonds, water would boil far below 0 °C. There would be no liquid water on Earth, and no life as we know it.

**Changes:** `− the chain and the chart` · `+ methane next to two water molecules` · `+ water's extra pull`

**Metrics:** inside = 0 · between = extra strong · bp = 100 °C

### Step 7 · Their properties · insight

**Title:** What simple molecular substances are like

**Scene:** Methane and water go. A `table` (x 95, y 70; columns 190, 130, 140, 140; row height 46): "Substance | Formula | Melts | Boils"; "oxygen | $\ce{O2}$ | −218 °C | −183 °C"; "carbon dioxide | $\ce{CO2}$ | — | −78 °C"; "water | $\ce{H2O}$ | 0 °C | 100 °C"; "iodine | $\ce{I2}$ | 114 °C | 184 °C". Under it: "Conducts electricity? None of them." (tone `result`) and "molecules have no charge; no free electrons".

**Body:**

Simple molecular substances have <b>low melting and boiling points</b>. Many are gases or liquids at room temperature. The solid ones, like iodine and sugar, melt easily.

They <b>do not conduct electricity</b>, not even when melted. Their molecules have no overall charge, and no electrons are free to move.

**Callout (concept):** Dry ice is solid carbon dioxide. At normal pressure it turns straight into gas at −78 °C without melting.

**Changes:** `− methane and water` · `+ table of four simple molecular substances`

**Metrics:** inside = 0 · between = weak · bp = low

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Left: the box of liquid water molecules with their weak pulls (from step 2). Right (x 630): "strong bonds inside", "weak pulls between" (accent), "low boiling point", "no conducting", and the "weak pull" key.

**Body:**

- A simple molecular substance is made of separate small molecules.
- Inside each molecule: <b>strong covalent bonds</b>. Between molecules: <b>weak pulls</b>.
- Melting and boiling break only the weak pulls, so melting and boiling points are low.
- Bigger molecules pull harder, so they boil higher; water's hydrogen bonds make it boil at 100 °C.
- They do not conduct: no charged particles are free to move.

**Callout (next):** Next: diamond is covalent too, so why is it the hardest natural substance?

**Changes:** `− the table` · `+ water molecules with weak pulls` · `+ the rules`

**Metrics:** inside = 0 · between = weak · bp = low

## Recap

- Simple molecular substances are made of separate small molecules with strong covalent bonds inside and weak pulls between.
- Melting and boiling break only the weak pulls, never the covalent bonds: steam is still $\ce{H2O}$.
- So their melting and boiling points are low; bigger molecules pull harder and boil higher.
- Water boils unusually high because of extra-strong pulls called hydrogen bonds.
- They do not conduct electricity, solid, liquid or dissolved.

## Practice

1. When iodine turns from a solid into a purple gas, which is broken: the I–I bonds or the pulls between $\ce{I2}$ molecules? — **Answer:** the pulls between molecules — _Why:_ the gas is still made of $\ce{I2}$ molecules; only the weak pulls between them are overcome.
2. Pentane boils at 36 °C and hexane at 69 °C. Which has the bigger molecules, and is each a gas or a liquid on a 25 °C day? — **Answer:** hexane; both are liquids — _Why:_ bigger molecules pull harder so boil higher; both boiling points are above 25 °C.
3. Why does sugar solution not conduct electricity? — **Answer:** sugar is made of molecules with no charge — _Why:_ conducting needs charged particles that can move; sugar molecules are neutral and no electrons are free.
4. Oxygen boils at −183 °C. A student says "the O=O double bond must be very weak". What is wrong with this? — **Answer:** boiling does not break the O=O bond — _Why:_ boiling only separates whole $\ce{O2}$ molecules; the low boiling point shows the pulls between molecules are weak.
5. Propane ($\ce{C3H8}$) boils at −42 °C and octane ($\ce{C8H18}$) at 126 °C. Use the particle picture to explain why one is sold as a gas in cylinders and the other as a liquid fuel. — **Answer:** propane's small molecules pull weakly, so it is a gas at room temperature; octane's long molecules pull more strongly, so it stays liquid — _Why:_ −42 °C is below room temperature and 126 °C above it; bigger molecules have more surface and electrons for the pulls between them.

## Visuals needed

- `molecule`: small water molecules (ball, r 12, spread 0.55, no lone pairs) in ice, liquid and steam layouts; methane and two full-size water molecules; a straight-chain alkane built from a spec (carbons in a row with H above, below and at the ends), one id per chain length.
- `segment`: dashed accent weak pulls (trimmed off the balls), the zero and room-temperature lines, zoom lines.
- `rect`: the box, the energy bars, the boiling-point bars. `glass` beaker with bubbles, `burner`, `circle` magnifier, `table`, `text`.

## Next up

`giant-covalent`: diamond, graphite and sand are covalent too, but with no separate molecules, so melting them means breaking covalent bonds.
