---
id: expanding-universe
module: 18-relativity-and-cosmos
title: Redshift and the expanding universe
summary: Hydrogen's red line sits at 656 nm in every lab, but in a far galaxy's light it turns up at 678 nm. That small shift tells you the galaxy is racing away, and that the whole universe is growing.
level: advanced
minutes: 10
requires: [doppler-effect, stars]
curricula: [CBSE 12, ISC 12, A Level 9702]
---

# Redshift and the expanding universe

## Why this matters

Glowing hydrogen always gives the same colours: its red line is at 656 nm in any lab in the world. In the light of a far galaxy the same pattern of lines turns up, but every line has slid towards the red end. The same Doppler effect that lowers a passing siren's note tells you how fast the galaxy is moving away. Measure enough galaxies and you find something astonishing: the whole universe is getting bigger.

## Goals

1. Predict what a shift towards longer wavelengths means (ticks at step 2)
2. See that every line in a spectrum shifts by the same fraction (ticks at step 3)
3. Show that, for speeds much less than light's, $\frac{\Delta\lambda}{\lambda} = \frac{v}{c}$ (ticks at step 4)
4. Use Hubble's law $v = H_0 d$ to find a galaxy's distance from its speed (ticks at step 5)
5. Explain why every galaxy sees the others moving away, with no centre (ticks at step 6)
6. Describe redshift as light stretched by stretching space (ticks at step 7)

## Misconceptions this lesson fixes

- **"Redshifted" means the galaxy looks red** → every line moves a little towards longer wavelengths; a galaxy 3% redshifted looks the same colour to your eye (step 2).
- **A redder line means a cooler star** → a cooler star changes how bright the colours are, not where hydrogen's lines sit; the lines themselves have moved, so the source is moving (steps 2–3).
- **Galaxies are flying away from us, so we are at the centre** → every galaxy sees all the others moving away in the same way; there is no centre (step 6).
- **Everything is expanding, so you, Earth and the Milky Way are growing too** → gravity and other forces hold these together; only the gaps between far-apart galaxy groups grow, and nearby Andromeda is even coming towards us (step 7).

## Metrics (HUD)

| key   | label      | meaning                                         |
| ----- | ---------- | ----------------------------------------------- |
| shift | Line shift | how far hydrogen's 656 nm line has moved, in nm |
| v     | Speed away | how fast the galaxy is moving away from us      |
| d     | Distance   | how far away the galaxy is                      |

Checked values (python3). $c = 3.00 \times 10^8$ m/s $= 3.00 \times 10^5$ km/s. Hydrogen's visible lines (from `bohr-model` and `energy-levels-and-lasers`): 410, 434, 486, 656 nm. The galaxy: 656 → 678 nm, $\Delta\lambda = 22$ nm, $\frac{22}{656} = 0.0335$, $v = 0.0335 \times 3.00 \times 10^5 = 10\,060$ km/s ("about 10,000 km/s"). At exactly 10,000 km/s every line is multiplied by $1 + \frac{1}{30}$: 410 → 423.7, 434 → 448.5, 486 → 502.2, 656 → 677.9 nm. Slider (656 nm line, shift $656 \times v/c$): −6000 km/s → 642.9 nm (−13.1); 0 → 656.0; 6000 → 669.1 (+13.1); 10,000 → 677.9 (+21.9); 20,000 → 699.7 (+43.7); 30,000 → 721.6 nm (+65.6, now infrared); other lines at 30,000 km/s: 451.0, 477.4, 534.6 nm; at −6000: 401.8, 425.3, 476.3 nm. $H_0 = 70$ km/s per Mpc; 1 Mpc (megaparsec) = 3.26 million light-years $= 3.09 \times 10^{22}$ m. Galaxy: $d = 10\,000 \div 70 = 142.9$ Mpc ("143 Mpc"), $\times 3.26 = 466$ million light-years ("about 470 million"). Galaxy clusters on the graph (rounded modern values): Virgo 17 Mpc, 1100 km/s (ratio 65); Hydra 50 Mpc, 3800 km/s (76); Perseus 75 Mpc, 5400 km/s (72); Coma 100 Mpc, 6900 km/s (69). Lattice (step 6): gaps 10 Mpc grow to 15 Mpc; 2 steps: 20 → 30 Mpc. Andromeda approaches at about 300 km/s: $656 \times (1 - 300/300\,000) = 655.3$ nm. Practice: $5/486 \times 3.00 \times 10^5 = 3086$ km/s; $656 \times 1.05 = 688.8$ nm; $70 \times 200 = 14\,000$ km/s; $0.7/656 \times 3.00 \times 10^5 = 320$ km/s; $21.7/434 = 0.0500$, $v = 15\,000$ km/s, $d = 214$ Mpc $= 699$ million light-years.

