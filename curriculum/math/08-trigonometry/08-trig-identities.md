---
id: trig-identities
module: 08-trigonometry
title: sin²θ + cos²θ = 1 and friends
summary: Pythagoras on the unit circle gives a rule that holds for every single angle.
level: intermediate
minutes: 10
requires: [the-unit-circle, expanding-brackets]
curricula:
  [
    CBSE 10,
    CBSE 11,
    ICSE 10,
    IGCSE Additional Maths,
    A-level Maths (Year 1),
    IB DP Maths SL,
    Common Core HSF-TF.C.8
  ]
---

# sin²θ + cos²θ = 1 and friends

## Why this matters

Some statements about angles are true only sometimes. Others are true for every angle you could ever choose. These always-true statements, called identities, let you swap one expression for a simpler one, and they all grow from one picture.

## Goals

1. Prove sin²θ + cos²θ = 1 from the unit circle (ticks at step 4)
2. Meet sec, cosec and cot, and derive 1 + tan²θ = sec²θ (ticks at step 6)
3. Use identities to find one ratio from another, and spot fake identities (ticks at steps 8–9)

## Misconceptions this lesson fixes

- **sin(A + B) = sin A + sin B** → one counterexample, A = 30° and B = 60°, gives 1 against 1.366 (step 8, warn).
- **sin²θ means sin(θ²)** → the notation is defined as (sin θ)² before anything else (step 2).
- **The identity only works for angles under 90°** → the predict step checks 150°, where cos is negative (step 3).

## Metrics (HUD)

| key  | label         | meaning                  |
| ---- | ------------- | ------------------------ |
| sin2 | sin²θ         | the sine, squared        |
| cos2 | cos²θ         | the cosine, squared      |
| sum  | sin²θ + cos²θ | the total we are testing |

## Storyboard

Coordinates: unit circle on the left, centre stage (240, 260), radius 160 px, with `axes` from −1.3 to 1.3. `panel` on the right from stage x 480.

### Step 1 · A strange claim · problem

**Title:** Does this always give 1?

**Scene:** `text` claim at (560, 120): "sin²θ + cos²θ = 1 for every θ?" size 28. `table` tries below with columns θ | sin²θ | cos²θ | sum, one empty row "37° | ? | ? | ?".

**Body:**

Someone tells you: "Pick any angle. Square its sine, square its cosine, and add. You always get exactly 1."

That sounds too neat to be true. Is it? And if it is, <b>why</b>?

**Changes:** `+ claim` · `+ empty test table`

**Metrics:** sin2 = ? · cos2 = ? · sum = ?

### Step 2 · Test one angle · explore

**Title:** Try θ = 37°

**Scene:** Unit circle appears with `point` P at 37°: (0.799, 0.602). `panel` lines: "sin²θ means (sin θ)²", "sin 37° ≈ 0.6018 → squared ≈ 0.3622", "cos 37° ≈ 0.7986 → squared ≈ 0.6378", "0.3622 + 0.6378 = 1.0000". The first table row fills in.

**Body:**

First, notation. $\sin^2\theta$ means $(\sin\theta)^2$: find the sine, then square it. It does <b>not</b> mean the sine of θ².

At 37°: $0.6018^2 \approx 0.3622$ and $0.7986^2 \approx 0.6378$. They add to <b>1</b>. One angle is not a proof, though.

**Changes:** `+ unit circle with P at 37°` · `+ panel` · `~ table row 37° filled`

**Metrics:** sin2 = 0.3622 · cos2 = 0.6378 · sum = 1

### Step 3 · A harder test · predict

**Title:** Will it work at 150°?

**Scene:** P turns to 150°: (−0.866, 0.5). A second table row "150° | ? | ? | ?". After reveal: "150° | 0.25 | 0.75 | 1".

**Body:**

At 150°, cos θ is negative: about −0.866. Will the sum still be 1?

After the reveal: $0.5^2 + (-0.866)^2 = 0.25 + 0.75 = 1$. Squaring a negative number gives a positive one, so the <b>sign does not matter</b>.

**Changes:** `~ θ 37° → 150°` · `+ table row 150°`

**Metrics:** sin2 = 0.25 · cos2 = 0.75 · sum = 1

**Interaction:** `predict`: Choices: "Yes, still 1" (correct) · "No, the negative cos makes it less than 1" (hint: "What is (−0.866) × (−0.866)? A negative times a negative…") · "Only works below 90°" (hint: "Try it: square each value, then add.")

### Step 4 · Why: Pythagoras · prove

**Title:** The proof is a right triangle

