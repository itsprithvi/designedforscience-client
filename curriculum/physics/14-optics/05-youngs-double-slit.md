---
id: youngs-double-slit
module: 14-optics
title: Young's double slit
summary: Shine a laser through two slits and the wall shows not two lines but a whole row of stripes. Use them to measure a wave far too small to see.
level: intermediate
minutes: 10
requires: [huygens-principle, superposition]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Young's double slit

## Why this matters

Is light a stream of tiny bullets or a wave? Around 1801 Thomas Young settled it with two slits and a beam of light: the wall showed a row of bright and dark stripes, which only waves can make. The same stripes let you measure the wavelength of light, less than a thousandth of a millimetre, with a ruler.

## Goals

1. Describe what two slits make on a wall: equally spaced bright and dark fringes (ticks at step 2)
2. Explain the fringes with wavelets from two slits that stay in step (ticks at step 3)
3. Show that the path difference to a point on the wall is $\Delta = d\sin\theta$ (ticks at step 4)
4. Derive and use the fringe width $\beta = \lambda D/d$ (ticks at step 5)
5. Measure the wavelength of light from a fringe pattern (ticks at step 8)

## Misconceptions this lesson fixes

- **Two slits make two bright lines, one behind each slit** → light spreads from each slit and the two waves overlap into many fringes (step 2).
- **In the dark fringes, light is destroyed** → the light missing from the dark fringes turns up in the bright ones, four times as bright as one slit (step 2).
- **Any two lamps would make fringes** → the two slits must stay in step, which is why they are lit by one laser (step 3).
- **Slits closer together make fringes closer together** → halving the slit gap doubles the fringe width (step 6).

## Metrics (HUD)

| key  | label          | meaning                                                  |
| ---- | -------------- | -------------------------------------------------------- |
| lam  | Wavelength λ   | wavelength of the laser light, nm                        |
| d    | Slit gap d     | distance between the centres of the two slits, mm        |
| D    | To the wall D  | distance from the slits to the wall, m                   |
| beta | Fringe width β | distance between neighbouring bright fringes on the wall |

Checked with python3. Red laser: $\lambda = 650$ nm, $d = 0.25$ mm, $D = 2.0$ m: $\beta = 650 \times 10^{-9} \times 2.0 \div 0.25 \times 10^{-3} = 5.2 \times 10^{-3}$ m $= 5.2$ mm. First bright fringe angle: $\sin\theta = 650 \times 10^{-9} \div 0.25 \times 10^{-3} = 0.0026$, $\theta = 0.149°$; check $\tan 0.149° \times 2.0$ m $= 0.00520$ m. Halved gap $d = 0.125$ mm: $\beta = 10.4$ mm. Slider (step 7), $d = 0.25$ mm: $\beta = 4\lambda D$ mm with λ in μm and D in m, from 400 nm, 1.0 m → 1.6 mm to 700 nm, 3.0 m → 8.4 mm; 650 nm, 2.0 m → 5.2 mm; 532 nm, 2.0 m → 4.3 mm (4.256). Green laser (step 8): $d = 0.30$ mm, $D = 1.5$ m, 10 spacings $= 26.6$ mm, $\beta = 2.66$ mm, $\beta d = 2.66 \times 10^{-3} \times 0.30 \times 10^{-3} = 7.98 \times 10^{-7}$ m², $\lambda = 7.98 \times 10^{-7} \div 1.5 = 5.32 \times 10^{-7}$ m $= 532$ nm (forgetting to divide by 10 gives 5320 nm). Drawing: slits drawn 120 units apart (not to scale); the wall pattern is drawn at 8 units per mm. Wave picture (step 3): drawn wavelength 16 units, slits 120 units apart, wall 316 units away; bright lines are the curves where the paths differ by $0, \pm\lambda, \pm 2\lambda, \pm 3\lambda$. Practice: $600 \times 10^{-9} \times 1.0 \div 0.20 \times 10^{-3} = 3.0$ mm; $4.0 \times 2 = 8.0$ mm; first dark fringe $\tfrac12 \times 5.2 = 2.6$ mm; $1625 \div 650 = 2.5$; violet $400 \times 10^{-9} \times 2.0 \div 0.25 \times 10^{-3} = 3.2$ mm, red 700 nm → 5.6 mm, $5.6 - 3.2 = 2.4$ mm.

