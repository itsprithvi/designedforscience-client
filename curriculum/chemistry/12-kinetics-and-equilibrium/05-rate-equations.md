---
id: rate-equations
module: 12-kinetics-and-equilibrium
title: Rate equations and order
summary: Double the iodide and the iodine clock runs twice as fast; double the acid and nothing changes, even though both are in the equation. Find out how chemists measure what really controls a rate.
level: intermediate
minutes: 10
requires: [rate-of-reaction]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Rate equations and order

## Why this matters

Drug makers, engineers and environmental chemists need to know exactly how a rate changes when they change an amount: double the dose, halve the pollutant. A rate equation captures that in one line. This lesson shows how to find one from experiments, and why you can't read it off the balanced equation.

## Goals

1. Say what the order with respect to a reactant means (ticks at step 2)
2. Find orders from initial-rate experiments by doubling one concentration (ticks at step 4)
3. Write a rate equation and work out k with its units (ticks at step 5)
4. Recognise zero-, first- and second-order rate graphs (ticks at step 6)

## Misconceptions this lesson fixes

- **The numbers in the balanced equation are the orders** → the equation has $\ce{2I-}$ but the reaction is first order in iodide (step 3).
- **Every reactant in the equation affects the rate** → doubling $[\ce{H+}]$ changes nothing: zero order (step 4).
- **Doubling a concentration always doubles the rate** → only for order 1; order 2 gives × 4, order 0 gives × 1 (step 2).

## Metrics (HUD)

| key | label           | meaning                           |
| --- | --------------- | --------------------------------- |
| oP  | Order in H₂O₂   | order with respect to $\ce{H2O2}$ |
| oI  | Order in I⁻     | order with respect to $\ce{I-}$   |
| oH  | Order in H⁺     | order with respect to $\ce{H+}$   |
| k   | Rate constant k | the rate constant and its units   |

Checked values (python3): $\ce{H2O2 + 2I- + 2H+ -> I2 + 2H2O}$ balances (H 4, O 2, I 2; charge −2 + 2 = 0 on the left, 0 on the right). Rate $= k[\ce{H2O2}][\ce{I-}]$ with $k$ = 0.020 dm³ mol⁻¹ s⁻¹ (rounded room-temperature value). Exp 1 (0.010, 0.010, 0.10): 0.020 × 0.010 × 0.010 = 2.0 × 10⁻⁶ mol dm⁻³ s⁻¹; Exp 2 ([H₂O₂] 0.020): 4.0 × 10⁻⁶; Exp 3 ([I⁻] 0.020): 4.0 × 10⁻⁶; Exp 4 ([H⁺] 0.20): 2.0 × 10⁻⁶. k from Exp 2: 4.0 × 10⁻⁶ ÷ (0.020 × 0.010) = 0.020. Your turn: 0.020 × 0.030 × 0.020 = 1.2 × 10⁻⁵ = 12 × 10⁻⁶. Orders: concentration × m → rate × mⁿ; m = 2: 1, 2, 4; m = 3: 1, 3, 9.

## Storyboard

### Step 1 · The iodine clock · problem

**Title:** What controls how fast it goes?

**Scene:** Two beakers (`glass` beaker): left nearly colourless, "at the start"; an arrow; right deep blue-black, "suddenly". The equation $\ce{H2O2 + 2I- + 2H+ -> I2 + 2H2O}$ below. Right: "Double one reactant." / "How much faster?" and a big "?".

**Body:**

Mix hydrogen peroxide, potassium iodide, dilute acid and a little starch. For a while nothing seems to happen. Then the whole beaker turns <b>blue-black</b> in a moment: iodine has formed and the starch shows it.

Three reactants go in. If you double one of them, how much faster does the clock run? The equation alone can’t tell you.

**Callout (concept):** Safe as a demonstration: dilute solutions, small volumes, goggles on. Square brackets mean concentration: [$\ce{I-}$] is the concentration of iodide ions in mol/dm³.

**Changes:** `+ two beakers: before and after` · `+ the equation` · `+ the question`

**Metrics:** oP = ? · oI = ? · oH = ? · k = ?

### Step 2 · What order means · explore

**Title:** Order: how strongly the rate responds

