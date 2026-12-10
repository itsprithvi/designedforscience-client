---
id: bohr-model
module: 08-atomic-structure
title: "Bohr's atom: energy levels"
summary: Hydrogen's four lines crowd closer and closer together, and a planet-like atom should collapse. Bohr's energy levels explain both, and predict every line.
level: intermediate
minutes: 10
requires: [line-spectra]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Bohr's atom: energy levels

## Why this matters

Hydrogen glows in four sharp lines, and they crowd closer together towards the violet end. In 1913 Niels Bohr found the reason: the electron in a hydrogen atom can only sit on certain energy levels, and each line is a jump between two of them. His model gives the energy of each level and predicts the wavelength of every line, and it explains why hydrogen needs exactly 1312 kJ/mol to lose its electron.

## Goals

1. Explain why a planet-like atom, with an electron circling like a planet, should collapse (ticks at step 2)
2. State Bohr's rules and find the radius of each orbit, $r_n = 52.9n^2$ pm (ticks at step 3)
3. Find the energy of each level, $E_n = -\tfrac{2.18 \times 10^{-18}}{n^2}$ J, and say why it is negative (ticks at step 4)
4. Find the wavelength of the photon given out when the electron drops between levels (ticks at step 7)

## Misconceptions this lesson fixes

- **The electron circles the nucleus for ever, like a planet** → a circling charge gives off light, loses energy and should spiral into the nucleus in a split second (step 2).
- **The electron can orbit at any distance** → only orbits with $n = 1, 2, 3, \ldots$ are allowed, with radii in the ratio 1 : 4 : 9 : 16 (step 3).
- **A negative energy is impossible** → zero is the electron pulled free; a trapped electron has less energy than that, so its energy is negative (step 4).
- **Energy levels are evenly spaced, so every one-level drop gives the same colour** → 3 → 2 gives red light, 2 → 1 gives ultraviolet with over 5 times the energy (step 6).

## Metrics (HUD)

| key | label        | meaning                                            |
| --- | ------------ | -------------------------------------------------- |
| n   | Level        | the electron's level $n$ (or the drop, e.g. 3 → 2) |
| r   | Orbit radius | radius of Bohr's orbit, pm (1 pm $= 10^{-12}$ m)   |
| E   | Energy       | energy of the level, J (0 = electron pulled free)  |
| lam | Photon       | wavelength of the photon given out in a drop, nm   |

Constants as in "Fingerprints of light": $h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^8$ m/s, $hc = 1.989 \times 10^{-25}$ J m, $N_A = 6.02 \times 10^{23}$ /mol. Bohr's values for hydrogen: $r_n = 52.9n^2$ pm, $E_n = -2.18 \times 10^{-18}/n^2$ J. Checked (python): radii 52.9, 212, 476, 846 pm; levels (× $10^{-19}$ J) $-21.8$, $-5.45$, $-2.42$, $-1.36$, $-0.872$, $-0.606$. Drops to $n = 2$ with these rounded levels: 3 → 2 $3.03 \times 10^{-19}$ J → 656 nm (measured 656); 4 → 2 $4.09$ → 486 nm (486); 5 → 2 $4.578 \approx 4.58$ → 434 nm (434); 6 → 2 $4.844 \approx 4.84$ → 411 nm (410). 2 → 1: $16.35 \times 10^{-19}$ J → 122 nm; 16.35 / 3.03 = 5.4. 3 → 1: $19.38 \times 10^{-19}$ J $= 1.94 \times 10^{-18}$ J → 103 nm (measured 103). 4 → 3: $1.06 \times 10^{-19}$ J → 1876 nm $\approx 1.88 \times 10^3$ nm. Free from $n = 1$: 91 nm. $2.18 \times 10^{-18} \times 6.02 \times 10^{23} = 1.312 \times 10^6$ J $= 1312$ kJ/mol (hydrogen's measured first ionisation energy: 1312 kJ/mol). $2.18 \times 10^{-18} / hc = 1.096 \times 10^7$ m⁻¹ (Rydberg constant $R_H = 1.097 \times 10^7$ m⁻¹). Gaps between the visible lines: 656 − 486 = 170, 486 − 434 = 52, 434 − 410 = 24 nm.

