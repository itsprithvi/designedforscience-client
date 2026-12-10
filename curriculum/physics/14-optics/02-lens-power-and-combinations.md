---
id: lens-power-and-combinations
module: 14-optics
title: "Lens maker's formula and power"
summary: A glassmaker grinds two faces on a piece of glass. How strong will the lens be, why does it go weak under water, and what happens when you stack two lenses?
level: intermediate
minutes: 10
requires: [mirror-and-lens-formulas, refraction]
curricula: [CBSE 12, ISC 12, TN 12]
---

# Lens maker's formula and power

## Why this matters

In the last lesson the focal length was handed to you. But somebody has to grind the lens, and they need to know which curves give which focal length. Opticians also stack lenses in a trial frame until your eyes see sharply. This lesson finds the rule for both, starting from the wedge picture of a lens you met in `lenses`.

## Goals

1. See how flatter faces give a longer focal length (ticks at step 2)
2. Show that a thin wedge turns light by $(n-1)A$ (ticks at step 3)
3. Derive the lens maker's formula $\frac{1}{f} = (n-1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$ (ticks at step 4)
4. Use power in dioptres, and add the powers of lenses in contact: $P = P_1 + P_2$ (ticks at step 7)

## Misconceptions this lesson fixes

- **A lens's focal length is fixed by its shape alone** → the same glass lens has $f = 20$ cm in air and about 78 cm in water (step 5).
- **The faces' radius is the focal length** → that is true only for an equiconvex lens with $n = 1.50$ (steps 2 and 4).
- **To combine two lenses, add their focal lengths** → you add their powers: $+5$ D and $-2$ D make $+3$ D, $f = 33.3$ cm, not $20 + (-50) = -30$ cm (steps 7 and 9).

## Metrics (HUD)

| key | label        | meaning                                                   |
| --- | ------------ | --------------------------------------------------------- |
| n   | Index        | refractive index of the lens glass                        |
| R   | Radius       | radius of curvature of each face, cm                      |
| f   | Focal length | focal length, cm (+ converging, − diverging, from step 6) |
| P   | Power        | power $P = \frac{1}{f}$ with $f$ in metres, in dioptres   |

Sign convention as in `mirror-and-lens-formulas`: distances from the lens, + in the direction the light travels. A face's radius $R$ is + if its centre of curvature lies on the far (outgoing) side. Drawing scale: 6 scene units per cm along the axis. Checked values (python): equiconvex, $n = 1.50$, $R_1 = +20$ cm, $R_2 = -20$ cm: $\frac{1}{f} = 0.50 \times \frac{2}{20} = \frac{1}{20}$, $f = 20$ cm, $P = +5.0$ D; for any $R$ the equiconvex lens with $n = 1.50$ has $f = R$ (slider 10–40 cm). Thin wedge $A = 20°$, $n = 1.50$: $(n-1)A = 10°$ (exact, at minimum deviation: 10.2°). In water: $\frac{1.50}{1.33} = 1.128$, $\frac{1}{f} = 0.128 \times \frac{2}{20} = 0.0128$ per cm, $f = 78.2$ cm, $P = +1.28$ D. Equiconcave: $f = -20$ cm, $P = -5.0$ D. Contact: $+5 + (-2) = +3$ D, $f = 33.3$ cm; wrong: $20 + (-50) = -30$ cm. Slider: $P_2$ from −5 to +5 D, total 0 (parallel light stays parallel) to +10 D ($f = 10$ cm). Input: $+4.0 - 1.5 = +2.5$ D, $f = 40$ cm; wrong: $25 + (-66.7) = -41.7$ cm; ignoring the sign $4.0 + 1.5 = 5.5$ D, 18.2 cm.

## Storyboard

### Step 1 · Grinding a lens · problem

**Title:** How strong will this lens be?

**Scene:** A principal axis (`segment`, muted) at y 220. A biconvex glass lens (`polygon`, blue, fill 0.25) at x 200, its two faces drawn as parts of circles of radius 20 cm (120 units). Faint dashed `arc`s continue each face's circle; their centres C₁ (x 307) and C₂ (x 93) are `counter` dots labelled "C₁" and "C₂", each with a radius line (`segment`, muted) labelled "R = 20 cm". Two parallel rays (`segment`, given), above and below the axis, come in from the left and stop at the lens. On the right, "f = ?" (`text`, unknown). At the top: "glass, n = 1.50".

**Body:**

