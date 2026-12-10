---
id: isotopes
module: 16-nuclear-and-particles
title: Protons, neutrons and isotopes
summary: An ice cube made of water sinks in water. The reason is hidden in the nucleus, where two atoms of the same element can carry different numbers of neutrons.
level: advanced
minutes: 9
requires: [the-nucleus]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Protons, neutrons and isotopes

## Why this matters

Drop two ice cubes into water: one floats, one sinks, yet both are frozen H₂O. The sinking one is heavy water, which India makes for its nuclear power stations. To explain it you need to look inside the nucleus Rutherford found, and meet the particles it is built from. The same idea explains carbon dating, nuclear fuel and why the periodic table says chlorine's mass is 35.5.

## Goals

1. Describe the nucleus as protons and neutrons, with their charges and masses (ticks at step 2)
2. See that the number of protons decides the element, and neutrons only change the mass (ticks at step 3)
3. Explain what isotopes are, and write a nucleus as $^{A}_{Z}\text{X}$ with $A = Z + N$ (ticks at step 5)
4. Explain why isotopes behave alike in chemistry but differ in mass, as in heavy water (ticks at step 6)
5. Find the average mass number of a mix of isotopes (ticks at step 7)

## Misconceptions this lesson fixes

- **Adding a neutron makes a new element** → the element stays the same while the neutron slider moves; only the proton count changes the element (steps 3 and 5).
- **A heavier isotope has more protons** → carbon-14 still has 6 protons; the two extra nucleons are neutrons (step 4).
- **Extra electrons make an atom heavier** → electrons are 1836 times lighter than a proton; the mass number counts nucleons only (step 4).
- **Heavy water is a different chemical** → it is still water, H₂O, made with a heavier isotope of hydrogen; its electrons are the same, so it reacts like water (step 6).
- **Atomic masses should be whole numbers** → chlorine is a mix of chlorine-35 and chlorine-37, so its average is 35.5 (step 7).

## Metrics (HUD)

| key | label       | meaning                                             |
| --- | ----------- | --------------------------------------------------- |
| Z   | Protons     | number of protons: the atomic number $Z$            |
| N   | Neutrons    | number of neutrons, $N$                             |
| A   | Mass number | protons + neutrons, $A = Z + N$                     |
| el  | Element     | the element, decided by the number of protons alone |

Constants and checks (python3): proton $1.673 \times 10^{-27}$ kg, neutron $1.675 \times 10^{-27}$ kg (0.12% heavier), electron $9.11 \times 10^{-31}$ kg; proton ÷ electron $= 1836$. $e = 1.6 \times 10^{-19}$ C. Push between two protons $2 \times 10^{-15}$ m apart: $kq^2/r^2 = 9.0 \times 10^9 \times (1.6 \times 10^{-19})^2 / (2 \times 10^{-15})^2 = 57.6$ N, "about 58 N", the weight of $57.6 / 9.8 = 5.9$ kg ("a 6 kg bag"). Molecule masses with H = 1.008, D = 2.014, O = 16.00: H₂O 18.02, D₂O 20.03; ratio 1.112, "about 11% heavier"; nucleon count 18 against 20 gives 1.11 too. Heavy water's density is 1.107 g/cm³ at 25 °C (a litre has a mass of about 1.11 kg). Ordinary ice 0.917 g/cm³ ("0.92"); heavy-water ice $0.917 \times 1.112 = 1.02$ g/cm³ (measured about 1.018), more than water's 1.00 g/cm³, so it sinks. Deuterium: about 156 in a million hydrogen atoms in sea water, $1/156 \times 10^{-6} = 6410$, "about 1 in 6,400". Carbon-13 is 1.1% of carbon (about 1 in 90); carbon-14 is about $1.2 \times 10^{-12}$ of the carbon in living things, "about 1 atom in a trillion". Uranium-235: $235 - 92 = 143$ neutrons; uranium-238: 146. Chlorine: $(3 \times 35 + 37) / 4 = 142 / 4 = 35.5$; with the measured 75.76% chlorine-35 (34.969) and 24.24% chlorine-37 (36.966), 35.45. Practice: $23 = 11 + 12$; $56 - 26 = 30$; boron $0.2 \times 10 + 0.8 \times 11 = 10.8$.

