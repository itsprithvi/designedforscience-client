---
id: the-standard-model
module: 16-nuclear-and-particles
title: Quarks, leptons and the Standard Model
summary: Protons and neutrons are not the smallest pieces. Open them up, meet the quarks inside, and see the short list of particles that everything is built from.
level: advanced
minutes: 10
requires: [isotopes, photons]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Quarks, leptons and the Standard Model

## Why this matters

Rutherford found the nucleus, and the nucleus turned out to be protons and neutrons. Is that the end, or is there something inside a proton too? In 1968 physicists fired fast electrons at protons, and the electrons bounced off small, hard points inside, like the gold-foil experiment all over again. This lesson opens the proton, explains beta decay one quark at a time, and lays out the short table of particles that makes up everything you can touch.

## Goals

1. Describe a proton as two up quarks and a down quark, and add their charges (ticks at step 2)
2. Work out the quark recipe of a neutron and of other three-quark particles from their charge (ticks at step 4)
3. Explain beta decay as one down quark turning into an up quark, and check that charge is kept (ticks at step 5)
4. Sort the Standard Model into quarks, leptons and force carriers, and say which ones make up everyday matter (ticks at step 7)
5. Show that the three quarks give only about 1% of a proton's mass (ticks at step 8)

## Misconceptions this lesson fixes

- **Protons and neutrons are the smallest pieces of matter** → each is three quarks (steps 1 and 2).
- **A neutron is a proton and an electron stuck together** → it is three quarks, $u$, $d$, $d$; the electron of beta decay is made at the moment of the decay (steps 3 and 5).
- **Charges always come in whole numbers of $e$** → quarks carry $+\tfrac23 e$ or $-\tfrac13 e$; only their sums are whole (steps 2 and 4).
- **An electron is made of smaller things, like a proton is** → the electron is a lepton: as far as anyone can tell, it has no parts (step 6).
- **A proton's mass is the masses of its quarks added up** → they add up to only about 1%; the rest is energy, $E = mc^2$ (step 8).

## Metrics (HUD)

| key      | label            | meaning                                               |
| -------- | ---------------- | ----------------------------------------------------- |
| particle | Particle         | the particle on the stage                             |
| recipe   | Quarks           | the quarks it is made of ("none" for a lepton)        |
| charge   | Charge           | its total charge, in units of $e$                     |
| kinds    | Matter particles | how many kinds of matter particle the table holds: 12 |

Constants and checks (python3): $e = 1.6 \times 10^{-19}$ C. Quark charges $u = +\tfrac23 e$, $d = -\tfrac13 e$. Sums: $uud = \tfrac23 + \tfrac23 - \tfrac13 = +1$; $udd = \tfrac23 - \tfrac13 - \tfrac13 = 0$; $ddd = -1$ (the $\Delta^-$); $uuu = +2$ (the $\Delta^{++}$, mass 1232 MeV, lives about $6 \times 10^{-24}$ s, "less than $10^{-23}$ s"). Beta decay $d \to u + e^- + \bar\nu$: $-\tfrac13 = +\tfrac23 + (-1) + 0$. Masses (energy units, $mc^2$, using 1 u ↔ 931.5 MeV from the `mass-energy` lesson): proton $1.007276 \times 931.494 = 938.3$ MeV; neutron 939.6 MeV; electron 0.511 MeV. Neutron left over in beta decay: $939.57 - 938.27 - 0.51 = 0.78$ MeV, shared as motion energy. Free neutron mean life 879 s; half-life $879 \times \ln 2 = 609$ s $= 10.2$ min, "about 10 minutes". Quark masses (PDG): up 2.2 MeV, down 4.7 MeV, strange 93 MeV, charm 1,270 MeV, bottom 4,180 MeV, top 172,700 MeV ("173 GeV"); a gold-197 atom $197 \times 0.9315 = 183.5$ GeV, so the top quark is "about as heavy as a gold atom". Leptons: electron 0.511 MeV, muon 105.7 MeV (lives 2.2 μs), tau 1,777 MeV; neutrinos less than 1 eV. Proton: $2.2 + 2.2 + 4.7 = 9.1$ MeV; $9.1 \div 938.3 = 0.97\%$, "about 1%". Solar neutrinos at Earth: about $6.5 \times 10^{10}$ per cm² per second, "about 65 billion through a thumbnail (about 1 cm²) every second". Proton diameter about $1.7 \times 10^{-15}$ m ("about $10^{-15}$ m"); gold nucleus $1.4 \times 10^{-14}$ m (as in `the-nucleus`); atom about $10^{-10}$ m. Practice: pion $u\bar d$: $\tfrac23 + \tfrac13 = +1$; carbon-12: 6 protons (12 $u$, 6 $d$) + 6 neutrons (6 $u$, 12 $d$) = 18 up, 18 down, 36 quarks.

