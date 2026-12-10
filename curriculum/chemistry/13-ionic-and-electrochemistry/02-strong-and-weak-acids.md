---
id: strong-and-weak-acids
module: 13-ionic-and-electrochemistry
title: Strong and weak acids: Ka
summary: Two acids at the same concentration fizz at very different speeds. Count how many molecules actually give their proton away, and one number, Ka, tells you which acid is strong.
level: intermediate
minutes: 9
requires: [bronsted-lowry, equilibrium-constant]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Strong and weak acids: Ka

## Why this matters

A bottle of hydrochloric acid and a bottle of ethanoic acid (the acid in vinegar) can carry exactly the same label, 0.1 mol/dm³, yet one is far more acidic. Magnesium fizzes hard in one and gently in the other. The difference is not how much acid there is but how many of its molecules give away their proton, and an equilibrium constant, $K_a$, measures it.

## Goals

1. Describe a strong acid as fully ionised and a weak acid as partly ionised, at equilibrium (ticks at step 2)
2. Tell strength apart from concentration (ticks at step 3)
3. Write $K_a$ for a weak acid and calculate it from measurements (ticks at step 4)
4. Rank acids by $K_a$ and by $\mathrm{p}K_a = -\log_{10} K_a$ (ticks at step 6)
5. Explain why a weak acid reacts more slowly but gives the same amount of product (ticks at step 7)

## Misconceptions this lesson fixes

- **A strong acid is a concentrated acid** → 0.01 mol/dm³ hydrochloric acid is strong; 2 mol/dm³ ethanoic acid is weak (step 3).
- **Weak acids have fewer protons to give, so they make less hydrogen** → both acids give 60 cm³ of hydrogen in the end, one slowly (step 7).
- **A bigger pKa means a stronger acid** → the minus sign flips it: smaller pKa, stronger acid (step 6).

## Metrics (HUD)

| key | label   | meaning                                                   |
| --- | ------- | --------------------------------------------------------- |
| ion | Ionised | percentage of the acid's molecules that gave their proton |
| ka  | $K_a$   | acid dissociation constant, mol/dm³                       |
| pka | p$K_a$  | $-\log_{10} K_a$                                          |

Checks (python3, solving $x^2/(c - x) = K_a$ exactly): ethanoic acid $K_a = 1.8 \times 10^{-5}$ at 0.1 mol/dm³: $x = 1.33 \times 10^{-3}$, 1.33% ionised, "about 1 in 75", pH 2.88 ("2.9"). From the measured $[\ce{H3O+}] = 1.34 \times 10^{-3}$: $K_a = (1.34 \times 10^{-3})^2/(0.1 - 0.00134) = 1.82 \times 10^{-5}$, "$1.8 \times 10^{-5}$". Water: $1000/18.0 = 55.6$ mol/dm³. 2 mol/dm³ ethanoic acid: 0.30% ionised, pH 2.22 ("2.2"); 0.01 mol/dm³ HCl: pH 2.0. Citric (first proton) $K_a = 7.4 \times 10^{-4}$: 8.2% (8 of 100), pKa 3.13; carbonic $K_a = 4.5 \times 10^{-7}$: 0.21% (0 of 100, "about 1 in 470"), pKa 6.35; methanoic $K_a = 1.8 \times 10^{-4}$: pKa 3.74; ethanoic pKa 4.74 (4.745). Hydrogen: 50 cm³ × 0.1 mol/dm³ = 0.005 mol acid; $\ce{Mg + 2HCl -> MgCl2 + H2}$ (Mg 1, H 2, Cl 2), so 0.0025 mol $\ce{H2}$ × 24 dm³/mol (RTP) = 0.060 dm³ = 60 cm³. Equations: $\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$ (C 2, H 6, O 3; charge 0 = −1 + 1).

## Storyboard

### Step 1 · Same label, new fizz · problem

**Title:** Same concentration, different acid

**Scene:** Top: a `phScale` (x 100, y 70, w 600) with markers at 1 ("hydrochloric") and 2.9 ("ethanoic"). Below: two beakers (`glass`, base y 360, x 230 and 570), each with a strip of magnesium fizzing: left liquid `phColor(1)`, 12 bubbles; right `phColor(2.9)`, 3 bubbles. Under them: "0.1 mol/dm³ hydrochloric acid" and "0.1 mol/dm³ ethanoic acid".

