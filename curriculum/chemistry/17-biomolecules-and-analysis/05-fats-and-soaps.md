---
id: fats-and-soaps
module: 17-biomolecules-and-analysis
title: Fats, soaps and detergents
summary: Water alone slides off an oily plate, yet a drop of soap lifts the oil away. Fats are esters, soap is what you get when you split them, and its two-faced molecules do the cleaning.
level: advanced
minutes: 9
requires: [esters, intermolecular-forces]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Fats, soaps and detergents

## Why this matters

Rinse an oily plate under the tap and the oil stays put; add a drop of soap and it lifts away. Ghee sets solid in a cold kitchen while groundnut oil stays runny. Both puzzles come down to the long oily tails of fat molecules. This lesson shows that fats are esters, that soap is made by splitting them with alkali, and how a soap molecule, half water-loving and half oil-loving, carries oil into water.

## Goals

1. Describe a fat as a triester of glycerol and three fatty acids (ticks at step 2)
2. Explain why saturated fats are solid and unsaturated oils liquid (ticks at step 4)
3. Write and balance the saponification equation (ticks at step 5)
4. Calculate the alkali needed and the soap made from a mass of fat (ticks at step 6)
5. Explain how soap removes oil, and why detergents work in hard water (ticks at step 8)

## Misconceptions this lesson fixes

- **Ghee is solid because its molecules are bigger, or because it contains water** → the molecules are a similar size; straight saturated tails pack closely, so London forces are stronger (step 3).
- **Fats and oils are different kinds of chemical** → both are triglycerides; only the number of C=C bonds in the tails differs (step 4).
- **Soap dissolves or destroys oil** → soap surrounds oil droplets so water can carry them away; the oil is unchanged (step 7).
- **Hard water is dirty water** → it is clean water with dissolved calcium and magnesium ions, which turn soap into scum (step 8).

## Metrics (HUD)

| key  | label         | meaning                                             |
| ---- | ------------- | --------------------------------------------------- |
| cc   | C=C per tail  | double bonds in each fatty-acid tail                |
| mp   | Melting point | melting point of the fatty acid or fat on the stage |
| naoh | NaOH needed   | sodium hydroxide used in the calculation            |
| soap | Soap made     | mass of soap formed in the calculation              |

Checks (python3, C 12.0, H 1.0, O 16.0, Na 23.0): glycerol $\ce{C3H8O3}$ = 92; stearic acid $\ce{C17H35COOH}$ = $\ce{C18H36O2}$ = 284; glycerol + 3 stearic acid = $\ce{C57H116O9}$, minus $\ce{3H2O}$ = tristearin $\ce{C57H110O6}$ = 684 + 110 + 96 = 890. Saponification: left $\ce{(C17H35COO)3C3H5}$ (C57 H110 O6) + 3 NaOH = C57 H113 O9 Na3; right $\ce{C3H5(OH)3}$ (C3 H8 O3) + 3 $\ce{C17H35COONa}$ (C54 H105 O6 Na3) = C57 H113 O9 Na3 ✓. Masses: 890 + 3 × 40 = 1010 = 92 + 3 × 306 = 1010 ✓ (sodium stearate 216 + 35 + 32 + 23 = 306). Calculation: 445 g ÷ 890 = 0.500 mol fat; NaOH 1.50 mol × 40 = 60 g; soap 1.50 × 306 = 459 g; glycerol 0.500 × 92 = 46 g; 445 + 60 = 505 = 46 + 459 ✓. Melting points: stearic acid 69 °C, oleic acid 13 °C, linoleic acid below 0 °C. Scum: $\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca}$, charges −2 + 2 = 0 ✓. Practice 5: 1.78 kg = 1780 g ÷ 890 = 2.00 mol; NaOH 6 × 40 = 240 g; soap 6 × 306 = 1836 g ≈ 1.84 kg.

## Storyboard

### Step 1 · Oil won't wash · problem

**Title:** Why does oil need soap?

**Scene:** Two beakers (`glass` beaker, bases at (220, 330) and (520, 330)). Left: water (blue) with a yellow oil layer floating on top (`rect`), labelled "water + oil". Right: a cloudy, milky mixture, labelled "water + oil + soap, shaken". Under them: "oil floats apart" / "oil spreads through". Right edge: a big "?" (tone `unknown`).

**Body:**

