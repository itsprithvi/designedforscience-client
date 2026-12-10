---
id: led-colours
module: cases
category: tech
uses: [band-theory, colour-and-light]
title: Why LEDs come in exact colours
summary: 'A red LED glows one pure red, never a rainbow. The colour is written into the material itself: its band gap.'
level: advanced
minutes: 6
requires: []
---

# Why LEDs come in exact colours

## Why this matters

LEDs light our homes, screens and traffic signals, each in one exact colour. Band theory says why: an electron falling across a semiconductor's band gap gives out one photon whose energy matches the gap. The same photon arithmetic as in "Why things have colour" turns a colour into a gap, and explains why the blue LED, and so white LED lighting, took decades.

## Metrics (HUD)

| key | label      | meaning                       |
| --- | ---------- | ----------------------------- |
| gap | Band gap   | the semiconductor's band gap  |
| lam | Wavelength | wavelength of the light given |
| col | Colour     | the colour seen               |

## Storyboard

Numbers (checked with python3): $h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^8$ m/s, $hc = 1.989 \times 10^{-25}$ J m; 1 eV $= 1.60 \times 10^{-19}$ J, so $hc = 1243$ eV nm (as in `colour-and-light`). Red 650 nm: $1243 \div 650 = 1.91$ eV ($3.06 \times 10^{-19}$ J). Blue 460 nm: 2.70 eV. Green 525 nm: 2.37 eV. Visible edge 700 nm: 1.78 eV ("about 1.77 eV"). Slider 1.40–3.20 eV: 888 nm (infrared) to 388 nm (ultraviolet). Gallium arsenide 1.42 eV: 875 nm, infrared. Bands drawn as in `band-theory`, 40 scene units per eV. Blue LED: gallium nitride with indium; Nobel Prize in Physics 2014 (Akasaki, Amano, Nakamura).

### Step 1 · Traffic lights · problem

**Title:** Why does a red LED glow only red?

**Scene:** An LED traffic light (`rect` with red, amber and green `counter`s), "LED traffic light". Right: a continuous `spectrum` "a filament bulb: every colour" and an emission `spectrum` "a red LED: one narrow band" with a narrow band at 650 nm. "What sets the colour? ?" (tone `unknown`).

**Body:**

Traffic lights, phone screens and bicycle lamps use <b>LEDs</b>, light-emitting diodes: tiny chips of semiconductor. A red LED gives a narrow band of red light around 650 nm and almost nothing else.

An old filament bulb glows in every colour at once. <b>What fixes an LED to one exact colour?</b>

**Changes:** `+ an LED traffic light` · `+ the light of a bulb and a red LED`

**Metrics:** gap = ? · lam = 650 nm · col = red

### Step 2 · Across the gap · derive

**Title:** One electron falls, one photon comes out

**Scene:** − traffic light and spectra. Band diagram: a full band (dark `rect`, "full band"), an empty band above (pale, "empty band") 1.91 eV higher, two electrons (`counter`s) in the empty band, an empty place (dashed `circle`) in the full band, a red arrow down "1.91 eV", a red photon wave "650 nm". `panel` "Gap from colour": "$E = \tfrac{hc}{\lambda}$", "$hc = 1.989 \times 10^{-25}$ J m", "$\div 1.60 \times 10^{-19}$ → 1243 eV nm", "red: $1243 \div 650 = 1.91$ eV" (highlighted).

**Body:**

An LED is a semiconductor: a full band, then a <b>band gap</b>, then an empty band. The battery pushes electrons into the empty band. Each one falls across the gap into an empty place in the full band and gives out one photon.

So the photon’s energy is about the band gap. From $E = \tfrac{hc}{\lambda}$ with energies in eV, $\lambda$ in nm $= 1243 \div E$. Red at 650 nm means a gap of $1243 \div 650 = $ <b>1.91 eV</b>.

**Callout (warn):** The plastic case does not make the colour. A red LED in a clear case still glows red. The colour comes from the chip’s band gap; a tinted case only makes it easier to see which colour it is when off.

**Changes:** `− traffic light and spectra` · `+ the bands of a red LED` · `+ a falling electron and its photon` · `+ the working`

**Metrics:** gap = 1.91 eV · lam = 650 nm · col = red

### Step 3 · A blue LED · predict

**Title:** A blue LED glows at 460 nm. What is its gap?

**Scene:** − the working. The red LED's bands, "red: 650 nm"; right: an emission `spectrum` "a red LED" with its 650 line; "blue gap: ? eV" (tone `unknown`). After the reveal the empty band rises to 2.70 eV with a blue arrow and photon "460 nm"; the strip shows "red and blue LEDs" (650 and 460); "blue gap: $1243 \div 460 = 2.70$ eV" (blue).

**Body:**

The red LED’s gap is 1.91 eV. A blue LED gives light at about 460 nm, a shorter wavelength.

How does the band gap of the blue LED compare?

**Interaction:** `predict` "The blue LED’s band gap is…"

- "smaller: blue is a calmer colour than red" — hint: "How a colour feels has nothing to do with it. A shorter wavelength means each photon carries more energy."
- "the same: only the plastic case is different" — hint: "A clear-cased blue LED still glows blue. The colour comes from the chip itself."
- "bigger: about 2.70 eV" ✓

**After the reveal:** "<b>Bigger: 2.70 eV.</b> $1243 \div 460 = 2.70$ eV. A shorter wavelength means a more energetic photon, so the electrons must fall across a wider gap."

**Changes:** `− the working` · `+ the red LED’s line` · `~ (after you answer) the gap widens to blue`

