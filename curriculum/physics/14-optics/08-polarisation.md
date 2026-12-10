---
id: polarisation
module: 14-optics
title: 'Polarisation: sunglasses and screens'
summary: Look at your phone through polaroid sunglasses and tilt your head, and the screen turns black. Find out which way light wiggles, why two filters can block everything, and how a third filter lets light back in.
level: intermediate
minutes: 10
requires: [electromagnetic-waves]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Polarisation: sunglasses and screens

## Why this matters

Put on a pair of polaroid sunglasses and look at your phone. Tilt your head sideways and the screen turns black, though the phone is still on. The same glasses make the glare off a wet road or a lake almost disappear. Both tricks depend on something the eye can't see: the direction in which a light wave wiggles. It is the clearest proof that light is a transverse wave.

## Goals

1. See that a slot passes a transverse wave that wiggles along it and blocks one that wiggles across it (ticks at step 2)
2. Explain why one polaroid filter halves unpolarised light and polarises it (ticks at step 3)
3. Predict that crossed filters let no light through (ticks at step 4)
4. Prove Malus's law $I = I_1\cos^2\theta$ from the component of the wave along the filter (ticks at step 6)
5. Explain glare and Brewster's angle, $\tan\theta_B = n$ (ticks at step 8)

## Misconceptions this lesson fixes

- **Every filter blocks half the light, so two filters let through a quarter** → two crossed filters let through nothing; what passes depends on the angle between them (step 4).
- **Polarisation changes the colour or the speed of light** → it is only the direction of the wiggle; the colour stays the same (step 3).
- **Adding another filter can only make it darker** → a third filter at 45° between crossed filters lets 12.5% back through (step 7).
- **Sound can be polarised too** → only transverse waves can; sound in air is longitudinal (step 2).

## Metrics (HUD)

| key   | label                 | meaning                                                     |
| ----- | --------------------- | ----------------------------------------------------------- |
| i0    | Lamp                  | brightness of the light from the lamp (100%)                |
| i1    | After filter 1        | brightness after the first filter, % of the lamp            |
| theta | Angle between filters | angle between the axes of filter 1 and the last filter      |
| i2    | Out at the end        | brightness that comes out of the last filter, % of the lamp |

Checked numbers (python3). One filter: unpolarised 100% → 50%. Malus, $I_2 = 50\% \times \cos^2\theta$: 0° → 50%, 15° → 46.7%, 30° → 37.5%, 45° → 25%, 60° → 12.5%, 75° → 3.3%, 90° → 0%, then back up symmetrically to 50% at 180° (105° → 3.3%, 120° → 12.5%, 135° → 25%, 150° → 37.5%, 165° → 46.7%). Three filters at 0°, 45°, 90°: $50\% \times \cos^2 45° \times \cos^2 45° = 50\% \times 0.5 \times 0.5 = 12.5\%$. Step 6: $\theta = 60°$, $\cos 60° = 0.5$, amplitude halves, $\cos^2 60° = 0.25$, $50\% \times 0.25 = 12.5\%$. Brewster: water $n = 1.33$, $\theta_B = \tan^{-1} 1.33 = 53.06°$ (53°); refracted angle $\sin^{-1}(\sin 53.06° \div 1.33) = 36.94°$ (37°); $53.06° + 36.94° = 90.00°$, so the reflected and refracted rays are at 90°. Glass $n = 1.5$: $56.3°$, refracted $33.7°$. Practice: $800 \div 2 = 400$ W/m²; $400 \times \cos^2 30° = 400 \times 0.75 = 300$ W/m²; $\cos^2\theta = \tfrac12$ gives $\theta = 45°$; glass $\tan^{-1} 1.5 = 56.3°$; $1000 \div 2 = 500$, $500 \times \cos^2 30° = 375$, $375 \times \cos^2 60° = 93.75 \approx 94$ W/m².

End-on symbols: a small circle with a double-headed arrow shows which way the wave wiggles, seen looking along the beam (as if the light were coming towards you). Unpolarised light is drawn as four arrows at 0°, 45°, 90° and 135°. A filter is a circle seen face-on, with parallel lines along its axis (the direction it lets through).

## Storyboard

### Step 1 · Sunglasses go dark · problem

**Title:** Why does the screen turn black?