## Storyboard

### Step 1 · Crowding lines · problem

**Title:** Why do hydrogen's lines crowd together?

**Scene:** Hydrogen's emission `spectrum` (x 100–700, y 140–210, scale every 50 nm) with lines at 656, 486, 434 and 410 labelled above, "hydrogen glowing" under it. Below it (y 300), three double arrows (`segment`) between neighbouring lines with "170 nm", "52 nm" and "24 nm" under them. Bottom: "Why only these, and why closer and closer?" (y 395, tone `unknown`). Top: "hydrogen's line spectrum" (y 60).

**Body:**

In "Fingerprints of light" you saw that hydrogen glows in four sharp lines: 656, 486, 434 and 410 nm. Look at the gaps between them: 170 nm, then 52 nm, then 24 nm. The lines <b>crowd closer and closer</b> towards the violet end.

In 1885 a Swiss teacher, Johann Balmer, found a formula that fits all four lines. But nobody knew why it worked. <b>What inside the atom makes this pattern?</b>

**Callout (concept):** Each line is photons of one energy, given out when the electron drops from one energy level to a lower one.

**Changes:** `+ hydrogen's four lines` · `+ the gaps between them`

**Metrics:** n = ? · r = ? · E = ? · lam = 656, 486, 434, 410 nm

### Step 2 · A planet atom? · predict

**Title:** What should happen to a circling electron?

**Scene:** The spectrum goes. Rutherford's atom: a nucleus (`counter`, tone `error`, "+") at (220, 225), the electron's path (dashed `circle`, r 110) and the electron (`counter`, blue) at (330, 225), with a velocity arrow up ("v") and a pull arrow towards the nucleus ("pull"). Right: "Rutherford's atom (1911)" (y 110), "a moving charge that changes direction" (y 180), "gives off light, losing energy" (y 220), "What happens?" (y 290, tone `unknown`). After the answer: a spiral (`plot`, tone `error`) from the electron into the nucleus, and on the right "spirals into the nucleus", "in about $10^{-11}$ s", "atoms would not last".

**Body:**

Rutherford found a tiny positive nucleus with electrons around it. The simplest picture: the electron circles the nucleus like a planet round the Sun, held by the pull between opposite charges.

But a charged particle that keeps changing direction gives off light, and light carries energy away. What should happen to the circling electron?

After the reveal:

The electron should lose energy all the time and <b>spiral into the nucleus</b>, in about $10^{-11}$ s, giving out a smear of every colour as it goes.

Real atoms last for ever and give sharp lines. The planet picture must be wrong.

**Changes:** `− hydrogen's spectrum` · `+ Rutherford's atom with the electron's speed and pull` · `~ (after you answer) the electron spirals in`

**Metrics:** n = ? · r = ? · E = ? · lam = ?

**Interaction:** `predict`: "The circling electron gives off light, so it…" Choices: (a) "circles for ever, like the Moon round Earth" (b) "spirals into the nucleus in a split second" ✔ (c) "flies away from the nucleus" (d) "gives out four sharp lines and stays put". Hint for (a): "The Moon has no charge and gives off no light. The electron does, so it keeps losing energy." Hint for (c): "Losing energy makes it fall inwards, not fly away." Hint for (d): "Giving off light means losing energy, so it can't stay put. Its colour would change smoothly as it fell: a smear, not lines."

### Step 3 · Allowed orbits · explore

**Title:** Bohr's rule: only certain orbits

