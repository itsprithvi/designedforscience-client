---
id: what-is-chemistry
module: 00-matter
title: 'Chemistry: what stuff is and how it changes'
summary: Melted ice turns back into ice, but burnt gas never comes back. Meet the science of what stuff is made of and how it changes.
level: beginner
minutes: 8
requires: []
curricula: [CBSE 6, ICSE 6, TN 6, IGCSE]
---

# Chemistry: what stuff is and how it changes

## Why this matters

Ice melts away in a glass of water. Cooking gas burns away under a pot. Both seem to vanish, but you can get the ice back and you can never get the gas back. Chemistry explains why, by zooming in on what everything is made of.

## Goals

1. Say that everything is made of tiny particles, and particles are built from atoms (ticks at step 2)
2. Explain why melted ice can always turn back into ice (ticks at step 3)
3. Show that burning makes new particles without losing a single atom (ticks at step 5)
4. Sort everyday changes into "new substance" and "same substance" (ticks at step 6)

## Misconceptions this lesson fixes

- **Particles melt or go soft when ice melts** → the same $\ce{H2O}$ particles only leave their fixed places; a single particle has no solid or liquid form (step 3).
- **Burning destroys stuff: the gas vanishes into nothing** → every atom is still there, rebuilt into carbon dioxide and water, which are invisible gases (steps 4 and 5).
- **Burning turns stuff into heat and light** → the heat and light come out, but the atoms stay, in new particles (step 4).

## Metrics (HUD)

| key    | label          | meaning                                     |
| ------ | -------------- | ------------------------------------------- |
| made   | Made of        | what water (and everything) is made of      |
| back   | Turns back?    | can you easily get the starting stuff back? |
| newSub | New substance? | did the change make a new kind of stuff?    |

Checked (python3): $\ce{CH4 + 2O2 -> CO2 + 2H2O}$ has 1 C, 4 H, 4 O on the left and 1 C, 2 × 2 = 4 H, 2 + 2 × 1 = 4 O on the right. Methane boils at −162 °C, so no freezer can turn it liquid. The kit's periodic table has 118 elements.

## Storyboard

### Step 1 · Two changes · problem

**Title:** Ice comes back. Does the gas?

**Scene:** Left: a `glass` beaker (base (190, 330)) half full of blue water with an ice cube (`rect`, pale blue) floating at the surface; label "Ice in water" under it. Right: a `burner` (Bunsen, base (590, 350), blue flame) labelled "Cooking-gas flame", with a big "?" (tone `unknown`) above the flame. At the bottom: `text` "Where does each one go? Can you get it back?"

**Body:**

Drop an ice cube into water and it melts away. Light the gas on a stove and the gas burns away. Both seem to vanish.

Put the water in a freezer and you get your ice back. But can you ever get the gas back from the flame? To find out, you need <b>chemistry</b>: the science of what stuff is made of and how it changes.

**Callout (concept):** Welcome! This course shows you what everything around you is made of, and why things change.

**Changes:** `+ ice in a glass of water` · `+ a gas flame` · `+ the question`

**Metrics:** made = ? · back = ? · newSub = ?

### Step 2 · Zoom in · explore

**Title:** Zoom into a glass of water

**Scene:** The ice and flame go. A zoom strip from left to right, each picture joined to the next by two dashed zoom lines: a `glass` beaker of blue water (base (100, 300)), labelled "a glass"; one drop (`circle`, filled blue, centre (250, 220), r 36), labelled "one drop"; a `particleBox` (x 340–540, y 120–320, 20 blue particles, liquid) labelled "×100 million"; one water `molecule` (ball model, red O and white H, around (670, 220)) labelled "one particle". A slider shows one more picture at each stop; pictures not yet reached are hidden.

**Body:**

Drag the slider to zoom in. A drop of water looks smooth. But zoom in about 100 million times and you find it is made of tiny <b>particles</b>, always jiggling about.

Zoom in on one particle. It is built from 3 even smaller pieces called <b>atoms</b>: 1 oxygen atom (red) and 2 hydrogen atoms (white).

**Callout (concept):** Chemists write one water particle as $\ce{H2O}$: H for hydrogen, O for oxygen, and the small 2 means two hydrogen atoms.

**Changes:** `− ice and flame` · `+ a glass of water` · `+ zoom slider: a drop, its particles, one particle`

**Metrics:** made = ? (stop 3: particles; stop 4: particles of atoms) · back = ? · newSub = ?

**Interaction:** `slider`: "Zoom", stops 1–4 (starts at 1). Stop 1 shows the glass; each stop adds the next picture and its zoom lines; the `made` metric fills in at stops 3 and 4.

### Step 3 · Ice melts · insight

**Title:** Melting moves particles. It doesn't change them.

**Scene:** The zoom strip goes. Left: a `particleBox` (x 60–380, y 110–390, 24 blue particles, r 13), label "Ice" or "Water" above it. Right: one water `molecule` (ball model, around (590, 170)) labelled "the same $\ce{H2O}$ particle", and under it two lines of `text` describing the state. A toggle switches Ice ↔ Water: the box's particles slide between a neat block (heat 0) and touching, jumbled rows (heat 1); the label and the lines change.

