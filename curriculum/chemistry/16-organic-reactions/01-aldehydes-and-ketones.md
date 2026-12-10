---
id: aldehydes-and-ketones
module: 16-organic-reactions
title: Aldehydes and ketones
summary: Two colourless liquids share the formula C₃H₆O, yet only one turns a test tube into a silver mirror. The difference is where one C=O sits.
level: advanced
minutes: 9
requires: [alcohols]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Aldehydes and ketones

## Why this matters

Nail-polish remover, the smell of almonds and the preservative in a biology jar all contain the same group of atoms: a carbon joined to an oxygen by a double bond. Where that C=O sits in the molecule decides how it behaves, and a simple silver-mirror test can tell you which kind you have. This lesson starts the reactions of organic molecules that the rest of the module builds on.

## Goals

1. Recognise the carbonyl group and tell an aldehyde from a ketone (ticks at step 2)
2. Explain how primary and secondary alcohols are oxidised to aldehydes and ketones (ticks at step 3)
3. Explain why aldehydes are oxidised further and ketones are not, and use Tollens' and Fehling's tests (ticks at step 5)
4. Name aldehydes and ketones with -al and -one (ticks at step 6)
5. Explain their boiling points from the polar C=O bond (ticks at step 7)

## Misconceptions this lesson fixes

- **Aldehydes and ketones react the same because both have C=O** → only propanal turns dichromate green; the H on the aldehyde's C=O carbon makes the difference (step 4).
- **A C=O can sit anywhere in an aldehyde** → an aldehyde's C=O is always at the end of the chain, with an H on its carbon (step 2).
- **Any molecule with oxygen hydrogen-bonds to itself** → propanal and propanone have no O–H, so they boil about 45 °C lower than propan-1-ol (step 7).

## Metrics (HUD)

| key | label    | meaning                                                      |
| --- | -------- | ------------------------------------------------------------ |
| f   | Formula  | the molecular formula of the molecule in view                |
| co  | C=O sits | at the end of the chain (aldehyde) or in the middle (ketone) |
| tol | Tollens' | does it give a silver mirror?                                |

Checks (python3, masses from the kit: C 12.0, H 1.0, O 16.0): propanal and propanone $\ce{C3H6O}$: $3 \times 12.0 + 6 \times 1.0 + 16.0 = 58.0$; butane $\ce{C4H10}$: $48.0 + 10.0 = 58.0$; propan-1-ol $\ce{C3H8O}$: 60.0. Boiling points: butane −0.5 °C, propanal 48 °C, propanone 56 °C, propan-1-ol 97 °C; $97 - 48 = 49$ and $97 - 56 = 41$, "about 45 °C lower". Equations: $\ce{CH3CH2CH2OH + [O] -> CH3CH2CHO + H2O}$ ($\ce{C3H8O + O -> C3H6O + H2O}$: C 3 = 3, H 8 = 6 + 2, O 2 = 1 + 1); $\ce{CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O}$ (same atoms); $\ce{CH3CH2CHO + [O] -> CH3CH2COOH}$ (C 3, H 6, O 2 each side); $\ce{Ag+ + e- -> Ag}$ (charge +1 − 1 = 0). Formulas: methanal $\ce{CH2O}$, ethanal $\ce{C2H4O}$, butanal and butanone $\ce{C4H8O}$, pentanones $\ce{C5H10O}$.

## Storyboard

### Step 1 · Two liquids · problem

**Title:** Same formula, but only one makes a mirror

**Scene:** A beaker of warm water (`glass` beaker, centre x 250, base y 400, 300 × 140, pale blue water) holding two test tubes (`glass` tube, x 190 and 310, base y 385). Tube A is coated silver (grey liquid, opaque); tube B holds a clear liquid. Labels "A" and "B" above the tubes. Right column (`text`, x 600): "Both are $\ce{C3H6O}$", "Warmed with Tollens' reagent", "A: a silver mirror", "B: no change", and a big "?" (tone `unknown`).

**Body:**

Two bottles of colourless liquid have the same formula, $\ce{C3H6O}$. A teacher warms a little of each with <b>Tollens' reagent</b>, a clear solution containing silver ions, in a beaker of hot water.

Tube A turns into a shining <b>silver mirror</b>. Tube B stays clear. Same atoms, same numbers of each. <b>What is different about A?</b>

