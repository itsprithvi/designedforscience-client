---
id: geostationary-orbit
module: cases
category: space
uses: [exponents, fractional-exponents, circles-and-pi, rates-and-speed]
title: The satellite that never moves
summary: A TV dish points at one spot in the sky for years. Find out how high its satellite must fly, and how fast, with powers, roots and π.
level: intermediate
minutes: 7
requires: []
---

# The satellite that never moves

## Why this matters

TV dishes on roofs across India point at fixed spots in the sky and never move. The satellites they listen to seem to hang still, yet anything in space that stops moving falls. The answer is an orbit at one exact height, and you can find it with a rule about squares and cubes.

## Metrics (HUD)

| key | label       | meaning                               |
| --- | ----------- | ------------------------------------- |
| r   | From centre | distance from the centre of the Earth |
| h   | Height      | height above the ground               |
| T   | One lap     | time for one trip around the Earth    |
| v   | Speed       | how fast the satellite moves          |

## Storyboard

Space scene: Earth is a blue `sector` (a full disc) with green land shapes (`polygon`s), seen from above the North Pole, so it spins anticlockwise. A few `counter` dots are stars. A satellite is a small `rect` body with two blue `rect` solar panels. Orbits are dashed `circle`s.

Map scale (steps 2–8): Earth's centre at (260, 225), 4 scene units per 1,000 km. Earth's radius (about 6,378 km at the equator) is 25.5 units; the geostationary orbit (42,164 km) is 169 units.

### Step 1 · The dish · problem

**Title:** The satellite that never moves

**Scene:** A big Earth (radius 120) at the bottom left, with a `counter` pin for your roof in India at the top of the disc and a dish (`arc`) pointing up. A satellite high at the top right, with a dashed line from the dish to it, labelled "height = ? km" (unknown tone). Stars.

**Body:**

A TV dish on a roof in India points at one spot in the sky, and it never has to move. The satellite it listens to seems to hang still.

But nothing can hang still in space: it would fall. So the satellite must be moving. <b>How high up must it be?</b>

**Changes:** `+ Earth and stars` · `+ dish on your roof` · `+ satellite, "height = ? km"`

**Metrics:** r = ? · h = ? · T = ? · v = ?

### Step 2 · Keep pace · explore

**Title:** Moving with the Earth

**Scene:** Zoom out to the map scale. A curved arrow (`arc`) shows Earth's spin. The satellite on its dashed orbit straight above your roof. Faint copies 6 hours later: your roof and the satellite have both turned a quarter turn, still lined up. Text "6 hours later" by the faint copies.

**Body:**

The Earth spins once every <b>23 hours 56 minutes</b>. (The 24-hour day is 4 minutes longer, because the Earth also moves around the Sun.)

A satellite above the equator that circles once in exactly that time, in the same direction, keeps pace with the ground below it. From your roof, it never moves.

**Callout (concept):** "Geostationary" means "staying still above the Earth": "geo" means Earth.

**Changes:** `~ zoom out` · `+ spin arrow` · `+ orbit` · `+ faint copies 6 hours later`

**Metrics:** r = ? · h = ? · T = 23 h 56 min · v = ?

### Step 3 · Further is slower · derive

**Title:** A rule about squares and cubes

**Scene:** Earth with a space station on a small orbit hugging it (6,771 km, 27 units). A `table` at the right: "orbit | r (km) | T (min) | $r^3 \div T^2$" / "space station | 6,771 | 92.4 | 36.4 million" / "Moon | 384,400 | 39,341 | 36.7 million". The Moon, far off the stage, is an arrow at the right edge: "Moon: 384,400 km away".

**Body:**

