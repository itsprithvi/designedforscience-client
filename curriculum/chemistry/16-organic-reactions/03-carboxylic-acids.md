---
id: carboxylic-acids
module: 16-organic-reactions
title: Carboxylic acids
summary: Ethanol and vinegar both carry an O–H, yet only vinegar is sour. Put a C=O next to the O–H and the hydrogen lets go about a hundred billion times more easily.
level: advanced
minutes: 9
requires: [aldehydes-and-ketones, strong-and-weak-acids]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Carboxylic acids

## Why this matters

Vinegar, the sting of an ant, the sourness of rancid butter and many food preservatives are all carboxylic acids. They are weak acids, so they are safe enough to eat, yet strong enough to fizz with baking soda. Seeing why the –COOH group gives up its hydrogen, when an alcohol's O–H does not, explains a whole family of reactions that the next lessons build on.

## Goals

1. Recognise the carboxyl group and name simple carboxylic acids (ticks at step 2)
2. Explain how alcohols and aldehydes are oxidised to carboxylic acids (ticks at step 3)
3. Explain the acidity of –COOH by the shared charge of the carboxylate ion (ticks at step 5)
4. Find the pH and percentage ionised of ethanoic acid, and tell weak from dilute (ticks at step 6)
5. Write the reaction of a carboxylic acid with a hydrogencarbonate (ticks at step 7)

## Misconceptions this lesson fixes

- **Every O–H is acidic** → ethanol stays at pH 7; only the O–H next to a C=O lets go of its proton easily (steps 1 and 5).
- **The carboxylate ion has one C=O and one C–O⁻** → both C–O bonds are the same length, 0.126 nm, because the charge is shared (step 4).
- **A weak acid is a dilute acid** → 1 mol/dm³ ethanoic acid is concentrated but less than 1% ionised (step 6).

## Metrics (HUD)

| key | label   | meaning                                              |
| --- | ------- | ---------------------------------------------------- |
| ph  | pH      | pH of the solution in view                           |
| ion | Ionised | percentage of acid molecules that have lost their H⁺ |
| grp | Group   | the functional group in view                         |

Checks (python3): $K_a$ of ethanoic acid $1.8 \times 10^{-5}$ mol/dm³ (p$K_a$ 4.74), as in `strong-and-weak-acids`. Solving $x^2 / (c - x) = K_a$: $c = 0.01$: $[\ce{H+}] = 4.15 \times 10^{-4}$, pH 3.38, 4.2%; $c = 0.05$: pH 3.03, 1.9%; $c = 0.1$: $[\ce{H+}] = 1.33 \times 10^{-3}$, pH 2.88, 1.3% (about 1 in 75); $c = 0.5$: pH 2.52, 0.60%; $c = 1.0$: pH 2.37, 0.42%. HCl (fully ionised): pH 2.0, 1.3, 1.0, 0.3, 0.0. Ethanol's p$K_a$ is about 16 (15.9), so ethanoic acid gives up $\ce{H+}$ about $10^{15.9 - 4.74} = 1.4 \times 10^{11}$ times more easily: "about a hundred billion times". Bond lengths: in the acid C=O 0.121 nm and C–O 0.134 nm; in the ethanoate ion both 0.126 nm. Equations: $\ce{CH3CH2OH + 2[O] -> CH3COOH + H2O}$ ($\ce{C2H6O + O2}$ vs $\ce{C2H4O2 + H2O}$: C 2, H 6, O 3 ✔); $\ce{CH3COOH <=> CH3COO- + H+}$ (charge 0 = −1 + 1 ✔); $\ce{CH3COOH + NaHCO3 -> CH3COONa + H2O + CO2}$ (C 3, H 5, O 5, Na 1 each side ✔). Masses: ethanoic acid $\ce{C2H4O2}$ = 60.0; $\ce{NaHCO3}$ = $23.0 + 1.0 + 12.0 + 48.0 = 84.0$; $\ce{CO2}$ = 44.0. Practice 5: 6.0 g ethanoic acid = 0.100 mol → 0.100 mol $\ce{CO2}$ = 2.4 dm³ at RTP.

## Storyboard

### Step 1 · Two O–H groups · problem

**Title:** Both have O–H. Why is only one an acid?

**Scene:** Two beakers (`glass` beaker, x 200 and 420, base y 360) with universal indicator: left green (pH 7) labelled "ethanol solution", right orange-red (pH 3) labelled "vinegar (ethanoic acid)". Above each, its formula (`molecule`, letters, small): ethanol and ethanoic acid, with each O–H ringed (tone `accent`). Right: big "?" (tone `unknown`, x 650).

**Body:**

Add universal indicator to a solution of ethanol and to some ethanoic acid, the acid in vinegar, both 0.1 mol/dm³. Ethanol stays green: pH 7, neutral. Ethanoic acid turns orange: about <b>pH 3</b>, acidic.

