---
id: hybridisation
module: 09-bonding-and-shapes
title: 'Hybrid orbitals: sp, sp², sp³'
summary: Carbon has only two unpaired electrons and its p orbitals are at 90°, yet methane has four identical bonds at 109.5°. Mixing orbitals explains it.
level: intermediate
minutes: 10
requires: [vsepr-shapes, orbitals]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Hybrid orbitals: sp, sp², sp³

## Why this matters

VSEPR told you that methane is a tetrahedron with 109.5° angles. But carbon’s orbitals, one round 2s and three 2p dumbbells at 90°, don’t point that way, and only two of its electrons are unpaired. Hybridisation joins the two pictures: the orbitals mix into new ones that point where VSEPR says the bonds go. It is the language chemists use for every carbon compound, and it explains sigma and pi bonds next.

## Goals

1. Explain why carbon promotes a 2s electron to make four bonds (ticks at step 2)
2. Describe how one s and three p orbitals mix into four sp³ orbitals (ticks at step 4)
3. Compare sp³, sp² and sp: angles and spare p orbitals (ticks at step 5)
4. Find any atom’s hybridisation by counting its electron regions (ticks at step 7)

## Misconceptions this lesson fixes

- **Carbon can only make two bonds, because it has two unpaired electrons** → promotion gives four, and the two extra bonds repay the cost twice over (step 2).
- **Methane’s bonds come straight from carbon’s s and p orbitals** → that would give three bonds at 90° and one odd one; measurements show four identical bonds (step 3).
- **Hybridisation depends on how many atoms are bonded** → it depends on regions; lone pairs need hybrids too, so water’s oxygen is sp³ (step 6).
- **Only carbon hybridises** → oxygen, nitrogen and boron do too (steps 6 and 7).

## Metrics (HUD)

| key | label              | meaning                                 |
| --- | ------------------ | --------------------------------------- |
| un  | Unpaired electrons | electrons alone in a box, ready to bond |
| hyb | Hybrid orbitals    | how many hybrids, and which kind        |
| ang | Bond angle         | angle between the hybrids               |
| sh  | Shape              | the arrangement the hybrids point to    |

Checks (python3): tetrahedral angle $\cos^{-1}(-1/3) = 109.47°$ ("109.5°"). s character: sp³ $1/4 = 25\%$, sp² $1/3 = 33\%$, sp $1/2 = 50\%$. Promotion of carbon 2s → 2p costs about 400 kJ/mol (4.2 eV). C–H bond enthalpy 410 kJ/mol, the same value as in "Bond enthalpy": $2 \times 410 = 820$, $4 \times 410 = 1640$, $1640 - 400 = 1240$ kJ/mol; the two extra bonds give $820$ kJ/mol, about twice the promotion cost. Orbital boxes: carbon ground $1s^2\,2s^2\,2p^2$ (2 unpaired), promoted $1s^2\,2s^1\,2p^3$ (4 unpaired), sp³ 4 electrons in 4 boxes; oxygen $1s^2\,2s^2\,2p^4$, sp³ with 6 electrons (2 pairs, 2 single). Measured angles (from "VSEPR"): $\ce{CH4}$ 109.5°, $\ce{H2O}$ 104.5°. Hybrids drawn with the same 3D view as the VSEPR lesson (turned 22°, tipped 28°). Practice: $\ce{NH3}$ N 4 regions sp³; $\ce{BF3}$ B 3 regions sp²; $\ce{HCN}$ C 2 regions sp; methanal C 3 regions sp², O 3 regions (1 bond region + 2 lone pairs) sp²; ethene 1 spare p per carbon.

## Storyboard

### Step 1 · Four bonds from two? · problem

**Title:** How does carbon make four identical bonds?

