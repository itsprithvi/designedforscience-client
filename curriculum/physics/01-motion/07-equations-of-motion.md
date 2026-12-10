---
id: equations-of-motion
module: 01-motion
title: The three equations of motion
summary: A car joins the highway, speeding up as it goes. Three short equations, read straight off its velocity-time graph, tell you how fast and how far without drawing anything.
level: beginner
minutes: 10
requires: [velocity-time-graphs]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE, CBSE 11]
---

# The three equations of motion

## Why this matters

Drawing a velocity-time graph every time is slow. When something speeds up or slows down steadily, its graph is always a straight line, so its slope and its area always work out the same way. Write those down once and you get three equations that answer "how fast?" and "how far?" for a car, a train, a cyclist braking or a plane taking off.

## Goals

1. Name the five quantities $u$, $v$, $a$, $t$ and $s$ on a velocity-time graph (ticks at step 2)
2. Get $v = u + at$ from the slope (ticks at step 3)
3. Get $s = ut + \tfrac12 at^2$ from the area (ticks at step 5)
4. Get $v^2 = u^2 + 2as$ by removing the time (ticks at step 6)
5. Pick the equation that fits what you know (ticks at step 8)

## Misconceptions this lesson fixes

- **Distance = velocity × time works for a car that is speeding up** → 10 m/s × 5 s gives 50 m and 20 m/s × 5 s gives 100 m; the real answer, 75 m, is the area under the sloping line (step 4).
- **The equations are three separate facts to memorise** → all three come from one straight-line graph: its slope and its area (steps 3–6).
- **The equations work for any motion** → only when the acceleration stays the same, so the graph is one straight line (step 7).
- **Slowing down has a positive acceleration** → braking makes $v$ smaller than $u$, so $a$ comes out negative: −2 m/s² for the cyclist (step 8).

## Metrics (HUD)

| key | label        | meaning                                         |
| --- | ------------ | ----------------------------------------------- |
| v   | End velocity | the velocity at the end, $v$                    |
| s   | Displacement | how far it went, $s$: the area under the graph  |
| a   | Acceleration | the steady acceleration, $a$: the graph's slope |

Car: $u = 10$ m/s, $a = 2$ m/s², $t = 5$ s. Checked (python3): $v = 10 + 2 \times 5 = 20$ m/s; $s = 10 \times 5 + \tfrac12 \times 2 \times 5^2 = 50 + 25 = 75$ m; average $\tfrac12(10 + 20) \times 5 = 75$ m; $v^2 = 400 = 100 + 2 \times 2 \times 75$. Wrong guesses: $10 \times 5 = 50$ m, $20 \times 5 = 100$ m. Slider ($t = 5$ s, $u = 10$ m/s): $v = 10 + 5a$, $s = 50 + 12.5a$; $a = -2$ → 0 m/s, 25 m ($0 = 100 - 100$); $a = 0$ → 10 m/s, 50 m; $a = 0.5$ → 12.5 m/s, 56.25 m ($156.25 = 100 + 56.25$); $a = 3$ → 25 m/s, 87.5 m ($625 = 100 + 525$). Cyclist: $u = 8$ m/s, $v = 0$, $s = 16$ m: $0 = 64 + 32a$, $a = -2$ m/s² (time $8 \div 2 = 4$ s, check $\tfrac12 \times 8 \times 4 = 16$ m).

## Storyboard

### Step 1 · Joining the highway · problem

**Title:** How fast, and how far?

**Scene:** A `text` at the top (y 70): "Starts at 10 m/s · speeds up by 2 m/s every second · for 5 s". A straight road (thick muted `segment`, y 264, x 40–760). A car (`polygon` body, tone `accent`, with two `circle` wheels) at x 90–170, with `text` "10 m/s" above it. A faint copy of the car (alpha 0.35) at x 600–680 with "$v$ = ? m/s" above it (tone `unknown`). Under the road, an arrow (`segment`, y 305, tone `unknown`) from the first car to the faint one, with "$s$ = ? m" under it. At the bottom: `text` "How fast after 5 s? How far in those 5 s?" (tone `unknown`).

**Body:**

A car joins a highway at 10 m/s. The driver speeds up steadily: 2 m/s faster every second, for 5 seconds.

How fast is the car going at the end? And <b>how far does it go</b> in those 5 seconds? You could draw its velocity-time graph every time. Or you could find three equations that do it for you.

**Callout (concept):** We treat the car as a dot moving forwards along a straight road, speeding up at a steady rate. Steady acceleration is the one thing these equations need.

**Changes:** `+ road and car` · `+ the car 5 s later, faint` · `+ the two questions`

