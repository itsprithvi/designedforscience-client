---
id: noble-gases
module: 02-periodic-table
title: "Group 18: the noble gases that won't react"
summary: Hydrogen is lighter than helium, so why are party balloons filled with helium? Meet the family of elements that almost never react, and find out why.
level: beginner
minutes: 8
requires: [groups-and-periods]
curricula: [CBSE 10, ICSE 9, TN 10, IGCSE]
---

# Group 18: the noble gases that won't react

## Why this matters

Party balloons float because they are filled with helium. Hydrogen is even lighter and much cheaper, yet nobody fills a balloon with it at a birthday party. The reason is that helium belongs to the noble gases, the one family in the periodic table that almost never reacts. Their atoms explain why every other atom does react.

## Goals

1. Name the noble gases and say where they are in the periodic table (ticks at step 2)
2. Explain why the noble gases are unreactive using their full outer shells (ticks at step 4)
3. Show that other atoms reach a noble gas arrangement when they form ions (ticks at step 5)
4. Describe the trend in boiling point down group 18 (ticks at step 6)
5. Link the uses of helium, neon and argon to their properties (ticks at step 7)

## Misconceptions this lesson fixes

- **Noble gases don't react because they are gases** → oxygen, fluorine and chlorine are gases too, and very reactive; what matters is the outer shell (step 3).
- **Noble gases are rare** → argon makes up almost 1 % of the air, far more than carbon dioxide (steps 2 and 3).
- **Helium has two outer electrons, so it should be in group 2** → its first shell holds only two, so two is a full shell; it belongs with the noble gases (step 4).
- **Noble gases can never react at all** → helium and neon have never formed compounds, but since 1962 chemists have made compounds of xenon with fluorine (step 7).

## Metrics (HUD)

| key    | label       | meaning                                    |
| ------ | ----------- | ------------------------------------------ |
| el     | Element     | the noble gas being looked at              |
| shells | Electrons   | electron arrangement in shells             |
| outer  | Outer shell | how many outer electrons, and whether full |
| bp     | Boils at    | boiling point in °C                        |

Numbers and checks (python3, data-book values rounded to whole degrees): boiling points He −268.9 → −269 °C, Ne −246.0 → −246 °C, Ar −185.8 → −186 °C, Kr −153.4 → −153 °C, Xe −108.1 → −108 °C, Rn −61.7 → −62 °C (each higher than the one above: differences 23, 60, 33, 45, 46). Shells (kit `shellsOf`): He 2; Ne 2, 8; Ar 2, 8, 8; Na 2, 8, 1 → $\ce{Na+}$ 2, 8 (as neon); Cl 2, 8, 7 → $\ce{Cl-}$ 2, 8, 8 (as argon); K 2, 8, 8, 1 → $\ce{K+}$ 2, 8, 8. Argon in dry air: 0.93 % by volume ("almost 1 %", matching `partial-pressures`: "about 1 % argon"); carbon dioxide about 0.04 %. Masses from the kit: H 1.0, so $\ce{H2}$ 2.0; He 4.0: a hydrogen molecule has half the mass of a helium atom. Equations: $\ce{2H2 + O2 -> 2H2O}$ (H 4 = 4; O 2 = 2); $\ce{Na -> Na+ + e-}$ (charge 0 = +1 − 1); $\ce{Cl + e- -> Cl-}$ (charge 0 − 1 = −1).

## Storyboard

### Step 1 · Balloon puzzle · problem

**Title:** Why do party balloons use helium, not hydrogen?

**Scene:** Two balloons (`circle`, r 60, string `segment` down 80): left at (220, 150), tone `blue`, marked "$\ce{H2}$"; right at (580, 150), tone `teal`, marked "He". Under the left (y 320, 350): "hydrogen" and "even lighter, but burns"; under the right: "helium" and "never burns". Between them a big "?" (tone `unknown`, (400, 160)).

**Body:**

A balloon floats because the gas inside is lighter than air. Hydrogen is the lightest gas of all: a hydrogen molecule has half the mass of a helium atom. It is cheaper too.

But hydrogen <b>burns</b> explosively in air. Old airships were filled with it, and one, the Hindenburg, burst into flames in 1937. Helium never burns. <b>Why is helium so calm?</b>