## Storyboard

### Step 1 · Ice that sinks · problem

**Title:** Why does this ice cube sink?

**Scene:** Two glasses of water side by side (each: three `segment` walls, x 80–240 and x 300–460, y 160–380; water a pale `rect`, tone `teal`, from the surface at y 190 down). Left: an ice cube (`rect`, tone `blue`, 50 × 50) floating at the surface, a little above it. Right: the same cube resting on the bottom. Labels under: "ordinary ice" and "heavy-water ice". Right column: `text` "Both are frozen H₂O", "One floats. One sinks." and a big "?" (tone `unknown`).

**Body:**

Drop two ice cubes into two glasses of water. They look the same, and both are frozen water, H₂O. One floats, as ice always does. The other <b>sinks</b> to the bottom.

The sinking cube is made of <b>heavy water</b>, which India makes for its nuclear power stations. A litre of it has a mass of about 1.11 kg instead of 1.00 kg. <b>How can water be heavier?</b>

**Callout (concept):** Ice floats because it is less dense than water: 0.92 g/cm³ against 1.00 g/cm³. Heavy-water ice is about 1.02 g/cm³.

**Changes:** `+ two glasses of water` · `+ two ice cubes`

**Metrics:** Z = ? · N = ? · A = ? · el = ?

### Step 2 · Inside the nucleus · explore

**Title:** Protons and neutrons

**Scene:** The glasses go. Left: a helium nucleus, magnified (centre (180, 200)): 2 protons (`counter`, r 22, tone `error`, "+") and 2 neutrons (`counter`, r 22, tone `blue`), touching. Labels under it: "a helium nucleus" and "= an alpha particle". Right: a `table` (x 370, y 120, columns 120, 110, 180): "Particle | Charge | Mass (kg)"; "proton | $+e$ | $1.673 \times 10^{-27}$"; "neutron | 0 | $1.675 \times 10^{-27}$"; "electron | $-e$ | $9.11 \times 10^{-31}$".

**Body:**

Rutherford's nucleus turned out to be built from two kinds of particle. <b>Protons</b> carry a positive charge, $+e$. <b>Neutrons</b> have almost the same mass but no charge at all. Together they are called <b>nucleons</b>.

The alpha from the gold-foil experiment is a tiny nucleus too: <b>2 protons and 2 neutrons</b>, so its charge is $+2e$. An electron is 1836 times lighter than a proton, so the nucleus holds almost all the mass.

**Callout (insight):** Two protons $2 \times 10^{-15}$ m apart in a nucleus push each other away with about 58 N, the weight of a 6 kg bag. A stronger pull, the <b>strong nuclear force</b>, holds nucleons together, but only when they almost touch.

**Changes:** `− glasses` · `+ a helium nucleus, magnified` · `+ table of particles`

**Metrics:** Z = 2 · N = 2 · A = ? · el = helium

### Step 3 · Build a nucleus · explore

**Title:** Build a nucleus

**Scene:** The table goes. Left: an atom centred at (220, 225): a nucleus of protons (tone `error`, "+") and neutrons (tone `blue`), `counter`s of r 11.5 packed on a hexagonal pattern, and a dashed `circle` (r 170, muted) with one electron (`counter`, r 7, ink) per proton spaced evenly on it. Right: the element's symbol, big (`text`, size 64, x 600, y 120), its name under it, and a `panel` (x 450, y 250, w 320) "protons: 6 (decides the element)", "neutrons: 6", "electrons: 6".

**Body:**

Drag the sliders to build a nucleus. Every proton you add <b>changes the element</b>: 1 proton is hydrogen, 2 is helium, 6 is carbon, 8 is oxygen. A neutral atom has one electron for each proton, so the electrons change too.

Now change only the neutrons. The atom gets heavier, but it stays the same element. (Not every mix holds together for long. The next lesson shows what happens to the others.)

**Callout (tip):** The periodic table is in order of proton number: hydrogen 1, helium 2, lithium 3, and so on up to oxygen 8 and beyond.

**Changes:** `− table` · `+ an atom you build` · `+ proton and neutron sliders`

