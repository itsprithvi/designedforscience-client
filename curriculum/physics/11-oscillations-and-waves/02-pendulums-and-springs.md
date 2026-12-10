---
id: pendulums-and-springs
module: 11-oscillations-and-waves
title: 'Pendulums and springs: what sets the period'
summary: A heavier load makes a spring bounce more slowly, but a heavier bob doesn't slow a pendulum at all. Find out why, and use a pendulum to measure gravity.
level: intermediate
minutes: 10
requires: [simple-harmonic-motion]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# Pendulums and springs: what sets the period

## Why this matters

An auto-rickshaw full of passengers bounces more slowly on its springs than an empty one. Yet a heavy bob on a pendulum swings in exactly the same time as a light one. Both are simple harmonic motion, so why does mass matter for one and not the other? Answering it gives you two of the most useful formulas in physics, and a way to weigh gravity itself with a piece of string.

## Goals

1. Show that a spring's period is $T = 2\pi\sqrt{m/k}$: heavier is slower, stiffer is faster (ticks at step 3)
2. Use $T = 2\pi\sqrt{m/k}$ for any mass and spring (ticks at step 4)
3. Show that a small pendulum swing is SHM with $T = 2\pi\sqrt{L/g}$, and why the mass cancels (ticks at step 5)
4. Predict that gravity changes a pendulum's period but not a spring's (ticks at step 6)
5. Know that the pendulum formula only works for small swings (ticks at step 7)
6. Measure $g$ by timing a pendulum (ticks at step 8)

## Misconceptions this lesson fixes

- **Mass never changes the period, as with a pendulum** → four times the mass on a spring doubles its period, 0.63 s → 1.26 s (step 2).
- **Four times the mass means four times the period** → the period grows with the square root of the mass, so it only doubles (steps 2–3).
- **A heavier bob swings more slowly** → the pull back and the mass both grow with $m$, so the mass cancels (step 5).
- **Gravity can't matter, only the string's length** → on the Moon the same pendulum takes 4.97 s (step 6).
- **$T = 2\pi\sqrt{L/g}$ works for any swing** → at 60° the swing takes 2.15 s, not 2.01 s (step 7).

## Metrics (HUD)

| key  | label           | meaning                                                       |
| ---- | --------------- | ------------------------------------------------------------- |
| mass | Mass            | the block's (or bob's) mass, kg                               |
| ts   | Spring period   | time for one full cycle of the block on the spring, s         |
| tp   | Pendulum period | time for one full swing (out and back) of the 1 m pendulum, s |
| g    | Gravity         | the strength of gravity $g$ where the pendulum hangs, m/s²    |

Model (as in `simple-harmonic-motion`): block on a smooth floor, spring $k = 50$ N/m; friction, air and the spring's own mass are ignored. Pendulum: a 1 m string, a small bob, small swings, $g = 9.8\ \text{m/s}^2$ (Moon 1.6 m/s²). Checked (python3): $T = 2\pi\sqrt{m/k}$: 0.5 kg → 0.6283 s (0.63 s); 2 kg → 1.2566 s (1.26 s); wrong choices 4 × 0.63 = 2.51 s, 0.63 ÷ 2 = 0.31 s. Slider ends: 0.25 kg, 200 N/m → 0.222 s (0.22 s); 2 kg, 25 N/m → 1.777 s (1.78 s); 2 kg, 200 N/m → 0.63 s. Pendulum: $2\pi\sqrt{1/9.8} = 2.0071$ s (2.01 s), $\omega = \sqrt{9.8} = 3.13$ rad/s; "spring constant" $mg/L = 0.5 \times 9.8 \div 1 = 4.9$ N/m for a 0.5 kg bob; at $x = 0.10$ m ($\theta = 0.1$ rad = 5.7°) the true pull back is $4.9\sin(0.1) = 0.489$ N against $4.9 \times 0.1 = 0.49$ N. Moon: $2\pi\sqrt{1/1.6} = 4.967$ s (4.97 s), $\sqrt{9.8/1.6} = 2.47$; wrong choice $2.01 \times 9.8/1.6 = 12.3$ s. Big swings (exact period ÷ small-swing period, from the elliptic integral): 10° → 1.0019 (2.01 s), 15° → 1.0043, 30° → 1.0174 (2.04 s), 60° → 1.0732 (2.15 s), 90° → 1.1803 (2.37 s); $\sin\theta$ against $\theta$ in radians: 10° 0.174 vs 0.175 (0.5% less), 30° 0.500 vs 0.524 (4.5%), 60° 0.866 vs 1.047 (17%), 90° 1.000 vs 1.571 (36%). Lab: $L = 0.80$ m, $T = 2\pi\sqrt{0.8/9.8} = 1.7952$ s, 20 swings 35.90 s; $35.9 \div 20 = 1.795$ s; $g = 4\pi^2 \times 0.80 \div 1.795^2 = 9.802$ (9.8 m/s²). Wrong answers: not squaring $T$: 17.6; $2\pi$ instead of $4\pi^2$: 1.56; using 35.9 s: 0.0245.

