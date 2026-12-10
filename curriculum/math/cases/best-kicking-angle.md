---
id: best-kicking-angle
module: cases
category: sport
uses: [trig-ratios, inverse-trig-functions, maxima-and-minima]
title: Where should the kicker stand?
summary: A rugby kicker may stand anywhere on one line. Use tan, inverse tan and the top of a curve to find the spot where the posts look widest.
level: advanced
minutes: 7
requires: []
---

# Where should the kicker stand?

## Why this matters

After a try in rugby, the kicker chooses how far back to place the ball. Too close and the posts are almost in a line; too far and they look tiny. Somewhere in between the gap looks widest. Trigonometry gives the angle at every spot, and the top of its graph gives the best one.

## Metrics (HUD)

| key   | label         | meaning                                             |
| ----- | ------------- | --------------------------------------------------- |
| dist  | Distance back | how far back from the goal line the ball is         |
| angle | Angle         | the angle between the two posts, seen from the ball |
| best  | Best spot     | the distance with the widest angle                  |

## Storyboard

Rugby field (top view, 12 scene units per metre): grass (`rect`, teal) with a darker in-goal strip above the goal line, which runs along y 50 from x 20 to 440. The posts are `circle`s at x 166.4 (far post, 17.8 m from the kick line) and x 233.6 (near post, 12.2 m from it), joined by a crossbar `segment`. The try was scored at x 380; the kick line is a dashed `segment` straight back from it (x 380, y 50 to 425). A dashed 22 m line across at y 314. The ball (`counter`, accent) sits on the kick line at y = 50 + 12d, with the kicker (`counter` person) beside it. Sight lines (`segment`s) run from the ball to each post, with an `angle` between them.

Football scene (20 scene units per metre): goal line at y 70, goal centred at x 230 (posts at x 156.8 and 303.2), a `rect` net behind it, the 5.5 m goal area (`rect`), the penalty spot at y 290.

Graph: `axes` at x 480, y 70, 290 × 240: distance 0–30 m across, angle 0–12° up.

### Step 1 · The kick · problem

**Title:** Where should the kicker stand?

**Scene:** Rugby field. A cross "try" at x 380 on the goal line. The kick line runs back from it. The kicker and ball stand on it with a big "?" beside them. Labels "12.2 m" and "5.6 m" along the goal line (try to near post, between the posts).

**Body:**

In rugby, a <b>try</b> is scored by touching the ball down over the goal line. Then the team gets a kick at the posts. The kicker may place the ball anywhere on a line straight back from where the try was scored.

This try was scored 12.2 m to the side of the nearer post. The posts are 5.6 m apart. Where on the line should the kicker put the ball?

**Changes:** `+ goal line and posts` · `+ try mark` · `+ kick line` · `+ kicker "?"`

**Metrics:** dist = ? · angle = ? · best = ?

### Step 2 · A penalty · derive

**Title:** How much of the goal can you see?

**Scene:** Football scene. The ball on the penalty spot; sight lines to both posts; the `angle` between them, "36.8°". The right half is shaded as a right triangle (`polygon`) with "3.66 m" along the goal line and "11 m" down the middle. A `panel` at the right: "$\tan(\text{half}) = 3.66 \div 11$", "$\approx 0.333$", "half $= \tan^{-1}(0.333) \approx 18.4^\circ$", "whole $\approx 36.8^\circ$".

**Body:**

Start with a football penalty. The goal is 7.32 m wide, and the penalty spot is 11 m straight out from its middle.

From the ball, the two posts make an angle. The bigger the angle, the more room the ball has to go in. Cut it in half to get a right triangle: $\tan(\text{half}) = \frac{3.66}{11} \approx 0.333$, so half is $\tan^{-1}(0.333) \approx 18.4^\circ$ and the whole angle is about <b>36.8°</b>.

**Callout (concept):** $\tan^{-1}$ (inverse tan) works backwards: you give it a ratio, and it gives you the angle with that tangent.

**Changes:** `− rugby field` · `+ football goal and penalty spot` · `+ angle 36.8°` · `+ panel`

**Metrics:** dist = 11 m · angle = 36.8° · best = ?

### Step 3 · Walk back · predict

**Title:** Does walking back always help?

**Scene:** Rugby field again. Three faint ball spots on the kick line at 5 m, 15 m and 30 m back, each with a thin shaded wedge (`polygon`) from the ball to the two posts, and the label "?". After the reveal, the labels read "6.6°", "10.8°" and "8.6°".

**Body:**

Back to rugby. The kicker starts near the goal line and walks back along the kick line. Picture the gap between the posts as they walk.

After the reveal: close to the goal line the posts are nearly in a line, so the gap looks tiny. Far away, everything looks small. In between, the angle is biggest: <b>6.6° at 5 m, 10.8° at 15 m, 8.6° at 30 m</b>.

**Changes:** `− football scene` · `+ rugby field` · `+ three spots with "?" angles` · `~ after the reveal: 6.6°, 10.8°, 8.6°`

**Metrics:** dist = ? · angle = ? · best = ?

**Interaction:** `predict`: "As the kicker walks back, the angle between the posts…" Choices: "keeps growing" (hint: "Imagine standing 1 km back. How big would the posts look?") · "keeps shrinking" (hint: "Stand right on the goal line: both posts are straight to your side, in a line. What angle is that?") · "grows, then shrinks" (correct)

