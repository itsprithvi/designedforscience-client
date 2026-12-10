---
id: diffraction
module: 14-optics
title: Diffraction and the limit of resolution
summary: Shine a laser through one narrow slit and the light spreads into a band far wider than the slit. That same spreading decides how far away you can still tell a truck's two headlights apart.
level: intermediate
minutes: 10
requires: [youngs-double-slit]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Diffraction and the limit of resolution

## Why this matters

Hold two fingers almost touching and look at a tube light through the thin gap: faint dark lines appear inside it. Light squeezing through a narrow opening spreads out, and this spreading, called diffraction, is why a far-off truck's two headlights merge into one and why no telescope can show unlimited detail.

## Goals

1. Describe the single-slit pattern: a wide bright central band with faint bands either side (ticks at step 2)
2. Explain the dark fringes by pairing up wavelets from the two halves of the slit (ticks at step 3)
3. Use $a\sin\theta = n\lambda$ for the dark fringes and find the width of the central band, $2\lambda D/a$ (ticks at step 4)
4. Explain why a narrower slit spreads light more, and when diffraction matters (ticks at step 5)
5. Use Rayleigh's rule $\theta_{\min} \approx 1.22\lambda/a$ to find the smallest angle an eye or telescope can resolve (ticks at step 7)

## Misconceptions this lesson fixes

- **A narrow slit makes a thin line of light, the same width as the slit** → a 0.10 mm slit makes a central band 26 mm wide, 260 times wider (step 2).
- **For one slit, $a\sin\theta = n\lambda$ gives bright fringes, as in Young's experiment** → for one slit it gives the dark fringes (step 4).
- **A narrower slit makes a narrower pattern** → halving the slit doubles the width of the central band (step 5).
- **A bigger magnification always shows more detail** → a blurred image stays blurred when magnified; only a wider opening or shorter waves resolve finer detail (step 7).

## Metrics (HUD)

| key | label          | meaning                                                  |
| --- | -------------- | -------------------------------------------------------- |
| lam | Wavelength λ   | wavelength of the light, nm                              |
| a   | Opening a      | width of the slit, or diameter of a round hole           |
| w   | Central band   | width of the bright central band on the wall             |
| th  | Smallest angle | smallest angle between two points that can be told apart |

Checked with python3. Red laser $\lambda = 650$ nm, slit $a = 0.10$ mm, wall $D = 2.0$ m: first dark fringe $\sin\theta = 650 \times 10^{-9} \div 0.10 \times 10^{-3} = 0.0065$, $\theta = 0.372°$, $y_1 = \lambda D/a = 13$ mm (check: $\tan 0.372° \times 2.0$ m $= 0.0130$ m); central band $2 \times 13 = 26$ mm; side bands 13 mm wide; $26 \div 0.10 = 260$ times the slit. Brightest side bands: $(\sin x/x)^2$ peaks at 0.047 and 0.016, so under 5 % of the centre. Half the slit, $a = 0.05$ mm: 52 mm. Slider (step 5), $2\lambda D/a$ with 650 nm and 2.0 m: 0.05 mm → 52 mm, 0.10 → 26, 0.20 → 13, 0.25 → 10.4, 0.30 → 8.7, 0.50 → 5.2 mm. Wall pattern drawn at 4 units per mm. Pairing (step 3), drawn slit 192 units wide, drawn wavelength 48 units: edge path difference $0, \lambda, 1.5\lambda, 2\lambda$ at $\sin\theta = 0, 0.25, 0.375, 0.5$ (0°, 14.5°, 22.0°, 30°, angles exaggerated). Round hole: first dark ring at $\sin\theta = 1.22\lambda/a$ (first zero of the Airy pattern, $3.832/\pi = 1.220$). Rayleigh (step 6): two Airy patterns $1.22\lambda/a$ apart dip to 73.5 % of a peak in the middle; at twice that they are fully separate; at half it, one peak 1.58 times as high as one star. Headlights (step 7): $\theta_{\min} = 1.22 \times 550 \times 10^{-9} \div 3.0 \times 10^{-3} = 2.24 \times 10^{-4}$ rad; $L = 1.5 \div 2.24 \times 10^{-4} = 6.7 \times 10^3$ m (6706 m) $= 6.7$ km; forgetting 1.22 gives 8.2 km. Practice: $2 \times 600 \times 10^{-9} \times 1.5 \div 0.20 \times 10^{-3} = 9.0$ mm; $10 \times 2 = 20$ mm; $343 \div 343 = 1.0$ m; Hubble $1.22 \times 550 \times 10^{-9} \div 2.4 = 2.8 \times 10^{-7}$ rad; $1.22 \times 500 \times 10^{-9} \div 2.0 \times 10^{-3} = 3.05 \times 10^{-4}$ rad, $1.0 \times 10^{-3} \div 3.05 \times 10^{-4} = 3.3$ m.