**Scene:** A phone (`rect`, dark, rounded look; x 60–150, y 120–310) with a lit screen (`rect`, tone `teal`, light fill). A beam (`segment`, tone `teal`) from the phone to a sunglasses lens (`circle`, r 60, at (400, 215)) with its axis lines turned 90°, labelled "sunglasses, tilted 90°". After the lens, the beam stops; at x 560 a large "?" (tone `unknown`) and "what reaches your eye?" At the right: "screen still on" (muted) under the phone.

**Body:**

Put on a pair of polaroid sunglasses and look at your phone. Now tilt your head slowly sideways. At one angle the screen goes <b>completely black</b>, though the phone is still on.

The same glasses make the dazzling glare off a wet road almost disappear. Ordinary dark glasses don't do either. What is special about these lenses, and about the light from a screen?

**Callout (concept):** Light is an electromagnetic wave: an electric field that wiggles <b>across</b> the direction the light travels. This lesson is about which way across.

**Changes:** `+ phone with a lit screen` · `+ sunglasses lens, tilted` · `+ “?” where your eye is`

**Metrics:** i0 = 100% · i1 = ? · theta = ? · i2 = ?

### Step 2 · Rope through a slot · explore

**Title:** A rope through a fence

**Scene:** The phone and lens go. A rope (`polygon`, open, thick) from x 40 to 760 along y 250, passing through a fence at x 400: two boards (`polygon`s, muted, light fill) drawn as a slanted plane with a vertical gap between them. Before the fence, the rope has a wave. Above, end-on symbols at (200, 70) and (600, 70) show the wiggle direction before and after, labelled "seen end-on". Toggle "up and down": the wave is vertical, passes the gap, and carries on after the fence; the label at the right says "passes" (tone `result`). Toggle "side to side": the wave is drawn slanted (sideways, in perspective), stops at the fence, and the rope after it is straight; the after-symbol is empty and the label says "blocked" (tone `error`).

**Body:**

Tie a rope to a post, thread it through a gap between two fence boards, and shake the far end. Shake it up and down, along the gap: the wave <b>slips through</b>. Shake it side to side, across the gap: the boards stop the rope moving, and nothing gets through.

A wave whose wiggle stays in one direction is called <b>polarised</b>. The gap only lets through the wiggle along it.

**Callout (insight):** Only a <b>transverse</b> wave (one that wiggles across its direction of travel) can be polarised. Sound in air is longitudinal: it pushes back and forth along its path, so a slot can't tell one sound wave from another. Light can be polarised, so light must be transverse.

**Changes:** `− phone and lens` · `+ rope through a fence with a vertical gap` · `+ end-on wiggle symbols` · `+ up-and-down / side-to-side toggle`

**Metrics:** i0 = 100% · i1 = ? · theta = ? · i2 = ?

**Interaction:** `toggle`: shake "up and down" / "side to side" (starts at up and down). The rope, the symbols and the label update.

### Step 3 · One filter · insight

**Title:** A filter for light

**Scene:** The rope and fence go. A lamp (`counter`, style `lamp`, tone `given`) at (60, 215). A beam (`segment`, tone `given`) along y 215 through filter 1 (`circle`, r 50, at (240, 215), with vertical axis lines and a bold double arrow along its axis), then on to x 470, thinner and fainter after the filter. End-on symbols above the beam: at (150, 90) four arrows ("unpolarised"), at (380, 90) one vertical arrow ("polarised"). Labels under the beam: "100%" (left of the filter) and "50%" (right). A label "filter 1" under the filter.

**Body:**

Light from a lamp or the Sun is <b>unpolarised</b>: its electric field wiggles in every direction across the beam, changing billions of times a second. A polaroid filter is like the fence for light. It has an <b>axis</b>, drawn here as lines, and lets through only the part of each wiggle along it.

Each wiggle can be split into a part along the axis and a part across it. On average over all directions, half the energy is along. So <b>one filter lets through 50%</b>, and the light that comes out is polarised along the filter's axis. Its colour hasn't changed, only its wiggle direction.

**Changes:** `− rope and fence` · `+ lamp and filter 1, axis vertical` · `+ unpolarised and polarised symbols` · `+ 100% → 50%`

**Metrics:** i0 = 100% · i1 = 50% · theta = ? · i2 = ?

### Step 4 · Two crossed filters · predict

**Title:** Add a second filter, turned 90°

