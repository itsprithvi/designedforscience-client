---
id: diffraction-grating
module: 14-optics
title: Diffraction gratings and spectra
summary: Shine a laser pointer through a slide ruled with 600 lines per millimetre and one dot becomes a row of five. Find out where each dot lands, why there are exactly five, and how the same trick splits white light into a rainbow.
level: intermediate
minutes: 10
requires: [diffraction]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Diffraction gratings and spectra

## Why this matters

Tilt a CD or DVD under a tube light and rainbow colours slide across it. A science-lab slide called a grating does the same thing on purpose: a red laser pointer shone through it makes a neat row of red dots on the wall. Astronomers use gratings to read which elements are in a star, and chemists use them to identify a flame. One short rule, $d\sin\theta = n\lambda$, explains all of it.

## Goals

1. See that many evenly spaced slits make sharp, bright lines in the same places as two slits (ticks at step 2)
2. Prove the grating rule $d\sin\theta = n\lambda$ from the path difference between neighbouring slits (ticks at step 3)
3. Find the angle of each bright spot, and why there are only a few of them (ticks at step 5)
4. Explain why a grating spreads white light into spectra, with red bent the most (ticks at step 7)
5. Measure a wavelength with a grating (ticks at step 8)

## Misconceptions this lesson fixes

- **More slits make more bright lines** → the lines stay in the same places; they only get sharper and brighter (step 2).
- **$d$ is the number of lines per millimetre** → $d$ is the gap between neighbouring lines: $d = 1 \div 600$ mm $= 1.67\ \mu$m, not 600 (step 3).
- **The spots go on forever, getting fainter** → $\sin\theta$ can't be more than 1, so a 650 nm laser on this grating gives exactly 5 spots (step 5).
- **A grating bends violet the most, like a prism** → a grating bends red the most, because red has the longest wavelength (steps 6–7).

## Metrics (HUD)

| key    | label             | meaning                                                  |
| ------ | ----------------- | -------------------------------------------------------- |
| lambda | Wavelength λ      | wavelength of the light, nm                              |
| d      | Slit spacing d    | distance between neighbouring lines of the grating, μm   |
| theta  | First-order angle | angle from straight on to the first bright spot, degrees |
| spots  | Spots             | how many bright spots appear on the wall                 |

Checked numbers (python3). Grating 600 lines per mm: $d = 1 \div 600$ mm $= 1.667\ \mu$m $= 1667$ nm. Red laser 650 nm: $\sin\theta_1 = 650 \div 1667 = 0.390$, $\theta_1 = 22.95°$ (shown as 23.0°); $\sin\theta_2 = 0.780$, $\theta_2 = 51.26°$ (51.3°); $\sin\theta_3 = 1.17 > 1$, no third order; $d/\lambda = 2.56$, so $n = 0, \pm1, \pm2$: 5 spots. Wall 50 cm away: first spots $0.50 \times \tan 22.95° = 0.212$ m (21.2 cm) from the centre, second spots $0.50 \times \tan 51.26° = 0.623$ m (62.3 cm). Slider 420–700 nm (first order): 420 nm → 14.6°, 450 → 15.7°, 500 → 17.5°, 550 → 19.3°, 600 → 21.1°, 650 → 23.0°, 700 → 24.8°; second order: 400 → 28.7°, 500 → 36.9°, 700 → 57.1°; third order exists only for λ ≤ 555 nm (400 nm → 46.1°, 450 nm → 54.1°, 500 nm → 64.2°, 550 nm → 81.9°), giving 7 spots between 420 and 550 nm (below 417 nm, $d/\lambda > 4$ and a fourth order would appear, so the slider starts at 420 nm). White light, first order: violet 400 nm 13.9° to red 700 nm 24.8°; second order 28.7° to 57.1°; third order starts at 46.1°, so the second and third orders overlap. Sodium lamp: first order at 20.7°, $\lambda = 1667 \times \sin 20.7° = 1667 \times 0.3535 = 589$ nm; second order $\sin\theta_2 = 2 \times 589 \div 1667 = 0.707$, $\theta_2 = 45.0°$. Many-slit pattern (step 2): brightness $\left(\frac{\sin N\beta}{N\sin\beta}\right)^2$ with $\beta = \pi d\sin\theta/\lambda$, scaled so each peak has height 1; peaks at $\sin\theta = n\lambda/d$ for every $N$; the peak's half-width in $\sin\theta$ is $\lambda/(Nd) = 0.39 \div N$. Practice: $1 \div 500$ mm $= 2.0\ \mu$m; $\sin\theta = 500 \div 2000 = 0.25$, $14.5°$; $2000 \div 600 = 3.33$, $n \le 3$, 7 spots; $\sin\theta = 550 \div 1600 = 0.344$, $20.1°$; $\theta_2 = 20.0°$, $d = 3333$ nm, $\lambda = 3333 \times \sin 20.0° \div 2 = 570$ nm.

