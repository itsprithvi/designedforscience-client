---
id: time-dilation
module: 18-relativity-and-cosmos
title: 'Moving clocks run slow: the light clock'
summary: Muons are made 10 km up and live only 2.2 millionths of a second, too short to reach the ground even at light speed. Yet they rain down on you every minute. A clock made of light explains how.
level: advanced
minutes: 10
requires: [speed-of-light]
curricula: [University year 1]
---

# Moving clocks run slow: the light clock

## Why this matters

Muons, tiny particles made high in the air by cosmic rays, should break up long before they reach the ground. They reach it anyway, about one through every square centimetre each minute, including through you. The reason is that time itself passes more slowly for anything moving fast. A clock made of a bouncing pulse of light shows why, and by exactly how much.

## Goals

1. Find the tick of a light clock at rest: $T_0 = 2L/c$ (ticks at step 2)
2. Predict whether a moving light clock ticks faster or slower, seen from the ground (ticks at step 3)
3. Derive $T = \gamma T_0$ with $\gamma = 1/\sqrt{1 - v^2/c^2}$ from Pythagoras' theorem (ticks at step 5)
4. Explain why the muons reach the ground (ticks at step 7)

## Misconceptions this lesson fixes

- **A moving clock looks slow only because its light takes longer to reach you** → the delay is allowed for; the slowing is in the clock itself (steps 3 and 6).
- **Only light clocks are affected; a real watch would keep proper time** → if any clock disagreed, you could tell you were moving, which the last two lessons rule out (step 6).
- **The moving clock is "really" slow and the ground's clock is "really" right** → each watcher sees the other's clock run slow (step 6).
- **Moving clocks run fast** → $\gamma$ is never less than 1, so a moving clock always runs slow (step 5).

## Metrics (HUD)

| key    | label                 | meaning                                                    |
| ------ | --------------------- | ---------------------------------------------------------- |
| v      | Clock speed           | how fast the clock moves past the ground                   |
| own    | Time on board         | one tick (or one muon lifetime) on the clock's own time    |
| ground | Time seen from ground | the same tick (or lifetime), timed by clocks on the ground |
| gamma  | Slow-down factor γ    | how many times longer the tick lasts, seen from the ground |

Constants and checks (python3): $c = 3.00 \times 10^8$ m/s. Light clock: mirrors $L = 1.5$ m apart; up and back 3.0 m; $T_0 = 3.0 / 3.00 \times 10^8 = 1.0 \times 10^{-8}$ s = 10 ns. At $0.6c$: $\gamma = 1/\sqrt{1 - 0.36} = 1/0.8 = 1.25$, $T = 12.5$ ns; the clock moves $0.6 \times 3.00 \times 10^8 \times 12.5 \times 10^{-9} = 2.25$ m per tick; each half tick: sideways 1.125 m, up 1.5 m, slant 1.875 m (a 3–4–5 triangle), path $2 \times 1.875 = 3.75$ m, $3.75 / 3.00 \times 10^8 = 12.5$ ns. Slider values ($\gamma$, tick, sideways per tick): 0.1c: 1.005, 10.05 ns, 0.30 m; 0.2c: 1.021, 10.2 ns, 0.61 m; 0.3c: 1.048, 10.5 ns, 0.94 m; 0.4c: 1.091, 10.9 ns, 1.31 m; 0.5c: 1.155, 11.5 ns, 1.73 m; 0.7c: 1.400, 14.0 ns, 2.94 m; 0.8c: 1.667, 16.7 ns, 4.00 m; 0.9c: 2.294, 22.9 ns, 6.19 m. Muons (same numbers as `length-contraction`): average life 2.2 μs; $c \times 2.2\ \mu\text{s} = 660$ m; at $0.995c = 2.985 \times 10^8$ m/s, $2.985 \times 10^8 \times 2.2 \times 10^{-6} = 657$ m ("about 660 m"); $\gamma = 1/\sqrt{1 - 0.995^2} = 10.01$ ("10.0"); life seen from the ground $2.2 \times 10.0 = 22$ μs; distance in one such life $2.985 \times 10^8 \times 22.0 \times 10^{-6} = 6.6$ km. The 10 km trip takes $10\,000 / 2.985 \times 10^8 = 33.5$ μs: $33.5/2.2 = 15.2$ lives without slowing, survivors $e^{-15.2} = 2.4 \times 10^{-7}$ (about 1 in 4 million); $33.5/22.0 = 1.52$ stretched lives with it, survivors $e^{-1.52} = 0.22$ (about 1 in 5). Practice: $6.0 / 3.00 \times 10^8 = 20$ ns; $1/\sqrt{1 - 0.64} = 1/0.6 = 1.67$; $30 \times 1.67 = 50$ min; at $0.998c$, $\gamma = 1/\sqrt{0.003996} = 15.8$, $2.2 \times 15.8 = 34.8$ μs, $0.998 \times 3.00 \times 10^8 \times 34.8 \times 10^{-6} = 10.4$ km; $4.0 / 0.8 = 5.0$ years, $5.0 / 1.67 = 3.0$ years. Scene scale: light clock 60 units per metre (1.5 m = 90 units); derive triangle 120 units per metre; sky 34 units per km.

