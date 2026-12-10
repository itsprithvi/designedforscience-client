---
id: orbits-and-escape-velocity
module: 08-rotation-and-gravitation
title: Orbits, satellites and escape velocity
summary: A satellite 400 km up still feels nearly all of Earth's gravity. So why doesn't it fall down, and how fast would it have to go to leave for good?
level: intermediate
minutes: 9
requires: [gravitational-field-and-potential, centripetal-force]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Orbits, satellites and escape velocity

## Why this matters

Hundreds of satellites circle above India, carrying TV, weather pictures and phone maps. None of them has an engine running, and gravity up there is almost as strong as on the ground. This lesson shows that a satellite is falling all the time, finds how fast it must go, why higher satellites move more slowly, and what speed lets a spacecraft escape Earth completely.

## Goals

1. Explain an orbit as falling while moving sideways fast enough to keep missing the ground (ticks at step 3)
2. Derive the orbital speed $v = \sqrt{GM/r}$ from gravity doing the centripetal job (ticks at step 4)
3. See that higher orbits are slower and take longer (ticks at step 5)
4. Find the height of a geostationary orbit from its 24-hour period (ticks at step 6)
5. Derive the escape velocity $v = \sqrt{2GM/R}$ from energy (ticks at step 7)

## Misconceptions this lesson fixes

- **There is no gravity up where satellites are** → 400 km up, gravity is 8.7 m/s², nearly 90% of its value on the ground (steps 1–2).
- **Satellites stay up because they are above the air** → the air has nothing to do with it; a satellite is falling, and only its sideways speed stops it hitting the ground (steps 2–3).
- **A satellite needs its engines to keep going round** → nothing pushes it forwards; gravity alone bends its path (step 2).
- **Higher satellites must go faster** → higher orbits are slower: 7.67 km/s at 400 km, 3.08 km/s at 35 900 km (step 5).
- **A heavier rocket needs a bigger escape speed** → the mass cancels: 11.2 km/s for a pebble or a rocket (step 7).

## Metrics (HUD)

| key | label         | meaning                                         |
| --- | ------------- | ----------------------------------------------- |
| h   | Height        | height above the ground                         |
| g   | Gravity there | the strength of gravity at that height, in m/s² |
| v   | Speed         | the speed of the satellite or spacecraft        |
| T   | Time per lap  | how long one orbit takes                        |

Constants (python3), the same as in `universal-gravitation`: $G = 6.67 \times 10^{-11}$ N m²/kg², Earth's mass $M = 6.0 \times 10^{24}$ kg, Earth's radius $R = 6400$ km, so $GM = 4.00 \times 10^{14}$ m³/s² ($GM/R^2 = 9.77$ m/s²; the lesson uses 9.8 on the ground). Gravity at height $h$: $9.8 \times (6400/(6400 + h))^2$: 400 km → 8.68 m/s² (89%), 2000 km → 5.69, 5000 km → 3.09, 10 000 km → 1.49, 20 200 km → 0.57, 35 900 km → 0.22 m/s². Orbit speed $v = \sqrt{GM/r}$ and period $T = 2\pi r/v$: at the surface 7.91 km/s; 400 km ($r$ = 6800 km) 7.67 km/s, 5569 s = 92.8 min ≈ 93 min; 2000 km 6.90 km/s, 127 min; 5000 km 5.92 km/s, 3.36 h; 10 000 km 4.94 km/s, 5.79 h; 20 200 km 3.88 km/s, 11.97 h; 35 900 km 3.08 km/s, 24.00 h. Geostationary from $T = 86\,400$ s: $r = (GMT^2/4\pi^2)^{1/3} = 42\,298$ km ≈ 42 300 km, height 35 898 km ≈ 35 900 km, speed 3.08 km/s. One second at 400 km: sideways 7.67 km; fall $\tfrac12 \times 8.68 \times 1^2 = 4.34$ m; the curve of a 6800 km circle drops $v^2/2r = 4.33$ m over 7.67 km (both about 4.3 m). Escape: $\sqrt{2GM/R} = 11.18$ km/s $= \sqrt2 \times 7.91$. Moon ($M = 7.4 \times 10^{22}$ kg, $R = 1740$ km): escape 2.38 km/s.