A glassmaker in Firozabad grinds a lens from glass with refractive index $n = 1.50$. Each face is curved like part of a ball of <b>radius 20 cm</b>. This is the <b>radius of curvature</b> $R$, and the ball's centre is the face's centre of curvature, C.

Parallel light will meet at a focus somewhere behind the lens. <b>How far away, and how strong is the lens?</b>

**Callout (concept):** Each face is part of a sphere. A flat face is part of a sphere of infinite radius.

**Changes:** `+ glass lens, n = 1.50` · `+ both faces curved, radius 20 cm` · `+ "f = ?"`

**Metrics:** n = 1.50 · R = 20 cm · f = ? · P = ?

### Step 2 · Flatter faces · explore

**Title:** Change the curve

**Scene:** The arcs and centres go. Five parallel rays (given) cross the lens and meet at the focus F (`counter`, ink, label "F" below); a dimension line (`segment`, both arrows) "f = 20 cm" above. A slider changes both radii together from 10 cm to 40 cm: the lens gets fatter or thinner, F moves and the rays follow. A readout on the right: "R = 20 cm → f = 20 cm".

**Body:**

Slide to change how curved the faces are. Strongly curved faces make a <b>fat lens</b> that bends light sharply, so the focus is close. Flatter faces make a thin lens and a distant focus.

For this glass the focal length comes out equal to the radius every time. That is a coincidence of $n = 1.50$; the formula will show why.

**Changes:** `− the circles and their centres` · `+ rays meeting at F` · `+ radius slider`

**Metrics:** n = 1.50 · R = 20 cm · f = 20 cm · P = ? (live: R = 10 → f = 10 cm; R = 40 → f = 40 cm)

**Interaction:** `slider`: radius $R$, 10–40 cm in steps of 1 cm (starts at 20). The lens shape, the rays, F, the dimension line, the readout and the metrics update live.

### Step 3 · One thin wedge · derive

**Title:** How much does a wedge turn light?

**Scene:** The lens goes. A tall thin glass wedge (`polygon`, blue, fill 0.25) with its sharp edge at the top, angle $A = 20°$ (`angle`, labelled "A = 20°"). A ray (accent) comes in climbing gently, crosses the wedge level with its base, and leaves sloping down. A dashed line (muted) carries the incoming ray straight on; the `angle` between it and the outgoing ray is labelled "δ ≈ 10°". On the right a `panel` "Thin wedge": "Face 1: $i_1 = n\,r_1$", "Face 2: $e = n\,r_2$", "$r_1 + r_2 = A$", "$\delta = (i_1 - r_1) + (e - r_2)$", "$\delta = nA - A = (n-1)A$" (highlighted), "$0.50 \times 20^\circ = 10^\circ$".

**Body:**

Earlier you saw that a lens acts like a stack of glass wedges. So first: how much does one thin wedge turn a ray? For small angles, $\sin\theta \approx \theta$, so Snell's law at each face becomes $i = n\,r$.

The ray turns by $(i_1 - r_1)$ at the first face and $(e - r_2)$ at the second. Inside, the two normals meet at the same angle as the faces, so $r_1 + r_2 = A$. Adding up: <b>$\delta = (n-1)A$</b>.

**Callout (tip):** A wedge of angle 20° made of glass with $n = 1.50$ turns light by about $0.50 \times 20^\circ = 10^\circ$, always towards its thick end.

**Changes:** `− slider and lens` · `+ one thin wedge, A = 20°` · `+ the turning angle δ, worked out`

**Metrics:** n = 1.50 · R = 20 cm · f = 20 cm · P = ?

### Step 4 · The lens maker's formula · derive

**Title:** Every slice is a wedge

**Scene:** Back to the lens with $R = 20$ cm (x 200). One ray (accent) at height $h$ above the axis bends at the lens and goes to F (x 320). At the point where it crosses, the two faces' tangent lines (`segment`, given) are extended until they meet, making a thin wedge (`polygon`, given, fill 0.3) labelled "A". Dashed radii (muted) run from C₁ and C₂ to the two crossing points. "$h$" labels the height. On the right a `panel` "Lens maker's formula": "$A = \dfrac{h}{R_1} + \dfrac{h}{R_2}$ (sizes)", "$\delta = (n-1)A$", "to reach F: $\delta = \dfrac{h}{f}$", "$\dfrac{1}{f} = (n-1)\left(\dfrac{1}{R_1} - \dfrac{1}{R_2}\right)$" (highlighted), "$0.50\left(\dfrac{1}{20} - \dfrac{1}{-20}\right) = \dfrac{1}{20}$ ✓".