**Scene:** Beakers go. Left: three bars (`rect`) on a base line, "order 0" (blue), "order 1" (green), "order 2" (orange), each topped with "rate × …". Right: `panel` "Order n": "concentration × 1", "order 0: rate × 1", "order 1: rate × 1", "order 2: rate × 1", "rate ∝ $[A]^n$" (highlighted). A slider multiplies the concentration by 1, 2 or 3; the bars grow to 1, 2, 4 or 1, 3, 9.

**Body:**

Experiments show that the rate is proportional to each concentration raised to a power: rate ∝ $[A]^n$. The power $n$ is the <b>order</b> with respect to A.

Drag the slider to multiply [A]. Order 0: the rate ignores A. Order 1: the rate follows it. Order 2: double [A] and the rate goes up <b>4 times</b>, because $2^2 = 4$.

**Callout (tip):** Any number to the power 0 is 1, so an order-0 reactant drops out of the rate.

**Changes:** `− beakers` · `+ rate bars for orders 0, 1 and 2` · `+ slider: concentration × 1, 2, 3`

**Metrics:** oP = ? · oI = ? · oH = ? · k = ?

**Interaction:** `slider`: concentration × 1–3, step 1. Bars, labels and panel update.

### Step 3 · Double the iodide · predict

**Title:** The equation has 2 iodide ions

**Scene:** Bars go. Left: `table` with columns Exp, [$\ce{H2O2}$], [$\ce{I-}$], [$\ce{H+}$], rate and rows 1 (0.010, 0.010, 0.10, 2.0), 2 (0.020, 0.010, 0.10, 4.0), 3 (0.010, 0.020, 0.10, ?), row 3 highlighted; under it "concentrations in mol/dm³; rates in $10^{-6}$ $\pu{mol dm-3 s-1}$". Right: "Exp 1 → 2:", "[$\ce{H2O2}$] × 2, rate × 2", "first order in $\ce{H2O2}$" (green), "Exp 1 → 3:", "[$\ce{I-}$] × 2, rate × ?". After the reveal: rate 4.0, "rate × 2" and "first order in $\ce{I-}$".

**Body:**

Run the clock several times, changing one concentration at a time, and measure the rate at the start. Doubling [$\ce{H2O2}$] (Exp 1 → 2) doubles the rate: first order.

Now double [$\ce{I-}$] (Exp 3). The equation has $\ce{2I-}$. What happens to the rate?

After the reveal:

It <b>doubles</b>, from 2.0 to 4.0. The reaction is first order in iodide too, even though the equation has a 2 in front of it.

**Changes:** `− rate bars` · `+ table of experiments 1–3` · `~ (after you answer) the rate for Exp 3 appears`

**Metrics:** oP = 1 · oI = ? (after: 1) · oH = ? · k = ?

**Interaction:** `predict`: "Doubling [I⁻] makes the rate…" (a) "4 times faster: the 2 in $\ce{2I-}$ means it is squared" — hint: "That is a tempting guess, but orders are measured, not read from the equation. The table says 4.0, twice 2.0." (b) "2 times faster" ✔ (c) "no faster" — hint: "Compare Exp 1 and Exp 3: only [I⁻] changed, and the rate went from 2.0 to 4.0."

### Step 4 · Double the acid · predict

**Title:** What about the acid?

**Scene:** The table gains row 4 (0.010, 0.010, 0.20, ?), highlighted. Right: "Exp 1 → 4:", "[$\ce{H+}$] × 2, rate × ?". After the reveal: rate 2.0, "rate × 1", "zero order in $\ce{H+}$" (green), and "in the equation, / but not in the rate" (orange).

**Body:**

$\ce{H+}$ ions are in the equation too, with a 2 in front. In Exp 4 only [$\ce{H+}$] is doubled. What does the rate do?

After the reveal:

<b>Nothing.</b> The rate stays at 2.0. The reaction is <b>zero order</b> in $\ce{H+}$: the acid is needed, but changing its concentration doesn’t change the rate here.

So the rate depends on $\ce{H2O2}$ and $\ce{I-}$ only.

**Callout (warn):** You cannot read orders from the balanced equation. The numbers in front (2I⁻, 2H⁺) say how much reacts, not how the rate depends on it. Orders must be <b>measured</b>.

**Changes:** `+ Exp 4` · `~ (after you answer) its rate appears`

**Metrics:** oP = 1 · oI = 1 · oH = ? (after: 0) · k = ?

