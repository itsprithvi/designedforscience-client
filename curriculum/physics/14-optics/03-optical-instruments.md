---
id: optical-instruments
module: 14-optics
title: Microscopes and telescopes
summary: The Moon covers only half a degree of your sky. Two lenses make it fill ten degrees. Find out why "how big" really means "what angle", and how microscopes and telescopes make that angle bigger.
level: intermediate
minutes: 10
requires: [lens-power-and-combinations, the-eye]
curricula: [CBSE 12, ISC 12, TN 12]
---

# Microscopes and telescopes

## Why this matters

Look at the full Moon and it is a small bright disc; its craters are far too small to make out. Through a school telescope the craters jump out. A microscope does the same for the cells in an onion skin. Neither brings anything closer. Both make it cover a bigger angle at your eye, and two lenses far apart are all it takes.

## Goals

1. Explain that how big something looks depends on the angle it makes at your eye (ticks at step 2)
2. Derive the magnifying power of a magnifying glass, $M = \frac{D}{f}$ (ticks at step 4)
3. Explain the compound microscope as an objective's real image magnified by an eyepiece (ticks at step 5)
4. Derive the magnifying power of a telescope, $M = \frac{f_o}{f_e}$, and use it (ticks at step 8)

## Misconceptions this lesson fixes

- **A bigger magnifying glass magnifies more** → a small +20 D loupe magnifies twice as much as a wide +10 D reading lens: only the focal length matters (steps 3 and 4).
- **A telescope makes a huge image of the Moon inside the tube** → the image inside is less than 1 cm across; the eyepiece makes it cover a big angle (step 6).
- **A telescope brings things closer** → nothing moves; the angle at your eye gets bigger (steps 2 and 6).

## Metrics (HUD)

| key  | label         | meaning                                           |
| ---- | ------------- | ------------------------------------------------- |
| look | Looking at    | the object, and its size                          |
| th0  | Eye alone     | the angle it makes at your bare eye, at best      |
| th   | With the lens | the angle it makes through the lens or instrument |
| M    | Magnifying    | magnifying power $M = \frac{\theta}{\theta_0}$    |

Model: thin lenses; angles are small, so an angle in radians is height ÷ distance. Pictures are not to scale (heights and angles are stretched; straight lines stay straight). The near point is $D = 25$ cm, as in `the-eye`. Checked with python3. Moon: $\frac{3474\text{ km}}{384\,400\text{ km}} = 0.00904$ rad $= 0.518°$, written 0.52°. Ant 5 mm: at 25 cm $\frac{0.5}{25} = 0.020$ rad $= 1.15°$; 50 cm 0.57°; 100 cm 0.29°; 10 cm 2.86° (blurred). Magnifier, ant at F: $f = 5$ cm, $\theta = 0.10$ rad $= 5.7°$, $M = \frac{25}{5} = 5$; $f = 10$ cm, $2.9°$, $M = 2.5$; image at the near point instead: $1 + \frac{25}{5} = 6$. Microscope: $f_o = 2.0$ cm, cell at 2.2 cm: $\frac{1}{v} = \frac{1}{2.0} - \frac{1}{2.2}$, $v = 22$ cm, $|m_o| = 10$; eyepiece $f_e = 5.0$ cm, $M_e = 5$; $M = 50$; onion cell 0.2 mm: $\theta_0 = \frac{0.02}{25} = 0.0008$ rad $= 0.046°$, $\theta = 2.3°$. Telescope: $f_o = 100$ cm, $f_e = 5.0$ cm: $M = 20$, $\theta = 20 \times 0.518° = 10.4°$, tube 105 cm; Moon's image inside $100 \times 0.00904 = 0.90$ cm. Slider $f_e$ 2.5–25 cm: $M = 40$ (20.7°, 102.5 cm) to 4 (2.1°, 125 cm); 10 cm → 10 (5.2°). Input: $\frac{150}{3.0} = 50$, $\theta = 25.9°$ (26°); wrong: $150 + 3 = 153$ (length), $\frac{3}{150} = 0.02$, $150 \times 3 = 450$.

## Storyboard

### Step 1 · A tiny Moon · problem

**Title:** How do two lenses make the Moon bigger?

