---
id: transition-metals
module: 02-periodic-table
title: 'Transition metals: strong, coloured, useful'
summary: Copper sulfate is bright blue, but table salt is white. Meet the big middle block of the periodic table, whose metals are hard, dense, colourful and great at speeding up reactions.
level: beginner
minutes: 9
requires: [metals-and-non-metals]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Transition metals: strong, coloured, useful

## Why this matters

Copper sulfate, sold in India as neela thotha, makes deep blue crystals and a blue solution. Table salt, sodium chloride, is white and its solution is colourless. Both are compounds of a metal, so why the difference? The answer is the big middle block of the periodic table: the transition metals, which give us steel, copper wire, coloured glass and the catalysts that make fertilisers.

## Goals

1. Find the transition metals in the periodic table (ticks at step 2)
2. Compare the physical properties of transition metals with group 1 metals (ticks at step 3)
3. Recognise that transition metals form coloured compounds (ticks at step 4)
4. Work out the charge of a transition metal ion from a formula (ticks at step 5)
5. Describe transition metals as catalysts (ticks at step 6)

## Misconceptions this lesson fixes

- **All metals are much alike** → iron melts at 1538 °C and is 8 times as dense as sodium, which melts at 98 °C (step 3).
- **A compound has the colour of its metal** → copper metal is reddish-brown but copper sulfate is blue, and iron makes both pale green and yellow-brown compounds (steps 4 and 5).
- **A metal always forms the same ion** → sodium is always $\ce{Na+}$, but iron forms $\ce{Fe^2+}$ and $\ce{Fe^3+}$ (step 5).
- **A catalyst gets used up in the reaction** → the black powder that speeds up the reaction is all still there at the end (step 6).

## Metrics (HUD)

| key    | label         | meaning                     |
| ------ | ------------- | --------------------------- |
| el     | Metal         | the metal being looked at   |
| mp     | Melting point | in °C                       |
| dens   | Density       | in g/cm³ (water is 1.00)    |
| colour | Compounds     | the colour of its compounds |

Numbers and checks (python3, data-book values): melting points Na 97.8 → 98 °C (as in `alkali-metals`), Fe 1538 °C, Cu 1085 °C, Co 1495 °C; densities Na 0.97, Fe 7.87, Cu 8.96, Co 8.90, Au 19.3 g/cm³; $7.87 \div 0.97 = 8.1$, "about 8 times as dense". Charges: $\ce{FeCl2}$: 2 × (−1) = −2, so iron is +2; $\ce{FeCl3}$: 3 × (−1) = −3, so iron is +3; $\ce{CuO}$: O is −2, so copper is +2; $\ce{Cu2O}$: 2 coppers share +2, so each is +1. Equation: $\ce{2H2O2 -> 2H2O + O2}$ (H 4 = 4; O 4 = 2 + 2). Solution colours: $\ce{CuSO4}$ blue, $\ce{FeSO4}$ pale green, $\ce{FeCl3}$ yellow-brown, $\ce{KMnO4}$ purple (from the manganese), $\ce{CoCl2}$ pink, $\ce{NaCl}$ colourless.

## Storyboard

### Step 1 · Blue or white? · problem

**Title:** Why is copper sulfate blue when salt is white?

**Scene:** Two beakers (`glass` beaker, base y 300): left (x 230) a deep blue solution with a few blue crystals on the bottom (`solid`), labelled "copper sulfate" and "neela thotha" (y 330, 360); right (x 570) a colourless solution with white crystals, labelled "sodium chloride" and "table salt". Between them a big "?" (tone `unknown`, (400, 200)).

**Body:**

Copper sulfate, sold as neela thotha, forms deep blue crystals. Dissolve them in water and the water turns blue. Table salt is white, and salt water is colourless.

Both are compounds of a metal: copper in one, sodium in the other. <b>Why is one so colourful and the other not?</b>

**Callout (concept):** Sodium is a group 1 metal. Copper belongs to a different family: the <b>transition metals</b>.

**Changes:** `+ blue copper sulfate solution` · `+ colourless salt solution` · `+ the question`

**Metrics:** el = copper, sodium · mp = ? · dens = ? · colour = blue, white

### Step 2 · The middle block · insight

**Title:** The big block in the middle

