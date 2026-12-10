---
id: line-spectra
module: 08-atomic-structure
title: 'Fingerprints of light: line spectra'
summary: Every firework colour comes from one element, and every element glows in its own set of sharp lines. Those lines are the first clue to how electrons sit inside atoms.
level: intermediate
minutes: 9
requires: [electron-shells]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Fingerprints of light: line spectra

## Why this matters

Diwali fireworks burst red, yellow and green, and old street lamps glow orange-yellow. Each colour comes from one element. Spread that light out with a prism and each element shows its own pattern of sharp lines, the same everywhere in the universe. Those lines tell chemists which elements are in a star, and they are the first clue that electrons in an atom can only have certain energies.

## Goals

1. See that each element gives out its own line spectrum, like a fingerprint (ticks at step 2)
2. Link the wavelength and frequency of light with $c = f\lambda$ (ticks at step 3)
3. Find the energy of a photon with $E = hf = \tfrac{hc}{\lambda}$ (ticks at step 7)
4. Explain why sharp lines mean that electrons in an atom have only certain energies (ticks at step 5)

## Misconceptions this lesson fixes

- **Red light is the "hottest", strongest light** → a violet photon (410 nm) carries 1.6 times the energy of a red one (656 nm) (step 4).
- **All hot or glowing things give a rainbow** → a glowing gas gives only a few sharp lines; only a hot solid like a bulb filament gives every colour (steps 1 and 2).
- **The colour of a flame test comes from the flame or from the whole compound melting** → it comes from the metal's atoms giving out photons of exact energies, and the same lines appear from any compound of that metal (step 2).
- **An electron in an atom can have any amount of energy** → then every atom would glow in a rainbow; sharp lines mean only certain energy gaps exist (step 5).

## Metrics (HUD)

| key | label         | meaning                                         |
| --- | ------------- | ----------------------------------------------- |
| el  | Element       | the element giving out (or taking in) the light |
| lam | Wavelength    | wavelength $\lambda$ of the light, nm           |
| f   | Frequency     | frequency $f$ of the light, Hz                  |
| E   | Photon energy | energy of one photon, J                         |

Constants: $c = 3.00 \times 10^8$ m/s, $h = 6.63 \times 10^{-34}$ J s, $N_A = 6.02 \times 10^{23}$ /mol; $hc = 1.989 \times 10^{-25}$ J m. 1 nm $= 10^{-9}$ m. Checked (python): 589 nm: $f = 5.093 \times 10^{14}$ Hz, $E = 3.377 \times 10^{-19}$ J, $\times N_A = 203$ kJ/mol. 656 nm: $f = 4.573 \times 10^{14}$ Hz, $E = 3.032 \times 10^{-19}$ J. 486 nm: $E = 4.093 \times 10^{-19}$ J. 434 nm: $f = 6.912 \times 10^{14}$ Hz, $E = 4.583 \times 10^{-19}$ J. 410 nm: $E = 4.851 \times 10^{-19}$ J; $4.851 / 3.032 = 1.60$. 400 nm: $f = 7.50 \times 10^{14}$ Hz; 700 nm: $f = 4.29 \times 10^{14}$ Hz. 671 nm: $f = 4.471 \times 10^{14}$ Hz, $E = 2.964 \times 10^{-19}$ J, $\times N_A = 178$ kJ/mol. 500 nm: $E = 3.98 \times 10^{-19}$ J. Lines used (nm, rounded): hydrogen 656, 486, 434, 410; helium 668, 588, 502, 492, 471, 447; lithium 671, 610, 460; sodium 589 (a pair, 589.0 and 589.6). Sunlight's dark lines: 656 (H), 589 (Na), 518 (Mg), 486, 434, 410 (H). Helium's yellow line 587.6 nm, seen in the Sun from Guntur, India, on 18 August 1868; helium found on Earth in 1895.

## Storyboard

### Step 1 · Firework colours · problem

**Title:** Why does each firework glow its own colour?

**Scene:** Left: three Bunsen burners (`burner` bunsen, flame off, at x 80, 190, 300, base y 330) each with a coloured flame (`polygon`, from y 240 up to y 140): red (tone `error`), yellow (tone `given`) and green (tone `result`), labelled "lithium", "sodium", "copper" under the burners. Right: two `spectrum` strips (x 420–760): "a filament bulb" (continuous rainbow, y 90–140) and "a sodium street lamp" (emission, one line at 589 nm, y 210–260, scale every 100 nm). At the bottom right: "Why one colour for each element?" in tone `unknown`.