**Scene:** A dark night-sky strip (`rect`, ink, fill 0.85) on the left with a small full Moon (`circle`, filled, r 14) at (90, 150). An eye (`circle` r 26 with a small `polygon` lens) on the right at (730, 150). Two thin lines (`segment`, muted) from the top and bottom of the Moon meet at the eye, making a very thin angle, labelled "0.52°". Below, a telescope: a long tube (`rect`, muted) from x 160 to 560 at y 300 with a wide lens at the front labelled "objective, $f_o$ = 100 cm" and a small lens at the back labelled "eyepiece, $f_e$ = 5 cm". "Moon through it: ?" (tone `unknown`) beside the eyepiece.

**Body:**

The full Moon is 3474 km across and 384 000 km away. From your window it covers an angle of only about <b>half a degree</b>. Its craters are too small to make out.

A school telescope has two lenses: a long-focus lens at the front and a short-focus one at your eye. Through it, the craters are plain to see. <b>How much bigger does it make the Moon look, and why?</b>

**Callout (concept):** Half a degree is about the width of your little fingernail held at arm's length.

**Changes:** `+ the Moon and your eye` · `+ a telescope, objective 100 cm, eyepiece 5 cm` · `+ "?"`

**Metrics:** look = the Moon, 3474 km · th0 = 0.52° · th = ? · M = ?

### Step 2 · Angle at the eye · explore

**Title:** What makes something look big?

**Scene:** The sky and telescope go. An axis (`segment`, muted) at y 230; the eye at x 730. An ant drawn as an upright arrow (`segment`, accent, arrow), labelled "ant, 5 mm". Two lines (`segment`, given) from the top and bottom of the ant meet at the eye; an `angle` arc at the eye labelled with the angle. A dimension line under the axis: "25 cm". A slider moves the ant from 10 cm to 100 cm away. Closer than 25 cm the ant turns blurry (dashed outline copies either side) and "too close: blurred" appears (tone `error`).

**Body:**

Slide the ant towards your eye. It doesn't grow, but it makes a <b>bigger angle</b> at your eye, and the picture on your retina grows with it. How big a thing looks is its angle: its <b>angular size</b>.

For small angles, angle (in radians) = height ÷ distance. Closer than 25 cm, your near point, the ant blurs. So the best your bare eye can do is $\frac{5\text{ mm}}{250\text{ mm}} = 0.020$ rad $= 1.15°$.

**Changes:** `− sky and telescope` · `+ an ant and the angle it makes` · `+ distance slider`

**Metrics:** look = ant, 5 mm, 25 cm away · th0 = 1.15° · th = ? · M = ? (live: 50 cm → 0.57°; 100 cm → 0.29°; 10 cm → 2.86°, blurred)

**Interaction:** `slider`: distance of the ant, 10–100 cm in steps of 5 cm (starts at 25). The ant, the lines, the angle, the dimension line, the blur warning and the metrics update live.

### Step 3 · Which magnifier? · predict

**Title:** Big lens or small lens?

**Scene:** The slider and lines go. Two magnifying glasses side by side: a wide lens (`polygon`, blue, 160 units tall, thin) at x 230 labelled "reading lens, +10 D, 8 cm wide", and a small fat loupe (`polygon`, blue, 50 units tall) at x 560 labelled "jeweller's loupe, +20 D, 2 cm wide". Before the answer "?" above each (tone `unknown`); after it, "2.5 ×" above the reading lens and "5 ×" above the loupe (tone `result`).

**Body:**

You want to look at the ant through a magnifying glass. You can have a wide <b>+10 D</b> reading lens or a small <b>+20 D</b> jeweller's loupe. Which makes the ant look bigger?

After the reveal:

The loupe: it makes the ant look <b>5 times</b> bigger, the reading lens only 2.5 times. The width of a lens only decides how much light it collects and how much you see at once. The next step shows why the power is what counts.

**Changes:** `− slider and angle` · `+ a wide +10 D lens and a small +20 D loupe` · `~ (after you answer) how much each magnifies`

**Metrics:** look = ant, 5 mm · th0 = 1.15° · th = ? · M = ? (after the answer: M = 5 with the loupe)

