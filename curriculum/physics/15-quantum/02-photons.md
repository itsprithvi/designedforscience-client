---
id: photons
module: 15-quantum
title: 'Photons: light comes in lumps, E = hf'
summary: A tiny laser pointer fires about 3 000 000 000 000 000 lumps of light every second. Work out how big each lump is, how many there are, and why light is both a wave and a stream of particles.
level: advanced
minutes: 10
requires: [photoelectric-effect]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Photons: light comes in lumps, E = hf

## Why this matters

The photoelectric effect showed that light arrives in packets called photons. But a lamp looks perfectly smooth, never lumpy. How big is one photon, how many does a lamp or a laser pointer send out each second, and how can light be a wave and a stream of lumps at the same time?

## Goals

1. Find a photon's energy from its frequency or wavelength, in joules and in eV (ticks at step 3)
2. Explain why a more powerful source does not make bigger photons (ticks at step 4)
3. Count the photons a source sends out each second: $N = P/E$ (ticks at step 5)
4. Find a photon's momentum, $p = h/\lambda$ (ticks at step 6)
5. Describe how single photons build up an interference pattern (ticks at step 7)

## Misconceptions this lesson fixes

- **Light is a smooth stream, so it can't be counted** → a 1 mW pointer sends $3.27 \times 10^{15}$ photons a second; there are so many that the lumps don't show (steps 1 and 5).
- **A more powerful light makes bigger photons** → a 1 W red laser's photons carry 1.91 eV each; a 1 mW violet pointer's carry 3.11 eV (step 4).
- **Light has no mass, so it can't push anything** → each photon carries momentum $h/\lambda$; a 1 mW beam pushes a mirror with $6.7 \times 10^{-12}$ N (step 6).
- **Light is either a wave or a particle** → single photons land as dots, and the dots build up a wave's interference pattern (step 7).

## Metrics (HUD)

| key | label            | meaning                                            |
| --- | ---------------- | -------------------------------------------------- |
| lam | Wavelength       | wavelength of the light, nm                        |
| E   | Photon energy    | energy of one photon, eV                           |
| N   | Photons a second | number of photons the source sends out each second |
| p   | Photon momentum  | momentum of one photon, kg·m/s                     |

Constants: $h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^8$ m/s, $e = 1.60 \times 10^{-19}$ C. Checked values (python): $hc = 1.99 \times 10^{-25}$ J m $= 1243$ eV nm (rounded to 1240). Photon energies $hc/\lambda$: 300 nm 4.14 eV; 400 nm 3.11 eV ($4.97 \times 10^{-19}$ J); 450 nm 2.76 eV; 500 nm 2.49 eV; 532 nm 2.34 eV ($3.74 \times 10^{-19}$ J); 550 nm 2.26 eV; 650 nm 1.91 eV ($3.06 \times 10^{-19}$ J, $f = 4.62 \times 10^{14}$ Hz); 750 nm 1.66 eV. Photons a second: 1 mW at 650 nm $3.27 \times 10^{15}$; 1 W at 650 nm $3.27 \times 10^{18}$; 1 mW at 400 nm $2.01 \times 10^{15}$; 5 mW at 532 nm $1.34 \times 10^{16}$ (1 mW at 532 nm: $2.67 \times 10^{15}$; 5 W: $1.34 \times 10^{19}$). Momentum at 650 nm: $h/\lambda = 1.02 \times 10^{-27}$ kg·m/s. Force of a 1 mW beam reflected by a mirror: $2P/c = 6.7 \times 10^{-12}$ N (absorbed: $P/c = 3.3 \times 10^{-12}$ N).

## Storyboard

### Step 1 · A laser pointer · problem

**Title:** How many lumps of light each second?

**Scene:** A laser pointer (`polygon` rect, x 40–130, y 200–230, "laser pointer, 1 mW") on the left. Its red beam to a wall (`polygon` rect, x 560–576, y 100–330, "wall") is drawn as six short wave packets (`plot`, sine times a hump) in a row along y 215. On the right: "650 nm, red", "how many photons", "each second?" and "?" in tone `unknown`.

**Body:**

In the last lesson, light knocked electrons out of a metal one packet at a time. These packets of light are called <b>photons</b>.

