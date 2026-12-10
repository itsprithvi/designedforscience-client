---
id: dot-product
module: 09-sequences-vectors-matrices
title: The dot product as projection
summary: Measure how much one arrow points along another by looking at its shadow.
level: advanced
minutes: 10
requires: [vectors, trig-ratios]
curricula: [CBSE 12, ISC 12, A-level Further Maths, IB DP AA HL 3.13, Common Core HSN-VM (+)]
---

# The dot product as projection

## Why this matters

You pull a suitcase with a rope that slopes upward. Only part of your pull moves the suitcase forward; the rest lifts. How much is "the forward part"? The dot product answers that, and it also tells you instantly when two directions are at right angles.

## Goals

1. Find the shadow (projection) of one vector on another (ticks at step 2)
2. Define $\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}|\,|\mathbf{b}| \cos\theta$ (ticks at step 3)
3. Know that perpendicular vectors have dot product 0 (ticks at step 4)
4. Prove $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2$ (ticks at step 7)

## Misconceptions this lesson fixes

- **"The dot product of two vectors is a vector, $(a_1b_1, a_2b_2)$"** → it measures one thing, how much they point together, so it is a single number (step 7).
- **"A dot product of 0 means one of the vectors is zero"** → perpendicular arrows cast no shadow on each other (step 4).

## Metrics (HUD)

| key    | label   | meaning                               |
| ------ | ------- | ------------------------------------- |
| angle  | Angle θ | angle between the two arrows          |
| shadow | Shadow  | length of a's shadow along b (signed) |
| dot    | a · b   | the dot product                       |

## Storyboard

### Step 1 · The question · problem

**Title:** How much of the pull moves the suitcase?

**Scene:** `axes` x −3 to 6, y −2 to 5, unit 50 px, origin at (250, 340). A suitcase icon (`counter`) at the origin on the ground (x-axis). A rope `vector` a from (0, 0) to (4, 3) labelled "pull $\begin{pmatrix} 4 \\ 3 \end{pmatrix}$, strength 5", tone `given`. A dashed arrow along the ground labelled "forward part = ?".

**Body:**

You pull a suitcase with a rope. Your pull is the vector $\begin{pmatrix} 4 \\ 3 \end{pmatrix}$: its strength (length) is $\sqrt{16 + 9} = 5$. The ground runs along the x-axis.

Part of your pull drags the suitcase <b>forward</b>; part of it lifts. How big is the forward part?

**Changes:** `+ axes` · `+ suitcase` · `+ pull vector` · `+ "forward part = ?"`

**Metrics:** angle = ? · shadow = ? · dot = ?

### Step 2 · Shadows · explore

**Title:** Shine a light straight down

**Scene:** A light icon above, with parallel light rays dropping straight down onto the x-axis (perpendicular to the ground). The shadow of a appears as a thick `segment` on the x-axis from 0 to 4 (tone `result`), labelled "shadow = 4". A dashed drop line from (4, 3) to (4, 0) with a right-angle mark.

**Body:**

Shine a light at right angles to the ground. The rope's <b>shadow</b> on the ground is exactly the forward part of the pull: <b>4</b>.

This shadow is called the <b>projection</b> of $\mathbf{a}$ onto the ground's direction. The other part, 3, points straight up and casts no shadow.

**Changes:** `+ light rays` · `+ shadow segment` · `+ drop line`

**Metrics:** angle = ? · shadow = 4 · dot = ?

### Step 3 · Name it · derive

**Title:** Shadow × length = dot product

**Scene:** Ground direction drawn as a second `vector` b along the x-axis, from (0, 0) to (1, 0), tone `given2`. `angle` arc θ between a and b. The right triangle (0, 0), (4, 0), (4, 3) shaded; `panel`: "shadow = $|\mathbf{a}| \cos\theta$ = $5 \times \tfrac45 = 4$", "$\mathbf{a} \cdot \mathbf{b} = (\text{shadow of } \mathbf{a} \text{ on } \mathbf{b}) \times |\mathbf{b}|$", "$\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}|\,|\mathbf{b}| \cos\theta$".

