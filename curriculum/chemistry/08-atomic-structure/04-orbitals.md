---
id: orbitals
module: 08-atomic-structure
title: 'Orbitals: s, p and d clouds'
summary: An electron has no path, but it does have favourite places. Take thousands of snapshots and they build a cloud with a shape, a sphere, a dumbbell or a clover, called an orbital.
level: intermediate
minutes: 9
requires: [wave-particle-electron]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Orbitals: s, p and d clouds

## Why this matters

The uncertainty principle says an electron in an atom has no exact path. So where is it? It has places where it is likely to be, and those places make a cloud with a definite shape. These clouds, called orbitals, decide how atoms join together, the shapes of molecules and the layout of the periodic table. They replace Bohr's circles, but keep his energy levels.

## Goals

1. Describe an orbital as the region where an electron is found 90% of the time (ticks at step 3)
2. Describe s orbitals as spheres that grow with $n$ (ticks at step 3)
3. Describe the three p orbitals as dumbbells at right angles (ticks at step 4)
4. Recognise the five d orbitals (ticks at step 5)
5. Show that shell $n$ has $n^2$ orbitals and holds up to $2n^2$ electrons (ticks at step 7)

## Misconceptions this lesson fixes

- **An orbital is a path, like Bohr's orbit** → an orbital is a region of likely places; the electron has no path inside it (steps 2 and 3).
- **The electron is spread out like jam over the orbital** → each snapshot finds the whole electron at one point; the cloud is many snapshots (step 2).
- **The third shell holds only 8 electrons** → it has 9 orbitals and holds up to 18; the "2, 8, 8" pattern stops at calcium (steps 6 and 7).
- **A p electron must cross the nucleus to get from one lobe to the other** → there is no path to follow; the orbital is one region with zero chance at the nucleus (step 4).

## Metrics (HUD)

| key   | label             | meaning                                |
| ----- | ----------------- | -------------------------------------- |
| orb   | Orbital           | the orbital on the stage               |
| n     | Shell             | the shell number $n$                   |
| count | Orbitals in shell | how many orbitals that shell has       |
| cap   | Electrons held    | the most electrons that shell can hold |

Checked (python): hydrogen 1s, chance of being within $r$: $1 - e^{-2x}(1 + 2x + 2x^2)$ with $x = r/a_0$; 90% at $x = 2.66$, so $r = 2.66 \times 52.9 = 141$ pm; most likely distance $a_0 = 52.9$ pm. Drawing: $a_0$ = 40 scene units, 90% boundary radius 106 units (`orbital` s with r 133, since the sphere is drawn at 0.8 r). Snapshots: distance from the nucleus sampled from $P(r) \propto r^2 e^{-2r/a_0}$, i.e. $r = -\tfrac{a_0}{2}\ln(u_1u_2u_3)$. Orbitals per shell: $1 + 3 + 5 + \ldots$ ($n$ terms) $= n^2$: 1, 4, 9, 16; electrons $2n^2$: 2, 8, 18, 32. Shells 1 to 3: $1 + 4 + 9 = 14$ orbitals, 28 electrons.

## Storyboard

### Step 1 · Where is it? · problem

**Title:** If the electron has no path, where is it?

**Scene:** Left: Bohr's picture of hydrogen, a nucleus (`counter`, tone `error`, "+", at (230, 210)) with a dashed `circle` (r 110) and an electron (`counter`, blue) on it, crossed out by a red `segment` cross, with "Bohr: on a circle" under it (y 375). Right: "Bohr (1913): on a circle, 52.9 pm out" (y 110), "Heisenberg (1927): no exact path" (y 160), "So where is the electron?" (y 250, tone `unknown`).

**Body:**

Bohr drew hydrogen's electron going round a circle, 52.9 pm from the nucleus. His energy levels were right. But in "Electrons as waves" you saw that an electron in an atom <b>has no exact path</b>: the uncertainty principle forbids it.

So if it isn't on a circle, where is the electron? Is it anywhere at all, or are some places more likely than others?

**Callout (concept):** We can't follow the electron, but we can ask a different question: how likely is it to be found in each place?

**Changes:** `+ Bohr's circle, crossed out` · `+ the question`

