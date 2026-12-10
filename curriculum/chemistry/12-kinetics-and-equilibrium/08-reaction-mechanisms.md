---
id: reaction-mechanisms
module: 12-kinetics-and-equilibrium
title: Mechanisms and the slow step
summary: Carbon monoxide is in the equation, yet adding more of it does nothing to the rate. The reason is that the reaction happens in two steps, and only the slow one counts.
level: intermediate
minutes: 9
requires: [rate-equations]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Mechanisms and the slow step

## Why this matters

A balanced equation shows where a reaction starts and ends, not how it gets there. Most reactions happen in a chain of small steps, each a single collision. Chemists work out that chain, the mechanism, from the rate equation, and it is how they learn to speed up or block a reaction: in medicines, in engines and in the air.

## Goals

1. Say that the slowest step in a chain sets the overall rate (ticks at step 2)
2. Write the rate equation of a single step from the particles that collide (ticks at step 3)
3. Predict a rate equation from a mechanism with a slow step (ticks at step 4)
4. Check that the steps add up to the overall equation and spot the intermediate (ticks at step 5)

## Misconceptions this lesson fixes

- **Every reactant in the equation appears in the rate equation** → CO is a reactant, but doubling it changes nothing (step 1).
- **The rate equation can be read from the balanced equation** → it comes from the slow step: $\ce{NO2 + CO}$ gives rate $= k[\ce{NO2}]^2$ (step 4).
- **Speeding up any step speeds up the reaction** → a second server makes no more dosas; only helping the slow step does (step 2).
- **An intermediate is the same as a catalyst** → an intermediate is made and then used up; a catalyst is used and then given back (step 5).

## Metrics (HUD)

| key  | label         | meaning                                       |
| ---- | ------------- | --------------------------------------------- |
| law  | Rate equation | the measured rate equation                    |
| slow | Slow step     | the step that sets the rate                   |
| mid  | Intermediate  | a particle made in one step, used in the next |

Checked values (python3): $\ce{NO2 + CO -> NO + CO2}$ balances (N 1, O 3, C 1 each side). Step 1 $\ce{NO2 + NO2 -> NO3 + NO}$ (N 2, O 4); step 2 $\ce{NO3 + CO -> NO2 + CO2}$ (N 1, O 4, C 1). Sum: $\ce{2NO2 + NO3 + CO -> NO3 + NO + NO2 + CO2}$; cancel $\ce{NO3}$ and one $\ce{NO2}$ → $\ce{NO2 + CO -> NO + CO2}$. Rate $= k[\ce{NO2}]^2$ with $k$ = 0.50 dm³ mol⁻¹ s⁻¹ (illustrative, below about 225 °C, where this mechanism holds): (0.10, 0.10) → 0.50 × 0.10² = 0.0050 mol dm⁻³ s⁻¹; (0.20, 0.10) → 0.020 (× 4); (0.10, 0.20) → 0.0050 (× 1). Dosa line: cook 1 dosa per 3 min = 20 per hour, server 1 per 30 s = 120 per hour; output = the smaller = 20; second server 20; second cook 40. Hydrolysis: $\ce{(CH3)3CBr + OH- -> (CH3)3COH + Br-}$ (C 4, H 10, O 1, Br 1; charge −1 each side); step 1 $\ce{(CH3)3CBr -> (CH3)3C+ + Br-}$ (charge 0 = +1 − 1); step 2 $\ce{(CH3)3C+ + OH- -> (CH3)3COH}$ (charge 0). Collisions: A + B with [A] doubled → × 2; A + A with [A] doubled → twice the hitters and twice the targets, × 4.

## Storyboard

### Step 1 · Two gases · problem

**Title:** Why doesn't more CO speed it up?

**Scene:** Top: $\ce{NO2 + CO -> NO + CO2}$ (size 22) at (400, 60). Left: `table` (x 60, y 100): "[$\ce{NO2}$]" | "[$\ce{CO}$]" | "rate": 0.10 | 0.10 | 0.0050; 0.20 | 0.10 | 0.020; 0.10 | 0.20 | 0.0050 (mol/dm³ and mol dm⁻³ s⁻¹). Right: "double $\ce{NO2}$: × 4" (tone `result`), "double CO: × 1" (tone `error`), and "Why?" (tone `unknown`, size 22). Bottom: "rate $= k[\ce{NO2}]^2$" (size 20).

**Body:**

Nitrogen dioxide and carbon monoxide are both in car exhaust. When they meet in a hot flask they swap an oxygen atom: $\ce{NO2 + CO -> NO + CO2}$. One of each, so you might expect rate $= k[\ce{NO2}][\ce{CO}]$.

