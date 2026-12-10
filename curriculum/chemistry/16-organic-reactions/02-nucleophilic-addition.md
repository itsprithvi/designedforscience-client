---
id: nucleophilic-addition
module: 16-organic-reactions
title: Nucleophilic addition to C=O
summary: Ethene grabs bromine but ignores cyanide; ethanal does the opposite. One polar double bond explains why, in two curly arrows.
level: advanced
minutes: 9
requires: [aldehydes-and-ketones, curly-arrows]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Nucleophilic addition to C=O

## Why this matters

A C=C double bond and a C=O double bond look alike on paper, but they attract opposite partners. Knowing why lets you predict how aldehydes and ketones react, how chemists add a carbon atom to a chain, and how a reducing agent turns a ketone back into an alcohol. It is also your first full two-step mechanism with curly arrows.

## Goals

1. Explain why the carbon of C=O is δ+ and attracts nucleophiles (ticks at step 2)
2. Draw the first step of nucleophilic addition with two curly arrows (ticks at step 4)
3. Complete the mechanism for HCN adding to ethanal (ticks at step 5)
4. Explain why the product is a 50 : 50 mix of mirror forms (ticks at step 6)
5. See reduction by $\ce{NaBH4}$ as nucleophilic addition of $\ce{H-}$ (ticks at step 7)

## Misconceptions this lesson fixes

- **The negative ion attacks the oxygen because oxygen is in the C=O** → the oxygen is δ−, so a negative ion is pushed away from it and drawn to the δ+ carbon (step 3).
- **C=O reacts like C=C** → ethene adds bromine, an electron-seeker; ethanal adds cyanide, an electron-pair donor (steps 1 and 2).
- **Addition to C=O gives one mirror form** → the C=O is flat, so attack from above and below are equally likely: 50 : 50 (step 6).

## Metrics (HUD)

| key  | label       | meaning                                        |
| ---- | ----------- | ---------------------------------------------- |
| dC   | Charge on C | the partial charge on the double-bonded carbon |
| nu   | Nucleophile | the electron-pair donor that attacks           |
| prod | Product     | what forms                                     |

Checks: electronegativity (Pauling scale) C 2.5, O 3.5, difference $3.5 - 2.5 = 1.0$; C and C, difference 0. $\ce{CH3CHO + HCN -> CH3CH(OH)CN}$: left $\ce{C2H4O}$ + $\ce{HCN}$ = $\ce{C3H5NO}$; right C 3, H 3 + 1 + 1 = 5, N 1, O 1 ✔. $\ce{CH3COCH3 + 2[H] -> CH3CH(OH)CH3}$: $\ce{C3H6O + H2 = C3H8O}$ ✔. $\ce{CH3CHO + 2[H] -> CH3CH2OH}$: $\ce{C2H4O + H2 = C2H6O}$ ✔. Charges in step 1 of the mechanism: $\ce{CN-}$ (−1) + neutral ethanal → alkoxide ion (−1) ✔; step 2: alkoxide (−1) + HCN → product (0) + $\ce{CN-}$ (−1) ✔. Practice 4: propanal + HCN gives $\ce{CH3CH2CH(OH)CN}$, $\ce{C4H7NO}$, Mr $48.0 + 7.0 + 14.0 + 16.0 = 85.0$.

## Storyboard

### Step 1 · Two double bonds · problem

**Title:** Why does each double bond pick a different partner?

**Scene:** Left: ethene (`molecule` preset, letters mode, centre (190, 150)), labelled "ethene, C=C". Right: ethanal (letters, centre (590, 150)), labelled "ethanal, C=O". Under each, two result lines (`text`): ethene "+ $\ce{Br2}$: adds" (tone `result`) and "+ $\ce{CN-}$: no reaction" (tone `muted`); ethanal "+ $\ce{Br2}$: no addition" (`muted`) and "+ $\ce{CN-}$: adds" (`result`). A big "?" (tone `unknown`) between them.

**Body:**

In the alkenes lesson, bromine added across the C=C of ethene. Ethanal has a double bond too, C=O. Yet bromine does not add to it.

Cyanide ions, $\ce{CN-}$, do the opposite: they ignore ethene but add to ethanal. <b>Why does each double bond pick a different partner?</b>

**Callout (concept):** Cyanide and hydrogen cyanide are very poisonous. This reaction is only done by trained chemists in a fume cupboard; here you study it on paper.

