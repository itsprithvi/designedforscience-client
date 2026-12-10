---
id: inverse-trig-functions
module: 08-trigonometry
title: Inverse trig functions
summary: Turn a ratio back into an angle, and find out why the calculator picks only one answer.
level: intermediate
minutes: 10
requires: [trig-graphs, composite-and-inverse-functions]
curricula:
  [
    CBSE 12,
    ICSE 12,
    IGCSE Additional Maths,
    A-level Maths (Year 2),
    IB DP Maths AA,
    Common Core HSF-TF.B.6,
    Common Core HSF-TF.B.7
  ]
---

# Inverse trig functions

## Why this matters

Building rules say a wheelchair ramp must not be too steep. You can measure the ramp's rise and its length along the ground, but you need the angle. Going from a ratio back to an angle needs a reverse machine, and that machine has one surprise.

## Goals

1. Use sin⁻¹, cos⁻¹ and tan⁻¹ to find an angle from a ratio (ticks at step 2)
2. Explain why each inverse gives only one angle, from a restricted piece of the graph (ticks at step 5)
3. Read the graphs, domains and ranges of the inverse functions (ticks at step 7)

## Misconceptions this lesson fixes

- **sin⁻¹x means 1 ÷ sin x** → (sin 30°)⁻¹ = 2 but sin⁻¹(0.5) = 30°; the −1 means "undo" (step 3, warn).
- **sin⁻¹(sin θ) always gives θ back** → sin⁻¹(sin 150°) = 30° (step 8).
- **The calculator's angle is the only solution** → the sine graph crosses y = 0.5 again and again (step 4).

## Metrics (HUD)

| key   | label        | meaning                          |
| ----- | ------------ | -------------------------------- |
| ratio | Ratio        | the value going into the inverse |
| angle | Angle        | the angle that comes out         |
| range | Output range | the angles the inverse can give  |

## Storyboard

Coordinates: stage 800 × 500 px. Graph `axes`: θ from −360° to 360° along x (stage x 60 → 740), y from −1.5 to 1.5 (90 px per unit), origin at stage (400, 260).

### Step 1 · The ramp · problem

**Title:** How steep is the ramp?

**Scene:** `polygon` ramp: right triangle with ground side "12 m" and rise "1 m"; `angle` at the bottom labelled "?". `text` q: "θ = ?" (tone unknown). A small `text` note: "tan θ = 1 ÷ 12 ≈ 0.0833".

**Body:**

A wheelchair ramp rises 1 m over 12 m of ground. Many building rules ask for a gentle slope, so you need the angle.

You know $\tan\theta = \dfrac{1}{12} \approx 0.0833$. But that is a ratio, not an angle. How do you go <b>backwards</b> from the ratio to θ?

**Changes:** `+ ramp triangle` · `+ θ = ?`

**Metrics:** ratio = 0.0833 · angle = ? · range = ?

### Step 2 · A reverse machine · explore

**Title:** tan⁻¹ undoes tan

**Scene:** `machine` fwd: input "θ" → rule "tan" → output "ratio". Below it, `machine` back pointing the other way: input "0.0833" → rule "tan⁻¹" → output "?". After the step's reveal, output "≈ 4.76°". The ramp angle label updates to "4.76°".

**Body:**

The tan machine takes an angle and gives a ratio. The <b>inverse tangent</b> machine runs backwards: it takes a ratio and gives the angle. We write it $\tan^{-1}$ (or arctan).

$\theta = \tan^{-1}(0.0833) \approx 4.76^\circ$. In the same way, $\sin^{-1}$ (arcsin) undoes sin and $\cos^{-1}$ (arccos) undoes cos.

**Callout (concept):** An inverse function undoes a function: if tan θ = r, then θ = tan⁻¹ r.

**Changes:** `+ forward machine` · `+ reverse machine` · `~ θ ? → 4.76°`

**Metrics:** ratio = 0.0833 · angle = 4.76° · range = ?

### Step 3 · Not "one over" · predict

**Title:** What is sin⁻¹(0.5)?

**Scene:** Ramp removed. `text` big: "sin⁻¹(0.5) = ?". Three choice cards. After the reveal: unit `circle` small at right with P at 30°, height 0.5 marked. Beside it, a second line: "(sin 30°)⁻¹ = 1 ÷ 0.5 = 2" in muted tone, with "≠" between.

**Body:**

Which angle has a sine of 0.5?

After the reveal: <b>30°</b>, because sin 30° = 0.5. The little −1 means "undo", as for any inverse function. It does not mean "1 divided by".

