---
id: keplers-laws
module: 08-rotation-and-gravitation
title: "Kepler's laws of planetary motion"
summary: Halley's comet takes 75 years to go round the Sun, yet spends only about 2 of them closer than Jupiter. Three rules explain why.
level: intermediate
minutes: 9
requires: [orbits-and-escape-velocity, angular-momentum]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Kepler's laws of planetary motion

## Why this matters

About 400 years ago Johannes Kepler studied years of careful measurements of the planets and found three rules that every planet obeys. Newton later showed that all three follow from gravity. The same rules tell you when Halley's comet will be back, how long a trip to Mars takes, and why Earth is closest to the Sun in January.

## Goals

1. Describe an orbit as an ellipse with the Sun at one focus (ticks at step 3)
2. See that a line from the Sun sweeps out equal areas in equal times (ticks at step 4)
3. Explain equal areas with angular momentum: $r_p v_p = r_a v_a$ (ticks at step 5)
4. Use Kepler's third law, $T^2 = a^3$ in years and AU (ticks at step 7)

## Misconceptions this lesson fixes

- **A planet or comet moves at the same speed all the way round** → the 5-year dots on Halley's orbit bunch up far out and spread out near the Sun (step 2).
- **Far from the Sun, gravity holds it back least, so it goes fastest there** → gravity speeds it up as it falls in and slows it as it climbs out; it is fastest when closest (steps 2 and 5).
- **Earth's seasons come from its changing distance from the Sun** → Earth's orbit is nearly a circle, and Earth is closest to the Sun in early January, in the northern winter (step 3).

## Metrics (HUD)

| key    | label        | meaning                            |
| ------ | ------------ | ---------------------------------- |
| dist   | From the Sun | distance from the Sun, in AU       |
| speed  | Speed        | speed along the orbit, in km/s     |
| period | Time per lap | how long one orbit takes, in years |

1 AU (astronomical unit) = the average Earth–Sun distance, about 150 million km. Checked values (python3, $GM_\odot = 1.327 \times 10^{20}$ m³/s², so a circular orbit at 1 AU is 29.78 km/s and speed $= 29.78\sqrt{2/r - 1/a}$ km/s with $r$, $a$ in AU).

