---
id: curved-mirrors
module: 05-waves-sound-light
title: 'Curved mirrors: spoons and shaving mirrors'
summary: Look into a shiny spoon and you are upside down; turn it over and you are upright and tiny. One rule of reflection explains both, and the torch, the solar cooker and the car mirror too.
level: beginner
minutes: 9
requires: [reflection]
curricula: [CBSE 10, ICSE 9, TN 9]
---

# Curved mirrors: spoons and shaving mirrors

## Why this matters

Look into the bowl of a shiny steel spoon and your face is upside down. Turn the spoon over and you are upright, but tiny. A shaving mirror makes your face bigger, and a car's side mirror shows the whole road behind you. All of these are curved mirrors, and the law of reflection you already know explains every one.

## Goals

1. Tell concave and convex mirrors apart, and name the centre of curvature, the radius of curvature and the pole (ticks at step 2)
2. See that parallel light meets at the focus of a concave mirror, and prove that the focal length is half the radius of curvature (ticks at step 4)
3. Find the image in a concave mirror with two rays, and see when it is upside down or upright and bigger (ticks at step 5)
4. Explain why a convex mirror always gives a small upright image and a wide view (ticks at step 7)

## Misconceptions this lesson fixes

- **A curved mirror breaks the law of reflection** → every small bit of it is a flat mirror, with its own normal pointing at the centre of curvature (step 2).
- **Parallel light meets at the centre of curvature** → it meets at the focus, halfway between the centre and the mirror (steps 3–4).
- **A concave mirror always makes things bigger** → far objects look smaller and upside down; only objects closer than the focus look bigger and upright (step 5).
- **A car's convex mirror shows things the right size** → it shrinks them, so cars in it are closer than they look (step 7).

## Metrics (HUD)

| key | label               | meaning                                          |
| --- | ------------------- | ------------------------------------------------ |
| R   | Radius of curvature | radius of the ball the mirror is cut from, cm    |
| f   | Focal length        | distance from the mirror to the focus, cm        |
| u   | Object distance     | how far the object is in front of the mirror, cm |
| img | Image               | where the image is and what it is like           |

Drawing scale: 6 scene units per cm along the axis; object and image heights drawn 15 units per cm (stretched up and down so the arrows are visible; straight lines stay straight). Checked (python3), concave mirror $R = 40$ cm, $f = 20$ cm, using $\frac{1}{u} + \frac{1}{v} = \frac{1}{f}$ (proved in a later lesson): $u = 10 \to$ image 20 cm behind, upright, 2 × as tall; $u = 20 \to$ light leaves parallel, no image; $u = 30 \to v = 60$ cm, upside down, 2 ×; $u = 40 \to v = 40$, same size; $u = 50 \to v = 33.3$, $\frac{2}{3}$ as tall; $u = 60 \to v = 30$, half as tall; $u = 70 \to v = 28$, 0.4 ×. Convex mirror, $f = 20$ cm: $u = 30 \to$ image 12 cm behind, 0.4 × as tall. Focus proof (exact geometry): a ray 10 cm from the axis meets the axis 19.3 cm from the mirror, close to 20 cm; nearer the axis it gets closer to 20 cm still. Solar cooker: $R = 1.2$ m → $f = 0.6$ m.

## Storyboard

### Step 1 · Two sides of a spoon · problem

**Title:** Why does a spoon turn you upside down?

**Scene:** Two shiny steel spoons seen from the front (`polygon` oval bowls, muted fill, with `rect` handles), side by side. Left, labelled "inside of the bowl": a small upside-down person (`counter` person, flipped). Right, labelled "back of the spoon": an even smaller upright person. Under them: "upside down" and "upright and small". At the top: "Same spoon, two different images. Why?" (tone `unknown`).

**Body:**

Look into the bowl of a shiny steel spoon, held at arm's length. Your face is <b>upside down</b>.

Turn the spoon over and look at its back. Now you are <b>upright</b>, but smaller. It is the same spoon and the same light. <b>Why does the curve flip you on one side and shrink you on the other?</b>

**Changes:** `+ two spoons` · `+ the two images you see`

**Metrics:** R = ? · f = ? · u = ? · img = ?

### Step 2 · Slices of a ball · explore

**Title:** Concave and convex

