---
id: curly-arrows
module: 14-organic-foundations
title: 'Curly arrows: drawing how bonds break'
summary: Sunlight splits chlorine one way and water splits hydrogen chloride another. One small arrow shows exactly where the electrons go.
level: intermediate
minutes: 9
requires: [functional-groups, bond-polarity]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Curly arrows: drawing how bonds break

## Why this matters

A covalent bond is a pair of shared electrons, and every reaction breaks some bonds and makes others. Chemists track those electron pairs with one small drawing, the curly arrow. Learn to read and draw it here, and every mechanism in the rest of organic chemistry (radicals, additions, substitutions) becomes a short story you can follow.

## Goals

1. Tell homolytic fission (one electron each, radicals) from heterolytic fission (both to one atom, ions) (ticks at step 2)
2. Predict which atom takes the pair in a polar bond (ticks at step 3)
3. Read full and half-headed curly arrows (ticks at step 4)
4. Start a curly arrow at a lone pair or a bond, never at an atom with no electrons to give (ticks at step 5)
5. Work out the charges after an arrow by counting electrons (ticks at step 6)

## Misconceptions this lesson fixes

- **A curly arrow shows an atom moving** → it shows a pair of electrons moving; the atoms follow because the bond went with the electrons (steps 4 and 5, warn).
- **A bond always splits evenly** → in a polar bond the more electronegative atom takes both electrons: H–Cl gives $\ce{H+}$ and $\ce{Cl-}$ (step 3).
- **An arrow can start at $\ce{H+}$** → $\ce{H+}$ has no electrons, so nothing can flow from it; the arrow starts at the lone pair that reaches for it (step 5).
- **Charges appear from nowhere** → counting the electrons each atom owns shows where every + and − comes from, and the total never changes (step 6).

## Metrics (HUD)

| key    | label  | meaning                                       |
| ------ | ------ | --------------------------------------------- |
| split  | Split  | how the bond breaks: homolytic or heterolytic |
| arrow  | Arrow  | the arrow drawn: full (2 e⁻) or half (1 e⁻)   |
| charge | Charge | total charge before → after                   |

Checks: electronegativity on the Pauling scale, as in `bond-polarity`: H 2.1, Cl 3.0, O 3.5; H–Cl difference $3.0 - 2.1 = 0.9$; Cl–Cl difference 0. Electron ownership (lone-pair electrons count fully, each bond counts 1 for each atom) and charge = outer electrons of the free atom − electrons owned: Cl in H–Cl owns $6 + 1 = 7$, group 17 has 7 outer electrons, charge 0; $\ce{Cl-}$ owns 8, charge $7 - 8 = -1$; H in H–Cl owns 1, charge 0; $\ce{H+}$ owns 0, charge $1 - 0 = +1$. O in $\ce{OH-}$ owns $6 + 1 = 7$, O has 6, charge −1; O in $\ce{H2O}$ owns $4 + 2 = 6$, charge 0. Totals: $\ce{HCl -> H+ + Cl-}$: 0 → $+1 - 1 = 0$; $\ce{OH- + H+ -> H2O}$: $-1 + 1 = 0$ → 0. $\ce{Cl2 -> 2Cl^.}$: 2 Cl atoms both sides; each $\ce{Cl^.}$ owns $6 + 1 = 7$, charge 0. Practice: $\ce{H2O + H+ -> H3O+}$: O in $\ce{H3O+}$ owns $2 + 3 = 5$, charge $6 - 5 = +1$; total $0 + 1 = +1$ both sides. $\ce{NH3 + H+ -> NH4+}$: N owns 4, charge $5 - 4 = +1$. Br–Br in sunlight: $\ce{Br2 -> 2Br^.}$.

## Storyboard

### Step 1 · Two broken bonds · problem

**Title:** Where do the bond's electrons go?

