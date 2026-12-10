---
id: trig-ratios
module: 08-trigonometry
title: 'sin, cos, tan: ratios that depend on angle'
summary: Find the height of a kite you cannot reach, using one number that belongs to an angle.
level: intermediate
minutes: 9
requires: [similar-triangles, pythagoras-theorem]
curricula:
  [
    CBSE 10,
    ICSE 10,
    IGCSE (Core & Extended),
    IB MYP 4–5,
    Common Core HSG-SRT.C.6,
    Common Core HSG-SRT.C.8
  ]
---

# sin, cos, tan: ratios that depend on angle

## Why this matters

A kite flies on a 20 m string. The string makes a 35° angle with the ground. Nobody can climb up and measure the height, but you can work it out from the angle. This lesson shows why one angle is enough to know the shape of a right triangle.

## Goals

1. Name the hypotenuse, opposite and adjacent sides from a chosen angle (ticks at step 2)
2. See that a side ratio depends only on the angle, not on the triangle's size (ticks at step 4)
3. Use sin, cos and tan to find an unknown side (ticks at step 7)

## Misconceptions this lesson fixes

- **A bigger triangle has a bigger sine** → the scale slider keeps the ratio fixed at 0.574 while the sides grow, and the similar-triangles proof shows why (steps 3–4).
- **"Opposite" and "adjacent" are fixed sides of the triangle** → switching to the other acute angle swaps them (step 8).
- **SOH-CAH-TOA is the meaning** → it is shown only after the meaning, as a memory aid (step 6).

## Metrics (HUD)

| key    | label       | meaning                             |
| ------ | ----------- | ----------------------------------- |
| angle  | Angle       | the angle θ at the ground           |
| ratio  | opp ÷ hyp   | opposite side divided by hypotenuse |
| height | Kite height | the side we want                    |

## Storyboard

Coordinates: the stage is 800 × 500 px. Triangles use units with 40 px per unit and origin at stage (120, 420), y up. The angle θ sits at vertex A = (0, 0); the right angle sits at C on the ground; B is the top corner above C.

### Step 1 · The kite · problem

**Title:** How high is the kite?

**Scene:** `line` ground: horizontal from stage x 60 to 740 at y 420. `polygon` tri drawn at 0.3 scale (true sides 20 m, 16.38 m, 11.47 m; labels carry the real metres): A (0, 0), C (4.91, 0), B (4.91, 3.44) in units. Side AB labelled "20 m" (tone given), side BC labelled "?" (tone unknown). `angle` thetaA at A between AC and AB, label "35°" (tone given). `angle` rightC at C, right-angle box. `counter` kite: a small diamond shape at B. `text` q at (560, 120): "height = ?" size 32, tone unknown.

**Body:**

A kite flies on a string that is <b>20 m</b> long. The string makes an angle of 35° with the flat ground.

The kite, the point straight below it, and your hand make a triangle with a square corner. How high is the kite?

**Changes:** `+ ground` · `+ triangle with string 20 m` · `+ angle 35°` · `+ height ?`

**Metrics:** angle = 35° · ratio = ? · height = ?

### Step 2 · Name the sides · explore

**Title:** Three sides, named from the angle

**Scene:** Same triangle. The kite counter fades out. Each side gets a colour and a name label: AB "hypotenuse" (blue), BC "opposite" (orange), AC "adjacent" (green). A small eye icon (`counter` eye) sits at A, looking at the angle θ. The label "35°" becomes "θ = 35°".

**Body:**

A <b>right triangle</b> is a triangle with one square corner (90°). We pick one of its other angles and call it θ (the Greek letter "theta").

The <b>hypotenuse</b> is the longest side, across from the square corner. The <b>opposite</b> side is across from θ. The <b>adjacent</b> side touches θ and is not the hypotenuse.

**Callout (concept):** "Adjacent" means "next to". "Opposite" means "facing".

**Changes:** `~ sides coloured and named` · `− kite`

**Metrics:** angle = 35° · ratio = ? · height = ?

### Step 3 · Grow the triangle · explore

**Title:** Make the triangle bigger. What stays the same?

**Scene:** Triangle redrawn at true units (1 unit = 1 m): hypotenuse k, angle fixed at 35°, opposite = k × 0.574, adjacent = k × 0.819. `panel` calc on the right with three live lines: "hypotenuse = 6", "opposite = 3.44", "opposite ÷ hypotenuse = 0.574". Starts at k = 6.

**Body:**

Keep the angle at 35°, but make the triangle bigger or smaller. Watch the sides change.