## Storyboard

### Step 1 · One slit · problem

**Title:** What does one narrow slit show?

**Scene:** The side view of `youngs-double-slit`, not to scale. A red laser (`rect`, dark, x 40–120, y 205–245) labelled "red laser", its beam (`polygon`, accent, faint) widening to a slide at x 240. The slide (two `rect`s, x 236–244, y 50–400) has one slit at y 225, labelled "one slit" above, with "a = 0.10 mm" beside it. The wall (`rect`, muted, x 556–564, y 40–410) labelled "wall". A double arrow along the bottom: "D = 2.0 m". On the right a big "?" (tone `unknown`).

**Body:**

In the lab, the same red laser now shines through a single slit, <b>0.10 mm wide</b>, about the thickness of a hair. The wall is 2.0 m away.

If light went in perfectly straight lines, the wall would show a thin strip of light as narrow as the slit. What do you really see?

**Callout (concept):** The laser light has wavelength $\lambda = 650$ nm. We call the width of the slit $a$, to keep $d$ for the gap between two slits.

**Changes:** `+ laser and one slit, 0.10 mm wide` · `+ wall 2.0 m away` · `+ the question`

**Metrics:** lam = 650 nm · a = 0.10 mm · w = ? · th = ?

### Step 2 · A wide band · predict

**Title:** A thin line, or something else?

**Scene:** As step 1. After the reveal: the "?" goes; on the wall a bright central band (`rect`, accent) 104 units tall (26 mm), with fainter, half-as-tall side bands (`rect`s, accent, lower fill) above and below, separated by dark gaps. On the right a brightness graph (`plot`, result, frame x 600–760, y 40–410) of $(\sin x/x)^2$ along the wall: a tall middle peak with small side bumps; "brightness" above it and "side bands under 5 %" under it. A double arrow on the wall side over the central band labelled "26 mm".

**Body:**

The slit is 0.10 mm wide. What lands on the wall?

After the reveal:

<b>A wide bright band in the middle, 26 mm across, with much fainter bands on either side</b>, separated by dark gaps. The light has spread out after the slit. This spreading of a wave through an opening is called <b>diffraction</b>.

The central band is twice as wide as the side bands, and far brighter: the brightest side bands have less than 5 % of its brightness.

**Callout (insight):** The slit is 0.10 mm wide, but the central band is 26 mm wide: 260 times wider. Light does not travel in perfectly straight lines through a narrow gap.

**Changes:** `~ (after you answer) − the question` · `+ central band and side bands` · `+ brightness graph`

**Metrics:** lam = 650 nm · a = 0.10 mm · w = ? (after the reveal: 26 mm) · th = ?

