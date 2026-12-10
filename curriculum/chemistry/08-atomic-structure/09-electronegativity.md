---
id: electronegativity
module: 08-atomic-structure
title: 'Electronegativity: who pulls harder'
summary: In a covalent bond two atoms share a pair of electrons, like two teams on one rope. Electronegativity tells you which atom pulls harder, and by how much.
level: intermediate
minutes: 9
requires: [ionisation-energy, atomic-radius]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Electronegativity: who pulls harder

## Why this matters

In hydrogen chloride the two atoms share a pair of electrons, but they don't share it fairly. Electronegativity puts a number on how hard each atom pulls. The difference between two atoms tells you whether a bond is shared equally, shared unequally, or not shared at all, which decides how molecules stick together, dissolve and react.

## Goals

1. Define electronegativity and read values on the Pauling scale (ticks at step 2)
2. Describe how electronegativity changes across a period and down a group (ticks at step 3)
3. Explain the trends with core charge and distance (ticks at step 4)
4. Use the electronegativity difference to say where a shared pair sits (ticks at step 6)
5. Calculate the electronegativity difference for a bond (ticks at step 7)

## Misconceptions this lesson fixes

- **The noble gases, at the far right, are the most electronegative** → they hardly form bonds, so they have no electronegativity value (step 3).
- **The element further right always pulls harder** → oxygen (3.5) out-pulls chlorine (3.0), because its shared pair is one shell closer (step 5).
- **Covalent bonds always share electrons equally** → only between identical atoms; otherwise the pair sits nearer the more electronegative atom (step 6).

## Metrics (HUD)

| key  | label             | meaning                      |
| ---- | ----------------- | ---------------------------- |
| a    | Atoms             | the atoms being compared     |
| en   | Electronegativity | Pauling values (no unit)     |
| diff | Difference        | bigger value − smaller value |
| bond | Shared pair       | where the shared pair sits   |

Checked (python3). Pauling electronegativities to 1 decimal place, the same values as the other chemistry lessons: H 2.1; Li 1.0, Be 1.5, B 2.0, C 2.5, N 3.0, O 3.5, F 4.0; Na 0.9, Mg 1.2, Al 1.5, Si 1.8, P 2.1, S 2.5, Cl 3.0; K 0.8, Ca 1.0, Ga 1.6, Ge 1.8, As 2.0, Se 2.4, Br 2.8; Rb 0.8, I 2.5, Cs 0.7. Differences: H–H 0.0, H–Cl 0.9, Na–Cl 2.1, O–Cl 0.5, O–H 1.4, H–F 1.9, C–H 0.4, C–O 1.0, N–P 0.9. Core charges: F and Cl $9 - 2 = 17 - 10 = +7$, O $8 - 2 = +6$, Na $11 - 10 = +1$. Radii (as in "Atomic and ionic radius"): F 64 pm, Cl 99 pm, drawn at 0.6 units per pm (38, 59). Shared pair drawn at $x = 400 + 120 \times \Delta / 2.1$: 0 → 400, 0.9 → 451, 2.1 → 520.

## Storyboard

### Step 1 · Tug of war · problem

**Title:** Who pulls the shared pair harder?

**Scene:** A hydrogen atom (`circle` r 32 at (260, 210), "H" above it at y 150) and a chlorine atom (r 52 at (540, 210), "Cl" above at y 140), with the shared pair (two small blue `counter`s at (400, 200) and (400, 220)) between them, "shared pair" above it (y 170) and "?" below (y 255, tone `unknown`). Arrows (`segment`) pulling outwards from each atom's far side. Bottom: "Does the pair stay in the middle?" (y 380, tone `unknown`). Not to scale.

**Body:**

In a hydrogen chloride molecule, H–Cl, the two atoms share a pair of electrons. That shared pair is the bond. Both nuclei pull on it, like two teams pulling on one rope in a tug of war.

Do they pull equally, so the pair sits in the middle? Or does one atom win? To answer, you need a number for <b>how hard each atom pulls</b>.

**Callout (concept):** The pull an atom has on a shared pair of electrons is its <b>electronegativity</b>.

**Changes:** `+ hydrogen and chlorine` · `+ the shared pair, position unknown`

**Metrics:** a = H, Cl · en = ? · diff = ? · bond = ?

### Step 2 · Pauling's scale · insight

**Title:** A number for the pull: the Pauling scale