**Scene:** Two molecules with the bonding pair drawn as two blue dots (`dot` r 5, ids `e0`–`e3`) between the letters, no bond line. Left: Cl and Cl (`molecule` id `cl2`, letters) centred (200, 150), atoms 100 apart. Right: H and Cl (`molecule` id `hcl`) centred (600, 150). Under each a down arrow (`segment`, y 200 → 260) and a "?" (tone `unknown`, y 300). Labels (y 370): "chlorine in sunlight" (x 200) and "hydrogen chloride in water" (x 600).

**Body:**

A covalent bond is <b>a pair of shared electrons</b>, drawn here as two blue dots. Chlorine, $\ce{Cl2}$, splits apart in sunlight. Hydrogen chloride, HCl, splits apart when it dissolves in water.

Both bonds break, but they give very different things. When a bond breaks, where do its two electrons go?

**Callout (concept):** We draw only the two electrons in the bond. Each chlorine atom also has six more outer electrons, in three lone pairs, that stay where they are.

**Changes:** `+ a Cl–Cl and an H–Cl bond, electrons drawn` · `+ two question marks`

**Metrics:** split = ? · arrow = ? · charge = ?

### Step 2 · Two ways to split · explore

**Title:** Share them out, or give both to one atom

**Scene:** The H–Cl and the arrows go. Left: the Cl–Cl (`cl2`) at (300, 200) with `e0`, `e1` between the atoms. Right: `panel` (x 470, y 110, w 300) titled "What happens". Toggle: Intact: atoms 100 apart, panel "2 shared electrons", "each Cl owns 1 of them". One each: the atoms slide 220 apart, one dot stays beside each atom; labels "$\ce{Cl^.}$" under both (y 260); panel "Homolytic fission", "1 electron to each atom", "makes radicals". Both to one: atoms slide apart, both dots go to the right-hand atom, which gets "−", the left one "+"; panel "Heterolytic fission", "both electrons to one atom", "makes ions".

**Body:**

Use the switch. If the pair is shared out, each atom leaves with <b>one</b> electron. That is <b>homolytic fission</b> ("same-splitting"). An atom or group with an unpaired electron is a <b>radical</b>, written with a dot: $\ce{Cl^.}$.

If one atom takes <b>both</b> electrons, it becomes a negative ion and the other a positive ion. That is <b>heterolytic fission</b> ("different-splitting").

**Callout (insight):** Two identical atoms pull equally, so sunlight splits $\ce{Cl2}$ the even way: two chlorine radicals. Radicals are very reactive, because the lone electron is hungry for a partner.

**Changes:** `− the H–Cl and arrows` · `~ the Cl–Cl moves to the left` · `+ a switch: how the pair splits` · `+ a card`

**Metrics:** split = — (live: intact —; one each homolytic; both to one heterolytic) · arrow = ? · charge = 0 → 0

**Interaction:** `toggle` "Split the pair": Intact (start) / One each / Both to one. The atoms and dots slide; the card and the split metric change.

### Step 3 · Who takes the pair? · predict

**Title:** When HCl splits in water, which atom takes both electrons?

**Scene:** The Cl–Cl and card go. H–Cl (`hcl`) at (280, 200), dots `e2`, `e3` between. Right: `panel` (x 480, y 110, w 290) "Pauling electronegativity": "H 2.1", "Cl 3.0", "difference 0.9". After the reveal: the atoms slide apart (H to x 180, Cl to x 400), both dots go beside the Cl, "+" on H and "−" on Cl; labels under them "$\ce{H+}$: a bare proton" and "$\ce{Cl-}$: a chloride ion" (y 270).

**Body:**

In hydrogen chloride the bond is polar: chlorine pulls the shared electrons harder than hydrogen does. Water molecules help pull the atoms apart. Which atom leaves with both electrons?

After the reveal:

<b>Chlorine takes the pair.</b> It is more electronegative (3.0 against 2.1), so the electrons were already closer to it. It leaves as a chloride ion, $\ce{Cl-}$, and the hydrogen leaves as $\ce{H+}$, a bare proton with no electrons at all.

