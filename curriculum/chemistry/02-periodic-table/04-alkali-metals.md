---
id: alkali-metals
module: 02-periodic-table
title: 'Group 1: metals that explode in water'
summary: Sodium is a metal you can cut with a butter knife, it floats on water, and it is kept under oil. Find out why group 1 metals are so wild, and why they get wilder down the group.
level: beginner
minutes: 9
requires: [groups-and-periods, ions]
curricula: [CBSE 10, ICSE 9, TN 10, IGCSE]
---

# Group 1: metals that explode in water

## Why this matters

In a school lab, sodium is kept in a jar of oil. Cut a piece and it is soft as cold butter, with a shiny face that goes dull in seconds. Drop a tiny piece in water and it fizzes, melts into a ball and races around the surface. The group 1 metals (lithium, sodium, potassium and the rest) are the most reactive metals there are, and the periodic table tells you which is the most dangerous before you try.

## Goals

1. Describe the properties of group 1 metals: soft, low density, low melting point (ticks at step 2)
2. Describe how lithium, sodium and potassium react with water (ticks at step 4)
3. Write and balance the equation for an alkali metal reacting with water (ticks at step 5)
4. Explain why reactivity increases down group 1 using the outer electron (ticks at step 6)
5. Use the trend to predict rubidium and caesium (ticks at step 7)

## Misconceptions this lesson fixes

- **The lightest, smallest atom is the most reactive** → lithium is the gentlest; potassium, lower down, is the most violent of the three (steps 3 and 6).
- **Elements in one group react the same in every way** → they make the same products, but faster and more fiercely down the group (step 4).
- **The gas given off is oxygen from the water** → it is hydrogen; the oxygen stays in the sodium hydroxide (step 5).
- **The sodium in salt is the same as sodium metal** → salt contains sodium ions, $\ce{Na+}$, which have already lost their outer electron and cannot react with water (step 6).

## Metrics (HUD)

| key   | label         | meaning                            |
| ----- | ------------- | ---------------------------------- |
| el    | Element       | the group 1 metal being looked at  |
| mp    | Melting point | in °C                              |
| dens  | Density       | in g/cm³ (water is 1.00)           |
| react | With water    | what you see when it touches water |

Numbers and checks (python3, data-book values rounded): melting points Li 180.5 → 181 °C, Na 97.8 → 98 °C, K 63.5 → 63 °C (usually quoted 63), Rb 39.3 → 39 °C, Cs 28.4 → 28 °C; densities Li 0.534 → 0.53, Na 0.968 → 0.97, K 0.862 → 0.86, Rb 1.53, Cs 1.93 g/cm³ (Li, Na, K < 1.00, so they float). Shells (kit `shellsOf`): Li 2, 1; Na 2, 8, 1; K 2, 8, 8, 1. Equations: $\ce{2Na + 2H2O -> 2NaOH + H2}$ (Na 2 = 2; H 4 = 2 + 2; O 2 = 2); $\ce{4Na + O2 -> 2Na2O}$ (Na 4 = 4; O 2 = 2); $\ce{Na -> Na+ + e-}$ (charge 0 = +1 − 1); $\ce{2K + 2H2O -> 2KOH + H2}$; $\ce{2Li + 2H2O -> 2LiOH + H2}$. Practice: $\ce{2Rb + 2H2O -> 2RbOH + H2}$ (Rb 2, H 4, O 2 each side).

## Storyboard

### Step 1 · Kept in oil · problem

**Title:** Why is this metal kept under oil?

**Scene:** Left: a wide `glass` beaker (x 220, base y 340, w 170, h 190, fill 0.7, pale yellow oil, tone `given`) with four grey lumps (`rect`s, tone `muted`) lying on the bottom; labels under it "sodium" and "stored under oil" (y 375, 400). Right column (x 590): `text` "cuts like cold butter" (y 120), "floats on water" (y 160), "kept away from air and water" (y 200), and a big "?" (tone `unknown`, y 290).

**Body:**

In a school lab, <b>sodium</b> is kept in a jar of oil. It is a metal, but you can cut it with a knife, and it is light enough to float on water.

Iron and copper sit happily in the open air. <b>Why must sodium be kept away from air and water?</b>

**Callout (concept):** Sodium is in group 1 of the periodic table, with lithium, potassium, rubidium, caesium and francium. Together they are called the <b>alkali metals</b>.