## Storyboard

### Step 1 · Muons from the sky · problem

**Title:** How do muons reach the ground?

**Scene:** A height scale (`numberLine`, vertical, x 130, from the ground at y 400 up to 10 km at y 60, labels "ground", "2 km" … "10 km"). The ground (`segment`, y 400). At the top a muon (`counter`, accent) at (300, 60) with "muon made here" beside it; a dashed arrow (`segment`) down towards the ground. A short red mark (`segment`, tone `error`) at 660 m below the top (y 82) labelled "660 m: as far as 2.2 μs takes it, even at light speed". On the ground a detector (`rect`) with "muons arrive here!". Right: a big "how?" (tone `unknown`).

**Body:**

About 10 km up, cosmic rays from space smash into air atoms and make tiny particles called <b>muons</b>. A muon lives only about 2.2 μs (millionths of a second) on average, then breaks up. They fly down at 99.5% of the speed of light.

Even at the speed of light, 2.2 μs is enough for only 660 m. Yet about one muon passes through every square centimetre of the ground (and of you) each minute. <b>How do they get 10 km?</b>

**Changes:** `+ the sky, 10 km high` · `+ a muon, and how far it should get`

**Metrics:** v = 0.995c · own = 2.2 μs · ground = ? · gamma = ?

### Step 2 · A clock made of light · insight

**Title:** The simplest clock there is

**Scene:** The sky goes. A light clock (`segment` mirrors, `blue`, 60 wide, 90 apart: top at y 150, bottom at y 240) at x 200, with a faint frame (`rect`), and a light pulse (`counter`, accent) on the bottom mirror. Its path drawn as two accent arrows (up, then down, side by side). A dimension arrow "1.5 m" at the left. Labels "mirror" by each mirror. Right: a `panel` (x 400, w 375) titled "One tick": "up and back: $2 \times 1.5 = 3.0$ m", "time $= 3.0 \div (3.00 \times 10^8)$ s", "$= 1.0 \times 10^{-8}$ s $= 10$ ns" (highlighted), "$T_0 = 2L/c$".

**Body:**

To see what motion does to time, build the simplest clock: two mirrors 1.5 m apart, with a pulse of light bouncing between them. Each trip up and back is <b>one tick</b>.

Light goes 3.0 m in each tick at $3.00 \times 10^8$ m/s, so one tick takes $1.0 \times 10^{-8}$ s: 10 ns (nanoseconds, billionths of a second). For mirrors a distance $L$ apart, the tick is $T_0 = 2L/c$.

**Callout (concept):** Anything that repeats can be a clock: a swinging pendulum, a quartz crystal, a beating heart. The light clock is the easiest one to reason about, because you know exactly how fast light goes.

**Changes:** `− the sky` · `+ a light clock` · `+ working: one tick = 10 ns`

**Metrics:** v = 0 (at rest) · own = 10 ns · ground = 10 ns · gamma = ?

### Step 3 · The clock moves · predict

**Title:** Does the moving clock tick faster or slower?

**Scene:** The panel goes. The light clock now rides in a spaceship's cabin (`rect` around it) moving right at $0.6c$ (arrow "0.6c" above), drawn as seen from the ground: a faint ghost of the clock where the tick starts (x 120) and the clock where the tick ends (x 255, 2.25 m on, at 60 units per metre). Header "Seen from the ground". Right: a big "one tick: ?" (tone `unknown`). After the reveal: the light's path appears as a zigzag (two accent `segment`s, from the bottom of the ghost up to the top mirror halfway, then down to the bottom of the clock), labelled "1.875 m" on the first slant; the "?" becomes "one tick: 12.5 ns" (tone `result`).

