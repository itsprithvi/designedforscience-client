---
id: electrophilic-substitution
module: 16-organic-reactions
title: Electrophilic substitution on benzene
summary: Benzene ignores bromine until a pinch of iron goes in. Then a hydrogen on the ring is swapped for bromine in two steps, and the same two steps make dyes, medicines and plastics.
level: advanced
minutes: 9
requires: [benzene]
curricula: [CBSE 11, ISC 12, TN HSC 2, A Level 9701]
---

# Electrophilic substitution on benzene

## Why this matters

Almost every useful aromatic compound, from paracetamol to the dyes in cloth, starts with benzene that has had one hydrogen swapped for something else. Benzene's ring of electrons is stable, so it won't do this alone. Seeing how a catalyst makes a strong electron-seeker, and how the ring attacks it and then rebuilds itself, explains a whole family of reactions with one mechanism.

## Goals

1. Explain how a catalyst turns bromine into the electrophile $\ce{Br+}$ (ticks at step 2)
2. Draw the first step: the ring's electrons attack the electrophile, giving a positive intermediate (ticks at step 4)
3. Draw the second step: $\ce{H+}$ leaves and the ring is restored, and the catalyst is given back (ticks at step 5)
4. Apply the same mechanism to nitration and Friedel–Crafts reactions (ticks at step 6)
5. Calculate a percentage yield (ticks at step 7)

## Misconceptions this lesson fixes

- **The H falls off first and the new group fills the gap** → a C–H bond doesn't break by itself; the ring's electrons attack first and $\ce{H+}$ leaves second (step 3).
- **Benzene adds bromine like an alkene once a catalyst is there** → the product is $\ce{C6H5Br}$ + HBr, not $\ce{C6H6Br2}$: the ring is rebuilt (steps 3 and 5).
- **The catalyst gets used up** → $\ce{FeBr3}$ is turned into $\ce{FeBr4-}$ and then given back when $\ce{H+}$ leaves (step 5).

## Metrics (HUD)

| key  | label        | meaning                                |
| ---- | ------------ | -------------------------------------- |
| E    | Electrophile | the positive particle the ring attacks |
| cat  | Catalyst     | what makes the electrophile            |
| prod | Product      | the substituted benzene                |
| yld  | Yield        | percentage yield in the worked example |

Checks (python3, kit masses C 12.0, H 1.0, N 14.0, O 16.0, Cl 35.5, Br 79.9): $\ce{2Fe + 3Br2 -> 2FeBr3}$: Fe 2, Br 6 ✔. $\ce{Br2 + FeBr3 -> Br+ + FeBr4-}$: Br 5, charge 0 = +1 − 1 ✔. $\ce{H+ + FeBr4- -> HBr + FeBr3}$: charge 0 ✔. $\ce{C6H6 + Br2 -> C6H5Br + HBr}$ ✔. $\ce{HNO3 + H2SO4 -> NO2+ + HSO4- + H2O}$: H $1 + 2 = 1 + 2$, N 1, O $3 + 4 = 2 + 4 + 1$, S 1, charge 0 ✔. $\ce{C6H6 + HNO3 -> C6H5NO2 + H2O}$: H 7, O 3 ✔. $\ce{CH3Cl + AlCl3 -> CH3+ + AlCl4-}$ ✔. $\ce{C6H6 + CH3Cl -> C6H5CH3 + HCl}$: C 7, H 9 ✔. $\ce{CH3COCl + AlCl3 -> CH3CO+ + AlCl4-}$ ✔. $\ce{C6H6 + CH3COCl -> C6H5COCH3 + HCl}$: C 8, H 9, O 1, Cl 1 ✔. Mr: benzene 78.0, bromobenzene $72.0 + 5.0 + 79.9 = 156.9$, nitrobenzene $72.0 + 5.0 + 14.0 + 32.0 = 123.0$, methylbenzene 92.0, phenylethanone $\ce{C8H8O}$ $96.0 + 8.0 + 16.0 = 120.0$. Intermediate: 6 ring electrons − 2 used in the C–Br bond = 4 over 5 carbons, charge +1. Yield: $98.4 / 123.0 \times 100 = 80\%$; wrong way round $123.0 / 98.4 \times 100 = 125\%$. Practice 5: $39.0 / 78.0 = 0.500$ mol, at most $0.500 \times 123.0 = 61.5$ g, $52.3 / 61.5 \times 100 = 85.0\%$.