**Scene:** Top left: carbon’s `orbitalBoxes` (x 50, y 120, size 44) "1s 2s 2p" with 2, 2, 2 electrons (2p highlighted), "carbon: $1s^2\,2s^2\,2p^2$" above (y 60) and "only 2 unpaired electrons" (tone `error`, y 200) below. Under them carbon’s 2p orbitals (`orbital` px and pz, r 55, at (150, 320)) with a right-angle mark and "2p orbitals: 90° apart" (y 410). Right: the 3D ball-and-stick methane from the VSEPR lesson at (600, 195), "methane: 4 identical bonds", "all 109.5° apart" and "How does carbon make 4?" (tone `unknown`).

**Body:**

Carbon’s electron configuration is $1s^2\,2s^2\,2p^2$. Only <b>two</b> of its electrons are unpaired, and its 2p orbitals point at 90° to each other.

Yet methane, $\ce{CH4}$, has <b>four</b> C–H bonds. Experiments find all four exactly alike, the same length and the same strength, 109.5° apart. How does carbon do it?

**Callout (concept):** An unpaired electron is one alone in its box. Each covalent bond needs one unpaired electron from each atom.

**Changes:** `+ carbon’s orbital boxes` · `+ its 2p orbitals at 90°` · `+ methane: 4 bonds, 109.5°`

**Metrics:** un = 2 · hyb = ? · ang = ? · sh = ?

### Step 2 · Promote an electron · explore

**Title:** Promotion: four unpaired electrons

**Scene:** Methane goes. The boxes and p orbitals stay. Right: `panel` "Energy given out by bonding" (x 420, y 110, w 355). Ground: "unpaired electrons: 2", "C–H bonds: 2 × 410 = 820 kJ/mol", "promotion: none", "total: 820 kJ/mol" (highlighted). Promoted: one 2s electron moves to the empty 2p box (an `accent` arrow above the boxes), the text reads "promoted: $1s^2\,2s^1\,2p^3$" and "4 unpaired electrons" (tone `result`); panel "unpaired electrons: 4", "C–H bonds: 4 × 410 = 1640 kJ/mol", "promotion: costs about 400", "total: about 1240 kJ/mol".

**Body:**

The 2s and 2p levels are close in energy. If one 2s electron moves up into the empty 2p box, carbon has <b>four unpaired electrons</b>, so it can make four bonds. This move is called <b>promotion</b>.

Promotion costs energy, about 400 kJ/mol. Switch between the two and compare the energy given out when the C–H bonds form.

**Callout (insight):** Two extra C–H bonds give out 2 × 410 = 820 kJ/mol, about twice what promotion costs. So making four bonds wins.

**Changes:** `− methane` · `+ switch: ground or promoted` · `+ energy from bonding`

**Metrics:** un = 2 · hyb = ? · ang = ? · sh = ? (live: promoted, un = 4)

**Interaction:** `toggle` Carbon: 2s² 2p² (start) · 2s¹ 2p³. The electron moves between boxes; the arrow, texts, panel and metric change.

### Step 3 · All four alike? · predict

**Title:** Use the orbitals as they are?

**Scene:** The switch goes; the boxes stay promoted. Bottom left: the 2s sphere and the three 2p dumbbells together (`orbital` s, px, py, pz at (180, 315)), "2s and three 2p, unmixed" (y 412). `panel` "Use them as they are?": "2s: a sphere", "2p: dumbbells at 90°", "four C–H bonds: ?" (highlighted). After the reveal the last line becomes "unmixed: 3 at 90° + 1 other", "measured: 4 alike, 109.5°", "so they must mix" (highlighted).

**Body:**

Now carbon has one electron in its 2s orbital and one in each of three 2p orbitals. The 2s is a sphere. The three 2p are dumbbells at 90° to each other.

Suppose each of these four orbitals made one C–H bond, unchanged. What would methane look like?

After the reveal:

<b>Three bonds at 90°, plus one different.</b> The three p bonds would be at right angles, and the bond from the round 2s would be different from them.

But measurements show four identical bonds, 109.5° apart. So the orbitals can’t stay as they are: they must <b>mix</b>.

**Callout (insight):** A good model must match measurements. Plain s and p orbitals give the wrong angle, so chemists needed a better picture.

**Changes:** `− the switch` · `+ the 2s and three 2p orbitals together` · `~ (after you answer) the clash with methane`