**Body:**

Put the light clock on a spaceship flying past at $0.6c$. On board, the astronaut sees the light go straight up and down: 10 ns per tick, as before.

Now watch the same clock from the ground. Remember: the light's speed is $c$ for you too (last lesson). <b>Seen from the ground, how long does one tick take?</b>

After the reveal:

<b>Longer: 12.5 ns.</b> From the ground, the clock moves sideways while the light travels, so the light goes along a slanted zigzag. Each slant is 1.875 m, longer than the 1.5 m gap.

The light still goes at $c$, so the longer path takes longer: $3.75\ \text{m} \div (3.00 \times 10^8\ \text{m/s}) = 12.5$ ns. The moving clock <b>ticks slower</b>.

**Callout (warn):** This is not about light taking time to reach your eyes. Ground clocks placed all along the path time the tick where it happens, with no delay to allow for. The slowing is in the moving clock itself.

**Changes:** `− panel` · `+ the clock on a spaceship at 0.6c` · `~ (after you answer) the light's zigzag path`

**Metrics:** v = 0.6c · own = 10 ns · ground = ? · gamma = ? (after the answer: ground = 12.5 ns)

**Interaction:** `predict`: "Timed from the ground, one tick of the moving clock lasts…" Choices: (a) "less than 10 ns: the clock is rushing along" (b) "exactly 10 ns: a tick is a tick" (c) "more than 10 ns" ✔ (d) "more than 10 ns, but only because its light takes time to reach you". Hint for (a): "Follow the light: from the ground it goes up a slant and down a slant. Is that path longer or shorter than 3.0 m?" Hint for (b): "From the ground the light's path is longer than 3.0 m, and its speed is still $c$. Can the time stay the same?" Hint for (d): "Ground clocks right beside the moving clock time it on the spot, with no delay. The tick is still longer: the slowing is real."

### Step 4 · Faster and faster · explore

**Title:** Turn up the speed

**Scene:** The cabin goes; header stays. The clock's tick drawn from the ground at the chosen speed (scale 60 units per metre): a ghost clock at x 120 (hidden at speed 0), the clock where the tick ends, the zigzag between them, and an arrow with the speed. Right: a `panel` (x 545, y 250, w 230) titled "One tick, from the ground": "path: 3.75 m", "tick: 12.5 ns", "$\gamma$ = 12.5 ÷ 10 = 1.25" (values for the chosen speed).

**Body:**

Drag the speed from 0 up to $0.9c$. The faster the clock goes, the further it moves during each tick, the longer the zigzag, and the longer each tick lasts.

At everyday speeds the change is too tiny to see. At $0.6c$ each tick takes 1.25 times as long; at $0.9c$, <b>2.29 times</b> as long: 22.9 ns instead of 10 ns.

**Callout (tip):** The number "how many times longer" is called $\gamma$ (the Greek letter gamma). On board, every tick is still 10 ns.

**Changes:** `− cabin` · `+ a speed slider` · `+ panel: path, tick and γ`

**Metrics:** v = 0.6c · own = 10 ns · ground = 12.5 ns · gamma = 1.25 (live for each speed)

**Interaction:** `slider`: speed, 0 to 0.9 in steps of 0.1 (in units of $c$), starts at 0.6. The ghost, the clock, the zigzag, the arrow, the panel and the metrics update live.

### Step 5 · Pythagoras finds γ · derive

**Title:** How much slower? Pythagoras' theorem

**Scene:** The clocks go. Left: one half tick as a right-angled triangle (`polygon`, scale 120 units per metre): sideways $vT/2$ along the bottom (1.125 m, 135 units), up $L$ (1.5 m, 180 units), slant $cT/2$ (1.875 m), with side labels. Right: a `panel` (x 300, w 475), lines revealed together: "Half a tick, from the ground, takes $T/2$", "Pythagoras: $(cT/2)^2 = L^2 + (vT/2)^2$", "$T = \dfrac{2L/c}{\sqrt{1 - v^2/c^2}} = \dfrac{T_0}{\sqrt{1 - v^2/c^2}}$", "So $T = \gamma T_0$, with $\gamma = 1/\sqrt{1 - v^2/c^2}$", "$0.6c$: $\gamma = 1/\sqrt{1 - 0.36} = 1.25$" (highlighted).

