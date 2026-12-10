---
id: electron-configuration
module: 08-atomic-structure
title: 'Filling orbitals: 1s² 2s² 2p⁶'
summary: Shell 3 can hold 18 electrons, yet potassium's 19th electron starts shell 4. Fill an atom's orbitals one electron at a time and the whole periodic table falls out.
level: intermediate
minutes: 9
requires: [quantum-numbers]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Filling orbitals: 1s² 2s² 2p⁶

## Why this matters

Shell 3 has room for 18 electrons, but argon stops at 2, 8, 8 and potassium puts its next electron into shell 4. Three simple rules decide which orbital every electron goes into. They give each element its electron configuration, explain why the periodic table has the shape it has, and tell you which electrons an atom can use in bonds.

## Goals

1. Use Hund's rule to place electrons in a subshell (ticks at step 2)
2. Fill subshells in order of energy, including 4s before 3d (ticks at step 3)
3. Explain the filling order with the $n + l$ rule (ticks at step 4)
4. Write a configuration in full and with a noble-gas core (ticks at step 5)
5. Link the s, p and d blocks of the periodic table to the subshell being filled (ticks at step 6)

## Misconceptions this lesson fixes

- **Electrons pair up in the first box before moving to the next** → in a subshell they take empty boxes one at a time, with the same spin, before pairing (step 2).
- **Shell 3 must fill completely before shell 4 starts** → 4s is lower in energy than 3d, so it fills first (steps 3 and 4).
- **The last orbital filled is the first emptied** → iron fills 4s before 3d, but loses its 4s electrons first when it forms ions (step 5).

## Metrics (HUD)

| key  | label         | meaning                              |
| ---- | ------------- | ------------------------------------ |
| el   | Element       | the atom being filled                |
| e    | Electrons     | number of electrons (= protons, $Z$) |
| conf | Configuration | electrons in each subshell           |
| unp  | Unpaired      | electrons alone in an orbital box    |

Checked (python3): filling order 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p; $n + l$ = 1, 2, 3, 3, 4, 4, 5, 5 (ties go to the lower $n$: 2p before 3s, 3p before 4s, 3d before 4p); 5s $5 + 0 = 5$ comes after 4p ($4 + 1 = 5$, lower $n$) and before 4d ($4 + 2 = 6$). Capacities $2(2l + 1)$: s 2, p 6, d 10. Configurations: C (6) $1s^2\,2s^2\,2p^2$, 2 unpaired; N (7) $1s^2\,2s^2\,2p^3$, 3; O (8) $1s^2\,2s^2\,2p^4$, 2; Na (11) $[\text{Ne}]\,3s^1$, 1; P (15) $[\text{Ne}]\,3s^2\,3p^3$, 3; S (16) $[\text{Ne}]\,3s^2\,3p^4$, 2; Cl (17) $[\text{Ne}]\,3s^2\,3p^5$, 1; K (19) $[\text{Ar}]\,4s^1$, 1; Ca (20) $[\text{Ar}]\,4s^2$, 0; Fe (26) $[\text{Ar}]\,3d^6\,4s^2$ (18 + 6 + 2 = 26), 4 unpaired; $\ce{Fe^2+}$ $[\text{Ar}]\,3d^6$ (24 electrons), $\ce{Fe^3+}$ $[\text{Ar}]\,3d^5$ (23). Row lengths: row 1 = 2, rows 2 and 3 = 2 + 6 = 8, row 4 = 2 + 10 + 6 = 18.

## Storyboard

### Step 1 · Shell 4 already? · problem

**Title:** Why does potassium start a new shell?

**Scene:** Left: an argon `atom` (shells 2, 8, 8, nucleus "Ar") at (210, 200), label "argon: 2, 8, 8". Right: a potassium `atom` (shells 2, 8, 8, 1, nucleus "K") at (590, 200), label "potassium: 2, 8, 8, 1". Bottom: "Shell 3 holds up to 18. Why not 2, 8, 9?" (y 400, tone `unknown`).