## Storyboard

### Step 1 · A pinch of iron · problem

**Title:** What does a pinch of iron do?

**Scene:** Two test tubes (`glass` tube) of benzene with bromine, red-brown: left (base (180, 370)) unchanged, label "no iron"; right (base (380, 370)) paler, with bubbles, a few iron filings at the bottom (`solid`) and wavy fume lines (`polygon`, open, tone `muted`) above the mouth, label "+ iron filings". Right column (x 610): `text` "no iron: no change" (tone `muted`), "+ iron: colour fades", "steamy HBr fumes", "bromobenzene forms" (tone `result`), and a big "?" (tone `unknown`).

**Body:**

Mix benzene with bromine and nothing happens, as the last lesson predicted. Add a pinch of iron filings and the red-brown colour starts to fade. Steamy fumes of hydrogen bromide come off.

The liquid left is bromobenzene, $\ce{C6H5Br}$: one hydrogen on the ring has been swapped for bromine. A pinch of iron does this for a lot of bromine. <b>What does the iron do, and how does the swap happen?</b>

**Callout (concept):** Bromine and benzene are both toxic. This reaction is only done by trained chemists in a fume cupboard; here you study it on paper.

**Changes:** `+ two tubes of benzene and bromine` · `+ iron in one of them` · `+ what you see`

**Metrics:** E = ? · cat = ? · prod = ? · yld = ?

### Step 2 · Making Br⁺ · explore

**Title:** The catalyst makes an electrophile

**Scene:** The tubes go. Left, switched by the toggle: "Br₂ alone": a Br–Br molecule (letters, x 200–265, y 210), caption "both atoms the same: not polar"; "with FeBr₃": Br–Br next to an iron atom with three Br (letters, Br at x 140 and 205, Fe at 280, its Br right, up and down), a dashed bond from the inner Br to Fe, δ+ on the outer Br, δ− on the inner Br, a curly arrow (`arc` with arrowhead) from the Br–Br bond to the inner Br, and below "→ $\ce{Br+}$ + $\ce{FeBr4-}$". Right: `panel` (x 450, y 110, w 325, title "The catalyst") with "$\ce{2Fe + 3Br2 -> 2FeBr3}$", "$\ce{Br2 + FeBr3 -> Br+ + FeBr4-}$", "$\ce{Br+}$: short of electrons", "a strong electrophile" (highlighted); for Br₂ alone "$\ce{Br2}$: both atoms the same", "no δ+ or δ−", "too weak to attack the ring" (highlighted).

**Body:**

The iron first reacts with a little bromine to make iron(III) bromide: $\ce{2Fe + 3Br2 -> 2FeBr3}$. Switch it on. The iron in $\ce{FeBr3}$ has room for one more pair of electrons, so it pulls on a bromine molecule.

The Br–Br pair moves onto the bromine next to the iron, which leaves as $\ce{FeBr4-}$. The other bromine is left as $\ce{Br+}$, short of electrons: a strong <b>electrophile</b>, a particle that seeks a pair of electrons.

**Callout (tip):** Bromine on its own is not polar, so it can't break into benzene's stable ring. The catalyst turns it into something the ring's electrons are strongly drawn to.

**Changes:** `− the tubes` · `+ bromine, which you can pair with FeBr₃` · `+ catalyst panel`

**Metrics:** E = Br⁺ · cat = FeBr₃ · prod = ? · yld = ? (live: Br₂ alone E "none", cat "none")

**Interaction:** `toggle` "Bromine": Br₂ alone · with FeBr₃ (start with FeBr₃). The molecule, charges, arrow and panel change.

### Step 3 · Swap how? · predict

**Title:** How does Br⁺ take the place of an H?

**Scene:** Benzene (letters with no C labels, hexagon radius 55, centre (230, 250), a circle inside) with the H on its top carbon drawn (230, 150). A $\ce{Br+}$ (letters, charge "+") up and to the right at (360, 120). After the reveal a curly arrow runs from the ring's circle to the $\ce{Br+}$. Right: `text` "the ring: 6 shared electrons" and "$\ce{Br+}$: wants a pair" (x 600).

