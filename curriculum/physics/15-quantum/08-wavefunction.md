---
id: wavefunction
module: 15-quantum
title: The wavefunction and probability
summary: Fire electrons one at a time and each lands at a random spot, yet thousands of them paint the same striped pattern every time. A wave of probability decides where they go.
level: advanced
minutes: 10
requires: [uncertainty-principle, standing-waves]
curricula: [A Level 9702, University year 1]
---

# The wavefunction and probability

## Why this matters

Send electrons through two slits one at a time and each makes a single dot on a screen, at a spot nobody can predict. After thousands, the dots form bright and dark bands, the same every time. Quantum physics explains this with the wavefunction: a wave whose square gives the chance of finding a particle at each place. It is the idea at the heart of chemistry, lasers and computer chips.

## Goals

1. See that one quantum event is random, but the pattern of many is predictable (ticks at step 2)
2. Use $|\psi|^2$ as a probability density: $P = |\psi|^2\,\Delta x$, with total probability 1 (ticks at step 4)
3. Add wavefunctions, not probabilities, for paths you can't tell apart, and explain the dark bands (ticks at step 6)
4. Calculate how many particles to expect in a strip of the screen (ticks at step 8)

## Misconceptions this lesson fixes

- **If we knew enough, we could predict where each electron lands** → identical electrons land at different, random spots; only the pattern is predictable (step 2).
- **The wavefunction is the probability, so it can't be negative** → $\psi$ can be negative (in general complex); the probability density is $|\psi|^2$ (step 3).
- **Each electron goes through one slit, so with both open you get slit A's hits plus slit B's** → at a dark band, 20 + 20 gives 0, not 40 (step 5).
- **$|\psi|^2$ is a probability** → it is a probability per mm; multiply by a width to get a chance (step 4).

## Metrics (HUD)

| key  | label          | meaning                                                             |
| ---- | -------------- | ------------------------------------------------------------------- |
| N    | Electrons sent | how many electrons have been fired at the slits                     |
| dens | Density        | probability density $\lvert\psi\rvert^2$ at the chosen spot, per mm |
| P    | Chance         | chance that one electron lands in the chosen strip                  |
| hits | Hits           | how many electrons land in the strip (expected)                     |

Model and checked values (python3). Screen positions $x$ from −3 to 3 mm. With both slits open, $|\psi|^2 = C\cos^2(\pi x / 1.0\ \text{mm})\,e^{-x^2/(2 \times 1.2^2)}$: bright bands 1.0 mm apart at 0, ±1, ±2 mm, dark bands at ±0.5, ±1.5 mm. Normalised over all $x$, $C = 0.665$ per mm, so $|\psi|^2 = 0.66$ per mm at the centre; 98.6% of the area lies between −3 and 3 mm. Centre strip 0.1 mm wide: $P = 0.66 \times 0.1 = 0.066$ (exact integral 0.0659); out of 10 000, about 660. $\psi = \sqrt{C}\cos(\pi x)\,e^{-x^2/(4 \times 1.2^2)}$, peak 0.815 per $\sqrt{\text{mm}}$. With a detector at the slits (no bands): $|\psi|^2 = e^{-x^2/2.88}/(1.2\sqrt{2\pi})$, 0.33 per mm at the centre ($0.3325$), strip $P = 0.033$, about 330 of 10 000. One slit alone, one minute of beam: 20 hits in a small strip at $x = 0.5$ mm (21.8 at the centre, since $e^{-0.25/2.88} = 0.917$); both open: 0 at 0.5 mm, $4 \times 21.8 = 87$ at the centre. Arrows: $|\psi_A + \psi_B|^2 = 20 + 20 + 2 \times 20\cos\Delta\phi = 40 + 40\cos\Delta\phi$: 0° → 80, 30° → 74.6, 60° → 60, 90° → 40, 120° → 20, 150° → 5.4, 180° → 0. Your turn: $0.40 \times 0.05 = 0.02$; $0.02 \times 5000 = 100$.

## Storyboard

### Step 1 · One at a time · problem

**Title:** Where will the next electron land?

**Scene:** An electron gun (`rect`, x 30–80, y 205–245, "electron gun" under it) on the left fires along a dashed line to a barrier at x 180–190 (three `rect`s) with two narrow slits at y 205–215 and 235–245, labelled "two slits". A screen (`rect`, x 320–345, y 75–375, "screen" under it), with position labels to its left: "3 mm" at the top, "0" in the middle, "−3 mm" at the bottom. Seven small dots (`counter`, r 3, blue) on the screen at scattered heights. On the right: "7 electrons so far", "8th lands where?" in tone `unknown`.

