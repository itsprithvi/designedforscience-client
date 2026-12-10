---
id: stars
module: 18-relativity-and-cosmos
title: 'Stars: brightness, colour and the HR diagram'
summary: Every star is only a dot of light, yet from that dot astronomers work out how hot it is, how big, how powerful, and how long it will live.
level: advanced
minutes: 10
requires: [thermal-radiation, fission-and-fusion]
curricula: [A Level 9702, University year 1]
---

# Stars: brightness, colour and the HR diagram

## Why this matters

Look up at Orion on a winter night: red Betelgeuse, blue-white Rigel, and nearby Sirius, the brightest star in the sky. No one has ever been to a star, and through any telescope most stars are still dots. Yet from that dot of light you can work out a star's power, temperature and size, sort every star onto one chart, and see what makes it shine and how long it will last.

## Goals

1. Explain why how bright a star looks depends on both its power and its distance (ticks at step 2)
2. Use the inverse-square law $b = L/4\pi d^2$ to find the Sun's power (ticks at step 4)
3. Find a star's temperature from its colour, and its radius from $L = 4\pi R^2 \sigma T^4$ (ticks at step 5)
4. Read the HR diagram: main sequence, giants, supergiants and white dwarfs (ticks at step 7)
5. Explain how fusion powers a star, and why heavy stars live short lives (ticks at step 9)

## Misconceptions this lesson fixes

- **The brightest-looking star is the most powerful** → a star 4 times as powerful but twice as far away looks exactly as bright (step 2).
- **A cool, red star must be small and weak** → Betelgeuse is cooler than the Sun but 870 times wider and 100 000 times as powerful (step 5).
- **Stars burn like a fire** → a Sun made of coal would last about 5000 years; fusion has kept it shining for 4.6 billion (step 8).
- **A bigger star has more fuel, so it lives longer** → 10 times the Sun's mass lasts about 30 million years, not 100 billion (step 9).

## Metrics (HUD)

| key    | label       | meaning                                           |
| ------ | ----------- | ------------------------------------------------- |
| bright | Brightness  | power arriving on each square metre here, in W/m² |
| lum    | Luminosity  | the star's total power, in watts or in Suns       |
| temp   | Temperature | the star's surface temperature, in kelvin         |
| size   | Radius      | the star's radius, in metres or in Sun radii      |