**Metrics:** v = ? · s = ? · a = 2 m/s²

### Step 2 · Five letters · insight

**Title:** Five letters for one straight line

**Scene:** The road and cars go. `axes` on the left (frame x 80–440, y 70–350; time 0–6 s, a tick every 1 s; velocity 0–30 m/s, a tick every 5 m/s), labelled "time (s)" and "velocity (m/s)". A straight `plot` line (tone `accent`) from (0 s, 10 m/s) to (5 s, 20 m/s), with `point`s at both ends. `text` "$u$ = 10 m/s" just under the start, "$v$ = ?" above the end. A `panel` on the right (x 470, title "The five letters"): "$u$: start velocity = 10 m/s", "$v$: end velocity = ?", "$a$: acceleration = 2 m/s²", "$t$: time = 5 s", "$s$: displacement = ?".

**Body:**

Here is the car's velocity-time graph. It starts at 10 m/s and climbs 2 m/s every second, so it is a straight line.

Physicists use the same five letters every time: <b>$u$</b> for the start velocity, <b>$v$</b> for the end velocity, <b>$a$</b> for the acceleration, <b>$t$</b> for the time and <b>$s$</b> for the displacement. We know three of them. We want the other two.

**Changes:** `− road and cars` · `+ velocity-time graph of the car` · `+ the five letters`

**Metrics:** v = ? · s = ? · a = 2 m/s²

### Step 3 · v = u + at · derive

**Title:** The slope gives the first equation

**Scene:** A slope triangle (dashed `segment`s, tone `blue`): across from (0 s, 10 m/s) to (5 s, 10 m/s), labelled "$t$ = 5 s" below; up to (5 s, 20 m/s), labelled "$v - u$" beside it. The `panel` changes to "Slope = acceleration": "$a = \dfrac{v - u}{t}$", "$at = v - u$", "$v = u + at$", "$v = 10 + 2 \times 5 = 20$ m/s". The end label becomes "$v$ = 20 m/s".

**Body:**

The slope is the acceleration: up ÷ across. Up is the change in velocity, $v - u$. Across is the time, $t$. So $a = \dfrac{v - u}{t}$.

Multiply both sides by $t$, then add $u$ to both sides: <b>$v = u + at$</b>. In words: end velocity = start velocity + the velocity you gained. For the car, $v = 10 + 2 \times 5 = 20$ m/s.

**Callout (tip):** Units check: $a \times t$ is $\text{m/s}^2 \times \text{s} = \text{m/s}$, a velocity, so it can be added to $u$.

**Changes:** `+ slope triangle` · `~ card: the slope, rearranged` · `~ "v = ?" → "v = 20 m/s"`

**Metrics:** v = 20 m/s · s = ? · a = 2 m/s²

### Step 4 · How far? · predict

**Title:** How far does the car go in 5 s?

**Scene:** The slope triangle goes. The area under the line, from 0 s to 5 s, is shaded (`polygon`, four corners, tone `unknown`) with "$s$ = ? m" inside. The `panel` "What we know": "$u$ = 10 m/s", "$v$ = 20 m/s", "$a$ = 2 m/s²", "$t$ = 5 s". After the reveal the shape turns tone `result` and reads "75 m".

**Body:**

The car went from 10 m/s to 20 m/s in 5 s. How far did it go?

After the reveal:

<b>75 m</b>. Its velocity rose steadily from 10 to 20 m/s, so its average velocity was 15 m/s, halfway between. $15\ \text{m/s} \times 5\ \text{s} = 75\ \text{m}$: the shaded area.

**Changes:** `− slope triangle` · `+ shaded area under the line` · `~ card: what we know` · `~ (after you answer) "? m" → "75 m"`

**Metrics:** v = 20 m/s · s = ? (after the answer: 75 m) · a = 2 m/s²

**Interaction:** `predict`: "In those 5 s the car goes…" Choices: (a) "50 m" (b) "75 m" ✔ (c) "100 m". Hint for (a): "50 m = 10 m/s × 5 s. That is how far it would go if it stayed at 10 m/s, but it sped up." Hint for (c): "100 m = 20 m/s × 5 s. That needs 20 m/s the whole time, but it only reached 20 m/s at the end."

### Step 5 · s = ut + ½at² · derive

**Title:** The area gives the second equation

**Scene:** The shaded shape splits in two: a rectangle (tone `blue`) from 0 to $u$ = 10 m/s labelled "$ut$ = 50 m", and a triangle on top (tone `accent`) labelled "25 m", with "$at$" beside its upright side. The `panel` "Area = displacement": "rectangle: $u \times t = ut$", "triangle: $\tfrac12 \times t \times at = \tfrac12 at^2$", "$s = ut + \tfrac12 at^2$", "$= 50 + 25 = 75$ m".