**Body:**

In "Quantum numbers" you saw that shell 3 has 9 orbitals, so it can hold 18 electrons. Yet argon, with 2, 8, 8, ends a row of the periodic table, and potassium's 19th electron starts shell 4 instead of joining shell 3.

Why would an electron skip the empty room in shell 3? <b>The order in which orbitals fill</b> answers it, and it builds the whole periodic table.

**Callout (concept):** An atom's <b>electron configuration</b> lists how many electrons sit in each subshell, like $1s^2\,2s^2\,2p^6$ for neon.

**Changes:** `+ argon and potassium atoms` · `+ the question`

**Metrics:** el = potassium · e = 19 · conf = ? · unp = ?

### Step 2 · Carbon's 2p · predict

**Title:** Where do carbon's last two electrons go?

**Scene:** The atoms go. Top: "carbon: 6 electrons" (y 70). Middle: carbon's orbital boxes (`orbitalBoxes`, size 50, 1s 2s 2p with 2, 2, 0 electrons, x 253–547, y 190). Bottom: "2 electrons left for 2p: where do they go?" (y 310, tone `unknown`). After the answer 2p shows two up-arrows in separate boxes (Hund's rule), and the bottom reads "one in each box, same spin" (tone `result`) with "they repel, so they spread out" (y 350).

**Body:**

Before potassium, start small. Carbon has 6 electrons. Two fill the 1s orbital and two fill 2s. The last two go into 2p, which has three boxes (orbitals) of the same energy. How do they sit?

After the reveal:

<b>One in each box, with the same spin.</b> Electrons repel each other, so they spread out over empty orbitals of equal energy before they pair up. This is <b>Hund's rule</b>. It is like passengers on a bus taking an empty double seat before sitting next to a stranger.

**Callout (warn):** Don't pair electrons in a subshell until every box in it has one. In 2p, pairing starts only with the fourth electron, in oxygen.

**Changes:** `− argon and potassium` · `+ carbon's orbital boxes` · `~ (after you answer) the two 2p electrons`

**Metrics:** el = carbon · e = 6 · conf = ? · unp = ? (after the answer: conf = 1s² 2s² 2p² · unp = 2)

**Interaction:** `predict`: "Where do carbon's two 2p electrons go?" Choices: (a) "Both in the first box, as a pair" (b) "One in each of two boxes, same spin" ✔ (c) "One in each of two boxes, opposite spins". Hint for (a): "That box would be full while two boxes of the same energy stay empty. Electrons repel, so they avoid sharing while an empty box is free." Hint for (c): "Separate boxes is right. But electrons alone in boxes of one subshell point the same way: that arrangement has the lowest energy."

### Step 3 · The energy ladder · explore

**Title:** Electrons fill the lowest energy first

**Scene:** The carbon boxes go. Left: an energy arrow (`segment`, x 60, y 410 up to y 60) labelled "energy" (y 40). An energy ladder of subshells, each its own `orbitalBoxes` (size 30): 1s (x 100, y 380), 2s (100, 318), 2p (170, 290), 3s (100, 232), 3p (170, 204), 4s (100, 155), 3d (290, 130), 4p (170, 92). Right: the element name (x 620, y 110, size 22), its configuration (y 190, size 20), and "fill from the bottom up, 2 per box" (y 300, tone `muted`). A slider sets the number of electrons.

**Body:**

