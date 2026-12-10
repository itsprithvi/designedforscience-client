---
id: product-quotient-chain-rules
module: 10-calculus
title: Product, quotient and chain rules
summary: Roll out a sheet of dough and turn some linked gears, and three big rules of calculus appear.
level: advanced
minutes: 10
requires: [power-rule, composite-and-inverse-functions]
curricula:
  [
    CBSE 12,
    ICSE 12,
    A-level Maths (Year 2),
    IB DP Maths AA SL,
    AP Calculus AB (Unit 3),
    Common Core (HS,
    + standards)
  ]
---

# Product, quotient and chain rules

## Why this matters

Real quantities are often built from other changing quantities. An area is length × width, and both may be growing. A balloon's volume depends on its radius, which depends on time. To find how fast these change, you need rules for products, fractions and functions inside functions.

## Goals

1. Derive the product rule (uv)′ = u′v + uv′ from a growing rectangle (ticks at step 3)
2. Derive the chain rule dy/dx = dy/du × du/dx from linked gears (ticks at step 6)
3. Derive the quotient rule from the other two, and use all three (ticks at step 9)

## Misconceptions this lesson fixes

- **The derivative of a product is the product of the derivatives** → the dough grows at 40 cm²/s, not 2 × 1 = 2 cm²/s (step 2, warn).
- **For (3x + 1)², only bring the 2 down: 2(3x + 1)** → the inside also changes, three times as fast as x; the gears show the missing × 3 (steps 5–7).
- **The quotient rule is a separate thing to memorise** → it is the product rule plus the chain rule (step 8).

## Metrics (HUD)

| key  | label        | meaning                          |
| ---- | ------------ | -------------------------------- |
| u    | u′           | how fast the first part changes  |
| v    | v′           | how fast the second part changes |
| rate | Overall rate | how fast the whole thing changes |

## Storyboard

Coordinates: stage 800 × 500 px. Rectangle pictures on the left, 10 px per cm, bottom-left corner at stage (80, 420). `panel` on the right from stage x 480.

### Step 1 · Rolling dough · problem

**Title:** How fast is the area growing?

**Scene:** `grid` rectangle dough (light tan), 20 cm long (200 px) and 10 cm wide (100 px), labels "u = 20 cm" along the bottom and "v = 10 cm" up the side. Arrows on the right edge "+2 cm/s" and on the top edge "+1 cm/s". `text` q: "area grows at ? cm²/s" (tone unknown).

**Body:**

You roll out a rectangle of dough. Right now it is 20 cm long and 10 cm wide. The length is growing at 2 cm per second, and the width at 1 cm per second.

The area is length × width. How fast is the <b>area</b> growing right now?

**Changes:** `+ dough rectangle 20 × 10` · `+ growth arrows` · `+ rate ?`

**Metrics:** u = 2 cm/s · v = 1 cm/s · rate = ?

### Step 2 · A tempting guess · predict

**Title:** Is it 2 × 1?

**Scene:** Three choice cards: "2 cm²/s", "30 cm²/s", "40 cm²/s". After the reveal, the dough grows for one second: new strips appear on the right (2 cm × 10 cm) and on top (20 cm × 1 cm), plus a corner (2 cm × 1 cm).

**Body:**

The length grows at 2 and the width at 1. Is the area growing at 2 × 1 = 2 cm²/s?

After the reveal: no. In one second, the right strip adds 2 × 10 = 20 cm² and the top strip adds 20 × 1 = 20 cm². That is already 40 cm², far more than 2.

**Callout (warn):** The derivative of a product is not the product of the derivatives. Each part's growth is multiplied by the <b>other</b> part's size.

**Changes:** `+ choice cards` · `+ one second of growth: two strips and a corner`

**Metrics:** u = 2 cm/s · v = 1 cm/s · rate = ?

**Interaction:** `predict`: Choices: "40 cm²/s" (correct) · "2 cm²/s" (hint: "Look at the strip along the top. It is the whole 20 cm long, growing 1 cm taller.") · "30 cm²/s" (hint: "Count the strips again: the right strip is 2 × 10, the top strip is 20 × 1.")

### Step 3 · The growing rectangle · derive

**Title:** The product rule

**Scene:** Labels switch to letters: sides u and v; strips "Δu × v" (right, orange) and "u × Δv" (top, blue); corner "Δu × Δv" (red). Δ (delta) means "a small change in". `panel` lines: "growth = vΔu + uΔv + ΔuΔv", "divide by Δt", "rate = v·(Δu⁄Δt) + u·(Δv⁄Δt) + Δu·(Δv⁄Δt)", "Δt → 0: Δu → 0, so the corner term → 0", "(uv)′ = u′v + uv′". A `slider` on Δt shrinks the strips; the corner shrinks much faster.

**Body:**

In a tiny time Δt (read "delta t", a small change in t), u grows by Δu and v grows by Δv. The added area is two strips plus a tiny corner: $v\,\Delta u + u\,\Delta v + \Delta u\,\Delta v$.