Pour cooking oil into water and stir. As soon as you stop, the oil floats back up into its own layer. Water alone cannot carry oil away, which is why rinsing an oily plate does so little.

Add a squirt of soap and shake: the mixture turns <b>milky</b>, with the oil spread through it as tiny droplets. <b>What is oil made of, and what does soap do to it?</b>

**Callout (concept):** Oil and water do not mix because water molecules hold each other with hydrogen bonds, and oil molecules cannot join in. The oil is pushed out into its own layer.

**Changes:** `+ water and oil in two layers` · `+ water, oil and soap, milky` · `+ question`

**Metrics:** cc = ? · mp = ? · naoh = ? · soap = ?

### Step 2 · Inside a fat · explore

**Title:** A fat is an ester with three tails

**Scene:** The beakers go. Left: a fat molecule drawn as a block "glycerol" (`rect`, tone `teal`, x 52–136, y 80–260) with three ester links (`circle`s, tone `accent`) and three long zigzag tails (`polygon`, open) running right to x 430. Labels "ester link" and "fatty-acid tail". Right: `panel` (x 450, y 80, w 320): "glycerol $\ce{C3H8O3}$: 3 –OH", "+ 3 fatty acids, $\ce{C17H35COOH}$", "→ fat + $\ce{3H2O}$", "tristearin $\ce{C57H110O6}$", "$M_r = 890$".

**Body:**

Fats and oils are <b>triglycerides</b>. Each molecule is built from <b>glycerol</b>, a small alcohol with three –OH groups, and three <b>fatty acids</b>: long-chain carboxylic acids such as stearic acid, $\ce{C17H35COOH}$.

Each –OH of glycerol forms an <b>ester</b> with the –COOH of one fatty acid, releasing a water. The result is a molecule with a small head and three long hydrocarbon tails.

**Callout (insight):** This is the ester reaction from the esters lesson, done three times on one alcohol. Three fatty acids join, so three waters leave: $\ce{C3H8O3}$ + 3 $\ce{C18H36O2}$ − 3 $\ce{H2O}$ = $\ce{C57H110O6}$.

**Changes:** `− beakers` · `+ a fat molecule: glycerol head, three tails` · `+ panel`

**Metrics:** cc = 0 · mp = ? · naoh = ? · soap = ?

### Step 3 · Ghee or oil · predict

**Title:** Why is ghee solid but groundnut oil runny?

**Scene:** The fat molecule and panel go. Two jars (`glass` jar, bases at (220, 300) and (520, 300)): left "ghee" (a pale yellow solid), right "groundnut oil" (a yellow liquid). Labels under: "solid at 25 °C", "liquid at 25 °C". After the reveal, a zoomed view under each label: four straight tails stacked close together (left) and four bent tails spaced further apart (right).

**Body:**

Ghee and groundnut oil are both triglycerides, with molecules of similar size. On a 25 °C day, ghee is a soft solid and groundnut oil is a liquid.

Why is ghee solid?

After the reveal:

<b>Its tails are straighter and pack closer.</b> Most fats in ghee are <b>saturated</b>: their tails have only C–C single bonds and lie straight. Straight tails line up side by side, touching along their whole length, so the London forces between them add up.

Groundnut oil is mostly <b>unsaturated</b>: its tails contain C=C double bonds, which put a fixed bend in the chain. Bent tails cannot pack neatly, the forces are weaker, and the oil melts below room temperature.

**Callout (concept):** "Saturated" means saturated with hydrogen: no C=C bonds, so every carbon holds as many H atoms as it can.

**Changes:** `− fat molecule and panel` · `+ a jar of ghee and a jar of oil` · `~ (after you answer) zoomed views of the tails`

**Metrics:** cc = ? · mp = ? · naoh = ? · soap = ?

**Interaction:** `predict`: "Ghee is solid at 25 °C because…" Choices: (a) its molecules are much heavier than oil molecules (b) its straight, saturated tails pack closely, so London forces are stronger ✔ (c) it contains water that freezes (d) its molecules form hydrogen bonds with each other. Hint for (a): "Fats in ghee and groundnut oil have similar sizes, about 50 to 57 carbon atoms. Size is not the difference." Hint for (c): "Ghee is almost pure fat: the water in butter is boiled off to make it. And water freezes at 0 °C, not 25 °C." Hint for (d): "Fat molecules have no O–H or N–H groups, so they cannot hydrogen-bond to each other. Only London forces hold them."

### Step 4 · Straight or bent · explore

