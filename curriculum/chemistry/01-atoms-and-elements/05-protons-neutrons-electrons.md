---
id: protons-neutrons-electrons
module: 01-atoms-and-elements
title: 'Inside the atom: protons, neutrons, electrons'
summary: A helium balloon and a gold ring are built from exactly the same three particles. Build atoms yourself and find the one number that makes helium helium and gold gold.
level: beginner
minutes: 9
requires: [history-of-the-atom]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Inside the atom: protons, neutrons, electrons

## Why this matters

Every atom of every element is built from only three kinds of particle: protons, neutrons and electrons. How many protons an atom has decides which element it is, and the electrons decide how it reacts. Knowing their charges and masses lets you work out everything else in this module, from isotopes to ions.

## Goals

1. Give the charge, relative mass and place in the atom of a proton, a neutron and an electron (ticks at step 2)
2. Explain why a neutral atom has as many electrons as protons (ticks at step 3)
3. See that the number of protons decides the element, and neutrons only change the mass (ticks at step 5)
4. Work out an atom's mass and electrons from its protons and neutrons (ticks at step 7)

## Misconceptions this lesson fixes

- **Different elements are made of different particles** → helium and gold are both protons, neutrons and electrons; only the numbers differ (steps 1 and 4).
- **Adding a neutron makes a new element** → carbon with an extra neutron is still carbon; only a proton changes the element (step 5).
- **Electrons are a big part of an atom's mass** → 1,836 electrons balance one proton; sodium's 11 electrons add 0.006 units to 23 (step 6).
- **Neutrons carry a negative charge** → neutrons have no charge; electrons balance the protons (steps 2 and 3).

## Metrics (HUD)

| key | label     | meaning                         |
| --- | --------- | ------------------------------- |
| p   | Protons   | protons in the nucleus          |
| n   | Neutrons  | neutrons in the nucleus         |
| e   | Electrons | electrons around the nucleus    |
| el  | Element   | the element, decided by p alone |

Checks (python3): proton ÷ electron mass = 1836. Helium 2p 2n 2e, mass 4 (kit 4.0). Lithium 3p 4n 3e: charge $+3 - 3 = 0$, mass 7 (kit 6.9). Carbon 6p 6n, mass 12; with one more neutron 13. Sodium 11p 12n 11e: mass $11 + 12 = 23$ (kit 23.0); electrons $11 \div 1836 = 0.006$ units, $0.006 / 23.006 = 0.026\%$, so the nucleus holds 99.97%. Fluorine 9p 10n: 9 electrons, mass 19 (kit 19.0). Gold has 79 protons (kit Z = 79).

## Storyboard

### Step 1 · Balloon and ring · problem

**Title:** What makes helium different from gold?

**Scene:** Left: a helium balloon (`circle`, r 60, tone `teal`, filled, at (170, 170), with a string `segment` down to (170, 320)), labelled "helium" (170, 350). Right: a gold ring (two `circle`s, r 55 and 42, tone `accent`, at (630, 200)), labelled "gold" (630, 300). Middle: `text` "the same 3 particles" (400, 180) and a big "?" (400, 260, tone `unknown`).

**Body:**

A helium balloon floats up to the ceiling. A gold ring is heavy, shiny and yellow. Yet both are built from exactly the same three tiny particles.

So <b>what makes helium helium, and gold gold?</b>

**Callout (concept):** In the last lesson Rutherford found the nucleus and Chadwick found the neutron. Now meet all three particles properly.

**Changes:** `+ a helium balloon` · `+ a gold ring` · `+ a question mark`

**Metrics:** p = ? · n = ? · e = ? · el = ?

### Step 2 · Three particles · insight

**Title:** Protons, neutrons and electrons

**Scene:** The balloon and ring go. Left: a helium atom (`atom`, shells [2], r0 90, nucleus "2p / 2n") at (190, 220), labelled "a helium atom". Right: a `table` (x 380, y 110, columns 110, 100, 80, 110): "particle | where | charge | mass"; "proton | nucleus | +1 | 1"; "neutron | nucleus | 0 | 1"; "electron | shells | −1 | 1/1836".

**Body:**

<b>Protons</b> have a positive charge, +1. <b>Neutrons</b> have no charge. Both sit in the nucleus and have almost the same mass, which we call 1 unit.

<b>Electrons</b> have a negative charge, −1. They move around the nucleus in shells, and each is about <b>1,836 times lighter</b> than a proton.

**Callout (concept):** These are relative values, compared with a proton. A real proton's mass is tiny: about $1.67 \times 10^{-27}$ kg.

**Changes:** `− balloon and ring` · `+ a helium atom` · `+ table of the three particles`

**Metrics:** p = 2 · n = 2 · e = 2 · el = helium

### Step 3 · Charges balance · derive

**Title:** Why electrons equal protons