## Storyboard

### Step 1 · Two oscillators · problem

**Title:** Why does mass matter for one and not the other?

**Scene:** Bottom left: the wall, smooth floor, spring and block from `simple-harmonic-motion` (wall x 60, floor y 400, block 50 × 50 at +10 cm, centre x 400, labelled "0.5 kg"; `text` "k = 50 N/m" above the spring). `text` "one cycle: 0.63 s" (tone `result`) at (270, 300). Right: a ceiling (`segment`, y 50, x 540–740) and a 1 m pendulum (scale 250 units per metre) from a pin at (640, 50), pulled out 10 cm (5.7°), bob (`counter`, r 16) with "0.5 kg" beside it, faint ghost and dashed path; "1 m" beside the string; `text` "one swing: 2.01 s" (tone `result`) under it. Top left: `text` "What sets the period?" (size 24) and "mass? · stiffness? · length? · gravity?" (tone `unknown`).

**Body:**

You have met two oscillators. The 0.5 kg block on its spring takes 0.63 s per cycle. A 1 m pendulum takes 2.01 s per swing, and in the first lesson of the course you found that its bob's mass makes no difference.

Both are simple harmonic motion. So what sets each <b>period</b>, the time for one full cycle?

**Callout (concept):** We still ignore friction and air, and the spring's own mass. Small swings only, for now.

**Changes:** `+ block on a spring` · `+ 1 m pendulum` · `+ the question`

**Metrics:** mass = 0.5 kg · ts = 0.63 s · tp = 2.01 s · g = 9.8 m/s²

### Step 2 · A heavier load · predict

**Title:** Four times the mass on the spring

**Scene:** The pendulum and question go. The block grows to 79 × 79 (4 times the volume) and reads "2 kg". Above the rig: `axes` (x 90–730, y 50–240) of position (−12 to +12 cm) against time (0–2 s), with the 0.5 kg curve $x = 10\cos(10t)$ (tone `blue`). Right of the block: `text` "0.5 kg: T = 0.63 s" (tone `blue`) and "2 kg: T = ? s" (tone `unknown`). After the reveal: a second curve (tone `accent`) $x = 10\cos(5t)$, and "2 kg: T = 1.26 s" (tone `result`).

**Body:**

Load the same spring with 2 kg instead of 0.5 kg: four times the mass. An auto-rickshaw filling up with passengers does this to its springs. Pull it to 10 cm and let go. How long is one cycle now?

After the reveal:

<b>1.26 s: twice as long, not four times.</b> The same spring pulls with the same force at each position, but four times the mass gets only a quarter of the acceleration. It moves more slowly, so each cycle takes longer.

A quarter of the acceleration gives half the speed, not a quarter. The next step shows why the period only doubles.

**Changes:** `− pendulum and question` · `~ block: 0.5 kg → 2 kg` · `+ graph of the 0.5 kg block` · `~ (after you answer) + the 2 kg curve`

**Metrics:** mass = 2 kg · ts = ? · tp = 2.01 s · g = 9.8 m/s² (after the answer: ts = 1.26 s)