**Callout (warn):** sin⁻¹x is not 1 ÷ sin x. Write (sin x)⁻¹ if you really mean 1 ÷ sin x.

**Changes:** `− ramp` · `+ question and choices` · `+ unit circle at 30°` · `+ comparison with (sin 30°)⁻¹ = 2`

**Metrics:** ratio = 0.5 · angle = 30° · range = ?

**Interaction:** `predict`: Choices: "30°" (correct) · "2" (hint: "That is 1 ÷ 0.5. The −1 here means 'undo sin'. Which angle has sine 0.5?") · "0.5" (hint: "That is the ratio you started with. The answer should be an angle.")

### Step 4 · Too many answers · explore

**Title:** Which angle? There are lots

**Scene:** Unit circle fades. `plot` y = sin θ from −360° to 360°. Dashed `line` y = 0.5. `dot`s at every crossing on screen: −330°, −210°, 30°, 150°, each labelled. An arrow at the right edge reads "390°, 510°, … off-screen". On a small unit circle inset, P at 30° and at 150° both show height 0.5.

**Body:**

But 30° is not the only angle with sine 0.5. So is 150°, its mirror image on the unit circle. So are 390°, −210°, and infinitely many more.

A function must give <b>exactly one output</b> for each input. A machine that answered "30°, 150°, 390°, …" would not be a function.

**Changes:** `+ sine graph` · `+ line y = 0.5` · `+ crossing dots`

**Metrics:** ratio = 0.5 · angle = 30°, 150°, … · range = ?

### Step 5 · Keep one piece · derive

**Title:** Restrict the graph so each height appears once

**Scene:** The sine graph dims except the piece from −90° to 90°, which stays bright orange. That piece rises steadily from −1 to 1. The y = 0.5 line now crosses the bright piece once, at 30°. A horizontal `slider`-driven line can move from y = −1 to 1 and always crosses the bright piece exactly once.

**Body:**

The fix: keep only one piece of the sine graph, the piece from −90° to 90°. On it, sine climbs steadily from −1 to 1 and hits <b>every height exactly once</b>.

Now each ratio has one angle, so the reverse machine is a true function. So $\sin^{-1}$ always answers between −90° and 90° (−π⁄2 to π⁄2). This one answer is called the <b>principal value</b>.

**Changes:** `~ sine graph dimmed except −90° to 90°`

**Metrics:** ratio = 0.5 · angle = 30° · range = −90° to 90°

**Interaction:** `slider` bound to a height k from −1 to 1. A horizontal line y = k crosses the bright piece at one point; the metric shows sin⁻¹ k in degrees (1 d.p.). At k = 0.5 → 30°, k = 1 → 90°, k = −1 → −90°.

### Step 6 · The graph of sin⁻¹ · explore

**Title:** Reflect the piece in y = x

**Scene:** `axes` switch to equal scales in radians: x from −2 to 2, y from −2 to 2. The bright piece y = sin x for x from −π⁄2 to π⁄2. Dashed `line` y = x. The piece reflects across y = x to form `plot` y = sin⁻¹ x, from (−1, −π⁄2) to (1, π⁄2). Labels: "domain: −1 to 1", "range: −π⁄2 to π⁄2".

**Body:**

The graph of an inverse is the original graph <b>reflected in the line y = x</b>, because inputs and outputs swap.

So $y = \sin^{-1}x$ starts at (−1, −π⁄2) and rises to (1, π⁄2). It only takes inputs from −1 to 1, because a sine is never bigger than 1 or smaller than −1. So sin⁻¹(2) has no value.

**Changes:** `~ axes in radians, equal scale` · `+ line y = x` · `+ reflected graph y = sin⁻¹ x`

**Metrics:** ratio = – · angle = – · range = −π⁄2 to π⁄2

### Step 7 · cos⁻¹ and tan⁻¹ · insight

**Title:** Each inverse keeps a different piece

**Scene:** `table` inv: rows "sin⁻¹: input −1 to 1 → output −90° to 90°", "cos⁻¹: input −1 to 1 → output 0° to 180°", "tan⁻¹: any input → output between −90° and 90°". Three mini plots beside the rows: cos on 0°–180° (falling once from 1 to −1), and tan on −90° to 90° (rising through every value). Each mini plot shows its reflected inverse beside it.

**Body:**

Cosine repeats too, so it also keeps one piece: from 0° to 180°, where it falls once from 1 to −1. So $\cos^{-1}$ answers between 0° and 180°.

Tangent keeps the piece strictly between −90° and 90°. There it rises once through every number, however big or small. So $\tan^{-1}$ accepts <b>any</b> number and answers strictly between −90° and 90°.

