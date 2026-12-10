---
id: bohr-model
module: 15-quantum
title: Bohr's atom and line spectra
summary: Hydrogen glows in just four sharp colours, and a planet-like atom should collapse in a split second. Bohr's rule fixes both, and predicts the colours.
level: advanced
minutes: 10
requires: [photons, centripetal-force, coulombs-law]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Bohr's atom and line spectra

## Why this matters

Neon signs, sodium street lamps and the colours of fireworks all come from atoms giving out light of a few exact colours. In 1913 Niels Bohr explained why, starting with hydrogen, the simplest atom. His model also explained why atoms don't collapse, and it predicted hydrogen's colours from nothing but known constants.

## Goals

1. Explain why a planet-like atom with an orbiting electron should collapse (ticks at step 2)
2. Use Bohr's rule (a whole number of electron waves round each orbit) to find which orbits are allowed (ticks at step 3)
3. Find the radius and energy of each level: $r_n = n^2 \times 0.053$ nm, $E_n = -13.6\ \text{eV}/n^2$ (ticks at step 4)
4. Find the wavelength of the photon given out when the electron drops between levels (ticks at step 7)

## Misconceptions this lesson fixes

- **The electron circles the nucleus for ever, like a planet round the Sun** → a circling charge gives off waves, loses energy and should spiral in within about $10^{-11}$ s (step 2).
- **The electron can orbit at any distance** → only orbits with a whole number of electron waves round them are allowed (step 3).
- **Energy levels are evenly spaced, so every one-level drop gives the same colour** → 3 → 2 gives 1.89 eV (red), 2 → 1 gives 10.2 eV (ultraviolet) (step 6).
- **A negative energy means something has gone wrong** → the minus sign means the electron is trapped; 13.6 eV frees it from $n = 1$ (step 4).

## Metrics (HUD)

| key | label        | meaning                                            |
| --- | ------------ | -------------------------------------------------- |
| n   | Level        | the electron's level $n$ (or the drop, e.g. 3 → 2) |
| r   | Orbit radius | radius of the orbit, nm                            |
| E   | Energy       | energy of the level, eV ($0$ = electron just free) |
| lam | Photon       | wavelength of the photon given out in a drop, nm   |

Constants (as in the earlier lessons): $h = 6.63 \times 10^{-34}$ J s, $e = 1.60 \times 10^{-19}$ C, $c = 3.00 \times 10^8$ m/s, $k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$, electron mass $m = 9.11 \times 10^{-31}$ kg. Checked (python): $r_1 = h^2/(4\pi^2 k m e^2) = 5.30 \times 10^{-11}$ m $= 0.053$ nm; $v_1 = 2\pi k e^2/h = 2.18 \times 10^6$ m/s; $E_1 = -2\pi^2k^2me^4/h^2 = -2.17 \times 10^{-18}$ J $= -13.57$ eV (measured 13.6 eV; the lesson uses 13.6); $KE_1 = 13.57$ eV, $PE_1 = -27.1$ eV. De Broglie wavelength in orbit 1: $h/mv_1 = 0.333$ nm $= 2\pi r_1$. Radii $n^2 \times 0.053$ nm: 0.053, 0.212, 0.477, 0.848, 1.33, 1.91 nm. Levels $-13.6/n^2$: −13.6, −3.40, −1.51, −0.85, −0.54, −0.38 eV. $hc = 1.989 \times 10^{-25}$ J m, i.e. 1243 eV nm. Drops to $n = 2$ (with the exact levels): 3 → 2 1.889 eV → 658 nm (measured 656); 4 → 2 2.550 eV → 487.5, shown as 488 nm (486); 5 → 2 2.856 eV → 435 nm (434); 6 → 2 3.022 eV → 411 nm (410). 2 → 1 10.2 eV → 122 nm; 3 → 1 12.09 eV $= 1.934 \times 10^{-18}$ J → 102.8 nm ≈ 103 nm (measured 102.6); 4 → 3 0.661 eV → 1880 nm. Worked 5 → 2 with rounded levels: $3.40 - 0.54 = 2.86$ eV $= 4.58 \times 10^{-19}$ J → $4.35 \times 10^{-7}$ m. Classical spiral-in time from 0.053 nm: $1.6 \times 10^{-11}$ s. 10.2 / 1.89 = 5.4.