**Interaction:** `predict`: "With 2 kg on the spring, one cycle takes…" Choices: (a) "0.63 s: mass doesn't change the period, as with a pendulum" (b) "2.51 s: four times the mass, four times as long" (c) "1.26 s: twice as long" ✔ (d) "0.31 s: heavier, so it hits harder and moves faster". Hint for (a): "A pendulum's pull grows with its mass. A spring's doesn't: it pulls with $kx$, whatever is on the end." Hint for (b): "It does get a quarter of the acceleration, but speed and time don't scale the same way. Think of $T = 2\pi/\omega$ with $\omega^2 = k/m$." Hint for (d): "The spring's force doesn't depend on the mass. The same force on more mass gives less acceleration."

### Step 3 · Why the square root · derive

**Title:** The spring's period: $T = 2\pi\sqrt{m/k}$

**Scene:** The graph goes; the 2 kg block stays. Right: a `panel` titled "Spring period" (x 450, w 320): "Spring: $a = -\frac{k}{m}x$", "SHM: $a = -\omega^2 x$", "So $\omega^2 = \frac{k}{m}$", "$T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{m}{k}}$" (highlighted), "2 kg: $2\pi\sqrt{2/50} = 1.26$ s". Top left: `text` "mass × 4 → period × 2" and "stiffness × 4 → period ÷ 2".

**Body:**

In the last lesson you found the spring's rule, $a = -\frac{k}{m}x$, and the rule of SHM, $a = -\omega^2 x$. They are the same rule when $\omega^2 = \frac{k}{m}$.

The period is one turn of the circle, $T = \frac{2\pi}{\omega}$, so <b>$T = 2\pi\sqrt{\frac{m}{k}}$</b>. For 2 kg: $2\pi\sqrt{2 \div 50} = 2\pi \times 0.2 = 1.26$ s.

Mass is under the square root: four times the mass gives $\sqrt{4} = 2$ times the period. A <b>stiffer</b> spring (bigger $k$) gives a shorter period.

**Callout (insight):** Units check: $\sqrt{\frac{\text{kg}}{\text{N/m}}} = \sqrt{\frac{\text{kg}\cdot\text{m}}{\text{kg}\cdot\text{m/s}^2}} = \sqrt{\text{s}^2} = \text{s}$. A time, as it must be.

**Changes:** `− graph` · `+ "spring period" working` · `+ the two patterns`

**Metrics:** mass = 2 kg · ts = 1.26 s · tp = 2.01 s · g = 9.8 m/s²

### Step 4 · Try any spring · explore

**Title:** Heavier is slower, stiffer is faster

**Scene:** The panel and patterns go. The graph comes back (time 0–2 s), with the 0.5 kg, 50 N/m curve faint and dashed for comparison and the chosen block's curve $x = 10\cos(\omega t)$ solid (tone `accent`). The block's label shows the mass; `text` "k = … N/m" above the spring, and the spring's zigzag is drawn thicker for a stiffer spring. Right of the block: `text` "$T = 2\pi\sqrt{m/k}$" and "= 0.63 s" (tone `result`).

**Body:**

Change the mass and the stiffness. Watch the curve squeeze or stretch along the time axis, while its height, the amplitude, stays 10 cm.

Doubling the mass and doubling $k$ together gives the <b>same period</b>: only the ratio $m/k$ matters. Car makers use this. A heavy truck gets stiff springs so that it doesn't bounce slowly and sickeningly.

**Callout (tip):** To halve the period, you need four times the stiffness, or a quarter of the mass.

**Changes:** `− working` · `+ graph with the 0.5 kg curve for comparison` · `+ mass and stiffness sliders`

**Metrics:** mass = 0.5 kg · ts = 0.63 s · tp = 2.01 s · g = 9.8 m/s² (live: 2 kg, 50 N/m → 1.26 s; 0.25 kg, 200 N/m → 0.22 s; 2 kg, 25 N/m → 1.78 s; 2 kg, 200 N/m → 0.63 s)

**Interaction:** `slider`: two controls. "Mass (kg)" 0.25 to 2 in steps of 0.25 (starts at 0.5); "Stiffness k (N/m)" 25 to 200 in steps of 25 (starts at 50). The block label, the spring, the curve, the period and the metrics update live.

