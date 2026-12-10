---
id: gravitational-field-and-potential
module: 08-rotation-and-gravitation
title: Gravitational field and potential
summary: A rocket lifts a satellite 6400 km up, and mgh gets the energy wrong by a factor of two. Find out why, and meet the field and the potential that get it right.
level: intermediate
minutes: 10
requires: [universal-gravitation, potential-energy]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Gravitational field and potential

## Why this matters

Near the ground, lifting 1 kg by 1 m always takes 9.8 J, so $E_p = mgh$ works. But rockets lift satellites thousands of kilometres up, where the Earth's pull is much weaker. To plan a launch you need two new ideas: the gravitational field, the pull on each kilogram at every point, and the gravitational potential, the energy each kilogram has there. They are also the key to orbits and escape speed in the next lesson.

## Goals

1. Define the field strength $g = F/m = GM/r^2$, in N/kg (ticks at step 2)
2. Work out $g$ high above the ground (ticks at step 3)
3. See the energy to lift 1 kg as the area under the graph of $g$ (ticks at step 4)
4. Use the potential $V = -GM/r$, with zero far away (ticks at step 5)
5. Find the energy to lift a satellite from the change in potential (ticks at step 7)

## Misconceptions this lesson fixes

- **$mgh$ works at any height** → lifting 1 kg from the ground to 2R takes 31.4 MJ, not the 62.7 MJ that $mgh$ gives, because $g$ weakens on the way up (steps 4 and 7).
- **Astronauts float because there is no gravity up there** → at the space station, 400 km up, $g$ is still 8.7 N/kg (step 3).
- **Potential falls off like the field, as $1/r^2$** → twice as far, the potential halves: −62.7 → −31.4 MJ/kg (step 6).
- **Farther away means more negative potential** → the potential rises towards zero as you go out; the ground is the lowest point (step 6).

## Metrics (HUD)

| key | label     | meaning                                                 |
| --- | --------- | ------------------------------------------------------- |
| r   | Distance  | distance from the Earth's centre, in km                 |
| g   | Field     | gravitational field strength there, in N/kg             |
| V   | Potential | gravitational potential there, in MJ/kg (zero far away) |
| E   | Energy    | energy needed to lift it there from the ground          |

Constants: $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$, Earth's mass $M = 6.0 \times 10^{24}$ kg, $R = 6.4 \times 10^6$ m, $g = 9.8$ N/kg at the ground ($GM/R^2 = 9.77$). So $GM/R = gR = 9.8 \times 6.4 \times 10^6 = 6.272 \times 10^7$ J/kg = 62.7 MJ/kg. Checked values (python3), at $n$ Earth radii from the centre: $g = 9.8/n^2$ (2R → 2.45, 3R → 1.09 N/kg); space station at 6800 km: $9.8 \times (6400/6800)^2 = 8.68$ N/kg. $V = -62.72/n$ MJ/kg: R → −62.7, 2R → −31.4, 4R → −15.7. Energy to lift 1 kg from R to $nR$, $62.72(1 - 1/n)$ MJ: 1.5 → 20.9, 2 → 31.4, 2.5 → 37.6, 3 → 41.8, 3.5 → 44.8, 4 → 47.0, 4.5 → 48.8, 5 → 50.2, 10 → 56.4, 100 → 62.1, far away → 62.7. If $g$ stayed 9.8, $62.72(n - 1)$ MJ: 1.5 → 31.4, 2 → 62.7, 2.5 → 94.1, 3 → 125.4, 3.5 → 156.8, 4 → 188.2, 4.5 → 219.5, 5 → 250.9. Satellite 1000 kg, R → 2R: $mgh = 1000 \times 9.8 \times 6.4 \times 10^6 = 6.27 \times 10^{10}$ J; true $1000 \times 31.36 \times 10^6 = 3.14 \times 10^{10}$ J. A 100 m tower: the two differ by $100/(6.4 \times 10^6 + 100) = 0.0016\%$. Moon: $6.67 \times 10^{-11} \times 7.4 \times 10^{22}/(1.74 \times 10^6)^2 = 1.63$ N/kg.

## Storyboard

