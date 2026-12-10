---
id: esters
module: 16-organic-reactions
title: 'Esters: the smell of fruit'
summary: Warm the acid that makes rancid butter smell with a little alcohol, and the tube smells of pineapple. Two molecules join, a water molecule leaves, and a heavy-oxygen experiment shows exactly which one.
level: advanced
minutes: 9
requires: [carboxylic-acids]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Esters: the smell of fruit

## Why this matters

The smells of pineapple, banana, pear drops and oranges are esters, and so are fats, many plastics and the solvent in nail-polish remover and glue. They are made by joining a carboxylic acid to an alcohol. Seeing which bonds break, and why the reaction never quite finishes, is the key to making esters and to splitting them again, as in soap-making.

## Goals

1. Write the equation for making an ester from a carboxylic acid and an alcohol (ticks at step 2)
2. Use oxygen-18 evidence to say which bonds break (ticks at step 4)
3. Name esters and link names to their acid and alcohol (ticks at step 5)
4. Explain why the yield is below 100% and how extra alcohol raises it (ticks at step 6)
5. Describe hydrolysis of esters by acid and by alkali (ticks at step 7)

## Misconceptions this lesson fixes

- **The water's oxygen comes from the alcohol's O–H** → oxygen-18 put into the alcohol ends up in the ester, not the water (steps 3 and 4).
- **Esterification goes to completion** → with 1 mol of each, only two-thirds of the acid turns into ester; it is an equilibrium (step 6).
- **An ester is a salt, because "ethyl ethanoate" sounds like "sodium ethanoate"** → an ester is a covalent molecule with no ions; the salt forms only when alkali splits it (step 7).

## Metrics (HUD)

| key   | label | meaning                                  |
| ----- | ----- | ---------------------------------------- |
| ester | Ester | the ester in view                        |
| mr    | Mr    | its relative formula mass                |
| yld   | Yield | percentage of the acid turned into ester |

Checks (python3, kit masses C 12.0, H 1.0, O 16.0): ethyl ethanoate $\ce{C4H8O2}$ = $48.0 + 8.0 + 32.0 = 88.0$; with one oxygen-18 atom $88 + 2 = 90$; water 18.0; ethyl butanoate $\ce{C6H12O2}$ = 116.0; 3-methylbutyl ethanoate $\ce{C7H14O2}$ = 130.0; octyl ethanoate $\ce{C10H20O2}$ = 172.0. Equations: $\ce{CH3COOH + CH3CH2OH <=> CH3COOCH2CH3 + H2O}$ (C 4, H 10, O 3 each side ✔); $\ce{CH3CH2CH2COOH + CH3CH2OH <=> CH3CH2CH2COOCH2CH3 + H2O}$ (C 6, H 14, O 3 ✔); $\ce{CH3COOCH2CH3 + NaOH -> CH3COONa + CH3CH2OH}$ (C 4, H 9, O 3, Na 1 ✔). Yield with $K_c = 4$ for 1 mol acid and $n$ mol ethanol: $x^2 / ((1 - x)(n - x)) = 4$, so $3x^2 - 4(1 + n)x + 4n = 0$: $n = 1$: 0.667 (67%); 2: 0.845 (85%); 3: 0.903 (90%); 4: 0.930 (93%); 5: 0.945 (94%). Practice 5: 0.50 mol ester × 88.0 = 44 g; 60% of 0.50 mol is 0.30 mol = 26.4 g.

## Storyboard

### Step 1 · Butter to pineapple · problem

**Title:** How does a smelly acid become pineapple?

**Scene:** Left: a beaker of hot water (`glass` beaker, x 230, base y 390, 260 × 130) holding a test tube (`glass` tube, x 230, base y 375) of colourless liquid. Above it (`text`): "butanoic acid + ethanol + a few drops of sulfuric acid". Right column (`text`, x 590): "before: rancid butter", "after 5 minutes: pineapple", and a big "?" (tone `unknown`).

**Body:**

Butanoic acid is the carboxylic acid that makes rancid butter smell. A teacher mixes a little with ethanol, adds a few drops of concentrated sulfuric acid and warms the tube in hot water.

After five minutes, the tube is poured into a beaker of water and you waft the smell towards you. It smells of <b>pineapple</b>. <b>What new molecule has formed?</b>