## Storyboard

### Step 1 · A galaxy's light · problem

**Title:** Why has hydrogen's red line moved?

**Scene:** Top: a far galaxy (`polygon` ellipse, tone `accent`, fill, centre (120, 75)) labelled "a far galaxy", a wavy arrow of light (open `polygon` + arrow `segment`, tone `error`) to Earth (`circle`, `blue`, filled, at (650, 75)) labelled "Earth". Two spectrum strips (x 150–730, 400 to 750 nm, rainbow `rect` bands, the part past 700 nm grey, labelled "infrared" over the top strip): "hydrogen in a lab" (y 175–215) with four dark lines (`segment`s) at 410, 434, 486, 656 nm and "656 nm" over the red one; "the galaxy's light" (y 270–310) with the same pattern at 423.7, 448.5, 502.2, 677.9 nm and "678 nm" over the red one. Wavelengths "400 nm", "500", "600", "700" under the lower strip. Bottom: "The red line moved from 656 nm to 678 nm. Why?" (tone `unknown`).

**Body:**

Hydrogen always marks the same four visible wavelengths. In the light of a star they show up as dark lines, and the red one sits at <b>656 nm</b>, in every lab on Earth and in the Sun.

A telescope splits the light of a far galaxy into its colours. The same pattern of four lines is there, but the red line is at <b>678 nm</b>, and every other line has moved too. What has happened to this light?

**Callout (concept):** A galaxy is a huge family of stars, like our Milky Way. Its spectrum shows the dark lines of the hydrogen in its stars, at the wavelengths you met in the atom lessons.

**Changes:** `+ a far galaxy and Earth` · `+ hydrogen's lines in a lab` · `+ the same lines in the galaxy's light`

**Metrics:** shift = ? · v = ? · d = ?

### Step 2 · Away or towards? · predict

**Title:** What does a longer wavelength mean?

**Scene:** Same. After the reveal: an arrow (tone `blue`) on the galaxy pointing away from Earth, "moving away", and the bottom line becomes "redshift: its light waves are stretched" (tone `result`).

**Body:**

Every line in the galaxy's light has moved to a <b>longer wavelength</b>, towards the red end. What does that tell you about the galaxy?

After the reveal:

The galaxy is <b>moving away</b> from us. Just as a siren driving away sounds lower, a light source moving away sends you stretched waves: every wavelength gets longer.

Astronomers call this a <b>redshift</b>: a shift towards the red end. A source coming towards you gives a <b>blueshift</b>.

**Callout (warn):** "Redshifted" does not mean "looks red". Every line moves along by about 3%, so the galaxy looks the same colour to your eye. A cooler star changes how bright each colour is, but it cannot move hydrogen's lines: only motion does that.

**Changes:** `~ (after you answer) the galaxy's arrow and the answer`

**Metrics:** shift = 22 nm · v = ? · d = ? (after the answer: v = moving away)

**Interaction:** `predict`: "The lines have moved to longer wavelengths, so the galaxy is…" Choices: (a) "moving away from us" ✔ (b) "coming towards us" (c) "cooler than the Sun, so its light is redder" (d) "red in colour". Hint for (b): "Think of the siren: coming towards you, its waves were squashed and its note was higher. Here the waves are longer." Hint for (c): "A cooler star glows with more red light, but hydrogen's lines stay at 656 nm. Something has moved the lines themselves." Hint for (d): "Every line moved by only about 3%. Your eye would not notice the colour change at all."

### Step 3 · Faster, further shift · explore

**Title:** Every line shifts by the same fraction