Scene (steps 1, 4–8): side view, principal line at y 215. Laser at x 40–130, grating at x 300, wall at x 420 (50 cm = 120 units, so 240 units per metre). A spot at angle $\theta$ is $120\tan\theta$ units from the centre of the wall. The wall runs from y 20 to 410; a ray that would land beyond it is drawn to the edge with no spot.

## Storyboard

### Step 1 · A row of spots · problem

**Title:** One laser, a row of dots

**Scene:** A red laser pointer (`rect`, x 40–130, dark) labelled "red laser, 650 nm", its beam (`segment`, tone `error`) to a grating at x 300 (thin `rect`, labelled "grating" and "600 lines per mm" to its left, below the beam). A wall (`segment`, thick, muted) at x 420, from y 20 to 410, labelled "wall". A dimension line under the set-up: "50 cm". On the wall the straight-through spot (`counter`, red) at y 215, and two "?" marks (tone `unknown`) above and below. At the right: "Where are the other spots? How many?" (tone `unknown`).

**Body:**

In the physics lab you shine a red laser pointer through a glass slide called a <b>diffraction grating</b>. It has 600 fine scratches in every millimetre, with clear glass between them: 600 tiny slits side by side.

On a wall 50 cm away you don't see one dot. You see a <b>row of bright red dots</b>, one straight ahead and others above and below it. Where does each dot land, and how many are there?

**Callout (concept):** The laser's wavelength is 650 nm ($650 \times 10^{-9}$ m). We use one colour of light, from a laser, so every slit sends out waves in step.

**Changes:** `+ red laser, 650 nm` · `+ grating, 600 lines per mm` · `+ wall 50 cm away, with the straight-through spot` · `+ “?” marks`

**Metrics:** lambda = 650 nm · d = ? · theta = ? · spots = ?

### Step 2 · More slits, sharper · explore

**Title:** From two slits to six hundred

