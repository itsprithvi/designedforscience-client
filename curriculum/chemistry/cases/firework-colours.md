---
id: firework-colours
module: cases
category: tech
uses: [line-spectra, bohr-model]
title: Where firework colours come from
summary: 'Red, green, yellow and the rare blue: each firework colour is the fingerprint of one metal. See how falling electrons paint the sky.'
level: intermediate
minutes: 6
requires: []
---

# Where firework colours come from

## Why this matters

Each firework colour is a line spectrum you can see from a rooftop. Bohr's energy levels explain why one metal gives one colour, and $E = hc/\lambda$ turns that colour into the size of an electron's energy drop. This case explains the colours only, never how fireworks are made.

## Metrics (HUD)

| key   | label         | meaning                              |
| ----- | ------------- | ------------------------------------ |
| metal | Metal         | the metal giving the colour          |
| lam   | Wavelength    | wavelength of its main colour        |
| E     | Photon energy | energy of one photon, in J and in eV |

## Storyboard

Numbers (checked with python3): as in `line-spectra`, $h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^8$ m/s, $hc = 1.989 \times 10^{-25}$ J m; 1 eV $= 1.60 \times 10^{-19}$ J. Sodium 589 nm: $3.377 \times 10^{-19}$ J $= 2.11$ eV. Typical main colours (strontium, barium and copper glow largely as small molecules containing the metal, giving bands; one representative wavelength each): strontium red 650 nm, $3.06 \times 10^{-19}$ J, 1.91 eV (frequency $4.62 \times 10^{14}$ Hz); barium green 524 nm, $3.80 \times 10^{-19}$ J, 2.37 eV; copper blue 440 nm, $4.52 \times 10^{-19}$ J, 2.83 eV. Blue ÷ red: $4.52 \div 3.06 = 1.48$. Energy gaps drawn 60 scene units per eV.

### Step 1 · Diwali sky · problem

**Title:** Why is each burst its own colour?

**Scene:** Three bursts (rings of 12 rays, `segment`s with `counter` tips): red (left), green (middle, higher), yellow (right), each with "?" (tone `unknown`) under it.

**Body:**

On Diwali or New Year’s Eve, fireworks burst red, green and yellow. A red burst stays red, and a green one stays green.

Each colour comes from a different metal compound inside the firework. <b>How can a metal make one exact colour of light?</b>

**Callout (warn):** Fireworks are made and set off only by trained, licensed experts. Never take one apart or try to make one: they can burn and explode without warning.

**Changes:** `+ three firework bursts`

**Metrics:** metal = ? · lam = ? · E = ?

### Step 2 · Your guess · predict

**Title:** Where does the colour come from?

**Scene:** The same bursts. After the reveal each "?" becomes its metal, in its colour: "strontium", "barium", "sodium".

**Body:**

A firework burst is a cloud of very hot, glowing material. Its colour is the light it gives out.

What decides which colour you see?

**Interaction:** `predict` "A firework’s colour comes from…"

- "a coloured dye in the shell" — hint: "A dye only colours light that shines on it. In the dark sky there is no light to colour: the burst must make its own light."
- "how hot it burns: hotter is bluer" — hint: "Heat makes things glow, but red and green bursts are about as hot as each other. Something else picks the colour."
- "atoms of a metal, each giving its own colour" ✓

**After the reveal:** "<b>The metal’s atoms.</b> Strontium glows red, barium green, sodium yellow and copper blue. Each metal has its own colours, whether it glows in a firework, a lab flame or a star."

**Changes:** `~ (after you answer) each burst gets its metal`

**Metrics:** metal = ? · lam = ? · E = ?

### Step 3 · Falling electrons · derive

**Title:** Each colour is one fixed energy drop

**Scene:** − bursts. An energy ladder: "upper level" and "lower level" (`segment`s), a dashed orange arrow up "heat lifts it", a yellow arrow down "2.11 eV", an electron (`counter`) at the top, a yellow photon wave "589 nm". `panel` "One sodium photon": "$E = \tfrac{hc}{\lambda}$", "$= \tfrac{1.989 \times 10^{-25}}{589 \times 10^{-9}}$", "$= 3.38 \times 10^{-19}$ J" (highlighted), "$\div 1.60 \times 10^{-19} = 2.11$ eV".

**Body:**

From Bohr’s atom: an electron can have only certain energies, its <b>energy levels</b>. The heat of the burst lifts electrons to a higher level. They fall back at once and give out the difference as one <b>photon</b>.

Sodium’s drop always gives yellow light at 589 nm. Its energy is $E = \tfrac{hc}{\lambda} = 3.38 \times 10^{-19}$ J. In electronvolts (1 eV $= 1.60 \times 10^{-19}$ J, a tiny unit made for single particles), that is <b>2.11 eV</b>.

**Callout (warn):** A hotter burst is not a bluer one. Heat only lifts the electrons; the size of the drop, fixed by the metal, sets the colour. That is why the metal, not the temperature, decides.

**Changes:** `− the bursts` · `+ sodium’s energy ladder` · `+ a photon` · `+ the working`

**Metrics:** metal = sodium · lam = 589 nm · E = 3.38 × 10⁻¹⁹ J (2.11 eV)

### Step 4 · Pick a metal · explore

**Title:** A bigger drop gives a bluer colour

**Scene:** − ladder. Left: one burst in the metal's colour, "sodium: yellow". Middle: its energy drop to scale (60 units per eV), "2.11 eV", "gap drawn to scale". Right: an emission `spectrum` with its line, "sodium: main colour", and `panel` "One photon": "$\lambda = 589$ nm", "$E = \tfrac{hc}{\lambda} = 3.38 \times 10^{-19}$ J", "$= 2.11$ eV".