- **Ice:** "Particles held in fixed places" / "They vibrate on the spot".
- **Water:** "Particles touch, but slide past" / "each other, so water flows".

**Body:**

Switch between ice and water. Both are made of <b>the same $\ce{H2O}$ particles</b>. Melting only lets them leave their fixed places and slide past each other.

Cool the water and the particles settle back into place. That is why you can always turn water back into ice.

**Callout (warn):** The particles themselves do not melt or go soft. One particle has no solid or liquid form; only a crowd of particles does.

**Changes:** `− zoom strip` · `+ one box of water particles` · `+ switch: ice or water`

**Metrics:** made = particles of atoms · back = yes · newSub = no

**Interaction:** `toggle`: "Ice" / "Water". The particles slide; the label and the two lines change.

### Step 4 · Gas burns · predict

**Title:** What happens to the gas particles?

**Scene:** The box and the water particle go. Left: one methane `molecule` (black C, four white H) and two oxygen molecules (two red O each), all ball models, drawn as one group around (190, 220), labelled "methane + oxygen" below. Middle: an arrow `segment` (x 320–440, y 220) labelled "burns". Right: a big "?" (tone `unknown`) at (600, 220). After the reveal: the "?" and the left label go, and the very same atoms slide to the right, pull apart and join up again as one carbon dioxide and two water particles, labelled "carbon dioxide + water".

**Body:**

Piped cooking gas (and biogas) is mostly <b>methane</b>. Each methane particle is 1 carbon atom and 4 hydrogen atoms: $\ce{CH4}$. To burn, it needs oxygen particles, $\ce{O2}$, from the air. What happens in the flame?

After the reveal:

The atoms <b>swap partners</b>. They pull apart and join up again as new particles: carbon dioxide, $\ce{CO2}$, and water, $\ce{H2O}$.

Carbon dioxide and water are <b>new substances</b>: new kinds of stuff that were not there before. Turn off the flame and the methane does not come back.

**Changes:** `− the particle box` · `+ one methane and two oxygen particles` · `~ (after you answer) the atoms regroup into carbon dioxide and water`

**Metrics:** made = particles of atoms · back = ? · newSub = ? (after the reveal: back = no · newSub = yes)

**Interaction:** `predict`: "In the flame, the methane particles…" Choices: (a) "vanish into nothing" (b) "melt and turn into a liquid" (c) "break up, and their atoms join oxygen atoms to make new particles" ✔ (d) "turn into heat and light". Hint for (a): "A cold window near a gas stove mists up with water drops. Something is made, not lost." Hint for (b): "Methane only turns liquid far colder than any freezer, at −162 °C. A flame makes it hotter, not colder." Hint for (d): "The flame does give out heat and light, but the atoms are still there afterwards, in new particles that drift into the air."

### Step 5 · Count the atoms · prove

**Title:** New particles, same atoms

**Scene:** The "?" and arrow stay out. Top row (y about 120): the methane and two oxygen particles again on the left (a copy, same drawing as step 4), an arrow `segment` (x 330–440), and the carbon dioxide and two water particles on the right. Under them: `text` with the equation $\ce{CH4 + 2O2 -> CO2 + 2H2O}$. At the bottom: a `table` (x 180, y 278) with columns "Atom", "Before", "After" and rows "carbon (C) 1 1", "hydrogen (H) 4 4", "oxygen (O) 4 4".

**Body:**

Count the atoms on each side. Before: 1 carbon, 4 hydrogen and 4 oxygen. After: 1 carbon, 4 hydrogen and 4 oxygen. <b>No atom is lost and none is made.</b>

Only the partners changed. Chemists write the whole story in one line, called an equation: $\ce{CH4 + 2O2 -> CO2 + 2H2O}$. The big 2 in front of $\ce{O2}$ means two oxygen particles.

**Callout (warn):** Burning does not destroy stuff. The gas only seems to vanish because carbon dioxide and water vapour are invisible gases that drift away into the air.

**Changes:** `+ the starting particles, beside the new ones` · `+ the equation` · `+ atom count table`

**Metrics:** made = particles of atoms · back = no · newSub = yes

### Step 6 · Sort the changes · explore

**Title:** Which changes make a new substance?

**Scene:** The molecules, equation and table go. Six `card`s in two rows of three (centres x 160, 400, 640; y 170 and 300; 210 × 70): "Ice melting", "Roti cooking", "Iron rusting", "Sugar dissolving", "Milk turning to curd", "Water boiling". Top: `text` "Tap every change that makes a new substance". Cards you tap correctly turn green; when all three are found, a line at the bottom reads "New particles: these never turn back".

**Body:**

Tap every change that makes a <b>new substance</b>. Ask yourself: are the particles only moving around, or are atoms swapping partners to build new particles?