**Body:**

In the right triangle, the shadow is the side next to θ and $|\mathbf{a}|$ is the hypotenuse. So the shadow is $|\mathbf{a}| \cos\theta$. Here $\cos\theta = \tfrac45$, so the shadow is 4 (θ is about 36.9°).

The <b>dot product</b> $\mathbf{a} \cdot \mathbf{b}$ is that shadow times the length of $\mathbf{b}$: <b>$\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}|\,|\mathbf{b}| \cos\theta$</b>. Here $|\mathbf{b}| = 1$, so $\mathbf{a} \cdot \mathbf{b} = 4$.

**Callout (insight):** $|\mathbf{a}|\,|\mathbf{b}| \cos\theta$ reads the same both ways, so $\mathbf{a} \cdot \mathbf{b} = \mathbf{b} \cdot \mathbf{a}$: the shadow of $\mathbf{b}$ on $\mathbf{a}$, times $|\mathbf{a}|$, gives the same number.

**Changes:** `+ vector b` · `+ angle θ` · `+ shaded triangle` · `+ panel`

**Metrics:** angle ≈ 36.9° · shadow = 4 · dot = 4

### Step 4 · Predict · predict

**Title:** What if the rope points straight up?

**Scene:** a rotates up to $\begin{pmatrix} 0 \\ 5 \end{pmatrix}$ (straight up). The light rays still fall straight down. The shadow segment shrinks to "?".

**Body:**

Now you pull straight upwards, at 90° to the ground. What is the dot product of the pull with the ground direction?

**Changes:** `~ a turns to point straight up` · `~ shadow → ?`

**Metrics:** angle = 90° · shadow = ? · dot = ?

**Interaction:** `predict`: "When the vectors are at 90°, $\mathbf{a} \cdot \mathbf{b}$ is…" Choices: **0** (correct), 5, 1. Hints: 5 → "That is the length of the pull. How long is its shadow on the ground?" · 1 → "That is the length of b. Look at the shadow of a." Reveal: shadow shrinks to a dot; dot = 0; `text` "perpendicular ⇔ $\mathbf{a} \cdot \mathbf{b} = 0$".

### Step 5 · Signs · insight

**Title:** Forwards, nothing, backwards

**Scene:** `slider` for the angle of a (0° to 180°), with |a| = 5. The shadow segment shows on the x-axis: positive and tone `result` for angles under 90°, a dot at 90°, and pointing left in tone `error` (labelled negative) over 90°. The dot metric updates.

**Body:**

Turn the rope. While it leans forwards (angle under 90°), the shadow points forwards: the dot product is <b>positive</b>. At 90° there is no shadow: <b>zero</b>.

Lean it backwards (angle over 90°) and the shadow points the <b>wrong way</b>. We count it as negative, so the dot product is <b>negative</b>: the pull is working against the forward direction.

**Changes:** `+ angle slider` · `~ shadow tone by sign`

**Metrics:** angle = (slider) · shadow = (slider) · dot = (slider)

**Interaction:** `slider` bound to the angle of a (0°–180°): shadow, sign and dot update.

### Step 6 · Shadows add · prove

**Title:** The shadow of a path is the sum of the shadows

**Scene:** A slanted line L through the origin (direction $\begin{pmatrix} 2 \\ 1 \end{pmatrix}$). Vector u from (0, 0) to (1, 2), then v from (1, 2) to (3, 2) tip to tail, and u + v from (0, 0) to (3, 2). Light rays fall at right angles onto L. The shadow of u (tone `given`) and the shadow of v (tone `given2`) sit end to end along L, and together exactly cover the shadow of u + v (tone `result`).

**Body:**

Walk along $\mathbf{u}$ and then $\mathbf{v}$. Your shadow on the line walks along with you, so the shadow of the whole trip is the shadow of the first part plus the shadow of the second.

So <b>shadows add</b>: $(\mathbf{u} + \mathbf{v}) \cdot \mathbf{a} = \mathbf{u} \cdot \mathbf{a} + \mathbf{v} \cdot \mathbf{a}$. Stretching an arrow stretches its shadow too: $(k\mathbf{u}) \cdot \mathbf{a} = k(\mathbf{u} \cdot \mathbf{a})$.

