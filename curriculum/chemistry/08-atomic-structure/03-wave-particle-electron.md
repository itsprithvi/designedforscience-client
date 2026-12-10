---
id: wave-particle-electron
module: 08-atomic-structure
title: Electrons as waves
summary: An electron microscope sees viruses that light can't, because electrons travel as waves. Those waves explain Bohr's orbits, and why nobody can follow an electron's path.
level: intermediate
minutes: 9
requires: [bohr-model]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Electrons as waves

## Why this matters

A light microscope shows a virus only as a blur, but an electron microscope can, and can even show rows of atoms. It works because electrons, which we think of as tiny particles, also travel as waves, with wavelengths far shorter than light's. The same idea explains why only Bohr's orbits are allowed, and why an electron in an atom has no exact path: the step from Bohr's orbits to the orbitals chemists use today.

## Goals

1. Use de Broglie's rule $\lambda = \tfrac{h}{mv}$ for any moving object (ticks at step 2)
2. Explain why a cricket ball's wave is far too small ever to notice (ticks at step 3)
3. Describe the evidence that electrons are waves: electron diffraction (ticks at step 5)
4. Explain Bohr's allowed orbits as a whole number of electron waves, $2\pi r = n\lambda$ (ticks at step 6)
5. Use the uncertainty principle to explain why an electron has no exact path (ticks at step 7)

## Misconceptions this lesson fixes

- **Only light has a wavelength; matter is made of particles** → every moving thing has $\lambda = h/mv$, and electrons show it by diffracting like light (steps 2 and 5).
- **A bigger, heavier object has a bigger wave** → a heavier, faster object has a shorter wave: a cricket ball's is $1.04 \times 10^{-34}$ m (step 3).
- **The electron moves along a wavy line round the nucleus** → the wave is not a path; the uncertainty principle says no exact path exists (step 7).
- **A better microscope could track the electron's orbit** → pinning down its position makes its speed uncertain by more than half a million metres per second (step 7).

## Metrics (HUD)

| key | label      | meaning                                    |
| --- | ---------- | ------------------------------------------ |
| m   | Mass       | mass of the moving object, kg              |
| v   | Speed      | its speed, m/s                             |
| lam | Wavelength | its de Broglie wavelength $\lambda = h/mv$ |

Constants: $h = 6.63 \times 10^{-34}$ J s, electron mass $m_e = 9.11 \times 10^{-31}$ kg. Checked (python): cricket ball 0.16 kg at 40 m/s: $mv = 6.4$ kg m/s, $\lambda = 1.04 \times 10^{-34}$ m, about $10^{24}$ times smaller than an atom ($10^{-10}$ m). Electron, $\lambda = 0.728/v$ nm with $v$ in units of $10^6$ m/s: 1 → 0.728, 2 → 0.364, 3 → 0.243, 4 → 0.182, 5 → 0.146, 6 → 0.121, 7 → 0.104, 8 → 0.091 nm. Electron in Bohr's orbit 1 at $2.18 \times 10^6$ m/s: $\lambda = 3.34 \times 10^{-10}$ m $= 334$ pm; $2\pi r_1 = 2\pi \times 52.9 = 332$ pm (equal within rounding). Orbit 2 (212 pm): $2\pi r / 2 = 666$ pm; electron at $1.09 \times 10^6$ m/s: 668 pm. Uncertainty $\Delta x \, \Delta(mv) \ge h/4\pi$: $\Delta x = 1.0 \times 10^{-10}$ m gives $\Delta v \ge 5.8 \times 10^5$ m/s; $\Delta x = 1.0 \times 10^{-11}$ m gives $5.8 \times 10^6$ m/s. $\lambda = 0.10$ nm needs $v = 7.28 \times 10^6$ m/s. Electron at $2.0 \times 10^6$ m/s: 0.364 nm. Step 4 drawing: 400 scene units per nm; atoms 0.2 nm (80 units) apart.

## Storyboard

### Step 1 · Seeing a virus · problem

**Title:** How can electrons show what light can't?