**Scene:** The spiral and arrows go. Left: the nucleus (`counter`, small, at (230, 225)) with Bohr's orbits $n = 1$ to 4 drawn to scale (`circle`s, radius $12n^2$: 12, 48, 108, 192), numbered "1" to "4" on their lower right; the chosen orbit is green (tone `result`) with the electron on it, the others faint. Right: "Bohr's rules (1913)" (y 60), "only certain orbits are allowed" (y 100), "no light while in an orbit" (y 135), then "orbit $n = 2$" (y 215), "$r = 2^2 \times 52.9 = 212$ pm" (y 255), "drawn to scale" (y 400). A slider picks $n$.

**Body:**

In 1913 Niels Bohr made two bold rules. The electron can move only in <b>certain orbits</b>, numbered $n = 1, 2, 3, \ldots$ outwards. And while it stays in one, it gives off <b>no light</b>, so it doesn't spiral in.

Each orbit has its own size: $r_n = 52.9n^2$ pm. Orbit 2 is 4 times as wide as orbit 1; orbit 3 is 9 times. Drag the slider to move the electron between orbits.

**Callout (concept):** The whole number $n$ is the <b>principal quantum number</b>. It numbers the shells you met in "Electrons in shells": $n = 1$ is the first shell. 1 pm (picometre) is $10^{-12}$ m.

**Changes:** `− spiral, arrows and Rutherford labels` · `+ orbits 1 to 4 to scale` · `+ Bohr's rules` · `+ slider: orbit n`

**Metrics:** n = 2 · r = 212 pm · E = ? · lam = ? (live: 1 → 52.9 pm; 3 → 476 pm; 4 → 846 pm)

**Interaction:** `slider`: orbit $n$, 1 to 4, step 1, starts at 2. The electron, the green orbit, the radius line and the metrics update.

### Step 4 · Energy levels · derive

**Title:** The energy of each level

**Scene:** The orbits go. Left: an energy ladder drawn to scale (`segment`s, x 80–300, $y = 50 + 350/n^2$): $n = 1$ (y 400), 2 (138), 3 (89) and the crowded higher levels, a dashed line at y 50 for 0. Labels "n = 1", "n = 2", "n = 3", "4, 5, …" on the left; "−21.8", "−5.45", "−2.42" and "0 (free)" on the right; "energies in units of $10^{-19}$ J" under the ladder (y 425). Right: a `panel` (x 400–780, y 40) "Bohr's energy levels": "$E_n = -\tfrac{2.18 \times 10^{-18}}{n^2}$ J", "$E_1 = -2.18 \times 10^{-18}$ J", "$E_2 = -5.45 \times 10^{-19}$ J", "$E_3 = -2.42 \times 10^{-19}$ J", "0 = the electron pulled free", "per mole: $2.18 \times 10^{-18} \times N_A = 1312$ kJ".

**Body:**

Bohr worked out the energy of the electron in each orbit: <b>$E_n = -\tfrac{2.18 \times 10^{-18}}{n^2}$ J</b>. So $E_1 = -2.18 \times 10^{-18}$ J, $E_2$ is a quarter of that, $E_3$ a ninth. The levels crowd together as $n$ grows.

Why negative? Zero is chosen as the energy of an electron pulled right away from the nucleus. A trapped electron has less energy than a free one, so its energy is <b>below zero</b>. To free it from $n = 1$ you must give it $2.18 \times 10^{-18}$ J.

**Callout (insight):** For a mole of hydrogen atoms that is $2.18 \times 10^{-18} \times 6.02 \times 10^{23} = 1312$ kJ: exactly hydrogen's measured ionisation energy, 1312 kJ/mol.

**Changes:** `− orbits` · `+ energy ladder to scale` · `+ working: the energy levels`

**Metrics:** n = 1 · r = 52.9 pm · E = −2.18 × 10⁻¹⁸ J · lam = ?

### Step 5 · Jumps make light · explore

**Title:** Drop a level, give out a photon