**Interaction:** `predict`: "Doubling [H⁺] makes the rate…" (a) "4 times faster, because of the $\ce{2H+}$" — hint: "The 2 in the equation is about amounts, not rates. Look at Exp 4: 2.0, the same as Exp 1." (b) "2 times faster, like the others" — hint: "Exp 4 gives 2.0, exactly the same as Exp 1." (c) "no faster at all" ✔

### Step 5 · The rate equation · derive

**Title:** Write the rate equation and find k

**Scene:** The table keeps only Exp 1 (highlighted). Below: `panel` "Exp 1 gives k": "rate $= k[\ce{H2O2}]^1[\ce{I-}]^1[\ce{H+}]^0 = k[\ce{H2O2}][\ce{I-}]$", "$k = \dfrac{\text{rate}}{[\ce{H2O2}][\ce{I-}]} = \dfrac{2.0 \times 10^{-6}}{0.010 \times 0.010}$", "$k = 0.020$ $\pu{dm3 mol-1 s-1}$" (highlighted). Right: "overall order:" "$1 + 1 + 0 = 2$" (green), "units of k:" and the fraction $\dfrac{\pu{mol dm-3 s-1}}{(\pu{mol dm-3})^2}$.

**Body:**

Put the orders together: rate $= k[\ce{H2O2}][\ce{I-}]$. The <b>overall order</b> is the sum of the orders: $1 + 1 + 0 = 2$.

$k$ is the <b>rate constant</b>. Rearrange and use Exp 1: $k = 2.0 \times 10^{-6} \div (0.010 \times 0.010) = 0.020$. Its units come from the same division: $\pu{dm3 mol-1 s-1}$.

**Callout (concept):** k stays the same at one temperature, whatever the concentrations. Try Exp 2: $4.0 \times 10^{-6} \div (0.020 \times 0.010) = 0.020$ again.

**Changes:** `− Exps 2–4` · `+ rate equation` · `+ working for k and its units`

**Metrics:** oP = 1 · oI = 1 · oH = 0 · k = 0.020 dm³ mol⁻¹ s⁻¹

### Step 6 · Graph shapes · explore

**Title:** Rate against concentration

**Scene:** Table and panel go. Left: `axes` [A] 0–2 mol/dm³, rate 0–4, with three `plot`s: rate = 1 (blue), rate = [A] (green), rate = [A]² (orange); the chosen one is thick, the others faint. Right: the description, e.g. "First order: a straight line" / "through the origin: rate ∝ [A]" / "rate $= k[A]^1$, with $k$ = 1". A toggle picks Zero ("Zero order: a flat line", "the rate doesn’t depend on [A]"), First, or Second ("Second order: a curve upwards", "rate ∝ $[A]^2$").

**Body:**

Plot the rate against one concentration and the shape tells you the order. Switch between them.

Zero order gives a <b>flat line</b>. First order gives a <b>straight line through the origin</b>. Second order gives a <b>curve</b> that gets steeper.

**Callout (tip):** In the iodine clock, a graph of rate against [$\ce{I-}$] is a straight line through the origin, and one against [$\ce{H+}$] is flat.

**Changes:** `− working` · `+ graph of rate against [A]` · `+ switch: order 0, 1, 2`

**Metrics:** oP = 1 · oI = 1 · oH = 0 · k = 0.020 dm³ mol⁻¹ s⁻¹

**Interaction:** `toggle`: "Zero", "First", "Second". The chosen curve thickens; the description updates.

### Step 7 · Your turn · technique

**Title:** Use the rate equation

**Scene:** Graph goes. Left: `panel` "Your turn": "rate $= k[\ce{H2O2}][\ce{I-}]$, $k = 0.020$", "[$\ce{H2O2}$] = 0.030, [$\ce{I-}$] = 0.020, [$\ce{H+}$] = 0.10", "rate = ?". Right: a pale beaker. After the answer: "$= 0.020 \times 0.030 \times 0.020$", "$= 1.2 \times 10^{-5}$ $\pu{mol dm-3 s-1}$", "$= 12 \times 10^{-6}$ $\pu{mol dm-3 s-1}$" (highlighted); the beaker turns blue-black.

**Body:**

A new run uses [$\ce{H2O2}$] = 0.030, [$\ce{I-}$] = 0.020 and [$\ce{H+}$] = 0.10 mol/dm³. With $k$ = 0.020 $\pu{dm3 mol-1 s-1}$, what is the starting rate, in units of $10^{-6}$ $\pu{mol dm-3 s-1}$?