**Interaction:** `predict`: "Which makes the ant look bigger?" Choices: (a) "the wide reading lens: more glass bends more light" (b) "the small +20 D loupe" ✔ (c) "both the same: a magnifying glass is a magnifying glass". Hint for (a): "Width decides how much light a lens gathers, not how sharply it bends it. Bending is set by the curve of the faces, which the power measures." Hint for (c): "The two lenses have different powers, so different focal lengths. A stronger lens bends light more sharply."

### Step 4 · Magnifying glass · derive

**Title:** Why $M = \frac{D}{f}$

**Scene:** The reading lens goes. The loupe on the axis (y 200) at x 420, its focus F (`counter`, ink) 5 cm in front at x 320 (20 units per cm). The ant stands at F. Two rays (given) from the ant's tip: one to the lens centre, going straight on; one parallel to the axis, bending at the lens. They leave parallel into the eye just behind the lens (x 470); an `angle` arc at the lens centre labelled "θ". On the right a `panel` "Magnifying glass": "Eye alone, ant at 25 cm: $\theta_0 = \dfrac{h}{D}$", "Lens, ant at F: $\theta = \dfrac{h}{f}$", "$M = \dfrac{\theta}{\theta_0} = \dfrac{D}{f}$" (highlighted), "$\dfrac{25\text{ cm}}{5\text{ cm}} = 5$".

**Body:**

Hold the loupe so the ant sits at its focus. Rays from the ant's tip leave the lens <b>parallel</b>, so your relaxed eye sees the ant at an angle $\theta = \frac{h}{f}$, read off the ray through the centre, which goes straight.

Without the lens, the best is $\theta_0 = \frac{h}{D}$ with $D = 25$ cm. The ratio is the <b>magnifying power</b> $M = \frac{\theta}{\theta_0} = \frac{D}{f}$. For the loupe, $f = 5$ cm and $M = 5$; for the reading lens, $f = 10$ cm and $M = 2.5$.

**Callout (tip):** Move the ant a little inside F and the image comes in to 25 cm: then $M = 1 + \frac{D}{f} = 6$, a little more, but your eye has to strain to focus.

**Changes:** `− the reading lens` · `+ the ant at the loupe's focus, with two rays` · `+ the working`

**Metrics:** look = ant, 5 mm · th0 = 1.15° · th = 5.7° · M = 5

### Step 5 · Compound microscope · derive

**Title:** Two lenses: magnify, then magnify again

**Scene:** The axis moves up to y 110. An onion cell (small upright arrow, accent) at x 60, labelled "cell". The objective (small fat lens, x 108) labelled "objective $f_o$ = 2.0 cm". Two rays (given) from the cell's tip cross the axis and meet at a big upside-down real image (arrow, result) at x 592, labelled "real image, 10 ×". The eyepiece (lens, x 702) labelled "eyepiece $f_e$ = 5.0 cm", with the image at its focus; two rays (accent) from the image's tip leave it parallel, towards your eye. Bottom left a `panel` "Compound microscope": "Objective: $v = 22$ cm for $u = 2.2$ cm", "$|m_o| = \dfrac{v}{u} = \dfrac{22}{2.2} = 10$", "Eyepiece: $M_e = \dfrac{D}{f_e} = \dfrac{25}{5} = 5$", "$M = 10 \times 5 = 50$" (highlighted).

**Body:**

A microscope puts the cell <b>just beyond the focus</b> of a strong, short-focus lens, the objective. It makes a real, upside-down image 22 cm away, <b>10 times</b> as tall as the cell.

The eyepiece is a magnifying glass for that image, placed so the image sits at its focus. It multiplies the angle by another $\frac{25}{5} = 5$. Together: <b>$M = 10 \times 5 = 50$</b>. A 0.2 mm onion cell, 0.046° to your bare eye, now covers 2.3°.

**Callout (insight):** The final view is upside down. Slide makers and microscope users get used to moving the slide the "wrong" way.

**Changes:** `− the loupe` · `+ objective, real image, eyepiece` · `+ the working: the two magnifications multiply`

**Metrics:** look = onion cell, 0.2 mm · th0 = 0.046° · th = 2.3° · M = 50

### Step 6 · Telescope · derive

**Title:** Why $M = \frac{f_o}{f_e}$