**Scene:** As step 1, with the galaxy's arrow and a line at the top: "galaxy moving away at 10,000 km/s" (or "coming towards us at 6000 km/s", or "standing still"). The galaxy's four lines move with the slider. Under the strips, two readouts: "656 nm → 677.9 nm (+21.9 nm)" and "486 nm → 502.2 nm (+16.2 nm)", and a line "every line grows by the same fraction: 0.033" (tone `result`). The slider sets the galaxy's speed.

**Body:**

Drag the galaxy's speed. The faster it moves away, the further every line slides towards the red. At 30,000 km/s the 656 nm line has slid right out of the visible band, into the infrared.

The red line moves more nanometres than the blue ones, but each line grows by the <b>same fraction</b> of its own wavelength. Drag below zero: a galaxy coming towards us gives a <b>blueshift</b>.

**Callout (tip):** Because all four lines move by the same fraction, astronomers can be sure the shift comes from motion, and not from some other change in the gas.

**Changes:** `+ speed slider` · `~ the galaxy's lines move with its speed` · `+ the shift of two lines`

**Metrics:** shift = 21.9 nm · v = 10,000 km/s · d = ? (live: −6000 → −13.1 nm; 0 → 0 nm; 6000 → 13.1 nm; 20,000 → 43.7 nm; 30,000 → 65.6 nm)

**Interaction:** `slider`: speed away $v$, −6000 to 30,000 km/s in steps of 2000 km/s (starts at 10,000). The four lines, the top line, the readouts and the metrics update. Negative speeds mean "coming towards us".

### Step 4 · How fast is it going? · derive

**Title:** Working out the speed

**Scene:** The strips go. A strip of space (x 40–480), not to scale: Earth far off to the right ("to Earth →"). The galaxy (`polygon` ellipse) at x 80, a faint copy (opacity 0.35) at x 140 where it was one period ago. A crest (`segment`, vertical, tone `blue`) at x 440, "first crest", and another at x 80, "next crest". Three double arrows: x 140–440, "$cT = \lambda$"; x 80–140, "$vT$"; x 80–440, "$\lambda' = (c + v)T$" (tone `result`). Under it: "the galaxy's move is drawn far too big" (tone `muted`). Right: a `panel` "The galaxy's speed" (x 505, w 270): "$\lambda' = \lambda + vT = \lambda\left(1 + \frac{v}{c}\right)$", "$\frac{\Delta\lambda}{\lambda} = \frac{v}{c}$", "$\frac{22}{656} = 0.0335$", "$v = 0.0335 \times 3.00 \times 10^5$ km/s", "$v \approx 10\,000$ km/s".

**Body:**

Follow one period $T$, the time between two crests. The first crest travels a distance $cT$, which is one wavelength $\lambda$. Meanwhile the galaxy moves away a distance $vT$ before it sends the next crest. So the crests arrive spread out: $\lambda' = \lambda + vT$.

Since $T = \frac{\lambda}{c}$, the stretch is $\Delta\lambda = \lambda\frac{v}{c}$, so <b>$\frac{\Delta\lambda}{\lambda} = \frac{v}{c}$</b>. The galaxy's lines grew by 3.35%, so it moves at 3.35% of light's speed: about <b>10,000 km/s</b>.

**Callout (insight):** Light needs no air to travel in, so only the speed of the galaxy compared with you counts. This simple rule works while $v$ is much less than $c$; nearer light's speed you need relativity's version.

**Changes:** `− the strips` · `+ one period of the light, not to scale` · `+ the working`

**Metrics:** shift = 22 nm · v = 10,000 km/s · d = ?

### Step 5 · Hubble's law · insight

**Title:** The further away, the faster

**Scene:** A graph (frame x 110–520, y 60–360): distance 0 to 150 Mpc across, speed away 0 to 11,000 km/s up. Four galaxy clusters (`point`s, tone `accent`) labelled "Virgo", "Hydra", "Perseus", "Coma". A straight line through the origin (tone `blue`), $v = 70d$. The galaxy (`point`, tone `result`) at (143 Mpc, 10,000 km/s), dashed lines to both axes, labelled "the galaxy". Right: a `panel` "Hubble's law" (x 545, w 230): "$v = H_0 d$", "$H_0 \approx 70$ km/s per Mpc", "$d = \frac{10\,000}{70} = 143$ Mpc", "about 470 million light-years".

