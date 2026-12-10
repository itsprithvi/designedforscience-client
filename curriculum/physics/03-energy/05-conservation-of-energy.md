---
id: conservation-of-energy
module: 03-energy
title: Energy is never made or destroyed
summary: A roller coaster has no engine on the way down, yet it hits 71 km/h. Trade height for speed with energy bars, and find a speed that doesn't care how heavy you are.
level: beginner
minutes: 10
requires: [kinetic-energy, potential-energy]
curricula: [CBSE 9, ICSE 10, TN 9, IGCSE, CBSE 11]
---

# Energy is never made or destroyed

## Why this matters

A roller coaster is towed up its first hill, then let go. From then on there is no engine, yet it races through loops and over hills. Where does all that speed come from, and how fast does it go? One rule answers it: energy is never made and never destroyed. With it you can work out speeds and heights that would take pages of force calculations.

## Goals

1. Follow energy trading between the gravitational and kinetic stores, with the total fixed (ticks at step 2)
2. Use $mgh = \tfrac12 mv^2$ to get $v = \sqrt{2gh}$, and explain why the mass cancels (ticks at step 4)
3. See that 4 times the height gives only 2 times the speed (ticks at step 5)
4. Explain where energy goes when friction acts (ticks at step 6)
5. Use energy to find a height from a speed (ticks at step 7)

## Misconceptions this lesson fixes

- **A heavier car goes faster down the same hill** → the full car has more gravitational energy, but needs exactly that much more to reach the same speed; both reach 19.8 m/s (steps 3–4).
- **Friction destroys energy** → on a real track 17,000 J is in thermal stores at the bottom; the total is still 98,000 J (step 6).
- **Double the height, double the speed** → speed grows with the square root of height: 5 m gives 9.9 m/s, 20 m gives 19.8 m/s (step 5).
- **At the top of a swing (or a throw) the energy is gone** → it is all in the gravitational store, ready to come back (steps 2 and 7).

## Metrics (HUD)

| key   | label         | meaning                                            |
| ----- | ------------- | -------------------------------------------------- |
| grav  | Gravitational | energy in the gravitational store, $mgh$, in J     |
| kin   | Kinetic       | energy in the kinetic store, $\tfrac12 mv^2$, in J |
| therm | Thermal       | energy moved to thermal stores, in J               |
| speed | Speed         | how fast it is moving, in m/s                      |

Checked numbers (python3), $g = 9.8$ m/s². Swing: child 20 kg, chains 2.5 m, pulled back 1.5 m sideways, so she rises $2.5 - \sqrt{2.5^2 - 1.5^2} = 0.5$ m; $E_p = 20 \times 9.8 \times 0.5 = 98$ J; speed at the bottom $\sqrt{2 \times 9.8 \times 0.5} = 3.13$ m/s. At 0.9 m sideways: height 0.168 m, gravitational 33 J, kinetic 65 J, speed 2.55 m/s. Coaster: drop 20 m; empty car 500 kg: $500 \times 9.8 \times 20 = 98{,}000$ J; full car 800 kg: 156,800 J; both $v = \sqrt{2 \times 9.8 \times 20} = \sqrt{392} = 19.8$ m/s = 71.3 km/h. Heights: 5 m → 9.9 m/s (35.6 km/h), 20 m → 19.8 m/s, 45 m → 29.7 m/s (106.9 km/h); 10 m → 14.0, 40 m → 28.0. Real track: 18 m/s at the bottom, $\tfrac12 \times 500 \times 18^2 = 81{,}000$ J kinetic, $98{,}000 - 81{,}000 = 17{,}000$ J thermal. Ball thrown up at 14 m/s: $h = v^2 \div 2g = 196 \div 19.6 = 10$ m; wrong answers 0.71 ($14 \div 19.6$), 20 ($196 \div 9.8$), 1.43 ($14 \div 9.8$). Scene scales: swing 120 units per metre; coaster 7 units per metre (20 m = 140 units, 45 m = 315); bars 290 units = the full total.

