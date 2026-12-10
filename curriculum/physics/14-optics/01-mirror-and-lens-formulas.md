---
id: mirror-and-lens-formulas
module: 14-optics
title: The mirror and lens formulas
summary: A lens 15 cm from a candle — where do you put the screen, and how big is the flame? Two pairs of similar triangles give one rule for every lens and mirror.
level: intermediate
minutes: 10
requires: [curved-mirrors, lenses]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# The mirror and lens formulas

## Why this matters

A projector, a camera and your eye all put a sharp picture on a screen. Ray diagrams show where it lands, but drawing one takes time and a sharp pencil. In this lesson two pairs of similar triangles turn the ray diagram into one short rule that works for every lens and curved mirror.

## Goals

1. Find where a lens forms an image, and how big, by drawing two rays (ticks at step 2)
2. Prove $\frac{1}{u} + \frac{1}{v} = \frac{1}{f}$ from similar triangles (ticks at step 5)
3. Use the sign convention: $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$ and $m = \frac{v}{u}$ for lenses (ticks at step 6)
4. Use the mirror formula $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$ for a concave mirror (ticks at step 7)

## Misconceptions this lesson fixes

- **A lens always makes the image at its focus** → the image is at the focus only for very distant objects; at 15 cm it is 30 cm away (step 2).
- **The image is as far behind the lens as the object is in front** → that is true only at 20 cm, twice the focal length (steps 2–3).
- **Moving the object away moves the image away** → the image moves closer to the lens (step 3).
- **Use $u = +15$ cm in $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$** → that gives $v = 6$ cm, which is wrong; with the sign convention $u = -15$ cm (step 6).
- **Mirrors need a completely different rule** → a concave mirror with the same focal length puts the image 30 cm away too (step 7).

## Metrics (HUD)

| key | label         | meaning                                                       |
| --- | ------------- | ------------------------------------------------------------- |
| u   | Object        | distance from the lens (or mirror) to the object, cm          |
| v   | Image         | distance from the lens (or mirror) to the image, cm           |
| f   | Focal length  | focal length, cm                                              |
| m   | Magnification | magnification: image height ÷ object height (− = upside down) |

Drawing scale: 6 scene units per cm along the axis, 20 scene units per cm up and down (heights are stretched so the flame is visible; straight lines stay straight, so the rays still meet in the right place). Checked values (python), $f = 10$ cm: $u = 12 \to v = 60$, $u = 15 \to v = 30$ ($m = 2$, flame 2 cm → 4 cm), $u = 20 \to v = 20$, $u = 25 \to v = 16.7$, $u = 30 \to v = 15$, $u = 50 \to v = 12.5$. Wrong signs: $\frac{1}{v} = \frac{1}{10} + \frac{1}{15}$ gives $v = 6$ cm. Concave mirror $f = -10$, $u = -15$: $\frac{1}{v} = -\frac{1}{10} + \frac{1}{15} = -\frac{1}{30}$, $v = -30$ cm, $m = -\frac{v}{u} = -2$. Projector: $\frac{1}{v} = \frac{1}{10} - \frac{1}{10.5} = \frac{0.5}{105}$, $v = 210$ cm, $m = -20$.

## Storyboard

### Step 1 · A candle and a lens · problem

**Title:** Where does the sharp picture land?

**Scene:** A principal axis (`segment`, muted) across the stage at y 210. A converging lens (`polygon` lens shape, blue, x 330, y 100–320) with focal points F (`counter` dots) at 10 cm each side (x 270 and 390) labelled "F". The candle flame is an upright arrow (`segment`, accent) 2 cm tall at 15 cm from the lens (x 240, tip y 170) labelled "flame 2 cm". A dimension line above (`segment`, both arrows, y 60) "u = 15 cm" from the flame to the lens; on the right "v = ?" and a dashed screen (`segment`, dashed) at x 640 marked "screen?".

**Body:**