Electrons go into the <b>lowest-energy subshell that has room</b>, two to an orbital with opposite spins (Pauli's rule) and spread out by Hund's rule. This is the <b>aufbau principle</b>, from the German for "building up". Drag the slider to add electrons one at a time.

Watch electron 19. On the ladder, 4s sits <b>below</b> 3d, so potassium's last electron goes into 4s. The 3d subshell stays empty until scandium, element 21.

**Callout (tip):** Write each subshell with its electrons as a superscript: $3p^5$ means 5 electrons in the 3p subshell.

**Changes:** `− carbon's boxes` · `+ energy ladder of subshells` · `+ slider: electrons`

**Metrics:** el = sodium · e = 11 · conf = 1s² 2s² 2p⁶ 3s¹ · unp = 1 (live for each element from hydrogen to calcium, e.g. 19 → potassium · 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ · 1)

**Interaction:** `slider`: electrons, 1 to 20, step 1, starts at 11. The ladder fills, and the name, configuration and metrics update.

### Step 4 · Why 4s first? · derive

**Title:** Why 4s comes before 3d

**Scene:** The ladder stays, filled for potassium (19 electrons); the name and configuration go. Right: a `table` (x 475, y 50, rows 36 high): "subshell" · "$n$" · "$l$" · "$n + l$"; 3s · 3 · 0 · 3; 3p · 3 · 1 · 4; 4s · 4 · 0 · 4; 3d · 3 · 2 · 5; 4p · 4 · 1 · 5; 5s · 5 · 0 · 5, the 4s row highlighted. Below: "lower $n + l$ fills first" (y 335), "a tie goes to the lower $n$" (y 365), "4s: $4 + 0 = 4$, 3d: $3 + 2 = 5$" (y 405, tone `result`).

**Body:**

A subshell's energy depends on both $n$ and $l$. A rule that fits the order: <b>add $n + l$; the lower total fills first</b>, and when two totals tie, the one with the lower $n$ goes first. For 4s, $4 + 0 = 4$. For 3d, $3 + 2 = 5$. So 4s fills first.

Why? The 4s cloud has small parts that dip in close to the nucleus, inside the inner shells. There the electron feels almost the full pull of the nucleus, which lowers its energy below 3d in potassium and calcium.

**Callout (insight):** The same rule continues the order: 4p ($4 + 1 = 5$), then 5s ($5 + 0 = 5$), then 4d ($4 + 2 = 6$).

**Changes:** `~ the ladder shows potassium` · `+ table of n + l`

**Metrics:** el = potassium · e = 19 · conf = 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ · unp = 1

### Step 5 · Shorthand · technique

**Title:** A shortcut: the noble-gas core

**Scene:** The ladder and table go. Top: the element and its electrons, e.g. "sodium: 11 electrons" (y 60), and its full configuration (y 110, size 20). Middle: a core `rect` (x 180–300, y 165–225) with "[Ne]" inside and "10 electrons, as in neon" under it (y 250); beside it the outer `orbitalBoxes` (size 40, x 350, y 195): 3s and 3p for sodium and phosphorus, 3d and 4s for potassium and iron. Bottom: the short form, e.g. "$[\text{Ne}]\,3s^1$" (y 320, size 24), and "core = the noble gas before it" (y 370, tone `muted`). A toggle picks sodium, phosphorus, potassium or iron.

**Body:**

Every atom after neon starts $1s^2\,2s^2\,2p^6$, so chemists write that core as <b>[Ne]</b>, and the core of every atom after argon as [Ar]. Only the outer electrons are written out, and they are the ones that react. Switch between the four atoms.

Iron has 26 electrons. After the argon core it fills 4s and then puts 6 electrons into 3d. Hund's rule spreads them out: one pair and four unpaired.

**Callout (warn):** 4s fills before 3d, but once 3d holds electrons, 4s is the higher of the two. So when iron forms ions it loses its <b>4s electrons first</b>: $\ce{Fe^2+}$ is $[\text{Ar}]\,3d^6$, not $[\text{Ar}]\,3d^4\,4s^2$.

**Changes:** `− ladder and table` · `+ the core and the outer boxes` · `+ toggle: atom`

**Metrics:** el = sodium · e = 11 · conf = [Ne] 3s¹ · unp = 1 (live: phosphorus · 15 · [Ne] 3s² 3p³ · 3; potassium · 19 · [Ar] 4s¹ · 1; iron · 26 · [Ar] 3d⁶ 4s² · 4)

**Interaction:** `toggle`: "Na", "P", "K", "Fe" (starts at Na). The heading, full configuration, core, boxes, short form and metrics update.

### Step 6 · The blocks · insight

**Title:** The periodic table is the filling order

**Scene:** The core and boxes go. A `periodicTable` (full layout, periods 1–4, cell 38, coloured by block, group labels) at (58, 70), so it spans x 58–742, y 70–222. Under the table (y 255): "s-block" under groups 1–2, "d-block" under groups 3–12, "p-block" under groups 13–18, each in its block's tone. Below: "row 4: 4s (2) + 3d (10) + 4p (6) = 18 elements" (y 310), "rows 2 and 3: s (2) + p (6) = 8" (y 350), "row 1: 1s only = 2" (y 390).

**Body:**

Lay the elements out in order of their electrons and the table appears. Each row (period) starts a new s subshell. The two left-hand columns are the <b>s-block</b>, where the last electron goes into an s orbital. The six right-hand columns are the <b>p-block</b>, and the ten in the middle are the <b>d-block</b>.

Row 4 has 18 elements because it fills 4s (2 electrons), then 3d (10), then 4p (6). Rows 2 and 3 have no d subshell to fill, so they have 8. A few d-block atoms, such as chromium and copper, bend the order slightly; you will meet them with the d-block.

**Callout (concept):** An element's block and row tell you its outer configuration: sulfur is in row 3, fourth column of the p-block, so it ends $3p^4$.

**Changes:** `− the core and boxes` · `+ the periodic table coloured by block` · `+ row lengths`

**Metrics:** el = rows 1–4 · e = 1 to 36 · conf = s, p, d blocks · unp = —

### Step 7 · Your turn · technique

**Title:** How many unpaired electrons does sulfur have?

**Scene:** The table goes. Top: "sulfur (sulphur): 16 electrons" (y 60). Middle: sulfur's `orbitalBoxes` (size 40, 1s 2s 2p 3s 3p with 2, 2, 6, 2, 0 electrons, x 176–624, y 180), 3p highlighted. Bottom: "$1s^2\,2s^2\,2p^6\,3s^2\,3p^{?}$" (y 290). After the answer 3p fills with 4 electrons (three up, one paired), the line reads "$1s^2\,2s^2\,2p^6\,3s^2\,3p^4 = [\text{Ne}]\,3s^2\,3p^4$" and "3p: one pair and 2 unpaired" appears (y 340, tone `result`).

**Body:**

Sulfur has 16 electrons. Filling the ladder, $1s^2\,2s^2\,2p^6\,3s^2$ uses 12 of them. Where do the last 4 go, and how many electrons end up alone in a box (unpaired)?

After the reveal:

The last 4 go into <b>3p</b>: one in each of the three boxes, then the fourth pairs up. That leaves <b>2 unpaired electrons</b>. Sulfur is $[\text{Ne}]\,3s^2\,3p^4$.

**Callout (tip):** Unpaired electrons are the ones an atom can share in bonds. Sulfur's two explain why it forms $\ce{H2S}$, as oxygen forms $\ce{H2O}$.

**Changes:** `− the periodic table` · `+ sulfur's boxes, 3p empty` · `~ (after you answer) 3p fills`

**Metrics:** el = sulfur · e = 16 · conf = ? · unp = ? (after the answer: conf = [Ne] 3s² 3p⁴ · unp = 2)

**Interaction:** `input`: "Unpaired electrons in sulfur: …" Answer 2, tolerance 0. Hint for 4: "That is the number of 3p electrons. Three go one per box; the fourth pairs up." Hint for 0: "Pairs form only once every box in the subshell has one. 3p has 4 electrons in 3 boxes." Hint for 6: "That is all the outer electrons, $3s^2\,3p^4$. Count only electrons alone in a box." Any other answer: "Fill 3p by Hund's rule: one in each of the three boxes, then the fourth pairs up. How many are left alone?"

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Top: "1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p" (y 60, size 20). Middle: neon's `orbitalBoxes` (size 40, 1s 2s 2p with 2, 2, 6, x 278–522, y 140), and "neon: $1s^2\,2s^2\,2p^6$" (y 212). Below: a `panel` "Three filling rules" (x 120–680, y 245): "Aufbau: lowest energy first", "Pauli: at most 2 per orbital, opposite spins", "Hund: spread out before pairing".

**Body:**

- Electrons fill the <b>lowest-energy</b> subshell with room first (aufbau): 1s, 2s, 2p, 3s, 3p, <b>4s, 3d</b>, 4p.
- <b>Pauli:</b> at most 2 electrons per orbital, with opposite spins.
- <b>Hund:</b> in a subshell, electrons take empty boxes one at a time, with the same spin, before pairing.
- Write it in full, $1s^2\,2s^2\,2p^6\,3s^1$, or with a noble-gas core, $[\text{Ne}]\,3s^1$.
- The s, p and d blocks of the periodic table show which subshell is filling.

**Callout (next):** Next: how much energy it takes to pull the outermost electron off an atom, and how that energy reveals the shells and subshells you have filled.

**Changes:** `− sulfur's boxes` · `+ the filling order` · `+ neon's boxes` · `+ the three rules`

**Metrics:** el = any atom · e = Z · conf = aufbau, Pauli, Hund · unp = Hund

## Recap

- Aufbau: fill the lowest-energy subshell first: 1s 2s 2p 3s 3p 4s 3d 4p.
- Lower $n + l$ fills first; a tie goes to the lower $n$ (so 4s before 3d).
- Pauli: 2 electrons per orbital, opposite spins. Hund: spread out before pairing.
- Noble-gas core: sodium is $[\text{Ne}]\,3s^1$; iron is $[\text{Ar}]\,3d^6\,4s^2$, and loses 4s first.
- The s, p and d blocks of the table match the subshell being filled.

## Practice

1. Write the electron configuration of nitrogen (7 electrons). — **Answer:** $1s^2\,2s^2\,2p^3$ — _Why:_ $2 + 2 + 3 = 7$, filling 1s, 2s, then 2p.
2. How many unpaired electrons does oxygen (8 electrons) have? — **Answer:** 2 — _Why:_ $2p^4$: three electrons go one per box, the fourth pairs up, leaving 2 alone.
3. Write calcium (20 electrons) with a noble-gas core. — **Answer:** $[\text{Ar}]\,4s^2$ — _Why:_ after argon's 18, the next two go into 4s, which is lower than 3d.
4. Write chlorine (17 electrons) in full and in short. — **Answer:** $1s^2\,2s^2\,2p^6\,3s^2\,3p^5$; $[\text{Ne}]\,3s^2\,3p^5$ — _Why:_ $2 + 2 + 6 + 2 + 5 = 17$.
5. Iron is $[\text{Ar}]\,3d^6\,4s^2$. Write the configuration of the $\ce{Fe^3+}$ ion. — **Answer:** $[\text{Ar}]\,3d^5$ — _Why:_ it loses the two 4s electrons first, then one 3d electron: $26 - 3 = 23 = 18 + 5$.

## Visuals needed

- `atom`: argon (2, 8, 8) and potassium (2, 8, 8, 1).
- `orbitalBoxes`: carbon (Hund's rule reveal), an energy ladder of eight separate subshells (1s to 4p) filling with a slider, the outer boxes after a noble-gas core, sulfur, neon.
- `periodicTable`: full layout, periods 1–4, coloured by block, with group labels.
- `table` for $n + l$; `rect` for the noble-gas core; `panel` for the three rules.

## Next up

`ionisation-energy`: the energy needed to remove the outermost electron rises and falls with the configurations built here, and its jumps reveal the shells.