**Callout (concept):** To keep it safe, Tollens' reagent is made fresh, used in small amounts, warmed in hot water (never over a flame) and washed away straight after, with goggles on.

**Changes:** `+ two test tubes in hot water` · `+ the puzzle`

**Metrics:** f = C₃H₆O · co = ? · tol = ?

### Step 2 · The C=O group · explore

**Title:** Meet the carbonyl group

**Scene:** The glassware goes. Left: one molecule drawn as letters and lines (`molecule`, letters mode, centred near (250, 230), every H shown), with its C and O highlighted (tone `accent`) and its name underneath. The toggle switches between methanal, ethanal, propanal and propanone. Right: a `panel` (x 470, y 100, w 300, title "Carbonyl compounds") with the name, the formula, where the C=O sits and the family.

**Body:**

Both liquids contain a carbon atom joined to an oxygen atom by a double bond, $\ce{C=O}$. This is called the <b>carbonyl group</b> (say car-bon-EEL).

Switch between the four molecules. When the C=O is at the <b>end</b> of the chain, its carbon also holds a hydrogen: that is an <b>aldehyde</b>, written $\ce{-CHO}$. When the C=O is in the <b>middle</b>, joined to two carbons, it is a <b>ketone</b>.

**Callout (tip):** Methanal solution (formalin) preserves biology specimens. Propanone (acetone) is in nail-polish remover. Your liver makes ethanal when it breaks down alcohol.

**Changes:** `− the glassware` · `+ a carbonyl molecule you can switch` · `+ its panel`

**Metrics:** f = CH₂O · co = end · tol = ? (live: f = CH₂O, C₂H₄O, C₃H₆O, C₃H₆O; co = end, end, end, middle)

**Interaction:** `toggle` "Molecule": methanal · ethanal · propanal · propanone (start propanal). The molecule, its name and the panel update.

### Step 3 · From alcohols · derive

**Title:** Where they come from: oxidising alcohols

**Scene:** Two rows. Top: propan-1-ol (letters, x ≈ 170, y 130) → arrow labelled "[O]" → propanal (x ≈ 560) "+ $\ce{H2O}$". Bottom: propan-2-ol (y 320) → "[O]" → propanone "+ $\ce{H2O}$". In each alcohol the two H atoms that leave (the one on O and the one on the C–O carbon) are ringed (tone `error`). Labels: "propan-1-ol (primary)", "propanal (aldehyde)", "propan-2-ol (secondary)", "propanone (ketone)".

**Body:**

In the alcohols lesson you oxidised alcohols with acidified potassium dichromate, which turns from orange to green. Oxidising takes away <b>two hydrogen atoms</b>: one from the O–H and one from the carbon holding the O. The C–O becomes C=O.

Propan-1-ol is a primary alcohol: its C–O carbon is at the end, so the C=O ends up at the end. It gives the aldehyde <b>propanal</b>. Propan-2-ol is secondary, so it gives the ketone <b>propanone</b>: $\ce{CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O}$.

**Callout (insight):** $\ce{[O]}$ means "oxygen from the oxidising agent". A tertiary alcohol has no hydrogen on its C–O carbon, so it can't form a C=O this way.

**Changes:** `− the switchable molecule` · `+ two alcohols and their products` · `+ the two hydrogens that leave, ringed`

**Metrics:** f = C₃H₆O · co = end or middle · tol = ?

### Step 4 · One step further? · predict

**Title:** Which one can be oxidised again?

**Scene:** The rows go. Propanal (x 250) and propanone (x 550) drawn small at the top (y ≈ 110). Under each, a test tube (base y 370) of orange dichromate solution, labelled "propanal" and "propanone" below. After the reveal the left tube turns green and a label "oxidised" (tone `result`) appears; the right stays orange, labelled "no change".

**Body:**

Warm each liquid with acidified potassium dichromate. Orange means nothing has happened; green means the liquid has been oxidised. Which turns green?

After the reveal:

<b>Only propanal.</b> The hydrogen on its C=O carbon is replaced by O–H, making propanoic acid, a carboxylic acid: $\ce{CH3CH2CHO + [O] -> CH3CH2COOH}$. To make the aldehyde itself, chemists distil it out as it forms.

Propanone's C=O carbon holds two carbons and no hydrogen. Oxidising it would mean breaking a strong C–C bond, which mild oxidising agents can't do.