**Scene:** The ladder zooms in on levels 2 to 6 (`segment`s, x 100–320, $y = 70 + 1300/n^2$: 395, 214, 151, 122, 106), the 0 line dashed at y 70. "energies in units of $10^{-19}$ J" (y 40); "−5.45", "−2.42", "−1.36" and "0" on the right. Four downward arrows (x 150, 195, 240, 285) from levels 3, 4, 5, 6 to level 2: the chosen one bold in its colour, the others faint. Right: "3 → 2" (y 60), "$\Delta E = 3.03 \times 10^{-19}$ J" (y 105), "$\lambda = \tfrac{hc}{\Delta E} = 656$ nm" (y 150), "red light" (y 195), "measured: 656 nm" (y 230), and an emission `spectrum` (x 420–760, y 280–330) with that one line glowing and labelled. A slider picks the starting level.

**Body:**

Bohr's second idea: the electron can <b>jump</b> from a higher level to a lower one. The energy it loses leaves as one photon, $\Delta E = E_{upper} - E_{lower}$, with wavelength $\lambda = \tfrac{hc}{\Delta E}$.

Drag the slider to choose the starting level, and drop to $n = 2$. The four drops give exactly hydrogen's four lines. The higher levels crowd together, so the lines crowd together too.

**Callout (tip):** Divide $\Delta E$ by $hc$ and you get Rydberg's formula: $\tfrac{1}{\lambda} = R_H \left(\tfrac{1}{n_1^2} - \tfrac{1}{n_2^2}\right)$, with $R_H = 1.097 \times 10^7$ m⁻¹. It is Balmer's pattern, now explained.

**Changes:** `~ ladder zooms in on levels 2 to 6` · `+ four drops to level 2` · `+ the photon's working` · `+ spectrum line` · `+ slider: starting level`

**Metrics:** n = 3 → 2 · r = 476 → 212 pm · E = −2.42 → −5.45 × 10⁻¹⁹ J · lam = 656 nm (live: 4 → 2: 846 → 212 pm, −1.36 → −5.45, 486 nm; 5 → 2: 1322 → 212 pm, −0.872 → −5.45, 434 nm; 6 → 2: 1904 → 212 pm, −0.606 → −5.45, 411 nm)

**Interaction:** `slider`: starting level 3 to 6, step 1, starts at 3. The bold arrow, the working, the colour, the spectrum line and the metrics update.

### Step 6 · Down to the bottom · predict

**Title:** From $n = 2$ down to $n = 1$

**Scene:** The full ladder from step 4 comes back (levels slide to $y = 50 + 350/n^2$). A red arrow 3 → 2 (x 150) and an arrow 2 → 1 (x 240, muted, with "?"). Right: "3 → 2: $3.03 \times 10^{-19}$ J" (y 120), "red light, 656 nm" (y 155), "2 → 1: ?" (y 245, tone `unknown`). After the answer the 2 → 1 arrow turns violet (tone `unknown`) and the right side reads "2 → 1: $16.4 \times 10^{-19}$ J", "ultraviolet, 122 nm", "over 5 times the energy".

**Body:**

A drop from $n = 3$ to $n = 2$ gives red light. Now the electron drops from $n = 2$ to $n = 1$: again one level down. What comes out?

After the reveal:

$\Delta E = -5.45 - (-21.8) = 16.35 \times 10^{-19}$ J, over 5 times as much, so $\lambda = \tfrac{hc}{\Delta E} = 122$ nm: <b>ultraviolet</b>, which you can't see.

Drops to $n = 1$ are all ultraviolet (the Lyman series). Drops to $n = 2$ are the visible lines (the Balmer series), and drops to $n = 3$ are infrared (the Paschen series).

**Callout (warn):** The levels are <b>not evenly spaced</b>. Don't count levels: the size of the energy gap decides the colour, and the biggest gap is at the bottom.

**Changes:** `− spectrum and slider` · `~ ladder shows n = 1 again` · `+ drops 3 → 2 and 2 → 1`

