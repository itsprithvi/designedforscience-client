---
id: thermal-radiation
module: 10-thermodynamics
title: "Thermal radiation: Stefan's and Wien's laws"
summary: A blacksmith's rod glows dull red, then orange, then yellow-white as it heats up. The colour tells you its temperature, and the glow's power climbs far faster than you'd guess.
level: intermediate
minutes: 10
requires: [conduction-convection-radiation, electromagnetic-spectrum]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# Thermal radiation: Stefan's and Wien's laws

## Why this matters

A blacksmith heats an iron rod in the forge. It glows dull red, then orange, then yellow-white. Astronomers use the same idea to take the temperature of a star trillions of kilometres away, and a thermal camera uses it to see people in the dark. Two laws link the glow to temperature: Wien's law for the colour and Stefan's law for the power.

## Goals

1. Predict that a blue-white star is hotter than a red one (ticks at step 2)
2. See the glow's spectrum shift to shorter wavelengths as the temperature rises (ticks at step 3)
3. Use Wien's law $\lambda_{\max} T = 2.9 \times 10^{-3}$ m K to find a temperature from a colour (ticks at step 4)
4. Use Stefan's law $P = \sigma A T^4$ and explain why doubling $T$ gives 16 times the power (ticks at step 6)
5. Explain that everything radiates, and work out the net loss from your body (ticks at step 7)

## Misconceptions this lesson fixes

- **Red means hottest, blue means cold** (as on taps) → in a glow, blue-white is far hotter than red (step 2).
- **Only glowing things give off radiation** → everything above absolute zero radiates; cool things send out infrared you can't see (steps 3, 5 and 7).
- **Twice the temperature gives twice the radiation** → power grows as $T^4$, so twice the kelvin temperature gives 16 times the power (steps 5–6).
- **Cold things send out "cold"** → a cold wall still sends radiation to you; it only sends less than you send to it (step 7).

## Metrics (HUD)

| key   | label | meaning                                       |
| ----- | ----- | --------------------------------------------- |
| temp  | Temp  | temperature of the glowing thing, in kelvin   |
| peak  | Peak  | wavelength where the glow is brightest        |
| power | Power | radiation given out (per m², or for a person) |

Checked values (python3), with $b = 2.9 \times 10^{-3}$ m K and $\sigma = 5.67 \times 10^{-8}$ W/(m² K⁴); $K = {}^\circ\text{C} + 273$. Wien peaks: 1000 K → 2900 nm; 1500 K → 1933 nm (1930); 2000 K → 1450 nm; 2500 K → 1160 nm; 3000 K → 967 nm; 3500 K → 829 nm; 4000 K → 725 nm; 4500 K → 644 nm; 5000 K → 580 nm; 5500 K → 527 nm; 5800 K → 500 nm; 6000 K → 483 nm; 12 000 K → 242 nm; skin 33 °C = 306 K → 9.48 μm (9.5 μm). Sun peak 500 nm → $2.9 \times 10^{-3} \div 500 \times 10^{-9} = 5800$ K. $\sigma T^4$: 300 K → 459 W/m²; 600 K → 7348 W/m² (7350), ratio 16; 1000 K → 56 700 W/m²; 5800 K → $6.4 \times 10^7$ W/m². Person ($A = 1.8$ m², $\varepsilon = 0.97$, skin 306 K) gives out $0.97 \times 5.67 \times 10^{-8} \times 1.8 \times 306^4 = 868$ W; takes in from walls at 10 °C 635 W (net 233 W); 15 °C 681 (187); 20 °C 730 (138); 25 °C 781 (87); 30 °C 834 (34); 35 °C 891 (net gain 23 W). Stage spectrum curves use Planck's formula with $hc/k = 1.4388 \times 10^{-2}$ m K, each scaled to peak height 1 (not shown to learners).

## Storyboard

### Step 1 · The blacksmith's rod · problem

**Title:** What does the colour of a glow tell you?