**Changes:** `+ jar of oil with sodium` · `+ three facts and a question`

**Metrics:** el = sodium · mp = ? · dens = ? · react = ?

### Step 2 · Soft and light · insight

**Title:** Soft, light and quick to melt

**Scene:** The jar and facts go. A `table` (x 60, y 80, columns 160, 190, 220): "Metal | Density, g/cm³ | Melting point, °C"; "lithium | 0.53 | 181"; "sodium | 0.97 | 98"; "potassium | 0.86 | 63"; "water | 1.00 | 0". Right: a freshly cut lump (`rect` 110 × 60 at (580, 130), tone `muted`) with a shiny cut face (`rect`, tone `blue`, light) labelled "fresh cut: shiny" (y 225), and a second lump all dull grey (at (580, 270)) labelled "a minute later: dull" (y 365).

**Body:**

Group 1 metals are unlike everyday metals. They are <b>soft</b> enough to cut with a knife, so light that they float on water, and they melt at low temperatures: potassium melts at 63 °C, cooler than a cup of tea.

A freshly cut face shines like silver, then turns dull within a minute. The metal is reacting with oxygen in the air. That is why it is stored under oil.

**Callout (tip):** The dull coat is an oxide: $\ce{4Na + O2 -> 2Na2O}$. Under oil, no air or water can reach the metal.

**Changes:** `− jar and facts` · `+ table of properties` · `+ freshly cut and tarnished lumps`

**Metrics:** el = Li, Na, K · mp = 181, 98, 63 · dens = 0.53, 0.97, 0.86 · react = ?

### Step 3 · Which is wildest? · predict

**Title:** Which reacts most violently with water?

**Scene:** The table and lumps go. The main-group `periodicTable` (x 200, y 70, cell 50, 4 periods, symbols, group numbers) with Li, Na and K highlighted (tone `blue`). Under the table: `text` "same group, same one outer electron" (y 300) and "most violent: ?" (tone `unknown`, y 345).

**Body:**

Lithium, sodium and potassium are all in group 1, so they all react with water. But one reacts far more violently than the other two. Which?

After the reveal:

<b>Potassium.</b> The reaction gets more violent as you go <b>down</b> the group. Lithium is the gentlest of the three. Watch them in the next step.

**Callout (insight):** Members of a family react in the same way, but not at the same speed. The trend down the group is part of the pattern.

**Changes:** `− table and lumps` · `+ periodic table with group 1 marked` · `~ (after you answer) potassium highlighted`

**Metrics:** el = Li, Na, K · mp = 181, 98, 63 · dens = 0.53, 0.97, 0.86 · react = ? (after the answer: K most violent)

**Interaction:** `predict`: "Which reacts most violently with water?" Choices: (a) "lithium" (b) "sodium" (c) "potassium" ✔ (d) "all the same: they are in the same group". Hint for (a): "Lithium is the lightest, but light doesn't mean reactive. It is actually the gentlest of the three." Hint for (b): "Sodium is fierce, but one of the others is fiercer still. Think about where it sits in the group." Hint for (d): "Same group means the same kind of reaction, but not the same speed. It changes steadily down the group."

### Step 4 · Into the water · explore

**Title:** Drop a tiny piece into water

**Scene:** The table goes. A wide trough of water (`glass` beaker, x 400, base y 330, w 300, h 150, fill 0.7, green indicator `phColor(7)`) with bubbles. The chosen metal sits on the surface (y 233): lithium a small grey `rect` with 3 bubbles; sodium a grey ball (`counter`, r 9) with two short motion lines behind it and 7 bubbles; potassium a ball with a lilac flame (`polygon`, tone `unknown`) above it and 12 bubbles. Under the trough (y 380): what you see, e.g. "sodium: melts into a ball, whizzes around".

**Body:**

A teacher drops a piece the size of a grain of rice into water. Switch between the three metals.

<b>Lithium</b> floats and fizzes steadily. <b>Sodium</b> melts into a silvery ball and whizzes across the surface. <b>Potassium</b> whizzes too, and the gas it makes catches fire with a lilac flame. All three give off a gas and leave the water changed.

**Callout (warn):** This is a demonstration for a teacher only: a rice-grain-sized piece, a safety screen, goggles and a big trough of water. Rubidium and caesium react so violently that schools never use them.