**Metrics:** un = 4 · hyb = ? · ang = ? · sh = ?

**Interaction:** `predict`: "Using 2s and three 2p unchanged, methane’s four C–H bonds would be…" Choices: (a) "four identical bonds, 109.5° apart" (b) "three alike at 90° to each other, plus one different" ✔ (c) "only two bonds, one for each unpaired electron". Hint for (a): "A 2s orbital is a sphere and a 2p orbital is a dumbbell. Bonds made from different shapes can’t all be alike." Hint for (c): "After promotion carbon has four unpaired electrons, so it can make four bonds."

### Step 4 · Mix them: sp³ · derive

**Title:** Mixing one s and three p gives four sp³

**Scene:** The boxes become "1s" and one set of four "sp³" boxes with one electron each (highlighted); "2s + three 2p → four sp³" above. The unmixed orbitals go. Bottom left: four hybrid orbitals (teardrop `polygon`s, tone `accent`, one big and one small lobe each) round a "C" (`counter`) at (200, 305), pointing to the corners of a tetrahedron; "four sp³ orbitals, 109.5° apart" (tone `result`). `panel` "Hybridisation": "mix: 1 s + 3 p → 4 sp³", "each: ¼ s and ¾ p", "same shape, same energy", "they point to a tetrahedron", "angle: 109.5°" (highlighted).

**Body:**

Carbon’s 2s and three 2p orbitals <b>mix</b> into four new orbitals that are all the same. Each is one part s and three parts p, so it is called <b>sp³</b>. Mixing orbitals like this is called <b>hybridisation</b>.

Think of paint: 1 cup of white and 3 cups of blue give 4 cups of the same pale blue. Four identical sp³ orbitals push apart as far as possible, to the corners of a tetrahedron: <b>109.5°</b>.

**Callout (tip):** Each sp³ orbital has one big lobe and one small lobe. The big lobe reaches further towards the hydrogen, so it overlaps better and makes a stronger bond.

**Changes:** `~ four boxes become one sp³ set` · `− the unmixed orbitals` · `+ four sp³ orbitals`

**Metrics:** un = 4 · hyb = 4 sp³ · ang = 109.5° · sh = tetrahedral

### Step 5 · sp³, sp² or sp · explore

**Title:** Mix fewer p orbitals: sp² and sp

**Scene:** The hybrids round "C" change with the switch; spare p orbitals are teal dumbbells at 90° to the hybrids. The boxes follow: sp³ "1s, sp³" (2, 4); sp² "1s, sp², 2p" (2, 3, 1); sp "1s, sp, 2p" (2, 2, 2). Label "tetrahedral, 109.5°" / "trigonal planar, 120°" / "linear, 180°" (tone `result`). `panel` "Carbon’s hybrid orbitals", e.g. "mixed: 2s + three 2p", "hybrids: 4 sp³", "angle: 109.5°" (highlighted), "spare p orbitals: 0", "e.g. C in methane, $\ce{CH4}$" (sp²: two 2p, 3 sp², 120°, 1, ethene $\ce{C2H4}$; sp: one 2p, 2 sp, 180°, 2, ethyne $\ce{C2H2}$).

**Body:**

Carbon doesn’t have to mix all three p orbitals. Mix the 2s with <b>two</b> p and you get three <b>sp²</b> orbitals; mix it with <b>one</b> p and you get two <b>sp</b> orbitals.

Switch between them. Fewer hybrids spread out further: 109.5°, 120°, 180°. The p orbitals left over stay as they were, at 90° to the hybrids (teal).

**Callout (concept):** Mixing always keeps the count: mix 4 orbitals, get 4; mix 3, get 3; mix 2, get 2.

**Changes:** `~ the sp³ set can change` · `+ spare p orbitals (teal)` · `+ switch: sp³, sp², sp`

**Metrics:** un = 4 · hyb = 4 sp³ · ang = 109.5° · sh = tetrahedral (live: sp² 3 sp², 120°, trigonal planar; sp 2 sp, 180°, linear)