**Scene:** The atoms go. A `periodicTable` (main layout, periods 1–4, cell 56, blank cells, shaded by electronegativity ÷ 4) at (176, 60), so it spans x 176–624, y 60–284. In each cell its symbol (y − 10) and value (y + 12): H 2.1; Li 1.0, Be 1.5, B 2.0, C 2.5, N 3.0, O 3.5, F 4.0; Na 0.9, Mg 1.2, Al 1.5, Si 1.8, P 2.1, S 2.5, Cl 3.0; K 0.8, Ca 1.0, Ga 1.6, Ge 1.8, As 2.0, Se 2.4, Br 2.8; noble gases "—". Below: "fluorine 4.0 is the strongest puller" (y 330), "noble gases: no value" (y 370, tone `muted`).

**Body:**

The <b>electronegativity</b> of an atom is how strongly it pulls the shared pair of electrons in a bond towards itself. In 1932 Linus Pauling worked out numbers for it from the energies of bonds. On his scale fluorine, the strongest puller, is 4.0 and caesium (cesium), the weakest, is 0.7.

Chlorine is 3.0 and hydrogen is 2.1, so in H–Cl the chlorine pulls harder. Electronegativity has no unit: it only compares atoms.

**Callout (concept):** These are Pauling's values to one decimal place, the same ones used in every lesson of this course.

**Changes:** `− hydrogen and chlorine` · `+ table of electronegativities`

**Metrics:** a = H, Cl · en = 2.1, 3.0 · diff = ? · bond = ?

### Step 3 · Across and down · explore

**Title:** How electronegativity changes across and down

**Scene:** The table goes. A heading (y 50), e.g. "period 2: lithium → fluorine". A bar `chart` (x 140, y 100, w 520, h 240, max 4, ticks 1, each value to 1 decimal place above its bar) of the chosen row or column: period 2 Li 1.0 … F 4.0; period 3 Na 0.9 … Cl 3.0; group 17 F 4.0, Cl 3.0, Br 2.8, I 2.5; group 1 Li 1.0, Na 0.9, K 0.8, Rb 0.8, Cs 0.7. Bottom: "across: rises" or "down: falls" (y 400, tone `result`). A toggle picks the row or column.

**Body:**

Switch between two rows and two columns of the table. Across a period, electronegativity <b>rises</b>, from lithium 1.0 to fluorine 4.0. Down a group, it <b>falls</b>, from fluorine 4.0 to iodine 2.5, and from lithium 1.0 to caesium 0.7.

So the strongest pullers are at the top right of the table, and the weakest at the bottom left.

**Callout (warn):** Neon and argon, at the far right, are not the most electronegative. Noble gases hardly ever form bonds, so they have no shared pair to pull, and no value at all.

**Changes:** `− the table` · `+ bar chart of one row or column` · `+ toggle: period 2, period 3, group 17, group 1`

**Metrics:** a = Li → F · en = 1.0 → 4.0 · diff = ? · bond = ? (live: period 3 → Na → Cl · 0.9 → 3.0; group 17 → F → I · 4.0 → 2.5; group 1 → Li → Cs · 1.0 → 0.7)

**Interaction:** `toggle`: "period 2", "period 3", "group 17", "group 1" (starts at period 2). The heading, bars, trend and metrics update.

### Step 4 · Why? · derive

**Title:** Core charge and distance set the pull

**Scene:** The chart goes. Two atoms drawn as a core and an outer shell (`atom`, one shell of 8 electrons including the shared pair, nucleus showing the core charge, shell radius 0.6 × the atomic radius): fluorine ("+7", radius 38) at (220, 180) and chlorine ("+7", radius 59) at (560, 180). A radius arrow (`segment`) from each nucleus to its shell, labelled "64 pm" and "99 pm". Labels: "fluorine: 4.0", "chlorine: 3.0". Below: "same core charge +7: closer pair → stronger pull" (y 340), "across a period: bigger core charge → stronger pull" (y 385, tone `result`).

**Body:**

A shared pair sits in an atom's outer shell, so it feels the same <b>core charge</b> as the atom's own outer electrons (protons minus inner electrons). Fluorine and chlorine both have a core charge of +7. But fluorine's outer shell is shell 2, only 64 pm out, while chlorine's is shell 3, 99 pm out. The closer pair is pulled harder: 4.0 against 3.0.

Across a period the shell stays the same while the core charge rises: sodium's is +1, chlorine's +7. So chlorine (3.0) pulls far harder than sodium (0.9).

**Callout (insight):** Electronegativity follows the same pull as ionisation energy and size: small atoms with a big core charge pull hardest. That puts fluorine at the top.

**Changes:** `− the chart` · `+ fluorine and chlorine as core + outer shell` · `+ their radii`

**Metrics:** a = F, Cl · en = 4.0, 3.0 · diff = 1.0 · bond = —

