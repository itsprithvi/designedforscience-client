---
id: kinetic-energy
module: 03-energy
title: 'Kinetic energy: why speed costs so much'
summary: Two identical cars brake hard, one going twice as fast as the other. Find out why it needs four times the road to stop, and where the formula for kinetic energy comes from.
level: beginner
minutes: 9
requires: [work, equations-of-motion]
curricula: [CBSE 9, ICSE 10, TN 9, IGCSE, CBSE 11]
---

# Kinetic energy: why speed costs so much

## Why this matters

Speed limits near schools are low for a reason. A car going twice as fast does not need twice the road to stop: it needs four times as much. The reason is the energy in its kinetic store, which grows with the <b>square</b> of the speed. Once you can work it out, you can see why a few extra km/h matter so much.

## Goals

1. Explain how the brakes' work measures kinetic energy (ticks at step 3)
2. Get $KE = \tfrac12 mv^2$ from work and $v^2 = u^2 + 2as$ (ticks at step 4)
3. Explain why doubling the speed makes the energy and the braking distance four times as big (ticks at step 6)
4. Calculate kinetic energy in joules (ticks at step 8)

## Misconceptions this lesson fixes

- **Twice as fast means twice the braking distance** → the car at 20 m/s needs 40 m, not 20 m (steps 2 and 6).
- **Kinetic energy grows in step with speed** → it grows with speed squared: 10, 20, 30 m/s give 50 000, 200 000, 450 000 J (steps 5 and 6).
- **Mass and speed count the same** → doubling the mass doubles the energy; doubling the speed makes it four times as big (step 6).
- **A small speed difference makes a small difference in a crash** → where the slower car has stopped, the faster one is still going at about 62 km/h (step 7).

## Metrics (HUD)

| key   | label            | meaning                                 |
| ----- | ---------------- | --------------------------------------- |
| v     | Speed            | the car's speed when the brakes go on   |
| ke    | Kinetic energy   | energy in the car's kinetic store, in J |
| brake | Braking distance | distance from brakes on to stopped, m   |

Model: each car 1000 kg, brakes push back with a steady 5000 N, level road, ignore air and the driver's thinking time. Checked with python3: braking distance $= KE \div 5000$. 10 m/s (36 km/h): $\tfrac12 \times 1000 \times 10^2 = 50\,000$ J, 10 m. 20 m/s (72 km/h): 200 000 J, 40 m. 30 m/s (108 km/h): 450 000 J, 90 m. Check with motion: $a = 5000 \div 1000 = 5\ \text{m/s}^2$, $10^2 = 2 \times 5 \times 10$ and $20^2 = 2 \times 5 \times 40$. At the 10 m mark the fast car has $200\,000 - 50\,000 = 150\,000$ J left: $v^2 = 2 \times 150\,000 \div 1000 = 300$, $v = 17.3$ m/s $= 62.4$ km/h. Cricket ball: $\tfrac12 \times 0.16 \times 30^2 = 72$ J (wrong: $\tfrac12 \times 0.16 \times 30 = 2.4$; $0.16 \times 900 = 144$; $0.16 \times 30 = 4.8$; $(0.16 \times 30)^2 \div 2 = 11.52$). Practice: $\tfrac12 \times 2 \times 3^2 = 9$ J; $\tfrac12 \times 50 \times 6^2 = 900$ J; $3^2 = 9$; $\tfrac12 \times 0.06 \times v^2 = 27 \Rightarrow v^2 = 900$, $v = 30$ m/s; $\tfrac12 \times 1200 \times 15^2 = 135\,000$ J, $\div 6000 = 22.5$ m, and at 30 m/s $540\,000 \div 6000 = 90$ m.

## Storyboard

### Step 1 · Two cars brake · problem

**Title:** Twice as fast: how much further to stop?

**Scene:** A road in two lanes (`rect` strips, tone `muted`) with a dashed "brakes on" line (`segment`) across both near the left. Each lane has a car (a body `rect`, a cabin `polygon` and two `circle` wheels) at the line. Top lane: "10 m/s (36 km/h)", with a dimension line from the line to a faint copy of the car where it stops, 10 m on, labelled "10 m". Bottom lane: "20 m/s (72 km/h)", dimension line labelled "? m" (tone `unknown`). Scale: 12 units per metre. Below: `text` "Same car, same brakes. Twice as fast: how far?".

**Body:**

Two identical cars brake as hard as they can on a dry road. The first is going at 10 m/s (36 km/h). Once its brakes go on, it stops in 10 m.

The second car is going twice as fast: 20 m/s (72 km/h). Its brakes are just as good. How far does it travel before it stops?