Halley's comet: $a = 17.8$ AU, $e = 0.967$: closest 0.59 AU, farthest 35.0 AU, $T = 17.8^{1.5} = 75.1$ years ($17.8^2 = 316.8$, $17.8^3 = 5640$). Speeds 54.5 km/s closest, 0.914 km/s farthest; $0.587 \times 54.5 = 35.0 \times 0.914 = 32.0$. Time inside Jupiter's orbit (5.2 AU): 2.17 years. Positions every 5 years (from Kepler's equation) bunch at the far end (16 units apart there) and jump 300 units past the Sun. Last closest approach 1986, farthest point 2023, back 2061.

Model comet for steps 3–5: $a = 4$ AU, $e = 0.6$, so closest 1.6 AU, farthest 6.4 AU, $T = 4^{1.5} = 8$ years, $b = 3.2$ AU, ellipse area $\pi ab = 40.2$ AU². Path along the orbit in each year, starting at closest: 4.89, 2.84, 1.99, 1.63, 1.63, 1.99, 2.84, 4.89 AU; area each year $= 5.03$ AU² $= \tfrac18$ of the ellipse. Distance and speed at the start of each year: 1.60 AU 29.8 km/s; 3.53 AU 16.8 km/s; 5.19 AU 11.0 km/s; 6.11 AU 8.3 km/s; 6.40 AU 7.45 km/s; then back. $1.6 \times 29.8 = 6.4 \times 7.45 = 47.7$.

Planets ($a$ in AU, $T$ in years, $a^3$, $T^2$): Mercury 0.387, 0.241, 0.058, 0.058; Venus 0.723, 0.615, 0.378, 0.378; Earth 1, 1, 1, 1; Mars 1.52, 1.88, 3.54, 3.54; Jupiter 5.20, 11.86, 140.6, 140.7; Saturn 9.54, 29.46, 868, 868. Earth's $e = 0.0167$: farthest ÷ closest $= 1.034$ (about 3%).

## Storyboard

### Step 1 · Halley's comet · problem

**Title:** Why does the comet rush past the Sun?

**Scene:** The Sun (`counter`, r 9, tone `given`) at (655, 200), "Sun" under it. Jupiter's orbit, a dashed `circle` r 88 (5.2 AU at 17 units per AU), labelled "Jupiter's orbit" above it. Halley's orbit, a long thin ellipse (`polygon`, tone `accent`) from 60 to 665 across, 77 units high on each side of y 200. The comet (`counter`, r 6, accent) at the far end, (60, 200), with "Halley's comet" below the orbit at the bottom left. Under the picture, `text` "Why only about 2 of its 75 years" / "closer to the Sun than Jupiter?" (tone `unknown`).

**Body:**

Halley's comet goes round the Sun once every 75 years. It last swung past the Sun in 1986 and will be back in 2061. Its orbit is a long, thin loop.

Yet it spends only <b>about 2 of those 75 years</b> closer to the Sun than Jupiter. <b>Why does it rush past the Sun and crawl round the far end?</b>

**Callout (concept):** Distances round the Sun are measured in AU (astronomical units). 1 AU is Earth's distance from the Sun, about 150 million km.

**Changes:** `+ the Sun and Jupiter's orbit` · `+ Halley's comet and its orbit` · `+ the question`

**Metrics:** dist = 35.0 AU · speed = ? · period = 75 years

### Step 2 · Your guess · predict

**Title:** Where does it move fastest?

**Scene:** As step 1, the question gone. After the reveal: 14 small `counter`s (r 4, muted) mark where the comet is every 5 years (bunched near the far end, far apart near the Sun), with "one dot every 5 years" (muted) above the orbit; "slowest: 0.91 km/s" at the bottom left and "fastest: 54.5 km/s" under the Sun (tone `result`).

**Body:**

The comet falls in towards the Sun, swings round it and climbs back out. Where on its orbit does it move fastest?

After the reveal:

<b>Closest to the Sun.</b> Mark where the comet is every 5 years: far out the dots crowd together, but near the Sun one 5-year gap stretches right past it.

On the way in, gravity pulls it forwards and speeds it up. On the way out, gravity pulls back and slows it down: from 54.5 km/s at the closest point to 0.91 km/s at the far end.

**Changes:** `− the question` · `~ (after you answer) + where the comet is every 5 years` · `+ its fastest and slowest speeds`

**Metrics:** dist = 35.0 AU · speed = ? · period = 75 years (after the answer: speed = 0.91 km/s at 35.0 AU)

**Interaction:** `predict`: "Halley's comet moves fastest…" Choices: (a) "nowhere: it keeps the same speed all the way round" (b) "far from the Sun, where gravity holds it back least" (c) "closest to the Sun" ✔ (d) "halfway out, between the two ends". Hint for (a): "On a circle the speed stays the same. On a long loop the comet falls in and climbs out, so its speed changes." Hint for (b): "Far out, gravity is weak, but it has been slowing the comet down all the way out. It is moving slowest there." Hint for (d): "Gravity keeps speeding it up all the way in, until it swings round the Sun."

### Step 3 · Ellipses · explore

**Title:** Law 1: every orbit is an ellipse

**Scene:** The comet's orbit and Jupiter's orbit go. A model comet's orbit (`polygon`, tone `accent`): an ellipse centred at (255, 215), half-length $a$ = 4 AU (180 units at 45 units per AU), half-height $b = a\sqrt{1 - e^2}$. The Sun at one focus, $ea$ to the right of the centre; the other focus (`counter`, r 4, muted) $ea$ to the left, labelled "empty focus". A point P on the ellipse (`counter`, r 6, accent) joined to both foci by teal `segment`s, labelled "$r_1$" and "$r_2$". On the right, a `panel` (x 480, y 110, w 290): "Eccentricity: $e = 0.6$", "Closest: 1.6 AU", "Farthest: 6.4 AU", "$r_1 + r_2 = 2a = 8$ AU". At $e = 0$ the two foci meet at the centre, so the empty focus and $r_2$ are hidden.

**Body:**

Kepler's <b>first law</b>: every planet and comet moves on an <b>ellipse</b> (an oval) with the Sun at one <b>focus</b>. An ellipse has two foci; the sum of the distances from them, $r_1 + r_2$, is the same all the way round.

Drag the slider. The <b>eccentricity</b> $e$ is how far each focus is from the centre, as a fraction of $a$, half the ellipse's length. At $e = 0$ it is a circle.

**Callout (warn):** Earth's orbit has $e = 0.017$, almost a circle, and Earth is closest to the Sun in early January. Seasons come from the tilt of Earth's axis, not from its distance.

**Changes:** `− Halley's orbit` · `+ a model comet: $a$ = 4 AU` · `+ the two foci and $r_1 + r_2$` · `+ eccentricity slider`

**Metrics:** dist = 1.6 AU · speed = ? · period = ? (live: dist = the closest distance: e = 0 → 4.0 AU, 0.2 → 3.2 AU, 0.4 → 2.4 AU, 0.6 → 1.6 AU, 0.8 → 0.8 AU)

**Interaction:** `slider`: "Eccentricity $e$", 0 to 0.8 in steps of 0.2 (starts at 0.6). The ellipse, the empty focus, the point P and its string, the panel and the metric update live.

### Step 4 · Equal areas · explore

**Title:** Law 2: equal areas in equal times

**Scene:** The ellipse fixed at $e = 0.6$ (the Sun at (363, 215), closest point at x 435); the foci and string go. A shaded wedge (`polygon`, teal, filled) from the Sun to the part of the orbit the comet covers in one year, starting from the slider's year; the comet at the start of it. The first year's wedge stays faintly behind (muted) for comparison. On the right, a `panel` (x 480, y 110, w 290): "Year 0 to year 1", "Path that year: 4.89 AU", "Area: $\tfrac18$ of the ellipse".

**Body:**

This comet takes 8 years to go round. The wedge shows the line from the Sun to the comet sweeping across in one year. Drag the slider to choose which year.

Near the Sun the wedge is short and wide; far out it is long and thin. The path in one year changes from 4.89 AU to 1.63 AU, but the <b>area is always $\tfrac18$ of the ellipse</b>. That is Kepler's <b>second law</b>.

**Changes:** `− foci and string` · `+ the area swept in one year` · `+ year slider`

**Metrics:** dist = 1.6 AU · speed = 29.8 km/s · period = 8 years (live: the start of each year: year 1 → 3.53 AU, 16.8 km/s; year 2 → 5.19 AU, 11.0 km/s; year 3 → 6.11 AU, 8.3 km/s; year 4 → 6.40 AU, 7.45 km/s; years 5–7 as 3, 2, 1)

**Interaction:** `slider`: "Start of the year", 0 to 7 in steps of 1 (starts at 0). The wedge, the comet, the panel and the metrics update live.

### Step 5 · Why equal areas · derive

**Title:** Angular momentum doesn't change

**Scene:** The wedges go. The comet at its closest point (435, 215) and a copy at its farthest (75, 215), each joined to the Sun by a `segment` labelled "1.6 AU" and "6.4 AU". Velocity arrows at right angles to those lines, 3 units per km/s: 89 units up at the closest point, "29.8 km/s"; 22 units down at the farthest, "7.45 km/s". Two thin triangles (teal, filled) from the Sun to each arrow's tip: the area swept in a moment. On the right, a `panel` "Why equal areas" (x 490, y 70, w 282): "Gravity points at the Sun:", "no torque about the Sun", "so $L = mvr$ stays the same", "area per second $= \tfrac12 rv$", "$1.6 \times 29.8 = 6.4 \times 7.45 = 47.7$" (highlighted).

**Body:**

Gravity always pulls the comet straight towards the Sun, so it has no turning effect about the Sun. <b>No torque means the angular momentum stays the same.</b> At the two ends the velocity is at right angles to $r$, so $L = mvr$.

In a short time $t$ the comet moves $vt$, sweeping a thin triangle of area $\tfrac12 r\,vt$. Constant $vr$ means equal areas each second: four times farther, a quarter of the speed.

**Callout (insight):** Halley's comet obeys it too: $0.587 \times 54.5 = 35.0 \times 0.914 = 32.0$. That is why it rushes past the Sun.

**Changes:** `− wedges` · `+ the comet at its closest and farthest, with velocities` · `+ the angular-momentum working`

**Metrics:** dist = 1.6 AU · speed = 29.8 km/s · period = 8 years

### Step 6 · Bigger orbits · derive

**Title:** Law 3: $T^2 = a^3$

**Scene:** The ellipse goes. Left: `axes` (x 60–360, y 60–380) "average distance $a$ (AU)" 0–10 against "time per lap $T$ (years)" 0–30, with the curve $T = a^{1.5}$ (`plot`, dashed) and six dots for the planets; "Jupiter" and "Saturn" labelled. Right: a `table` (x 400) "Planet | $a$ (AU) | $T$ (years) | $a^3$ | $T^2$" with rows Mercury 0.387, 0.241, 0.058, 0.058; Venus 0.723, 0.615, 0.378, 0.378; Earth 1, 1, 1, 1; Mars 1.52, 1.88, 3.54, 3.54; Jupiter 5.20, 11.86, 140.6, 140.7; Saturn 9.54, 29.46, 868, 868. Under the table, big `text` "$T^2 = a^3$" (tone `result`) and "(years and AU)" (muted).

**Body:**

Kepler's <b>third law</b> links the size of an orbit to its time. Look at the table: for every planet, $T^2$ is the same as $a^3$, when $T$ is in years and $a$ (half the ellipse's length) is in AU.

