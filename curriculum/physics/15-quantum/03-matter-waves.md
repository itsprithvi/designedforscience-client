---
id: matter-waves
module: 15-quantum
title: 'Matter waves: de Broglie'
summary: Light behaves like particles. In 1924 a young French student asked the reverse question, and found that a cricket ball, a dust speck and an electron all have a wavelength.
level: advanced
minutes: 10
requires: [photons, momentum]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Matter waves: de Broglie

## Why this matters

Photons, which travel as waves, carry momentum $p = h/\lambda$. In 1924 Louis de Broglie turned this round: maybe everything that moves, from a cricket ball to an electron, has a wavelength $\lambda = h/p$. If so, why has no batter ever seen a ball spread out like a wave? And how big is an electron's wave?

## Goals

1. Use de Broglie's rule $\lambda = h/p = h/mv$ for any moving object (ticks at step 2)
2. Explain why a cricket ball's wave is far too small ever to notice (ticks at step 3)
3. Compare the wavelengths of everyday objects, molecules and electrons (ticks at step 4)
4. Find the wavelength of an electron sped up through a voltage: $\lambda = h/\sqrt{2meV}$ (ticks at step 5)
5. Describe a matter wave as a wave of chance, not a wiggling path (ticks at step 7)

## Misconceptions this lesson fixes

- **Only light has a wavelength; matter is made of particles** → every moving thing has $\lambda = h/mv$; electrons show it in experiments (steps 2 and 3).
- **A bigger object has a bigger wave** → a heavier, faster object has a shorter wave: the cricket ball's is $1.04 \times 10^{-34}$ m (step 3).
- **Speeding an electron up stretches its wave** → more voltage means more momentum and a shorter wave (step 6).
- **The electron travels along a wavy, zigzag path** → the wave tells you where the electron is likely to be found (step 7).

## Metrics (HUD)

| key | label      | meaning                                   |
| --- | ---------- | ----------------------------------------- |
| m   | Mass       | mass of the moving object, kg             |
| v   | Speed      | its speed, m/s                            |
| p   | Momentum   | its momentum $p = mv$, kg·m/s             |
| lam | Wavelength | its de Broglie wavelength $\lambda = h/p$ |

Constants (as in the earlier lessons): $h = 6.63 \times 10^{-34}$ J s, $e = 1.60 \times 10^{-19}$ C, electron mass $m = 9.11 \times 10^{-31}$ kg. Checked values (python): cricket ball 0.16 kg at 40 m/s: $p = 6.4$ kg·m/s, $\lambda = 1.04 \times 10^{-34}$ m, $9.7 \times 10^{23}$ (about $10^{24}$) times smaller than an atom ($10^{-10}$ m). Dust speck $1.0 \times 10^{-15}$ kg at 1.0 mm/s: $p = 1.0 \times 10^{-18}$, $\lambda = 6.6 \times 10^{-16}$ m. Nitrogen molecule $m = 28 \times 1.66 \times 10^{-27} = 4.65 \times 10^{-26}$ kg at 500 m/s: $p = 2.32 \times 10^{-23}$, $\lambda = 2.9 \times 10^{-11}$ m. Electron at $1.0 \times 10^6$ m/s: $p = 9.11 \times 10^{-25}$, $\lambda = 7.3 \times 10^{-10}$ m $= 0.73$ nm. Electron through $V$ volts: $\lambda = h/\sqrt{2meV} = 1.228/\sqrt{V}$ nm. 100 V: KE $= 1.60 \times 10^{-17}$ J, $p = 5.40 \times 10^{-24}$ kg·m/s, $v = 5.93 \times 10^6$ m/s, $\lambda = 1.23 \times 10^{-10}$ m $= 0.123$ nm. Slider: 25 V 0.246 nm ($v = 2.96 \times 10^6$); 50 V 0.174 nm; 200 V 0.0868 nm; 400 V 0.0614 nm ($v = 1.19 \times 10^7$). 150 V: KE $= 2.40 \times 10^{-17}$ J, $p = 6.61 \times 10^{-24}$, $v = 7.26 \times 10^6$ m/s, $\lambda = 1.00 \times 10^{-10}$ m $= 0.100$ nm; forgetting the 2 gives 0.142 nm. Log ruler (step 4): $10^{-35}$ m at x 60 to 1 m at x 740, 19.43 units per power of ten; ball's wave at x 80, dust 445, nitrogen 535, electron 563; nucleus 448, atom 546, red light (650 nm) 620, the ball itself (7 cm) 718. Step 6 drawing: 400 units per nm.

## Storyboard