Newton's cannon (step 3): drawn with Earth radius 85 units and the cannon on top of an impossibly tall mountain at 100 units from the centre (the mountain is exaggerated). A ball fired sideways at speed $v$ follows $r(\theta) = r_0 q^2 / (1 + (q^2 - 1)\cos\theta)$, with $q = v / 7.9$ km/s and $\theta$ measured round from the cannon. It lands $14°$ round at 3 km/s, $28°$ at 5 km/s, $69°$ at 7 km/s; at 7.9 km/s it circles; at 9 km/s it goes round an ellipse reaching 1.85 times as far from the centre on the far side.

## Storyboard

### Step 1 · A satellite · problem

**Title:** Why doesn't the satellite fall down?

**Scene:** Earth (`circle`, filled, tone `blue`, centre (200, 235), r 85) with "Earth" inside. A dashed `circle` orbit (r 110) round it. A satellite (`counter`, r 9, tone `accent`) at the top of the orbit, (200, 125), labelled "satellite" above it. "heights not to scale" (muted) bottom left. On the right, a `panel` (x 450, y 100): "Height: 400 km", "Gravity there: 8.7 m/s²", "Speed needed: ? km/s". Under it `text` "Why doesn't it fall?" (tone `unknown`).

**Body:**

A satellite circles Earth 400 km up. Its engines are off. Up there, gravity is still <b>8.7 m/s²</b>, nearly 90% of the 9.8 m/s² you feel on the ground.

So gravity is pulling it hard, all the time. <b>Why doesn't it fall down, and how fast must it go?</b>

**Callout (concept):** A satellite is anything that goes round a planet. The Moon is a natural one; the ones people launch are artificial satellites.

**Changes:** `+ Earth and a satellite 400 km up` · `+ gravity there: 8.7 m/s²` · `+ the question`

**Metrics:** h = 400 km · g = 8.7 m/s² · v = ? · T = ?

### Step 2 · Your guess · predict

**Title:** What keeps it up?

**Scene:** As step 1. After the reveal: a velocity arrow (`segment`, blue) from the satellite along the orbit's tangent to the right, labelled "velocity"; a gravity arrow (accent) from the satellite down towards Earth's centre, labelled "gravity"; a dashed `segment` continuing the velocity line to the right edge of the picture, labelled "without gravity: straight on" (two lines). The question goes; the panel stays.

**Body:**

The satellite has no engine running and gravity pulls it towards Earth. What keeps it up there?

After the reveal:

<b>Nothing keeps it up. It is falling all the time.</b> Without gravity it would fly off in a straight line. Gravity bends its path towards Earth.

But it also moves sideways very fast. As it falls, Earth's round surface curves away beneath it, so it keeps falling <b>round</b> Earth instead of into it.

**Changes:** `− the question` · `~ (after you answer) + its velocity, the pull of gravity and the straight path it would take without gravity`

**Metrics:** h = 400 km · g = 8.7 m/s² · v = ? · T = ?

**Interaction:** `predict`: "The satellite stays up because…" Choices: (a) "there is no gravity up there" (b) "it is above the air, so gravity can't reach it" (c) "its engines push it up all the time" (d) "it is falling, but moving sideways so fast that it keeps missing Earth" ✔. Hint for (a): "Gravity 400 km up is 8.7 m/s², nearly as strong as on the ground. Gravity reaches the Moon, far higher." Hint for (b): "Gravity doesn't need air. It pulls across empty space: that is how the Sun holds Earth." Hint for (c): "Its engines are off. Nothing needs to push it forwards: in space there is no air to slow it down."

### Step 3 · Newton's cannon · explore

**Title:** Fire it faster and faster

**Scene:** The orbit, satellite and arrows go. Earth stays. On top of Earth, an impossibly tall mountain (`polygon`, muted) with a cannon (`counter`, r 5, ink) at its peak, (200, 135), and "a cannon on a mountain above the air" (muted) above it. The ball's path (`polygon`, open, tone `result`, 3 wide) from the cannon, going right and round clockwise, worked out from the launch speed (see the Metrics section). Where it hits the ground, a small `counter` (tone `error`). On the right, a `panel` (x 450, y 120): "Launch speed: 7 km/s", "It falls back to Earth" (highlighted). The panel's last line becomes "It goes round in a circle" at 7.9 km/s and "It goes round an oval (an ellipse)" at 9 km/s.

