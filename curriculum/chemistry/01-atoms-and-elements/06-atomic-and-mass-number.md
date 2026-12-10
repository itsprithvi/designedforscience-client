---
id: atomic-and-mass-number
module: 01-atoms-and-elements
title: Atomic number and mass number
summary: Every box of the periodic table carries two numbers. Learn what each one counts, and read off the protons, neutrons and electrons of any atom from a tiny symbol.
level: beginner
minutes: 8
requires: [protons-neutrons-electrons]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Atomic number and mass number

## Why this matters

The periodic table on a classroom wall gives each element two numbers. One counts protons and tells you which element it is; the other counts protons and neutrons together. With these two numbers you can work out every particle in an atom, which is what the rest of this module (isotopes, shells and ions) is built on.

## Goals

1. Say that the atomic number $Z$ is the number of protons, and that it decides the element (ticks at step 2)
2. Say that the mass number $A$ is the number of protons plus neutrons (ticks at step 3)
3. Work out neutrons as $A - Z$ (ticks at step 4)
4. Read protons, neutrons and electrons from a symbol like $\ce{^{23}_{11}Na}$ (ticks at step 6)

## Misconceptions this lesson fixes

- **The mass number is the number of neutrons** → it counts protons and neutrons together; neutrons are $A - Z$ (steps 4 and 7).
- **The top number is the atomic number** → the bigger, top number is the mass number; the atomic number sits at the bottom (step 5).
- **The atomic number counts all the particles** → it counts protons only; in a neutral atom it is also the number of electrons (step 2).

## Metrics (HUD)

| key | label         | meaning                          |
| --- | ------------- | -------------------------------- |
| Z   | Atomic number | protons in the nucleus           |
| A   | Mass number   | protons + neutrons               |
| n   | Neutrons      | $A - Z$                          |
| e   | Electrons     | in a neutral atom, the same as Z |

Checks (python3): sodium $Z = 11$, $A = 11 + 12 = 23$ (kit mass 23.0, kit Z 11); $23 - 11 = 12$. Carbon-12: 6 p, 6 n. Oxygen-16: 8 p, 8 n. Aluminium-27: $27 - 13 = 14$ (kit Z 13, mass 27.0). Fluorine-19: $19 - 9 = 10$. Calcium-40: $40 - 20 = 20$ (kit Z 20). Phosphorus-31: $31 - 15 = 16$ (kit Z 15, mass 31.0); wrong answers 31, 15, $31 + 15 = 46$. Chlorine-35: $35 - 17 = 18$; wrong answers 35, 17, $35 + 17 = 52$. Practice: N $Z = 7$; $14 - 7 = 7$; Mg $24 - 12 = 12$; K $39 - 19 = 20$, 19 electrons; Fe $56 - 26 = 30$; Au $197 - 79 = 118$.

## Storyboard

### Step 1 · Two numbers · problem

**Title:** What do the two numbers mean?

**Scene:** Left: a periodic-table box for sodium (`rect` x 100–300, y 80–340, tone `accent`, light fill) with `text` "11" (200, 120), "Na" (200, 200, size 72), "sodium" (200, 262) and "23.0" (200, 305). Right: two arrows (`segment`s) from the "11" and the "23.0" to `text` "counts ?" (500, 120 and 500, 305, tone `unknown`), and `text` "two numbers in every box" (560, 212).

**Body:**

Find sodium on a periodic table poster. Its box shows the symbol Na, and two numbers: <b>11</b> at the top and <b>23.0</b> at the bottom.

Every element's box has numbers like these. <b>What do they count?</b>

**Callout (concept):** Sodium is the "Na" in table salt, sodium chloride. Its symbol comes from its Latin name, natrium.

**Changes:** `+ sodium's box` · `+ two question marks`

**Metrics:** Z = ? · A = ? · n = ? · e = ?

### Step 2 · Atomic number · insight

**Title:** The atomic number counts protons