**Changes:** `+ two-lane road with a "brakes on" line` · `+ two cars, 10 m/s and 20 m/s` · `+ the question`

**Metrics:** v = 20 m/s · ke = ? · brake = ?

### Step 2 · How far? · predict

**Title:** Guess before you see it

**Scene:** As step 1; the question text becomes "Same car, same brakes". After the answer: a faint copy of the bottom car appears where it stops, 40 m from the line, its dimension line reads "40 m" (tone `result`), and a dashed mark at 20 m reads "not 20 m".

**Body:**

The slow car needs 10 m to stop. The fast car goes twice as fast, with the same brakes. How far does it go once its brakes are on?

After the reveal:

<b>40 m: four times as far.</b> Twice the speed needs four times the road. To see why, look at the energy the brakes have to take away.

**Changes:** `~ question → "Same car, same brakes"` · `~ (after you answer) + where the fast car stops: 40 m`

**Metrics:** v = 20 m/s · ke = ? · brake = ? (after the answer: brake = 40 m)

**Interaction:** `predict`: "The car at 20 m/s stops in…" Choices: (a) "20 m: twice as fast, twice as far" (b) "40 m" ✔ (c) "10 m: same brakes, same distance" (d) "30 m". Hint for (a): "That would be true if its energy only doubled. Does a car at twice the speed carry twice the energy, or more?" Hint for (c): "The brakes push back just as hard, but the faster car has more energy for them to take away, so they need more road." Hint for (d): "Close, but too short. Think about how much more energy the faster car carries."

### Step 3 · Brakes do work · insight

**Title:** The brakes' work measures the energy

**Scene:** As step 2 after the reveal, with a backward arrow (`segment`, tone `error`) on each car labelled "5000 N". The "not 20 m" mark goes. Below the road a `panel` "Work done by the brakes": "Slow car: $5000\ \text{N} \times 10\ \text{m} = 50\,000\ \text{J}$", "Fast car: $5000\ \text{N} \times 40\ \text{m} = 200\,000\ \text{J}$".

**Body:**

The brakes push back on each car with 5000 N, against the way it moves. Over the braking distance, that force does work: it takes energy out of the car's <b>kinetic store</b> and puts it into the thermal stores of the brakes, which get hot.

The car stops when its kinetic store is empty. So the brakes' work tells you how much kinetic energy the car had: 50 000 J at 10 m/s, and <b>200 000 J</b> at 20 m/s. Twice the speed, four times the energy.

**Callout (concept):** $1000\ \text{J}$ is one kilojoule, $1\ \text{kJ}$. So 50 000 J is 50 kJ.

**Changes:** `− "not 20 m"` · `+ 5000 N braking force on each car` · `+ the brakes' work`

**Metrics:** v = 20 m/s · ke = 200 000 J · brake = 40 m

### Step 4 · Deriving the formula · derive

**Title:** Kinetic energy = $\tfrac12 mv^2$

**Scene:** The road goes. On the left a single lane: a car (mass $m$) starting from rest at a start line, a forward arrow $F$ on it, and a dimension line $s$ to a faint copy of the car labelled "speed $v$". On the right a `panel` "Speeding up from rest": "$W = F \times s$", "$F = ma$", "$v^2 = 0 + 2as$, so $s = \dfrac{v^2}{2a}$", "$W = ma \times \dfrac{v^2}{2a}$", "$W = \tfrac12 mv^2$". Under the picture: `text` "$\text{kg} \times (\text{m/s})^2 = \text{N} \times \text{m} = \text{J}$".

**Body:**

Run braking backwards. A steady force $F$ speeds a car of mass $m$ up from rest. After a distance $s$ it reaches speed $v$. The work the force did, $W = F \times s$, is now in the car's kinetic store.

From Newton's second law, $F = ma$. From the equation of motion $v^2 = u^2 + 2as$ with $u = 0$, $s = v^2 \div 2a$. Multiply them: the $a$ cancels, and <b>$KE = \tfrac12 mv^2$</b>.

Check the units: $\text{kg} \times \text{m}^2/\text{s}^2$ is $(\text{kg} \times \text{m/s}^2) \times \text{m}$, a newton times a metre, which is a joule. And the slow car: $\tfrac12 \times 1000 \times 10^2 = 50\,000\ \text{J}$ ✓.

**Changes:** `− two-lane road` · `+ one car speeding up from rest` · `+ the derivation`

**Metrics:** v = 10 m/s · ke = 50 000 J · brake = 10 m

### Step 5 · Speed it up · explore

**Title:** Drag the speed and watch the energy

