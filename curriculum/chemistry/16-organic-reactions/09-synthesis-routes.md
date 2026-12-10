---
id: synthesis-routes
module: 16-organic-reactions
title: Planning a synthesis
summary: Curd is sour because of lactic acid. Can you make it from ethanol, which is one carbon short? Plan the route backwards, then see how yields shrink with every step.
level: advanced
minutes: 10
requires: [electrophilic-substitution, nucleophilic-addition, haloalkanes]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Planning a synthesis

## Why this matters

Medicines, dyes and flavours are rarely made in one reaction. Chemists chain reactions together, each one changing one functional group, until the starting material becomes the target. Planning such a route is like finding your way on a map, and the maths of percentages decides whether a route is worth using.

## Goals

1. Use a map of reactions to see which group each reaction turns into which (ticks at step 2)
2. Spot the reactions that make a new C–C bond and lengthen the chain (ticks at step 3)
3. Plan a route by working backwards from the target (ticks at step 4)
4. Give the reagents and conditions for each step of a route (ticks at step 5)
5. Calculate the overall yield of a route with several steps (ticks at step 6)

## Misconceptions this lesson fixes

- **Any reaction can change the number of carbons** → most reactions only swap a functional group; only a few, like HCN adding to C=O or cyanide replacing a halogen, make a new C–C bond (step 3).
- **If each step works well, the whole route works well** → yields multiply: three steps of 80% give only 51.2% (step 6).
- **Fewer steps always give more product** → four steps of 90% (65.6%) beat two steps of 70% (49.0%) (step 7).

## Metrics (HUD)

| key   | label         | meaning                                                            |
| ----- | ------------- | ------------------------------------------------------------------ |
| C     | Carbons       | carbons in the start and the target                                |
| steps | Steps         | the number of reactions in the route                               |
| yld   | Overall yield | the percentage of the starting material that ends up as the target |

Checks (python3, kit masses C 12.0, H 1.0, O 16.0): lactic acid (2-hydroxypropanoic acid) $\ce{C3H6O3}$ $36.0 + 6.0 + 48.0 = 90.0$; ethanol $\ce{C2H6O}$ 46.0. $\ce{CH3CH2OH + [O] -> CH3CHO + H2O}$: C 2, H 6, O 2 ✔. $\ce{CH3CHO + HCN -> CH3CH(OH)CN}$: $\ce{C3H5NO}$ both sides ✔. $\ce{CH3CH(OH)CN + 2H2O + H+ -> CH3CH(OH)COOH + NH4+}$: C 3, H $5 + 4 + 1 = 10 = 6 + 4$, N 1, O $1 + 2 = 3$, charge +1 ✔. Ethanal boils at 20 °C, ethanol at 78 °C. Overall yield $= (y/100)^n \times 100$: $0.80^1 \ldots 0.80^6$ = 80.0, 64.0, 51.2, 41.0, 32.8, 26.2%; $0.70^2 = 49.0\%$, $0.90^4 = 65.6\%$. Practice 2: $\ce{CH3CH2Br + KCN -> CH3CH2CN + KBr}$ ✔; $\ce{CH3CH2CN + 2H2O + H+ -> CH3CH2COOH + NH4+}$: H $5 + 4 + 1 = 10 = 6 + 4$ ✔. Practice 3: $0.60^3 = 21.6\%$. Practice 5: $9.0 / 90.0 = 0.100$ mol; $0.100 / 0.50 = 0.200$ mol ethanol; $0.200 \times 46.0 = 9.2$ g.

## Storyboard

### Step 1 · Sour curd · problem

**Title:** Can you make curd's acid from ethanol?

**Scene:** Left: `card` "$\ce{CH3CH2OH}$" (x 120, y 200), "ethanol: 2 C" under it. Right: `card` "$\ce{CH3CH(OH)COOH}$" (x 640, y 200), "lactic acid: 3 C" under it. Between them an arrow (`segment`, x 220–530) with three `card`s "?" (tone `unknown`) on it at x 290, 375, 460. Top: `text` "one carbon short, two new groups" (tone `muted`).

