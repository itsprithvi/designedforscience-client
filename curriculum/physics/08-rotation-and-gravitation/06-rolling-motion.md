---
id: rolling-motion
module: 08-rotation-and-gravitation
title: 'Rolling: which reaches the bottom first?'
summary: A steel ring, a wooden disc and a glass marble race down the same ramp. The winner has nothing to do with which is heaviest or biggest.
level: intermediate
minutes: 10
requires: [moment-of-inertia, conservation-of-energy]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Rolling: which reaches the bottom first?

## Why this matters

Wheels, balls, bottles and rollers all roll, which means they move along and spin at the same time. Spinning costs energy, and different shapes need different amounts of it. That decides which one wins a race down a slope, why a solid ball beats a hollow one, and how you can tell a full can from an empty one without opening it.

## Goals

1. See that rolling shapes don't arrive together, whatever their mass or size (ticks at step 2)
2. Use the rolling condition $v = \omega R$ (ticks at step 3)
3. Split a roller's energy into moving and spinning parts (ticks at step 4)
4. Derive $v = \sqrt{2gh/(1+k)}$ and see that mass and radius cancel (ticks at step 5)
5. Use the race to tell a hollow ball from a solid one (ticks at step 7)

## Misconceptions this lesson fixes

- **Everything reaches the bottom together, like in free fall** → rolling objects also have to spin up, and the ring arrives 0.21 s after the marble (steps 2 and 6).
- **The heaviest (or biggest) one wins** → mass and radius cancel; only the shape, $k = I/(mR^2)$, matters (step 5).
- **Friction on a rolling wheel wastes energy** → the bottom of a rolling wheel doesn't slide, so the grip of the ground takes no energy (step 3).

## Metrics (HUD)

| key  | label          | meaning                                                  |
| ---- | -------------- | -------------------------------------------------------- |
| move | Moving share   | fraction of the energy in moving along, $\tfrac12 mv^2$  |
| spin | Spinning share | fraction of the energy in spinning, $\tfrac12 I\omega^2$ |
| v    | Speed          | speed at the bottom, in m/s                              |
| t    | Time           | time to roll 2.0 m down the ramp, in s                   |

Ramp 2.0 m long and 1.0 m high (30°), $g = 9.8$ m/s², released from rest, rolling without slipping, air ignored. $k = I/(mR^2)$: sliding block (no friction) 0, solid ball $\tfrac25$, disc $\tfrac12$, hollow ball $\tfrac23$, ring 1. Checked values (python3): $v = \sqrt{2gh/(1+k)}$: block 4.43, solid ball 3.74, disc 3.61, hollow ball 3.43, ring 3.13 m/s. $a = g\sin30° / (1+k)$: 4.90, 3.50, 3.27, 2.94, 2.45 m/s². $t = \sqrt{2L/a}$: 0.90, 1.07, 1.11, 1.17, 1.28 s. When the marble finishes (1.069 s): disc at 1.87 m, hollow ball at 1.68 m, ring at 1.40 m. Moving share $1/(1+k)$: 100%, 71%, 67%, 60%, 50%. Race positions $\tfrac12 at^2$ (block, ball, disc, ring) at 0.5 s: 0.61, 0.44, 0.41, 0.31 m; at 1.0 s: 2.00 (finished), 1.75, 1.63, 1.23 m. Lanes: 240 scene units per metre along the lane.

## Storyboard

### Step 1 · The race · problem

**Title:** Which one wins?

**Scene:** At the top: `text` "each ramp: 2.0 m long, 1.0 m high". Three identical ramps side by side, drawn as tilted lanes (`segment`) from x 200 to x 680, each sloping down to the right: a steel ring (`circle` with a spoke), a solid disc (`circle`, filled, with a spoke) and a marble (`counter`, style `marble`), each at the top of its lane, with names on the left ("ring", "disc", "marble"). A dashed finish line (`segment`) at x 680 labelled "finish", and "? s" (tone `unknown`) at the end of each lane.

**Body:**

