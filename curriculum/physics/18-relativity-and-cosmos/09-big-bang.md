---
id: big-bang
module: 18-relativity-and-cosmos
title: The Big Bang and the cosmic background
summary: Run the expanding universe backwards and everything was once squeezed together, unimaginably hot. That fire still glows faintly in every direction, and you can work out its temperature.
level: advanced
minutes: 10
requires: [expanding-universe, thermal-radiation]
curricula: [A Level 9702, University year 1]
---

# The Big Bang and the cosmic background

## Why this matters

Far galaxies are all moving apart. Run the film backwards and they crowd closer and closer, until everything was together in a hot, dense state. That beginning is called the Big Bang. It sounds like a story, but it left evidence you can measure: a faint glow of microwaves that fills the whole sky, at a temperature of 2.7 K.

## Goals

1. Predict how long ago the galaxies were all together (ticks at step 2)
2. Show that the age of the universe is about $\frac{1}{H_0}$, about 14 billion years (ticks at step 3)
3. See that a smaller universe was a hotter one (ticks at step 4)
4. Explain why the universe became see-through at about 3000 K (ticks at step 5)
5. Use Wien's law to explain why that glow is now microwaves at 2.7 K (ticks at step 6)
6. Explain why the background glow comes from every direction, with no centre (ticks at step 7)

## Misconceptions this lesson fixes

- **A galaxy 470 million light-years away shows the universe is 470 million years old** → it is the speed and distance together that give the age: $\frac{d}{v} = \frac{1}{H_0}$, about 14 billion years (step 2).
- **Farther galaxies give older ages** → a galaxy twice as far moves twice as fast, so every galaxy gives the same time (steps 2–3).
- **The Big Bang was an explosion at one point, and we can look towards where it happened** → it happened everywhere at once, so its glow arrives equally from every direction (step 7).
- **Squeezed light stays the same** → squeezing space shortens the light's wavelengths, so the glow gets hotter; stretching it makes it cooler (steps 4 and 6).

## Metrics (HUD)

| key  | label   | meaning                                              |
| ---- | ------- | ---------------------------------------------------- |
| age  | Age     | time since everything was together                   |
| size | Size    | size of the universe compared with today             |
| temp | Glow at | temperature of the radiation that fills the universe |

Checked values (python3). $H_0 = 70$ km/s per Mpc; 1 Mpc $= 3.09 \times 10^{19}$ km (3.086); 1 year $= 3.156 \times 10^7$ s. Galaxy from `expanding-universe`: $d = 143$ Mpc, $v = 10\,000$ km/s: $t = \frac{143 \times 3.086 \times 10^{19}}{10\,000} = 4.41 \times 10^{17}$ s $= 1.40 \times 10^{10}$ years. $\frac{1}{H_0} = \frac{3.086 \times 10^{19}}{70} = 4.41 \times 10^{17}$ s $= 13.97$ billion years ("about 14 billion"); careful measurements of how the expansion has changed give 13.8 billion years. Wien's law (from `thermal-radiation`), $b = 2.9 \times 10^{-3}$ m K. Background glow today $T = 2.7$ K (measured 2.725 K): peak $2.9 \times 10^{-3} \div 2.7 = 1.07$ mm (microwaves). Fog clears at about 3000 K: peak $2.9 \times 10^{-3} \div 3000 = 967$ nm (near infrared, with plenty of red and orange). Stretch: $3000 \div 2.7 = 1111$ ("about 1100 times"); about 380,000 years after the start. Ages at each size (from today's standard model of the expansion, rounded): half size about 6 billion years, 1/100 size about 17 million years, 1/1100 size 380,000 years. Temperature $\propto \frac{1}{\text{size}}$: today 2.7 K; half size 5.4 K; 1/100 size 270 K (about −3 °C); 1/1100 size $2.7 \times 1100 = 2970$ K ("about 3000 K"). The glow is the same in every direction to about 1 part in 100,000. Stage spectrum uses Planck's formula with $hc/k = 1.4388 \times 10^{-2}$ m K, scaled to peak height 1 (peak at 1.073 mm). Practice: $\frac{3.086 \times 10^{19}}{50} = 6.17 \times 10^{17}$ s $= 19.6$ billion years; $\frac{300 \times 3.086 \times 10^{19}}{21\,000} = 4.41 \times 10^{17}$ s $= 14.0$ billion years; $2.7 \times 5 = 13.5$ K; $300 \div 2.7 = 111$, $2.9 \times 10^{-3} \div 300 = 9.67$ μm.

