---
id: general-relativity
module: 18-relativity-and-cosmos
title: Gravity as curved spacetime
summary: GPS satellite clocks run fast, though moving clocks should run slow. Einstein's answer: gravity bends light, slows time and is really the shape of spacetime.
level: advanced
minutes: 10
requires: [time-dilation, gravitational-field-and-potential]
curricula: [A Level 9702, University year 1]
---

# Gravity as curved spacetime

## Why this matters

GPS satellites race round the Earth at 3.87 km/s, and moving clocks run slow. Yet their clocks run fast, by 38.5 μs a day. Einstein explained why with one idea: inside a closed room you can't tell gravity from speeding up. From that idea follow light that bends, clocks that tick faster higher up, and gravity as the curved shape of space and time.

## Goals

1. Explain why, in a closed cabin, you can't tell gravity from speeding up (ticks at step 2)
2. See that falling freely cancels the feel of gravity (ticks at step 3)
3. Explain why gravity must bend light (ticks at step 4)
4. Describe gravity as curved spacetime, where free things follow the straightest paths (ticks at step 5)
5. Work out how much faster a higher clock runs, $gh/c^2$ or $\Delta V/c^2$ (ticks at step 6)
6. Combine height and speed to find whether an orbiting clock gains or loses (ticks at step 8)

## Misconceptions this lesson fixes

- **You can always tell gravity from acceleration** → in a closed cabin no experiment can tell them apart (steps 2–3).
- **Astronauts float because there is no gravity in orbit** → they are falling freely with their station; gravity there is still 8.7 N/kg (step 3).
- **Light always travels in straight lines, so gravity can't affect it** → starlight passing the Sun bends by 1.75″, measured in 1919 (step 4).
- **Time ticks at the same rate everywhere** → a clock on Everest gains 83 ns a day on one at sea level (step 6).
- **A clock higher up always runs fast** → a space station clock runs slow overall: its speed matters more than its height (step 7).

## Metrics (HUD)

| key   | label           | meaning                                                   |
| ----- | --------------- | --------------------------------------------------------- |
| where | Where           | where the clock, cabin or light is                        |
| feel  | You feel        | the pull you feel (what a bathroom scale would show)      |
| clock | Clock vs ground | how much a clock there gains (+) or loses (−) in each day |

Constants and checks (python3): $c = 3.00 \times 10^8$ m/s, $g = 9.8\ \text{m/s}^2$, one day $= 86\,400$ s. Earth as in `gravitational-field-and-potential`: $R = 6400$ km, $GM/R = gR = 62.72$ MJ/kg, so the potential at radius $r$ is $V = -62.72 \times R/r$ MJ/kg and an orbit's speed has $v^2 = GM/r = 62.72 \times 10^6 \times R/r$ m²/s². A clock higher by $\Delta V$ gains the fraction $\Delta V/c^2 = 62.72 \times 10^6 (1 - R/r)/c^2$; an orbiting clock loses $v^2/2c^2$. Per day, orbit height → gravity gain, speed loss, net (μs): 400 km → +3.54, −28.33, −24.79 (speed 7.68 km/s; with the course's 7.67 km/s, −28.24); 2000 → +14.34, −22.94, −8.60; 3200 → +20.07, −20.07, 0.00 ($r = 1.5R$, where $1 - R/r = R/2r$); 5000 → +26.41, −16.90, +9.51; 10 000 → +36.71, −11.75, +24.97; 20 200 (GPS) → +45.72, −7.24, +38.48; 35 900 (geostationary) → +51.10, −4.55, +46.55. The advanced hook uses +45.7, −7.2, +38.5 μs and 3.87 km/s for GPS ($3870^2/(2c^2) \times 86\,400 = 7.19$ μs). Map error $38.5 \times 10^{-6} \times 3.00 \times 10^8 = 11\,550$ m ≈ 11.5 km a day. Height $h$ near the ground, $gh/c^2$: Everest 8849 m → $9.64 \times 10^{-13}$, × 86 400 = 83.3 ns a day (30.4 μs a year; 2.1 ms in 70 years); 100 m → $1.09 \times 10^{-14}$, 0.94 ns a day; Leh 3500 m → $3.81 \times 10^{-13}$, × 365.25 × 86 400 = 12.0 μs a year; 33 cm → $3.6 \times 10^{-17}$. Light crossing a 3 m cabin: $t = 1.0 \times 10^{-8}$ s, drop $\tfrac12 \times 9.8 \times (10^{-8})^2 = 4.9 \times 10^{-16}$ m. Starlight grazing the Sun: $4GM_\odot/(c^2 R_\odot) = 4 \times 6.67 \times 10^{-11} \times 1.99 \times 10^{30}/(9 \times 10^{16} \times 6.96 \times 10^8) = 8.48 \times 10^{-6}$ rad $= 1.75''$; a 2 cm coin looks that wide from $0.02/8.48 \times 10^{-6} = 2360$ m ≈ 2.4 km. Two walkers 1000 km apart on the equator, both going due north: $1000 \cos 60° = 500$ km apart at 60° N.