**Body:**

Fire electrons at a wall with two narrow slits, so slowly that only <b>one electron</b> is in the apparatus at a time. Behind the slits, a screen glows with a tiny dot wherever an electron hits.

Seven electrons have landed, each at one spot, scattered with no clear order. Where will the eighth one land? <b>Can anyone say?</b>

**Callout (concept):** This has really been done, with electrons, atoms and even large molecules. In 1989 a team at Hitachi in Japan filmed electron dots appearing one by one.

**Changes:** `+ electron gun and two slits` · `+ screen with 7 dots` · `+ the question`

**Metrics:** N = 7 · dens = ? · P = ? · hits = ?

### Step 2 · Thousands of dots · explore

**Title:** Send more and more electrons

**Scene:** As step 1, with a slider for the number of electrons sent: 1, 10, 100, 1000 or 10 000. Up to 100, each electron is a dot on the screen. From 1000, the screen glows instead (60 thin strips, darker where more electrons landed). From 100, a histogram grows to the right of the screen (60 horizontal bars, x 355–545, one per 0.1 mm of screen, length = hits in that strip). The dots come from one fixed random list, so the first 10 are among the first 100. On the right: "10 000 electrons" and "bands 1.0 mm apart" (from 1000), or "too few to see a pattern" (below 100).

**Body:**

Drag the slider to send more electrons. Each one still lands as a single dot, at a spot nobody can predict. But as the dots pile up, <b>bands appear</b>: bright where many land, dark where almost none do.

The bands are 1.0 mm apart: the interference pattern you saw when electrons diffract. One landing is random. <b>The pattern is not</b>: run it again and you get the same bands.

**Callout (insight):** Quantum physics can't tell you where one electron will land. It tells you exactly how likely each spot is.

**Changes:** `+ slider: electrons sent` · `+ histogram of hits` · `~ screen fills with dots, then glows`

**Metrics:** N = 10 (live: 1, 10, 100, 1000, 10 000) · dens = ? · P = ? · hits = ?

**Interaction:** `slider`: electrons sent, snaps 1, 10, 100, 1000, 10 000 (starts at 10). The dots, glow, histogram, labels and N update.

### Step 3 · The wavefunction · insight

**Title:** A wave that tells you the odds

**Scene:** The apparatus goes. `axes` (x 80–520, y 70–370): position on the screen −3 to 3 mm across ("position on screen (mm)"), −1 to 1 up. A curve (`plot`, accent) shows $\psi$: crests and troughs, positive at 0 and ±2 mm, negative at ±1 mm, zero at ±0.5 and ±1.5 mm. A toggle switches it to $|\psi|^2$ (`plot`, result, same id so it morphs): all humps upward, peak 0.66 at 0. A label at the top of the graph names the curve. On the right, a `panel` (x 545, w 235) "Reading the curve": for $\psi$: "can be + or −", "zero at the dark bands", "peak 0.82 per $\sqrt{\text{mm}}$"; for $|\psi|^2$: "never negative", "zero at the dark bands", "peak 0.66 per mm".

**Body:**

Each electron travels as a wave, called its <b>wavefunction</b> $\psi$ (the Greek letter psi). Like a wave on a string, it has crests and troughs, and can be positive or negative. It passes through both slits and interferes with itself.

Square it and you get the pattern. <b>$|\psi|^2$ is the probability density</b>: big where electrons often land, zero at the dark bands. Switch between $\psi$ and $|\psi|^2$.

**Callout (concept):** In general $\psi$ is a complex number, with a size and a phase. $|\psi|^2$ means its size squared, which is never negative, as a probability must be.

**Changes:** `− apparatus` · `+ graph of the wavefunction` · `+ ψ / |ψ|² switch`

**Metrics:** N = 10 000 · dens = 0.66 per mm (centre) · P = ? · hits = ?

**Interaction:** `toggle`: "ψ", "|ψ|²" (starts on ψ). The curve, its label and the panel change.

### Step 4 · Area is chance · derive

**Title:** From $|\psi|^2$ to a probability

