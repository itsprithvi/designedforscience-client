---
id: momentum
module: 02-forces
title: Momentum and impulse
summary: Why does landing with bent knees hurt less than landing stiff? Meet momentum, and the trick behind airbags and crumple zones.
level: beginner
minutes: 9
requires: [newtons-second-law]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE, CBSE 11]
---

# Momentum and impulse

## Why this matters

Jump off a low wall and land with stiff legs, and the jolt shoots up your body. Bend your knees and it feels fine, though you hit the ground just as fast and stop just the same. The idea that explains this, momentum, also explains airbags, crumple zones, helmets and how to catch a cricket ball.

## Goals

1. Work out momentum as mass × velocity, in kg·m/s (ticks at step 3)
2. Say why momentum has a direction (ticks at step 4)
3. Use impulse: force × time = change in momentum (ticks at step 5)
4. Explain why a longer stop means a smaller force: knees, airbags, crumple zones (ticks at step 7)

## Misconceptions this lesson fixes

- **The faster thing is always harder to stop** or **the heavier thing is always harder to stop** → a slow 1500 kg car and a fast 60 kg runner need exactly the same force to stop in 1 s (step 2).
- **A moving object carries a force** → it carries momentum, which is not a force; a force is needed only to change it (step 3).
- **A soft landing makes the change in momentum smaller** → the change is 200 kg·m/s either way; the soft landing only spreads it over a longer time (step 6).

## Metrics (HUD)

| key | label    | meaning                                         |
| --- | -------- | ----------------------------------------------- |
| m   | Mass     | mass of the moving object, in kg                |
| v   | Velocity | its velocity, in m/s (+ right or down, − left)  |
| p   | Momentum | mass × velocity, in kg·m/s                      |
| F   | Force    | the force that stops it (or changes its motion) |

Checked numbers: a jump from about 0.8 m lands at $v = \sqrt{2 \times 9.8 \times 0.82} = 4.0$ m/s. Jumper: $50 \times 4 = 200$ kg·m/s; stopped in 0.02 s: $200 \div 0.02 = 10\,000$ N; in 0.2 s: 1000 N; in 0.5 s: 400 N. Her weight, $50 \times 9.8 = 490$ N, is set aside (it is the same in every landing). Runner $60 \times 5 = 300$ kg·m/s; car $1500 \times 0.2 = 300$ kg·m/s; stopped in 1 s: $a = 5$ m/s² and 0.2 m/s², so $F = 300$ N each. Airbag: $60 \times 15 = 900$ kg·m/s; $900 \div 0.01 = 90\,000$ N, $900 \div 0.15 = 6000$ N. Crumple zone: $1000 \times 15 = 15\,000$ kg·m/s; $\div 0.05 = 300\,000$ N, $\div 0.2 = 75\,000$ N. Catch: $0.16 \times 25 = 4$ kg·m/s; $\div 0.01 = 400$ N, $\div 0.1 = 40$ N. 15 m/s = 54 km/h.

## Storyboard

### Step 1 · Stiff or bent knees · problem

**Title:** Same speed, same stop. Why does one hurt?

**Scene:** A ground line (`segment`, y 360). Two jumpers (`counter`, style `person`, r 40) side by side at x 220 and 580, y 320. Above each, a blue arrow pointing down (x 220 and 580, y 150 → 230) with "4 m/s" beside it. Under the ground: "stiff legs" (x 220) and "bent knees" (x 580). At the top: `text` "Which landing needs the bigger force?" (tone `unknown`).

**Body:**

You jump off a wall about 80 cm high and hit the ground at about 4 m/s. Land with <b>stiff legs</b> and you feel a hard jolt. Land with <b>bent knees</b> and it feels fine.

Either way, you start at 4 m/s and end standing still. So why does one landing hurt so much more than the other?

**Changes:** `+ two jumpers landing at 4 m/s` · `+ the question`

**Metrics:** m = 50 kg · v = 4 m/s · p = ? · F = ?

### Step 2 · Runner or car · predict

**Title:** Which is harder to stop?