## Storyboard

### Step 1 · No engine · problem

**Title:** How fast at the bottom?

**Scene:** On the left a roller-coaster hill (`polygon`, tone `teal`): a short flat top 20 m up (140 units above the ground line at y 390), a smooth curved drop, and a long flat run along the bottom. A coaster car (`rect` body + two `circle` wheels, tone `accent`) sits on the flat top. A dimension line beside the drop, labelled "20 m". At the bottom of the track: `text` "speed here: ? m/s" (tone `unknown`). On the right: `text` "No engine." / "How fast at the bottom?".

**Body:**

A roller-coaster car is towed to the top of a hill 20 m high and let go. From here on there is no engine: nothing pushes it along the track.

At the bottom it is going very fast. How fast? And would a car full of people go faster than an empty one?

**Changes:** `+ coaster hill, 20 m high` · `+ car at the top` · `+ the question`

**Metrics:** grav = ? · kin = ? · therm = ? · speed = ?

### Step 2 · On a swing · explore

**Title:** Height for speed, speed for height

**Scene:** The coaster goes. On the left a swing: a top bar (`segment`, y 60), a chain (`segment`, 300 units = 2.5 m) from a pivot at (230, 60) to a child (`counter`, style `person`), a faint dashed `arc` showing her path, and dashed level lines at her lowest point ("0 m") and at 0.5 m above it ("0.5 m"). On the right two energy bars (outline `rect` 290 wide, x 480–770, filled part inside; 290 units = 98 J): "Gravitational $mgh$" (tone `blue`) and "Kinetic $\tfrac12 mv^2$" (tone `accent`), each with its value at the right end, then `text` "Total: 98 J". Above the bars a live readout: "height 0.5 m · speed 0 m/s". The slider moves her along her swing.

**Body:**

A 20 kg child is pulled back on a swing, 0.5 m above her lowest point, and let go. Drag the slider to move her through the swing. Ignore the air and the squeak of the chains for now.

At the ends she stops for a moment: all 98 J is gravitational, $mgh$. At the bottom she is fastest: all 98 J is kinetic, $\tfrac12 mv^2$. In between, the two bars always add up to <b>98 J</b>.

**Callout (concept):** Kinetic energy is $\tfrac12 mv^2$: half the mass times the speed squared. Gravitational energy is $mgh$. Here the two are traded back and forth, and their total never changes.

**Changes:** `− coaster` · `+ swing with a child` · `+ gravitational and kinetic bars` · `+ position slider`

**Metrics:** grav = 98 J · kin = 0 J · therm = 0 J · speed = 0 m/s (live: at the bottom 0 J / 98 J, 3.13 m/s; 0.9 m from the middle 33 J / 65 J, 2.55 m/s)

**Interaction:** `slider`: "Where she is (m from the middle)", −1.5 to 1.5 in steps of 0.1, starts at −1.5. The child, the chain, the readout, the bars and the metrics update live.

### Step 3 · Heavy or light? · predict

**Title:** Does a full car go faster?

**Scene:** The swing and bars go. Two coaster hills side by side, smaller (each 20 m = 140 units high, ground y 390): on the left an empty car, "empty: 500 kg"; on the right a car with riders (three small `counter`s, style `person`), "full: 800 kg". Under each track: `text` "? m/s" (tone `unknown`). After the answer both cars are at the bottom of their tracks and both labels read "19.8 m/s" (tone `result`).

**Body:**

Two cars roll down the same 20 m drop: an empty one of 500 kg and a full one of 800 kg. Ignore friction and air. Which is faster at the bottom?

After the reveal:

<b>Both reach 19.8 m/s.</b> The full car has more gravitational energy at the top (156,800 J against 98,000 J), but it needs more kinetic energy to reach any speed. The two effects cancel exactly. The next step shows why.

**Changes:** `− swing and bars` · `+ two cars, empty and full` · `~ (after you answer) both cars at the bottom, same speed`

