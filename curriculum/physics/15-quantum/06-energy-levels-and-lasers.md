---
id: energy-levels-and-lasers
module: 15-quantum
title: Energy levels, spectra and lasers
summary: Sunlight is missing a few exact colours, and a laser pointer's photons are all identical twins. Both come from the same ladder of energy levels inside atoms.
level: advanced
minutes: 10
requires: [bohr-model]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Energy levels, spectra and lasers

## Why this matters

Spread sunlight out finely and you find thin dark lines where colours are missing. They told astronomers what the Sun is made of, and in 1868 they revealed a new element, helium, seen first in sunlight during an eclipse watched from Guntur in India. The same energy levels that make these lines are what a laser uses to send out a beam of identical photons, in supermarket scanners, eye surgery and the fibre-optic cables that carry the internet.

## Goals

1. Explain why an atom absorbs only photons whose energy matches a gap between its levels (ticks at step 2)
2. Explain why a cool gas makes dark lines at exactly the wavelengths it gives out when hot (ticks at step 3)
3. Describe absorption, spontaneous emission and stimulated emission (ticks at step 5)
4. Explain why a laser needs more atoms in the upper level than the lower one, and how a metastable level makes that possible (ticks at step 7)

## Misconceptions this lesson fixes

- **An atom takes as much energy from a photon as it needs and lets the rest go on** → a photon is absorbed whole or not at all; its energy must match a gap exactly (step 2).
- **A cool gas acts like a coloured filter and lets its own colour through** → it removes exactly the colours it would give out when hot (step 4).
- **Laser light is special because its photons carry more energy** → a laser's photons are ordinary; they are identical twins, all in step and going the same way (step 7).
- **Shining more light on atoms will lift more than half of them up** → light also pushes excited atoms back down, so at best half end up excited; a laser needs a metastable level (step 7).

## Metrics (HUD)

| key | label       | meaning                                             |
| --- | ----------- | --------------------------------------------------- |
| gap | Energy gap  | the energy gap between the two levels involved, eV  |
| lam | Wavelength  | wavelength of the photon absorbed or given out, nm  |
| out | Photons out | photons leaving, for each 10 that go in (steps 5–6) |

Constants (as in `photons` and `bohr-model`): $h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^8$ m/s, $e = 1.60 \times 10^{-19}$ C, so $hc = 1243$ eV nm. Hydrogen levels $-13.6/n^2$ eV: −3.40, −1.51, −0.85, −0.54, −0.38 eV for $n = 2$ to 6. Gaps from $n = 2$: 1.89 eV (658 nm), 2.55 eV (488 nm, from 487.5), 2.86 eV (435 nm), 3.02 eV (411 nm). Photon energies on the step 2 slider ($1243/\lambda$): 690 nm 1.80 eV, 658 nm 1.89 eV, 620 nm 2.00 eV, 589 nm 2.11 eV, 520 nm 2.39 eV, 488 nm 2.55 eV, 460 nm 2.70 eV, 435 nm 2.86 eV, 411 nm 3.02 eV. Sodium: $1243/589 = 2.11$ eV. He–Ne red laser (step 5): gap 1.96 eV → 634 nm with our constants (measured 632.8 nm). Population model (step 6): 10 photons in, 10 atoms in the beam, $u$ of them excited; each excited atom hit adds a twin, each ground atom hit swallows one: out $= 10 + u - (10 - u) = 2u$: $u = 0 \to 0$, $3 \to 6$, $5 \to 10$, $7 \to 14$, $10 \to 20$. Ruby (step 7–8): metastable level 1.79 eV → $1243/1.79 = 694$ nm (measured 694.3 nm); $1.79 \times 1.60 \times 10^{-19} = 2.86 \times 10^{-19}$ J; $hc/E = 6.94 \times 10^{-7}$ m. Your turn (He–Ne): $20.66 - 18.70 = 1.96$ eV $= 3.14 \times 10^{-19}$ J; $\lambda = 1.989 \times 10^{-25} / 3.136 \times 10^{-19} = 6.34 \times 10^{-7}$ m $= 634$ nm. Wrong answers: $1243/20.66 = 60.2$ nm, $1243/18.70 = 66.5$ nm. Lifetimes: an ordinary excited level lasts about $10^{-8}$ s; ruby's metastable level about $3 \times 10^{-3}$ s, roughly 300 000 times longer.

## Storyboard

### Step 1 · Sunlight's dark lines · problem

**Title:** Why is sunlight missing some colours?