**Interaction:** `predict`: "On the wall you see…" Choices: (a) "a thin bright line, as narrow as the slit" (b) "evenly spaced stripes, all equally bright, like two slits" (c) "a wide bright band with faint bands either side" ✔. Hint for (a): "That is what straight rays would give. By Huygens' principle, every point across the slit sends out wavelets in all forward directions." Hint for (b): "With one slit there is no second slit to interfere with. But the wavelets from different parts of the one slit still add up with signs."

### Step 3 · Pair them up · explore

**Title:** Why are there dark gaps?

**Scene:** Zoomed in hugely on the slit (not to scale): a note "zoomed in: one slit" at the top left. Straight wavefronts (three `segment`s, blue) arrive from the left; "top half" and "bottom half" label the two halves of the opening. The slit's two jaws (`rect`s, dark, x 296–304, above y 130 and below y 322). Eight wavelet sources across the opening (`counter`s): the four in the top half accent, the four in the bottom half blue. From each, a ray (`segment`) leaves at the chosen angle θ towards a far point on the wall. A dashed line from the top edge, at right angles to the rays, cuts off the extra path of the bottom edge (thick `segment`, tone `result`), labelled with its length ("Δ = λ"). An angle mark "θ". Right: a `panel` "Pair them up": "top half ↔ bottom half", "partners are $a/2$ apart", "partners differ by $\Delta/2$", and a readout in tone `result`: "$\Delta = \lambda$", "partners differ by $\tfrac12\lambda$", "all cancel: dark".

**Body:**

Use Huygens' principle: every point across the slit sends out wavelets, all in step. Pick a direction θ and follow the light from each point to a far point on the wall.

Pair each point in the top half with its partner $a/2$ below it, in the bottom half. When the edges differ in path by one whole $\lambda$, every pair differs by $\tfrac12\lambda$: crest meets trough, pair by pair, and <b>the whole slit cancels</b>. That direction is dark.

**Callout (concept):** Straight ahead ($\Delta = 0$) all the wavelets arrive in step: the bright middle. At $\Delta = 1.5\lambda$, split the slit into three; two thirds cancel, one third is left over: a faint side band. At $\Delta = 2\lambda$, split it into quarters that cancel in pairs: dark again.

**Changes:** `− laser, wall and labels` · `+ zoomed-in slit with eight wavelet sources` · `+ rays at an angle and the path difference` · `+ angle toggle`

**Metrics:** lam = 650 nm · a = 0.10 mm · w = ? · th = ?

**Interaction:** `toggle`: edge path difference "Δ = 0", "Δ = λ", "Δ = 1.5λ", "Δ = 2λ" (starts at Δ = λ). The rays, the Δ piece, the angle and the readout update: 0 → "all in step", "bright (middle)"; λ → "partners differ by $\tfrac12\lambda$", "all cancel: dark"; 1.5λ → "one third left over", "faint side band"; 2λ → "quarters cancel in pairs", "dark".

### Step 4 · Dark fringes · derive

**Title:** Where are the dark fringes?

**Scene:** Back to the side view: slide with one slit, the wall with its bands, a dashed centre line. A line (`segment`, accent) from the slit to the first dark gap above the central band, with the angle "θ" at the slit and a double arrow on the wall side from the centre to that gap labelled "y₁". "D = 2.0 m" along the bottom. Left: a `panel` "One slit": "dark: $a\sin\theta = n\lambda$", "$n = 1, 2, 3, \ldots$", "tiny θ: $\sin\theta \approx y/D$", "$y_n = n\lambda D/a$". Right: a `panel` "Central band": "$y_1 = \frac{\lambda D}{a}$", "$= \frac{650 \times 10^{-9} \times 2.0}{0.10 \times 10^{-3}}$", "$= 13$ mm", "width $= 2y_1 = 26$ mm" (highlighted).

**Body:**

Step 3 showed the slit goes dark wherever the edges differ by a whole number of wavelengths. The edge path difference is $a\sin\theta$, just as $d\sin\theta$ was for two slits. So the dark fringes are at $a\sin\theta = n\lambda$, with $n = 1, 2, 3, \ldots$

