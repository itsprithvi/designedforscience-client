---
id: isotopes
module: 01-atoms-and-elements
title: 'Isotopes: same element, different mass'
summary: A scrap of charcoal from an ancient fire can tell its age, because not every carbon atom is the same. Meet isotopes, atoms of one element with different numbers of neutrons.
level: beginner
minutes: 8
requires: [atomic-and-mass-number]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Isotopes: same element, different mass

## Why this matters

Most elements come as a mix of atoms with different masses, called isotopes. They explain why chlorine's mass in the periodic table is 35.5 (next lesson), how scientists find the age of ancient wood and bone, and why "heavy water" is still water. All of it follows from one idea: the protons decide the element, the neutrons only change the mass.

## Goals

1. Say what isotopes are: atoms with the same number of protons and different numbers of neutrons (ticks at step 3)
2. Write isotopes as $\ce{^{12}_{6}C}$ or carbon-12 and work out their neutrons (ticks at step 4)
3. Explain why isotopes of an element react in the same way (ticks at step 5)
4. Describe how carbon-14 is used to date old things (ticks at step 6)

## Misconceptions this lesson fixes

- **A heavier isotope has more protons** → carbon-14 still has 6 protons; the 2 extra particles are neutrons (step 2).
- **Isotopes are different elements** → they sit in the same box of the periodic table because they have the same protons (step 3).
- **Isotopes have different chemistry** → they have the same electrons, so they react in the same way; only their mass differs (step 5).
- **An isotope has extra electrons** → isotopes are neutral atoms with the same electrons; the difference is in the nucleus (steps 2 and 5).

## Metrics (HUD)

| key | label       | meaning                                   |
| --- | ----------- | ----------------------------------------- |
| Z   | Protons     | protons: the atomic number                |
| n   | Neutrons    | neutrons in the nucleus                   |
| A   | Mass number | protons + neutrons                        |
| el  | Element     | the element, decided by the protons alone |

Checks (python3): carbon-12, -13, -14: $12 - 6 = 6$, $13 - 6 = 7$, $14 - 6 = 8$. Natural carbon: 98.9% carbon-12, 1.1% carbon-13 (98.9 + 1.1 = 100); carbon-14 about $1.2 \times 10^{-12}$ of carbon in living things, "about 1 atom in a trillion". Hydrogen-1, -2, -3: 0, 1, 2 neutrons. Chlorine-35: $35 - 17 = 18$; chlorine-37: $37 - 17 = 20$; both 2, 8, 7. Carbon-14 half-life 5,730 years: 100%, 50% at 5,730, 25% at 11,460, 12.5% at 17,190 years. Carbon-14 decays to nitrogen-14 (a neutron becomes a proton: 6 → 7 protons, 8 → 7 neutrons, mass number stays 14). Heavy water: $\ce{D2O}$ has $2 + 2 + 16 = 20$ nucleons against 18 for $\ce{H2O}$; $20 \div 18 = 1.11$, "about 11% heavier". Uranium-235: $235 - 92 = 143$ (wrong answers 235, 92, $235 + 92 = 327$); uranium-238: $238 - 92 = 146$. Practice: oxygen-18: $18 - 8 = 10$; boron-10/-11: 5/6 neutrons.

## Storyboard

### Step 1 · Old charcoal · problem

**Title:** How can charcoal tell its age?

**Scene:** Left: a lump of charcoal (`polygon`, tone `ink`, filled) around (190, 200), labelled "charcoal from an ancient fire" (190, 330). Right: three rows of `text` at x 540: "carbon-12" (y 120), "carbon-13" (y 190), "carbon-14" (y 260), and "all carbon, but different" (540, 340, tone `unknown`), with a big "?" (720, 190, tone `unknown`).

**Body:**

Archaeologists digging up an ancient village find charcoal from an old cooking fire. A laboratory can tell how many thousands of years ago the wood was burnt.

The secret is that charcoal's carbon atoms are not all the same. Some are carbon-12, a few are carbon-13, and a tiny number are carbon-14. <b>How can carbon atoms be different, and still be carbon?</b>