**Body:**

Curd tastes sour because bacteria turn the sugar in milk into <b>lactic acid</b>, $\ce{CH3CH(OH)COOH}$. Chemists also make it in factories, for food and for the plastic PLA.

Suppose you start from ethanol, $\ce{CH3CH2OH}$. It has two carbons; lactic acid has three, plus an –OH and a –COOH. No single reaction does all that. <b>Which reactions, in which order, get you there?</b>

**Callout (concept):** A chain of reactions that turns a starting material into a target is a <b>synthesis route</b>. Each step changes one part of the molecule.

**Changes:** `+ ethanol and lactic acid` · `+ three unknown steps`

**Metrics:** C = ? · steps = ? · yld = ?

### Step 2 · The reaction map · explore

**Title:** A map of the reactions you know

**Scene:** The route goes. A map of nine `card`s (tap targets): alkene (110, 60), alcohol (400, 60), aldehyde / ketone (690, 60); haloalkane (110, 165), hydroxynitrile (400, 165), carboxylic acid (690, 165); nitrile (110, 270), benzene (480, 270), $\ce{C6H5-X}$ (690, 270). Arrows (`segment`, tone `muted`): alkene → alcohol, alkene → haloalkane, haloalkane → alcohol, haloalkane → nitrile ("+1 C"), alcohol → aldehyde / ketone, aldehyde / ketone → acid, aldehyde / ketone → hydroxynitrile ("+1 C"), hydroxynitrile → acid, nitrile → acid, benzene → $\ce{C6H5-X}$. Tapping a family turns its outgoing arrows `accent` and fills a `panel` (x 20, y 310, w 760) with its reactions, reagents and conditions.

**Body:**

Every reaction in this module and the organic foundations turns one functional group into another. Put them together and you get a <b>map</b>: the families are places, the reactions are roads.

Tap a family to see where you can go from it, and with which reagents. Notice the two roads marked <b>+1 C</b>: they make a carbon chain longer. (Friedel–Crafts, from benzene, also makes a new C–C bond, onto the ring.)

**Callout (tip):** Learn the map by its roads, not by heart: each road is a mechanism you have met, such as nucleophilic addition or electrophilic substitution.

**Changes:** `− the route` · `+ the reaction map` · `+ a panel for the family you tap`

**Metrics:** C = 2 → 3 · steps = ? · yld = ?

**Interaction:** `tap` "Tap a family" (one at a time): any of the nine cards. Its outgoing arrows light up and the panel lists them: alkene "+ steam, $\ce{H3PO4}$ catalyst, 300 °C → alcohol", "+ HBr, room temperature → haloalkane"; haloalkane "+ NaOH(aq), heat under reflux → alcohol", "+ KCN in ethanol, heat under reflux → nitrile: +1 C"; alcohol "+ $\ce{K2Cr2O7}$ / $\ce{H+}$, distil at once → aldehyde", "secondary alcohol + $\ce{K2Cr2O7}$ / $\ce{H+}$ → ketone"; aldehyde / ketone "aldehyde + $\ce{K2Cr2O7}$ / $\ce{H+}$, heat under reflux → acid", "+ HCN with KCN → hydroxynitrile: +1 C"; hydroxynitrile "+ dilute acid, heat under reflux → hydroxy acid"; nitrile "+ dilute acid, heat under reflux → carboxylic acid"; carboxylic acid "+ alcohol, conc. $\ce{H2SO4}$ → ester", "+ amine → amide"; benzene "+ $\ce{Br2}$, $\ce{FeBr3}$ → bromobenzene", "+ conc. $\ce{HNO3}$, $\ce{H2SO4}$ → nitrobenzene", "+ $\ce{CH3COCl}$, $\ce{AlCl3}$ → a ketone: new C–C"; $\ce{C6H5-X}$ "made by electrophilic substitution; the ring stays whole".

