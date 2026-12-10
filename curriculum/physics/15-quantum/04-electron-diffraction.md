---
id: electron-diffraction
module: 15-quantum
title: Electrons diffract too
summary: Fire a beam of electrons through a film of pencil graphite and the screen glows with rings, not a dot. Use the rings to test de Broglie's wild idea, and see why electron microscopes can show single atoms.
level: advanced
minutes: 10
requires: [matter-waves, diffraction]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Electrons diffract too

## Why this matters

De Broglie said every electron has a wavelength, $\lambda = h/p$. A bold idea needs a test: if electrons are waves, they must diffract and interfere like light. In a school electron diffraction tube, a beam of electrons hits a film of graphite a few atoms thick. What lands on the screen settles the question, and the answer is why electron microscopes can see single rows of atoms.

## Goals

1. Describe the pattern electrons make after a thin crystal film: a bright spot and rings (ticks at step 2)
2. Explain the rings with electron waves turned by rows of atoms: $\varphi \approx \lambda/d$, $r \approx L\lambda/d$ (ticks at step 3)
3. Explain why the rings shrink as the voltage rises (ticks at step 4)
4. Check de Broglie's rule against the Davisson–Germer measurement (ticks at step 5)
5. Explain why electron microscopes see far finer detail than light microscopes (ticks at step 7)

## Misconceptions this lesson fixes

- **Electrons are tiny balls, so they make one spot or a blur** → they make sharp rings at fixed angles, which only a wave can make (step 2).
- **Faster electrons spread out more** → more voltage gives a shorter wave and smaller rings (step 4).
- **The rings are electrons splitting into pieces** → each electron lands as one dot; the pattern builds up dot by dot (step 6).
- **Microscopes can magnify anything if the lenses are good enough** → detail smaller than about the wavelength blurs, so short electron waves see more (step 7).

## Metrics (HUD)

| key | label      | meaning                                                        |
| --- | ---------- | -------------------------------------------------------------- |
| V   | Voltage    | voltage that speeds the electrons up, kV                       |
| lam | Wavelength | the electrons' de Broglie wavelength, pm (1 pm $= 10^{-12}$ m) |
| r1  | Inner ring | radius of the inner ring on the screen, mm                     |
| r2  | Outer ring | radius of the outer ring on the screen, mm                     |

Constants (as in the earlier lessons): $h = 6.63 \times 10^{-34}$ J s, $e = 1.60 \times 10^{-19}$ C, electron mass $m = 9.11 \times 10^{-31}$ kg. Tube: film to screen $L = 0.135$ m; graphite row spacings $d_1 = 0.213$ nm, $d_2 = 0.123$ nm. Checked (python), $\lambda = h/\sqrt{2meV}$ and $r \approx L\lambda/d$ (small angles; the exact $L\tan 2\theta$ with $2d\sin\theta = \lambda$ is under 1% bigger): 2.0 kV 27.5 pm, 17.4 mm, 30.1 mm; 2.5 kV 24.6 pm, 15.6 mm, 26.9 mm; 3.0 kV 22.4 pm, 14.2 mm, 24.6 mm; 3.5 kV 20.8 pm, 13.2 mm, 22.8 mm; 4.0 kV 19.4 pm ($1.94 \times 10^{-11}$ m), 12.3 mm, 21.3 mm; 4.5 kV 18.3 pm, 11.6 mm, 20.1 mm; 5.0 kV 17.4 pm, 11.0 mm, 19.1 mm. At 4.0 kV the inner ring's angle is $\lambda/d = 0.091$ rad $= 5.2°$; electron speed $3.7 \times 10^7$ m/s. 2 kV → 4 kV: rings shrink by $\sqrt2 = 1.41$ (17.4 → 12.3 mm). Davisson–Germer: 54 V, $\lambda = 0.167$ nm; nickel surface rows $d = 0.215$ nm, $d\sin 50° = 0.165$ nm, 1.4% apart. Electron microscope, 100 kV: $\lambda = 3.9$ pm without relativity, 3.7 pm with it; shown as about 0.004 nm; $500 / 0.0037 = 135\,000$, so "over 100 000 times shorter". Drawing: side view and front view of the screen both at 3.5 units per mm, so the side view's angles are drawn about 2.4 times too big ("not to scale").

## Storyboard

### Step 1 · An electron beam · problem

**Title:** What will electrons do?

