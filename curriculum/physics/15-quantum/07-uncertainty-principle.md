---
id: uncertainty-principle
module: 15-quantum
title: The uncertainty principle
summary: Narrow a slit to pin down where light goes through, and the beam spreads out wider. Nature will not tell you exactly where something is and exactly how it moves, both at once.
level: advanced
minutes: 10
requires: [matter-waves, diffraction]
curricula: [A Level 9702, University year 1]
---

# The uncertainty principle

## Why this matters

Shine a laser through a narrow slit and narrow it further: the spot on the wall gets wider, not thinner. The same thing happens to electrons, and it is not a fault in our equipment. It is a law of nature, found by Werner Heisenberg in 1927, and it explains why an electron can't sit still on the nucleus, and so why atoms have the size they do.

## Goals

1. See that squeezing a beam through a narrower slit makes it spread more (ticks at step 3)
2. Show from diffraction that $\Delta x \, \Delta p \approx h$, and state $\Delta x \, \Delta p \ge \tfrac{h}{4\pi}$ (ticks at step 4)
3. Explain why a wave with an exact momentum can't have an exact position (ticks at step 5)
4. Use $\Delta v \ge \tfrac{h}{4\pi m \Delta x}$ for an electron and for a cricket ball (ticks at step 7)

## Misconceptions this lesson fixes

- **A narrower slit always gives a thinner beam** → below a certain width, the beam spreads more as the slit narrows (step 2).
- **The uncertainty comes from clumsy instruments; better ones would beat it** → it is part of what a wave is: an exact momentum means a wave that goes on for ever (step 5).
- **Uncertainty means quantum physics can't make exact predictions** → $\Delta x\,\Delta p \ge h/4\pi$ is itself an exact law, and it predicts the size of atoms (step 8).
- **The uncertainty principle matters for everything around us** → for a cricket ball it is about $10^{-31}$ m/s, far too small ever to notice (step 7).

## Metrics (HUD)

| key  | label           | meaning                                                          |
| ---- | --------------- | ---------------------------------------------------------------- |
| dx   | Position spread | $\Delta x$: how well the position is pinned down (slit width), m |
| dp   | Momentum spread | $\Delta p$: spread of sideways momentum, kg·m/s                  |
| prod | Δx × Δp         | the product, J s                                                 |

Constants (as in the earlier lessons): $h = 6.63 \times 10^{-34}$ J s, electron mass $m = 9.11 \times 10^{-31}$ kg, $k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$, $e = 1.60 \times 10^{-19}$ C. Checked (python). Red laser, 650 nm, wall 2.0 m away; width of the central bright band $\approx 2L\lambda/a$: slit 1 mm → 2.6 mm, 0.1 mm → 26 mm, 0.02 mm → 130 mm = 13 cm. Photon momentum $p = h/\lambda = 1.02 \times 10^{-27}$ kg·m/s. First dark band at $\sin\theta = \lambda/a$: slit 2 µm → 0.325, 19.0°; 5 µm → 0.130, 7.5°; 10 µm → 0.065, 3.7°; 20 µm → 0.0325, 1.9°. $\Delta p = p\sin\theta = h/a$: $3.3 \times 10^{-28}$, $1.3 \times 10^{-28}$, $6.6 \times 10^{-29}$, $3.3 \times 10^{-29}$ kg·m/s; $\Delta x\,\Delta p = 6.63 \times 10^{-34}$ J s every time. Drawing (step 3): slit gap 3 scene units per µm; fan half-width $400\tan\theta$ at the screen: 137, 52, 26, 13 units. $h/4\pi = 5.28 \times 10^{-35}$ J s. Electron in an atom, $\Delta x = 1.0 \times 10^{-10}$ m: $\Delta p \ge 5.28 \times 10^{-25}$ kg·m/s, $\Delta v \ge 5.8 \times 10^5$ m/s (579 000 m/s, about 580 km/s). Cricket ball 0.16 kg, $\Delta x = 1.0 \times 10^{-3}$ m: $\Delta v \ge 3.3 \times 10^{-31}$ m/s ($3.297 \times 10^{-31}$); without the $4\pi$: $4.1 \times 10^{-30}$; with $\Delta x = 1$ m: $3.3 \times 10^{-34}$; forgetting the mass gives $\Delta p = 5.3 \times 10^{-32}$. Atom size (step 8), with $\Delta p \approx \hbar/r$, $\hbar = h/2\pi = 1.055 \times 10^{-34}$ J s: KE $= \hbar^2/(2mr^2)$, PE $= -ke^2/r$. KE at 0.053 nm 13.6 eV, PE −27.2 eV, total −13.6 eV; minimum at $r = \hbar^2/(mke^2) = 5.30 \times 10^{-11}$ m, $E = -13.57$ eV. At 0.02 nm: KE 95.5, PE −72.0, total +23.5 eV; 0.03 nm: total −5.6 eV; 0.1 nm: KE 3.8, PE −14.4, total −10.6 eV; 0.2 nm: total −6.2 eV.