**Body:**

A $\ce{Br+}$ meets a benzene ring. At the end, a Br sits where an H was. In what order do things happen?

After the reveal:

<b>The ring attacks first; the H leaves second.</b> Two of the ring's six delocalised electrons form a bond to $\ce{Br+}$. Only then does the carbon holding the Br let go of its H, as $\ce{H+}$.

**Callout (warn):** The H doesn't fall off first, and nothing adds for good. The order is: ring electrons attack, then $\ce{H+}$ leaves, and the ring is whole again.

**Changes:** `− the catalyst picture` · `+ benzene with one H shown` · `+ a Br⁺ nearby` · `~ (after you answer) a curly arrow from the ring to Br⁺`

**Metrics:** E = Br⁺ · cat = FeBr₃ · prod = ? · yld = ?

**Interaction:** `predict`: "Br⁺ ends up where an H was. How?" Choices: (a) "The H leaves first, then Br⁺ fills the gap" (b) "Br⁺ adds, then a Br⁻ adds to the next carbon" (c) "The ring's electrons bond to Br⁺, then the H leaves as H⁺" ✔. Hint for (a): "Nothing pulls the H off on its own: a C–H bond is strong. Something has to happen to the ring first." Hint for (b): "That is addition. It would break the ring of six electrons and lose 152 kJ/mol of stability."

### Step 4 · The ring attacks · derive

**Title:** Step 1: two ring electrons grab Br⁺

**Scene:** The same ring, now the intermediate: the top carbon holds H (up-left) and Br (up-right); the circle is replaced by a horseshoe (`arc`, radius 33, open towards the top carbon) with a "+" in the middle. Right: `panel` (x 470, y 110, w 305, title "Mechanism"): "1. ring pair → $\ce{Br+}$" (highlighted), "top C: H, Br, 2 ring C", "4 electrons over 5 C: charge +".

**Body:**

Two electrons from the ring make a new C–Br bond. That carbon now has four bonds, to H, Br and two ring carbons, so it drops out of the ring of shared electrons.

The other five carbons share the remaining four electrons, drawn as a horseshoe, and together carry a <b>positive charge</b>. This intermediate has lost the ring's extra stability, so it doesn't last long.

**Callout (insight):** Making this intermediate is the slow, uphill step. That is why benzene needs a strong electrophile like $\ce{Br+}$, and a catalyst to make it.

**Changes:** `~ Br⁺ bonds to the top carbon` · `~ the circle becomes a horseshoe with +` · `+ mechanism panel`

**Metrics:** E = Br⁺ · cat = FeBr₃ · prod = ? · yld = ?

### Step 5 · Back to the ring · derive

**Title:** Step 2: H⁺ leaves and the ring returns

**Scene:** The intermediate moves up left (centre (200, 190), radius 50). "$\ce{FeBr4-}$" (`text`, (85, 90)) with a curly arrow to the H, and a curly arrow from the C–H bond into the ring. An arrow (`segment`, x 300–450, y 190) to bromobenzene (skeletal with circle, centre (580, 200), Br on top) and "+ HBr". Below: `panel` (x 100, y 290, w 600): "C–H pair drops back into the ring", "$\ce{H+ + FeBr4- -> HBr + FeBr3}$: catalyst back", "overall: $\ce{C6H6 + Br2 -> C6H5Br + HBr}$" (highlighted).

**Body:**

$\ce{FeBr4-}$ takes the $\ce{H+}$. The pair of electrons from the C–H bond drops back into the ring, so the ring of six delocalised electrons is whole again and the charge is gone.

$\ce{H+}$ and $\ce{FeBr4-}$ make HBr, the steamy fumes, and give back $\ce{FeBr3}$, so it is a true <b>catalyst</b>. One H has been swapped for one Br: <b>electrophilic substitution</b>.

**Callout (concept):** "Electrophilic": started by an electron-seeker. "Substitution": one atom swapped for another. The name describes the mechanism.

**Changes:** `~ the intermediate moves up` · `+ FeBr₄⁻ and two curly arrows` · `+ bromobenzene and HBr` · `+ summary panel`

**Metrics:** E = Br⁺ · cat = FeBr₃ · prod = C₆H₅Br · yld = ?