A red laser pointer gives out 1 mW of light: one thousandth of a joule each second. Its beam looks smooth and steady. <b>How many photons does it send out each second, and why can't you see the lumps?</b>

**Callout (concept):** 1 mW (milliwatt) $= 1 \times 10^{-3}$ W $= 1 \times 10^{-3}$ joules each second.

**Changes:** `+ red laser pointer, 1 mW` · `+ beam drawn as photons` · `+ the question`

**Metrics:** lam = 650 nm · E = ? · N = ? · p = ?

### Step 2 · Colour sets energy · explore

**Title:** Change the colour of one photon

**Scene:** The pointer and wall go. Left: one large photon (`plot`, a wave packet from x 70 to 330 on y 200, wave drawn at λ ÷ 8 scene units) in its colour, with the colour name and wavelength under it ("red, 650 nm"). Right: an energy bar (`polygon`, x 520–600, base y 390, 60 units per eV) with tick labels 1–4 eV, its height = the photon's energy, labelled "$E$ = 1.91 eV" above it; "$f$ = $4.62 \times 10^{14}$ Hz" beside the photon.

**Body:**

Drag the slider to change the light's wavelength. Each photon carries energy $E = hf$, where $h = 6.63 \times 10^{-34}$ J s is Planck's constant and $f$ is the frequency.

Shorter wavelength means higher frequency, so <b>bluer photons carry more energy</b>. A red photon carries about 1.9 eV; a violet one about 3.1 eV; ultraviolet at 300 nm carries 4.1 eV, enough to damage skin cells.

**Callout (concept):** 1 eV (electronvolt) $= 1.60 \times 10^{-19}$ J, the energy an electron gains crossing 1 V.

**Changes:** `− laser and wall` · `+ one photon` · `+ energy bar` · `+ wavelength slider`

**Metrics:** lam = 650 nm · E = 1.91 eV · N = — · p = — (live: 300 nm → 4.14 eV; 400 nm → 3.11 eV; 750 nm → 1.66 eV)

**Interaction:** `slider`: wavelength 300–750 nm, step 50, starts at 650. The photon's colour and drawn wavelength, the bar, the labels and the metrics update.

### Step 3 · Energy of a photon · derive

**Title:** Work out one red photon

**Scene:** Two `panel`s. Left, "One red photon, 650 nm": "$E = hf = \dfrac{hc}{\lambda}$", "$= \dfrac{(6.63 \times 10^{-34})(3.00 \times 10^{8})}{650 \times 10^{-9}}$", "$= 3.06 \times 10^{-19}$ J", "$= 1.91$ eV". Right, "A shortcut": "$hc = 1.99 \times 10^{-25}$ J m", "$= 1240$ eV nm", "$E \approx 1240 / \lambda$", "$1240 / 650 = 1.91$ eV". Under them: "units: (J s)(m/s) ÷ m = J".

**Body:**

Light's speed is $c = f\lambda$, so $f = c/\lambda$ and <b>$E = hf = \dfrac{hc}{\lambda}$</b>. The units work: J s times m/s, divided by m, leaves J.

For 650 nm: $E = 3.06 \times 10^{-19}$ J. Divide by $1.60 \times 10^{-19}$ J per eV to get 1.91 eV.

**Callout (tip):** With $\lambda$ in nm, $E \approx \dfrac{1240}{\lambda}$ eV. Violet, 400 nm: $1240/400 = 3.1$ eV.

**Changes:** `− photon and bar` · `+ working for one red photon` · `+ the 1240 shortcut`

**Metrics:** lam = 650 nm · E = 1.91 eV · N = ? · p = ?

### Step 4 · Big laser, small pointer · predict

**Title:** Whose photons carry more energy?

**Scene:** Two lasers, one above the other. Top (y 120): "1 W red laser" with a dense beam of ten red packets. Bottom (y 300): "1 mW violet pointer" with a sparse beam of three violet packets (shorter drawn wavelength). Both beams end at x 520. On the right, "each photon: ?" by each beam. After the answer: "1.91 eV each", "$3.3 \times 10^{18}$ per second" (top) and "3.11 eV each", "$2.0 \times 10^{15}$ per second" (bottom).

**Body:**