**Scene:** The microscope goes. The axis at y 150. The objective (wide thin lens, x 120) and, 105 cm later, the eyepiece (small lens, x 645); scale 5 units per cm. Three parallel rays (given) from the top edge of the Moon arrive tilted by θ₀ (drawn much larger than 0.52°), cross at one point (`counter`, result) on the focal plane at x 620, h below the axis, then spread to the eyepiece and leave parallel, tilted by the much bigger θ (accent), towards your eye. Labels "θ₀", "θ", "$h$", "$f_o$ = 100 cm", "$f_e$ = 5 cm". Bottom left a `panel` "Telescope": "Objective: image at its focus, $h = f_o\,\theta_0$", "Eyepiece: $\theta = \dfrac{h}{f_e}$", "$M = \dfrac{\theta}{\theta_0} = \dfrac{f_o}{f_e}$" (highlighted), "$100 \div 5 = 20$: $0.52^\circ \to 10.4^\circ$".

**Body:**

Light from one edge of the Moon arrives as parallel rays, tilted by $\theta_0$. The objective brings them to a point on its focal plane, a height $h = f_o\theta_0$ from the axis. The eyepiece's focus is at the same place, so the light leaves it parallel again, tilted by $\theta = \frac{h}{f_e}$.

Divide: <b>$M = \frac{f_o}{f_e}$</b> $= \frac{100}{5} = 20$. The Moon now covers $20 \times 0.52° = 10.4°$, and the craters show. The two lenses are $f_o + f_e = 105$ cm apart.

**Callout (warn):** The telescope doesn't make a big Moon inside the tube. Its image is only $100 \times 0.00904 = 0.90$ cm across. What the telescope enlarges is the angle at your eye.

**Changes:** `− the microscope` · `+ objective and eyepiece 105 cm apart` · `+ the working: the angle grows by $\frac{f_o}{f_e}$`

**Metrics:** look = the Moon, 3474 km · th0 = 0.52° · th = 10.4° · M = 20

### Step 7 · Swap the eyepiece · explore

**Title:** Change the eyepiece

**Scene:** The ray diagram goes. Left: the telescope as a tube (`rect`, muted) drawn to scale (3 units per cm) with the objective at x 40 and the eyepiece at the far end, labelled "tube: 105 cm". Right: a round view (`polygon` circle outline, r 150, centre (600, 225)) showing the Moon (`polygon` circle, accent, fill) with a few craters (small `circle`s), its radius growing with $M$; under it "Moon looks 10.4° wide". A tiny reference disc under the tube: "bare eye, same scale". A readout: "$M = \dfrac{100}{5} = 20$". A slider sets $f_e$ from 2.5 cm to 25 cm.

**Body:**

Telescopes come with a box of eyepieces. Slide to swap them. A <b>shorter</b> eyepiece focal length gives a bigger magnifying power, and the tube gets slightly shorter, since the lenses sit $f_o + f_e$ apart.

With $f_e = 2.5$ cm, $M = 40$ and the Moon almost fills the view. With $f_e = 25$ cm, $M$ is only 4.

**Changes:** `− the rays` · `+ the view through the eyepiece` · `+ eyepiece slider`

**Metrics:** look = the Moon · th0 = 0.52° · th = 10.4° · M = 20 (live: $f_e$ = 2.5 cm → 20.7°, 40; 10 cm → 5.2°, 10; 25 cm → 2.1°, 4)

**Interaction:** `slider`: eyepiece focal length $f_e$, 2.5–25 cm in steps of 2.5 cm (starts at 5). The tube length, the Moon in the view, the readout and the metrics update live.

### Step 8 · Kavalur telescope · technique

**Title:** Work out the magnifying power

**Scene:** The view empties. The telescope tube (2 units per cm) with the objective labelled "$f_o$ = 150 cm" and the eyepiece "$f_e$ = 3.0 cm"; "M = ?" (tone `unknown`). After the answer: "M = 50" (tone `result`) and the Moon returns in the view, 50 × larger, "Moon looks 26° wide".

**Body:**

At a stargazing night near the Kavalur observatory, a club telescope has an objective of focal length 150 cm and an eyepiece of 3.0 cm. What is its magnifying power?

After the reveal:

$M = \frac{f_o}{f_e} = \frac{150}{3.0} = 50$. The half-degree Moon now spans about $50 \times 0.52° = 26°$, and the lenses are $153$ cm apart.

**Changes:** `− slider` · `+ a telescope with 150 cm and 3.0 cm lenses` · `~ (after you answer) the Moon at 50 ×`

