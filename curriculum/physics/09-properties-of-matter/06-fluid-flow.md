---
id: fluid-flow
module: 09-properties-of-matter
title: 'Fluid flow: continuity and Bernoulli'
summary: Water creeps along a garden hose at 1 m/s, then shoots out of the nozzle four times as fast. Find out why, and why fast-moving water and air push less.
level: intermediate
minutes: 10
requires: [fluid-pressure, conservation-of-energy]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Fluid flow: continuity and Bernoulli

## Why this matters

Put a nozzle on a garden hose and the water shoots across the garden. A cyclone can lift a whole roof off a house without ever pushing it from below. Both come from two rules about moving liquids and gases (together called fluids): what flows in must flow out, and faster flow means lower pressure.

## Goals

1. Explain why water speeds up where a pipe gets narrower (ticks at step 2)
2. Use the continuity equation $A_1 v_1 = A_2 v_2$ (ticks at step 4)
3. See that pressure is lower where a fluid flows faster (ticks at step 5)
4. Get Bernoulli's principle from conservation of energy (ticks at step 6)
5. Use it to work out the lift on a roof in a storm (ticks at step 7)

## Misconceptions this lesson fixes

- **Half the width means twice the speed** → area depends on the diameter squared: half the diameter is a quarter of the area, so four times the speed (steps 2–4).
- **A nozzle slows the water down because it blocks it** → the same volume must pass each second, so it speeds up (step 2).
- **Water in a narrow pipe is squeezed, so its pressure is higher** → the pressure is lower where it flows faster: 12.5 cm of water instead of 50 cm (step 5).

## Metrics (HUD)

| key  | label         | meaning                                         |
| ---- | ------------- | ----------------------------------------------- |
| slow | Slow speed    | speed of the fluid in the wide or still part    |
| fast | Fast speed    | speed of the fluid in the narrow or fast part   |
| Q    | Flow          | volume passing each second                      |
| dP   | Pressure drop | how much lower the pressure is in the fast part |

Checked numbers (python3), $g = 9.8$ m/s², water 1000 kg/m³, air 1.2 kg/m³. Hose 2 cm across: $A_1 = \pi \times 0.01^2 = 0.000314$ m²; at 1 m/s, $Q = 0.000314$ m³/s $= 0.31$ L/s (18.8 L a minute). Nozzle 1 cm across: $A_2 = 0.0000785$ m², a quarter of $A_1$, so 4 m/s. Slider, nozzle 1, 1.25, 1.5, 1.75, 2 cm: area $(2 \div d)^2$ = 4, 2.56, 1.78, 1.31, 1 times smaller, speed 4, 2.56, 1.78, 1.31, 1 m/s. Venturi pipe (same 2 : 1 diameters): 0.7 m/s and 2.8 m/s. Kinetic energy of 1 m³ (1000 kg): $\tfrac12 \times 1000 \times 0.7^2 = 245$ J; $\tfrac12 \times 1000 \times 2.8^2 = 3920$ J; difference 3675 J, so 3675 Pa; $3675 \div (1000 \times 9.8) = 0.375$ m. Standing tubes: 50 cm (4900 Pa) and 12.5 cm (1225 Pa). Roof: wind 40 m/s (144 km/h), $\tfrac12 \times 1.2 \times 40^2 = 960$ Pa; roof 10 m × 10 m = 100 m²; $960 \times 100 = 96{,}000$ N; $96{,}000 \div 9.8 = 9796$ kg, about 9.8 tonnes. Scene scales: pipe 40 units per cm of diameter and of length; standing tubes 4 units per cm of water; arrows 40 units per m/s.

## Storyboard

### Step 1 · A hose and a nozzle · problem

**Title:** How fast does the water leave the nozzle?

**Scene:** A garden hose seen from the side, drawn as a pipe (`polygon` walls, water a pale blue `polygon`), centre line y 150: the hose is 80 units tall (2 cm) from x 40 to 330, narrows from x 330 to 390, and the nozzle is 40 units tall (1 cm) from x 390 to 640. A curved jet of water (blue `polygon`) leaves the nozzle and falls to the right. Above: "hose: 2 cm across" and "nozzle: 1 cm across". Inside the hose an arrow (`segment`, tone `accent`) 40 units long, labelled below "1 m/s"; under the nozzle a big "? m/s" in tone `unknown`.

**Body:**

Water flows along a garden hose 2 cm across at 1 m/s. At the end you have fitted a nozzle only 1 cm across.

The water that comes out shoots right across the garden. <b>How fast is it moving in the nozzle?</b>

