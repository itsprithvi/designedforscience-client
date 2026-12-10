---
id: equilibrium-constant
module: 12-kinetics-and-equilibrium
title: The equilibrium constant K
summary: Three flasks of hydrogen and iodine settle into three different mixtures, yet one number comes out the same every time. Find that number, Kc, and use it to tell which way a reaction will go.
level: intermediate
minutes: 10
requires: [dynamic-equilibrium, concentration]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# The equilibrium constant K

## Why this matters

Knowing that a reaction reaches equilibrium is not enough: a factory needs to know how much product is in the mixture, and a doctor how much of a drug stays bound in the blood. One number, the equilibrium constant, captures where any equilibrium settles. With it you can also tell whether a mixture is still changing, and which way.

## Goals

1. Find the combination of concentrations that stays constant at equilibrium (ticks at step 2)
2. Write $K_c$ for any equation, with coefficients as powers (ticks at step 4)
3. Read the size of $K_c$: mostly products or mostly reactants (ticks at step 5)
4. Compare $Q$ with $K_c$ to tell which way a mixture will go (ticks at step 6)

## Misconceptions this lesson fixes

- **Coefficients multiply the concentrations** → they become powers: $[\ce{HI}]^2$, not $2[\ce{HI}]$ (step 4).
- **Different starting amounts give a different K** → three different flasks all give 50 (step 2).
- **K stays the same at every temperature** → for $\ce{H2 + I2 <=> 2HI}$ it is about 54 at 430 °C and about 46 at 490 °C (step 7).
- **You can put starting amounts into K** → only equilibrium concentrations give K; other mixtures give Q (step 6).

## Metrics (HUD)

| key | label       | meaning                                             |
| --- | ----------- | --------------------------------------------------- |
| K   | $K_c$       | the equilibrium constant                            |
| T   | Temperature | the temperature it applies to                       |
| Q   | Q now       | the same ratio for a mixture not yet at equilibrium |

Checked values (python3), $\ce{H2 + I2 <=> 2HI}$ (H 2, I 2 each side) at 450 °C, concentrations in mol/dm³. Flask A: 0.0010, 0.0020, 0.010; flask B: 0.0080, 0.0010, 0.020; flask C: 0.0090, 0.0020, 0.030. $[\ce{HI}]/([\ce{H2}][\ce{I2}])$ = 5000, 2500, 1670 (1666.7); $[\ce{HI}]/([\ce{H2}] + [\ce{I2}])$ = 3.3, 2.2, 2.7; $[\ce{HI}]^2/([\ce{H2}][\ce{I2}])$ = 0.010²/(0.0010 × 0.0020) = 50, 0.020²/(0.0080 × 0.0010) = 50, 0.030²/(0.0090 × 0.0020) = 50. Literature: about 54 at 430 °C, about 50 at 450 °C, about 46 at 490 °C. A ⇌ B with 20 particles: B = 20K/(1 + K): K = 0.001 → 0.02 (0), 1 → 10, 10 → 18.2 (18), 1000 → 19.98 (20). Your turn: $0.010^2 \div (0.0020 \times 0.0020)$ = 1.0 × 10⁻⁴ ÷ 4.0 × 10⁻⁶ = 25. Haber: $\ce{N2 + 3H2 <=> 2NH3}$ (N 2, H 6); $K_c$ units (mol/dm³)² ÷ (mol/dm³)⁴ = dm⁶ mol⁻².

## Storyboard

### Step 1 · Three flasks · problem

**Title:** Different mixtures: is there a pattern?

**Scene:** Three stoppered round flasks (`glass` round, 90 × 120, bases at x 120, 300, 480, y 220) of violet gas of different strengths (`liquid` '#8e44ad', alpha 0.26, 0.14, 0.26), labelled "A", "B", "C" under them. Right: "all at 450 °C, sealed" (muted). Below: `table` (x 130, y 265, columns 120, 130, 130, 130): "flask" | "[$\ce{H2}$]" | "[$\ce{I2}$]" | "[$\ce{HI}$]"; A 0.0010 0.0020 0.010; B 0.0080 0.0010 0.020; C 0.0090 0.0020 0.030. Top: $\ce{H2 + I2 <=> 2HI}$ and "?" (tone `unknown`).

**Body:**

Seal hydrogen and violet iodine vapour in three flasks with different starting amounts, and heat them all to 450 °C. Each flask reaches equilibrium, making colourless hydrogen iodide: $\ce{H2 + I2 <=> 2HI}$.

The three mixtures end up completely different. The table shows the equilibrium concentrations. Is there anything they have in common?

**Callout (concept):** Square brackets mean concentration in mol/dm³ (mol/L). Here they are the concentrations once each flask has reached equilibrium.