**Body:**

Two bottles on a shelf both say 0.1 mol/dm³ (0.1 M). One holds hydrochloric acid; the other holds ethanoic acid, the acid in vinegar. Each litre has the same number of acid molecules.

Yet universal indicator turns red in one and orange in the other: pH 1 against pH 2.9. Drop magnesium ribbon into each and one fizzes hard, the other gently. <b>What is different?</b>

**Callout (tip):** Use dilute acids, small pieces of magnesium and goggles. The gas given off is hydrogen, so keep flames away.

**Changes:** `+ two beakers of acid with magnesium` · `+ the pH scale with both acids marked`

**Metrics:** ion = ? · ka = ? · pka = ?

### Step 2 · Count the protons · explore

**Title:** 100 molecules in each beaker

**Scene:** The beakers and scale go. Left: 100 acid molecules as a 10 × 10 block of `counter`s (r 10, x 80–314, y 100–334): blue = kept its proton, red = gave it away. Legend under the block. Right: a `panel` (x 380, y 100, w 390) "Out of 100 molecules": the count and the verdict; under it, the equation. Toggle "Acid": hydrochloric / ethanoic. Hydrochloric: all 100 red; "100 gave their proton"; "strong acid: ionises completely"; $\ce{HCl + H2O -> H3O+ + Cl-}$. Ethanoic: 1 red; "about 1 gave its proton (1 in 75)"; "weak acid: ionises partly"; $\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$.

**Body:**

Zoom in on 100 acid molecules in each beaker. Flip the switch between the two acids.

In hydrochloric acid <b>every</b> HCl molecule has given its proton to water. In ethanoic acid only about <b>1 molecule in 75</b> has; the rest stay whole. Forward and backward reactions balance in a dynamic equilibrium that sits far to the left.

An acid that ionises completely is a <b>strong acid</b>. One that ionises only partly is a <b>weak acid</b>.

**Callout (concept):** Ionise means split into ions. A one-way arrow, →, says a reaction goes to completion; ⇌ says it stops at an equilibrium.

**Changes:** `− beakers and pH scale` · `+ 100 molecules` · `+ acid switch`

**Metrics:** ion = 1.3% (hydrochloric: 100%) · ka = ? · pka = ?

**Interaction:** `toggle` "Acid": hydrochloric / ethanoic (start ethanoic). The red counters, the panel, the equation and the Ionised metric update.

### Step 3 · Strong or concentrated? · predict

**Title:** Which one is the strong acid?

**Scene:** The block goes. Two beakers (`glass`, base y 300, x 230 and 570), both liquid `phColor(2)`, named above: left "2 mol/dm³ ethanoic acid", right "0.01 mol/dm³ hydrochloric acid". Under each, "pH ?" and "ionised: ?" (tone `unknown`). After the reveal: "pH 2.2", "ionised: 0.3%" and "pH 2.0", "ionised: 100%" (tone `result`).

**Body:**

The left beaker holds ethanoic acid 200 times more concentrated than the hydrochloric acid on the right.

Which one is the strong acid?

After the reveal:

<b>Hydrochloric acid is the strong one</b>, even at 0.01 mol/dm³: every molecule still gives its proton. Ethanoic acid stays weak however much you add. At 2 mol/dm³ only about 0.3% of its molecules ionise.

Their pH is almost the same, 2.2 and 2.0. Many molecules each rarely ionised can make about as many $\ce{H3O+}$ ions as a few molecules that all ionise.

**Callout (warn):** <b>Strong does not mean concentrated.</b> Concentration says how much acid is in each litre; strength says what fraction of its molecules give away a proton. You can have a dilute strong acid or a concentrated weak one.

**Changes:** `− the 100 molecules` · `+ two beakers` · `~ (after you answer) pH and % ionised fill in`

**Metrics:** ion = ? · ka = ? · pka = ?

**Interaction:** `predict`: "Which is the strong acid?" Choices: (a) "the 2 mol/dm³ ethanoic acid: it is 200 times more concentrated" (b) "the 0.01 mol/dm³ hydrochloric acid" ✔ (c) "both: their pH is almost the same". Hint for (a): "That makes it concentrated: lots of acid molecules in each litre. But only about 3 in every 1000 of them give their proton." Hint for (c): "Their pH is close, but for different reasons. Strength is about the fraction of molecules that ionise."