**Scene:** The derivation goes. Top: one lane with the "brakes on" line; the car stops at the braking distance for the chosen speed (6 units per metre, up to 90 m), with a dimension line labelled with the distance. Bottom left: `axes` "speed (m/s)" 0–30 and "kinetic energy (kJ)" 0–500, with the curve $KE = \tfrac12 \times 1000 \times v^2$ (`plot`) and a `point` at the chosen speed. Bottom right: a `panel`: "$v$ = 10 m/s (36 km/h)", "$KE = \tfrac12 \times 1000 \times 10^2$", "$= 50\,000$ J", "braking: $50\,000 \div 5000 = 10$ m".

**Body:**

Drag the slider to change the car's speed. The brakes stay the same: 5000 N.

The graph is not a straight line. It curves upwards, faster and faster, because the speed is <b>squared</b>. Each extra 10 m/s costs more energy than the last, and the braking distance grows just as fast.

**Changes:** `− derivation` · `+ speed slider` · `+ graph of kinetic energy against speed`

**Metrics:** v = 10 m/s · ke = 50 000 J · brake = 10 m (live: 0 m/s → 0 J, 0 m; 20 m/s → 200 000 J, 40 m; 30 m/s → 450 000 J, 90 m)

**Interaction:** `slider`: "Speed (m/s)", 0 to 30 in steps of 1, starts at 10. The car, the dimension line, the point on the graph, the panel and the metrics update live.

### Step 6 · The square · insight

**Title:** Double the speed, four times the energy

**Scene:** The slider goes; the graph stays with points at 10, 20 and 30 m/s. On the right a `table` "$v$ | $v^2$ | $KE$ | braking": "10 m/s | 100 | 50 000 J | 10 m", "20 m/s | 400 | 200 000 J | 40 m", "30 m/s | 900 | 450 000 J | 90 m". Under it: `text` "speed × 2 → energy × 4" and "speed × 3 → energy × 9".

**Body:**

In $\tfrac12 mv^2$ the speed is multiplied by itself. Double it and $v^2$ is $2 \times 2 = 4$ times as big. Triple it and $v^2$ is $3 \times 3 = 9$ times as big.

The mass is not squared. A van with twice the mass of the car, at the same speed, has twice the energy. <b>Speed counts far more than mass.</b>

**Callout (warn):** Kinetic energy does not grow in step with speed. Going twice as fast gives the brakes four times as much energy to remove, so you need four times the braking distance.

**Changes:** `− slider and car` · `+ points at 10, 20, 30 m/s` · `+ table of $v^2$ and energy`

**Metrics:** v = 20 m/s · ke = 200 000 J · brake = 40 m

### Step 7 · Speed limits · insight

**Title:** Why a few km/h matter

**Scene:** The table and graph go. The two-lane road from step 1 returns. Top lane: the slow car stopped at 10 m, "stopped". Bottom lane: the fast car at the same 10 m mark (solid), with a faint copy at 40 m; a dashed `segment` marks 10 m across both lanes. Label on the fast car: "still 17 m/s (62 km/h)" (tone `error`). Below the road a `panel` "At the 10 m mark": "slow car: 0 J left", "fast car: $200\,000 - 50\,000 = 150\,000$ J left", "$\tfrac12 \times 1000 \times v^2 = 150\,000$, so $v \approx 17$ m/s".

**Body:**

Over their first 10 m of braking, both cars lose the same 50 000 J, because the brakes do the same work. The slow car has nothing left and stops.

The fast car still has 150 000 J. That is a speed of about 17 m/s, or <b>62 km/h</b>. If something is in the road 10 m ahead, one car stops in time and the other hits it at 62 km/h.

**Callout (tip):** Real stopping distance also includes the thinking distance, covered before your foot reaches the brake. That part only doubles when speed doubles; the braking part grows four times.

**Changes:** `− table and graph` · `+ two cars at the 10 m mark` · `+ energy left at 10 m`

**Metrics:** v = 17 m/s · ke = 150 000 J · brake = 40 m

### Step 8 · A cricket ball · technique

**Title:** The energy of a fast ball

**Scene:** The road goes. A cricket pitch strip (`rect`, tone `teal`, faint). A bowler (`counter`, style `person`) on the left and a red ball (`circle`, filled, tone `error`) with a motion arrow "30 m/s". On the right a `panel` "Kinetic energy": "$m = 0.16$ kg", "$v = 30$ m/s", "$KE = \tfrac12 mv^2 = $ ? J". After the answer: "$= \tfrac12 \times 0.16 \times 900$", "$= 72$ J".

**Body:**

