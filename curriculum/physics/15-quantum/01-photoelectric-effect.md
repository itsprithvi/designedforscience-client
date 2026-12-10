---
id: photoelectric-effect
module: 15-quantum
title: The photoelectric effect
summary: Bright red light can't knock a single electron out of potassium, but dim violet light can, instantly. Explaining why changed physics — light comes in packets.
level: advanced
minutes: 10
requires: [electromagnetic-spectrum, electric-potential]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# The photoelectric effect

## Why this matters

Solar panels, light meters and camera sensors all turn light into electric current. Around 1900, the simplest version of this, light knocking electrons out of a metal, refused to behave the way light waves should. Solving the puzzle won Einstein his Nobel Prize and started quantum physics.

## Goals

1. Describe the three surprises: a threshold frequency, brightness changes only the number of electrons, and no delay (ticks at step 3)
2. Read the threshold frequency and Planck's constant from a graph of electron energy against frequency (ticks at step 4)
3. Explain the results with photons: $hf = \phi + KE_{max}$ (ticks at step 5)
4. Calculate the fastest electron's energy and the stopping potential for a given light (ticks at step 7)

## Misconceptions this lesson fixes

- **Brighter light carries more energy per hit, so very bright light must free electrons** → 10 times brighter red light still frees none (step 2).
- **If you wait long enough, the electrons soak up enough energy to escape** → below the threshold nothing ever comes out; above it, electrons come out at once (steps 2–3).
- **Brighter light makes faster electrons** → brightness changes how many come out, not how fast (steps 3 and 6).
- **All the photon's energy becomes the electron's kinetic energy** → it first pays the work function, 2.30 eV for potassium (step 5).

## Metrics (HUD)

| key    | label            | meaning                                                             |
| ------ | ---------------- | ------------------------------------------------------------------- |
| f      | Frequency        | frequency of the light, Hz                                          |
| bright | Brightness       | brightness of the lamp, on a 1–5 scale (step 2: 10 times as bright) |
| I      | Current          | current through the ammeter, μA (model: 1 μA per brightness step)   |
| KE     | Fastest electron | kinetic energy of the fastest electrons, eV                         |

Constants: $h = 6.63 \times 10^{-34}$ J s, $e = 1.60 \times 10^{-19}$ C, $c = 3.00 \times 10^8$ m/s; potassium work function $\phi = 2.30$ eV (the value in the NCERT table). Checked values (python): threshold $f_0 = \phi/h = 2.30 \times 1.60 \times 10^{-19} / 6.63 \times 10^{-34} = 5.55 \times 10^{14}$ Hz, $\lambda_0 = 540$ nm. Photon energies $hf$ in eV: $4.5 \times 10^{14}$ Hz (667 nm, red) 1.86; $5.5 \times 10^{14}$ Hz (545 nm) 2.28 (just short); $6.0 \times 10^{14}$ Hz 2.49 → KE 0.19; $7.0 \times 10^{14}$ Hz 2.90 → 0.60; $7.5 \times 10^{14}$ Hz (400 nm, violet) 3.11 → 0.81; $9.0 \times 10^{14}$ Hz 3.73 → 1.43; $1.0 \times 10^{15}$ Hz (300 nm, UV) 4.14 → 1.84 ($2.95 \times 10^{-19}$ J). Slope $h/e = 4.14 \times 10^{-15}$ eV per Hz. Blue 450 nm: $f = 6.67 \times 10^{14}$ Hz, $E = 4.42 \times 10^{-19}$ J = 2.76 eV, KE = 0.46 eV.

## Storyboard

### Step 1 · Light on a metal · problem

**Title:** Why can't bright red light free an electron?

**Scene:** A glass vacuum tube (`polygon` rect outline, x 180–540, y 80–320, "vacuum"). Inside, on the left, a potassium plate (`polygon`, x 205–221, y 120–280, "potassium"); on the right a collector plate ("collector"). Wires run down from both plates to an ammeter (`circle` with "A") at (360, 380), reading "0 μA" under it. A lamp (`counter`, red) at (70, 120) shines three red wavy beams (`plot`, sine waves along each beam, wavelength drawn in proportion to the real one) onto the plate. Nothing leaves the plate. On the right: "bright red → no electrons", "dim violet → electrons, at once", and "Why?" in tone `unknown`.

