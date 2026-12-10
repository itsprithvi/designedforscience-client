---
id: covalent-bonding
module: 03-bonding
title: 'Covalent bonding: sharing electrons'
summary: The air you breathe is mostly pairs of identical atoms. Neither can give an electron to the other, so how do they hold on? They share.
level: beginner
minutes: 8
requires: [why-atoms-bond]
curricula: [CBSE 10, ICSE 9, TN 9, IGCSE]
---

# Covalent bonding: sharing electrons

## Why this matters

Almost all of the air you breathe is nitrogen and oxygen, and each is made of molecules of two identical atoms: $\ce{N2}$ and $\ce{O2}$. Neither atom can hand an electron to its twin, because both would rather gain one. So what holds them together? The answer, sharing electrons, also explains water, methane, sugar and almost every substance in living things.

## Goals

1. See how two hydrogen atoms share a pair of electrons to make a covalent bond (ticks at step 2)
2. Work out that two chlorine atoms share one pair, so each counts 8 (ticks at step 3)
3. Predict how many bonds an atom makes from the electrons it needs (ticks at step 4)
4. Draw the single, double and triple bonds in $\ce{H2}$, $\ce{Cl2}$, $\ce{O2}$ and $\ce{N2}$ (ticks at step 5)
5. Explain that covalent bonds are strong, even though water boils at only 100 °C (ticks at step 7)

## Misconceptions this lesson fixes

- **One identical atom gives its electron to the other** → both pull equally hard, so neither can win an electron; they share instead (step 3).
- **Sharing means each atom gives away all its outer electrons** → each shares only as many as it needs: chlorine shares 1 and keeps 6 (step 3).
- **A shared electron only counts for the atom it came from** → a shared pair counts for both atoms, which is how both reach 8 (steps 2 and 4).
- **Covalent bonds are weak, because water boils at 100 °C** → boiling only pulls whole molecules apart; the O–H bonds need over 2000 °C to break (step 7).

## Metrics (HUD)

| key    | label            | meaning                                                    |
| ------ | ---------------- | ---------------------------------------------------------- |
| shared | Shared electrons | electrons in the overlap, belonging to both atoms          |
| each   | Each atom counts | electrons in each atom's outer shell, shared ones included |
| bonds  | Bonds            | number of shared pairs between the two atoms               |

Checked values (python3): H 1 + 1 shared = 2 (full first shell); Cl 7 → 6 own + 2 shared = 8; O 6 → 4 + 4 = 8 (2 pairs); N 5 → 2 + 6 = 8 (3 pairs). Bonds = electrons needed: H 2 − 1 = 1, Cl 8 − 7 = 1, O 8 − 6 = 2, N 8 − 5 = 3, C 8 − 4 = 4. H₂ bond length 74 pm. Air: about 78 % nitrogen and 21 % oxygen by volume. Water boils at 100 °C at normal air pressure; water molecules only start to fall apart into atoms above about 2000 °C. CO₂: 2 double bonds = 8 shared electrons; H₂S: S needs 2, each H 1.

## Storyboard

### Step 1 · Twin atoms · problem

**Title:** Two identical atoms: who gives the electron?

**Scene:** Three molecules (`molecule`, ball mode) in a row at y 180: hydrogen at x 150, oxygen at x 400, nitrogen at x 650. Under each (`text`): "$\ce{H2}$" / "hydrogen gas"; "$\ce{O2}$" / "21 % of air"; "$\ce{N2}$" / "78 % of air". At the bottom: `text` "Both atoms the same. Neither can give. What holds them?"

**Body:**

Nearly all the air you breathe is nitrogen and oxygen. Both are made of <b>pairs of identical atoms</b>: $\ce{N2}$ and $\ce{O2}$. Hydrogen gas is pairs too: $\ce{H2}$.

In ionic bonding a metal gives electrons to a non-metal. But these are two non-metals of the same kind. Both atoms would rather gain an electron than lose one. So what holds them together?

**Callout (concept):** A molecule is a group of atoms held together by bonds. The small 2 in $\ce{O2}$ means two oxygen atoms in each molecule.

**Changes:** `+ hydrogen, oxygen and nitrogen molecules` · `+ the question`

**Metrics:** shared = ? · each = ? · bonds = ?

### Step 2 · Bring them close · explore

**Title:** Two hydrogen atoms share a pair

