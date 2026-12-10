---
id: amines-and-amides
module: 16-organic-reactions
title: Amines and amides
summary: Old fish smells because of an amine, and a squeeze of lemon makes the smell vanish. Amines are bases; join one to an acid and you get the amide link that holds proteins together.
level: advanced
minutes: 9
requires: [carboxylic-acids]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Amines and amides

## Why this matters

The smell of old fish, the drugs in a medicine cabinet, the proteins in your muscles and the nylon in a rope all contain nitrogen joined to carbon. Amines are organic cousins of ammonia, and like ammonia they are bases. Amides look almost the same on paper but behave very differently, and the reason is a lone pair of electrons that has somewhere else to go.

## Goals

1. Describe amines as ammonia with H replaced by carbon groups, and classify them (ticks at step 2)
2. Explain why amines are bases using the nitrogen lone pair (ticks at step 4)
3. Write the formation of an amide from an acid and an amine (ticks at step 5)
4. Explain why amides are not basic (ticks at step 6)
5. Recognise the amide link in proteins and nylon, and its hydrolysis (ticks at step 7)

## Misconceptions this lesson fixes

- **An amine has N–H, so it gives away H⁺ like an acid** → methylamine turns indicator blue: its lone pair takes H⁺ from water (steps 3 and 4).
- **Amides are bases because they contain an amine-like N** → ethanamide is about neutral; its lone pair is shared with the C=O (step 6).
- **Lemon juice covers up the fish smell with its own smell** → the acid turns the amine into a salt, which does not evaporate (step 4).

## Metrics (HUD)

| key | label     | meaning                                                 |
| --- | --------- | ------------------------------------------------------- |
| cls | Type      | ammonia, primary, secondary or tertiary amine, or amide |
| lp  | Lone pair | is the nitrogen's lone pair free to take an H⁺?         |
| ph  | pH        | pH of a 0.1 mol/dm³ solution                            |

Checks (python3, solving $x^2/(0.1 - x) = K_b$, pH $= 14 + \log_{10} x$ at 25 °C): ammonia $K_b = 1.8 \times 10^{-5}$ (as in the earlier lessons): pH 11.1; methylamine $4.4 \times 10^{-4}$: pH 11.8; dimethylamine $5.4 \times 10^{-4}$: pH 11.9 (11.85); trimethylamine $6.3 \times 10^{-5}$: pH 11.4. Methylamine ÷ ammonia: $4.4 \times 10^{-4} / 1.8 \times 10^{-5} = 24$. Boiling points: ammonia −33 °C, methylamine −6 °C, dimethylamine 7 °C, trimethylamine 3 °C. Equations: $\ce{CH3NH2 + H2O <=> CH3NH3+ + OH-}$ (C 1, H 7, N 1, O 1; charge 0 = +1 − 1 ✔); $\ce{CH3NH2 + HCl -> CH3NH3+Cl-}$ (C 1, H 6, N 1, Cl 1 ✔); $\ce{(CH3)3N + H+ -> (CH3)3NH+}$ ✔; $\ce{CH3COOH + CH3NH2 -> CH3CONHCH3 + H2O}$ (C 3, H 9, N 1, O 2 ✔); $\ce{CH3COCl + CH3NH2 -> CH3CONHCH3 + HCl}$ (C 3, H 8, N 1, O 1, Cl 1 ✔). Masses (kit): N-methylethanamide $\ce{C3H7NO}$ = $36.0 + 7.0 + 14.0 + 16.0 = 73.0$; methylamine $\ce{CH5N}$ = 31.0; ethanamide $\ce{C2H5NO}$ = 59.0. Practice 5: 3.1 g methylamine = 0.10 mol → 0.10 mol amide = 7.3 g.

## Storyboard

### Step 1 · Fish and lemon · problem

**Title:** Why does lemon juice stop fish smelling?

**Scene:** Left: a fish (`polygon`, tone `blue`, body around (220, 230), with a tail) on a plate (`rect`, muted), three wavy smell lines rising above it (`segment`s, tone `muted`), and a lemon slice (`circle`, tone `accent`) beside it. Right column (`text`, x 590): "fresh fish: hardly any smell", "a day old: a strong fishy smell", "+ lemon juice: the smell fades", big "?" (tone `unknown`).

**Body:**

Fresh fish hardly smells. After a day, bacteria turn some of its chemicals into <b>trimethylamine</b>, a gas with a strong fishy smell. Cooks in Kerala, Bengal and everywhere else squeeze lemon or add tamarind or curd, and the smell fades.

Lemon juice has its own smell, but it is not hiding the fish. Something happens to the trimethylamine. <b>What does an acid do to it?</b>