The angles are tiny, so as in Young's experiment $\sin\theta \approx y/D$, and the dark fringes sit at $y_n = n\lambda D/a$. The first is 13 mm from the middle on each side, so <b>the central band is $2\lambda D/a = 26$ mm wide</b>.

**Callout (warn):** Don't mix up the two rules. For two slits, $d\sin\theta = n\lambda$ gives the bright fringes. For one slit, $a\sin\theta = n\lambda$ gives the dark ones. And $n = 0$ is not dark: straight ahead is the brightest place of all.

**Changes:** `− the zoomed-in slit` · `+ side view with the first dark fringe` · `+ dark-fringe rule` · `+ central band working`

**Metrics:** lam = 650 nm · a = 0.10 mm · w = 26 mm · th = ?

### Step 5 · Narrow the slit · explore

**Title:** Narrow the slit and watch the band

**Scene:** The side view of step 1 with the pattern and brightness graph. The slit opening is drawn in proportion to $a$ (40 units for 0.10 mm), with "a = …" beside it. At the top: "central band = 26 mm" (tone `result`). A slider changes $a$; the opening, the bands, the graph and the readout update.

**Body:**

Drag the slider to change the width of the slit. Watch the central band.

<b>A narrower slit spreads the light more.</b> Halve the slit from 0.10 mm to 0.05 mm and the central band doubles to 52 mm. Open it to 0.50 mm and the band shrinks to 5.2 mm. Smaller gap, wider pattern, the same rule you met with two slits.

**Callout (insight):** Diffraction is big only when the opening is not much wider than the wavelength. Light's wavelength is under a thousandth of a millimetre, so a doorway casts a sharp shadow. Sound's wavelength is about a metre, so it spreads through the doorway: you hear a friend round the corner but can't see them.

**Changes:** `− the panels and the angle` · `+ laser again` · `+ slit width slider`

**Metrics:** lam = 650 nm · a = 0.10 mm · w = 26 mm (live: 0.05 mm → 52 mm; 0.20 mm → 13 mm; 0.50 mm → 5.2 mm) · th = ?

**Interaction:** `slider`: slit width $a$, 0.05–0.50 mm in steps of 0.05 (starts at 0.10). The drawn opening, the bands (central band $2\lambda D/a$ wide), the brightness graph, the "central band" readout and the metric update.

### Step 6 · Two stars · insight

**Title:** When do two points blur into one?

**Scene:** Top left: two stars (`counter`s, accent and blue) on the left with rays (`segment`s) to a round opening (gap in a dark `rect`, x 296–304) labelled "round opening, width a", the angle between them marked "θ". Right: a brightness graph (frame x 380–760, y 50–290): each star's pattern (dashed `plot`s, accent and blue, Airy pattern) and their sum (`plot`, result), along "angle on the screen". Below left: a `panel` "Round opening": "1st dark ring: $\sin\theta = 1.22\lambda/a$", "just resolved: each peak sits", "on the other's first dark ring", "$\theta_{\min} \approx 1.22\lambda/a$" (highlighted). Below the graph a readout (tone `result`): "two separate peaks: two stars", "a small dip: just two", "one blob: looks like one star".

**Body:**

Light from a star passes through a round opening: the pupil of your eye, or a telescope's lens. It diffracts, so even a perfect lens makes not a point but a small blurred disc with faint rings around it.

Two stars close together make two overlapping discs. They can just be told apart when the centre of one lands on the first dark ring of the other. This is <b>Rayleigh's rule</b>: the smallest angle you can resolve is $\theta_{\min} \approx 1.22\lambda/a$, in radians, where $a$ is the width of the opening.

**Callout (concept):** The 1.22 comes from the round shape: a round hole's first dark ring is a little further out than a slit's first dark fringe. Many books call the width $D$; here $D$ is already the distance to the wall.