**Scene:** The jumpers go. A ground line (y 330). Left: a runner (`counter`, style `person`, r 44, at (200, 285)) with "60 kg" above and "5 m/s →" beside. Right: a car (`rect` body 160 × 50 at x 470–630 with a cabin and two wheels) with "1500 kg" above and "0.2 m/s →" beside. Under each: "stop it in 1 s: ? N" (tone `unknown`). After the answer: each reads "300 N" (tone `result`), with "60 × 5 = 300" and "1500 × 0.2 = 300" underneath.

**Body:**

A 60 kg runner moves at 5 m/s. A 1500 kg car creeps along at 0.2 m/s. You want to stop each of them in 1 second.

Which one needs the bigger force?

After the reveal:

<b>They need the same force: 300 N each.</b> The runner slows by 5 m/s in 1 s, so $a = 5$ m/s² and $F = 60 \times 5 = 300$ N. The car slows by 0.2 m/s in 1 s, so $F = 1500 \times 0.2 = 300$ N.

The car is 25 times heavier, but the runner is 25 times faster. What matters is <b>mass × velocity</b>, and that is 300 for both.

**Changes:** `− jumpers` · `+ a runner and a car` · `~ (after you answer) the force to stop each one`

**Metrics:** m = ? · v = ? · p = ? · F = ? (after the answer: F = 300 N)

**Interaction:** `predict`: "To stop each one in 1 s, which needs the bigger force?" Choices: (a) "the runner, because it is faster" (b) "the car, because it is heavier" (c) "both need the same force" ✔ (d) "the car needs no force: it is hardly moving". Hint for (a): "Speed matters, but so does mass. Work out each force with $F = ma$: the runner's $a$ is 5 m/s², the car's is 0.2 m/s²." Hint for (b): "Mass matters, but so does speed. The car only has to lose 0.2 m/s. Work out each force with $F = ma$." Hint for (d): "Even a slow car keeps rolling until something pushes it. Losing 0.2 m/s in 1 s still takes $1500 \times 0.2$ newtons."

### Step 3 · Momentum · derive

**Title:** Mass × velocity gets a name: momentum

**Scene:** The car goes. The runner moves right to (590, 250) on a ground line (x 440–760, y 300). A blue arrow above the runner with "$v$ = 5 m/s" over it, and a thick accent arrow below the ground, "$p$ = 300 kg·m/s". Left: a `panel` titled "Where $mv$ comes from", lines shown all at once: "$F = ma$", "$a = \dfrac{v - u}{t}$", "$F = \dfrac{m(v - u)}{t}$", "$Ft = mv - mu$", "momentum: $p = mv$".

**Body:**

Why did both need 300 N? Start from $F = ma$. Acceleration is the change in velocity per second, $a = \tfrac{v - u}{t}$, with $u$ the start velocity. Put that in and multiply both sides by $t$: $Ft = mv - mu$.

Mass × velocity turns up on its own. It is called <b>momentum</b>, written $p$: $p = mv$. Its unit is kg × m/s, written <b>kg·m/s</b>. The runner has $60 \times 5 = 300$ kg·m/s, and so does the car.

**Callout (concept):** Momentum is not a force. A moving object has momentum; a force is needed only to change it, as the next steps show.

**Changes:** `− car` · `+ runner with velocity and momentum arrows` · `+ where $mv$ comes from`

**Metrics:** m = 60 kg · v = 5 m/s · p = 300 kg·m/s · F = 300 N

### Step 4 · Mass and velocity · explore

**Title:** Try it: change the mass and the velocity

**Scene:** The runner and panel go. A track (`segment`, y 330, x 60–740). A cart (`rect` body, width 50 + 10 units per kg, height 40, centred at x 400, two wheels) with its mass written on it. A blue velocity arrow above it (y 200, 20 units per m/s) labelled "$v$ = 3 m/s", and an accent momentum arrow under the track (y 375, 5 units per kg·m/s) labelled "$p$ = 12 kg·m/s". At the top: `text` "$p = m \times v = 4 \times 3 = 12$ kg·m/s". At $v = 0$: no arrows, and "$p = 0$: not moving".

**Body:**

Drag the sliders. Double the mass and the momentum doubles. Double the velocity and it doubles too.

Try 2 kg at 6 m/s, then 6 kg at 2 m/s: the same 12 kg·m/s. Now slide the velocity below zero. The cart rolls left and its momentum is <b>negative</b>: momentum has a direction, the same as the velocity.