**Metrics:** gap = ? · lam = 460 nm · col = blue (after the reveal: gap = 2.70 eV)

### Step 4 · Tune the gap · explore

**Title:** Choose the gap, choose the colour

**Scene:** − the red and blue lines. The bands with the chosen gap (to scale), arrow and photon in its colour. Right: an emission `spectrum` 380–900 nm, "wavelength (nm), 380 to 900", with one line; a bar under 380–700 nm "what eyes can see"; `panel` "$\lambda = 1243 \div 1.90 = 654$ nm", "red" (highlighted).

**Body:**

Drag the slider to change the band gap from 1.40 eV to 3.20 eV. Watch the gap, the line on the spectrum and the colour.

Below about 1.77 eV, beyond 700 nm, the light is <b>infrared</b>, which eyes can’t see: a gallium arsenide LED (1.42 eV, 875 nm) is the light in a TV remote. Chemists set the gap by choosing and mixing the elements in the chip.

**Interaction:** `slider` Band gap (eV), 1.40–3.20, step 0.05, start 1.90. Bands, line, panel and metrics update: $\lambda = 1243 \div E$; colour names violet < 450 ≤ blue < 495 ≤ green < 570 ≤ yellow < 590 ≤ amber < 620 ≤ red ≤ 700 nm; outside 400–700 nm "infrared: not visible" or "ultraviolet: not visible".

**Changes:** `− the red and blue lines` · `+ a gap you choose and its colour`

**Metrics:** gap = live · lam = live · col = live

### Step 5 · Your turn · technique

**Title:** The gap of a green LED

**Scene:** Two `panel`s. Left "Worked: red": "red LED: $\lambda = 650$ nm", "$E = 1243 \div 650$", "$= 1.91$ eV". Right "Your turn: green": "green LED: $\lambda = 525$ nm", "$E = ?$"; after the answer "$E = 1243 \div 525$", "$= 2.37$ eV". Below: an emission `spectrum` with 650 (and after the answer 525).

**Body:**

On the left is the working for the red LED. A green LED gives light at about 525 nm. Follow the same steps: what is its band gap, in eV?

**Interaction:** `input` "Band gap of the green LED: … eV". Answer 2.37, tolerance 0.02. Hint for 1.91: "That is the red LED. Use the green wavelength, 525 nm." Hint for 0.42: "That is $525 \div 1243$, upside down. Divide 1243 by the wavelength." Any other: "Divide 1243 by the wavelength in nm."

**After the answer:** "$1243 \div 525 = 2.37$ eV, between red’s 1.91 eV and blue’s 2.70 eV, just as green sits between red and blue in the rainbow."

**Changes:** `− the slider` · `+ worked example for red` · `+ a blank for green`

**Metrics:** gap = ? · lam = 525 nm · col = green (after the answer: gap = 2.37 eV)

### Step 6 · White light · insight

**Title:** Blue was the hard one, and it makes white

**Scene:** − panels. A blue chip (`rect`, "blue LED chip") sends a blue wave into a yellow coating (`rect`, "yellow coating"); a blue and a yellow wave come out, "= looks white". Bottom: an emission `spectrum` with a blue band and a broad yellow band, "blue from the chip + yellow from the coating". "blue LEDs: Nobel Prize 2014" (muted).

**Body:**

Red and green LEDs were made in the 1960s and 1970s. A bright blue needed a wide gap, and that took decades: it came from <b>gallium nitride</b>, mixed with a little indium. Its inventors won the 2014 Nobel Prize in Physics.

A blue chip also makes <b>white</b> light. A yellow coating absorbs some of the blue and gives out yellow. Blue and yellow together look white: the bulbs in most homes now.

**Callout (insight):** The coating takes in a high-energy blue photon and gives out a lower-energy yellow one. Light can lose energy this way, but never gain it.

**Changes:** `− the worked examples` · `+ a blue chip with a yellow coating` · `+ the mixed light`

**Metrics:** gap = about 2.7 eV · lam = 460 nm + yellow · col = white

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** An emission `spectrum` "red, green and blue LEDs" (650, 525, 460) with "1.91 eV", "2.37 eV", "2.70 eV" in their colours and "band gaps". `panel` "Rules": "Electrons fall across the band gap", "One photon per fall: $E \approx$ gap", "$\lambda$ (nm) $= 1243 \div E$ (eV)", "Red 650 nm: 1.91 eV; blue 460 nm: 2.70 eV", "Blue + yellow coating = white LED".

**Body:**

- In an LED, electrons fall across the band gap; each fall gives out one photon.
- The photon energy is about the gap, so the gap sets the colour: $\lambda$ (nm) $= 1243 \div E$ (eV).
- Red 650 nm: 1.91 eV. Green 525 nm: 2.37 eV. Blue 460 nm: 2.70 eV.
- A blue chip with a yellow coating gives white light.
- Chemistry used: band theory; colour and light.

**Callout (insight):** Solar cells run the same idea backwards: a photon lifts an electron across the gap, and the electron flows as a current.

**Changes:** `− the white LED` · `+ the three gaps` · `+ the rules`

**Metrics:** gap = 1.91, 2.37, 2.70 eV · lam = 650, 525, 460 nm · col = red, green, blue

## Visuals needed

- Bands: `rect`s as in `band-theory` (40 units per eV), electrons `counter`s, empty places dashed `circle`s; photons: open `polygon` waves; colours: the kit's `spectrum` (emission, with `min`/`max` 380–900 for the slider).