**Metrics:** n = 2 → 1 · r = 212 → 52.9 pm · E = −5.45 → −21.8 × 10⁻¹⁹ J · lam = ? (after the answer: 122 nm)

**Interaction:** `predict`: "Dropping from n = 2 to n = 1 gives…" Choices: (a) "red light again: it is also a one-level drop" (b) "ultraviolet you can't see" ✔ (c) "infrared: the bottom level is the weakest". Hint for (a): "The levels are not evenly spaced. The gap from 2 to 1 is over 5 times the gap from 3 to 2." Hint for (c): "The bottom gap is the biggest, so its photon has the most energy and the shortest wavelength."

### Step 7 · Your turn · technique

**Title:** The photon from 3 → 1

**Scene:** Two `panel`s. Left (x 25–390, y 40), "Worked: 5 → 2": "$\Delta E = -0.872 - (-5.45)$", "$= 4.58 \times 10^{-19}$ J", "$\lambda = \tfrac{hc}{\Delta E} = \tfrac{1.989 \times 10^{-25}}{4.58 \times 10^{-19}}$", "$= 4.34 \times 10^{-7}$ m $= 434$ nm". Right (x 410–775), "Your turn: 3 → 1": "$\Delta E = ?$", "$\lambda = ?$". Under both: "levels (× $10^{-19}$ J): $E_1 = -21.8$, $E_2 = -5.45$, $E_3 = -2.42$, $E_5 = -0.872$" (y 360) and "$hc = 1.989 \times 10^{-25}$ J m" (y 400). After the answer the right panel fills in: "$\Delta E = -2.42 - (-21.8)$", "$= 1.94 \times 10^{-18}$ J", "$\lambda = \tfrac{1.989 \times 10^{-25}}{1.94 \times 10^{-18}}$", "$= 1.03 \times 10^{-7}$ m $= 103$ nm".

**Body:**

On the left is the working for the drop from $n = 5$ to $n = 2$. Follow the same steps for a drop from $n = 3$ all the way to $n = 1$. What is the photon's wavelength, in nm?

After the reveal:

$\Delta E = -2.42 - (-21.8) = 19.38 \times 10^{-19}$ J $= 1.94 \times 10^{-18}$ J, so $\lambda = \tfrac{1.989 \times 10^{-25}}{1.94 \times 10^{-18}} = 1.03 \times 10^{-7}$ m $= 103$ nm, in the ultraviolet. The measured line is at 103 nm too.

**Callout (concept):** Bohr's model works for hydrogen and other one-electron particles such as $\ce{He+}$, but not for atoms with more electrons. Later lessons keep his energy levels and replace the orbits with clouds called orbitals.

**Changes:** `− ladder` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** n = 3 → 1 · r = 476 → 52.9 pm · E = −2.42 → −21.8 × 10⁻¹⁹ J · lam = ? (after the answer: 103 nm)

**Interaction:** `input`: "The photon's wavelength is … nm." Answer 103, tolerance 1. Hint for 656: "That is the drop to $n = 2$. This time the electron falls all the way to $n = 1$." Hint for 82: "Subtract the energies: $-2.42 - (-21.8) = 19.38$, not 24.22." Hint for 91: "That is the photon that frees the electron completely. Use the $n = 3$ level, $-2.42 \times 10^{-19}$ J." Any other answer: "Find $\Delta E = E_3 - E_1$ in joules, then $\lambda = hc/\Delta E$, and change metres to nm."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The zoomed ladder from step 5 on the left with all four drops to $n = 2$ in their colours; a `panel` "Rules" on the right (x 440–775, y 50): "Allowed orbits: $r_n = 52.9n^2$ pm", "$E_n = -\tfrac{2.18 \times 10^{-18}}{n^2}$ J", "0 = electron free", "Photon: $\tfrac{hc}{\lambda} = E_{upper} - E_{lower}$", "Drops to $n = 2$: visible", "Drops to $n = 1$: ultraviolet".

**Body:**

