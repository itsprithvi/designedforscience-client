---
id: carbohydrates
module: 17-biomolecules-and-analysis
title: 'Carbohydrates: sugars and starch'
summary: Chew plain rice for a minute and it turns sweet. Rice, sugar and cotton are all built from one small sugar, glucose, joined in different ways.
level: advanced
minutes: 9
requires: [functional-groups, stereoisomers]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Carbohydrates: sugars and starch

## Why this matters

Chew a spoonful of plain boiled rice for a minute and it starts to taste sweet. Rice, table sugar and a cotton shirt are all carbohydrates, made only of carbon, hydrogen and oxygen, yet you can digest two of them and not the third. This lesson shows the one small molecule behind all three, glucose, and the single reaction that joins it into sugars, starch and fibres.

## Goals

1. Describe glucose as a six-carbon chain with an aldehyde group and five –OH groups (ticks at step 2)
2. Explain how the chain closes into an α or a β ring (ticks at step 3)
3. Show that joining sugars is a condensation that releases one water per link (ticks at step 5)
4. Write the formula and $M_r$ of a chain of $n$ glucose units (ticks at step 6)
5. Explain why starch and cellulose differ, and test for starch and sugars (ticks at step 8)

## Misconceptions this lesson fixes

- **Joining two molecules adds their formulas** → maltose is $\ce{C12H22O11}$, not $\ce{C12H24O12}$: a water molecule leaves (steps 4 and 5).
- **Closing the ring loses atoms** → the ring is still $\ce{C6H12O6}$; the atoms only rearrange (step 3).
- **Starch and cellulose are made of different sugars** → both are pure glucose; only the direction of the link differs (step 7).
- **All carbohydrates are sweet, and all sugars react the same way** → starch is not sweet, and table sugar gives no Benedict's colour (step 8).

## Metrics (HUD)

| key     | label         | meaning                                                   |
| ------- | ------------- | --------------------------------------------------------- |
| formula | Formula       | molecular formula of the sugar on the stage               |
| units   | Glucose units | how many sugar units are joined                           |
| water   | Water lost    | water molecules released while joining them               |
| mr      | Relative mass | relative formula mass $M_r$ (C = 12.0, H = 1.0, O = 16.0) |

Checks (python3, kit masses C 12.0, H 1.0, O 16.0): glucose $\ce{C6H12O6}$ = 72 + 12 + 96 = 180. Maltose $\ce{C12H22O11}$ = 144 + 22 + 176 = 342; $2 \times 180 = 360 = 342 + 18$. Atoms: 12 C, 24 H, 12 O on the left; 12 + 0, 22 + 2, 11 + 1 on the right. Chain of $n$ units: $\ce{C}_{6n}\ce{H}_{10n+2}\ce{O}_{5n+1}$, $M_r = 180n - 18(n-1) = 162n + 18$: n = 1 180, 2 342, 3 504 ($\ce{C18H32O16}$), 4 666, 5 828, 6 990, 7 1152, 8 1314 ($\ce{C48H82O41}$). Four chiral centres: $2^4 = 16$. In water, glucose is about 36% α and 64% β ring ("one in three", "two in three"); the open chain is well under 1%. Practice: lactose $\ce{C12H22O11}$; 324 g of starch = 2 mol of $\ce{C6H10O5}$ units (162 g/mol), giving 2 × 180 = 360 g of glucose and using 36 g of water.

## Storyboard

### Step 1 · Sweet rice · problem

**Title:** Why does rice turn sweet when you chew it?

**Scene:** Three cards (`rect` 220 × 230, x 40, 290, 540; y 60). Left: a mound of rice grains (`counter`s, style bead, muted), labels "rice" and "starch". Middle: four sugar cubes (`counter`, style cube), "table sugar" and "sucrose". Right: a shirt (`counter`, style shirt, blue), "cotton" and "cellulose". Under the cards: `text` "All three contain only C, H and O." and a big "?" (tone `unknown`).

**Body:**

Put a spoonful of plain boiled rice in your mouth and chew it for a minute without swallowing. Slowly it starts to taste <b>sweet</b>, though nobody added sugar.

Rice, table sugar and a cotton shirt are all <b>carbohydrates</b>, made of carbon, hydrogen and oxygen only. You can digest rice and sugar, but not cotton. <b>What turns rice sweet, and what makes cotton different?</b>