**Body:**

Diwali fireworks burst red, yellow and green. Each colour comes from a different metal compound packed inside. Hold a little of each compound in a flame and it glows the same colour: lithium red, sodium yellow, copper green.

Pass a street lamp's light through a prism and you don't get a rainbow. A sodium lamp gives <b>one sharp yellow line</b> at 589 nm. Why does each element glow in its own colours, and nothing in between?

**Callout (tip):** A flame test is safe in a school lab: goggles on, a tiny amount of solid on a clean wire, held in a Bunsen flame by a teacher. 1 nm (nanometre) is $10^{-9}$ m.

**Changes:** `+ three coloured flames` · `+ rainbow from a bulb` · `+ the sodium lamp's single line`

**Metrics:** el = ? · lam = ? · f = ? · E = ?

### Step 2 · Fingerprints · explore

**Title:** Every element has its own set of lines

**Scene:** The flames and the lamp go. Top: a continuous `spectrum` (x 120–680, y 60–100) labelled "a filament bulb: every colour". Middle: an emission `spectrum` (x 120–680, y 200–270, scale every 50 nm) with the chosen element's lines and their wavelengths above them, labelled "hydrogen glowing" (or helium, lithium, sodium). Bottom: "the same lines, from any sample, anywhere in the universe" (y 375). A toggle picks the element.

**Body:**

Put a thin gas in a glass tube and pass electricity through it, or heat a metal compound in a flame. The light, spread out by a prism, is a <b>line spectrum</b>: a few sharp bright lines on black. Switch between the elements.

Each element always gives the same lines, and no two elements share the whole set. The pattern is a <b>fingerprint</b>: astronomers use it to tell which elements are in a star.

**Callout (concept):** A spectrum is light spread out by wavelength. A bright-line pattern from a glowing gas is an <b>emission spectrum</b>.

**Changes:** `− flames and lamp` · `+ rainbow for comparison` · `+ emission spectrum of one element` · `+ toggle: hydrogen, helium, lithium, sodium`

**Metrics:** el = hydrogen · lam = 656, 486, 434, 410 nm · f = ? · E = ? (live: helium 668, 588, 502, 492, 471, 447 nm; lithium 671, 610, 460 nm; sodium 589 nm)

**Interaction:** `toggle`: "hydrogen", "helium", "lithium", "sodium" (starts at hydrogen). The lines, their labels, the strip's name and the metrics update.

### Step 3 · Light is a wave · explore

**Title:** Wavelength and frequency

**Scene:** The spectra go. Top: a wave (`plot`, x 60–740, around y 110, height 40 above and below) in the colour of the chosen light, drawn with 1 nm = 0.25 scene units. A double arrow (`segment`, y 170) under the first wave, from crest to crest, "$\lambda$ = 589 nm". Bottom left: a `panel` (x 40–500, y 222) "Speed = frequency × wavelength": "$c = f\lambda$", "$f = \tfrac{c}{\lambda} = \tfrac{3.00 \times 10^{8}}{589 \times 10^{-9}}$", "$f = 5.09 \times 10^{14}$ Hz". Bottom right: a colour swatch (`spectrum`, 1 nm wide, x 570–740, y 250–330) labelled "yellow". A slider sets the wavelength.

**Body:**

Light is a wave. Its <b>wavelength</b> $\lambda$ is the distance from one crest to the next. Its <b>frequency</b> $f$ is how many waves pass a point each second, in hertz (Hz).

All light travels at the same speed, $c = 3.00 \times 10^8$ m/s. Each second, $f$ waves of length $\lambda$ go by, so <b>$c = f\lambda$</b>. Drag the slider: a shorter wave means a higher frequency. Red light is about 700 nm; violet is about 400 nm.

**Callout (tip):** Change nm to metres before you divide: 589 nm $= 589 \times 10^{-9}$ m.

**Changes:** `− spectra` · `+ light wave with its wavelength` · `+ working: $f = c/\lambda$` · `+ slider: wavelength`