### Step 1 · A cricket ball · problem

**Title:** Does a cricket ball have a wavelength?

**Scene:** A cricket pitch seen side on: the ground (`segment`, x 40–380, y 260) and three stumps (`rect`s, x 340–370, y 180–260). A red ball (`counter`, x 90, y 220) with a velocity arrow (`segment`, x 112–200) labelled "40 m/s", and "cricket ball, 0.16 kg" under the ground. On the right: "light: $p = h/\lambda$", "a cricket ball:" and "$\lambda$ = ?" in tone `unknown`.

**Body:**

In the last lesson you met photons. Light travels as a wave, yet each photon carries momentum $p = h/\lambda$, like a particle.

In 1924 a French student, Louis de Broglie, asked the opposite question. Electrons, atoms and cricket balls are particles. <b>Could they travel as waves too?</b> If a fast bowler's ball has a wavelength, how long is it?

**Callout (concept):** Momentum is mass × velocity, $p = mv$, in kg·m/s. A heavier or faster object has more.

**Changes:** `+ cricket ball at 40 m/s` · `+ the photon rule` · `+ the question`

**Metrics:** m = 0.16 kg · v = 40 m/s · p = ? · lam = ?

### Step 2 · De Broglie's rule · derive

**Title:** Turn the photon rule round

**Scene:** The ball and pitch stay. The right side becomes a `panel` "De Broglie's rule" (x 420–775): "photon: $p = \dfrac{h}{\lambda}$", "any particle: $\lambda = \dfrac{h}{p} = \dfrac{h}{mv}$", "units: $\dfrac{\text{kg m}^2/\text{s}}{\text{kg m/s}} = \text{m}$". Under the ball: "$p = mv = 0.16 \times 40 = 6.4$ kg·m/s".

**Body:**

For a photon, $p = h/\lambda$. Swap $p$ and $\lambda$ and you get <b>$\lambda = \dfrac{h}{p} = \dfrac{h}{mv}$</b>. De Broglie guessed that this works for <b>every</b> moving thing: its <b>de Broglie wavelength</b>.

Check the units. A joule is kg m²/s², so $h$ is in kg m²/s. Divide by kg m/s and metres are left: a length, as a wavelength must be.

**Callout (tip):** $\lambda = h/p$ has momentum on the bottom. More momentum means a <b>shorter</b> wave.

**Changes:** `− the question` · `+ de Broglie's rule` · `+ the ball's momentum`

**Metrics:** m = 0.16 kg · v = 40 m/s · p = 6.4 kg·m/s · lam = ?

### Step 3 · The ball's wave · predict

**Title:** How long is the ball's wave?

**Scene:** The ball and its momentum stay. The panel becomes "The ball's wavelength": "$\lambda = \dfrac{h}{mv} = ?$", "an atom: about $10^{-10}$ m". After the answer: "$\lambda = \dfrac{6.63 \times 10^{-34}}{0.16 \times 40}$", "$= 1.04 \times 10^{-34}$ m", "an atom: about $10^{-10}$ m", "$10^{24}$ times smaller than an atom".

**Body:**

The ball has a momentum of 6.4 kg·m/s. Planck's constant is $h = 6.63 \times 10^{-34}$ J s. How does the ball's wavelength compare with the width of an atom, about $10^{-10}$ m?

After the reveal:

<b>Far, far smaller.</b> $\lambda = 6.63 \times 10^{-34} \div 6.4 = 1.04 \times 10^{-34}$ m, about $10^{24}$ times smaller than an atom. A wave shows itself only when it meets gaps or edges about as wide as its wavelength. Nothing is that small, so the ball's wave never shows.

**Callout (warn):** A wavelength is not the size of the object. It depends only on momentum: the heavier and faster something is, the <b>shorter</b> its wave.

**Changes:** `~ panel: the ball's wavelength` · `~ (after you answer) the working`

**Metrics:** m = 0.16 kg · v = 40 m/s · p = 6.4 kg·m/s · lam = ? (after the answer: 1.04 × 10⁻³⁴ m)

**Interaction:** `predict`: "Compared with an atom (about $10^{-10}$ m), the ball's wavelength is…" Choices: (a) "much bigger: a big, heavy ball has a big wave" (b) "about the same as an atom" (c) "far, far smaller" ✔ (d) "zero: only light has a wavelength". Hint for (a): "$\lambda = h/mv$: mass is on the bottom, so a heavier ball has a shorter wave, not a longer one." Hint for (b): "Work it out: $6.63 \times 10^{-34}$ divided by 6.4 is still tiny." Hint for (d): "De Broglie's rule gives every moving thing a wavelength. Experiments in the next lesson show that electrons really have one."

