---
id: particle-in-a-box
module: 15-quantum
title: 'A particle in a box: why energy is quantised'
summary: Tiny quantum dots glow blue and bigger ones glow red, though they are made of the same stuff. Trap an electron in a box and only a few waves fit, so only a few energies are allowed.
level: advanced
minutes: 10
requires: [wavefunction]
curricula: [A Level 9702, University year 1]
---

# A particle in a box: why energy is quantised

## Why this matters

The colours of a QLED TV come from quantum dots, crystals a few nanometres across. Small dots glow blue, bigger ones red, though the material is the same. The reason is the simplest problem in quantum mechanics: a particle trapped in a box. Its wave must fit between the walls, so its energy can only take certain values, and the size of the box sets them.

## Goals

1. Explain why the wavefunction must be zero at the walls, so only $\lambda = 2L/n$ fits (ticks at step 2)
2. Derive the allowed energies $E_n = \frac{n^2h^2}{8mL^2}$ and calculate $E_1$ for an electron in a 1.0 nm box (ticks at step 3)
3. Explain the zero-point energy and read $|\psi|^2$ for each level (ticks at step 5)
4. Predict how the energies and the light given out change with the size of the box (ticks at step 7)

## Misconceptions this lesson fixes

- **A trapped electron can have any energy, like a ball rolling in a box** → only whole numbers of half-waves fit, so only $E_1, E_2, E_3, \dots$ are allowed (steps 2–3).
- **The lowest energy is zero: the electron can sit still** → $n = 0$ means no wave at all; the lowest energy is $E_1 = 0.377$ eV (step 4).
- **The electron bounces between the walls like a tiny ball, equally likely anywhere** → in level 1 it is most likely in the middle and never at a wall; in level 2 it is never at the middle (step 5).
- **A smaller box means less room, so less energy** → halving the box makes every energy four times bigger (step 6).

## Metrics (HUD)

| key | label      | meaning                                     |
| --- | ---------- | ------------------------------------------- |
| n   | Level      | the number of half-waves in the box, $n$    |
| L   | Box length | length of the box, nm                       |
| lam | Wavelength | wavelength of the electron's wave, nm       |
| E   | Energy     | the electron's energy (or the photon's), eV |

Constants: $h = 6.63 \times 10^{-34}$ J s, electron mass $m = 9.11 \times 10^{-31}$ kg, $e = 1.60 \times 10^{-19}$ C, $c = 3.00 \times 10^8$ m/s. Checked values (python3): $E_1 = h^2/(8mL^2)$ for $L = 1.0$ nm $= 6.03 \times 10^{-20}$ J $= 0.377$ eV; $p_1 = h/2L = 3.32 \times 10^{-25}$ kg m/s. $E_n = 0.377n^2$: 0.377, 1.51, 3.39, 6.03, 9.42 eV. $L = 0.5$ nm: $E_1 = 1.51$ eV, $E_2 = 6.03$ eV. $L = 2.0$ nm: $E_1 = 0.0942$ eV, $E_3 = 0.848$ eV (common wrong answers: $3 \times 0.0942 = 0.283$; $L$ not squared: 1.70; 1.0 nm box: 3.39). Photon from level 2 to 1: $\Delta E = 3E_1$, $\lambda = hc/\Delta E$: $L = 0.5$ nm → 4.52 eV, 275 nm; 0.6 → 3.14 eV, 396 nm; 0.7 → 2.31 eV, 539 nm; 0.8 → 1.77 eV, 704 nm; 1.0 → 1.13 eV, 1099 nm; 1.5 → 0.503 eV, 2473 nm. Visible (400–700 nm) for $L$ between about 0.60 and 0.80 nm. Practice: $16 \times 0.377 = 6.03$ eV; $0.377/9 = 0.0419$ eV; $5 \times 0.377 = 1.88$ eV, $\lambda = 660$ nm (659.5); proton $1.67 \times 10^{-27}$ kg in $1.0 \times 10^{-14}$ m: $3.29 \times 10^{-13}$ J $= 2.06$ MeV.

## Storyboard

### Step 1 · An electron trapped · problem

**Title:** Why do small dots glow blue?

**Scene:** Left: a box (two thick `rect` walls at x 150–165 and 470–485, y 110–330, a floor `segment`) with an electron (`counter`, blue) inside, "1.0 nm" with a double arrow (`segment`, both ends) under it, and "E = ?" (tone `unknown`) above it. Right: three quantum dots (`counter`s, r 12, 18, 24) in tones blue, result and error, labelled "small: blue", "medium: green", "large: red", with "same material" under them.