## Storyboard

### Step 1 · Narrow the slit · problem

**Title:** Make the slit narrower. What happens to the spot?

**Scene:** Side view. A laser pointer (`rect`, x 40–130, y 200–230, "red laser, 650 nm" under it) shines a beam (red `segment`) to a slit in a barrier (two `rect`s at x 300–310 with a gap at y 205–225, "slit" above), then on to a wall (`rect`, x 690–705, y 60–380, "wall, 2.0 m away" under it), where a short red bar (y 210–220) marks the spot. Right of the barrier: "slit 1 mm: spot about 3 mm". Bottom: "slit 0.02 mm: spot = ?" in tone `unknown`.

**Body:**

Shine a red laser through a slit 1 mm wide onto a wall 2 m away. The spot on the wall is small, about 3 mm across.

Now you want to pin down <b>exactly where</b> the light goes through, so you make the slit 50 times narrower, 0.02 mm. <b>What happens to the spot?</b>

**Callout (concept):** Δ (the Greek letter delta) means "spread" or "uncertainty" here: $\Delta x$ is how wide the range of possible positions is.

**Changes:** `+ laser, slit and wall` · `+ the 1 mm spot` · `+ the question`

**Metrics:** dx = 1 mm · dp = ? · prod = ?

### Step 2 · Thinner or wider? · predict

**Title:** Narrow the slit 50 times

**Scene:** Same apparatus, the slit now drawn narrower (gap y 212–218). The spot on the wall is a "?" (tone `unknown`). After the answer: the light fans out from the slit (a faint red `polygon` wedge) to a wide band on the wall (y 150–280, red, with fainter side bands), labelled "about 13 cm wide".

**Body:**

The slit goes from 1 mm to 0.02 mm. What does the spot on the wall do?

After the reveal:

The spot <b>spreads out</b>, to about 13 cm. Light passing through a very narrow gap diffracts: the narrower the gap, the wider it fans out. You pinned down where the light went through, and lost track of which way it is going.

**Changes:** `~ slit narrowed to 0.02 mm` · `~ (after you answer) the light fans out to a wide band`

**Metrics:** dx = 0.02 mm · dp = ? · prod = ? (after the answer: dp = wide)

**Interaction:** `predict`: "With a slit 50 times narrower, the spot…" Choices: (a) "gets 50 times thinner, like a narrower torch beam" (b) "stays the same size" (c) "spreads out much wider" ✔ (d) "disappears: no light gets through". Hint for (a): "That is how shadows work for wide gaps. For gaps close to the wavelength of light, waves fan out instead." Hint for (b): "A narrow gap changes the wave as it goes through. Think of water waves passing through a narrow harbour entrance." Hint for (d): "Less light gets through, but some still does, and it spreads out."

### Step 3 · Squeeze and spread · explore

**Title:** Pin down the position, lose the direction