**Callout (concept):** "Carbohydrate" means carbon + water: many have the formula $\ce{C_{x}(H2O)_{y}}$. Glucose, $\ce{C6H12O6}$, could be written $\ce{C6(H2O)6}$, though it contains no water molecules.

**Changes:** `+ three cards: rice, sugar, cotton` · `+ question`

**Metrics:** formula = ? · units = ? · water = ? · mr = ?

### Step 2 · Meet glucose · explore

**Title:** Glucose: a chain of six carbons

**Scene:** The cards go. Left: glucose as an open chain (`molecule`, letters, centre (200, 225)): six C atoms in a column, carbon 1 at the top as H–C=O, carbons 2–5 each with an H on one side and an OH on the other (OH right, left, right, right), carbon 6 written $\ce{CH2OH}$. Small numbers 1–6 (muted) left of the carbons. Right: `panel` "Glucose, $\ce{C6H12O6}$" (x 420, y 70, w 350): "1 aldehyde group, $\ce{-CHO}$", "5 hydroxyl groups, $\ce{-OH}$", "$M_r = 6(12.0) + 12(1.0) + 6(16.0)$", "$= 180$".

**Body:**

The smallest sugars are <b>monosaccharides</b> ("one sugar"). The most important is <b>glucose</b>: a chain of 6 carbon atoms. Carbon 1 is an <b>aldehyde</b> group, and each of the other five carbons carries an <b>–OH</b> (hydroxyl) group, like an alcohol.

All those –OH groups form hydrogen bonds with water molecules. That is why sugar dissolves so well in tea.

**Callout (insight):** Carbons 2 to 5 each hold four different groups, so each is a chiral centre. Four chiral centres give $2^4 = 16$ stereoisomers of this chain. Living things make and use only one of them: D-glucose.

**Changes:** `− three cards` · `+ glucose chain, carbons numbered` · `+ glucose panel`

**Metrics:** formula = C₆H₁₂O₆ · units = 1 · water = 0 · mr = 180

### Step 3 · Chain to ring · explore

**Title:** The chain bites its own tail