**Metrics:** Z = 6 · N = 6 · A = ? · el = carbon (live: Z and N follow the sliders; el = hydrogen, helium, lithium, beryllium, boron, carbon, nitrogen, oxygen for Z = 1…8)

**Interaction:** `slider` ×2: protons, 1 to 8 (start 6); neutrons, 0 to 10 (start 6). The nucleus, the electrons, the symbol, the name and the panel update.

### Step 4 · Two kinds of carbon · predict

**Title:** What is different about carbon-14?

**Scene:** The atom goes. Two nuclei side by side (centres (200, 200) and (560, 200), r 11.5 nucleons). Left: carbon-12, 6 protons and 6 neutrons, labelled "carbon-12" and "6 protons, 6 neutrons". Right: 14 nucleons all grey (tone `unknown`), labelled "carbon-14" and "? protons, ? neutrons". After the reveal they colour in: 6 protons and 8 neutrons, label "6 protons, 8 neutrons" (tone `result`).

**Body:**

Most carbon atoms are <b>carbon-12</b>: 6 protons and 6 neutrons, 12 nucleons in all. Living things also contain a tiny amount of <b>carbon-14</b>, about 1 atom in a trillion. Its nucleus has 14 nucleons. What is it made of?

After the reveal:

<b>6 protons and 8 neutrons.</b> It must have 6 protons, or it would not be carbon. So the two extra nucleons are neutrons.

Atoms of the same element with different numbers of neutrons are called <b>isotopes</b>. The word means "same place": they share one box of the periodic table.

**Callout (concept):** Carbon has a third isotope, carbon-13, with 6 protons and 7 neutrons: about 1 carbon atom in 90.

**Changes:** `− the atom and sliders` · `+ carbon-12 and carbon-14 nuclei` · `~ (after you answer) carbon-14's nucleons colour in`

**Metrics:** Z = 6 · N = ? · A = 14 · el = carbon (after the answer: N = 8)

**Interaction:** `predict`: "A carbon-14 nucleus has…" Choices: (a) "8 protons and 6 neutrons" (b) "7 protons and 7 neutrons" (c) "6 protons and 8 neutrons" ✔ (d) "6 protons, 6 neutrons and 2 extra electrons". Hint for (a): "8 protons would make it oxygen, whatever the neutrons. The proton count is what makes it carbon." Hint for (b): "7 protons is nitrogen. Every carbon atom has 6." Hint for (d): "Electrons aren't in the nucleus, and each is 1836 times lighter than a nucleon. The 14 counts nucleons only."

### Step 5 · Z and A · derive

**Title:** Atomic number, mass number and the notation

**Scene:** The nuclei go. Left: a big $^{14}_{6}\text{C}$ (`text`, size 72, at (190, 200)), with two labels pointing at it (`segment`s with arrows): "mass number $A$ = protons + neutrons" above-left of the 14, "atomic number $Z$ = protons" below-left of the 6. Right: a `panel` "Isotopes: same $Z$, different $A$" (x 420, y 70, w 350): "$N = A - Z$", "$^{12}_{6}\text{C}$: 6 protons, 6 neutrons", "$^{14}_{6}\text{C}$: 6 protons, 8 neutrons", "$^{235}_{92}\text{U}$: 92 protons, 143 neutrons", "$^{238}_{92}\text{U}$: 92 protons, 146 neutrons".

**Body:**

The number of protons is the <b>atomic number</b>, $Z$. It decides the element. The number of protons and neutrons together is the <b>mass number</b>, $A$. So the number of neutrons is $N = A - Z$.

Physicists write a nucleus as $^{A}_{Z}\text{X}$, where X is the element's symbol: carbon-14 is $^{14}_{6}\text{C}$. <b>Isotopes have the same $Z$ but a different $A$</b>. Uranium-235 and uranium-238 both have 92 protons; one has 143 neutrons, the other 146.

**Callout (warn):** Adding a neutron never makes a new element. Only the number of protons decides the element: every atom with 6 protons is carbon, whatever its neutrons.

**Changes:** `− the two nuclei` · `+ the notation, labelled` · `+ isotopes panel`