**Callout (tip):** The rule of thumb: in heterolytic fission, the more electronegative atom takes the pair and becomes negative.

**Changes:** `− the Cl–Cl and card` · `+ an H–Cl with its pair` · `+ electronegativity card` · `~ (after you answer) the pair goes to Cl`

**Metrics:** split = ? · arrow = ? · charge = ? (after the answer: split = heterolytic · charge = 0 → 0)

**Interaction:** `predict`: "Which atom takes both electrons?" Choices: (a) "Chlorine: it is more electronegative" ✔ (b) "Hydrogen: it is the smaller atom, so it holds on tighter" (c) "Neither: they share them out, one each, as in chlorine". Hint for (b): "Size isn't the test. Electronegativity is: Cl 3.0 pulls harder than H 2.1." Hint for (c): "An even split suits two identical atoms. H and Cl pull unequally, and water pulls the ions apart."

### Step 4 · The curly arrow · insight

**Title:** One arrow per pair of electrons

**Scene:** The card goes; the dots become bond lines. Top row (y 130): H–Cl (`hcl`, letters, H at x 120, Cl at x 200) with a full curly arrow (`arc` with arrowhead, tone `accent`) from the middle of the bond to the Cl; a reaction arrow (`segment`, x 270 → 340); then "$\ce{H+}$" (x 400) and "$\ce{Cl-}$" with four lone pairs (x 480). Right label (x 620): "full head: a pair". Bottom row (y 300): Cl–Cl (`cl2`, Cl at x 120 and 200) with two half-headed arrows (`arc` plus one barb), one from the bond to each atom; reaction arrow; "$\ce{Cl^.}$ + $\ce{Cl^.}$" (x 440). Right label (x 620): "half head: one electron".

**Body:**

Chemists draw these moves with a <b>curly arrow</b>. Its tail sits on the electrons that move (here, the bond line, which stands for the shared pair). Its head points to where they go. A full arrowhead means <b>a pair</b> of electrons.

For homolytic fission, each electron goes its own way, so you draw two arrows with half heads, called <b>fish-hook arrows</b>. Each one carries <b>a single electron</b>.

**Callout (concept):** A line between two letters is a shared pair. Two dots beside a letter are a lone pair: two outer electrons not used in a bond.

**Changes:** `~ dots become bond lines` · `+ a full curly arrow on H–Cl` · `+ two fish-hook arrows on Cl–Cl` · `+ the products`

**Metrics:** split = both kinds · arrow = full and half · charge = 0 → 0

### Step 5 · Where arrows start · technique

**Title:** Make a bond: where does the arrow start?

**Scene:** The two rows go. A hydroxide ion (`molecule` id `oh`, letters: O at (200, 220), H to its left at (120, 220)) with three lone pairs (up, right, down) and "−" on O. An $\ce{H+}$ (`molecule` id `hp`, letters, at (380, 220), charge "+"). Three dashed tap circles (muted): `tLp` round the O's right-hand lone pair, `tH` round the $\ce{H+}$, `tBond` round the O–H bond. Right: `panel` (x 470, y 110, w 300) "Making water": "$\ce{OH- + H+ -> H2O}$", "tap where the arrow starts". After the right tap: a curly arrow from the lone pair to the H⁺; the circle turns `result`; the panel adds "lone pair → new O–H bond".

**Body:**

Now a bond forms. A hydroxide ion meets a hydrogen ion and they make water. The new O–H bond needs a pair of electrons. Tap the place where the curly arrow should start.

After the reveal:

The arrow starts at a <b>lone pair on the oxygen</b> and points at the $\ce{H+}$. That pair becomes the new O–H bond, so the arrow shows the bond being made.

**Callout (warn):** A curly arrow shows electrons moving, never atoms. It always starts at electrons: a lone pair or a bond. Never start one at $\ce{H+}$ or any atom with nothing to give.