**Body:**

In 1929 Edwin Hubble, building on work by Georges Lemaître, plotted galaxies' speeds against their distances. Far-off galaxies are all moving away, and the points fall on a straight line: <b>twice as far away, twice as fast</b>.

This is <b>Hubble's law</b>, $v = H_0 d$. Today's value of the Hubble constant is $H_0 \approx 70$ km/s for every megaparsec (Mpc) of distance. So the galaxy, at 10,000 km/s, is $10\,000 \div 70 = 143$ Mpc away.

**Callout (tip):** A megaparsec is about 3.26 million light-years ($3.09 \times 10^{22}$ m). So 143 Mpc is about 470 million light-years: the light you see left the galaxy before there were dinosaurs.

**Changes:** `− the period drawing and working` · `+ speed against distance for four galaxy clusters` · `+ the galaxy on the line`

**Metrics:** shift = 22 nm · v = 10,000 km/s · d = 143 Mpc

### Step 6 · Where is the centre? · explore

**Title:** Every galaxy sees the same thing

**Scene:** The graph goes. Left: fifteen galaxies (`counter`s, tone `accent`) on a 5 × 3 grid, 60 units apart, with faint copies (opacity 0.3) where they were before. Each has grown its gaps by half; the ringed galaxy (`circle`, tone `result`) stays put and arrows (`segment`, tone `blue`) run from each faint copy to its new place. Top: "every gap grows by half". Right: a `panel` (x 500, w 275) titled "Seen from the middle galaxy" or "Seen from a corner galaxy": "1 gap away: 10 → 15 Mpc", "it moved 5 Mpc", "2 gaps away: 20 → 30 Mpc", "it moved 10 Mpc". Under it: "twice as far, twice as fast" and "every galaxy sees Hubble's law" (tone `result`).

**Body:**

Picture a loaf of raisin bread rising in the oven. Every gap between raisins grows by the same fraction, so a raisin twice as far away moves away twice as fast. Switch which galaxy you watch from.

From the middle or from a corner, you see the <b>same</b> thing: all the others moving away, faster in proportion to their distance. Every galaxy sees Hubble's law. So the universe has <b>no centre</b>, and it isn't expanding into an empty room around it.

**Callout (warn):** All galaxies moving away from us does not put us at the centre. Watchers in every galaxy see exactly the same, because it is the gaps between galaxies that grow.

**Changes:** `− the graph` · `+ a grid of galaxies, before and after` · `+ choose which galaxy you watch from`

**Metrics:** shift = 22 nm · v = 10,000 km/s · d = 143 Mpc

**Interaction:** `toggle`: "From the middle galaxy", "From a corner galaxy". The ring, the arrows, the faint copies and the panel title change; the numbers stay the same.

### Step 7 · Stretching space · insight

**Title:** The light stretches with space

**Scene:** The grid goes. Two strips, drawn for a much further galaxy whose light was doubled. Top (y 120): "when the light left": the galaxy (ellipse) at x 80, the Milky Way (`polygon` ellipse, tone `blue`) at x 380, a light wave between them (open `polygon` sine, tone `error`) with wavelength 40 units. Bottom (y 300): "when the light arrives: every gap twice as big": the galaxy at x 80, the Milky Way at x 680, the same wave stretched to 80 units. Right of the top strip: "drawn for a galaxy so far away" / "that space doubled on the way" (tone `muted`).

**Body:**

A better picture than galaxies flying through space: <b>space itself is stretching</b>. The galaxies sit still in their own patch of space, but the space between them grows.

Light crossing that space gets stretched with it. If every gap grows 3.35% while the light travels, its waves grow 3.35% too. That is the redshift you measured. For the furthest galaxies the waves arrive several times longer than they left.

**Callout (warn):** You, Earth and the Milky Way are not growing. Gravity and the forces in atoms hold them together, so only the gaps between far-apart galaxy groups grow. Our neighbour Andromeda is even coming towards us at about 300 km/s: its light is blueshifted.

**Changes:** `− the grid of galaxies` · `+ light leaving a galaxy, and arriving stretched`