## Storyboard

### Step 1 · Two slits · problem

**Title:** What will two slits show on the wall?

**Scene:** A side view, not to scale. A red laser (`rect`, dark, x 40–120, y 205–245) labelled "red laser" under it, its beam (`polygon`, accent, faint) widening to a slide at x 240. The slide is a black strip (three `rect`s, x 236–244, y 50–400) with two slits, S₁ at y 165 and S₂ at y 285, labelled "two slits" above. A small double arrow between the slits with "d = 0.25 mm". The wall (`rect`, muted, x 556–564, y 40–410) labelled "wall" above. A double arrow along the bottom from slide to wall: "D = 2.0 m". On the wall side, a big "?" (tone `unknown`).

**Body:**

In a school lab, a red laser shines on a glass slide painted black, with two thin slits scratched in it <b>0.25 mm apart</b>. The light lands on a wall 2.0 m away.

Light travels in straight lines, so you might expect two bright lines on the wall, one behind each slit. What do you really see?

**Callout (concept):** The laser makes light of one wavelength, $\lambda = 650$ nm (a nanometre is a billionth of a metre). The drawing is not to scale: the real slits are far closer together than they look.

**Changes:** `+ laser and two slits, 0.25 mm apart` · `+ wall 2.0 m away` · `+ the question`

**Metrics:** lam = 650 nm · d = 0.25 mm · D = 2.0 m · beta = ?

### Step 2 · Stripes · predict

**Title:** Two lines, or something else?

**Scene:** As step 1. After the reveal: the "?" goes; on the wall a column of short bright bars (`rect`s, accent), 41.6 units apart (5.2 mm), with dark gaps between, the middle one level with the gap between the slits. To the right a brightness graph (`plot`, result, frame x 600–760, y 40–410) wiggling between 0 and 4 along the wall; a dashed line at 1 labelled "one slit" and the peaks labelled "4 ×"; "brightness" under it.

**Body:**

The light from each slit lands on the same wall. What pattern appears?

After the reveal:

<b>A row of evenly spaced bright and dark stripes</b>, called <b>interference fringes</b>. The middle of the pattern, straight ahead of the gap between the slits, is bright.

Cover one slit and the stripes vanish: you get one smooth, fainter patch. The stripes need both slits.

**Callout (warn):** The dark fringes are not light destroyed. The light missing there turns up in the bright fringes: double the wave height means four times the brightness ($2^2 = 4$), so they are four times as bright as one slit alone.

**Changes:** `~ (after you answer) − the question` · `+ bright and dark fringes on the wall` · `+ brightness graph`

**Metrics:** lam = 650 nm · d = 0.25 mm · D = 2.0 m · beta = ?

**Interaction:** `predict`: "On the wall you see…" Choices: (a) "two bright lines, one behind each slit" (b) "one bright patch, twice as bright as one slit" (c) "a row of bright and dark stripes" ✔. Hint for (a): "That is what straight rays would give. But light spreads out from a narrow slit (Huygens' wavelets), so the light from the two slits overlaps on the wall." Hint for (b): "Where waves overlap they add with signs. In some places a crest from one slit meets a trough from the other."

### Step 3 · Waves from two slits · explore

**Title:** Where crest meets crest