**Callout (concept):** Trimethylamine contains nitrogen, like ammonia. Many smells of decay, and many medicines, contain nitrogen joined to carbon.

**Changes:** `+ fish, smell and lemon` · `+ the puzzle`

**Metrics:** cls = ? · lp = ? · ph = ?

### Step 2 · Cousins of ammonia · explore

**Title:** Amines: ammonia with carbon groups

**Scene:** The fish goes. Left: one molecule (letters, N at (240, 200), groups to the left, right and below, the lone pair drawn above N and N ringed in `blue`), switched by the toggle; methyl groups are written "CH₃". Its name underneath. Right: `panel` (x 470, y 100, w 300, title "Amines"): name, formula, type, "boils at …", "pH (0.1 mol/dm³): …".

**Body:**

Ammonia, $\ce{NH3}$, is a nitrogen atom with three hydrogens and one <b>lone pair</b> of electrons. Replace a hydrogen with a carbon group and you get an <b>amine</b>.

Switch between them. One carbon group on N makes a <b>primary</b> amine (methylamine), two make a <b>secondary</b> amine, three make a <b>tertiary</b> amine. Trimethylamine, the fish smell, is tertiary. Every one of them keeps the lone pair.

**Callout (tip):** Small amines smell like ammonia or fish. They boil at low temperatures, so even a little in old fish reaches your nose.

**Changes:** `− the fish` · `+ a nitrogen molecule you can switch` · `+ its panel`

**Metrics:** cls = primary · lp = free · ph = ? (live: ammonia –, primary, secondary, tertiary; ph stays ? until step 3)

**Interaction:** `toggle` "Molecule": ammonia · methylamine · dimethylamine · trimethylamine (start methylamine). The molecule, its name and the panel update (boiling points −33, −6, 7 and 3 °C; pH 11.1, 11.8, 11.9 and 11.4).

### Step 3 · Acid or alkali? · predict

**Title:** What colour does indicator turn?

**Scene:** The panel goes. Left: methylamine (letters, x ≈ 230, y 130) with its lone pair. Under it a beaker (`glass` beaker, x 230, base y 380) of grey liquid labelled "0.1 mol/dm³ methylamine + universal indicator". Right: a `phScale` (x 420, y 220, w 360) with captions "acid", "neutral", "alkali". After the reveal the liquid turns blue-purple and the scale shows a pointer at 11.8.

**Body:**

Methylamine has two N–H bonds. Dissolve some in water and add universal indicator. What colour do you see?

After the reveal:

<b>Blue-purple: pH 11.8, alkaline.</b> Methylamine behaves like ammonia, not like an acid. It does not give away the H on its nitrogen. Instead it takes an $\ce{H+}$ from water, leaving hydroxide ions behind.

**Callout (warn):** Having N–H bonds doesn't make a molecule an acid. Amines are bases: the lone pair on nitrogen takes $\ce{H+}$, it doesn't give it away.

**Changes:** `− the switchable molecule` · `+ methylamine and a beaker with indicator` · `+ pH scale` · `~ (after you answer) the liquid turns blue-purple`

**Metrics:** cls = primary · lp = free · ph = ? (after the answer: 11.8)

**Interaction:** `predict`: "Methylamine solution with universal indicator turns…" Choices: (a) "red: acidic, it has N–H bonds to give away" (b) "green: neutral" (c) "blue-purple: alkaline" ✔. Hint for (a): "An N–H bond is far less polar than O–H in an acid, and the ion left behind would have nowhere to spread its charge. Think about the lone pair instead." Hint for (b): "Ammonia solution is alkaline. Methylamine has the same lone pair on nitrogen."

### Step 4 · The lone pair · derive

**Title:** The lone pair takes a proton

**Scene:** The beaker and scale go. Left: methylamine (N at (230, 280), lone pair up) with a water molecule above it (its H at (230, 205), O at (230, 155), other H to the upper right). Curly arrows: N lone pair → water's H, and O–H bond → O. Right: `panel` (x 400, y 80, w 375, title "Amines are bases"): "$\ce{CH3NH2 + H2O <=> CH3NH3+ + OH-}$", "the $\ce{OH-}$ makes it alkaline", "$\ce{CH3NH2 + HCl -> CH3NH3+Cl-}$", "lemon: $\ce{(CH3)3N + H+ -> (CH3)3NH+}$" (line 4 highlighted).

**Body:**

The nitrogen's lone pair forms a bond to a hydrogen of a water molecule, and the O–H bond's electrons stay on the oxygen. The amine becomes a positive ion, $\ce{CH3NH3+}$, and an $\ce{OH-}$ ion is left: the solution is alkaline. A base is a proton taker.

