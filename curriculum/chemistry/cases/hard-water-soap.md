---
id: hard-water-soap
module: cases
category: home
uses: [fats-and-soaps, tests-for-ions]
title: Why soap won’t lather in hard water
summary: In borewell water, soap turns into grey scum before it makes any foam. Find the calcium ions to blame, and work out how many grams of soap each litre wastes.
level: advanced
minutes: 7
requires: []
---

# Why soap won’t lather in hard water

## Why this matters

In many towns the water is hard: soap makes scum, not lather, and the bar wears away fast. Calcium ions in the water grab soap ions two at a time, and a little arithmetic shows how much soap goes down the drain as scum.

## Metrics (HUD)

| key   | label          | meaning                                    |
| ----- | -------------- | ------------------------------------------ |
| hard  | Hardness       | the water's hardness, mg/L as CaCO₃        |
| ca    | Ca²⁺ per litre | calcium ions in each litre                 |
| ratio | Soap : Ca²⁺    | soap ions used up by each calcium ion      |
| soap  | Soap wasted    | grams of soap turned to scum in each litre |

## Storyboard

Model for the whole case: hardness 300 mg/L "as $\ce{CaCO3}$" (a typical value for a hard borewell), counted as all calcium. Soap is sodium stearate, $\ce{C17H35COONa}$, 306 g/mol, the value used in the fats-and-soaps lesson (C 12.0, H 1.0, O 16.0, Na 23.0); $\ce{CaCO3}$ 100.1 g/mol (Ca 40.1). Soap ions are drawn as in fats-and-soaps: a blue “−” `counter` head and a `segment` tail.

### Step 1 · Scum, not lather · problem

**Title:** How much soap does hard water waste?

**Scene:** Left: a wide `glass` beaker of pale-blue borewell water (base 190, 370; 200 × 220; 70 % full), label “borewell water + soap”, a grey scum `rect` on the surface and “grey scum, no lather” above it. Right: `panel` “Water test report”: “Total hardness: 300 mg/L”, “(measured as $\ce{CaCO3}$)”, “Soap added: scum, no foam”, “Soap wasted per litre: ?” (highlighted). Top: “How much soap turns to scum in each litre?” (tone `unknown`).

**Body:**

In many towns the water comes from a borewell. Rub soap in a bucket of it and you get a grey, sticky <b>scum</b> instead of lather. You keep adding soap until, at last, some foam appears.

A water test says the hardness is <b>300 mg/L</b> (a typical borewell value). How many grams of soap turn into scum in each litre before any lather forms?

**Callout (concept):** Lather is the foam of tiny bubbles that soap makes. It appears only when there is free soap left in the water.

**Changes:** `+ borewell water with scum` · `+ water test report` · `+ the question`

**Metrics:** hard = 300 mg/L · ca = ? · ratio = ? · soap = ?

### Step 2 · Find the culprit · insight

**Title:** Kettle fur gives the water away

**Scene:** − the beaker and report. Left: a Bunsen `burner` with an orange-red teardrop flame (`polygon`, tone `accent`) and a wire loop, “orange-red flame”. Middle: a test `tube` of acid with kettle fur and 8 bubbles, label “fur + acid”, “fizz: $\ce{CO2}$” above. Right: `panel` “Tests on kettle fur”: “flame: orange-red”, “→ calcium ions, $\ce{Ca^2+}$” (highlighted), “fizzes with acid → carbonate”, “so kettle fur is $\ce{CaCO3}$”; below it “The $\ce{Ca^2+}$ came from the water”.

**Body:**

Kettles in hard-water towns grow a white crust inside, called fur or scale. It comes out of the water. Test a few crumbs as in the lesson on testing for ions (goggles on, dilute acid, a few drops).

The flame turns <b>orange-red</b>: calcium ions, $\ce{Ca^2+}$. The crumbs fizz with acid, and the gas turns limewater milky: carbonate. So the fur is calcium carbonate, and the water carries dissolved <b>calcium ions</b>.