### Step 3 · Where's the carbon? · predict

**Title:** Which step adds the third carbon?

**Scene:** The map goes. Top: ethanol `card` (x 150, y 110) "2 C" → arrow → lactic acid `card` (x 620, y 110) "3 C". Below, three `card`s for the choices (x 160, 400, 640, y 250): "oxidise with $\ce{K2Cr2O7}$", "add HCN to C=O", "NaOH on a haloalkane". After the reveal the middle card turns `result` and `text` "new C–C bond: C=O carbon + C of CN" appears (y 340).

**Body:**

Ethanol has two carbons and lactic acid has three, so one step must make a new carbon–carbon bond. Which of these reactions does that?

After the reveal:

<b>Adding HCN to C=O.</b> The cyanide ion's carbon bonds to the δ+ carbon of the C=O, as in the nucleophilic addition lesson. The new C–C bond makes the chain one carbon longer, and the C≡N can later become –COOH.

**Callout (warn):** Most reactions swap a group without touching the carbon chain. Oxidation turns –OH into C=O; NaOH swaps –Br for –OH. Only reactions that bring in a new carbon, like cyanide, make the chain longer.

**Changes:** `− the map` · `+ start and target with their carbons` · `+ three possible steps` · `~ (after you answer) the step that adds a carbon`

**Metrics:** C = 2 → 3 · steps = ? · yld = ?

**Interaction:** `predict`: "Which reaction makes the chain one carbon longer?" Choices: (a) "oxidising with $\ce{K2Cr2O7}$" (b) "adding HCN to a C=O" ✔ (c) "NaOH on a haloalkane". Hint for (a): "Oxidation changes –OH into C=O or –COOH. The carbons stay the same." Hint for (c): "This swaps –Br for –OH. Count the carbons: nothing new joins the chain."

### Step 4 · Work backwards · derive

**Title:** Plan from the target back to the start

**Scene:** The choices go. A row of four `card`s, right to left: lactic acid $\ce{CH3CH(OH)COOH}$ (x 680, y 160), 2-hydroxypropanenitrile $\ce{CH3CH(OH)CN}$ (x 440), ethanal $\ce{CH3CHO}$ (x 255), ethanol $\ce{CH3CH2OH}$ (x 90), each with its name under it (y 210). Dashed arrows (`segment`) point from each card to the one on its left, with the question each step answers above them (y 120): "–COOH from –CN", "C=O + HCN", "oxidise". Below: `panel` (x 60, y 270, w 680): "the target has –OH and –COOH on next-door carbons", "–COOH can come from –CN, by hydrolysis", "–OH next to –CN: HCN added to a C=O", "ethanal comes from oxidising ethanol" (highlighted).

**Body:**

Start from the <b>target</b> and ask: what could I have made this from? Lactic acid's –COOH can come from a nitrile, –CN, by hydrolysis. An –OH next door to a –CN is exactly what HCN adding to a C=O leaves behind.

So the step before is ethanal plus HCN. And ethanal comes from oxidising ethanol, your starting material. Read backwards, the route is found: <b>three steps</b>.

**Callout (insight):** Working backwards is called retrosynthesis. It works because each target group has only a few reactions that can make it, while going forwards you could set off in many directions.

**Changes:** `− the choices` · `+ the route, built backwards` · `+ the reasoning panel`

**Metrics:** C = 2 → 3 · steps = 3 · yld = ?

### Step 5 · Reagents and conditions · technique

**Title:** The route, forwards