With a stronger acid the reaction goes all the way and makes a <b>salt</b>. That solves the fish puzzle: the acid in lemon juice turns trimethylamine into an ion. Ions stay in the liquid instead of floating into the air, so <b>the smell fades</b>.

**Callout (insight):** Carbon groups push electrons towards the nitrogen, making its lone pair easier to share. Methylamine is about 24 times stronger as a base than ammonia ($K_b$ $4.4 \times 10^{-4}$ against $1.8 \times 10^{-5}$).

**Changes:** `− beaker and scale` · `+ methylamine meeting water, with curly arrows` · `+ base equations`

**Metrics:** cls = primary · lp = free · ph = 11.8

### Step 5 · Making an amide · derive

**Title:** Acid + amine → amide + water

**Scene:** The arrows go. Top row (y ≈ 100): ethanoic acid (letters, every H, x ≈ 200) "+" methylamine (x ≈ 330 onwards, H–N on its left, aligned with the acid's O–H). Arrow down (`segment`, x 300, y 170–228) labelled "heat". Bottom row (y ≈ 290): N-methylethanamide (x ≈ 200) with its C, O and N ringed (tone `accent`) "+" water. Bottom: the name "N-methylethanamide" and, to the right, the equation (`text`, y 395).

**Body:**

An amine's nitrogen can join a carboxylic acid the way an alcohol's oxygen did in esters. The acid loses OH, the amine loses an H from its nitrogen, and they leave as <b>water</b>. The product has a C=O joined to an N: the <b>amide</b> group, $\ce{-CONH-}$.

Count the atoms: 3 C, 9 H, 1 N and 2 O on each side. The product, N-methylethanamide, has Mr 73.0.

**Callout (tip):** Mixing the acid and amine at room temperature first makes a salt, which has to be heated strongly. Chemists use the faster ethanoyl chloride instead: $\ce{CH3COCl + CH3NH2 -> CH3CONHCH3 + HCl}$.

**Changes:** `− methylamine and water` · `+ acid and amine` · `+ the amide and water` · `+ the equation`

**Metrics:** cls = amide · lp = ? · ph = ?

### Step 6 · Is an amide basic? · predict

**Title:** Does the amide's N take a proton too?

**Scene:** The reaction goes. Left: ethanamide (letters, every H, C=O carbon at (230, 200)), its N ringed (`blue`) with its lone pair drawn. Under it a beaker (x 230, base y 400, 110 × 100) of grey liquid labelled "0.1 mol/dm³ ethanamide + indicator". Right: `text` "methylamine: pH 11.8" (x 590, y 140) and "ethanamide: pH ?" (y 180, tone `unknown`). After the reveal: the liquid turns green, the label reads "ethanamide: about pH 7" (tone `result`), and a curly arrow runs from the N lone pair into the C–N bond, with a second from the C=O bond to the O.

**Body:**

Ethanamide, $\ce{CH3CONH2}$, has a nitrogen with a lone pair, like an amine. Dissolve some in water with universal indicator. Is it alkaline like methylamine?

After the reveal:

<b>No: it is about neutral.</b> The amide nitrogen sits next to a C=O. Its lone pair is pulled into the C–N bond and towards the oxygen, so it is <b>shared</b> over N, C and O, in the same way as the charge was shared in the ethanoate ion. A shared lone pair is not free to grab an $\ce{H+}$.

**Callout (warn):** Amines and amides both have nitrogen with N–H bonds, but only amines are bases. In an amide the C=O next door takes over the lone pair.

**Changes:** `− the reaction` · `+ ethanamide and a beaker with indicator` · `~ (after you answer) the liquid turns green and curly arrows show the lone pair spreading`

**Metrics:** cls = amide · lp = ? · ph = ? (after the answer: lp = shared · ph = about 7)

**Interaction:** `predict`: "A 0.1 mol/dm³ solution of ethanamide is…" Choices: (a) "more alkaline than methylamine" (b) "about as alkaline as methylamine" (c) "about neutral" ✔. Hint for (a): "Nothing next to an amide's N pushes electrons towards it. Look at what is next to the nitrogen." Hint for (b): "The lone pair is there, but its neighbour is a C=O. Think back to how the C=O shared the charge in the ethanoate ion."

### Step 7 · Amides everywhere · insight

**Title:** The link in proteins and nylon

**Scene:** The ethanamide goes. Top: a skeletal chain (`molecule`, skeletal, x ≈ 400, y 120) of three repeating units –C(=O)–NH–C– with each N and O of the amide links ringed (tone `accent`), labelled "amide links in a chain". Below: `panel` (x 120, y 220, w 560, title "The amide link"): "proteins: amino acids joined by amide (peptide) links", "nylon: a chain of amide links", "paracetamol: an amide", "hydrolysis: amide + water → acid + amine" (line 4 highlighted).

**Body:**

The amide link is one of the most important bonds in living things. <b>Proteins</b> are long chains of amino acids joined by amide links, which biologists call peptide links. Nylon is made the same way, and so are many medicines, such as paracetamol.

Amide links are strong. Boiling with acid or alkali, or the enzymes in your stomach and gut, split them again: <b>hydrolysis</b> turns an amide back into an acid and an amine. That is what digesting protein means.

**Callout (insight):** An amide link resists water much better than an ester link. That is one reason proteins can last in your body for days or years.

**Changes:** `− ethanamide and beaker` · `+ a chain of amide links` · `+ where amides are found`

**Metrics:** cls = amide · lp = shared · ph = about 7

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: methylamine (y ≈ 120) labelled "amine: lone pair free, a base" and ethanamide (y ≈ 300) labelled "amide: lone pair shared, neutral". Right: `panel` "Rules" (x 420, y 60, w 355).

**Body:**

<ul class="takeaways"><li><b>Amines</b> are ammonia with H replaced by carbon groups: primary, secondary, tertiary.</li><li>The nitrogen's <b>lone pair</b> takes $\ce{H+}$, so amines are bases: 0.1 mol/dm³ methylamine has pH 11.8.</li><li>With acids they form salts, which is why lemon juice stops fish smelling.</li><li>Acid + amine → <b>amide</b> ($\ce{-CONH-}$) + water; chemists often use an acyl chloride.</li><li>An amide's lone pair is shared with the C=O, so amides are about neutral.</li><li>Amide links hold proteins and nylon together; hydrolysis splits them.</li></ul>

**Callout (next):** Next: benzene, a ring of six carbons where electrons are shared all the way round.

**Changes:** `− the chain` · `+ amine and amide side by side` · `+ recap card`

**Metrics:** cls = amine or amide · lp = free or shared · ph = 11.8 or about 7

## Recap

- Amines: R–NH₂ (primary), R₂NH (secondary), R₃N (tertiary); all keep the N lone pair.
- Amines are bases: $\ce{RNH2 + H2O <=> RNH3+ + OH-}$; with acids they form salts.
- Alkyl groups make amines slightly stronger bases than ammonia.
- Acid (or acyl chloride) + amine → amide + water (or HCl).
- Amide N lone pair is delocalised into C=O: amides are not basic.
- Amide (peptide) links in proteins and nylon; hydrolysis gives back acid + amine.

## Practice

1. Classify $\ce{CH3CH2NH2}$, $\ce{(CH3CH2)2NH}$ and $\ce{(CH3)3N}$. — **Answer:** primary, secondary, tertiary — _Why:_ count the carbon groups on the nitrogen: 1, 2 and 3.
2. Write the equation for ethylamine, $\ce{CH3CH2NH2}$, reacting with hydrochloric acid. — **Answer:** $\ce{CH3CH2NH2 + HCl -> CH3CH2NH3+Cl-}$ — _Why:_ the lone pair takes $\ce{H+}$, making the salt ethylammonium chloride.
3. Which acid and amine make $\ce{CH3CH2CONHCH3}$? — **Answer:** propanoic acid and methylamine — _Why:_ split at the C–N bond: $\ce{CH3CH2CO-}$ comes from propanoic acid and $\ce{-NHCH3}$ from methylamine.
4. Why is ethanamide not a base, though it has a lone pair on N? — **Answer:** the lone pair is shared with the C=O — _Why:_ it spreads into the C–N bond and towards the oxygen, so it is not free to take $\ce{H+}$.
5. 3.1 g of methylamine reacts completely with ethanoyl chloride. What mass of N-methylethanamide can form? — **Answer:** 7.3 g — _Why:_ $3.1 \div 31.0 = 0.10$ mol amine gives 0.10 mol amide (1 : 1); $0.10 \times 73.0 = 7.3$ g.

## Visuals needed

- `polygon`, `rect`, `circle`, `segment`: a fish on a plate, smell lines and a lemon slice.
- `molecule`: letters mode for ammonia and the amines (methyl groups as hidden atoms with a separate "CH₃" `text`, so bonds don't run under the label), water, ethanoic acid, methylamine, N-methylethanamide and ethanamide (lone pairs, rings); skeletal mode for a chain of amide links.
- `curlyArrow` (new): built from an `arc` with an arrowhead, as in `nucleophilic-addition`.
- `glass`, `phScale`: indicator colours for methylamine (11.8) and ethanamide (about 7).
- `panel`: amine facts, base equations, where amides are found, recap.

## Next up

`benzene`: six carbons in a ring share their electrons all the way round, which makes benzene unusually stable.