**Callout (concept):** Hard water is water with dissolved $\ce{Ca^2+}$ (and often $\ce{Mg^2+}$) ions, picked up from rocks such as limestone. “300 mg/L as $\ce{CaCO3}$” means those ions in one litre would make 300 mg of calcium carbonate.

**Changes:** `− bucket and report` · `+ flame test: orange-red` · `+ acid test: fizz` · `+ results card`

**Metrics:** hard = 300 mg/L · ca = present · ratio = ? · soap = ?

### Step 3 · Your guess · predict

**Title:** What does calcium do to soap?

**Scene:** − the tests. Two stearate ions facing each other at y 200 (heads at x 290 and 510, tails pointing outwards), “stearate ion (soap)”. Above, a calcium ion (`counter` “2+”, tone `accent`) at (400, 120), “$\ce{Ca^2+}$ from the hard water”. Below, two sodium ions (teal “+”), “$\ce{Na+}$ from the soap”. A big “?” between the heads.

**Body:**

Soap is sodium stearate: a sodium ion, $\ce{Na+}$, and a long stearate ion with a $\ce{-COO-}$ head. In hard water, the stearate ions meet calcium ions.

**Interaction:** `predict`

- Question: "Why does soap make scum instead of lather in hard water?"
- "Hard water is dirty, and the scum is the dirt" — hint: "Hard water can be perfectly clean. Filter it and the scum still forms, because the cause is dissolved ions, which pass through filters."
- "Calcium ions join soap ions into a solid that does not dissolve" ✓
- "Calcium breaks the soap molecules into pieces" — hint: "The stearate ion stays whole. It only swaps its partner, from Na⁺ to Ca²⁺."
- "Soap cannot dissolve because hard water is thicker" — hint: "Hard water flows like any water. A few hundred milligrams of ions per litre don’t make it thicker."

**After the reveal:** "<b>Calcium ions grab soap ions.</b> Each $\ce{Ca^2+}$ pulls two stearate ions together into calcium stearate, a solid that does not dissolve: the scum. That soap can no longer clean." The calcium ion slides down between the two heads (heads at 362 and 438); “calcium stearate: a solid that does not dissolve” (tone `result`); the sodium ions drift apart, “$\ce{Na+}$ ions stay dissolved”.

**Changes:** `− the tests` · `+ two soap ions and a calcium ion` · `~ (after you answer) they clump into scum`

**Metrics:** hard = 300 mg/L · ca = present · ratio = ? · soap = ?

### Step 4 · Two for one · insight

**Title:** Each calcium ion takes two soap ions

**Scene:** The clumped ions stay. Below: “$\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca(s)}$”, “charge: $2 \times (-1) + 2 = 0$, a neutral solid”, “mass: $2 \times 306 + 40.1 = 606.1 + 2 \times 23.0 = 652.1$”.

**Body:**

A calcium ion has a 2+ charge; a stearate ion has only 1−. So it takes <b>two</b> stearate ions to cancel one calcium ion and make a neutral solid. The sodium ions are spectator ions: they stay dissolved.

Check the masses, with 306 g/mol for soap as in the fats lesson: $2 \times 306 + 40.1 = 652.1$, and $606.1 + 2 \times 23.0 = 652.1$. Nothing is lost; the soap only changes partner.

**Callout (warn):** The ratio is 2 soap ions to 1 calcium ion, not 1 : 1. Forget the 2 and you will work out only half of the soap that is wasted.

**Changes:** `+ the ionic equation` · `+ charge and mass check`

**Metrics:** hard = 300 mg/L · ca = present · ratio = 2 : 1 · soap = ?

### Step 5 · Count the soap · derive

**Title:** 300 mg/L wastes about 1.8 g of soap per litre

**Scene:** − the ions. `panel` “One litre of water at 300 mg/L”: “$\ce{CaCO3}$: $40.1 + 12.0 + 3 \times 16.0 = 100.1$ g/mol”, “$\ce{Ca^2+}$: $300 \div 100.1 = 3.0$ mmol in each litre”, “soap ions: $2 \times 3.0 = 6.0$ mmol”, “sodium stearate: $6.0 \times 306 = 1836$ mg ≈ 1.8 g” (highlighted), “scum made: $3.0 \times 606 = 1818$ mg ≈ 1.8 g”. Below: “About 1.8 g of soap wasted in every litre, before any lather” (tone `result`), “A 15-litre bucket: about 28 g of soap”, “1 mmol = one thousandth of a mole” (muted).