Arjun lets go of three things at the top of three identical ramps, each 2.0 m long and 1.0 m high: a steel ring (300 g, 10 cm across), a solid wooden disc (500 g, 8 cm across) and a glass marble (20 g, 2 cm across).

All three roll without slipping. Which one reaches the bottom first?

**Callout (concept):** Rolling means moving along and spinning at once, with no sliding where the object touches the ramp. Ignore air resistance.

**Changes:** `+ three ramps` · `+ ring, disc and marble at the top` · `+ the question`

**Metrics:** move = ? · spin = ? · v = ? · t = ?

### Step 2 · Your guess · predict

**Title:** Heaviest, biggest, or does it not matter?

**Scene:** As step 1. After the reveal: the three roll; the picture freezes as the marble crosses the finish line (1.07 s), with the disc at 1.87 m and the ring at 1.40 m. The times appear at the lane ends: "1.07 s" (marble, tone `result`), "1.11 s" (disc), "1.28 s" (ring).

**Body:**

Which reaches the bottom first?

After the reveal:

<b>The marble wins</b>, in 1.07 s. The disc is close behind at 1.11 s, and the ring comes last at 1.28 s, though it is neither the lightest nor the smallest.

**Changes:** `~ (after you answer) the race is run`

**Metrics:** move = ? · spin = ? · v = ? · t = ? (after the answer: t = 1.07 s, the marble)

**Interaction:** `predict`: "Which reaches the bottom first?" Choices: (a) "all three together: everything falls at the same rate" (b) "the ring: it is the biggest" (c) "the disc: it is the heaviest" (d) "the marble" ✔. Hint for (a): "Sliding things on a smooth ramp would tie. But these also have to spin, and spinning costs each shape a different share of its energy." Hint for (b): "Size isn't what matters. The ring has all its mass at the rim, which makes it hard to spin." Hint for (c): "As in free fall, the mass cancels out. Something else decides the winner."

### Step 3 · Rolling · derive

**Title:** Rolling: $v = \omega R$

**Scene:** The ramps go. Flat ground (`segment`, y 365). A wheel of radius $R$ (`circle`, 50 units, with a spoke and a dot on its rim) shown faint at its start (x 100) and solid after one full turn (x 414), its rim dot back at the bottom. A dimension line under the ground between the two: "one turn: $2\pi R$". On the solid wheel a curved arrow "$\omega$" and a velocity arrow "$v$". Top left a `panel` "One turn in time $T$": "moves $2\pi R$: $v = 2\pi R / T$", "turns $2\pi$ rad: $\omega = 2\pi / T$", "rolling: $v = \omega R$" (highlighted).

**Body:**

Roll a wheel through one full turn. It lays its whole rim on the ground, so it moves forward one circumference, $2\pi R$, while it turns through $2\pi$ rad.

Divide both by the time for one turn: speed $v = 2\pi R / T$ and spin rate $\omega = 2\pi / T$. So for anything that rolls without slipping, <b>$v = \omega R$</b>.

**Callout (insight):** The point touching the ground is still for an instant: the forward motion and the spin cancel there. So the ground grips without sliding, and that friction takes no energy.

**Changes:** `− ramps and race` · `+ a wheel rolling one turn` · `+ working: $v = \omega R$`

**Metrics:** move = ? · spin = ? · v = ? · t = ?

### Step 4 · Moving and spinning · explore

**Title:** Where the energy goes

**Scene:** The wheel goes. On the left the chosen shape, large (radius 55 units) at (130, 135): a sliding block (`rect`), a ring, a disc or a solid ball. On the right two bars (`rect`, 400 units = all the energy at the bottom): "moving along, $\tfrac12 mv^2$" (blue) and "spinning, $\tfrac12 I\omega^2$" (accent), with their shares. Below, a `panel`: "$\tfrac12 I\omega^2 = \tfrac12 (k\,mR^2)\left(\dfrac{v}{R}\right)^2 = k \times \tfrac12 mv^2$", "ring: $k = 1$", "moving : spinning = 1 : 1".

**Body:**

At the bottom, all the energy $mgh$ has gone into motion. Part moves the object along, $\tfrac12 mv^2$; part spins it, $\tfrac12 I\omega^2$. Switch shapes to see the split.