## Storyboard

### Step 1 · Smaller still? · problem

**Title:** What is inside a proton?

**Scene:** A zoom chain left to right, each picture joined to the next by an arrow (`segment`, muted, arrow). An atom (dashed `circle` r 55 at (100, 200) with a small nucleus `counter` and three electron `counter`s on it), "atom" / "$10^{-10}$ m" under it. A nucleus (cluster of 7 red and blue `counter`s, r 10, at (290, 200)), "nucleus" / "$10^{-14}$ m". One proton (`counter`, r 50, tone `error`, "+", at (490, 200)), "proton" / "$10^{-15}$ m". A dashed `circle` r 50 at (690, 200) with a big "?" (tone `unknown`), "inside?" / "?" under it. A note at the bottom: "1968: fast electrons bounced off hard points inside protons".

**Body:**

Each zoom has found something smaller. Atoms have a nucleus. The nucleus is made of protons and neutrons, each about $10^{-15}$ m across.

In 1968, physicists in California fired very fast electrons at protons. Most passed through, but some bounced off sharply, as if they had hit <b>small, hard points inside</b>. It was the gold-foil surprise all over again. <b>What is a proton made of?</b>

**Callout (concept):** $10^{-15}$ m is a femtometre: a proton is about 100,000 times smaller than an atom.

**Changes:** `+ zoom chain: atom, nucleus, proton` · `+ "?" for what is inside`

**Metrics:** particle = ? · recipe = ? · charge = ? · kinds = ?

### Step 2 · Three quarks · explore

**Title:** A proton is three quarks

**Scene:** The chain goes. Left: the proton, magnified (`circle` centre (220, 225), r 140, tone `error`, filled, faint). Inside it three quark `counter`s (r 30): $u$ at (160, 170) and $u$ at (285, 175) (tone `accent`), $d$ at (220, 290) (tone `blue`), each with its charge under or beside it ("$+\tfrac23$", "$+\tfrac23$", "$-\tfrac13$"). Wavy gluon lines (`polygon`, open zigzag, tone `teal`) join each pair. Right: a `panel` "Charge of a proton" (x 440–775): "up quark $u$: $+\tfrac23 e$", "up quark $u$: $+\tfrac23 e$", "down quark $d$: $-\tfrac13 e$", "total: $\tfrac23 + \tfrac23 - \tfrac13 = +1$" (highlighted).

**Body:**

The hard points are called <b>quarks</b>. A proton holds three of them: two <b>up quarks</b> ($u$) and one <b>down quark</b> ($d$).

Quarks have charges that are fractions of $e$: an up quark carries $+\tfrac23 e$ and a down quark $-\tfrac13 e$. Add the three: $\tfrac23 + \tfrac23 - \tfrac13 = 1$. That is exactly the proton's charge, $+e$.

**Callout (insight):** Quarks are held together by the <b>strong force</b>, carried by particles called <b>gluons</b> (from "glue"). It is so strong that no one has ever pulled a quark out on its own.

**Changes:** `− zoom chain` · `+ the proton, magnified, with three quarks` · `+ charge panel`

**Metrics:** particle = proton · recipe = uud · charge = +1 · kinds = ?

### Step 3 · The neutron · predict

**Title:** What is a neutron made of?

**Scene:** The proton becomes a neutron (`circle`, same place, tone `blue`, faint). Its three quarks show "?" (tone `unknown`). Panel "Charge of a neutron": "quarks: ?, ?, ?", "total charge: 0". After the reveal the quarks colour in as $u$ (accent), $d$, $d$ (blue) with "$+\tfrac23$", "$-\tfrac13$", "$-\tfrac13$", and the panel reads "quarks: $u$, $d$, $d$", "$\tfrac23 - \tfrac13 - \tfrac13 = 0$" (highlighted).

**Body:**

A neutron has almost the same mass as a proton but <b>no charge</b>. It is also made of three quarks, using only ups and downs. Which three?

After the reveal:

<b>One up and two downs</b>: $\tfrac23 - \tfrac13 - \tfrac13 = 0$. Swap one $u$ in a proton for a $d$ and you get a neutron.