**Scene:** Two `rect` frames side by side (x 40–370 and x 430–760, y 60–300), each a microscope's view. Left: a blurred blob (three faint concentric `circle`s at (205, 180)), "light microscope" under the frame, "smallest detail: about 200 nm" below it. Right: a sharp virus (`circle` r 50 at (595, 180) with 12 short spikes, `segment`s, ending in small knobs), "electron microscope" under the frame, "shows details far smaller" below it. Bottom: "A virus about 100 nm across. How can electrons act like light?" (y 400, tone `unknown`).

**Body:**

Many viruses are about 100 nm across. Under the best light microscope they are only a blur: light can't show details much smaller than about 200 nm, half the wavelength of violet light.

An electron microscope fires a beam of electrons instead of light, and shows viruses sharply, even rows of atoms. But electrons are particles. <b>How can a beam of particles do a job that needs waves?</b>

**Callout (concept):** A wave can only show details about as small as its own wavelength. To see smaller things, you need a shorter wave.

**Changes:** `+ blurred virus in a light microscope` · `+ sharp virus in an electron microscope`

**Metrics:** m = ? · v = ? · lam = ?

### Step 2 · De Broglie's idea · derive

**Title:** If light can act like particles, can particles act like waves?

**Scene:** The microscope views go. Left: a photon (`plot`, short wave packet, tone `given`, at (190, 120)) labelled "photon" and an electron (`counter`, blue, at (190, 290)) with a speed arrow labelled "electron". Right: a `panel` (x 380–780, y 60) "De Broglie's rule (1924)": "photon: momentum $p = \tfrac{h}{\lambda}$", "any particle: $\lambda = \tfrac{h}{p} = \tfrac{h}{mv}$", "units: $\tfrac{\text{J s}}{\text{kg m/s}} = \text{m}$".

**Body:**

In "Fingerprints of light" you met photons: light behaves as packets as well as a wave. Each photon also carries <b>momentum</b> (mass × speed for a particle), $p = \tfrac{h}{\lambda}$.

In 1924 a French student, Louis de Broglie, turned this round. Maybe every moving particle has a wavelength: <b>$\lambda = \tfrac{h}{mv}$</b>, where $m$ is its mass and $v$ its speed. This is its <b>de Broglie wavelength</b>.

**Callout (tip):** $mv$ is on the bottom: a heavier or faster particle has a <b>shorter</b> wave.

**Changes:** `− microscope views` · `+ a photon and an electron` · `+ de Broglie's rule`

**Metrics:** m = ? · v = ? · lam = $h/mv$

### Step 3 · A cricket ball · predict

**Title:** How long is a cricket ball's wave?

**Scene:** The photon and electron go. Left: a cricket ball (`counter`, tone `error`, r 24, at (130, 200)) with a speed arrow (`segment`, x 160–300) "40 m/s", "0.16 kg" under the ball. Right: a `panel` (x 380–780, y 60) "The ball's wavelength": "$\lambda = \tfrac{h}{mv} = ?$", "an atom: about $10^{-10}$ m". After the answer: "$\lambda = \tfrac{6.63 \times 10^{-34}}{0.16 \times 40}$", "$= 1.04 \times 10^{-34}$ m", "an atom: about $10^{-10}$ m", "$10^{24}$ times smaller than an atom".

**Body:**

A fast bowler sends a 0.16 kg cricket ball down the pitch at 40 m/s. Compared with the width of an atom, about $10^{-10}$ m, how long is the ball's wave?

After the reveal:

<b>Far, far smaller.</b> $\lambda = \tfrac{6.63 \times 10^{-34}}{0.16 \times 40} = 1.04 \times 10^{-34}$ m, about $10^{24}$ times smaller than an atom. A wave only shows itself at gaps about as small as its wavelength. Nothing is that small, so the ball's wave never shows.

**Callout (warn):** A wavelength is not the size of the object. The heavier and faster something is, the <b>shorter</b> its wave. Only very light particles, like electrons, have waves big enough to notice.

**Changes:** `− photon and electron` · `+ cricket ball at 40 m/s` · `~ panel: the ball's wavelength` · `~ (after you answer) the working`