**Scene:** Left: four iron rods (`rect`, x 60–320, 22 high) stacked at y 90, 170, 250, 330, each with its temperature on the left end and its look on the right: "30 °C" no glow (tone `muted`, outline only), "600 °C" "dull red" (tone `error`, light fill), "900 °C" "orange" (tone `accent`, fill), "1200 °C" "yellow-white" (tone `given`, fill). Right: `text` "Hotter rod, different colour." / "Why? And does the" / "cool rod give off anything?" and a big "?" (tone `unknown`).

**Body:**

A blacksmith heats an iron rod in the forge. At about 600 °C it starts to glow dull red. At 900 °C it is orange, and at 1200 °C yellow-white. Even before it glows, you feel warmth on your face from it.

<b>Why does the colour change as it gets hotter?</b> And does the cool rod give off anything at all?

**Callout (concept):** You met radiation in the heat lessons: light and infrared waves that carry energy, even across empty space.

**Changes:** `+ four rods at different temperatures` · `+ the question`

**Metrics:** temp = ? · peak = ? · power = ?

### Step 2 · Two stars · predict

**Title:** Which star is hotter?

**Scene:** The rods go. A dark sky panel (`rect`, x 60–500, y 80–360, tone `ink`, low fill). Two stars (`circle`, filled): a red one (tone `error`) at (170, 220) labelled "Betelgeuse", a blue-white one (tone `blue`) at (390, 220) labelled "Rigel". Above: "Two stars in Orion". Right: `text` "Which is hotter?" with "?" (tone `unknown`). After the reveal: under each star "about 3500 K" and "about 12 000 K" (the second tone `result`).

**Body:**

Look at Orion on a winter night. Betelgeuse, at one shoulder, shines red. Rigel, at one foot, shines blue-white. Which star has the hotter surface?

After the reveal:

<b>Rigel</b>, by far: about 12 000 K, against about 3500 K for Betelgeuse. Like the blacksmith's rod, a glowing thing goes from red to orange to yellow to white as it heats up, and the hottest look blue-white.

**Callout (warn):** On taps, red means hot and blue means cold. In a glow it is the other way round: red is the coolest glow and blue-white the hottest.

**Changes:** `− the rods` · `+ two stars, red and blue-white` · `~ (after you answer) their temperatures`

**Metrics:** temp = ? · peak = ? · power = ? (after the answer: temp = 3500 K and 12 000 K)

**Interaction:** `predict`: "Which star has the hotter surface?" Choices: (a) "Betelgeuse: red is the hot colour" (b) "Rigel: blue-white glows are hotter" ✔ (c) "the same: colour only shows what a star is made of" (d) "you can't tell from colour alone". Hint for (a): "Think of the rod in the forge: red came first, at the lowest temperature." Hint for (c): "A hot rod changes colour as it heats, without changing what it is made of." Hint for (d): "The rod showed that colour follows temperature. Astronomers read star temperatures this way."

### Step 3 · Glow spectrum · explore

**Title:** The peak slides to shorter waves

**Scene:** The stars go. Left: `axes` (x 70–510, y 70–350): wavelength 0–3000 nm across, brightness 0–1 up, labelled "wavelength (nm)" and "brightness (scaled)". The visible band, 400–700 nm, is six faint coloured strips (`rect`s, violet to red) labelled "visible"; to its right "infrared →". A `plot` curve (tone `error`) shows how much of each wavelength the hot object gives out, with a `point` at its peak and a dashed `segment` down to the axis labelled with the peak wavelength. Right: a glowing rod (`rect`) coloured by temperature with its name under it ("dull red", "orange", "yellow", "yellow-white", "white"), and the note "Each curve is scaled to fit. Hotter ones are really much taller." (tone `muted`).

**Body:**

A hot object gives out a whole spread of wavelengths, not one colour. Drag the slider to heat it up. The brightest wavelength, the <b>peak</b>, slides to shorter waves.

At 1000 K the peak is at 2900 nm, deep in the infrared, and only the red tail reaches the visible band: a dull red glow. By 6000 K the peak is at 483 nm, in the middle of the visible band, so all colours mix to white.