**Callout (warn):** A neutron is not a proton with an electron stuck to it. It is three quarks, just like a proton. An electron is far too light and can't be squeezed inside: the electron of beta decay is made at the moment of the decay.

**Changes:** `− proton` · `+ neutron with three unknown quarks` · `~ (after you answer) the quarks and the charge sum fill in`

**Metrics:** particle = neutron · recipe = ? (after the answer: udd) · charge = 0 · kinds = ?

**Interaction:** `predict`: "A neutron (charge 0) is made of…" Choices: (a) "a proton and an electron stuck together" (b) "$u$, $u$, $d$" (c) "$u$, $d$, $d$" ✔ (d) "three quarks that each have no charge". Hint for (a): "That was an early guess, but an electron can't fit inside. A neutron is three quarks, like a proton." Hint for (b): "$\tfrac23 + \tfrac23 - \tfrac13 = +1$: that is the proton." Hint for (d): "Up and down quarks both carry charge. Find a mix of $+\tfrac23$ and $-\tfrac13$ that adds to 0."

### Step 4 · Mix the quarks · explore

**Title:** Build a particle from three quarks

**Scene:** One particle (`circle`, r 140, centre (220, 225), faint; tone follows the charge) holding three quark `counter`s at the same three places, each $u$ (accent) or $d$ (blue) with its charge. Right: a big name (`text`, e.g. "proton") and a `panel` (x 440–775): the three charges, "total: …", and how long it lasts alone.

**Body:**

Drag the slider to choose how many of the three quarks are up quarks; the rest are down. Watch the total charge.

Two ups make a <b>proton</b> and one up makes a <b>neutron</b>: these are the two that build every nucleus. Three ups or three downs also exist: physicists make them in collisions, but they fall apart in less than $10^{-23}$ s.

**Callout (tip):** Every three-quark recipe gives a whole-number charge: $-1$, $0$, $+1$ or $+2$. That is why nobody ever sees a charge of $\tfrac13 e$ on its own.

**Changes:** `~ the neutron becomes a particle you build` · `+ "up quarks" slider`

**Metrics:** particle = proton · recipe = uud · charge = +1 · kinds = ? (live: 0 ups → ddd, −1, delta-minus; 1 → udd, 0, neutron; 2 → uud, +1, proton; 3 → uuu, +2, delta-plus-plus)

**Interaction:** `slider`: up quarks, 0–3 in steps of 1 (starts at 2). The quark colours and charges, the name, the panel and the metrics update live. Lifetimes in the panel: proton "never seen to decay"; neutron "about 10 minutes, alone"; the deltas "less than $10^{-23}$ s".

### Step 5 · Beta decay · derive

**Title:** Beta decay, one quark at a time

**Scene:** Top row: a neutron (`circle`, r 60, tone `blue`, faint, at (120, 150)) with its quarks $u$, $d$, $d$ (r 16), an arrow (`segment`, arrow) to a proton (`circle`, r 60, tone `error`, faint, at (380, 150)) with $u$, $u$, $d$; labels "neutron $udd$" and "proton $uud$" under them; the quark that changed is highlighted (tone `result`) in both. To the right of the proton: an electron (`counter`, r 12, ink, "−", at (530, 110)) and an antineutrino (`counter`, r 12, muted, "$\bar\nu$", at (530, 190)), with short arrows flying away and labels "electron" and "antineutrino". Below: a `panel` (x 120–680): "one quark changes: $d \to u + e^- + \bar\nu$", "charge: $-\tfrac13 = +\tfrac23 + (-1) + 0$" (highlighted), "the weak force does it (carried by a W boson)".

**Body:**

The alpha, beta and gamma lesson showed that in <b>beta decay</b> a neutron turns into a proton and an electron flies out. Now you can see what really happens: <b>one down quark turns into an up quark</b>.

As it changes, it gives out an electron and a ghostly particle called an <b>antineutrino</b>. Check the charge: $-\tfrac13 = +\tfrac23 + (-1) + 0$. Charge is kept, exactly. This change is caused by the <b>weak force</b>.

**Callout (concept):** A free neutron lasts about 10 minutes before it decays like this. Inside stable nuclei, neutrons are held safely and last for ever.

**Changes:** `− the build-a-particle slider` · `+ neutron → proton + electron + antineutrino` · `+ quark-level working`

**Metrics:** particle = neutron → proton · recipe = udd → uud · charge = 0 → +1 − 1 = 0 · kinds = ?

### Step 6 · Leptons · insight

