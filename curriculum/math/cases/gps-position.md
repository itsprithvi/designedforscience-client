---
id: gps-position
module: cases
category: space
uses: [rates-and-speed, equation-of-a-circle, distance-formula]
title: How your phone knows where you are
summary: Your phone times signals from satellites, turns each time into a distance, and finds the one spot where the circles meet.
level: intermediate
minutes: 6
requires: []
---

# How your phone knows where you are

## Why this matters

Open a map on your phone and a blue dot shows where you are, even in the middle of a field. Nobody typed your position in. Your phone worked it out from radio signals sent by satellites, using speed × time and circles.

## Metrics (HUD)

| key  | label         | meaning                                |
| ---- | ------------- | -------------------------------------- |
| n    | Satellites    | how many satellites the phone is using |
| dist | Distance to A | how far the phone is from satellite A  |
| pos  | Position      | where the phone is                     |

## Storyboard

Sky scene: the curved ground (`polygon`, teal) along the bottom, a phone (`rect` with a blue `counter` dot on its screen) at (400, 315), satellites (a `rect` body with two blue `rect` solar panels) in the sky, dashed signal `segment`s.

Flat map (steps 3–5): `axes` with a grid, x 0–19 and y 0–16, at scene x 40–515, y 25–425 (25 scene units per square). Satellites A at (5, 5), B at (14, 8), C at (9, 12). Their distances to the phone: 5, 5 and 4 squares.

### Step 1 · The blue dot · problem

**Title:** How does your phone know where you are?

**Scene:** Sky scene with three satellites, signals running down to the phone, and the label "you are here = ?" (unknown tone) by the phone.

**Body:**

Your phone's map shows a blue dot exactly where you stand. Nobody told it where you are.

High above, satellites keep sending radio signals that say "this is satellite A, and the time is now…". How can a few signals give your position?

**Changes:** `+ ground and phone` · `+ three satellites` · `+ signals` · `+ "you are here = ?"`

**Metrics:** n = ? · dist = ? · pos = ?

### Step 2 · Time to distance · derive

**Title:** A travel time is a distance

**Scene:** Only satellite A and its signal stay; the signal is labelled "0.07 s". A `panel` at the right: "light: about 300,000 km/s", "time = 0.07 s", "distance = speed × time", "= 300,000 × 0.07", "= 21,000 km".

**Body:**

The phone compares the time in the signal with its own clock. Say the signal took <b>0.07 seconds</b> to arrive.

Radio signals travel at the speed of light: about 300,000 km every second. Distance = speed × time $= 300{,}000 \times 0.07 = $ <b>21,000 km</b>. So you are 21,000 km from satellite A.

**Callout (concept):** Radio waves are a kind of light, which you cannot see. They travel at the speed of light, about 300,000 km/s.

**Changes:** `− satellites B and C` · `+ "0.07 s" on the signal` · `+ panel`

**Metrics:** n = 1 · dist = 21,000 km · pos = ?

### Step 3 · Where could you be? · predict

**Title:** One distance, many places

**Scene:** The flat map. Satellite A at (5, 5); the label "you are 5 squares from A" at the right of the map. Before the reveal: a big "?" beside it. After the reveal: a `circle` of radius 5 around A, with a few `point`s on it.

**Body:**

To see the idea, picture it flat: a map with the satellites on it. Here, your phone is <b>5 squares</b> from satellite A.

After the reveal: every spot 5 squares from A fits, and together they make a <b>circle</b> with A at its centre. (In real, 3D space it is a sphere: the surface of a ball.)

**Changes:** `− sky scene` · `+ flat map` · `+ satellite A` · `~ after the reveal: circle around A`

**Metrics:** n = 1 · dist = 5 squares · pos = ?

**Interaction:** `predict`: "You are exactly 5 squares from A. Where could you be?" Choices: "at one exact spot" (hint: "A distance has no direction. Which other spots are also 5 squares from A?") · "anywhere on a circle around A" (correct) · "somewhere on one straight line from A" (hint: "That line points one way only. Spots in other directions can be just as far.")

### Step 4 · More satellites · explore

**Title:** Add satellites one at a time