A clue: if you can easily get the starting stuff back, the change did not make a new substance.

After the reveal:

Cooking, rusting and curdling all build new particles. A cooked roti never turns back into dough, and curd never turns back into milk.

**Changes:** `− molecules, equation and table` · `+ six everyday changes` · `~ cards turn green as you find them`

**Metrics:** made = particles of atoms · back = no · newSub = yes

**Interaction:** `tap` (many): targets the six cards; answer: "Roti cooking", "Iron rusting", "Milk turning to curd". Hint for "Ice melting" or "Water boiling": "Cool it down and you get the water back: the same $\ce{H2O}$ particles, only moved around." Hint for "Sugar dissolving": "Let the water dry up in the sun and the sugar is left behind. It is still sugar."

### Step 7 · 118 building blocks · insight

**Title:** Everything is built from 118 kinds of atom

**Scene:** The cards go. A full `periodicTable` (18 columns, 7 periods, cell 38, top-left (58, 50)), showing symbols, with H, C and O highlighted and the rest faded. Under it: `text` "Hydrogen, carbon and oxygen: every atom in this lesson".

**Body:**

Water, methane, sugar, rotis and you are all built from atoms. There are only 118 kinds of atom, called <b>elements</b>, and chemists arrange them in this chart: the periodic table.

Every particle in this lesson used just three of them: hydrogen (H), carbon (C) and oxygen (O).

**Callout (concept):** Each box is one element. You will meet them properly in the next modules.

**Changes:** `− the six cards` · `+ the periodic table` · `+ H, C and O lit up`

**Metrics:** made = particles of atoms · back = no · newSub = yes

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Top: `text` "Chemistry: what stuff is made of, and how it changes". Left half: a small `particleBox` (water, heat 1) with the two-line caption "Melting: same particles," / "turns back". Right half: the carbon dioxide and two water particles with the two-line caption "Burning: new particles," / "never turns back". Bottom: the equation $\ce{CH4 + 2O2 -> CO2 + 2H2O}$.

**Body:**

- Chemistry is the science of <b>substances</b>: what they are made of and how they change.
- Everything is made of tiny <b>particles</b>, and particles are built from <b>atoms</b>.
- In melting and boiling, the same particles only move around, so you can get the stuff back.
- When something burns, atoms swap partners and make <b>new substances</b>. No atom is lost.

**Callout (next):** Next: how do we know particles are real, and how small are they?

**Changes:** `− periodic table` · `+ melting and burning side by side`

**Metrics:** made = particles of atoms · back = melt: yes, burn: no · newSub = melt: no, burn: yes

## Recap

- Chemistry is the science of substances: what they are made of and how they change.
- Everything is made of tiny particles, and particles are built from atoms.
- Melting, freezing and boiling only move the same particles around, so they can be undone.
- Burning makes new substances: atoms swap partners, and no atom is lost or made.
- There are 118 kinds of atom, called elements.

## Practice

1. What is one water particle built from? — **Answer:** 1 oxygen atom and 2 hydrogen atoms — _Why:_ the formula $\ce{H2O}$ has one O and a small 2 after the H.
2. You freeze a tray of water into ice cubes. Did you make a new substance? — **Answer:** no — _Why:_ the same $\ce{H2O}$ particles only settled into fixed places; they melt back into water.
3. Which makes a new substance: candle wax melting, or toast burning? — **Answer:** toast burning — _Why:_ burnt toast never turns back into bread because its atoms built new particles; melted wax sets back into the same wax.
4. How many atoms are in one carbon dioxide particle, $\ce{CO2}$? — **Answer:** 3: 1 carbon and 2 oxygen — _Why:_ C means one carbon atom; $\ce{O2}$ means two oxygen atoms.
5. Methane burns: $\ce{CH4 + 2O2 -> CO2 + 2H2O}$. How many oxygen atoms end up in the new particles, and how many were there at the start? — **Answer:** 4 at the end and 4 at the start — _Why:_ 2 in $\ce{CO2}$ plus 1 in each of the 2 water particles is 2 + 1 + 1 = 4; two $\ce{O2}$ particles hold 2 × 2 = 4.

## Visuals needed

- `particleBox`: water particles (blue, r 13) tweening between solid (heat 0) and liquid (heat 1); a small liquid box in the zoom strip and in the recap.
- `molecule`: water preset in ball mode; one combined drawing of 9 atoms (C, 4 H, 4 O) whose positions and bond orders change from $\ce{CH4 + 2O2}$ to $\ce{CO2 + 2H2O}$ so atoms slide to new partners.
- `glass`: beaker of water; `rect` ice cube floating in it.
- `burner`: Bunsen with a blue flame standing in for a gas stove.
- `periodicTable`: full table, H, C and O highlighted, others faded.
- `circle` (filled drop), dashed `segment` zoom lines, `card` (tap targets), `table` (atom count), `text`.

## Next up

`particles-everywhere`: the evidence that particles are real: how tiny they are, the spaces between them, and how they never stop moving.