- A planet-like atom would collapse. Bohr: the electron stays only in <b>allowed orbits</b>, and gives off no light while in one.
- The orbits have radii $r_n = 52.9n^2$ pm, for $n = 1, 2, 3, \ldots$
- Their energies are <b>$E_n = -\tfrac{2.18 \times 10^{-18}}{n^2}$ J</b>, negative because zero is a free electron.
- A drop between levels gives one photon: $\tfrac{hc}{\lambda} = E_{upper} - E_{lower}$.
- Drops to $n = 2$ give the four visible lines; drops to $n = 1$ give ultraviolet.

**Callout (next):** Next: why only these orbits? Because the electron is also a wave.

**Changes:** `− panels` · `+ ladder with the four visible drops` · `+ rules`

**Metrics:** n = 3, 4, 5, 6 → 2 · r = 52.9n² pm · E = −2.18 × 10⁻¹⁸/n² J · lam = 656, 486, 434, 411 nm

## Recap

- Rutherford's planet atom should collapse in about $10^{-11}$ s.
- Bohr: only certain orbits, $r_n = 52.9n^2$ pm, with no light while in one.
- Energy levels: $E_n = -2.18 \times 10^{-18}/n^2$ J; 1312 kJ/mol frees the electron from $n = 1$.
- Photon from a drop: $hc/\lambda = E_{upper} - E_{lower}$.
- Lyman (to $n = 1$) ultraviolet, Balmer (to $n = 2$) visible, Paschen (to $n = 3$) infrared.

## Practice

1. Find the energy and the radius of the $n = 4$ level of hydrogen. — **Answer:** $-1.36 \times 10^{-19}$ J; 846 pm — _Why:_ $E_4 = -2.18 \times 10^{-18}/16 = -1.36 \times 10^{-19}$ J; $r_4 = 16 \times 52.9 = 846$ pm.
2. How much energy frees an electron from the $n = 2$ level? — **Answer:** $5.45 \times 10^{-19}$ J — _Why:_ it must be lifted from $-5.45 \times 10^{-19}$ J to 0.
3. Find the wavelength of the photon from the drop 6 → 2. What colour is it? — **Answer:** 411 nm, violet — _Why:_ $\Delta E = -0.606 - (-5.45) = 4.84 \times 10^{-19}$ J; $\lambda = 1.989 \times 10^{-25} / 4.84 \times 10^{-19} = 4.11 \times 10^{-7}$ m (measured 410 nm).
4. An electron is in an orbit of radius 476 pm. Which level is it in, and what is its energy? — **Answer:** $n = 3$, $-2.42 \times 10^{-19}$ J — _Why:_ $n^2 = 476 / 52.9 = 9$, so $n = 3$; $E_3 = -2.18 \times 10^{-18}/9 = -2.42 \times 10^{-19}$ J.
5. Find the wavelength of the photon from the drop 4 → 3. Can you see it? — **Answer:** about $1.88 \times 10^3$ nm, infrared, so no — _Why:_ $\Delta E = -1.36 - (-2.42) = 1.06 \times 10^{-19}$ J; $\lambda = 1.989 \times 10^{-25} / 1.06 \times 10^{-19} = 1.88 \times 10^{-6}$ m, longer than red light (700 nm).

## Visuals needed

- `spectrum`: hydrogen's emission lines; one chosen line in step 5.
- Rutherford's atom: `counter`s, a dashed `circle`, `segment` arrows and a `plot` spiral (the kit's `atom` draws shells with electrons, not one moving electron with arrows).
- Bohr's orbits to scale: `circle`s of radius $12n^2$ with a `counter` electron.
- Energy ladder: `segment`s and `text`, drawn to scale, with coloured drop arrows; the levels keep their ids so they slide between the full and zoomed views.
- `panel` for the energy levels, the worked example and the rules.

## Next up

`wave-particle-electron`: de Broglie's matter waves explain why only Bohr's orbits are allowed, and why the electron has no exact path at all.