### Step 4 · Try it · explore

**Title:** Find the widest angle

**Scene:** Rugby field with one ball and kicker at distance d (from the slider), the two sight lines and the `angle` with its value. On the right, the graph: a `plot` of the angle for every distance up to 30 m, and a `point` at the current distance.

**Body:**

Drag the slider to move the ball back along the kick line. Watch the angle, and watch the dot climb and fall on the graph.

The graph is a hill. The best spot is at its <b>top</b>: somewhere near 15 m back, where the angle is close to 11°.

**Changes:** `− three spots` · `+ ball and kicker on a slider` · `+ graph of angle against distance`

**Metrics:** dist = (slider) m · angle = (computed) · best = ?

**Interaction:** `slider` "Metres back from the goal line", 2 to 30, step 0.5, starts at 5. The ball, kicker, sight lines, angle, graph dot and metrics update. At 5 m: 6.6°. At 15 m: 10.76°. At 30 m: 8.55°.

### Step 5 · The formula · derive

**Title:** Two right triangles

**Scene:** Rugby field, ball at 10 m. Two right triangles share the kick line from the try mark to the ball: a big one to the far post (shaded blue, "17.8 m" along the goal line) and a small one to the near post (shaded orange, "12.2 m"). Right-angle mark at the try. The angle at the ball between the posts is "θ". A `panel` at the right: "big $= \tan^{-1}(17.8 \div d)$", "small $= \tan^{-1}(12.2 \div d)$", "$\theta$ = big − small", "d = 10: 60.7° − 50.7° = 10.0°".

**Body:**

The kick line meets the goal line at a right angle. So from the ball, the far post makes a right triangle with opposite side 17.8 m and adjacent side d. Its angle is $\tan^{-1}(17.8 \div d)$. The near post gives $\tan^{-1}(12.2 \div d)$.

The angle between the posts, θ (theta), is the difference: $\theta = \tan^{-1}\frac{17.8}{d} - \tan^{-1}\frac{12.2}{d}$. At 10 m back: $60.7^\circ - 50.7^\circ = 10.0^\circ$.

**Callout (warn):** Many people think closer is always better. At 2 m back, the angle is only 2.9°: the near post almost hides the far one.

**Changes:** `~ ball to 10 m` · `+ two right triangles` · `+ panel`

**Metrics:** dist = 10 m · angle = 10.0° · best = ?

### Step 6 · The top · derive

**Title:** Where the slope is zero

**Scene:** Rugby field, ball at 14.74 m, sight lines and the `angle` "10.76°". A dashed `circle` through both posts touches the kick line exactly at the ball. A `panel` at the right: "$\theta = \tan^{-1}\frac{17.8}{d} - \tan^{-1}\frac{12.2}{d}$", "slope $= \frac{12.2}{d^2 + 12.2^2} - \frac{17.8}{d^2 + 17.8^2}$", "slope $= 0$ → $d^2 = 12.2 \times 17.8$", "$d = \sqrt{217.16} \approx 14.74$ m", "$\theta \approx 10.76^\circ$".

**Body:**

At the top of a hill, the ground is flat for a moment: the <b>slope is zero</b>. Calculus gives the slope of each $\tan^{-1}$ part. Set the total slope to zero and tidy up; the 5.6 between the posts cancels, leaving $d^2 = 12.2 \times 17.8 = 217.16$.

So $d = \sqrt{217.16} \approx$ <b>14.74 m</b>, and the angle there is about <b>10.76°</b>. No other spot on the line sees a wider gap.

**Callout (insight):** The best spot is where a circle through both posts just touches the kick line. Every point on that circle sees the posts at the same angle.

**Changes:** `~ ball to 14.74 m` · `+ circle through both posts` · `+ panel with the slope`

**Metrics:** dist = 14.74 m · angle = 10.76° · best = 14.74 m

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Rugby field with the ball at 14.74 m and the 10.76° angle. On the right, the graph with the top marked by a `point` "best: 14.74 m".

**Body:**

<ul class="takeaways"><li>The angle between the posts, seen from the ball, is the room the ball has to go in.</li><li>Each post makes a right triangle with the kick line, so $\theta = \tan^{-1}\frac{17.8}{d} - \tan^{-1}\frac{12.2}{d}$.</li><li>The widest angle is at the top of the graph, where the slope is zero: $d = \sqrt{12.2 \times 17.8} \approx 14.74$ m.</li></ul>

<b>Maths used:</b> trig ratios (tan in a right triangle), inverse trig functions (from a ratio back to an angle) and maxima (the top of a curve has zero slope).

**Changes:** `− circle and panel` · `+ graph with the best spot`

**Metrics:** dist = 14.74 m · angle = 10.76° · best = 14.74 m

## Visuals needed

- Rugby posts seen from above: two `circle`s joined by a crossbar `segment`. Try mark: two crossed `segment`s.
- Football goal from above: posts, a `rect` net behind the goal line, the goal area `rect`.
- Thin wedges (`polygon`, fill) from the ball to both posts.
- `plot` of θ(d) on `axes`, with a moving `point`.
- Dashed `circle` through both posts, touching the kick line at the best spot.
