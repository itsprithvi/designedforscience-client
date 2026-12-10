---
id: why-atoms-bond
module: 03-bonding
title: 'Why atoms bond: the full outer shell'
summary: Almost every atom around you is joined to others, but the helium in a balloon never is. The outer shell explains both.
level: beginner
minutes: 8
requires: [noble-gases, electron-shells]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Why atoms bond: the full outer shell

## Why this matters

Water, salt, sugar, air and your own body are made of atoms joined to other atoms. The helium in a party balloon is different: its atoms float about alone and never join anything. One idea, the full outer shell, explains why most atoms bond and a few never do. Every later lesson on bonding starts from it.

## Goals

1. See that the noble gases have full outer shells and almost never react (ticks at step 2)
2. Count the outer electrons of any of the first 20 elements (ticks at step 3)
3. Work out the fewest electrons an atom must lose or gain to get a full outer shell (ticks at step 5)
4. Explain why sodium loses one electron and not two (ticks at step 6)
5. Name the three ways atoms reach full outer shells: give and take, share, pool (ticks at step 7)

## Misconceptions this lesson fixes

- **An atom that loses an electron turns into a different element** → sodium that loses one electron has neon's arrangement but still 11 protons, so it is still sodium (step 4).
- **Atoms want or need a full shell** → atoms don't want anything; a full outer shell is a low-energy arrangement, and things settle into low energy, like a ball rolling downhill (step 6).
- **Sodium could as easily gain 7 electrons** → moving 1 electron is far easier than moving 7, and a second electron would have to come out of a full shell (steps 4 and 6).

## Metrics (HUD)

| key    | label            | meaning                                                |
| ------ | ---------------- | ------------------------------------------------------ |
| outer  | Outer electrons  | electrons in the outer shell                           |
| full   | Full outer shell | whether the outer shell is already full                |
| change | Fewest to move   | the fewest electrons to lose or gain to fill the shell |

Checked values (python3): shells from the 2, 8, 8 model (`shellsOf`, Z = 1–20): Na 2, 8, 1; Cl 2, 8, 7; O 2, 6; C 2, 4; Ca 2, 8, 8, 2. Fewest to move = outer electrons if 1–3 (lose), 8 − outer if 5–7 (gain), 4 either way; hydrogen 1 either way (its full shell holds 2). Sodium's measured ionisation energies: 1st 496 kJ/mol, 2nd 4562 kJ/mol; 4562 ÷ 496 = 9.2, "about 9 times as much".

## Storyboard

### Step 1 · Alone or joined? · problem

**Title:** Why do most atoms join up, but not helium?

**Scene:** Three pictures in a row. Left: a balloon (`circle`, centre (140, 140), r 70, tone blue, with a string `segment` down to y 300) holding three small `counter`s marked "He", spread apart; caption `text` "helium" and "$\ce{He}$" under it. Middle: a water molecule (`molecule` preset water, ball mode, at (400, 160)); caption "water" and "$\ce{H2O}$". Right: a 4 × 4 checkerboard of salt `counter`s (accent and teal, r 11) at (610, 120); caption "salt" and "$\ce{NaCl}$". At the bottom: `text` "Joined to other atoms, or alone. Why?"

**Body:**

Look around you. Water, salt, sugar and air are all made of atoms <b>joined to other atoms</b>. A water molecule is two hydrogen atoms joined to one oxygen atom.

The helium in a balloon is different. Its atoms float about alone. Helium almost never joins any other atom. What makes helium so different?

**Callout (concept):** A bond is what holds two atoms together. In this module you meet the three main kinds.

**Changes:** `+ helium balloon` · `+ water molecule` · `+ salt crystal` · `+ the question`

**Metrics:** outer = ? · full = ? · change = ?

### Step 2 · The noble gases · explore

**Title:** The loners all have full outer shells

**Scene:** The three pictures go. Three Bohr `atom`s in a row at y 190, outer shell outlined in green (tone result): helium [2] at x 140, neon [2, 8] at x 380, argon [2, 8, 8] at x 630. Under each: name and arrangement (`text` "helium: 2", "neon: 2, 8", "argon: 2, 8, 8"). At the bottom: `text` "Every outer shell is full."