**Scene:** The spoons go. Seen from the side: a dashed part-circle (`arc`, muted, centre C at x 400, y 240, radius 240), with a thick blue piece of it at the right (the mirror, from −25° to 25°) and hatching on its back. The centre C (`counter` dot) and the middle of the mirror P (the pole) are labelled; a dimension line from C to P reads "R = 40 cm". Dashed normals (`segment`s) run from C to five points on the mirror. A `toggle` picks the side the light comes from:

- **Concave (light hits the inside):** hatching on the right; an arrow "light comes from here" on the left; label "concave: caves in, like the bowl of a spoon".
- **Convex (light hits the outside):** hatching on the left (inside); the normals carry on outwards past the mirror; an arrow "light comes from here" on the right; label "convex: bulges out, like the back of a spoon".

**Body:**

A curved mirror is a slice of a hollow shiny ball. If light hits the inside, it is <b>concave</b> (it caves in). If light hits the outside, it is <b>convex</b> (it bulges out).

The centre of the ball is the <b>centre of curvature</b> C, and its radius is the <b>radius of curvature</b> R. The middle of the mirror is the <b>pole</b> P. Each tiny bit of the mirror is a flat mirror whose normal points straight at C. So the law of reflection still works, bit by bit.

**Changes:** `− spoons` · `+ mirror cut from a ball` · `+ C, P and R = 40 cm` · `+ normals through C` · `+ switch: concave or convex`

**Metrics:** R = 40 cm · f = ? · u = ? · img = ?

**Interaction:** `toggle`: "Concave", "Convex". The hatching, the arrow, the normals and the label switch.

### Step 3 · Sunlight on a mirror · predict

**Title:** Where does parallel light go?

**Scene:** The concave mirror (pole P at x 640, C at x 400 on a dashed principal axis at y 240). Four parallel rays (`segment`, accent, arrows) come from the left at 30 and 70 units above and below the axis (light from the Sun, which is so far away its rays are parallel) and stop at the mirror. "?" at the top. After the reveal: the four rays bounce off (`segment`, given) and all cross the axis at one point, F (`counter` dot, x 520), labelled "focus F". A dimension line "f = 20 cm" from F to P.

**Body:**

Sunlight arrives in parallel rays. Point a concave mirror at the Sun. Where do the rays go after they bounce?

After the reveal:

Each ray bounces off its little bit of mirror with $r = i$, and they all cross at one point: the <b>focus</b> F. Its distance from the mirror is the <b>focal length</b> $f$. Here $f = 20$ cm, half of $R$.

**Callout (warn):** The focus is not the centre of curvature. Parallel light meets halfway between C and the mirror: $f = 20$ cm, not 40 cm.

**Changes:** `− toggle` · `+ four parallel rays` · `~ (after you answer) the rays bounce through the focus`

**Metrics:** R = 40 cm · f = ? · u = ? · img = ? (after the reveal: f = 20 cm)

**Interaction:** `predict`: "After bouncing, the parallel rays…" Choices: (a) "come straight back, still parallel" (b) "all meet at one point, halfway to C" ✔ (c) "all meet at the centre of curvature C" (d) "spread out". Hint for (a): "Only a flat mirror sends them back parallel. Here each bit of mirror is tilted a different way." Hint for (c): "A ray only comes straight back if it travels along a normal, through C. These rays are parallel to the axis." Hint for (d): "Spreading out is what a convex mirror does. The concave mirror's bits are tilted inwards."

### Step 4 · Why halfway? · derive

**Title:** The focal length is half the radius

**Scene:** One parallel ray, 60 units above the axis, hits the mirror at M. The normal from C to M (dashed, a radius). Equal angles $\theta$ (`angle` arcs) at M between the ray and the normal, and between the normal and the bounced ray; a third $\theta$ at C between the axis and CM. The triangle C-F-M is shaded (`polygon`, fill 0.2). On the left a `panel` "Why $f = \tfrac12 R$": "$CM$ is a normal (a radius)", "in and out: both $\theta$ (law of reflection)", "the ray is parallel to $CP$: angle at $C$ is $\theta$ too", "two equal angles: $CF = FM$", "$FM \approx FP$, so $f = \tfrac12 R$" (highlighted).

**Body:**