### Step 1 · Lifting a satellite · problem

**Title:** How much energy does it take to lift a satellite?

**Scene:** Left: the Earth (`circle`, blue, filled) at (150, 260), radius 80, labelled "Earth". A satellite (a small `rect` body with two `rect` solar panels) on top of the Earth at (150, 170), "1000 kg" to its left. A dashed outline of the satellite one Earth radius higher, at (150, 100). A dimension line (`segment`, arrows both ends) at x 250 from the ground to the outline, "6400 km". Right: a `panel` (x 380, w 390) titled "If g stayed 9.8 N/kg": "$E = mgh = 1000 \times 9.8 \times 6.4 \times 10^6$", "$E = 6.27 \times 10^{10}$ J". Under it: `text` "Is that right?" (tone `unknown`).

**Body:**

A rocket must lift a 1000 kg satellite to 6400 km above the ground, one Earth radius up. Leave out the speed it needs to orbit: how much energy does it take only to raise it there?

$E_p = mgh$ gives $6.27 \times 10^{10}$ J. But that formula assumes $g = 9.8$ N/kg all the way up, and you know gravity weakens with height. <b>Is $mgh$ right here?</b>

**Changes:** `+ the Earth and a 1000 kg satellite` · `+ where it must go, 6400 km up` · `+ the mgh answer, and the question`

**Metrics:** r = 6400 km · g = 9.8 N/kg · V = ? · E = ?

### Step 2 · The field · derive

**Title:** The pull on each kilogram, everywhere

**Scene:** The satellite, outline and panel go. The Earth moves to (210, 230), radius 60, with `text` "Earth" inside. Two dashed `circle`s around it, radius 120 (2R) and 180 (3R). On each, eight arrows (`segment`) pointing at the Earth's centre, 14 units per N/kg: 34 units on the 2R circle, 15 units on the 3R circle. Labels by the top arrows: "2R: 2.45 N/kg" and "3R: 1.09 N/kg". Right: a `panel` (x 430, w 340) titled "Gravitational field strength": "$g = \dfrac{F}{m}$ (N/kg)", "$g = \dfrac{GM}{r^2}$", "Ground: $g = \dfrac{6.67 \times 10^{-11} \times 6.0 \times 10^{24}}{(6.4 \times 10^6)^2}$", "$g = 9.77 \approx 9.8$ N/kg".

**Body:**

Instead of one pair of masses, describe the pull at every point around the Earth. Put a 1 kg test mass there: the force on it is the <b>gravitational field strength</b>, $g = F/m$, in newtons per kilogram (N/kg).

From the law of gravitation with $m = 1$ kg, $g = \dfrac{GM}{r^2}$, where $M$ is the Earth's mass. Every arrow points at the centre, and they shrink as $1/r^2$. At the ground, $g = 9.8$ N/kg.

**Callout (concept):** N/kg and m/s² are the same unit, because 1 N = 1 kg m/s². So $g$ is both the pull on each kilogram and the acceleration of anything falling freely there.

**Changes:** `− satellite and panel` · `+ field arrows at 2R and 3R` · `+ g = GM/r²`

**Metrics:** r = 6400 km · g = 9.8 N/kg · V = ? · E = ?

### Step 3 · The space station · predict

**Title:** What is g at the space station?

**Scene:** The rings and arrows go. A big Earth (`circle`, blue, filled) at (200, 300), radius 110, "Earth" inside. The space station (the satellite drawing) at (200, 178), just above it, with "space station, 400 km up" above. A "?" (tone `unknown`) under it, on the Earth. Right: `text` "Ground: 9.8 N/kg" and "400 km up: ? N/kg" (tone `unknown`), and below, "6400 + 400 = 6800 km from the centre" (tone `muted`). After the reveal a down arrow on the station (6 units per N/kg, 52 units), "8.7 N/kg", and the text becomes "9.8 × (6400 ÷ 6800)² = 8.7 N/kg" (tone `result`).

**Body:**

The International Space Station orbits 400 km above the ground, so it is 6800 km from the Earth's centre. Astronauts inside float about. What is the field strength $g$ up there?

After the reveal:

$g = 9.8 \times \left(\dfrac{6400}{6800}\right)^2 = $ <b>8.7 N/kg</b>, only 11% less than on the ground. 400 km is small next to the Earth's 6400 km radius.

**Callout (warn):** Astronauts don't float because there is no gravity. At 400 km, $g$ is still 8.7 N/kg. They float because they and the station are falling round the Earth together; the next lesson shows how.

**Changes:** `− rings and arrows` · `+ a big Earth with the space station` · `~ (after you answer) + its 8.7 N/kg arrow`

**Metrics:** r = 6800 km · g = ? (after the answer: 8.7 N/kg) · V = ? · E = ?

**Interaction:** `predict`: "At the space station, g is about…" Choices: (a) "0 N/kg: astronauts float, so there is no gravity" (b) "9.8 N/kg: 400 km is too little to matter" (c) "8.7 N/kg" ✔ (d) "4.9 N/kg: half as much". Hint for (a): "The station is only 400 km up; the Earth still pulls hard there. Without that pull it would fly off in a straight line." Hint for (b): "400 km is small next to 6400 km, but not nothing. Work out $(6400 \div 6800)^2$." Hint for (d): "Half would need you 1.41 times as far from the centre, about 9050 km. The station is only 6800 km out."

### Step 4 · Area under the graph · explore

**Title:** The energy to lift 1 kg is an area

**Scene:** The Earth and station go. Left: `axes` (x 70–470, y 60–360): distance from the centre 0–5 Earth radii across, $g$ 0–10 N/kg up. A `plot` of $g = 9.8/n^2$ from 1 to 5. The area under it from 1 to the slider's value, shaded (`polygon`, tone `result`). A dashed box (`polygon`) from 1 to the slider's value, up to 9.8: what $mgh$ assumes. Right: a `panel` (x 500, w 270) titled "Lift 1 kg from R to 2R": "Shaded area (true):", "31.4 MJ", "Dashed box ($mgh$):", "62.7 MJ".

**Body:**

To lift 1 kg you push up with its weight, $g$ newtons, so each metre up costs $g$ joules. Force × distance is the <b>area under the graph</b> of $g$ against distance.

Drag the slider. The shaded area is the real energy. The dashed box is what $mgh$ assumes: $g = 9.8$ N/kg all the way up. Up to 2R, the real energy is 31.4 MJ per kilogram (a megajoule, MJ, is a million joules): <b>half</b> of the 62.7 MJ from $mgh$.

**Callout (tip):** Near the ground the curve is almost flat, so the box and the area agree. That is why $mgh$ works for stairs, hills and aeroplanes.

**Changes:** `− Earth and station` · `+ graph of g against distance` · `+ shaded area and mgh box` · `+ height slider`

**Metrics:** r = 12 800 km · g = 2.45 N/kg · V = ? · E = 31.4 MJ/kg (live: 1.5R → 20.9; 3R → 41.8; 5R → 50.2 MJ/kg)

**Interaction:** `slider`: how far to lift, 1.5R–5R in steps of 0.5R (starts at 2R). The shaded area, the box, the panel and the metrics update live.

### Step 5 · All the way out · derive

**Title:** Gravitational potential: zero far away

**Scene:** The graph and slider go. Left: a `table` (x 40, y 80, columns 190 and 150): "Lift 1 kg from R to | Energy needed", "2R | 31.4 MJ", "5R | 50.2 MJ", "10R | 56.4 MJ", "100R | 62.1 MJ", "very far away | 62.7 MJ" (last row highlighted). Under it: `text` "never more than 62.7 MJ". Right: a `panel` (x 410, w 360) titled "Gravitational potential": "$V = -\dfrac{GM}{r}$ (J/kg)", "Ground: $V = -\dfrac{GM}{R} = -gR$", "$= -9.8 \times 6.4 \times 10^6$ J/kg", "$= -62.7$ MJ/kg", "Energy: $U = mV = -\dfrac{GMm}{r}$".

**Body:**

Keep lifting farther. Each extra step costs less, because the pull out there is weaker. Add it all up, all the way out, and the total is never more than <b>62.7 MJ per kilogram</b>.