## Storyboard

### Step 1 · Hydrogen's colours · problem

**Title:** Why does hydrogen glow in only four colours?

**Scene:** Left: a glowing hydrogen tube (`polygon` rect x 55–91, y 120–300, tone `unknown`, with metal caps), "hydrogen tube" under it. A beam runs through a small prism (`polygon` triangle, "prism") and an arrow points right. Two spectrum strips (x 300–740, 400–700 nm across): on top "filament bulb: every colour", a full rainbow of coloured `polygon` bands; below "hydrogen: four lines", a dark strip with four thin coloured lines at 656 (red), 486 (blue-green), 434 (blue) and 410 nm (violet), with their numbers under them and "wavelength (nm)". At the bottom: "Why only these four?" in tone `unknown`.

**Body:**

Pass an electric current through hydrogen gas in a thin glass tube and it glows pinkish-purple. Spread that light out with a prism and you don't get a rainbow. You get <b>four sharp lines</b>: red, blue-green, blue and violet.

A hot filament bulb gives every colour. Every hydrogen tube in the world gives exactly the same four wavelengths: 656, 486, 434 and 410 nm. <b>Why these, and nothing in between?</b>

**Callout (concept):** A pattern of separate bright lines like this is a <b>line spectrum</b>. 1 nm (nanometre) is $10^{-9}$ m.

**Changes:** `+ glowing hydrogen tube and prism` · `+ rainbow from a bulb` · `+ hydrogen's four lines`

**Metrics:** n = ? · r = ? · E = ? · lam = ?

### Step 2 · A planet atom? · predict

**Title:** What should happen to a circling electron?

**Scene:** The tube and strips go. Rutherford's atom: a nucleus (`counter`, tone `error`, "+") at (220, 225), the electron's circular path (dashed `circle`, r 110) and the electron (`counter`, blue, "−") at (330, 225) with a velocity arrow up ("v") and a force arrow towards the nucleus ("F"). Right: "Rutherford's atom (1911)", "moving in a circle = accelerating", "accelerating charges give off waves", "What happens?". After the answer: a spiral (`plot`, tone `error`) from the electron into the nucleus, and on the right "spirals in within about $10^{-11}$ s", "giving a smear of colours", "atoms would not last".

**Body:**

In Rutherford's picture of the atom, a tiny positive nucleus sits at the centre and the electron circles it like a planet round the Sun. The electric pull (Coulomb's law) provides the centripetal force.

But an electron moving in a circle is accelerating, and an accelerating charge gives off electromagnetic waves. That is how a radio aerial sends signals. What should happen to the electron?

After the reveal:

The physics of 1911 says the electron loses energy all the time, so it <b>spirals into the nucleus</b> within about $10^{-11}$ s, giving out a smear of every colour as it goes.

So atoms should not last, and their light should be a rainbow. Yet atoms are stable, and hydrogen gives four sharp lines. Something new was needed.

**Changes:** `− hydrogen tube and spectra` · `+ Rutherford's atom: nucleus, electron, velocity and force` · `~ (after you answer) the electron spirals in`

**Metrics:** n = ? · r = ? · E = ? · lam = ?

**Interaction:** `predict`: "The circling electron gives off waves, so…" Choices: (a) "it circles for ever, like the Moon round Earth" (b) "it spirals into the nucleus in a split second" ✔ (c) "it flies away from the nucleus" (d) "it gives out four sharp colours and stays put". Hint for (a): "The Moon carries no charge and gives off no waves. The electron does, so it keeps losing energy." Hint for (c): "Losing energy makes it fall inwards, the way a satellite dragged by air drops lower." Hint for (d): "Giving off waves means losing energy, so it can't stay put. And as it moves in, its light would change smoothly: a smear, not lines."