Follow one ray. The normal at M is the radius CM. The ray arrives at angle $\theta$ to it and leaves at $\theta$ on the other side.

The incoming ray is parallel to the axis, so CM also makes angle $\theta$ with the axis at C. A triangle with two equal angles has two equal sides, so $CF = FM$. For a gently curved mirror FM is almost the same as FP. So F sits halfway: <b>$f = \tfrac12 R$</b>, and $\tfrac12 \times 40$ cm $= 20$ cm.

**Callout (tip):** Rays far from the axis cross a little closer to the mirror (a ray 10 cm out crosses 19.3 cm away), so the image blurs. That is why real mirrors are only gently curved.

**Changes:** `− the other three rays` · `+ the normal CM and three equal angles` · `+ the reasoning, line by line`

**Metrics:** R = 40 cm · f = 20 cm · u = ? · img = ?

### Step 5 · Move the object · explore

**Title:** Upside down, or upright and bigger

**Scene:** The concave mirror with C, F and P on the axis. An object (upright arrow, accent, 3 cm tall) stands $u$ cm in front. Two rays leave its tip: ray 1 parallel to the axis, bouncing back through F (given); ray 2 to the pole P, bouncing back at an equal angle (accent). Where they cross, the image (arrow, result) appears. When $u$ is less than 20 cm the bounced rays spread apart, so they are traced back behind the mirror (dashed) to an upright image there. At $u = 20$ cm the bounced rays leave parallel and no image forms. A readout at the top right, e.g. "u = 30 cm → image 60 cm away, upside down, 2× as tall". The slider moves the object.

**Body:**

Use two rays you can predict. A ray parallel to the axis bounces through F. A ray to the pole bounces back at an equal angle, because the normal there is the axis. Where they cross is the image.

Slide the object. Farther than F, the image is <b>real and upside down</b>: the spoon held at arm's length. Closer than F, the rays spread out and seem to come from behind the mirror: an <b>upright, bigger, virtual</b> image. That is the shaving mirror.

**Callout (concept):** A real image is where light really meets: you can catch it on paper. A virtual image is where light only seems to come from.

**Changes:** `− the derivation` · `+ object arrow and its image` · `+ two rays from its tip` · `+ object-distance slider`

**Metrics:** R = 40 cm · f = 20 cm · u = 30 cm · img = 60 cm away, upside down, 2× as tall (live: u = 10 → 20 cm behind, upright, 2× as tall; u = 20 → no image; u = 40 → 40 cm away, upside down, same size; u = 60 → 30 cm away, upside down, half as tall)

**Interaction:** `slider`: object distance $u$, 10–70 cm in steps of 10 cm (starts at 30). The object, both rays, the image, the readout and the metrics update live.

### Step 6 · Torches and cookers · insight

**Title:** Run the light backwards

**Scene:** The concave mirror with a bulb (`counter`, given, r 10) at F, labelled "bulb at F". Four rays (given, arrows) go out from the bulb to the mirror and bounce back parallel to the axis, out to the left. Label: "a parallel beam". Small text below: "torch, car headlight".

**Body:**

Light can always run backwards along its path. Parallel light bounces through F, so light that starts at F bounces out <b>parallel</b>.

That is how a torch works: its bulb sits at the focus of a concave reflector, and the beam stays narrow for a long way. A solar cooker does the reverse. Its big concave dish catches parallel sunlight and gathers it at F, where the pot sits.

**Changes:** `− object and slider` · `+ bulb at the focus` · `+ parallel beam going out`

**Metrics:** R = 40 cm · f = 20 cm · u = 20 cm (the bulb) · img = none: a parallel beam

### Step 7 · Car mirrors · explore

**Title:** Convex mirrors: small, upright, wide

**Scene:** A convex mirror (pole P at x 520, centre C at x 760 off to the right, F at x 640, behind the mirror). A `toggle`:

- **Parallel light:** four parallel rays from the left bounce off and spread out (given); dashed lines trace them back to F behind the mirror. Label: "spreads out, as if from F".
- **A car behind you:** an object arrow (the car) 30 cm in front. Ray 1 parallel, bouncing out as if from F; ray 2 to P, bouncing at an equal angle. Traced back (dashed), they meet behind the mirror at a small upright image (result), labelled "image: upright, 0.4× as tall".

**Body:**