**Changes:** `− slider` · `+ slanted line L` · `+ u, v, u + v and their shadows`

**Metrics:** angle = — · shadow = — · dot = —

### Step 7 · The component formula · derive

**Title:** Multiply matching parts, then add

**Scene:** Back to axes. Vector a = $\begin{pmatrix} a_1 \\ a_2 \end{pmatrix}$ shown as $\begin{pmatrix} 2 \\ 1 \end{pmatrix}$; b = $\begin{pmatrix} 1 \\ 3 \end{pmatrix}$ split into $1 \times \mathbf{i}$ (along x) then $3 \times \mathbf{j}$ (up), where $\mathbf{i} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $\mathbf{j} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ are drawn as short unit arrows. `panel`: "$\mathbf{b} = b_1\mathbf{i} + b_2\mathbf{j}$", "$\mathbf{b} \cdot \mathbf{a} = b_1(\mathbf{i} \cdot \mathbf{a}) + b_2(\mathbf{j} \cdot \mathbf{a})$", "$\mathbf{i} \cdot \mathbf{a} = a_1$, $\mathbf{j} \cdot \mathbf{a} = a_2$", "$\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2$".

**Body:**

Let $\mathbf{i}$ and $\mathbf{j}$ be arrows of length 1 along the x- and y-axes. Any $\mathbf{b}$ is $b_1$ steps of $\mathbf{i}$ then $b_2$ steps of $\mathbf{j}$. Shadows add, so $\mathbf{b} \cdot \mathbf{a} = b_1(\mathbf{i} \cdot \mathbf{a}) + b_2(\mathbf{j} \cdot \mathbf{a})$.

And $\mathbf{a} \cdot \mathbf{i}$ is the shadow of $\mathbf{a}$ on the x-axis, times 1: that is $a_1$. Likewise $\mathbf{a} \cdot \mathbf{j} = a_2$. So <b>$\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2$</b>.

**Callout (warn):** The answer is one <b>number</b>, not a vector. $\begin{pmatrix} 2 \\ 1 \end{pmatrix} \cdot \begin{pmatrix} 1 \\ 3 \end{pmatrix} = 2 + 3 = 5$, not $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$.

**Changes:** `− line L` · `+ unit arrows i, j` · `+ b split into steps` · `+ panel`

**Metrics:** angle = ? · shadow = ? · dot = 5

### Step 8 · Find an angle · technique

**Title:** Two formulas, one angle

**Scene:** a = $\begin{pmatrix} 2 \\ 1 \end{pmatrix}$ and b = $\begin{pmatrix} 1 \\ 3 \end{pmatrix}$ from the origin with the angle arc between them. `panel`: "$\mathbf{a} \cdot \mathbf{b} = 2 \times 1 + 1 \times 3 = 5$", "$|\mathbf{a}| = \sqrt5$, $|\mathbf{b}| = \sqrt{10}$", "$\cos\theta = \dfrac{5}{\sqrt5 \times \sqrt{10}} = \dfrac{5}{\sqrt{50}} \approx 0.707$", "$\theta = 45°$".

**Body:**

Now you have two ways to get the same number. The components give $\mathbf{a} \cdot \mathbf{b} = 5$. The shadow formula says it also equals $\sqrt5 \times \sqrt{10} \times \cos\theta$.

So $\cos\theta = \dfrac{5}{\sqrt{50}} \approx 0.707$, and the angle between the arrows is <b>45°</b>, without a protractor.

**Changes:** `− unit arrows` · `+ angle arc` · `~ panel`

**Metrics:** angle = 45° · shadow ≈ 1.58 (= $\sqrt5 \cos 45° = 5 \div \sqrt{10}$) · dot = 5