**Body:**

Helium, neon and argon are <b>noble gases</b>, the elements of group 18. They almost never react. Helium and neon form no stable compounds at all.

Look at their electrons. The <b>outer shell</b>, the shell farthest from the nucleus, is full in every one. The first shell is full with 2 electrons. In our 2, 8, 8 model, each shell after it is full with 8.

**Callout (concept):** The outer-shell electrons are the ones that meet other atoms, so they decide how an atom bonds. A later lesson refines shells into orbitals; the counting stays the same.

**Changes:** `− balloon, water and salt` · `+ helium, neon and argon atoms` · `~ outer shells outlined`

**Metrics:** outer = 2 (helium) · full = yes · change = none

### Step 3 · Count the outer shell · explore

**Title:** Every other atom has a gap to fill

**Scene:** The noble gases go. Left: one Bohr `atom` at (190, 235) with `shellsOf(Z)`, nucleus showing its symbol, outer shell outlined (accent); above it `text` "Z = 11: sodium"; under it `text` "2, 8, 1". Right: a small `periodicTable` (main groups, periods 1–4, cell 40) at (420, 40) with the chosen element highlighted. Under it a `panel` (x 420, y 232, w 340): "Outer electrons: 1", "Full outer shell holds: 8", "Fewest to move: lose 1".

**Body:**

Slide through the first 20 elements. Watch the outer shell. Only helium, neon and argon have it full. <b>Every other atom has a gap</b>, or a few lonely electrons in a new shell.

An atom can reach a full outer shell in two ways. It can <b>lose</b> the electrons in its outer shell, so the full shell under it becomes the outside. Or it can <b>gain</b> electrons until the outer shell holds 8.

**Callout (tip):** Hydrogen's only shell is the first one, so hydrogen is full with 2 electrons, not 8.

**Changes:** `− the noble gases` · `+ one atom you choose` · `+ periodic table` · `+ outer-shell panel` · `+ slider for the atomic number`

**Metrics:** outer = 1 · full = no · change = lose 1 (live: e.g. Z = 8 oxygen → 6 · no · gain 2; Z = 10 neon → 8 · yes · none; Z = 6 carbon → 4 · no · gain or lose 4)

**Interaction:** `slider`: atomic number Z, 1–20 (starts at 11). The atom, its name and arrangement, the highlighted cell, the panel and the metrics update live. Fewest to move: 1–3 outer electrons → "lose n"; 5–7 → "gain 8 − n"; 4 → "gain or lose 4"; full → "none"; hydrogen → "gain or lose 1".

### Step 4 · Sodium's choice · predict

**Title:** What is the easiest way for sodium to fill its shell?

**Scene:** The table and slider go. Left: a sodium `atom` [2, 8, 1] at (220, 225), nucleus "Na", outer shell outlined (accent). Right: a `panel` (x 430, y 120, w 330): "Lose 1: 2, 8, 1 → 2, 8", "Gain 7: 2, 8, 1 → 2, 8, 8", "Which is easier?". After the reveal: the atom shows [2, 8]; the lost electron (`counter`, blue, r 7) sits at (400, 110) with an arrow `segment` from the atom; `text` under the atom "2, 8 like neon" and "still 11 protons: still sodium".

**Body:**

Sodium is 2, 8, 1. It could lose its 1 outer electron. Or it could gain 7 more to make 8. Which happens?

After the reveal:

Sodium <b>loses one electron</b>. Moving 1 electron is far easier than moving 7. Its outer shell is now the full 2, 8 shell, the same arrangement as neon.

It is still sodium. It still has 11 protons, and the number of protons decides the element. With 11 protons and only 10 electrons it now carries a charge: you meet it as an ion in the next lesson.

**Changes:** `− periodic table and slider` · `+ a sodium atom` · `+ the two choices` · `~ (after you answer) sodium's outer electron leaves`

**Metrics:** outer = 1 · full = no · change = ? (after the reveal: change = lose 1)