**Body:**

In half a tick, timed from the ground, the light goes $cT/2$ along the slant while the clock moves $vT/2$ sideways and the light climbs $L$. These make a right-angled triangle, so <b>Pythagoras' theorem</b> applies: $(cT/2)^2 = L^2 + (vT/2)^2$.

Solve for $T$ (take the $(vT/2)^2$ to the left, then take square roots) and you get $T = \gamma T_0$, where $\gamma = 1/\sqrt{1 - v^2/c^2}$. This is <b>time dilation</b>: dilation means stretching. At $0.6c$, $\gamma = 1.25$, so 10 ns stretches to 12.5 ns.

**Callout (insight):** Since $v$ is less than $c$, $1 - v^2/c^2$ is less than 1, so $\gamma$ is always at least 1. A moving clock always runs slow, never fast. And as $v$ gets close to $c$, $\gamma$ grows without limit.

**Changes:** `− the moving clock` · `+ one half tick as a triangle` · `+ working: T = γT₀`

**Metrics:** v = 0.6c · own = 10 ns · ground = 12.5 ns · gamma = 1.25

### Step 6 · Whose clock is slow? · insight

**Title:** Every clock, and both ways

**Scene:** The triangle and panel go. Two light clocks, one above the other (scale 60 units per metre): the ship's clock (mirrors at y 80 and 170) and a clock on the ground (mirrors at y 250 and 340). Header "Watching from …". Beside each, two lines of `text`: what it is and its tick. A `toggle` picks the watcher:

- **The ground:** the ship's clock moves right at $0.6c$ with a zigzag ("ship's clock, moving at 0.6c" / "12.5 ns per tick"); the ground clock stays still with a straight path ("ground clock, at rest" / "10 ns per tick").
- **The ship:** the ship's clock is still with a straight path ("ship's clock, at rest" / "10 ns per tick"); the ground clock moves left at $0.6c$ with a zigzag ("ground clock, moving at 0.6c" / "12.5 ns per tick").

**Body:**

Is it only light clocks? If the astronaut's wristwatch kept 10 ns ticks while her light clock slowed, comparing them would tell her she was moving. The last two lessons say no experiment can. So <b>every</b> clock on board slows by the same $\gamma$: watches, heartbeats, ageing.

Now switch the watcher. To the astronaut, she is at rest and the <b>ground's</b> clock moves, so the ground's clock runs slow. Each sees the other's clock run slow, and both are right.

**Callout (warn):** Time dilation is not a trick of signals or a broken clock. On board everything feels normal: 10 ns per tick. And neither clock is "really" the slow one: there is no true frame to decide.

**Changes:** `− triangle` · `+ two clocks: the ship's and the ground's` · `+ switch: watch from the ground or the ship`

**Metrics:** v = 0.6c · own = 10 ns · ground = 12.5 ns · gamma = 1.25

**Interaction:** `toggle`: "The ground", "The ship". The clocks, paths, header and labels update.

### Step 7 · The muons, solved · insight

**Title:** Why the muons make it

**Scene:** Back to the sky from step 1. The red 660 m mark stays (now faint), and a long accent arrow (`segment`) runs 6.6 km down from the muon, labelled "6.6 km in one average life". The "how?" goes. Right: a `panel` (x 400, y 210, w 375) titled "Muon at 0.995c": "$\gamma = 1/\sqrt{1 - 0.995^2} = 10.0$", "from the ground: $2.2 \times 10.0 = 22$ μs", "10 km takes 33.5 μs: about 1.5 lives", "reach the ground: about 1 in 5" (highlighted), "without slowing: 1 in 4 million".

**Body:**

A muon is a tiny clock: on its own time it lasts 2.2 μs on average. But it moves at $0.995c$, where $\gamma = 10.0$. Timed from the ground, its life stretches ten times, to <b>22 μs</b>: long enough to cover 6.6 km on average.