### Step 6 · Other electrophiles · explore

**Title:** Same two steps, different electrophile

**Scene:** The mechanism goes. Left: benzene (skeletal with circle, radius 45, centre (95, 200)) → arrow (`segment`, x 165–320) with the reagents above it and the conditions below → the product (radius 45, centre (400, 200), its new group on the top carbon). Right: `panel` (x 500, y 95, w 275, title "This reaction"): "electrophile: …", "catalyst: …", "product: …", "Mr …". Under it two equations (`text`, y 330 and 380): how the electrophile forms, and the overall reaction. The toggle switches between bromination ($\ce{Br2}$, $\ce{FeBr3}$, room temperature; $\ce{Br+}$; bromobenzene, 156.9), nitration (concentrated $\ce{HNO3}$ and $\ce{H2SO4}$, about 50 °C; $\ce{NO2+}$; nitrobenzene, 123.0), alkylation ($\ce{CH3Cl}$, $\ce{AlCl3}$, dry; $\ce{CH3+}$; methylbenzene, 92.0) and acylation ($\ce{CH3COCl}$, $\ce{AlCl3}$, dry, warm; $\ce{CH3CO+}$; phenylethanone, 120.0).

**Body:**

Switch between four reactions. Each uses a catalyst to make a different electrophile, and each follows the same two steps: the ring attacks, then $\ce{H+}$ leaves.

Nitration puts on an $\ce{NO2}$ group, the first step towards many dyes and medicines. The two <b>Friedel–Crafts</b> reactions, with $\ce{AlCl3}$, join a new <b>carbon</b> group to the ring: that is how chemists build bigger aromatic molecules.

**Callout (tip):** Nitration is kept at about 50 °C so that only one $\ce{NO2}$ group goes onto each ring.

**Changes:** `− the mechanism` · `+ one reaction you can switch` · `+ its panel and equations`

**Metrics:** E = NO₂⁺ · cat = H₂SO₄ · prod = nitrobenzene · yld = ? (live: bromination Br⁺, FeBr₃, bromobenzene; nitration NO₂⁺, H₂SO₄, nitrobenzene; alkylation CH₃⁺, AlCl₃, methylbenzene; acylation CH₃CO⁺, AlCl₃, phenylethanone)

**Interaction:** `toggle` "Reaction": bromination · nitration · alkylation · acylation (start nitration). Reagents, conditions, product, panel, equations and metrics change.

### Step 7 · How much product? · technique

**Title:** The percentage yield of nitrobenzene

**Scene:** Left: nitrobenzene (skeletal with circle, radius 45, centre (180, 210), "NO₂" on top), "nitrobenzene, Mr 123.0" under it. Right: `panel` (x 380, y 80, w 395, title "Yield"): "$\ce{C6H6 + HNO3 -> C6H5NO2 + H2O}$", "78.0 g benzene = 1.00 mol", "at most 1.00 mol = 123.0 g", "collected: 98.4 g", "yield = 98.4 ÷ 123.0 × 100 = ?" (highlighted; after the answer "= 80%").

**Body:**

Chemists judge a reaction by its <b>percentage yield</b>: the mass you get as a percentage of the most you could get.

Benzene's Mr is 78.0, so 78.0 g is 1.00 mol. One mole of benzene gives at most one mole of nitrobenzene, 123.0 g. A chemist collects 98.4 g. What is the percentage yield?

After the answer:

<b>80%.</b> $98.4 \div 123.0 \times 100 = 80$. Some benzene doesn't react, a little turns into other products, and some nitrobenzene is lost when it is separated and purified.

**Callout (insight):** Nitrobenzene is turned into phenylamine (aniline), the starting point for many bright dyes for cloth.

**Changes:** `− the reaction switch` · `+ nitrobenzene` · `+ yield calculation` · `~ (after you answer) the yield`

**Metrics:** E = NO₂⁺ · cat = H₂SO₄ · prod = nitrobenzene · yld = ? (after the answer 80%)

**Interaction:** `input`: "Percentage yield (%)". Answer 80, tolerance 0.5. Hint for 0.8: "That is the fraction. Multiply by 100 to make a percentage." Hint for 125: "Divide what you got by the most you could get, not the other way round." Other: "Divide 98.4 by 123.0, then multiply by 100."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the intermediate (letters, radius 45, centre (190, 190)) with H, Br, the horseshoe and "+", and "the intermediate: + on 5 carbons" under it. Right: `panel` "Rules" (x 420, y 60, w 355).