**Changes:** `− the two rows` · `+ a hydroxide ion and a hydrogen ion` · `+ three places to tap` · `~ (after you find it) the arrow appears`

**Metrics:** split = — · arrow = ? · charge = −1 + 1 (after the answer: arrow = full · charge = 0 → 0)

**Interaction:** `tap` "Tap where the arrow starts" (one), answer `tLp`. Hint for `tH`: "$\ce{H+}$ has no electrons at all, so nothing can flow from it. The arrow points to it." Hint for `tBond`: "Moving this pair would take electrons out of the O–H bond and break it. You want a new bond."

### Step 6 · Counting charges · derive

**Title:** Why the charges come out as they do

**Scene:** The tap circles go. Left: one reaction, switched by the toggle. "H–Cl splits": H–Cl with its arrow (H at (140, 160), Cl at (220, 160)) and $\ce{H+}$, $\ce{Cl-}$ at (180, 300). "Water forms": $\ce{OH-}$ and $\ce{H+}$ with the arrow at (200, 160) and water (letters, two lone pairs on O) at (200, 300). A down arrow between (x 200, y 205 → 255). Right: `panel` (x 410, y 70, w 360) "Electrons each atom owns". H–Cl: "Cl before: 6 + 1 = 7, has 7: charge 0", "Cl after: 8, has 7: charge −1", "H before: 1, has 1: charge 0", "H after: 0, has 1: charge +1", "total: 0 → 0" (highlighted). Water: "O before: 6 + 1 = 7, has 6: charge −1", "O after: 4 + 2 = 6, has 6: charge 0", "H before: 0, has 1: charge +1", "H after: 1, has 1: charge 0", "total: 0 → 0" (highlighted).

**Body:**

Count the electrons each atom <b>owns</b>: all of its lone-pair electrons, plus one from each bond it shares. Compare that with the outer electrons the free atom has (Cl 7, O 6, H 1). One more than that gives a charge of −1; one fewer gives +1.

An arrow only moves electrons from one place to another, so <b>the total charge never changes</b>. Use the switch to check both reactions.

**Callout (tip):** The quick version: the atom the arrow points at gains a share of electrons and goes one step more negative; the atom the electrons leave goes one step more positive.

**Changes:** `− the tap circles` · `+ a switch between two reactions` · `+ electron-counting card`

**Metrics:** split = heterolytic · arrow = full · charge = 0 → 0 (live: H–Cl "0 → 0"; water "−1 + 1 → 0")

**Interaction:** `toggle` "Reaction": H–Cl splits (start) / Water forms. The molecules and card change.

### Step 7 · Givers and takers · insight

**Title:** Arrows run from electron-rich to electron-poor

**Scene:** The reactions and card go. Left: `panel` (x 40, y 90, w 280) "Nucleophiles: give a pair": "$\ce{OH-}$", "$\ce{H2O}$", "$\ce{NH3}$", "$\ce{Cl-}$", "a C=C π bond". Right: `panel` (x 480, y 90, w 280) "Electrophiles: take a pair": "$\ce{H+}$", "δ+ carbon in C–Br", "δ+ end of $\ce{Br2}$", "$\ce{CH3+}$". A thick arrow (`segment`, tone `accent`, x 335 → 465, y 200) with "electrons" under it (y 230). Bottom text (y 400): "every curly arrow: from a nucleophile to an electrophile".

**Body:**

Almost every heterolytic arrow runs the same way: <b>from something rich in electrons to something short of them</b>. The giver has a lone pair, a negative charge or a π bond. The taker has a positive charge or a δ+ atom.

A pair-giver is a <b>nucleophile</b> ("nucleus-lover": it seeks positive charge). A pair-taker is an <b>electrophile</b> ("electron-lover").

**Callout (insight):** Water and ammonia are neutral, yet they are nucleophiles: what counts is a lone pair to give, not a charge.

**Changes:** `− the reactions and card` · `+ nucleophiles card` · `+ electrophiles card` · `+ an arrow between them`