**Body:**

The colours in a QLED TV come from <b>quantum dots</b>: crystals only a few nanometres across. Tiny dots glow blue, bigger ones green, the biggest red. Same material, different size. <b>Why should size set the colour?</b>

Start simpler: one electron trapped in a box 1.0 nm long that it can never leave. What energies can it have?

**Callout (concept):** 1 nm (one nanometre) is $10^{-9}$ m, about ten hydrogen atoms side by side.

**Changes:** `+ box with an electron` · `+ three quantum dots` · `+ the question`

**Metrics:** n = ? · L = 1.0 nm · lam = ? · E = ?

### Step 2 · Waves that fit · explore

**Title:** Which waves fit in the box?

**Scene:** The dots go. The box widens: walls at x 135–150 and 650–665 (inner 150–650, 500 units per nm), y 80–340, with "0" and "1.0 nm" under the walls. Inside, the electron's wave (`plot`, accent) starts at zero at the left wall: $\psi = \sin(\pi k x / L)$, with $k$ half-waves. At the right wall: a green dot and "fits" (tone `result`) when $\psi = 0$ there, or a red dot and "$\psi \ne 0$ at the wall" (tone `error`) when not. Under the box: "$\lambda$ = 1.33 nm". Slider: half-waves in the box.

**Body:**

The electron is a wave, its wavefunction $\psi$. It can't be outside the box, so $\psi = 0$ outside. A wave can't jump from one value to another, so <b>$\psi$ must be zero at both walls</b>, like a guitar string tied at both ends.

Drag the slider to change the wavelength. Only waves with a <b>whole number of half-waves</b> fit: $L = n\frac{\lambda}{2}$, so $\lambda = \frac{2L}{n}$, with $n = 1, 2, 3, \dots$

**Callout (concept):** We take the walls as perfectly hard: the electron can never be found in them. This model is called a particle in a box, or an infinite square well.

**Changes:** `− quantum dots` · `~ box widens` · `+ the electron's wave` · `+ slider: half-waves in the box`

**Metrics:** n = doesn't fit · L = 1.0 nm · lam = 1.33 nm · E = ? (live: 1 → n = 1, 2.00 nm; 2 → n = 2, 1.00 nm; 3 → n = 3, 0.67 nm; 4 → 0.50 nm; 5 → 0.40 nm; in between: doesn't fit)

**Interaction:** `slider`: half-waves in the box, 0.5 to 5 in steps of 0.25 (starts at 1.5). The wave, the wall marker, the wavelength readout and the metrics update.

### Step 3 · Wavelength to energy · derive

**Title:** Each wave has its own energy

**Scene:** The box shrinks to the left (walls x 40–50 and 290–300, y 150–330, 250 units per nm) with the $n = 2$ wave in it, "$n = 2$" above. Right: `panel` (x 330, w 450) "From wavelength to energy": "$\lambda_n = \frac{2L}{n}$", "$p = \frac{h}{\lambda} = \frac{nh}{2L}$", "$E = \frac{p^2}{2m} = \frac{n^2h^2}{8mL^2}$", "$E_1 = \frac{(6.63 \times 10^{-34})^2}{8 \times 9.11 \times 10^{-31} \times (1.0 \times 10^{-9})^2}$", "$= 6.03 \times 10^{-20}$ J $= 0.377$ eV".

**Body:**

Use de Broglie's rule from matter waves: momentum $p = h/\lambda$. A shorter wave means more momentum. Inside the box nothing pushes the electron, so all its energy is kinetic: $E = \frac{p^2}{2m}$.

Put in $\lambda = 2L/n$ to get <b>$E_n = \frac{n^2h^2}{8mL^2}$</b>. Units: J² s² ÷ (kg × m²) = J. For an electron ($m = 9.11 \times 10^{-31}$ kg) in a 1.0 nm box, $E_1 = 0.377$ eV.

Only these energies are allowed. The energy is <b>quantised</b>: it comes in steps.

**Callout (insight):** $E_n$ grows as $n^2$: 0.377, 1.51, 3.39, 6.03 eV… The steps get wider as you go up.

**Changes:** `~ box shrinks to the left` · `− slider` · `+ the working`

**Metrics:** n = 2 · L = 1.0 nm · lam = 1.00 nm · E = 1.51 eV

### Step 4 · The lowest level · predict

**Title:** Can the electron sit still?