**Changes:** `+ ethene and ethanal` · `+ what each reacts with`

**Metrics:** dC = ? · nu = ? · prod = ?

### Step 2 · A polar bond · explore

**Title:** Oxygen pulls the electrons

**Scene:** Left: one molecule (letters, centre (240, 220)), switched by the toggle between ethene and ethanal. For ethanal the C and O are ringed, "δ+" sits by the carbon and "δ−" by the oxygen, and an arrow (`segment`, tone `blue`) beside the C=O points towards the O, labelled "electrons pulled". For ethene there are no charges and the label "electrons shared equally". Right: `panel` (x 450, y 110, w 320, title "Electronegativity"): for ethanal "C 2.5, O 3.5", "difference 1.0", "C is δ+: short of electrons", "attracts: electron-pair donors"; for ethene "C 2.5, C 2.5", "difference 0", "no charges", "the electron-rich C=C attracts electron-seekers".

**Body:**

Switch between the two molecules. In C=C both atoms are carbon, so they share the bonding electrons <b>equally</b>. The electron-rich double bond attracts particles that seek electrons, like bromine.

Oxygen is more <b>electronegative</b> than carbon: it pulls shared electrons harder (3.5 against 2.5 on the Pauling scale). So in C=O the oxygen is δ− and the carbon is <b>δ+</b>, short of electrons. It attracts a <b>nucleophile</b>: a particle with a lone pair of electrons to give, such as $\ce{CN-}$.

**Callout (tip):** "Nucleophile" means "nucleus-lover": it seeks out positive charge. An electron-seeker, like bromine at C=C, is an electrophile.

**Changes:** `− the reaction lines` · `+ one molecule you can switch` · `+ δ+ and δ− charges` · `+ electronegativity panel`

**Metrics:** dC = δ+ · nu = ? · prod = ? (live: ethene dC = none; ethanal dC = δ+)

**Interaction:** `toggle` "Molecule": ethene · ethanal (start ethanal). The molecule, charges, arrow and panel update.

### Step 3 · Where to attack? · predict

**Title:** Where does the cyanide ion attack?

**Scene:** Ethanal (letters, C=O carbon at (230, 230), O up) with δ+ and δ−. Below it a cyanide ion (`molecule` C≡N, vertical, carbon on top at (230, 335)) with a "−" on its carbon and a lone pair pointing up at the ethanal. After the reveal a curly arrow (`arc` with arrowhead, tone `accent`) runs from the lone pair to the C=O carbon. Right: `text` "$\ce{CN-}$: a lone pair to give" (x 560).

**Body:**

A cyanide ion has a negative charge and a lone pair on its carbon. It meets an ethanal molecule. Which atom does it attack?

After the reveal:

<b>The δ+ carbon of the C=O.</b> Opposite charges attract, so the negative ion is drawn to the carbon that is short of electrons. Its lone pair starts a new bond there. A curly arrow shows the pair moving.

**Callout (warn):** The negative ion does not attack the oxygen. The oxygen is δ−, so it pushes a negative ion away. The δ+ carbon is the target.

**Changes:** `~ ethanal moves left` · `+ a cyanide ion below it` · `~ (after you answer) a curly arrow from the lone pair to the carbon`

**Metrics:** dC = δ+ · nu = CN⁻ · prod = ?

**Interaction:** `predict`: "The cyanide ion attacks…" Choices: (a) "the carbon of the C=O" ✔ (b) "the oxygen of the C=O" (c) "a hydrogen on the CH₃ group". Hint for (b): "The oxygen is δ−. A negative ion is pushed away from it, not drawn to it." Hint for (c): "Those C–H bonds are hardly polar. Look for the atom that is short of electrons."

### Step 4 · Two arrows · derive

**Title:** Step 1: the nucleophile attacks

**Scene:** As step 3 with a second curly arrow from the middle of the C=O double bond to the oxygen. Right: `panel` (x 470, y 90, w 300, title "Mechanism") with "1. $\ce{CN-}$ lone pair → δ+ C", "2. one pair of C=O electrons → O" (line 2 highlighted).

**Body:**

A carbon can't hold more than four bonds (eight outer electrons). So as the new C–C bond forms, one of the two bonds in C=O must break. Its pair of electrons moves onto the oxygen, which can hold them well.