### Step 5 · O or Cl? · predict

**Title:** Oxygen or chlorine: which pulls harder?

**Scene:** The atoms go. Two cards (`rect`s, x 150–350 and 450–650, y 90–270) with the big symbol (y 150, size 36) and "group 16, period 2" / "group 17, period 3" (y 205), and the value "?" (y 245, tone `unknown`). After the answer the values become "3.5" and "3.0", the oxygen card is outlined in the `result` tone, and "core +6, shell 2" / "core +7, shell 3" (y 300) and "the closer pair wins" (y 370, tone `result`) appear.

**Body:**

Chlorine is in group 17, one column further right than oxygen in group 16. Oxygen is in period 2, one row higher than chlorine in period 3. Which one pulls a shared pair harder?

After the reveal:

<b>Oxygen, 3.5 against 3.0.</b> Chlorine has the bigger core charge (+7 against +6), but its shared pair sits in shell 3, one shell further out than oxygen's. Here distance wins: oxygen is the second most electronegative element, after fluorine.

**Callout (tip):** The top four: fluorine 4.0, oxygen 3.5, then nitrogen and chlorine, both 3.0.

**Changes:** `− fluorine and chlorine` · `+ cards for oxygen and chlorine` · `~ (after you answer) their values`

**Metrics:** a = O, Cl · en = ? · diff = ? · bond = — (after the answer: en = 3.5, 3.0 · diff = 0.5)

**Interaction:** `predict`: "Which pulls a shared pair harder?" Choices: (a) "chlorine: it is further right" (b) "oxygen" ✔ (c) "they pull equally". Hint for (a): "Further right means a bigger core charge, but chlorine's outer shell is one shell further out. Which matters more here?" Hint for (c): "Their core charges and their distances are both different. Compare how far out each shared pair sits."

### Step 6 · Who gets the pair? · explore

**Title:** The difference decides where the pair sits

**Scene:** The cards go. Two atoms (not to scale): left atom (`circle` at (260, 210), H r 32 or Na r 60) and right atom (r 52 at (540, 210)), symbols above them (y 135), the shared pair (two blue `counter`s at $x = 400 + 120 \times \Delta / 2.1$, y 200 and 220). Under the atoms (y 290): "δ+" and "δ−" for H–Cl, "$\ce{Na+}$" and "$\ce{Cl-}$" for Na–Cl. Below: "difference: 0.9" (y 340), and the verdict "shared equally" / "shared unequally: a polar bond" / "pair handed over: ions" (y 385, tone `result`). A toggle picks H–H, H–Cl or Na–Cl.

**Body:**

The <b>difference</b> in electronegativity decides where the shared pair sits. Switch between the three bonds. In H–H the difference is 0, so the pair sits in the middle. In H–Cl it is $3.0 - 2.1 = 0.9$: the pair sits nearer chlorine, which becomes slightly negative (δ−) and leaves hydrogen slightly positive (δ+). The Greek letter δ (delta) means "a little". Such a bond is <b>polar</b>.

In sodium chloride the difference is $3.0 - 0.9 = 2.1$. Chlorine takes the pair completely, and the atoms become ions, $\ce{Na+}$ and $\ce{Cl-}$: an ionic bond.

**Callout (tip):** As a rough guide, a difference above about 2 gives ionic bonding. There is no sharp line: bonds run smoothly from shared equally to handed over.

**Changes:** `− the cards` · `+ two atoms and their shared pair` · `+ toggle: H–H, H–Cl, Na–Cl`

**Metrics:** a = H, Cl · en = 2.1, 3.0 · diff = 0.9 · bond = nearer Cl (live: H–H → H, H · 2.1, 2.1 · 0.0 · in the middle; Na–Cl → Na, Cl · 0.9, 3.0 · 2.1 · on Cl: ions)

**Interaction:** `toggle`: "H–H", "H–Cl", "Na–Cl" (starts at H–Cl). The left atom, the pair's position, the charges, the difference, the verdict and the metrics update.

### Step 7 · Your turn · technique

**Title:** How unequal is the O–H bond in water?

**Scene:** The atoms go. A water `molecule` (ball mode, spread 2) at (400, 170). Right: "O: 3.5" (x 660, y 140) and "H: 2.1" (x 660, y 180). Bottom: "difference = ?" (y 330, tone `unknown`). After the answer the oxygen gets "δ−" and each hydrogen "δ+", and the line reads "difference = 3.5 − 2.1 = 1.4: polar, O is δ−" (tone `result`).

**Body:**

Water is $\ce{H2O}$: one oxygen atom bonded to two hydrogen atoms. Oxygen's electronegativity is 3.5 and hydrogen's is 2.1. What is the electronegativity difference in each O–H bond?