**Scene:** `axes` (x 80–520, y 70–370): position −3 to 3 mm across, $|\psi|^2$ from 0 to 0.8 per mm up, with the $|\psi|^2$ curve (`plot`, result). A narrow strip at the centre (`polygon`, frame units, x −0.05 to 0.05 mm, under the curve, tone `accent`, fill) with a label "strip 0.1 mm" and an arrow to it. Right: `panel` (x 545, w 235) "Chance in the strip": "$P = |\psi|^2\,\Delta x$", "$= 0.66 \times 0.1$", "$= 0.066$", "of 10 000: about 660", "total area = 1".

**Body:**

$|\psi|^2$ is a density, measured per mm, like people per km of road. To get a chance, multiply by a width. The chance of landing in a narrow strip of width $\Delta x$ is <b>$P = |\psi|^2\,\Delta x$</b>: the area under the curve over that strip.

At the centre $|\psi|^2 = 0.66$ per mm. For a strip 0.1 mm wide, $P = 0.66 \times 0.1 = 0.066$ (per mm × mm: no unit, as a chance should be). Out of 10 000 electrons, about 660 land there.

The electron must land somewhere, so the <b>total area under $|\psi|^2$ is 1</b>.

**Callout (insight):** Max Born proposed this rule in 1926. It won him the Nobel Prize in 1954.

**Changes:** `~ graph shows |ψ|² only` · `+ a strip 0.1 mm wide` · `+ the working`

**Metrics:** N = 10 000 · dens = 0.66 per mm · P = 0.066 · hits = about 660

### Step 5 · Open both slits · predict

**Title:** Can a second slit mean fewer hits?

**Scene:** `axes` (x 80–520, y 70–370): position −3 to 3 mm across, hits per minute in a small strip from 0 to 100 up. One broad hump (`plot`, blue, dashed), named in a legend on the right: "dashed: one slit (A or B)": 21.8 at the centre. A marked spot at $x = 0.5$ mm (`point`, ink, "20"). On the right: "slit A alone: 20 a minute", "slit B alone: 20 a minute", "both open: ?" (tone `unknown`). After the answer: the both-open curve (`plot`, result, solid): bands up to 87 at the centre, zero at ±0.5 and ±1.5 mm; a faint dashed curve at twice the hump, legend "faint: if hits added"; the spot reads "0" (tone `error`); the right side reads "both open: 0 a minute".

**Body:**

Run the beam for one minute with only slit A open. In a small strip at the marked spot, 0.5 mm from the centre, 20 electrons land. With only slit B open, 20 land there too. Now open both slits and run it again.

After the reveal:

<b>None land there.</b> The spot is a dark band. Opening a second path stopped electrons arriving.

Probabilities did not add. The wavefunctions did: $\psi = \psi_A + \psi_B$. At this spot $\psi_A$ and $\psi_B$ are equal and opposite, so they cancel, and $|\psi|^2 = 0$.

**Callout (warn):** For paths you can't tell apart, add the wavefunctions first, then square. Adding the probabilities, 20 + 20 = 40, is the mistake.

**Changes:** `− the strip and the working` · `+ one-slit pattern and the marked spot` · `~ (after you answer) + both-slit pattern`

**Metrics:** N = 1 minute of beam · dens = — · P = — · hits = ? (after the answer: 0 a minute)

**Interaction:** `predict`: "With both slits open, at the marked spot each minute…" Choices: (a) "40 land: 20 through each slit" (b) "20 land: each electron uses only one slit" (c) "none land" ✔ (d) "80 land: the two slits help each other". Hint for (a): "That is adding probabilities, as for paint pellets. Look back at the pattern: 0.5 mm from the centre is a dark band." Hint for (b): "Then the pattern would be one smooth hump with no dark bands. The dark bands say something cancels." Hint for (d): "About four times one slit happens at the bright bands. 0.5 mm out is halfway between two of them."

### Step 6 · Adding arrows · derive

**Title:** Why the waves can cancel

**Scene:** The graph goes. Left: an arrow $\psi_A$ (`segment` with arrowhead, blue) from (100, 250), 112 units long to the right (length $\propto \sqrt{20}$). From its tip, arrow $\psi_B$ (`segment`, teal, same length) at angle $\Delta\phi$. Their sum (`segment`, accent, thick) from (100, 250) to the tip of $\psi_B$, labelled "$\psi_A + \psi_B$". An `angle` mark labelled "$\Delta\phi$" between the two directions. Right: `panel` (x 450, w 330) "Square the sum": "$|\psi_A|^2 = |\psi_B|^2 = 20$", "$|\psi_A + \psi_B|^2 = 20 + 20 + 2 \times 20\cos\Delta\phi$", "$\Delta\phi = 60°$: 60 a minute". Slider $\Delta\phi$.