**Body:**

Shine light on a clean piece of the metal potassium inside a vacuum tube, and electrons can be knocked out of it. They fly to the collector, and the ammeter shows a current. This is the <b>photoelectric effect</b>.

Here is the strange part. Bright red light knocks out <b>no</b> electrons at all. A dim violet lamp knocks them out straight away. <b>Why?</b>

**Callout (concept):** The tube has no air in it, so the electrons can fly across without bumping into air molecules.

**Changes:** `+ vacuum tube with a potassium plate` · `+ bright red lamp` · `+ ammeter: 0 μA`

**Metrics:** f = 4.5 × 10¹⁴ Hz · bright = 3 · I = 0 μA · KE = ?

### Step 2 · Your guess · predict

**Title:** What if the red light is far brighter?

**Scene:** As step 1, but the lamp is bigger and sends eight red beams; a label "10 × brighter" by the lamp; the ammeter reads "? μA". After the answer: the ammeter reads "0 μA" and the plate still sends out nothing.

**Body:**

Light is a wave, and a brighter wave carries more energy. So what happens if you make the red light 10 times brighter?

After the reveal:

<b>Still nothing.</b> However bright you make it, red light frees no electrons from potassium, even if you wait for hours.

This puzzled physicists. In the wave picture, more energy should free electrons, or at least free them after a while. Something about light was missing.

**Changes:** `~ lamp 10 times brighter` · `~ (after you answer) current stays 0 μA`

**Metrics:** f = 4.5 × 10¹⁴ Hz · bright = 10 × brighter · I = ? (after the answer: 0 μA) · KE = ?

**Interaction:** `predict`: "With 10 times brighter red light…" Choices: (a) "electrons come out: brighter light carries more energy" (b) "electrons come out after a while, once they soak up enough energy" (c) "still no electrons come out" ✔ (d) "electrons come out, but slowly". Hint for (a): "That is what the wave picture predicts, but the ammeter still reads 0. Brightness is not what frees an electron." Hint for (b): "Physicists expected a delay too. None comes, even after hours of red light." Hint for (d): "No electrons come out at all, slow or fast. Something other than brightness must decide."

### Step 3 · Colour and brightness · explore

**Title:** Change the colour, change the brightness

**Scene:** The tube as before. Two sliders: frequency $f$ from $4.0$ to $10.0 \times 10^{14}$ Hz (steps of 0.5) and brightness 1–5. The lamp and beams change colour (red, orange, yellow, green, blue, violet, then "ultraviolet (invisible)", drawn violet) and the drawn wavelength shrinks as $f$ rises. Below $5.55 \times 10^{14}$ Hz nothing leaves the plate. Above it, one electron (`counter`, blue) per brightness step leaves the plate with an arrow whose length grows with its speed, and the ammeter reads the current. On the right: the colour and wavelength ("violet light, 400 nm") and a verdict ("no electrons, at any brightness" or "electrons out at once").

**Body:**

Now change the colour, which means changing the light's <b>frequency</b> $f$: how many waves arrive each second. Red light is about $4.5 \times 10^{14}$ Hz, violet about $7.5 \times 10^{14}$ Hz.

Below a sharp cut-off, between 5.5 and $6.0 \times 10^{14}$ Hz, no electrons come out at any brightness. Above it, they come out at once. <b>Brightness sets how many; frequency sets how fast.</b>

**Callout (concept):** Electron energies are tiny, so we measure them in electronvolts. 1 eV is the energy an electron gains crossing 1 V: $1.60 \times 10^{-19}$ J.

**Changes:** `+ frequency and brightness sliders` · `+ electrons, with speed arrows` · `+ colour readout`

**Metrics:** f = 4.5 × 10¹⁴ Hz · bright = 3 · I = 0 μA · KE = none (live: 6.0 × 10¹⁴ Hz → 0.19 eV; 7.5 × 10¹⁴ Hz → 0.81 eV; 10.0 × 10¹⁴ Hz → 1.84 eV; I = brightness in μA above the cut-off)