**Body:**

Switch between four metals. Watch the size of the energy drop, the line on the spectrum and the photon energy.

Red has the smallest drop and the longest wavelength. Blue has the biggest drop and the shortest wavelength. Each metal has its own drops, so its own colour.

**Callout (concept):** In a hot burst, strontium, barium and copper glow partly as tiny molecules containing the metal, so their colours are narrow bands rather than single lines. The wavelengths here are typical main colours. That is also why copper looks green-blue in a plain lab flame test, but deep blue in a firework, where it glows as copper chloride.

**Interaction:** `toggle` Metal: sodium (start), strontium, barium, copper. Burst colour, drop, line, panel and metrics update (strontium 650 nm, 3.06 × 10⁻¹⁹ J, 1.91 eV; barium 524 nm, 3.80, 2.37 eV; copper 440 nm, 4.52, 2.83 eV).

**Changes:** `− the ladder` · `+ one metal’s burst, energy drop and line` · `+ metal toggle`

**Metrics:** metal = live · lam = live · E = live

### Step 5 · Your turn · technique

**Title:** The energy of a strontium red photon

**Scene:** Two `panel`s. Left "Worked: sodium, 589 nm": "$\lambda = 589 \times 10^{-9}$ m", "$E = \tfrac{1.989 \times 10^{-25}}{589 \times 10^{-9}}$", "$= 3.38 \times 10^{-19}$ J". Right "Your turn: strontium, 650 nm": "$\lambda = 650 \times 10^{-9}$ m", "$E = ?$"; after the answer "$E = \tfrac{1.989 \times 10^{-25}}{650 \times 10^{-9}}$", "$= 3.06 \times 10^{-19}$ J". Under both: "$hc = 1.989 \times 10^{-25}$ J m".

**Body:**

On the left is the working for sodium’s yellow light. Strontium’s red is at about 650 nm. Follow the same steps: what is the energy of one photon, in units of $10^{-19}$ J?

**Interaction:** `input` "One strontium photon carries … × 10⁻¹⁹ J." Answer 3.06, tolerance 0.03. Hint for 3.38: "That is sodium’s photon. Use strontium’s wavelength, 650 nm." Hint for 1.91: "That is the energy in eV. The question asks for units of $10^{-19}$ J." Hint for 4.62: "That is the frequency, in units of $10^{14}$ Hz. Divide $hc$ by the wavelength instead." Any other: "Divide $1.989 \times 10^{-25}$ by $650 \times 10^{-9}$."

**After the answer:** "$E = \tfrac{1.989 \times 10^{-25}}{650 \times 10^{-9}} = 3.06 \times 10^{-19}$ J, or 1.91 eV. Less than sodium’s, because red has the longer wavelength."

**Changes:** `− the toggle` · `+ worked example for sodium` · `+ a blank for strontium`

**Metrics:** metal = strontium · lam = 650 nm · E = ? (after the answer: 3.06 × 10⁻¹⁹ J (1.91 eV))

### Step 6 · The rare blue · insight

**Title:** Why blue fireworks are rare

**Scene:** − panels. Two energy drops from one lower level, to scale: red "red: 1.91 eV" and a taller blue "blue: 2.83 eV". `panel` "Why blue is hard": "blue photon: $4.52 \times 10^{-19}$ J", "red photon: $3.06 \times 10^{-19}$ J", "$4.52 \div 3.06 = 1.48$", "blue needs a bigger drop" (highlighted).

**Body:**

A blue photon carries about 1.5 times the energy of a red one: $4.52 \div 3.06 = 1.48$. So blue needs a <b>bigger energy drop</b>.

The copper-containing molecule that gives a good blue falls apart if the burst gets too hot, and then the blue fades to white. That is why a deep blue is the hardest firework colour, and why you see fewer of them.

**Callout (insight):** Astronomers read the same fingerprints in starlight. The yellow line at 589 nm tells them there is sodium in the Sun.

**Changes:** `− the worked example` · `+ the red and blue drops side by side`

**Metrics:** metal = copper · lam = 440 nm · E = 4.52 × 10⁻¹⁹ J (2.83 eV)

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Three named bursts: "strontium" (red), "barium" (green), "sodium" (yellow). `panel` "Rules": "Heat lifts electrons to higher levels", "Falling back gives out one photon", "Photon energy $E = hc \div \lambda$", "Each metal: its own gaps, its own colour", "Sodium 589 nm: 2.11 eV".

**Body:**

- A firework’s colour is light given out by the atoms of one metal, not a dye.
- Heat lifts electrons to higher energy levels; each fall back gives out one photon.
- Photon energy $E = \tfrac{hc}{\lambda}$: sodium’s 589 nm photon carries $3.38 \times 10^{-19}$ J, 2.11 eV.
- Strontium red, barium green, sodium yellow, copper blue: bigger drop, bluer light.
- Chemistry used: line spectra; Bohr’s energy levels.

**Callout (insight):** The same rule explains a sodium street lamp’s orange-yellow glow and the colours of a gas flame test in the lab.

**Changes:** `− the drops` · `+ the bursts, named` · `+ the rules`

**Metrics:** metal = four metals · lam = 650, 589, 524, 440 nm · E = 1.91 to 2.83 eV

## Visuals needed

- Bursts: 12 radial `segment`s with small `counter` tips. Energy ladder: `segment`s and arrows (as in `bohr-model`); photon: open `polygon` wave; colours: the kit's emission `spectrum`.