## Storyboard

### Step 1 · Run it backwards · problem

**Title:** When were the galaxies together?

**Scene:** Left: the fifteen galaxies from `expanding-universe` (`counter`s, tone `accent`, 5 × 3 grid 60 units apart, centre (240, 240)), each with an arrow (`segment`, tone `blue`) pointing away from the middle galaxy, longer for galaxies further away. Top: "every gap is growing". Right (x 600): "Run the film backwards:" / "when were they together?" / "? years ago" (big, tone `unknown`) / "and what was it like?" (tone `unknown`).

**Body:**

Far galaxies are all moving apart, and the gaps between them grow. Now run the film <b>backwards</b>. The gaps shrink, and the galaxies crowd closer and closer together.

There must have been a time when everything was squeezed together. <b>How long ago was that, and what was it like?</b>

**Callout (concept):** From the last lesson: Hubble's law says far galaxies move away at $v = H_0 d$, with $H_0 \approx 70$ km/s per megaparsec (Mpc). One Mpc is about 3.26 million light-years.

**Changes:** `+ a grid of galaxies moving apart` · `+ the question`

**Metrics:** age = ? · size = today · temp = ?

### Step 2 · How long ago? · predict

**Title:** How long ago were they together?

**Scene:** Same. Under the grid: "the galaxy: 143 Mpc away, moving at 10,000 km/s". After the reveal: "? years ago" becomes "about 14 billion years ago" (tone `result`).

**Body:**

Take the galaxy from the last lesson: <b>143 Mpc</b> away (about 470 million light-years), moving away at <b>10,000 km/s</b>. If it has always moved at that speed, how long ago was it right next to us?

After the reveal:

About <b>14 billion years</b> ago. The time is distance ÷ speed. A galaxy twice as far away moves twice as fast, so it took exactly the same time to get there. <b>Every</b> galaxy points back to the same moment.

**Callout (warn):** 470 million light-years is a distance: how far the galaxy's light has travelled. It is not the age of the universe. You need the speed as well, and the speed is only 3% of light's.

**Changes:** `+ the galaxy's distance and speed` · `~ (after you answer) the time`

**Metrics:** age = ? · size = today · temp = ? (after the answer: age = about 14 billion years)

**Interaction:** `predict`: "The galaxy was next to us…" Choices: (a) "about 470 million years ago" (b) "about 14 billion years ago" ✔ (c) "it depends on the galaxy: farther ones were together longer ago" (d) "never: galaxies have always been moving apart". Hint for (a): "470 million light-years is how far away it is. To find a time, divide the distance by the speed, 10,000 km/s." Hint for (c): "A galaxy twice as far away moves twice as fast. How long does it take to get there?" Hint for (d): "If the gaps are growing now, they were smaller in the past. Keep shrinking them."

### Step 3 · The age of the universe · derive

**Title:** Working out the age

**Scene:** The grid goes. Left: the Milky Way (`polygon` ellipse, tone `blue`) at (90, 200) and the galaxy (ellipse, tone `accent`) at (430, 200), a double arrow between them "$d = 143$ Mpc", and an arrow (`segment`, `blue`) on the galaxy "$v = 10\,000$ km/s". Under it: "$v = H_0 d$, so $\frac{d}{v}$ is the same for every galaxy" (tone `muted`). Right: a `panel` "How long ago?" (x 500, w 275): "$t = \frac{d}{v} = \frac{d}{H_0 d} = \frac{1}{H_0}$", "1 Mpc $= 3.09 \times 10^{19}$ km", "$t = \frac{3.09 \times 10^{19}\ \text{km}}{70\ \text{km/s}}$", "$= 4.4 \times 10^{17}$ s", "$\approx 14$ billion years".