**Scene:** The beam, the d and D labels and the graph go. The space between slide and wall becomes a wave picture, waves drawn hugely bigger than real light (wavelength 16 units). Left of the slide, straight wavefronts (`plot` of vertical lines, blue) arriving from the laser. Right of the slide, circular crests (`plot`, blue, faint) spreading from each slit. Bright lines (`plot`, result) where the paths differ by $0, \pm\lambda, \pm2\lambda, \pm3\lambda$, and dashed dark lines (`plot`, muted) halfway between. Bright bars on the wall where the bright lines arrive. Right: a key ("crest of a wave", "bright line (crest meets crest)", "dark line (crest meets trough)") and a clock "time = 0 periods".

**Body:**

Why stripes? Here is the space between the slits and the wall, with the waves drawn hugely bigger. The laser's wavefronts reach both slits at the same moment, so by Huygens' principle each slit becomes a new source, sending out wavelets <b>in step</b>.

Each circle is a crest. Drag the time: the crests move outward, but the places where crest meets crest stay put. Along these <b>bright lines</b> the waves always add; along the dashed <b>dark lines</b>, crest always meets trough. It is the hall of loudspeakers from Superposition, made with light.

**Callout (insight):** This works only because both slits are lit by the same laser, so they stay in step: they are <b>coherent sources</b>. Two separate bulbs change their timing at random, far too fast to see, and the stripes would blur away.

**Changes:** `− beam, labels and graph` · `+ wavefronts from each slit` · `+ bright and dark lines` · `+ time slider`

**Metrics:** lam = 650 nm · d = 0.25 mm · D = 2.0 m · beta = ?

**Interaction:** `slider`: time, 0–1 period in steps of 0.125 (starts at 0). The crests and the incoming wavefronts move outward by one wavelength over one period; the bright and dark lines and the bars stay still; the clock updates.

### Step 4 · Path difference · derive

**Title:** How much further from one slit?

**Scene:** The waves and laser go. The slide (S₁, S₂ labelled beside the slits), the wall with its bars, and a dashed centre line from the middle of the slits to the wall. A point P (`counter`, accent) on the wall, with its path from S₁ (`segment`, accent) and from S₂ (`segment`, blue). A dashed line from S₁ meets S₂P at a right angle; the extra piece of S₂P beyond it is thick (tone `result`), labelled "Δ". An angle mark "θ" at S₂ between the horizontal and S₂P. Left: a `panel` "Path difference": "S₂P − S₁P = Δ", "$\Delta = d\sin\theta$", "bright: $\Delta = n\lambda$", "dark: $\Delta = (n + \tfrac12)\lambda$". Right: "At P:", "$\Delta = 1\lambda$", "bright" (tone `result`). The toggle moves P.

**Body:**

Pick a point P on the wall. Its light comes from both slits, but the path from S₂ is a little longer. The extra length is the <b>path difference</b> $\Delta$.

The wall is very far away, so the two paths are almost parallel. Then the extra piece is one side of a tiny right-angled triangle at the slits, with the slit gap $d$ as its longest side: $\Delta = d\sin\theta$, where $\theta$ is the angle up from the middle.

**Callout (concept):** From Superposition: bright where $\Delta = n\lambda$, dark where $\Delta = (n + \tfrac12)\lambda$. So the bright fringes sit at the angles where $d\sin\theta = n\lambda$ ($n = 0, 1, 2, \ldots$).

**Changes:** `− waves and laser` · `+ point P and its two paths` · `+ path difference working` · `+ P toggle`

**Metrics:** lam = 650 nm · d = 0.25 mm · D = 2.0 m · beta = ?

**Interaction:** `toggle`: P at "middle", "1st dark", "1st bright", "2nd bright" (starts at 1st bright). P, the paths, the Δ piece, the angle and the readout update: middle → "$\Delta = 0$", "bright"; 1st dark → "$\Delta = \tfrac12\lambda$", "dark"; 1st bright → "$\Delta = 1\lambda$", "bright"; 2nd bright → "$\Delta = 2\lambda$", "bright".

### Step 5 · Fringe width · derive