**Changes:** `− periodic table` · `+ trough of water` · `+ metal toggle`

**Metrics:** el = sodium · mp = 98 · dens = 0.97 · react = melts, whizzes (live: lithium 181 / 0.53 / fizzes steadily; sodium 98 / 0.97 / melts, whizzes; potassium 63 / 0.86 / lilac flame)

**Interaction:** `toggle`: metal "lithium" / "sodium" / "potassium" (start "sodium"). The metal, its bubbles, the flame and the caption change; the metrics follow.

### Step 5 · The equation · derive

**Title:** What the water turns into

**Scene:** The trough slides left (x 200, w 260) with sodium on it; the water turns purple (`phColor(13)`), labelled "indicator turns purple: an alkali" (y 380). Right: `panel` "Count the atoms" (x 380, y 70, w 390): "$\ce{2Na + 2H2O -> 2NaOH + H2}$", "Na: 2 on the left, 2 on the right", "H: 4 on the left, 2 + 2 on the right", "O: 2 on the left, 2 on the right" (the equation line highlighted).

**Body:**

The gas is <b>hydrogen</b>: collected in a test tube, it burns with a squeaky pop. What is left in the water is <b>sodium hydroxide</b>, which turns universal indicator purple. It is an <b>alkali</b>, which is how the alkali metals got their name.

sodium + water → sodium hydroxide + hydrogen. Two sodium atoms and two water molecules make two NaOH and one $\ce{H2}$: every atom is counted on both sides.

**Callout (warn):** The gas is hydrogen, not oxygen. The oxygen from the water stays behind, in the sodium hydroxide.

**Changes:** `~ trough moves left` · `~ water turns purple` · `+ balanced equation and atom count`

**Metrics:** el = sodium · mp = 98 · dens = 0.97 · react = makes NaOH + H₂

### Step 6 · Why down is wilder · derive

**Title:** Why potassium is wilder than lithium

**Scene:** The trough and panel go. Three atoms (y 180, r0 26, gap 18): lithium 2, 1 (x 140), sodium 2, 8, 1 (x 400), potassium 2, 8, 8, 1 (x 660), the outer electron of each drawn as a cross (tone `accent`), labelled "lithium: 2, 1" etc. Under them an arrow (`segment`, x 140 → 660, y 330) labelled "outer electron further out: easier to lose". Bottom: `text` $\ce{Na -> Na+ + e-}$ (size 22, y 395).

**Body:**

When an alkali metal reacts, each atom <b>gives away its one outer electron</b> and becomes an ion with a + charge: $\ce{Na -> Na+ + e-}$.

Going down the group, each atom has one more shell. The outer electron is further from the nucleus, and the inner shells shield it, so the nucleus holds it more weakly. It is <b>easier to lose</b>, so the metal reacts faster.

**Callout (insight):** The sodium in table salt and the potassium in a banana are ions, $\ce{Na+}$ and $\ce{K+}$. They have already given away their outer electron, so they are safe to eat.

**Changes:** `− trough and panel` · `+ three atoms with the outer electron marked` · `+ trend arrow and ion equation`

**Metrics:** el = Li, Na, K · mp = 181, 98, 63 · dens = 0.53, 0.97, 0.86 · react = faster down the group

### Step 7 · The rest of the group · technique

**Title:** Use the trend to predict

**Scene:** The atoms go. Left: a bar `chart` (x 90, y 80, w 380, h 260) of melting points: Li 181, Na 98, K 63, Rb 39, Cs 28 (values shown, ticks every 50, y label "melting point, °C"), Rb and Cs bars tone `accent`. Right: `panel` "Further down" (x 520, y 80, w 260): "melting point falls", "Rb, Cs: explode in water", "Fr: radioactive, very rare".

**Body:**

Down the group the melting point falls: 181 °C for lithium, 98 °C for sodium, 63 °C for potassium. Following the pattern, rubidium melts at 39 °C and <b>caesium at 28 °C</b>, so it would melt on a warm day.

The reaction with water gets wilder too. Rubidium and caesium react explosively. Francium, at the bottom, is radioactive and so rare that almost none exists at any time.