**Scene:** The panel goes. Left: an energy ladder (`axes`, x 70–210, y 60–380, energy 0 to 10 eV up, "energy (eV)") with levels (`segment`s) at 1.51, 3.39, 6.03 and 9.42 eV labelled "$n = 2$" to "$n = 5$". The bottom of the ladder shows "lowest: ?" (tone `unknown`). Right: the box (walls x 330–345 and 735–750, y 80–340, 390 units per nm), empty, with a ball (`counter`, muted) resting on its floor, labelled "a ball can rest: E = 0". After the answer: the ball goes; the $n = 1$ level appears at 0.377 eV ("$n = 1$: 0.377 eV", tone `result`); the box shows the one-hump $n = 1$ wave; text "zero-point energy".

**Body:**

A ball in a box can come to rest on the floor, with zero kinetic energy. What is the lowest energy the trapped electron can have?

After the reveal:

<b>0.377 eV, never zero.</b> Zero energy would need $n = 0$, and then $\psi = \sin 0 = 0$ everywhere: no wave, so no electron.

This leftover <b>zero-point energy</b> fits the uncertainty principle. The electron is pinned inside 1 nm, so its momentum can't be exactly zero.

**Changes:** `− the working` · `+ energy ladder` · `+ a resting ball for comparison` · `~ (after you answer) + level 1 and its wave`

**Metrics:** n = ? · L = 1.0 nm · lam = ? · E = ? (after the answer: n = 1 · lam = 2.00 nm · E = 0.377 eV)

**Interaction:** `predict`: "The lowest energy of the trapped electron is…" Choices: (a) "0 eV: it can come to rest" (b) "0.377 eV: the $n = 1$ level" ✔ (c) "any energy, as small as you like" (d) "0.094 eV, with half of a half-wave in the box". Hint for (a): "With $n = 0$ there would be no wave at all, and so no electron. The smallest allowed $n$ is 1." Hint for (c): "Only whole numbers of half-waves fit, so only the energies $E_n$ are allowed." Hint for (d): "Half of a half-wave is zero at one wall but not at the other. Try it on the slider in step 2."

### Step 5 · Levels and shapes · explore

**Title:** Each level has its own wave

**Scene:** The ball goes. The ladder shows all five levels, with the chosen one thick and accent. The box shows the chosen level's wave $\psi_n$ (`plot`, accent) and, shaded under it, $|\psi_n|^2$ (`polygon` in frame units, tone `result`, fill), with node dots (`counter`, ink, small) where $\psi = 0$ inside. Labels in the box: "$\psi$" and "$|\psi|^2$". Under the box: "$n$ half-waves, $n - 1$ nodes inside". Slider $n$.

**Body:**

Drag $n$. Level $n$ has $n$ half-waves and $n - 1$ <b>nodes</b> inside: places where $\psi = 0$. The shaded humps are $|\psi|^2$: where you are likely to find the electron if you look.

In level 1 the electron is most likely near the middle. In level 2 it is <b>never found at the middle</b>, yet it is found on both sides.

**Callout (warn):** The electron is not a tiny ball bouncing between the walls. A ball would be equally likely anywhere. In level 1 the electron is rarely found near a wall, and never at one.

**Changes:** `− the ball` · `+ all five levels` · `+ $|\psi|^2$ shading and node dots` · `+ slider: level n`

**Metrics:** n = 1 · L = 1.0 nm · lam = 2.00 nm · E = 0.377 eV (live: 2 → 1.00 nm, 1.51 eV; 3 → 0.67 nm, 3.39 eV; 4 → 0.50 nm, 6.03 eV; 5 → 0.40 nm, 9.42 eV)

**Interaction:** `slider`: level $n$, 1 to 5 in steps of 1 (starts at 1). The highlighted level, the wave, the shading, the node dots and the metrics update.

### Step 6 · Shrink the box · predict

**Title:** Halve the box

**Scene:** The ladder goes. Two boxes, each with its $n = 1$ wave: top, 1.0 nm (inner x 100–500, y 70–190, 400 units per nm), labelled "1.0 nm" and "$E_1$ = 0.377 eV" on the right; bottom, 0.5 nm (inner x 100–300, y 250–370), labelled "0.5 nm" and "$E_1$ = ?" (tone `unknown`). After the answer: "$E_1$ = 1.51 eV" (tone `result`) and "× 4" between the two labels.

**Body:**

Squeeze the box from 1.0 nm to 0.5 nm. What happens to the lowest energy, $E_1$?

After the reveal:

<b>It goes up four times, to 1.51 eV.</b> $E_n = \frac{n^2h^2}{8mL^2}$ has $L^2$ on the bottom. Half the length gives $\frac{1}{4}$ of $L^2$, so four times the energy.