**Title:** One double bond, one bend

**Scene:** The jars go. Left: four copies of the selected fatty-acid tail stacked in a box (`rect` outline, x 50–450, y 55–405): straight and packed close together for stearic acid; each bent once at its C=C (marked with a small `circle`, tone `accent`) for oleic acid, so the four tails need more room; bent twice (a step shape) for linoleic acid. Right: `panel` (x 480, y 100, w 290): the acid's name, "18 carbons, 0 C=C" (or 1, 2), "melts at 69 °C" (13 °C, below 0 °C), "found in: ghee, butter" (olive and groundnut oil; sunflower oil).

**Body:**

Switch between three fatty acids, each with 18 carbon atoms. Stearic acid has no C=C bonds: its tails stack like pencils in a box. Oleic acid has one C=C in the middle, and the bend makes the stack untidy. Linoleic acid has two bends.

The melting point falls each time: <b>69 °C, then 13 °C, then below 0 °C</b>. Fewer contacts between tails means weaker London forces, so less energy is needed to melt them.

**Callout (tip):** Vanaspati is made by adding hydrogen across the C=C bonds of vegetable oil, with a nickel catalyst. The straightened tails pack better, and the liquid oil becomes a solid fat.

**Changes:** `− jars` · `+ stacked fatty-acid tails` · `~ tails switch shape (toggle)` · `+ panel`

**Metrics:** cc = 0 · mp = 69 °C · naoh = ? · soap = ? (live: oleic 1, 13 °C; linoleic 2, below 0 °C)

**Interaction:** `toggle` "Fatty acid": stearic (start) / oleic / linoleic. The tails straighten or bend, the C=C marks appear, the panel and the metrics cc and mp change.

### Step 5 · Making soap · derive

**Title:** Split a fat with alkali: soap

**Scene:** The tails and panel go. Top: `text` $\ce{(C17H35COO)3C3H5 + 3NaOH -> C3H5(OH)3 + 3C17H35COONa}$ (y 55, size 18). Middle left: the fat from step 2 (same ids), its three tails slid away from the glycerol block; each tail now ends in a $\ce{COO-}$ head (`circle`, tone `blue`) with "$\ce{Na+}$" beside it, labelled "soap: sodium stearate"; the block is labelled "glycerol". Right: `panel` (x 490, y 120, w 280): "left: 890 + 3 × 40 = 1010", "right: 92 + 3 × 306 = 1010", "atoms: C57 H113 O9 Na3 each side".

**Body:**

Boil a fat with sodium hydroxide solution and the three ester links are split: <b>alkaline hydrolysis</b> of an ester, which for fats is called <b>saponification</b> ("soap-making"). Out come glycerol and three molecules of the sodium salt of the fatty acid.

That salt is <b>soap</b>. Check the equation: each side has 57 C, 113 H, 9 O and 3 Na, and the masses agree, $890 + 120 = 92 + 918 = 1010$.

**Callout (tip):** Sodium hydroxide (caustic soda) is corrosive. Soap factories handle it in closed tanks; in a school lab it is used only in small amounts, with goggles and gloves. Glycerol, the other product, goes into creams and medicines.

**Changes:** `− tails and panel` · `+ saponification equation` · `~ the fat's tails split off as soap` · `+ mass panel`

**Metrics:** cc = 0 · mp = ? · naoh = 3 mol per mol of fat · soap = 3 mol per mol of fat

### Step 6 · How much NaOH? · technique

**Title:** How much alkali for 445 g of fat?

**Scene:** The molecule goes; the equation stays. Left: a beaker of melted fat (`glass` beaker, base (180, 330), pale yellow) labelled "445 g tristearin". Right: `panel` (x 340, y 110, w 430): "moles of fat: $445 \div 890 = 0.500$ mol", "NaOH: $3 \times 0.500 = 1.50$ mol", "mass of NaOH: $1.50 \times 40 = $ ?". After the answer the last line ends "= 60 g", and two lines are added: "soap: $1.50 \times 306 = 459$ g", "glycerol: $0.500 \times 92 = 46$ g".

**Body:**

A soap maker has 445 g of tristearin ($M_r$ 890). Each mole of fat reacts with 3 moles of NaOH ($M_r$ 40). What mass of sodium hydroxide is needed?

After the reveal:

<b>60 g.</b> 445 g is half a mole of fat, which needs $3 \times 0.500 = 1.50$ mol of NaOH: $1.50 \times 40 = 60$ g. It makes 1.50 mol of soap, 459 g, and 46 g of glycerol. Mass is conserved: $445 + 60 = 46 + 459 = 505$ g.

**Callout (tip):** Always go through moles: mass → moles of fat → moles of NaOH (× 3, from the equation) → mass of NaOH.

**Changes:** `− the fat molecule` · `+ beaker of fat` · `+ working panel` · `~ (after you answer) the answer and the products fill in`

**Metrics:** cc = 0 · mp = ? · naoh = ? · soap = ? (after the answer: naoh = 60 g · soap = 459 g)

**Interaction:** `input`: "Mass of NaOH: … g" Answer 60, tolerance 0.5. Hint for 20: "That is for 0.5 mol of NaOH. Each fat molecule needs 3 NaOH." Hint for 40: "That is one mole of NaOH. You need 1.50 mol." Hint for 120: "That would be for 1 mol of fat, 890 g. You have 445 g, half a mole." Other: "Find the moles of fat (445 ÷ 890), multiply by 3, then by 40."

### Step 7 · Soap meets oil · explore

**Title:** How soap lifts oil

**Scene:** The equation, beaker and panel go. Left: an oil droplet (`circle`, tone `given`, filled, centre (260, 230), r 70) in water. Twelve soap molecules, each a head (`counter` r 10, tone `blue`, "−") and a tail (`segment`). Free ones float around the edge with tails pointing any way; as the slider rises, they move onto the droplet, tails pushed into the oil and heads outward. At 12: label "micelle". Right: `panel` (x 465, y 90, w 310): "head: $\ce{-COO-}$, loves water", "tail: hydrocarbon, loves oil", "on the droplet: 6 of 12", and at 12 "drops repel and wash away".

**Body:**

A soap anion has two ends. The ionic head, $\ce{-COO-}$, is attracted to water molecules: it is <b>hydrophilic</b> ("water-loving"). The long hydrocarbon tail mixes with oil but not water: it is <b>hydrophobic</b> ("water-fearing").

Drag the slider to add soap. The tails bury themselves in the oil; the heads stay in the water. A droplet wrapped in heads is a <b>micelle</b>. Its surface is negatively charged, so droplets repel each other instead of joining up, and rinsing water carries them away.

**Callout (warn):** Soap does not dissolve oil or destroy it. Each oil droplet is unchanged inside; soap only wraps it so that water can carry it. That is also why soap water looks milky: it is full of tiny wrapped droplets.

**Changes:** `− equation, beaker and panel` · `+ an oil droplet in water` · `+ soap molecules that gather on it (slider)` · `+ panel`

**Metrics:** cc = 0 · mp = ? · naoh = 60 g · soap = 459 g

**Interaction:** `slider` "Soap molecules on the droplet", 0 to 12, start 6. Soap molecules move from the water onto the droplet; at 12 the "micelle" label and the last panel line appear.

### Step 8 · Hard water · insight

**Title:** Hard water, scum and detergents

**Scene:** The droplet and soap go. Two beakers (`glass` beaker, bases at (180, 300) and (440, 300)): left "soap + hard water" with a grey scum (`solid`) and no bubbles; right "detergent + hard water" with plenty of bubbles. Top: `text` $\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca(s)}$ (y 60). Right: `text` lines (x 670): "soap head: $\ce{-COO-}$", "calcium salt: insoluble", "detergent head: $\ce{-SO3-}$", "calcium salt: soluble".

**Body:**

Water from many wells and borewells is <b>hard</b>: it contains dissolved $\ce{Ca^2+}$ and $\ce{Mg^2+}$ ions. These ions join with soap anions to form an insoluble calcium or magnesium salt, the grey <b>scum</b> on a bucket. Soap is wasted until all those ions are used up.

<b>Detergents</b> have the same long tail but a different head, usually a sulfonate, $\ce{-SO3-}$. Their calcium and magnesium salts dissolve, so detergents lather and clean even in hard water.

**Callout (insight):** Hard water is not dirty: it is clean water that has flowed through rocks such as limestone and picked up calcium ions. Boiling removes some kinds of hardness, which is why kettles fur up with a white layer.

**Changes:** `− droplet and soap` · `+ soap and detergent in hard water` · `+ scum equation` · `+ head comparison`