**Callout (insight):** A cool object at room temperature also glows, with its peak near 10 000 nm. That is all infrared, which your eyes can't see.

**Changes:** `− the stars` · `+ graph of the glow's spectrum` · `+ glowing rod` · `+ temperature slider`

**Metrics:** temp = 1000 K · peak = 2900 nm · power = ? (live: 2000 K → 1450 nm; 3000 K → 967 nm; 4000 K → 725 nm; 5000 K → 580 nm; 6000 K → 483 nm)

**Interaction:** `slider`: temperature, 1000–6000 K in steps of 500 K (starts at 1000 K). The curve, peak point and label, rod colour and metrics update.

### Step 4 · Wien's law · derive

**Title:** Peak × temperature stays the same

**Scene:** The graph goes. Left: a `panel` (x 40, w 340) titled "Peak × temperature": "$1000\ \text{K} \times 2900\ \text{nm} = 2\,900\,000$", "$2000\ \text{K} \times 1450\ \text{nm} = 2\,900\,000$", "$4000\ \text{K} \times 725\ \text{nm} = 2\,900\,000$", "Always $2.9 \times 10^{-3}$ m K" (highlighted). Right: a `panel` (x 410, w 360) titled "Use it": "Sun: peak 500 nm", "$T = 2.9 \times 10^{-3} \div (500 \times 10^{-9}) = 5800$ K", "You: $T = 306$ K", "peak $= 2.9 \times 10^{-3} \div 306 = 9.5\ \mu\text{m}$". Under both: big `text` "$\lambda_{\max} T = 2.9 \times 10^{-3}\ \text{m K}$" (tone `result`).

**Body:**

Multiply each peak wavelength by its temperature. You always get the same number. Double the temperature and the peak wavelength halves. This is <b>Wien's law</b>: $\lambda_{\max} T = 2.9 \times 10^{-3}$ m K, with $T$ in kelvin.

Run it backwards to take a temperature from a colour. Sunlight peaks at 500 nm, so the Sun's surface is 5800 K. Your skin, at 33 °C = 306 K, peaks at 9.5 μm (micrometres, millionths of a metre): infrared, which is what a thermal camera sees.

**Callout (tip):** Change nanometres to metres before you divide: 500 nm $= 500 \times 10^{-9}$ m.

**Changes:** `− the graph` · `+ the products, all equal` · `+ Sun and skin examples` · `+ Wien's law`

**Metrics:** temp = 5800 K (Sun) · peak = 500 nm · power = ?

### Step 5 · Twice as hot · predict

**Title:** Double the temperature: how much more power?

**Scene:** The panels go. Two black metal sheets (`rect`, tone `ink`, full fill, 1 m² each) on stands: left at x 120–260 labelled "300 K (27 °C)", right at x 480–620 labelled "600 K (327 °C)". Wavy arrows (open `polygon` zigzags with arrowheads, tone `error`) leave each sheet; before the reveal the right sheet's arrows are drawn with "?". Right of each: power label "? W". After the reveal: left label "459 W", right label "7350 W" (tone `result`), the right arrows four times as many and thicker.

**Body:**

Two black metal sheets, each 1 m², radiate into space. One is at 300 K (room temperature), the other at 600 K. The second has twice the kelvin temperature. How much more power does it radiate?

After the reveal:

<b>16 times as much</b>: 7350 W against 459 W. Doubling the kelvin temperature multiplies the power by $2 \times 2 \times 2 \times 2 = 16$. Notice that the room-temperature sheet radiates 459 W too, all of it infrared.

**Changes:** `− the panels` · `+ two black sheets at 300 K and 600 K` · `~ (after you answer) their powers`

**Metrics:** temp = 300 K and 600 K · peak = 9.7 μm and 4.8 μm · power = ? (after the answer: 459 W and 7350 W)