**Callout (concept):** Liquids and gases both flow, so physicists call them both <b>fluids</b>. Everything in this lesson works for air as well as water.

**Changes:** `+ hose, nozzle and jet` · `+ 1 m/s in the hose` · `+ the question`

**Metrics:** slow = 1 m/s · fast = ? · Q = ? · dP = ?

### Step 2 · Your guess · predict

**Title:** Half as wide: how fast?

**Scene:** As step 1. After the reveal: the "?" goes, an arrow 160 units long appears in the nozzle and "4 m/s" (tone `result`) under it.

**Body:**

The nozzle is half as wide as the hose. What speed does the water reach in the nozzle?

After the reveal:

The water in the nozzle moves at <b>4 m/s</b>, four times as fast. Every second, the same volume of water that enters the hose must leave the nozzle; none can pile up.

The nozzle is half as wide, but its opening is only a <b>quarter of the area</b>. To push the same volume through a quarter of the area, the water must go four times as fast.

**Changes:** `~ (after you answer) 4 m/s arrow in the nozzle`

**Metrics:** slow = 1 m/s · fast = ? · Q = ? · dP = ? (after the answer: fast = 4 m/s)

**Interaction:** `predict`: "In the nozzle, half as wide as the hose, the water moves at…" Choices: (a) "less than 1 m/s: the nozzle blocks it" (b) "2 m/s: half the width, twice the speed" (c) "4 m/s" ✔ (d) "1 m/s: the tap decides the speed". Hint for (a): "Water can't pile up inside the hose. Whatever goes in each second must come out each second." Hint for (b): "Halving the width halves the height and the depth of the opening. What does that do to its area?" Hint for (d): "The same volume must get through a smaller hole each second. Can it do that at the same speed?"

### Step 3 · Change the nozzle · explore

**Title:** The same volume every second

**Scene:** The "?" is gone. The arrows go; instead, a shaded slice (`rect`, tone `accent`) in each part shows the water that passes in 0.01 s: in the hose 40 units long (1 cm), in the nozzle $40 \times v$ units long. Labels under the pipe: "1 m/s" and the nozzle speed. The nozzle's height and the jet follow the slider. A readout below: "nozzle 1 cm: area 0.79 cm² instead of 3.14 cm², so 4 m/s".

**Body:**

Change the nozzle's width. The shaded slices show the water that passes in one hundredth of a second: in the hose, a slice 1 cm long.

The two slices always hold the <b>same volume</b>. When the nozzle is narrow, its slice must be longer, so the water moves further each second: it goes faster. With no nozzle at all (2 cm), the speed stays 1 m/s.

**Changes:** `− arrows` · `+ the water passing in 0.01 s` · `+ nozzle width slider`

**Metrics:** slow = 1 m/s · fast = 4 m/s · Q = ? · dP = ? (live: 1.5 cm → 1.78 m/s; 2 cm → 1 m/s)

**Interaction:** `slider`: nozzle width, 1–2 cm in steps of 0.25 cm (starts at 1 cm). The nozzle, its slice, the jet, the speed label, the readout and the "fast" metric update. Values: 1 cm → 4 m/s, 1.25 cm → 2.56 m/s, 1.5 cm → 1.78 m/s, 1.75 cm → 1.31 m/s, 2 cm → 1 m/s.

### Step 4 · What flows in flows out · derive

**Title:** Continuity: $A_1 v_1 = A_2 v_2$

**Scene:** Nozzle back at 1 cm, with both slices. Bottom left a `panel` "Continuity": "volume each second $= A \times v$", "$A_1 v_1 = A_2 v_2$", "$v_2 = v_1 \times \dfrac{A_1}{A_2} = 1 \times 4 = 4$ m/s". Bottom right two cross-sections of the pipe (`circle`s, radius 40 and 20, pale blue), labelled "hose: 3.14 cm²" and "nozzle: 0.79 cm²".

**Body:**

Each second, water fills a cylinder as long as the distance it moves, $v$. Its volume is area × length, so the <b>volume per second</b> is $Q = Av$. In the hose: $\pi \times 0.01^2 \times 1 = 0.000314$ m³ each second, about 0.31 litres.

The same $Q$ must pass through the nozzle, so $A_1 v_1 = A_2 v_2$. This is the <b>continuity equation</b>. The nozzle's area is a quarter of the hose's, so its speed is four times bigger.

**Callout (warn):** Area grows with the diameter squared ($\pi r^2$). Half the diameter gives a quarter of the area, not half, so the water goes four times as fast, not twice.