**Metrics:** cc = 0 · mp = ? · naoh = 60 g · soap = 459 g

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The beakers go. Left: the oil droplet as a full micelle (same ids as step 7, centre (220, 230), r 70). Right: `panel` "Rules" (x 400, y 60, w 370): "Fat = glycerol + 3 fatty acids (triester)", "Saturated: straight, packs, solid", "Unsaturated C=C: bent, liquid", "Fat + 3NaOH → glycerol + 3 soap", "Soap: water-loving head, oily tail".

**Body:**

<ul class="takeaways"><li>Fats and oils are <b>triglycerides</b>: esters of glycerol with three fatty acids. Tristearin, $\ce{C57H110O6}$, has $M_r = 890$.</li><li><b>Saturated</b> tails are straight and pack closely, so fats like ghee are solid. Each C=C in an <b>unsaturated</b> tail adds a bend, so oils are liquid.</li><li><b>Saponification</b>: fat + 3NaOH → glycerol + 3 soap, the alkaline hydrolysis of an ester.</li><li>Calculations go through moles: 445 g of tristearin needs 60 g of NaOH and makes 459 g of soap.</li><li>A soap anion has a <b>hydrophilic</b> head and a <b>hydrophobic</b> tail; micelles carry oil into water.</li><li>Hard-water ions turn soap into scum; <b>detergents</b> with $\ce{-SO3-}$ heads do not.</li></ul>

**Callout (next):** Next: mass spectrometry, a way to weigh single molecules and find out what they are.

**Changes:** `− beakers` · `+ a micelle` · `+ recap card`

**Metrics:** cc = 0 · mp = 69 °C · naoh = 60 g · soap = 459 g

## Recap

- Triglyceride = glycerol ($\ce{C3H8O3}$) + 3 fatty acids − 3 $\ce{H2O}$; tristearin $\ce{C57H110O6}$, $M_r$ 890.
- Saturated tails: straight, pack well, strong London forces, high melting point (stearic acid 69 °C).
- C=C bonds bend tails: oleic acid 13 °C, linoleic below 0 °C; hydrogenation straightens them.
- Saponification: $\ce{(C17H35COO)3C3H5 + 3NaOH -> C3H5(OH)3 + 3C17H35COONa}$.
- Soap: hydrophilic $\ce{-COO-}$ head, hydrophobic tail; micelles carry oil away.
- Hard water ($\ce{Ca^2+}$, $\ce{Mg^2+}$) makes scum with soap; sulfonate detergents stay dissolved.

## Practice

1. What is the formula of glycerol, and how many –OH groups does it have? — **Answer:** $\ce{C3H8O3}$, 3 — _Why:_ propane-1,2,3-triol: one –OH on each carbon.
2. Find the $M_r$ of sodium stearate, $\ce{C17H35COONa}$. — **Answer:** 306 — _Why:_ $\ce{C18H35O2Na}$: $18(12.0) + 35(1.0) + 2(16.0) + 23.0 = 306$.
3. Which has the higher melting point, tristearin (three stearic acid tails) or triolein (three oleic acid tails)? Why? — **Answer:** tristearin — _Why:_ its saturated tails are straight and pack closely; each oleic tail has a C=C bend, so triolein's tails pack loosely and its London forces are weaker.
4. Write the equation for soap anions forming scum with magnesium ions. — **Answer:** $\ce{2C17H35COO- + Mg^2+ -> (C17H35COO)2Mg}$ — _Why:_ two 1− anions balance one 2+ ion.
5. A factory saponifies 1.78 kg of tristearin. What mass of NaOH does it need, and what mass of soap forms? — **Answer:** 240 g of NaOH, about 1.84 kg of soap — _Why:_ 1780 g ÷ 890 = 2.00 mol fat; NaOH = 6.00 mol × 40 = 240 g; soap = 6.00 mol × 306 = 1836 g.

## Visuals needed

- `triglyceride` (built in the lesson): a `rect` glycerol block, `circle` ester links and zigzag `polygon` (open) tails, drawn shorter than 17 carbons; tails can bend at C=C (small `circle` marks) and slide off as soap.
- `soap` molecule: a `counter` head with "−" and a `segment` tail; 12 of them that gather radially on a `circle` oil droplet to form a micelle.
- `glass` beakers and jars with layers (`rect` oil layer), solids (ghee, scum) and bubbles; `panel`, `text`.

## Next up

`mass-spectrometry`: from building big molecules to identifying them: a mass spectrometer weighs single molecules and their fragments.