**Callout (tip):** Pick one direction as + (here, right). Anything moving the other way gets a − sign, for velocity and for momentum.

**Changes:** `− runner` · `+ cart with sliders for mass and velocity` · `+ velocity and momentum arrows`

**Metrics:** m = 4 kg · v = 3 m/s · p = 12 kg·m/s · F = — (live: e.g. 6 kg, −2 m/s → p = −12 kg·m/s)

**Interaction:** `slider` ×2: "Mass (kg)" 1 to 8 in steps of 1, starts at 4; "Velocity (m/s), + is right" −6 to 6 in steps of 1, starts at 3. The cart's width, both arrows, the equation and the metrics update live.

### Step 5 · Impulse · insight

**Title:** Force × time = change in momentum

**Scene:** The cart goes. Left: a `panel` titled "Stiff-legged landing", lines: "before: $p = 50 \times 4 = 200$ kg·m/s", "after: $p = 0$", "change: 200 kg·m/s", "so $F \times t = 200$ N s", "stiff legs stop you in 0.02 s", "$F = 200 \div 0.02 = 10\,000$ N". Right: a force–time graph (`axes`, time 0 to 0.5 s, force 0 to 10 000 N) with a tall thin bar (`rect`, tone `error`) from 0 to 0.02 s, 10 000 N high, and "area = 200 N s" beside it.

**Body:**

Go back to $Ft = mv - mu$. The right side is the <b>change in momentum</b>. The left side, force × time, is called the <b>impulse</b>. Its unit is N s, the same as kg·m/s.

Your 50 kg body lands at 4 m/s: 200 kg·m/s. To stop, you must lose all 200. Stiff legs stop you in about 0.02 s, so the force is $200 \div 0.02 = 10\,000$ N. That is the jolt.

(The ground also holds up your weight, about 490 N. Leave that aside: it is the same in every landing.)

**Callout (insight):** On the graph, force × time is the area of the bar. The impulse is the area.

**Changes:** `− cart` · `+ the landing worked out` · `+ force–time graph with a tall thin bar`

**Metrics:** m = 50 kg · v = 4 m/s · p = 200 kg·m/s · F = 10 000 N

### Step 6 · Take longer to stop · explore

**Title:** Bend your knees: stretch the time

**Scene:** The panel goes. Left: the jumper (`counter`, style `person`, r 40, at (170, 310)) on a ground line (y 350) with an accent arrow up from the jumper, 0.02 units per newton (10 000 N = 200 units), labelled with the force. Under the ground: "stops in 0.02 s". Right: the force–time graph from step 5 (axes x 480–740). The bar's width follows the slider and its height is $200 \div t$, so its area stays 200 N s. Above the jumper: `text` "$F = 200 \div 0.02$ = 10 000 N".

**Body:**

Drag the slider to make the stop take longer. Bending your knees stretches it from 0.02 s to about 0.2 s. The force drops from 10 000 N to <b>1000 N</b>: ten times the time, a tenth of the force.

The bar gets wider and lower, but its area stays the same: the change in momentum is 200 kg·m/s whatever you do.

**Callout (warn):** Bending your knees does not make the change in momentum smaller. You still go from 200 kg·m/s to 0. It makes the stop take longer, so the force is smaller.

**Changes:** `− panel` · `+ jumper with the force from the ground` · `+ slider for the stopping time`

**Metrics:** m = 50 kg · v = 4 m/s · p = 200 kg·m/s · F = 10 000 N (live: 0.2 s → 1000 N; 0.5 s → 400 N)

**Interaction:** `slider`: "Stopping time (s)" 0.02 to 0.5 in steps of 0.01, starts at 0.02. The bar, the arrow, the equation, the caption and F update live.

### Step 7 · Soft stops save lives · insight

**Title:** Airbags, crumple zones and soft hands