**Scene:** The backward route goes. `panel` (x 40, y 40, w 720, title "The route"): "1. $\ce{CH3CH2OH + [O] -> CH3CHO + H2O}$", "conditions: $\ce{K2Cr2O7}$ + dilute $\ce{H2SO4}$, warm; distil off at once", "2. $\ce{CH3CHO + HCN -> CH3CH(OH)CN}$", "conditions: KCN + dilute acid, in a fume cupboard", "3. $\ce{CH3CH(OH)CN + 2H2O + H+ -> CH3CH(OH)COOH + NH4+}$", "conditions: dilute acid, heat under reflux" (highlighted). Below: `text` "ethanal boils at 20 °C: it leaves before it is oxidised again" (y 335) and "step 2 gives a 50 : 50 mix of mirror forms" (y 375, tone `muted`).

**Body:**

Now write the route forwards, with the <b>reagents</b> (what you add) and <b>conditions</b> (temperature, catalyst, how you heat) for each step.

Step 1 has a trick: ethanal boils at 20 °C and ethanol at 78 °C. Warming the mixture and distilling off the ethanal as soon as it forms stops it being oxidised further to ethanoic acid. Steps 2 and 3 add the carbon and turn the C≡N into –COOH.

**Callout (concept):** Hydrogen cyanide is very poisonous. Real chemists make it in the flask from KCN and acid, in a fume cupboard; here you plan on paper.

**Changes:** `− the backward route` · `+ the forward route with conditions` · `+ two notes`

**Metrics:** C = 2 → 3 · steps = 3 · yld = ?

### Step 6 · Yields multiply · explore

**Title:** Every step loses some

**Scene:** The route goes. Left: a bar `chart` (x 80, y 70, w 420, h 260, max 100, ticks 25, values) with bars "start", "1", "2", … for each step: 100, then 100 × the step yield, and so on. Right: `panel` (x 540, y 110, w 235, title "Overall yield"): "each step: 80%", "steps: 3", "overall: $0.80^{3}$", "= 51.2%" (highlighted).

**Body:**

No step gives 100%. If each step gives 80%, then after step 1 you have 80% of what you started with, after step 2 you have 80% of that, and so on. The yields <b>multiply</b>.

Drag the sliders. With three steps of 80%, the overall yield is $0.80 \times 0.80 \times 0.80 = 0.512$, only <b>51.2%</b>. Long routes lose a lot, even when every step is good.

**Callout (tip):** Overall yield = (step yield as a decimal)$^{\text{number of steps}}$ × 100, when every step has the same yield. Otherwise multiply the decimals of each step.

**Changes:** `− the route` · `+ a bar for each step` · `+ the overall-yield panel`

**Metrics:** C = 2 → 3 · steps = 3 · yld = 51.2% (live: steps and overall yield)

**Interaction:** `slider` "Yield of each step (%)" 50–100, step 5, start 80, and "Number of steps" 1–6, start 3. The bars, panel and metrics update.

### Step 7 · Short or good? · predict

**Title:** Two routes to the same medicine

**Scene:** The chart goes. Two rows of step `card`s: "Route A" (y 140): two cards "70%"; "Route B" (y 260): four cards "90%". At the end of each row an "overall" `text` (x 680): "?" (tone `unknown`), after the reveal "49.0%" and "65.6%" (tone `result` for B).

**Body:**

Two routes make the same medicine. Route A has 2 steps, each with a yield of 70%. Route B has 4 steps, each with a yield of 90%. Which gives more product from the same starting material?

After the reveal:

<b>Route B.</b> Route A: $0.70 \times 0.70 = 0.49$, 49.0%. Route B: $0.90^4 = 0.656$, 65.6%. Its extra steps cost less than route A's poor ones.

**Callout (warn):** Fewer steps usually help, but not always. What counts is the product of all the step yields, so compare the overall yields, not the number of steps.

**Changes:** `− the yield chart` · `+ two routes` · `~ (after you answer) their overall yields`

**Metrics:** C = 2 → 3 · steps = 2 or 4 · yld = ? (after the reveal 49.0% or 65.6%)

