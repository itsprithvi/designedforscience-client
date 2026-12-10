---
id: alcohols
module: 14-organic-foundations
title: 'Alcohols: from ethanol to oxidation'
summary: An orange crystal turns green when a driver who has been drinking breathes on it. Count oxidation numbers to see what happens to the ethanol, and why some alcohols refuse to change.
level: intermediate
minutes: 10
requires: [functional-groups, oxidation-numbers]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Alcohols: from ethanol to oxidation

## Why this matters

Old breathalysers held orange crystals that turned green when breath carrying ethanol passed over them. The same chemistry turns wine into vinegar and lets chemists make aldehydes, ketones and acids from alcohols. Whether an alcohol reacts at all depends on one count: how many hydrogen atoms sit on the carbon that holds the –OH.

## Goals

1. Classify alcohols as primary, secondary or tertiary (ticks at step 2)
2. Show with oxidation numbers that ethanol → ethanal → ethanoic acid is oxidation (ticks at step 3)
3. Explain why tertiary alcohols are not oxidised by dichromate (ticks at step 5)
4. Choose distillation or reflux to get an aldehyde or a carboxylic acid (ticks at step 6)
5. Explain the orange-to-green colour change with half-equations (ticks at step 7)

## Misconceptions this lesson fixes

- **Oxidation always means adding oxygen** → ethanol to ethanal adds no oxygen at all; it loses two H atoms, and the carbon's oxidation number rises from −1 to +1 (step 3).
- **Every alcohol reacts with dichromate** → a tertiary alcohol has no H on its C–OH carbon and stays orange (steps 4 and 5).
- **"Not oxidised" means it can't burn** → tertiary alcohols burn well; dichromate can't oxidise them because it would have to break a C–C bond (step 5, warn).

## Metrics (HUD)

| key  | label   | meaning                             |
| ---- | ------- | ----------------------------------- |
| kind | Type    | primary, secondary or tertiary      |
| ox   | Ox. no. | oxidation number of the C–OH carbon |
| prod | Product | what the oxidation gives            |

Checks (python3): oxidation number of a carbon = (bonds to O, counting a double bond twice) − (bonds to H); C–C bonds count 0 (as in `oxidation-numbers`, O −2 and H +1 per bond share). Ethanol $\ce{CH3CH2OH}$, carbon 1: 1 − 2 = −1; ethanal $\ce{CH3CHO}$: 2 − 1 = +1; ethanoic acid $\ce{CH3COOH}$: 3 − 0 = +3; methanol: 1 − 3 = −2. Equations: $\ce{CH3CH2OH + [O] -> CH3CHO + H2O}$ (C 2; H 6 = 4 + 2; O 2 = 1 + 1 ✔); $\ce{CH3CHO + [O] -> CH3COOH}$ (C 2, H 4, O 2 ✔); $\ce{CH3CH(OH)CH3 + [O] -> CH3COCH3 + H2O}$ (C 3; H 8 = 6 + 2; O 2 ✔). Half-equations: $\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$ (Cr 2, O 7, H 14; charge −2 + 14 − 6 = +6 = 2 × 3 ✔; Cr +6 → +3). $\ce{C2H5OH + H2O -> CH3COOH + 4H+ + 4e-}$ (C 2; H 6 + 2 = 4 + 4; O 2 = 2; charge 0 = 4 − 4 ✔; carbon 1 −1 → +3, 4 electrons). ×2 and ×3 (12 electrons each): $\ce{2Cr2O7^2- + 3C2H5OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O}$: Cr 4 = 4; C 6 = 6; H 18 + 16 = 34 = 12 + 22; O 14 + 3 = 17 = 6 + 11; charge −4 + 16 = +12 = 4 × 3 ✔. Boiling points (1 atm): ethanal 20 °C, ethanol 78 °C (as in `functional-groups`), ethanoic acid 118 °C; propanal 48 °C, propan-1-ol 97 °C (as in `structural-isomers`). H on the C–OH carbon: propan-1-ol 2, propan-2-ol 1, 2-methylpropan-2-ol 0. Practice: butan-2-ol secondary → butanone.