**Changes:** `− slider` · `+ continuity working` · `+ cross-sections of hose and nozzle`

**Metrics:** slow = 1 m/s · fast = 4 m/s · Q = 0.31 L/s · dP = ?

### Step 5 · Where is it pushed? · predict

**Title:** Fast water: more or less pressure?

**Scene:** The hose goes. On the left a closed pipe that is wide (80 units), then narrow (40 units), then wide again, centre line y 320, from x 30 to 420. Three glass standing tubes (`rect` outlines, 16 units wide) rise from its top at x 90 (wide), 240 (narrow) and 375 (wide), up to y 90. Water stands in the two wide tubes to 50 cm above the centre line (y 120, 4 units per cm), labelled "50 cm". The narrow tube is empty with a "?" (tone `unknown`) above it. Under the pipe: "0.7 m/s", "2.8 m/s", "0.7 m/s". On the right a note: "higher water = higher pressure".

**Body:**

Here water flows at 0.7 m/s through the wide parts of a pipe and 2.8 m/s through the narrow part (four times as fast, as before). Each glass tube shows the pressure under it: the harder the water pushes, the higher it climbs.

In the wide parts the water stands 50 cm high. <b>How high does it stand above the narrow part?</b>

After the reveal:

Only <b>12.5 cm</b>. Where the water flows fastest, its pressure is lowest. Back in the wide part it slows down again, and the pressure comes back.

**Callout (warn):** Water in a narrow pipe isn't squeezed harder. It flows faster there, and <b>faster flow means lower pressure</b>.

**Changes:** `− hose and working` · `+ wide–narrow–wide pipe with three standing tubes` · `~ (after you answer) water in the narrow tube: 12.5 cm`

**Metrics:** slow = 0.7 m/s · fast = 2.8 m/s · Q = — · dP = ?

**Interaction:** `predict`: "Above the narrow part, the water in the tube stands…" Choices: (a) "higher than 50 cm: the water is squeezed there" (b) "at 50 cm: the same water flows all the way" (c) "lower than 50 cm" ✔. Hint for (a): "The narrow part doesn't squeeze the water: water hardly squashes at all. Think about what makes it speed up." Hint for (b): "The water speeds up as it enters the narrow part. Something must push it forwards to do that."

### Step 6 · Energy pays for speed · derive

**Title:** Bernoulli: $P + \tfrac12 \rho v^2$ stays the same

**Scene:** The pipe and tubes stay, with 12.5 cm in the narrow tube (tone `result`). On the right a `panel` "Kinetic energy of 1 m³ of water": "at 0.7 m/s: $\tfrac12 \times 1000 \times 0.7^2 = 245$ J", "at 2.8 m/s: $\tfrac12 \times 1000 \times 2.8^2 = 3920$ J", "gain: $3920 - 245 = 3675$ J", "so the pressure drops 3675 Pa", "$3675 \div (1000 \times 9.8) = 0.375$ m". Under it a big `text` "$P + \tfrac12 \rho v^2 = \text{same}$".

**Body:**

Follow 1 m³ of water (1000 kg) into the narrow part. It speeds up, so its kinetic energy grows from 245 J to 3920 J. That energy must come from somewhere: the water behind <b>pushes it forwards harder</b> than the water ahead pushes it back.

A pressure difference of 1 Pa does 1 J of work on each m³ it pushes along (Pa = N/m² = J/m³). So the pressure must drop by 3675 Pa: that is 0.375 m, or 37.5 cm, of water. 50 − 37.5 = 12.5 cm.

Along a level pipe, pressure + kinetic energy per m³ stays the same: $P + \tfrac12 \rho v^2$ is constant, where $\rho$ (rho) is the density. This is <b>Bernoulli's principle</b>.

**Callout (concept):** We ignored friction in the water (next lesson) and kept the pipe level. If it climbs, add $\rho g h$ too: $P + \tfrac12 \rho v^2 + \rho g h$ stays the same.

**Changes:** `− the note` · `+ energy working` · `+ Bernoulli's principle`

**Metrics:** slow = 0.7 m/s · fast = 2.8 m/s · Q = — · dP = 3675 Pa

### Step 7 · A roof in a cyclone · technique

**Title:** How a storm lifts a roof

**Scene:** The pipe goes. On the left a house (`polygon` walls and a flat roof slab, 10 m wide) on the ground. Long wind arrows (`segment`, tone `accent`) stream over the roof, labelled "wind 40 m/s"; inside, "still air". A big upward arrow (tone `error`) on the roof: "lift". On the right a `panel` "Lift on the roof": "$\Delta P = \tfrac12 \times 1.2 \times 40^2 = 960$ Pa", "area $= 10 \times 10 = 100$ m²", "$F = 960 \times 100 = 96{,}000$ N", "the weight of about 9.8 tonnes".