The 10 km trip takes 33.5 μs, about one and a half stretched lives, so <b>about 1 in 5</b> muons reach the ground, instead of 1 in 4 million. Detectors on mountains and at sea level count what time dilation predicts.

**Callout (next):** To the muon, its own clock is normal: it still lives 2.2 μs. So how does it cross 10 km of air? The next lesson's answer: for the muon, the air is much thinner than 10 km.

**Changes:** `− the two clocks` · `+ the sky again` · `+ the muon's stretched life`

**Metrics:** v = 0.995c · own = 2.2 μs · ground = 22 μs · gamma = 10.0

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the moving clock's zigzag at $0.6c$ (as in step 3, with the ghost). Right: a `panel` of rules.

**Body:**

- A light clock ticks once every $T_0 = 2L/c$ on board.
- Seen from the ground, a moving clock's light goes a longer zigzag at the same $c$, so each tick <b>takes longer</b>.
- Pythagoras gives $T = \gamma T_0$ with <b>$\gamma = 1/\sqrt{1 - v^2/c^2}$</b>, never less than 1.
- All clocks slow equally (watches, hearts, muons), and each watcher sees the other's clocks run slow.
- Muons reach the ground because their 2.2 μs lives stretch to 22 μs.

**Callout (next):** Next: if moving clocks run slow, moving rulers must shrink, and the muon's 10 km of air gets much shorter.

**Changes:** `− the sky` · `+ the moving clock` · `+ recap card`

**Metrics:** v = 0.6c · own = 10 ns · ground = 12.5 ns · gamma = 1.25

## Recap

- One tick of a light clock at rest: $T_0 = 2L/c$.
- A moving clock ticks slower: $T = \gamma T_0$, $\gamma = 1/\sqrt{1 - v^2/c^2}$.
- The formula comes from Pythagoras and the same $c$ for everyone.
- Every kind of clock slows by the same $\gamma$, and the effect is symmetric.
- Time dilation lets muons from 10 km up reach the ground.

## Practice

1. A light clock has mirrors 3.0 m apart. How long is one tick (up and back) when it is at rest? — **Answer:** 20 ns — _Why:_ $T_0 = 2L/c = 6.0 \div (3.00 \times 10^8) = 2.0 \times 10^{-8}$ s.
2. Find $\gamma$ for a clock moving at $0.8c$. — **Answer:** 1.67 — _Why:_ $\gamma = 1/\sqrt{1 - 0.8^2} = 1/\sqrt{0.36} = 1/0.6 = 1.67$.
3. An astronaut on a ship moving at $0.8c$ takes a 30-minute nap by her own watch. How long does the nap last, timed from Earth? — **Answer:** 50 minutes — _Why:_ $T = \gamma T_0 = 1.67 \times 30 = 50$ min.
4. A faster muon (average life 2.2 μs) moves at $0.998c$. How long does it live, timed from the ground, and how far does it go in that time? — **Answer:** about 34.8 μs; about 10.4 km — _Why:_ $\gamma = 1/\sqrt{1 - 0.998^2} = 15.8$; $2.2 \times 15.8 = 34.8$ μs; $0.998 \times 3.00 \times 10^8 \times 34.8 \times 10^{-6} = 10.4$ km.
5. A ship flies to a star 4.0 light-years away (a light-year is how far light goes in a year) at $0.8c$. How long does the trip take by Earth's clocks, and by the ship's clocks? — **Answer:** 5.0 years; 3.0 years — _Why:_ Earth: $4.0 \div 0.8 = 5.0$ years; the ship's clocks run slow by $\gamma = 1.67$: $5.0 \div 1.67 = 3.0$ years.

## Visuals needed

- Light clock (new, for kit `physics-2d`): two mirrors a set gap apart, a light pulse, its straight or zigzag path for one tick, and a ghost copy where the tick began. Until it exists: `segment`s (mirrors, path), `counter` (pulse), `rect` (frame), `alpha` for the ghost.
- `numberLine` (vertical): the sky, 0–10 km, with the muon's 660 m and 6.6 km marks.
- `polygon`: one half tick as a right-angled triangle with side labels.
- `panel`: tick working, slider readout, derivation, muon working, recap rules.

## Next up

`length-contraction`: if moving clocks run slow, lengths must change too; the 10 km of air the muon crosses shrinks to about 1 km in its own frame.