**Metrics:** grav = 98,000 J · kin = 0 J · therm = 0 J · speed = ? (the empty car; after the answer: grav = 0 J, kin = 98,000 J, speed = 19.8 m/s)

**Interaction:** `predict`: "Which car is faster at the bottom?" Choices: (a) "the full car: heavier things go faster downhill" (b) "the empty car: it's lighter, so easier to speed up" (c) "both the same" ✔. Hint for (a): "The full car has more energy at the top, but a heavier car needs more energy to go at the same speed." Hint for (b): "It is easier to speed up, but it also has less energy to spend. Which effect wins?"

### Step 4 · Why mass cancels · derive

**Title:** $mgh = \tfrac12 mv^2$, so $v = \sqrt{2gh}$

**Scene:** One coaster hill on the left again (the left one from step 3, now full width), the empty car at the bottom with a speed arrow (tone `accent`) and "19.8 m/s". On the right a `panel` (x 480, width 290): "Top: all gravitational, $mgh$", "Bottom: all kinetic, $\tfrac12 mv^2$", "$\tfrac12 mv^2 = mgh$", "Divide both sides by $m$: $\tfrac12 v^2 = gh$", "$v = \sqrt{2gh}$", "$\sqrt{2 \times 9.8 \times 20} = 19.8$ m/s".

**Body:**

At the top, the car's energy is all gravitational: $mgh$. At the bottom it is all kinetic: $\tfrac12 mv^2$. No energy is made or lost, so the two are equal: $\tfrac12 mv^2 = mgh$.

The mass $m$ is on both sides, so divide it away: $\tfrac12 v^2 = gh$, which gives <b>$v = \sqrt{2gh}$</b>. There is no $m$ left, so <b>every mass gets the same speed</b>.

For a 20 m drop: $v = \sqrt{2 \times 9.8\ \text{m/s}^2 \times 20\ \text{m}} = \sqrt{392\ \text{m}^2/\text{s}^2} = 19.8\ \text{m/s}$, about 71 km/h.

**Callout (insight):** This is the free-fall result from motion, $v^2 = u^2 + 2as$ with $u = 0$ and $a = g$, found again without any forces or times. It also explains why heavy and light things fall together.

**Changes:** `− second track` · `+ car at the bottom with its speed` · `+ the derivation`

**Metrics:** grav = 0 J · kin = 98,000 J · therm = 0 J · speed = 19.8 m/s

### Step 5 · Taller hills · explore

**Title:** 4 times the height, 2 times the speed

**Scene:** The panel goes. The hill's height follows the slider (7 units per metre: 5 m = 35 units up to 45 m = 315 units), with the car on its top and the "20 m" label following the height. At the bottom: `text` "speed at the bottom: 19.8 m/s (71 km/h)" (tone `accent`). On the right a `table`: "Drop | Speed at the bottom", rows "5 m | 9.9 m/s", "20 m | 19.8 m/s", "45 m | 29.7 m/s"; the row for the chosen height is highlighted.

**Body:**

Drag the slider to build a taller or shorter first hill, and read the speed at the bottom from $v = \sqrt{2gh}$.

Going from 5 m to 20 m makes the hill <b>4 times</b> as tall, but the speed only <b>doubles</b>, from 9.9 m/s to 19.8 m/s. For 3 times the speed, 29.7 m/s, you need 9 times the height, 45 m. That is the square root at work.

**Callout (tip):** Kinetic energy grows with speed squared, so each extra bit of speed costs more height than the last.

**Changes:** `− derivation panel` · `+ hill-height slider` · `+ table of drops and speeds`

**Metrics:** grav = 98,000 J · kin = 0 J · therm = 0 J · speed = 19.8 m/s (the speed it will reach at the bottom; live: 5 m → 24,500 J, 9.9 m/s; 45 m → 220,500 J, 29.7 m/s)