The experiments say otherwise. Doubling $[\ce{NO2}]$ makes it 4 times faster; doubling $[\ce{CO}]$ changes <b>nothing</b>. The rate equation is rate $= k[\ce{NO2}]^2$. Why?

**Callout (concept):** Recall: the orders in a rate equation are found by experiment, by doubling one concentration at a time.

**Changes:** `+ the equation` · `+ three experiments` · `+ the puzzle`

**Metrics:** law = rate $= k[\ce{NO2}]^2$ · slow = ? · mid = ?

### Step 2 · The slowest step · explore

**Title:** A chain runs at the speed of its slowest step

**Scene:** Table goes. A dosa counter drawn from `rect`s: station 1 (x 80–300, y 130–250) "cook: 20 per hour" and station 2 (x 480–700) "serve: 120 per hour", joined by an arrow with one dosa (`counter`) on its way; under station 2 "often waiting for the cook" (muted). Under the stations: "dosas out: 20 per hour" (highlighted, size 20). A toggle picks "As it is", "Second server" (station 2 shows "serve: 240 per hour", output still 20) or "Second cook" (station 1 "cook: 40 per hour", output 40, tone `result`).

**Body:**

A dosa stall has two steps: the cook makes 20 dosas an hour, and the server can carry 120 an hour. Switch between the options to add a helper.

A second server changes nothing: the server already stands waiting for the cook. A second cook <b>doubles</b> the output. The slowest step sets the pace of the whole chain. In chemistry it is called the <b>rate-determining step</b>.

**Callout (insight):** The fast step still happens. It happens as soon as the slow step hands it something, so it never holds anything up.

**Changes:** `− table` · `+ two-step dosa stall` · `+ switch: where the helper goes`

**Metrics:** law = rate $= k[\ce{NO2}]^2$ · slow = the cook (live: second cook → still the cook, now 40 per hour) · mid = ?

**Interaction:** `toggle`: "As it is", "Second server", "Second cook". Station labels and output update.

### Step 3 · One collision · derive

**Title:** One step, one collision, one rate equation

**Scene:** Stall goes. Left: a box (`rect` outline, x 60–360, y 90–270) with 3 red `counter`s "A" and 3 blue "B"; caption "one step: A + B". Right: a box (x 440–740) with 6 red "A"; caption "one step: A + A". Below: `panel` (x 60, y 300, w 680): "A + B: double [A], twice as many A hit each B", "so rate $= k[A][B]$", "A + A: double [A], twice the hitters and twice the targets", "so rate $= k[A]^2$" (highlighted).

**Body:**

A mechanism is a chain of <b>elementary steps</b>. Each one is a single event: one particle falling apart, or two particles colliding. For a single step, and only for a single step, you can write the rate equation from the particles that meet.

If A hits B, doubling [A] doubles the hits: rate $= k[A][B]$. If two A particles must collide, doubling [A] gives twice as many hitters <b>and</b> twice as many targets: rate $= k[A]^2$.

**Callout (tip):** The number of particles that collide in one step is its molecularity: 1 or 2, and very rarely 3. Four particles all meeting at once almost never happens.

**Changes:** `− dosa stall` · `+ one-step collisions A + B and A + A` · `+ rate equations of single steps`

**Metrics:** law = rate $= k[\ce{NO2}]^2$ · slow = ? · mid = ?

### Step 4 · Predict the rate · predict

**Title:** Two steps: which one sets the rate?

**Scene:** Boxes go. Centre `panel` "Mechanism" (x 140, y 80, w 520): "step 1 (slow): $\ce{NO2 + NO2 -> NO3 + NO}$", "step 2 (fast): $\ce{NO3 + CO -> NO2 + CO2}$". Under it: "rate $= ?$" (tone `unknown`, size 22) at (400, 290). After the reveal: step 1 is highlighted and the line reads "rate $= k[\ce{NO2}]^2$" (tone `result`), with "two $\ce{NO2}$ collide in the slow step" and "CO arrives only in the fast step" (size 16) under it.

**Body:**

Chemists suggest this two-step route for $\ce{NO2 + CO}$. In step 1, two $\ce{NO2}$ molecules collide and one passes an oxygen atom to the other. In step 2, the $\ce{NO3}$ hands that oxygen to CO. Step 1 is slow; step 2 is fast. What rate equation does it predict?

After the reveal:

The slow step sets the rate, and in it <b>two $\ce{NO2}$</b> collide: rate $= k[\ce{NO2}]^2$. That matches the experiments.

CO only joins in the fast step. Adding more CO speeds up a step that was never holding anything up, so the rate stays the same.