After the reveal:

$3.5 - 2.1 =$ <b>1.4</b>. Both O–H bonds are strongly polar: oxygen pulls each shared pair towards itself, so it is δ− and each hydrogen is δ+. These small charges are why water molecules cling to each other so strongly.

**Callout (tip):** Always take the smaller value from the bigger one: a difference is never negative.

**Changes:** `− H–Cl and Na–Cl` · `+ a water molecule and the two values` · `~ (after you answer) δ+ and δ−`

**Metrics:** a = O, H · en = 3.5, 2.1 · diff = ? · bond = ? (after the answer: diff = 1.4 · bond = nearer O)

**Interaction:** `input`: "Electronegativity difference in O–H: …" Answer 1.4, tolerance 0.05. Hint for 5.6: "That is the sum. The difference is the bigger value minus the smaller." Hint for −1.4: "Take the smaller value from the bigger one, so the difference is positive." Hint for 0.5: "That is oxygen against chlorine. Here the partner is hydrogen, 2.1." Any other answer: "Subtract: oxygen's 3.5 minus hydrogen's 2.1."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** A `periodicTable` (main layout, periods 1–4, cell 46, shaded by electronegativity ÷ 4, F highlighted) at (216, 70), spanning x 216–584, y 70–254. An arrow under it (`segment`, x 216–584, y 285) with "across a period: rises" (y 310), and an arrow up its left side (x 195, y 250 to 75) with "up a group:" and "rises" (x 110, y 150 and 175). Bottom: "difference: 0 shared equally · about 0.5–2 polar · above about 2 ionic" (y 370), "noble gases: no value" (y 410, tone `muted`).

**Body:**

- <b>Electronegativity</b> is how strongly an atom pulls a shared pair of electrons towards itself (Pauling scale, no unit).
- It <b>rises across a period</b> (bigger core charge) and <b>falls down a group</b> (shared pair further out).
- Fluorine is the highest (4.0), then oxygen (3.5); caesium is the lowest (0.7). Noble gases have no value.
- The <b>difference</b> decides the bond: 0 shared equally, in between polar (δ+ and δ−), above about 2 ionic.

**Callout (next):** Next: walk across period 3 from sodium to argon and watch radius, ionisation energy and electronegativity change together, and with them the elements and their oxides.

**Changes:** `− the water molecule` · `+ periodic table shaded by electronegativity` · `+ the trends and the bond guide`

**Metrics:** a = any two · en = up across, down a group falls · diff = sets the bond · bond = nearer the bigger value

## Recap

- Electronegativity: the pull of an atom on a shared pair (Pauling scale, F = 4.0 highest).
- Rises across a period, falls down a group; top right pulls hardest.
- Same causes as ionisation energy: core charge and distance.
- The difference sets the bond: equal sharing, polar, or ionic.

## Practice

1. Which is more electronegative, nitrogen or phosphorus? — **Answer:** nitrogen (3.0 against 2.1) — _Why:_ same group, same core charge (+5), but nitrogen's outer shell is one shell closer.
2. In a C–O bond, which atom is δ−? — **Answer:** oxygen — _Why:_ oxygen 3.5 is bigger than carbon 2.5 (difference 1.0), so the pair sits nearer oxygen.
3. What is the electronegativity difference in H–F? — **Answer:** 1.9 — _Why:_ $4.0 - 2.1 = 1.9$.
4. Why does argon have no electronegativity value? — **Answer:** it hardly ever forms bonds — _Why:_ electronegativity is the pull on a shared pair, and argon has none to pull.
5. Put C–H, O–H and H–F in order, least polar first. — **Answer:** C–H (0.4), O–H (1.4), H–F (1.9) — _Why:_ $2.5 - 2.1 = 0.4$, $3.5 - 2.1 = 1.4$, $4.0 - 2.1 = 1.9$; a bigger difference means a more unequal share.

## Visuals needed

- `circle`: hydrogen, chlorine and sodium with a shared pair (two small circles) that slides with the electronegativity difference.
- `periodicTable` (main layout, blank cells, `heat`) with symbol and value `text`s placed by `cellCentre`; shaded recap table.
- `chart`: one row or column of electronegativities, switched by a toggle.
- `atom`: fluorine and chlorine as core + outer shell with radius arrows.
- `molecule`: water (ball mode) with δ+ and δ− `charges`.
- `rect` cards for oxygen and chlorine.

## Next up

`period-3-trends`: radius, ionisation energy and electronegativity all change together across period 3, and they explain how the elements and their oxides change from sodium to argon.