Every level rises four times, so the gaps between them grow four times too. A smaller box means <b>bigger steps</b>.

**Changes:** `− ladder` · `+ a 1.0 nm box and a 0.5 nm box` · `~ (after you answer) the small box's energy`

**Metrics:** n = 1 · L = 0.5 nm · lam = 1.00 nm · E = ? (after the answer: 1.51 eV)

**Interaction:** `predict`: "In the 0.5 nm box, $E_1$ is…" Choices: (a) "halved, 0.19 eV: less room, less energy" (b) "doubled, 0.75 eV" (c) "four times bigger, 1.51 eV" ✔ (d) "the same, 0.377 eV: it is the same electron". Hint for (a): "A smaller box forces a shorter wave, and a shorter wave means more momentum." Hint for (b): "$L$ is squared in $E_n = \frac{n^2h^2}{8mL^2}$. Halving $L$ divides $L^2$ by 4." Hint for (d): "The electron is the same, but the waves that fit are not: each is half as long."

### Step 7 · Size sets colour · explore

**Title:** Box size and the colour of light

**Scene:** Left: a box whose width follows $L$ (300 units per nm, left wall at x 60, y 120–320) with "$L$ = 1.00 nm" under it. Right: an energy ladder (`axes`, x 560–700, y 60–380, 0 to 7 eV) with levels 1 and 2 for this box and a wavy photon (`plot`, coloured by its wavelength) beside a downward arrow from level 2 to level 1. Text: "$\Delta E$ = 1.13 eV", "1099 nm", and the colour name ("infrared (invisible)", "red light", "green light", "violet light", "ultraviolet (invisible)…") in its tone. Slider $L$.

**Body:**

When the electron drops from level 2 to level 1, it gives out a photon carrying the difference: $hf = E_2 - E_1 = 3E_1$. Drag the box size and watch the colour.

For 1.0 nm the photon is 1.13 eV, about 1100 nm: infrared, invisible. Shrink the box to 0.7 nm and it is 2.31 eV, 539 nm: green. <b>Smaller box, bigger gap, bluer light.</b>

**Callout (tip):** Real quantum dots are a few nm across, not 0.7 nm: inside a crystal the electron acts as if it were lighter, and the walls are not perfectly hard. The rule is the same: smaller dots glow bluer.

**Changes:** `− the two boxes` · `+ box with a size slider` · `+ levels 1 and 2 with the photon`

**Metrics:** n = 2 → 1 · L = 1.00 nm · lam = — · E = 1.13 eV (live: 0.50 nm → 4.52 eV, 275 nm; 0.60 nm → 3.14 eV, 396 nm; 0.70 nm → 2.31 eV, 539 nm; 0.80 nm → 1.77 eV, 704 nm; 1.50 nm → 0.503 eV, 2473 nm)

**Interaction:** `slider`: box length $L$, 0.50 to 1.50 nm in steps of 0.05 (starts at 1.00). The box, the levels, the photon, the readouts and the metrics update.

### Step 8 · Your turn · technique

**Title:** A bigger box

**Scene:** Two `panel`s. Left (x 25, w 365), "Worked: 0.5 nm box, $n = 2$": "Half of 1.0 nm: energies × $2^2 = 4$", "$E_1 = 4 \times 0.377 = 1.51$ eV", "$E_2 = 2^2 \times 4 \times 0.377 = 6.03$ eV". Right (x 410, w 365), "Your turn: 2.0 nm box, $n = 3$": "$E_1 = ?$", "$E_3 = ?$". After the answer: "Twice 1.0 nm: energies ÷ 4", "$E_1 = 0.377 \div 4 = 0.094$ eV", "$E_3 = 3^2 \times 0.377 \div 4 = 0.848$ eV". Below: "$E_n = \frac{n^2h^2}{8mL^2}$" and "1.0 nm box: $E_1 = 0.377$ eV".

**Body:**

An electron is trapped in a box 2.0 nm long. Using $E_1 = 0.377$ eV for a 1.0 nm box, find the energy of its $n = 3$ level, in eV.

After the reveal:

Doubling $L$ divides every energy by $2^2 = 4$: $E_1 = 0.377 \div 4 = 0.094$ eV.

Level 3 is $3^2 = 9$ times that: $E_3 = 9 \times 0.377 \div 4 = 0.848$ eV.

**Changes:** `− box and ladder` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** n = 3 · L = 2.0 nm · lam = 1.33 nm · E = ? (after the answer: 0.848 eV)