**Callout (concept):** Concentrated sulfuric acid is corrosive, so the teacher adds it, wearing goggles and gloves. The tube is warmed in hot water, not over a flame, because the liquids catch fire easily.

**Changes:** `+ a test tube in hot water` · `+ before and after smells`

**Metrics:** ester = ? · mr = ? · yld = ?

### Step 2 · Joining up · derive

**Title:** Acid + alcohol → ester + water

**Scene:** The glassware goes. Top row (y ≈ 100): ethanoic acid (letters, every H, x ≈ 200) "+" ethanol (x ≈ 415). A downward ⇌ arrow (two `segment`s at x 292 and 310, y 170–228) labelled "conc. $\ce{H2SO4}$, warm". Bottom row (y ≈ 290): ethyl ethanoate (x ≈ 230) "+" water (x ≈ 440). Bottom: the equation as `text` (y 410).

**Body:**

The simplest case is ethanoic acid with ethanol. The two molecules join and a molecule of <b>water</b> leaves. The new molecule is an <b>ester</b>, ethyl ethanoate. A reaction where two molecules join and lose a small molecule is a <b>condensation</b>.

Count the atoms: 4 C, 10 H and 3 O on each side, so the equation balances. With butanoic acid the same thing happens, and the ester is <b>ethyl butanoate</b>: the pineapple smell.

**Callout (insight):** The sulfuric acid is a catalyst: it speeds the reaction up and is not used up. The ⇌ sign means the reaction also runs backwards.

**Changes:** `− the glassware` · `+ acid and alcohol` · `+ ester and water` · `+ the equation`

**Metrics:** ester = ethyl ethanoate · mr = 88 · yld = ?

### Step 3 · Which water? · predict

**Title:** Where does the heavy oxygen go?

**Scene:** As step 2, with the oxygen of ethanol ringed (tone `accent`) and labelled "¹⁸O" above it. After the reveal the oxygen in the ester's C–O–C link is ringed and labelled "¹⁸O"; the water's oxygen is labelled "ordinary O" (tone `muted`).

**Body:**

Which oxygen leaves in the water: the one from the acid's O–H or the one from the alcohol's O–H? Chemists found out with ethanol made from <b>oxygen-18</b>, a heavier isotope of oxygen that behaves the same in reactions but can be detected by its mass.

After the reaction, where is the oxygen-18?

After the reveal:

<b>In the ester.</b> The water that forms contains only ordinary oxygen-16. So the alcohol keeps its oxygen and loses only its hydrogen, while the acid loses its whole O–H group.

**Callout (concept):** An isotope used this way is a label: it lets you follow one atom through a reaction.

**Changes:** `~ the ethanol's oxygen is labelled oxygen-18` · `~ (after you answer) the oxygen-18 appears in the ester`

**Metrics:** ester = ethyl ethanoate · mr = ? · yld = ?

**Interaction:** `predict`: "The oxygen-18 ends up…" Choices: (a) "in the ester" ✔ (b) "in the water" (c) "half in the ester, half in the water". Hint for (b): "That would mean the alcohol lost its whole O–H. Think about what the acid's O–H could do instead." Hint for (c): "Each molecule reacts in one particular way, and experiments find nearly all the oxygen-18 in one product."

### Step 4 · Following the atom · prove

**Title:** The acid loses OH, the alcohol loses H

**Scene:** As step 3 after the reveal, with the acid's O and H of its O–H and the alcohol's H ringed (tone `error`). Right: `panel` (x 540, y 245, w 235, title "Mass evidence"): "ester: Mr 90, not 88", "water: Mr 18", "acid's C–O breaks" (line 3 highlighted).

**Body:**

The evidence is in the masses. The ester made from oxygen-18 ethanol has Mr <b>90</b> instead of 88: it carries the two extra neutrons. The water has Mr 18, ordinary water.

So the <b>C–O bond of the acid</b> breaks: the acid gives up OH, the alcohol gives up H, and they make water. The alcohol's oxygen, with its lone pairs, bonds to the δ+ carbon of the acid's C=O. That is why the alcohol part sits on the single-bonded oxygen of the ester.

**Callout (tip):** The ester link is $\ce{-COO-}$: a C=O with an extra O that joins on to the alcohol's carbon chain.