**Interaction:** `slider`: "Height of the drop (m)", 5 to 45 in steps of 5, starts at 20. The hill, the car, the height label, the speed line, the highlighted row and the metrics update live.

### Step 6 · A real track · explore

**Title:** Friction doesn't destroy energy

**Scene:** The table goes. The hill back at 20 m; on the right three bars, now "Gravitational", "Kinetic" and "Thermal" (tone `muted`), on a 98,000 J scale, with "Total: 98,000 J". A `toggle` picks the case, and the car is drawn where it is:

- **No friction:** car at the bottom, "19.8 m/s". Bars 0 J / 98,000 J / 0 J.
- **Real track:** car at the bottom, "18 m/s". Bars 0 J / 81,000 J / 17,000 J.
- **Brakes at the end:** car stopped at the right end of the flat run, "0 m/s". Bars 0 J / 0 J / 98,000 J.

**Body:**

On a real track, the wheels rub and the air pushes back. The car reaches the bottom at 18 m/s, not 19.8 m/s, so its kinetic store has 81,000 J instead of 98,000 J.

The missing 17,000 J is not destroyed. It is in the <b>thermal stores</b> of the wheels, the rails and the air, and a little was carried away as sound. At the end, the brakes move all the rest into thermal stores too. Switch through the cases: the total is always 98,000 J.

**Callout (warn):** Friction never destroys energy. It moves energy into thermal stores, where it is spread out and hard to use again. "Energy is lost" really means "energy went somewhere we didn't want it".

**Changes:** `− table` · `+ thermal bar` · `+ three cases to switch between`

**Metrics:** grav = 0 J · kin = 98,000 J · therm = 0 J · speed = 19.8 m/s (live: real track 81,000 J / 17,000 J, 18 m/s; brakes 0 J / 98,000 J, 0 m/s)

**Interaction:** `toggle`: "No friction" (starts here), "Real track", "Brakes at the end". The car, its speed label, the bars and the metrics update.

### Step 7 · Throw it up · technique

**Title:** Your turn: how high does it go?

**Scene:** The coaster and bars go. On the left a player (`counter`, style `person`) on a ground line, a cricket ball (`circle`, filled, tone `error`) at her hand with an up arrow "14 m/s", a dashed vertical path up to a faint ball (alpha 0.35) at the top, and "h = ? m" beside the top (tone `unknown`). On the right a `panel`: "At the hand: all kinetic, $\tfrac12 mv^2$", "At the top (speed 0): all $mgh$", "$\tfrac12 mv^2 = mgh$, so $h = v^2 \div 2g$". The faint ball is drawn 10 m up (25 units per metre), with a dimension line beside the path. After the answer the label reads "h = 10 m" (tone `result`) and a fourth panel line appears: "$h = 14^2 \div (2 \times 9.8) = 10$ m".

**Body:**

You throw a cricket ball straight up at 14 m/s. Ignoring the air, how high above your hand does it rise?

Run the coaster backwards: kinetic energy at the start turns into gravitational energy at the top, where the ball stops for a moment. Use the panel and type the height.

After the reveal:

<b>10 m.</b> $h = \dfrac{v^2}{2g} = \dfrac{(14\ \text{m/s})^2}{2 \times 9.8\ \text{m/s}^2} = \dfrac{196}{19.6}\ \text{m} = 10\ \text{m}$. The mass of the ball never came into it.

**Callout (tip):** At the top the ball isn't out of energy. All of it is in the gravitational store, and it comes back as speed on the way down: the ball returns to your hand at 14 m/s.

**Changes:** `− coaster and bars` · `+ ball thrown up at 14 m/s` · `+ energy method in a panel` · `~ (after you answer) the top fills in at 10 m`

**Metrics:** grav = ? · kin = ? · therm = 0 J · speed = 14 m/s (speed at the hand; after the answer, at the top: speed = 0 m/s)