**Body:**

At height $h$, each face is tilted by the angle at its centre, about $\frac{h}{R}$ (in radians: arc ÷ radius). So this slice of the lens is a thin wedge with $A = \frac{h}{R_1} + \frac{h}{R_2}$, and it turns the ray by $(n-1)A$.

To cross the axis a distance $f$ away, the ray must turn by $\frac{h}{f}$. Set them equal and $h$ cancels, so <b>every ray meets at the same F</b>. With signs ($R_2 = -20$ cm here) this is the <b>lens maker's formula</b>: $\frac{1}{f} = (n-1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$.

**Callout (insight):** With $n = 1.50$ and equal radii, $(n-1) \times \frac{2}{R} = \frac{1}{R}$, so $f = R$. That was the coincidence on the slider.

**Changes:** `− the wedge` · `+ one ray at height h, with the wedge-shaped slice it crosses` · `+ the formula, line by line`

**Metrics:** n = 1.50 · R = 20 cm · f = 20 cm · P = ?

### Step 5 · Under water · predict

**Title:** Drop the lens into water

**Scene:** The lens and parallel rays inside a tank of water (`rect`, blue, fill 0.15) with the label "water, n = 1.33". The lens is at x 150. Before the answer the rays stop at the lens and "f = ?" sits on the right. After the answer: the rays meet far away at x 619, labelled "F in water, 78 cm"; faint dashed lines (muted) show where they met in air, labelled "in air: 20 cm".

**Body:**

Now the same glass lens sits at the bottom of a bucket of water. What happens to its focal length?

After the reveal:

The formula's $n$ is how much slower light goes in the glass <b>than around it</b>. In water that is $\frac{1.50}{1.33} = 1.128$, so $(n-1)$ drops from 0.50 to 0.128.

$\frac{1}{f} = 0.128 \times \left(\frac{1}{20} + \frac{1}{20}\right) = \frac{1}{78.2}$, so $f = 78$ cm. The lens is about four times weaker.

**Callout (warn):** A lens has no fixed focal length of its own. $n$ in the formula is the lens compared with what surrounds it. In a liquid that bends light as much as glass, the lens vanishes and does nothing at all.

**Changes:** `− the formula` · `+ a tank of water around the lens` · `~ (after you answer) the focus moves out to 78 cm`

**Metrics:** n = 1.50 in 1.33 · R = 20 cm · f = ? · P = ? (after the answer: f = 78 cm · P = +1.3 D)

**Interaction:** `predict`: "In water, the lens's focal length…" Choices: (a) "stays 20 cm: it depends only on the lens's shape" (b) "gets shorter: water helps it bend light" (c) "gets longer: the lens is weaker" ✔ (d) "the lens turns into a diverging lens". Hint for (a): "Bending happens where light changes speed. Water slows light too, so the change at each face is smaller than in air." Hint for (b): "Water around the lens means light slows down less when it enters the glass. Less change in speed means less bending." Hint for (d): "Glass (1.50) still slows light more than water (1.33), so the lens still converges, only less."

### Step 6 · Power in dioptres · insight

**Title:** Converging and diverging, in dioptres

**Scene:** The water goes. A toggle switches the lens. **Converging:** the biconvex lens at x 300, rays meeting at F (x 420), labels "R₁ = +20 cm", "R₂ = −20 cm". **Diverging:** an equiconcave lens (thin middle, thick edges), the rays spreading out; dashed lines (muted) trace them back to a focus F 20 cm in front (x 180); labels "R₁ = −20 cm", "R₂ = +20 cm". On the right a `panel` "Power": "$P = \dfrac{1}{f}$, $f$ in metres", and "$\dfrac{1}{+0.20\text{ m}} = +5.0$ D" or "$\dfrac{1}{-0.20\text{ m}} = -5.0$ D".

**Body:**

Opticians describe a lens by its <b>power</b> $P = \frac{1}{f}$, with $f$ in metres, in dioptres (D), as you met for glasses. Our lens has $f = 0.20$ m, so $P = +5.0$ D. Switch to a lens that caves in.

The same formula handles it. Both radii change sign, so $\frac{1}{f} = 0.50\left(\frac{1}{-20} - \frac{1}{20}\right) = -\frac{1}{20}$. A negative focal length means a <b>diverging lens</b>, and its power is $-5.0$ D.