Divide by Δt and let it shrink to 0. The corner is tiny × tiny, so it vanishes. What remains is the <b>product rule</b>: $(uv)' = u'v + uv'$. For the dough: 2 × 10 + 20 × 1 = <b>40 cm²/s</b>.

**Callout (insight):** Over a whole second the area grows by 42 cm²: 20 + 20 + the 2 cm² corner. For an instant, the corner disappears.

**Changes:** `~ numbers → letters u, v, Δu, Δv` · `+ derivation panel` · `+ slider on Δt`

**Metrics:** u = 2 cm/s · v = 1 cm/s · rate = 40 cm²/s

**Interaction:** `slider` bound to Δt from 1 down to 0.01. Panel shows growth ÷ Δt: 1 → 42, 0.1 → 40.2, 0.01 → 40.02.

### Step 4 · Check it · technique

**Title:** Test the rule on x² × x³

**Scene:** `panel`: "u = x², v = x³", "u′ = 2x, v′ = 3x²", "u′v + uv′ = 2x · x³ + x² · 3x² = 2x⁴ + 3x⁴ = 5x⁴", "and x² · x³ = x⁵, whose derivative is 5x⁴ ✓". Beside it in muted text, the wrong guess: "u′ · v′ = 6x³ ✗".

**Body:**

Test the rule where you already know the answer. $x^2 \times x^3 = x^5$, and the power rule says its derivative is $5x^4$.

Product rule: $2x \cdot x^3 + x^2 \cdot 3x^2 = 2x^4 + 3x^4 = 5x^4$. It <b>matches</b>. The wrong guess, $2x \cdot 3x^2 = 6x^3$, does not.

**Changes:** `− dough` · `+ check panel`

**Metrics:** u = 2x · v = 3x² · rate = 5x⁴

### Step 5 · Linked gears · explore

**Title:** A function inside a function

**Scene:** Three `gear`s in a row, meshed: gear X (big, labelled "x"), gear U (middle, "u = 3x + 1"), gear Y (small, "y = u²"). Turning X makes U turn 3 times as fast (label "×3"), and U makes Y turn 2u times as fast (label "×2u"). `text`: "y = (3x + 1)²: u = 3x + 1 is inside the square".

**Body:**

In $y = (3x + 1)^2$, one function sits inside another: first make $u = 3x + 1$, then square it, $y = u^2$. This is a composite function.

Picture linked gears. Turning x drives u, and u drives y. u changes <b>3 times</b> as fast as x. And y changes <b>2u times</b> as fast as u, by the power rule.

**Changes:** `− panel` · `+ three linked gears with rate labels`

**Metrics:** u = du/dx = 3 · v = dy/du = 2u · rate = ?

### Step 6 · Rates multiply · derive

**Title:** The chain rule

**Scene:** The gears turn. A counter under each shows turns: X turns 1, U turns 3, Y turns 6 (shown for a fixed ratio of 2 to keep the gears simple). `panel`: "Δy⁄Δx = (Δy⁄Δu) × (Δu⁄Δx)", "the Δu's cancel, like fractions", "Δx → 0: dy⁄dx = dy⁄du × du⁄dx".

**Body:**

If U turns 3 times for each turn of X, and Y turns 2 times for each turn of U, then Y turns 3 × 2 = <b>6 times</b> for each turn of X. Rates along a chain <b>multiply</b>.

In symbols: $\dfrac{\Delta y}{\Delta x} = \dfrac{\Delta y}{\Delta u} \times \dfrac{\Delta u}{\Delta x}$, since the Δu's cancel. As the changes shrink, this becomes the <b>chain rule</b>: $\dfrac{dy}{dx} = \dfrac{dy}{du} \times \dfrac{du}{dx}$.

**Changes:** `~ gears turn with turn counters` · `+ chain rule panel`

**Metrics:** u = 3 · v = 2 · rate = 6

### Step 7 · Use the chain rule · technique

**Title:** Differentiate (3x + 1)²

**Scene:** `panel` lines: "u = 3x + 1, y = u²", "dy⁄du = 2u, du⁄dx = 3", "dy⁄dx = 2u × 3 = 6(3x + 1)", "at x = 1: 6 × 4 = 24", "check: (3x + 1)² = 9x² + 6x + 1 → 18x + 6 → 24 ✓". `plot` y = (3x + 1)² with tangent at x = 1 (point (1, 16), slope 24).

**Body:**

Outside: the derivative of $u^2$ is $2u$. Inside: the derivative of $3x + 1$ is 3. Multiply: $\dfrac{dy}{dx} = 2(3x + 1) \times 3 = 6(3x + 1)$.

At x = 1 the slope is 6 × 4 = <b>24</b>. Expanding first gives $9x^2 + 6x + 1$, with derivative $18x + 6 = 24$ at x = 1. The two ways agree.

**Callout (tip):** Work from the outside in: differentiate the outer function (leaving the inside alone), then multiply by the derivative of the inside.

**Changes:** `− gears` · `+ worked panel` · `+ graph with tangent at x = 1`