Constants and checks (python3), as in `thermal-radiation`: $b_{\text{Wien}} = 2.9 \times 10^{-3}$ m K, $\sigma = 5.67 \times 10^{-8}$ W/(m² K⁴), Sun 5800 K (peak 500 nm), Betelgeuse 3500 K (peak 829 nm), Rigel 12 000 K (242 nm); $c = 3.00 \times 10^8$ m/s. Earth–Sun distance $d = 1.5 \times 10^{11}$ m; $4\pi d^2 = 2.83 \times 10^{23}$ m²; measured 1360 W/m² gives $L_\odot = 3.79 \times 10^{26}$ W ("$3.8 \times 10^{26}$ W"); back again $3.8 \times 10^{26}/2.83 \times 10^{23} = 1344$ W/m². Inverse square, $1360/d^2$: 1 → 1360, 2 → 335, 3 → 149, 4 → 84 W/m² (1, 4, 9, 16 squares). Light-year $9.46 \times 10^{15}$ m ("about $9.5 \times 10^{15}$ m"). Predict: A ($4L_\odot$ at 20 ly) and B ($L_\odot$ at 10 ly) both $3.38 \times 10^{-9}$ W/m² ("$3.4 \times 10^{-9}$"). Sun's radius $\sqrt{3.8 \times 10^{26}/(4\pi \sigma\, 5800^4)} = 6.86 \times 10^8$ m ("$6.9 \times 10^8$ m"; measured $7.0 \times 10^8$). Betelgeuse, $L = 10^5 L_\odot = 3.8 \times 10^{31}$ W: $R = 5.96 \times 10^{11}$ m ("$6.0 \times 10^{11}$ m"), $= 868 R_\odot$ ("about 870"), $= 3.97$ AU ("about 4 times the Earth–Sun distance"). In Suns, $L = R^2 (T/5800)^4$, so $R = \sqrt{L}/(T/5800)^2$: Sun 1; Sirius A 9900 K, 25 → 1.7; Proxima Centauri 3000 K, 0.0017 → 0.15; Aldebaran 3900 K, 440 → 46; Rigel 12 000 K, 120 000 → 81; Betelgeuse 3500 K, 100 000 → 868; Sirius B 25 000 K, 0.03 → 0.0093 ($6.4 \times 10^6$ m, Earth-sized). Fusion: $m = L/c^2 = 3.8 \times 10^{26}/9 \times 10^{16} = 4.22 \times 10^9$ kg/s ("4.2 million tonnes a second"). Four hydrogen-1 atoms $4 \times 1.007825 = 4.031300$ u become helium-4, 4.002602 u: $0.028698$ u $= 0.71\%$ ("0.7%"); hydrogen used $4.22 \times 10^9/0.007 = 6.0 \times 10^{11}$ kg/s ("600 million tonnes a second"). Lifetime: Sun's mass $2.0 \times 10^{30}$ kg, about a tenth fuses: $0.1 \times 2.0 \times 10^{30} \times 0.007 \times 9 \times 10^{16} = 1.26 \times 10^{44}$ J ("$1.3 \times 10^{44}$ J"), $\div 3.8 \times 10^{26}$ W $= 3.3 \times 10^{17}$ s $= 10.5$ billion years ("about 10 billion"). Coal at 30 MJ/kg (as in `fission-and-fusion`): $2.0 \times 10^{30} \times 3.0 \times 10^7/3.8 \times 10^{26} = 1.6 \times 10^{11}$ s $= 5000$ years. Main sequence $L \propto M^{3.5}$: $10^{3.5} = 3162$ ("about 3000"); lifetime $10/3162 \times 10^{10} = 3.2 \times 10^7$ years ("about 30 million"); $2 M_\odot$: 11 times the power, 1.8 billion years. HR diagram: temperature 40 000 K → 2500 K (4 doublings, 85 units each, hot on the left), luminosity $10^{-6}$ to $10^9$ Suns (22 units per power of ten).

## Storyboard

### Step 1 · Dots of light · problem

**Title:** What can a dot of light tell you?

**Scene:** Left: a night sky (`rect`, x 40–480, y 50–410, tone `muted`, light fill) with Orion drawn as star `counter`s: Betelgeuse (red, tone `error`, top left), Bellatrix, three belt stars, Saiph (all `blue`, small), Rigel (`blue`, larger, bottom right), and Sirius (`blue`, largest) to the lower left, each named one labelled ("Betelgeuse", "Rigel", "Sirius"). Right: `text` "Every star is a dot of light." and four questions, each on its own line: "How powerful?", "How hot?", "How big?", "What makes it shine?" (tone `unknown`).

**Body:**

On a clear night, find Orion. <b>Betelgeuse</b>, at one shoulder, glows red. <b>Rigel</b>, at one foot, is blue-white. Below them, Sirius outshines every other star in the sky.

Even through a big telescope, almost every star is a dot. No one has ever been to one. <b>How can a dot of light tell you how powerful, how hot and how big a star is?</b>

**Callout (concept):** Distances to stars are measured in light-years: the distance light travels in a year, about $9.5 \times 10^{15}$ m. Sirius is 8.6 light-years away.

**Changes:** `+ night sky with Orion and Sirius` · `+ four questions`

**Metrics:** bright = ? · lum = ? · temp = ? · size = ?

### Step 2 · Near or powerful? · predict

**Title:** Which star looks brighter?