**Metrics:** Z = 6 · N = 8 · A = 14 · el = carbon

### Step 6 · Heavy water · insight

**Title:** Heavy water explained

**Scene:** The notation and panel go. Top: three hydrogen atoms in a row (centres x 130, 330, 530, y 140), each a small nucleus inside a dashed `circle` (r 70) with one electron on it. Left: 1 proton, "hydrogen-1", "$^{1}_{1}\text{H}$". Middle: 1 proton + 1 neutron, "deuterium", "$^{2}_{1}\text{H}$". Right: 1 proton + 2 neutrons, "tritium", "$^{3}_{1}\text{H}$". Right edge: `text` "same 1 electron" (x 700). Below: a `panel` (x 120, y 300, w 560): "H₂O: 1 + 1 + 16 = 18 nucleons", "D₂O: 2 + 2 + 16 = 20 nucleons", "$20 \div 18 = 1.11$: about 11% heavier" (highlighted).

**Body:**

Hydrogen has three isotopes. Almost all hydrogen is a single proton. About 1 hydrogen atom in 6,400 is <b>deuterium</b>, with a proton and a neutron. <b>Tritium</b>, with two neutrons, is very rare.

Heavy water is water made with deuterium, written D₂O. Each molecule has 20 nucleons instead of 18, so it is about <b>11% heavier</b>, and so is its ice. Ice 11% denser than 0.92 g/cm³ is about 1.02 g/cm³, denser than water: it sinks.

**Callout (insight):** Chemistry, like burning or rusting, is done by the electrons. Isotopes have the same number of protons, so the same electrons, and react in the same way. Heavy water is still water.

**Changes:** `− notation and panel` · `+ hydrogen's three isotopes` · `+ heavy-water working`

**Metrics:** Z = 1 · N = 1 · A = 2 · el = hydrogen

### Step 7 · Why 35.5? · technique

**Title:** Why chlorine's mass is 35.5

**Scene:** The hydrogen atoms and panel go. Left: four chlorine atoms as big `counter`s (r 34) in a row (x 90, 190, 290, 390; y 170): three labelled "35" (tone `blue`) and one "37" (tone `accent`). Under them: "3 of chlorine-35" and "1 of chlorine-37". Right: a `panel` "Average" (x 470, y 90, w 300): "$(35 + 35 + 35 + 37) \div 4$", "$= ?$". After the reveal the second line becomes "$= 142 \div 4 = 35.5$" (highlighted). Bottom left: a mini periodic-table box (`rect` 120 × 120 at (180, 270)) with "17" (small), "Cl" (big), "35.5" (small).

**Body:**

The periodic table gives chlorine's relative atomic mass as 35.5, not a whole number. Natural chlorine is a mix of two isotopes: about 3 atoms in 4 are chlorine-35, and 1 in 4 is chlorine-37.

What is the average mass number of the mix?

After the reveal:

<b>35.5.</b> Take 4 atoms: $(35 + 35 + 35 + 37) \div 4 = 142 \div 4 = 35.5$. The average sits nearer 35 because chlorine-35 is three times as common. That is why so many atomic masses are not whole numbers.

**Callout (tip):** With the measured shares (75.76% and 24.24%) and the exact masses of the two isotopes, the average is 35.45, the value in detailed tables.

**Changes:** `− hydrogen atoms and panel` · `+ four chlorine atoms` · `+ average working` · `~ (after you answer) the average fills in`

**Metrics:** Z = 17 · N = 18 or 20 · A = 35 or 37 · el = chlorine

**Interaction:** `input`: "Average mass number: …" Answer 35.5, tolerance 0.05. Hint for 36: "That's halfway between 35 and 37. But chlorine-35 is three times as common, so the average is nearer 35." Hint for 72: "You added 35 and 37. Add all four atoms, then divide by 4." Other: "Add the mass numbers of the 4 atoms, then divide by 4."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The chlorine atoms go. Left: the carbon-12 and carbon-14 nuclei from step 4, smaller (centres (120, 180) and (290, 180)), labelled "$^{12}_{6}\text{C}$" and "$^{14}_{6}\text{C}$". Right: `panel` "Rules" (x 420, y 60, w 350): "Nucleus = protons + neutrons", "$Z$ = protons: decides the element", "$A = Z + N$, written $^{A}_{Z}\text{X}$", "Isotopes: same $Z$, different $N$", "Same electrons, so same chemistry".