A candle flame 2 cm tall stands 15 cm from a magnifying glass. The lens's <b>focal length</b> $f$ is 10 cm: parallel light meets at a focus 10 cm behind it.

On the far side you hold a sheet of paper as a screen. Somewhere the flame appears sharp on the paper, upside down. <b>How far from the lens is it, and how big?</b>

**Callout (concept):** We call the object's distance from the lens $u$ and the image's distance $v$. Here $u = 15$ cm and $v$ is unknown.

**Changes:** `+ lens, focal length 10 cm` · `+ candle flame 15 cm away` · `+ "v = ?"`

**Metrics:** u = 15 cm · v = ? · f = 10 cm · m = ?

### Step 2 · Two rays · predict

**Title:** Where is the image?

**Scene:** As step 1. After the answer: two rays from the flame tip. Ray 1 (`segment`s, given tone) goes parallel to the axis to the lens, then bends through the far focus F. Ray 2 (`segment`, accent) goes straight through the centre of the lens. They cross at x 510, 30 cm from the lens, 4 cm below the axis; an upside-down image arrow (`segment`, result) appears there labelled "image 4 cm". "v = ?" becomes "v = 30 cm"; the screen moves to the image.

**Body:**

Use what you know about rays through a lens. Where does the sharp image form?

After the reveal:

Ray 1 travels parallel to the axis, then bends through the focus. Ray 2 goes straight through the centre. They meet <b>30 cm</b> behind the lens, 4 cm below the axis.

So the image is 30 cm away, upside down, and twice as tall as the flame. It is not at the focus, and not 15 cm away.

**Changes:** `~ (after you answer) two rays, meeting 30 cm behind the lens` · `+ upside-down image, 4 cm tall`

**Metrics:** u = 15 cm · v = ? · f = 10 cm · m = ? (after the answer: v = 30 cm)

**Interaction:** `predict`: "The sharp image of the flame forms…" Choices: (a) "at the focus, 10 cm from the lens" (b) "15 cm from the lens, as far as the flame" (c) "30 cm from the lens" ✔ (d) "5 cm from the lens (15 − 10)". Hint for (a): "Light from a very distant object meets at the focus. The flame is close, so its light spreads more and meets farther away." Hint for (b): "That is a plane mirror's rule. A lens bends light, so the distances are usually different." Hint for (d): "Subtracting the distances is a guess, not a rule. Draw the ray through the centre: where does it meet the bent ray?"

### Step 3 · Move the candle · explore

**Title:** Slide the candle

**Scene:** As the step-2 picture, with both rays and the image. A slider moves the flame from 12 cm to 50 cm from the lens; the rays, the image arrow and the "u" and "v" dimension lines all follow. A readout at the bottom right: "u = 15 cm → v = 30 cm".

**Body:**

Slide the candle away from the lens and watch the image. As the candle moves away, the image moves <b>closer</b> to the lens and gets smaller.

At 20 cm (twice the focal length) the image is also 20 cm away and the same size. Far away, the image creeps towards the focus, 10 cm behind the lens.

**Changes:** `+ object-distance slider` · `+ readout`

**Metrics:** u = 15 cm · v = 30 cm · f = 10 cm · m = ? (live: u = 12 → v = 60; u = 20 → v = 20; u = 50 → v = 12.5)

**Interaction:** `slider`: object distance $u$, 12–50 cm in steps of 1 cm (starts at 15). The flame, rays, image, dimension lines, readout and metrics update live.

### Step 4 · Similar triangles · derive

**Title:** Two pairs of similar triangles