**Scene:** The beakers go. The full 18-column `periodicTable` (x 58, y 60, cell 38, cellH 36, 7 periods, symbols, group numbers) with groups 3–12 tinted (tone `blue`), and Fe, Cu, Ag and Au outlined. Under it (y 365): "transition metals: groups 3 to 12".

**Body:**

Between group 2 and group 13 sits a wide block of ten columns, groups 3 to 12. These are the <b>transition metals</b>. They include the metals you know best: iron, copper, nickel, zinc, silver and gold.

They are the everyday metals of buildings, wires, coins, pots and jewellery.

**Callout (tip):** Steel is mostly iron. Copper carries electricity in almost every wire in your home. Gold and silver are prized because they react very little: gold stays shiny for centuries, and silver only slowly tarnishes.

**Changes:** `− beakers and question` · `+ full periodic table` · `+ transition metals tinted`

**Metrics:** el = groups 3–12 · mp = ? · dens = ? · colour = ?

### Step 3 · Iron or sodium? · predict

**Title:** How does iron compare with sodium?

**Scene:** The table goes. Two element cards (as in lesson 01: a `rect` with the symbol and the relative atomic mass): sodium (x 220, y 130, tone `blue`, light) and iron (x 580, y 130, tone `blue`). Under each card three `text` lines (y 220, 260, 300): "melting point: ?", "density: ?", "hardness: ?". After the reveal the ? marks fill in: sodium 98 °C, 0.97 g/cm³, soft; iron 1538 °C, 7.87 g/cm³, hard.

**Body:**

Sodium and iron are both metals. Sodium is soft enough to cut with a knife and melts at 98 °C. What do you expect of iron?

After the reveal:

Iron melts at <b>1538 °C</b>, it is hard and strong, and at 7.87 g/cm³ it is about <b>8 times as dense</b> as sodium. A lump of iron sinks; a lump of sodium floats.

**Callout (insight):** Transition metals are typical of what most people call "metal": hard, strong, dense and with high melting points. Group 1 metals are the unusual ones.

**Changes:** `− periodic table` · `+ sodium and iron cards` · `~ (after you answer) the properties fill in`

**Metrics:** el = Na, Fe · mp = ? (after the answer: 98, 1538) · dens = ? (after: 0.97, 7.87) · colour = ?

**Interaction:** `predict`: "Compared with sodium, iron is…" Choices: (a) "harder, denser and melts at a much higher temperature" ✔ (b) "soft and light too: they are both metals" (c) "about the same in every way" (d) "softer, with a lower melting point". Hint for (b): "Being metals doesn't make them alike. Think of an iron nail: could you cut it with a knife?" Hint for (c): "Group 1 metals are unusual metals. Think of an iron pan on a flame: it doesn't melt." Hint for (d): "An iron pan sits on a gas flame without melting. Sodium would melt at 98 °C."

### Step 4 · Coloured compounds · explore

**Title:** A rainbow of compounds

**Scene:** The cards go. Six beakers in a row (`glass` beaker, w 90, h 110, base y 250) at x 100, 220, 340, 460, 580, 700: $\ce{NaCl}$ colourless, $\ce{CuSO4}$ blue, $\ce{FeSO4}$ pale green, $\ce{FeCl3}$ yellow-brown, $\ce{KMnO4}$ purple, $\ce{CoCl2}$ pink; formulas under each (y 280). Under the row (y 340, 375) the tapped beaker's name and where its colour comes from, e.g. "copper(II) sulfate: blue" / "colour from copper, a transition metal". Before any tap: "tap a beaker".

**Body:**

Here are solutions of six compounds. Tap each beaker to see what it is.

Only one is colourless: sodium chloride, from group 1. Every coloured one contains a <b>transition metal</b>: copper, iron, manganese or cobalt. Most transition metal compounds are coloured, so the colour often gives the metal away.

**Callout (tip):** The purple in potassium permanganate, used in India to wash vegetables, comes from manganese, a transition metal. Potassium compounds on their own are white.

**Changes:** `− the two cards` · `+ six coloured solutions` · `+ caption for the tapped beaker`