**Scene:** Side view of the tube. An electron gun (`rect`, x 40–120, y 200–230) labelled "electron gun" under it and "4.0 kV" above it. A blue beam (`segment`) to a graphite film (thin `rect`, x 300–306, y 170–260) labelled "graphite film" above. A screen seen side on (`segment`, x 500, y 90–340) labelled "screen". Right: the screen from the front (`circle`, centre 665, 215, radius 112), labelled "screen, from the front", with "?" in tone `unknown` in it.

**Body:**

In the last lesson, de Broglie gave every electron a wavelength. At 4.0 kV (4000 V), an electron's wave is only about 0.02 nm long, smaller than an atom.

In a school <b>electron diffraction tube</b>, electrons sped up through 4.0 kV hit a film of graphite (the stuff in pencil lead) only a few atoms thick. Its atoms sit in neat rows, a fraction of a nanometre apart. <b>What pattern will the electrons make on the glowing screen?</b>

**Callout (concept):** The screen glows wherever an electron hits it, like an old TV screen. The tube is a glass bulb with the air pumped out, so nothing else gets in the way.

**Changes:** `+ electron gun at 4.0 kV` · `+ graphite film` · `+ screen, side on and from the front` · `+ the question`

**Metrics:** V = 4.0 kV · lam = ? · r1 = ? · r2 = ?

### Step 2 · Spot, blur or rings? · predict

**Title:** What lands on the screen?

**Scene:** As step 1. After the answer: the "?" goes; the beam carries on to the screen, a bright spot (`counter`, blue) at the centre of the front view and two rings (`circle`s, blue, radius 43 and 75); in the side view, faint lines (`segment`s) from the film to the screen at the rings' heights, and "not to scale".

**Body:**

The film is solid matter: atoms packed in rows. The electrons go through it. What do you see on the screen?

After the reveal:

<b>A bright spot with sharp rings around it</b>. Electrons that go straight through make the spot. The rest are turned through a few fixed angles, never in between. That is exactly what light waves do at a grating.

**Callout (warn):** If electrons were tiny balls bouncing off atoms at random, you would see a blur that fades out from the middle. Sharp rings at fixed angles need a wavelength.

**Changes:** `~ (after you answer) − the question` · `+ central spot and two rings` · `+ beams turned towards the rings`

**Metrics:** V = 4.0 kV · lam = ? · r1 = ? · r2 = ?

**Interaction:** `predict`: "On the screen you see…" Choices: (a) "one small spot: the electrons fly straight through" (b) "a fuzzy blur, brightest in the middle" (c) "a bright spot with sharp rings around it" ✔ (d) "nothing: electrons can't get through solid matter". Hint for (a): "Some do go straight through, but the film's rows of atoms are about as far apart as the electron's wavelength. What does a grating do to a wave?" Hint for (b): "That is what balls bouncing at random would give. A wave turned by evenly spaced rows only goes off at certain angles." Hint for (d): "The film is only a few atoms thick, and the electrons are fast: most get through."

### Step 3 · Why rings? · derive

**Title:** Rows of atoms act like a grating

**Scene:** The tube goes. Left: four rows of atoms (`counter`s, muted, x 70–230, y 210, 255, 300, 345), "$d$" with a double arrow between the top two rows. An electron wave (`segment`, blue, arrow) comes in at a low angle (drawn at 18°, exaggerated) and meets the end of the top row at (240, 205); a turned beam (`segment`, blue, arrow) leaves at the same angle above; a dashed line carries on straight. The angle between them is marked "φ". Under the rows: "rows of atoms, $d$ apart". Right: a `panel` "Rings at 4.0 kV": "$\lambda = \dfrac{h}{\sqrt{2meV}} = 1.94 \times 10^{-11}$ m", "turn: $\varphi \approx \lambda/d$ (small angles)", "ring: $r \approx L\varphi = \dfrac{L\lambda}{d}$", "$d = 0.213$ nm: $r = 12.3$ mm", "$d = 0.123$ nm: $r = 21.3$ mm". Under it: "film to screen: $L$ = 13.5 cm".

**Body:**

Graphite is made of tiny crystals. In each one, rows of atoms a distance $d$ apart reflect a little of the electron wave. Only at one angle do all the reflections arrive in step and add up: as with Young's slits, the wave is turned by <b>$\varphi \approx \lambda/d$</b>.

The tiny crystals point every way, so the turned beams leave in a cone around the straight beam, and a cone meets the screen in a <b>ring</b>. Graphite has two main row spacings, 0.213 nm and 0.123 nm, so there are two rings: <b>$r \approx L\lambda/d$</b>.