**Title:** How far apart are the fringes?

**Scene:** As step 4 with P at the 1st bright fringe. Added: a dashed line from the middle of the slits to P with the angle "θ" at the middle; a double arrow on the wall side from the centre to P labelled "y"; the "D = 2.0 m" arrow along the bottom. The left `panel` becomes "Small angles": "$\sin\theta = \Delta/d$", "$\tan\theta = y/D$", "tiny θ: $\sin\theta \approx \tan\theta$", "bright: $d\,y/D = n\lambda$", "$y_n = n\lambda D/d$". The right readout becomes a `panel` "Fringe width": "$\beta = \frac{\lambda D}{d}$", "$= \frac{650 \times 10^{-9} \times 2.0}{0.25 \times 10^{-3}}$", "$= 5.2 \times 10^{-3}$ m", "$= 5.2$ mm" (highlighted).

**Body:**

Now find where the bright fringes land. The big triangle from the slits to P gives $\tan\theta = y/D$, where $y$ is P's height above the middle of the pattern. The angles are tiny: the first bright fringe is only 0.15° from the middle, and for tiny angles $\sin\theta$ and $\tan\theta$ are almost equal.

So $d\,y/D = n\lambda$, and the $n$th bright fringe is at $y_n = n\lambda D/d$. Neighbouring fringes are all the same distance apart, the <b>fringe width</b> $\beta = \lambda D/d$. For the red laser, $\beta = 5.2$ mm.

**Callout (tip):** Check the units: m × m ÷ m = m. And check with the angle: $\tan 0.149° \times 2.0$ m $= 0.0052$ m $= 5.2$ mm.

**Changes:** `− the toggle` · `+ the big triangle, y and D` · `~ small-angle working` · `+ fringe width panel`

**Metrics:** lam = 650 nm · d = 0.25 mm · D = 2.0 m · beta = 5.2 mm

### Step 6 · Closer slits · predict

**Title:** Move the slits closer together

**Scene:** The side view of step 1 again (laser, beam, slide, wall, D arrow), but the slits are drawn half as far apart (y 195 and 255) and labelled "d = 0.125 mm". The wall pattern is hidden; a "?" on the wall side. After the reveal: bars 83.2 units (10.4 mm) apart, the brightness graph, and "β = 10.4 mm" (tone `result`) at the top.

**Body:**

A new slide has its two slits half as far apart: $d = 0.125$ mm. Same laser, same wall. What happens to the fringes?

After the reveal:

<b>They spread out to twice the spacing: $\beta = 10.4$ mm.</b> With the slits closer, the path difference $d\sin\theta$ grows more slowly, so you must go to a bigger angle before it reaches one whole wavelength.

**Callout (insight):** Smaller gap, wider pattern. This "smaller makes wider" rule comes back in the next lesson, where a narrower single slit spreads light more.

**Changes:** `− the triangles and panels` · `+ laser again` · `~ slits half as far apart` · `~ (after you answer) wider fringes`

**Metrics:** lam = 650 nm · d = 0.125 mm · D = 2.0 m · beta = ? (after the reveal: 10.4 mm)

**Interaction:** `predict`: "With the slits closer together, the fringes are…" Choices: (a) "closer together" (b) "twice as far apart" ✔ (c) "the same: only the colour sets the spacing". Hint for (a): "Look at $\beta = \lambda D/d$: $d$ is on the bottom, so a smaller $d$ gives a bigger $\beta$." Hint for (c): "Colour matters, but so does the gap: with closer slits the path difference grows more slowly as you move up the wall."

### Step 7 · Colour and distance · explore

**Title:** Change the colour and the wall

**Scene:** As step 6 after the reveal, with the slits back at 0.25 mm. The laser's label names the colour ("red laser"), the bottom arrow shows D, the top shows "β = 5.2 mm". Two sliders change the wavelength and the distance; the bars and the brightness graph update.

**Body:**