**Scene:** The laser beam and wall go; a closer view. Light (red wave crests as short vertical `segment`s) arrives from the left at a slit at x 300 whose gap is 3 scene units per µm. From the slit a red wedge (`polygon`, alpha 0.25) fans out to a screen at x 700, its edges at the first dark band ($\sin\theta = \lambda/a$); the angle $\theta$ marked (`angle`) at the slit. On the right of the screen, the band's width as a vertical double arrow. Below: "slit 5 µm", "spread angle 7.5°". A slider sets the slit width: 2, 5, 10 or 20 µm.

**Body:**

Here light passes through slits only a few micrometres wide (1 µm is $10^{-6}$ m). Drag the slider to change the slit width.

The slit pins down where each photon went through: within the slit width, $\Delta x$. The narrower it is, <b>the wider the light fans out</b>. Halve the slit and the spread angle about doubles.

**Callout (concept):** The edge of the fan is the first dark band of single-slit diffraction, at $\sin\theta = \tfrac{\lambda}{a}$, where $a$ is the slit width.

**Changes:** `− laser and wall` · `+ close-up of the slit and its fan of light` · `+ slider: slit width`

**Metrics:** dx = $5 \times 10^{-6}$ m · dp = $1.3 \times 10^{-28}$ kg·m/s · prod = $6.63 \times 10^{-34}$ J s (live: 2 µm → $3.3 \times 10^{-28}$; 10 µm → $6.6 \times 10^{-29}$; 20 µm → $3.3 \times 10^{-29}$; the product stays $6.63 \times 10^{-34}$ J s)

**Interaction:** `slider`: slit width, snaps to 2, 5, 10 and 20 µm, starts at 5. The slit gap, the fan, the angle, the labels and the metrics update.

### Step 4 · Position times momentum · derive

**Title:** Why $\Delta x \times \Delta p$ stays the same

**Scene:** The fan stays, set to 2 µm (so the angle is easy to see) and shrunk to the left (slit at x 120, screen at x 340). At the slit, two momentum arrows (`segment` arrows): one straight on, "p", and one tilted at $\theta$ up to the edge of the fan, with its sideways part dashed and labelled "$\Delta p = p\sin\theta$". Right: a `panel` (x 400–780) "Squeeze and spread": "Position: $\Delta x = a$", "Edge of the fan: $\sin\theta = \tfrac{\lambda}{a}$", "Sideways: $\Delta p = p\sin\theta = \tfrac{h}{\lambda} \cdot \tfrac{\lambda}{a} = \tfrac{h}{a}$", "$\Delta x \, \Delta p = a \times \tfrac{h}{a} = h$", "Careful version: $\Delta x \, \Delta p \ge \tfrac{h}{4\pi}$".

**Body:**

The slit width is the spread in position: $\Delta x = a$. A photon heading for the edge of the fan has a sideways momentum $p\sin\theta$, so the spread in sideways momentum is $\Delta p = p \sin\theta$.

Put in $p = \tfrac{h}{\lambda}$ (from the photons lesson) and $\sin\theta = \tfrac{\lambda}{a}$. The $\lambda$ and the $a$ cancel: <b>$\Delta x \, \Delta p \approx h$</b>. Squeeze one, and the other grows.

**Callout (insight):** This is Heisenberg's <b>uncertainty principle</b>. Measured carefully, as the spread either side of the average, it says $\Delta x \, \Delta p \ge \tfrac{h}{4\pi}$. It holds for electrons and every other particle too, since they all have $\lambda = h/p$.

**Changes:** `~ fan set to 2 µm and moved left` · `+ momentum arrows` · `+ working`

**Metrics:** dx = $a$ · dp = $h/a$ · prod = $h$

### Step 5 · It's in the wave · insight

**Title:** A wave can't be in one place with one wavelength

**Scene:** The fan and panel go. Top (x 40–540, y 60–220): a wave along a line. Right (x 580–770): a small graph "wavelengths in the mix" (`axes` with a `plot`). A toggle picks: **one wavelength**: an endless sine across the whole width, and a single spike on the small graph; labels "one exact momentum", "position: anywhere". **a narrow mix**: a long wave packet (wide bump of waves) and a narrow hump on the small graph; "momentum: fairly sure", "position: spread out". **a wide mix**: a short packet a few waves long and a wide hump; "momentum: very unsure", "position: pinned down".