**Callout (concept):** Charcoal is nearly pure carbon. Wood turns to charcoal when it is heated with too little air to burn away.

**Changes:** `+ a lump of charcoal` · `+ three kinds of carbon`

**Metrics:** Z = ? · n = ? · A = ? · el = carbon

### Step 2 · Carbon-14 · predict

**Title:** What is inside carbon-14?

**Scene:** The charcoal and rows go. Two nuclei (packed `counter`s, r 12; protons tone `error`, neutrons tone `muted`): left at (220, 190), 6 protons and 6 neutrons, labelled "carbon-12" and "6 protons, 6 neutrons"; right at (580, 190), 14 particles all tone `unknown`, labelled "carbon-14" and "? protons, ? neutrons". After the reveal the right nucleus colours in, 6 protons and 8 neutrons, and its label reads "6 protons, 8 neutrons" (tone `result`).

**Body:**

Carbon-12 has mass number 12: 6 protons and 6 neutrons. Carbon-14 has mass number 14. What is in its nucleus?

After the reveal:

<b>6 protons and 8 neutrons.</b> It must have 6 protons, or it would not be carbon. So the 2 extra particles are neutrons: $14 - 6 = 8$.

**Callout (concept):** A carbon-14 atom is neutral, like carbon-12: 6 protons, so 6 electrons.

**Changes:** `− charcoal and rows` · `+ carbon-12 and carbon-14 nuclei` · `~ (after you answer) carbon-14 colours in`

**Metrics:** Z = 6 · n = ? · A = 14 · el = carbon (after the answer: n = 8)

**Interaction:** `predict`: "A carbon-14 nucleus has…" Choices: (a) "8 protons and 6 neutrons" (b) "6 protons and 8 neutrons" ✔ (c) "7 protons and 7 neutrons" (d) "6 protons, 6 neutrons and 2 electrons". Hint for (a): "8 protons would make it oxygen. Every carbon atom has 6 protons." Hint for (c): "7 protons is nitrogen, not carbon." Hint for (d): "Electrons aren't in the nucleus and hardly add any mass. The mass number counts protons and neutrons."

### Step 3 · Isotopes · insight

**Title:** Same element, different neutrons

**Scene:** Three nuclei in a row at (150, 170), (400, 170) and (650, 170): carbon-12 (6 p, 6 n), carbon-13 (6 p, 7 n), carbon-14 (6 p, 8 n). Under each: its symbol (`text`, size 36, y 270): $\ce{^{12}_{6}C}$, $\ce{^{13}_{6}C}$, $\ce{^{14}_{6}C}$; and how common it is (`text`, y 335): "98.9%", "1.1%", "1 in a trillion".

**Body:**

Atoms of the same element with different numbers of neutrons are called <b>isotopes</b>. They have the same atomic number but different mass numbers.

The word means "same place": all three carbons share carbon's one box in the periodic table. Almost all carbon is carbon-12, about 1 atom in 90 is carbon-13, and carbon-14 is very rare.

**Callout (warn):** A heavier isotope does not have more protons. Change the protons and you change the element: 7 protons is nitrogen, not carbon.

**Changes:** `~ the nuclei move into a row` · `+ carbon-13` · `+ symbols and how common each is`

**Metrics:** Z = 6 · n = 6, 7, 8 · A = 12, 13, 14 · el = carbon

### Step 4 · Isotope families · explore

**Title:** Three families of isotopes

**Scene:** Up to three atoms in a row (`atom`, nucleus "Np / Nn", y 180), each labelled with its name and with its symbol under it (`text`, size 30, y 350), and a caption (400, 410): "same protons and electrons, different neutrons". Hydrogen: hydrogen-1 (1p 0n), hydrogen-2 (1p 1n), hydrogen-3 (1p 2n) at x 150, 400, 650. Carbon: carbon-12, -13, -14. Chlorine: chlorine-35 (17p 18n) and chlorine-37 (17p 20n) at x 230 and 570.

**Body:**

Switch between three elements and compare their isotopes. In each family the protons and the electrons stay the same. Only the neutrons, and so the mass, change.