**Scene:** The table goes. Left: a lithium atom (`atom`, shells [2, 1], nucleus "3p / 4n") at (210, 220), labelled "a lithium atom". Right: a `panel` (x 420, y 90, w 350): "protons: $3 \times (+1) = +3$", "neutrons: $4 \times 0 = 0$", "electrons: $3 \times (-1) = -3$", "total: $+3 + 0 - 3 = 0$" (highlighted).

**Body:**

A whole atom has no overall charge. Each proton's +1 has to be cancelled by an electron's −1. So <b>a neutral atom has as many electrons as protons</b>.

Lithium has 3 protons, so it has 3 electrons: $+3 - 3 = 0$. Neutrons carry no charge, so they don't change the total, however many there are.

**Callout (tip):** An atom that gains or loses electrons is no longer neutral: it becomes an ion. You will meet ions at the end of this module.

**Changes:** `− helium and table` · `+ a lithium atom` · `+ charge sum`

**Metrics:** p = 3 · n = 4 · e = 3 · el = lithium

### Step 4 · Build an atom · explore

**Title:** Build an atom

**Scene:** The panel goes. Left: an atom you build (`atom`, shells from the 2, 8, 8 rule, nucleus "6p / 6n") at (230, 225). Right: the element's symbol (`text`, size 64, at (600, 110)) and name (600, 180), and a `panel` (x 430, y 240, w 340): "protons: 6 (decides the element)", "electrons: 6 (same as protons)", "mass ≈ 6 + 6 = 12 units".

**Body:**

Drag the sliders to build an atom. Every proton you add <b>changes the element</b>: 1 proton is hydrogen, 2 is helium, 6 is carbon, 8 is oxygen. In a neutral atom the electrons follow the protons.

Now change only the neutrons. The atom gets heavier, but it stays the same element. (Not every mix lasts: small real atoms have about as many neutrons as protons.)

**Callout (insight):** Helium has 2 protons; gold has 79. That number is the whole difference between a floating balloon and a gold ring.

**Changes:** `− lithium and charge sum` · `+ an atom you build` · `+ sliders: protons and neutrons`

**Metrics:** p = 6 · n = 6 · e = 6 · el = carbon (live: e = p; el = hydrogen, helium, lithium, beryllium, boron, carbon, nitrogen, oxygen, fluorine, neon for p = 1…10)

**Interaction:** `slider` ×2: protons, 1 to 10 (start 6); neutrons, 0 to 12 (start 6). The atom's shells and nucleus, the symbol, the name and the panel update.

### Step 5 · One more neutron · predict

**Title:** Add a neutron to carbon

**Scene:** The atom goes. Two nuclei (packed `counter`s, r 12; protons tone `error`, neutrons tone `muted`): left at (220, 200), 6 protons and 6 neutrons, labelled "carbon" and "6 protons, 6 neutrons"; right at (580, 200), 6 protons and 7 neutrons, labelled "?" and "6 protons, 7 neutrons". After the reveal the right label reads "still carbon" (tone `result`) and "mass 13 units".

**Body:**

A carbon atom has 6 protons and 6 neutrons. Add one more neutron to its nucleus. What is it now?

After the reveal:

<b>Still carbon</b>, one unit heavier. The element is decided by the protons alone: every atom with 6 protons is carbon.

Atoms of one element with different numbers of neutrons have a special name. A later lesson in this module is all about them.

**Callout (concept):** Add a proton instead, and carbon becomes nitrogen, with 7 protons. To stay neutral it also needs a 7th electron.

**Changes:** `− the atom you built` · `+ two carbon nuclei` · `~ (after you answer) the new atom is named`

**Metrics:** p = 6 · n = ? · e = 6 · el = ? (after the answer: n = 7 · el = carbon)

**Interaction:** `predict`: "Carbon plus one neutron is…" Choices: (a) "nitrogen, the next element" (b) "still carbon, a little heavier" ✔ (c) "carbon with a negative charge" (d) "no different at all: neutrons weigh nothing". Hint for (a): "Only a new proton changes the element. A neutron adds mass but no charge." Hint for (c): "Neutrons have no charge, so the atom's charge doesn't change." Hint for (d): "A neutron has about the same mass as a proton: 1 unit."

### Step 6 · Electrons are light · insight

**Title:** Almost all the mass is in the nucleus

**Scene:** The nuclei go. Top: a `balance` (pivot (400, 110), w 300) level, with "1 proton" on the left pan and "1,836 electrons" on the right, and "=" on the stand. Below: a sodium `panel` (x 150, y 290, w 500): "11 protons, 12 neutrons, 11 electrons", "mass ≈ 11 + 12 = 23 units", "electrons: $11 \div 1836 = 0.006$ units", "nucleus: 99.97% of the mass".

**Body:**

How light is an electron? It takes about <b>1,836 electrons</b> to balance one proton. So nearly all of an atom's mass is in its nucleus.

Sodium has 11 protons, 12 neutrons and 11 electrons. Its mass is $11 + 12 = 23$ units; the electrons add only 0.006 units. The periodic table gives sodium's mass as 23.0.