**Body:**

Why can't a better instrument beat this? Because it is part of what a wave is. A wave with <b>one exact wavelength</b>, so one exact momentum $p = h/\lambda$, repeats for ever: the particle could be anywhere.

To make a wave that is bunched up in one place, you must add many wavelengths together. The more tightly it is bunched, the <b>wider the mix</b> of wavelengths, and so of momenta. Switch between them.

**Callout (warn):** The uncertainty principle is not about clumsy measuring. An electron does not have an exact position and an exact momentum that we fail to see. Both can't be sharp at once, because it is a wave.

**Changes:** `− fan and working` · `+ a wave or wave packet` · `+ graph of the wavelengths in the mix` · `+ toggle: one wavelength, a narrow mix, a wide mix`

**Metrics:** dx = anywhere · dp = 0 · prod = — (live: narrow mix → dx = large, dp = small; wide mix → dx = small, dp = large)

**Interaction:** `toggle`: one wavelength / a narrow mix / a wide mix, starts at one wavelength. The wave, the small graph, the labels and the metrics update.

### Step 6 · An electron in an atom · predict

**Title:** How unsure is the speed of an electron in an atom?

**Scene:** The wave goes. Left: an atom (`circle`, dashed, r 110, at (210, 225), "atom, $1.0 \times 10^{-10}$ m across" under it), a nucleus (`counter`, tone `error`, "+") and a faint electron cloud (several `circle`s, tone `blue`, alpha 0.15). Right: "$\Delta x = 1.0 \times 10^{-10}$ m", "$m = 9.11 \times 10^{-31}$ kg", "$\Delta v$ = ?" in tone `unknown`. After the answer the right side adds the working: "$\Delta p \ge \tfrac{h}{4\pi\Delta x} = 5.3 \times 10^{-25}$ kg·m/s", "$\Delta v = \tfrac{\Delta p}{m} \ge 5.8 \times 10^5$ m/s", "about 580 km/s".

**Body:**

An electron is trapped inside an atom, so its position is known to about the atom's width, $1.0 \times 10^{-10}$ m. How uncertain must its speed be?

After the reveal:

$\Delta p \ge \tfrac{h}{4\pi \Delta x} = 5.3 \times 10^{-25}$ kg·m/s. Divide by the tiny mass: <b>$\Delta v \ge 5.8 \times 10^5$ m/s</b>, about 580 km/s.

An electron squeezed into an atom can't sit still. It must be moving, in some direction, at hundreds of kilometres each second.

**Changes:** `− wave and graph` · `+ atom with its electron cloud` · `~ (after you answer) the working`

**Metrics:** dx = $1.0 \times 10^{-10}$ m · dp = ? · prod = $\ge 5.3 \times 10^{-35}$ J s (after the answer: dp = $5.3 \times 10^{-25}$ kg·m/s)

**Interaction:** `predict`: "The electron's speed is uncertain by at least…" Choices: (a) "nothing: a good enough instrument measures it exactly" (b) "about 1 m/s, a walking pace" (c) "hundreds of kilometres each second" ✔ (d) "more than the speed of light". Hint for (a): "No instrument can beat $\Delta x\,\Delta p \ge h/4\pi$. It is a property of the electron's wave, not of the instrument." Hint for (b): "Work it out: $\Delta p = h/(4\pi\Delta x)$ is about $5 \times 10^{-25}$ kg·m/s, and the electron's mass is only $9.11 \times 10^{-31}$ kg." Hint for (d): "It comes out at about 580 km/s, fast but only about 0.2% of the speed of light."

### Step 7 · Your turn · technique

**Title:** The uncertainty of a cricket ball