**Metrics:** el = sodium · lam = 589 nm · f = 5.09 × 10¹⁴ Hz · E = ? (live: el = sodium only at 589 nm, otherwise —; 400 nm gives 7.50 × 10¹⁴ Hz, 700 nm gives 4.29 × 10¹⁴ Hz)

**Interaction:** `slider`: wavelength 400 to 700 nm, step 1, starts at 589. The wave, its colour, the arrow label, the working and the metrics update.

### Step 4 · Red or violet? · predict

**Title:** Which photon carries more energy?

**Scene:** The wave and panel go. Two short wave packets (`plot`): a red one on the left (centre x 200, y 120, drawn at 0.2 scene units per nm), "hydrogen red, 656 nm" (y 205), and a violet one on the right (centre x 600), "hydrogen violet, 410 nm". Each packet has "E = ?" under its label (y 240). Under them: "$E = hf = \tfrac{hc}{\lambda}$" (y 300) and "$h = 6.63 \times 10^{-34}$ J s" (y 350). After the answer: "$E = 3.03 \times 10^{-19}$ J" under red and "$E = 4.85 \times 10^{-19}$ J" (tone `unknown`) under violet, and "violet: 1.6 times the energy" at the bottom (y 395).

**Body:**

Light is also a stream of tiny packets of energy called <b>photons</b>. One photon's energy depends only on its frequency: $E = hf$, where $h = 6.63 \times 10^{-34}$ J s is Planck's constant. Since $f = \tfrac{c}{\lambda}$, $E = \tfrac{hc}{\lambda}$.

Hydrogen gives a red line at 656 nm and a violet line at 410 nm. Which photon carries more energy?

After the reveal:

<b>The violet one.</b> A shorter wavelength means a higher frequency, so more energy: $E = \tfrac{1.989 \times 10^{-25}}{410 \times 10^{-9}} = 4.85 \times 10^{-19}$ J, against $3.03 \times 10^{-19}$ J for red, 1.6 times as much.

**Callout (warn):** "Red-hot" is the coolest glow, not the hottest. Red photons carry the <b>least</b> energy of all visible light; violet photons carry the most.

**Changes:** `− wave, panel and swatch` · `+ red and violet photons` · `+ $E = hf = hc/\lambda$` · `~ (after you answer) each photon's energy`

**Metrics:** el = hydrogen · lam = 656 and 410 nm · f = ? · E = ? (after the answer: 3.03 and 4.85 × 10⁻¹⁹ J)

**Interaction:** `predict`: "Which photon carries more energy?" Choices: (a) "the red one: red means hot and strong" (b) "the violet one" ✔ (c) "both the same: all light travels at the same speed" (d) "the red one: its wave is longer, so it is bigger". Hint for (a): "Red-hot metal is cooler than white-hot metal. Use $E = hc/\lambda$: a bigger $\lambda$ gives a smaller $E$." Hint for (c): "They share a speed, but not a frequency. Energy depends on frequency, $E = hf$." Hint for (d): "$\lambda$ is on the bottom of $E = hc/\lambda$, so a longer wave carries less energy."

### Step 5 · Lines mean levels · derive

**Title:** Sharp lines mean fixed energies

**Scene:** The photons go. Left: hydrogen's energy levels as horizontal lines (`segment`s, x 100–320, drawn to scale with $y = 70 + 1300/n^2$: levels 2 to 6 at y 395, 214, 151, 122, 106), labelled "level 2", "level 3", "level 4" and "5, 6" on the left; four downward arrows (x 150, 195, 240, 285) from levels 3, 4, 5 and 6 to level 2, coloured red, teal, blue and violet, with "drawn to scale" under them. Top-left: "hydrogen's energy levels" (y 45). Right: a `panel` (x 360–780, y 40) "One line = one jump": "656 nm: $E = 3.03 \times 10^{-19}$ J", "486 nm: $E = 4.09 \times 10^{-19}$ J", "434 nm: $E = 4.58 \times 10^{-19}$ J", "410 nm: $E = 4.85 \times 10^{-19}$ J", "only 4 photon energies → only certain gaps", "so the electron has only certain energies".

**Body:**

Each line is photons of one exact energy. An electron that drops from a higher energy to a lower one gives out the difference as one photon. If an atom's electron could have <b>any</b> energy, the drops could be any size, and hydrogen would glow in a rainbow.