**Callout (warn):** Never read the orders off the balanced equation. They come from the slow step (and the steps before it), which you find from experiments.

**Changes:** `− collision boxes` · `+ the two-step mechanism` · `~ (after you answer) the rate equation fills in`

**Metrics:** law = rate $= k[\ce{NO2}]^2$ · slow = ? (after: step 1, two $\ce{NO2}$) · mid = ?

**Interaction:** `predict`: "This mechanism predicts rate = …" (a) "$k[\ce{NO2}][\ce{CO}]$, one of each as in the equation" — hint: "That reads the balanced equation, not the mechanism. Which particles collide in the slow step?" (b) "$k[\ce{NO2}]^2$" ✔ (c) "$k[\ce{NO2}]^2[\ce{CO}]$, from both steps" — hint: "The fast step doesn’t hold anything up, so its particles don’t appear." (d) "$k[\ce{NO3}][\ce{CO}]$, from step 2" — hint: "Step 2 is fast. It waits for step 1 to make each $\ce{NO3}$."

### Step 5 · Add the steps · prove

**Title:** The steps must add up to the equation

**Scene:** Panel goes. A `panel` "Add the steps" (x 120, y 60, w 560): "step 1: $\ce{NO2 + NO2 -> NO3 + NO}$", "step 2: $\ce{NO3 + CO -> NO2 + CO2}$", "sum: $\ce{2NO2 + NO3 + CO -> NO3 + NO + NO2 + CO2}$", "cancel $\ce{NO3}$ and one $\ce{NO2}$", "overall: $\ce{NO2 + CO -> NO + CO2}$" (highlighted). Under it: "intermediate: $\ce{NO3}$, made in step 1, used in step 2" (tone `accent`).

**Body:**

A mechanism must give the right overall reaction. Add the two steps, then cancel anything that appears on both sides: one $\ce{NO3}$ and one $\ce{NO2}$. What is left is $\ce{NO2 + CO -> NO + CO2}$. It checks.

$\ce{NO3}$ is made in step 1 and used up in step 2, so it never appears in the overall equation. A particle like this is an <b>intermediate</b>.

**Callout (concept):** An intermediate is made, then used up. A catalyst is the reverse: used, then given back. Neither appears in the overall equation.

**Changes:** `~ the mechanism becomes a sum` · `+ the cancelling` · `+ the intermediate`

**Metrics:** law = rate $= k[\ce{NO2}]^2$ · slow = step 1 · mid = $\ce{NO3}$

### Step 6 · Two hills · insight

**Title:** The slow step has the highest hill

**Scene:** Sum goes. Left: a two-hump energy profile built from `axes` (no numbers, "progress of reaction" / "energy") and a `plot`: reactants, a high hump (step 1), a valley (the intermediate), a lower hump (step 2), products much lower. Labels as separate `text`s: "$\ce{2NO2 + CO}$" at the start, "$\ce{NO3 + NO + CO}$" in the valley, "$\ce{NO + NO2 + CO2}$" at the end, "step 1: high hill, slow" (tone `accent`) above hump 1, "step 2: low hill, fast" above hump 2. Right: `panel` (x 500, y 80, w 280): "two steps, two hills", "valley: the intermediate", "highest hill: slowest step", "it sets the rate" (highlighted).

**Body:**

Each step has its own hill, so a two-step reaction has <b>two humps</b>. The intermediate sits in the valley between them.

Step 1 has the higher hill: few collisions are hard enough, so it is slow. Once $\ce{NO3}$ forms, it climbs the low second hill almost at once. The highest hill marks the rate-determining step.

**Callout (tip):** Intermediates live only a short time, but chemists can sometimes catch them with fast lasers or light-absorption measurements.

**Changes:** `− sum` · `+ energy profile with two hills` · `+ labels for each part`

**Metrics:** law = rate $= k[\ce{NO2}]^2$ · slow = step 1, highest hill · mid = $\ce{NO3}$, in the valley

### Step 7 · Your turn · technique

**Title:** Which mechanism fits the experiments?

**Scene:** Profile goes. Top: $\ce{(CH3)3CBr + OH- -> (CH3)3COH + Br-}$ (size 20). A box "measured: rate $= k[\ce{(CH3)3CBr}]$; doubling $[\ce{OH-}]$ changes nothing". A `panel` (x 120, y 170, w 560) shows the chosen mechanism. A toggle picks:

- **A, one step:** "$\ce{(CH3)3CBr + OH- -> (CH3)3COH + Br-}$", "predicts: rate $= k[\ce{(CH3)3CBr}][\ce{OH-}]$", "does not match" (tone `error`).
- **B, two steps:** "step 1 (slow): $\ce{(CH3)3CBr -> (CH3)3C+ + Br-}$", "step 2 (fast): $\ce{(CH3)3C+ + OH- -> (CH3)3COH}$", "predicts: rate $= k[\ce{(CH3)3CBr}]$", "matches" (tone `result`).

**Body:**

The bromo compound $\ce{(CH3)3CBr}$ swaps its bromine for OH. Experiments show rate $= k[\ce{(CH3)3CBr}]$: the hydroxide ion isn't in it. Switch between the two suggested mechanisms and check each one.

Mechanism A is one collision of both particles, so it would need $[\ce{OH-}]$ in the rate equation. Mechanism B's slow step involves the bromo compound <b>alone</b>, falling apart into two ions. Only B fits.

**Callout (insight):** Fitting the rate equation supports a mechanism; it doesn’t prove it. Chemists look for the intermediate too, here the positive ion $\ce{(CH3)3C+}$.

**Changes:** `− energy profile` · `+ a new reaction and its rate equation` · `+ switch: mechanism A or B`

**Metrics:** law = rate $= k[\ce{(CH3)3CBr}]$ · slow = A: one collision (live B: $\ce{(CH3)3CBr}$ splits) · mid = A: none (live B: $\ce{(CH3)3C+}$)

**Interaction:** `toggle`: "A: one step", "B: two steps". Panel and metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** A small copy of the two-hill profile on the left (x 60–380). Right: `panel` "Rules" (x 420, y 60, w 360): "a mechanism: a chain of single steps", "slowest step sets the rate", "one step: orders = particles colliding", "steps add up to the equation", "intermediate: made, then used up".

**Body:**

- A <b>mechanism</b> is a chain of elementary steps, each one collision or one particle splitting.
- The slowest, <b>rate-determining step</b> sets the rate; it has the highest hill.
- For a single step, the orders are the numbers of each particle that collide.
- The rate equation comes from the slow step, not from the balanced equation.
- The steps add up to the overall equation; <b>intermediates</b> cancel out.

**Callout (next):** Next: some reactions go both ways at once. When the two rates are equal, the mixture stops changing: dynamic equilibrium.

**Changes:** `− mechanisms` · `+ two-hill profile` · `+ rules`

**Metrics:** law = from experiments · slow = sets the rate · mid = cancels out

## Recap

- A mechanism is a series of elementary steps (one or two particles each).
- The rate-determining step is the slowest step: the highest energy hill.
- For an elementary step, rate = $k$ × the concentrations of the colliding particles.
- The rate equation reflects the slow step, so it can differ from the balanced equation.
- Steps add to the overall equation; intermediates are made then used up.

## Practice

1. Step 1 (slow): A + B → C. Step 2 (fast): C + B → D. Write the overall equation and the rate equation. — **Answer:** A + 2B → D; rate $= k[A][B]$ — _Why:_ C cancels; the slow step has one A and one B.
2. In the $\ce{NO2 + CO}$ mechanism, which particle is the intermediate? — **Answer:** $\ce{NO3}$ — _Why:_ it is made in step 1 and used up in step 2.
3. For $\ce{H2O2 + 2I- + 2H+ -> I2 + 2H2O}$, rate $= k[\ce{H2O2}][\ce{I-}]$. Which particles collide in the slow step? — **Answer:** one $\ce{H2O2}$ and one $\ce{I-}$ — _Why:_ only they appear in the rate equation; $\ce{H+}$ joins in a later, fast step.
4. Why can't $\ce{H2O2 + 2I- + 2H+}$ react in a single step? — **Answer:** five particles would have to collide at once, the right way round — _Why:_ steps involve one or two particles; a five-way collision almost never happens.
5. A reaction 2A + B → products has rate $= k[A]^2$. Suggest a slow first step. — **Answer:** A + A → $\ce{A2}$ (slow), then $\ce{A2}$ + B → products (fast) — _Why:_ two A collide in the slow step, B joins only in the fast step; $\ce{A2}$ cancels.

## Visuals needed

- `table` and `text` for the three experiments.
- A two-station stall from `rect`, `segment` and `counter` (no kit entity).
- `rect` boxes with `counter` particles for single-step collisions.
- A two-hump energy profile built from `axes` and `plot` (the kit's `energyProfile` has one hump only); labels as separate `text`s.
- `panel`s for mechanisms and sums.

## Next up

`dynamic-equilibrium`: some reactions also run backwards; when the forward and backward rates become equal, the amounts stop changing although both reactions go on.