**Changes:** `+ three flasks at 450 °C` · `+ their equilibrium concentrations` · `+ the question`

**Metrics:** K = ? · T = 450 °C · Q = ?

### Step 2 · Find the pattern · explore

**Title:** One ratio comes out the same

**Scene:** Flasks go; the table moves to the top (x 60, y 70) and gains a fourth column with the chosen ratio for each flask. Right: the formula being tried (size 22) at (620, 120) and a verdict under it. A toggle picks:

- "$[\ce{HI}] \div ([\ce{H2}][\ce{I2}])$": 5000, 2500, 1670; "not constant" (tone `error`).
- "$[\ce{HI}] \div ([\ce{H2}] + [\ce{I2}])$": 3.3, 2.2, 2.7; "not constant" (tone `error`).
- "$[\ce{HI}]^2 \div ([\ce{H2}][\ce{I2}])$": 50, 50, 50; "the same every time" (tone `result`), column highlighted.

**Body:**

Try combining the three concentrations in different ways. Switch between the formulas and look down the last column.

The first two give a different number for every flask. The third, with $[\ce{HI}]$ <b>squared</b>, gives 50 every time. This number is the <b>equilibrium constant</b>, $K_c$. For this reaction at 450 °C, $K_c = 50$.

**Callout (insight):** Products go on top, reactants underneath. $K_c$ is the same whatever amounts you start with, as long as the temperature is the same.

**Changes:** `− flasks` · `+ a column for the ratio` · `+ switch: which formula`

**Metrics:** K = ? (live: third formula → 50) · T = 450 °C · Q = —

**Interaction:** `toggle`: "HI ÷ (H₂ × I₂)", "HI ÷ (H₂ + I₂)", "HI² ÷ (H₂ × I₂)". Column, formula, verdict and metric update.

### Step 3 · Why squared? · derive

**Title:** Equal rates give the square

**Scene:** Table goes. Left: $\ce{H2 + I2 <=> HI + HI}$ (size 22) at (220, 90). Under it a `panel` (x 40, y 140, w 380): "forward: $\ce{H2}$ meets $\ce{I2}$", "rate $= k_f[\ce{H2}][\ce{I2}]$", "backward: HI meets HI", "rate $= k_b[\ce{HI}][\ce{HI}] = k_b[\ce{HI}]^2$". Right: `panel` "At equilibrium" (x 450, y 140, w 320): "forward rate = backward rate", "$k_f[\ce{H2}][\ce{I2}] = k_b[\ce{HI}]^2$", "$\dfrac{[\ce{HI}]^2}{[\ce{H2}][\ce{I2}]} = \dfrac{k_f}{k_b} = K_c$" (highlighted).

**Body:**

Write $\ce{2HI}$ as $\ce{HI + HI}$. Going forward, an $\ce{H2}$ molecule meets an $\ce{I2}$. Going backward, two HI molecules must meet, so the backward rate depends on $[\ce{HI}] \times [\ce{HI}] = [\ce{HI}]^2$.

At equilibrium the two rates are equal. Rearranging puts the concentrations on one side and two constants on the other. A ratio of two constants is <b>itself a constant</b>: $K_c$.

**Callout (tip):** This argument treats each direction as a single step. The rule $K_c$ = products ÷ reactants, with powers, holds for every reaction, whatever its mechanism.

**Changes:** `− table` · `+ forward and backward rates` · `+ equal rates give $K_c$`

**Metrics:** K = $k_f \div k_b$ · T = 450 °C · Q = —

### Step 4 · Write Kc · predict

**Title:** Which is $K_c$ for making ammonia?

**Scene:** Panels go. Top: $\ce{N2 + 3H2 <=> 2NH3}$ (size 24) at (400, 80). Centre: the general rule as a `panel` (x 150, y 130, w 500): "$\ce{aA + bB <=> cC + dD}$", "$K_c = ?$". After the reveal: "$K_c = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}$" and, under the panel, "$K_c = \dfrac{[\ce{NH3}]^2}{[\ce{N2}][\ce{H2}]^3}$" (size 22, tone `result`).

**Body:**

The same pattern works for every equilibrium: products on top, reactants underneath, each raised to the power of its number in the equation. Which expression is $K_c$ for $\ce{N2 + 3H2 <=> 2NH3}$?

After the reveal:

$K_c = \dfrac{[\ce{NH3}]^2}{[\ce{N2}][\ce{H2}]^3}$. Each number in front of a formula becomes a <b>power</b>: three $\ce{H2}$ molecules take part, so $[\ce{H2}]$ appears three times.

**Callout (warn):** The numbers in the equation are powers, never multipliers. $2[\ce{NH3}]$ is wrong; $[\ce{NH3}]^2$ is right.