**Body:**

Think of each wavefunction as an arrow. Its length is its size, and its direction is its <b>phase</b>: how far through its cycle the wave is. The two waves reach a spot along different path lengths, so their arrows point different ways.

Add the arrows tip to tail, then square the length. By the cosine rule, $|\psi_A + \psi_B|^2 = 20 + 20 + 2 \times 20\cos\Delta\phi$. The last part, the <b>interference term</b>, can be positive or negative.

Drag the phase difference $\Delta\phi$. In step (0°): 80 a minute, four times one slit. Opposite (180°): 0.

**Callout (tip):** Arrows like these are complex numbers drawn on a plane. That is why quantum physics needs complex numbers: adding them is adding arrows.

**Changes:** `− graph` · `+ the two arrows and their sum` · `+ phase slider` · `+ the working`

**Metrics:** N = 1 minute of beam · dens = — · P = — · hits = 60 a minute (live: 0° → 80; 90° → 40; 120° → 20; 180° → 0; about 75 at 30°, about 5 at 150°)

**Interaction:** `slider`: phase difference $\Delta\phi$, 0° to 360° in steps of 30° (starts at 60°). The arrow $\psi_B$, the sum, the last panel line and hits update.

### Step 7 · Watch the slits · insight

**Title:** Look at the slits, lose the bands

**Scene:** The apparatus from step 2 with 10 000 electrons (glowing screen and histogram). A toggle: **No detector**: the bands as before. **Detector on**: a small lamp (`counter`, given) beside the slits labelled "detector", and the screen and histogram show one smooth hump with no bands, about half as tall at the centre. On the right: "bands" or "no bands: A + B".

**Body:**

Put a detector at the slits that flashes whenever an electron passes, so you know which slit each one used. Now the two paths <b>can be told apart</b>.

Switch it on. The bands vanish, and you get one smooth hump: slit A's hits plus slit B's hits. Knowing the path means adding probabilities, not wavefunctions.

**Callout (concept):** Any way of finding out the path washes out the bands. For example, a detector that nudges the electron to see it gives it enough sideways momentum to smear the bands: the uncertainty principle at work.

**Changes:** `− arrows and working` · `+ apparatus with 10 000 electrons` · `+ detector switch`

**Metrics:** No detector: N = 10 000 · dens = 0.66 per mm · P = 0.066 · hits = about 660. Detector on: dens = 0.33 per mm · P = 0.033 · hits = about 330 (centre strip, 0.1 mm)

**Interaction:** `toggle`: "No detector", "Detector on". The screen, histogram, label and metrics change.

### Step 8 · Your turn · technique

**Title:** How many land in the strip?

**Scene:** Two `panel`s. Left (x 25, w 365), "Worked: centre strip": "$|\psi|^2 = 0.66$ per mm", "$\Delta x = 0.1$ mm", "$P = 0.66 \times 0.1 = 0.066$", "$10\,000 \times 0.066 \approx 660$". Right (x 410, w 365), "Your turn": "$|\psi|^2 = 0.40$ per mm", "$\Delta x = 0.05$ mm", "$P = ?$", "of 5000: ?". After the answer: "$P = 0.40 \times 0.05 = 0.02$", "$5000 \times 0.02 = 100$". Below both: "$P = |\psi|^2\,\Delta x$" (size 24).

**Body:**

Somewhere on the screen, $|\psi|^2 = 0.40$ per mm. You send 5000 electrons. About how many land in a strip 0.05 mm wide there?

After the reveal:

$P = |\psi|^2\,\Delta x = 0.40 \times 0.05 = 0.02$: a 2% chance for each electron.

Out of 5000: $0.02 \times 5000 = 100$ electrons. Expect close to 100, not exactly: the count itself is random.

**Changes:** `− apparatus` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** N = 5000 · dens = 0.40 per mm · P = ? · hits = ? (after the answer: P = 0.02 · hits = 100)