**Metrics:** orb = ? · n = 1 · count = ? · cap = ?

### Step 2 · Snapshots · explore

**Title:** Take snapshots of the electron

**Scene:** The cross and circle go; the nucleus stays at (230, 210), small. Dots (`circle`s r 2.5, tone `blue`) appear round it, one for each snapshot, thick near the middle and thinning out (up to 300). Right: "each dot: where one snapshot found the electron" (y 100–125), "300 snapshots" (y 175), "most likely distance: 52.9 pm" (y 235), "Bohr's radius!" (y 270, tone `result`). A scale bar (`segment`, 40 units, y 410) "52.9 pm". A slider sets the number of snapshots.

**Body:**

Imagine taking a snapshot of a hydrogen atom and marking where the electron is. Each snapshot finds the <b>whole electron at one point</b>. Then take another, and another. Drag the slider.

The dots build a cloud. It is thickest near the nucleus and fades out with no sharp edge. The most likely distance from the nucleus turns out to be 52.9 pm: exactly Bohr's radius. Bohr's circle was the electron's favourite distance, not its path.

**Callout (insight):** The cloud is a picture of chance, built from many snapshots. The electron is not smeared out like jam over the cloud.

**Changes:** `− Bohr's circle and electron` · `+ snapshot dots` · `+ slider: snapshots`

**Metrics:** orb = ? · n = 1 · count = ? · cap = ? (the snapshot count shows on the stage)

**Interaction:** `slider`: snapshots, 20 to 300, step 20, starts at 300. The dots and the count update.

### Step 3 · The s orbital · insight

**Title:** Draw a boundary: the orbital

**Scene:** The dots stay. A sphere outline (`orbital` s, tone `blue`, boundary radius 106 units) is drawn round the cloud, labelled "1s orbital: 90% of the dots inside" (y 400). Right: "radius 141 pm" (y 100), "s orbitals are spheres" (y 150), and a row of three spheres (`orbital` s, boundary radii 16, 26, 36, at x 540, 610, 700, y 290) labelled "1s", "2s", "3s" (y 355), and "bigger for higher $n$ (not to scale)" (x 620, y 400).

**Body:**

The cloud has no edge, so chemists draw a boundary round the part where the electron is found <b>90% of the time</b>. That region is an <b>orbital</b>. Hydrogen's lowest one is a sphere, called <b>1s</b>: "1" for shell $n = 1$, "s" for its shape.

Every shell has one s orbital. They are all spheres, and they get <b>bigger</b> as $n$ grows: 2s is larger than 1s, and 3s larger still, so an electron in 3s is usually further out and has more energy.

**Callout (concept):** An orbital is a region of space where an electron is likely to be found. Each orbital can hold up to 2 electrons. The next lesson shows why.

**Changes:** `+ 1s boundary round the cloud` · `+ 1s, 2s and 3s compared` · `− slider`

**Metrics:** orb = 1s · n = 1 · count = 1 · cap = 2

### Step 4 · p orbitals · explore

**Title:** p orbitals: three dumbbells

**Scene:** The dots and spheres go. Left: a p orbital (`orbital`, r 120, faint x, y, z axes, tone `teal`) centred at (250, 225), or all three overlapping. Right: "$2p_x$" (y 90, tone `teal`; "all three 2p orbitals" for all three), "two lobes along the $x$ axis" (y 140; "along $x$, $y$ and $z$"), "zero chance at the nucleus" (y 185), "three p orbitals, at right angles" (y 260), "from shell $n = 2$ up" (y 300). A toggle picks $p_x$, $p_y$, $p_z$ or all three.

**Body:**

From shell 2 upwards there is a second shape: the <b>p orbital</b>, two lobes on opposite sides of the nucleus, like a dumbbell. Switch between them.

There are always <b>three p orbitals</b> in a shell, pointing along three directions at right angles: $p_x$, $p_y$ and $p_z$. Each has zero chance of finding the electron exactly at the nucleus, between its lobes.

**Callout (warn):** The electron doesn't travel from one lobe to the other through the nucleus. It has no path at all. The two lobes are one orbital, one region where it is likely to be.

**Changes:** `− snapshots and spheres` · `+ p orbital with axes` · `+ toggle: px, py, pz, all three`