### Step 5 · The pendulum · derive

**Title:** Why a pendulum is like a spring

**Scene:** The spring, block and graph go. Left: a ceiling (y 40, x 130–350) and the 1 m pendulum from a pin at (240, 40), string 260 units, pulled to 20° (drawn large to show the arrows). Bob (`counter`, r 16, accent). An `angle` arc at the pin labelled "θ". A dashed `arc` from the lowest point to the bob labelled "x". On the bob: a weight arrow (`segment`, arrow, red) straight down labelled "$mg$", and its part along the path (`segment`, arrow, red, dashed) pointing back towards the middle, labelled "$mg\sin\theta$". Right: a `panel` titled "Pendulum period" (x 430, w 340): "Pull back: $F = -mg\sin\theta$", "Small swings: $\sin\theta \approx \theta = \frac{x}{L}$", "$F = -\frac{mg}{L}\,x$: spring, $k = \frac{mg}{L}$", "$\omega^2 = \frac{k}{m} = \frac{mg}{Lm} = \frac{g}{L}$", "$T = 2\pi\sqrt{\frac{L}{g}} = 2\pi\sqrt{\frac{1}{9.8}} = 2.01$ s" (highlighted).

**Body:**

Gravity pulls the bob straight down with its weight, $mg$. The string takes the part along the string. The part along the bob's path, <b>$mg\sin\theta$</b>, pulls it back towards the middle.

For small swings, $\sin\theta$ is almost exactly the angle in radians, $\frac{x}{L}$. So the pull back is $\frac{mg}{L}x$: proportional to $x$, like a spring with $k = \frac{mg}{L}$. That is SHM.

Now the mass is in the pull <b>and</b> in the thing being moved, so it cancels: $\omega^2 = \frac{g}{L}$ and $T = 2\pi\sqrt{\frac{L}{g}} = 2.01$ s.

**Callout (warn):** A heavier bob does not swing more slowly. Twice the mass gets twice the pull back, so it has exactly the same acceleration, like heavy and light things falling together.

**Changes:** `− spring, block and graph` · `+ pendulum pulled to 20°` · `+ weight and its part along the path` · `+ "pendulum period" working`

**Metrics:** mass = 0.5 kg · ts = 0.63 s · tp = 2.01 s · g = 9.8 m/s²

### Step 6 · On the Moon · predict

**Title:** Take the pendulum to the Moon

**Scene:** The arrows and panel go; the pendulum shrinks (pin (240, 70), string 190 units) and hangs pulled to 10°, "1 m" beside the string. Right: a `table` (x 450): "Where | g | One swing", "Earth | 9.8 m/s² | 2.01 s", "Moon | 1.6 m/s² | ? s". After the reveal "? s" → "4.97 s" (tone `result`), and under the table `text` "Spring on the Moon: 0.63 s" and "(no $g$ in $2\pi\sqrt{m/k}$)" (tone `muted`).

**Body:**

On the Moon, gravity is much weaker: $g = 1.6\ \text{m/s}^2$ instead of 9.8 m/s². An astronaut sets up the same 1 m pendulum. How long does one swing take?

After the reveal:

<b>4.97 s.</b> Weaker gravity gives a weaker pull back, so the bob speeds up more gently. $T = 2\pi\sqrt{1 \div 1.6} = 4.97$ s. Gravity is 6.1 times weaker, and $\sqrt{6.1} = 2.47$, so the swing takes 2.47 times as long.

The block on its spring would still take 0.63 s on the Moon. A spring's pull doesn't come from gravity.

**Changes:** `− arrows and working` · `~ pendulum smaller` · `+ Earth and Moon table` · `~ (after you answer) "? s" → "4.97 s"` · `~ (after you answer) + the spring on the Moon`

**Metrics:** mass = 0.5 kg · ts = 0.63 s · tp = ? · g = 1.6 m/s² (after the answer: tp = 4.97 s)