**Scene:** The sky goes. Two rows, each starting from you (`counter`, `blue`, labelled "you") at x 70, drawn to scale (30 units per light-year). Top row (y 150): star A (`counter`, r 22, tone `given`) at x 670, a dimension `segment` "20 light-years", label "A: 4 × the Sun's power". Bottom row (y 310): star B (`counter`, r 11, tone `given`) at x 370, "10 light-years", "B: the Sun's power". At the bottom: "Which looks brighter?" (tone `unknown`). After the reveal: under each star "$3.4 \times 10^{-9}$ W/m²", and "They look exactly as bright." (tone `result`).

**Body:**

Star A gives out 4 times as much power as the Sun, and it is 20 light-years away. Star B is a twin of the Sun, 10 light-years away. Seen from Earth, which looks brighter?

After the reveal:

<b>They look exactly as bright.</b> Star A sends out 4 times the power, but it is twice as far away, and twice as far spreads its light over 4 times the area. So each square metre of your eye gets the same: $3.4 \times 10^{-9}$ W.

**Callout (warn):** How bright a star looks is not how powerful it is. A dim-looking star may be a giant far away; a bright one may be a small star nearby.

**Changes:** `− sky` · `+ two stars at different distances` · `~ (after you answer) their brightness`

**Metrics:** bright = ? · lum = 4 Suns and 1 Sun · temp = ? · size = ? (after the answer: bright = 3.4 × 10⁻⁹ W/m² each)

**Interaction:** `predict`: "Seen from Earth…" Choices: (a) "A looks brighter: it gives out 4 times the power" (b) "B looks brighter: it is closer" (c) "they look exactly as bright" ✔ (d) "A looks twice as bright: 4 times the power, but twice as far". Hint for (a): "Power isn't everything. A is twice as far away: how much more does its light spread out?" Hint for (b): "B is closer, but A is much more powerful. Work out both effects." Hint for (d): "Twice as far doesn't halve the brightness. The light spreads over a sphere, and twice the radius gives 4 times the area."

### Step 3 · Light spreads out · explore

**Title:** Twice as far, a quarter as bright

**Scene:** The rows go. The Sun (`counter`, tone `given`) at (70, 200), labelled "Sun". Two faint `segment`s fan out from it. At distances 1, 2, 3 and 4 (150 units apart) a square `grid` of 1×1, 2×2, 3×3 and 4×4 cells (22 units each) sits in the fan, with "$d$ = 1…4" above and "1 square", "4 squares", "9 squares", "16 squares" under it. The grid at the chosen distance is shaded (tone `accent`); the others are faint. Under them a `panel` (x 60–740): "the same light covers $d^2$ squares", "brightness $b = L / 4\pi d^2$", "at $d$ × Earth's distance: (value) W/m²".

**Body:**

Light leaves a star in every direction, spreading over a bigger and bigger sphere. Drag the slider. The same light that fills one square at Earth's distance covers 4 squares twice as far, and 9 squares three times as far.

So the brightness, the power on each square metre, falls as $1/d^2$. A sphere of radius $d$ has area $4\pi d^2$, so <b>$b = L / 4\pi d^2$</b>, where $L$ is the star's total power, its <b>luminosity</b>.

**Callout (tip):** This is the inverse-square law. You can feel it with a heater: step back to twice the distance and you get a quarter of the warmth.

**Changes:** `− two stars` · `+ the Sun and four grids` · `+ the inverse-square law` · `+ distance slider`

**Metrics:** bright = 1360 W/m² · lum = ? · temp = ? · size = ? (live: 2 → 340 W/m²; 3 → 151; 4 → 85)

**Interaction:** `slider`: distance, 1–4 times Earth's distance from the Sun, in steps of 1 (starts at 1). The shaded grid, the panel and the brightness metric update.

### Step 4 · The Sun's power · derive

**Title:** Weighing the Sun's power