**Scene:** The box goes. Left: a sodium atom (`atom`, shells [2, 8, 1], nucleus "11p / 12n") at (200, 215), labelled "a sodium atom". Right: a `panel` (x 410, y 90, w 360): "atomic number $Z$ = protons", "sodium: $Z = 11$", "neutral atom: 11 electrons".

**Body:**

The top number is the <b>atomic number</b>, written $Z$. It is the number of protons in the nucleus. Every sodium atom has 11 protons, so sodium's atomic number is 11.

The protons decide the element, so each element has its own atomic number: hydrogen 1, helium 2, lithium 3, all the way to 118. The periodic table is in this order.

**Callout (tip):** A neutral atom has as many electrons as protons, so the atomic number tells you the electrons too: sodium has 11.

**Changes:** `− sodium's box` · `+ a sodium atom` · `+ panel: atomic number`

**Metrics:** Z = 11 · A = ? · n = ? · e = 11

### Step 3 · Mass number · insight

**Title:** The mass number counts protons and neutrons

**Scene:** Same atom. The panel grows two lines: "mass number $A$ = protons + neutrons", "sodium: $A = 11 + 12 = 23$" (highlighted).

**Body:**

The second number is the <b>mass number</b>, written $A$. It is the number of protons plus the number of neutrons. Sodium has 11 protons and 12 neutrons, so $A = 11 + 12 = 23$.

Protons and neutrons each have a mass of about 1 unit, and electrons hardly count. So the mass number is about the mass of the atom.

**Callout (concept):** A mass number always comes out whole, because it counts particles. The table's 23.0 is a slightly different number, an average, and a later lesson shows why chlorine's is 35.5.

**Changes:** `~ panel: + mass number`

**Metrics:** Z = 11 · A = 23 · n = ? · e = 11

### Step 4 · Find the neutrons · derive

**Title:** Neutrons = mass number − atomic number

**Scene:** The atom and panel go. A row of 23 `counter`s (r 11, 28 apart, y 200): 11 protons (tone `error`) then 12 neutrons (tone `muted`). A bracket line above all of them, "$A = 23$: protons + neutrons" (400, 140). Bracket lines under each part: "$Z = 11$ protons" (237, 262) and "neutrons: $23 - 11 = 12$" (554, 262). Below: a `panel` (x 200, y 310, w 400): "protons + neutrons = $A$", "neutrons = $A - Z$" (highlighted).

**Body:**

Line up sodium's 23 nucleons, the protons and neutrons. The mass number counts all of them. The atomic number counts only the protons at the front.

Take the protons away from the whole row and what is left is the neutrons: <b>neutrons $= A - Z$</b>. For sodium, $23 - 11 = 12$.

**Callout (tip):** Electrons aren't in the nucleus, so they are not in this row. A neutral atom's electrons equal $Z$.

**Changes:** `− atom and panel` · `+ a row of 23 nucleons` · `+ neutrons = A − Z`

**Metrics:** Z = 11 · A = 23 · n = 12 · e = 11

### Step 5 · The symbol · technique

**Title:** Writing both numbers on the symbol

**Scene:** The row goes. Left: a big $\ce{^{23}_{11}Na}$ (`text`, size 80, at (280, 215)), with `text` "mass number $A$ = 23" (280, 95) and an arrow down to the top number, and "atomic number $Z$ = 11" (280, 340) with an arrow up to the bottom number. Right: a `panel` "More atoms" (x 470, y 90, w 300): "$\ce{^{12}_{6}C}$: 6 p, 6 n", "$\ce{^{16}_{8}O}$: 8 p, 8 n", "$\ce{^{27}_{13}Al}$: 13 p, 14 n".

**Body:**

Chemists write both numbers in front of the symbol: the mass number at the top, the atomic number at the bottom. Sodium is $\ce{^{23}_{11}Na}$. You can also say its name with the mass number: <b>sodium-23</b>.

The <b>top number is always the bigger one</b>, because it counts protons and neutrons, and the bottom number counts protons only. (Ordinary hydrogen, with no neutrons, is the one exception: both numbers are 1.)