After the reveal:

Rate $= 0.020 \times 0.030 \times 0.020 = 1.2 \times 10^{-5}$, which is <b>12</b> $\times 10^{-6}$ $\pu{mol dm-3 s-1}$. [$\ce{H+}$] doesn’t appear: its order is 0.

**Changes:** `− graph` · `+ working` · `~ (after you answer) the working fills in`

**Metrics:** oP = 1 · oI = 1 · oH = 0 · k = 0.020 dm³ mol⁻¹ s⁻¹

**Interaction:** `input`: "Rate = … × 10⁻⁶ mol dm⁻³ s⁻¹", answer 12 (tolerance 0.1). Hints: 1.2 → "That is the number in front of $10^{-5}$. Write $1.2 \times 10^{-5}$ as ? $\times 10^{-6}$."; 120 → "Include [$\ce{I-}$] = 0.020 but leave out [$\ce{H+}$]: its order is 0."; 24 → "The order in $\ce{I-}$ is 1, not 2: use [$\ce{I-}$] once."; other → "Multiply k × [$\ce{H2O2}$] × [$\ce{I-}$], then write the answer in units of $10^{-6}$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** `panel` "Rules": "rate $= k[A]^m[B]^n$; $m$ and $n$ are the orders", "concentration × 2 → rate × 1, × 2 or × 4 (order 0, 1, 2)", "orders come from experiments, not from the equation", "iodine clock: rate $= k[\ce{H2O2}][\ce{I-}]$, overall order 2", "$k = \text{rate} \div$ (concentration terms); units follow".

**Body:**

- A <b>rate equation</b> has the form rate $= k[A]^m[B]^n$; $m$ and $n$ are the <b>orders</b>.
- Double a concentration: the rate × 1 (order 0), × 2 (order 1) or × 4 (order 2).
- Orders are found by experiment, never from the numbers in the balanced equation.
- The overall order is the sum of the orders.
- $k$ is the rate constant: fixed at one temperature, with units that depend on the overall order.

**Callout (next):** Next: first-order reactions have a half-life that never changes. Why, and how do you use it?

**Changes:** `− working` · `+ rules`

**Metrics:** oP = 1 · oI = 1 · oH = 0 · k = 0.020 dm³ mol⁻¹ s⁻¹

## Recap

- Rate = k[A]ᵐ[B]ⁿ; m and n are the orders with respect to A and B.
- Orders are found from experiments (e.g. initial rates), not from the equation.
- Doubling a concentration multiplies the rate by 2ⁿ.
- Overall order = sum of the orders.
- k is constant at a given temperature; its units depend on the overall order.

## Practice

1. Rate = k[A]². [A] is tripled. What happens to the rate? — **Answer:** × 9 — _Why:_ 3² = 9.
2. Doubling [B] leaves the rate unchanged. What is the order in B? — **Answer:** 0 — _Why:_ 2⁰ = 1.
3. Rate = k[X][Y]². What is the overall order? — **Answer:** 3 — _Why:_ 1 + 2 = 3.
4. For a first-order reaction, rate = 0.0030 mol dm⁻³ s⁻¹ when [A] = 0.60 mol/dm³. Find k with units. — **Answer:** 0.0050 s⁻¹ — _Why:_ k = 0.0030 ÷ 0.60 = 0.0050; (mol dm⁻³ s⁻¹) ÷ (mol dm⁻³) = s⁻¹.
5. For the iodine clock (rate = k[H₂O₂][I⁻], k = 0.020 dm³ mol⁻¹ s⁻¹), both [H₂O₂] and [I⁻] are 0.050 mol/dm³. What is the rate, and by how much did it change compared with Exp 1? — **Answer:** 5.0 × 10⁻⁵ mol dm⁻³ s⁻¹, 25 times faster — _Why:_ 0.020 × 0.050 × 0.050 = 5.0 × 10⁻⁵; each concentration is × 5, so the rate is × 5 × 5 = 25 (2.0 × 10⁻⁶ × 25 = 5.0 × 10⁻⁵).

## Visuals needed

- `glass` beakers (colourless and blue-black).
- `rect` bars for the order explorer; `panel` for working.
- `table` of initial-rate experiments with a highlighted row and "?" cells.
- `axes` + three `plot`s for rate against concentration.

## Next up

`half-life-kinetics`: first-order reactions lose the same fraction in equal times, which gives them a constant half-life.