**Scene:** The grids go. Left: the Sun (`counter`, tone `given`) at (200, 230) inside a dashed sphere (`circle`, r 150) through the Earth (`counter`, `blue`) at (350, 230). A `segment` from Sun to Earth labelled "$1.5 \times 10^{11}$ m". Labels "Sun", "Earth", and "1360 W/m² arrives at Earth". Right: a `panel` "The Sun's power" (x 400, w 375): "at Earth: $b = 1360$ W/m²", "$d = 1.5 \times 10^{11}$ m", "sphere: $4\pi d^2 = 2.83 \times 10^{23}$ m²", "$L = 4\pi d^2 \times b$", "$L = 3.8 \times 10^{26}$ W" (highlighted).

**Body:**

Above the air, each square metre facing the Sun gets 1360 W. All the Sun's power passes through a sphere whose radius is the Earth–Sun distance. Run the law backwards: $L = 4\pi d^2 b$.

That sphere has an area of $2.83 \times 10^{23}$ m², so the Sun's luminosity is <b>$3.8 \times 10^{26}$ W</b>. Units: W/m² × m² = W. For any star, measure its brightness and its distance, and you have its power.

**Callout (insight):** Astronomers often give a star's luminosity in Suns: Sirius is about 25 Suns, Rigel about 120 000.

**Changes:** `− grids` · `+ the Sun, Earth and the sphere between them` · `+ working: L = 4πd²b`

**Metrics:** bright = 1360 W/m² · lum = 3.8 × 10²⁶ W · temp = ? · size = ?

### Step 5 · Colour and size · derive

**Title:** Cool, but enormous

**Scene:** The sphere goes. Left, drawn to scale (45 units per Earth–Sun distance) round the Sun (tiny `counter`) at (210, 225): Betelgeuse's surface (`circle`, r 179, tone `error`, filled), labelled "Betelgeuse's surface", and dashed `circle`s for the orbits of Earth (r 45) and Mars (r 68), labelled "Earth" and "Mars", with "dashed: the orbits of Earth and Mars" under it. Right: a `panel` "Betelgeuse" (x 420, w 355): "Wien: peak 829 nm, so $T = 3500$ K", "$L = 10^5 \times$ Sun $= 3.8 \times 10^{31}$ W", "$L = 4\pi R^2 \times \sigma T^4$", "$R = \sqrt{L / 4\pi\sigma T^4}$", "$R = 6.0 \times 10^{11}$ m" (highlighted), "about 870 times the Sun's radius". Under it: "Cooler than the Sun, yet far bigger." (tone `result`).

**Body:**

A star's colour gives its temperature, by Wien's law. Betelgeuse's light peaks at 829 nm, so its surface is 3500 K, cooler than the Sun. Each square metre of a star gives out $\sigma T^4$, and a sphere has $4\pi R^2$ square metres, so <b>$L = 4\pi R^2 \sigma T^4$</b>.

Betelgeuse gives out 100 000 times the Sun's power. Solve for $R$: <b>$6.0 \times 10^{11}$ m</b>, about 870 times the Sun's radius. Put it where the Sun is and it would swallow Earth and Mars.

**Callout (insight):** Check it on the Sun: 5800 K and $3.8 \times 10^{26}$ W give $R = 6.9 \times 10^8$ m, close to the measured $7.0 \times 10^8$ m.

**Changes:** `− the sphere` · `+ Betelgeuse to scale with the planets' orbits` · `+ working: Wien, then Stefan`

**Metrics:** bright = — · lum = 100 000 Suns · temp = 3500 K · size = 870 Suns

### Step 6 · The HR diagram · insight

**Title:** One chart for every star