**Interaction:** `input`: "The $n = 3$ level has … eV." Answer 0.848, tolerance 0.01. Hint for 3.39: "That is $E_3$ for the 1.0 nm box. This box is twice as long." Hint for 0.28 or 0.283: "Energy grows as $n^2$, not $n$: multiply by 9, not 3." Hint for 1.7 or 1.70: "$L$ is squared: doubling the box divides the energy by 4, not 2." Any other answer: "Find $E_1$ for 2.0 nm (divide 0.377 eV by $2^2$), then multiply by $3^2$."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The ladder (five levels) and the box with the $n = 2$ wave and its shading on the left (x 40–480); a `panel` of rules (x 500, w 280) on the right.

**Body:**

- A trapped particle's wavefunction must be <b>zero at the walls</b>, so only standing waves fit: $\lambda = 2L/n$.
- The allowed energies are <b>$E_n = \frac{n^2h^2}{8mL^2}$</b>, with $n = 1, 2, 3, \dots$: the energy is quantised.
- The lowest energy is not zero: the <b>zero-point energy</b>.
- Level $n$ has $n - 1$ nodes; $|\psi|^2$ shows where the particle is likely to be found.
- A smaller box means bigger steps, which is why small quantum dots glow blue.

**Callout (next):** Next: make the walls less than perfectly hard. The wavefunction leaks into them, and even through them: tunnelling.

**Changes:** `− panels` · `+ ladder and box` · `+ recap card`

**Metrics:** n = 2 · L = 1.0 nm · lam = 1.00 nm · E = 1.51 eV

## Recap

- $\psi = 0$ at hard walls: $L = n\lambda/2$.
- $p = h/\lambda = nh/2L$ and $E = p^2/2m$ give $E_n = n^2h^2/8mL^2$.
- Electron in a 1.0 nm box: $E_1 = 0.377$ eV; $E_n = 0.377n^2$ eV.
- No $n = 0$: the zero-point energy is $E_1$.
- $E \propto 1/L^2$: smaller box, bigger gaps, bluer light.

## Practice

1. For an electron in a 1.0 nm box, $E_1 = 0.377$ eV. What is $E_4$? — **Answer:** 6.03 eV — _Why:_ $E_4 = 4^2 \times 0.377 = 16 \times 0.377 = 6.03$ eV.
2. How many nodes are inside the box in level 4, and where are they in a 1.0 nm box? — **Answer:** 3, at 0.25, 0.50 and 0.75 nm — _Why:_ 4 half-waves of 0.25 nm each; $\psi = 0$ where one half-wave meets the next.
3. The box is made three times as long, 3.0 nm. What is the new $E_1$? — **Answer:** 0.042 eV — _Why:_ $E \propto 1/L^2$, so divide by $3^2 = 9$: $0.377 \div 9 = 0.0419$ eV.
4. An electron in a 1.0 nm box drops from level 3 to level 2. Find the photon's energy and wavelength. — **Answer:** 1.88 eV, about 660 nm (red) — _Why:_ $\Delta E = (9 - 4) \times 0.377 = 1.88$ eV $= 3.02 \times 10^{-19}$ J; $\lambda = hc/\Delta E = 6.63 \times 10^{-34} \times 3.00 \times 10^8 / 3.02 \times 10^{-19} = 6.6 \times 10^{-7}$ m.
5. A proton ($1.67 \times 10^{-27}$ kg) is trapped in a nucleus about $1.0 \times 10^{-14}$ m across. Treat it as a particle in a box: what is $E_1$ in MeV? — **Answer:** about 2.1 MeV — _Why:_ $E_1 = \frac{(6.63 \times 10^{-34})^2}{8 \times 1.67 \times 10^{-27} \times (1.0 \times 10^{-14})^2} = 3.29 \times 10^{-13}$ J; $\div 1.60 \times 10^{-19} = 2.06 \times 10^6$ eV. Nuclear energies are millions of eV for this reason.

## Visuals needed

- `box` (new, potential well): two thick walls and a floor. Until the kit exists: `rect`s and a `segment`.
- Wavefunction in the box: `plot` on a frame (0 to $L$ across), with $|\psi|^2$ shaded as a `polygon` in frame units; node dots as small `counter`s.
- Energy ladder: `axes` with `segment`s for the levels and labels; the chosen level thick and accent.
- Photon: a short wavy `plot` coloured by its wavelength, with a `segment` arrow from level 2 to level 1.
- Quantum dots: `counter`s of three sizes and colours.
- `panel` for the derivation, the worked example and the rules.

## Next up

`quantum-tunnelling`: with walls that are high but not infinitely hard, $\psi$ doesn't stop dead at the wall; it fades inside it, and a thin enough wall lets the particle through.