**Scene:** P back at 37°. Dashed `segment` down to the x-axis at F. `polygon` tri OFP: legs OF = cos θ (green), FP = sin θ (orange), hypotenuse OP = 1 (blue). `panel` lines: "Pythagoras: leg² + leg² = hypotenuse²", "(cos θ)² + (sin θ)² = 1²", "sin²θ + cos²θ = 1". Then P is dragged round all four quadrants: the triangle flips with it, legs labelled with their lengths (always positive), and the sum stays 1.

**Body:**

P is at (cos θ, sin θ), and its distance from the centre is 1. The two coordinates are the legs of a right triangle, and 1 is the hypotenuse.

By Pythagoras: $\cos^2\theta + \sin^2\theta = 1^2 = 1$. This works in every quadrant, because the legs' lengths are the sizes of the coordinates, and squaring ignores the signs. So it is true for <b>every angle</b>.

**Callout (concept):** An <b>identity</b> is an equation that is true for every value of the letter, not only some.

**Changes:** `+ right triangle inside the circle` · `+ proof panel`

**Metrics:** sin2 = 0.3622 · cos2 = 0.6378 · sum = 1

**Interaction:** `drag` P around the circle. The triangle follows it into each quadrant; the panel shows sin²θ, cos²θ and the sum (always 1.0000).

### Step 5 · tan from sin and cos · derive

**Title:** tan θ = sin θ ÷ cos θ

**Scene:** Triangle stays. `panel` lines: "tan θ = opposite ÷ adjacent", "= y ÷ x", "= sin θ ÷ cos θ". At 37°: "0.6018 ÷ 0.7986 ≈ 0.7536 = tan 37°".

**Body:**

On the unit circle, tan θ = y ÷ x. And y is sin θ, x is cos θ.

So $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$, for every angle where cos θ is not 0. Check at 37°: $0.6018 \div 0.7986 \approx 0.7536$, which is tan 37°.

**Changes:** `~ panel shows the tan identity`

**Metrics:** sin2 = 0.3622 · cos2 = 0.6378 · sum = 1

### Step 6 · Three more names · derive

**Title:** sec, cosec and cot

**Scene:** `table` recips: "secant: sec θ = 1 ÷ cos θ", "cosecant: cosec θ = 1 ÷ sin θ (also written csc θ)", "cotangent: cot θ = 1 ÷ tan θ". Then `panel`: "start: sin²θ + cos²θ = 1", "divide every term by cos²θ", "tan²θ + 1 = sec²θ". At 37°: "0.5678 + 1 = 1.5678 ≈ 1.2521²" (tan 37° ≈ 0.7536, sec 37° ≈ 1.2521).

**Body:**

Three more ratios are the <b>reciprocals</b> (1 divided by) of the first three: sec θ = 1 ÷ cos θ, cosec θ = 1 ÷ sin θ, and cot θ = 1 ÷ tan θ.

Divide every part of sin²θ + cos²θ = 1 by cos²θ. Since sin ÷ cos = tan and 1 ÷ cos = sec, you get a second identity: $\tan^2\theta + 1 = \sec^2\theta$.

**Callout (tip):** Dividing by sin²θ instead gives $1 + \cot^2\theta = \text{cosec}^2\theta$. Try it.

**Changes:** `+ reciprocal table` · `~ panel derives tan²θ + 1 = sec²θ`

**Metrics:** sin2 = 0.3622 · cos2 = 0.6378 · sum = 1

### Step 7 · The "co" in cosine · insight

**Title:** sin(90° − θ) = cos θ

**Scene:** Unit circle fades. A right `polygon` tri with angle θ = 37° at A and 53° at B. Eye marker at A, then at B. Labels: from A, the vertical side is opposite; from B, the same side is adjacent. `panel`: "37° + 53° = 90°", "sin 53° = cos 37° ≈ 0.7986".

**Body:**

In a right triangle, the two smaller angles add up to 90°. So if one is θ, the other is 90° − θ. These are called <b>complementary</b> angles.

The side opposite one angle is adjacent to the other. So $\sin(90^\circ - \theta) = \cos\theta$. That is where the name comes from: <b>co</b>sine is the sine of the <b>co</b>mplement.

**Changes:** `− unit circle` · `+ right triangle with both acute angles`

**Metrics:** sin2 = 0.3622 · cos2 = 0.6378 · sum = 1

### Step 8 · A fake identity · insight

**Title:** Is sin(A + B) = sin A + sin B?

**Scene:** `text` claim "sin(A + B) = sin A + sin B ?" with A = 30°, B = 60°. `panel` two columns: left "sin(30° + 60°) = sin 90° = 1", right "sin 30° + sin 60° ≈ 0.5 + 0.866 = 1.366". A red "≠" appears between them. On a small unit circle, the heights at 30°, 60° and 90° are drawn as orange bars; stacking the 30° and 60° bars overshoots the circle.