## Storyboard

### Step 1 · Clocks in orbit · problem

**Title:** Why do GPS clocks run fast?

**Scene:** Left: Earth (`circle`, centre (170, 345), r 80, `blue`, filled) labelled "Earth", a ground clock (`circle` r 18 with two hand `segment`s) on its top at (170, 245) labelled "ground clock". High above, a GPS satellite (`rect` body and two `rect` panels) at (170, 80) with a satellite clock beside it at (240, 80). A dashed `segment` between them with "20 200 km" beside it. Right: `text` "Moving at 3.87 km/s, it should lose 7.2 μs a day." / "Measured: it gains 38.5 μs a day." and a big "why?" (tone `unknown`).

**Body:**

GPS satellites fly 20 200 km up at 3.87 km/s. In the light-clock lesson you saw that <b>moving clocks run slow</b>. At that speed they should lose 7.2 μs (millionths of a second) a day.

Yet compared with clocks on the ground, the satellite clocks <b>gain</b> 38.5 μs a day. Engineers set them to tick slow before launch, or your map would drift 11.5 km a day. <b>What speeds them up?</b>

**Callout (concept):** Light goes 300 m in one microsecond, so every microsecond of clock error puts your map 300 m out.

**Changes:** `+ Earth and a ground clock` · `+ a GPS satellite and its clock`

**Metrics:** where = GPS orbit · feel = ? · clock = +38.5 μs

### Step 2 · Lift or rocket? · predict

**Title:** Where is the cabin?

**Scene:** The Earth and satellite go. Left: a closed cabin (`rect`, x 90–330, y 100–330, no windows) with you inside (head `counter`, body, arm and leg `segment`s) standing on the floor, and an apple (`counter`, style apple) just let go from your hand at (250, 205). Under the cabin a grey band with "?" in it (what is outside is hidden). Right: three `card`s (x 470–770): "on the ground on Earth", "in a rocket in deep space", "you can't tell". After the reveal: a strobe trail of the apple falling to the floor, and the cards flip ("you can't tell" in tone `result`, the others `muted`).

**Body:**

You wake up in a closed cabin with no windows. You let go of an apple. It falls to the floor, speeding up by 9.8 m/s every second, and the floor pushes up on your feet as usual.

Is the cabin standing on the Earth, or is it a rocket far out in space, speeding up by 9.8 m/s every second?

After the reveal:

<b>You can't tell.</b> In the rocket, the apple keeps the speed it had when you let go, and the floor speeds up to meet it. To you it looks exactly like falling.

Einstein called this his happiest thought: <b>gravity and speeding up feel exactly the same</b>. It is called the <b>equivalence principle</b>.

**Callout (warn):** Dropping a heavy and a light ball together doesn't help. On Earth they fall together, and in the rocket the floor reaches both at the same moment.