Why? In the last lesson you found $T^2 = \dfrac{4\pi^2}{GM}r^3$ for a circular orbit. The farther out, the slower and the longer the path, so <b>$T^2$ grows as $a^3$</b>. With the Sun's mass, years and AU, the constant is 1.

**Callout (tip):** The law holds for ellipses too, using $a$. The model comet ($a$ = 4 AU) takes $\sqrt{4^3} = \sqrt{64} = 8$ years.

**Changes:** `− the ellipse` · `+ planets: $T$ against $a$` · `+ table of $a^3$ and $T^2$` · `+ $T^2 = a^3$`

**Metrics:** dist = 1 AU · speed = 29.8 km/s · period = 1 year (Earth)

### Step 7 · When is it back? · technique

**Title:** Find Halley's period

**Scene:** The graph and table go. Halley's orbit, the Sun and Jupiter's orbit from step 1 return, with the comet at the far end. A dimension `segment` (arrows at both ends) under the orbit, y 300, from the far end (x 60) to the centre of the ellipse (x 362), labelled "$a$ = 17.8 AU". On the right, a `panel` (x 430, y 315, w 340): "$T^2 = a^3$", "$T^2 = 17.8^3 = ?$", "$T = ?$". After the answer: "$T^2 = 17.8^3 = 5640$", "$T = \sqrt{5640} = 75.1$ years" (highlighted), "1986 + 75 = 2061".