**Callout (tip):** A trend lets you predict an element you have never seen, as Mendeleev did. Density mostly rises down the group, but potassium (0.86) is a little lighter than sodium (0.97): trends are a guide, not a law.

**Changes:** `− the three atoms` · `+ melting-point chart` · `+ notes on Rb, Cs, Fr`

**Metrics:** el = Li to Cs · mp = 181 → 28 · dens = 0.53 → 1.93 · react = wilder down the group

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The chart and notes go. Left: the main-group `periodicTable` (x 60, y 90, cell 30, 7 periods, symbols) with group 1 (Li to Fr) tinted (tone `blue`); under it `text` "group 1: the alkali metals" (y 330). Right: `panel` "Rules" (x 380, y 70, w 395): "Soft, light, low melting points", "One outer electron, lost easily", "Metal + water → hydroxide + hydrogen", "Hydroxide solution is an alkali", "More reactive down the group".

**Body:**

<ul class="takeaways"><li>Group 1 metals are the <b>alkali metals</b>: soft, low density (Li, Na, K float on water) and low melting points.</li><li>They tarnish in air and are stored under oil.</li><li>With water they make a <b>hydroxide</b> and <b>hydrogen</b>: $\ce{2Na + 2H2O -> 2NaOH + H2}$. The hydroxide solution is an alkali.</li><li>Each atom loses its one outer electron to form a + ion: $\ce{Na -> Na+ + e-}$.</li><li>Down the group the outer electron is further out and easier to lose, so reactivity <b>increases</b>: lithium fizzes, potassium bursts into flame.</li><li>Melting point decreases down the group: caesium melts at 28 °C.</li></ul>

**Callout (next):** Next: group 17, the halogens, which do the opposite: they grab one electron.

**Changes:** `− chart and notes` · `+ group 1 on the table` · `+ recap card`

**Metrics:** el = group 1 · mp = 181 → 28 · dens = 0.53 → 1.93 · react = wilder down the group

## Recap

- Alkali metals (group 1): soft, low density, low melting points; stored under oil because they react with air and water.
- Metal + water → metal hydroxide + hydrogen: $\ce{2Na + 2H2O -> 2NaOH + H2}$; the solution is alkaline.
- One outer electron, lost to form a 1+ ion: $\ce{Na -> Na+ + e-}$.
- Reactivity increases down the group (outer electron further out, more shielded).
- Melting point decreases down the group (Li 181 °C → Cs 28 °C).

## Practice

1. Why is potassium stored under oil? — **Answer:** To keep air and water away from it — _Why:_ it reacts quickly with oxygen and very fiercely with water.
2. Name the two products when lithium reacts with water, and write the balanced equation. — **Answer:** Lithium hydroxide and hydrogen; $\ce{2Li + 2H2O -> 2LiOH + H2}$ — _Why:_ Li 2 = 2, H 4 = 2 + 2, O 2 = 2.
3. Sodium floats on water. Use its density (0.97 g/cm³) to explain why. — **Answer:** It is less dense than water (1.00 g/cm³) — _Why:_ anything with a smaller density than water floats on it.
4. Which loses its outer electron more easily, sodium or potassium? Explain using shells. — **Answer:** Potassium — _Why:_ it has four shells (2, 8, 8, 1) against sodium's three, so its outer electron is further from the nucleus and more shielded, and held more weakly.
5. Rubidium is below potassium. Write the balanced equation for rubidium and water, and predict how the reaction compares with potassium's. — **Answer:** $\ce{2Rb + 2H2O -> 2RbOH + H2}$; more violent (explosive) — _Why:_ same pattern as sodium (Rb 2, H 4, O 2 each side); reactivity increases down the group.

## Visuals needed

- `glass`: oil jar (beaker with pale yellow liquid), trough of water with `bubbles` and a liquid colour from `phColor` (green, then purple).
- Metal pieces (built from math-2d): grey `rect` lumps, a `counter` ball, short `segment` motion lines, a lilac `polygon` flame.
- `table`: densities and melting points. `chart`: melting points down the group.
- `atom`: Li, Na, K with the outer electron as a cross (`crosses: 1`).
- `periodicTable`: main-group layout with group 1 highlighted or tinted. `panel`: atom count, notes, recap.

## Next up

`halogens`: group 17 atoms are one electron short of a full shell, so instead of losing an electron they grab one, and get less reactive down the group.