**Interaction:** `predict`: "Which route gives more product?" Choices: (a) "Route A: fewer steps always win" (b) "Route B" ✔ (c) "They give the same". Hint for (a): "Fewer steps help only if each step is good. Multiply: 0.70 × 0.70." Hint for (c): "Multiply out both: 0.70 × 0.70 and 0.90 × 0.90 × 0.90 × 0.90."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the lactic-acid route as four small `card`s stacked (x 190: ethanol, ethanal, hydroxynitrile, lactic acid at y 80, 160, 240, 320) with arrows between. Right: `panel` "Rules" (x 420, y 60, w 355).

**Body:**

<ul class="takeaways"><li>Each organic reaction turns one functional group into another: together they form a <b>map</b>.</li><li>Only a few reactions lengthen the chain: <b>cyanide</b> on a haloalkane or C=O, and Friedel–Crafts on benzene.</li><li>Plan <b>backwards</b> from the target: ask what each group could have been made from.</li><li>Give each step its reagents and conditions, such as distilling off an aldehyde.</li><li>Yields <b>multiply</b>: three steps of 80% give 51.2%.</li><li>Compare routes by overall yield, not by the number of steps.</li></ul>

**Callout (next):** Next: biomolecules, the sugars, proteins and fats that living things build with these same reactions.

**Changes:** `− the two routes` · `+ the lactic-acid route, small` · `+ recap card`

**Metrics:** C = 2 → 3 · steps = 3 · yld = 51.2% at 80% a step

## Recap

- Organic reactions form a map of functional groups; learn the roads and their reagents.
- New C–C bonds: KCN on haloalkanes, HCN on C=O, Friedel–Crafts on benzene.
- Retrosynthesis: work backwards from the target, one group at a time.
- Each step needs reagents and conditions (reflux, distil, catalyst, temperature).
- Overall yield is the product of the step yields; compare routes by overall yield.

## Practice

1. Name two reactions in this module that make the carbon chain longer. — **Answer:** KCN on a haloalkane; HCN adding to a C=O — _Why:_ both join the carbon of a cyanide ion to the molecule, a new C–C bond. (Friedel–Crafts on benzene also works.)
2. Plan a two-step route from bromoethane to propanoic acid. — **Answer:** KCN in ethanol, heat under reflux, gives propanenitrile; then dilute acid, heat under reflux, gives propanoic acid — _Why:_ $\ce{CH3CH2Br + KCN -> CH3CH2CN + KBr}$ adds one carbon; $\ce{CH3CH2CN + 2H2O + H+ -> CH3CH2COOH + NH4+}$ turns –CN into –COOH.
3. A route has three steps, each with a 60% yield. What is the overall yield? — **Answer:** 21.6% — _Why:_ $0.60 \times 0.60 \times 0.60 = 0.216$.
4. Why is ethanal distilled off as soon as it forms from ethanol? — **Answer:** so it isn't oxidised further to ethanoic acid — _Why:_ ethanal boils at 20 °C, far below ethanol (78 °C), so it leaves the hot mixture before the oxidising agent can reach it again.
5. You need 9.0 g of lactic acid (Mr 90.0) and your route from ethanol (Mr 46.0) has an overall yield of 50%. What mass of ethanol do you need? — **Answer:** 9.2 g — _Why:_ $9.0 / 90.0 = 0.100$ mol of lactic acid; at 50% you need $0.100 / 0.50 = 0.200$ mol of ethanol (1 : 1 route); $0.200 \times 46.0 = 9.2$ g.

## Visuals needed

- `card`: families on the reaction map (tap targets), molecules in a route, unknown steps, route steps with their yields.
- `segment`: map arrows that light up for the tapped family; route arrows (dashed for working backwards).
- `chart`: the amount left after each step, from the two sliders.
- `panel`: reactions from a family, the backward reasoning, the forward route with conditions, overall yield, recap.

## Next up

`carbohydrates`: sugars and starch, built from the same functional groups, open the next module on the molecules of life.
