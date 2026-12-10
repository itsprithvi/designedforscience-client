---
id: halogens
module: 02-periodic-table
title: 'Group 17: the halogens'
summary: A green gas, a red-brown liquid and a black solid all belong to one family. Find out what they share, and why the smallest one is the fiercest.
level: beginner
minutes: 9
requires: [groups-and-periods, ions]
curricula: [CBSE 10, ICSE 9, TN 10, IGCSE]
---

# Group 17: the halogens

## Why this matters

Chlorine is a yellow-green gas, bromine a red-brown liquid and iodine a grey-black solid. They look nothing alike, yet they sit in one column of the periodic table and behave as one family. Chlorine keeps drinking water and swimming pools free of germs, iodine goes into iodised salt, and fluoride protects your teeth. One missing electron explains all of them.

## Goals

1. Describe the halogens: two-atom molecules, darker and higher boiling down the group (ticks at step 2)
2. Predict which halogen is the most reactive (ticks at step 3)
3. Use displacement reactions to put the halogens in order of reactivity (ticks at step 4)
4. Write and balance the equation for a displacement reaction (ticks at step 5)
5. Explain why reactivity decreases down group 17 using the outer shell (ticks at step 6)

## Misconceptions this lesson fixes

- **Reactivity always increases down a group** → in group 1 it does, but in group 17 the top element, fluorine, is the most reactive (steps 3 and 6).
- **Elements in one group look alike** → the halogens are a gas, a liquid and a solid at room temperature; they share how they react, not how they look (steps 1 and 2).
- **Any halogen can swap with any other** → a halogen only pushes out a halogen below it in the group; bromine cannot push chlorine out of potassium chloride (step 4).
- **The chloride in salt is the same as poisonous chlorine gas** → chloride ions, $\ce{Cl-}$, have already gained their extra electron and are safe to eat (step 6).

## Metrics (HUD)

| key   | label      | meaning                                   |
| ----- | ---------- | ----------------------------------------- |
| el    | Element    | the halogen being looked at               |
| state | At 20 °C   | solid, liquid or gas at room temperature  |
| bp    | Boils at   | boiling point in °C                       |
| react | Reactivity | where it comes in the order of reactivity |

Numbers and checks (python3, data-book values rounded to whole degrees): boiling points $\ce{F2}$ −188.1 → −188 °C, $\ce{Cl2}$ −34.0 → −34 °C, $\ce{Br2}$ 58.8 → 59 °C, $\ce{I2}$ 184.3 → 184 °C; melting points Br −7.2 °C and I 113.7 °C, so at 20 °C bromine is a liquid (−7 < 20 < 59) and iodine a solid (114 > 20). Shells (kit `shellsOf`): F 2, 7; Cl 2, 8, 7. Equations: $\ce{Cl2 + 2KBr -> 2KCl + Br2}$ (Cl 2 = 2; K 2 = 2; Br 2 = 2); $\ce{Cl2 + 2KI -> 2KCl + I2}$ (Cl 2, K 2, I 2 each side); $\ce{Br2 + 2KI -> 2KBr + I2}$ (Br 2, K 2, I 2); $\ce{Cl2 + 2e- -> 2Cl-}$ (Cl 2 = 2; charge −2 = −2); $\ce{2Na + Cl2 -> 2NaCl}$ (Na 2, Cl 2). Displacement grid: chlorine displaces Br and I (2 reactions), bromine displaces I (1), iodine none (0).

## Storyboard

### Step 1 · One odd family · problem

**Title:** Can a gas, a liquid and a solid be one family?

**Scene:** Three sealed gas jars (`glass` jar, base y 320): left (x 200) full of a pale yellow-green gas; middle (x 400) with a red-brown liquid at the bottom (fill 0.22) and a faint orange vapour above it (`rect`, tone `given`, light); right (x 600) with grey-black crystals on the bottom (`solid` 0.14). Under them (y 355) "chlorine", "bromine", "iodine" and under those (y 385) "gas", "liquid", "solid". Above: `text` "all three: group 17" (y 70) and a big "?" (tone `unknown`, y 125).

**Body:**

Chlorine is a yellow-green gas. Bromine is a red-brown liquid that gives off an orange vapour. Iodine is a grey-black solid. They could hardly look more different.

Yet all three sit in <b>group 17</b> of the periodic table. <b>What makes them one family?</b>

**Callout (concept):** Group 17 holds fluorine, chlorine, bromine, iodine and astatine. Together they are called the <b>halogens</b>, from Greek words meaning "salt makers".

**Changes:** `+ three gas jars: chlorine, bromine, iodine` · `+ the question`