**Body:**

Cut the area into a rectangle and a triangle. The rectangle is $u$ high and $t$ wide: area $ut$. That is how far the car would go at its start velocity.

The triangle is $t$ wide and $v - u = at$ high: area $\tfrac12 \times t \times at = \tfrac12 at^2$. That is the extra distance from speeding up. Together: <b>$s = ut + \tfrac12 at^2$</b>. For the car: $50 + 25 = 75$ m.

**Changes:** `~ shaded area splits into a rectangle and a triangle` · `~ card: area of each piece`

**Metrics:** v = 20 m/s · s = 75 m · a = 2 m/s²

### Step 6 · v² = u² + 2as · derive

**Title:** The third equation needs no time

**Scene:** The two pieces join back into one shaded shape (tone `result`) labelled "75 m". The `panel` "No time needed": "$s = \tfrac12(u + v)\,t$", "$t = \dfrac{v - u}{a}$", "$s = \dfrac{(v + u)(v - u)}{2a}$", "$2as = v^2 - u^2$", "$v^2 = u^2 + 2as$", "$400 = 100 + 2 \times 2 \times 75$ ✓".

**Body:**

The area is also average velocity × time: $s = \tfrac12(u + v)\,t$. From the first equation, $t = \dfrac{v - u}{a}$. Put that in place of $t$, and the time disappears.

Multiplying out $(v + u)(v - u)$ gives $v^2 - u^2$, because the $uv$ parts cancel. So $2as = v^2 - u^2$, or <b>$v^2 = u^2 + 2as$</b>. Use it when nobody tells you the time.

**Changes:** `~ rectangle and triangle join into one area` · `~ card: removing the time`

**Metrics:** v = 20 m/s · s = 75 m · a = 2 m/s²

### Step 7 · Change the acceleration · explore

**Title:** All three agree, for any steady acceleration

**Scene:** As step 6, but the slider sets the acceleration (the start velocity stays 10 m/s and the time 5 s). The line, its end `point`, the shaded area and the `panel` "All three" update: "$v = u + at$ = 20 m/s", "$s = ut + \tfrac12 at^2$ = 75 m", "$v^2$ = 400 m²/s²", "$u^2 + 2as$ = 400 m²/s²".

**Body:**

Drag the slider to change the acceleration. A negative acceleration means the driver brakes, and the line slopes down.

Whatever you choose, $v^2$ and $u^2 + 2as$ always come out the same. At −2 m/s² the car stops at exactly 5 s, after 25 m.

**Callout (warn):** The three equations work only when the acceleration stays the same, so the velocity-time graph is one straight line. For the metro trip, which sped up, cruised and braked, use them one part at a time.

**Changes:** `+ acceleration slider` · `~ card: all three equations, live`

**Metrics:** v = 20 m/s · s = 75 m · a = 2 m/s² (live: −2 m/s² → 0 m/s, 25 m; 0 m/s² → 10 m/s, 50 m; 3 m/s² → 25 m/s, 87.5 m)

**Interaction:** `slider`: "Acceleration $a$ (m/s²)", −2 to 3 in steps of 0.5, starts at 2. The line, the end point, the shaded area, the card and all three metrics update.

### Step 8 · Pick the equation · technique

**Title:** A cyclist brakes: which equation?

**Scene:** The graph goes. On the left a `table` "Equation | Uses $t$?": "$v = u + at$ | yes", "$s = ut + \tfrac12 at^2$ | yes", "$v^2 = u^2 + 2as$ | no" (this row highlighted). On the right a `panel` "The cyclist": "$u$ = 8 m/s", "$v$ = 0 m/s (stops)", "$s$ = 16 m", "$a$ = ?", "$t$: not given, not asked". At the bottom: `text` "$a$ = ? m/s²" (tone `unknown`); after the answer: "$0 = 64 + 32a$, so $a = -2\ \text{m/s}^2$" (tone `result`).

**Body:**

A cyclist riding at 8 m/s brakes steadily and stops in 16 m. What is her acceleration?

Write down what you know, and what you want. The time is not given and not asked for, so <b>pick the equation without $t$</b>: $v^2 = u^2 + 2as$.

After the reveal:

$0^2 = 8^2 + 2 \times a \times 16$, so $0 = 64 + 32a$ and $a = -2\ \text{m/s}^2$. The minus sign means she is slowing down: she loses 2 m/s every second.