**Title:** Particles with no quarks at all

**Scene:** The decay goes. Left: the Sun (`counter`, r 45, tone `accent`, at (80, 200)), "Sun" under it. Far right: the Earth (`circle`, r 85, tone `teal`, filled, faint, at (430, 200)), "Earth" under it. Four dashed arrows (`segment`, muted, dashed, arrow) from the Sun pass straight through the Earth and out the other side, labelled "neutrinos". Right: a `panel` "Leptons" (x 560–775): "electron: charge $-1$", "neutrino: charge 0", "no quarks inside", "65 billion neutrinos a second through your thumbnail".

**Body:**

The electron and the neutrino belong to a second family, the <b>leptons</b> (Greek for "light ones"). They are not made of quarks. As far as anyone can tell, they have <b>no parts at all</b>.

Neutrinos have no charge and almost no mass, and they hardly ever hit anything. The Sun makes them in huge numbers: about <b>65 billion</b> pass through your thumbnail every second, day and night. At night they come up through the whole Earth first.

**Callout (insight):** To catch a few neutrinos, detectors are built deep underground, away from other particles. India has planned one, the India-based Neutrino Observatory, under a mountain in Tamil Nadu.

**Changes:** `− beta decay` · `+ Sun, Earth and neutrinos passing through` · `+ leptons panel`

**Metrics:** particle = neutrino · recipe = none · charge = 0 · kinds = ?

### Step 7 · The whole table · insight

**Title:** The Standard Model

**Scene:** A grid of 16 `card`s (w 110, h 50), four rows by four columns, column headings "1st", "2nd", "3rd", "forces" above. First three columns, matter: row 1 $u$ up, $c$ charm, $t$ top; row 2 $d$ down, $s$ strange, $b$ bottom (tone `blue`: quarks); row 3 $e$ electron, $\mu$ muon, $\tau$ tau; row 4 $\nu_e$, $\nu_\mu$, $\nu_\tau$ neutrinos (tone `teal`: leptons). Fourth column: $\gamma$ photon, $g$ gluon, $W$, $Z$ (tone `accent`), $H$ Higgs (tone `result`). The first column has a thick dashed outline (`polygon`) labelled "everyday matter". Key under the grid: "quarks", "leptons", "force carriers". Right: a `panel` (x 530–775): "you: only $u$, $d$ and $e$", "2nd, 3rd: heavier copies", "they decay in an instant", "top quark ≈ a gold atom".

**Body:**

Physicists have found <b>12 matter particles</b>: 6 quarks and 6 leptons, in three columns called generations. Everything you have ever touched is built from the first column: up quarks, down quarks and electrons.

The other two columns are <b>heavier copies</b> that decay in a split second. The fourth column holds the <b>force carriers</b>: the photon (electric and magnetic forces), the gluon (strong), the W and Z (weak). The Higgs boson, found in 2012, gives the basic particles, like quarks and electrons, their mass. This table is the <b>Standard Model</b>.

**Callout (tip):** Particles like the photon and Higgs are called <b>bosons</b>, after Satyendra Nath Bose of Kolkata, who worked out how photons share energy in 1924.

**Changes:** `− Sun, Earth and neutrinos` · `+ the Standard Model table` · `+ everyday-matter outline`

**Metrics:** particle = — · recipe = — · charge = — · kinds = 12

### Step 8 · Where is the mass? · derive

**Title:** A proton is heavier than its quarks

**Scene:** Two bars on a shared base (y 380). Left: the proton (`rect`, x 90–190, height 300, tone `error`), "938 MeV" above it and "proton" under it. Right: the three quarks together, a sliver (`rect`, x 260–360, tone `accent`) 3 units tall on the same scale (0.32 units per MeV), "9 MeV" above it and "three quarks" under it. Right: a `panel` "Mass as energy" (x 430–775): "proton: $1.0073\ \text{u} \times 931.5 = 938$ MeV", "quarks: $2.2 + 2.2 + 4.7 = 9.1$ MeV", "$9.1 \div 938 \approx 1\%$" (highlighted), "the other 99%: energy, $E = mc^2$".

**Body:**

Use the mass-energy lesson's rule, 1 u of mass is 931.5 MeV, to write masses as energies. A proton is 938 MeV. Its three quarks are only $2.2 + 2.2 + 4.7 = 9.1$ MeV: <b>about 1%</b>.

The other 99% is the <b>energy</b> of the gluons and of the quarks rushing about inside. By $E = mc^2$, energy held in a particle shows up as mass. So most of your mass is trapped energy.