**Scene:** Top: a sun (`counter`, tone `given`, r 26) at (70, 140) with a beam into a prism (`polygon` triangle) and an arrow right. A spectrum strip (x 260–760, 400–700 nm across, y 100–170) showing a full rainbow of coloured `polygon` bands crossed by thin dark lines (`rect`s, tone `ink`) at 410, 434, 486, 518, 589 and 656 nm; "sunlight, spread out finely" above it. Below the strip, two tags: "589" under the dark yellow line, "656" under the dark red line. Bottom: hydrogen's bright red line from the last lesson on a dark strip (x 260–760, y 270–310), with "hydrogen glowing: 656 nm" above it, and a dashed `segment` linking the two 656 positions. At the bottom: "Why are these colours missing?" in tone `unknown`.

**Body:**

Spread sunlight out with a very good prism and the rainbow is crossed by hundreds of thin <b>dark lines</b>. Some colours are missing.

One dark line sits at 656 nm, exactly where glowing hydrogen gave its bright red line in the last lesson. Another sits at 589 nm, the yellow of a sodium street lamp. <b>Why are these exact colours missing?</b>

**Callout (concept):** These are called Fraunhofer lines, after the German lens maker who mapped hundreds of them in 1814.

**Changes:** `+ sun, prism and its spectrum` · `+ dark lines at 589 and 656 nm` · `+ hydrogen's bright red line`

**Metrics:** gap = ? · lam = ? · out = —

### Step 2 · Fit the gap · explore

**Title:** Which photons can an atom swallow?