The opposite side grows. The hypotenuse grows. But the opposite side divided by the hypotenuse stays at <b>0.574</b> every time.

**Changes:** `+ size slider` · `+ calculation panel`

**Metrics:** angle = 35° · ratio = 0.574 · height = ?

**Interaction:** `slider` bound to hypotenuse k, range 3 to 9, step 0.5. The triangle scales from A. Panel updates live: at k = 3 → opposite 1.72, ratio 0.574; at k = 6 → opposite 3.44, ratio 0.574; at k = 9 → opposite 5.16, ratio 0.574 (all to 3 d.p. for the ratio, 2 d.p. for sides).

### Step 4 · Why it stays · prove

**Title:** Why the ratio cannot change

**Scene:** Two triangles drawn on top of each other, sharing vertex A and the 35° angle: small triangle (hypotenuse 3) in light fill, big triangle (hypotenuse 6) as outline. `angle` labels on both: 35° at A, 90° at C, 55° at B. `panel` calc lines revealed one at a time: "same angles → similar triangles", "big = small × 2 (every side)", "$\dfrac{2 \times 1.72}{2 \times 3} = \dfrac{1.72}{3}$", "the ×2 cancels".

**Body:**

Both triangles have the same three angles: 35°, 90° and 55°. Triangles with the same angles are <b>similar</b>: one is a scaled copy of the other.

Scaling multiplies every side by the same number. When you divide one side by another, that number appears on top and bottom, and cancels. So the ratio depends only on the angle.

**Callout (insight):** Fix the angle, and you have fixed the shape. The size does not matter.

**Changes:** `+ second, smaller triangle` · `~ panel shows the proof`

**Metrics:** angle = 35° · ratio = 0.574 · height = ?

### Step 5 · Steeper · predict

**Title:** Make the angle steeper

**Scene:** One triangle again, hypotenuse fixed at 6. The angle θ changes from 35° to 50°: B rises from (4.91, 3.44) to (3.86, 4.60). Before the reveal, the new opposite side is drawn dashed with label "?". After the reveal: opposite = 4.60, panel "opposite ÷ hypotenuse = 0.766".

**Body:**

Keep the hypotenuse at 6, but tilt it up from 35° to 50°.

After the reveal: the kite rises, so the opposite side gets longer. The ratio goes up from 0.574 to <b>0.766</b>. A different angle gives a different ratio.

**Changes:** `~ θ 35° → 50°` · `~ opposite 3.44 → 4.60`

**Metrics:** angle = 50° · ratio = 0.766 · height = ?

**Interaction:** `predict`: "What happens to opposite ÷ hypotenuse?" Choices: "It gets bigger" (correct) · "It gets smaller" (hint: "Look at the top corner. Does it go up or down when the angle opens?") · "It stays 0.574" (hint: "Size does not change the ratio, but the angle does. The shape changed here.")

### Step 6 · Names for the ratios · insight

**Title:** Every angle has three special numbers

**Scene:** Back to θ = 35°, hypotenuse 6. `table` ratios at right with three rows: "sine: sin θ = opposite ÷ hypotenuse | 0.574", "cosine: cos θ = adjacent ÷ hypotenuse | 0.819", "tangent: tan θ = opposite ÷ adjacent | 0.700". Each row highlights its two sides in the triangle when it appears. Below the table: `text` memo "SOH · CAH · TOA" size 24, tone muted.

**Body:**

These ratios are so useful that they have names. For θ = 35°: <b>sine</b> is 0.574, <b>cosine</b> is 0.819, and <b>tangent</b> is 0.700. We write them sin 35°, cos 35° and tan 35°.

A calculator stores these numbers for every angle. "sin 35°" is one number. It is not "sin times 35".

**Callout (tip):** Now that you know what they mean, a memory aid: SOH-CAH-TOA. Sin = Opposite ÷ Hypotenuse, Cos = Adjacent ÷ Hypotenuse, Tan = Opposite ÷ Adjacent.

**Changes:** `+ table of sin, cos, tan for 35°` · `~ θ back to 35°`

**Metrics:** angle = 35° · ratio = 0.574 · height = ?

### Step 7 · Solve the kite · technique

**Title:** The height of the kite

**Scene:** Kite triangle from step 1 returns (hypotenuse labelled 20 m). The opposite side and the hypotenuse glow (the pair used by sine). `panel` calc lines, revealed one per tap: "sin 35° = opposite ÷ hypotenuse", "0.574 = h ÷ 20", "h = 20 × 0.574", "h ≈ 11.5 m". The "?" on BC becomes "11.5 m" (tone result).