**Scene:** The molecules go. Two hydrogen `atom`s (shell radius 70, nucleus "H"), the left one's electron as a dot, the right one's as a cross. A slider sets the distance between the nuclei: 300 pm (centres at x 200 and 600, each electron facing the other), 150 pm (x 280 and 520), 74 pm (x 340 and 460: the shells overlap and both electrons sit inside the overlap). `text` caption under the atoms changes: "too far apart to bond" / "getting closer" / "shared pair: each H counts 2".

**Body:**

Each hydrogen atom has 1 electron, and its shell is full with 2. Neither atom can take the other's electron: they pull equally hard. Drag the atoms together.

When they are close enough, their shells <b>overlap</b> and both electrons sit between the two nuclei. Each nucleus pulls on both electrons, and that holds the atoms together. A <b>shared pair</b> of electrons is a <b>covalent bond</b>.

**Callout (concept):** Shared electrons count for both atoms. Each hydrogen now has 2 electrons in its shell, so both shells are full. (1 pm, a picometre, is a millionth of a millionth of a metre.)

**Changes:** `− the three molecules` · `+ two hydrogen atoms` · `+ slider for the distance between them`

**Metrics:** shared = 0 · each = 1 · bonds = 0 (live: 150 pm → 0 · 1 · 0; 74 pm → 2 · 2 · 1)

**Interaction:** `slider`: distance apart, 300, 150 or 74 pm (starts at 300). The atoms slide, the electrons move into the overlap at 74 pm, and the caption and metrics update.

### Step 3 · Chlorine · predict

**Title:** How do two chlorine atoms share?

**Scene:** The hydrogen atoms go. Two chlorine `atom`s showing only their outer shells (radius 74, 7 electrons each; left as dots, right as crosses), apart at x 230 and 570, y 220. Each has one electron facing the other. `text` under them: "chlorine: 7 outer electrons each". After the reveal: the atoms slide together (x 340 and 460) so the shells overlap, the two facing electrons side by side in the overlap; `text` "each Cl counts 6 + 2 = 8" and the formula "$\ce{Cl-Cl}$".

**Body:**

A chlorine atom has 7 outer electrons and needs 8. Two chlorine atoms meet. How do they bond?

After the reveal:

Each chlorine shares <b>one</b> electron. Together they make one shared pair in the overlap. Each atom keeps its other 6 and counts the pair as well: $6 + 2 = 8$. Both outer shells are full.

One shared pair is a <b>single bond</b>, drawn as a line: $\ce{Cl-Cl}$.

**Changes:** `+ two chlorine atoms, outer shells only` · `~ (after you answer) they overlap and share one pair`

**Metrics:** shared = ? · each = 7 · bonds = ? (after the reveal: shared = 2 · each = 8 · bonds = 1)

**Interaction:** `predict`: "Two chlorine atoms bond by…" Choices: (a) "each sharing all 7 of its outer electrons" — hint: "Then each would count 14. A full shell needs only 8: its 7 plus 1 more." (b) "each sharing 1 electron, making one shared pair" ✔ (c) "one chlorine giving an electron to the other" — hint: "The two atoms are identical and pull equally hard, so neither can win an electron from the other." (d) "each sharing 2 electrons" — hint: "That would make two shared pairs, and each atom would count 9. One pair is enough to reach 8."

### Step 4 · How many bonds? · derive

**Title:** Bonds = electrons still needed

**Scene:** The chlorine atoms go. A `table` (x 105, y 70; columns 130, 170, 120, 170; row height 44): "Atom | Outer electrons | Needs | Bonds it makes"; "H | 1 | 1 | 1"; "Cl | 7 | 1 | 1"; "O | 6 | 2 | 2"; "N | 5 | 3 | 3"; "C | 4 | 4 | 4" (last column highlighted). Under it: `text` "each bond = one shared pair = +1 electron for each atom".

**Body:**

Each shared pair adds <b>one</b> extra electron to each atom's count: its own electron is already counted, and it gains its partner's.

So an atom makes as many bonds as the electrons it still needs. Chlorine needs 1, so it makes 1 bond. Oxygen needs 2, so it makes 2. Nitrogen makes 3 and carbon makes 4. Hydrogen needs 1 to fill its small shell of 2, so it makes 1.