**Metrics:** el = Cl, Br, I · state = gas, liquid, solid · bp = ? · react = ?

### Step 2 · Darker going down · insight

**Title:** Two atoms, darker and darker

**Scene:** The jars and question go. Left: a `table` (x 30, y 70, columns 110, 90, 90, 130, 110, row height 44): "Halogen | Formula | At 20 °C | Colour | Boils at"; "fluorine | $\ce{F2}$ | gas | pale yellow | −188 °C"; "chlorine | $\ce{Cl2}$ | gas | yellow-green | −34 °C"; "bromine | $\ce{Br2}$ | liquid | red-brown | 59 °C"; "iodine | $\ce{I2}$ | solid | grey-black | 184 °C". Right: a chlorine molecule (`molecule` preset chlorine, ball mode, at (670, 150)) labelled "two atoms joined". Under the table (y 330): "down the group: darker colour, higher boiling point".

**Body:**

Every halogen is made of <b>molecules of two atoms</b> joined together: $\ce{F2}$, $\ce{Cl2}$, $\ce{Br2}$, $\ce{I2}$. That is why chemists write chlorine as $\ce{Cl2}$, not Cl.

Going down the group, the colour gets <b>darker</b> and the boiling point rises, from −188 °C for fluorine to 184 °C for iodine. So the top two are gases, bromine is a liquid and iodine is a solid.

**Callout (tip):** You meet halogens every day. Chlorine kills germs in drinking water and swimming pools, fluoride in toothpaste protects teeth, and iodised salt has a little iodine added to keep your thyroid healthy.

**Changes:** `− jars and question` · `+ table of halogen properties` · `+ chlorine molecule`

**Metrics:** el = F, Cl, Br, I · state = gas → solid · bp = −188 → 184 · react = ?

### Step 3 · Which is fiercest? · predict

**Title:** Which halogen is the most reactive?

**Scene:** The table and molecule go. The main-group `periodicTable` (x 216, y 70, cell 46, 5 periods, symbols, group and period numbers) with F, Cl, Br and I tinted (tone `accent`). Under it: `text` "group 17: seven outer electrons" (y 335) and "most reactive: ?" (tone `unknown`, y 380).

**Body:**

In group 1, the metals get more reactive as you go down: potassium is wilder than lithium. The halogens are reactive too. Which one reacts most fiercely?

After the reveal:

<b>Fluorine</b>, at the top. In group 17 the trend runs the other way: reactivity <b>decreases</b> down the group. Fluorine reacts with almost everything, even glass. Iodine is the gentlest of the four.

**Callout (insight):** A trend down a group depends on what the atoms do when they react. Group 1 atoms lose an electron; halogen atoms gain one. You will see why that flips the trend in step 6.

**Changes:** `− table and molecule` · `+ periodic table with group 17 marked` · `~ (after you answer) fluorine highlighted`

**Metrics:** el = F, Cl, Br, I · state = gas → solid · bp = −188 → 184 · react = ? (after the answer: F most reactive)

**Interaction:** `predict`: "Which halogen is the most reactive?" Choices: (a) "fluorine" ✔ (b) "chlorine" (c) "iodine" (d) "all the same: they are in the same group". Hint for (b): "Chlorine is very reactive, but one halogen is fiercer still. Look at the very top of the group." Hint for (c): "In group 1 the bottom element is the most reactive, but halogens react by gaining an electron, and that trend runs the other way." Hint for (d): "Same group means the same kind of reaction, but not the same speed. It changes steadily down the group."

### Step 4 · Who pushes whom? · explore

**Title:** Test the order with a swap

**Scene:** The table goes. Three test tubes (`glass` tube, base y 290) at x 200, 400 and 600, each holding a colourless salt solution; under them (y 320) "$\ce{KCl}$", "$\ce{KBr}$", "$\ce{KI}$" and under those (y 355) the result. Above (y 70): "add a few drops of: chlorine water" (changes with the toggle). Chlorine water: KCl stays pale ("no reaction"), KBr turns orange ("bromine set free"), KI turns brown ("iodine set free"). Bromine water: KCl and KBr stay yellow-orange ("no reaction"), KI turns brown ("iodine set free"). Iodine solution: all three stay pale brown ("no reaction").

**Body:**

A teacher adds a few drops of a halogen dissolved in water to three salt solutions: potassium chloride, bromide and iodide. Switch between the three halogens.

When a colour change shows a new halogen has appeared, the added halogen has <b>pushed it out</b> of its compound. Chlorine pushes out bromine and iodine. Bromine pushes out only iodine. Iodine pushes out nothing.