**Changes:** `− rate panels` · `+ the Haber equation` · `~ (after you answer) the general rule and $K_c$ fill in`

**Metrics:** K = ? (after: $[\ce{NH3}]^2 \div [\ce{N2}][\ce{H2}]^3$) · T = — · Q = —

**Interaction:** `predict`: "For N₂ + 3H₂ ⇌ 2NH₃, $K_c$ = …" (a) "$\dfrac{[\ce{NH3}]}{[\ce{N2}][\ce{H2}]}$" — hint: "The numbers in the equation matter. How many $\ce{H2}$ and $\ce{NH3}$ take part?" (b) "$\dfrac{2[\ce{NH3}]}{[\ce{N2}] \times 3[\ce{H2}]}$" — hint: "Remember HI: two HI meant $[\ce{HI}] \times [\ce{HI}]$. The numbers become powers." (c) "$\dfrac{[\ce{NH3}]^2}{[\ce{N2}][\ce{H2}]^3}$" ✔ (d) "$\dfrac{[\ce{N2}][\ce{H2}]^3}{[\ce{NH3}]^2}$" — hint: "Products go on top, reactants underneath."

### Step 5 · Size of K · explore

**Title:** A big K means mostly products

**Scene:** Equation and panel go. Left: a box (`rect` outline x 60–400, y 80–340) with 20 `counter`s: blue "A" and orange "B", the number of B set by K. Above: $\ce{A <=> B}$, $K_c = \dfrac{[B]}{[A]}$. Right: "$K_c$ = 1", "A: 10, B: 10", and a verdict ("about half and half"). A toggle picks K = 0.001 (A 20, B 0, "almost all reactant"), 1, 10 (A 2, B 18, "mostly product"), 1000 (A 0, B 20, "almost all product").

**Body:**

Take a simple reaction where A turns into B, with $K_c = [B] \div [A]$. Switch $K_c$ and watch the box settle.

When $K_c$ is large, the top of the fraction must be big: equilibrium lies to the right, with <b>mostly products</b>. When $K_c$ is tiny, it lies to the left, with mostly reactants. Around 1, there is a fair amount of both.

**Callout (insight):** For $\ce{N2 + O2 <=> 2NO}$ at 25 °C, $K_c$ is about $10^{-30}$. That is why the nitrogen and oxygen in air don't turn into nitrogen oxide.

**Changes:** `− Haber expression` · `+ box of A and B` · `+ switch: size of $K_c$`

**Metrics:** K = 1 (live: 0.001, 10, 1000) · T = — · Q = —

**Interaction:** `toggle`: "0.001", "1", "10", "1000". Counters, counts and verdict update.

### Step 6 · Your turn · technique

**Title:** Is this flask at equilibrium yet?

**Scene:** Box goes. Left: a round flask (`glass` round) at 450 °C, pale violet. Right: `panel` "Your turn" (x 330, y 60, w 450): "$\ce{H2 + I2 <=> 2HI}$, $K_c$ = 50 at 450 °C", "$[\ce{H2}]$ = 0.0020, $[\ce{I2}]$ = 0.0020, $[\ce{HI}]$ = 0.010", "$Q = \dfrac{[\ce{HI}]^2}{[\ce{H2}][\ce{I2}]} = ?$". After the answer: "$Q = 1.0 \times 10^{-4} \div 4.0 \times 10^{-6} = 25$", "$Q < K_c$: not at equilibrium", "more HI forms until Q = 50" (highlighted); an arrow "→ goes forward" (tone `result`) under the flask.

**Body:**

The same ratio, worked out for any mixture, is called the <b>reaction quotient</b>, $Q$. A flask at 450 °C holds the concentrations on the card. Work out $Q$.

After the reveal:

$Q = 0.010^2 \div (0.0020 \times 0.0020) = $ <b>25</b>. That is less than $K_c = 50$, so the mixture is not at equilibrium. It has too little HI, so the forward reaction runs faster until $Q$ rises to 50.

**Changes:** `− box` · `+ a flask and its concentrations` · `~ (after you answer) Q and the direction appear`

**Metrics:** K = 50 · T = 450 °C · Q = ? (after: 25, goes forward)

**Interaction:** `input`: "Q = …", answer 25 (tolerance 0.5). Hints: 2500 → "Square $[\ce{HI}]$ first: $0.010^2 = 0.00010$."; 1.25 or 2.5 → "Multiply the two bottom concentrations: $0.0020 \times 0.0020$."; 0.04 → "Products go on top: $[\ce{HI}]^2$ on top."; other → "Work out $0.010^2$, then divide by $0.0020 \times 0.0020$."

### Step 7 · Only temperature · insight