**Body:**

Newton imagined a cannon on a mountain so tall it pokes out of the air. Fire a ball sideways: the faster it goes, the farther round Earth it lands. Drag the slider (we ignore air).

At about <b>7.9 km/s</b> the ground curves away exactly as fast as the ball falls. It never lands: it goes round in a circle. That is an orbit.

**Callout (insight):** Faster still, and the ball swings out on an oval (an ellipse) and comes back round to the mountain. Planets and comets move on ellipses too.

**Changes:** `− orbit and satellite` · `+ a mountain and a cannon` · `+ the ball's path` · `+ launch-speed slider`

**Metrics:** h = — · g = — · v = 7 km/s · T = ? (live: v follows the slider; 3, 5, 7 km/s → lands; 7.9 km/s → circle; 9 km/s → ellipse)

**Interaction:** `slider`: "Launch speed (km/s)", values 3, 5, 7, 7.9, 9 (starts at 7). The path, the landing mark, the panel and the speed metric update live.

### Step 4 · How fast? · derive

**Title:** Gravity supplies the centripetal force

**Scene:** The mountain, cannon and path go. The dashed orbit (r 110) and the satellite at the top return, with the gravity arrow down towards the centre, labelled "gravity", and the velocity arrow to the right, labelled "$v$". A dashed radius of the orbit from Earth's centre to the lower left, labelled "$r$". On the right, a `panel` (x 450, y 60, w 320): "Gravity pulls it to the centre:", "$\dfrac{GMm}{r^2} = \dfrac{mv^2}{r}$", "$v = \sqrt{\dfrac{GM}{r}}$", "$GM = 4.00 \times 10^{14}\ \text{m}^3/\text{s}^2$", "$r = 6400 + 400 = 6800$ km", "$v = 7.67$ km/s" (highlighted), "$T = \dfrac{2\pi r}{v} = 93$ min".

**Body:**

To go round a circle at speed $v$, anything needs a centripetal force $mv^2/r$ towards the centre. For a satellite, Earth's gravity $GMm/r^2$ does that job. Set them equal: the satellite's mass $m$ cancels, and <b>$v = \sqrt{GM/r}$</b>.

Earth's mass is $M = 6.0 \times 10^{24}$ kg and its radius 6400 km. At 400 km up, $r = 6800$ km and $v = 7.67$ km/s. One lap is $2\pi r$, so it takes $2\pi r \div v = 93$ minutes.

**Callout (insight):** In one second the satellite moves 7.67 km sideways and falls $\tfrac12 \times 8.7 \times 1^2 = 4.3$ m. Over 7.67 km, Earth's curved surface drops away by 4.3 m too. It falls, and never gets closer.

**Changes:** `− the cannon` · `+ the satellite with gravity and velocity` · `+ the working: $v = \sqrt{GM/r}$`

**Metrics:** h = 400 km · g = 8.7 m/s² · v = 7.67 km/s · T = 93 min

### Step 5 · Higher up · explore

**Title:** Higher orbits are slower

**Scene:** Earth shrinks (centre (210, 225), r 26, "Earth" inside); the arrows and radius go. A dashed orbit circle drawn to scale (26 units for 6400 km) for the chosen height, with the satellite (`counter`, r 6, accent) on it at 45° up from the right. On the right, a `panel` (x 450, y 110, w 320): "Height: 400 km", "Gravity there: 8.7 m/s²", "Speed: 7.67 km/s", "Time per lap: 93 min".

**Body:**

Drag the slider to lift the satellite higher. Gravity gets weaker with distance, so a higher satellite needs <b>less</b> centripetal force, and $v = \sqrt{GM/r}$ gets smaller.

It also has farther to go round. Slower, on a longer path: a lap at 20 200 km, where the GPS navigation satellites fly, takes 12 hours.

**Callout (warn):** Higher satellites do not go faster. At 400 km a satellite needs 7.67 km/s; at 35 900 km only 3.08 km/s.