**Scene:** Betelgeuse goes. Left: an HR diagram (x 100–440, y 50–380). Across: surface temperature from 40 000 K on the left to 2500 K on the right (40 000, 20 000, 10 000, 5000, 2500, equally spaced), with "← hotter · temperature (K) · cooler →" under it. Up: luminosity from $10^{-6}$ to $10^9$ Suns (every power of 1000 labelled), "luminosity (× Sun)" at the top. A broad diagonal band (`polygon`, open, tone `teal`, faint), the main sequence. Seven stars (`counter`s, coloured by temperature) with names: Sun, Sirius A, Proxima Centauri, Rigel, Betelgeuse, Aldebaran, Sirius B. Group names (tone `muted`): "main sequence", "giants", "supergiants", "white dwarfs". Right: a `panel` "Groups" (x 480, w 295): "main sequence: fusing hydrogen", "giants: cool but big", "supergiants: the biggest", "white dwarfs: hot but tiny"; under it "9 in 10 stars sit on" / "the main sequence".

**Body:**

Around 1910, Ejnar Hertzsprung and Henry Norris Russell plotted stars' luminosity against their temperature. The stars didn't scatter everywhere. Most fell on one band, now called the <b>main sequence</b>: stars like the Sun, fusing hydrogen in their cores.

Cool but very luminous stars must be huge: the <b>giants</b> and <b>supergiants</b> at the top right. Hot but faint stars must be tiny: the <b>white dwarfs</b> at the bottom left. Sirius B is as hot as 25 000 K but only the size of the Earth.

**Callout (tip):** By tradition the temperature axis runs backwards: hot stars on the left. Both axes go up in steps of times, not plus, so stars from $10^{-3}$ to $10^5$ Suns fit on one chart.

**Changes:** `− Betelgeuse` · `+ HR diagram with seven stars` · `+ the four groups`

**Metrics:** bright = — · lum = 0.0017 to 120 000 Suns · temp = 3000 to 25 000 K · size = 0.009 to 870 Suns

### Step 7 · Build a star · explore

**Title:** Where does your star land?

**Scene:** The same diagram; the named stars fade and lose their names, and the group names and panel go. Three dashed lines (tone `muted`) of equal radius: "R = 0.01", "R = 1", "R = 100" (in Sun radii), labelled at their right ends. "Your star" (`counter`, sized by radius, coloured by temperature) sits where its temperature and luminosity put it. Right: a `panel` "Your star" (x 560, w 215): "$T$ = 5800 K", "$R$ = 1 × Sun", "$L = R^2 (T/5800)^4$", "= 1 Sun", and the group it falls in, highlighted.

**Body:**

Set your star's temperature and radius. Its luminosity in Suns is $L = R^2 (T/5800)^4$: Stefan's law compared with the Sun. Watch where it lands.

Make it cool and 100 times the Sun's radius: a giant. Make it hot and as small as the Earth: a white dwarf. Stars on the main sequence get bigger as they get hotter, from 0.15 Suns at 3000 K to about 7 at 30 000 K.

**Callout (insight):** Every dashed line is one size. Moving along it, a star gets hotter and brighter at the same radius, so size alone doesn't place a star: you need both numbers.

**Changes:** `− star names and groups` · `+ lines of equal radius` · `+ your star` · `+ temperature and radius sliders`

**Metrics:** bright = — · lum = 1 Sun · temp = 5800 K · size = 1 Sun (live: $L = R^2 (T/5800)^4$, e.g. 3000 K and 1000 → 71 600 Suns; 30 000 K and 0.01 → 0.072 Suns)

**Interaction:** `slider` (two controls): temperature, stops at 3000, 4000, 5800, 10 000, 20 000, 30 000 K (starts at 5800 K); radius, stops at 0.01, 0.1, 1, 10, 100, 1000 Sun radii (starts at 1). Your star, its position, the panel and the metrics update.

### Step 8 · What powers a star · derive

**Title:** Fusion, not fire