**Body:**

Time is distance ÷ speed: $t = \frac{d}{v}$. Hubble's law says $v = H_0 d$, so $t = \frac{d}{H_0 d} = \frac{1}{H_0}$. The distance cancels: <b>the answer is the same for every galaxy</b>.

Put the units in: one megaparsec is $3.09 \times 10^{19}$ km, so $t = 3.09 \times 10^{19} \div 70 = 4.4 \times 10^{17}$ s. A year is $3.16 \times 10^7$ s, so that is about <b>14 billion years</b>.

**Callout (insight):** The expansion has not always had the same speed. Careful measurements that allow for this give 13.8 billion years: very close to our simple estimate.

**Changes:** `− the grid` · `+ the galaxy, its distance and speed` · `+ the working`

**Metrics:** age = 14 billion years · size = today · temp = ?

### Step 4 · Smaller and hotter · explore

**Title:** Going back: squeezed and hot

**Scene:** Left: a patch of the universe (a square `rect`, 320 units wide today, centred at (220, 235)) with fifteen galaxies (`counter`s) in it, and a faint dashed outline of today's size ("dashed: today's size"). Switching back in time shrinks the square and its galaxies about the centre: half size (160 wide). At 1/100 and 1/1100 size the patch is a tiny dot (r 5) labelled "this whole patch" with "no stars or galaxies yet: hot gas" (tone `muted`), and the dot glows (tone `accent`, filled) at 1/1100. Right: a `panel` (x 440, w 335) titled "Today", "Half today's size", "1/100 of today's size" or "1/1100 of today's size"; for 1/100: "every gap: 1/100 as long", "light's wavelengths: 1/100 as long", "glow: $100 \times 2.7 = 270$ K" (today: "every gap: as it is now", "the glow peaks at 1.07 mm", "glow: 2.7 K"). Under it a line (tone `result`): today "2.7 K: very cold"; half "5.4 K: still very cold"; 1/100 "270 K: about −3 °C, freezing"; 1/1100 "about 3000 K: glowing like a bulb filament".

**Body:**

Today the universe is filled with a faint glow at <b>2.7 K</b>. Switch back in time. As space squeezes, the waves of that glow squeeze too: their wavelengths shrink in step with every gap.

From Wien's law, a shorter peak wavelength means a higher temperature. So <b>half the size means twice the temperature</b>. When the universe was 1/1100 of today's size, the glow was about <b>3000 K</b>, as hot as a light bulb's filament. Further back, hotter still.

**Callout (tip):** Temperature × size stays the same: $2.7\ \text{K} \times 1 = 5.4\ \text{K} \times \tfrac{1}{2} = 2970\ \text{K} \times \tfrac{1}{1100}$.

**Changes:** `− the working` · `+ a patch of the universe, shrinking back in time` · `+ the glow's temperature`

**Metrics:** age = 14 billion years · size = today · temp = 2.7 K (half: age = about 6 billion years, size = 1/2, 5.4 K; 1/100: about 17 million years, 1/100, 270 K; 1/1100: 380,000 years, 1/1100, about 3000 K)

**Interaction:** `toggle`: "Today", "Half size", "1/100 size", "1/1100 size" (starts at "Today"). The patch, its galaxies, the panel, the line under it and the metrics change.

### Step 5 · The fog clears · insight

**Title:** When the universe became see-through

**Scene:** Two boxes (`rect`s, x 40–370 and 430–760, y 80–320). Left, "hotter than 3000 K: a fog": loose electrons (small `counter`s, tone `blue`) and protons (larger `counter`s, tone `error`) scattered about, and a light ray (open `polygon`, tone `given`) zigzagging between them, ending in an arrow. Right, "cooler than 3000 K: clear": hydrogen atoms (a proton with an electron beside it) and the light ray going straight across. Under the boxes: "electrons bounce light around" and "atoms let light through". Bottom: "about 380,000 years after the start" (tone `result`).

**Body:**

Above about 3000 K, atoms can't hold on to their electrons: collisions knock them off at once. Free electrons bounce light around, so the early universe was a glowing <b>fog</b>, like the inside of the Sun.