**Callout (tip):** The symbol and the atomic number say the same thing: Na always means 11 protons. That's why chemists sometimes leave the bottom number out and write $\ce{^{23}Na}$.

**Changes:** `− the row` · `+ the symbol with both numbers` · `+ three more atoms`

**Metrics:** Z = 11 · A = 23 · n = 12 · e = 11

### Step 6 · Decode an atom · explore

**Title:** Decode an atom

**Scene:** Left: an atom (`atom`, nucleus "6p / 6n", shells from the 2, 8, 8 rule) at (220, 220), labelled with its name, e.g. "carbon-12". Right: its symbol (`text`, size 64, at (600, 105)) and a `panel` (x 430, y 190, w 340): "protons = $Z$ = 6", "neutrons = $A - Z$ = 12 − 6 = 6", "electrons = protons = 6".

**Body:**

Switch between four atoms. For each one, read the two numbers off the symbol, then check the atom: the protons are $Z$, the neutrons are $A - Z$, and the electrons match the protons.

Calcium-40 is a big one: 20 protons, 20 neutrons and 20 electrons, in four shells.

**Callout (insight):** Fluorine-19 has one more neutron (10) than protons (9). Heavy atoms have many more: uranium-238 has 92 protons and 146 neutrons.

**Changes:** `− the symbol and panel` · `+ an atom to decode` · `+ toggle: four atoms`

**Metrics:** Z = 6 · A = 12 · n = 6 · e = 6 (live: carbon-12 6, 12, 6, 6; fluorine-19 9, 19, 10, 9; aluminium-27 13, 27, 14, 13; calcium-40 20, 40, 20, 20)

**Interaction:** `toggle`: "carbon-12" · "fluorine-19" · "aluminium-27" · "calcium-40" (start carbon-12). The atom, its label, the symbol and the panel update.

### Step 7 · Phosphorus · predict

**Title:** How many neutrons in phosphorus-31?

**Scene:** Left: a big $\ce{^{31}_{15}P}$ (`text`, size 80, at (210, 190)) and `text` "? neutrons" (210, 320, tone `unknown`). Right: a phosphorus atom (`atom`, shells [2, 8, 5], nucleus "15p / ?n") at (570, 215), labelled "phosphorus-31". After the reveal the nucleus reads "15p / 16n" and the text "16 neutrons" (tone `result`).

**Body:**

Phosphorus, used on the striking strip of a matchbox, is $\ce{^{31}_{15}P}$. How many neutrons are in its nucleus?

After the reveal:

<b>16 neutrons.</b> The mass number 31 counts protons and neutrons; the atomic number 15 counts protons. So the neutrons are $31 - 15 = 16$.

**Callout (warn):** The mass number is not the number of neutrons. It counts protons and neutrons together, so always subtract: neutrons $= A - Z$.

**Changes:** `− the atom to decode` · `+ phosphorus-31` · `~ (after you answer) the neutrons appear`

**Metrics:** Z = 15 · A = 31 · n = ? · e = 15 (after the answer: n = 16)

**Interaction:** `predict`: "Phosphorus-31 has … neutrons." Choices: (a) "31" (b) "15" (c) "16" ✔ (d) "46". Hint for (a): "31 is the mass number: protons and neutrons together. Take the protons away." Hint for (b): "15 is the atomic number, the protons." Hint for (d): "That adds the two numbers. The top number already includes the protons."

### Step 8 · Your turn · technique

**Title:** Neutrons in chlorine-35

**Scene:** Left: a big $\ce{^{35}_{17}Cl}$ (`text`, size 64, at (200, 110)) and a `panel` (x 50, y 190, w 320): "protons: $Z$ = 17", "protons + neutrons: $A$ = 35", "neutrons: $A - Z$ = ?" (highlighted). Right: a chlorine atom (`atom`, shells [2, 8, 7], nucleus "17p / ?n") at (590, 215), labelled "chlorine-35". After the answer the last line reads "neutrons: $35 - 17 = 18$" and the nucleus "17p / 18n".

**Body:**