**Body:**

<ul class="takeaways"><li>A nucleus is built from <b>protons</b> (charge $+e$) and <b>neutrons</b> (no charge), with almost the same mass. Electrons are 1836 times lighter.</li><li>The number of protons, the <b>atomic number $Z$</b>, decides the element.</li><li>The <b>mass number</b> is $A = Z + N$; a nucleus is written $^{A}_{Z}\text{X}$.</li><li><b>Isotopes</b> have the same $Z$ but different numbers of neutrons: carbon-12 and carbon-14, hydrogen and deuterium.</li><li>Isotopes have the same electrons, so the same chemistry; only mass-dependent things differ, like heavy-water ice sinking.</li><li>An element's atomic mass is the average over its isotopes: chlorine is 35.5.</li></ul>

**Callout (next):** Next: some nuclei don't hold together. They shoot out alpha, beta or gamma radiation.

**Changes:** `− chlorine` · `+ carbon-12 and carbon-14` · `+ recap card`

**Metrics:** Z = 6 · N = 8 · A = 14 · el = carbon

## Recap

- Nucleus = protons (+e) and neutrons (no charge), both about $1.67 \times 10^{-27}$ kg; electrons are 1836 times lighter.
- Atomic number $Z$ = number of protons; it decides the element.
- Mass number $A = Z + N$; notation $^{A}_{Z}\text{X}$.
- Isotopes: same $Z$, different $N$ (and so different $A$).
- Same electrons, so same chemistry; heavy water (D₂O) is 11% heavier than ordinary water.
- Atomic mass = average over the isotopes: chlorine $(3 \times 35 + 37)/4 = 35.5$.

## Practice

1. An atom has 11 protons and 12 neutrons. What are its atomic number and mass number? — **Answer:** $Z = 11$, $A = 23$ (sodium-23) — _Why:_ $Z$ counts protons; $A = 11 + 12 = 23$.
2. How many neutrons are in $^{56}_{26}\text{Fe}$? — **Answer:** 30 — _Why:_ $N = A - Z = 56 - 26 = 30$.
3. Which two of these are isotopes of each other: $^{40}_{18}\text{Ar}$, $^{40}_{20}\text{Ca}$, $^{42}_{20}\text{Ca}$? — **Answer:** $^{40}_{20}\text{Ca}$ and $^{42}_{20}\text{Ca}$ — _Why:_ they have the same $Z = 20$; argon-40 has the same mass number but 18 protons, so it is a different element.
4. How many protons, neutrons and electrons are there in a neutral atom of tritium, $^{3}_{1}\text{H}$? — **Answer:** 1 proton, 2 neutrons, 1 electron — _Why:_ $Z = 1$; $N = 3 - 1 = 2$; a neutral atom has one electron per proton.
5. Natural boron is about 20% boron-10 and 80% boron-11. What is its average mass number? — **Answer:** 10.8 — _Why:_ out of 10 atoms, 2 are boron-10 and 8 are boron-11: $(2 \times 10 + 8 \times 11) \div 10 = 108 \div 10 = 10.8$ (tables give 10.81).

## Visuals needed

- `glass` / `ice`: three `segment` walls, a pale `rect` of water, a `rect` ice cube.
- `nucleus` (new, for kit `physics-2d`): protons (`counter`, tone `error`, "+") and neutrons (`counter`, tone `blue`) packed on a hexagonal pattern, centred, with stable ids so a slider can add or remove nucleons. Until it exists: built in the lesson from `counter`s.
- `atom`: a nucleus inside a dashed `circle` with one electron `counter` per proton, spaced evenly.
- `table`: particles, charges and masses. `panel`: notation, heavy-water and average working, recap rules.
- `periodicBox`: a `rect` with the atomic number, symbol and atomic mass as `text`.

## Next up

`radioactivity`: some combinations of protons and neutrons are unstable; they throw out alpha, beta or gamma radiation and change into other nuclei.