**Interaction:** `slider`: frequency 4.0–10.0 (× 10¹⁴ Hz, step 0.5, starts at 4.5) and brightness 1–5 (step 1, starts at 3). The lamp, beams, electrons, readout and metrics update live.

### Step 4 · A straight line · derive

**Title:** Plot the fastest electrons

**Scene:** The tube goes. `axes` (x 80–500, y 60–380): frequency 0–10 (× 10¹⁴ Hz) across, fastest electron energy −2.5 to 2 eV up. Five measured `point`s at 6.0, 7.0, 7.5, 9.0 and 10.0 × 10¹⁴ Hz (0.19, 0.60, 0.81, 1.43, 1.84 eV) on a solid `plot` line from the threshold; the line continues dashed back to the energy axis. A point at the threshold labelled "$f_0$" and one at (0, −2.30) labelled "−2.30 eV". On the right a `panel` "What the line tells you": "Crosses zero at", "$f_0 = 5.55 \times 10^{14}$ Hz", "Slope:", "$4.14 \times 10^{-15}$ eV per Hz", "$= 6.63 \times 10^{-34}$ J s", "Meets the energy axis", "at $-2.30$ eV".

**Body:**

To measure the fastest electrons, make the collector negative and turn up its voltage until the current just stops. This <b>stopping potential</b> $V_s$ in volts equals the fastest electron's energy in eV: $KE_{max} = eV_s$.

Plot $KE_{max}$ against frequency and the points lie on a <b>straight line</b>. It crosses zero at the threshold, $f_0 = 5.55 \times 10^{14}$ Hz. Extended back, it meets the energy axis at −2.30 eV.

Its slope is $4.14 \times 10^{-15}$ eV per Hz. Multiply by $1.60 \times 10^{-19}$ J per eV: $6.63 \times 10^{-34}$ J s. Every metal gives the same slope.

**Callout (insight):** Robert Millikan spent years on this experiment, expecting to prove the photon idea wrong. His straight lines proved it right, and measured $h$.

**Changes:** `− tube` · `+ graph of fastest-electron energy against frequency` · `+ what the line tells you`

**Metrics:** f = 1.0 × 10¹⁵ Hz · bright = 3 · I = 3 μA · KE = 1.84 eV

### Step 5 · Packets of light · insight

**Title:** Einstein's idea: photons

**Scene:** Left: the edge of the potassium plate (`polygon`, x 60–90, y 100–360). One photon (a short wavy packet, `plot`, with an arrow) arrives at an electron (`counter`, blue) in the plate, labelled "one photon, $E = hf$". Right: an energy bar (`polygon`, x 470–550, base y 390, 80 units per eV) for the photon's energy, with a dashed line across at 2.30 eV labelled "escape cost $\phi$ = 2.30 eV". A toggle picks the light: **red** ($4.5 \times 10^{14}$ Hz, 1.86 eV): the bar stops below the line (tone `error`), the electron stays in the plate, "not enough to escape"; **violet** ($7.5 \times 10^{14}$ Hz, 3.11 eV): the bar crosses the line; the part above it (tone `result`) is labelled "KE = 0.81 eV" and the electron flies out with a short arrow; **ultraviolet** ($1.0 \times 10^{15}$ Hz, 4.14 eV): "KE = 1.84 eV", longer arrow. At the bottom: "$hf = \phi + KE_{max}$".

**Body:**

In 1905 Einstein suggested that light arrives in tiny packets of energy, later called <b>photons</b>. Each carries $E = hf$, where $h = 6.63 \times 10^{-34}$ J s is Planck's constant.

One photon gives all its energy to one electron. To escape, the electron must spend at least the <b>work function</b> $\phi$: 2.30 eV for potassium. What is left is its kinetic energy: <b>$hf = \phi + KE_{max}$</b>.

That is exactly the straight line: slope $h$, zero at $f_0 = \phi / h$. And there is no waiting: one photon frees one electron at once.

**Callout (tip):** "Max" because some electrons lose extra energy on their way out from deeper in the metal. The fastest ones lose only $\phi$.

**Changes:** `− graph` · `+ one photon and one electron` · `+ energy bar with the escape cost` · `+ red / violet / ultraviolet switch`

