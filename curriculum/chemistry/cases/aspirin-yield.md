---
id: aspirin-yield
module: cases
category: industry
uses: [percentage-yield, esters]
title: 'Making aspirin: how much do you really get?'
summary: A student turns 2.0 g of salicylic acid into aspirin and collects 1.9 g of crystals. Work out the most they could have made, their percentage yield, and where the rest went.
level: advanced
minutes: 7
requires: []
---

# Making aspirin: how much do you really get?

## Why this matters

Aspirin is one of the most used medicines in the world, and making it is a classic school experiment. Chemists, in a school lab or a factory, always ask the same two questions: how much could I have made, and how much did I really get?

## Metrics (HUD)

| key    | label             | meaning                                           |
| ------ | ----------------- | ------------------------------------------------- |
| theo   | Theoretical yield | the most aspirin 2.0 g of salicylic acid can make |
| actual | Actual yield      | the dry crystals weighed                          |
| yield  | Percentage yield  | actual ÷ theoretical × 100 %                      |

## Storyboard

Model for the whole case: salicylic acid $\ce{C7H6O3}$ (138 g/mol) reacts one to one with ethanoic anhydride $\ce{(CH3CO)2O}$ (102 g/mol), used in excess, to give aspirin $\ce{C9H8O4}$ (180 g/mol) and ethanoic acid $\ce{CH3COOH}$ (60 g/mol). Kit masses C 12.0, H 1.0, O 16.0. The flask is a chem-2d `glass`; the scale is built from `rect`s as in the reacting-masses lesson; the method cards are `card`s joined by arrow `segment`s.

### Step 1 · A lab batch · problem

**Title:** Is 1.9 g of aspirin a good result?

**Scene:** Left: a conical flask (`glass`) with white crystals, “crystals form as it cools”. Middle: a scale reading “1.9 g” with a heap of crystals, “dry aspirin crystals”. Right: “2.0 g salicylic acid in”, an arrow, “1.9 g aspirin out”, “percentage yield = ? %” (tone `unknown`).

**Body:**

Aspirin is made from <b>salicylic acid</b>, a cousin of a chemical first found in willow bark. A student warms 2.0 g of salicylic acid with ethanoic anhydride, cools the mixture, and filters off white crystals.

Once dry, the crystals weigh <b>1.9 g</b>. Is that good? To judge, you need the most aspirin 2.0 g could ever make.

**Callout (tip):** Ethanoic anhydride and the acid catalyst are corrosive, so this is done with goggles and gloves, small amounts, and in a fume cupboard.

**Changes:** `+ flask of crystals` · `+ scale reading 1.9 g` · `+ the question`

**Metrics:** theo = ? · actual = 1.9 g · yield = ?

### Step 2 · An ester link · insight

**Title:** Aspirin is an ester

**Scene:** − the flask and scale. Top: “$\ce{C7H6O3 + (CH3CO)2O -> C9H8O4 + CH3COOH}$”. `table` with the four substances: name; formula; $M$ (g/mol) 138, 102, 180, 60. Below: “the –OH on the ring becomes an ester link”, “C 11 = 11 · H 12 = 12 · O 6 = 6: balanced” (tone `result`), “warm, with a few drops of acid catalyst” (tone `muted`).

**Body:**

Salicylic acid has an –OH group on its ring, like an alcohol. In aspirin, that –OH has become an <b>ester</b> link, joined to an ethanoyl group from the anhydride. One molecule of each reactant makes one aspirin and one ethanoic acid.

The esters lesson used acid + alcohol, which stops at an equilibrium. Ethanoic anhydride reacts <b>all the way</b> and makes no water to push the reaction back, so chemists use it instead of ethanoic acid.

**Callout (insight):** Atom economy: $180 \div (180 + 60) \times 100 = 75\,\%$. Even a perfect yield turns a quarter of the product mass into ethanoic acid.

**Changes:** `− the flask and scale` · `+ the balanced equation` · `+ table of formulas and molar masses`

**Metrics:** theo = ? · actual = 1.9 g · yield = ?