Write $I = k\,mR^2$ and $\omega = v/R$: the spin energy is <b>$k$ times the moving energy</b>. The ring ($k = 1$) puts half into spinning; the solid ball ($k = \tfrac25$) only 29%. A frictionless block doesn't spin at all.

**Changes:** `− wheel` · `+ one shape and its energy split` · `+ toggle`

**Metrics:** move = 50% · spin = 50% · v = ? · t = ? (live: block 100% / 0%; disc 67% / 33%; ball 71% / 29%)

**Interaction:** `toggle`: "Shape": sliding block / ring / disc / solid ball (starts on ring). The shape, the bars, the panel and the metrics update.

### Step 5 · Speed at the bottom · derive

**Title:** $v = \sqrt{\dfrac{2gh}{1+k}}$: mass and size cancel

**Scene:** The shape and bars go. Left: a `panel` "Energy at the top = energy at the bottom": "$mgh = \tfrac12 mv^2 + k\,\tfrac12 mv^2$", "$mgh = (1 + k)\,\tfrac12 mv^2$", "$v = \sqrt{\dfrac{2gh}{1+k}}$", "ball: $v = \sqrt{\dfrac{2 \times 9.8 \times 1.0}{1.4}} = 3.74$ m/s". Right: a `table` "Shape | $k$ | $v$": "sliding block | 0 | 4.43 m/s", "solid ball | $\tfrac25$ | 3.74 m/s", "disc | $\tfrac12$ | 3.61 m/s", "ring | 1 | 3.13 m/s".

**Body:**

Energy is conserved: $mgh = \tfrac12 mv^2 + k\,\tfrac12 mv^2 = (1 + k)\,\tfrac12 mv^2$. Divide by $m$ and solve: $v = \sqrt{2gh/(1+k)}$.

There is <b>no $m$ and no $R$</b> left. A heavy steel ring and a light plastic one tie; a big disc and a small coin tie. Only the shape number $k$ matters, and the smaller $k$ is, the faster it goes.

**Callout (warn):** Don't expect the heaviest or the biggest roller to win. Mass and radius cancel; what counts is how the mass is spread, $k = I/(mR^2)$.

**Changes:** `− shape and bars` · `+ the derivation` · `+ table of speeds`

**Metrics:** move = 71% · spin = 29% · v = 3.74 m/s · t = ? (the marble)

### Step 6 · Replay the race · explore

**Title:** Smaller $k$, bigger head start

**Scene:** The panel and table go. The lanes return, with a fourth lane below: a block sliding without friction ("sliding block", `polygon`). A `text` clock at the top, "t = 0.5 s". Each object sits at $\tfrac12 a t^2$ down its lane, spinning as it rolls; when one crosses the finish its time appears at the end of its lane (block 0.90 s, marble 1.07 s, disc 1.11 s, ring 1.28 s).

**Body:**

Drag the slider to run the race in slow motion. Each object speeds up steadily, with $a = g\sin\theta \div (1+k)$, so the order never changes: smallest $k$ in front.

The frictionless block, which doesn't spin, wins in 0.90 s. Of the rollers, the marble is first, then the disc, and the ring is last at 1.28 s.

**Changes:** `− derivation and table` · `+ four lanes, with a sliding block` · `+ time slider`

**Metrics:** move = 71% · spin = 29% · v = 3.74 m/s · t = 1.07 s (the marble)

**Interaction:** `slider`: "Time (s)", 0–1.3 in steps of 0.1, starts at 0.5. The objects, their spin, the clock and the finish times update (at 1.0 s: block finished, marble 1.75 m, disc 1.63 m, ring 1.23 m).

### Step 7 · Hollow or solid? · insight

**Title:** Tell them apart without cutting them open

**Scene:** Two lanes only: "solid ball" (`counter`, filled) and "hollow ball" (`circle`, outline only), the same size. They are frozen as the solid ball finishes (1.07 s); the hollow ball is at 1.68 m. At the lane ends: "1.07 s" and "1.17 s". Below, `text` "solid $k = \tfrac25$ · hollow $k = \tfrac23$".