**Metrics:** orb = 2px · n = 2 · count = 4 · cap = 8 (live: 2py, 2pz, "2p (all three)")

**Interaction:** `toggle`: "px", "py", "pz", "all three" (starts at px). The orbital and its caption update.

### Step 5 · d orbitals · insight

**Title:** d orbitals: five clovers

**Scene:** The p orbital goes. A row of five `orbital`s (r 55, tone `accent`) at x 90, 245, 400, 555, 710 (y 190): $d_{xy}$, $d_{xz}$, $d_{yz}$, $d_{x^2-y^2}$, $d_{z^2}$, labelled under each (y 275). Under them: "$d_{xz}$ and $d_{yz}$: the same clover as $d_{xy}$, in other planes" (y 325), "five d orbitals, from shell $n = 3$ up" (y 375).

**Body:**

From shell 3 upwards there is a third shape: the <b>d orbitals</b>. There are <b>five</b> of them. Four look like four-leaf clovers pointing in different directions; the fifth, $d_{z^2}$, is a dumbbell with a ring round its middle.

From shell 4 there are seven f orbitals too, with even more lobes. Each new shell brings one new shape.

**Callout (insight):** The transition metals, such as iron and copper, are the elements whose newest electrons go into d orbitals. Their colours come from these d electrons.

**Changes:** `− p orbital` · `+ the five d orbitals`

**Metrics:** orb = 3d · n = 3 · count = ? · cap = ?

### Step 6 · Counting orbitals · predict

**Title:** How many orbitals in shell 3?

**Scene:** The d orbitals go. A `table` (x 100–700, y 70): "shell" · "orbitals" · "how many"; "$n = 1$" · "1s" · "1"; "$n = 2$" · "2s, three 2p" · "4"; "$n = 3$" · "?" · "?". After the answer the last row reads "3s, three 3p, five 3d" · "9", highlighted, and three small rows of boxes appear under the table (y 320): 1 box "s", 3 boxes "p", 5 boxes "d" (`rect`s, 36 units, tones `blue`, `teal`, `accent`).

**Body:**

Shell 1 has one orbital, 1s. Shell 2 has 2s and three 2p orbitals, four in all. Shell 3 has an s orbital, three p orbitals and five d orbitals. How many orbitals is that?

After the reveal:

$1 + 3 + 5 = 9$ orbitals. Each holds up to 2 electrons, so shell 3 can hold <b>18 electrons</b>, not 8.

**Callout (warn):** "2, 8, 8" is not the whole story. The third shell can hold 18. It stops at 8 for the first 20 elements only because the 4s orbital fills before 3d, as a later lesson shows.

**Changes:** `− d orbitals` · `+ table of orbitals by shell` · `~ (after you answer) shell 3 fills in`

**Metrics:** orb = 3s, 3p, 3d · n = 3 · count = ? · cap = ? (after the answer: 9 and 18)

**Interaction:** `predict`: "How many orbitals does shell 3 have?" Choices: (a) "8: the third shell holds 8" (b) "9" ✔ (c) "3: one of each shape" (d) "6". Hint for (a): "8 is a number of electrons in the 2, 8, 8 pattern, not of orbitals. Count them: one s, three p, five d." Hint for (c): "There are three shapes, but three p orbitals and five d orbitals." Hint for (d): "Add all of them: 1 s + 3 p + 5 d."

### Step 7 · n² orbitals · prove

**Title:** Why shell $n$ has $n^2$ orbitals

**Scene:** The table goes. Left: a 4 × 4 grid of squares (`rect`s, 60 units, from (60, 90)) coloured in L-shaped bands: 1 square s (tone `blue`), 3 squares p (`teal`), 5 squares d (`accent`), 7 squares f (`unknown`), each band labelled ("s 1", "p 3", "d 5", "f 7") beside it. Under it: "1 + 3 + 5 + 7 = 16 = 4²" (y 375). Right: a `table` (x 400–760, y 90): "shell" · "orbitals" · "electrons"; "1" · "1" · "2"; "2" · "4" · "8"; "3" · "9" · "18"; "4" · "16" · "32", and "electrons = $2n^2$" (y 375).

**Body:**