**Interaction:** `predict`: "Sodium is 2, 8, 1. To get a full outer shell, it most easily…" Choices: (a) "gains 7 electrons to make 8" — hint: "Moving 7 electrons takes far more energy than moving 1." (b) "loses its 1 outer electron" ✔ (c) "loses 1 electron and becomes neon" — hint: "It gets neon's arrangement, 2, 8, but it still has 11 protons. The protons decide the element, so it is still sodium." (d) "does nothing: 1 electron already fills a shell" — hint: "Only the first shell is full with so few, and it needs 2. Sodium's outer shell is the third one, which is full with 8."

### Step 5 · The pattern · derive

**Title:** Count the electrons to move, group by group

**Scene:** The sodium picture goes. A `table` (x 35, y 70; columns 170 + 8 × 70; row height 44): header "Group | 1 | 2 | 13 | 14 | 15 | 16 | 17 | 18"; "Example | Na | Mg | Al | C | N | O | Cl | Ar"; "Outer electrons | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8"; "Fewest to move | lose 1 | lose 2 | lose 3 | 4 | gain 3 | gain 2 | gain 1 | none". Under it two `text` lines: "Left side, metals: lose electrons" (accent) and "Right side, non-metals: gain electrons" (teal).

**Body:**

The outer electrons follow the group number. Groups 1 and 2 have 1 and 2. Groups 13 to 18 have 3 to 8: take 10 off the group number.

Now count the cheapest way to a full shell. With 1, 2 or 3 outer electrons, <b>losing</b> them is fewer moves. With 5, 6 or 7, <b>gaining</b> 3, 2 or 1 is fewer. That is why metals, on the left, lose electrons and non-metals, on the right, gain them.

**Callout (insight):** Group 14 sits in the middle: carbon would have to move 4 electrons either way. It shares instead, as you will see.

**Changes:** `− sodium` · `+ table of groups: outer electrons and fewest to move`

**Metrics:** outer = 1 to 8 · full = only group 18 · change = lose 1–3 or gain 1–3

### Step 6 · Why not two? · prove

**Title:** The second electron costs nine times as much

**Scene:** The table goes. Left: two bars (`rect`) on a baseline `segment` (y 380): "1st electron" (x 120–200, height 30, tone accent) and "2nd electron" (x 260–340, height 280, tone error); value `text` above each: "1 unit" and "about 9 units"; axis caption "energy to pull it off". Right: a sodium `atom` [2, 8, 1] at (590, 210) with the inner 8-electron shell outlined (tone error); `text` under it "the 2nd electron would come from a full shell".

**Body:**

Scientists can measure the energy needed to pull electrons off sodium. Call the first one 1 unit of energy. Pulling off the <b>second</b> electron takes about <b>9 units</b>.

The second electron sits in the full shell, much closer to the nucleus, held far more tightly. So sodium gives up its one outer electron and stops there. The same counting explains why magnesium loses 2 and aluminium loses 3.

**Callout (warn):** Atoms don't "want" a full shell; they don't want anything. A full outer shell is a low-energy arrangement, and things settle into low energy, like a ball rolling downhill. "Wants a full shell" is only a shortcut.

**Changes:** `− the table` · `+ energy bars for the 1st and 2nd electron` · `+ sodium with its full inner shell outlined`

**Metrics:** outer = 1 · full = no · change = lose 1

### Step 7 · Three ways to fill · insight

**Title:** Give, share or pool

**Scene:** The bars go. A `toggle` with three cases; a `text` caption at the bottom names each.

- **Metal + non-metal:** a sodium `atom` [2, 8, 1] at (200, 200), its outer electron on the right, and a chlorine `atom` [2, 8, 7] at (520, 200); an arrow `segment` from sodium's outer electron to chlorine's gap. Caption "Give and take: ionic bond".
- **Non-metal + non-metal:** two hydrogen `atom`s [1] (r0 70) at (330, 210) and (450, 210), shells overlapping, both electrons inside the overlap. Caption "Share: covalent bond".
- **Metal + metal:** six metal ions (`counter`, accent, r 24, "+") in two rows with eight small electrons (`counter`, blue, r 7) scattered between them. Caption "Pool: metallic bond".

**Body:**

Atoms reach full outer shells in three ways. A metal can <b>give</b> electrons to a non-metal that takes them. Two non-metals, which both gain, can <b>share</b> electrons instead. Metal atoms can <b>pool</b> their outer electrons into a sea shared by all.