**Scene:** The set-up goes. A graph of brightness against angle (`plot` on a frame x 80–720, y 120–360, from −60° to +60°; height 0 to 1), with a base line and tick labels "−60°", "−30°", "0°", "30°", "60°" under it. Five dashed vertical lines (muted) at −51.3°, −23.0°, 0°, 23.0° and 51.3°, labelled "n = −2" … "n = 2" above the graph. Top left: "2 slits" (the toggle's value). Under the graph: "each graph scaled to the same height" (muted).

**Body:**

In Young's experiment two slits made a pattern of bright and dark fringes. Now switch to 5 slits, then 20, all the same distance apart.

The bright lines stay in <b>exactly the same places</b>. What changes is their shape: with more slits each line gets narrower and the dark gaps between them get wider. A real grating lights up hundreds of slits, so its lines are sharp, bright spots.

**Callout (tip):** The bright lines also get much brighter, because more slits let more light through and it all piles into the narrow lines. We have scaled each graph to the same height, and ignored the dimming from each slit's own width.

**Changes:** `− the set-up` · `+ brightness graph for 2 slits` · `+ dashed lines where the bright lines are` · `+ slits toggle`

**Metrics:** lambda = 650 nm · d = ? · theta = ? · spots = ?

**Interaction:** `toggle`: number of slits "2", "5", "20" (starts at 2). The curve and the label update; the dashed lines stay put.

### Step 3 · The grating rule · derive

**Title:** When are all the waves in step?

**Scene:** The graph goes. A close-up of the grating: a barrier (`rect`s, dark) at x 200 from y 40 to 410 with four slits at y 100, 170, 240 and 310 (70 units apart), labelled "d" between the second and third. Short arrows from the left: "light in step". From each slit a ray (tone `error`) at 23° below the normal, all parallel, labelled "to the same spot on a far wall". A dashed normal at the bottom slit with an angle mark "θ". A right-angled triangle (tone `result`, shaded) between the second and third slits: the perpendicular from the lower slit onto the upper ray, the short side along the upper ray labelled "$d\sin\theta$", and an angle mark "θ" at the lower slit. Right: a `panel` titled "Grating rule" (x 470, w 300): "extra path, next slit: $d\sin\theta$", "all in step: $d\sin\theta = n\lambda$", "$d = \frac{1\ \text{mm}}{600} = 1.667\ \mu$m", "$n = 0, \pm1, \pm2, \ldots$".

**Body:**

The wall is far away compared with the slits, so the rays from every slit to one spot are parallel, at the same angle $\theta$. Look at two neighbouring slits a distance $d$ apart. The shaded right-angled triangle shows the upper ray travels an extra <b>$d\sin\theta$</b>.

If that extra distance is a whole number of wavelengths, $n\lambda$, the waves from these two slits arrive in step. Then the next pair is in step too, and the next: all 600 add up. So the bright spots are where <b>$d\sin\theta = n\lambda$</b>. The number $n$ is called the <b>order</b> of the spot.

**Callout (warn):** $d$ is the gap between neighbouring lines, not the number of lines. A grating with 600 lines per mm has $d = 1 \div 600$ mm $= 0.001667$ mm $= 1.667\ \mu$m (micrometres). Putting $d = 600$ into the rule gives nonsense.

**Changes:** `− the graph` · `+ close-up of four slits and parallel rays` · `+ the path-difference triangle` · `+ grating rule`

**Metrics:** lambda = 650 nm · d = 1.67 μm · theta = ? · spots = ?

### Step 4 · The first spots · technique

**Title:** Where the first spots land

**Scene:** The set-up from step 1, without the "?" marks and the question. Two red rays from the grating at ±23.0° to spots on the wall 50.8 units above and below the centre, labelled "n = 1" and "n = −1" beside them, and "n = 0" beside the centre spot. An angle mark "23.0°" between the straight-through beam and the upper ray. Right: a `panel` titled "First order, n = 1" (x 520, w 255): "$\sin\theta_1 = \frac{\lambda}{d} = \frac{0.650}{1.667} = 0.390$", "$\theta_1 = 23.0°$", "on the wall: $50 \times \tan 23.0° = 21.2$ cm".

**Body:**

Put $n = 1$ into the rule: $\sin\theta_1 = \frac{\lambda}{d}$. Write both lengths in micrometres: $\frac{0.650}{1.667} = 0.390$, so $\theta_1 = 23.0°$.

The same happens on the other side ($n = -1$), and the straight-through spot is $n = 0$. On the wall 50 cm away, each first spot is $50 \times \tan 23.0° =$ <b>21.2 cm</b> from the centre.

**Changes:** `− the close-up` · `+ the set-up again` · `+ first-order rays and spots at ±23.0°` · `+ the working`

**Metrics:** lambda = 650 nm · d = 1.67 μm · theta = 23.0° · spots = ?

### Step 5 · How many spots? · predict

**Title:** How many spots in all?

**Scene:** As step 4, without the panel. At the right: "n = 2, 3, …?" (tone `unknown`). After the reveal: rays and spots for $n = \pm2$ at ±51.3° (149.6 units from the centre), labelled "n = 2" and "n = −2", and a `panel` titled "Higher orders" (x 520, w 255): "$n = 2$: $\sin\theta = 0.780$, $\theta = 51.3°$", "$n = 3$: $\sin\theta = 1.17$", "no angle has $\sin\theta > 1$", "5 spots" (highlighted).

**Body:**

You have found spots for $n = 0$ and $n = \pm1$. Each higher order is at a bigger angle. How many spots will the wall show in all?

After the reveal:

<b>Five.</b> For $n = 2$, $\sin\theta = 2 \times 0.390 = 0.780$, so $\theta = 51.3°$, 62.3 cm from the centre. For $n = 3$ you would need $\sin\theta = 1.17$, but the sine of an angle is never more than 1: even at 90°, along the grating, it is only 1. So there is no third spot.

**Changes:** `− the working` · `~ (after you answer) + spots for n = ±2` · `+ why n = 3 is impossible`

**Metrics:** lambda = 650 nm · d = 1.67 μm · theta = 23.0° · spots = ? (after the reveal: 5)

**Interaction:** `predict`: "With this laser and grating, the wall shows…" Choices: (a) "3 spots" (b) "5 spots" ✔ (c) "7 spots" (d) "spots forever, getting fainter". Hint for (a): "Try $n = 2$: $\sin\theta = 2 \times 0.390 = 0.780$. Is there an angle with that sine?" Hint for (c): "For $n = 3$ you need $\sin\theta = 3 \times 0.390$. Work it out: can a sine be that big?" Hint for (d): "Each order needs a bigger $\sin\theta$, and $\sin\theta$ stops at 1. The orders run out."

### Step 6 · Change the colour · explore

**Title:** Change the wavelength

**Scene:** The set-up, with every order drawn for the chosen wavelength: rays and spots in the colour of the light (violet, blue, green, yellow, orange or red), each labelled with its order. Rays that would land beyond the wall stop at the edge of the stage with no spot. The laser label shows the wavelength. Right: readouts "first order: 23.0°", "second order: 51.3°", "third order: none" (or its angle) and "5 spots". The slider changes $\lambda$.

**Body:**

Swap the red laser for other colours. Longer wavelengths are <b>bent further</b>: at 700 nm the first spot is at 24.8°, at 420 nm only 14.6°. The rule says why: $\sin\theta_1 = \frac{\lambda}{d}$ grows with $\lambda$.

Watch the count too. Below 555 nm a third order appears, because $\frac{3\lambda}{d}$ drops below 1. Shorter waves give more spots.

**Changes:** `− the panel` · `+ wavelength slider` · `~ rays and spots follow the wavelength` · `+ readouts`

**Metrics:** lambda = 650 nm · d = 1.67 μm · theta = 23.0° · spots = 5 (live: 420 nm → 14.6°, 7; 450 nm → 15.7°, 7; 500 nm → 17.5°, 7; 550 nm → 19.3°, 7; 600 nm → 21.1°, 5; 700 nm → 24.8°, 5)

**Interaction:** `slider`: wavelength $\lambda$, 420–700 nm in steps of 10 nm (starts at 650). It stops at 420 nm because at 410 nm and below a fourth order would appear ($4 \times 410 \div 1667 = 0.98$), off the drawn wall. The colour, rays, spots, labels, readouts and metrics update.

### Step 7 · White light · insight

**Title:** White light makes rainbows

**Scene:** The laser becomes a white torch (`rect`, labelled "white light"), its beam muted. The straight-through spot is white (muted ring). On each side, six first-order rays from violet (400 nm, 13.9°) to red (700 nm, 24.8°), landing as a short coloured strip on the wall, labelled "violet" (inner) and "red" (outer) on the upper side, "white" beside the centre. Right: a `panel` titled "First-order spectrum" (x 520, w 255): "violet 400 nm: 13.9°", "green 520 nm: 18.2°", "red 700 nm: 24.8°", "red is bent the most".

**Body:**

White light is every wavelength at once. Straight ahead ($n = 0$) every colour goes through together, so the centre stays white. In every other order, each wavelength goes to its own angle, so the light spreads into a <b>spectrum</b>, a rainbow on each side.

Violet lands nearest the centre and red farthest out. Further out is a second, wider spectrum (28.7° to 57.1°), and it overlaps the third. A CD's tracks are 1.6 μm apart, nearly the same as this grating, so they reflect light into rainbows the same way.

**Callout (insight):** A prism bends violet the most. A grating does the opposite: red, with the longest wavelength, is bent the most. Gratings also spread colours far more evenly, which is why spectrometers use them.

**Changes:** `− slider and readouts` · `~ laser → white light` · `+ first-order spectra on both sides` · `+ panel`

**Metrics:** lambda = 400–700 nm · d = 1.67 μm · theta = 13.9° to 24.8° · spots = a spectrum on each side

### Step 8 · Measure a wavelength · technique

**Title:** What colour is a street light?

**Scene:** A sodium lamp (`counter`, tone `given`, labelled "sodium lamp") in place of the torch, its beam yellow. Rays and yellow spots for $n = 0, \pm1, \pm2$; an angle mark "20.7°" on the first-order ray. Right: a `panel` titled "Sodium lamp" (x 520, w 255): "$d = 1.667\ \mu$m $= 1667$ nm", "$\theta_1 = 20.7°$", "$\lambda = d\sin\theta_1 = ?$". After the answer: "$\lambda = 1667 \times 0.3535 = 589$ nm", "check: $n = 2$ at 45.0°", and the spots get labels.

**Body:**

The orange-yellow street lights in many cities are sodium lamps. Shine one through the same grating and the first-order lines appear at <b>20.7°</b> from the centre. What is the wavelength of sodium light?

After the answer:

$\lambda = d\sin\theta_1 = 1667\ \text{nm} \times \sin 20.7° = 1667 \times 0.3535 =$ <b>589 nm</b>, yellow light.

Check with the second order: $\sin\theta_2 = \frac{2 \times 589}{1667} = 0.707$, so $\theta_2 = 45.0°$. Measuring angles like this is how scientists read the colours in starlight.

**Changes:** `− white light and spectra` · `+ sodium lamp and its spots` · `+ the working` · `~ (after you answer) λ = 589 nm`

**Metrics:** lambda = ? · d = 1.67 μm · theta = 20.7° · spots = 5 (after the answer: lambda = 589 nm)

**Interaction:** `input`: "The wavelength of sodium light is … nm." Answer 589, tolerance 3. Hint for 0.589 or 0.59: "That is in micrometres. Multiply by 1000 to get nanometres." Hint for 1667 or 600: "Use $\lambda = d\sin\theta$ with $d = 1667$ nm and $\theta = 20.7°$." Hint for 1602 or 1600: "Your calculator may be in radians. Switch it to degrees: $\sin 20.7° = 0.3535$." Other: "Rearrange $d\sin\theta = n\lambda$ with $n = 1$: $\lambda = d\sin\theta$."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The red-laser set-up with all five spots labelled $n = -2$ to $2$, and a `panel` of rules (x 520, w 255).

**Body:**

- A grating is hundreds of evenly spaced slits. More slits keep the bright lines in the same places but make them <b>sharp and bright</b>.
- Neighbouring slits differ in path by $d\sin\theta$, so the bright lines are where <b>$d\sin\theta = n\lambda$</b>.
- $d$ is the spacing: 600 lines per mm means $d = 1.667\ \mu$m.
- $\sin\theta \le 1$, so the orders run out: the highest is the whole number just below $d/\lambda$.
- Longer wavelengths are bent more, so white light spreads into spectra with red outermost.

**Callout (next):** Next: light waves wiggle across their direction of travel. Which way they wiggle is polarisation, and it is how sunglasses cut glare.

**Changes:** `− sodium lamp` · `+ the red-laser pattern` · `+ recap card`

**Metrics:** lambda = 650 nm · d = 1.67 μm · theta = 23.0° · spots = 5

## Recap

- Grating: many equally spaced slits; maxima at the same angles as two slits but much sharper and brighter.
- Grating equation: $d\sin\theta = n\lambda$, with $d$ = 1 ÷ (lines per metre).
- Highest order: largest whole $n$ with $n \le d/\lambda$; number of spots $2n_{max} + 1$.
- Longer wavelength → larger angle: a grating makes spectra with red deviated most (opposite to a prism).
- Measuring $\theta$ for a known $d$ gives $\lambda$.

## Practice

1. A grating has 500 lines per mm. What is the slit spacing $d$? — **Answer:** 2.0 μm — _Why:_ $d = 1 \div 500$ mm $= 0.002$ mm $= 2.0\ \mu$m $= 2000$ nm.
2. Green light of wavelength 500 nm falls on that grating. At what angle is the first-order line? — **Answer:** 14.5° — _Why:_ $\sin\theta = 500 \div 2000 = 0.25$, so $\theta = 14.5°$.
3. Orange light of 600 nm falls on the same 500 lines per mm grating. How many bright spots appear? — **Answer:** 7 — _Why:_ $d/\lambda = 2000 \div 600 = 3.33$, so $n$ goes up to 3 on each side: $3 + 3 + 1 = 7$.
4. A CD's tracks are 1.6 μm apart. At what angle does it send 550 nm green light in the first order? — **Answer:** 20.1° — _Why:_ $\sin\theta = 550 \div 1600 = 0.344$, so $\theta = 20.1°$.
5. A student uses a grating with 300 lines per mm. The two second-order spots of a lamp are 40.0° apart. What is the wavelength? — **Answer:** 570 nm — _Why:_ each spot is $20.0°$ from the centre; $d = 1 \div 300$ mm $= 3333$ nm; $\lambda = d\sin\theta \div n = 3333 \times 0.342 \div 2 = 570$ nm.

## Visuals needed

- `ray` (for kit `physics-2d`): straight light rays from a grating at a given angle, clipped at the wall or the stage edge. Until the kit exists: `segment`s.
- `laser` / `lamp` (new): a laser pointer (`rect`), a torch (`rect`) and a lamp (`counter`, tone `given`).
- `grating` (new): a thin glass slide seen edge-on (`rect`); in close-up, a barrier with slits (`rect`s).
- `plot`: many-slit brightness $\left(\frac{\sin N\beta}{N\sin\beta}\right)^2$ against angle, sampled finely (1200 points) so narrow peaks show.
- `polygon`: the shaded path-difference triangle; `angle`: θ marks.
- Colours of light use the tones from `dispersion-and-colour`: red `error`, orange `accent`, yellow `given`, green `result`, blue `blue`, violet `unknown`.
- `panel`: grating rule, first order, higher orders, spectrum, sodium working, recap.

## Next up

`polarisation`: light is a transverse wave, and filters that pick out one direction of wiggle explain polaroid sunglasses, glare and phone screens.