**Changes:** `− the slit and wall` · `+ two stars and a round opening` · `+ their blurred patterns` · `+ separation toggle`

**Metrics:** lam = 550 nm · a = 3.0 mm · w = — · th = ?

**Interaction:** `toggle`: the stars' separation "far apart" ($2\theta_{\min}$), "just resolved" ($\theta_{\min}$), "too close" ($\tfrac12\theta_{\min}$) (starts at just resolved). The stars, the rays, the angle, the three curves and the readout update: far apart → two separate peaks; just resolved → a dip to about three quarters of a peak; too close → one single peak.

### Step 7 · Two headlights · technique

**Title:** How far away do two headlights merge?

**Scene:** Top view, not to scale. Bottom left: a truck's two headlights (`counter`s, accent) 1.5 m apart (x 60, y 300 and 380) labelled "1.5 m". Bottom right: an eye (`circle`, centre (720, 340)) with its pupil. Lines (`segment`s, accent, faint) from both headlights to the eye, with the angle "θ" at the eye. A double arrow along the bottom: "L = ? km". Top left: a `panel` "On the highway": "pupil $a = 3.0$ mm", "light $\lambda = 550$ nm", "headlights 1.5 m apart". After the reveal, top right: a `panel` "Working": "$\theta_{\min} = \frac{1.22 \times 550 \times 10^{-9}}{3.0 \times 10^{-3}}$", "$= 2.24 \times 10^{-4}$ rad", "$L = 1.5 \div 2.24 \times 10^{-4}$", "$= 6.7 \times 10^3$ m $= 6.7$ km" (highlighted); "L = ? km" becomes "L = 6.7 km".

**Body:**

At night on a long straight highway, a truck comes towards you. Far away its two headlights look like one light. Your pupil is about 3.0 mm wide, the light about 550 nm, and the headlights 1.5 m apart. How far away, in km, does the truck have to be for them to merge?

After the reveal:

The smallest angle is $\theta_{\min} = 1.22 \times 550 \times 10^{-9} \div 3.0 \times 10^{-3} = 2.24 \times 10^{-4}$ rad. For a tiny angle in radians, angle = gap ÷ distance, so $L = 1.5 \div 2.24 \times 10^{-4} = 6700$ m: <b>about 6.7 km</b>. Further than that, they blur into one.

**Callout (tip):** Magnifying a blurred image only gives a bigger blur. To see finer detail you need a wider opening or shorter waves. That is why big telescopes have mirrors metres across, and why electron microscopes, with far shorter waves, see far smaller things.

**Changes:** `− the stars and graph` · `+ headlights and an eye` · `+ the question` · `~ (after you answer) the working`

**Metrics:** lam = 550 nm · a = 3.0 mm · w = — · th = ? (after the reveal: 2.24 × 10⁻⁴ rad)

**Interaction:** `input`: "The headlights merge at … km." Answer 6.7 (tolerance 0.1). Hint for 8.2: "Remember the 1.22 for a round opening: $\theta_{\min} = 1.22\lambda/a$." Other answers: "First find $\theta_{\min} = 1.22\lambda/a$ in radians (change nm and mm to m), then distance = 1.5 m ÷ $\theta_{\min}$. Give the answer in km."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The single-slit side view (0.10 mm slit, wall 2.0 m away) with its bands and brightness graph, and a `panel` of rules on the left.

**Body:**

- Light spreading out through an opening is <b>diffraction</b>. One slit gives a wide bright central band with much fainter bands either side.
- Pair up wavelets from the two halves of the slit: where the edges differ by a whole number of wavelengths, everything cancels.
- Dark fringes: $a\sin\theta = n\lambda$ ($n = 1, 2, \ldots$). The central band is $2\lambda D/a$ wide, twice the side bands.
- A narrower slit, or longer waves, spread the light more. Diffraction matters when the opening is not much wider than the wavelength.
- A round opening blurs each point into a disc. Two points are just resolved at $\theta_{\min} \approx 1.22\lambda/a$: wider openings see finer detail.