Switch between the three. Each kind of bond has its own lesson in this module.

**Callout (concept):** Shared electrons count for both atoms. Each hydrogen in $\ce{H2}$ has 2 electrons in its shell, so each shell is full.

**Changes:** `− the energy bars` · `+ switch: give, share, pool`

**Metrics:** outer = 1 and 7 · full = both, after · change = Na gives 1 (share: 1 and 1 · both, shared · share 1 each; pool: metal: 1–3 · yes, as ions · pooled)

**Interaction:** `toggle`: "Metal + non-metal", "Non-metal + non-metal", "Metal + metal". The picture, the caption and the metrics change.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The toggle picture goes. Top: a neon `atom` [2, 8] at (400, 120), outer shell outlined (tone result), `text` beside it "full outer shell: stable". Bottom: three columns of `text` at x 150, 400, 650: "give and take" / "ionic" / "$\ce{NaCl}$"; "share" / "covalent" / "$\ce{H2}$, $\ce{H2O}$"; "pool" / "metallic" / "copper wire".

**Body:**

- The <b>outer shell</b> decides how an atom bonds.
- Noble gases have full outer shells (2, or 8), so they almost never react.
- Other atoms lose or gain the <b>fewest</b> electrons: 1–3 lose, 5–7 gain.
- Losing more is far harder: sodium's 2nd electron costs 9 times the 1st.
- Three ways to a full shell: give and take (ionic), share (covalent), pool (metallic).

**Callout (next):** Next: sodium gives, chlorine takes. What holds them together afterwards?

**Changes:** `− the toggle picture` · `+ neon` · `+ the three kinds of bond`

**Metrics:** outer = 1–8 · full = noble gases · change = lose 1–3 or gain 1–3

## Recap

- The outer shell decides how an atom bonds.
- A full outer shell (2 for the first shell, 8 for the others in the 2, 8, 8 model) is a stable, low-energy arrangement.
- Atoms lose or gain the fewest electrons to reach one: groups 1, 2, 13 lose 1, 2, 3; groups 15, 16, 17 gain 3, 2, 1.
- Losing or gaining an electron never changes the element; only the protons do.
- Three ways to a full shell: give and take (ionic), share (covalent), pool (metallic).

## Practice

1. How many outer electrons does magnesium (2, 8, 2) have, and does it lose or gain electrons? — **Answer:** 2; it loses 2 — _Why:_ losing 2 leaves the full 2, 8 shell; gaining 6 would be far more moves.
2. Oxygen is 2, 6. How many electrons must it gain to fill its outer shell? — **Answer:** 2 — _Why:_ the second shell is full with 8, and 8 − 6 = 2.
3. Why doesn't argon (2, 8, 8) form bonds? — **Answer:** its outer shell is already full — _Why:_ there is nothing to lose or gain; it is already in the stable arrangement.
4. Potassium is 2, 8, 8, 1. After it loses one electron, is it argon? — **Answer:** no, it is still potassium with argon's arrangement — _Why:_ it still has 19 protons, and the number of protons decides the element.
5. Fluorine is in group 17 and aluminium is in group 13. Say how many electrons each moves, and which way. — **Answer:** fluorine gains 1; aluminium loses 3 — _Why:_ group 17 has 7 outer electrons (8 − 7 = 1 to gain); group 13 has 3 outer electrons, fewer to lose than the 5 it would need to gain.

## Visuals needed

- `atom`: Bohr atoms with `outerTone` to outline the outer (or inner) shell; `angles` to put sodium's outer electron on the right and the two hydrogen electrons inside the overlap of their shells.
- `periodicTable`: main-group layout, periods 1–4, `highlight` the chosen element.
- `molecule`: water preset in ball mode.
- `counter`: helium atoms in the balloon, salt ions, metal ions and free electrons.
- `rect` + `segment` + `text`: the two energy bars (no chart needed).
- `table`: groups, outer electrons and fewest to move.

## Next up

`ionic-bonding`: a sodium atom gives its electron to a chlorine atom, both become charged ions, and the pull between opposite charges is the ionic bond.