**Interaction:** `input`: "Height above your hand: … m". Answer 10, tolerance 0.1. Hint for 0.71: "You used the speed, not the speed squared. Square 14 first." Hint for 20: "You forgot the 2 in $2g$: divide by $2 \times 9.8 = 19.6$." Hint for 1.43: "Square the speed first, and divide by $2 \times 9.8$." Any other answer: "Set $\tfrac12 mv^2 = mgh$, so $h = v^2 \div 2g = 14^2 \div 19.6$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The ball goes. The coaster hill at 20 m with the car on the top, as in step 1, beside a `panel` of rules.

**Body:**

- Energy is <b>never made or destroyed</b>; it only moves between stores. This is the <b>conservation of energy</b>.
- Falling or swinging trades gravitational energy $mgh$ for kinetic energy $\tfrac12 mv^2$, and back.
- From a drop $h$ with no friction, <b>$v = \sqrt{2gh}$</b>, whatever the mass.
- 4 times the height gives 2 times the speed.
- Friction moves energy into <b>thermal stores</b>; the total stays the same.

**Callout (next):** Next: energy moves between stores, but how fast? That rate is power, measured in watts.

**Changes:** `− ball` · `+ coaster and car` · `+ recap card`

**Metrics:** grav = 98,000 J · kin = 0 J · therm = 0 J · speed = 0 m/s

## Recap

- Conservation of energy: the total energy never changes; it only moves between stores.
- No friction: $mgh$ at the top = $\tfrac12 mv^2$ at the bottom.
- $v = \sqrt{2gh}$: the speed after a drop doesn't depend on the mass.
- Going up: $h = v^2 \div 2g$.
- Friction moves energy to thermal stores; it is not destroyed.

## Practice

1. A 2 kg ball is dropped from 5 m. Ignoring air, how much kinetic energy does it have as it reaches the ground? — **Answer:** 98 J — _Why:_ all its gravitational energy, $mgh = 2 \times 9.8 \times 5 = 98$ J, has moved to the kinetic store.
2. How fast is that ball going as it reaches the ground? Would a 4 kg ball be faster? — **Answer:** 9.9 m/s; no, the same — _Why:_ $v = \sqrt{2gh} = \sqrt{2 \times 9.8 \times 5} = \sqrt{98} = 9.9$ m/s, with no mass in the formula.
3. A pendulum bob swings through its lowest point at 2 m/s. How high above that point does it rise? — **Answer:** about 0.20 m — _Why:_ $h = v^2 \div 2g = 4 \div 19.6 = 0.204$ m.
4. A 40 kg child slides down a playground slide 3 m high and reaches the bottom at 6 m/s. How much energy went into thermal stores? — **Answer:** 456 J — _Why:_ top: $40 \times 9.8 \times 3 = 1176$ J; bottom: $\tfrac12 \times 40 \times 6^2 = 720$ J; $1176 - 720 = 456$ J went into the slide, her clothes and the air.
5. A coaster car starts at rest on a hill 45 m high and rolls (no friction) over the top of a second hill 25 m high. How fast is it going on top of the second hill? — **Answer:** 19.8 m/s — _Why:_ it has dropped $45 - 25 = 20$ m, so $v = \sqrt{2 \times 9.8 \times 20} = 19.8$ m/s.

## Visuals needed

- `surface` (future kit `physics-2d`): a roller-coaster hill whose height can change (flat top, smooth drop, flat run). Until the kit exists: a `polygon` sampled along a smooth curve, same number of points at every height so it tweens.
- `body` (future kit): a coaster car (`rect` body, two `circle` wheels, optional `counter` riders); a child on a swing (`counter`, style `person`) on a chain `segment` that turns about the pivot; a cricket ball (`circle`).
- Energy bars: two or three horizontal bars on a shared scale with a total, as in `what-is-energy` (outline and filled `rect` + `text`).
- `arc`: the swing's path. Dimension line: `segment` with arrows at both ends.
- `table`: drop height against speed. `panel`: the derivation, the energy method, recap.

## Next up

`power`: you now know how much energy moves; next, how fast it moves, in joules per second (watts).