**Changes:** `+ a closed cabin, you and an apple` · `+ three possible places` · `~ (after you answer) the apple's fall`

**Metrics:** where = ? · feel = 9.8 m/s² down · clock = ? (after the answer: where = can't tell)

**Interaction:** `predict`: "The cabin is…" Choices: (a) "on the Earth: only gravity can make things fall" (b) "in the rocket" (c) "you can't tell" ✔ (d) "on the Earth, because heavy things would fall faster in the rocket". Hint for (a): "In the rocket, the apple floats where you let it go, and the floor rushes up to it. What would you see?" Hint for (b): "Nothing in the cabin is different from standing on the Earth. Is there any way to decide?" Hint for (d): "In the rocket the floor meets every object at the same moment, whatever its mass, just as on Earth everything falls together."

### Step 3 · Three cabins · explore

**Title:** Feeling gravity, and not feeling it

**Scene:** The cards go. The cabin stays; what is outside it changes with a `toggle`:

- **On the Earth:** ground (`rect`, tone `given`) under the cabin labelled "Earth"; the apple's trail falls to the floor. Caption: "The floor pushes you up. You feel 9.8 m/s²."
- **Rocket, speeding up:** a flame (`polygon`, tone `accent`) under the cabin and an arrow "speeding up 9.8 m/s²", stars (small `counter`s) around. The same trail. Caption: "Exactly the same inside."
- **Falling freely:** the cabin in empty air with an arrow "falling at 9.8 m/s²" and the ground far below. You float a little above the floor; the apple stays beside your hand (trail all at one point). Caption: "You and the apple fall together. You float."

Right: `panel` "Inside the cabin" with "apple: falls / falls / floats" and "scale reads: your weight / your weight / zero".

**Body:**

Switch between three cabins. On the Earth and in the rocket, everything inside behaves the same. Now cut the cable and let the cabin <b>fall freely</b>.

You, the apple and the cabin all speed up downwards together, so nothing falls towards the floor. <b>Falling freely cancels the feel of gravity.</b> That is why astronauts float in the space station: it and they are falling round the Earth together.

**Callout (insight):** Gravity at the space station's height is still 8.7 N/kg, 89% of the pull on the ground. Astronauts float because they fall, not because gravity has gone.

**Changes:** `− cards` · `+ switch between three cabins` · `~ what is outside the cabin`

**Metrics:** where = on the Earth · feel = 9.8 m/s² down · clock = ? (rocket: where = rocket, feel = 9.8 m/s² down; falling: where = falling freely, feel = nothing: you float)

**Interaction:** `toggle`: "On the Earth", "Rocket", "Falling". The outside, your position, the apple's trail, the caption and the panel update.

### Step 4 · Light bends · insight

**Title:** Gravity bends light

**Scene:** Left: the cabin as a rocket speeding up (flame below), a beam of light (`polygon`, open, tone `given`) entering through a tiny hole in the left wall and curving down to hit the right wall lower, with a dashed straight `segment` showing where it would hit if the cabin did not speed up. Under it: "drawn much bigger: the real drop is $4.9 \times 10^{-16}$ m". Right: the Sun (`circle`, filled, tone `given`, centre (600, 260), r 34), a real star (`counter`) at (745, 190), the starlight bending as it grazes the Sun and reaching Earth (`counter`, blue) at (440, 300), and a dashed `segment` from Earth to where the star seems to be, (745, 144). Labels "real star", "seen here", "Sun", "Earth".

**Body:**

Shine a torch across the speeding-up rocket. While the light crosses, the floor rushes up, so inside the cabin the beam <b>curves down</b>. By the equivalence principle, gravity must do the same: <b>gravity bends light</b>.

On Earth the bend is far too small to see. But starlight passing the Sun bends by 1.75 arcseconds, the width of a 2 cm coin seen from 2.4 km. Astronomers measured it during the total eclipse of 1919, and Einstein became famous overnight.

**Callout (insight):** The speeding-up cabin alone explains half of the 1.75″. Einstein's full theory doubles it, because space near the Sun is curved too. The measurement agreed with the full theory.

**Changes:** `− the switch` · `+ a light beam curving in the rocket` · `+ starlight bending round the Sun`

**Metrics:** where = past the Sun · feel = — · clock = ?

### Step 5 · Curved spacetime · insight

**Title:** Straight lines on a curved surface

**Scene:** The cabin and Sun go. Left: a globe (`circle`, centre (210, 245), r 160, `blue`, light fill) with the equator (`segment`) and two meridian lines (`polygon`, open) 20° either side of the middle, meeting at the North Pole. Two walkers (`counter`s, tone `accent`) on the equator, 1000 km apart, and their paths (tone `accent`) running due north to 60° N, where they are 500 km apart. Right: a `panel` "Two walkers" (x 420–775): "Both walk due north, never turning", "on the equator: 1000 km apart", "at 60° N: 500 km apart", "No force pulls them: the surface is curved". Under it, `text` "Mass curves spacetime." / "Free things take the straightest path." (tone `result`).

**Body:**

Two friends start 1000 km apart on the equator and walk due north. Neither ever turns. Yet by 60° N they are only 500 km apart, as if a force pulled them together. No force does: the Earth's <b>surface is curved</b>.

Einstein said gravity works like this. Mass <b>curves spacetime</b>, space and time together. A falling apple or an orbiting Moon feels no force at all: each follows the straightest path it can through curved spacetime.

**Callout (warn):** A ball rolling into a dip in a rubber sheet is a popular picture, but it uses gravity to explain gravity. For an apple near the Earth, almost all the curving is in time: clocks lower down run slower.

**Changes:** `− cabin and Sun` · `+ a globe with two walkers` · `+ the straight-path panel`

**Metrics:** where = curved spacetime · feel = nothing in free fall · clock = ?

### Step 6 · Higher clocks run fast · derive

**Title:** Gravity slows time

**Scene:** The globe goes. Left: a tall rocket cabin (`rect`, x 90–210, y 60–380) with a flame under it and an arrow "speeding up at g". A clock at the floor (`circle` with hands) labelled "floor clock" and a clock at the ceiling labelled "ceiling clock". Flashes (short `segment`s, tone `given`) climb from the floor clock, spaced wider near the ceiling. A dimension line "$h$" beside the cabin. Right: a `panel` "Why the floor clock runs slow" (x 300–775): "a flash takes $t = h/c$ to climb $h$", "meanwhile the ceiling speeds up by $v = gt = gh/c$", "so flashes arrive spread out by $v/c = gh/c^2$", "units: $\text{m/s}^2 \times \text{m} \div (\text{m/s})^2$: none", "Everest, 8849 m: $9.8 \times 8849 \div (3.00 \times 10^8)^2$", "$= 9.6 \times 10^{-13}$; $\times 86\,400$ s $= 83$ ns a day" (highlighted).

**Body:**

The floor clock sends a flash up at every tick. Each flash takes a time $h/c$ to climb the cabin. Meanwhile the ceiling speeds up and moves away, so each flash has a little farther to chase it. The flashes arrive <b>spread out</b> by the fraction $gh/c^2$: the floor clock looks slow.

By the equivalence principle, the same must happen in a tall building on Earth. <b>A higher clock runs fast</b> by $gh/c^2$. A clock on Everest gains 83 ns (billionths of a second) a day on one at sea level.

**Callout (concept):** $gh$ is the change in gravitational potential, $\Delta V$, for a small height. For a big climb, like an orbit, use $\Delta V/c^2$ with $V = -GM/r$.

**Changes:** `− globe` · `+ a tall rocket with clocks at the floor and ceiling` · `+ working: gh/c², Everest`

**Metrics:** where = top of Everest · feel = 9.8 m/s² · clock = +83 ns

### Step 7 · The space station · predict

**Title:** Does a space station clock run fast or slow?

**Scene:** The rocket goes. Left: Earth (`circle`, centre (190, 240), r 110, filled) labelled "Earth", the station's orbit (dashed `circle`, r 117, 400 km up) and the station (`rect` body, two `rect` panels) at its top. Right: two labelled arrows: "higher up: ticks faster" (tone `result`, pointing up) and "moving at 7.7 km/s: ticks slower" (tone `error`, pointing down), each with "? μs a day", and a big "which wins?" (tone `unknown`). After the reveal: "+3.5 μs a day", "−28.3 μs a day" and "net: −24.8 μs a day" (tone `result`).

**Body:**

The space station orbits 400 km up at 7.7 km/s. Being higher speeds its clocks up. Moving fast slows them down. Overall, does a station clock run fast or slow compared with yours?

After the reveal:

<b>Slow</b>, by about 25 μs a day. 400 km is a small climb, worth only $+3.5$ μs a day. But 7.7 km/s is fast, and costs $-28.3$ μs a day. For GPS, 20 200 km up and slower, it is the other way round: $+45.7 - 7.2 = +38.5$ μs.

**Changes:** `− rocket` · `+ the space station in orbit` · `+ the two effects` · `~ (after you answer) their sizes`

**Metrics:** where = space station, 400 km · feel = nothing: falling · clock = ? (after the answer: clock = −24.8 μs)

**Interaction:** `predict`: "Compared with a clock on the ground, a station clock…" Choices: (a) "runs fast: it is higher up, where gravity is weaker" (b) "runs slow: its speed matters more than its height" ✔ (c) "keeps exactly the same time: the two effects cancel" (d) "runs slow, because there is no gravity up there". Hint for (a): "Height does speed it up, but 400 km is a small climb. The station also moves at 7.7 km/s." Hint for (c): "They would cancel only by luck. Compare a small climb with a very high speed." Hint for (d): "Gravity at 400 km is still 8.7 N/kg. Being higher always speeds a clock up; it is the speed that slows it."

### Step 8 · Height against speed · explore

**Title:** Which orbits gain, which lose?

**Scene:** The arrows go. Left: Earth (`circle`, centre (200, 230), r 24, filled) with a dashed orbit `circle` drawn to scale for the chosen height and the satellite (`rect`) at its top; under it "orbit h km up". Right (x 440–760): three bars from a baseline at y 240, 3 units per μs: "gravity" (up, tone `result`), "speed" (down, tone `error`) and "net" (tone `blue`), each with its value; title "Clock gain per day (μs)".

**Body:**

Drag the slider to raise the orbit. Higher up, the gravity gain grows. The orbit's speed falls, so the speed loss shrinks.

Below 3200 km the speed wins and orbiting clocks run slow. Above it, height wins and they run fast. At <b>3200 km</b> the two cancel exactly. GPS, at 20 200 km, gains $+38.5$ μs a day.

**Callout (tip):** The gravity gain uses the potential: $\Delta V = 62.7\ \text{MJ/kg} \times (1 - R/r)$, from the gravitational potential lesson. Divide by $c^2$ and multiply by 86 400 s.

**Changes:** `− the station` · `+ an orbit of any height` · `+ gain, loss and net bars` · `+ height slider`

**Metrics:** where = orbit 20 200 km · feel = nothing: falling · clock = +38.5 μs (live: 400 km → −24.8 μs; 2000 → −8.6; 3200 → 0.0; 5000 → +9.5; 10 000 → +25.0; 35 900 → +46.6)

**Interaction:** `slider`: orbit height in km, stops at 400, 2000, 3200, 5000, 10 000, 20 200, 35 900 (starts at 20 200). The orbit, the bars, their values and the metrics update.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: the globe with the two walkers from step 5, smaller (centre (190, 240), r 130). Right: a `panel` "Rules" (x 380–775).

**Body:**

- In a closed cabin, gravity and speeding up feel exactly the same: the <b>equivalence principle</b>.
- Falling freely cancels the feel of gravity, so astronauts float.
- Gravity <b>bends light</b>: starlight grazing the Sun bends by 1.75″.
- Mass <b>curves spacetime</b>; free things follow the straightest paths through it.
- Higher clocks run fast by $\Delta V/c^2$ ($gh/c^2$ near the ground). For orbits, add the slowing from speed.

**Callout (next):** Next: stars, the huge balls of gas whose gravity squeezes their cores hot enough to fuse hydrogen.

**Changes:** `− the orbit and bars` · `+ the globe` · `+ recap card`

**Metrics:** where = anywhere · feel = nothing in free fall · clock = fast higher up

## Recap

- Equivalence principle: no experiment in a closed cabin can tell gravity from speeding up.
- Free fall cancels the feel of gravity; astronauts are falling, not free of gravity.
- Gravity bends light: 1.75″ for starlight grazing the Sun (1919 eclipse).
- Gravity is curved spacetime: free objects follow the straightest possible paths.
- Gravitational time dilation: a clock higher by $\Delta V$ runs fast by $\Delta V/c^2$, or $gh/c^2$ near the ground.

## Practice

1. A rocket far from any planet speeds up at 9.8 m/s². You let go of a ball inside. What do you see? — **Answer:** it falls to the floor at 9.8 m/s², exactly as on Earth — _Why:_ the ball keeps its speed while the floor speeds up towards it; by the equivalence principle you can't tell this from gravity.
2. A clock sits on top of a 100 m tower. How much does it gain on a clock at the bottom each day? — **Answer:** about 0.94 ns — _Why:_ $gh/c^2 = 9.8 \times 100 / (3.00 \times 10^8)^2 = 1.09 \times 10^{-14}$; $\times 86\,400$ s $= 9.4 \times 10^{-10}$ s.
3. Why do astronauts float in the space station, where gravity is 8.7 N/kg? — **Answer:** they and the station are falling freely round the Earth together — _Why:_ falling freely cancels the feel of gravity, so nothing presses them to the floor.
4. If GPS clocks were not corrected, they would gain 38.5 μs a day. How far would your position drift in 2 days? — **Answer:** about 23 km — _Why:_ $2 \times 38.5 \times 10^{-6}\ \text{s} \times 3.00 \times 10^8\ \text{m/s} = 23\,100$ m.
5. One clock stays in Mumbai at sea level; an identical one is taken to Leh, 3500 m up, for a year. Ignoring speed, how far ahead is the Leh clock? — **Answer:** about 12 μs — _Why:_ $gh/c^2 = 9.8 \times 3500 / (3.00 \times 10^8)^2 = 3.81 \times 10^{-13}$; a year is $365.25 \times 86\,400 = 3.16 \times 10^7$ s, so $3.81 \times 10^{-13} \times 3.16 \times 10^7 = 1.2 \times 10^{-5}$ s.

## Visuals needed

- `clock` (new, for kit `physics-2d`): a small clock face. Until it exists: `circle` plus two hand `segment`s.
- `body` (planet and satellite): `circle` Earth; satellite from a `rect` body and two `rect` panels.
- Cabin: `rect` with a person (`counter` head, `segment` body and limbs), an apple `counter` (style apple) and a strobe trail of `counter`s; outside: ground `rect`, flame `polygon`, star `counter`s.
- `ray` (light beam and starlight): open `polygon` curves with a dashed straight `segment` for comparison.
- Globe: `circle`, equator `segment`, meridians and walker paths as open `polygon`s.
- `card`: the three possible places, flipping after the prediction.
- Bars for gain, loss and net: `rect`s from a baseline with value `text`s.
- `panel`: inside the cabin, two walkers, the clock derivation, recap rules.

## Next up

`stars`: gravity squeezes a ball of gas until its core is hot enough for fusion; next you read a star's power, temperature and size from its light alone.