**Callout (concept):** The exact rule for rows of atoms is Bragg's law, $2d\sin(\varphi/2) = \lambda$. For small angles $\sin x \approx x$, which gives $\varphi \approx \lambda/d$. Here $\varphi$ is only 5°.

**Changes:** `− the tube` · `+ rows of atoms turning the wave` · `+ working for the rings`

**Metrics:** V = 4.0 kV · lam = 19.4 pm · r1 = 12.3 mm · r2 = 21.3 mm

### Step 4 · Turn up the voltage · explore

**Title:** Change the voltage, watch the rings

**Scene:** The tube of step 2 after the reveal, with the gun's label showing the voltage. The rings (front view) and the turned beams (side view) follow $r = L\lambda/d$, drawn at 3.5 units per mm.

**Body:**

Drag the slider to change the voltage. Faster electrons have more momentum, so a shorter wave, and are turned through smaller angles: <b>the rings shrink</b>.

This is the test. De Broglie's rule predicts each ring's size at every voltage, and the measured rings match it.

**Callout (insight):** Double the voltage from 2.0 to 4.0 kV and $\lambda = h/\sqrt{2meV}$ shrinks by $\sqrt2$. The inner ring goes from 17.4 mm to 12.3 mm: also $\sqrt2$ smaller.

**Changes:** `− rows of atoms and panel` · `+ the tube with its rings` · `+ voltage slider`

**Metrics:** V = 4.0 kV · lam = 19.4 pm · r1 = 12.3 mm · r2 = 21.3 mm (live: 2.0 kV → 27.5 pm, 17.4 mm, 30.1 mm; 5.0 kV → 17.4 pm, 11.0 mm, 19.1 mm)

**Interaction:** `slider`: voltage 2.0–5.0 kV, step 0.5, starts at 4.0. The rings, the side-view beams, the gun's label and the metrics update.

### Step 5 · The first test · prove

**Title:** Davisson and Germer, 1927

**Scene:** The tube goes. A nickel crystal (`rect`, x 160–460, y 300–340) with a row of surface atoms (`counter`s, 30 apart, y 300), labelled "nickel crystal" under it. A blue beam comes straight down to it from the top, labelled "54 V electrons". Scattered beams (`segment`s) fan out upwards; the one at 50° from the incoming beam is longest (tone `result`, arrow), ending at a "detector" (`counter`, accent). An angle mark "50°" between the incoming beam and it. Right (x 480–775): a `panel` "Check": "de Broglie, 54 V:", "$\lambda = \dfrac{h}{\sqrt{2meV}} = 0.167$ nm", "nickel rows: $d = 0.215$ nm", "strong beam: $d\sin 50° = 0.165$ nm", "agree within 2%".

**Body:**

In 1927 Clinton Davisson and Lester Germer, in New York, fired 54 V electrons straight at a nickel crystal and moved a detector around it. Electrons bounced off weakly at most angles, but <b>strongly at 50°</b>.

The rows of nickel atoms on the surface, 0.215 nm apart, act like a grating: a strong beam where $d\sin\varphi = \lambda$. That gives $\lambda = 0.215 \times \sin 50° = 0.165$ nm. De Broglie's rule predicts <b>0.167 nm</b>.

**Callout (insight):** The same year, George Thomson fired electrons through thin metal foil and saw rings. His father, J. J. Thomson, had won a Nobel Prize for showing the electron is a particle; the son won one for showing it is a wave.

**Changes:** `− the tube` · `+ electrons bouncing off nickel` · `+ the check`

**Metrics:** V = 0.054 kV · lam = 167 pm · r1 = — · r2 = —

### Step 6 · One at a time · explore

**Title:** One electron at a time

**Scene:** Left: an electron gun (`rect`, x 30–90, y 205–235) labelled "electrons", a barrier with two slits (`rect`s, x 170–180), and a screen seen side on (`segment`, x 300). Right: the screen from the front (`rect`, x 380–770, y 70–330), with one small dot (`plot`, blue) for each electron that has landed, following a two-slit pattern (bright bands 40 units apart, fading to the sides). Caption under it: "10 electrons: dots land at random" · "200 electrons: bands start to show" · "3000 electrons: bright and dark bands".

**Body:**

In 1989 Akira Tonomura's team at Hitachi in Japan sent electrons one at a time through an electron version of two slits. Each electron lands as <b>one dot</b>. It never splits.