**Body:**

Go through moles, as in the soap-making sum. Calcium carbonate is $40.1 + 12.0 + 3 \times 16.0 = 100.1$ g/mol, so 300 mg is $300 \div 100.1 = 3.0$ <b>millimoles</b> (mmol, thousandths of a mole) of $\ce{Ca^2+}$ in each litre.

Each calcium ion takes two soap ions: $2 \times 3.0 = 6.0$ mmol of sodium stearate. At 306 g/mol that is $6.0 \times 306 = 1836$ mg: <b>about 1.8 g of soap</b> turned into scum in every litre, before any lather.

**Callout (tip):** A 15-litre bucket of this water wastes about 28 g of soap. Real soap bars also hold water, other fats and perfume, so even more of the bar goes.

**Changes:** `− the ions` · `+ the working` · `+ soap wasted per litre and per bucket`

**Metrics:** hard = 300 mg/L · ca = 3.0 mmol/L · ratio = 2 : 1 · soap = ≈ 1.8 g/L

### Step 6 · Harder or softer · explore

**Title:** Drag the hardness

**Scene:** Left: the beaker, label “1 litre + soap”, with a scum layer whose thickness grows with hardness (hardness ÷ 25 scene units) and the class above it (“soft”, “moderately hard”, “hard”, “very hard”). Right: `panel` “Per litre of water”: “Hardness: 300 mg/L”, “$\ce{Ca^2+}$: 3.0 mmol”, “Soap wasted: 1.83 g” (highlighted), “15-litre bucket: 28 g”. Below: “soap wasted per litre” and a bar (120 scene units per gram) with “0 g” and a dashed “3 g” mark.

**Body:**

Drag the hardness from 0 (rainwater) to 500 mg/L. Every 100 mg/L adds 1.0 mmol of $\ce{Ca^2+}$ per litre, and that eats about <b>0.6 g more soap</b>.

Water above about 180 mg/L is called <b>very hard</b>. India’s drinking-water standard (BIS) accepts up to 200 mg/L, and many borewells are well above that.

**Interaction:** `slider` hardness, 0 to 500 mg/L, step 50, start 300. Scum, class, panel, bar and metrics update.

| hardness (mg/L) | 0    | 100  | 200       | 300       | 400       | 500       |
| --------------- | ---- | ---- | --------- | --------- | --------- | --------- |
| Ca²⁺ (mmol/L)   | 0.0  | 1.0  | 2.0       | 3.0       | 4.0       | 5.0       |
| soap (g/L)      | 0.00 | 0.61 | 1.22      | 1.83      | 2.45      | 3.06      |
| 15 L bucket (g) | 0    | 9    | 18        | 28        | 37        | 46        |
| class           | soft | mod. | very hard | very hard | very hard | very hard |

(Classes: soft 0–60, moderately hard 61–120, hard 121–180, very hard above 180 mg/L; 150 is “hard”, 50 is “soft”. The bucket is 15 × the exact per-litre value: 15 × 1.834 = 27.5, shown as 28 g.)

**Changes:** `− the working` · `+ hardness slider` · `~ scum, numbers and bar follow`

**Metrics:** hard = live · ca = live · ratio = 2 : 1 · soap = live

### Step 7 · Beat the scum · insight

**Title:** Three ways to stop the waste

**Scene:** − slider and bar. `table` “Fix | What happens to the $\ce{Ca^2+}$”: detergent | its calcium salt dissolves: no scum; washing soda | $\ce{Ca^2+ + CO3^2- -> CaCO3(s)}$ (highlighted); boiling | $\ce{Ca(HCO3)2 -> CaCO3 + H2O + CO2}$. Below: “0.32 g of washing soda saves 1.8 g of soap per litre” (tone `result`) and “$\ce{Na2CO3}$: 3.0 mmol × 106 g/mol = 318 mg”.

**Body:**