**Metrics:** el = ? · mp = ? · dens = ? · colour = ? (live: the tapped compound's metal and colour; NaCl: sodium, colourless)

**Interaction:** `tap`: "Tap a beaker" (mode one) on the six beakers. The caption and the metrics (el and colour) show the tapped compound.

### Step 5 · Two kinds of iron · derive

**Title:** One metal, two different ions

**Scene:** The other beakers go; $\ce{FeSO4}$ is replaced by two beakers on the left: pale green iron(II) chloride (x 110) and yellow-brown iron(III) chloride (x 250), base y 260, labelled "$\ce{FeCl2}$" and "$\ce{FeCl3}$" (y 290). Right: `panel` "Count the charges" (x 360, y 80, w 410): "each chloride ion is $\ce{Cl-}$", "$\ce{FeCl2}$: 2 × (−1) = −2, so iron is 2+", "$\ce{FeCl3}$: 3 × (−1) = −3, so iron is 3+", "iron(II) = $\ce{Fe^2+}$, iron(III) = $\ce{Fe^3+}$" (last line highlighted).

**Body:**

An <b>ion</b> is an atom that has lost or gained electrons, so it has a charge. A compound has no overall charge, so the charges of its ions must add up to zero.

Each chloride ion is −1. In $\ce{FeCl2}$ two of them make −2, so the iron must be +2. In $\ce{FeCl3}$ three make −3, so the iron is +3. Iron can form <b>two different ions</b>, and their compounds have different colours.

**Callout (insight):** Sodium only ever forms $\ce{Na+}$. Transition metals often form more than one ion, so names carry a Roman numeral for the charge: copper(I) oxide, $\ce{Cu2O}$, is red; copper(II) oxide, $\ce{CuO}$, is black.

**Changes:** `− the other beakers` · `+ iron(II) and iron(III) chloride` · `+ charge count`

**Metrics:** el = iron · mp = 1538 · dens = 7.87 · colour = pale green, yellow-brown

### Step 6 · Speeding things up · insight

**Title:** Transition metals as catalysts

**Scene:** The beakers and panel go. Two test tubes of hydrogen peroxide (`glass` tube, base y 300) at x 200 and 400: the left with only a few bubbles, labelled "on its own" (y 330); the right with a little black powder at the bottom (`solid`) and lots of bubbles, labelled "with manganese(IV) oxide" (y 330). Right: `text` $\ce{2H2O2 -> 2H2O + O2}$ (x 620, y 150, size 20) and "powder left at the end:" / "all of it" (x 620, y 210, 240).

**Body:**

Hydrogen peroxide slowly breaks down into water and oxygen. Add a pinch of black <b>manganese(IV) oxide</b> and it fizzes with oxygen at once. At the end, filter and dry the powder: it is <b>all still there</b>.

A substance that speeds up a reaction without being used up is a <b>catalyst</b>. Transition metals and their compounds are some of the best catalysts. With goggles and dilute hydrogen peroxide, this is a safe class experiment.

**Callout (tip):** Iron is the catalyst for making ammonia for fertilisers. Nickel helps turn vegetable oil into solid vanaspati. Platinum in a car's exhaust turns poisonous gases into safer ones.

**Changes:** `− iron beakers and panel` · `+ two tubes of hydrogen peroxide` · `+ equation`

**Metrics:** el = manganese · mp = ? · dens = ? · colour = black oxide

### Step 7 · Spot one · technique

**Title:** How to spot a transition metal

**Scene:** The tubes go. Left: a `table` (x 30, y 60, columns 140, 190, 200, row height 40): "Property | Sodium (group 1) | Iron (transition)"; "melting point | 98 °C | 1538 °C"; "density | 0.97 g/cm³ | 7.87 g/cm³"; "hardness | soft | hard, strong"; "with water | fizzes fast | rusts slowly"; "compounds | white | often coloured"; "ions | $\ce{Na+}$ only | $\ce{Fe^2+}$, $\ce{Fe^3+}$"; "catalyst | no | yes". Right: `panel` "Metal X" (x 580, y 60, w 195): "melts at 1495 °C", "8.90 g/cm³", "pink, blue compounds", "→ transition metal" (last line highlighted).

**Body:**

The table sums up the differences. High melting point, high density, coloured compounds, more than one ion and use as a catalyst all point to a <b>transition metal</b>.

Metal X melts at 1495 °C, has a density of 8.90 g/cm³ and makes pink and blue compounds. Every clue says transition metal. It is <b>cobalt</b>.

**Callout (warn):** Not every compound of a transition metal is coloured. Zinc, at the right edge of the block, makes white compounds, like the zinc oxide in calamine lotion and sunscreen.

**Changes:** `− the two tubes` · `+ comparison table` · `+ mystery metal X`

**Metrics:** el = cobalt · mp = 1495 · dens = 8.90 · colour = pink, blue

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table and panel go. Left: a small full `periodicTable` (x 30, y 90, cell 20, blank cells) with groups 3–12 tinted (tone `blue`); under it `text` "groups 3–12: transition metals" (y 270). Right: `panel` "Rules" (x 410, y 70, w 365): "Middle block: groups 3 to 12", "Hard, dense, high melting points", "Coloured compounds", "Often more than one ion", "Good catalysts".

**Body:**

<ul class="takeaways"><li>The <b>transition metals</b> are the middle block of the periodic table, groups 3 to 12: iron, copper, nickel, silver, gold and more.</li><li>Compared with group 1 metals they are hard, strong, dense and have high melting points (iron: 1538 °C, 7.87 g/cm³).</li><li>Most of their compounds are <b>coloured</b>: copper sulfate blue, iron(II) pale green, iron(III) yellow-brown.</li><li>They often form <b>more than one ion</b>: $\ce{Fe^2+}$ in $\ce{FeCl2}$, $\ce{Fe^3+}$ in $\ce{FeCl3}$. The charges in a compound add up to zero.</li><li>They and their compounds are good <b>catalysts</b>: they speed up reactions without being used up.</li></ul>

**Callout (next):** Next: put the whole table together and find the trends in atom size and reactivity across it.

**Changes:** `− comparison table and metal X` · `+ transition block on the table` · `+ recap card`

**Metrics:** el = groups 3–12 · mp = high · dens = high · colour = mostly coloured

## Recap

- Transition metals fill groups 3 to 12, the middle block of the periodic table.
- They are hard, strong and dense, with high melting points (unlike group 1 metals).
- Most of their compounds are coloured.
- They often form more than one ion, shown by a Roman numeral: iron(II) is $\ce{Fe^2+}$, iron(III) is $\ce{Fe^3+}$.
- They and their compounds are useful catalysts.

## Practice

1. Where in the periodic table are the transition metals? — **Answer:** In the middle block, groups 3 to 12 — _Why:_ they sit between group 2 and group 13.
2. A solution is bright blue. Is the metal in it more likely to be potassium or copper? — **Answer:** Copper — _Why:_ transition metal compounds are usually coloured; group 1 compounds are white or colourless.
3. What is the charge on the copper ion in copper(II) oxide, $\ce{CuO}$? Show how you know. — **Answer:** 2+ — _Why:_ the oxide ion is $\ce{O^2-}$; the charges add to zero, so copper is +2, which is what the (II) says.
4. Manganese(IV) oxide speeds up the breakdown of hydrogen peroxide and is all still there afterwards. What is it, and write the balanced equation. — **Answer:** A catalyst; $\ce{2H2O2 -> 2H2O + O2}$ — _Why:_ it speeds the reaction without being used up; H 4 = 4, O 4 = 2 + 2.
5. Metal Y melts at 1455 °C, has a density of 8.91 g/cm³ and forms green compounds. Metal Z melts at 63 °C, has a density of 0.86 g/cm³ and forms white compounds. Which is a transition metal? — **Answer:** Y (it is nickel) — _Why:_ high melting point, high density and coloured compounds; Z (potassium) has all the group 1 features.

## Visuals needed

- `glass`: beakers with coloured `liquid` (blue, pale green, yellow-brown, purple, pink, colourless) and `solid` crystals; test tubes with `bubbles` and a black `solid`.
- `periodicTable`: full 18-column layout with groups 3–12 tinted `blue`, Fe, Cu, Ag, Au outlined.
- Element cards built from math-2d (`rect` + `text` with the kit's relative atomic mass), as in lesson 01.
- `table`: properties and the sodium/iron comparison. `panel`: charge count, metal X, recap.
- `tap` on the six beakers.

## Next up

`periodic-trends`: with every family met, look across the whole table at how atom size and reactivity change along periods and down groups.