**Body:**

In a cyclone on the Odisha coast, wind races over a flat roof at 40 m/s (144 km/h). Inside the closed house the air is still. Air's density is about 1.2 kg/m³.

Bernoulli says the fast air above pushes down less than the still air inside pushes up: the difference is $\tfrac12 \times 1.2 \times 40^2 = 960$ Pa. On a 10 m × 10 m roof that is a lift of <b>96,000 N</b>, enough to hold up about 9.8 tonnes.

**Callout (tip):** The same effect pulls you towards a fast train as it rushes past a platform. Stand behind the yellow line.

**Changes:** `− pipe and tubes` · `+ house, wind and lift` · `+ working`

**Metrics:** slow = 0 m/s · fast = 40 m/s · Q = — · dP = 960 Pa

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The wide–narrow–wide pipe with its three tubes (50, 12.5, 50 cm) on the left, beside a `panel` of rules.

**Body:**

- The <b>volume per second</b> is $Q = Av$, and it is the same all along a pipe.
- <b>Continuity:</b> $A_1 v_1 = A_2 v_2$. Narrower pipe, faster flow.
- Area goes with the diameter squared: half the width, four times the speed.
- <b>Bernoulli:</b> $P + \tfrac12 \rho v^2$ stays the same along a level pipe, so faster flow means lower pressure.
- It comes from energy: the pressure difference does the work that speeds the fluid up.

**Callout (next):** Next: real fluids rub on themselves. Viscosity, and why falling things stop speeding up.

**Changes:** `− house` · `+ recap card`

**Metrics:** slow = 0.7 m/s · fast = 2.8 m/s · Q = — · dP = 3675 Pa

## Recap

- $Q = Av$ is the same all along a pipe: $A_1 v_1 = A_2 v_2$.
- Half the diameter, a quarter of the area, four times the speed.
- $P + \tfrac12 \rho v^2$ is constant along a level pipe: faster means lower pressure.
- Bernoulli's principle is conservation of energy for a flowing fluid.

## Practice

1. Water flows at 2 m/s through a pipe of area 6 cm² into a pipe of area 3 cm². How fast does it go there? — **Answer:** 4 m/s — _Why:_ $A_1 v_1 = A_2 v_2$, so $v_2 = 2 \times 6 \div 3 = 4$ m/s.
2. A pipe 4 cm across carries water at 0.5 m/s into a pipe 2 cm across. How fast is the water in the thin pipe? — **Answer:** 2 m/s — _Why:_ half the diameter is a quarter of the area, so $v_2 = 0.5 \times 4 = 2$ m/s.
3. A tap's pipe has an area of 2 cm² and water flows at 1.5 m/s. How long does it take to fill a 15 L bucket? — **Answer:** 50 s — _Why:_ $Q = 0.0002 \times 1.5 = 0.0003$ m³/s = 0.3 L/s, and $15 \div 0.3 = 50$ s.
4. In a level pipe, water speeds up from 1 m/s to 3 m/s. How much does its pressure drop? — **Answer:** 4000 Pa — _Why:_ $\tfrac12 \times 1000 \times (3^2 - 1^2) = 500 \times 8 = 4000$ Pa.
5. Wind blows at 30 m/s over a flat roof 8 m × 6 m; inside, the air is still (air 1.2 kg/m³). What is the lift on the roof? — **Answer:** about 25,900 N — _Why:_ $\Delta P = \tfrac12 \times 1.2 \times 30^2 = 540$ Pa; area 48 m²; $540 \times 48 = 25{,}920$ N, the weight of about 2.6 tonnes.

## Visuals needed

- `pipe` (new, for kit `physics-2d`): a pipe seen from the side, with wide and narrow sections, tapers, an open end and water inside. Until it exists: `polygon` walls and a pale `polygon` of water.
- Standing tubes (manometer tubes): narrow `rect` outlines with a water column `rect` and a level label.
- Flow slices: shaded `rect`s whose lengths show the distance moved in 0.01 s.
- Water jet: a curved, filled `polygon` from the nozzle.
- `circle`: pipe cross-sections; `panel`: continuity, energy and roof working; house from `polygon`s; wind and lift arrows from `segment`s.

## Next up

`viscosity`: real fluids have friction inside them; it explains thick honey, and why falling raindrops and ball bearings stop speeding up.