About <b>380,000 years</b> after the start, the universe cooled below 3000 K. Electrons settled into hydrogen atoms, and suddenly light could travel straight. That light has been flying through space ever since, and some of it is reaching you now.

**Callout (concept):** This is why you can't see further back than this moment with light: before it, the universe was opaque, like a cloud you can't see into.

**Changes:** `− the shrinking patch` · `+ the fog of free electrons, and the clear gas of atoms`

**Metrics:** age = 380,000 years · size = 1/1100 · temp = 3000 K

### Step 6 · The glow today · derive

**Title:** Stretched into microwaves

**Scene:** The boxes go. A graph (frame x 90–480, y 70–350): wavelength 0 to 5 mm across, brightness (scaled) up. The glow's spectrum (`plot`, tone `error`) peaking at 1.07 mm, with a dashed line down from the peak and "1.07 mm" over it. Measured points (`point`s, tone `ink`) sitting on the curve, "satellite measurements". Under the axis: "microwaves" (tone `muted`). Right: a `panel` "The glow, then and now" (x 505, w 270): "now: peak at 1.07 mm", "$T = \frac{2.9 \times 10^{-3}}{1.07 \times 10^{-3}} = 2.7$ K", "then: about 3000 K", "$\frac{3000}{2.7} \approx 1100$: stretched 1100 times".

**Body:**

Since the fog cleared, space has stretched about 1100 times, and the light with it. At 3000 K the glow peaked near 967 nm, in the near infrared. Stretched 1100 times, it now peaks at about <b>1 mm</b>: <b>microwaves</b>.

Its spectrum is a perfect thermal-glow curve. Wien's law gives its temperature: $T = \frac{2.9 \times 10^{-3}\ \text{m K}}{1.07 \times 10^{-3}\ \text{m}} = 2.7$ K. This is the <b>cosmic microwave background</b>, first picked up by accident in 1965 by Arno Penzias and Robert Wilson as a hiss in their radio antenna.

**Callout (tip):** Part of the "snow" on an old untuned TV was this glow: light that left the fog 13.8 billion years ago, landing on your aerial.

**Changes:** `− the fog boxes` · `+ the glow's spectrum today` · `+ the working`

**Metrics:** age = 14 billion years · size = today · temp = 2.7 K

### Step 7 · Where does it come from? · predict

**Title:** Which way do you look to see it?

**Scene:** The graph goes. Earth (`circle`, `blue`, filled) at (300, 230) with "you" beside it, inside a big dashed ring (`circle`, r 160) labelled "the sky in every direction". Right (x 620): "Where does the glow come from?" (tone `unknown`). After the reveal: twelve wavy arrows (open `polygon`s with arrow `segment`s, tone `error`) from the ring towards Earth, all alike, and the right text becomes "every direction: 2.7 K" / "the same to 1 part in 100,000" (tone `result`).

**Body:**

Radio telescopes and satellites have mapped the microwave glow across the whole sky. In which direction is it?

After the reveal:

From <b>every direction</b>, almost exactly the same: 2.7 K all round, the same to about 1 part in 100,000. The fog filled all of space, so wherever you look, you see the glow from some part of it.

**Callout (warn):** The Big Bang was not an explosion at one point in space, flinging matter outwards. It happened <b>everywhere at once</b>: all of space was hot and dense, and all of space has been stretching since. That is why there is no direction to look "back towards the explosion".

**Changes:** `− the graph` · `+ you, under the whole sky` · `~ (after you answer) the glow arriving from all around`

**Metrics:** age = 14 billion years · size = today · temp = 2.7 K

**Interaction:** `predict`: "The microwave glow comes…" Choices: (a) "from one spot in the sky, where the Big Bang happened" (b) "from every direction, almost exactly the same" ✔ (c) "mostly from the Sun and the Milky Way" (d) "only from the furthest galaxies". Hint for (a): "Did the Big Bang happen at one place, or did all of space start hot?" Hint for (c): "The Sun and the Milky Way are far warmer than 2.7 K, and they sit in a few directions only." Hint for (d): "The glow comes from the fog itself, which filled all of space, not from galaxies."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the small spectrum of the glow from step 6 (frame x 60–330, y 100–330), peak 1.07 mm. Right: a `panel` of rules (x 360, w 415).