**Scene:** The sun and spectra go. Left: hydrogen's energy ladder from `bohr-model` (level lines x 90–330, 105 scene units per eV, 0 eV at y 40): $n = 2$ (y 397), 3 (199), 4 (129), 5 (97), 6 (80), labels "n = 2", "n = 3", "n = 4", "5, 6" on the left and "−3.40 eV", "−1.51 eV", "−0.85 eV", "0 eV (free)" on the right. The electron (`counter`, blue, r 9) sits on $n = 2$ at x 210. Right: an incoming photon (wave packet `plot` in its colour, x 470–650, y 230) with an arrow pointing left towards the ladder, "photon: 589 nm" and "2.11 eV" above it. A slider picks the photon's wavelength. If the energy matches a gap (658, 488, 435 or 411 nm), the photon vanishes, the electron moves up to its new level, an upward arrow (in the photon's colour) shows the jump and the right side reads "absorbed: 2 → 3" and "1.89 eV = the gap from 2 to 3". Otherwise the photon is drawn past the ladder (a faint packet at x 360–440) and the right side reads "passes straight through" and "no gap is 2.11 eV".

**Body:**

The hydrogen atom here has its electron on level $n = 2$. A photon comes in. Drag the slider to change its colour.

The atom can swallow the photon only if its energy <b>exactly matches</b> a gap between two levels. Then the photon vanishes and the electron jumps up. Any other photon passes straight through, as if the atom were not there.

**Callout (concept):** Lifting an electron to a higher level is called <b>exciting</b> the atom. In the glowing tube of the last lesson, fast electrons in the current did it by crashing into atoms.

**Changes:** `− sun and spectra` · `+ hydrogen's energy ladder, electron on n = 2` · `+ incoming photon` · `+ slider: photon wavelength`

**Metrics:** gap = — · lam = 589 nm · out = — (live: 658 nm → gap = 1.89 eV; 488 nm → 2.55 eV; 435 nm → 2.86 eV; 411 nm → 3.02 eV; any other wavelength → gap = none fits)

**Interaction:** `slider`: photon wavelength, snaps to 690, 658, 620, 589, 520, 488, 460, 435 and 411 nm, starts at 589. The photon's colour, its energy label, the electron, the jump arrow, the verdict and the metrics update.

### Step 3 · Same lines both ways · insight

**Title:** Bright lines out, dark lines in

**Scene:** The ladder and photon go. Three strips stacked (x 230–750, 400–700 nm across): "hot hydrogen glowing" (dark strip, four bright lines at 656, 486, 434, 410 nm), "white light through cool hydrogen" (rainbow with four dark lines at the same places), and the dashed `segment`s joining each bright line to its dark twin. On the left (x 30–200): a small picture of a white beam passing through a cloud of gas (`circle`, tone `muted`, "cool gas"), with three short arrows leaving the cloud sideways ("given out again in every direction").

**Body:**

Hot hydrogen gives out four visible colours. Shine white light through cool hydrogen, and <b>exactly those four colours go missing</b>: the gaps that make a photon are the same gaps that swallow one.

The excited atoms soon drop back and give out the photon again, but in a random direction. So very little of that colour carries on in the beam, and a dark line appears.

**Callout (insight):** The Sun's outer gas absorbs light from the hotter layers below. Its dark lines match hydrogen, sodium, iron and more. In 1868, a yellow line seen during an eclipse watched from Guntur, India, matched no known element. It was a new one: helium, named after the Greek word for the Sun.

**Changes:** `− ladder and photon` · `+ emission and absorption spectra of hydrogen, lined up` · `+ beam through a cool gas`

**Metrics:** gap = 1.89, 2.55, 2.86, 3.02 eV · lam = 656, 486, 434, 410 nm · out = —

### Step 4 · Sodium vapour · predict

**Title:** White light through cool sodium vapour

**Scene:** The strips go. Left: a sodium street lamp (`counter`, tone `given`, "sodium lamp") with "589 nm, 2.11 eV" under it. Along y 300: a white torch (`rect`, "white torch") shining a white beam through a glass bulb of sodium vapour (`circle`, tone `muted`, "cool sodium vapour") onto a prism and a spectrum strip (x 440–770, y 275–325), shown as "?" (tone `unknown`). After the answer: the strip becomes a full rainbow with one dark line at 589 nm, labelled "589 nm missing".

**Body:**

A sodium street lamp glows yellow, at 589 nm. Now shine white light through cool sodium vapour and spread out what comes through. What do you see?

After the reveal:

A full rainbow with <b>one dark line at 589 nm</b>. Cool sodium swallows exactly the photons hot sodium gives out, 2.11 eV, and lets every other colour through.

**Callout (warn):** A gas is not a coloured filter. It doesn't let its own colour through: it takes its own colour out.

**Changes:** `− hydrogen spectra` · `+ sodium lamp` · `+ white light through sodium vapour` · `~ (after you answer) the spectrum appears`

**Metrics:** gap = ? · lam = 589 nm · out = — (after the answer: gap = 2.11 eV)

**Interaction:** `predict`: "Through cool sodium vapour, the spectrum is…" Choices: (a) "only yellow: sodium lets its own colour through" (b) "a rainbow with a dark line at 589 nm" ✔ (c) "an ordinary rainbow: cool gas does nothing" (d) "a rainbow with the blue missing, the opposite of yellow". Hint for (a): "That is how a coloured filter works. Sodium atoms can only swallow photons that fit their gap, 2.11 eV, which is the yellow." Hint for (c): "Cool atoms sit on their lowest level, ready to be lifted. That is exactly when they absorb." Hint for (d): "Blue photons carry about 2.7 eV. No gap in sodium fits them here, so they pass straight through."

### Step 5 · Three ways · explore

**Title:** Absorb, emit, or copy

**Scene:** The lamp and vapour go. A two-level atom in the middle (lower level y 300, upper level y 160, x 300–500, labelled "lower" and "upper", "gap 1.96 eV" between them), the electron (`counter`, blue). A toggle picks one of three cases, each a before-and-after: **absorption**: one red photon (`plot` packet, x 60–200, y 230) comes in from the left, the electron moves up, nothing comes out; "1 photon in, 0 out". **spontaneous emission**: the electron starts on the upper level, drops down by itself, and one photon leaves at a slant (up and to the right); "0 in, 1 out, any direction, any moment". **stimulated emission**: the electron starts on the upper level; one photon passes; two identical packets leave to the right, exactly in step (same wavelength, lined up); "1 in, 2 identical out". Caption at the bottom: "red light, 634 nm".

**Body:**

There are three ways an atom and light can meet. Switch between them.

An atom can <b>absorb</b> a photon that fits its gap. An excited atom can drop down by itself, giving out a photon in a random direction at a random moment: <b>spontaneous emission</b>. Or a passing photon can trigger the drop: <b>stimulated emission</b>. Then out come two photons, identical twins, travelling together and in step.

**Callout (concept):** Einstein predicted stimulated emission in 1917. The twin has the same energy, the same direction and the same phase as the photon that triggered it.

**Changes:** `− lamp and vapour` · `+ two-level atom` · `+ toggle: absorption, spontaneous or stimulated emission`

**Metrics:** gap = 1.96 eV · lam = 634 nm · out = 0 (for 1 in) (live: spontaneous → out = 1 (for 0 in); stimulated → out = 2 (for 1 in))

**Interaction:** `toggle`: absorption / spontaneous emission / stimulated emission, starts at absorption. The electron, the photons, the caption and the metrics update.

### Step 6 · More up than down · derive

**Title:** When does light grow instead of fading?

**Scene:** The single atom goes. A row of 10 atoms (`counter`s r 13, x 160 to 610, y 230), each blue on its upper rung (y 205) if excited and grey on its lower rung (y 255) if not, inside a dashed box ("10 atoms"). Ten photons come in on the left ("10 in", red packets stacked at x 50–120) and the photons that come out are drawn on the right (x 650–770, up to 20 small packets in two columns), with "out: 14". A slider sets how many of the 10 atoms are excited. A verdict under the box: "more down than up: the light fades" (tone `error`), "half and half: nothing gained" (tone `muted`) or "more up than down: the light grows" (tone `result`). The rule under it: "out = 10 + up − down".

**Body:**

Send 10 photons through 10 atoms, one photon meeting each atom. An excited atom adds a twin, one photon more. An atom on the lower level swallows its photon, one fewer. So <b>photons out = 10 + up − down</b>.

Normally almost every atom sits on the lower level, so light fades. The light grows only when <b>more atoms are up than down</b>. Drag the slider to see it.

**Callout (concept):** More atoms in the upper level than in the lower one is called a <b>population inversion</b>. It is the key to every laser.

**Changes:** `− the single atom` · `+ a row of 10 atoms` · `+ 10 photons in, photons out` · `+ slider: atoms excited`

**Metrics:** gap = 1.96 eV · lam = 634 nm · out = 14 (live: out = 2 × excited, e.g. 0 → 0, 3 → 6, 5 → 10, 10 → 20)

**Interaction:** `slider`: atoms excited, 0 to 10, step 1, starts at 7. The atoms, the photons out, the count, the verdict and the metric update.

### Step 7 · Building a laser · insight

**Title:** The trick: a level that waits

**Scene:** The row of atoms goes. Left: a three-level ladder for ruby (x 60–300): "ground" (y 380), "metastable, 1.79 eV" (y 230), "pump level" (y 110). Arrows: a green "pump" arrow up from ground to the pump level (x 100), a short grey arrow down from the pump level to the metastable level ("fast, $10^{-8}$ s", x 170), and a red arrow down from metastable to ground ("laser light, 694 nm", x 240). "waits about 3 ms" beside the metastable level. Right: a laser tube (`rect`, x 400–720, y 200–260) with a full mirror at the left end and a part-silvered mirror at the right end (labels "mirror" and "lets 1% out"), red packets bouncing inside (alternating arrows), and a narrow red beam leaving on the right with "laser beam".

**Body:**

If you shine light on two-level atoms, the light pushes excited atoms back down as fast as it lifts others up. At best, half end up excited, never more. A laser uses a third level.

A flash of green light <b>pumps</b> electrons up to a high level. They drop at once to a level just below, which is <b>metastable</b>: electrons wait there about 3 ms, about 300 000 times longer than usual. Soon more are up than down. One spontaneous photon starts a chain of twins, and mirrors bounce them back and forth through the ruby so the chain keeps growing.

**Callout (warn):** Laser light is not made of more powerful photons. Each ruby photon is an ordinary 1.79 eV photon. What is special is that they are <b>identical twins</b>: one colour, one direction, all in step.

**Changes:** `− row of atoms` · `+ ruby's three levels: pump, metastable, ground` · `+ laser tube with mirrors and beam`

**Metrics:** gap = 1.79 eV · lam = 694 nm · out = growing

### Step 8 · Your turn · technique

**Title:** The red helium–neon laser

**Scene:** Two `panel`s. Left, "Worked: ruby": "$\Delta E = 1.79$ eV", "$= 1.79 \times 1.60 \times 10^{-19} = 2.86 \times 10^{-19}$ J", "$\lambda = \tfrac{hc}{\Delta E} = 6.94 \times 10^{-7}$ m", "$= 694$ nm, deep red". Right, "Your turn: helium–neon": "upper level 20.66 eV", "lower level 18.70 eV", "$\Delta E = ?$", "$\lambda = ?$". Under both: "$h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^{8}$ m/s, $e = 1.60 \times 10^{-19}$ C". After the answer the right panel fills in: "$\Delta E = 20.66 - 18.70 = 1.96$ eV", "$= 3.14 \times 10^{-19}$ J", "$\lambda = 6.34 \times 10^{-7}$ m $= 634$ nm", "red (measured 633 nm)".

**Body:**

The red lasers in school labs use neon atoms. The laser light comes from a drop between two neon levels, 20.66 eV and 18.70 eV above the lowest level. Follow the worked example: what is the laser's wavelength, in nm?

After the reveal:

$\Delta E = 20.66 - 18.70 = 1.96$ eV $= 3.14 \times 10^{-19}$ J.

$\lambda = \tfrac{6.63 \times 10^{-34} \times 3.00 \times 10^8}{3.14 \times 10^{-19}} = 6.34 \times 10^{-7}$ m $= 634$ nm, red. Careful measurement gives 632.8 nm; our rounded constants are a little off.

**Callout (tip):** Only the gap matters, not how high the levels are. Shortcut: $\lambda \approx \tfrac{1243}{\Delta E}$ with $\lambda$ in nm and $\Delta E$ in eV.

**Changes:** `− ladder and tube` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** gap = ? · lam = ? · out = — (after the answer: 1.96 eV, 634 nm)

**Interaction:** `input`: "The laser's wavelength is … nm." Answer 634, tolerance 2. Hint for 60: "That uses the whole 20.66 eV. The photon carries only the gap between the two levels." Hint for 66: "That uses 18.70 eV. Subtract the two levels first: the photon carries the gap." Hint for 694: "That is ruby's wavelength. Work out this gap, $20.66 - 18.70$, first." Any other answer: "Find $\Delta E = 20.66 - 18.70$ eV, change it to joules (× $1.60 \times 10^{-19}$), then $\lambda = hc/\Delta E$. Give it in nm."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Hydrogen's emission and absorption strips (from step 3) on the left, shrunk; a `panel` of rules on the right.

**Body:**

- An atom absorbs a photon only if its energy <b>exactly matches</b> a gap between two levels.
- A cool gas takes out exactly the colours it gives out when hot: dark lines in place of bright ones.
- Three processes: absorption, spontaneous emission (random direction), stimulated emission (an identical twin).
- Light grows only when more atoms are up than down: a <b>population inversion</b>.
- A laser pumps atoms into a metastable level, and mirrors keep the chain of twins growing.

**Callout (next):** Next: if an electron is a wave, can you know exactly where it is and how fast it is moving at the same time?

**Changes:** `− panels` · `+ hydrogen's spectra` · `+ rules`

**Metrics:** gap = $\Delta E$ · lam = $hc/\Delta E$ · out = —

## Recap

- Absorption needs $hf$ = an energy gap, exactly.
- Absorption lines sit at the same wavelengths as emission lines.
- Absorption, spontaneous emission and stimulated emission.
- Laser = population inversion + metastable level + mirrors.
- $\lambda = hc/\Delta E \approx 1243/\Delta E$ (nm, eV).

## Practice

1. Hydrogen's electron is on $n = 2$. Will a 3.02 eV photon be absorbed? A 2.00 eV photon? — **Answer:** 3.02 eV yes (to $n = 6$); 2.00 eV no — _Why:_ $-3.40 + 3.02 = -0.38$ eV $= E_6$; $-3.40 + 2.00 = -1.40$ eV is not a level.
2. Find the energy of the sodium photon, 589 nm, in eV. — **Answer:** 2.11 eV — _Why:_ $1243 / 589 = 2.11$ eV.
3. Why do absorption lines look dark, when the excited atoms give the photons out again? — **Answer:** the photons are given out in all directions — _Why:_ only a tiny share goes on in the beam's direction, so that colour is much fainter than the rest.
4. In the 10-atom model, 6 atoms are excited. How many photons come out for 10 in? — **Answer:** 12 — _Why:_ $10 + 6 - 4 = 12$.
5. A blue diode laser gives 405 nm. Find the energy gap in eV, and say why a laser pointer of this colour can make some materials glow when a red one can't. — **Answer:** 3.07 eV; its photons have more energy than red ones (1.91 eV at 650 nm) — _Why:_ $1243/405 = 3.07$ eV. Each photon must fit a gap on its own; a red photon is too small, however many there are.

## Visuals needed

- `spectrum` (as in `bohr-model`): a 400–700 nm strip, either a rainbow, a rainbow with dark lines, or dark with bright lines. Until then: `polygon` rects.
- `energyLadder` (as in `bohr-model`): level lines with labels, jump arrows up or down. Until then: `segment`s and `text`.
- `photon`: a short wave packet in its colour with an arrow, as in `photons`. Until then: `plot` on a scene-unit frame.
- `laserTube` (new): a tube with a full mirror and a part-silvered mirror, light bouncing inside and a beam out. Until then: `rect`s, `segment` arrows and `plot` packets.
- `panel` for the worked example and the rules.

## Next up

`uncertainty-principle`: an electron wave can't be squeezed to one place and one speed at the same time, and that limit sets the size of atoms.