**Callout (warn):** Electrons fill nearly all the room in an atom but carry almost none of its mass. Count only protons and neutrons when you work out an atom's mass.

**Changes:** `− two nuclei` · `+ a balance: 1 proton = 1,836 electrons` · `+ sodium's mass`

**Metrics:** p = 11 · n = 12 · e = 11 · el = sodium

### Step 7 · Your turn · technique

**Title:** Fluorine's electrons

**Scene:** The balance goes. Left: a fluorine nucleus (`atom`, nucleus "9p / 10n", no shells at first) at (220, 220), labelled "a fluorine atom", with `text` "? electrons" (220, 340, tone `unknown`). After the answer its shells appear (2, 7) and the text reads "9 electrons" (tone `result`). Right: a `panel` (x 430, y 100, w 340): "protons: 9 → charge +9", "electrons: ? → charge −?", "total charge: 0", "mass ≈ 9 + 10 = 19 units". After the answer the second line reads "electrons: 9 → charge −9".

**Body:**

A fluorine atom has 9 protons and 10 neutrons. How many electrons does a neutral fluorine atom have?

After the reveal:

<b>9 electrons.</b> 9 protons give +9, so 9 electrons (−9) make the total 0. Its mass is about $9 + 10 = 19$ units, matching 19.0 in the periodic table.

**Callout (tip):** Electrons match protons. Mass counts protons and neutrons. Neutrons never change the charge.

**Changes:** `− balance and sodium` · `+ a fluorine nucleus` · `+ working` · `~ (after you answer) the electrons appear`

**Metrics:** p = 9 · n = 10 · e = ? · el = fluorine (after the answer: e = 9)

**Interaction:** `input`: "A neutral fluorine atom has … electrons." Answer 9, tolerance 0. Hint for 10: "That is the number of neutrons. Electrons balance the protons' charge." Hint for 19: "That adds protons and neutrons, which gives the mass. Electrons match the protons only." Other: "Each proton (+1) needs one electron (−1) to cancel it."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The fluorine atom goes. Left: a sodium atom (`atom`, shells [2, 8, 1], nucleus "11p / 12n") at (190, 225), labelled "sodium". Right: `panel` "Rules" (x 410, y 70, w 360): "Proton: +1, mass 1, in the nucleus", "Neutron: 0, mass 1, in the nucleus", "Electron: −1, mass 1/1836, in shells", "Neutral atom: electrons = protons", "Protons decide the element".

**Body:**

<ul class="takeaways"><li>Atoms are built from <b>protons</b> (+1, mass 1), <b>neutrons</b> (0, mass 1) and <b>electrons</b> (−1, mass 1/1836).</li><li>Protons and neutrons make up the nucleus; electrons move around it in shells.</li><li>A neutral atom has <b>as many electrons as protons</b>, so the charges cancel.</li><li>The number of protons decides the element; extra neutrons only add mass.</li><li>An atom's mass is about protons + neutrons: sodium is $11 + 12 = 23$.</li></ul>

**Callout (next):** Next: the two numbers that describe every atom, the atomic number and the mass number, and how to read them from the periodic table.

**Changes:** `− fluorine` · `+ a sodium atom` · `+ rules`

**Metrics:** p = 11 · n = 12 · e = 11 · el = sodium

## Recap

- Proton: charge +1, mass 1, in the nucleus.
- Neutron: no charge, mass 1, in the nucleus.
- Electron: charge −1, mass 1/1836, in shells around the nucleus.
- A neutral atom has as many electrons as protons.
- The number of protons decides the element; mass ≈ protons + neutrons.

## Practice

1. What is the charge on a neutron? — **Answer:** 0 (no charge) — _Why:_ only protons (+1) and electrons (−1) are charged.
2. An atom has 8 protons. How many electrons does it have if it is neutral? — **Answer:** 8 — _Why:_ each +1 needs a −1 to cancel it.
3. An atom has 13 protons and 14 neutrons. What is its mass, in units? — **Answer:** 27 — _Why:_ $13 + 14 = 27$; the electrons add almost nothing (it is aluminium, 27.0).
4. Atom A has 17 protons and 18 neutrons; atom B has 17 protons and 20 neutrons. Are they the same element? — **Answer:** yes — _Why:_ both have 17 protons (chlorine); only the neutrons differ.
5. A potassium atom has 19 protons and a mass of 39 units. How many neutrons and electrons does it have? — **Answer:** 20 neutrons, 19 electrons — _Why:_ $39 - 19 = 20$ neutrons; electrons = protons = 19.

## Visuals needed

- `atom`: helium, lithium, fluorine and sodium with nucleus text "Np / Nn"; a built atom with shells from `shellsOf(p)`.
- Nucleus of packed `counter`s (protons tone `error`, neutrons tone `muted`) for carbon.
- `balance`: 1 proton against 1,836 electrons.
- `table`, `panel`: particle table, charge sum, mass working.

## Next up

`atomic-and-mass-number`: the number of protons and the number of protons plus neutrons get names, and a neat way to write them next to the symbol.