Hydrogen-2 is also called deuterium. Water made with it, $\ce{D2O}$, is called <b>heavy water</b>: about 11% heavier than ordinary water, yet still water.

**Callout (tip):** Neutrons $= A - Z$ works for every isotope: chlorine-37 has $37 - 17 = 20$.

**Changes:** `~ the nuclei become whole atoms` · `+ toggle: hydrogen, carbon, chlorine`

**Metrics:** Z = 6 · n = 6, 7, 8 · A = 12, 13, 14 · el = carbon (live: hydrogen 1 · 0, 1, 2 · 1, 2, 3; chlorine 17 · 18, 20 · 35, 37)

**Interaction:** `toggle`: "hydrogen" · "carbon" · "chlorine" (start carbon). The atoms, their names and symbols update.

### Step 5 · Same chemistry · derive

**Title:** Why isotopes react in the same way

**Scene:** Two chlorine atoms (`atom`, shells [2, 8, 7]): chlorine-35 (nucleus "17p / 18n") at (150, 150) and chlorine-37 ("17p / 20n") at (650, 150), with `text` "the same 2, 8, 7 electrons" (400, 150). Below: a `panel` (x 170, y 290, w 460): "protons: 17 and 17 → same element", "electrons: 17 and 17 → same reactions", "neutrons: 18 and 20 → different mass" (highlighted).

**Body:**

When atoms react, it is their <b>electrons</b> that do the work: they are on the outside, where atoms meet. The nucleus stays hidden in the middle.

Isotopes have the same protons, so they have the same electrons. That means <b>isotopes react in the same way</b>. Chlorine-35 and chlorine-37 both make the same salt, sodium chloride. They differ only in mass.

**Callout (insight):** That is why heavy water still looks like water and takes part in the same reactions. Its extra mass only nudges a few things: it freezes at 3.8 °C instead of 0 °C.

**Changes:** `− carbon atoms` · `+ two chlorine isotopes` · `+ what is the same, what is different`

**Metrics:** Z = 17 · n = 18, 20 · A = 35, 37 · el = chlorine

### Step 6 · Carbon dating · insight

**Title:** How carbon-14 dates the charcoal

**Scene:** The chlorine atoms go. Left: a bar `chart` (x 90, y 100, w 380, h 240) of "carbon-14 left (%)" against "years since the tree died" with bars 100, 50, 25, 12.5 at 0, 5,730, 11,460 and 17,190 years. Right: a `panel` (x 505, y 110, w 270): "alive: takes in carbon-14", "dies: no new carbon", "every 5,730 years:", "half the carbon-14 is gone" (highlighted).

**Body:**

Carbon-14 is <b>unstable</b>: one by one, its atoms change. A neutron turns into a proton, so the atom becomes nitrogen-14. Carbon-12 and carbon-13 never change.

A living tree keeps taking in carbon, so its share of carbon-14 stays the same. When it dies, no new carbon comes in, and <b>every 5,730 years half of its carbon-14 is gone</b>. Measuring how much is left tells the charcoal's age.

**Callout (tip):** The carbon-14 in living things, you included, is natural and far too little to harm you.

**Changes:** `− chlorine atoms` · `+ carbon-14 left over time` · `+ how dating works`

**Metrics:** Z = 6 · n = 8 · A = 14 · el = carbon

### Step 7 · Your turn · technique

**Title:** Uranium's two isotopes

**Scene:** The chart goes. Left: a big $\ce{^{235}_{92}U}$ (`text`, size 64, at (200, 170)) and `text` "? neutrons" (200, 290, tone `unknown`). Right: a `panel` (x 410, y 120, w 360): "uranium-238: $238 - 92 = 146$ n", "uranium-235: $235 - 92$ = ?" (highlighted). After the answer the text reads "143 neutrons" (tone `result`) and the line reads "uranium-235: $235 - 92 = 143$ n".

**Body:**

Uranium has two common isotopes, uranium-238 and uranium-235. Only uranium-235 is useful as fuel in nuclear power stations. Uranium's atomic number is 92. How many neutrons does a uranium-235 atom have?