**Callout (concept):** Hydrogen burns by joining with oxygen: $\ce{2H2 + O2 -> 2H2O}$. Helium does not join with oxygen, or with anything else.

**Changes:** `+ hydrogen balloon` · `+ helium balloon` · `+ the question`

**Metrics:** el = helium · shells = ? · outer = ? · bp = ?

### Step 2 · The family · insight

**Title:** The last column of the table

**Scene:** The balloons go. Left: the main-group `periodicTable` (x 40, y 80, cell 40, 6 periods, symbols, group numbers) with He, Ne, Ar, Kr, Xe and Rn tinted (tone `teal`, as in lesson 01). Right: `panel` "Group 18" (x 410, y 80, w 365): "helium: balloons, divers' air", "neon: glowing red signs", "argon: light bulbs, welding", "krypton, xenon: bright lamps", "radon: radioactive".

**Body:**

Helium belongs to <b>group 18</b>, the last column of the periodic table, with neon, argon, krypton, xenon and radon. They are called the <b>noble gases</b>.

All of them are colourless gases made of single atoms, not molecules. They are not rare: <b>argon makes up almost 1 %</b> of the air you breathe, far more than carbon dioxide.

**Callout (tip):** "Noble" here means standing apart: like nobles who would not mix with ordinary people, these gases do not mix chemically with other elements.

**Changes:** `− balloons and question` · `+ periodic table with group 18 marked` · `+ uses of each gas`

**Metrics:** el = He to Rn · shells = ? · outer = ? · bp = ?

### Step 3 · Why so calm? · predict

**Title:** Why don't noble gases react?

**Scene:** The periodic table stays; the panel goes. Right: `text` "He, Ne, Ar, Kr, Xe, Rn" (x 590, y 150), "almost never react" (y 190) and "because … ?" (tone `unknown`, y 250).

**Body:**

Oxygen and chlorine are gases that react with almost anything. The noble gases almost never react. What makes them different?

After the reveal:

Their atoms have a <b>full outer shell</b>. The next step shows it: helium's only shell is full with 2 electrons, and neon and argon have 8 in their outer shells. Being a gas has nothing to do with it.

**Callout (insight):** Every atom has electrons. What decides how an atom reacts is its <b>outer</b> shell, as you saw for group 1 and group 17.

**Changes:** `− uses panel` · `+ the question` · `~ (after you answer) the answer replaces the question`

**Metrics:** el = He to Rn · shells = ? · outer = ? (after the answer: full) · bp = ?

**Interaction:** `predict`: "Why don't noble gases react?" Choices: (a) "because they are gases" (b) "because they are rare" (c) "because their atoms have a full outer shell" ✔ (d) "because their atoms have no electrons". Hint for (a): "Oxygen, fluorine and chlorine are gases too, and they are very reactive. Being a gas can't be the reason." Hint for (b): "Argon is almost 1 % of the air, more than carbon dioxide. And being rare wouldn't stop an atom reacting." Hint for (d): "Every atom has electrons: helium has 2, argon 18. Think about how they are arranged."

### Step 4 · Full shells · explore

**Title:** Look inside the atoms

**Scene:** The table and question go. Left: a big `atom` (x 220, y 210, r0 32, gap 26) of the chosen noble gas, outer shell outlined (tone `teal`), labelled with its name and arrangement ("argon: 2, 8, 8"). Right: `panel` (x 430, y 110, w 340) titled with the element: "shells: 2, 8, 8", "outer shell: 8 electrons", "outer shell full: yes", "boils at −186 °C".

**Body:**

Switch between helium, neon and argon and look at the outer shell.

Helium's only shell holds 2 electrons, and 2 fills it. Neon's outer shell holds 8, and argon's holds 8. Every noble gas atom has a <b>full outer shell</b>: there are no gaps to fill and no lonely extra electrons.

**Callout (warn):** Helium has 2 outer electrons, like group 2 metals, but it is not one of them. Its first shell can only hold 2, so 2 is full. That is why helium sits above neon, in group 18.

**Changes:** `− periodic table and question` · `+ a noble gas atom` · `+ shell panel` · `+ gas toggle`