So call "very far away" the zero of energy. The <b>gravitational potential</b> $V$ at a point is the energy per kilogram there, measured from that zero. On the ground each kilogram is 62.7 MJ short of zero, so $V = -62.7$ MJ/kg. In general $V = -\dfrac{GM}{r}$, and a mass $m$ has potential energy $U = mV$.

**Callout (concept):** Potential is per kilogram (J/kg); potential energy belongs to one object (J). On the ground $GM/R = gR$, because $g = GM/R^2$.

**Changes:** `− graph and slider` · `+ table: lifting farther and farther` · `+ V = −GM/r`

**Metrics:** r = 6400 km · g = 9.8 N/kg · V = −62.7 MJ/kg · E = 62.7 MJ/kg (to very far away)

### Step 6 · Twice as far · predict

**Title:** What is the potential at 2R?

**Scene:** The table and panel go. Left: `axes` (x 70–470, y 60–380): distance 0–5 Earth radii across, potential −70 to 0 MJ/kg up (the distance axis along the top, at zero). A `plot` of $V = -62.7/n$ from 1 to 5, rising towards zero. A `point` at (1, −62.7), "ground". A dashed line (`segment`) down from 2R with "?" (tone `unknown`). Right: `text` "Ground (R): −62.7 MJ/kg" and "2R: ? MJ/kg" (tone `unknown`). After the reveal a `point` at (2, −31.4), and the text becomes "2R: −62.7 ÷ 2 = −31.4 MJ/kg" (tone `result`), with "Climb R → 2R: 31.4 MJ/kg ✓" below.

**Body:**

On the ground the potential is −62.7 MJ/kg. At 2R, twice as far from the centre, $V = -GM/r$. What is the potential there?

After the reveal:

<b>−31.4 MJ/kg</b>: half of −62.7, because $V$ goes as $1/r$. It is higher (nearer zero) than on the ground.

The step up, $-31.4 - (-62.7) = 31.4$ MJ/kg, is exactly the area you found under the $g$ graph from R to 2R.

**Callout (warn):** Don't mix up field and potential. The field $g = GM/r^2$ falls as $1/r^2$. The potential $V = -GM/r$ goes as $1/r$, is always negative, and rises towards zero far away.

**Changes:** `− table and panel` · `+ graph of potential against distance` · `~ (after you answer) + the point at 2R`

**Metrics:** r = 12 800 km · g = 2.45 N/kg · V = ? (after the answer: −31.4 MJ/kg) · E = ? (after the answer: 31.4 MJ/kg)

**Interaction:** `predict`: "At 2R the potential is…" Choices: (a) "−125 MJ/kg: twice as far, twice as much" (b) "−31.4 MJ/kg" ✔ (c) "−15.7 MJ/kg: a quarter, like the field". Hint for (a): "Farther out you are closer to escaping, so the potential is nearer zero, not further below it." Hint for (c): "The field falls as $1/r^2$, but the potential goes as $1/r$. Twice as far halves it."

### Step 7 · The satellite · technique

**Title:** The satellite, done properly

**Scene:** The graph goes. The Earth and satellite from step 1 come back; the satellite rises to 6400 km up (150, 100), and the dashed outline stays on the ground (150, 170). The dimension line "6400 km". Right: a `panel` (x 330, w 440) titled "Energy to lift 1000 kg from R to 2R": "$\Delta U = m\,(V_2 - V_1)$", "$V_1 = -62.7$ MJ/kg, $V_2 = -31.4$ MJ/kg", "$\Delta U = 1000 \times 31.4 \times 10^6$ J", "$\Delta U = 3.14 \times 10^{10}$ J", "$mgh$ said $6.27 \times 10^{10}$ J: twice too much".

**Body:**

Now answer the satellite question. The change in potential energy is the mass times the change in potential: $\Delta U = m\,(V_2 - V_1)$.

From −62.7 to −31.4 MJ/kg is a rise of 31.4 MJ/kg, so the rocket must give the satellite <b>$3.14 \times 10^{10}$ J</b>. That is half of what $mgh$ said, because $g$ is weaker higher up.

**Callout (tip):** $mgh$ is still fine near the ground. Up a 100 m tower, $g$ changes so little that the two answers differ by less than 0.002%.