**Metrics:** u = 3 · v = 2u = 8 · rate = 24

### Step 8 · Fractions for free · derive

**Title:** The quotient rule from the other two

**Scene:** `panel` lines revealed one per tap: "$\frac{u}{v} = u \times v^{-1}$", "chain rule: $(v^{-1})' = -v^{-2} \times v'$", "product rule: $(uv^{-1})' = u'v^{-1} + u \times (-v^{-2}v')$", "$= \dfrac{u'}{v} - \dfrac{uv'}{v^2}$", "$= \dfrac{u'v - uv'}{v^2}$".

**Body:**

A fraction $\frac{u}{v}$ is a product: $u \times v^{-1}$. The chain rule gives the slope of $v^{-1}$: power rule outside ($-v^{-2}$), times the inside's rate ($v'$).

Then the product rule does the rest. Over a common bottom, you get the <b>quotient rule</b>: $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.

**Changes:** `− graph` · `+ derivation panel`

**Metrics:** u = u′ · v = v′ · rate = (u′v − uv′) ÷ v²

### Step 9 · Use the quotient rule · technique

**Title:** Differentiate x ÷ (x + 1)

**Scene:** `panel`: "u = x, v = x + 1", "u′ = 1, v′ = 1", "$\dfrac{1 \cdot (x+1) - x \cdot 1}{(x+1)^2} = \dfrac{1}{(x+1)^2}$", "at x = 1: 1⁄4 = 0.25", "table check (h = 0.0001): 0.24999". `plot` y = x ÷ (x + 1) for x from 0 to 4, tangent at (1, 0.5) with slope 0.25.

**Body:**

For $y = \dfrac{x}{x + 1}$: top u = x and bottom v = x + 1, both with derivative 1.

$\dfrac{dy}{dx} = \dfrac{1 \cdot (x + 1) - x \cdot 1}{(x + 1)^2} = \dfrac{1}{(x + 1)^2}$. At x = 1 that is <b>0.25</b>, and a table of shrinking gaps agrees.

**Callout (tip):** Order matters on top: u′v comes first, then minus uv′. Swapping them flips the sign.

**Changes:** `+ worked panel` · `+ graph with tangent at x = 1`

**Metrics:** u = 1 · v = 1 · rate = 0.25

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Growing rectangle (left), linked gears (middle), and the quotient formula (right).

**Body:**

- Product rule: $(uv)' = u'v + uv'$. Two strips grow; the tiny corner vanishes.
- The derivative of a product is not the product of derivatives.
- Chain rule: $\frac{dy}{dx} = \frac{dy}{du} \times \frac{du}{dx}$. Rates along a chain multiply, like gears.
- Quotient rule: $\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}$, from the product and chain rules.
- Check a new rule on a case you already know.

**Callout (next):** Next: where the slope is zero, a curve has a peak or a valley. Use this to find the best possible answer.

**Changes:** `+ three summary pictures`

**Metrics:** u = u′ · v = v′ · rate = –

## Recap

- Product rule: (uv)′ = u′v + uv′. Two strips grow; the tiny corner vanishes.
- The derivative of a product is not the product of derivatives.
- Chain rule: dy/dx = dy/du × du/dx. Rates along a chain multiply, like gears.
- Quotient rule: (u/v)′ = (u′v − uv′) ÷ v², from the product and chain rules.
- Check a new rule on a case you already know.

## Practice

1. Use the product rule to differentiate x²(x + 1). — **Answer:** 3x² + 2x — _Why:_ 2x(x + 1) + x² × 1 = 2x² + 2x + x².
2. Differentiate (2x + 5)³. — **Answer:** 6(2x + 5)² — _Why:_ outside 3(2x + 5)², inside 2, multiply.
3. Find the slope of y = (x² + 1)³ at x = 1. — **Answer:** 24 — _Why:_ 3(x² + 1)² × 2x = 3 × 4 × 2 = 24.
4. Use the quotient rule on 1 ÷ x², and check with the power rule. — **Answer:** −2 ÷ x³ — _Why:_ (0 × x² − 1 × 2x) ÷ x⁴ = −2x ÷ x⁴ = −2x⁻³, which matches the power rule on x⁻².
5. A ripple's radius grows at 3 cm/s. How fast is the circle's area (πr²) growing when r = 10 cm? — **Answer:** 60π ≈ 188.5 cm²/s — _Why:_ dA/dt = dA/dr × dr/dt = 2πr × 3 = 2π × 10 × 3.

## Visuals needed

- `grid`: growing rectangle with two coloured strips and a corner piece, driven by a Δt slider.
- `gear` (new): a toothed gear with a label and a turn counter; several gears mesh and turn at fixed ratios, showing "×3" style rate labels between them.
- `panel`: derivations with KaTeX fractions, revealed line by line.
- `plot` with a tangent at a chosen point and a slope label.
- Choice cards for `predict`.

## Next up

`maxima-and-minima`: where the derivative is zero, a curve has a peak or a valley, and we can find the best design.