Back to slits 0.25 mm apart. Now change the laser's colour and move the wall. Watch the fringe width.

Longer wavelengths (red) give wider fringes than shorter ones (violet), and a wall further away spreads them out too: <b>$\beta$ grows with both $\lambda$ and $D$</b>. At 400 nm and 1.0 m the fringes are only 1.6 mm apart; at 700 nm and 3.0 m, 8.4 mm.

**Callout (tip):** That is why white light through two slits gives a white central fringe with coloured edges on the others: each colour makes its own fringes, and the violet ones sit closest to the middle.

**Changes:** `~ slits back to 0.25 mm` · `+ wavelength and distance sliders`

**Metrics:** lam = 650 nm · d = 0.25 mm · D = 2.0 m · beta = 5.2 mm (live: 400 nm, 1.0 m → 1.6 mm; 532 nm, 2.0 m → 4.3 mm; 700 nm, 3.0 m → 8.4 mm)

**Interaction:** `slider`: wavelength 400–700 nm in steps of 10 (starts at 650) and distance D 1.0–3.0 m in steps of 0.5 (starts at 2.0). The laser label ("violet" below 440 nm, "blue" to 490, "green" to 570, "yellow" to 590, "orange" to 620, "red" above), the D label, β, the bars and the graph update.

### Step 8 · Measure λ · technique

**Title:** Measure the wavelength of a green laser

**Scene:** The laser goes. The slide (labelled "d = 0.30 mm"), the wall, "D = 1.5 m" along the bottom, and bars 21.3 units apart (2.66 mm). A double arrow on the wall side from the 5th fringe below to the 5th above: "10 spacings = 26.6 mm". Left: a `panel` "Green laser": "$d = 0.30$ mm, $D = 1.5$ m", "10 spacings: 26.6 mm". After the reveal it adds "$\beta = 26.6 \div 10 = 2.66$ mm", "$\lambda = \beta d / D$", "$\beta d = 7.98 \times 10^{-7}$ m²", "$\lambda = 5.32 \times 10^{-7}$ m", "$= 532$ nm" (highlighted). The brightness graph on the right.

**Body:**

Turn the formula round and the fringes become a ruler for light: $\lambda = \beta d/D$. A green laser shines through slits 0.30 mm apart onto a wall 1.5 m away. Ten fringe spacings measure 26.6 mm. What is the wavelength, in nm?

After the reveal:

One spacing is $\beta = 26.6 \div 10 = 2.66$ mm. Then $\lambda = \frac{2.66 \times 10^{-3} \times 0.30 \times 10^{-3}}{1.5} = 5.32 \times 10^{-7}$ m, which is <b>532 nm</b>. Measuring ten spacings and dividing makes the small error of your ruler ten times smaller.

**Callout (tip):** Young did this around 1801 and used it to work out the wavelengths of the colours of sunlight, all less than a thousandth of a millimetre.

**Changes:** `− laser` · `~ green light, new slits and wall` · `+ ten spacings measured` · `~ (after you answer) the working`

**Metrics:** lam = ? (after the reveal: 532 nm) · d = 0.30 mm · D = 1.5 m · beta = 2.66 mm

**Interaction:** `input`: "The wavelength is … nm." Answer 532 (tolerance 2). Hint for 5320: "26.6 mm is ten spacings. Divide by 10 first to get one fringe width." Other answers: "Find $\beta = 26.6 \div 10$ mm, change mm to m, then $\lambda = \beta d/D$. Give the answer in nm ($10^{-9}$ m)."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The red-laser side view (slits 0.25 mm apart, wall 2.0 m away) with its fringes and brightness graph, and a `panel` of rules on the left.

**Body:**