**Scene:** Two `panel`s. Left, "Worked: an electron in an atom": "$\Delta x = 1.0 \times 10^{-10}$ m, $m = 9.11 \times 10^{-31}$ kg", "$\Delta v \ge \tfrac{h}{4\pi m \Delta x}$", "$= \tfrac{6.63 \times 10^{-34}}{4\pi \times 9.11 \times 10^{-31} \times 1.0 \times 10^{-10}}$", "$= 5.8 \times 10^5$ m/s". Right, "Your turn: a cricket ball": "$\Delta x = 1$ mm, $m = 0.16$ kg", "$\Delta v \ge ?$". After the answer: "$= \tfrac{6.63 \times 10^{-34}}{4\pi \times 0.16 \times 1.0 \times 10^{-3}}$", "$= 3.3 \times 10^{-31}$ m/s", "far too small to notice".

**Body:**

On the left is the working for the electron. A cricket ball, 0.16 kg, is tracked by the umpire's cameras to within 1 mm. Follow the same steps: at least how uncertain is its speed? Give your answer in units of $10^{-31}$ m/s.

After the reveal:

$\Delta v \ge \tfrac{6.63 \times 10^{-34}}{4\pi \times 0.16 \times 1.0 \times 10^{-3}} = 3.3 \times 10^{-31}$ m/s.

That is far too small for anything to notice. For everyday objects the uncertainty principle never shows; for electrons, it rules everything.

**Callout (tip):** Write $\Delta x\,\Delta p \ge \tfrac{h}{4\pi}$ as $\Delta v \ge \tfrac{h}{4\pi m\,\Delta x}$, using $p = mv$. A big mass makes $\Delta v$ tiny.

**Changes:** `− atom` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** dx = $1.0 \times 10^{-3}$ m · dp = ? · prod = $\ge 5.3 \times 10^{-35}$ J s (after the answer: dp = $5.3 \times 10^{-32}$ kg·m/s)

**Interaction:** `input`: "The ball's speed is uncertain by at least … × 10⁻³¹ m/s." Answer 3.3, tolerance 0.1. Hint for 41: "You left out the $4\pi$. Divide by $4\pi \approx 12.6$ as well." Hint for 0.0033: "Change 1 mm to metres: $1.0 \times 10^{-3}$ m, not 1 m." Hint for 0.53: "That is $\Delta p$. Divide by the mass, 0.16 kg, to get $\Delta v$." Any other answer: "Work out $4\pi \times 0.16 \times 1.0 \times 10^{-3}$ first, then divide $6.63 \times 10^{-34}$ by it."

### Step 8 · Why atoms have a size · insight

**Title:** Squeeze an electron and it fights back

**Scene:** The panels go. A graph (`axes`, x 70–520, y 50–400): orbit size $r$ from 0 to 0.2 nm across, energy from −30 to +30 eV up. Three curves (`plot`): "kinetic energy" (tone `blue`, falling from high on the left), "electric potential energy" (tone `accent`, rising from very negative), and "total" (tone `result`), with its lowest point marked (`point`) at (0.053 nm, −13.6 eV), and short labels "kinetic", "potential" and "total" beside the curves. Right (x 560–780): "squeeze in: $\Delta p$ up, KE up", "move out: pull weaker", "lowest: 0.053 nm, −13.6 eV", "same as Bohr's orbit 1".

**Body:**

Why doesn't the electron fall into the nucleus? Squeeze it into a smaller space $r$ and its momentum spread grows, roughly $\Delta p \approx \tfrac{h}{2\pi r}$, so its <b>kinetic energy rises</b>, as $\tfrac{1}{r^2}$. The electric potential energy falls as $-\tfrac{1}{r}$.

Close in, the kinetic energy wins; far out, the pull does. The total is lowest at <b>0.053 nm, with −13.6 eV</b>: exactly the size and energy of Bohr's smallest orbit.

**Callout (insight):** The uncertainty principle is why matter is mostly empty space, yet solid: atoms can't be squeezed much smaller without a big cost in energy.

**Changes:** `− panels` · `+ graph of energy against size` · `+ the lowest point`