### Step 3 · Waves round a loop · explore

**Title:** Bohr's rule: the electron wave must join up

**Scene:** The spiral and arrows go; the nucleus stays, now small at (230, 225). An electron wave wrapped round a circle (`plot`: radius $20N^2$ scene units, so orbit 1 is 20 units, wobbling in and out $N$ times), with the plain circle dashed underneath. A slider sets $N$, the number of electron waves round the orbit, from 1 to 3 in quarters. When $N$ is whole, the wave joins up (tone `result`); otherwise its ends don't meet (tone `error`) and a short red dashed gap shows the mismatch. Right: "2 whole waves" / "the wave joins up" / "allowed orbit: n = 2" and "radius 0.212 nm", or "2.5 waves" / "the ends don't meet" / "not allowed: it cancels itself"; at the bottom, "drawn to scale".

**Body:**

In 1913 Niels Bohr made a bold rule: the electron can circle only in <b>certain orbits</b>, and while it does, it gives off no light. About ten years later de Broglie's matter waves showed why.

The electron is also a wave. A wave going round a loop must join up with itself, so the circumference must hold a <b>whole number</b> of wavelengths: $2\pi r = n\lambda$. In between, the wave would cancel itself out. Drag the slider and watch.

**Callout (concept):** The whole number $n = 1, 2, 3, \ldots$ labels the orbit. It is called the principal quantum number.

**Changes:** `− spiral, arrows and Rutherford labels` · `+ electron wave round an orbit` · `+ slider: waves round the orbit`

**Metrics:** n = 1 · r = 0.053 nm · E = ? · lam = ? (live: whole $N$ → n = N, r = $N^2 \times 0.053$ nm; otherwise n = not allowed, r = —)

**Interaction:** `slider`: waves round the orbit, 1 to 3, step 0.25, starts at 1. The wave, the orbit size, the verdict and the metrics update.

### Step 4 · Sizes and energies · derive

**Title:** Work out the orbits

**Scene:** The wave goes. Left: the nucleus at (210, 225) with orbits $n = 1, 2, 3$ drawn to scale as `circle`s of radius 20, 80 and 180 (labels "n = 1", "n = 2", "n = 3"). Right: a `panel` (x 410–780) "Two facts fix each orbit": "Pull = centripetal: $\tfrac{ke^2}{r^2} = \tfrac{mv^2}{r}$", "Waves fit: $2\pi r = n\lambda = \tfrac{nh}{mv}$", "$r_n = \tfrac{n^2h^2}{4\pi^2kme^2} = n^2 \times 0.053$ nm", "$KE = \tfrac{ke^2}{2r}$, $PE = -\tfrac{ke^2}{r}$", "$E_n = KE + PE = -\tfrac{ke^2}{2r_n}$", "$E_n = -\tfrac{13.6}{n^2}$ eV".

**Body:**

Two facts fix each orbit. The electric pull is the centripetal force. And the wave must fit, with $\lambda = \tfrac{h}{mv}$. Take $v$ from the second and put it in the first, and you get the radius: <b>$r_n = n^2 \times 0.053$ nm</b>. Orbit 2 is 4 times as wide as orbit 1; orbit 3 is 9 times.

The energy is kinetic plus electric potential energy. The kinetic energy cancels half of the (negative) potential energy, leaving <b>$E_n = -\tfrac{13.6\ \text{eV}}{n^2}$</b>: −13.6 eV, −3.40 eV, −1.51 eV, and so on.

The minus sign means the electron is trapped. You must give it 13.6 eV to pull it free from orbit 1, exactly hydrogen's measured ionisation energy.