**Interaction:** `predict`: "The 600 K sheet radiates…" Choices: (a) "2 times as much: twice the temperature" (b) "4 times as much" (c) "16 times as much" ✔ (d) "all of it: the 300 K sheet gives off nothing". Hint for (a): "Power grows much faster than temperature. Doubling $T$ multiplies the power many times over." Hint for (b): "It grows faster than the square. Try $2 \times 2 \times 2 \times 2$." Hint for (d): "Everything warmer than absolute zero radiates. The 300 K sheet sends out infrared."

### Step 6 · Stefan's law · derive

**Title:** Power grows as $T^4$

**Scene:** The sheets go. Left: `axes` (x 70–450, y 70–350): temperature 0–700 K across, power per m² 0–10 000 W up. A `plot` of $5.67 \times 10^{-8}\,T^4$ (tone `error`) with `point`s at (300, 459) and (600, 7348), labelled "459" and "7350". Right: a `panel` (x 480, w 290) titled "Stefan's law": "$P = \sigma A T^4$", "$\sigma = 5.67 \times 10^{-8}$ W/(m² K⁴)", "300 K: $\sigma \times 300^4 = 459$ W", "600 K: $\sigma \times 600^4 = 7350$ W", "$2^4 = 16$" (highlighted).

**Body:**

The power a black surface radiates is $P = \sigma A T^4$. This is <b>Stefan's law</b> (Stefan–Boltzmann). $A$ is the area in m², $T$ the kelvin temperature and $\sigma$ (sigma) Stefan's constant, $5.67 \times 10^{-8}$ W/(m² K⁴).

$T^4$ means $T \times T \times T \times T$, so the curve rises steeply. At the Sun's 5800 K, each square metre sends out $6.4 \times 10^7$ W.

**Callout (insight):** Real surfaces give out $P = \varepsilon \sigma A T^4$. The emissivity $\varepsilon$ (epsilon) runs from 1 for matt black down to about 0.1 for shiny metal. Good absorbers are good emitters.

**Changes:** `− the sheets` · `+ graph of power against temperature` · `+ Stefan's law`

**Metrics:** temp = 300 K and 600 K · peak = 9.7 μm and 4.8 μm · power = 459 W and 7350 W (per m²)

### Step 7 · You glow too · explore

**Title:** You radiate, and the walls radiate back

**Scene:** The graph goes. Left: a room (`rect`, x 40–420, y 60–400, walls tone `blue`) with a person (`counter` head, `rect` body, tone `accent`) in the middle. Wavy arrows out of the person (tone `error`, fixed thickness) labelled "868 W out"; wavy arrows from the walls into the person (tone `blue`, thickness follows the wall temperature) labelled with what comes in. Right: a `panel` (x 460, w 310) titled "Your radiation": "Out: $0.97\sigma \times 1.8 \times 306^4 = 868$ W", "In from walls: (value) W", "Net loss: (value) W" (highlighted; "Net gain" when the walls are warmer than you).

**Body:**

Your skin is at 33 °C (306 K), has an area of about 1.8 m² and an emissivity of 0.97, so you radiate 868 W. You don't cool down fast because the walls radiate back at you. Drag the slider to change the room's temperature.

In a 20 °C room you take in 730 W and lose only 138 W overall. In a 10 °C room you lose 233 W, which is why a cold room feels chilly even out of the wind. At 35 °C the walls send you more than you send them.

**Callout (warn):** Cold things radiate too. A wall at 10 °C still sends 635 W into you. Nothing sends out "cold": you feel cold because you send out more than you get back.

**Changes:** `− the graph` · `+ a person in a room` · `+ radiation out and in` · `+ room temperature slider`

**Metrics:** temp = skin 306 K · peak = 9.5 μm · power = net loss 138 W (live: 10 °C → 233 W; 15 °C → 187 W; 25 °C → 87 W; 30 °C → 34 W; 35 °C → net gain 23 W)

**Interaction:** `slider`: room temperature, 10–35 °C in steps of 5 °C (starts at 20 °C). The arrows from the walls, the panel and the power metric update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The room goes. Left: the four rods from step 1, now with "873 K", "1173 K", "1473 K" for the three glowing ones. Right: a `panel` (x 420, w 350) titled "Rules": "Everything above 0 K radiates", "Hotter: peak at shorter waves", "$\lambda_{\max} T = 2.9 \times 10^{-3}$ m K", "$P = \varepsilon \sigma A T^4$", "Net: $\varepsilon \sigma A (T^4 - T_0^4)$".