**Changes:** `+ converging / diverging switch` · `+ the power, in dioptres`

**Metrics:** converging: n = 1.50 · R = 20 cm · f = +20 cm · P = +5.0 D; diverging: f = −20 cm · P = −5.0 D

**Interaction:** `toggle`: "Converging", "Diverging". The lens shape, the rays, the radius labels, the panel and the metrics switch.

### Step 7 · Two lenses touching · derive

**Title:** Why powers add

**Scene:** The +5.0 D lens (x 200) with a −2.0 D lens (concave, x 216) touching it, labelled "+5.0 D" and "−2.0 D". Parallel rays enter; faint dashed lines (muted) show where the first lens alone would bring them, 20 cm away (x 320, "lens 1 alone: 20 cm"); the real rays meet farther away at F (x 400, "together: 33.3 cm"). On the right a `panel` "Lenses in contact": "Lens 1: $\dfrac{1}{v_1} - \dfrac{1}{u} = \dfrac{1}{f_1}$", "Lens 2: $\dfrac{1}{v} - \dfrac{1}{v_1} = \dfrac{1}{f_2}$", "Add: $\dfrac{1}{v} - \dfrac{1}{u} = \dfrac{1}{f_1} + \dfrac{1}{f_2}$", "$P = P_1 + P_2$" (highlighted), "$+5 + (-2) = +3$ D: $f = 33.3$ cm".

**Body:**

An optician's trial frame holds two lenses touching. The first lens makes an image at $v_1$. The second lens takes that image as its object, at the same distance because the lenses touch, and makes the final image at $v$.

Write the lens formula for each and add them: $\frac{1}{v_1}$ cancels. The pair acts as one lens with $\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2}$. In dioptres: <b>$P = P_1 + P_2$</b>.

**Callout (tip):** This is why opticians use dioptres. $+5.0$ D and $-2.0$ D make $+3.0$ D, which is $f = \frac{1}{3.0} = 0.333$ m. Focal lengths don't add: $20 + (-50) = -30$ cm is wrong.

**Changes:** `− the switch` · `+ a −2.0 D lens touching the first` · `+ the working: the powers add`

**Metrics:** n = — · R = — · f = +33.3 cm · P = +3.0 D

### Step 8 · Trial frame · explore

**Title:** Stack a second lens

**Scene:** The +5.0 D lens at x 140 with a second lens touching it. A slider sets the second lens's power from −5.0 D to +5.0 D: its shape changes from caved-in through flat to bulging, and its label shows the power. The rays meet at F, which slides between 10 cm and 100 cm away; at $P = 0$ they leave parallel. A readout on the right: "+5.0 + (−2.0) = +3.0 D → f = 33.3 cm" (or "f = ∞: no focus").

**Body:**

Slide the second lens's power. A positive lens pulls the focus closer; a negative one pushes it away. The powers always add.

At $-5.0$ D the two lenses cancel: parallel light leaves parallel, as through a flat window. This is how an optician finds your prescription, one trial lens at a time.

**Changes:** `+ power slider for the second lens` · `+ readout`

**Metrics:** n = — · R = — · f = +33.3 cm · P = +3.0 D (live: P₂ = +5 → P = +10 D, f = 10 cm; P₂ = −4 → +1 D, 100 cm; P₂ = −5 → 0 D, f = ∞)

**Interaction:** `slider`: second lens power $P_2$, −5 to +5 D in steps of 0.5 D (starts at −2). The second lens's shape and label, the rays, F, the readout and the metrics update live.

### Step 9 · Find the focal length · technique

**Title:** Two lenses in a frame

**Scene:** Two touching lenses at x 140 labelled "+4.0 D" and "−1.5 D", parallel rays entering, "f = ?" on the right. After the answer the rays meet at F, 40 cm away (x 380), with a dimension line "f = 40 cm".

**Body:**

An optician puts a $+4.0$ D lens and a $-1.5$ D lens together in the trial frame. What is the focal length of the pair, in centimetres?

After the reveal:

$P = +4.0 + (-1.5) = +2.5$ D, so $f = \frac{1}{2.5} = 0.40$ m $= 40$ cm. A converging pair, focusing 40 cm away.

**Changes:** `− slider` · `+ a +4.0 D and a −1.5 D lens` · `~ (after you answer) the focus at 40 cm`