**Callout (next):** Next: thousands of slits side by side. A diffraction grating turns one laser dot into a neat row of dots and splits white light into a rainbow.

**Changes:** `− the headlights` · `+ recap card`

**Metrics:** lam = 650 nm · a = 0.10 mm · w = 26 mm · th = 2.24 × 10⁻⁴ rad

## Recap

- Diffraction: waves spread out through an opening; strongest when the opening is close to the wavelength.
- Single slit: minima at $a\sin\theta = n\lambda$ ($n = 1, 2, \ldots$), found by pairing wavelets from the two halves.
- Central maximum width $2\lambda D/a$, twice each side band; side bands under 5 % of the centre's brightness.
- Rayleigh criterion for a round aperture: $\theta_{\min} \approx 1.22\lambda/a$ (radians).
- Resolution improves with a wider aperture or a shorter wavelength, not with more magnification.

## Practice

1. Light of wavelength 600 nm passes through a slit 0.20 mm wide onto a screen 1.5 m away. How wide is the central band? — **Answer:** 9.0 mm — _Why:_ $2\lambda D/a = 2 \times 600 \times 10^{-9} \times 1.5 \div 0.20 \times 10^{-3} = 9.0 \times 10^{-3}$ m.
2. A slit gives a central band 10 mm wide. The slit is made half as wide. How wide is the band now? — **Answer:** 20 mm — _Why:_ the width $2\lambda D/a$ has $a$ on the bottom, so halving $a$ doubles it.
3. A 343 Hz note passes through a doorway 0.9 m wide. What is its wavelength (speed of sound 343 m/s), and will it spread round the door? — **Answer:** 1.0 m; yes — _Why:_ $\lambda = v/f = 343 \div 343 = 1.0$ m, about the width of the doorway, so it diffracts strongly.
4. The Hubble Space Telescope's mirror is 2.4 m across. What is the smallest angle it can resolve with 550 nm light? — **Answer:** $2.8 \times 10^{-7}$ rad — _Why:_ $1.22 \times 550 \times 10^{-9} \div 2.4 = 2.8 \times 10^{-7}$ rad, about 800 times finer than your eye.
5. In bright sunlight your pupil shrinks to 2.0 mm. Two dots 1.0 mm apart are lit by 500 nm light. How far away can you be and still see two dots? — **Answer:** about 3.3 m — _Why:_ $\theta_{\min} = 1.22 \times 500 \times 10^{-9} \div 2.0 \times 10^{-3} = 3.05 \times 10^{-4}$ rad, and $1.0 \times 10^{-3} \div 3.05 \times 10^{-4} = 3.3$ m.

## Visuals needed

- `laser`, `slits`, `wall` as in `youngs-double-slit`: `rect`s and a faint `polygon` beam.
- `diffractionBands` (new): a single-slit pattern on a wall, a central band and side bands half as wide and fainter. Until the kit exists: a pool of `rect`s with stable ids (hidden with alpha 0 off the wall), plus a `plot` of $(\sin x/x)^2$ along the wall.
- `wave` (for kit `physics-2d`): straight incoming wavefronts and a row of wavelet sources with parallel rays at an angle. Until the kit exists: a `plot` with NaN breaks, `counter`s and `segment`s.
- `airy` (new): the brightness of a round opening's blurred disc, $(2J_1(x)/x)^2$, for one or two point sources. Until the kit exists: `plot`s computed in the lesson file.
- `eye` (simplified): a `circle` with a pupil gap, seen from above.
- `panel`: pairing rule, dark-fringe rule, central-band working, Rayleigh's rule, headlight working, recap rules.

## Next up

`diffraction-grating`: many evenly spaced slits make sharp bright lines at $d\sin\theta = n\lambda$, which split light into its colours.