### Step 4 · Balls to electrons · explore

**Title:** From cricket balls to electrons

**Scene:** The pitch and panel go. A long ruler of lengths (`segment`, x 60–740, y 300) with a tick for every power of ten and labels every five: "$10^{-35}$" … "1 m". Small dots on the ruler with names under it: "nucleus" ($10^{-15}$ m), "atom" ($10^{-10}$ m), "light" (650 nm), "ball" (7 cm). At the top: the object's name and "$m$ = …, $v$ = …, $p$ = …". An arrow (`segment`, tone `result`) points down to the ruler at the object's wavelength, labelled with it.

**Body:**

Switch between four moving things and see where each one's wavelength lands on the ruler. Each step along the ruler is ten times longer than the one before.

The ball's wave is far below anything that exists. A dust speck's is smaller than a nucleus. But tiny, light particles have bigger waves: <b>an electron's wave is about as wide as an atom</b>, and that is where wave behaviour starts to show.

**Callout (insight):** An electron is about $10^{29}$ times lighter than a cricket ball. That is why electrons, not balls, behave like waves.

**Changes:** `− pitch and panel` · `+ ruler of lengths` · `+ wavelength arrow` · `+ switch: ball, dust, molecule, electron`

**Metrics:** (live) ball: m = 0.16 kg · v = 40 m/s · p = 6.4 kg·m/s · lam = 1.04 × 10⁻³⁴ m. Dust: 1.0 × 10⁻¹⁵ kg · 1.0 mm/s · 1.0 × 10⁻¹⁸ kg·m/s · 6.6 × 10⁻¹⁶ m. Nitrogen molecule: 4.65 × 10⁻²⁶ kg · 500 m/s · 2.32 × 10⁻²³ kg·m/s · 2.9 × 10⁻¹¹ m. Electron: 9.11 × 10⁻³¹ kg · 1.0 × 10⁶ m/s · 9.11 × 10⁻²⁵ kg·m/s · 7.3 × 10⁻¹⁰ m.

**Interaction:** `toggle`: "cricket ball", "dust speck", "N₂ molecule", "electron" (starts at cricket ball). The name line, the arrow and its label, and the metrics update.

### Step 5 · An electron gun · derive

**Title:** Speed up an electron with a voltage

**Scene:** The ruler goes. Left: an electron gun. A hot wire (`polygon`, open zigzag, x 60–90, y 200–240) labelled "hot wire", a metal plate with a hole (two `rect`s, x 220–228, y 150–210 and y 230–290) labelled "plate", and "100 V" with a double arrow (`segment`) between them under the gun. An electron (`counter`, blue, small) leaves through the hole with its wave packet (`plot`) to x 390. Right: a `panel` "Electron through 100 V": "KE $= eV = (1.60 \times 10^{-19})(100)$", "$= 1.60 \times 10^{-17}$ J", "KE $= \dfrac{p^2}{2m}$, so $p = \sqrt{2meV}$", "$= 5.40 \times 10^{-24}$ kg·m/s", "$\lambda = \dfrac{h}{p} = 1.23 \times 10^{-10}$ m".

**Body:**

A hot wire boils off electrons, and a plate 100 V more positive pulls them across. Each electron gains energy $eV$, where $e = 1.60 \times 10^{-19}$ C is its charge.

Kinetic energy is $\tfrac12 mv^2 = \dfrac{p^2}{2m}$, so $p = \sqrt{2meV}$ and <b>$\lambda = \dfrac{h}{\sqrt{2meV}}$</b>. At 100 V: $\lambda = 1.23 \times 10^{-10}$ m $= 0.123$ nm, about the width of an atom.

**Callout (tip):** For electrons, $\lambda \approx \dfrac{1.23}{\sqrt{V}}$ nm, with $V$ in volts. At 100 V: $1.23 / 10 = 0.123$ nm.

**Changes:** `− ruler` · `+ electron gun at 100 V` · `+ working for the electron's wavelength`

**Metrics:** m = 9.11 × 10⁻³¹ kg · v = 5.93 × 10⁶ m/s · p = 5.40 × 10⁻²⁴ kg·m/s · lam = 0.123 nm

### Step 6 · Turn up the voltage · explore

**Title:** More voltage, shorter wave

**Scene:** The gun and panel go. Across the top, the electron's wave (`plot`, blue, x 60–740, y 160) drawn at 400 units per nm. Under it, a row of atoms (`counter`s, 80 units apart, y 300) labelled "atoms in a crystal, about 0.2 nm apart", and a scale bar "0.1 nm" (40 units). At the top: "100 V" and "$\lambda$ = 0.123 nm".