**Metrics:** n = — · R = — · f = ? · P = ? (after the answer: f = +40 cm · P = +2.5 D)

**Interaction:** `input`: "The focal length of the pair is … cm." Answer 40, tolerance 0.5. Hint for −41.7 or −42: "You added the focal lengths (25 cm and −66.7 cm). Add the powers instead, then turn the total upside down." Hint for 18.2 or 18: "The second lens has a minus sign: $+4.0 + (-1.5)$, not $4.0 + 1.5$." Hint for 2.5: "That is the power, in dioptres. The focal length is $\frac{1}{P}$ metres." Any other answer: "Add the powers: $P = +4.0 + (-1.5)$. Then $f = \frac{1}{P}$ in metres; multiply by 100 for centimetres."

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The biconvex lens with its rays meeting at F; a `panel` of rules on the right.

**Body:**

- A thin wedge turns light by <b>$(n-1)A$</b>, towards its thick end.
- Each slice of a lens is a wedge, so <b>$\frac{1}{f} = (n-1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$</b>, with $R$ + when the centre is on the outgoing side.
- $n$ is the lens compared with its surroundings: in water a glass lens gets weaker.
- Power <b>$P = \frac{1}{f}$</b>, $f$ in metres, in dioptres; diverging lenses have negative power.
- Lenses in contact: <b>$P = P_1 + P_2$</b>.

**Callout (next):** Next: put two lenses far apart instead of touching, and you get a microscope or a telescope.

**Changes:** `− the two lenses` · `+ recap card`

**Metrics:** n = 1.50 · R = 20 cm · f = +20 cm · P = +5.0 D

## Recap

- Thin wedge: $\delta = (n-1)A$.
- Lens maker's formula: $\frac{1}{f} = (n-1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$.
- $n$ is relative to the surrounding medium.
- Power: $P = \frac{1}{f}$ ($f$ in m), in dioptres.
- Thin lenses in contact: $P = P_1 + P_2$.

## Practice

1. A plano-convex lens (one face flat) of glass with $n = 1.50$ has its curved face of radius 15 cm. Find its focal length and power. — **Answer:** $f = 30$ cm, $P = +3.3$ D — _Why:_ the flat face has $\frac{1}{R} = 0$, so $\frac{1}{f} = 0.50 \times \frac{1}{15} = \frac{1}{30}$; $P = \frac{1}{0.30} = 3.3$ D.
2. A $+6.0$ D lens and a $-4.0$ D lens are held together. What is the focal length of the pair? — **Answer:** 50 cm, converging — _Why:_ $P = +6.0 - 4.0 = +2.0$ D, so $f = \frac{1}{2.0} = 0.50$ m.
3. An equiconvex lens of glass with $n = 1.60$ has faces of radius 24 cm. Find its focal length. — **Answer:** 20 cm — _Why:_ $\frac{1}{f} = 0.60 \times \left(\frac{1}{24} + \frac{1}{24}\right) = \frac{1.2}{24} = \frac{1}{20}$.
4. A converging glass lens ($n = 1.50$) is dipped in carbon disulphide, a liquid with $n = 1.63$. What happens to it? — **Answer:** it becomes a weak diverging lens — _Why:_ relative to the liquid, $n = \frac{1.50}{1.63} = 0.92$, so $(n - 1)$ is negative and so is $f$: light is faster in the glass than around it.
5. Riya needs $-2.0$ D glasses. The optician has already put a $+0.5$ D lens in the trial frame. Which lens must be added, and what is its focal length? — **Answer:** a $-2.5$ D lens, $f = -40$ cm (diverging) — _Why:_ $+0.5 + P_2 = -2.0$, so $P_2 = -2.5$ D and $f = \frac{1}{-2.5} = -0.40$ m.

## Visuals needed

- `lens` (new, for kit `physics-2d`): a lens drawn from its two signed radii (convex, flat or concave faces). Until then: a `polygon` built from two circular profiles.
- `ray`: parallel rays as `segment`s, meeting at F or traced back (dashed) to a virtual F.
- Thin wedge (`polygon`) with `angle` arcs for A and δ; tangent lines (`segment`) and a shaded slice (`polygon`, fill) on the lens.
- `rect` (blue, fill) for the water tank; `panel` for the working; `text` for the readout.

## Next up

`optical-instruments`: two lenses far apart make a microscope or a telescope, and what you see depends on the angle at your eye.