**Metrics:** m = 0.16 kg · v = 40 m/s · lam = ? (after the answer: 1.04 × 10⁻³⁴ m)

**Interaction:** `predict`: "Compared with an atom (about $10^{-10}$ m), the ball's wavelength is…" Choices: (a) "much bigger: a big, heavy ball has a big wave" (b) "about the same as an atom" (c) "far, far smaller" ✔ (d) "zero: only light has a wavelength". Hint for (a): "$\lambda = h/mv$: mass is on the bottom, so a heavier ball has a shorter wave." Hint for (b): "Work it out: $6.63 \times 10^{-34}$ divided by 6.4 is still tiny." Hint for (d): "De Broglie's rule gives every moving thing a wavelength, however tiny."

### Step 4 · An electron's wave · explore

**Title:** An electron's wave is atom-sized

**Scene:** The ball and panel go. Top: the electron's wave (`plot`, blue, x 60–740, around y 140, drawn at 400 scene units per nm). Under it, a row of atoms (`counter`s, r 14, tone `muted`, 80 units apart from x 80 to x 720, y 280) labelled "atoms in a crystal, 0.2 nm apart" (y 320), and a scale bar (`segment`, 40 units) "0.1 nm" (y 380). At the top: "$\lambda = \tfrac{h}{m_e v} = 0.364$ nm" (y 50). A slider sets the speed.

**Body:**

An electron is about $10^{29}$ times lighter than a cricket ball, so its wave is far longer. Drag the slider to change its speed, in millions of metres per second.

At these speeds an electron's wave is <b>about as long as the gap between atoms</b>, 0.1 to 0.7 nm. Faster electrons have shorter waves. An electron microscope speeds electrons up until their waves are far shorter than light's 400–700 nm, so it can show far finer detail.

**Callout (concept):** Electron mass $m_e = 9.11 \times 10^{-31}$ kg. At $2 \times 10^6$ m/s: $\lambda = \tfrac{6.63 \times 10^{-34}}{9.11 \times 10^{-31} \times 2 \times 10^6} = 3.64 \times 10^{-10}$ m $= 0.364$ nm.

**Changes:** `− cricket ball and panel` · `+ the electron's wave to scale` · `+ a row of atoms` · `+ slider: speed`

**Metrics:** m = 9.11 × 10⁻³¹ kg · v = 2 × 10⁶ m/s · lam = 0.364 nm (live: 1 × 10⁶ m/s → 0.728 nm; 8 × 10⁶ m/s → 0.091 nm)

**Interaction:** `slider`: speed (× 10⁶ m/s), 1 to 8, step 1, starts at 2. The wave, the formula line and the metrics update.

### Step 5 · Electron rings · insight

**Title:** The proof: electrons spread like waves

**Scene:** The wave and atoms go. Left to right along y 200: an electron gun (`rect` x 40–130, y 175–225, "electron gun"), a beam (`segment`, blue, x 130–330), a thin gold foil (`rect` x 330–340, y 120–280, tone `given`, "thin gold foil"), spreading beams (two dashed `segment`s to the screen), and a screen seen face-on (`rect` x 520–760, y 80–320) with a central spot and three rings (`circle`s r 30, 60, 95 at (640, 200), tone `blue`). Under the screen: "rings, like light through a fine grating" (x 600, y 350). Bottom: "1927: Davisson and Germer, G. P. Thomson" (y 400).

**Body:**

If electrons are waves, they should spread out after passing through tiny regular gaps, the way light does. In 1927 G. P. Thomson fired electrons through a very thin gold foil. The rows of gold atoms acted as gaps, and the electrons landed in <b>rings</b> on the screen.

Particles would make a single spot. Rings are made only by waves that overlap and add up in some places and cancel in others. In America, Davisson and Germer saw the same with a nickel crystal. <b>Electrons really are waves.</b>

**Callout (insight):** J. J. Thomson won a Nobel Prize for showing the electron is a particle. His son G. P. Thomson won one for showing it is a wave. Both were right.

**Changes:** `− wave and atoms` · `+ electron gun, gold foil and screen` · `+ rings on the screen`

**Metrics:** m = 9.11 × 10⁻³¹ kg · v = — · lam = about 0.1 nm