### Step 3 · Your guess · predict

**Title:** What is the theoretical yield?

**Scene:** A `card` “2.0 g salicylic acid” → arrow “1 : 1” → `card` “? g aspirin” (tone `unknown`). Below: “salicylic acid: 138 g/mol”, “aspirin: 180 g/mol”.

**Body:**

The ethanoic anhydride is added in excess, so the 2.0 g of salicylic acid is the <b>limiting reagent</b>: it decides how much aspirin can form.

**Interaction:** `predict`

- Question: "What is the most aspirin 2.0 g of salicylic acid can make?"
- "2.0 g: mass in = mass out" — hint: "Total mass is conserved, but the anhydride adds atoms. Each aspirin molecule (180) is heavier than the salicylic acid (138) it came from."
- "1.9 g: that is what was made" — hint: "1.9 g is the actual yield. The theoretical yield is the most you could make, worked out from the equation."
- "2.61 g" ✓
- "1.53 g: 2.0 × 138 ÷ 180" — hint: "That turns the ratio upside down. One aspirin is heavier than one salicylic acid, so the mass goes up, not down."

**After the reveal:** "<b>2.61 g.</b> Each salicylic acid molecule becomes one heavier aspirin molecule, so 2.0 g grows to $2.0 \times 180 \div 138 = 2.61$ g. The next step does it with moles." The second card shows “2.61 g aspirin” (tone `result`).

**Changes:** `− the equation and table` · `+ salicylic acid card → ? card` · `~ (after you answer) 2.61 g`

**Metrics:** theo = ? (after the reveal: 2.61 g) · actual = 1.9 g · yield = ?

### Step 4 · Work it out · derive

**Title:** Actual over theoretical, times 100

**Scene:** Method `card`s, each with a caption under it: “2.0 g” (salicylic acid) → ÷ 138 → “0.0145 mol” (salicylic acid) → × 1 (1 : 1) → “0.0145 mol” (aspirin) → × 180 → “2.61 g” (aspirin). Below: “theoretical yield: 2.61 g”, “$1.9 \div 2.61 \times 100 = 73\,\%$” (tone `result`), “salicylic acid is the limiting reagent”.

**Body:**

Moles of salicylic acid: $2.0 \div 138 = 0.0145$ mol. The equation is 1 : 1, so at most 0.0145 mol of aspirin forms: $0.0145 \times 180 = 2.61$ g. That is the <b>theoretical yield</b>.

Percentage yield = actual yield ÷ theoretical yield × 100 % = $1.9 \div 2.61 \times 100 = $ <b>73 %</b>. About a quarter of the aspirin that could have formed never reached the scale.

**Changes:** `− the guess` · `+ method cards` · `+ percentage yield 73 %`

**Metrics:** theo = 2.61 g · actual = 1.9 g · yield = 73 %

### Step 5 · Weigh it again · explore

**Title:** Drag the mass collected

**Scene:** Top: “collected: 1.9 g”. A dashed outline bar “theoretical yield: 2.61 g” (200 scene units per gram) and a filled bar for the mass collected. “$1.9 \div 2.61 \times 100 = 73\,\%$” and a verdict: “a reasonable school-lab yield” (tone `result`), or “over 100 %: the crystals must still be wet or impure” (tone `error`).

**Body:**

Drag the mass of crystals the student weighs. The theoretical yield stays at 2.61 g, because it depends only on the 2.0 g of salicylic acid.

Watch what happens above 2.61 g. A yield over 100 % is impossible for pure, dry aspirin, so it is a warning sign, not a triumph.

**Interaction:** `slider` mass collected, 1.3 to 2.9 g, step 0.1, start 1.9. Bar, working, verdict and metrics update.

| g   | 1.3 | 1.5 | 1.9 | 2.2 | 2.6 | 2.7 | 2.9 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| %   | 50  | 58  | 73  | 84  | 100 | 104 | 111 |