**Scene:** The diagram goes. Left: the Sun (`circle`, centre (200, 230), r 150, tone `given`, filled) with its core (`circle`, r 45, tone `accent`, filled) labelled "core", with "15 million K" under it. Above the core, inside the Sun: four "H" `counter`s, an arrow, and one "He" `counter`. Right: a `panel` "Running the Sun" (x 380, w 395): "$L = 3.8 \times 10^{26}$ W", "mass turned to energy: $m = L/c^2$", "$= 3.8 \times 10^{26} \div (3.00 \times 10^8)^2 = 4.2 \times 10^9$ kg/s", "fusing hydrogen turns 0.7% of its mass to energy", "hydrogen used: $6.0 \times 10^{11}$ kg/s", "fuel: about 10 billion years" (highlighted).

**Body:**

Gravity squeezes the Sun's core to 15 million K. There, hydrogen nuclei fuse into helium, and 0.7% of the mass turns into energy. By $E = mc^2$, to give out $3.8 \times 10^{26}$ W the Sun loses <b>4.2 million tonnes of mass every second</b>, and fuses 600 million tonnes of hydrogen.

The Sun has $2.0 \times 10^{30}$ kg. About a tenth of it, in and near the core, will ever fuse: $0.1 \times 2.0 \times 10^{30} \times 0.007 \times c^2 = 1.3 \times 10^{44}$ J. At $3.8 \times 10^{26}$ W that lasts about <b>10 billion years</b>. The Sun is 4.6 billion years old.

**Callout (warn):** The Sun is not burning like a fire. A Sun made of coal, burning at 30 MJ/kg, would have run out after about 5000 years.

**Changes:** `− HR diagram` · `+ the Sun and its core` · `+ hydrogen fusing to helium` · `+ working: mass, fuel and lifetime`

**Metrics:** bright = — · lum = 3.8 × 10²⁶ W · temp = 15 million K (core) · size = 7.0 × 10⁸ m

### Step 9 · Big stars die young · predict

**Title:** Does a heavier star live longer?

**Scene:** The Sun shrinks. Left: the Sun (`circle`, r 22, tone `given`, filled) at (150, 200), "the Sun" under it, and a heavy star (`circle`, r 60, tone `blue`, filled) at (380, 200), "10 × the Sun's mass" under it. Right: big "lives how long?" (tone `unknown`). Under both: a `panel` (x 60–740): "fuel: 10 × the Sun's", "power: about 3000 × the Sun's", "lifetime: ?". After the reveal the last line becomes "lifetime: $10 \div 3000 \times 10$ billion years ≈ 30 million years" and the big text "about 30 million years" (tone `result`).

**Body:**

A star with 10 times the Sun's mass has 10 times as much hydrogen to fuse. But on the main sequence, power rises steeply with mass: this star shines about 3000 times as brightly as the Sun. Compared with the Sun's 10 billion years, how long does it live?

After the reveal:

<b>About 30 million years</b>, 300 times shorter than the Sun. It has 10 times the fuel but burns it 3000 times as fast: $10 \div 3000 \times 10$ billion years.

Heavy stars live fast and die young, often in a huge explosion, a <b>supernova</b>. The Sun will swell into a red giant, then shrink to a white dwarf.

**Changes:** `− the Sun's core` · `+ the Sun beside a star of 10 Suns` · `+ fuel and power` · `~ (after you answer) the lifetime`

**Metrics:** bright = — · lum = about 3000 Suns · temp = ? · size = ? (after the answer: lum = about 3000 Suns, lifetime shown in the scene)

**Interaction:** `predict`: "A star of 10 Suns lives…" Choices: (a) "about 100 billion years: 10 times the fuel, 10 times as long" (b) "about 10 billion years, like the Sun" (c) "about 30 million years" ✔ (d) "for ever: it is too big to run out". Hint for (a): "More fuel helps, but it also burns 3000 times as fast. Divide fuel by burning rate." Hint for (b): "Its fuel and its power both differ from the Sun's, by very different amounts." Hint for (d): "Every star uses up its hydrogen. A bigger one uses it much faster."

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Left: the HR diagram from step 6 with the named stars, smaller labels. Right: a `panel` "Rules" (x 480, w 295).

