---
id: resonance
module: 09-bonding-and-shapes
title: Resonance: when one drawing isn’t enough
summary: Ozone’s two bonds are exactly the same length, yet no single Lewis structure can show that. The real molecule is a blend of drawings.
level: intermediate
minutes: 9
requires: [dative-and-multiple-bonds]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Resonance: when one drawing isn’t enough

## Why this matters

Ozone shields us from the Sun's ultraviolet light. Its Lewis structure says one bond is short and one is long, but measurements say both are the same. Explaining that needs a new idea, resonance, which also explains chalk's carbonate ion, the nitrate in fertilisers and the special stability of benzene.

## Goals

1. See why one Lewis structure can’t describe ozone (ticks at step 2)
2. Find a bond order by sharing the pairs out over the bonds (ticks at step 3)
3. Explain that the real molecule is a blend that never flips (ticks at step 5)
4. Spot resonance in benzene and nitrate (ticks at step 7)

## Misconceptions this lesson fixes

- **The Lewis structure is exactly the molecule** → ozone's drawing predicts 121 and 148 pm; both bonds are 128 pm (steps 1–2).
- **Resonance means the molecule flips between forms** → the predict step and the paint analogy show the real ion is one blend all the time (steps 4–5).
- **The bonds in a blend are all double bonds / one of them is special** → 4 pairs over 3 bonds give bond order 1.33 for every bond (step 4).
- **Moving an atom gives a resonance structure** → only electron pairs move (step 7).

## Metrics (HUD)

| key | label       | meaning                                 |
| --- | ----------- | --------------------------------------- |
| dr  | Drawings    | number of equally good Lewis structures |
| bo  | Bond order  | shared pairs per bond                   |
| len | Bond length | length of the bonds we are looking at   |

Checks (python3): O₃ $3 \times 6 = 18$; drawing: 3 shared pairs (6 electrons) + 6 lone pairs (12) = 18. Formal charges: end O with 1 bond and 3 lone pairs $6 - (6 + 1) = -1$; middle O with 3 bond electrons' halves and 1 lone pair $6 - (2 + 3) = +1$; double-bonded end $6 - (4 + 2) = 0$; total 0. Bond order $3 \div 2 = 1.5$. Lengths: O=O (O₂) 121 pm, O–O (H₂O₂) 148 pm, ozone 128 pm (127.8). CO₃²⁻ $4 + 18 + 2 = 24$; 4 shared pairs + 8 lone pairs = 12 pairs = 24 ✓; charges $-1 \times 2 = -2$ ✓; $4 \div 3 = 1.33$; $-2 \div 3 = -⅔$ per O. C–O 143 pm, C=O 120 pm, carbonate 129 pm. Benzene: 6 ring bonds, 3 double + 3 single = 9 pairs, $9 \div 6 = 1.5$; C–C 154, C=C 134, benzene 140 pm. NO₃⁻ $5 + 18 + 1 = 24$; N with 4 bonds, no lone pair: $5 - 4 = +1$; two O⁻: total $+1 - 2 = -1$ ✓; $4 \div 3 = 1.33$. Practice: SO₂ $6 + 12 = 18$, 1.5; HCOO⁻ (methanoate) C–O bonds $3 \div 2 = 1.5$.

## Storyboard

### Step 1 · Ozone’s two bonds · problem

**Title:** Which bond in ozone is the double one?

**Scene:** Left: ozone as a Lewis structure (`molecule` letters, middle O at (230, 185), ends at (145, 245) and (315, 245)), double bond on the left: lone pairs (2 on the left O, 1 on the middle, 3 on the right), "+" on the middle O and "−" on the right O. Labels above each bond: "121 pm" and "148 pm" (muted). Under it "ozone, $\ce{O3}$" and "one long, one short?" (tone `unknown`). Right: `panel` "Oxygen–oxygen bonds" (x 440, y 110, w 330): "O=O in $\ce{O2}$: 121 pm", "O–O in $\ce{H2O2}$: 148 pm", "measured in ozone: both 128 pm" (highlighted).

**Body:**

High in the sky, <b>ozone</b>, $\ce{O3}$, soaks up harmful ultraviolet light from the Sun. Its Lewis structure has 18 outer electrons: one O=O double bond, one O–O single bond.

A double bond between oxygens is 121 pm long; a single one is 148 pm. So ozone should have one short bond and one long one. But when chemists measure it, <b>both bonds are 128 pm</b>. Why?

**Callout (concept):** The + and − mark charges inside the drawing. The end oxygen with one bond and three lone pairs has 7 electrons of its own, one more than an O atom, so it is −. The middle one has 5, so it is +.