**Body:**

Two balls look the same and weigh the same, but one is hollow. Race them down the ramp.

The hollow ball has its mass out at the shell, so $k = \tfrac23$ and it reaches only 3.43 m/s, against 3.74 m/s for the solid one. It arrives <b>0.10 s later</b>. Rolling tells you what is inside.

**Callout (tip):** Try it at home: roll a full can and an empty can down a sloping book. The empty can has all its mass at the rim, like a ring, and arrives last.

**Changes:** `− four lanes` · `+ a solid ball and a hollow ball`

**Metrics:** move = 60% · spin = 40% · v = 3.43 m/s · t = 1.17 s (the hollow ball)

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table of shapes and speeds from step 5 on the left, and a `panel` of rules on the right.

**Body:**

- Rolling without slipping: $v = \omega R$, and the ground's grip takes no energy.
- A roller's energy is shared: $\tfrac12 mv^2$ moving and $\tfrac12 I\omega^2 = k \times \tfrac12 mv^2$ spinning.
- Speed at the bottom: $v = \sqrt{2gh/(1+k)}$; mass and radius cancel.
- Smaller $k$ wins: solid ball, then disc, then hollow ball, then ring.
- On the 1.0 m ramp: marble 3.74 m/s in 1.07 s; ring 3.13 m/s in 1.28 s.

**Callout (next):** Next: from spinning things to the force that holds the planets in orbit, Newton's law of gravitation.

**Changes:** `− lanes` · `+ table` · `+ recap card`

**Metrics:** move = 71% · spin = 29% · v = 3.74 m/s · t = 1.07 s

## Recap

- Rolling: $v = \omega R$.
- Kinetic energy of a roller: $(1 + k)\,\tfrac12 mv^2$, with $k = I/(mR^2)$.
- $v = \sqrt{2gh/(1+k)}$: independent of mass and radius.
- Order down a slope: smallest $k$ first.

## Practice

1. A disc of radius 0.1 m rolls at 2 m/s. How fast is it spinning? — **Answer:** 20 rad/s — _Why:_ $\omega = v \div R = 2 \div 0.1 = 20$ rad/s.
2. A 0.5 kg ring rolls at 4 m/s. What is its total kinetic energy? — **Answer:** 8 J — _Why:_ moving $\tfrac12 \times 0.5 \times 4^2 = 4$ J; for a ring $k = 1$, so spinning is another 4 J.
3. A solid ball rolls from rest down a slope 0.5 m high. How fast is it going at the bottom? — **Answer:** 2.65 m/s — _Why:_ $v = \sqrt{2 \times 9.8 \times 0.5 \div 1.4} = \sqrt{7} = 2.65$ m/s.
4. What fraction of a rolling disc's kinetic energy is in spinning? — **Answer:** $\tfrac13$ — _Why:_ spin is $k = \tfrac12$ times the moving energy, so the shares are $1 : \tfrac12$, which is $\tfrac23$ moving and $\tfrac13$ spinning.
5. A solid cylinder rolls at 3 m/s onto an upward slope. How high up the slope does it roll before stopping? — **Answer:** about 0.69 m — _Why:_ $(1 + \tfrac12) \times \tfrac12 mv^2 = mgh$, so $h = 1.5 \times 3^2 \div (2 \times 9.8) = 0.69$ m (a sliding block with no friction would reach only 0.46 m).

## Visuals needed

- `surface` (ramp lanes, from math-2d pieces): tilted `segment`s with a dashed finish line; objects placed along a lane with `turn` for rolling.
- `body`: ring (`circle` + spoke `segment`), disc (filled `circle` + spoke), marble (`counter`, style `marble`), sliding block (`polygon` square sitting on the lane), hollow ball (`circle` outline).
- `circle`, `segment`, `arc`: a wheel rolling one turn on flat ground, with a dimension line, $v$ and $\omega$ arrows.
- `rect` bars: the moving and spinning shares of the energy.
- `panel` and `table`: derivations, speeds of each shape, recap.

## Next up

`universal-gravitation`: from wheels and spinners to Newton's law of gravitation, the pull between any two masses.