Chlorine, used to make drinking water safe, is $\ce{^{35}_{17}Cl}$. How many neutrons does a chlorine-35 atom have?

After the reveal:

<b>18 neutrons</b>: $35 - 17 = 18$. It has 17 protons and, being neutral, 17 electrons.

**Callout (tip):** Big number on top, minus small number at the bottom, gives the neutrons.

**Changes:** `− phosphorus` · `+ chlorine-35 and working` · `~ (after you answer) the neutrons appear`

**Metrics:** Z = 17 · A = 35 · n = ? · e = 17 (after the answer: n = 18)

**Interaction:** `input`: "Chlorine-35 has … neutrons." Answer 18, tolerance 0. Hint for 35: "35 is the mass number, protons and neutrons together. Subtract the protons." Hint for 17: "17 is the atomic number, the protons." Hint for 52: "That adds the numbers. Subtract instead: 35 − 17." Other: "Neutrons = mass number − atomic number."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: the big $\ce{^{23}_{11}Na}$ (`text`, size 80, at (200, 200)) with "sodium-23" under it (200, 320). Right: `panel` "Rules" (x 400, y 80, w 370): "Atomic number $Z$ = protons", "$Z$ decides the element", "Mass number $A$ = protons + neutrons", "Neutrons = $A - Z$", "Neutral atom: electrons = $Z$".

**Body:**

<ul class="takeaways"><li>The <b>atomic number</b> $Z$ is the number of protons. It decides the element and orders the periodic table.</li><li>The <b>mass number</b> $A$ is protons + neutrons, always a whole number.</li><li>Neutrons $= A - Z$: sodium-23 has $23 - 11 = 12$.</li><li>In a neutral atom, electrons $= Z$.</li><li>$\ce{^{23}_{11}Na}$: mass number on top, atomic number at the bottom.</li></ul>

**Callout (next):** Next: chlorine-35 has a twin, chlorine-37. Same element, different mass: isotopes.

**Changes:** `− chlorine` · `+ sodium-23` · `+ rules`

**Metrics:** Z = 11 · A = 23 · n = 12 · e = 11

## Recap

- Atomic number $Z$ = number of protons; it decides the element.
- Mass number $A$ = protons + neutrons.
- Neutrons = $A - Z$.
- A neutral atom has $Z$ electrons.
- Write $\ce{^{A}_{Z}X}$: mass number on top, atomic number at the bottom.

## Practice

1. Nitrogen's atomic number is 7. How many protons does every nitrogen atom have? — **Answer:** 7 — _Why:_ the atomic number is the number of protons.
2. How many neutrons are in $\ce{^{14}_{7}N}$? — **Answer:** 7 — _Why:_ $14 - 7 = 7$.
3. Magnesium-24 has 12 protons. How many neutrons does it have? — **Answer:** 12 — _Why:_ $24 - 12 = 12$.
4. Give the protons, neutrons and electrons in $\ce{^{39}_{19}K}$. — **Answer:** 19 protons, 20 neutrons, 19 electrons — _Why:_ $Z = 19$; $39 - 19 = 20$; a neutral atom has as many electrons as protons.
5. A gold ring is made of gold-197 atoms, and gold's atomic number is 79. How many neutrons does each atom have, and how many particles are in its nucleus? — **Answer:** 118 neutrons; 197 particles — _Why:_ $197 - 79 = 118$; the nucleus holds protons and neutrons, which is the mass number, 197.

## Visuals needed

- `rect` + `text`: a periodic-table box (atomic number, symbol, name, mass).
- `atom`: sodium, carbon-12, fluorine-19, aluminium-27, calcium-40, phosphorus-31 and chlorine-35 with "Np / Nn" in the nucleus.
- `counter` row: 11 protons and 12 neutrons with bracket `segment`s.
- `text`: big nuclide symbols with mhchem, e.g. `$\ce{^{23}_{11}Na}$`.

## Next up

`isotopes`: atoms of one element can have different numbers of neutrons, so different mass numbers, and still behave the same.