Both molecules have an O–H group, and an acid is something that gives away $\ce{H+}$. <b>Why does only one of them let its hydrogen go?</b>

**Callout (concept):** Vinegar is about 5% ethanoic acid. It is safe to eat because ethanoic acid is a weak acid and vinegar is fairly dilute.

**Changes:** `+ two beakers with indicator` · `+ ethanol and ethanoic acid`

**Metrics:** ph = 7 or 3 · ion = ? · grp = ?

### Step 2 · The COOH group · explore

**Title:** The carboxyl group: C=O and O–H together

**Scene:** The beakers go. Left: one acid (letters, every H, the C=O carbon at (300, 230)), its C, both O and the H of O–H ringed; switched by the toggle between methanoic, ethanoic, propanoic and butanoic acid. Its name underneath. Right: `panel` (x 470, y 110, w 300, title "Carboxylic acids"): name, formula, "carbons: n", "found in: …".

**Body:**

In ethanoic acid the O–H sits on a carbon that also has a C=O. Together, $\ce{-COOH}$ is the <b>carboxyl group</b> (car-BOX-il), and molecules with it are <b>carboxylic acids</b>.

Switch between four of them. Count all the carbons, including the one in COOH, and add <b>-oic acid</b>: methanoic acid has 1 carbon, butanoic acid has 4.

**Callout (insight):** Ethanoic acid boils at 118 °C, higher than ethanol (78 °C). Two acid molecules hydrogen-bond in pairs through both their C=O and their O–H.

**Changes:** `− beakers` · `+ an acid you can switch` · `+ its panel`

**Metrics:** ph = ? · ion = ? · grp = –COOH (live: unchanged)

**Interaction:** `toggle` "Acid": methanoic · ethanoic · propanoic · butanoic (start ethanoic). The molecule, its name and the panel update (found in: ant stings and nettles; vinegar; a bread preservative; rancid butter).

### Step 3 · From alcohols · derive

**Title:** Oxidising all the way

**Scene:** The switchable acid goes. A row: ethanol (x ≈ 130) → "[O]" → ethanal (x ≈ 375) → "[O]" → ethanoic acid (x ≈ 630), letters, small (bond length 36). Under each its name and family. Below: `panel` (x 120, y 300, w 560): "$\ce{CH3CH2OH + 2[O] -> CH3COOH + H2O}$", "heat under reflux with excess acidified dichromate".

**Body:**

In the last lesson the aldehyde ethanal was oxidised to ethanoic acid: an oxygen slips in next to the H on the C=O carbon. Starting from the primary alcohol, two oxidations happen one after the other.

To make sure the reaction goes all the way, chemists <b>heat under reflux</b>: a condenser above the flask turns the vapour back into liquid, so the ethanal can't escape before it is oxidised again. With extra dichromate, the product is the acid.

**Callout (tip):** To stop at the aldehyde, distil it off as it forms. To reach the acid, heat under reflux. Same reagents, different apparatus.

**Changes:** `− the switchable acid` · `+ alcohol → aldehyde → acid` · `+ the overall equation`

**Metrics:** ph = ? · ion = ? · grp = –OH → –CHO → –COOH

### Step 4 · Lengths of bonds · predict

**Title:** What happens to the bonds when H⁺ leaves?

**Scene:** The row goes. Left: ethanoic acid (letters, C=O carbon at (200, 210)) with its bond lengths written beside the bonds: "C=O 0.121 nm" and "C–O 0.134 nm". Arrow (`segment`) "lose $\ce{H+}$" to the right. Right: the ethanoate ion (C=O carbon at (560, 210)), both C–O bonds labelled "? nm" (tone `unknown`). After the reveal the ion's bonds are drawn as one full and one dashed line each (`aromatic` style), each O carries "½−", and both labels read "0.126 nm" (tone `result`).

**Body:**

When ethanoic acid gives away $\ce{H+}$, it leaves the <b>ethanoate ion</b>, $\ce{CH3COO-}$. In the acid, the C=O bond is 0.121 nm long and the C–O bond is 0.134 nm. Measured in the ion, how long are the two carbon–oxygen bonds?

After the reveal:

<b>Both are 0.126 nm, in between.</b> The ion's negative charge and the extra pair of electrons are not stuck on one oxygen. They are <b>shared</b> over both oxygens and the carbon, so each C–O bond is "one and a half" bonds.

**Callout (concept):** Electrons spread over several atoms like this are called delocalised. Each oxygen carries about half of the negative charge.

**Changes:** `− the oxidation row` · `+ ethanoic acid and its bond lengths` · `+ the ethanoate ion` · `~ (after you answer) the ion's bonds become equal`

**Metrics:** ph = ? · ion = ? · grp = –COO⁻