**Changes:** `~ Earth shrinks so high orbits fit` · `+ orbit to scale` · `+ height slider`

**Metrics:** h = 400 km · g = 8.7 m/s² · v = 7.67 km/s · T = 93 min (live: 2000 km → 5.7 m/s², 6.90 km/s, 127 min; 5000 km → 3.1 m/s², 5.92 km/s, 3.4 h; 10 000 km → 1.5 m/s², 4.94 km/s, 5.8 h; 20 200 km → 0.57 m/s², 3.88 km/s, 12.0 h; 35 900 km → 0.22 m/s², 3.08 km/s, 24.0 h)

**Interaction:** `slider`: "Height (km)", values 400, 2000, 5000, 10 000, 20 200, 35 900 (starts at 400). The orbit, the satellite, the panel and the metrics update live.

### Step 6 · One lap a day · insight

**Title:** The satellite that hangs over India

**Scene:** The slider goes; the orbit stays at 35 900 km (radius 172.5 units). A dot for India (`counter`, r 4, tone `result`) on Earth's edge at 50° up from the right, and the satellite at 50° on the orbit, joined by a dashed `segment` labelled "always overhead". A curved `arc` arrow round Earth (r 42) with "Earth turns once a day" and one on the orbit with "one lap a day". On the right, a `panel` "Geostationary orbit" (x 450, y 100, w 320): "One lap = one day = 86 400 s", "$T = \dfrac{2\pi r}{v}$ and $v = \sqrt{\dfrac{GM}{r}}$", "so $r^3 = \dfrac{GMT^2}{4\pi^2}$", "$r = 42\,300$ km", "height $= 42\,300 - 6400 = 35\,900$ km" (highlighted).

**Body:**

At 35 900 km a satellite takes exactly <b>one day</b> to go round, the same time Earth takes to turn. If it goes the same way as Earth spins, above the equator, it stays over the same spot all the time.

That is a <b>geostationary</b> orbit. India's GSAT and INSAT satellites sit there, so a TV dish on a roof can point at one place and never move.

**Callout (tip):** Put $v = \sqrt{GM/r}$ into $T = 2\pi r/v$ and square it: $T^2 = 4\pi^2 r^3 / GM$. The next lesson finds this same rule in the planets.

**Changes:** `− height slider` · `+ India and its satellite overhead` · `+ the 24-hour working`

**Metrics:** h = 35 900 km · g = 0.22 m/s² · v = 3.08 km/s · T = 24 h

### Step 7 · Leaving Earth · derive

**Title:** How fast to escape for good?

**Scene:** Earth grows again (centre (150, 225), r 60, "Earth" inside); the geostationary picture goes. Three paths from a launch point just above Earth's left edge, (84, 225), heading up: a dashed circle (r 66) labelled "7.9 km/s: circle"; an ellipse (tone `accent`) reaching out to x 412, labelled "10 km/s: comes back"; an open curve (a parabola, tone `result`) that leaves the top of the picture, labelled "11.2 km/s: escapes". On the right, a `panel` (x 440, y 245, w 330): "Escape: total energy $\geq 0$", "$\tfrac12 mv^2 - \dfrac{GMm}{R} = 0$", "$v = \sqrt{\dfrac{2GM}{R}} = \sqrt{2} \times 7.91$", "$v = 11.2$ km/s" (highlighted).

**Body:**

Faster than 7.9 km/s, the path stretches into a longer and longer ellipse, but it still comes back. To leave for good, it needs enough kinetic energy to coast out to where Earth's pull has faded away.

At the surface its potential energy is $-GMm/R$ (zero far away). So set $\tfrac12 mv^2 = GMm/R$: $m$ cancels and <b>$v = \sqrt{2GM/R} = 11.2$ km/s</b>, the <b>escape velocity</b>.

**Callout (warn):** The mass cancels, so the escape velocity is 11.2 km/s for a pebble or a rocket. It is the speed for something that coasts; a rocket with its engines firing can climb away more slowly.

**Changes:** `~ Earth grows` · `+ three paths: circle, ellipse, escape` · `+ the energy working`