A 1 W red laser, used for light shows, is 1000 times more powerful than a 1 mW violet pointer. Which one's photons carry more energy each?

After the reveal:

<b>The violet pointer's.</b> Each violet photon carries 3.11 eV; each red one only 1.91 eV. The red laser is more powerful because it sends out about 1600 times as many photons each second.

**Callout (warn):** A more powerful light does not make bigger photons. Power = (photons each second) × (energy of each). The energy of each photon depends only on its colour.

**Changes:** `− panels` · `+ 1 W red laser and 1 mW violet pointer` · `~ (after you answer) energy and number of photons for each`

**Metrics:** lam = 650 nm and 400 nm · E = ? (after the answer: 1.91 eV and 3.11 eV) · N = ? · p = ?

**Interaction:** `predict`: "Each photon carries more energy from…" Choices: (a) "the 1 W red laser: it is 1000 times more powerful" (b) "the 1 mW violet pointer" ✔ (c) "both the same: a photon is a photon" (d) "neither has photons: lasers make a smooth beam". Hint for (a): "Power counts all the photons together. Each photon's energy is $hc/\lambda$, set by the colour alone." Hint for (c): "$E = hc/\lambda$: a shorter wavelength gives a bigger photon." Hint for (d): "All light comes in photons, laser light too."

### Step 5 · Counting photons · derive

**Title:** Count the photons from the pointer

**Scene:** The red pointer (`polygon`, x 40–130, y 120–150) with its beam of packets to x 380; a dashed `polygon` box around the beam labelled "photons sent out in 1 s". Under it, in big text: "3 270 000 000 000 000", "photons every second". On the right a `panel` "Red pointer, 1 mW": "Each second: $P = 1.00 \times 10^{-3}$ J", "One photon: $E = 3.06 \times 10^{-19}$ J", "$N = \dfrac{P}{E} = \dfrac{1.00 \times 10^{-3}}{3.06 \times 10^{-19}}$", "$= 3.27 \times 10^{15}$ per second".

**Body:**

The pointer gives out $1.00 \times 10^{-3}$ J each second, and each photon carries $3.06 \times 10^{-19}$ J. So the number each second is <b>$N = \dfrac{P}{E}$</b> $= 3.27 \times 10^{15}$.

That is over three thousand million million photons every second. Each one is so small, and they come so fast, that the beam looks smooth. A brighter beam is more photons, not bigger ones.

**Callout (insight):** Your eyes are close to the limit: in the dark, people can notice a flash of fewer than about 10 photons.

**Changes:** `− the two lasers` · `+ red pointer, with one second of photons boxed` · `+ the count`

**Metrics:** lam = 650 nm · E = 1.91 eV · N = 3.27 × 10¹⁵ per second · p = ?

### Step 6 · Light pushes · insight

**Title:** Photons carry momentum

**Scene:** The pointer on the left (y 170). One red photon packet travels right at y 170 to a mirror (`polygon` rect, x 400–416, y 110–310, "mirror"); a second packet bounces back to the left lower down (y 250). A short `segment` arrow behind the mirror labelled "push". Under the photons: "$p = h/\lambda$". On the right a `panel` "Momentum of light": "$p = \dfrac{E}{c} = \dfrac{h}{\lambda}$", "650 nm: $1.02 \times 10^{-27}$ kg·m/s", "1 mW beam on a mirror:", "$F = 6.7 \times 10^{-12}$ N".

**Body:**

Light has no mass, but Einstein's relativity shows that it still carries momentum: a photon of energy $E$ has <b>$p = \dfrac{E}{c} = \dfrac{h}{\lambda}$</b>. A red photon has $1.02 \times 10^{-27}$ kg·m/s.

When a photon bounces off a mirror, its momentum reverses, so it pushes the mirror. The whole 1 mW beam pushes with $2P/c = 6.7 \times 10^{-12}$ N: tiny, but measured. In 2010 Japan's IKAROS spacecraft sailed through space on sunlight pushing a thin sail.

**Callout (insight):** Keep $p = h/\lambda$ in mind. The next lesson turns it round and asks: does moving matter have a wavelength?

**Changes:** `− the count` · `+ photon bouncing off a mirror` · `+ momentum of a photon`