**Body:**

It looks like brackets you can split. Test it with A = 30° and B = 60°.

Left side: sin 90° = 1. Right side: 0.5 + 0.866 ≈ 1.366. They are different. <b>One counterexample is enough</b> to show a claim is not an identity.

**Callout (warn):** sin(A + B) ≠ sin A + sin B. Brackets split over a plus sign when you multiply: 2(A + B) = 2A + 2B. Sine is not "multiply by a number", so it does not split. The same goes for cos and tan.

**Changes:** `− triangle` · `+ fake identity test` · `+ stacked height bars`

**Metrics:** sin2 = – · cos2 = – · sum = –

### Step 9 · Use it · technique

**Title:** Know sin θ, find cos θ

**Scene:** Right `polygon` tri with hypotenuse 5 and opposite 3 (angle θ at A, acute). `panel`: "sin θ = 3⁄5", "cos²θ = 1 − sin²θ = 1 − 9⁄25 = 16⁄25", "cos θ = 4⁄5 (θ acute, so positive)", "tan θ = (3⁄5) ÷ (4⁄5) = 3⁄4". The adjacent side fills in as "4".

**Body:**

Suppose θ is acute (less than 90°) and sin θ = 3⁄5. Rearrange the identity: $\cos^2\theta = 1 - \sin^2\theta = 1 - \frac{9}{25} = \frac{16}{25}$.

So cos θ = 4⁄5. It is positive because θ is in quadrant I. Then tan θ = sin θ ÷ cos θ = <b>3⁄4</b>.

**Changes:** `− fake identity` · `+ 3-4-5 triangle and panel`

**Metrics:** sin2 = 9⁄25 · cos2 = 16⁄25 · sum = 1

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Unit circle with the right triangle (cos θ, sin θ, 1) and a list of the identities.

**Body:**

- sin²θ means (sin θ)².
- sin²θ + cos²θ = 1 for every θ: Pythagoras on the unit circle.
- tan θ = sin θ ÷ cos θ.
- sec θ = 1 ÷ cos θ, cosec θ = 1 ÷ sin θ, cot θ = 1 ÷ tan θ; and tan²θ + 1 = sec²θ.
- sin(90° − θ) = cos θ.
- sin(A + B) ≠ sin A + sin B. Test a claim with one angle before trusting it.

**Callout (next):** Next: the sine and cosine rules, which solve triangles with no right angle at all.

**Changes:** `+ identity list`

**Metrics:** sin2 = 0.3622 · cos2 = 0.6378 · sum = 1

## Recap

- sin²θ means (sin θ)².
- sin²θ + cos²θ = 1 for every θ: Pythagoras on the unit circle.
- tan θ = sin θ ÷ cos θ.
- sec θ = 1 ÷ cos θ, cosec θ = 1 ÷ sin θ, cot θ = 1 ÷ tan θ; and tan²θ + 1 = sec²θ.
- sin(90° − θ) = cos θ.
- sin(A + B) ≠ sin A + sin B. Test a claim with one angle before trusting it.

## Practice

1. Work out sin²50° + cos²50° without a calculator. — **Answer:** 1 — _Why:_ it is the identity sin²θ + cos²θ = 1 with θ = 50°.
2. θ is acute and sin θ = 5⁄13. Find cos θ. — **Answer:** 12⁄13 — _Why:_ cos²θ = 1 − 25⁄169 = 144⁄169, and cos θ > 0 in quadrant I.
3. Simplify (1 − cos²θ) ÷ sin θ. — **Answer:** sin θ — _Why:_ 1 − cos²θ = sin²θ, and sin²θ ÷ sin θ = sin θ.
4. Work out sec²θ − tan²θ. — **Answer:** 1 — _Why:_ from tan²θ + 1 = sec²θ.
5. θ is in quadrant II and cos θ = −0.6. Find sin θ and tan θ. — **Answer:** sin θ = 0.8, tan θ = −4⁄3 — _Why:_ sin²θ = 1 − 0.36 = 0.64, sin is positive in quadrant II, and tan = 0.8 ÷ (−0.6).

## Visuals needed

- Unit `circle` with draggable P and an inscribed right `polygon` (legs = |cos θ|, |sin θ|, hypotenuse 1) that follows P into all four quadrants.
- `table`: test rows that fill in; reciprocal ratio table.
- `panel`: proofs and live sums to 4 d.p.
- Stacked height bars on a small unit circle to show sin 30° + sin 60° overshooting sin 90°.
- `polygon`: right triangle with an eye marker switching between the two acute angles.

## Next up

`sine-and-cosine-rules`: solve triangles that have no right angle, using sine and cosine.