**Body:**

We know the hypotenuse (20 m) and want the opposite side. Sine links exactly those two.

So $\sin 35^\circ = \dfrac{h}{20}$. Multiply both sides by 20: $h = 20 \times \sin 35^\circ \approx 20 \times 0.574 \approx 11.5$ m. The kite is about <b>11.5 m</b> high.

**Callout (tip):** Your calculator must be in degree mode (it shows D or DEG). Check that sin 30 gives 0.5.

**Changes:** `~ height ? → 11.5 m`

**Metrics:** angle = 35° · ratio = 0.574 · height = 11.5 m

### Step 8 · Stand at the other angle · explore

**Title:** Opposite and adjacent depend on the angle

**Scene:** Same triangle. The eye icon moves from A to B. The angle at B (55°) is now marked θ; the 35° mark fades. Labels swap: BC becomes "adjacent" (green), AC becomes "opposite" (orange); AB stays "hypotenuse". `panel` shows "sin 55° = AC ÷ AB = 16.38 ÷ 20 = 0.819" and "cos 35° = 0.819".

**Body:**

Now stand at the top corner, where the angle is 55°. The side that was "opposite" is now next to you, so it is <b>adjacent</b>.

The hypotenuse never changes, because it faces the square corner. The other two names depend on which angle you choose.

**Callout (warn):** Always mark your angle θ first, then name the sides. The names belong to the angle, not to the triangle.

**Changes:** `~ θ moves from A (35°) to B (55°)` · `~ opposite and adjacent labels swap`

**Metrics:** angle = 55° · ratio = 0.819 · height = 11.5 m

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Kite triangle with all three sides named from θ = 35°; the table of the three ratios beside it.

**Body:**

- In a right triangle, name the sides from your angle θ: hypotenuse, opposite, adjacent.
- Same angle → similar triangles → same side ratios, whatever the size.
- sin θ = opposite ÷ hypotenuse; cos θ = adjacent ÷ hypotenuse; tan θ = opposite ÷ adjacent.
- To find a side, pick the ratio that links what you know to what you want.

**Callout (next):** Next: exact values of sin, cos and tan for 30°, 45° and 60°, built from a square and an equilateral triangle.

**Changes:** `− panel` · `+ recap list`

**Metrics:** angle = 35° · ratio = 0.574 · height = 11.5 m

## Recap

- In a right triangle, name the sides from your angle θ: hypotenuse, opposite, adjacent.
- Same angle → similar triangles → same side ratios, whatever the size.
- sin θ = opposite ÷ hypotenuse; cos θ = adjacent ÷ hypotenuse; tan θ = opposite ÷ adjacent.
- To find a side, pick the ratio that links what you know to what you want.

## Practice

1. A right triangle has sides 3, 4 and 5. Angle A is across from the side of length 3. Find sin A, cos A and tan A. — **Answer:** 0.6, 0.8, 0.75 — _Why:_ sin A = 3/5, cos A = 4/5, tan A = 3/4.
2. A triangle with a 35° angle is made 100 times bigger. What is tan 35° now? — **Answer:** still 0.700 — _Why:_ every side is ×100, so the ×100 cancels in opposite ÷ adjacent.
3. A 5 m ladder leans on a wall at 70° to the ground. How high up the wall does it reach? — **Answer:** about 4.70 m — _Why:_ height = 5 × sin 70° ≈ 5 × 0.940 = 4.70.
4. A ramp runs 4 m along the ground and rises at 10°. How high is its top end? — **Answer:** about 0.71 m — _Why:_ tan 10° = rise ÷ 4, so rise = 4 × 0.1763 ≈ 0.71.
5. A zip line slopes down at 25° below the horizontal and covers 12 m of ground. How long is the cable? — **Answer:** about 13.2 m — _Why:_ cos 25° = 12 ÷ cable, so cable = 12 ÷ 0.9063 ≈ 13.24.

## Visuals needed

- `polygon`: right triangle with per-side colour and name labels ("hypotenuse", "opposite", "adjacent"), right-angle box, live rescale from a fixed vertex, labels that can swap with animation.
- `angle`: arc with label at a vertex; can move between vertices.
- `panel`: live lines bound to slider value (sides to 2 d.p., ratio to 3 d.p.).
- `table`: 3-row ratio table whose rows highlight sides in the triangle.
- `counter`: kite diamond and an "eye" marker showing where the viewer stands.
- `line`: ground line.

## Next up

`special-angles`: use a half-square and a half-equilateral-triangle to get exact values like sin 30° = 1/2.