## Storyboard

### Step 1 · The breathalyser · problem

**Title:** Why does the orange turn green?

**Scene:** Left: a test tube (`glass` tube, base (220, 320)) of orange liquid (fill 0.55), labelled "acidified dichromate" (y 350). An arrow (`segment`, x 290 → 490, y 240) with "breath with ethanol" above it (y 215). Right: the same tube (base (560, 320)) now green, labelled "after" (y 350). Under the arrow: "$\ce{CH3CH2OH}$ → ?" (x 390, y 290, tone `unknown`).

**Body:**

Old breathalysers held orange crystals of potassium dichromate with acid. Breath carrying ethanol, the alcohol in drinks, turned them green. The more ethanol, the further the green spread along the tube.

The ethanol has been changed into something else, and so has the orange substance. <b>What happens to the ethanol, and why does the colour change?</b>

**Callout (concept):** Potassium dichromate is toxic and can cause cancer. In school it is used only in small amounts, with gloves and goggles. Modern breathalysers use a fuel cell instead.

**Changes:** `+ an orange tube` · `+ breath with ethanol` · `+ the same tube, green`

**Metrics:** kind = ? · ox = ? · prod = ?

### Step 2 · Three kinds of alcohol · explore

**Title:** Count the carbons on the C–OH carbon

**Scene:** The tubes go. Left: a displayed formula with every atom (`molecule`, letters), the carbon holding the –OH ringed (`atomTones` accent) and the H atoms on it ringed blue. Right: `panel` (x 470, y 110, w 300) "The C–OH carbon". Toggle: Propan-1-ol (chain of 3, OH on the end carbon): "bonded to 1 carbon", "H atoms on it: 2", "primary alcohol". Propan-2-ol (OH on the middle carbon): "bonded to 2 carbons", "H atoms on it: 1", "secondary alcohol". 2-methylpropan-2-ol (a branch on the middle carbon, OH on it too): "bonded to 3 carbons", "H atoms on it: 0", "tertiary alcohol".

**Body:**

Find the carbon that holds the –OH group, and count how many other carbons are bonded to it. One carbon: a <b>primary</b> alcohol. Two: <b>secondary</b>. Three: <b>tertiary</b>.

Watch the blue rings too: a primary alcohol has two H atoms on its C–OH carbon, a secondary one has one, a tertiary one has none. That count decides what happens next.

**Callout (tip):** Ethanol is a primary alcohol: its C–OH carbon is bonded to one other carbon and carries two H atoms.

**Changes:** `− the tubes` · `+ an alcohol with every atom drawn` · `+ a switch: three alcohols` · `+ a card`

**Metrics:** kind = primary (live: secondary, tertiary) · ox = ? · prod = ?

**Interaction:** `toggle` "Alcohol": Propan-1-ol (start) / Propan-2-ol / 2-methylpropan-2-ol.

### Step 3 · Oxidation step by step · derive

**Title:** The carbon's oxidation number climbs

**Scene:** The card goes. Left: a displayed formula (`molecule`, letters) with carbon 1 ringed, switched by the toggle. Under it the name (y 330). Right: `panel` (x 450, y 90, w 320) "Oxidation number of carbon 1". Ethanol: "bonds to O: 1 → +1", "bonds to H: 2 → −2", "oxidation number: −1". Ethanal: "bonds to O: 2 (C=O) → +2", "bonds to H: 1 → −1", "oxidation number: +1". Ethanoic acid: "bonds to O: 3 → +3", "bonds to H: 0", "oxidation number: +3". At the bottom (x 400, y 395): "$\ce{CH3CH2OH + [O] -> CH3CHO + H2O}$" (ethanal) or "$\ce{CH3CHO + [O] -> CH3COOH}$" (acid).