**Callout (insight):** This is why carbon can build chains and rings: with 4 bonds each, carbon atoms can join to each other and still have room for more.

**Changes:** `− chlorine atoms` · `+ table: electrons needed and bonds made`

**Metrics:** shared = 2 per bond · each = 8 (H: 2) · bonds = needed electrons

### Step 5 · Double and triple · explore

**Title:** Two pairs, three pairs

**Scene:** The table goes. Left: two atoms with overlapping outer shells (outer shell only, left dots, right crosses), centred on x 260, y 200; the shared pairs sit side by side in the overlap, the unshared electrons around the outside. Under them a `text` count. Right: the line formula (`text`, size 36) at (590, 140), a `text` line under it, and the molecule (`molecule`, ball mode) at (590, 280). A `toggle` picks the molecule:

- **$\ce{H2}$:** 1 pair; "each H counts 2"; "$\ce{H-H}$"; "single bond: 1 shared pair".
- **$\ce{Cl2}$:** 1 pair, 3 unshared pairs on each atom; "each Cl counts 8"; "$\ce{Cl-Cl}$"; "single bond: 1 shared pair".
- **$\ce{O2}$:** 2 pairs, 2 unshared pairs on each; "each O counts 4 + 4 = 8"; "$\ce{O=O}$"; "double bond: 2 shared pairs".
- **$\ce{N2}$:** 3 pairs, 1 unshared pair on each; "each N counts 2 + 6 = 8"; "$\ce{N#N}$"; "triple bond: 3 shared pairs".

**Body:**