**Body:**

Drag the slider to change the voltage. More voltage gives the electron more momentum, so <b>its wave gets shorter</b>: 0.25 nm at 25 V, 0.061 nm at 400 V.

Compare the wave with the atoms. Across this whole range, the wave is about as long as the gaps between atoms in a solid.

**Callout (insight):** The rows of atoms in a crystal are a ready-made grating for electron waves. If electrons are waves, a crystal should spread them into a diffraction pattern.

**Changes:** `− electron gun and panel` · `+ electron wave beside a row of atoms` · `+ voltage slider`

**Metrics:** m = 9.11 × 10⁻³¹ kg · v = 5.93 × 10⁶ m/s · p = 5.40 × 10⁻²⁴ kg·m/s · lam = 0.123 nm (live: 25 V → 0.246 nm; 400 V → 0.0614 nm)

**Interaction:** `slider`: voltage 25–400 V, step 25, starts at 100. The drawn wave, the labels and the metrics update.

### Step 7 · What is waving? · insight

**Title:** A wave of chance

**Scene:** The atoms go. Top: one electron's wave packet (`plot`, blue, x 120–680, y 130) labelled "matter wave". Middle: a line of 200 small dots (`plot`) at y 245, crowded where the wave is big and sparse where it is small, labelled "where the electron turned up, 200 tries". Bottom left: a ball on a zigzag path (`polygon` open, muted) crossed out (`segment`s, tone `error`), labelled "not a zigzag path".

**Body:**

What is waving? Not the electron itself, swinging from side to side. Each time you look for the electron, you find it <b>in one place</b>, as a dot.

Repeat many times and the dots crowd together where the wave is big. A matter wave is a <b>wave of chance</b>: it tells you where the electron is likely to be found.

**Callout (warn):** An electron does not travel along a wavy path. The wave is spread out; the electron is found at one point when you detect it, more often where the wave is big.

**Changes:** `− atoms` · `+ one electron's wave` · `+ where it turned up` · `+ the wrong picture, crossed out`

**Metrics:** m = 9.11 × 10⁻³¹ kg · v = 5.93 × 10⁶ m/s · p = 5.40 × 10⁻²⁴ kg·m/s · lam = 0.123 nm

### Step 8 · Your turn · technique

**Title:** An electron through 150 V

**Scene:** Two `panel`s. Left, "Worked: 100 V": "KE $= 1.60 \times 10^{-17}$ J", "$p = \sqrt{2m \times \text{KE}} = 5.40 \times 10^{-24}$", "$\lambda = h/p = 0.123$ nm". Right, "Your turn: 150 V": "KE $= ?$", "$p = ?$", "$\lambda = ?$". Under both: "$h = 6.63 \times 10^{-34}$ J s, $m = 9.11 \times 10^{-31}$ kg, $e = 1.60 \times 10^{-19}$ C". After the answer the right panel fills in: "KE $= 2.40 \times 10^{-17}$ J", "$p = 6.61 \times 10^{-24}$ kg·m/s", "$\lambda = 1.00 \times 10^{-10}$ m $= 0.100$ nm".

**Body:**

An electron is sped up through 150 V. Follow the worked example: what is its de Broglie wavelength, in nm?

After the reveal:

KE $= (1.60 \times 10^{-19})(150) = 2.40 \times 10^{-17}$ J, so $p = \sqrt{2 \times 9.11 \times 10^{-31} \times 2.40 \times 10^{-17}} = 6.61 \times 10^{-24}$ kg·m/s.

$\lambda = \dfrac{6.63 \times 10^{-34}}{6.61 \times 10^{-24}} = 1.00 \times 10^{-10}$ m $= 0.100$ nm. Check with the shortcut: $1.23/\sqrt{150} = 0.100$ nm.

**Changes:** `− the wave and dots` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** m = 9.11 × 10⁻³¹ kg · v = ? (after the answer: 7.26 × 10⁶ m/s) · p = ? (after the answer: 6.61 × 10⁻²⁴ kg·m/s) · lam = ? (after the answer: 0.100 nm)

**Interaction:** `input`: "The wavelength is … nm." Answer 0.100, tolerance 0.002. Hint for 0.123: "That is for 100 V. Use 150 V: KE $= e \times 150$." Hint for 0.142 or 0.14: "Did you leave out the 2? $p = \sqrt{2m \times \text{KE}}$." Any other answer: "Find KE $= eV$ in joules, then $p = \sqrt{2m \times \text{KE}}$, then $\lambda = h/p$. Give it in nm ($10^{-9}$ m)."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** On the left (x 40–390), a short stretch of the 100 V electron wave above a row of atoms; a `panel` of rules on the right.