**Callout (warn):** The mass of something made of parts is not the sum of the parts' masses. Nuclei weigh a little less than their nucleons; a proton weighs far more than its quarks.

**Changes:** `− the table` · `+ proton bar against its quarks` · `+ mass-energy working`

**Metrics:** particle = proton · recipe = uud · charge = +1 · kinds = 12

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: the proton (`circle`, r 110, faint) with its quarks $u$, $u$, $d$ (r 26) and gluon lines. Right: a `panel` "Rules" (x 400–775): "Proton $uud$, neutron $udd$", "$u = +\tfrac23 e$, $d = -\tfrac13 e$", "Beta decay: $d \to u + e^- + \bar\nu$", "12 matter particles + force carriers", "Quarks: 1% of a proton's mass".

**Body:**

- Protons and neutrons are made of <b>quarks</b>: a proton is $uud$, a neutron is $udd$.
- An up quark carries $+\tfrac23 e$, a down quark $-\tfrac13 e$; three quarks always add to a whole charge.
- <b>Beta decay</b> is one down quark turning into an up quark, giving out an electron and an antineutrino. Charge is kept.
- <b>Leptons</b> (electron, neutrino, …) have no quarks and no known parts.
- The <b>Standard Model</b>: 6 quarks, 6 leptons and the force carriers (photon, gluon, W, Z), plus the Higgs. Everyday matter uses only $u$, $d$ and $e$.
- The quarks give only about 1% of a proton's mass; the rest is energy.

**Callout (next):** Next: how do physicists find these particles? Accelerators and detectors.

**Changes:** `− mass bars` · `+ proton with quarks` · `+ recap card`

**Metrics:** particle = proton · recipe = uud · charge = +1 · kinds = 12

## Recap

- Proton = $uud$, neutron = $udd$; $u = +\tfrac23 e$, $d = -\tfrac13 e$.
- Quarks are held by gluons (the strong force) and are never seen alone.
- Beta decay: $d \to u + e^- + \bar\nu$, with charge kept.
- Leptons (electron, muon, tau and three neutrinos) are not made of quarks.
- Standard Model: 12 matter particles in three generations, plus photon, gluon, W, Z and the Higgs.
- A proton's quarks are about 1% of its mass; the rest is energy ($E = mc^2$).

## Practice

1. Show that two up quarks and a down quark have a total charge of $+e$. — **Answer:** $+\tfrac23 + \tfrac23 - \tfrac13 = +1$, so $+e$ — _Why:_ add the three quark charges.
2. Which of these is not made of quarks: a proton, a neutron, an electron, an alpha particle? — **Answer:** the electron — _Why:_ it is a lepton; an alpha is 2 protons and 2 neutrons, all made of quarks.
3. A pion called $\pi^+$ is an up quark and an anti-down quark. An antiquark has the opposite charge to its quark. What is the pion's charge? — **Answer:** $+1$ ($+e$) — _Why:_ $+\tfrac23 + \tfrac13 = 1$.
4. In beta-plus decay a proton in a nucleus turns into a neutron and gives out a positron (charge $+e$) and a neutrino. Which quark changes, and is charge kept? — **Answer:** an up quark turns into a down quark; yes — _Why:_ $uud \to udd$, and $+\tfrac23 = -\tfrac13 + 1 + 0$.
5. A carbon-12 nucleus has 6 protons and 6 neutrons. How many up quarks and down quarks does it hold? — **Answer:** 18 up and 18 down (36 quarks) — _Why:_ protons give $6 \times 2 = 12$ up and 6 down; neutrons give 6 up and $6 \times 2 = 12$ down.

## Visuals needed

- `quark`: a `counter` (r 16–30) labelled $u$ (tone `accent`) or $d$ (tone `blue`), with its charge in a `text` beside it.
- `hadron`: a big faint `circle` (proton tone `error`, neutron `blue`) holding three quarks, with gluon lines as open zigzag `polygon`s (tone `teal`).
- `particleGrid`: the Standard Model as a 4 × 4 grid of `card`s with column headings and a dashed outline round the first column.
- `neutrinoBeam`: dashed `segment` arrows passing straight through a faint Earth `circle`.
- `bar`: proton mass against the quark masses (`rect`s on a shared base).
- `panel`: charge sums, beta-decay working, the table notes, mass-energy working, recap rules.

## Next up

`particle-accelerators`: you met the particles; next you see the machines that speed particles up and smash them together, and the detectors that spot what comes out.