**Scene:** As step 3, plus filter 2 (`circle`, r 50, at (470, 215)) with its axis lines horizontal, labelled "filter 2, turned 90°", the beam continuing to an eye label at x 700 ("your eye"), and a "?" over the beam after filter 2. After the reveal: no beam after filter 2; the after-symbol at (590, 90) is empty and the label reads "0%: dark" (tone `error`).

**Body:**

Now put a second filter after the first, with its axis turned 90°, across the first one. How much of the lamp's light comes out of filter 2?

After the reveal:

<b>None.</b> The light leaving filter 1 wiggles only up and down. Filter 2 lets through only side-to-side wiggles, and this light has no side-to-side part at all. The filters are called <b>crossed</b>, and together they block everything.

**Callout (warn):** A filter doesn't block a fixed fraction of whatever arrives. The first one halves unpolarised light. What the second one lets through depends only on the <b>angle between the two axes</b>.

**Changes:** `+ filter 2, axis horizontal` · `+ your eye` · `~ (after you answer) no light after filter 2`

**Metrics:** i0 = 100% · i1 = 50% · theta = 90° · i2 = ? (after the reveal: 0%)

**Interaction:** `predict`: "Out of filter 2 comes…" Choices: (a) "25%: each filter takes away half" (b) "50%: the second filter blocks the same light the first one did" (c) "none: it is dark" ✔ (d) "100%: two filters cancel out". Hint for (a): "That would be true if each filter took a fixed half. But the light reaching filter 2 already wiggles only one way. Does it have a part along filter 2's axis?" Hint for (b): "Filter 2 points the other way. It blocks the up-and-down wiggle that filter 1 let through." Hint for (d): "Filters can only take light away, never add it back."

### Step 5 · Turn the filter · explore

**Title:** Turn the second filter

**Scene:** The two-filter set-up moved up (beam at y 200). Filter 2's axis turned by the slider angle $\theta$ (with `turn`), labelled "θ = 60°". The beam after filter 2 is fainter as less passes. The after-symbol at (560, 85) shows the incoming vertical wiggle (dashed ghost), filter 2's axis (dashed line) and the part that passes (tone `result`, length $\cos\theta$ of the ghost). Below on the right: a graph (`plot`, frame x 460–760, y 320–410, from 0° to 180°, 0 to 50%) of the light out against $\theta$, with a dot at the current angle; tick labels "0°", "90°", "180°" and "50%". Labels under the beam: "100%", "50%" and the live brightness.

**Body:**

Turn filter 2 and watch the light that comes out. With the axes lined up ($\theta = 0°$) all of the 50% passes. As you turn, it dims. At 90° it is dark, and turning further brings it back, until at 180° the axes line up again.

This is your sunglasses and your phone. The screen's light has already passed through a filter inside the phone, so it is polarised. Your sunglasses are filter 2: tilt your head to 90° and the screen goes black.

**Changes:** `~ filter 2 turns with the slider` · `+ the part that passes, in the end-on view` · `+ graph of light out against angle`

**Metrics:** i0 = 100% · i1 = 50% · theta = 60° · i2 = 12.5% (live: 0° → 50%; 30° → 37.5%; 45° → 25%; 90° → 0%; 135° → 25%; 180° → 50%)

**Interaction:** `slider`: angle $\theta$ of filter 2, 0°–180° in steps of 15° (starts at 60°). Filter 2, the beam, the end-on arrows, the dot on the graph and the metrics update.

### Step 6 · Malus's law · derive

**Title:** Why the brightness follows cos²θ

**Scene:** The set-up goes. A large end-on diagram centred at (220, 260): the wiggle after filter 1 as a vertical arrow (tone `given`, length 150) labelled "$E$"; filter 2's axis as a dashed line at 60° to it; the arrow's part along the axis (tone `result`) labelled "$E\cos\theta$"; the part across (muted, dashed) labelled "$E\sin\theta$, blocked"; an angle mark "θ" between the arrow and the axis. Right: a `panel` titled "Malus's law" (x 450, w 320): "amplitude through: $E\cos\theta$", "brightness $\propto$ amplitude²", "$I_2 = I_1\cos^2\theta$", "$\theta = 60°$: $50\% \times 0.25 = 12.5\%$".

**Body:**

Split the wiggle that leaves filter 1 into two parts: one along filter 2's axis and one across it. The angle between the arrow and the axis is $\theta$, so the part along the axis has size <b>$E\cos\theta$</b>. That part passes; the part across is blocked.