After the reveal:

<b>143 neutrons</b>: $235 - 92 = 143$. Uranium-238 has 3 more, 146. Both have 92 protons and 92 electrons.

**Callout (tip):** Isotopes of one element always have the same bottom number and different top numbers.

**Changes:** `− the chart` · `+ uranium-235` · `~ (after you answer) its neutrons appear`

**Metrics:** Z = 92 · n = ? · A = 235 · el = uranium (after the answer: n = 143)

**Interaction:** `input`: "Uranium-235 has … neutrons." Answer 143, tolerance 0. Hint for 235: "235 is the mass number, protons and neutrons together. Subtract the protons." Hint for 92: "92 is the atomic number, the protons." Hint for 327: "That adds the numbers. Subtract instead: 235 − 92." Other: "Neutrons = mass number − atomic number."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: $\ce{^{35}_{17}Cl}$ (200, 150) and $\ce{^{37}_{17}Cl}$ (200, 280) (`text`, size 56), with "isotopes of chlorine" (200, 380). Right: `panel` "Rules" (x 380, y 80, w 395): "Isotopes: same protons,", "… different neutrons", "Same electrons → same reactions", "Different mass numbers", "Carbon-14 dates old things".

**Body:**

<ul class="takeaways"><li><b>Isotopes</b> are atoms of the same element with different numbers of neutrons.</li><li>They have the same atomic number but different mass numbers: $\ce{^{12}_{6}C}$, $\ce{^{13}_{6}C}$, $\ce{^{14}_{6}C}$.</li><li>Neutrons $= A - Z$ for every isotope.</li><li>Isotopes have the same electrons, so they <b>react in the same way</b>; only their mass differs.</li><li>Unstable carbon-14 halves every 5,730 years, which lets scientists date old charcoal, wood and bone.</li></ul>

**Callout (next):** Next: chlorine is a mix of chlorine-35 and chlorine-37. Average them, and you get the 35.5 in the periodic table.

**Changes:** `− uranium` · `+ chlorine's two isotopes` · `+ rules`

**Metrics:** Z = 17 · n = 18, 20 · A = 35, 37 · el = chlorine

## Recap

- Isotopes: same number of protons, different numbers of neutrons.
- Same atomic number, different mass numbers.
- Same electrons, so the same chemical reactions.
- Neutrons = $A - Z$.
- Carbon-14 is unstable; half of it is gone every 5,730 years.

## Practice

1. What is the same in two isotopes of an element: protons or neutrons? — **Answer:** protons — _Why:_ the protons decide the element; isotopes differ in neutrons.
2. How many neutrons are in oxygen-18? Oxygen's atomic number is 8. — **Answer:** 10 — _Why:_ $18 - 8 = 10$.
3. Boron has isotopes boron-10 and boron-11, and atomic number 5. How many neutrons does each have? — **Answer:** 5 and 6 — _Why:_ $10 - 5 = 5$; $11 - 5 = 6$.
4. Does chlorine-37 react with sodium in a different way from chlorine-35? — **Answer:** no — _Why:_ both have 17 protons and 17 electrons; reactions depend on electrons, so only the mass differs.
5. A wooden tool has a quarter of the carbon-14 that a living tree has. About how old is it? — **Answer:** about 11,460 years — _Why:_ half is gone after 5,730 years and half of the rest after another 5,730: $2 \times 5730 = 11{,}460$.

## Visuals needed

- `polygon`: a lump of charcoal.
- Nuclei of packed `counter`s (protons tone `error`, neutrons tone `muted`, unknown tone `unknown`), as in `protons-neutrons-electrons`.
- `atom`: isotopes of hydrogen, carbon and chlorine with "Np / Nn" in the nucleus.
- `chart`: carbon-14 left after 0, 1, 2 and 3 half-lives.
- `text`: nuclide symbols with mhchem.

## Next up

`relative-atomic-mass`: chlorine is three parts chlorine-35 to one part chlorine-37, and the average of the mix is 35.5.