Let thousands land, and the dots build up <b>interference fringes</b>, exactly like photons in the photons lesson. Each electron travels as a wave through both slits, and lands as a particle in one place.

**Callout (insight):** No one can say where the next electron will land. The wave sets the chance: many land where the wave is strong, none where the waves from the two slits cancel.

**Changes:** `− nickel crystal and panel` · `+ two slits and a screen` · `+ electrons landing one at a time` · `+ switch: 10, 200 or 3000 electrons`

**Metrics:** V = — · lam = — · r1 = — · r2 = —

**Interaction:** `toggle`: "10 electrons", "200 electrons", "3000 electrons" (starts at 10). The dots on the screen and the caption update.

### Step 7 · Electron microscopes · insight

**Title:** Seeing atoms with electron waves

**Scene:** The slits go. A `table`: "" · "wavelength" · "finest detail"; "light microscope" · "500 nm" · "about 200 nm"; "electron microscope" · "0.004 nm" · "about 0.1 nm". Under it: "electron waves at 100 kV: over 100 000 times shorter than light". Bottom left: a large faint blob (`counter`, muted) labelled "light: a virus is a fuzzy blob". Bottom right: a neat grid of atoms (`counter`s, 5 × 3) labelled "electrons: rows of atoms show".

**Body:**

In the diffraction lesson you saw that no lens can show detail much smaller than the wavelength it uses. Visible light, about 500 nm, cannot show anything smaller than about 200 nm. A virus is a blur.

Electrons sped up through 100 kV have waves of about 0.004 nm. An <b>electron microscope</b> uses magnets as lenses to focus them, and the best ones show <b>single rows of atoms</b>. Matter waves are not a curiosity: they are a tool.

**Callout (tip):** Its magnetic lenses are far from perfect, so an electron microscope's finest detail, about 0.1 nm, is much bigger than its wavelength. It still beats light by over a thousand times.

**Changes:** `− slits and screen` · `+ light microscope and electron microscope compared`

**Metrics:** V = 100 kV · lam = about 4 pm · r1 = — · r2 = —

### Step 8 · Your turn · technique

**Title:** The rings at 3.0 kV

**Scene:** Two `panel`s. Left, "Worked: 4.0 kV": "$\lambda = 1.94 \times 10^{-11}$ m", "$r = \dfrac{L\lambda}{d} = \dfrac{0.135 \times 1.94 \times 10^{-11}}{0.213 \times 10^{-9}}$", "$= 12.3$ mm". Right, "Your turn: 3.0 kV": "$\lambda = ?$", "$r = ?$". Under both: "$L = 0.135$ m, $d = 0.213$ nm" and "$h = 6.63 \times 10^{-34}$ J s, $m = 9.11 \times 10^{-31}$ kg, $e = 1.60 \times 10^{-19}$ C". After the answer the right panel fills in: "$\lambda = 2.24 \times 10^{-11}$ m", "$r = \dfrac{0.135 \times 2.24 \times 10^{-11}}{0.213 \times 10^{-9}}$", "$= 14.2$ mm".

**Body:**

The voltage is turned down to 3.0 kV. Follow the worked example: what is the radius of the inner ring ($d = 0.213$ nm), in mm?

After the reveal:

$\lambda = \dfrac{h}{\sqrt{2meV}} = \dfrac{6.63 \times 10^{-34}}{\sqrt{2 \times 9.11 \times 10^{-31} \times 1.60 \times 10^{-19} \times 3000}} = 2.24 \times 10^{-11}$ m.

$r = \dfrac{0.135 \times 2.24 \times 10^{-11}}{0.213 \times 10^{-9}} = 0.0142$ m $= 14.2$ mm: bigger than at 4.0 kV, because slower electrons have longer waves.

**Changes:** `− microscope comparison` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** V = 3.0 kV · lam = ? (after the answer: 22.4 pm) · r1 = ? (after the answer: 14.2 mm) · r2 = ? (after the answer: 24.6 mm)

**Interaction:** `input`: "The inner ring's radius is … mm." Answer 14.2, tolerance 0.3. Hint for 12.3: "That is for 4.0 kV. Find the wavelength at 3000 V first." Hint for 24.6: "That is the outer ring. Use $d = 0.213$ nm for the inner one." Hint for 0.0142: "That is in metres. Give the answer in mm." Any other answer: "Find $\lambda = h/\sqrt{2meV}$ with $V = 3000$, then $r = L\lambda/d$ with everything in metres, then change to mm."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The screen from the front at 4.0 kV (`circle`, centre 190, 225) with its spot and two rings, labelled "4.0 kV"; a `panel` of rules on the right.