**Changes:** `+ ozone’s Lewis structure` · `+ the bond lengths it predicts` · `+ the measured lengths`

**Metrics:** dr = 1 · bo = 2 and 1 · len = ?

### Step 2 · Two good drawings · explore

**Title:** Two drawings, equally good

**Scene:** Same layout; the question goes and the label under ozone names the form. Drawing A: double bond left (121 pm left, 148 pm right). Drawing B: double bond right, lone pairs and the − swapped (148 pm left, 121 pm right). Real: both bonds order 1.5 (one solid line plus a faint dashed line), "−½" on each end, both labels "128 pm" (tone `result`), "the real molecule: a blend".

**Body:**

There is no reason the double bond should be on the left. Put it on the right and you get drawing B: the same atoms in the same places, with the electron pairs moved. Both drawings follow every rule.

Switch between A, B and the real molecule. Neither drawing alone matches the measurement. The real molecule is a <b>blend</b> of the two, with two identical bonds.

**Callout (tip):** Drawings like A and B are called <b>resonance structures</b>. Chemists join them with a double-headed arrow, A ↔ B, and call the blend the resonance hybrid.

**Changes:** `− the question` · `~ the double bond moves between sides` · `+ the real, blended molecule`

**Metrics:** dr = 2 · bo = 2 and 1 · len = ? (live: B 1 and 2, ?; Real 1.5 and 1.5, 128 pm)

**Interaction:** `toggle` Ozone: Drawing A (start) · Drawing B · Real. Bonds tween between orders 2, 1 and 1.5; lone pairs, charges, lengths and metrics change.

### Step 3 · Share the pairs out · derive

**Title:** Bond order: share the pairs over the bonds

**Scene:** The real ozone stays, both bonds "128 pm". The panel becomes "Bond order": "shared pairs: $2 + 1 = 3$", "bonds: 2", "bond order $= 3 \div 2 = 1.5$" (highlighted), "between single (1) and double (2)".

**Body:**

Count the shared pairs in either drawing: 2 in the double bond plus 1 in the single bond, 3 pairs. In the real molecule those 3 pairs are spread over <b>2 bonds</b>, so each bond has $3 \div 2 = 1.5$ pairs.

The number of shared pairs per bond is the <b>bond order</b>. A bond of order 1.5 sits between a single and a double bond, so its length, 128 pm, sits between 148 pm and 121 pm. The extra pair is not stuck between two atoms: it is <b>delocalised</b>, spread over all three.

**Callout (insight):** The charge is spread too. Each end oxygen carries half a negative charge, which is why the hybrid shows −½ on both ends.

**Changes:** `− the switch` · `~ the real molecule, both bonds 1.5` · `+ bond-order working`

**Metrics:** dr = 2 · bo = 1.5 · len = 128 pm

### Step 4 · Chalk and eggshells · predict

**Title:** How long are carbonate’s three bonds?

**Scene:** Ozone goes. Left: one drawing of the carbonate ion (`molecule` letters, C at (230, 225), O up, lower left and lower right at 85): C=O to the top O (2 lone pairs), C–O⁻ to the other two (3 lone pairs and "−" each), inside square brackets (open `polygon`s) with "2−". Under it "one drawing of carbonate". Right: `panel` "Carbon–oxygen bonds" (x 450, y 100, w 320): "C–O single bond: 143 pm", "C=O double bond: 120 pm", "carbonate: ? ? ?". After the reveal: all three bonds become order 1.33 (solid + faint dashed), lone pairs go, each O shows "−⅔"; label "the real ion: all three alike" (tone `result`); last line "carbonate: all three 129 pm" (highlighted).

**Body:**

The carbonate ion, $\ce{CO3^2-}$, is in chalk, limestone, marble and eggshells. It has $4 + 3 \times 6 + 2 = 24$ outer electrons. One drawing has one C=O double bond and two C–O single bonds, each on an O with a − charge.

What do you expect the three carbon–oxygen bonds to measure?

After the reveal:

<b>All three are the same: 129 pm.</b> The double bond can go to any of the three oxygens, so there are three equally good drawings, and the real ion is a blend of all three.

There are 4 shared pairs over 3 bonds: bond order $4 \div 3 \approx 1.33$. So each bond is nearer a single bond than a double, and the 2− charge is spread over three oxygens, −⅔ each.

**Callout (tip):** The extra 2 electrons in the count come from the ion’s 2− charge. For a positive ion, take electrons away instead.