**Changes:** `− graph` · `+ the three equations: which uses t?` · `+ what we know about the cyclist` · `~ (after you answer) the working, a = −2 m/s²`

**Metrics:** v = 0 m/s · s = 16 m · a = ? (after the answer: −2 m/s²)

**Interaction:** `input`: "The cyclist's acceleration is … m/s²". Answer −2, tolerance 0. Hint for 2: "Right size, wrong sign. She is slowing down, so her acceleration is negative." Hint for −4 (or 4): "Remember the 2 in $2as$: $2 \times 16 = 32$, and $32a$ must cancel the 64." Hint for −0.5 (or 0.5): "Check the division: $32a = -64$, so $a = -64 \div 32$." Any other answer: "Put $v = 0$, $u = 8$ and $s = 16$ into $v^2 = u^2 + 2as$, then solve for $a$."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The table and cyclist go. The car's graph comes back with its rectangle and triangle, and a `panel` "Three equations" on the right: "$v = u + at$ (the slope)", "$s = ut + \tfrac12 at^2$ (the area)", "$v^2 = u^2 + 2as$ (no $t$)", "Steady acceleration only".

**Body:**

- <b>$v = u + at$</b>: from the slope. End velocity = start velocity + velocity gained.
- <b>$s = ut + \tfrac12 at^2$</b>: from the area, a rectangle plus a triangle.
- <b>$v^2 = u^2 + 2as$</b>: the time removed. Use it when $t$ is not given or asked.
- List $u$, $v$, $a$, $s$, $t$; pick the equation that leaves out the one you don't need.
- They work only for a steady acceleration. Slowing down means $a$ is negative.

**Callout (next):** Next: drop a ball and it speeds up by the same amount every second. That steady acceleration is 9.8 m/s², and these equations describe every fall.

**Changes:** `− table and cyclist` · `+ the car's graph` · `+ the three equations`

**Metrics:** v = 20 m/s · s = 75 m · a = 2 m/s²

## Recap

- $v = u + at$ (slope of the velocity-time graph).
- $s = ut + \tfrac12 at^2$ (area: rectangle + triangle).
- $v^2 = u^2 + 2as$ (time removed).
- Choose the equation without the quantity you neither know nor need.
- Only for constant acceleration; braking gives a negative $a$.

## Practice

1. A scooter at 4 m/s accelerates at 1.5 m/s² for 6 s. What is its final velocity? — **Answer:** 13 m/s — _Why:_ $v = u + at = 4 + 1.5 \times 6 = 4 + 9 = 13$ m/s.
2. A train starts from rest and accelerates at 0.5 m/s² for 20 s. How far does it go? — **Answer:** 100 m — _Why:_ $s = ut + \tfrac12 at^2 = 0 + \tfrac12 \times 0.5 \times 20^2 = 100$ m.
3. A car at 25 m/s brakes at −5 m/s² until it stops. How far does it travel while braking? — **Answer:** 62.5 m — _Why:_ no time given, so $v^2 = u^2 + 2as$: $0 = 625 + 2 \times (-5) \times s$, so $10s = 625$ and $s = 62.5$ m.
4. A ball rolls from rest down a slope with acceleration 2 m/s². How fast is it going after rolling 9 m? — **Answer:** 6 m/s — _Why:_ $v^2 = 0 + 2 \times 2 \times 9 = 36$, so $v = 6$ m/s.
5. A plane needs 70 m/s to take off. Starting from rest it accelerates at 2.5 m/s². How long must the runway be, and how long does the run take? — **Answer:** 980 m; 28 s — _Why:_ $70^2 = 0 + 2 \times 2.5 \times s$ gives $s = 4900 \div 5 = 980$ m; $70 = 0 + 2.5t$ gives $t = 28$ s (check: $\tfrac12 \times 2.5 \times 28^2 = 980$ m).

## Visuals needed

- `axes` + `plot` + `point`: the car's velocity-time graph (0–6 s, 0–30 m/s), a straight line from $u$ to $v$ that tilts with the acceleration slider.
- `polygon` with `frame`: the area under the line as one shape (four corners), or split into a rectangle and a triangle.
- `segment` (dashed): the slope triangle with "$t$" and "$v - u$" labels.
- `panel`: derivation cards; `table`: which equation uses $t$.
- `body` (future kit `physics-2d`): a car on a road with a faint "5 s later" copy. Until the kit exists: a `polygon` body with two `circle` wheels.

## Next up

`free-fall`: a falling ball has a steady acceleration of 9.8 m/s², so these three equations tell you how fast and how far it falls.