**Interaction:** `predict`: "In the ethanoate ion, the two C–O bonds are…" Choices: (a) "0.121 nm and 0.134 nm, as in the acid" (b) "both 0.126 nm" ✔ (c) "both 0.134 nm: two single bonds". Hint for (a): "If the charge sat on one oxygen, yes. But the two oxygens are joined to the same carbon in the same way. Is there any reason to prefer one?" Hint for (c): "Then the carbon would have only three bonds. The extra pair of electrons is still between C and the oxygens."

### Step 5 · Why it is acidic · prove

**Title:** A shared charge makes a stable ion

**Scene:** Left: the ethoxide ion $\ce{CH3CH2O-}$ (letters, x ≈ 190, y 170) with "−" on its single O (ringed, tone `error`), labelled "ethoxide: charge on one O". Right: the ethanoate ion from step 4 (x ≈ 570), labelled "ethanoate: charge shared by two O". Below: `panel` (x 120, y 290, w 560): "$\ce{CH3COOH <=> CH3COO- + H+}$", "ethanoic acid: pKa 4.7", "ethanol: pKa about 16 (about $10^{11}$ times weaker)".

**Body:**

Compare the ions left behind when each molecule loses $\ce{H+}$. From ethanol you get the ethoxide ion, with the whole negative charge crammed onto <b>one oxygen</b>. It grabs a proton straight back, so ethanol hardly ionises at all.

From ethanoic acid you get ethanoate, where the charge is <b>spread over two oxygens</b>. A spread-out charge is more stable, so the ion is happy to exist and the acid lets go of its $\ce{H+}$. That is why carboxylic acids are acids and alcohols are not.

**Callout (tip):** The smaller the $\mathrm{p}K_a$, the stronger the acid; each step of 1 is ten times. Ethanoic acid (4.7) gives up $\ce{H+}$ about $10^{11}$ times more easily than ethanol (about 16).

**Changes:** `− ethanoic acid and its labels` · `+ the ethoxide ion` · `~ the ethanoate ion moves right` · `+ the comparison`

**Metrics:** ph = ? · ion = ? · grp = –COOH vs –OH

### Step 6 · How weak? · explore

**Title:** Weak, even when concentrated

**Scene:** The ions go. Two beakers (x 200 and 420, base y 250, w 120 h 120), liquids coloured by universal indicator: left "ethanoic acid", right "hydrochloric acid", each with its pH under it. Right: `panel` (x 540, y 70, w 230, title "Ethanoic acid"): "c = 0.1 mol/dm³", "ionised: 1.3%", "pH 2.9". Bottom: a `phScale` (x 80, y 340, w 640) with a marker above at ethanoic acid's pH ("ethanoic") and one below at hydrochloric acid's ("HCl").

**Body:**

Drag the slider to change the concentration of both acids. Hydrochloric acid is <b>strong</b>: every HCl molecule gives away its $\ce{H+}$. Ethanoic acid is <b>weak</b>: at 0.1 mol/dm³ only about 1.3% of its molecules are ionised, about 1 in 75, so its pH is 2.9, not 1.

Make it more concentrated and the pH falls, but the share of molecules ionised gets <b>smaller</b>. At 1 mol/dm³ it is only 0.4%.

**Callout (warn):** Weak doesn't mean dilute. "Weak" is about the share of molecules that ionise; "dilute" is about how much acid is in each dm³. 1 mol/dm³ ethanoic acid is concentrated and still weak.

**Changes:** `− the ions` · `+ two beakers with indicator` · `+ concentration slider` · `+ pH scale`

**Metrics:** ph = 2.9 · ion = 1.3% · grp = –COOH (live: pH 3.4, 3.0, 2.9, 2.5, 2.4 and ionised 4.2%, 1.9%, 1.3%, 0.6%, 0.4% for c = 0.01, 0.05, 0.1, 0.5, 1 mol/dm³)

**Interaction:** `slider` "Concentration (mol/dm³)": 0.01 to 1, snaps 0.01, 0.05, 0.1, 0.5, 1 (start 0.1). Ethanoic acid: $[\ce{H+}]$ from $x^2/(c - x) = 1.8 \times 10^{-5}$, pH to 1 dp; HCl: pH $= -\log c$. Beaker colours, pH labels, the panel and the pH-scale markers update.

### Step 7 · Fizz with soda · insight

**Title:** A test for carboxylic acids

**Scene:** The beakers and scale go. Left: a conical flask (`glass` conical, x 200, base y 340) of vinegar with bubbles rising, a small heap of white powder at the bottom, labelled "vinegar + baking soda". Right: `panel` (x 380, y 120, w 390, title "Acid + hydrogencarbonate"): "$\ce{CH3COOH + NaHCO3 ->}$", "$\ce{CH3COONa + H2O + CO2}$", "salt: sodium ethanoate", "ethanol: no fizz" (line 2 highlighted).