**Body:**

Give carbon 1 its oxidation number: +1 for each bond to oxygen (O pulls the electrons), −1 for each bond to hydrogen, 0 for bonds to carbon. Use the switch to follow ethanol to ethanal to ethanoic acid.

The number goes <b>−1, +1, +3</b>. A rise in oxidation number is oxidation. Chemists write the oxidising agent as [O], meaning "oxygen from the oxidising agent".

**Callout (warn):** Oxidation doesn't always mean adding oxygen. Ethanol to ethanal adds no oxygen: it loses two H atoms. The oxidation number shows it is still oxidation.

**Changes:** `− the alcohol and card` · `+ ethanol with carbon 1 ringed` · `+ a switch: three stages` · `+ oxidation-number card`

**Metrics:** kind = primary · ox = −1 (live: ethanal +1, acid +3) · prod = — (live: ethanal, ethanoic acid)

**Interaction:** `toggle` "Molecule": Ethanol (start) / Ethanal / Ethanoic acid.

### Step 4 · Three alcohols, one test · predict

**Title:** What does dichromate do to a tertiary alcohol?

**Scene:** The molecule and card go. Three tubes of orange acidified dichromate (bases (200, 320), (400, 320), (600, 320)), warmed; labels (y 350): "propan-1-ol", "propan-2-ol", "2-methylpropan-2-ol"; under them (y 380, muted): "primary", "secondary", "tertiary". After the reveal: the first two turn green and the third stays orange; results (y 410): "green: oxidised", "green: oxidised", "orange: no reaction" (tones `result`, `result`, `error`).

**Body:**

Warm each alcohol with orange acidified dichromate. The primary and secondary alcohols turn it green. What happens with the tertiary alcohol, 2-methylpropan-2-ol?

After the reveal:

<b>It stays orange.</b> The tertiary alcohol is not oxidised at all. The next step shows why: it is that missing hydrogen on the C–OH carbon.

**Callout (insight):** This makes a quick test: orange to green means a primary or secondary alcohol (or an aldehyde); staying orange points to a tertiary alcohol.

**Changes:** `− the molecule and card` · `+ three tubes of dichromate with three alcohols` · `~ (after you answer) two turn green`

**Metrics:** kind = tertiary · ox = ? · prod = ? (after the answer: prod = none)

**Interaction:** `predict`: "Warmed with acidified dichromate, 2-methylpropan-2-ol…" Choices: (a) "stays orange: it is not oxidised" ✔ (b) "turns green and gives a ketone, like propan-2-ol" (c) "turns green fastest: it has the most carbon atoms". Hint for (b): "To make C=O, the C–OH carbon must lose an H atom. How many does a tertiary alcohol have there?" Hint for (c): "More carbons don't help. Look at the C–OH carbon: what does oxidation need to take from it?"

### Step 5 · The missing hydrogen · derive

**Title:** No H on the carbon, no C=O

**Scene:** The tubes go. Top: propan-2-ol (displayed, letters, at (190, 150)) with the O–H hydrogen and the H on the C–OH carbon ringed `error`; an arrow (`segment`, x 330 → 420, y 150) labelled "[O]"; then propanone "$\ce{CH3COCH3}$ + $\ce{H2O}$" (x 590, y 150). Bottom: `table` (x 80, y 260) "Alcohol | H on C–OH carbon | Oxidised to": "primary | 2 | aldehyde, then acid"; "secondary | 1 | ketone"; "tertiary | 0 | nothing".

**Body:**

To make a C=O double bond, the oxidising agent removes <b>two H atoms</b>: the one on the oxygen and one from the C–OH carbon. Propan-2-ol loses those two and becomes propanone, a ketone.

A primary alcohol has two H atoms on that carbon, so it can be oxidised twice: to an aldehyde, then to a carboxylic acid. A secondary one has one: it stops at a ketone. A tertiary one has <b>none</b>, so there is nothing to remove.