Switch between the molecules. Oxygen needs 2 electrons, so two oxygen atoms share <b>two pairs</b>: a double bond, drawn $\ce{O=O}$. Nitrogen needs 3, so it shares <b>three pairs</b>: a triple bond, $\ce{N#N}$.

Count each atom's electrons, shared ones included: always 8 (2 for hydrogen). The electrons that are not shared stay in pairs on their own atom.

**Callout (tip):** The triple bond in $\ce{N2}$ is very hard to break, which is why the nitrogen in the air hardly reacts at all.

**Changes:** `− the table` · `+ two overlapping atoms with their shared pairs` · `+ line formula and molecule` · `+ switch: four molecules`

**Metrics:** shared = 2 · each = 2 · bonds = 1 (Cl₂: 2 · 8 · 1; O₂: 4 · 8 · 2; N₂: 6 · 8 · 3)

**Interaction:** `toggle`: "H₂", "Cl₂", "O₂", "N₂". The atoms, the shared pairs, the count, the formula, the line and the molecule change.

### Step 6 · Different partners · insight

**Title:** Water, ammonia and methane

**Scene:** The toggle picture goes. Three molecules in letters mode (`molecule` presets water, ammonia, methane) at x 150, 400, 650, y 180, with their unshared pairs. Under each (`text`): "$\ce{H2O}$" / "O makes 2 bonds"; "$\ce{NH3}$" / "N makes 3 bonds"; "$\ce{CH4}$" / "C makes 4 bonds". At the bottom: "Each line is one shared pair".

**Body:**

Different non-metals share too. Oxygen needs 2 electrons, so it shares one pair with each of <b>two</b> hydrogen atoms: water, $\ce{H2O}$. Nitrogen bonds to three hydrogens to make ammonia, $\ce{NH3}$, and carbon to four to make methane, $\ce{CH4}$.

The bond counts from the table decide the formulas. Methane is the main gas in natural gas and in biogas (gobar gas).

**Callout (concept):** The dots on water and ammonia are pairs of outer electrons that are not shared. They are called lone pairs.

**Changes:** `− the overlapping atoms` · `+ water, ammonia and methane` · `+ bond counts`

**Metrics:** shared = 2 per line · each = 8 (H: 2) · bonds = 2, 3, 4

### Step 7 · Strong or weak? · insight

**Title:** Boiling water doesn't break its bonds

**Scene:** The molecules go. Left: three water molecules (`molecule` water, ball mode, small) close together around (150, 215); `text` "water" under them. An arrow `segment` (x 250 → 330, y 215) with `text` "boil: 100 °C" above it. Right: the same three molecules spread far apart (around x 400–560); `text` "steam: every molecule still whole". At the bottom: `text` "To break the O–H bonds: over 2000 °C".

**Body:**

Water boils at only 100 °C. Does that mean its covalent bonds are weak? No. When water boils, the molecules <b>move apart</b>, but every molecule stays whole: steam is still $\ce{H2O}$.

The O–H bonds inside each molecule are strong. Water molecules only start to fall apart into atoms above about <b>2000 °C</b>. What is weak is the pull between separate molecules.

**Callout (warn):** "Covalent" does not mean weak. A covalent bond is a strong bond. Diamond is held together entirely by covalent bonds, and it is the hardest natural substance. Later lessons show why some covalent substances are gases and others are diamonds.

**Changes:** `− water, ammonia and methane` · `+ water molecules close together` · `+ the same molecules spread out as steam`

**Metrics:** shared = 2 per O–H bond · each = 8 (H: 2) · bonds = 2 per molecule

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The water picture goes. Left: the overlapping chlorine atoms from step 5 with their shared pair, `text` "shared pair = covalent bond". Right: `text` lines (size 26) "$\ce{H-H}$", "$\ce{O=O}$", "$\ce{N#N}$" with "single", "double", "triple" beside them.

**Body:**

- Non-metal atoms bond by <b>sharing</b> pairs of electrons: a <b>covalent bond</b>.
- A shared pair counts for <b>both</b> atoms, so both reach a full shell.
- Bonds an atom makes = electrons it needs: H and Cl 1, O 2, N 3, C 4.
- One shared pair is a single bond, two a double bond, three a triple bond.
- Covalent bonds are strong; boiling water only separates whole molecules.

**Callout (next):** Next: a quick way to draw all of this, the dot-and-cross diagram.

**Changes:** `− the water picture` · `+ chlorine's shared pair` · `+ single, double and triple bonds`

**Metrics:** shared = 2, 4, 6 · each = 8 (H: 2) · bonds = 1, 2, 3

## Recap

- A covalent bond is a pair of electrons shared between two non-metal atoms.
- Shared electrons count for both atoms, so both get full outer shells.
- An atom makes as many covalent bonds as the electrons it needs: H 1, Cl 1, O 2, N 3, C 4.
- Two shared pairs make a double bond ($\ce{O=O}$), three a triple bond ($\ce{N#N}$).
- Covalent bonds are strong; the forces between separate molecules are what boiling overcomes.

## Practice

1. How many covalent bonds does a hydrogen atom make, and why? — **Answer:** 1 — _Why:_ it has 1 electron and its only shell is full with 2, so it needs 1 more.
2. Fluorine is in group 17. How many electrons are shared in an $\ce{F2}$ molecule? — **Answer:** 2 (one shared pair, a single bond) — _Why:_ each fluorine has 7 outer electrons and needs 1, so each shares 1.
3. Why do two non-metal atoms share electrons instead of one giving electrons to the other? — **Answer:** both need to gain electrons, so neither gives one up — _Why:_ non-metals have 5–7 outer electrons; losing them all would be far harder than sharing.
4. Sulfur (2, 8, 6) bonds with hydrogen. Write the formula of the molecule. — **Answer:** $\ce{H2S}$ — _Why:_ sulfur needs 2 electrons, so it makes 2 bonds; each hydrogen makes 1, so two hydrogens.
5. In carbon dioxide, carbon makes 4 bonds and each oxygen makes 2. Draw the line formula and count the shared electrons. — **Answer:** $\ce{O=C=O}$, 8 shared electrons — _Why:_ carbon makes a double bond to each oxygen (2 + 2 = 4 bonds); each double bond is 2 pairs, so 2 × 4 = 8 electrons.

## Visuals needed

- `atom`: hydrogen with a large shell (r0 70 in step 2, 52 in step 5); chlorine, oxygen and nitrogen with `outerOnly`, the right atom's electrons as crosses; `angles` put the shared electrons side by side in the overlap of the two shells and the unshared ones in pairs outside.
- `molecule`: hydrogen, oxygen, nitrogen and chlorine presets in ball mode; water, ammonia and methane presets in letters mode with lone pairs; small water molecules for liquid and steam.
- `table`: electrons needed and bonds made.
- `segment` + `text`: the boiling arrow, line formulas with mhchem bonds (`\ce{H-H}`, `\ce{O=O}`, `\ce{N#N}`).

## Next up

`dot-and-cross`: a quick drawing that shows every outer electron, shared pairs and lone pairs, for both ionic and covalent substances.