**Callout (warn):** Aldehydes and ketones both have C=O, but they don't react alike. The H on an aldehyde's C=O carbon lets aldehydes be oxidised; ketones resist.

**Changes:** `− the alcohols` · `+ two tubes of dichromate` · `~ (after you answer) propanal's tube turns green`

**Metrics:** f = C₃H₆O · co = end or middle · tol = ?

**Interaction:** `predict`: "Which turns the dichromate green?" Choices: (a) "Only propanal" ✔ (b) "Only propanone" (c) "Both: they both have C=O" (d) "Neither: a C=O is already oxidised". Hint for (b): "To be oxidised, the C=O carbon must lose a hydrogen. In propanone that carbon holds two carbons and no hydrogen." Hint for (c): "The C=O is the same, but what it is joined to differs. Look for a hydrogen on the C=O carbon." Hint for (d): "The aldehyde still has an H on its C=O carbon. An oxygen can slip in there and make –COOH."

### Step 5 · The silver mirror · insight

**Title:** Tollens' test: the aldehyde gives away electrons

**Scene:** The tubes from step 1 return without the water bath (x 170 and 330, base y 360): A silver, B clear, labelled "A: propanal" and "B: propanone" underneath. Right: `panel` (x 450, y 110, w 320, title "In tube A"): "aldehyde → carboxylic acid", "$\ce{Ag+ + e- -> Ag}$", "silver coats the glass", "ketone: no reaction" (line 2 highlighted).

**Body:**

Now the puzzle from the start. Tollens' reagent is a mild oxidising agent. The aldehyde is oxidised by it, and gives electrons to the silver ions, which are <b>reduced</b> to silver metal: $\ce{Ag+ + e- -> Ag}$. The silver coats the glass as a mirror.

So A is <b>propanal</b>, the aldehyde, and B is <b>propanone</b>, the ketone. <b>Fehling's solution</b> works the same way: its blue copper(II) ions are reduced to a brick-red solid, copper(I) oxide.

**Callout (tip):** Both families give an orange solid with 2,4-DNP reagent, which shows a C=O is there. Only aldehydes pass Tollens' or Fehling's test.

**Changes:** `− the dichromate tubes` · `+ tubes A and B, named` · `+ what happens in tube A`

**Metrics:** f = C₃H₆O · co = end (A) · tol = aldehydes only

### Step 6 · Naming them · technique

**Title:** Names: -al and -one

**Scene:** The tubes and panel go. Four skeletal formulas (`molecule`, skeletal mode, O labelled) in a 2 × 2 grid, each named underneath: butanal (top left), butanone (top right), pentan-2-one (bottom left), pentan-3-one (bottom right).

**Body:**

Count every carbon, including the C=O carbon, to find the stem: but- for 4, pent- for 5. Aldehydes end in <b>-al</b>, ketones in <b>-one</b>.

An aldehyde's C=O is always carbon 1, so butanal needs no number. A ketone's C=O can sit in different places, so number from the nearer end: <b>pentan-2-one</b> and <b>pentan-3-one</b> are different molecules with the same formula, $\ce{C5H10O}$.

**Callout (concept):** Butanone needs no number: carbon 2 from one end is carbon 3 from the other, so there is only one butanone.

**Changes:** `− tubes and panel` · `+ four named skeletal formulas`

**Metrics:** f = C₅H₁₀O · co = middle · tol = ?

### Step 7 · Boiling points · insight

**Title:** Why propanone boils lower than propanol

**Scene:** The formulas go. Left: a bar chart built from `rect`s on a 0 °C baseline (x 70–430, baseline y 360, 3 px per °C): butane −0.5 °C (a sliver), propanal 48 °C, propanone 56 °C, propan-1-ol 97 °C (tone `result`), each value above its bar and the name and "Mr 58" or "Mr 60" below. Right: propanone (letters, x ≈ 620, y 170) with "δ+" on the C and "δ−" on the O, and a note "no O–H" under it (tone `error`).

**Body:**

These four molecules have almost the same mass (Mr 58 to 60), but very different boiling points. The C=O bond is <b>polar</b>: oxygen pulls the shared electrons, so it is slightly negative (δ−) and the carbon slightly positive (δ+). Polar molecules attract each other, so propanal and propanone boil far above butane.