Things that circle the Earth further out go round more slowly. A space station about 400 km up (6,771 km from Earth's centre) takes about 92.4 minutes per lap. The Moon, 384,400 km away, takes 27.32 days: 39,341 minutes.

Work out $r^3 \div T^2$ for each: both give about <b>36 million</b>. This is <b>Kepler's third law</b>: for everything circling the Earth, $T^2$ grows in step with $r^3$ ($T^2 \propto r^3$).

**Callout (insight):** Johannes Kepler found this rule from the planets in 1619. Later, Isaac Newton showed that gravity makes it true.

**Changes:** `+ space station orbit` · `+ table` · `+ Moon arrow`

**Metrics:** r = ? · h = ? · T = 23 h 56 min · v = ?

### Step 4 · 4 times further · predict

**Title:** Four times as far out

**Scene:** The table goes. Earth with two orbits: 10,000 km (40 units) and 40,000 km (160 units), each with a satellite. Labels "1 lap: 2.8 h" on the small orbit and "1 lap: ?" on the big one. After the reveal: "1 lap: 22.1 h".

**Body:**

One satellite circles 10,000 km from Earth's centre, taking about 2.8 hours per lap. Another is 4 times as far out, at 40,000 km.

After the reveal: $4^3 = 64$, so $T^2$ is 64 times bigger, and T is $\sqrt{64} = $ <b>8 times</b> longer: about $2.8 \times 8 \approx 22$ hours. (More exactly, 2.76 × 8 = 22.1 h.)

**Changes:** `− table and station` · `+ orbits at 10,000 km and 40,000 km` · `~ after the reveal: "1 lap: 22.1 h"`

**Metrics:** r = ? · h = ? · T = ? · v = ?

**Interaction:** `predict`: "4 times further out, one lap takes how many times as long?" Choices: "4 times" (hint: "Further out, the path is longer and the satellite is also slower. Both make the lap longer.") · "8 times" (correct) · "16 times" (hint: "The rule uses $r^3$, not $r^2$: $T^2$ grows like $4^3$.") · "64 times" (hint: "64 is how much $T^2$ grows. T itself grows by the square root of that.")

### Step 5 · Find the height · explore

**Title:** Find the orbit that keeps pace

**Scene:** Earth, now turned by 6 hours of spin (90°): your roof's pin has moved a quarter turn. The orbit at the slider's distance. A faint satellite where it started (above the roof's starting point) and the satellite where it is after 6 hours. A dashed line from the roof to the satellite. A `panel` at the right: "one lap: T", "in 6 h, satellite turns …°", "in 6 h, your roof turns 90°", and "satellite ahead" / "satellite behind" / "still overhead".

**Body:**

Drag the slider to move the orbit in or out. Both start above your roof. After 6 hours, see where the satellite is compared with your roof.

Close in, the satellite races ahead. Far out, it falls behind. Near <b>42,000 km</b> from the centre, it stays overhead.

**Changes:** `− second orbit` · `+ slider for the orbit` · `+ roof and satellite after 6 hours` · `+ panel`

**Metrics:** r = (slider) km · h = r − 6,378 km · T = (computed) · v = ?

**Interaction:** `slider` "Distance from Earth's centre (thousand km)", 7 to 50, step 0.1, starts at 20. The orbit, the satellite's 6-hour position, the line to the roof, the panel and the metrics update. At 20: one lap 7 h 49 min; in 6 h the satellite turns 276° and your roof 90°, so the satellite is ahead. At 42.2: 23 h 58 min, 90°, still overhead. At 50: 30 h 54 min, 70°, behind.

### Step 6 · Exactly where · derive

**Title:** Use a fractional power

**Scene:** Earth with the geostationary orbit (169 units) and the satellite above the roof. Labels: "42,164 km" along a radius `segment` from the centre, and "35,786 km up" along the part above the ground. A `panel` at the right: "$T$: 1,436 ÷ 92.4 ≈ 15.54 times", "$r^3$: $15.54^2$ ≈ 241.5 times", "r: $15.54^{2/3} = \sqrt[3]{241.5} \approx 6.228$ times", "r ≈ 6,771 × 6.228 ≈ 42,170 km", "height ≈ 42,164 − 6,378 = 35,786 km".

**Body:**

23 h 56 min is 1,436 minutes, about 15.54 times the station's 92.4. Since $T^2 \propto r^3$, $r^3$ must be $15.54^2 \approx 241.5$ times bigger. So r is $\sqrt[3]{241.5} = 15.54^{2/3} \approx 6.228$ times bigger: $6{,}771 \times 6.228 \approx 42{,}170$ km.

With more exact numbers, space agencies get <b>42,164 km</b> from Earth's centre.

**Callout (warn):** That is not the height above the ground. Subtract Earth's radius, about 6,378 km at the equator: $42{,}164 - 6{,}378 = 35{,}786$ km up.

**Changes:** `~ orbit to 42,164 km` · `+ radius and height labels` · `+ panel`

**Metrics:** r = 42,164 km · h = 35,786 km · T = 23 h 56 min · v = ?

### Step 7 · How fast · derive

**Title:** Speed = distance ÷ time

**Scene:** The orbit is highlighted (thick, result tone) with an arrow (`arc`) along it. The `panel` changes: "one lap = $2\pi r$", "$= 2 \times 3.1416 \times 42{,}164$", "≈ 264,900 km", "time = 86,160 s", "speed ≈ 264,900 ÷ 86,160", "≈ 3.07 km/s".

**Body:**

One lap is the circumference of the orbit: $2\pi r = 2 \times 3.1416 \times 42{,}164 \approx 264{,}900$ km. It takes 23 h 56 min, which is 86,160 seconds.

Speed = distance ÷ time: $264{,}900 \div 86{,}160 \approx$ <b>3.07 km/s</b>. That is about 11,000 km/h, more than 12 times as fast as a passenger jet (about 900 km/h).

**Changes:** `~ orbit highlighted` · `+ arrow along the orbit` · `~ panel`

**Metrics:** r = 42,164 km · h = 35,786 km · T = 23 h 56 min · v = 3.07 km/s

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Earth with the geostationary orbit and the satellite above the roof, with the labels "35,786 km up" and "3.07 km/s", and big text "$T^2 \propto r^3$" at the right.

**Body:**

<ul class="takeaways"><li>A geostationary satellite circles once every 23 h 56 min, the time the Earth takes to spin once, so it stays above one spot.</li><li>Kepler's law $T^2 \propto r^3$ fixes the distance: $r = 6{,}771 \times 15.54^{2/3} \approx 42{,}164$ km from the centre, 35,786 km up.</li><li>Speed = $2\pi r \div T \approx 3.07$ km/s.</li></ul>

<b>Maths used:</b> exponents (squares and cubes), fractional exponents (the power $\frac{2}{3}$), circles and π (the length of one lap) and speed = distance ÷ time.

**Changes:** `− panel` · `+ height and speed labels`

**Metrics:** r = 42,164 km · h = 35,786 km · T = 23 h 56 min · v = 3.07 km/s

## Visuals needed

- Earth: a blue full-disc `sector` with green land `polygon`s that turn with the placement prop `turn`; a spin `arc` with an arrow.
- Satellite: a `rect` body with two `rect` solar panels (built in the case file); a space station the same, smaller.
- Dish: a short `arc` on a `segment` stand, on a `counter` pin.
- Stars: small `counter` dots.
- Dashed `circle`s for orbits; `segment`s for the radius and the height.