**Scene:** Back to $u = 15$ cm. A toggle shades one pair of triangles at a time (`polygon`, fill 0.25). **Through the centre:** the triangle flame–lens centre (height $h$, base $u$) and the triangle image–lens centre (height $h'$, base $v$), with "$\dfrac{h'}{h} = \dfrac{v}{u}$" on the right. **Through the focus:** the triangle between the lens and the far focus (height $h$, base $f$) and the triangle from the focus to the image (height $h'$, base $v - f$), with "$\dfrac{h'}{h} = \dfrac{v - f}{f}$".

**Body:**

Each ray makes a pair of triangles with the same angles, so their sides are in the same ratio. Switch between the two pairs.

Through the centre, the image is to the flame as $v$ is to $u$: $\frac{h'}{h} = \frac{v}{u}$. Through the focus, it is as $v - f$ is to $f$: $\frac{h'}{h} = \frac{v-f}{f}$.

**Callout (tip):** Similar triangles have equal angles, so one is a scaled copy of the other. Check with our numbers: $\frac{30}{15} = 2$ and $\frac{30 - 10}{10} = 2$.

**Changes:** `− slider` · `+ shaded triangle pairs` · `+ the ratio each pair gives`

**Metrics:** u = 15 cm · v = 30 cm · f = 10 cm · m = ?

**Interaction:** `toggle`: "Through the centre", "Through the focus". The shaded pair and its ratio switch.

### Step 5 · The lens formula · derive

**Title:** One rule from two ratios

**Scene:** Both triangle pairs faint on the ray diagram. On the right a `panel` "Lens formula" with five lines: "$\dfrac{v}{u} = \dfrac{v-f}{f}$", "$\dfrac{v}{u} = \dfrac{v}{f} - 1$", "$\dfrac{1}{u} = \dfrac{1}{f} - \dfrac{1}{v}$", "$\dfrac{1}{u} + \dfrac{1}{v} = \dfrac{1}{f}$" (highlighted), "$\dfrac{1}{15} + \dfrac{1}{30} = \dfrac{1}{10}$ ✓".

**Body:**

Both ratios equal $\frac{h'}{h}$, so they equal each other. Split the right side, then divide every term by $v$, and the heights vanish: <b>$\frac{1}{u} + \frac{1}{v} = \frac{1}{f}$</b>.

Check: $\frac{1}{15} + \frac{1}{30} = \frac{2}{30} + \frac{1}{30} = \frac{3}{30} = \frac{1}{10}$. The image height follows from the first ratio: $\frac{v}{u} = 2$, so the 2 cm flame makes a 4 cm image. This ratio is the <b>magnification</b> $m$.

**Changes:** `− toggle` · `+ the working, line by line`

**Metrics:** u = 15 cm · v = 30 cm · f = 10 cm · m = 2 (upside down)

### Step 6 · Signs for direction · technique

**Title:** The sign convention

**Scene:** The ray diagram, with a "+" arrow along the axis pointing in the direction the light travels (`segment`, arrow, result) and "−" on the left of the lens. The labels change: "u = −15 cm", "v = +30 cm", "f = +10 cm", "image h′ = −4 cm". On the right a `panel` "With signs": "$\dfrac{1}{v} - \dfrac{1}{u} = \dfrac{1}{f}$", "$\dfrac{1}{30} - \dfrac{1}{-15} = \dfrac{1}{10}$ ✓", "$m = \dfrac{v}{u} = \dfrac{30}{-15} = -2$".

**Body:**

Images can form on either side of a lens or mirror, so physicists measure every distance <b>from the lens</b>, with a sign: + in the direction the light travels, − against it. Up is +, down is −.

Now the flame is at $u = -15$ cm. Our rule used the size 15, which is $-u$, so it becomes $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$. The magnification $m = \frac{v}{u} = -2$: the minus means upside down.

Some books (and A Level) keep sizes instead and use "real is positive". Both give the same answers; never mix the two.

**Callout (warn):** Don't use the signs halfway. Put $u = +15$ cm into $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$ and you get $v = 6$ cm, which is wrong. The sign goes in the number; the formula does the rest.

**Changes:** `+ "+" direction arrow` · `~ labels get signs: u = −15 cm` · `+ the formula with signs`

**Metrics:** u = −15 cm · v = +30 cm · f = +10 cm · m = −2

### Step 7 · Mirrors too · insight

**Title:** A concave mirror follows the same idea

**Scene:** A toggle switches between the lens (step-6 picture) and a concave mirror (`arc`, blue, vertex x 600) with the same focal length, 10 cm. For the mirror the flame moves to 15 cm in front of it (x 510), F is 10 cm in front (x 540), and the rays bounce back: ray 1 parallel, then back through F; ray 2 to the mirror's centre point and back at an equal angle. They meet 30 cm in front of the mirror (x 420), where the upside-down image arrow lands. The `panel` (on the left for the mirror) shows "$\dfrac{1}{v} + \dfrac{1}{u} = \dfrac{1}{f}$", "$\dfrac{1}{-30} + \dfrac{1}{-15} = \dfrac{1}{-10}$ ✓", "$m = -\dfrac{v}{u} = -2$".

**Body:**

A concave mirror does the same job by bouncing the light back. Switch between the lens and a concave mirror with the same focal length, 10 cm.

Both put the image 30 cm away, upside down and twice as tall. The mirror's image forms <b>in front</b> of it, where the light goes after bouncing, so $v = -30$ cm. Its focus is in front too: $f = -10$ cm.

With signs the mirror's rule is <b>$\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$</b>, and $m = -\frac{v}{u}$.

**Callout (insight):** For real images, both rules say the same thing with sizes: $\frac{1}{15} + \frac{1}{30} = \frac{1}{10}$. The signs only keep track of which side things are on.

**Changes:** `+ concave mirror with the same focal length` · `+ lens / mirror switch` · `+ the mirror formula`

**Metrics:** lens: u = −15 cm · v = +30 cm · f = +10 cm · m = −2; mirror: u = −15 cm · v = −30 cm · f = −10 cm · m = −2

**Interaction:** `toggle`: "Lens", "Concave mirror". The optic, the rays, the image, the panel and the metrics switch.

### Step 8 · A projector · technique

**Title:** Where does the screen go?

**Scene:** A lens at x 150 (marked "not to scale") with its far focus F. A slide (upright arrow, accent) 10.5 cm in front, labelled "slide 3.5 cm" (the near focus would sit almost on the slide, so it is not drawn). Two rays (given tone) leave the slide's tip for the top and bottom of the lens. A tall screen (`segment`, thick) at x 720 and dimension lines "u = −10.5 cm" and "v = ?". After the answer: "v = +210 cm"; the two rays carry on and meet on the screen at the tip of a big upside-down image arrow labelled "picture 70 cm, upside down".

**Body:**

A classroom projector has a lens with $f = 10$ cm. The slide sits 10.5 cm from the lens. How far away must the screen be for a sharp picture?

After the reveal:

$\frac{1}{v} = \frac{1}{f} + \frac{1}{u} = \frac{1}{10} + \frac{1}{-10.5} = \frac{0.5}{105}$, so $v = 210$ cm, about 2 m.

$m = \frac{v}{u} = \frac{210}{-10.5} = -20$: the picture is 20 times bigger and upside down. That is why slides go in upside down.

**Changes:** `− mirror` · `+ projector: slide, lens and screen` · `~ (after you answer) "v = 210 cm" and the picture on the screen`

**Metrics:** u = −10.5 cm · v = ? · f = +10 cm · m = ? (after the answer: v = +210 cm · m = −20)

**Interaction:** `input`: "The screen must be … cm from the lens." Answer 210, tolerance 3. Hint for 5.1, 5.12 or 5: "You added the sizes: $\frac{1}{10} + \frac{1}{10.5}$. With signs, $u = -10.5$ cm, so $\frac{1}{v} = \frac{1}{10} - \frac{1}{10.5}$." Hint for −210: "A sharp picture on a screen is on the far side of the lens, so $v$ is positive." Any other answer: "Use $\frac{1}{v} = \frac{1}{f} + \frac{1}{u}$ with $f = 10$ and $u = -10.5$, then turn $\frac{1}{v}$ upside down."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The ray diagram with signed labels (lens, flame, rays, image; the "+" arrow and the working go); a `panel` of rules on the right.

**Body:**

- The ray through the centre and the ray through the focus give two pairs of <b>similar triangles</b>.
- They prove the lens rule: with sizes, $\frac{1}{u} + \frac{1}{v} = \frac{1}{f}$ for a real image.
- Sign convention: distances from the lens, + along the light. Then <b>lens: $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$</b>, $m = \frac{v}{u}$.
- <b>Mirror: $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$</b>, $m = -\frac{v}{u}$; a concave mirror has $f < 0$.
- A real object has $u < 0$. A negative $m$ means upside down.

**Callout (next):** Next: what decides a lens's focal length, and what happens when you put two lenses together?

**Changes:** `− projector` · `+ recap card`

**Metrics:** u = −15 cm · v = +30 cm · f = +10 cm · m = −2

## Recap

- Similar triangles turn a ray diagram into a formula.
- Lens (sign convention): $\frac{1}{v} - \frac{1}{u} = \frac{1}{f}$, $m = \frac{v}{u}$.
- Mirror (sign convention): $\frac{1}{v} + \frac{1}{u} = \frac{1}{f}$, $m = -\frac{v}{u}$.
- Measure from the lens or mirror; + along the incoming light, up +.
- Negative $m$: upside down. $|m| > 1$: bigger.

## Practice

1. A converging lens has $f = 20$ cm. An object is 30 cm in front of it. Where is the image, and what is $m$? — **Answer:** $v = +60$ cm, $m = -2$ — _Why:_ $\frac{1}{v} = \frac{1}{20} + \frac{1}{-30} = \frac{1}{60}$; $m = \frac{60}{-30} = -2$.
2. An object is 20 cm from a lens with $f = 10$ cm. Describe the image. — **Answer:** 20 cm behind the lens, upside down, same size — _Why:_ $\frac{1}{v} = \frac{1}{10} - \frac{1}{20} = \frac{1}{20}$; $m = \frac{20}{-20} = -1$.
3. A concave mirror has a focal length of 15 cm. An object stands 20 cm in front of it. Where is the image? — **Answer:** 60 cm in front of the mirror ($v = -60$ cm), $m = -3$ — _Why:_ $\frac{1}{v} = \frac{1}{-15} - \frac{1}{-20} = -\frac{1}{60}$; $m = -\frac{-60}{-20} = -3$.
4. A magnifying glass ($f = 10$ cm) is held 5 cm from a stamp. Where is the image, and what does the sign tell you? — **Answer:** $v = -10$ cm, $m = +2$ — _Why:_ $\frac{1}{v} = \frac{1}{10} + \frac{1}{-5} = -\frac{1}{10}$. The image is on the same side as the stamp (you look through the lens to see it), upright and twice as big.
5. A camera lens ($f = 5.0$ cm) photographs a person 2.0 m tall standing 5.0 m away. How far behind the lens must the sensor be, and how tall is the image? — **Answer:** 5.05 cm; 2.0 cm tall, upside down — _Why:_ $u = -500$ cm: $\frac{1}{v} = \frac{1}{5} - \frac{1}{500} = \frac{99}{500}$, $v = 5.05$ cm; $m = \frac{5.05}{-500} = -0.0101$, so $200 \times 0.0101 = 2.0$ cm.

## Visuals needed

- `lens` (new, for kit `physics-2d`): a converging lens with its focal points. Until then: a `polygon` lens shape and `counter` dots labelled F.
- `mirror` (new): a concave mirror. Until then: an `arc` with a large radius (rays reflect at its vertex plane; the paraxial picture).
- `ray`: light rays as `segment`s with arrows: parallel ray, ray through the centre, reflected rays; extended a little past the image.
- Object and image arrows (`segment` with arrow, accent and result), dimension lines (`segment` with two arrow heads) with `text` labels.
- `polygon` (fill 0.25) for the shaded similar triangles; `panel` for the working; `text` for the ratio equations.

## Next up

`lens-power-and-combinations`: the focal length here was given; next you find what sets it (the lens maker's formula) and how two lenses combine.