### Step 6 · Waves round a loop · derive

**Title:** Why only Bohr's orbits are allowed

**Scene:** The experiment goes. Three loops (`plot`s, tone `result`) at x 140, 400 and 660 (y 150): circles of radius 70 with 1, 2 and 3 waves wrapped round them, dashed `circle`s underneath, labelled "n = 1: 1 wave", "n = 2: 2 waves", "n = 3: 3 waves" (y 245), and "not to scale" (y 272). Bottom: a `panel` (x 120–680, y 300) "The wave must join up": "$2\pi r = n\lambda$", "orbit 1: $2\pi \times 52.9 = 332$ pm; $\lambda = h/m_e v = 334$ pm".

**Body:**

An electron going round the nucleus is a wave wrapped round a loop. When it comes back to where it started, it must <b>join up with itself</b>. If it doesn't, it overlaps itself out of step and cancels out.

So the distance round the orbit must hold a whole number of waves: <b>$2\pi r = n\lambda$</b>, with $n = 1, 2, 3, \ldots$ These are exactly Bohr's orbits. In orbit 1 the electron moves at $2.18 \times 10^6$ m/s, so its wave is 334 pm, the same as $2\pi \times 52.9$ pm $= 332$ pm, within rounding.

**Callout (concept):** Bohr's whole number $n$ is no longer a guess. It counts the electron waves that fit round the orbit.

**Changes:** `− experiment` · `+ three loops with 1, 2 and 3 waves` · `+ working: $2\pi r = n\lambda$`

**Metrics:** m = 9.11 × 10⁻³¹ kg · v = 2.18 × 10⁶ m/s · lam = 334 pm

### Step 7 · No exact path · predict

**Title:** Can we watch the electron go round?

**Scene:** The loops and panel go. Left: a nucleus (`counter`, tone `error`, "+", at (200, 220)) inside a fuzzy region of 60 small dots (`circle`s, tone `blue`, spread round it, thicker near the middle), with an incoming photon (`segment`, tone `given`, arrow, from (40, 80) to (150, 170)) labelled "photon to see it". Right: "To see the electron, hit it with light" (y 100), "the photon gives it a kick" (y 140), "Can we track its path?" (y 220, tone `unknown`). After the answer: a `panel` (x 400–780, y 190) "Heisenberg (1927)": "$\Delta x \times \Delta(mv) \ge \tfrac{h}{4\pi}$", "$\Delta x = 1.0 \times 10^{-10}$ m (an atom)", "$\Delta v \ge 5.8 \times 10^5$ m/s".

**Body:**

To see where the electron is, you must bounce something off it, such as a photon. A photon short enough to pin the electron down carries a lot of energy, and gives the electron a big kick. Could a better microscope still track its exact path round the nucleus?

After the reveal:

<b>No.</b> Heisenberg's <b>uncertainty principle</b>: the more exactly you know where a particle is ($\Delta x$ small), the less exactly you can know its speed. Pin an electron down to the size of an atom and its speed is uncertain by at least $5.8 \times 10^5$ m/s, a quarter of its speed in the atom.

So an electron in an atom has <b>no exact path</b>. We can only say where it is <b>likely</b> to be. For a cricket ball the uncertainty is far too small to notice.

**Callout (warn):** The electron's wave is not a wiggly path. The wave tells you how likely you are to find the electron in each place.

**Changes:** `− loops and panel` · `+ electron cloud round a nucleus` · `+ a photon to see it` · `~ (after you answer) the uncertainty principle`

**Metrics:** m = 9.11 × 10⁻³¹ kg · v = ? · lam = — (after the answer: v = uncertain by 5.8 × 10⁵ m/s)