**Callout (warn):** "Not oxidised" here means not by dichromate. Tertiary alcohols burn perfectly well in air. Burning breaks C–C bonds, which mild oxidising agents can't do.

**Changes:** `− the tubes` · `+ propan-2-ol losing two H atoms` · `+ table of the three kinds`

**Metrics:** kind = all three · ox = secondary C: 0 → +2 · prod = ketone

### Step 6 · Distil or reflux · technique

**Title:** Stop at the aldehyde, or go on to the acid?

**Scene:** The table goes. Left: a round flask (`glass` round, base (180, 360), 110 × 150) of orange liquid on a Bunsen burner (`burner`, small flame, base (180, 430)). Toggle: Distil: a condenser (two parallel `segment`s and a `rect` water jacket) sloping down to the right from the flask neck to a receiving tube (`glass` tube at (430, 400)); label "ethanal boils off at 20 °C" (y 120). Reflux: the condenser stands upright on the flask; label "vapour drips back" (y 120). Right: `panel` (x 520, y 150, w 250). Distil: "ethanal: 20 °C", "ethanol: 78 °C", "remove it at once", "product: ethanal". Reflux: "excess dichromate", "heat for a long time", "vapour condenses back", "product: ethanoic acid".

**Body:**

Ethanal boils at only 20 °C, far below ethanol (78 °C). If you <b>distil</b> it off as soon as it forms, it escapes before it can be oxidised again: you collect the aldehyde.

To get the acid, heat with excess dichromate under <b>reflux</b>: an upright condenser turns every vapour back into liquid and returns it to the flask, so the ethanal stays and is oxidised to ethanoic acid.

**Callout (tip):** Ethanoic acid boils at 118 °C, so after refluxing you can distil it out at the end.

**Changes:** `− the reaction and table` · `+ a flask on a burner` · `+ a switch: distil or reflux` · `+ conditions card`

**Metrics:** kind = primary · ox = +1 (live: reflux +3) · prod = ethanal (live: reflux ethanoic acid)

**Interaction:** `toggle` "Set-up": Distil (start) / Reflux. The condenser and card change.

### Step 7 · Inside the breathalyser · insight

**Title:** Orange chromium(VI) becomes green chromium(III)

**Scene:** The apparatus goes. Top: two small tubes, orange (base (120, 190)) "$\ce{Cr2O7^2-}$: Cr +6" and green (base (680, 190)) "$\ce{Cr^3+}$: Cr +3", with an arrow between (x 180 → 620, y 120) labelled "gains electrons from ethanol" (y 98). Below: `panel` (x 40, y 230, w 720) "Electrons in, electrons out": "$\ce{Cr2O7^2- + 14H+ + 6e- -> 2Cr^3+ + 7H2O}$", "$\ce{C2H5OH + H2O -> CH3COOH + 4H+ + 4e-}$", "× 2 and × 3: 12 electrons each", "$\ce{2Cr2O7^2- + 3C2H5OH + 16H+ -> 4Cr^3+ + 3CH3COOH + 11H2O}$" (highlighted).

**Body:**

In dichromate, chromium has oxidation number +6, and the ion is orange. It takes electrons from the ethanol and becomes $\ce{Cr^3+}$, chromium +3, which is green. Each chromium gains 3 electrons.

Ethanol's carbon 1 goes from −1 to +3, losing 4 electrons. Multiply so both half-equations move 12 electrons, add them, and you get the balanced equation for the breathalyser.

**Callout (insight):** Wine left open turns to vinegar for the same reason: bacteria use oxygen from the air to oxidise ethanol to ethanoic acid.

**Changes:** `− the apparatus` · `+ orange and green chromium` · `+ half-equations card`