But they have no O–H, so they can't hydrogen-bond to each other. Propan-1-ol can, so it boils about 45 °C higher.

**Callout (insight):** Small aldehydes and ketones still mix with water: water's O–H hydrogens bond to their C=O oxygen. Propanone mixes with water in any amount.

**Changes:** `− the four formulas` · `+ boiling-point bars` · `+ propanone with δ+ and δ−`

**Metrics:** f = C₃H₆O · co = middle · tol = ?

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The bars go. Left: propanal (x ≈ 200, y 130) labelled "aldehyde: C=O at the end" and propanone (y 310) labelled "ketone: C=O in the middle". Right: `panel` "Rules" (x 420, y 60, w 355).

**Body:**

<ul class="takeaways"><li>The <b>carbonyl group</b> is C=O. An <b>aldehyde</b> has it at the end of the chain ($\ce{-CHO}$); a <b>ketone</b> has it between two carbons.</li><li>Oxidising a <b>primary</b> alcohol gives an aldehyde; a <b>secondary</b> alcohol gives a ketone. Two H atoms leave.</li><li>Aldehydes are oxidised further to carboxylic acids; ketones are not.</li><li><b>Tollens'</b> (silver mirror) and <b>Fehling's</b> (brick-red) tests pick out aldehydes.</li><li>Names end in <b>-al</b> or <b>-one</b>: propanal, pentan-2-one.</li><li>The polar C=O makes them boil above alkanes but below alcohols, which hydrogen-bond.</li></ul>

**Callout (next):** Next: the δ+ carbon of C=O attracts electron-rich particles, which add across the double bond.

**Changes:** `− the bars` · `+ propanal and propanone` · `+ recap card`

**Metrics:** f = C₃H₆O · co = end or middle · tol = aldehydes only

## Recap

- Carbonyl group C=O: aldehyde at the end of the chain (–CHO), ketone in the middle.
- Primary alcohol + [O] → aldehyde + water; secondary alcohol + [O] → ketone + water.
- Aldehyde + [O] → carboxylic acid; ketones resist mild oxidising agents.
- Tollens' gives a silver mirror and Fehling's a brick-red solid with aldehydes only.
- Names: stem from all the carbons, then -al or -one (with a number if needed).
- Polar C=O: boiling points above alkanes, below alcohols of similar mass.

## Practice

1. Is $\ce{CH3CH2COCH3}$ an aldehyde or a ketone? — **Answer:** a ketone (butanone) — _Why:_ its C=O carbon is joined to two carbons, $\ce{CH2}$ and $\ce{CH3}$, with no H.
2. Name $\ce{CH3CH2CH2CH2CHO}$. — **Answer:** pentanal — _Why:_ 5 carbons including the C=O carbon; aldehyde, so -al, and the C=O is carbon 1.
3. Which alcohol is oxidised to butanone? — **Answer:** butan-2-ol, $\ce{CH3CH(OH)CH2CH3}$ — _Why:_ a ketone comes from a secondary alcohol with its O–H on the same carbon as the C=O will be.
4. A liquid gives an orange solid with 2,4-DNP but no change with Fehling's solution. What family is it? — **Answer:** a ketone — _Why:_ 2,4-DNP shows a C=O is present; failing Fehling's means it is not an aldehyde.
5. Ethanal ($\ce{C2H4O}$, Mr 44) boils at 20 °C, propane (Mr 44) at −42 °C and ethanol (Mr 46) at 78 °C. Explain the order. — **Answer:** propane < ethanal < ethanol — _Why:_ propane has only weak forces; ethanal's polar C=O adds dipole attractions; ethanol also hydrogen-bonds through its O–H.

## Visuals needed

- `glass`: beaker as a water bath; test tubes coated silver (grey, opaque), clear, orange dichromate and green after oxidation.
- `molecule`: letters mode with every H for methanal, ethanal, propanal, propanone, propan-1-ol and propan-2-ol (atom rings for the C=O and the leaving H atoms; δ+ and δ− charges); skeletal mode for butanal, butanone and the pentanones.
- `rect` + `text`: a small bar chart of boiling points on a 0 °C baseline (the kit `chart` has no negative bars).
- `panel`: carbonyl facts, what happens in tube A, recap rules.

## Next up

`nucleophilic-addition`: the δ+ carbon of the C=O is attacked by electron-pair donors, which add across the double bond.