**Interaction:** `toggle` Hybrid: sp³ (start) · sp² · sp. Lobes slide and turn; spare p orbitals fade in; boxes, label, panel and metrics change.

### Step 6 · Oxygen in water · predict

**Title:** Does a lone pair need a hybrid too?

**Scene:** The switch goes. Oxygen’s boxes "1s 2s 2p" (2, 2, 4) under "oxygen: $1s^2\,2s^2\,2p^4$". Bottom left: water drawn with letters and two lone pairs (`molecule` water at (200, 290)), "water: bent, 104.5°". `panel` "Oxygen in water, $\ce{H2O}$": "bonded atoms: 2", "lone pairs: 2", "bond angle: 104.5°", "oxygen is: ?" (highlighted). After the reveal: boxes "1s, sp³" (2, 6), water becomes four sp³ hybrids round "O", two blue with lone pairs and two tipped with "H"; label "lone pairs (blue) in sp³ orbitals"; last line "regions: 4, so oxygen is sp³".

**Body:**

Water’s oxygen bonds to only two atoms, but it also has two lone pairs. Its bond angle is 104.5°, close to the tetrahedral 109.5°.

What is the hybridisation of oxygen in water?

After the reveal:

<b>sp³.</b> Oxygen has 2 bond pairs and 2 lone pairs: 4 regions. Each region needs an orbital pointing at it, so oxygen mixes its 2s and three 2p into four sp³. Two hold lone pairs; two overlap with hydrogen.

**Callout (warn):** Count regions, not bonded atoms. Lone pairs sit in hybrid orbitals too, so oxygen in water and nitrogen in ammonia are sp³, like carbon in methane.

**Changes:** `− the sp switch` · `+ water and oxygen’s boxes` · `~ (after you answer) four sp³ orbitals, two with lone pairs`

**Metrics:** un = 2 · hyb = ? · ang = 104.5° · sh = bent (after the answer: hyb = 4 sp³)

**Interaction:** `predict`: "The oxygen atom in water is…" Choices: (a) "sp, because it bonds to only two atoms" (b) "sp³: 2 bond pairs + 2 lone pairs = 4 regions" ✔ (c) "not hybridised: only carbon mixes its orbitals". Hint for (a): "Two sp orbitals point opposite ways, so water would be straight, 180°. It is bent, 104.5°. Count the lone pairs too." Hint for (c): "Plain p orbitals would give 90°. Water’s 104.5° is close to 109.5°, so oxygen mixes its orbitals too."

### Step 7 · Regions = hybrids · technique

**Title:** Count the regions, read the hybrid

**Scene:** Water and the boxes go. Top: `table` (x 40, y 70) "Regions | Hybrid | Angle | Examples": "4 | sp³ | 109.5° | $\ce{CH4}$, $\ce{NH3}$, $\ce{H2O}$", "3 | sp² | 120° | $\ce{BF3}$, C in $\ce{C2H4}$", "2 | sp | 180° | C in $\ce{CO2}$, C in $\ce{HCN}$". Below: `panel` "Recipe" (x 40, y 285, w 720): "1. Draw the Lewis structure.", "2. Count regions round the atom (a double or triple bond is 1).", "3. Regions = hybrids: 4 → sp³, 3 → sp², 2 → sp."

**Body:**

Each region round an atom, a bond or a lone pair, needs one hybrid orbital pointing at it. Mixing keeps the count, so <b>regions = hybrid orbitals</b>. The s orbital is always one of the mix.

A double or triple bond still counts as one region. In ethene, $\ce{H2C=CH2}$, each carbon has 3 regions, so it is sp². In carbon dioxide, O=C=O, carbon has 2 regions: sp.

**Callout (tip):** This is VSEPR again: the regions decide the shape, and the shape tells you the hybrid. 4 → sp³, 3 → sp², 2 → sp.

**Changes:** `− water and the boxes` · `+ table: regions, hybrid, angle` · `+ the recipe`