**Callout (insight):** Put in $k$, $h$, $e$ and $m = 9.11 \times 10^{-31}$ kg (units cancel to metres): $r_1 = 5.3 \times 10^{-11}$ m and $E_1 = -13.57$ eV. Bohr built the atom from known constants, and it matched experiment.

**Changes:** `− electron wave and slider` · `+ orbits 1, 2 and 3 to scale` · `+ working: radius and energy`

**Metrics:** n = 1 · r = 0.053 nm · E = −13.6 eV · lam = ?

### Step 5 · Jumps make light · explore

**Title:** Fall down a level, give out a photon

**Scene:** The orbits and panel go. Left: an energy ladder (level lines x 90–330, 105 scene units per eV, 0 eV at y 40): $n = 2$ (y 397), 3 (199), 4 (129), 5 (97), 6 (80), with "n = …" on the left and "−3.40 eV", "−1.51 eV", "−0.85 eV" and "0 eV (free)" on the right. Four downward arrows (x 150, 195, 240, 285) from levels 3, 4, 5 and 6 to level 2; the chosen one is bold in its colour, the others faint. Right: the drop ("3 → 2"), "$\Delta E = 1.89$ eV", "$\lambda = \tfrac{hc}{\Delta E} = 658$ nm", "red light", "measured: 656 nm", and a dark hydrogen strip (x 420–760) where the chosen line glows and the other three are faint, with its wavelength under it. A slider picks the starting level.

**Body:**

Bohr's second rule: the electron can <b>jump</b> from a higher level to a lower one. The energy it loses leaves as one photon: $hf = E_{upper} - E_{lower}$.

Drag the slider to choose the starting level, and drop to $n = 2$. Each drop has one exact energy, so one exact wavelength, $\lambda = \tfrac{hc}{\Delta E}$. These are hydrogen's four lines.

**Callout (tip):** Our rounded constants give 658 nm; the measured line is at 656 nm, a 0.3% difference. That is how well Bohr's simple model works for hydrogen.

**Changes:** `− orbits and working` · `+ energy ladder with four drops` · `+ hydrogen spectrum` · `+ slider: starting level`

**Metrics:** n = 3 → 2 · r = 0.477 → 0.212 nm · E = −1.51 → −3.40 eV · lam = 658 nm (live: 4 → 2: 0.848 → 0.212 nm, −0.85 → −3.40 eV, 488 nm; 5 → 2: 1.33 → 0.212 nm, −0.54 → −3.40 eV, 435 nm; 6 → 2: 1.91 → 0.212 nm, −0.38 → −3.40 eV, 411 nm)

**Interaction:** `slider`: starting level 3 to 6, step 1, starts at 3. The bold arrow, the readout, the glowing line and the metrics update.

### Step 6 · Down to the bottom · predict

**Title:** From $n = 2$ down to $n = 1$

**Scene:** The full ladder from −13.6 eV (24 scene units per eV): $n = 1$ (y 386), 2 (142), 3 (96) and the crowded higher levels, with energies on the right. A red arrow 3 → 2 (x 160) and an arrow 2 → 1 (x 250, muted, "?"). Right: "3 → 2: 1.89 eV", "red light, 658 nm", and "2 → 1: ? eV", "?". After the answer the 2 → 1 arrow turns violet (tone `unknown`) and the right side reads "2 → 1: 10.2 eV", "ultraviolet, 122 nm", "over 5 times the energy".

**Body:**

A drop from $n = 3$ to $n = 2$ gives red light. Now the electron drops from $n = 2$ to $n = 1$: again one level down. What comes out?

After the reveal:

$\Delta E = -3.40 - (-13.6) = 10.2$ eV, over 5 times as much, so $\lambda = \tfrac{hc}{\Delta E} = 122$ nm: <b>ultraviolet</b>, which you can't see.

Every drop to $n = 1$ is ultraviolet, and drops to $n = 3$ are infrared. Only drops to $n = 2$ give visible light, which is why the tube showed four lines.