**Metrics:** el = argon · shells = 2, 8, 8 · outer = 8, full · bp = −186 (live: helium 2 / 2, full / −269; neon 2, 8 / 8, full / −246; argon 2, 8, 8 / 8, full / −186)

**Interaction:** `toggle`: gas "helium" / "neon" / "argon" (start "argon"). The atom, its label, the panel and the metrics change.

### Step 5 · Others copy them · prove

**Title:** Other atoms end up like noble gases

**Scene:** The big atom and panel go. Top row (y 130): a sodium `atom` 2, 8, 1 (x 150, r0 18, gap 14), an arrow (`segment`) to a sodium ion 2, 8 in brackets with charge + (x 400), and `text` "2, 8: like neon" (x 630). Bottom row (y 320): a chlorine atom 2, 8, 7 (x 150), an arrow to a chloride ion 2, 8, 8 with charge − (x 400), and "2, 8, 8: like argon" (x 630). Labels above the arrows: "loses 1" (y 105) and "gains 1" (y 295).

**Body:**

When sodium reacts, its atom loses its one outer electron: 2, 8, 1 becomes 2, 8, the same as <b>neon</b>. When chlorine reacts, its atom gains one: 2, 8, 7 becomes 2, 8, 8, the same as <b>argon</b>.

Reacting atoms end up with a noble gas arrangement. A noble gas atom <b>already has it</b>, so it has no electron it can easily lose and no room for one more. That is why it does not react.

**Callout (insight):** Atoms don't want anything. A full outer shell is a stable, low-energy arrangement, and reactions tend to end in stable arrangements, like a ball rolling to the bottom of a hill.

**Changes:** `− noble gas atom and panel` · `+ sodium atom becoming an ion` · `+ chlorine atom becoming an ion`

**Metrics:** el = Ne, Ar · shells = 2, 8 and 2, 8, 8 · outer = full · bp = ?

### Step 6 · Down the group · insight

**Title:** Heavier atoms boil higher

**Scene:** The atoms and ions go. Left: a bar `chart` (x 90, y 80, w 380, h 260) of boiling points from −300 to 0 °C, ticks every 50: He −269, Ne −246, Ar −186, Kr −153, Xe −108, Rn −62 (values written with true minus signs, y label "boiling point, °C"). Right: `panel` "Down group 18" (x 520, y 80, w 255): "atoms get bigger", "boiling point rises", "all colourless gases", "full outer shells".

**Body:**

The noble gases boil at very low temperatures: helium at −269 °C, only 4 degrees above the coldest temperature possible. Going down the group, the boiling point <b>rises</b> steadily, up to −62 °C for radon.

They all stay gases at room temperature, and they all have full outer shells, so they all stay unreactive. Like every group, the family has one pattern that changes steadily as you go down.

**Callout (tip):** Liquid helium, at −269 °C, cools the powerful magnets inside hospital MRI scanners.

**Changes:** `− atoms and ions` · `+ boiling-point chart` · `+ notes on the trend`

**Metrics:** el = He to Rn · shells = full · outer = full · bp = −269 → −62

### Step 7 · Calm is useful · technique

**Title:** Uses that need a gas that won't react

**Scene:** The chart and panel go. Three pictures in a row, each with a two-line caption (y 320, 350). Left (x 150): a balloon (`circle` r 55, tone `teal`, at (150, 160)) with a string; "helium" / "light, never burns". Middle (x 400): a light bulb (`circle` r 50, tone `given`, at (400, 160), a `rect` cap under it and a zig-zag filament `polygon`); "argon" / "glowing wire can't burn". Right (x 650): a sign (`rect` 190 × 90 at (555, 125)) with "NEON" glowing in it (`text`, tone `error`, size 40); "neon" / "glows red with electricity".

**Body:**

Each use depends on the gas <b>not reacting</b>. Helium lifts balloons without catching fire. Argon fills light bulbs, so the white-hot wire inside cannot burn as it would in air. Welders blow argon over hot metal to keep oxygen away.

Electricity passed through neon makes it glow red-orange. Other noble gases glow in other colours.