**Interaction:** `predict`: "On the Moon, one swing takes…" Choices: (a) "2.01 s: only the length matters" (b) "12.3 s: gravity is 6.1 times weaker, so 6.1 times as long" (c) "4.97 s" ✔. Hint for (a): "The pull back is $mg\sin\theta$. With weaker $g$ the pull is weaker, so the swing is slower." Hint for (b): "$g$ is under a square root in $T = 2\pi\sqrt{L/g}$, so the time grows by $\sqrt{6.1}$, not 6.1."

### Step 7 · Big swings · explore

**Title:** Only for small swings

**Scene:** The table goes. The pendulum (pin (240, 70), string 190 units) is pulled out to the chosen angle, with its ghost on the other side and the dashed path between. Right: `text` readouts "pulled out to 60° = 1.05 rad", "$\sin\theta = 0.87$: 17% less than $\theta$", "one swing: 2.15 s" (tone `accent`) and "formula says 2.01 s" (tone `muted`).

**Body:**

The formula used $\sin\theta \approx \theta$. Pick bigger and bigger swings and compare the two.

At 10° they agree to 0.5% and the swing takes 2.01 s. At 60°, $\sin\theta$ is 17% smaller than $\theta$: the pull back is weaker than the spring-like rule says, so the swing is <b>slower</b>, 2.15 s.

**Callout (warn):** $T = 2\pi\sqrt{L/g}$ is only for small swings. Below about 15° it is better than 0.5%. Big swings take longer, so a big swing isn't quite SHM.

**Changes:** `− table` · `+ swing-size choices` · `+ $\sin\theta$ and period readouts`

**Metrics:** mass = 0.5 kg · ts = 0.63 s · tp = 2.01 s · g = 9.8 m/s² (live: 10° → 2.01 s; 30° → 2.04 s; 60° → 2.15 s; 90° → 2.37 s)

**Interaction:** `toggle`: "10°", "30°", "60°", "90°" (starts at 60°). The pendulum, its ghost and path, and the readouts and metric update. Readouts: 10° = 0.17 rad, $\sin\theta = 0.17$, 0.5% less, 2.01 s; 30° = 0.52 rad, 0.50, 4.5% less, 2.04 s; 60° = 1.05 rad, 0.87, 17% less, 2.15 s; 90° = 1.57 rad, 1.00, 36% less, 2.37 s.

### Step 8 · Measure g · technique

**Title:** Weigh gravity with a piece of string

**Scene:** The pendulum swings 10° again, now 0.80 m long (string 152 units), "0.80 m" beside it. Right: `text` "20 full swings: 35.9 s" (size 20) and a `panel` titled "Find g" (x 450, w 320): "One swing: $T = 35.9 \div 20 = 1.795$ s", "$T = 2\pi\sqrt{L/g}$, so $g = \frac{4\pi^2 L}{T^2}$", "$g = \ ?$". After the answer the last line reads "$g = 4\pi^2 \times 0.80 \div 1.795^2 = 9.8\ \text{m/s}^2$" (highlighted).

**Body:**

This is a classic school experiment. Riya hangs a bob on a 0.80 m string and times 20 full swings: 35.9 s. Timing 20 swings and dividing makes her reaction time matter 20 times less.

Square $T = 2\pi\sqrt{L/g}$ and rearrange: $g = \frac{4\pi^2 L}{T^2}$. Work out $g$ from her numbers.

After the answer:

<b>$g = 9.8\ \text{m/s}^2$.</b> A string, a weight and a stopwatch measure the pull of the whole Earth.

**Changes:** `− big-swing readouts` · `~ string: 1 m → 0.80 m` · `+ timing and "find g" working`

**Metrics:** mass = 0.5 kg · ts = 0.63 s · tp = 1.80 s · g = ? (after the answer: g = 9.8 m/s²)

**Interaction:** `input`: "g = … m/s²". Answer 9.8, tolerance 0.1. Hint for 17.6: "Square the period: divide by $1.795^2$, not by 1.795." Hint for 1.56: "The top is $4\pi^2 L$, not $2\pi L$: squaring $2\pi$ gives $4\pi^2$." Hint for 0.0245 or 0.02: "Use the time for one swing, 1.795 s, not for all 20." Any other answer: "Work out $4\pi^2 \times 0.80$, then divide by $1.795 \times 1.795$."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The pendulum (1 m, 10°) on the left, beside a `panel` of rules (x 430, w 340).