**Metrics:** red: f = 4.5 × 10¹⁴ Hz · KE = none; violet: f = 7.5 × 10¹⁴ Hz · KE = 0.81 eV; ultraviolet: f = 1.0 × 10¹⁵ Hz · KE = 1.84 eV (bright = 3; I = 0 μA for red, 3 μA otherwise)

**Interaction:** `toggle`: "Red", "Violet", "Ultraviolet". The photon's colour, the bar, the electron and the metrics update.

### Step 6 · Twice as bright · predict

**Title:** Double the violet light

**Scene:** The tube again, lit by a violet lamp ($7.5 \times 10^{14}$ Hz) at brightness 2: two beams, two electrons with equal arrows, "2 μA", and "brightness × 2 → ?" on the right. After the answer: four beams, four electrons with arrows the same length as before, "4 μA", and "each still 0.81 eV".

**Body:**

The violet lamp frees electrons with up to 0.81 eV. You double its brightness. What happens?

After the reveal:

Twice as bright means <b>twice as many photons</b> each second, each still carrying 3.11 eV. So twice as many electrons come out, and the current doubles, but the fastest still have 0.81 eV.

**Callout (warn):** Brightness is the number of photons, not the energy of each one. To get faster electrons, raise the frequency; brighter light only gives more of them.

**Changes:** `− photon and energy bar` · `+ violet lamp on the tube` · `~ (after you answer) four beams, four electrons, 4 μA`

**Metrics:** f = 7.5 × 10¹⁴ Hz · bright = 2 · I = 2 μA · KE = 0.81 eV (after the answer: bright = 4 · I = 4 μA)

**Interaction:** `predict`: "With the violet lamp twice as bright…" Choices: (a) "the fastest electrons get twice the energy: 1.62 eV" (b) "twice as many electrons, still at most 0.81 eV" ✔ (c) "nothing changes" (d) "the electrons come out sooner". Hint for (a): "Each photon still carries 3.11 eV. Brighter light means more photons, not bigger ones." Hint for (c): "More photons can free more electrons. Watch the ammeter." Hint for (d): "They already come out at once: each one needs just one photon."

### Step 7 · Your turn · technique

**Title:** Blue light on potassium

**Scene:** Two `panel`s. Left, "Worked: ultraviolet, 300 nm": "$f = c/\lambda = 1.00 \times 10^{15}$ Hz", "$E = hf = 6.63 \times 10^{-19}$ J", "$E = 4.14$ eV", "$KE_{max} = 4.14 - 2.30 = 1.84$ eV", "$V_s = 1.84$ V". Right, "Your turn: blue, 450 nm": "$f = c/\lambda = ?$", "$E = hf = ?$", "$KE_{max} = ?$". Under both: the constants "$h = 6.63 \times 10^{-34}$ J s · $c = 3.00 \times 10^{8}$ m/s · $e = 1.60 \times 10^{-19}$ C" and "potassium: $\phi = 2.30$ eV". After the answer the right panel fills in: "$f = 6.67 \times 10^{14}$ Hz", "$E = 4.42 \times 10^{-19}$ J $= 2.76$ eV", "$KE_{max} = 2.76 - 2.30 = 0.46$ eV", "$V_s = 0.46$ V".

**Body:**

On the left is the working for ultraviolet light, 300 nm. Follow the same steps for blue light, 450 nm. What is the energy of the fastest electrons, in eV?

After the reveal:

$f = \frac{3.00 \times 10^8}{450 \times 10^{-9}} = 6.67 \times 10^{14}$ Hz, so $E = hf = 4.42 \times 10^{-19}$ J. Divide by $1.60 \times 10^{-19}$: 2.76 eV.

$KE_{max} = 2.76 - 2.30 = 0.46$ eV, and the stopping potential is 0.46 V.

**Changes:** `− tube` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** f = 6.67 × 10¹⁴ Hz · bright = any · I = — · KE = ? (after the answer: 0.46 eV)

**Interaction:** `input`: "The fastest electrons have … eV." Answer 0.46, tolerance 0.02. Hint for 2.76 or 2.8: "That is the photon's energy. The electron spends 2.30 eV of it escaping." Hint for 5.06: "Subtract the work function, don't add it: the escape costs energy." Any other answer: "Find $f = c/\lambda$, then $E = hf$ in joules, divide by $1.60 \times 10^{-19}$ to get eV, and subtract 2.30 eV."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The tube lit by the violet lamp (brightness 3, three electrons) on the left; a `panel` of rules on the right.