**Body:**

<ul class="takeaways"><li>A catalyst makes a strong <b>electrophile</b>: $\ce{Br+}$ from $\ce{Br2}$ and $\ce{FeBr3}$, $\ce{NO2+}$ from $\ce{HNO3}$ and $\ce{H2SO4}$.</li><li>Step 1: two of the ring's electrons bond to the electrophile, giving a positive intermediate.</li><li>Step 2: $\ce{H+}$ leaves, its C–H pair returns to the ring, and the ring is whole again.</li><li>The catalyst is given back: $\ce{H+ + FeBr4- -> HBr + FeBr3}$.</li><li>Friedel–Crafts reactions with $\ce{AlCl3}$ join carbon groups to the ring.</li><li>Percentage yield = mass got ÷ most possible × 100.</li></ul>

**Callout (next):** Next: polymers, where thousands of small molecules join into one long chain.

**Changes:** `− nitrobenzene and the yield` · `+ the intermediate, small` · `+ recap card`

**Metrics:** E = Br⁺, NO₂⁺, … · cat = FeBr₃ or AlCl₃ · prod = substituted benzene · yld = 80%

## Recap

- Benzene needs a strong electrophile, made by a catalyst ($\ce{FeBr3}$, $\ce{H2SO4}$, $\ce{AlCl3}$).
- Step 1: ring electrons attack E⁺, giving a positive intermediate (4 electrons over 5 carbons).
- Step 2: $\ce{H+}$ leaves, the ring is restored and the catalyst is given back.
- Bromination, nitration and Friedel–Crafts alkylation and acylation all follow these two steps.
- Percentage yield = actual mass ÷ greatest possible mass × 100.

## Practice

1. What is the electrophile in nitration, and how is it made? — **Answer:** $\ce{NO2+}$ — _Why:_ concentrated sulfuric acid reacts with nitric acid: $\ce{HNO3 + H2SO4 -> NO2+ + HSO4- + H2O}$.
2. Cyclohexene reacts with bromine on its own, but benzene needs $\ce{FeBr3}$. Why? — **Answer:** benzene's delocalised ring is much more stable — _Why:_ breaking into it costs the 152 kJ/mol of extra stability, so only a strong electrophile like $\ce{Br+}$ can start the reaction.
3. Write the equation for making methylbenzene from benzene and name the catalyst. — **Answer:** $\ce{C6H6 + CH3Cl -> C6H5CH3 + HCl}$, with $\ce{AlCl3}$ — _Why:_ $\ce{AlCl3}$ makes $\ce{CH3+}$, which the ring attacks; then $\ce{H+}$ leaves and joins $\ce{Cl-}$.
4. Why is $\ce{FeBr3}$ called a catalyst and not a reactant? — **Answer:** it is given back at the end — _Why:_ it becomes $\ce{FeBr4-}$ in step 1, then $\ce{H+ + FeBr4- -> HBr + FeBr3}$ in step 2.
5. 39.0 g of benzene is nitrated and 52.3 g of nitrobenzene is collected. What is the percentage yield? — **Answer:** 85.0% — _Why:_ $39.0 / 78.0 = 0.500$ mol, so at most $0.500 \times 123.0 = 61.5$ g; $52.3 / 61.5 \times 100 = 85.0\%$.

## Visuals needed

- `glass`: test tubes with bromine, bubbles and iron filings.
- `molecule`: letters mode for Br₂, Br₂ with FeBr₃ (a dashed bond), Br⁺ and the intermediate (only the reacting H drawn); skeletal rings with a circle for the products, with group labels (Br, NO₂, CH₃, CH₃ and =O).
- `circle` and `arc`: the ring's circle and the horseshoe of the intermediate.
- `curlyArrow` (new): curved arrows from a bond or the ring to an atom. Built here from an `arc` with an arrowhead through the two end points, as in nucleophilic addition.
- `panel`: catalyst, mechanism, reaction data, yield, recap.

## Next up

`polymers`: small molecules with a C=C, or with a reactive group at each end, join into chains thousands of units long.