That is the <b>second curly arrow</b>: from the C=O bond to the O. The oxygen now has three lone pairs and a negative charge. The total charge stays −1, as it was on the cyanide ion.

**Callout (insight):** Curly arrows always start at electrons, a lone pair or a bond, and point to where those electrons go. They never start at an atom's nucleus.

**Changes:** `+ a curly arrow from C=O to O` · `+ mechanism panel`

**Metrics:** dC = δ+ · nu = CN⁻ · prod = ?

### Step 5 · Picking up H⁺ · derive

**Title:** Step 2: the oxygen picks up a proton

**Scene:** The intermediate: the carbon now has a single bond to O (charge "−", three lone pairs), a bond down to CN, plus H and CH₃. Upper right of it, an H–C≡N molecule (letters) with a curly arrow from an O lone pair to its H and another from the H–C bond to the C of CN. Panel gains "3. $\ce{O-}$ takes $\ce{H+}$ from HCN" and "product: $\ce{CH3CH(OH)CN}$" (highlighted).

**Body:**

The negative oxygen uses a lone pair to grab a proton, $\ce{H+}$, from a molecule of HCN. That frees a new cyanide ion, which can attack the next ethanal. Overall:

$\ce{CH3CHO + HCN -> CH3CH(OH)CN}$

The product, 2-hydroxypropanenitrile, has one carbon more than ethanal. Chemists use this reaction to <b>lengthen a carbon chain</b>. Two things joined across a double bond: it is an <b>addition</b>, started by a nucleophile.

**Callout (concept):** The C≡N group in the product is a nitrile. Names count its carbon: 2-hydroxypropanenitrile has 3 carbons, like propane.

**Changes:** `~ the C=O becomes C–O⁻ with CN attached` · `+ HCN and two new curly arrows` · `~ panel adds step 3 and the product`

**Metrics:** dC = δ+ · nu = CN⁻ · prod = CH₃CH(OH)CN

### Step 6 · Two mirror forms · insight

**Title:** Attack from above or below

**Scene:** The mechanism goes. Top middle: the C=O group seen edge-on as flat: a horizontal line (the plane, `segment`, muted, x 280–520, y 120) with the carbon at the centre; arrows (`segment`, tone `accent`) come down from above ("from above", x 400 y 40→100) and up from below ("from below"). Bottom: two products (`molecule` with wedge and hash bonds) at x 240 and 560, y 300, mirror images of each other across a dashed `segment` (x 400), each labelled "50%".

**Body:**

The C=O carbon and the three atoms joined to it lie in <b>one flat plane</b>. The cyanide ion can attack from above the plane or from below it, and both are equally likely.

The product's central carbon holds four different groups: H, CH₃, OH and CN. The two ways of attacking give two <b>mirror-image</b> forms that can't be stacked on each other. They form in equal amounts: a 50 : 50 mix, called a <b>racemic mixture</b>.

**Callout (warn):** Nucleophilic addition to an aldehyde like ethanal does not give one mirror form. The flat C=O is attacked equally from both sides, so you get both, 50 : 50.

**Changes:** `− the mechanism` · `+ the flat C=O and attack from both sides` · `+ two mirror-image products`

**Metrics:** dC = δ+ · nu = CN⁻ · prod = 50 : 50 mix

### Step 7 · Hydride attacks · technique

**Title:** Reduction: H⁻ adds to C=O

**Scene:** The products go. Left: propanone (letters, C=O carbon at (200, 210)) with a hydride ion (H with "−" and a lone pair) below it and a curly arrow to the carbon, plus the C=O → O arrow. Arrow (`segment`) to the right labelled "then $\ce{H+}$", then propan-2-ol (letters, x ≈ 560). Below: `panel` (x 120, y 330, w 560): "aldehyde + 2[H] → primary alcohol", "ketone + 2[H] → secondary alcohol".

**Body:**

Sodium tetrahydridoborate, $\ce{NaBH4}$, is a <b>reducing agent</b>. It delivers hydride ions, $\ce{H-}$: a hydrogen with a lone pair. The hydride is a nucleophile, so it attacks the δ+ carbon exactly as cyanide did. Water then gives the oxygen a proton.

So propanone becomes propan-2-ol: $\ce{CH3COCH3 + 2[H] -> CH3CH(OH)CH3}$. Aldehydes give primary alcohols. This undoes the oxidation from the last lesson.