**Scene:** The jumper and graph go. A `table` (x 40, y 80): header "", "change in $p$", "hard stop", "soft stop"; rows "Airbag" · "900 kg·m/s" · "0.01 s → 90 000 N" · "0.15 s → 6000 N"; "Crumple zone" · "15 000 kg·m/s" · "0.05 s → 300 000 N" · "0.2 s → 75 000 N"; "Catching a ball" · "4 kg·m/s" · "0.01 s → 400 N" · "0.1 s → 40 N". The soft-stop column is highlighted. Under it: `text` "Same change in momentum. Longer time, smaller force." (tone `result`).

**Body:**

Crash safety uses the same trick. A 60 kg passenger at 15 m/s (54 km/h) has 900 kg·m/s. An <b>airbag</b> stops them in about 0.15 s instead of 0.01 s against a hard dashboard: 6000 N instead of 90 000 N.

A <b>crumple zone</b> is a car front built to fold, so a 1000 kg car takes 0.2 s to stop instead of 0.05 s. When you catch a cricket ball, pull your hands back with it: same idea.

**Callout (tip):** Helmets, gym mats, sand pits and bubble wrap all work the same way: they make the stop take longer.

**Changes:** `− jumper and graph` · `+ table of hard and soft stops`

**Metrics:** m = 60 kg · v = 15 m/s · p = 900 kg·m/s · F = 6000 N

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. The force–time graph returns at 0.2 s (bent knees, 1000 N), beside a `panel` of rules.

**Body:**

- <b>Momentum</b> is mass × velocity: $p = mv$, in kg·m/s.
- Momentum has a direction, the same as the velocity.
- <b>Impulse</b> is force × time, and it equals the change in momentum: $Ft = mv - mu$.
- For the same change in momentum, a longer stop means a smaller force.
- That is why you bend your knees, and why cars have airbags and crumple zones.

**Callout (next):** Next: two carts crash and stick together. Where does the momentum go?

**Changes:** `− table` · `+ graph at bent knees` · `+ recap card`

**Metrics:** m = 50 kg · v = 4 m/s · p = 200 kg·m/s · F = 1000 N

## Recap

- Momentum $p = mv$, unit kg·m/s, same direction as the velocity.
- Impulse $= Ft$ = change in momentum, unit N s (= kg·m/s).
- Same change in momentum over a longer time → smaller force.
- Knees, airbags, crumple zones, helmets and soft hands all stretch the stopping time.

## Practice

1. A 2 kg ball rolls at 3 m/s. What is its momentum? — **Answer:** 6 kg·m/s — _Why:_ $p = mv = 2 \times 3 = 6$ kg·m/s.
2. Which has more momentum: a 0.16 kg cricket ball at 30 m/s, or a 0.45 kg football at 10 m/s? — **Answer:** the cricket ball — _Why:_ $0.16 \times 30 = 4.8$ kg·m/s against $0.45 \times 10 = 4.5$ kg·m/s.
3. A force of 50 N pushes a trolley for 0.4 s. By how much does its momentum change? — **Answer:** 20 kg·m/s — _Why:_ impulse $= Ft = 50 \times 0.4 = 20$ N s, which equals the change in momentum.
4. A goalkeeper stops a 0.5 kg ball moving at 8 m/s in 0.1 s. What average force does she push with? — **Answer:** 40 N — _Why:_ change in momentum $= 0.5 \times 8 = 4$ kg·m/s, so $F = 4 \div 0.1 = 40$ N.
5. A 70 kg parachutist lands at 5 m/s. Rolling as she lands stops her in 0.5 s instead of 0.05 s. What force stops her each way (ignore her weight)? — **Answer:** 700 N rolling, 7000 N without — _Why:_ change in momentum $= 70 \times 5 = 350$ kg·m/s; $350 \div 0.5 = 700$ N and $350 \div 0.05 = 7000$ N.

## Visuals needed

- `body` (future kit): jumper and runner (`counter`, style `person`), car and cart (`rect` body, `rect` cabin, `circle` wheels).
- `force` (future kit): accent arrows for momentum and for the force from the ground; blue arrows for velocity. Until then: `segment` with `arrow: 'end'` + `text`.
- `axes` + `rect`: a force–time graph with a bar whose area is the impulse.
- `panel`: where $mv$ comes from; the landing worked out; recap.
- `table`: hard and soft stops.

## Next up

`conservation-of-momentum`: when two objects push on each other, the momentum one loses the other gains, so the total never changes.