**Callout (warn):** The levels get <b>closer together</b> as you go up. Don't count levels: the size of the energy gap decides the photon's colour, and the biggest gaps are at the bottom.

**Changes:** `− hydrogen spectrum and slider` · `~ ladder stretched to show n = 1` · `+ drops 3 → 2 and 2 → 1`

**Metrics:** n = 2 → 1 · r = 0.212 → 0.053 nm · E = −3.40 → −13.6 eV · lam = ? (after the answer: 122 nm)

**Interaction:** `predict`: "Dropping from n = 2 to n = 1 gives…" Choices: (a) "red light again: it is also a one-level drop" (b) "ultraviolet you can't see: 10.2 eV" ✔ (c) "infrared: the bottom levels are the weakest". Hint for (a): "The levels are not evenly spaced. The gap from 2 to 1 is 10.2 eV, over 5 times the 1.89 eV of 3 → 2." Hint for (c): "The bottom gap is the biggest, so its photon has the most energy and the shortest wavelength."

### Step 7 · Your turn · technique

**Title:** The photon from 3 → 1

**Scene:** Two `panel`s. Left, "Worked: 5 → 2": "$\Delta E = -0.54 - (-3.40) = 2.86$ eV", "$= 2.86 \times 1.60 \times 10^{-19} = 4.58 \times 10^{-19}$ J", "$\lambda = \tfrac{hc}{\Delta E} = 4.35 \times 10^{-7}$ m", "$= 435$ nm, blue (measured 434)". Right, "Your turn: 3 → 1": "$\Delta E = ?$", "$\lambda = ?$". Under both: "$h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^{8}$ m/s, $e = 1.60 \times 10^{-19}$ C" and "$E_1 = -13.6$, $E_2 = -3.40$, $E_3 = -1.51$, $E_5 = -0.54$ (eV)". After the answer the right panel fills in: "$\Delta E = -1.51 - (-13.6) = 12.09$ eV", "$= 1.93 \times 10^{-18}$ J", "$\lambda = 1.03 \times 10^{-7}$ m $= 103$ nm", "ultraviolet (measured 103)".

**Body:**

On the left is the working for the drop from $n = 5$ to $n = 2$. Follow the same steps for a drop from $n = 3$ all the way to $n = 1$. What is the photon's wavelength, in nm?

After the reveal:

$\Delta E = -1.51 - (-13.6) = 12.09$ eV $= 1.93 \times 10^{-18}$ J.

$\lambda = \tfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{1.93 \times 10^{-18}} = 1.03 \times 10^{-7}$ m $= 103$ nm, in the ultraviolet. The measured line is at 103 nm too.

**Callout (concept):** Bohr's model works for hydrogen and other atoms with one electron, but not for atoms with more. Later lessons replace orbits with clouds of probability; the energy levels stay.

**Changes:** `− ladder` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** n = 3 → 1 · r = 0.477 → 0.053 nm · E = −1.51 → −13.6 eV · lam = ? (after the answer: 103 nm)

**Interaction:** `input`: "The photon's wavelength is … nm." Answer 103, tolerance 1. Hint for 658: "That is the drop to $n = 2$. This time the electron falls all the way to $n = 1$, at −13.6 eV." Hint for 82: "Subtract the energies: $-1.51 - (-13.6) = 12.09$ eV, not 15.11 eV." Hint for 91: "That is the photon that frees the electron completely (13.6 eV). Use the $n = 3$ level, −1.51 eV." Any other answer: "Find $\Delta E = E_3 - E_1$ in eV, change it to joules (× $1.60 \times 10^{-19}$), then $\lambda = hc/\Delta E$. Give it in nm."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The energy ladder from step 5 on the left, with all four drops to $n = 2$ in their colours; a `panel` of rules on the right.

**Body:**