**Metrics:** lam = 650 nm · E = 1.91 eV · N = 3.27 × 10¹⁵ per second · p = 1.02 × 10⁻²⁷ kg·m/s

### Step 7 · Wave or particle? · explore

**Title:** One photon at a time

**Scene:** Left: a dim lamp (`counter`, small, at x 50, y 220), a barrier (`polygon` rects, x 170–180) with two narrow slits, and a screen seen side on (`segment`, x 300, y 80–360). Right: the screen seen from the front (`polygon` rect, x 380–770, y 70–330, "screen"), with one small square dot for each photon that has landed. The dots follow the double-slit pattern (bright bands 40 units apart, fading out to the sides). Under the screen a caption: "20 photons: dots land at random" · "300 photons: bands start to show" · "3000 photons: bright and dark bands".

**Body:**

Make light so dim that photons pass through two narrow slits one at a time. Each photon lands on the screen as <b>one dot</b>, in one place, like a particle.

Now let thousands land. The dots pile up in bright and dark bands: the <b>interference pattern</b> of a wave. Light travels like a wave and arrives in lumps. It is both.

**Callout (insight):** No one can say where the next photon will land. The wave sets how likely each place is: many land where the wave is strong, none where it cancels.

**Changes:** `− mirror and panel` · `+ two slits and a screen` · `+ photons landing one at a time` · `+ switch: 20, 300 or 3000 photons`

**Metrics:** lam = 650 nm · E = 1.91 eV · N = 20 / 300 / 3000 landed · p = 1.02 × 10⁻²⁷ kg·m/s

**Interaction:** `toggle`: "20 photons", "300 photons", "3000 photons". The dots on the screen and the caption update.

### Step 8 · Your turn · technique

**Title:** A green laser pointer

**Scene:** Two `panel`s. Left, "Worked: red, 650 nm, 1 mW": "$E = hc/\lambda = 3.06 \times 10^{-19}$ J", "$N = \dfrac{1.00 \times 10^{-3}}{3.06 \times 10^{-19}}$", "$= 3.27 \times 10^{15}$ per second". Right, "Your turn: green, 532 nm, 5 mW": "$E = hc/\lambda = ?$", "$N = P/E = ?$". Under both: "$h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^{8}$ m/s" and "5 mW $= 5.00 \times 10^{-3}$ J each second". After the answer the right panel fills in: "$E = 3.74 \times 10^{-19}$ J (2.34 eV)", "$N = \dfrac{5.00 \times 10^{-3}}{3.74 \times 10^{-19}}$", "$= 1.34 \times 10^{16}$ per second".

**Body:**

A green laser pointer gives out 5 mW at 532 nm. Follow the worked example: how many photons does it send out each second? Give your answer in units of $10^{16}$.

After the reveal:

$E = \dfrac{(6.63 \times 10^{-34})(3.00 \times 10^{8})}{532 \times 10^{-9}} = 3.74 \times 10^{-19}$ J.

$N = \dfrac{5.00 \times 10^{-3}}{3.74 \times 10^{-19}} = 1.34 \times 10^{16}$ photons each second: more than the red pointer, because it is 5 times more powerful, even though each green photon carries more energy.

**Changes:** `− slits and screen` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** lam = 532 nm · E = ? (after the answer: 2.34 eV) · N = ? (after the answer: 1.34 × 10¹⁶ per second) · p = —

**Interaction:** `input`: "The pointer sends out … × 10¹⁶ photons each second." Answer 1.34, tolerance 0.03. Hint for 0.267 or 0.27: "That is for 1 mW. This pointer gives out 5 mW: $5.00 \times 10^{-3}$ J each second." Hint for 1340 or 1337: "Change 5 mW into watts first: $5.00 \times 10^{-3}$ W, not 5 W." Any other answer: "Find $E = hc/\lambda$ in joules (use $532 \times 10^{-9}$ m), then divide $5.00 \times 10^{-3}$ J by it."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The red pointer and its beam of photons on the left; a `panel` of rules on the right.

**Body:**