Verdicts: below 60 % “a lot was lost: left in the flask or the filtrate”; 60–89 % “a reasonable school-lab yield”; 90–99 % (and the 99.7 % at 2.6 g, shown as 100 %) “very high: check the crystals are fully dry”; above 100 % “over 100 %: the crystals must still be wet or impure”.

**Changes:** `− the method cards` · `+ mass slider` · `+ yield bar and verdict`

**Metrics:** theo = 2.61 g · actual = live · yield = live

### Step 6 · Where it went · insight

**Title:** Lost on the way, and checked for purity

**Scene:** Left: `panel` “Where the missing 0.71 g went”: “some stays dissolved in the washing water”, “some sticks to the flask and filter paper”, “purifying it by recrystallising loses more”, “a little salicylic acid may not react”. Right: “iron(III) chloride test”, two test tubes (`glass` tube), one purple “purple: impure”, one pale “pale: pure”. Bottom left: “pure aspirin melts sharply at about 136 °C”.

**Body:**

$2.61 - 1.9 = 0.71$ g of aspirin went missing. Most of it was not destroyed: it stayed dissolved in the cold water used to wash the crystals, stuck to the glass and filter paper, or was lost when the crystals were purified.

Purity is checked too. Pure aspirin melts sharply at about 136 °C. Iron(III) chloride turns purple with leftover salicylic acid, but not with pure aspirin.

**Callout (warn):** A yield over 100 % is not a great result. It means water or impurities were weighed with the product. Dry the crystals until their mass stops changing before you weigh them.

**Changes:** `− the slider and bars` · `+ where the 0.71 g went` · `+ two purity tests`

**Metrics:** theo = 2.61 g · actual = 1.9 g · yield = 73 %

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** A row of captioned `card`s: “2.0 g” (salicylic acid) → ÷ 138 × 180 → “2.61 g” (aspirin in theory) → weighed → “1.9 g” (aspirin collected) → ÷ 2.61 × 100 → “73 %” (percentage yield). Below: “$\ce{C7H6O3 + (CH3CO)2O -> C9H8O4 + CH3COOH}$” and “aspirin is an ester”.

**Body:**

- Aspirin is an ester, made from salicylic acid and ethanoic anhydride, one to one.
- Theoretical yield comes from the limiting reagent: 2.0 g of salicylic acid can make at most 2.61 g of aspirin.
- Percentage yield = actual ÷ theoretical × 100 %: 1.9 g ÷ 2.61 g = 73 %.
- Product is lost in washing, filtering and purifying; a yield over 100 % means wet or impure crystals.
- Chemistry used: percentage yield; esters.

**Callout (insight):** Factories make thousands of tonnes of aspirin a year. There, a few percent more yield saves a lot of money and waste.

**Changes:** `− the tests` · `+ the whole calculation on cards`

**Metrics:** theo = 2.61 g · actual = 1.9 g · yield = 73 %

## Visuals needed

- Flask and test tubes from chem-2d `glass`; scale and crystal heap from math-2d `rect` and `polygon`; method cards from `card`; yield bars from `rect`.

## Numbers (checked with python3)

- $M$: $\ce{C7H6O3}$ = 84 + 6 + 48 = 138; $\ce{C9H8O4}$ = 108 + 8 + 64 = 180; $\ce{(CH3CO)2O}$ = $\ce{C4H6O3}$ = 102; $\ce{CH3COOH}$ = 60.
- Balance: C 7 + 4 = 11 = 9 + 2; H 6 + 6 = 12 = 8 + 4; O 3 + 3 = 6 = 4 + 2.
- $2.0 / 138 = 0.01449$ mol; × 180 = 2.609 g. $1.9 / 2.609 = 72.8\,\%$ ≈ 73 %. $2.0 \times 138 / 180 = 1.53$ (the upside-down wrong answer).
- Atom economy $180 / 240 = 75\,\%$. Missing mass $2.61 - 1.9 = 0.71$ g.
- Slider: $m / 2.609$: 1.3 → 49.8 %, 1.5 → 57.5 %, 2.2 → 84.3 %, 2.6 → 99.7 %, 2.7 → 103.5 %, 2.9 → 111.2 %.