**Metrics:** dx = $5.3 \times 10^{-11}$ m · dp = $2.0 \times 10^{-24}$ kg·m/s · prod = $\approx h/2\pi$

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The step 4 picture (slit, fan, momentum arrows) on the left; a `panel` of rules on the right.

**Body:**

- A narrower slit pins down position, and makes the beam <b>spread more</b>.
- From diffraction: $\Delta x \, \Delta p \approx h$. Carefully: <b>$\Delta x \, \Delta p \ge \tfrac{h}{4\pi}$</b>.
- It is part of being a wave: an exact wavelength means a wave everywhere; a bunched-up wave needs a mix of wavelengths.
- In speeds: $\Delta v \ge \tfrac{h}{4\pi m \Delta x}$: huge for electrons, tiny for cricket balls.
- Squeezing an electron raises its energy, which is why atoms have a size.

**Callout (next):** Next: if an electron has no exact position, what does tell us where it is? Meet the wavefunction, a wave of probability.

**Changes:** `− graph` · `+ the slit and its fan` · `+ rules`

**Metrics:** dx = $\Delta x$ · dp = $\Delta p$ · prod = $\ge h/4\pi$

## Recap

- Narrow the slit, widen the spread.
- $\Delta x\,\Delta p \approx h$ from diffraction; $\Delta x\,\Delta p \ge h/4\pi$ exactly.
- Sharp momentum ⇔ spread-out wave; bunched wave ⇔ mix of momenta.
- $\Delta v \ge h/(4\pi m\,\Delta x)$.
- Uncertainty sets the size of atoms.

## Practice

1. An electron's momentum is known to within $1.0 \times 10^{-26}$ kg·m/s. At least how uncertain is its position? — **Answer:** $5.3 \times 10^{-9}$ m — _Why:_ $\Delta x \ge h/(4\pi\Delta p) = 5.28 \times 10^{-35} / 1.0 \times 10^{-26} = 5.3 \times 10^{-9}$ m.
2. A slit is made 4 times narrower. What happens to the spread in sideways momentum? — **Answer:** it becomes about 4 times larger — _Why:_ $\Delta p \approx h/a$.
3. An electron is confined to a region 1.0 nm wide. Find the least uncertainty in its speed. — **Answer:** $5.8 \times 10^4$ m/s — _Why:_ $\Delta v \ge 6.63 \times 10^{-34} / (4\pi \times 9.11 \times 10^{-31} \times 1.0 \times 10^{-9}) = 5.8 \times 10^4$ m/s.
4. Why can't a better microscope beat the uncertainty principle? — **Answer:** the electron doesn't have both a sharp position and a sharp momentum — _Why:_ a wave bunched into a small $\Delta x$ is a mix of many wavelengths, so many momenta; no instrument can measure what isn't there.
5. A dust speck of mass $1.0 \times 10^{-9}$ kg is located to within 1.0 µm. Find the least uncertainty in its momentum and its speed, and say whether you would notice it. — **Answer:** $5.3 \times 10^{-29}$ kg·m/s; $5.3 \times 10^{-20}$ m/s; no — _Why:_ $\Delta p \ge 5.28 \times 10^{-35} / 1.0 \times 10^{-6} = 5.3 \times 10^{-29}$ kg·m/s; $\Delta v = \Delta p / m = 5.3 \times 10^{-20}$ m/s, far too small to notice.

## Visuals needed

- `slit` (new): a barrier with a gap of adjustable width, incoming wave crests and a diffracted fan with its angle. Until then: `rect`s, `segment`s, a `polygon` wedge and `angle`.
- `wavePacket` (new): a wave built from a Gaussian mix of wavelengths, $e^{-x^2/2\sigma^2}\cos kx$, with a small graph of the mix. Until then: `plot` on a frame and `axes`.
- `atom`: a nucleus with a fuzzy electron cloud. Until then: `counter` and faint `circle`s.
- `axes` and `plot` for the energy-against-size graph; `vector` for the momentum arrows; `panel` for the working and rules.

## Next up

`wavefunction`: the electron's wave, squared, gives the chance of finding it at each place.