### Step 4 · Measuring weakness · derive

**Title:** The acid dissociation constant, $K_a$

**Scene:** The beakers go. Top: $\ce{CH3COOH + H2O <=> CH3COO- + H3O+}$ (y 60). Left: $K_a = [\ce{H3O+}][\ce{CH3COO-}] \,/\, [\ce{CH3COOH}]$ (`text`, size 20, at (220, 175)) and under it "water is left out:" / "55.6 mol/dm³, hardly changes" (tone `muted`). Right: a `panel` "0.1 mol/dm³ ethanoic acid" (x 430, y 110, w 340): "$[\ce{H3O+}] = [\ce{CH3COO-}] = 1.34 \times 10^{-3}$", "$[\ce{CH3COOH}] = 0.1 - 0.00134 = 0.0987$", "$K_a = \dfrac{(1.34 \times 10^{-3})^2}{0.0987}$", "$= 1.8 \times 10^{-5}$ mol/dm³" (highlighted).

**Body:**

Every equilibrium has a constant, K: products over reactants, each as a concentration in mol/dm³. For an acid in water it is called the <b>acid dissociation constant</b>, $K_a$.

Water is left out. There is so much of it, 55.6 mol/dm³, that its concentration hardly changes, so it is folded into the constant.

Measurements on 0.1 mol/dm³ ethanoic acid find only $1.34 \times 10^{-3}$ mol/dm³ of $\ce{H3O+}$, and the same of ethanoate. Put the numbers in: <b>$K_a = 1.8 \times 10^{-5}$ mol/dm³</b>.

**Callout (insight):** A small $K_a$ means a weak acid: the ions on top of the fraction are tiny compared with the whole molecules underneath. A strong acid's $K_a$ is huge; HCl's is more than a million.

**Changes:** `− the two beakers` · `+ the equilibrium` · `+ the $K_a$ expression` · `+ working for ethanoic acid`

**Metrics:** ion = 1.3% · ka = $1.8 \times 10^{-5}$ · pka = ?

### Step 5 · Four acids · explore

**Title:** A bigger $K_a$, a stronger acid

**Scene:** The working goes. The block of 100 molecules returns (left). Right: a `table` (x 360, y 80, columns 140, 140, 140): "Acid | Found in | $K_a$"; "hydrochloric | stomach | $> 10^{6}$"; "citric | lemons | $7.4 \times 10^{-4}$"; "ethanoic | vinegar | $1.8 \times 10^{-5}$"; "carbonic | fizzy drinks | $4.5 \times 10^{-7}$", the chosen row highlighted. Under it: "0.1 mol/dm³: N of 100 molecules ionised". Toggle "Acid": hydrochloric / citric / ethanoic / carbonic: 100, 8, 1 and 0 red counters (100%, 8.2%, 1.3%, 0.21%).

**Body:**

Here are four acids, each at 0.1 mol/dm³. Switch between them and watch how many of the 100 molecules give away a proton.

The bigger $K_a$, the more molecules ionise: <b>a bigger $K_a$ means a stronger acid</b>. Lemon's citric acid is stronger than vinegar's ethanoic acid, and the carbonic acid in fizzy drinks is weaker still: about 1 molecule in 470.

**Callout (tip):** Citric acid has three protons to give. The $K_a$ here is for the first one, which leaves most easily.

**Changes:** `− the working` · `+ the 100 molecules again` · `+ table of four acids` · `+ acid switch`

**Metrics:** ion = 1.3% · ka = $1.8 \times 10^{-5}$ · pka = ? (live: hydrochloric 100%, $> 10^{6}$; citric 8.2%, $7.4 \times 10^{-4}$; ethanoic 1.3%, $1.8 \times 10^{-5}$; carbonic 0.21%, $4.5 \times 10^{-7}$)

**Interaction:** `toggle` "Acid": hydrochloric / citric / ethanoic / carbonic (start ethanoic). The red counters, the highlighted row, the caption and the metrics update.

### Step 6 · pKa · technique

**Title:** Friendlier numbers: $\mathrm{p}K_a$