It doesn't. Only a few photon energies come out, so only a few energy gaps exist. The electron can have <b>only certain energies</b>, called <b>energy levels</b>, like the rungs of a ladder.

**Callout (insight):** These levels are the shells you met in "Electrons in shells", seen through light. The next lesson finds their energies.

**Changes:** `− photons` · `+ hydrogen's energy levels with four drops` · `+ working: the four photon energies`

**Metrics:** el = hydrogen · lam = 656, 486, 434, 410 nm · f = — · E = 3.03, 4.09, 4.58, 4.85 × 10⁻¹⁹ J

### Step 6 · Dark lines · insight

**Title:** Atoms take in the colours they give out

**Scene:** The ladder and panel go. Top: sodium's emission `spectrum` (x 120–680, y 70–120) with its line at 589, labelled "sodium glowing". Middle: an absorption `spectrum` (x 120–680, y 210–270, scale every 50 nm) with dark lines at 656, 589, 518, 486, 434 and 410 labelled above, "sunlight". A dashed `segment` joins sodium's bright line to the dark 589 line. Bottom: "the dark lines: hydrogen, sodium, magnesium" (y 390).

**Body:**

Shine white light through a cool gas and the gas takes in, or <b>absorbs</b>, exactly the colours it would give out when hot. Those colours go missing, leaving dark lines in the rainbow: an <b>absorption spectrum</b>.

Sunlight has dark lines. The one at 589 nm sits exactly where sodium's bright line is, so there is sodium in the Sun's outer gas. Others match hydrogen and magnesium.

**Callout (concept):** Helium was found in the Sun before it was found on Earth. Its yellow line (587.6 nm) was seen during an eclipse on 18 August 1868, watched from Guntur in India. Helium was found on Earth in 1895.

**Changes:** `− levels and panel` · `+ sodium's bright line` · `+ sunlight with dark lines` · `+ link between sodium's two lines`

**Metrics:** el = sodium · lam = 589 nm · f = 5.09 × 10¹⁴ Hz · E = 3.38 × 10⁻¹⁹ J

### Step 7 · Your turn · technique

**Title:** The energy of a lithium photon

**Scene:** Two `panel`s. Left (x 25–390, y 40), "Worked: sodium, 589 nm": "$f = \tfrac{c}{\lambda} = \tfrac{3.00 \times 10^{8}}{589 \times 10^{-9}}$", "$= 5.09 \times 10^{14}$ Hz", "$E = hf$", "$= 6.63 \times 10^{-34} \times 5.09 \times 10^{14}$", "$= 3.38 \times 10^{-19}$ J". Right (x 410–775, y 40), "Your turn: lithium, 671 nm": "$f = ?$", "$E = ?$". Under both: "$c = 3.00 \times 10^{8}$ m/s, $h = 6.63 \times 10^{-34}$ J s" (y 395). After the answer the right panel fills in: "$f = \tfrac{3.00 \times 10^{8}}{671 \times 10^{-9}}$", "$= 4.47 \times 10^{14}$ Hz", "$E = hf$", "$= 6.63 \times 10^{-34} \times 4.47 \times 10^{14}$", "$= 2.96 \times 10^{-19}$ J".

**Body:**

On the left is the working for sodium's yellow line. Lithium's red line is at 671 nm. Follow the same steps: what is the energy of one lithium photon, in units of $10^{-19}$ J?

After the reveal:

$f = \tfrac{3.00 \times 10^{8}}{671 \times 10^{-9}} = 4.47 \times 10^{14}$ Hz, and $E = hf = 2.96 \times 10^{-19}$ J. Less than sodium's, because red has a longer wavelength.

A mole of these photons ($6.02 \times 10^{23}$ of them) carries about 178 kJ, the same size as the energy of many chemical reactions.

**Callout (tip):** Two steps or one: $E = hf$ after finding $f$, or $E = \tfrac{hc}{\lambda}$ straight away. Both give the same answer.

**Changes:** `− spectra` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** el = lithium · lam = 671 nm · f = ? · E = ? (after the answer: 4.47 × 10¹⁴ Hz and 2.96 × 10⁻¹⁹ J)