**Metrics:** split = heterolytic · arrow = rich → poor · charge = conserved

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The cards go. Left: the H–Cl with its full arrow (y 150) and the Cl–Cl with its fish-hooks (y 300), x 110–210. Right: `panel` "Curly arrows" (x 330, y 60, w 440): "Homolytic: one electron each, radicals", "Heterolytic: both to one atom, ions", "Full head: a pair; half head: one", "Start at a lone pair or a bond", "Charge is the same before and after", "Nucleophile → electrophile".

**Body:**

<ul class="takeaways"><li>A covalent bond is a shared pair of electrons.</li><li><b>Homolytic fission</b>: one electron to each atom, making <b>radicals</b> such as $\ce{Cl^.}$. <b>Heterolytic fission</b>: both to one atom, making ions.</li><li>In a polar bond, the more electronegative atom takes the pair.</li><li>A full curly arrow moves a <b>pair</b>; a fish-hook moves <b>one</b> electron. Arrows start at a lone pair or a bond.</li><li>Arrows never change the total charge. They run from a <b>nucleophile</b> (pair-giver) to an <b>electrophile</b> (pair-taker).</li></ul>

**Callout (next):** Next: alkanes and free-radical substitution, where fish-hook arrows explain why chlorine and methane need light to react.

**Changes:** `− the two cards and arrow` · `+ both arrow types, small` · `+ recap card`

**Metrics:** split = both kinds · arrow = full and half · charge = conserved

## Recap

- Homolytic fission: each atom gets one electron; radicals form.
- Heterolytic fission: one atom gets both electrons (the more electronegative one); ions form.
- Full-headed curly arrow = movement of an electron pair; fish-hook = one electron.
- Arrows start at a lone pair or a bond and end at an atom or between two atoms.
- Charge = outer electrons of the free atom − electrons owned; total charge is conserved.
- Nucleophiles give a pair; electrophiles accept one.

## Practice

1. When Br–Br is split by sunlight, each Br atom gets one electron. Which kind of fission is this, and what forms? — **Answer:** homolytic; two bromine radicals, $\ce{Br^.}$ — _Why:_ identical atoms share the pair out evenly, one electron each.
2. H–Br splits heterolytically. Which ions form? — **Answer:** $\ce{H+}$ and $\ce{Br-}$ — _Why:_ Br (2.8) is more electronegative than H (2.1), so it takes the pair.
3. How many electrons does one fish-hook arrow move? And a full curly arrow? — **Answer:** one; two — _Why:_ a half head stands for one electron, a full head for a pair.
4. Water reacts with $\ce{H+}$ to give $\ce{H3O+}$. Where does the curly arrow start, and what is the charge on O afterwards? — **Answer:** at a lone pair on O; +1 — _Why:_ O then owns 2 (one lone pair) + 3 (three bonds) = 5 electrons, one fewer than its 6, so +1.
5. Ammonia, $\ce{NH3}$, has no charge. Explain why it is a nucleophile. — **Answer:** its N has a lone pair to give — _Why:_ a nucleophile is a pair-giver; with $\ce{H+}$ it forms $\ce{NH4+}$, where N owns 4 electrons, one fewer than its 5, so +1.

## Visuals needed

- `molecule` (letters): Cl–Cl, H–Cl with the bond order going 0 ↔ 1 and atoms sliding apart; $\ce{OH-}$ with three lone pairs; $\ce{H+}$; water with two lone pairs; `charges` for +, −.
- `dot` (blue, r 5): bonding electrons that slide to one atom or one each.
- `curlyArrow` (new): full curly arrow built from an `arc` with arrowhead through two end points, as in `nucleophilic-addition`. `fishHook` (new): the same `arc` without a head plus one short `segment` barb on one side.
- `panel`, `segment`, `circle` (dashed tap targets), `text`.

## Next up

`alkanes-and-radicals`: alkanes ignore most reagents, but radicals made by light attack them; fish-hook arrows show the chain reaction step by step.