**Interaction:** `input`: "About … electrons land in the strip." Answer 100, tolerance 5. Hint for 2000: "That is $0.40 \times 5000$. Multiply by the strip's width too: $|\psi|^2$ is per mm." Hint for 0.02: "That is the chance for one electron. How many is that out of 5000?" Any other answer: "Chance for one electron $= |\psi|^2 \times \Delta x$. Then multiply by the number of electrons."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The apparatus with 10 000 electrons (glowing screen and histogram) on the left; a `panel` of rules (x 560, w 220) on the right.

**Body:**

- One quantum event is <b>random</b>; the pattern of many events is predictable.
- A particle's <b>wavefunction</b> $\psi$ is a wave; $|\psi|^2$ is the probability density.
- The chance of finding it in a narrow strip is $P = |\psi|^2\,\Delta x$; the total area under $|\psi|^2$ is 1.
- For paths you can't tell apart, <b>add the wavefunctions, then square</b>: they can cancel.
- Find out which path, and the interference disappears.

**Callout (next):** Next: trap an electron in a box. Its wavefunction must fit like a wave on a guitar string, and that is why its energy comes in steps.

**Changes:** `− panels` · `+ apparatus` · `+ recap card`

**Metrics:** N = 10 000 · dens = 0.66 per mm · P = 0.066 · hits = about 660

## Recap

- Single quantum events are random; their probabilities are not.
- $|\psi|^2$ is the probability density; $P = |\psi|^2\,\Delta x$; total probability 1.
- $\psi$ can be negative or complex; $|\psi|^2$ never is.
- Indistinguishable paths: $\psi = \psi_A + \psi_B$, then square; $|\psi_A + \psi_B|^2 = |\psi_A|^2 + |\psi_B|^2 + 2|\psi_A||\psi_B|\cos\Delta\phi$.
- Which-path information destroys interference.

## Practice

1. At one spot $|\psi|^2 = 0.25$ per mm. What is the chance of finding the particle in a strip 0.02 mm wide there? — **Answer:** 0.005 (0.5%) — _Why:_ $P = |\psi|^2\,\Delta x = 0.25 \times 0.02 = 0.005$.
2. At a certain spot $\psi = -0.6$ per $\sqrt{\text{mm}}$. What is the probability density there? — **Answer:** 0.36 per mm — _Why:_ $|\psi|^2 = (-0.6)^2 = 0.36$; squaring removes the minus sign.
3. A particle is equally likely to be anywhere in a region, with $|\psi|^2 = 0.50$ per nm, and is never found outside it. How wide is the region, and what is the chance of finding it in the left 0.5 nm? — **Answer:** 2.0 nm; 0.25 — _Why:_ total area $= 0.50 \times \text{width} = 1$, so the width is 2.0 nm; $P = 0.50 \times 0.5 = 0.25$.
4. With slit A open, 9 electrons a minute land in a strip; with slit B open, 9 land there too. With both open, what are the most and the fewest that could land there each minute? — **Answer:** 36 and 0 — _Why:_ $|\psi_A| = |\psi_B| = 3$; in step $(3 + 3)^2 = 36$, opposite $(3 - 3)^2 = 0$.
5. Slit A alone gives 16 hits a minute in a strip; slit B alone gives 4. With both open, what range of hits is possible, and what do you get with a detector at the slits? — **Answer:** from 4 to 36 a minute; 20 with the detector — _Why:_ $|\psi_A| = 4$, $|\psi_B| = 2$: $(4 + 2)^2 = 36$, $(4 - 2)^2 = 4$. With the detector the probabilities add: $16 + 4 = 20$.

## Visuals needed

- Double-slit apparatus: `rect`s for the gun, barrier and screen; a dashed `segment` for the beam.
- Dots on the screen: small `counter`s from one fixed random list (a seeded generator sampling $|\psi|^2$), so the pattern is the same every time the step is shown.
- Screen glow: 60 thin `rect`s with fill set by the hits in each 0.1 mm strip.
- Histogram: 60 horizontal `rect` bars beside the screen (new: horizontal histogram drawn from rects).
- `axes` and `plot` for $\psi$, $|\psi|^2$ and the hits-per-minute patterns; a `polygon` in frame units for the shaded strip.
- Phase arrows: `segment`s with arrowheads and an `angle` mark (new: complex-number arrows added tip to tail).
- `panel` for the readings, the working and the rules.

## Next up

`particle-in-a-box`: trap the electron between two hard walls and its wavefunction becomes a standing wave; only some wavelengths fit, so only some energies are allowed.