**Body:**

- Electrons through a thin crystal make a spot and <b>sharp rings</b>: they diffract, so they are waves.
- Rows of atoms $d$ apart turn the wave by $\varphi \approx \lambda/d$; on a screen $L$ away, $r \approx L\lambda/d$.
- More voltage, shorter wave, smaller rings, exactly as $\lambda = h/\sqrt{2meV}$ predicts.
- Davisson and Germer measured 0.165 nm where de Broglie predicted 0.167 nm.
- Electrons arrive one dot at a time and build up interference: wave and particle, like light.
- Short electron waves let electron microscopes see rows of atoms.

**Callout (next):** Next: Bohr's atom. De Broglie's waves explain why an electron in an atom can only have certain orbits.

**Changes:** `− panels` · `+ recap card`

**Metrics:** V = 4.0 kV · lam = 19.4 pm · r1 = 12.3 mm · r2 = 21.3 mm

## Recap

- Electron diffraction: thin crystal film → central spot and rings.
- Ring angle $\varphi \approx \lambda/d$ (exactly, Bragg: $2d\sin(\varphi/2) = \lambda$); radius $r \approx L\lambda/d$.
- $\lambda = h/\sqrt{2meV}$: higher voltage, smaller rings.
- Davisson–Germer (1927): 54 V electrons on nickel, peak at 50°, $\lambda = 0.165$ nm measured, 0.167 nm predicted.
- Electron microscopes use short electron waves to see detail far below the limit of light.

## Practice

1. Electrons are sped up through 2.0 kV. What is their wavelength, in pm? — **Answer:** 27.5 pm — _Why:_ $\lambda = 6.63 \times 10^{-34} / \sqrt{2 \times 9.11 \times 10^{-31} \times 1.60 \times 10^{-19} \times 2000} = 2.75 \times 10^{-11}$ m.
2. In a diffraction tube the inner ring has a radius of 15.6 mm at 2.5 kV. The voltage is doubled to 5.0 kV. What is the new radius? — **Answer:** 11.0 mm — _Why:_ doubling $V$ divides $\lambda$, and so $r$, by $\sqrt2$: $15.6 / 1.414 = 11.0$ mm.
3. Slow neutrons ($1.67 \times 10^{-27}$ kg) from a reactor move at 2200 m/s. Find their wavelength. Could a crystal diffract them? — **Answer:** 0.18 nm; yes — _Why:_ $\lambda = h/mv = 6.63 \times 10^{-34} / (1.67 \times 10^{-27} \times 2200) = 1.80 \times 10^{-10}$ m, about the spacing of atoms in a crystal.
4. Through what voltage must electrons be sped up to have a wavelength of 0.0100 nm? — **Answer:** about 15 kV — _Why:_ $V = h^2 / (2me\lambda^2) = (6.63 \times 10^{-34})^2 / (2 \times 9.11 \times 10^{-31} \times 1.60 \times 10^{-19} \times (1.00 \times 10^{-11})^2) = 1.51 \times 10^4$ V.
5. At 2.5 kV a student measures the inner ring's radius as 15.6 mm on a screen 0.135 m from the film. What spacing $d$ between rows of atoms does this give? — **Answer:** 0.213 nm — _Why:_ $\lambda = 2.46 \times 10^{-11}$ m; $d = L\lambda/r = 0.135 \times 2.46 \times 10^{-11} / 0.0156 = 2.13 \times 10^{-10}$ m.

## Visuals needed

- `electronTube` (new, for kit `physics-2d`): gun, film, screen side on, and the screen from the front with a spot and rings whose radii follow $L\lambda/d$. Until then: `rect`s, `segment`s, `circle`s and a `counter`.
- Crystal rows (Bragg picture): `counter` atoms in rows, `segment` beams, an `angle` mark.
- Davisson–Germer: `rect` crystal, `counter` atoms, a fan of `segment`s, an `angle` mark for 50°.
- `doubleSlit`: as in `photons`, with electron dots (one `plot` of tiny squares, seeded random).
- `table` for the microscope comparison; `counter`s for the blob and the grid of atoms.
- `panel` for the working, the check, the worked example and the rules.

## Next up

`bohr-model`: an electron wave wrapped round an atom must fit a whole number of wavelengths, which is why only certain orbits, and certain colours of light, are allowed.