On a convex mirror the bits tilt outwards, so parallel light spreads out as if it came from a focus <b>behind</b> the mirror.

Every image in a convex mirror is <b>upright, smaller and virtual</b>, wherever the object is. Small images mean a lot fits in, so you see a <b>wide view</b>. That is why car side mirrors and the round mirrors on sharp hill-road bends are convex.

**Callout (warn):** Because the image is small, your brain thinks the car is far away. That is why car mirrors warn: "Objects in mirror are closer than they appear."

**Changes:** `− bulb` · `+ convex mirror with F behind it` · `+ switch: parallel light or a car`

**Metrics:** R = 40 cm · f = 20 cm (behind) · u = ? · img = rays spread out (car: u = 30 cm · img = 12 cm behind, upright, 0.4× as tall)

**Interaction:** `toggle`: "Parallel light", "A car behind you". The rays, the object and the image switch.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Side by side, small: the concave mirror with parallel rays meeting at F (left) and the convex mirror with rays spreading from F behind it (right). Under them: "Concave gathers light at F. Convex spreads it out. $f = \tfrac12 R$."

**Body:**

- A curved mirror is a slice of a ball: <b>concave</b> caves in, <b>convex</b> bulges out.
- Each tiny bit obeys $r = i$, with its normal pointing at the centre of curvature C.
- Parallel light meets at the <b>focus</b> F of a concave mirror: <b>$f = \tfrac12 R$</b>.
- Concave: far object → real, upside down. Closer than F → upright, bigger, virtual.
- Convex: always upright, smaller and virtual, with a wide view.

**Callout (next):** Next: light doesn't only bounce. When it passes into water or glass it bends, and a straw looks broken.

**Changes:** `− toggle` · `+ both mirrors and the rule`

**Metrics:** R = 40 cm · f = 20 cm · u = ? · img = ?

## Recap

- Concave mirrors cave in; convex mirrors bulge out. Both obey the law of reflection bit by bit.
- The centre of curvature C is the centre of the ball; the radius of curvature R is its radius; the pole P is the middle of the mirror.
- A concave mirror brings parallel light to the focus F; the focal length is $f = \tfrac12 R$.
- Concave: object beyond F → real, upside-down image; object inside F → virtual, upright, bigger.
- Convex: virtual, upright, smaller image, wide field of view.

## Practice

1. A concave mirror has a radius of curvature of 30 cm. What is its focal length? — **Answer:** 15 cm — _Why:_ $f = \tfrac12 R = \tfrac12 \times 30$ cm $= 15$ cm.
2. Which kind of mirror is used as a car's side mirror, and why? — **Answer:** convex — _Why:_ it always gives an upright, smaller image, so a wide view of the road fits in.
3. Where should the bulb of a torch be placed in its concave reflector? — **Answer:** at the focus — _Why:_ light from the focus bounces off parallel, giving a narrow beam.
4. A make-up mirror has a focal length of 25 cm. To see an upright, bigger image of your face, should your face be closer than 25 cm or farther? — **Answer:** closer than 25 cm — _Why:_ only an object inside the focus gives an upright, bigger (virtual) image in a concave mirror.
5. A solar cooker's dish is cut from a ball with a radius of 1.2 m. How far from the middle of the dish should the pot be held? — **Answer:** 0.6 m — _Why:_ sunlight is parallel, so it meets at the focus: $f = \tfrac12 R = \tfrac12 \times 1.2$ m $= 0.6$ m.

## Visuals needed

- `mirror` (planned for `physics-2d`): concave and convex mirrors with hatching on the back, centre C, focus F and pole P. Until then: a thick blue `arc` with short `segment`s for hatching, `counter` dots for C, F and P.
- `ray`: rays as `segment`s with arrows; dashed `segment`s for rays traced back behind a mirror; reflections on the real arc (steps 2–4) and at the mirror's middle line (steps 5–7, as in ray diagrams).
- Object and image arrows (`segment` with arrow, accent and result).
- Spoons: oval `polygon` bowls and `rect` handles; `counter` persons for the images (one flipped).
- `angle` arcs and a shaded `polygon` for the focus proof; `panel` for the reasoning.

## Next up

`refraction`: so far light has only bounced; next it passes from air into water and bends, which is why a straw in a glass looks broken.