**Body:**

- <b>Everything</b> above absolute zero gives out radiation. Cool things give out mostly infrared.
- As the temperature rises, the glow goes red, orange, yellow, white, then blue-white.
- <b>Wien's law:</b> $\lambda_{\max} T = 2.9 \times 10^{-3}$ m K. A colour gives you a temperature.
- <b>Stefan's law:</b> $P = \varepsilon \sigma A T^4$. Twice the kelvin temperature gives 16 times the power.
- You also absorb radiation from your surroundings, so your net loss depends on both temperatures.

**Callout (next):** Next module: things that swing back and forth, from pendulums to springs.

**Changes:** `− the room` · `+ the rods in kelvin` · `+ recap card`

**Metrics:** temp = in kelvin · peak = $2.9 \times 10^{-3} / T$ · power = $\varepsilon \sigma A T^4$

## Recap

- Every object radiates; the spectrum depends on its temperature.
- Wien's displacement law: $\lambda_{\max} T = 2.9 \times 10^{-3}$ m K; hotter objects peak at shorter wavelengths.
- Stefan's law: $P = \varepsilon \sigma A T^4$, with $\sigma = 5.67 \times 10^{-8}$ W/(m² K⁴) and $T$ in kelvin.
- Emissivity $\varepsilon$ is 1 for a perfect black body; good absorbers are good emitters.
- Net radiated power: $\varepsilon \sigma A (T^4 - T_0^4)$, where $T_0$ is the temperature of the surroundings.

## Practice

1. A star's light is brightest at 290 nm. What is its surface temperature? — **Answer:** 10 000 K — _Why:_ $T = 2.9 \times 10^{-3} \div (290 \times 10^{-9}) = 10\,000$ K.
2. An old bulb's filament is at 2900 K. At what wavelength is it brightest, and is that visible? — **Answer:** 1000 nm, infrared, not visible — _Why:_ $2.9 \times 10^{-3} \div 2900 = 1.0 \times 10^{-6}$ m; most of its energy goes out as infrared, not light.
3. A hot plate's kelvin temperature is tripled. How many times more power does it radiate? — **Answer:** 81 times — _Why:_ $3^4 = 81$.
4. A small black sphere of area 0.02 m² is at 500 K. What power does it radiate? — **Answer:** about 71 W — _Why:_ $5.67 \times 10^{-8} \times 0.02 \times 500^4 = 5.67 \times 10^{-8} \times 0.02 \times 6.25 \times 10^{10} = 70.9$ W.
5. Two teapots, each with 0.05 m² of surface, hold tea at 360 K in a 300 K kitchen. One is matt black ($\varepsilon = 0.95$), one shiny silver ($\varepsilon = 0.1$). Find each one's net radiation loss. — **Answer:** black about 23 W, silver about 2.5 W — _Why:_ $0.95 \times 5.67 \times 10^{-8} \times 0.05 \times (360^4 - 300^4) = 23.4$ W; with $\varepsilon = 0.1$ it is $2.5$ W, so the shiny pot keeps tea hot longer.

## Visuals needed

- Glowing rods: `rect`s with tone and fill chosen by temperature.
- Stars: filled `circle`s on a dark `rect` sky.
- Spectrum graph: `axes`, a `plot` of Planck's curve scaled to its peak, a `point` and dashed `segment` at the peak, six faint coloured `rect`s for the visible band.
- Wavy radiation arrows (part of the planned `ray` in `physics-2d`): open `polygon` zigzags with `segment` arrowheads.
- Person in a room: `counter` head, `rect` body, `rect` room.
- `panel`: Wien products and examples, Stefan's law, your radiation, recap rules.

## Next up

`simple-harmonic-motion`: the next module turns from heat to things that swing back and forth, starting with the shadow of a point going round a circle.