**Scene:** The block goes. Top: a `table` (x 110, y 70, columns 200, 200, 180): "Acid | $K_a$ | $\mathrm{p}K_a$"; "citric | $7.4 \times 10^{-4}$ | 3.13"; "methanoic | $1.8 \times 10^{-4}$ | ?"; "ethanoic | $1.8 \times 10^{-5}$ | 4.74"; "carbonic | $4.5 \times 10^{-7}$ | 6.35". Below: a `panel` (x 110, y 290, w 580): "$\mathrm{p}K_a = -\log_{10} K_a$", "ethanoic acid: $-\log_{10}(1.8 \times 10^{-5}) = 4.74$", "methanoic acid: $-\log_{10}(1.8 \times 10^{-4}) = \ ?$". After the answer, the "?" in the table and panel become 3.74 (highlighted).

**Body:**

$K_a$ values have awkward powers of ten, so chemists use a logarithm: $\mathrm{p}K_a = -\log_{10} K_a$. The log of a number is the power of ten that makes it, so $10^{-5}$ gives a pKa of 5.

The minus sign flips the order: <b>the smaller the pKa, the stronger the acid</b>. Each step of 1 in pKa is a factor of 10 in $K_a$.

Methanoic acid, from ant stings, has $K_a = 1.8 \times 10^{-4}$. What is its pKa?

After the reveal:

<b>3.74.</b> Its $K_a$ is 10 times bigger than ethanoic acid's, so its pKa is exactly 1 smaller: 4.74 − 1 = 3.74. Methanoic acid is the stronger of the two.

**Callout (concept):** The “p” in pKa, and in pH, means “take minus the log”. The next lesson uses it to calculate pH.

**Changes:** `− the 100 molecules and the table of uses` · `+ table of $K_a$ and pKa` · `+ the pKa rule` · `~ (after you answer) methanoic acid's pKa fills in`

**Metrics:** ion = 1.3% · ka = $1.8 \times 10^{-5}$ · pka = 4.74

**Interaction:** `input`: "pKa of methanoic acid: …" Answer 3.74, tolerance 0.02. Hint for −3.74: "Keep the minus sign in front of the log: it makes pKa positive." Hint for 4.74: "That's ethanoic acid. Methanoic acid's $K_a$ is 10 times bigger, so its pKa is 1 smaller." Other: "Work out $-\log_{10}(1.8 \times 10^{-4})$ on a calculator."

### Step 7 · Slower, not less · insight

**Title:** A weak acid gives the same hydrogen, slowly

**Scene:** The tables go. Left: `axes` (x 90, y 70, w 360, h 270; time 0–20, volume 0–70, ylabel "hydrogen (cm³)", xlabel "time") with two `plot` curves: hydrochloric (tone `error`) rising steeply, ethanoic (tone `blue`) rising slowly, both levelling at 60 (dashed `segment` at 60, labelled "60 cm³"). Curve labels "hydrochloric" (top left, above the dashed line) and "ethanoic" (under its curve). Right: a `panel` "50 cm³ of 0.1 mol/dm³ acid" (x 490, y 90, w 280): "$0.05 \times 0.1 = 0.005$ mol acid", "$\ce{Mg + 2HCl -> MgCl2 + H2}$", "$0.005 \div 2 = 0.0025$ mol $\ce{H2}$", "$\times$ 24 dm³/mol (RTP) = 60 cm³" (highlighted).

**Body:**

Add plenty of magnesium to 50 cm³ of each acid and collect the hydrogen. Hydrochloric acid gives it fast, ethanoic acid slowly. But in the end <b>both give 60 cm³</b>.

As magnesium uses up the $\ce{H3O+}$ ions, the ethanoic acid equilibrium shifts to the right (Le Chatelier) and more molecules ionise, until every one has given its proton. A weak acid reacts <b>more slowly, not less</b>.

**Callout (insight):** A strong acid's conjugate base is very weak: $\ce{Cl-}$ almost never takes a proton back. Ethanoate, the conjugate base of a weak acid, takes protons back easily, and that holds the equilibrium on the left.

**Changes:** `− the tables` · `+ graph of hydrogen against time` · `+ working for the final volume`