**Metrics:** h = 0 km · g = 9.8 m/s² · v = 11.2 km/s · T = never returns

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Earth (centre (200, 235), r 85) with the dashed orbit and the satellite at the top, as in step 1, and a `panel` of rules (x 430, y 110, w 340): "An orbit is falling while moving sideways", "$v = \sqrt{GM/r}$: higher is slower", "Geostationary: 24 h, 35 900 km up", "Escape: $v = \sqrt{2GM/R} = 11.2$ km/s".

**Body:**

- A satellite is <b>falling all the time</b>; its sideways speed makes it keep missing Earth.
- Gravity supplies the centripetal force: $GMm/r^2 = mv^2/r$, so $v = \sqrt{GM/r}$. The satellite's mass cancels.
- Higher orbits are <b>slower</b> and take longer: 93 min at 400 km, 24 h at 35 900 km.
- A geostationary satellite goes round once a day and stays over one spot.
- Escape velocity from Earth's surface: $\sqrt{2GM/R} = 11.2$ km/s, $\sqrt2$ times the orbit speed.

**Callout (next):** Next: Kepler's laws. Why planets move on ellipses, speed up near the Sun, and take longer the farther out they are.

**Changes:** `− escape paths` · `+ the satellite` · `+ recap card`

**Metrics:** h = 400 km · g = 8.7 m/s² · v = 7.67 km/s · T = 93 min

## Recap

- An orbit is free fall with enough sideways speed to keep missing the ground.
- $v = \sqrt{GM/r}$, $T = 2\pi r / v$; higher orbits are slower.
- Geostationary: $T = 24$ h, about 35 900 km up, over the equator.
- Escape velocity $v = \sqrt{2GM/R} = 11.2$ km/s from Earth; it does not depend on the mass.

## Practice

1. A satellite orbits 2000 km above Earth's surface. How fast does it go? ($GM = 4.00 \times 10^{14}$ m³/s², Earth's radius 6400 km) — **Answer:** 6.90 km/s — _Why:_ $r = 6400 + 2000 = 8400$ km $= 8.4 \times 10^6$ m, $v = \sqrt{4.00 \times 10^{14} \div 8.4 \times 10^6} = 6.90 \times 10^3$ m/s.
2. How long does that satellite take for one lap? — **Answer:** about 127 min — _Why:_ $T = 2\pi r / v = 2\pi \times 8.4 \times 10^6 \div 6900 = 7650$ s, which is 127 min.
3. Astronauts on a space station 400 km up float around inside it. Is it because there is no gravity there? — **Answer:** No — _Why:_ gravity there is 8.7 m/s². The astronauts and the station are falling together round Earth, so nothing presses them against the floor.
4. Satellite B's orbit has 4 times the radius of satellite A's. How does B's speed compare? — **Answer:** half as fast — _Why:_ $v = \sqrt{GM/r}$; 4 times the radius divides the speed by $\sqrt4 = 2$.
5. The Moon has mass $7.4 \times 10^{22}$ kg and radius 1740 km. What is its escape velocity? — **Answer:** about 2.4 km/s — _Why:_ $v = \sqrt{2GM/R} = \sqrt{2 \times 6.67 \times 10^{-11} \times 7.4 \times 10^{22} \div 1.74 \times 10^6} = 2380$ m/s, less than a quarter of Earth's 11.2 km/s.

## Visuals needed

- `body` / planet (future kit `physics-2d`): Earth as a filled circle that can shrink and grow between steps; a satellite; a mountain with a cannon. Until then: `circle` (filled), `counter`, `polygon`.
- `orbit` (new, for kit `physics-2d`): a conic path round a planet from a launch point, speed and direction (crashing curve, circle, ellipse, parabola), clipped where it hits the ground or leaves the stage. Until then: an open `polygon` of points computed in the lesson.
- `force` / velocity arrows: thick `segment`s with `arrow: 'end'`.
- `arc` with arrow: Earth's spin and the satellite's lap.
- `panel`: live readouts, the centripetal working, the geostationary working, the escape working, recap.

## Next up

`keplers-laws`: the same gravity that holds satellites makes planets and comets move on ellipses, sweep out equal areas in equal times, and obey $T^2 \propto a^3$.