**Callout (warn):** "Unreactive" is not quite "never reacts". Helium and neon form no compounds in ordinary conditions, but in 1962 chemists made the first compounds of xenon, with fluorine, the fiercest halogen.

**Changes:** `− chart and panel` · `+ balloon, light bulb and neon sign`

**Metrics:** el = He, Ar, Ne · shells = full · outer = full · bp = −269 → −62

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The pictures go. Left: the main-group `periodicTable` (x 60, y 90, cell 30, 7 periods, symbols) with group 18 (He to Rn) tinted (tone `teal`); under it `text` "group 18: the noble gases" (y 330). Right: `panel` "Rules" (x 380, y 70, w 395): "Group 18: single atoms, colourless gases", "Full outer shell: almost never react", "Helium: 2 is full for the first shell", "Ions copy noble gas arrangements", "Boiling point rises down the group".

**Body:**

<ul class="takeaways"><li>Group 18 elements are the <b>noble gases</b>: helium, neon, argon, krypton, xenon and radon. They are colourless gases made of single atoms.</li><li>Their atoms have a <b>full outer shell</b> (2 for helium, 8 for the rest), so they almost never react.</li><li>Other atoms reach a noble gas arrangement when they react: $\ce{Na+}$ is 2, 8 like neon; $\ce{Cl-}$ is 2, 8, 8 like argon.</li><li>Down the group the boiling point <b>rises</b>, from −269 °C (helium) to −62 °C (radon).</li><li>Being unreactive makes them useful: helium balloons, argon-filled bulbs, neon signs.</li></ul>

**Callout (next):** Next: the transition metals, the big block in the middle of the table: hard, strong and full of colour.

**Changes:** `− the three pictures` · `+ group 18 on the table` · `+ recap card`

**Metrics:** el = group 18 · shells = full · outer = full · bp = −269 → −62

## Recap

- The noble gases (group 18) are colourless gases made of single atoms.
- Their atoms have full outer shells (helium 2, the others 8), so they almost never react.
- Atoms that react end up with a noble gas arrangement: $\ce{Na+}$ (2, 8) like neon, $\ce{Cl-}$ (2, 8, 8) like argon.
- Boiling point rises down the group (He −269 °C → Rn −62 °C).
- Uses come from being unreactive: helium balloons, argon in bulbs and welding, neon signs.

## Practice

1. Why is argon, not air, used inside some light bulbs? — **Answer:** Argon does not react with the hot wire — _Why:_ in air, oxygen would make the white-hot wire burn away; argon's full outer shell means it does not react.
2. Neon's electrons are arranged 2, 8. Explain why neon does not react. — **Answer:** Its outer shell is full — _Why:_ 8 electrons fill the second shell, so neon has no electron it easily loses and no room to gain one.
3. Krypton boils at −153 °C and radon at −62 °C. Xenon is between them in the group. Estimate its boiling point. — **Answer:** Between −153 °C and −62 °C (it is −108 °C) — _Why:_ boiling point rises steadily down the group, so xenon's lies between its neighbours'.
4. A potassium atom (2, 8, 8, 1) loses one electron. Which noble gas has the same electron arrangement as the ion? — **Answer:** Argon — _Why:_ $\ce{K+}$ is 2, 8, 8, which is argon's arrangement.
5. Hydrogen molecules are lighter than helium atoms. Explain, using the equation, why helium is still used in party balloons. — **Answer:** Hydrogen burns, helium does not — _Why:_ hydrogen reacts explosively with oxygen, $\ce{2H2 + O2 -> 2H2O}$ (H 4 = 4, O 2 = 2); helium's full outer shell means it does not react.

## Visuals needed

- Balloons, light bulb and sign built from math-2d: `circle`, `segment` strings, `rect`, a zig-zag `polygon` filament, glowing `text`.
- `periodicTable`: main-group layout with group 18 tinted (`teal`, as in lesson 01).
- `atom`: helium, neon and argon with the outer shell outlined; sodium and chlorine atoms and their ions (`charge`) with `segment` arrows.
- `chart`: boiling points with negative values (`min` −300, `marks` for true minus signs). `panel`: uses, shell facts, trend notes, recap.

## Next up

`transition-metals`: from the edges of the table to the big middle block, where the metals are hard, dense and make coloured compounds.