**Body:**

- Light frees electrons from a metal only above a <b>threshold frequency</b> $f_0$, however bright it is.
- Light comes in <b>photons</b>, each with energy $E = hf$; one photon frees at most one electron, at once.
- <b>$KE_{max} = hf - \phi$</b>, where $\phi$ is the metal's work function; $f_0 = \phi / h$.
- Brighter light: more photons, more electrons, more current. Higher frequency: faster electrons.
- Measure $KE_{max}$ with the stopping potential: $KE_{max} = eV_s$.

**Callout (next):** Next: if light comes in packets, how big is each packet, and how many does a lamp send out each second?

**Changes:** `− panels` · `+ recap card`

**Metrics:** f = 7.5 × 10¹⁴ Hz · bright = 3 · I = 3 μA · KE = 0.81 eV

## Recap

- No electrons below the threshold frequency, at any brightness.
- Photon energy $E = hf$, $h = 6.63 \times 10^{-34}$ J s.
- Einstein: $hf = \phi + KE_{max}$.
- Brightness → number of electrons; frequency → their energy.
- $KE_{max} = eV_s$; 1 eV = $1.60 \times 10^{-19}$ J.

## Practice

1. Light of wavelength 500 nm falls on potassium ($\phi = 2.30$ eV). What is the photon energy in eV, and are electrons freed? — **Answer:** 2.49 eV; yes, with up to 0.19 eV — _Why:_ $E = hc/\lambda = 6.63 \times 10^{-34} \times 3.00 \times 10^{8} / 500 \times 10^{-9} = 3.98 \times 10^{-19}$ J $= 2.49$ eV $> 2.30$ eV.
2. Caesium has a work function of 2.14 eV. What is its threshold frequency? — **Answer:** $5.16 \times 10^{14}$ Hz — _Why:_ $f_0 = \phi/h = 2.14 \times 1.60 \times 10^{-19} / 6.63 \times 10^{-34} = 5.16 \times 10^{14}$ Hz (about 581 nm).
3. You triple the brightness of light that already frees electrons. What happens to the stopping potential and to the current? — **Answer:** stopping potential unchanged; current triples — _Why:_ three times as many photons, each with the same energy.
4. For some light on potassium the stopping potential is 1.20 V. What is the frequency of the light? — **Answer:** $8.45 \times 10^{14}$ Hz — _Why:_ $hf = \phi + eV_s = 2.30 + 1.20 = 3.50$ eV; $f = 3.50 \times 1.60 \times 10^{-19} / 6.63 \times 10^{-34} = 8.45 \times 10^{14}$ Hz.
5. Ultraviolet light of 250 nm falls on zinc ($\phi = 4.3$ eV). Find the fastest electron's energy. Would red light of 650 nm free any electrons? — **Answer:** 0.67 eV; no — _Why:_ $E = hc/\lambda = 7.96 \times 10^{-19}$ J $= 4.97$ eV, so $KE_{max} = 4.97 - 4.30 = 0.67$ eV. At 650 nm, $E = 1.91$ eV $< 4.3$ eV.

## Visuals needed

- `photocell` (new, for kit `physics-2d`): a vacuum tube with an emitter plate, a collector and an ammeter in a circuit. Until then: `polygon` rects, `segment` wires, `circle` + `text` for the ammeter.
- `wave` (light beam): a sine wave drawn along a beam, with wavelength in proportion to the real one and colour by wavelength; a short packet (sine times a hump) for one photon. Until then: `plot` on a scene-unit frame.
- `body` (electron): `counter`, blue, with a `segment` arrow whose length grows with the electron's speed.
- `axes`, `plot` and `point` for the energy–frequency graph (solid from the threshold, dashed back to the axis).
- Energy bar: `polygon` rects (escape cost and leftover kinetic energy) with a dashed `segment` at the work function.
- `panel` for the graph findings, the worked example and the rules.

## Next up

`photons`: you met photons as packets with $E = hf$; next you find out how many a lamp sends out each second, and why light acts as both a wave and a stream of particles.