**Body:**

- How bright a star looks depends on its power and its distance: <b>$b = L/4\pi d^2$</b>.
- Its colour gives its surface temperature (Wien's law).
- Its luminosity and temperature give its radius: <b>$L = 4\pi R^2 \sigma T^4$</b>.
- The <b>HR diagram</b> plots luminosity against temperature: main sequence, giants, supergiants, white dwarfs.
- Stars shine by <b>fusing hydrogen</b>; heavy stars burn out far sooner than light ones.

**Callout (next):** Next: the dark lines in starlight, shifted towards red, reveal that the galaxies are rushing apart.

**Changes:** `− the two stars` · `+ the HR diagram` · `+ recap card`

**Metrics:** bright = L ÷ 4πd² · lum = 4πR²σT⁴ · temp = from colour · size = from L and T

## Recap

- Brightness (power per square metre here) falls as $1/d^2$: $b = L/4\pi d^2$.
- Luminosity is a star's total power; the Sun's is $3.8 \times 10^{26}$ W.
- Wien's law gives a star's temperature from its colour; $L = 4\pi R^2 \sigma T^4$ then gives its radius.
- HR diagram: most stars on the main sequence; giants and supergiants cool and huge; white dwarfs hot and tiny.
- Fusion of hydrogen to helium turns 0.7% of the mass to energy; the Sun's fuel lasts about 10 billion years, a 10-Sun star's about 30 million.

## Practice

1. A star is moved to 3 times its distance. What happens to its brightness? — **Answer:** it falls to $\tfrac19$ — _Why:_ $b \propto 1/d^2$, and $3^2 = 9$.
2. Jupiter is 5.2 times as far from the Sun as Earth. How much sunlight falls on each square metre there? — **Answer:** about 50 W/m² — _Why:_ $1360 \div 5.2^2 = 1360 \div 27.0 = 50.3$ W/m².
3. A star's light peaks at 290 nm, and it has the same radius as the Sun. How many times the Sun's luminosity does it have? — **Answer:** about 9 times — _Why:_ Wien: $T = 2.9 \times 10^{-3} \div (290 \times 10^{-9}) = 10\,000$ K; $L/L_\odot = (R/R_\odot)^2 (T/5800)^4 = 1 \times 1.72^4 = 8.8$.
4. A white dwarf is at 10 000 K with $L = 10^{-3}$ Suns. What is its radius in Sun radii? — **Answer:** about 0.011 — _Why:_ $R = \sqrt{L}/(T/5800)^2 = 0.0316 \div 2.97 = 0.0106$.
5. A star has twice the Sun's mass. On the main sequence it shines about 11 times as brightly. How long does it live? — **Answer:** about 1.8 billion years — _Why:_ twice the fuel, burnt 11 times as fast: $2 \div 11.3 \times 10$ billion $= 1.8$ billion years.

## Visuals needed

- `star` (new, for kit `physics-2d`): a glowing dot coloured by temperature and sized by radius. Until it exists: `counter`s with a tone chosen by temperature.
- Night sky: a faint `rect` with star `counter`s.
- Inverse-square fan: two `segment`s from the Sun and `grid`s of 1, 4, 9 and 16 cells.
- Scale drawing: `circle`s for Betelgeuse's surface and the planets' orbits.
- HR diagram (new): log-log axes built from `segment`s and `text` ticks (temperature backwards), the main-sequence band as a faint thick open `polygon`, lines of equal radius as dashed `segment`s, star `counter`s.
- Fusion: `counter`s with text "H" and "He" and an arrow `segment`.
- `panel`: inverse-square law, the Sun's power, Betelgeuse's size, groups, your star, running the Sun, lifetimes, recap rules.

## Next up

`expanding-universe`: the dark lines in the light of distant galaxies are shifted towards red, and the farther the galaxy, the bigger the shift: the universe is expanding.