**Callout (tip):** $\ce{[H]}$ means "hydrogen from the reducing agent". $\ce{NaBH4}$ leaves C=C alone, because C=C has no δ+ carbon.

**Changes:** `− the mirror images` · `+ propanone and a hydride ion` · `+ propan-2-ol` · `+ reduction rules`

**Metrics:** dC = δ+ · nu = H⁻ · prod = propan-2-ol

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: ethanal with δ+ and δ− and the cyanide ion with both curly arrows (from step 4), smaller. Right: `panel` "Rules" (x 420, y 60, w 355).

**Body:**

<ul class="takeaways"><li>Oxygen is more electronegative than carbon, so in C=O the carbon is <b>δ+</b> and the oxygen δ−.</li><li>A <b>nucleophile</b> (a lone-pair donor such as $\ce{CN-}$ or $\ce{H-}$) attacks the δ+ carbon.</li><li>Two curly arrows: lone pair → C, and C=O bond → O. Then the $\ce{O-}$ picks up $\ce{H+}$.</li><li>$\ce{CH3CHO + HCN -> CH3CH(OH)CN}$ lengthens the chain by one carbon.</li><li>The flat C=O is attacked from both sides: a 50 : 50 mix of mirror forms.</li><li>$\ce{NaBH4}$ (hydride) reduces aldehydes to primary and ketones to secondary alcohols.</li></ul>

**Callout (next):** Next: carboxylic acids, where a C=O sits next to an O–H and makes the molecule an acid.

**Changes:** `− propanone and products` · `+ the two-arrow attack, small` · `+ recap card`

**Metrics:** dC = δ+ · nu = CN⁻ or H⁻ · prod = addition product

## Recap

- C=O is polar: C δ+, O δ− (electronegativity 2.5 against 3.5).
- Nucleophiles (lone-pair donors) attack the δ+ carbon; C=C attracts electrophiles instead.
- Mechanism: lone pair → C and C=O π pair → O, then $\ce{O-}$ + $\ce{H+}$ → O–H.
- HCN adds to aldehydes and ketones to give hydroxynitriles, one carbon longer.
- Flat C=O: attack from either side, so a racemic (50 : 50) mixture.
- $\ce{NaBH4}$ supplies $\ce{H-}$: aldehyde → primary alcohol, ketone → secondary alcohol.

## Practice

1. In C=O, which atom is δ+, and why? — **Answer:** the carbon — _Why:_ oxygen is more electronegative (3.5 against 2.5), so it pulls the shared electrons towards itself.
2. Which of these can act as a nucleophile: $\ce{CN-}$, $\ce{H+}$, $\ce{NH3}$? — **Answer:** $\ce{CN-}$ and $\ce{NH3}$ — _Why:_ both have a lone pair to donate; $\ce{H+}$ has no electrons at all.
3. What does $\ce{NaBH4}$ turn butanone into? — **Answer:** butan-2-ol, $\ce{CH3CH(OH)CH2CH3}$ — _Why:_ hydride adds to the C=O carbon and the O picks up $\ce{H+}$; a ketone gives a secondary alcohol.
4. HCN adds to propanal. Write the product and find its Mr. — **Answer:** $\ce{CH3CH2CH(OH)CN}$, Mr 85.0 — _Why:_ CN joins the C=O carbon and H joins the O; $\ce{C4H7NO}$: $4 \times 12.0 + 7 \times 1.0 + 14.0 + 16.0 = 85.0$.
5. HCN adds to propanone. Is the product a racemic mixture? — **Answer:** no — _Why:_ the product $\ce{(CH3)2C(OH)CN}$ has two identical $\ce{CH3}$ groups on the central carbon, so attack from above and below give the same molecule.

## Visuals needed

- `molecule`: letters mode for ethene, ethanal, propanone, propan-2-ol, the alkoxide intermediate, HCN and the cyanide ion (charges, lone pairs, atom rings); wedge and hash bonds for the two mirror-image products (with atom labels OH, CH₃, CN).
- `curlyArrow` (new): a curved arrow from a lone pair or bond to an atom. Built here from an `arc` with an arrowhead through the two end points.
- `segment`: the flat C=O plane seen edge-on, attack arrows, the mirror line, reaction arrows.
- `panel`: electronegativity, mechanism steps, reduction rules, recap.

## Next up

`carboxylic-acids`: a C=O next to an O–H makes the carboxyl group, and the O–H gives up a proton far more easily than in an alcohol.