- Light through two slits makes <b>interference fringes</b>: equally spaced bright and dark stripes, bright in the middle.
- Each slit sends out wavelets in step (coherent sources); where they arrive in step it is bright, out of step it is dark.
- The path difference to a point on the wall is $\Delta = d\sin\theta$. Bright: $d\sin\theta = n\lambda$. Dark: $d\sin\theta = (n + \tfrac12)\lambda$.
- For a far wall, fringes are $\beta = \lambda D/d$ apart: wider for longer waves, a further wall or closer slits.
- Measure $\beta$, $d$ and $D$ and you get the wavelength: $\lambda = \beta d/D$.

**Callout (next):** Next: what does one slit do on its own? Its light spreads out too, and that spreading limits how sharp any camera, telescope or eye can be.

**Changes:** `− the green laser` · `+ recap card`

**Metrics:** lam = 650 nm · d = 0.25 mm · D = 2.0 m · beta = 5.2 mm

## Recap

- Young's double slit: two coherent sources give equally spaced interference fringes with a bright centre.
- Path difference $\Delta = d\sin\theta$; maxima at $d\sin\theta = n\lambda$, minima at $d\sin\theta = (n + \tfrac12)\lambda$.
- Small angles: $y_n = n\lambda D/d$, fringe width $\beta = \lambda D/d$.
- Bright fringes are four times one slit's intensity; dark fringes are zero; energy is redistributed.
- $\lambda = \beta d/D$ measures the wavelength of light.

## Practice

1. Light of wavelength 600 nm passes through two slits 0.20 mm apart onto a screen 1.0 m away. What is the fringe width? — **Answer:** 3.0 mm — _Why:_ $\beta = \lambda D/d = 600 \times 10^{-9} \times 1.0 \div 0.20 \times 10^{-3} = 3.0 \times 10^{-3}$ m.
2. Fringes are 4.0 mm apart. The screen is moved twice as far from the slits. How far apart are they now? — **Answer:** 8.0 mm — _Why:_ $\beta = \lambda D/d$ is proportional to $D$, so doubling $D$ doubles $\beta$.
3. In the red-laser experiment ($\beta = 5.2$ mm), how far from the middle of the pattern is the first dark fringe? — **Answer:** 2.6 mm — _Why:_ dark fringes sit halfway between bright ones: $\tfrac12\beta = 2.6$ mm.
4. At a point on the screen, the path difference for 650 nm light is 1625 nm. Bright or dark? — **Answer:** dark — _Why:_ $1625 \div 650 = 2.5$, so $\Delta = (2 + \tfrac12)\lambda$: crest meets trough.
5. White light passes through slits 0.25 mm apart onto a wall 2.0 m away. How far apart are the first violet (400 nm) and first red (700 nm) bright fringes? Which is nearer the middle? — **Answer:** 2.4 mm; violet — _Why:_ violet $400 \times 10^{-9} \times 2.0 \div 0.25 \times 10^{-3} = 3.2$ mm, red $5.6$ mm, and $5.6 - 3.2 = 2.4$ mm; shorter waves give narrower fringes.

## Visuals needed

- `laser` (new): a dark box with a beam. Until a physics kit exists: a `rect` and a faint `polygon`.
- `slits` (new): a black slide with one or two openings. Until the kit exists: three `rect`s with gaps.
- `fringes` (new): bright bars on a wall, and a brightness graph beside it. Until the kit exists: `rect`s with a pool of stable ids (hidden with alpha 0 when off the wall), and a `plot` of $4\cos^2(\pi y/\beta)$ along the wall.
- `wave` (for kit `physics-2d`): circular crests from two sources and straight incoming wavefronts, moving with time. Until the kit exists: one `plot` per source, the arcs separated by NaN breaks, clipped to the space between slide and wall; bright and dark lines are `plot`s of the hyperbolas where the path difference is a whole or half number of wavelengths.
- `panel`: path difference, small-angle working, fringe width, the green-laser measurement, recap rules.

## Next up

`diffraction`: one slit on its own spreads light into a wide central band with fainter side bands, and that spreading sets the limit of how fine a detail any lens can see.