A cricket ball has a mass of 0.16 kg. A fast bowler sends it down the pitch at 30 m/s (108 km/h). How much energy is in its kinetic store?

After the reveal:

<b>72 J.</b> Square the speed first: $30^2 = 900$. Then $\tfrac12 \times 0.16 \times 900 = 72\ \text{J}$. That is about the energy to lift a 7 kg bag of rice up 1 m, packed into a ball that fits in your hand.

**Changes:** `− road and cars` · `+ cricket ball at 30 m/s` · `~ (after you answer) + the working`

**Metrics:** v = 30 m/s · ke = ? · brake = — (after the answer: ke = 72 J)

**Interaction:** `input`: "Kinetic energy of the ball: … J". Answer 72, tolerance 0. Hint for 2.4: "Remember to square the speed: $30^2 = 900$, not 30." Hint for 144: "You forgot the $\tfrac12$. Halve your answer." Hint for 4.8: "Use $\tfrac12 mv^2$: halve the mass and multiply by the speed squared." Hint for 11.52: "Square only the speed, not the mass." Any other answer: "$KE = \tfrac12 \times m \times v^2 = \tfrac12 \times 0.16 \times 30^2$."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The ball goes. The single lane with a car at the "brakes on" line, as in step 5 at 20 m/s, and beside it below the road a `panel` of rules.

**Body:**

- A moving thing has energy in its <b>kinetic store</b>: $KE = \tfrac12 mv^2$, in joules.
- It comes from work: $F \times s$ with $F = ma$ and $v^2 = 2as$ gives $\tfrac12 mv^2$.
- Double the mass, double the energy. <b>Double the speed, four times the energy.</b>
- Brakes do work to remove kinetic energy, so the braking distance grows with speed squared.
- That is why lower speed limits save lives.

**Callout (next):** Next: lifting something also stores energy. How much does a lift put into its gravitational store?

**Changes:** `− cricket ball` · `+ car on the road` · `+ recap card`

**Metrics:** v = 20 m/s · ke = 200 000 J · brake = 40 m

## Recap

- $KE = \tfrac12 mv^2$ (kg, m/s → J).
- It is the work needed to get the object up to speed from rest, and the work needed to stop it.
- $KE$ grows with $v^2$: × 2 speed → × 4 energy; × 3 speed → × 9.
- Braking distance (steady braking force) grows the same way.

## Practice

1. A 2 kg ball rolls at 3 m/s. How much kinetic energy does it have? — **Answer:** 9 J — _Why:_ $\tfrac12 \times 2 \times 3^2 = 1 \times 9 = 9\ \text{J}$.
2. A 50 kg runner sprints at 6 m/s. What is her kinetic energy? — **Answer:** 900 J — _Why:_ $\tfrac12 \times 50 \times 6^2 = 25 \times 36 = 900\ \text{J}$.
3. A car's speed triples. How many times bigger is its kinetic energy? — **Answer:** 9 times — _Why:_ $KE$ depends on $v^2$, and $3^2 = 9$.
4. A 0.06 kg tennis ball has 27 J of kinetic energy. How fast is it going? — **Answer:** 30 m/s — _Why:_ $\tfrac12 \times 0.06 \times v^2 = 27$, so $0.03 v^2 = 27$, $v^2 = 900$ and $v = 30$ m/s.
5. A 1200 kg car is going at 15 m/s when its brakes push back with a steady 6000 N. How far does it travel while braking? How far would it need at 30 m/s? — **Answer:** 22.5 m; 90 m — _Why:_ $KE = \tfrac12 \times 1200 \times 15^2 = 135\,000$ J, and $135\,000 \div 6000 = 22.5$ m. Twice the speed is four times the energy: $4 \times 22.5 = 90$ m.

## Visuals needed

- `body` (future kit): a side-view car from a `rect` body, a `polygon` cabin and two `circle` wheels, with a faint copy for other positions; a bowler (`counter`, style `person`); a cricket ball (`circle`).
- `surface` (future kit): a two-lane road and a single lane, with a dashed "brakes on" line. Until then: `rect` strips and `segment`.
- `force` (future kit): braking force arrows pointing backwards, forward push arrow.
- Dimension lines (new): two-headed `segment` with a distance label.
- `axes` + `plot` + `point`: kinetic energy (kJ) against speed (m/s), the curve $\tfrac12 \times 1000 \times v^2$.
- `table` and `panel`: the brakes' work, the derivation, $v^2$ and energy, the energy left at 10 m, the cricket-ball working.

## Next up

`potential-energy`: lifting something also stores energy; next you find how much goes into the gravitational store, $mgh$, using the same idea of work.