The brightness of a wave grows as its amplitude squared (as the energy of an oscillation does). So the brightness is multiplied by $\cos^2\theta$: <b>$I_2 = I_1\cos^2\theta$</b>, Malus's law. At 60°, $\cos 60° = 0.5$, so a quarter of the 50% passes: 12.5%.

**Changes:** `− the set-up and graph` · `+ the wiggle split into two parts` · `+ Malus's law`

**Metrics:** i0 = 100% · i1 = 50% · theta = 60° · i2 = 12.5%

### Step 7 · A third filter · predict

**Title:** Slip a third filter in between

**Scene:** Three filters in a row along y 215: filter 1 (axis vertical) at x 190, a middle filter (axis at 45°) at x 370, filter 3 (axis horizontal) at x 550; the lamp at the left and "your eye" at the right. End-on symbols above the gaps. Before the reveal the beam stops at the middle filter with a "?" after it. After the reveal: the beam continues through all three, fainter each time; under the beam "100%", "50%", "25%", "12.5%"; the symbols show the wiggle vertical, then at 45°, then horizontal.

**Body:**

Start with crossed filters again: no light gets through. Now slide a third filter <b>between</b> them, with its axis at 45°. What comes out of the last filter?

After the reveal:

<b>Light gets through again: 12.5%.</b> Filter 1 lets out 50%, wiggling vertically. The middle filter is 45° from that, so it passes $\cos^2 45° = \tfrac12$ of it: 25%, now wiggling at 45°. The last filter is 45° from the middle one, so it passes half again: 12.5%. Each filter turns the wiggle a little, so it can reach the horizontal.

**Changes:** `− the derivation` · `+ three filters: 0°, 45°, 90°` · `~ (after you answer) light through all three`

**Metrics:** i0 = 100% · i1 = 50% · theta = 90° · i2 = ? (after the reveal: 12.5%)

**Interaction:** `predict`: "Out of the last filter comes…" Choices: (a) "nothing: an extra filter can only make it darker" (b) "some light: 12.5% of the lamp" ✔ (c) "25%, the same as at 45°" (d) "50%: the middle filter undoes the crossing". Hint for (a): "Each filter lets through the part of the wiggle along its own axis. The middle one turns the wiggle to 45°. Does that have a part along the last filter?" Hint for (c): "25% comes out of the middle filter. The last filter is 45° from that, so it takes away another half." Hint for (d): "Every filter passes only $\cos^2$ of what arrives. Multiply: $50\% \times \cos^2 45° \times \cos^2 45°$."

### Step 8 · Glare off water · insight

**Title:** Why sunglasses stop glare

**Scene:** The filters go. A side view of a lake: the water surface (`segment`, tone `blue`) at y 300 from x 40 to 760, water below it (`rect`, light blue fill), labelled "water, n = 1.33". The Sun (`counter`, tone `given`) at the upper left; a sunbeam to the point P (330, 300); a dashed normal at P. The reflected ray up to the right towards a sunglasses lens (`circle`, r 30) at (594, 102) and "your eye" beyond; the refracted ray into the water. Angle marks "53°" for the incoming and reflected rays from the normal, "37°" for the refracted ray, and a right-angle mark between the reflected and refracted rays. End-on symbols: four arrows on the sunbeam ("unpolarised"), one horizontal arrow on the reflected ray ("glare: side to side"). A `panel` titled "Brewster's angle" (x 470, w 300, lower right): "$\tan\theta_B = n$", "water: $\tan\theta_B = 1.33$, $\theta_B = 53°$", "reflected ⟂ refracted". Toggle "glasses off": the reflected ray reaches the eye. "Glasses on": the lens axis is vertical and the ray stops at the lens, labelled "glare blocked".

**Body:**

Sunlight reflecting off water, a wet road or a car bonnet comes off <b>mostly wiggling side to side</b>, parallel to the surface. At one angle, Brewster's angle, the reflected light is completely polarised. For water it is 53°, where $\tan\theta_B = 1.33$, the refractive index. There the reflected and refracted rays are exactly 90° apart.

Polaroid sunglasses have their axis <b>vertical</b>. Side-to-side glare is at 90° to it, so it is blocked, while light from everything else gets through at half brightness. Switch the glasses on and off.

**Changes:** `− three filters` · `+ sunlight reflecting off water` · `+ Brewster's angle` · `+ glasses toggle`