**Changes:** `− potential graph` · `+ the satellite, lifted to 2R` · `+ working with potentials`

**Metrics:** r = 12 800 km · g = 2.45 N/kg · V = −31.4 MJ/kg · E = 3.14 × 10¹⁰ J

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The Earth with the satellite at 2R on the left, beside a `panel` of rules.

**Body:**

- <b>Field strength</b> $g = F/m = \dfrac{GM}{r^2}$, in N/kg: the pull on each kilogram. It falls as $1/r^2$.
- At the space station, 400 km up, $g$ is still 8.7 N/kg.
- The energy to lift 1 kg is the <b>area under the $g$ graph</b>; $mgh$ only works while $g$ hardly changes.
- <b>Potential</b> $V = -\dfrac{GM}{r}$, in J/kg, zero far away: −62.7 MJ/kg on the ground.
- Energy to move a mass: $\Delta U = m\,(V_2 - V_1)$.

**Callout (next):** Next: how fast must a satellite move to stay up, and how fast to escape the Earth's pull for good?

**Changes:** `− working` · `+ recap card`

**Metrics:** r = 12 800 km · g = 2.45 N/kg · V = −31.4 MJ/kg · E = 3.14 × 10¹⁰ J

## Recap

- $g = F/m = GM/r^2$ (N/kg = m/s²), pointing at the centre.
- $g$ at height: scale 9.8 N/kg by $(R/r)^2$.
- Lifting energy per kg = area under the $g$–$r$ graph.
- $V = -GM/r$ (J/kg), zero at infinity; $U = mV = -GMm/r$.
- $\Delta U = m(V_2 - V_1)$; $mgh$ is the near-ground special case.

## Practice

1. What is the field strength at 3R, 19 200 km from the Earth's centre? — **Answer:** 1.09 N/kg — _Why:_ three times as far divides $g$ by 9: $9.8 \div 9 = 1.09$ N/kg.
2. What is the gravitational potential at 4R from the Earth's centre? — **Answer:** −15.7 MJ/kg — _Why:_ $V \propto 1/r$, so four times as far gives a quarter of the ground value: $-62.7 \div 4 = -15.7$ MJ/kg.
3. How much energy does it take to lift a 200 kg probe from the ground to 2R? — **Answer:** $6.27 \times 10^9$ J — _Why:_ $\Delta U = m(V_2 - V_1) = 200 \times (-31.4 - (-62.7)) \times 10^6 = 200 \times 31.36 \times 10^6 = 6.27 \times 10^9$ J.
4. The Moon has a mass of $7.4 \times 10^{22}$ kg and a radius of $1.74 \times 10^6$ m. What is the field strength at its surface? — **Answer:** about 1.6 N/kg — _Why:_ $g = GM/r^2 = 6.67 \times 10^{-11} \times 7.4 \times 10^{22} / (1.74 \times 10^6)^2 = 1.63$ N/kg.
5. A 500 kg probe moves from 2R to 4R from the Earth's centre. How much energy does it need? — **Answer:** $7.84 \times 10^9$ J — _Why:_ $V$ goes from $-31.36$ to $-15.68$ MJ/kg, a rise of 15.68 MJ/kg; $500 \times 15.68 \times 10^6 = 7.84 \times 10^9$ J.

## Visuals needed

- `body` (planet and satellite): `circle` (filled) Earth; satellite from a `rect` body and two `rect` panels; a dashed copy for where it is going.
- `fieldLines` (gravity): eight arrows on each of two dashed rings pointing at the centre, length ∝ $1/r^2$. Until it exists: `segment` arrows and dashed `circle`s.
- `axes` + `plot`: $g$ against distance with the area under it shaded (`polygon` with a frame) and the dashed $mgh$ box; potential against distance with points.
- `table`: lifting energy to 2R, 5R, 10R, 100R and very far away.
- `panel`: the mgh guess; field strength; area readout; potential; satellite working; recap rules.

## Next up

`orbits-and-escape-velocity`: the field gives the pull a satellite needs to circle the Earth, and the potential gives the speed it needs to escape for good.