- Light comes in <b>photons</b>, each with energy $E = hf = hc/\lambda$.
- Bluer light has bigger photons. With $\lambda$ in nm, $E \approx 1240/\lambda$ eV.
- A source of power $P$ sends out <b>$N = P/E$</b> photons each second. More power means more photons, not bigger ones.
- A photon carries momentum <b>$p = h/\lambda$</b>, so light can push.
- Light travels like a wave and arrives in lumps: single photons build up an interference pattern.

**Callout (next):** Next: if light waves come as particles with $p = h/\lambda$, could particles such as electrons come as waves?

**Changes:** `− panels` · `+ recap card`

**Metrics:** lam = 650 nm · E = 1.91 eV · N = 3.27 × 10¹⁵ per second · p = 1.02 × 10⁻²⁷ kg·m/s

## Recap

- $E = hf = hc/\lambda$; $h = 6.63 \times 10^{-34}$ J s.
- $E$ in eV $\approx 1240/\lambda$ in nm.
- Photons each second: $N = P/E$.
- Photon momentum: $p = E/c = h/\lambda$.
- Light is both a wave (where it goes) and particles (how it arrives).

## Practice

1. Find the energy of one photon of 500 nm light, in joules and in eV. — **Answer:** $3.98 \times 10^{-19}$ J, 2.49 eV — _Why:_ $E = hc/\lambda = (6.63 \times 10^{-34})(3.00 \times 10^{8}) / (500 \times 10^{-9}) = 3.98 \times 10^{-19}$ J; divide by $1.60 \times 10^{-19}$: 2.49 eV.
2. An FM radio station broadcasts at 100 MHz. What is the energy of one of its photons? — **Answer:** $6.63 \times 10^{-26}$ J (about $4 \times 10^{-7}$ eV) — _Why:_ $E = hf = 6.63 \times 10^{-34} \times 1.00 \times 10^{8}$; radio photons are tiny, so radio waves never knock out electrons.
3. An LED bulb gives out 3.0 W of light, roughly all at 550 nm. How many photons does it send out each second? — **Answer:** $8.3 \times 10^{18}$ — _Why:_ $E = hc/\lambda = 3.62 \times 10^{-19}$ J; $N = 3.0 / 3.62 \times 10^{-19} = 8.3 \times 10^{18}$.
4. A dentist's X-ray has a wavelength of 0.10 nm. Find the photon energy in eV. — **Answer:** about $1.24 \times 10^{4}$ eV (12 keV) — _Why:_ $E \approx 1240 / 0.10 = 12\,400$ eV; from $hc/\lambda = 1.99 \times 10^{-15}$ J, $12\,400$ eV. Thousands of times a visible photon's energy, which is why X-rays can harm cells.
5. A 2.0 mW violet laser (405 nm) shines on a black card that absorbs all of it. How many photons hit the card each second, and what force does the light exert? — **Answer:** $4.1 \times 10^{15}$ per second; $6.7 \times 10^{-12}$ N — _Why:_ $E = hc/\lambda = 4.91 \times 10^{-19}$ J, so $N = 2.0 \times 10^{-3} / 4.91 \times 10^{-19} = 4.07 \times 10^{15}$. Each brings $p = h/\lambda = 1.64 \times 10^{-27}$ kg·m/s, so $F = Np = 6.7 \times 10^{-12}$ N (the same as $P/c$).

## Visuals needed

- `laser` (new, for kit `physics-2d`): a small box that sends out a beam. Until then: `polygon` rect with a `text` label.
- `wave` (photon packet): a short sine wave times a hump, drawn along a beam in the light's colour, wavelength in proportion to the real one. Until then: `plot` on a scene-unit frame, as in `photoelectric-effect`.
- Energy bar: `polygon` rect on a base `segment`, with tick labels in eV.
- `mirror`: `polygon` rect, with a `segment` arrow for the push.
- `doubleSlit` (new): two slits in a barrier and a screen seen side on and from the front, with landing dots that follow $\cos^2$ fringes inside a fading envelope. Until then: `polygon` rects, a `segment` screen and one `plot` that draws every dot as a tiny square (seeded random, so the dots stay put between views).
- `panel` for the working, the worked example and the rules.

## Next up

`matter-waves`: photons, which travel as waves, carry momentum $p = h/\lambda$; de Broglie turned this round to give every moving particle a wavelength, $\lambda = h/p$.