**Metrics:** look = the Moon · th0 = 0.52° · th = ? · M = ? (after the answer: th = 26° · M = 50)

**Interaction:** `input`: "Magnifying power M = …" Answer 50, tolerance 0.1. Hint for 153: "That is how far apart the lenses are, $f_o + f_e$. The magnifying power is a ratio." Hint for 0.02: "Upside down: the long-focus objective goes on top, $\frac{f_o}{f_e}$." Hint for 450: "Multiplying gives $\text{cm}^2$. Magnifying power has no unit: divide the two focal lengths." Any other answer: "Use $M = \frac{f_o}{f_e}$ with both in cm."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** On the left the view through the telescope at 20 × ("through the telescope: 20 ×"); on the right a `panel` "Magnifying power": "Magnifier: $M = \dfrac{D}{f}$", "Microscope: $M = m_o \times \dfrac{D}{f_e}$", "Telescope: $M = \dfrac{f_o}{f_e}$".

**Body:**

- How big a thing looks is the <b>angle</b> it makes at your eye. Your bare eye does best at $D = 25$ cm.
- Magnifying glass, object at F: <b>$M = \frac{D}{f}$</b>. The power counts, not the width.
- Microscope: the objective makes a real, enlarged image; the eyepiece magnifies it. <b>$M = m_o \times \frac{D}{f_e}$</b>.
- Telescope: <b>$M = \frac{f_o}{f_e}$</b>, lenses $f_o + f_e$ apart. It enlarges the angle, not the image.

**Callout (next):** Next: why light bends at all. Picture light as a wave, and let every point on it start a new wave.

**Changes:** `− the club telescope` · `+ recap card`

**Metrics:** look = the Moon · th0 = 0.52° · th = 10.4° · M = 20

## Recap

- Apparent size = angle at the eye (angular size); the near point is $D = 25$ cm.
- Magnifier with image at infinity: $M = \frac{D}{f}$; with image at the near point: $1 + \frac{D}{f}$.
- Compound microscope: $M = m_o \times \frac{D}{f_e}$; the final image is upside down.
- Astronomical telescope (normal adjustment): $M = \frac{f_o}{f_e}$, length $f_o + f_e$.

## Practice

1. A magnifying glass has a focal length of 4 cm. What is its magnifying power when the object is at its focus? — **Answer:** 6.25 — _Why:_ $M = \frac{D}{f} = \frac{25}{4} = 6.25$.
2. A telescope has $f_o = 120$ cm and $f_e = 4.0$ cm. Find its magnifying power and the distance between the lenses. — **Answer:** 30; 124 cm — _Why:_ $M = \frac{120}{4.0} = 30$; the lenses are $f_o + f_e = 124$ cm apart.
3. A microscope's objective makes an image 12 times as tall as the object. The eyepiece has $f_e = 2.5$ cm. What is the magnifying power? — **Answer:** 120 — _Why:_ $M_e = \frac{25}{2.5} = 10$, so $M = 12 \times 10 = 120$.
4. You look through the telescope from step 6 ($f_o = 100$ cm, $f_e = 5$ cm) from the wrong end. What do you see? — **Answer:** the Moon 20 times smaller — _Why:_ now the 5 cm lens is in front: $M = \frac{5}{100} = 0.05$, so angles shrink 20 times.
5. You want the Moon (0.52°) to look 13° wide through a telescope with $f_o = 100$ cm. Which eyepiece do you need? — **Answer:** $f_e = 4$ cm — _Why:_ $M = \frac{13}{0.52} = 25$, so $f_e = \frac{100}{25} = 4$ cm.

## Visuals needed

- `lens` (for kit `physics-2d`): thin and fat converging lenses as `polygon`s; the eye as a `circle` with a small lens.
- `ray`: rays as `segment`s bending at the lens plane (thin lens), parallel bundles leaving an eyepiece.
- Object and image arrows (`segment` with arrow); `angle` arcs for θ₀ and θ at the eye.
- Telescope tube (`rect`), view circle (`circle`, filled) with the Moon and craters (`circle`s).
- `panel` for the working; `text` for the readout.

## Next up

`huygens-principle`: so far light has been rays. Treat it as a wave instead, and every point on a wavefront becomes a source, which explains reflection and refraction.