**Scene:** The flat map with satellites A, B, C. The toggle chooses how many the phone hears. 1: circle A. 2: circles A and B, which meet at two `point`s, both marked "?". 3: circle C too; it passes through only one of them, (9, 8), now labelled "you" (result tone), and the other fades.

**Body:**

Switch between one, two and three satellites. Each satellite gives one circle, and you must be on <b>all</b> of them.

Two circles usually meet at two points, so two satellites leave two possible places. The third circle passes through only one of them: <b>(9, 8)</b>.

**Changes:** `+ satellites B and C` · `+ toggle` · `~ circles and crossing points update`

**Metrics:** n = 1, 2 or 3 · dist = 5 squares · pos = ? (with 3 satellites: (9, 8))

**Interaction:** `toggle` "Satellites heard": "1" / "2" / "3", starts at "1". The circles, the crossing points and the metrics update.

### Step 5 · Check it · derive

**Title:** Check with the distance formula

**Scene:** All three circles. Points P (9, 8) and Q (10, 5). `segment`s from C to P (green) and from C to Q (red, dashed). A `panel` at the right: "A: $(x-5)^2 + (y-5)^2 = 25$", "P: $4^2 + 3^2 = 25$ ✓", "Q: $5^2 + 0^2 = 25$ ✓", "to C(9, 12):", "P: $\sqrt{0^2 + 4^2} = 4$ ✓", "Q: $\sqrt{1^2 + 7^2} \approx 7.07$ ✗".

**Body:**

Circle A is every point 5 squares from A(5, 5): $(x-5)^2 + (y-5)^2 = 25$. P(9, 8) fits: $4^2 + 3^2 = 25$. So does Q(10, 5): $5^2 + 0^2 = 25$. Both also fit circle B.

Satellite C(9, 12) says you are 4 squares away. Distance formula: P is $\sqrt{0^2 + 4^2} = 4$ away, but Q is $\sqrt{1^2 + 7^2} = \sqrt{50} \approx 7.07$. So you are at <b>P(9, 8)</b>.

**Changes:** `+ points P and Q` · `+ lines from C` · `+ panel`

**Metrics:** n = 3 · dist = 5 squares · pos = (9, 8)

### Step 6 · Exact clocks · insight

**Title:** Why the clocks must be perfect

**Scene:** Back to the sky scene with four satellites, signals to the phone, and the blue dot on the phone. A `panel` at the left, under the signals: "clock error: 0.000001 s", "× 300,000 km/s", "= 0.3 km = 300 m".

**Body:**

Every distance comes from a time, and light is very fast. A clock that is wrong by just <b>one millionth of a second</b> moves the circle by $300{,}000 \times 0.000001 = 0.3$ km: 300 m.

Satellites carry very exact atomic clocks. Your phone's clock is not that good, so it listens to a <b>fourth satellite</b> and uses the extra circle to correct its own clock.

**Callout (warn):** A tiny timing error is a big distance error. 0.001 s would put you 300 km away.

**Changes:** `− flat map` · `+ sky scene with four satellites` · `+ panel`

**Metrics:** n = 4 · dist = 21,000 km · pos = found

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The flat map with the three circles meeting at P, labelled "you", and the satellites.

**Body:**

<ul class="takeaways"><li>Distance = speed × time: 0.07 s at about 300,000 km/s is about 21,000 km.</li><li>Knowing your distance from one satellite puts you somewhere on a circle around it (a sphere in 3D).</li><li>Two circles meet at two points; a third circle picks one. A fourth satellite fixes the phone's clock.</li></ul>

<b>Maths used:</b> speed = distance ÷ time, the equation of a circle and the distance formula.

**Changes:** `− sky scene` · `+ flat map with three circles`

**Metrics:** n = 3 · dist = 5 squares · pos = (9, 8)

## Visuals needed

- Curved ground: a filled `polygon` along a gentle arc.
- Phone: a `rect` with a blue `counter` dot.
- Satellites: a `rect` body with two `rect` solar panels (built in the case file).
- Flat map: `axes` with a grid; `circle`s in scene units matching the map squares; `point`s for crossings.