**Changes:** `− ozone` · `+ one drawing of the carbonate ion` · `~ (after you answer) the real ion: three equal bonds`

**Metrics:** dr = ? · bo = ? · len = ? (after the answer: dr = 3, bo = 1.33, len = 129 pm)

**Interaction:** `predict`: "In a carbonate ion, the three C–O bonds are…" Choices: (a) "one short (120 pm) and two long (143 pm), as drawn" (b) "changing: the double bond hops from one oxygen to the next" (c) "all the same length, between 120 and 143 pm" ✔ (d) "all double bonds, 120 pm". Hint for (a): "The drawing could put the double bond on any of the three oxygens. Nothing makes one oxygen special." Hint for (b): "Measure as fast as you like, and you never catch one short bond. The ion doesn’t flip between drawings." Hint for (d): "That would need 6 shared pairs. There are only 4 shared pairs for the 3 bonds."

### Step 5 · A blend, not a flip · insight

**Title:** The real ion is always the blend

**Scene:** The card and brackets go. Top row: the three carbonate drawings, small (x 140, 400, 660; y 130), double bond on a different O in each, lone pairs left out (note "(lone pairs left out)"), joined by "↔". Below: the real ion (x 400, y 320, all bonds 1.33, "−⅔" on each O), labelled "the real ion" (tone `result`) and "(always this)".

**Body:**

The three drawings are not three kinds of carbonate taking turns. They are three incomplete pictures of <b>one</b> real ion, which is the same all the time.

Think of green paint made from blue and yellow. It is not blue one second and yellow the next: it is green all the time. Resonance structures are the blue and the yellow; the real ion is the green.

**Callout (warn):** Resonance does not mean the molecule flips back and forth. The double-headed arrow ↔ joins drawings; it is not a reaction arrow, and nothing moves.

**Changes:** `− the bond-length card` · `+ all three drawings, side by side` · `~ the real ion below them`

**Metrics:** dr = 3 · bo = 1.33 · len = 129 pm

### Step 6 · Benzene’s ring · explore

**Title:** Benzene: six carbons, six equal bonds

**Scene:** The carbonates go. Left: benzene (`molecule` letters, ring of 6 C at radius 70 round (220, 215), H at radius 118), label under it. Right: `panel` "Carbon–carbon bonds" (x 440, y 110, w 330): "C–C single bond: 154 pm", "C=C double bond: 134 pm", "drawing: 3 long, 3 short" (highlighted). Drawing 1 and 2 swap which ring bonds are double; Real shows all six as order 1.5 and the last line "benzene: all six 140 pm".

**Body:**

Benzene, $\ce{C6H6}$, is a ring of six carbon atoms. A Lewis structure needs alternating single and double bonds round the ring, and there are two ways to place them.

Switch between the two drawings and the real molecule. Every ring bond in real benzene is <b>140 pm</b>, between a single and a double bond: 9 shared pairs over 6 bonds, bond order 1.5.

**Callout (insight):** The three “extra” pairs in benzene are delocalised round the whole ring. This makes benzene much more stable than a ring with three fixed double bonds would be.

**Changes:** `− the carbonate drawings` · `+ the benzene ring` · `+ carbon–carbon bond lengths`

**Metrics:** dr = 2 · bo = 2 or 1 · len = 154 or 134 pm (live: Real bo = 1.5, len = 140 pm)

**Interaction:** `toggle` Benzene: Drawing 1 (start) · Drawing 2 · Real. Ring bond orders tween; the label, panel and metrics change.

### Step 7 · Spot it yourself · technique

**Title:** Bond order in the nitrate ion

**Scene:** Benzene goes. Left: one drawing of nitrate (like carbonate, N at (220, 225) with "+", one N=O and two N–O⁻) in brackets with "−"; "nitrate, $\ce{NO3-}$: one of 3 drawings" under it. Right: `panel` "Nitrate" (x 440, y 100, w 330): "$5 + 3 \times 6 + 1 = 24$ electrons", "shared pairs: $2 + 1 + 1 = 4$", "N–O bonds: 3", "bond order = ?" (highlighted). After the answer: "bond order $= 4 \div 3 = 1.33$".

**Body:**

Look for resonance whenever you can move a double bond to an equally good place <b>without moving any atom</b>. The nitrate ion, $\ce{NO3-}$, found in fertilisers, has the same shape of drawing as carbonate.

Count the shared pairs in this drawing, then share them over the three N–O bonds. What is the bond order of each bond in the real ion?

After the reveal:

<b>1.33.</b> The drawing has $2 + 1 + 1 = 4$ shared pairs over 3 bonds: $4 \div 3 \approx 1.33$, the same as carbonate. The double bond could be on any of the three oxygens, so all three bonds are equal.

**Callout (tip):** Same atoms in the same places, pairs moved, every drawing equally good: that is resonance. If an atom has to move, it is a different molecule, not a resonance structure.

**Changes:** `− benzene` · `+ one drawing of nitrate` · `+ the count`

**Metrics:** dr = 3 · bo = ? · len = – (after the answer: bo = 1.33)

**Interaction:** `input`: "Bond order of each N–O bond: …" Answer 1.33, tolerance 0.01. Hint for 1.5: "That is right for ozone and benzene. Here there are 4 pairs over 3 bonds." Hint for 2 or 1: "That is one bond in the drawing. The real ion shares 4 pairs equally over all 3 bonds." Hint for 0.75: "Divide the pairs by the bonds: 4 ÷ 3, not 3 ÷ 4." Other: "Shared pairs: 2 in the double bond and 1 in each single bond. Divide by the 3 bonds."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Nitrate goes. Left: real ozone (small, (200, 120)) and real benzene (small, (200, 300)). Right: `panel` "Rules" (x 410, y 80, w 365): "atoms stay put; only pairs move", "real molecule = blend of drawings", "bond order = shared pairs ÷ bonds", "blended bonds: equal, in between", "it never flips between drawings".

**Body:**

<ul class="takeaways"><li>When a double bond can sit in two or more equally good places, one Lewis structure isn’t enough. These drawings are <b>resonance structures</b>, joined by ↔.</li><li>Only electron pairs move between them; atoms stay put.</li><li>The real molecule is a <b>blend</b> (the resonance hybrid), the same all the time. It never flips.</li><li><b>Bond order</b> = shared pairs ÷ bonds: ozone and benzene 1.5, carbonate and nitrate 1.33.</li><li>Blended bonds are all equal, between single and double in length; the pairs and charge are <b>delocalised</b>.</li></ul>

**Callout (next):** Next: Lewis structures are flat, but molecules are not. Why is water bent?

**Changes:** `− nitrate` · `+ ozone and benzene as blends` · `+ recap card`

**Metrics:** dr = 2 or more · bo = 1.5, 1.33 · len = in between

## Recap

- Several equally good Lewis structures (pairs moved, atoms fixed) are resonance structures, joined by ↔.
- The real molecule is one blend (hybrid), the same all the time; it never flips.
- Bond order = shared pairs ÷ bonds (ozone, benzene 1.5; carbonate, nitrate 1.33).
- Blended bonds are equal and between single and double length; pairs and charge are delocalised.

## Practice

1. Sulfur dioxide, $\ce{SO2}$, can be drawn O=S–O or O–S=O (with one lone pair on S). What is the S–O bond order, and are the two bonds equal? — **Answer:** 1.5; yes, equal — _Why:_ 3 shared pairs over 2 bonds, and both drawings are equally good.
2. Which of these are resonance structures of each other: (a) ozone's drawings A and B; (b) ethanol and methoxymethane (same formula, atoms joined differently)? — **Answer:** (a) only — _Why:_ in (b) atoms are joined differently, so they are different molecules, not drawings of one.
3. In benzene, how many shared pairs are in the ring, and what is each ring bond's order? — **Answer:** 9 pairs; 1.5 — _Why:_ 3 double bonds (2 pairs each, 6) + 3 single bonds (3) = 9 pairs over 6 bonds.
4. A friend says "carbonate spends a third of its time in each drawing." What would you tell them? — **Answer:** it never changes; it is always the blend — _Why:_ every measurement finds three equal 129 pm bonds; the drawings are incomplete pictures of one ion.
5. The methanoate ion, $\ce{HCOO-}$ (from ant stings), has a C bonded to H and two O. One drawing has C=O and C–O⁻. What is the C–O bond order, and what charge sits on each O in the real ion? — **Answer:** 1.5; −½ on each O — _Why:_ 3 shared pairs over the 2 C–O bonds, and the 1− charge is shared by the 2 oxygens.

## Visuals needed

- `molecule` (letters): ozone, carbonate, nitrate and benzene; fractional bond orders (1.5, 1.33) with the 'aromatic' bond style for hybrids; `charges` for −, +, −½, −⅔; bond orders tween when switching drawings.
- `polygon` (open): ion brackets. `text`: ↔ arrows, bond-length labels. `panel`: lengths, working, rules.

## Next up

`vsepr-shapes`: Lewis structures are flat; counting the pairs round an atom tells you the real 3D shape, and why water is bent.