**Body:**

- Run the expansion backwards and everything was together: the <b>age of the universe</b> is about $\frac{1}{H_0}$, about 14 billion years (13.8 measured).
- A smaller universe was a hotter one: <b>temperature × size stays the same</b>.
- Above about 3000 K the universe was a fog. It cleared 380,000 years after the start.
- That light, stretched about 1100 times, is the <b>cosmic microwave background</b>: 2.7 K, peak about 1 mm.
- It comes from every direction alike: the Big Bang happened everywhere, not at one point.

**Callout (next):** You have finished the course: from measuring a table to the birth of the universe. Next, the case studies put all of it to work on everyday life, from seatbelts to the Sun losing mass.

**Changes:** `− the sky` · `+ the glow's spectrum` · `+ recap card`

**Metrics:** age = 14 billion years · size = today · temp = 2.7 K

## Recap

- Age of the universe ≈ $\frac{1}{H_0}$ ≈ 14 billion years (13.8 billion measured).
- Glow temperature $\propto \frac{1}{\text{size}}$: squeezed light is hotter light.
- Below about 3000 K atoms formed and the universe became see-through, 380,000 years after the start.
- Cosmic microwave background: that light today, stretched about 1100 times to 2.7 K and microwaves.
- The Big Bang happened everywhere: its glow comes equally from every direction.

## Practice

1. If the Hubble constant were 50 km/s per Mpc, what would $\frac{1}{H_0}$ give for the age of the universe? — **Answer:** about 20 billion years — _Why:_ $\frac{3.09 \times 10^{19}\ \text{km}}{50\ \text{km/s}} = 6.2 \times 10^{17}$ s, and $\div 3.16 \times 10^7$ s per year $= 19.6$ billion years.
2. A galaxy 300 Mpc away moves away at 21,000 km/s. How long ago was it next to us? — **Answer:** about 14 billion years — _Why:_ $\frac{300 \times 3.09 \times 10^{19}}{21\,000} = 4.4 \times 10^{17}$ s $= 14.0$ billion years: the same as for every galaxy.
3. When the universe was $\frac{1}{5}$ of today's size, what was the temperature of the background glow? — **Answer:** 13.5 K — _Why:_ temperature × size stays the same: $2.7 \times 5 = 13.5$ K.
4. The background glow peaks at 1.07 mm. What kind of wave is that, and why can't you see it? — **Answer:** microwaves — _Why:_ 1.07 mm is more than a thousand times longer than visible light (400–700 nm), so your eyes can't detect it.
5. When the background glow was at room temperature, 300 K, how much smaller was the universe than today, and where did the glow peak? — **Answer:** about 111 times smaller; about 9.7 μm (infrared) — _Why:_ $300 \div 2.7 = 111$; Wien: $\frac{2.9 \times 10^{-3}}{300} = 9.67 \times 10^{-6}$ m.

## Visuals needed

- Grid of galaxies: `counter`s with arrow `segment`s pointing outwards (as in `expanding-universe`).
- Galaxy (as in `expanding-universe`): `polygon` ellipses.
- Shrinking patch: a `rect` and its `counter`s scaled about the centre, with a faint outline of today's size; a glowing dot at the smallest sizes.
- Fog and clear gas (new): `counter`s for electrons, protons and atoms; the light's path as an open `polygon` zigzag or a straight `segment` with an arrow.
- `axes` + `plot` + `point`: the glow's thermal spectrum at 2.7 K (Planck's formula, scaled), measured points on it.
- Light arriving from all round: twelve wavy open `polygon`s with arrow `segment`s, as in `thermal-radiation`.
- `panel`: the age working, the shrinking universe, the glow then and now, recap rules.

## Next up

Case studies (the **Case studies** tab): you have finished the course. Each case study is a short story that uses what you have learned on something real, such as `sun-losing-mass`, where $E = mc^2$ shows the Sun gets over 4 million tonnes lighter every second.