**Metrics:** ion = 1.3% · ka = $1.8 \times 10^{-5}$ · pka = 4.74

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The graph goes. Left: the 100 molecules of ethanoic acid, 1 red. Right: a `panel` "Rules" (x 380, y 90, w 390): "strong: ionises completely (→)", "weak: ionises partly (⇌)", "strength ≠ concentration", "$K_a = [\ce{H3O+}][\ce{A-}]/[\ce{HA}]$", "bigger $K_a$ = smaller pKa = stronger".

**Body:**

<ul class="takeaways"><li>A <b>strong acid</b> ionises completely; a <b>weak acid</b> ionises only partly and reaches an equilibrium.</li><li><b>Strength is not concentration</b>: one is the fraction that ionises, the other is how much acid is in each litre.</li><li>For $\ce{HA + H2O <=> A- + H3O+}$, $K_a = \dfrac{[\ce{H3O+}][\ce{A-}]}{[\ce{HA}]}$; water is left out.</li><li>A bigger $K_a$ means a stronger acid. $\mathrm{p}K_a = -\log_{10} K_a$, so a smaller pKa means a stronger acid.</li><li>A weak acid reacts more slowly but gives the same amount of product in the end.</li></ul>

**Callout (next):** Next: turn concentrations into pH, for strong acids, alkalis and weak acids.

**Changes:** `− the graph` · `+ ethanoic acid's 100 molecules` · `+ recap card`

**Metrics:** ion = 1.3% · ka = $1.8 \times 10^{-5}$ · pka = 4.74

## Recap

- Strong acid: ionises completely (→). Weak acid: ionises partly (⇌), at equilibrium.
- Strength (fraction ionised) is not concentration (mol/dm³).
- $K_a = [\ce{H3O+}][\ce{A-}]/[\ce{HA}]$; ethanoic acid $K_a = 1.8 \times 10^{-5}$ mol/dm³.
- $\mathrm{p}K_a = -\log_{10} K_a$: smaller pKa, stronger acid; ethanoic acid pKa = 4.74.
- Weak acids react more slowly but give the same total product.

## Practice

1. Nitric acid ionises completely in water. Is it strong or weak, and which arrow do you use? — **Answer:** strong; a one-way arrow, $\ce{HNO3 + H2O -> H3O+ + NO3-}$ — _Why:_ complete ionisation is what “strong” means.
2. Write the $K_a$ expression for hydrofluoric acid, $\ce{HF}$. — **Answer:** $K_a = [\ce{H3O+}][\ce{F-}]/[\ce{HF}]$ — _Why:_ $\ce{HF + H2O <=> H3O+ + F-}$; products over reactants, water left out.
3. Acid X has $K_a = 6.3 \times 10^{-5}$ and acid Y has $K_a = 1.3 \times 10^{-4}$. Which is stronger? — **Answer:** Y — _Why:_ a bigger $K_a$ means more molecules ionise.
4. Find the pKa of an acid with $K_a = 1.0 \times 10^{-6}$. — **Answer:** 6.00 — _Why:_ $-\log_{10}(10^{-6}) = 6$.
5. In 0.05 mol/dm³ of a weak acid HA, $[\ce{H3O+}] = 1.0 \times 10^{-3}$ mol/dm³. Find $K_a$. — **Answer:** $2.0 \times 10^{-5}$ mol/dm³ — _Why:_ $[\ce{A-}] = [\ce{H3O+}] = 1.0 \times 10^{-3}$; $[\ce{HA}] = 0.05 - 0.001 = 0.049$; $K_a = (1.0 \times 10^{-3})^2/0.049 = 2.04 \times 10^{-5}$.

## Visuals needed

- `glass`: beakers coloured with `phColor`, with `bubbles` for the magnesium fizz.
- `phScale`: markers at pH 1 and 2.9.
- `counter` block (10 × 10, stable ids `c0…c99`): each counter turns red when that molecule has given its proton.
- `table`: four acids with uses and $K_a$; $K_a$ and pKa.
- `axes` + `plot`: hydrogen volume against time (shape only), both curves levelling at 60 cm³.
- `panel`, `text`: the $K_a$ expression and the working.

## Next up

`ph-calculations`: use $[\ce{H3O+}]$ and $K_a$ to calculate pH, for strong acids, alkalis and weak acids.