**Callout (warn):** Chlorine and bromine are poisonous to breathe. A teacher uses only weak solutions in water, a few drops at a time, with goggles and a fume cupboard. Fluorine is far too dangerous for any school.

**Changes:** `− periodic table` · `+ three test tubes of salt solution` · `+ halogen toggle`

**Metrics:** el = chlorine · state = gas · bp = −34 · react = pushes out Br, I (live: chlorine gas / −34 / pushes out Br, I; bromine liquid / 59 / pushes out I; iodine solid / 184 / pushes out none)

**Interaction:** `toggle`: add "chlorine water" / "bromine water" / "iodine solution" (start "chlorine water"). The tube colours, the result lines and the metrics change.

### Step 5 · The swap equation · derive

**Title:** Writing the swap

**Scene:** The potassium bromide tube slides left (x 140), still orange, labelled "$\ce{KBr}$" and "bromine set free"; the other tubes and the heading go. Right: `panel` "Count the atoms" (x 300, y 80, w 470): "$\ce{Cl2 + 2KBr -> 2KCl + Br2}$", "Cl: 2 on the left, 2 on the right", "K: 2 on the left, 2 on the right", "Br: 2 on the left, 2 on the right" (equation line highlighted). Under the panel (y 330): "the more reactive halogen takes the other’s place".

**Body:**

chlorine + potassium bromide → potassium chloride + bromine. The chlorine takes bromine's place next to the potassium, and the bromine is left free, coloured orange. This is called a <b>displacement reaction</b>.

One $\ce{Cl2}$ molecule meets two KBr. It makes two KCl and one $\ce{Br2}$. Count each kind of atom: the same on both sides.

**Callout (tip):** A more reactive halogen always displaces a less reactive one from its compound, never the other way round. So the swaps put the halogens in order: chlorine, then bromine, then iodine.

**Changes:** `− KCl and KI tubes` · `~ KBr tube moves left` · `+ balanced equation and atom count`

**Metrics:** el = chlorine · state = gas · bp = −34 · react = Cl > Br > I

### Step 6 · Why up is fiercer · derive

**Title:** Why fluorine is fiercer than chlorine

**Scene:** The tube and panel go. Two atoms (y 190, r0 26, gap 18): fluorine 2, 7 (x 230) and chlorine 2, 8, 7 (x 540), outer shell outlined (tone `accent`), labelled "fluorine: 2, 7" and "chlorine: 2, 8, 7". Beside each, a free electron (`counter`, r 7, tone `accent`) with an arrow (`segment`) heading into the outer shell. Under them an arrow (`segment`, x 230 → 540, y 330) labelled "outer shell further out: weaker pull on a new electron". Bottom: `text` $\ce{Cl2 + 2e- -> 2Cl-}$ (size 22, y 395).

**Body:**

A halogen atom has <b>seven</b> outer electrons, one short of a full shell of eight. When it reacts, each atom <b>gains one electron</b> and becomes an ion with a − charge: $\ce{Cl2 + 2e- -> 2Cl-}$.

The new electron is pulled in by the positive nucleus. In fluorine the outer shell is close to the nucleus, so the pull is strong. Down the group, each atom has one more shell, the outer shell is further out and shielded by inner shells, so the pull is weaker and the atom reacts <b>more slowly</b>.

**Callout (insight):** The chloride in table salt, $\ce{Cl-}$, has already gained its extra electron, so it no longer reacts like chlorine gas. That is why salt is safe to eat.

**Changes:** `− tube and panel` · `+ fluorine and chlorine atoms with an incoming electron` · `+ trend arrow and ion equation`

**Metrics:** el = F, Cl · state = gas · bp = −188, −34 · react = less reactive down the group

### Step 7 · The last halogen · technique

**Title:** Use the trends to predict astatine

**Scene:** The atoms go. Left: a bar `chart` (x 90, y 80, w 380, h 260) of boiling points, from −200 to 200 °C, ticks every 100: F −188, Cl −34, Br 59, I 184 (values written on the bars with true minus signs, y label "boiling point, °C"). Right: `panel` "Astatine, At" (x 520, y 80, w 255): "below iodine in group 17", "boils above 184 °C", "a dark solid", "least reactive halogen", "cannot displace iodine".

**Body:**

The boiling point climbs steadily down the group: −188, −34, 59, 184 °C. Astatine sits below iodine, so it should boil <b>above 184 °C</b> and be a dark solid at room temperature.

Reactivity falls down the group, so astatine should be the <b>least reactive</b> halogen. It could not push iodine out of potassium iodide. Astatine is radioactive and so rare that these predictions are hard to test.