**Callout (tip):** Example: cos⁻¹(−0.5) = 120°, which is inside 0° to 180°. And tan⁻¹(1) = 45°.

**Changes:** `− big graph` · `+ table of the three inverses` · `+ mini plots`

**Metrics:** ratio = – · angle = – · range = depends on the inverse

### Step 8 · Undo, but not quite · predict

**Title:** What is sin⁻¹(sin 150°)?

**Scene:** Two `machine`s chained: "150°" → sin → "0.5" → sin⁻¹ → "?". Unit circle inset: P at 150° and its mirror at 30°, both at height 0.5. After reveal, output "30°".

**Body:**

Feed 150° into sin, then feed the answer into sin⁻¹. Do you get 150° back?

After the reveal: sin 150° = 0.5, and sin⁻¹(0.5) is the principal value, <b>30°</b>. sin⁻¹ can only answer between −90° and 90°, so it cannot give 150°. To find all angles, use the graph or the unit circle: here 30° and 180° − 30° = 150°.

**Changes:** `+ chained machines` · `+ inset circle with 150° and 30°`

**Metrics:** ratio = 0.5 · angle = 30° · range = −90° to 90°

**Interaction:** `predict`: Choices: "30°" (correct) · "150°" (hint: "sin⁻¹ only answers between −90° and 90°. Which angle in that range has sine 0.5?") · "0.5" (hint: "0.5 is the ratio in the middle of the chain. The last machine turns it back into an angle.")

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The three reverse machines side by side, each with its output range, and the ramp with θ ≈ 4.76°.

**Body:**

- sin⁻¹, cos⁻¹, tan⁻¹ turn a ratio back into an angle. The −1 means "undo", not "1 ÷".
- Trig functions repeat, so each inverse keeps one piece of the graph and gives one principal value.
- sin⁻¹: −90° to 90°. cos⁻¹: 0° to 180°. tan⁻¹: between −90° and 90°, for any input.
- sin⁻¹ and cos⁻¹ only accept inputs from −1 to 1.
- For every solution, use the graph or the unit circle as well as the calculator.

**Callout (next):** You have finished trigonometry. Next, cos⁻¹ returns in the dot product, where it finds the angle between two arrows.

**Changes:** `+ summary machines` · `+ ramp`

**Metrics:** ratio = 0.0833 · angle = 4.76° · range = −90° to 90°

## Recap

- sin⁻¹, cos⁻¹, tan⁻¹ turn a ratio back into an angle. The −1 means "undo", not "1 ÷".
- Trig functions repeat, so each inverse keeps one piece of the graph and gives one principal value.
- sin⁻¹: −90° to 90°. cos⁻¹: 0° to 180°. tan⁻¹: between −90° and 90°, for any input.
- sin⁻¹ and cos⁻¹ only accept inputs from −1 to 1.
- For every solution, use the graph or the unit circle as well as the calculator.

## Practice

1. Find sin⁻¹(1). — **Answer:** 90° (π⁄2) — _Why:_ sin 90° = 1, and 90° is inside −90° to 90°.
2. Find cos⁻¹(−0.5). — **Answer:** 120° (2π⁄3) — _Why:_ cos 120° = −0.5, and 120° is inside 0° to 180°.
3. Find (sin 30°)⁻¹ and sin⁻¹(0.5). — **Answer:** 2 and 30° — _Why:_ the first is 1 ÷ 0.5; the second asks which angle has sine 0.5.
4. A 4 m ladder reaches 3.5 m up a wall. What angle does it make with the ground? — **Answer:** about 61.0° — _Why:_ sin θ = 3.5 ÷ 4 = 0.875, so θ = sin⁻¹(0.875) ≈ 61.04°.
5. Find cos⁻¹(cos 300°). — **Answer:** 60° — _Why:_ cos 300° = 0.5, and the angle in 0° to 180° with cosine 0.5 is 60°.

## Visuals needed

- `machine`: forward and reverse function machines; two machines chained.
- `plot`: sine graph with a highlighted restricted piece; horizontal test line driven by a slider; reflection of a curve in y = x (animated flip).
- `axes`: degree and radian modes, equal scales for reflection.
- `table` with mini `plot`s per row for sin⁻¹, cos⁻¹, tan⁻¹.
- Small unit `circle` inset showing two points at the same height.
- `polygon`: ramp triangle with angle label.

## Next up

`dot-product`: the dot product gives the cosine of the angle between two arrows, and cos⁻¹ turns it back into the angle.