**Body:**

Halley's orbit is 35.6 AU long, so $a = 17.8$ AU. <b>Use $T^2 = a^3$ to find how many years it takes to go round.</b>

After the answer:

$T^2 = 17.8^3 = 5640$, so $T = \sqrt{5640} = 75.1$ years. Edmond Halley used this kind of reasoning in 1705 to predict the comet's return, and it came back on time, after he had died.

**Changes:** `− graph and table` · `+ Halley's orbit with $a$ = 17.8 AU` · `+ the working, to finish`

**Metrics:** dist = 35.0 AU · speed = 0.91 km/s · period = ? (after the answer: 75.1 years)

**Interaction:** `input`: "Halley's comet takes … years to go round." Answer 75.1, tolerance 0.6. Hint for 316.8: "That is $17.8^2$. Cube it: $17.8 \times 17.8 \times 17.8$." Hint for 5640: "That is $T^2$. Take its square root." Hint for 4.22: "That is $\sqrt{17.8}$. Cube 17.8 first, then take the square root." Any other answer: "Work out $17.8^3$, then take the square root."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The model comet's ellipse ($e = 0.6$) with the Sun and the first year's wedge on the left, and a `panel` "Kepler's laws" (x 480, y 110, w 290): "1. Ellipse, Sun at a focus", "2. Equal areas in equal times", "3. $T^2 = a^3$ (years, AU)".