**Interaction:** `input`: "Are $\begin{pmatrix} 2 \\ -1 \end{pmatrix}$ and $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ perpendicular? Type their dot product." Answer 0 (tolerance 0).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The suitcase picture: pull $\begin{pmatrix} 4 \\ 3 \end{pmatrix}$, its shadow 4 on the ground, and `text` "$\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos\theta = a_1b_1 + a_2b_2$".

**Body:**

- The <b>projection</b> (shadow) of $\mathbf{a}$ on $\mathbf{b}$'s direction has length $|\mathbf{a}| \cos\theta$.
- $\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}|\,|\mathbf{b}| \cos\theta$: shadow times length. It is a number.
- Shadows add, which gives $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2$.
- Positive: pointing together. Zero: perpendicular. Negative: pointing apart.

**Callout (next):** Next: step into 3D, where a new product of two vectors gives an arrow standing at right angles to both.

**Changes:** `− panel` · `~ back to suitcase picture`

**Metrics:** angle ≈ 36.9° · shadow = 4 · dot = 4

## Recap

- Shadow of $\mathbf{a}$ along $\mathbf{b}$: $|\mathbf{a}|\cos\theta$ (negative if it points backwards).
- $\mathbf{a} \cdot \mathbf{b} = |\mathbf{a}|\,|\mathbf{b}|\cos\theta = a_1b_1 + a_2b_2$.
- $\mathbf{a} \cdot \mathbf{b} = 0$ exactly when the (non-zero) vectors are perpendicular.
- $\cos\theta = \dfrac{\mathbf{a} \cdot \mathbf{b}}{|\mathbf{a}|\,|\mathbf{b}|}$ finds the angle between vectors.

## Practice

1. Work out $\begin{pmatrix} 3 \\ 2 \end{pmatrix} \cdot \begin{pmatrix} 1 \\ 4 \end{pmatrix}$. — **Answer:** 11 — _Why:_ $3 \times 1 + 2 \times 4 = 3 + 8 = 11$.
2. Are $\begin{pmatrix} 2 \\ -1 \end{pmatrix}$ and $\begin{pmatrix} 1 \\ 2 \end{pmatrix}$ perpendicular? — **Answer:** Yes — _Why:_ $2 \times 1 + (-1) \times 2 = 0$.
3. How long is the shadow of $\begin{pmatrix} 3 \\ 4 \end{pmatrix}$ on the x-axis, and what is $\begin{pmatrix} 3 \\ 4 \end{pmatrix} \cdot \begin{pmatrix} 5 \\ 0 \end{pmatrix}$? — **Answer:** 3; 15 — _Why:_ the shadow is the across part, 3; the dot product is $3 \times 5 + 4 \times 0 = 15$ (shadow 3 × length 5).
4. Find the angle between $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ and $\begin{pmatrix} 1 \\ 1 \end{pmatrix}$. — **Answer:** 45° — _Why:_ dot product 1, lengths 1 and $\sqrt2$, so $\cos\theta = \tfrac{1}{\sqrt2} \approx 0.707$.
5. A rope pulls a box with force $\begin{pmatrix} 6 \\ 2 \end{pmatrix}$ while the box slides along $\begin{pmatrix} 4 \\ 0 \end{pmatrix}$. Work done = force · movement. How much work is done? — **Answer:** 24 — _Why:_ $6 \times 4 + 2 \times 0 = 24$; only the forward part of the force (6) does work over the distance 4.

## Visuals needed

- `axes`, unit 50 px.
- `vector`: rotatable (angle slider), with labels in column form; unit arrows $\mathbf{i}$, $\mathbf{j}$; a vector split into steps along the axes.
- New: `projection`: given a vector and a line (or another vector), draws parallel light rays perpendicular to the line, the dashed drop from the tip, a right-angle mark, and the shadow segment on the line; shadow coloured by sign (positive `result`, negative `error`), shrinking to a dot at 90°.
- `angle`: arc θ between two vectors with live degree label.
- `polygon`: shaded right triangle.
- `counter`: suitcase and lamp icons.
- `slider`, `input`, `predict` as described.

## Next up

`cross-product-and-3d-vectors`: vectors in three dimensions, and a product that builds a perpendicular arrow from two vectors.