**Metrics:** shift = 22 nm · v = 10,000 km/s · d = 143 Mpc

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the small Hubble graph from step 5 (frame x 60–330, y 90–330), with the line and the galaxy. Right: a `panel` of rules (x 360, w 415).

**Body:**

- Light from a source moving away is <b>redshifted</b>: every wavelength gets longer. Coming towards you, it is blueshifted.
- For speeds much less than light's: $\frac{\Delta\lambda}{\lambda} = \frac{v}{c}$.
- <b>Hubble's law:</b> far galaxies move away at $v = H_0 d$, with $H_0 \approx 70$ km/s per Mpc.
- Every galaxy sees the same thing: the universe has <b>no centre</b>.
- Space itself stretches, and stretches the light crossing it. Bound things like you, Earth and the Milky Way don't stretch.

**Callout (next):** Next: run the expansion backwards. When was everything together, and where did that hot beginning leave its glow?

**Changes:** `− the stretched light` · `+ Hubble's graph` · `+ recap card`

**Metrics:** shift = 22 nm · v = 10,000 km/s · d = 143 Mpc

## Recap

- Redshift: light from a source moving away arrives with longer wavelengths; blueshift for one coming closer.
- Every line shifts by the same fraction: $\frac{\Delta\lambda}{\lambda} = \frac{v}{c}$ when $v \ll c$.
- Hubble's law: $v = H_0 d$, $H_0 \approx 70$ km/s per Mpc (1 Mpc ≈ 3.26 million light-years).
- Every galaxy sees the others moving away: the universe expands with no centre.
- The gaps between galaxy groups stretch, and light crossing them stretches too.

## Practice

1. A galaxy's 486 nm hydrogen line arrives at 491 nm. How fast is the galaxy moving away? — **Answer:** about 3100 km/s — _Why:_ $\frac{\Delta\lambda}{\lambda} = \frac{5}{486} = 0.0103$; $v = 0.0103 \times 3.00 \times 10^5 = 3086$ km/s.
2. A galaxy moves away at 15,000 km/s. Where does hydrogen's 656 nm line appear in its light? — **Answer:** about 689 nm — _Why:_ $\frac{v}{c} = \frac{15\,000}{300\,000} = 0.05$; $656 \times 1.05 = 688.8$ nm.
3. Using $H_0 = 70$ km/s per Mpc, how fast does a galaxy 200 Mpc away move away from us? — **Answer:** 14,000 km/s — _Why:_ $v = H_0 d = 70 \times 200 = 14\,000$ km/s.
4. In Andromeda's light, the 656 nm line arrives at 655.3 nm. Is Andromeda moving towards us or away, and how fast? — **Answer:** towards us, at about 320 km/s — _Why:_ the line got shorter (a blueshift), by 0.7 nm: $v = \frac{0.7}{656} \times 3.00 \times 10^5 = 320$ km/s.
5. A galaxy's 434 nm line arrives at 455.7 nm. How fast is it moving away, and how far away is it? — **Answer:** 15,000 km/s; about 214 Mpc (about 700 million light-years) — _Why:_ $\frac{21.7}{434} = 0.05$, so $v = 0.05 \times 3.00 \times 10^5 = 15\,000$ km/s; $d = \frac{15\,000}{70} = 214$ Mpc, and $214 \times 3.26 = 699$ million light-years.

## Visuals needed

- Spectrum strip (new, for kit `physics-2d`): a band from 400 to 750 nm in rainbow colours (infrared grey) with dark lines at chosen wavelengths. Until it exists: `rect` bands and vertical `segment`s.
- Galaxy (new): a flattened glowing ellipse; `polygon` (sampled ellipse) with a bright `counter` core.
- Light wave: an open `polygon` sine with an arrow `segment` at the tip; stretched by drawing a longer wavelength.
- One period, not to scale: ellipses, crest `segment`s and double-arrow `segment`s, as in `doppler-effect`.
- `axes` + `point` + `line`: Hubble's graph of speed against distance.
- Grid of galaxies: `counter`s with faint copies and arrow `segment`s, scaled about the chosen galaxy.
- `panel`: the working, Hubble's law, the views from two galaxies, recap rules.

## Next up

`big-bang`: if every galaxy is moving apart, they were once together. Next you run the film backwards to find when, and find the glow that hot beginning left behind.