**Body:**

- <b>Law 1:</b> every orbit is an ellipse with the Sun at one focus. A circle is an ellipse with $e = 0$.
- <b>Law 2:</b> the line from the Sun sweeps out equal areas in equal times, so an orbit is fastest closest to the Sun.
- Law 2 is angular momentum staying constant: gravity points at the Sun, so $r_p v_p = r_a v_a$.
- <b>Law 3:</b> $T^2 \propto a^3$; in years and AU round the Sun, $T^2 = a^3$.
- Halley's comet: $a = 17.8$ AU, so $T = 75.1$ years.

**Callout (next):** Next: Properties of Matter. Springs, stretching and why some materials snap while others bend.

**Changes:** `− Halley's orbit` · `+ the model orbit` · `+ recap card`

**Metrics:** dist = 1.6 AU · speed = 29.8 km/s · period = 8 years

## Recap

- Orbits are ellipses with the Sun at one focus.
- Equal areas in equal times: $r_p v_p = r_a v_a$ (angular momentum is conserved).
- $T^2 = a^3$ in years and AU; in general $T^2 = 4\pi^2 a^3 / GM$.

## Practice

1. An asteroid's orbit has $a = 4$ AU. How long does it take to go round the Sun? — **Answer:** 8 years — _Why:_ $T^2 = a^3 = 64$, so $T = \sqrt{64} = 8$ years.
2. A planet takes 27 years to go round the Sun. What is its average distance $a$? — **Answer:** 9 AU — _Why:_ $a^3 = T^2 = 729$, so $a = \sqrt[3]{729} = 9$ AU.
3. A comet moves at 40 km/s at its closest point, 1 AU from the Sun. Its farthest point is 5 AU away. How fast is it going there? — **Answer:** 8 km/s — _Why:_ $r_p v_p = r_a v_a$, so $v_a = 1 \times 40 \div 5 = 8$ km/s.
4. Is Earth closer to the Sun in June or in January, and is that why India is hot in May and June? — **Answer:** closer in January; no — _Why:_ Earth is closest in early January, but its distance changes by only about 3%. Seasons come from the tilt of Earth's axis.
5. A spacecraft goes from Earth (1 AU) to Mars (1.52 AU) on half of an ellipse that just touches both orbits. How long does the trip take? — **Answer:** about 259 days — _Why:_ $a = (1 + 1.52) \div 2 = 1.26$ AU, so $T = \sqrt{1.26^3} = 1.41$ years. The trip is half a lap: 0.707 years, about 259 days.

## Visuals needed

- `orbit` (new, for kit `physics-2d`): an ellipse from $a$ and $e$ with the Sun at a focus, positions at given times (Kepler's equation), and the swept wedge between two times. Until then: `polygon` (outline and filled wedge) with points computed in the lesson.
- `body` (future kit): the Sun, a comet, dots for positions. Until then: `counter`.
- `segment`: distances from the Sun, the focus-to-point string, velocity arrows, dimension line.
- `axes` + `plot` + `table`: the planets' $T$ against $a$ and the $a^3$, $T^2$ table.
- `panel`: live readouts, the angular-momentum working, Halley's period, recap.

## Next up

`hookes-law` (Properties of Matter): the next module leaves the sky and looks at matter itself, starting with how a spring stretches.