**Metrics:** kind = primary · ox = −1 → +3 · prod = ethanoic acid

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The tubes and panel go. Left: the orange and green tubes from step 1, small. Right: `panel` "Alcohols" (x 330, y 60, w 440): "Primary, secondary, tertiary: count C on C–OH", "Oxidation number of C: −1 → +1 → +3", "Primary → aldehyde (distil) → acid (reflux)", "Secondary → ketone", "Tertiary: no H on C–OH carbon, no reaction", "Dichromate: orange Cr(VI) → green Cr(III)".

**Body:**

<ul class="takeaways"><li>Classify an alcohol by the carbons on its C–OH carbon: one <b>primary</b>, two <b>secondary</b>, three <b>tertiary</b>.</li><li>Losing H atoms is oxidation: carbon 1 goes −1 (ethanol) → +1 (ethanal) → +3 (ethanoic acid).</li><li>Primary alcohols give aldehydes (distil off at once) or carboxylic acids (reflux with excess oxidant).</li><li>Secondary alcohols give ketones. Tertiary alcohols have no H on the C–OH carbon and are not oxidised.</li><li>Acidified dichromate turns from orange ($\ce{Cr2O7^2-}$, +6) to green ($\ce{Cr^3+}$, +3).</li></ul>

**Callout (next):** Next, in organic reactions: aldehydes and ketones, the C=O compounds you have just made.

**Changes:** `− the half-equations` · `+ the two tubes, small` · `+ recap card`

**Metrics:** kind = 1°, 2°, 3° · ox = rises on oxidation · prod = aldehyde, ketone or acid

## Recap

- Primary / secondary / tertiary = 1 / 2 / 3 carbons on the C–OH carbon (2 / 1 / 0 hydrogens on it).
- Oxidation (by acidified $\ce{K2Cr2O7}$): primary → aldehyde → carboxylic acid; secondary → ketone; tertiary → no reaction.
- Distil to stop at the aldehyde; reflux with excess oxidant for the acid.
- Oxidation numbers of the carbon rise by 2 at each stage (−1, +1, +3 for the ethanol series).
- $\ce{Cr2O7^2-}$ (orange, +6) is reduced to $\ce{Cr^3+}$ (green, +3).

## Practice

1. Is butan-2-ol, $\ce{CH3CH(OH)CH2CH3}$, primary, secondary or tertiary? — **Answer:** secondary — _Why:_ its C–OH carbon is bonded to two carbons ($\ce{CH3}$ and $\ce{CH2CH3}$).
2. What forms when butan-2-ol is warmed with acidified dichromate? — **Answer:** butanone, $\ce{CH3COCH2CH3}$ — _Why:_ a secondary alcohol is oxidised to a ketone; the O–H and C–H hydrogens are removed.
3. What is the oxidation number of the carbon in methanol, $\ce{CH3OH}$? — **Answer:** −2 — _Why:_ one bond to O (+1) and three bonds to H (−3): +1 − 3 = −2.
4. Propan-1-ol is heated under reflux with excess acidified dichromate. Name the product. — **Answer:** propanoic acid, $\ce{CH3CH2COOH}$ — _Why:_ reflux keeps the aldehyde in the flask, so it is oxidised on to the acid.
5. How would you collect propanal (boils at 48 °C) from propan-1-ol (97 °C) instead? — **Answer:** distil it off as it forms, using limited dichromate — _Why:_ propanal boils far lower, so it escapes before it can be oxidised further.

## Visuals needed

- `glass` tube (orange and green liquids), `glass` round flask, `burner` (Bunsen, small flame).
- `molecule` (letters, every atom): propan-1-ol, propan-2-ol, 2-methylpropan-2-ol, ethanol, ethanal, ethanoic acid, with `atomTones` rings on the C–OH carbon and its H atoms.
- Condenser (new, from math-2d): two parallel `segment`s inside a long `rect` water jacket, turned (`turn`, `origin`) between sloping (distil) and upright (reflux).
- `table`, `panel`, `segment`, `text`.

## Next up

`aldehydes-and-ketones` (Organic Reactions & Synthesis): the C=O compounds made here by oxidation, and how to tell them apart.