**Interaction:** `predict`: "With a good enough microscope, could we track the electron's exact path?" Choices: (a) "yes: we only need a stronger microscope" (b) "no: pinning down its position makes its speed uncertain" ✔ (c) "yes: it moves along a wavy line we could trace" (d) "no: the electron is too fast for any camera". Hint for (a): "Seeing finer detail needs a shorter wave, which gives the electron a harder kick. A better microscope makes the problem worse." Hint for (c): "The wave isn't a path. It tells you where the electron is likely to be." Hint for (d): "Speed isn't the problem. Even a perfect, instant camera can't know both the exact position and the exact speed."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The three loops from step 6 shrink into the top row (y 100, radius 50, labels "n = 1", "n = 2", "n = 3" at y 180); a `panel` "Rules" below (x 120–680, y 215): "Every moving thing: $\lambda = h/mv$", "Heavy and fast: tiny wave", "Electrons: about 0.1 nm, atom-sized", "Bohr's orbits: $2\pi r = n\lambda$", "No exact path: $\Delta x \times \Delta(mv) \ge h/4\pi$".

**Body:**

- Every moving thing has a <b>de Broglie wavelength</b>, $\lambda = \tfrac{h}{mv}$.
- A cricket ball's wave is far too small to notice; an electron's is about the size of an atom.
- Electrons make rings when they pass through a crystal, so <b>they really are waves</b>.
- Bohr's orbits are those that fit a whole number of waves: $2\pi r = n\lambda$.
- The <b>uncertainty principle</b> means an electron has no exact path, only places where it is likely to be.

**Callout (next):** Next: where an electron is likely to be makes a cloud with a shape. These clouds are orbitals: s, p and d.

**Changes:** `~ loops move to the top` · `+ rules`

**Metrics:** m = — · v = — · lam = $h/mv$

## Recap

- $\lambda = h/mv$ for every moving thing.
- Heavy, fast objects have tiny waves; electrons' waves are atom-sized.
- Electron diffraction (rings) proves electrons are waves.
- Allowed orbits: $2\pi r = n\lambda$.
- Uncertainty principle: $\Delta x \times \Delta(mv) \ge h/4\pi$; no exact path.

## Practice

1. Find the wavelength of an electron moving at $2.0 \times 10^6$ m/s. — **Answer:** 0.364 nm — _Why:_ $\lambda = 6.63 \times 10^{-34} / (9.11 \times 10^{-31} \times 2.0 \times 10^6) = 3.64 \times 10^{-10}$ m.
2. An electron and a proton move at the same speed. Which has the longer wave? — **Answer:** the electron — _Why:_ $\lambda = h/mv$, and the electron is about 1836 times lighter, so its wave is about 1836 times longer.
3. How fast must an electron go to have a wavelength of 0.10 nm? — **Answer:** $7.28 \times 10^6$ m/s — _Why:_ $v = h/(m\lambda) = 6.63 \times 10^{-34} / (9.11 \times 10^{-31} \times 1.0 \times 10^{-10})$.
4. Bohr's orbit 2 has radius 212 pm and holds 2 waves. How long is each wave? — **Answer:** 666 pm — _Why:_ $\lambda = 2\pi r / n = 2\pi \times 212 / 2 = 666$ pm (de Broglie gives 668 pm for the electron's speed there, $1.09 \times 10^6$ m/s).
5. An electron is pinned down to within $\Delta x = 1.0 \times 10^{-11}$ m. What is the least uncertainty in its speed? — **Answer:** $5.8 \times 10^6$ m/s — _Why:_ $\Delta v \ge h/(4\pi m \Delta x) = 6.63 \times 10^{-34} / (4\pi \times 9.11 \times 10^{-31} \times 1.0 \times 10^{-11})$, more than the electron's own speed in hydrogen.

## Visuals needed

- Microscope views: `rect` frames, faint concentric `circle`s for the blur, a `circle` with `segment` spikes for the virus.
- `plot` on a scene-unit frame: a photon wave packet, the electron's wave to scale, and waves wrapped round loops ($r = R + A\cos(n\theta)$).
- Electron diffraction: `rect`s for the gun, foil and screen; `circle`s for the rings.
- Electron cloud: about 60 small `circle`s spread round a nucleus (denser near the middle).
- `panel` for de Broglie's rule, the ball's wavelength, $2\pi r = n\lambda$ and the uncertainty principle.

## Next up

`orbitals`: if the electron has no path, where is it? It makes a cloud of likely places, an orbital, with a shape: s spheres, p dumbbells and d clovers.