Each new shell adds one new shape, and each shape has two more orbitals than the one before: 1, 3, 5, 7. Stack them as L-shaped bands and they always make a square. So shell $n$ has <b>$n^2$ orbitals</b>.

Each orbital holds up to 2 electrons, so shell $n$ holds up to <b>$2n^2$ electrons</b>: 2, 8, 18, 32.

**Callout (tip):** The odd numbers always add up to a square: $1 + 3 = 4$, $1 + 3 + 5 = 9$, $1 + 3 + 5 + 7 = 16$.

**Changes:** `− orbital table` · `+ square of L-shaped bands` · `+ table: orbitals and electrons per shell`

**Metrics:** orb = s, p, d, f · n = 1 to 4 · count = n² · cap = 2n²

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Top row: `orbital`s s, $p_x$ and $d_{xy}$ (r 50, at x 180, 400, 620, y 110) labelled "s: 1 sphere", "p: 3 dumbbells", "d: 5 clovers" (y 190). Below: a `panel` "Rules" (x 120–680, y 220): "Orbital: where the electron is 90% of the time", "Each orbital holds up to 2 electrons", "s from $n = 1$, p from $n = 2$, d from $n = 3$", "Shell $n$: $n^2$ orbitals, up to $2n^2$ electrons".

**Body:**

- An electron has no path, but snapshots of it build a cloud of likely places.
- An <b>orbital</b> is the region where an electron is found 90% of the time. Each holds up to 2 electrons.
- <b>s</b> orbitals are spheres, bigger for higher $n$; there are three <b>p</b> dumbbells (from $n = 2$) and five <b>d</b> orbitals (from $n = 3$).
- Shell $n$ has <b>$n^2$ orbitals</b> and holds up to <b>$2n^2$ electrons</b>: 2, 8, 18, 32.

**Callout (next):** Next: every electron in an atom has its own four-part address, its quantum numbers, and no two electrons share one.

**Changes:** `− grid and table` · `+ the three shapes` · `+ rules`

**Metrics:** orb = s, p, d · n = — · count = n² · cap = 2n²

## Recap

- An orbital is a region where an electron is likely (90%) to be found, not a path.
- s: sphere, one per shell; p: three dumbbells from $n = 2$; d: five from $n = 3$; f: seven from $n = 4$.
- Shell $n$: $n^2$ orbitals; up to $2n^2$ electrons.
- Each orbital holds up to 2 electrons.

## Practice

1. How many p orbitals are in one shell, and how many electrons can they hold together? — **Answer:** 3 orbitals, 6 electrons — _Why:_ each orbital holds up to 2, and $3 \times 2 = 6$.
2. How are the 1s and 2s orbitals alike, and how are they different? — **Answer:** both are spheres; 2s is bigger and has more energy — _Why:_ every s orbital is a sphere, and s orbitals grow with $n$.
3. What is the most electrons shell 4 can hold? — **Answer:** 32 — _Why:_ $n^2 = 16$ orbitals (1 s, 3 p, 5 d, 7 f) $\times 2 = 32$.
4. Which is the first shell to have d orbitals? — **Answer:** shell 3 — _Why:_ each new shell adds one new shape: s in shell 1, p in shell 2, d in shell 3.
5. How many orbitals are there in shells 1, 2 and 3 together, and how many electrons can they hold? — **Answer:** 14 orbitals, 28 electrons — _Why:_ $1 + 4 + 9 = 14$; $2 + 8 + 18 = 28$.

## Visuals needed

- Snapshot cloud: up to 300 small `circle`s round a nucleus, distances sampled from the 1s probability (a fixed pseudo-random sequence, so the cloud is the same every time).
- `orbital`: s (as the 90% boundary and in a row of growing sizes), $p_x$, $p_y$, $p_z$ with axes (and all three at once), and the d shapes ($d_{xz}$ and $d_{yz}$ drawn with the $d_{xy}$ shape, since the kit has only $d_{xy}$, $d_{x^2-y^2}$ and $d_{z^2}$).
- `table` for orbitals per shell; a square of coloured `rect`s for $1 + 3 + 5 + 7 = 4^2$.
- `panel` for the rules.

## Next up

`quantum-numbers`: each orbital, and each electron in it, gets an address of four quantum numbers, and no two electrons in an atom share all four.