**Body:**

- A spring: $\omega^2 = \frac{k}{m}$, so <b>$T = 2\pi\sqrt{m/k}$</b>. Heavier is slower; stiffer is faster.
- Four times the mass gives twice the period: the mass is under a square root.
- A pendulum's pull back is $mg\sin\theta \approx \frac{mg}{L}x$, so small swings are SHM with <b>$T = 2\pi\sqrt{L/g}$</b>.
- The bob's mass cancels; gravity doesn't. On the Moon a pendulum is slower, a spring isn't.
- Big swings take longer. Timing a pendulum measures $g = \frac{4\pi^2 L}{T^2}$.

**Callout (next):** Next: where is the energy as the block swings back and forth?

**Changes:** `− lab working` · `~ string back to 1 m` · `+ recap card`

**Metrics:** mass = 0.5 kg · ts = 0.63 s · tp = 2.01 s · g = 9.8 m/s²

## Recap

- Spring: $T = 2\pi\sqrt{m/k}$; the period grows as $\sqrt{m}$ and falls as $1/\sqrt{k}$.
- Simple pendulum, small swings: restoring force $\approx (mg/L)x$, so $T = 2\pi\sqrt{L/g}$, independent of mass and amplitude.
- A pendulum's period depends on $g$; a spring's does not.
- The pendulum formula needs $\sin\theta \approx \theta$ (below about 15°); bigger swings are slower.
- $g = 4\pi^2 L/T^2$ from a timed pendulum.

## Practice

1. A 1 kg mass hangs on a spring with $k = 100$ N/m. Find its period. — **Answer:** 0.63 s — _Why:_ $2\pi\sqrt{1/100} = 2\pi \times 0.1 = 0.628$ s.
2. A block takes 0.8 s per cycle on a spring. You replace it with one of 4 times the mass. Find the new period. — **Answer:** 1.6 s — _Why:_ $T \propto \sqrt{m}$ and $\sqrt{4} = 2$, so $0.8 \times 2 = 1.6$ s.
3. Find the period of a 2.25 m playground swing (treat it as a simple pendulum). — **Answer:** 3.0 s — _Why:_ $2\pi\sqrt{2.25/9.8} = 2\pi \times 0.479 = 3.01$ s.
4. How long must a pendulum be for one full swing to take exactly 2 s? — **Answer:** about 0.99 m — _Why:_ $L = gT^2/4\pi^2 = 9.8 \times 4 \div 39.48 = 0.993$ m.
5. In the lab, a 1.20 m pendulum makes 20 full swings in 44.0 s. Find $g$. Would a heavier bob change your answer? — **Answer:** 9.79 m/s² (about 9.8); no — _Why:_ $T = 44.0 \div 20 = 2.20$ s; $g = 4\pi^2 \times 1.20 \div 2.20^2 = 47.37 \div 4.84 = 9.79\ \text{m/s}^2$. The mass cancels, so the bob doesn't matter.

## Visuals needed

- `spring` + `body` (as in `simple-harmonic-motion`): open zigzag `polygon` from the wall to a `rect` block; the zigzag's line width grows with $k$; the block's side grows with the cube root of its mass (50 units for 0.5 kg, 79 for 2 kg).
- `pendulum` (as in `what-is-physics`): ceiling `segment`, pin and bob `counter`s, string `segment`, faint ghost and dashed `arc` path; ids stay fixed so the string length and angle tween.
- `force` arrows on the bob: weight $mg$ straight down and its part along the path, `segment`s with arrows; `angle` for $\theta$ at the pin; dashed `arc` for $x$.
- `axes` + `plot`: position against time for the 0.5 kg reference and the chosen block.
- `table`: Earth and Moon. `panel`s: spring period, pendulum period, find $g$, recap.

## Next up

`energy-in-shm`: the block keeps swapping speed for stretch; next you follow its energy between the spring and the motion, and find that the total never changes.