**Scene:** Same molecule, same numbers. A toggle switches it between "open chain", "α ring" and "β ring": in the rings the oxygen on carbon 5 bonds to carbon 1, and the atoms slide into a hexagon of five carbons and one oxygen, with OH groups and $\ce{CH2OH}$ pointing outwards (wedge bonds up, hashed bonds down; carbon 1's OH hashed in α, wedged in β). Hydrogens on carbon fade out in the rings. Right: `panel` (x 430, y 110, w 340) describing the form: open chain "carbon 1: aldehyde, C=O" / "carbon 5: an –OH"; α ring "carbon 5's O bonds to carbon 1" / "OH on carbon 1 points down"; β ring the same with "points up".

**Body:**

Flip the switch. In water, the –OH on carbon 5 swings round and adds across the C=O of carbon 1. The chain closes into a <b>ring of five carbons and one oxygen</b>. No atoms are lost: the ring is still $\ce{C6H12O6}$.

Carbon 1 gains a new –OH. It can point below the ring (<b>α-glucose</b>) or above it (<b>β-glucose</b>). In water almost all glucose is in a ring, swapping between α and β through the open chain.

**Callout (tip):** A wedge bond points up, out of the page towards you; a hashed bond points down, away from you. In water, about one glucose ring in three is α and two in three are β.

**Changes:** `~ the chain closes into a ring (toggle)` · `~ panel describes each form`

**Metrics:** formula = C₆H₁₂O₆ · units = 1 · water = 0 · mr = 180

**Interaction:** `toggle` "Form": open chain (start) / α ring / β ring. The molecule's atoms slide between chain and ring; the bond on carbon 1 switches between hashed (α) and wedged (β); the panel text changes.

### Step 4 · Two become one · predict

**Title:** Join two glucose rings

**Scene:** The single glucose and the numbers go. Two α-glucose rings (`molecule`, letters, ring carbons unlabelled, centres (230, 215) and (570, 215)) with a "+" between them. The OH on carbon 1 of the left ring and the OH on carbon 4 of the right ring are ringed (tone `accent`). Labels under: "glucose", "glucose". After the reveal: the rings slide together; the left ring's oxygen becomes a bridge to the right ring's carbon 4; the right ring's OH leaves and a water molecule (`molecule` water, ball) appears above the rings, labelled $\ce{H2O}$. Label under: "maltose, $\ce{C12H22O11}$".

**Body:**

Monosaccharides can join. Two glucose rings link to make <b>maltose</b>, the sugar in malted drinks.

Look at the two highlighted –OH groups. What is maltose's formula?

After the reveal:

<b>$\ce{C12H22O11}$.</b> The –OH of one ring and the H from the other ring's –OH leave together as one water molecule. An oxygen bridge, the <b>glycosidic link</b>, now holds the rings together.

A reaction in which two molecules join and a small molecule such as water leaves is a <b>condensation</b> reaction.

**Callout (concept):** Maltose is a <b>disaccharide</b> ("two sugars"). Table sugar, <b>sucrose</b>, is one too: glucose joined to fructose, also $\ce{C12H22O11}$.

**Changes:** `− the single glucose` · `+ two glucose rings, two OH groups highlighted` · `~ (after you answer) the rings join and a water molecule leaves`

**Metrics:** formula = ? · units = 2 · water = ? · mr = ? (after the answer: C₁₂H₂₂O₁₁ · 2 · 1 · 342)

**Interaction:** `predict`: "Two glucose molecules, $\ce{C6H12O6}$, join to make maltose. Maltose is…" Choices: (a) $\ce{C12H24O12}$ (b) $\ce{C12H22O11}$ ✔ (c) $\ce{C6H12O6}$ (d) $\ce{C12H20O10}$. Hint for (a): "That is two glucoses added up. Watch the highlighted OH groups: a small molecule leaves when the rings join." Hint for (c): "Maltose holds both glucose units, so it has 12 carbon atoms." Hint for (d): "That removes two waters. Only one link forms, so only one water leaves."

### Step 5 · Count the atoms · derive

**Title:** One link, one water

**Scene:** The molecules go. Top: big `text` $\ce{C6H12O6 + C6H12O6 -> C12H22O11 + H2O}$ (y 70). Left: `table` (x 60, y 130, columns 90, 120, 110, 90): "Atom | 2 glucose | maltose | water"; "C | 12 | 12 | 0"; "H | 24 | 22 | 2"; "O | 12 | 11 | 1". Right: `panel` "Mass" (x 500, y 130, w 270): "left: $2 \times 180 = 360$", "right: $342 + 18 = 360$", "nothing lost". Bottom: `text` "hydrolysis: $\ce{C12H22O11 + H2O -> 2C6H12O6}$" (y 360, muted).

**Body:**

Count the atoms on each side. Two glucoses hold 12 C, 24 H and 12 O. Maltose holds 12 C, 22 H and 11 O. The missing 2 H and 1 O are exactly <b>one water molecule</b>.

Mass is kept too: $2 \times 180 = 360$ on the left and $342 + 18 = 360$ on the right. <b>Every new glycosidic link releases one $\ce{H2O}$.</b>

**Callout (insight):** Run it backwards and water splits the link: $\ce{C12H22O11 + H2O -> 2C6H12O6}$. Breaking a bond with water is <b>hydrolysis</b>. Digestion runs on it.

**Changes:** `− the two rings and the water` · `+ balanced equation` · `+ atom-count table` · `+ mass panel`

**Metrics:** formula = C₁₂H₂₂O₁₁ · units = 2 · water = 1 · mr = 342

### Step 6 · Chains of sugar · explore

**Title:** Build a polysaccharide

**Scene:** The equation and table go. A chain of $n$ glucose rings (`molecule`, letters) across the middle (y 210), joined by oxygen bridges, an OH at each free end; the chain stays centred. Above each bridge a tag $\ce{H2O}$ (tone `accent`, y 150). Top: `text` "each link releases one water". Bottom: `panel` (x 160, y 300, w 480): "$n$ = 3 units, 2 links", "formula $\ce{C18H32O16}$", "$M_r = 162 \times 3 + 18 = 504$".

**Body:**

Drag the slider to add glucose units. Each new link releases one more water, so a chain of $n$ units releases $n - 1$ waters.

Long chains are <b>polysaccharides</b> ("many sugars"). Starch has thousands of glucose units, so the extra 18 hardly matters: starch is written $\ce{(C6H10O5)_{n}}$, each unit being a glucose minus one water.

**Callout (tip):** Each unit adds $180 - 18 = 162$ to the mass, so $M_r = 162n + 18$. Check the formula: $n$ units hold $6n$ C, $10n + 2$ H and $5n + 1$ O.

**Changes:** `− equation, table and panel` · `+ a glucose chain you can lengthen` · `+ water tags` · `+ formula panel`

**Metrics:** formula = C₁₈H₃₂O₁₆ · units = 3 · water = 2 · mr = 504 (live: follow $n$)

**Interaction:** `slider` "Glucose units $n$", 1 to 8, start 3. Rings, bridges, water tags, the panel and all four metrics update ($n$ = 8: $\ce{C48H82O41}$, 7 waters, $M_r$ 1314).

### Step 7 · Starch or cotton · insight

**Title:** Same glucose, different link

**Scene:** The chain and panel go. Top: starch, 9 small glucose hexagons (`polygon`, tone `accent`) joined along a wave, as a coil seen from the side (x 90–570, y 70–190). Bottom: cellulose, three straight rows of 7 hexagons (tone `teal`, y 270, 325, 380), with short dashed blue `segment`s between the rows. Right column `text`s (x 680): "starch", "α links", "a coil"; "cellulose", "β links", "straight fibres", "- - - hydrogen bonds".

**Body:**

Starch (rice, potato, wheat) is glucose joined by <b>α links</b>. The angle of each link makes the chain curl into a <b>coil</b>, which your digestive enzymes can unwind and cut.

Cellulose (cotton, paper, plant cell walls) is glucose joined by <b>β links</b>. Each ring sits flipped relative to the next, so the chain stays <b>straight</b>. Straight chains lie side by side and grip each other with many hydrogen bonds: strong fibres.

**Callout (warn):** Starch and cellulose are not made of different sugars. Both are only glucose. The one difference is whether carbon 1's OH pointed down (α) or up (β) when each link formed. Your enzymes fit α links, so you cannot digest cotton; a cow's gut microbes can split β links.

**Changes:** `− chain and panel` · `+ starch coil` · `+ cellulose fibres with hydrogen bonds`

**Metrics:** formula = (C₆H₁₀O₅)ₙ · units = n · water = n − 1 · mr = 162n + 18

### Step 8 · Test it · technique

**Title:** Test it: iodine and Benedict's

**Scene:** The drawings go. Left: the sample's name (`text`, x 140, y 160) and what it contains (y 195, muted). Middle: two test tubes (`glass` tube, 50 × 180, bases at (360, 340) and (610, 340)), labelled "iodine" and "Benedict's, warmed", with the result under each (y 400). Iodine: blue-black for starch, orange-brown otherwise. Benedict's: brick-red solid for a reducing sugar, blue otherwise.

**Body:**

Two tests tell starch and sugars apart. <b>Iodine</b> solution turns from orange-brown to blue-black with starch: the iodine slots inside the starch coil. <b>Benedict's</b> solution, warmed in a hot water bath, turns from blue to brick-red with sugars like glucose and maltose.

Switch between the samples. Chewed rice turns Benedict's red: an enzyme in your saliva, <b>amylase</b>, hydrolyses starch into maltose. That is the sweet taste.

**Callout (tip):** Glucose and maltose react because one ring can open to an aldehyde, which Benedict's oxidises: they are <b>reducing sugars</b>. In sucrose both ring-opening ends are locked in the link, so table sugar stays blue. Wear goggles, and warm the tubes in a beaker of hot water, not in a flame.

**Changes:** `− starch and cellulose` · `+ iodine and Benedict's tubes` · `~ results change with the sample (toggle)`

**Metrics:** formula = (C₆H₁₀O₅)ₙ · units = thousands · water = n − 1 · mr = 162n + 18 (live: chewed rice and table sugar C₁₂H₂₂O₁₁ · 2 · 1 · 342)

**Interaction:** `toggle` "Sample": boiled rice (start) / rice chewed for 1 minute / table sugar. Rice: iodine blue-black, Benedict's blue. Chewed rice: iodine dark blue (some starch is left), Benedict's brick-red. Table sugar: iodine orange-brown, Benedict's blue.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The tubes go. Left: the α-glucose ring from step 3 (same `molecule` id, centre (180, 225)). Right: `panel` "Rules" (x 370, y 60, w 400): "Glucose $\ce{C6H12O6}$: aldehyde + 5 OH", "The chain closes into α or β rings", "Condensation: 1 link, 1 $\ce{H2O}$ lost", "$n$ units: $M_r = 162n + 18$", "Starch α (coil), cellulose β (fibre)".

**Body:**

<ul class="takeaways"><li><b>Glucose</b>, $\ce{C6H12O6}$, is a six-carbon chain with an aldehyde group and five –OH groups; $M_r = 180$.</li><li>In water the chain closes into a ring of five carbons and an oxygen: <b>α</b> (carbon 1's OH down) or <b>β</b> (up). No atoms are lost.</li><li>Sugars join by <b>condensation</b>: every glycosidic link releases one water. Maltose and sucrose are $\ce{C12H22O11}$.</li><li>A chain of $n$ glucose units has $M_r = 162n + 18$; starch is $\ce{(C6H10O5)_{n}}$. <b>Hydrolysis</b> adds the water back.</li><li><b>Starch</b> (α links) coils and is digestible; <b>cellulose</b> (β links) forms straight fibres held by hydrogen bonds.</li><li>Iodine turns blue-black with starch; warm Benedict's turns brick-red with reducing sugars, but not with sucrose.</li></ul>

**Callout (next):** Next: amino acids join by condensation too, into the long chains we call proteins.

**Changes:** `− tubes` · `+ α-glucose ring` · `+ recap card`

**Metrics:** formula = C₆H₁₂O₆ · units = 1 · water = 0 · mr = 180

## Recap

- Glucose $\ce{C6H12O6}$ ($M_r$ 180): aldehyde on carbon 1, –OH on the other five; four chiral centres.
- The chain closes into a six-membered ring; carbon 1's new OH is down in α, up in β.
- Condensation joins sugars, one $\ce{H2O}$ per link: $\ce{2C6H12O6 -> C12H22O11 + H2O}$.
- $n$ units: $\ce{C}_{6n}\ce{H}_{10n+2}\ce{O}_{5n+1}$, $M_r = 162n + 18$; hydrolysis reverses it.
- Starch: α links, coil, digestible. Cellulose: β links, straight hydrogen-bonded fibres.
- Iodine → blue-black with starch; Benedict's → brick-red with reducing sugars (not sucrose).

## Practice

1. Fructose is an isomer of glucose. What are its formula and $M_r$? — **Answer:** $\ce{C6H12O6}$, 180 — _Why:_ isomers have the same atoms: $6(12.0) + 12(1.0) + 6(16.0) = 180$.
2. Lactose, the sugar in milk, is glucose joined to galactose ($\ce{C6H12O6}$) by one glycosidic link. What is its formula? — **Answer:** $\ce{C12H22O11}$ — _Why:_ $\ce{C12H24O12}$ minus one $\ce{H2O}$.
3. Three glucose units join in a chain. Give the formula and $M_r$. — **Answer:** $\ce{C18H32O16}$, 504 — _Why:_ two links lose 2 $\ce{H2O}$: $\ce{C18H36O18 - 2H2O}$; $162 \times 3 + 18 = 504$.
4. You warm glucose solution and sucrose solution with Benedict's. Which turns brick-red, and why? — **Answer:** glucose — _Why:_ its ring opens to an aldehyde that reduces Benedict's; in sucrose both ring-opening ends are locked in the link.
5. 324 g of starch is fully hydrolysed. What mass of glucose forms, and how much water is used? — **Answer:** 360 g of glucose, 36 g of water — _Why:_ each unit $\ce{C6H10O5}$ is 162 g/mol, so 324 g is 2 mol of units; each takes one $\ce{H2O}$ (18 g) to become glucose (180 g): $2 \times 180 = 360$ g, $2 \times 18 = 36$ g.

## Visuals needed

- `molecule` (letters): glucose open chain ↔ ring with the same atoms (17 atoms, bonds faded in and out), wedge and hashed bonds; ring carbons unlabelled. Two rings in one molecule that join through an oxygen bridge; a chain of up to 8 rings.
- `polygon`: small hexagons for the starch coil and cellulose rows; `segment` dashed for hydrogen bonds.
- `glass` tubes with coloured liquid and a brick-red solid; `counter` icons (bead, cube, shirt); `table`, `panel`.

## Next up

`amino-acids-and-proteins`: amino acids link by the same condensation trick, one water per link, into protein chains that fold into shapes.