**Title:** Only temperature changes K

**Scene:** Flask goes. Left: `table` (x 60, y 90, columns 160, 140): "temperature" | "$K_c$"; "430 °C" | "about 54"; "450 °C" | "about 50"; "490 °C" | "about 46". Right: `panel` (x 420, y 70, w 360): "Q < K: goes forward →", "Q = K: at equilibrium", "Q > K: goes backward ←", "starting amounts: K unchanged", "temperature: K changes" (highlighted).

**Body:**

Start with any amounts you like: at 450 °C the flask always settles where the ratio is 50. Concentrations change; $K_c$ doesn't.

Change the <b>temperature</b>, though, and $K_c$ itself changes. For hydrogen iodide it is about 54 at 430 °C and about 46 at 490 °C. So a value of $K_c$ always comes with its temperature.

**Callout (warn):** Put only equilibrium concentrations into $K_c$. Starting amounts, or any other mixture, give $Q$, which tells you which way the reaction will move.

**Changes:** `− your-turn flask` · `+ K at three temperatures` · `+ Q against K`

**Metrics:** K = 54, 50, 46 · T = 430, 450, 490 °C · Q = compare with K

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: big `text` "$K_c = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}$" (size 28) at (210, 130) and $\ce{aA + bB <=> cC + dD}$ (size 18) under it. Right: `panel` "Rules" (x 420, y 60, w 360): "products on top, reactants below", "coefficients become powers", "big K: mostly products", "Q < K: forward; Q > K: backward", "K changes only with temperature".

**Body:**

- For $\ce{aA + bB <=> cC + dD}$: $K_c = \dfrac{[C]^c[D]^d}{[A]^a[B]^b}$, using equilibrium concentrations.
- The numbers in the equation become <b>powers</b>.
- Large $K_c$: mostly products. Small $K_c$: mostly reactants.
- The same ratio for any mixture is $Q$: if $Q < K_c$ the reaction goes forward, if $Q > K_c$ it goes backward.
- $K_c$ is constant at a given temperature and changes only when the temperature changes.

**Callout (next):** Next: Le Chatelier's principle. Push an equilibrium and watch which way it moves.

**Changes:** `− table and panel` · `+ the general $K_c$` · `+ rules`

**Metrics:** K = products ÷ reactants · T = fixed · Q = compare with K

## Recap

- $K_c$ = [products]^powers ÷ [reactants]^powers, at equilibrium.
- Coefficients become powers; products go on top.
- $K_c \gg 1$: equilibrium lies to the right; $K_c \ll 1$: to the left.
- $Q$ uses the same expression for any mixture: $Q < K_c$ → forward, $Q > K_c$ → backward, $Q = K_c$ → at equilibrium.
- $K_c$ depends only on temperature.

## Practice

1. Write $K_c$ for $\ce{2SO2 + O2 <=> 2SO3}$. — **Answer:** $K_c = \dfrac{[\ce{SO3}]^2}{[\ce{SO2}]^2[\ce{O2}]}$ — _Why:_ products on top, coefficients as powers.
2. At equilibrium $[\ce{H2}]$ = 0.0050, $[\ce{I2}]$ = 0.0020 and $[\ce{HI}]$ = 0.020 mol/dm³. Find $K_c$. — **Answer:** 40 — _Why:_ $0.020^2 \div (0.0050 \times 0.0020) = 4.0 \times 10^{-4} \div 1.0 \times 10^{-5} = 40$.
3. A reaction has $K_c = 10^{8}$. Is the equilibrium mixture mostly reactants or products? — **Answer:** mostly products — _Why:_ a huge K means the top of the fraction is much bigger than the bottom.
4. For $\ce{H2 + I2 <=> 2HI}$ at 450 °C ($K_c$ = 50), a mixture has $Q$ = 80. Which way does it go? — **Answer:** backward, to the left — _Why:_ $Q > K_c$, so HI breaks down until $Q$ falls to 50.
5. At 450 °C, $[\ce{H2}]$ = $[\ce{I2}]$ = 0.0040 mol/dm³ at equilibrium. Find $[\ce{HI}]$. — **Answer:** about 0.028 mol/dm³ — _Why:_ $[\ce{HI}]^2 = 50 \times 0.0040 \times 0.0040 = 8.0 \times 10^{-4}$, so $[\ce{HI}] = 0.0283$.

## Visuals needed

- `glass` round flasks with violet gas (CSS colour); `table`s of concentrations.
- `panel`s for rate working and Q against K.
- A box from `rect` with 20 `counter`s for A ⇌ B.

## Next up

`le-chatelier`: change a concentration, the pressure or the temperature, and the equilibrium shifts to undo part of the change; Q and K explain why.