**Changes:** `+ rings on the atoms that make the water` · `+ mass evidence`

**Metrics:** ester = ethyl ethanoate · mr = 90 (with ¹⁸O) · yld = ?

### Step 5 · Names and smells · explore

**Title:** Alcohol part first, acid part second

**Scene:** The equation goes. Left: one ester as a skeletal formula (`molecule`, skeletal, O labelled), switched by the toggle; its name underneath. Right: `panel` (x 470, y 100, w 300, title "Ester"): "acid: …", "alcohol: …", "name: …", "smells of: …", "Mr: …".

**Body:**

An ester's name has two words. The first comes from the <b>alcohol</b>, ending in -yl: ethanol gives "ethyl". The second comes from the <b>acid</b>, with -oic acid changed to <b>-oate</b>: butanoic acid gives "butanoate".

Switch between four esters. Small changes in the carbon chains change the smell completely, which is how food flavourings are made.

**Callout (tip):** In a skeletal formula, find the O that sits between two carbons. The C=O side is the acid part; the other side is the alcohol part.

**Changes:** `− the reaction` · `+ an ester you can switch` · `+ its panel`

**Metrics:** ester = ethyl butanoate · mr = 116 · yld = ? (live: ethyl ethanoate 88, ethyl butanoate 116, 3-methylbutyl ethanoate 130, octyl ethanoate 172)

**Interaction:** `toggle` "Ester": ethyl ethanoate (pear drops, glue) · ethyl butanoate (pineapple) · 3-methylbutyl ethanoate (banana) · octyl ethanoate (orange). Start ethyl butanoate. The skeletal formula, its name and the panel update.

### Step 6 · Never 100% · explore

**Title:** Push the equilibrium with extra alcohol

**Scene:** The ester goes. Left: `text` "1 mol ethanoic acid + n mol ethanol" (x 280, y 110). Under it a bar (`rect` outline, x 80, y 160, 400 × 50) for the 1 mol of acid; its left part filled green (tone `result`) for the share turned into ester, the rest grey, with "ester" and "acid left" labels and the percentage. Right: `panel` (x 520, y 120, w 250, title "At equilibrium"): "ethanol: n mol", "ester: x mol", "yield: y%".

**Body:**

Esterification is <b>reversible</b>: ester and water react back to acid and alcohol. With 1 mol of acid and 1 mol of ethanol, the mixture settles when only <b>two-thirds</b> of the acid has become ester: a yield of 67%.

Drag the slider to add more ethanol. Extra alcohol pushes the equilibrium to the right, so more of the acid turns into ester: 85% with 2 mol, 94% with 5 mol. Removing the water as it forms helps too.

**Callout (insight):** Measurements give an equilibrium constant $K_c$ of about 4 for this reaction. The yields come from solving $\dfrac{x^2}{(1 - x)(n - x)} = 4$, where $x$ is the moles of ester.

**Changes:** `− the ester` · `+ a bar for 1 mol of acid` · `+ ethanol slider` · `+ equilibrium panel`

**Metrics:** ester = ethyl ethanoate · mr = 88 · yld = 67% (live: 67%, 85%, 90%, 93%, 94% for n = 1–5)

**Interaction:** `slider` "Ethanol (mol)": 1 to 5, step 1 (start 1). The green part of the bar, the percentage, the panel and the Yield metric update.

### Step 7 · Splitting esters · insight

**Title:** Hydrolysis: water and alkali split esters

**Scene:** The bar goes. Top left: ethyl ethanoate (skeletal, x ≈ 180, y 110) labelled "ethyl ethanoate: a covalent molecule". Top right: `text` "sodium ethanoate:" and "$\ce{Na+}$ and $\ce{CH3COO-}$ ions" (x 590). Below: `panel` (x 60, y 220, w 680): "with water and acid: $\ce{CH3COOCH2CH3 + H2O <=> CH3COOH + CH3CH2OH}$", "with alkali: $\ce{CH3COOCH2CH3 + NaOH -> CH3COONa + CH3CH2OH}$", "the acid becomes a salt, so it can't react back" (line 2 highlighted).

**Body:**

Running the reaction backwards splits an ester into its acid and alcohol. This is <b>hydrolysis</b> ("splitting with water"). With water and an acid catalyst it is reversible and never finishes.