**Metrics:** un = – · hyb = = regions · ang = 109.5°, 120°, 180° · sh = –

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the four sp³ hybrids round "C" at (200, 230), "carbon in methane: sp³" (tone `result`). Right: `panel` "Rules" (x 410, y 70, w 365): "promote: 4 unpaired electrons", "mix: s + p → hybrids", "4 regions: sp³, 109.5°", "3 regions: sp², 120°", "2 regions: sp, 180°", "lone pairs count as regions".

**Body:**

<ul class="takeaways"><li>Carbon <b>promotes</b> a 2s electron to 2p, giving four unpaired electrons; the extra bonds repay the cost.</li><li>Orbitals on one atom can <b>mix</b> (hybridise): 1 s + 3 p → 4 sp³ at 109.5°.</li><li>1 s + 2 p → 3 sp² at 120°, with 1 spare p. 1 s + 1 p → 2 sp at 180°, with 2 spare p.</li><li>Regions round the atom (bonds and lone pairs) = hybrid orbitals. A double bond counts once.</li><li>Lone pairs sit in hybrids too: O in $\ce{H2O}$ and N in $\ce{NH3}$ are sp³.</li></ul>

**Callout (next):** Next: what the spare p orbitals do. Head-on and sideways overlap: sigma and pi bonds.

**Changes:** `− the table and recipe` · `+ four sp³ orbitals` · `+ recap card`

**Metrics:** un = 4 · hyb = 4 sp³ · ang = 109.5° · sh = tetrahedral

## Recap

- Promotion gives carbon four unpaired electrons; the extra bonds repay the cost.
- 1 s + 3 p → 4 sp³ (109.5°); 1 s + 2 p → 3 sp² (120°) + 1 p; 1 s + 1 p → 2 sp (180°) + 2 p.
- Regions round the atom = hybrid orbitals; a double or triple bond is one region.
- Lone pairs sit in hybrids: O in water and N in ammonia are sp³.

## Practice

1. What is the hybridisation of nitrogen in ammonia, $\ce{NH3}$? — **Answer:** sp³ — _Why:_ 3 bond pairs + 1 lone pair = 4 regions.
2. Boron trifluoride, $\ce{BF3}$, has 3 bond pairs and no lone pairs on boron. What is boron’s hybridisation and bond angle? — **Answer:** sp², 120° — _Why:_ 3 regions → 3 hybrids, a flat triangle.
3. In hydrogen cyanide, H–C≡N, what is carbon’s hybridisation, and how many spare p orbitals does it have? — **Answer:** sp, 2 spare p — _Why:_ 2 regions (C–H and C≡N, the triple bond counted once): 2s + one 2p mix, leaving two p.
4. Methanal is H₂C=O. Find the hybridisation of the carbon. — **Answer:** sp² — _Why:_ 3 regions: two C–H and one C=O, counted once.
5. A student says carbon "can only make 2 bonds, because only 2 of its electrons are unpaired". Explain why carbon makes 4 bonds in methane. — **Answer:** it promotes a 2s electron to 2p, giving 4 unpaired electrons, then mixes the orbitals into four sp³ — _Why:_ promotion costs about 400 kJ/mol, but two extra C–H bonds give out 2 × 410 = 820 kJ/mol.

## Visuals needed

- `orbitalBoxes`: carbon ground, promoted, sp³, sp², sp; oxygen ground and sp³ (Hund’s rule fills single arrows first, so lone pairs show as paired boxes).
- `orbital`: s, px, py, pz together (unmixed carbon).
- `hybridLobe` (new; built here from `polygon`): a teardrop lobe from the nucleus along a projected 3D direction, with a small back lobe; a spare p orbital is two equal lobes. Same 3D view as the VSEPR lesson’s ball model; fixed ids so lobes slide between sp³, sp² and sp.
- Methane ball-and-stick (from the VSEPR lesson), `molecule` water (letters), `table`, `panel`.

## Next up

`sigma-and-pi`: hybrids overlap head-on to make sigma bonds, and the spare p orbitals overlap sideways to make pi bonds, the second half of a double bond.