<b>Detergents</b> have a $\ce{-SO3-}$ head, and their calcium salts dissolve, so they lather even in hard water. <b>Washing soda</b>, $\ce{Na2CO3}$, takes the calcium out first as solid calcium carbonate.

Washing soda is 106 g/mol, so 3.0 mmol of it, <b>0.32 g</b>, removes the $\ce{Ca^2+}$ from a litre of our water and saves 1.8 g of soap. Boiling removes some hardness too: that is where kettle fur comes from.

**Callout (tip):** Boiling works only on hardness from calcium hydrogencarbonate (temporary hardness). Hardness from calcium sulfate (permanent hardness) stays when you boil, but washing soda removes both.

**Changes:** `− slider and bar` · `+ table of three fixes` · `+ washing soda’s sum`

**Metrics:** hard = 300 mg/L · ca = 3.0 mmol/L · ratio = 2 : 1 · soap = ≈ 1.8 g/L

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** “$\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca(s)}$”; “300 mg/L as $\ce{CaCO3}$ → 3.0 mmol of $\ce{Ca^2+}$ per litre”; “× 2 soap ions each → 6.0 mmol of soap”; “× 306 g/mol → about 1.8 g of soap wasted per litre” (tone `result`); “Detergent or washing soda stops the waste”.

**Body:**

- Hard water carries dissolved $\ce{Ca^2+}$ ions: kettle fur gives an orange-red flame and fizzes with acid.
- Calcium ions join soap ions into insoluble calcium stearate, the scum: $\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca(s)}$.
- Two soap ions per calcium ion: 300 mg/L as $\ce{CaCO3}$ is 3.0 mmol of $\ce{Ca^2+}$, which wastes 6.0 mmol of soap, about <b>1.8 g per litre</b>.
- Detergents and washing soda stop the waste.
- Chemistry used: fats, soaps and detergents; testing for gases and ions.

**Callout (insight):** Scum is soap that has already been used up: by calcium instead of by dirt.

**Changes:** `− the table` · `+ the scum equation and the sum`

**Metrics:** hard = 300 mg/L · ca = 3.0 mmol/L · ratio = 2 : 1 · soap = ≈ 1.8 g/L

## Visuals needed

- Soap ions from math-2d `counter` + `segment` (as in fats-and-soaps); flame test rig from `burner`, `polygon`, `segment`, `circle` (as in tests-for-ions); scum and bar from `rect`; kit `glass` beaker and tube; `panel` and `table`.

## Numbers (checked with python3)

- $\ce{CaCO3}$ = 40.1 + 12.0 + 48.0 = 100.1; 300 ÷ 100.1 = 2.997 ≈ 3.0 mmol per litre.
- Sodium stearate $\ce{C18H35O2Na}$ = 216 + 35 + 32 + 23 = 306; 6.0 mmol × 306 = 1836 mg ≈ 1.8 g (exact 2.997 mmol gives 1834 mg). 15 L: 27.5 g ≈ 28 g.
- Calcium stearate $\ce{(C17H35COO)2Ca}$ = 2 × 283 + 40.1 = 606.1; 3.0 × 606.1 = 1818 mg ≈ 1.8 g.
- Mass check: 2 × 306 + 40.1 = 652.1 = 606.1 + 2 × 23.0. Charge check: 2 × (−1) + 2 = 0.
- Washing soda $\ce{Na2CO3}$ = 46 + 12 + 48 = 106; 3.0 mmol = 318 mg ≈ 0.32 g.
- Every 100 mg/L: 0.999 mmol Ca²⁺ → 2 × 0.999 × 0.306 = 0.611 g soap.
- Equations balance: $\ce{2C17H35COO- + Ca^2+ -> (C17H35COO)2Ca}$ (C 36, H 70, O 4, Ca 1; charge 0); $\ce{Ca^2+ + CO3^2- -> CaCO3}$ (charge 0); $\ce{Ca(HCO3)2 -> CaCO3 + H2O + CO2}$ (Ca 1, H 2, C 2, O 6).
- README anchor uses 306.5 g/mol (exact atomic masses) for the same 1.8 g.