Boil the ester with sodium hydroxide instead and the hydrolysis goes <b>all the way</b>. The acid is turned into its salt, sodium ethanoate, whose ion can't react with the alcohol. Boiling fats, which are esters, with alkali in this way makes soap.

**Callout (warn):** An ester is not a salt. "Ethyl ethanoate" sounds like "sodium ethanoate", but the ester is a covalent molecule with no ions; the salt only forms when alkali splits the ester.

**Changes:** `− the yield bar` · `+ ester and salt compared` · `+ two hydrolysis equations`

**Metrics:** ester = ethyl ethanoate · mr = 88 · yld = 100% split (with NaOH)

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: ethyl butanoate (skeletal, x ≈ 200, y 150) labelled "ethyl butanoate: pineapple", with the acid part and alcohol part labelled under it. Right: `panel` "Rules" (x 420, y 60, w 355).

**Body:**

<ul class="takeaways"><li>Carboxylic acid + alcohol ⇌ <b>ester</b> + water, with a concentrated sulfuric acid catalyst: a <b>condensation</b>.</li><li>Oxygen-18 shows the acid loses OH and the alcohol loses H; the alcohol's O joins the C=O carbon.</li><li>Names: alcohol part (-yl) then acid part (-oate): ethyl butanoate.</li><li>The reaction is an <b>equilibrium</b>: 67% with 1 mol of each; extra alcohol raises the yield.</li><li><b>Hydrolysis</b> splits esters: reversibly with acid, completely with alkali (giving a salt).</li><li>An ester is a covalent molecule, not a salt.</li></ul>

**Callout (next):** Next: swap the alcohol for an amine, and the acid makes an amide, the link that holds proteins together.

**Changes:** `− the equations` · `+ ethyl butanoate` · `+ recap card`

**Metrics:** ester = ethyl butanoate · mr = 116 · yld = 67%

## Recap

- RCOOH + R′OH ⇌ RCOOR′ + H₂O (conc. H₂SO₄ catalyst, warm).
- The acid's C–O bond breaks: water = OH from the acid + H from the alcohol (oxygen-18 evidence).
- Name = alcohol part (-yl) + acid part (-oate).
- Equilibrium ($K_c \approx 4$): 67% yield with 1 : 1; excess alcohol or removing water raises it.
- Acid hydrolysis is reversible; alkaline hydrolysis goes to completion and gives the carboxylate salt.
- Esters are covalent molecules with fruity smells.

## Practice

1. Name the ester made from propanoic acid and methanol. — **Answer:** methyl propanoate — _Why:_ alcohol part first (methanol → methyl), acid part second (propanoic → propanoate).
2. Which acid and alcohol make ethyl methanoate? — **Answer:** methanoic acid and ethanol — _Why:_ "ethyl" comes from the alcohol, "methanoate" from the acid.
3. Write the equation for making methyl ethanoate. — **Answer:** $\ce{CH3COOH + CH3OH <=> CH3COOCH3 + H2O}$ — _Why:_ OH from the acid and H from the alcohol leave as water; C 3, H 8, O 3 on each side.
4. What forms when ethyl butanoate is boiled with sodium hydroxide? — **Answer:** sodium butanoate and ethanol — _Why:_ alkaline hydrolysis splits the ester and turns the acid part into its sodium salt.
5. 0.50 mol of ethanoic acid reacts with excess ethanol and the yield is 60%. What mass of ethyl ethanoate forms? — **Answer:** 26.4 g — _Why:_ $0.60 \times 0.50 = 0.30$ mol; Mr 88.0; $0.30 \times 88.0 = 26.4$ g.

## Visuals needed

- `glass`: a test tube in a beaker of hot water.
- `molecule`: letters mode with every H for ethanoic acid, ethanol, ethyl ethanoate and water (rings on the oxygen-18 and on the atoms that become water); skeletal mode for ethyl ethanoate, ethyl butanoate, 3-methylbutyl ethanoate and octyl ethanoate.
- `segment`: the ⇌ arrow (two half-headed arrows drawn as two `segment`s with arrowheads).
- `rect`: the yield bar (outline plus filled part).
- `panel`, `text`: mass evidence, ester facts, equilibrium readout, hydrolysis equations, recap.

## Next up

`amines-and-amides`: amines are bases like ammonia, and an acid joined to an amine makes an amide.