**Callout (tip):** Every halogen reacts with metals to make salts, which is how the family got its name: $\ce{2Na + Cl2 -> 2NaCl}$. Sodium gives an electron, chlorine takes it.

**Changes:** `− the two atoms` · `+ boiling-point chart` · `+ predictions for astatine`

**Metrics:** el = F to At · state = gas → solid · bp = −188 → above 184 · react = least: astatine

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The chart and panel go. Left: the main-group `periodicTable` (x 60, y 90, cell 30, 7 periods, symbols) with group 17 (F to At) tinted (tone `accent`); under it `text` "group 17: the halogens" (y 330). Right: `panel` "Rules" (x 380, y 70, w 395): "Molecules of two atoms: $\ce{Cl2}$", "Darker, higher boiling down the group", "Seven outer electrons: gain one", "Less reactive down the group", "More reactive one displaces the other".

**Body:**

<ul class="takeaways"><li>Group 17 elements are the <b>halogens</b>: molecules of two atoms, $\ce{F2}$, $\ce{Cl2}$, $\ce{Br2}$, $\ce{I2}$.</li><li>Down the group the colour gets darker and the boiling point rises: two gases, a liquid (bromine) and a solid (iodine).</li><li>Each atom has seven outer electrons and <b>gains one</b> to form a − ion: $\ce{Cl2 + 2e- -> 2Cl-}$.</li><li>Down the group the outer shell is further out and pulls a new electron more weakly, so reactivity <b>decreases</b>: fluorine is the fiercest.</li><li>A more reactive halogen <b>displaces</b> a less reactive one: $\ce{Cl2 + 2KBr -> 2KCl + Br2}$.</li></ul>

**Callout (next):** Next: group 18, the noble gases, whose atoms already have a full outer shell.

**Changes:** `− chart and panel` · `+ group 17 on the table` · `+ recap card`

**Metrics:** el = group 17 · state = gas → solid · bp = −188 → 184 · react = less reactive down the group

## Recap

- Halogens (group 17) are made of two-atom molecules: $\ce{F2}$, $\ce{Cl2}$, $\ce{Br2}$, $\ce{I2}$.
- Down the group: darker colour, higher boiling point (−188 °C → 184 °C); bromine is a liquid and iodine a solid at room temperature.
- Seven outer electrons; each atom gains one to form a 1− ion: $\ce{Cl2 + 2e- -> 2Cl-}$.
- Reactivity decreases down the group (outer shell further out, weaker pull on a new electron).
- A more reactive halogen displaces a less reactive one from its salt: $\ce{Cl2 + 2KBr -> 2KCl + Br2}$.

## Practice

1. What does bromine look like at room temperature? — **Answer:** A red-brown liquid — _Why:_ it melts at −7 °C and boils at 59 °C, and room temperature (about 20 °C) is between the two.
2. Bromine water is added to potassium chloride solution. Does a reaction happen? — **Answer:** No — _Why:_ bromine is below chlorine in group 17, so it is less reactive and cannot displace it.
3. Write the balanced equation for chlorine reacting with potassium iodide. — **Answer:** $\ce{Cl2 + 2KI -> 2KCl + I2}$ — _Why:_ Cl 2 = 2, K 2 = 2, I 2 = 2; the solution turns brown as iodine is set free.
4. Explain why fluorine is more reactive than chlorine. — **Answer:** Fluorine's outer shell is closer to the nucleus — _Why:_ it has two shells (2, 7) against chlorine's three (2, 8, 7), so the nucleus pulls a new electron in more strongly.
5. Astatine is below iodine. Predict its state at room temperature, and whether astatine would displace iodine from potassium iodide. — **Answer:** A solid; no — _Why:_ boiling and melting points rise down the group (iodine is already a solid), and reactivity falls, so astatine is less reactive than iodine.

## Visuals needed

- `glass`: gas jars (yellow-green gas, red-brown liquid with an orange vapour `rect`, grey-black `solid`) and test tubes whose `liquid` colour changes (colourless, orange, brown).
- `table`: halogen properties. `molecule`: chlorine preset. `chart`: boiling points with negative values (`min` −200, `marks` for true minus signs).
- `atom`: F and Cl with the outer shell outlined; an incoming electron as a `counter` with a `segment` arrow.
- `periodicTable`: main-group layout with group 17 tinted (`accent`, as in lesson 01). `panel`: atom count, astatine predictions, recap.

## Next up

`noble-gases`: group 18 atoms already have a full outer shell, so they neither gain nor lose electrons, and almost never react.