**Body:**

Carboxylic acids react like other acids. Add baking soda, sodium hydrogencarbonate, to vinegar and it fizzes: the bubbles are <b>carbon dioxide</b>. The other product is a salt, sodium ethanoate.

Alcohols are too weak to do this, so <b>fizzing with sodium hydrogencarbonate</b> is a quick test that tells a carboxylic acid from an alcohol.

**Callout (tip):** Baking soda (meetha soda) and vinegar make a safe fizz at home. Do it in a big bowl or sink: the foam spills over.

**Changes:** `− beakers and pH scale` · `+ a fizzing flask` · `+ the equation`

**Metrics:** ph = ? · ion = ? · grp = –COOH

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: ethanoic acid (x ≈ 220, y 130) and the ethanoate ion (y 320) with its two equal bonds, labelled "acid" and "ion: charge shared". Right: `panel` "Rules" (x 420, y 60, w 355).

**Body:**

<ul class="takeaways"><li>The <b>carboxyl group</b> is $\ce{-COOH}$: a C=O and an O–H on the same carbon. Names end in <b>-oic acid</b>.</li><li>Primary alcohols and aldehydes are oxidised to carboxylic acids (heat under reflux).</li><li>Losing $\ce{H+}$ leaves a carboxylate ion whose charge is <b>shared</b> by two oxygens; both C–O bonds are equal. That shared charge makes –COOH acidic.</li><li>They are <b>weak</b> acids: 0.1 mol/dm³ ethanoic acid is only about 1.3% ionised, pH 2.9.</li><li>Weak is not the same as dilute.</li><li>With $\ce{NaHCO3}$ they fizz out $\ce{CO2}$ and make a salt: a test alcohols fail.</li></ul>

**Callout (next):** Next: a carboxylic acid joins an alcohol, and the smell of fruit appears.

**Changes:** `− the flask` · `+ acid and ion` · `+ recap card`

**Metrics:** ph = 2.9 · ion = 1.3% · grp = –COOH

## Recap

- Carboxyl group –COOH; names: stem + -oic acid (methanoic, ethanoic, propanoic, butanoic).
- 1° alcohol → aldehyde → carboxylic acid with acidified dichromate, heated under reflux.
- Carboxylate ion: charge delocalised over two O atoms, both C–O 0.126 nm; this makes the acid far stronger than an alcohol.
- Weak acid: 0.1 mol/dm³ ethanoic acid is 1.3% ionised, pH 2.9 ($K_a = 1.8 \times 10^{-5}$ mol/dm³).
- Weak ≠ dilute.
- Acid + $\ce{NaHCO3}$ → salt + water + $\ce{CO2}$ (fizz): a test for –COOH.

## Practice

1. Name $\ce{CH3CH2CH2CH2COOH}$. — **Answer:** pentanoic acid — _Why:_ 5 carbons, counting the COOH carbon, so pent- + -oic acid.
2. Which alcohol is oxidised to propanoic acid? — **Answer:** propan-1-ol — _Why:_ a carboxylic acid comes from a primary alcohol with the same number of carbons, 3.
3. Why is the ethanoate ion more stable than the ethoxide ion? — **Answer:** its negative charge is spread over two oxygens — _Why:_ in ethoxide the whole charge sits on one oxygen, which grabs a proton back easily.
4. 0.1 mol/dm³ hydrochloric acid has pH 1.0, and 0.1 mol/dm³ ethanoic acid has pH 2.9. Which has more $\ce{H+}$ ions, and about how many times more? — **Answer:** hydrochloric acid, about 75 times — _Why:_ $[\ce{H+}] = 0.1$ against $1.33 \times 10^{-3}$ mol/dm³ (1.3% of 0.1); $0.1 \div 0.00133 \approx 75$.
5. 6.0 g of ethanoic acid reacts with excess sodium hydrogencarbonate. What volume of $\ce{CO2}$ forms at RTP? — **Answer:** 2.4 dm³ — _Why:_ $6.0 \div 60.0 = 0.100$ mol acid gives 0.100 mol $\ce{CO2}$ (1 : 1); $0.100 \times 24 = 2.4$ dm³.

## Visuals needed

- `glass`: beakers with universal-indicator colours (`phColor`); a conical flask with bubbles and a little white solid.
- `molecule`: letters mode for ethanol, ethanal, methanoic to butanoic acid, the ethanoate ion (`aromatic` bond style for the two shared C–O bonds, "½−" charges) and the ethoxide ion.
- `phScale`: markers for ethanoic acid (above) and hydrochloric acid (below).
- `panel`, `text`, `segment`: bond lengths, equations, the slider readout, recap.

## Next up

`esters`: a carboxylic acid and an alcohol join, losing water, to make an ester with a fruity smell.