**Metrics:** i0 = 100% · i1 = ? · theta = 90° · i2 = 0% of the glare (with glasses on; glasses off: 100%)

**Interaction:** `toggle`: "glasses off" / "glasses on" (starts off). The sunglasses lens appears, and the reflected ray beyond it disappears; the label and the metric update.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The two-filter set-up at $\theta = 60°$ (12.5% out) on the top row, and a `panel` of rules below.

**Body:**

- Light is a transverse wave; the direction its electric field wiggles is its <b>polarisation</b>. Only transverse waves can be polarised.
- Unpolarised light wiggles every way. One polaroid filter passes <b>half</b> and polarises it along its axis.
- A second filter at angle $\theta$ passes $\cos^2\theta$ of that: <b>Malus's law, $I = I_1\cos^2\theta$</b>. Crossed filters (90°) pass nothing.
- A filter between crossed filters turns the wiggle in steps and lets light through.
- Reflected glare is polarised parallel to the surface, completely at Brewster's angle, $\tan\theta_B = n$; vertical-axis sunglasses block it.

**Callout (next):** Next: light behaves as a wave in every experiment so far. In quantum physics, it also arrives in tiny lumps.

**Changes:** `− the lake` · `+ two filters at 60°` · `+ recap card`

**Metrics:** i0 = 100% · i1 = 50% · theta = 60° · i2 = 12.5%

## Recap

- Polarisation: the direction of oscillation of the electric field, perpendicular to the direction of travel; evidence that light is transverse.
- A polariser halves unpolarised intensity and transmits light polarised along its transmission axis.
- Malus's law: $I = I_0\cos^2\theta$ for polarised light of intensity $I_0$ meeting a polariser at angle $\theta$.
- Crossed polarisers transmit nothing; an intermediate polariser at 45° transmits $\tfrac18$ of the original unpolarised intensity.
- Brewster's law: $\tan\theta_B = n$; at $\theta_B$ the reflected light is completely polarised and the reflected and refracted rays are perpendicular.

## Practice

1. Unpolarised light of intensity 800 W/m² passes through one polaroid filter. What intensity comes out? — **Answer:** 400 W/m² — _Why:_ one filter passes half of unpolarised light: $800 \div 2 = 400$ W/m².
2. That light then meets a second filter whose axis is at 30° to the first. What comes out? — **Answer:** 300 W/m² — _Why:_ $I = 400 \times \cos^2 30° = 400 \times 0.75 = 300$ W/m².
3. At what angle between two filters does the second one let through half the light that leaves the first? — **Answer:** 45° — _Why:_ $\cos^2\theta = \tfrac12$, so $\cos\theta = 0.707$ and $\theta = 45°$.
4. Glass has refractive index 1.5. At what angle of incidence is light reflected from glass completely polarised? — **Answer:** 56.3° — _Why:_ $\tan\theta_B = 1.5$, so $\theta_B = 56.3°$ (and the refracted ray is at 33.7°, making 90° with the reflected ray).
5. Unpolarised light of 1000 W/m² passes through three filters with axes at 0°, 30° and 90°. How much comes out of the last one? — **Answer:** about 94 W/m² — _Why:_ $1000 \div 2 = 500$; $500 \times \cos^2 30° = 375$; the last filter is $60°$ from the middle one: $375 \times \cos^2 60° = 93.75 \approx 94$ W/m².

## Visuals needed

- `polariser` (new): a filter seen face-on, a `circle` with parallel axis lines (`segment`s) that turn together with `turn` about the centre.
- `endOn` (new): a small `circle` with double-headed `segment` arrows showing the wiggle direction seen along the beam; four arrows for unpolarised light; a dashed ghost and a component arrow in step 5.
- `rope` and `fence` (new): an open `polygon` for the rope (vertical wiggle drawn as a sine; sideways wiggle drawn slanted, in an oblique view) and two slanted `polygon` boards with a gap.
- `lamp`: `counter` style `lamp`; the beam a `segment` whose opacity follows the brightness.
- `plot`: light out against angle, $50\cos^2\theta$ %, with a dot.
- `ray`, `angle`: the lake reflection with Brewster's angle and a right-angle mark.
- `panel`: Malus's law, Brewster's angle, recap.

## Next up

`photoelectric-effect`: light has shown itself to be a wave; shining it on a metal reveals that it also comes in packets of energy, photons.