- A planet-like atom would collapse. Bohr: the electron stays only in <b>allowed orbits</b>, and gives off no light while it is in one.
- Allowed orbits hold a whole number of electron waves, $2\pi r = n\lambda$, so $r_n = n^2 \times 0.053$ nm.
- Hydrogen's energy levels are <b>$E_n = -\tfrac{13.6\ \text{eV}}{n^2}$</b>; 13.6 eV frees the electron from $n = 1$.
- A drop between levels gives one photon: $\tfrac{hc}{\lambda} = E_{upper} - E_{lower}$.
- Drops to $n = 2$ give the four visible lines; drops to $n = 1$ give ultraviolet.

**Callout (next):** Next: atoms absorb light as well as give it out. Why does sunlight have dark lines, and how does a laser make light where every photon is a twin?

**Changes:** `− panels` · `+ ladder with the four visible drops` · `+ rules`

**Metrics:** n = 3, 4, 5, 6 → 2 · r = — · E = −3.40 eV · lam = 658, 488, 435, 411 nm

## Recap

- Rutherford's planet atom should collapse in about $10^{-11}$ s.
- Allowed orbits: $2\pi r = n\lambda$; $r_n = n^2 \times 0.053$ nm.
- Energy levels: $E_n = -13.6\ \text{eV}/n^2$.
- Photon from a drop: $hf = hc/\lambda = E_{upper} - E_{lower}$.
- Visible lines: drops to $n = 2$ (656, 486, 434, 410 nm measured).

## Practice

1. Find the energy and the radius of the $n = 4$ level of hydrogen. — **Answer:** −0.85 eV; 0.85 nm — _Why:_ $E_4 = -13.6/16 = -0.85$ eV; $r_4 = 16 \times 0.053 = 0.848$ nm.
2. How much energy frees the electron from the $n = 2$ level? — **Answer:** 3.40 eV — _Why:_ it must be lifted from −3.40 eV to 0.
3. Find the wavelength of the photon from the drop 6 → 2. What colour is it? — **Answer:** 411 nm, violet — _Why:_ $\Delta E = 13.6/4 - 13.6/36 = 3.40 - 0.378 = 3.02$ eV $= 4.84 \times 10^{-19}$ J; $\lambda = hc/\Delta E = 4.11 \times 10^{-7}$ m (measured 410 nm).
4. An electron is in an orbit of radius 0.477 nm. Which level is it in, and what is its energy? — **Answer:** $n = 3$, −1.51 eV — _Why:_ $n^2 = 0.477 / 0.053 = 9$, so $n = 3$; $E_3 = -13.6/9 = -1.51$ eV.
5. In orbit 1 the electron moves at $2.18 \times 10^6$ m/s. Find its de Broglie wavelength and compare it with the orbit's circumference. — **Answer:** both 0.333 nm — _Why:_ $\lambda = h/mv = 6.63 \times 10^{-34} / (9.11 \times 10^{-31} \times 2.18 \times 10^6) = 3.34 \times 10^{-10}$ m; $2\pi r_1 = 2\pi \times 0.053$ nm $= 0.333$ nm. Exactly one wave fits: $n = 1$.

## Visuals needed

- `atom` (new, for kit `physics-2d`): a nucleus with circular orbits drawn to scale, an electron with velocity and force arrows, and an optional spiral. Until then: `counter`s, `circle`s, `segment` arrows and a `plot` spiral.
- `wave` (round a loop): a sine wave wrapped round a circle, $r(\theta) = R + A\cos(N\theta)$, open and red when $N$ is not whole. Until then: `plot` on a scene-unit frame.
- `energyLadder` (new): horizontal level lines at heights proportional to energy, labels on both sides, and downward arrows coloured by the photon's wavelength. Until then: `segment`s and `text`.
- `spectrum` (new): a strip from 400 to 700 nm, either a full rainbow or dark with bright lines. Until then: `polygon` rects.
- `panel` for the derivation, the worked example and the rules.

## Next up

`energy-levels-and-lasers`: the same ladder explains why gases absorb exactly the colours they emit, and how a laser makes trillions of identical photons.