**Interaction:** `input`: "One lithium photon carries … × 10⁻¹⁹ J." Answer 2.96, tolerance 0.03. Hint for 4.47: "That is the frequency, in units of $10^{14}$ Hz. Now multiply it by $h$." Hint for 3.38: "That is sodium's photon. Use lithium's wavelength, 671 nm." Hint for 178: "That is a whole mole of photons, in kJ. Give the energy of one photon." Any other answer: "Find $f = c/\lambda$ with $\lambda = 671 \times 10^{-9}$ m, then $E = hf$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Hydrogen's emission `spectrum` across the top (x 120–680, y 55–105, lines labelled, "hydrogen glowing"), a `panel` "Rules" below (x 120–680, y 160): "Each element: its own sharp lines", "$c = f\lambda$", "$E = hf = \tfrac{hc}{\lambda}$", "One line = one energy gap", "Absorption: dark lines at the same places".

**Body:**

- A glowing gas gives a <b>line spectrum</b>: sharp lines that are a fingerprint of the element.
- Light is a wave: <b>$c = f\lambda$</b>, with $c = 3.00 \times 10^8$ m/s.
- Light comes in photons with energy <b>$E = hf = \tfrac{hc}{\lambda}$</b>; violet photons carry more energy than red ones.
- Each line is one exact photon energy, so electrons in an atom have only certain <b>energy levels</b>.
- A cool gas absorbs the same lines it gives out when hot: dark lines in sunlight.

**Callout (next):** Next: Niels Bohr's model works out hydrogen's energy levels, and predicts its four lines from a single formula.

**Changes:** `− panels` · `+ hydrogen's lines` · `+ rules`

**Metrics:** el = hydrogen · lam = 656, 486, 434, 410 nm · f = c/λ · E = hc/λ

## Recap

- Each element gives its own line spectrum, like a fingerprint.
- $c = f\lambda$, $c = 3.00 \times 10^8$ m/s.
- $E = hf = hc/\lambda$, $h = 6.63 \times 10^{-34}$ J s.
- Sharp lines mean only certain energy gaps, so electrons sit in energy levels.
- Absorption spectra show dark lines at the same wavelengths as emission lines.

## Practice

1. Find the frequency of hydrogen's red line, 656 nm. — **Answer:** $4.57 \times 10^{14}$ Hz — _Why:_ $f = c/\lambda = 3.00 \times 10^8 / (656 \times 10^{-9}) = 4.57 \times 10^{14}$ Hz.
2. Which photon carries more energy, hydrogen's 486 nm line or its 434 nm line? — **Answer:** 434 nm — _Why:_ shorter wavelength, higher frequency: $4.58 \times 10^{-19}$ J against $4.09 \times 10^{-19}$ J.
3. Find the energy of one photon of green light, 500 nm. — **Answer:** $3.98 \times 10^{-19}$ J — _Why:_ $E = hc/\lambda = 1.989 \times 10^{-25} / (500 \times 10^{-9}) = 3.98 \times 10^{-19}$ J.
4. A bulb filament gives every colour, but a tube of neon gives a few lines. Why the difference? — **Answer:** the filament is a hot solid; the neon is a thin gas — _Why:_ in a solid the atoms are packed tightly and disturb each other, so their energies blur into every value; in a thin gas each atom is on its own and gives only its own sharp lines.
5. Sodium's photons (589 nm) each carry $3.38 \times 10^{-19}$ J. How much energy does a mole of them carry, in kJ? — **Answer:** 203 kJ — _Why:_ $3.38 \times 10^{-19} \times 6.02 \times 10^{23} = 2.03 \times 10^5$ J $= 203$ kJ.

## Visuals needed

- `spectrum`: continuous, emission (hydrogen, helium, lithium, sodium) and absorption (sunlight) strips; a one-wavelength-wide strip as a colour swatch.
- `burner`: three Bunsen burners with the flame off; the coloured flames are `polygon`s, since the kit's flame is only blue or yellow.
- `plot`: a light wave whose wavelength follows the slider; two short wave packets.
- `segment` + `text`: hydrogen's energy levels drawn to scale with four coloured drops.
- `panel` for the working.

## Next up

`bohr-model`: Bohr's model gives the energy of each level in hydrogen, and predicts the wavelengths of its four lines.