**Body:**

- Every moving thing has a <b>de Broglie wavelength</b> $\lambda = h/p = h/mv$.
- More momentum means a shorter wave. A cricket ball's wave is about $10^{-34}$ m: far too small ever to show.
- Very light particles such as electrons have waves about as wide as atoms.
- An electron sped up through $V$ volts has $\lambda = h/\sqrt{2meV} \approx 1.23/\sqrt{V}$ nm.
- A matter wave is a wave of chance: it says where the particle is likely to be found.

**Callout (next):** Next: if electrons are waves about as wide as atoms, a crystal should diffract them. In 1927 two experiments showed exactly that.

**Changes:** `− panels` · `+ recap card`

**Metrics:** m = 9.11 × 10⁻³¹ kg · v = 5.93 × 10⁶ m/s · p = 5.40 × 10⁻²⁴ kg·m/s · lam = 0.123 nm

## Recap

- $\lambda = h/p = h/mv$, with $h = 6.63 \times 10^{-34}$ J s.
- Bigger momentum, shorter wave; everyday objects have waves far too small to notice.
- Electron through $V$ volts: KE $= eV$, $p = \sqrt{2meV}$, $\lambda = h/\sqrt{2meV} \approx 1.23/\sqrt{V}$ nm.
- Electron waves are about as long as the gaps between atoms.
- The wave gives the chance of finding the particle in each place.

## Practice

1. An electron moves at $2.0 \times 10^6$ m/s. What is its de Broglie wavelength? — **Answer:** $3.6 \times 10^{-10}$ m (0.36 nm) — _Why:_ $\lambda = h/mv = 6.63 \times 10^{-34} / (9.11 \times 10^{-31} \times 2.0 \times 10^6) = 3.64 \times 10^{-10}$ m.
2. A 58 g tennis ball is served at 50 m/s. Find its wavelength. — **Answer:** $2.3 \times 10^{-34}$ m — _Why:_ $p = 0.058 \times 50 = 2.9$ kg·m/s; $\lambda = 6.63 \times 10^{-34} / 2.9 = 2.29 \times 10^{-34}$ m.
3. An electron is sped up through 400 V. What is its wavelength? — **Answer:** 0.061 nm — _Why:_ KE $= 6.40 \times 10^{-17}$ J, $p = \sqrt{2 \times 9.11 \times 10^{-31} \times 6.40 \times 10^{-17}} = 1.08 \times 10^{-23}$ kg·m/s, $\lambda = 6.14 \times 10^{-11}$ m; or $1.23/\sqrt{400} = 0.0615$ nm.
4. A proton ($1.67 \times 10^{-27}$ kg) and an electron move at the same speed. Whose wave is longer, and by how much? — **Answer:** the electron's, about 1830 times longer — _Why:_ at the same speed $\lambda \propto 1/m$, and $1.67 \times 10^{-27} / 9.11 \times 10^{-31} = 1833$.
5. You want electrons with a wavelength of 0.50 nm. How fast must they go, and through what voltage must they be sped up? — **Answer:** $1.46 \times 10^6$ m/s; about 6.0 V — _Why:_ $v = h/m\lambda = 6.63 \times 10^{-34} / (9.11 \times 10^{-31} \times 0.50 \times 10^{-9}) = 1.46 \times 10^6$ m/s; $V = \tfrac12 mv^2 / e = 9.65 \times 10^{-19} / 1.60 \times 10^{-19} = 6.0$ V.

## Visuals needed

- `body` (ball): `counter` with a velocity `segment` arrow, on a `segment` ground with `rect` stumps.
- Log ruler of lengths (new): a `segment` with ticks every power of ten, `text` labels, `counter` dots for reference sizes and a `segment` arrow for the wavelength.
- Electron gun (new, for kit `physics-2d`): hot wire (open `polygon` zigzag), plate with a hole (two `rect`s), voltage double arrow.
- `wave`: electron wave and wave packet, `plot` on a scene-unit frame, as in `photons`.
- Chance dots: one `plot` drawing 200 tiny squares, seeded random, denser where the packet is big.
- `panel` for the working, the worked example and the rules.

## Next up

`electron-diffraction`: a beam of electrons fired through a thin film of graphite makes rings on a screen, exactly where waves of $\lambda = h/p$ should land.
