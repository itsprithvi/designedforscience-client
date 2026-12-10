---
id: energy-in-shm
module: 11-oscillations-and-waves
title: Energy in an oscillator
summary: A block on a spring stops dead at each end, yet keeps going for ever. Follow its energy between the spring and the motion, and find the speed anywhere without a stopwatch.
level: intermediate
minutes: 10
requires: [simple-harmonic-motion, conservation-of-energy]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# Energy in an oscillator

## Why this matters

A swing, a guitar string and a car on its springs all stop for an instant at each end of their motion, then rush back. Nothing new is added, so where was the energy while they were stopped? Following the energy of an oscillator is often the quickest way to get its speed, and it explains why a bigger wobble carries so much more energy than you'd guess.

## Goals

1. Find the energy stored in a stretched spring as the area under its force-stretch graph (ticks at step 2)
2. Use $E = \tfrac12 kx^2$ for the energy in a spring (ticks at step 3)
3. Follow the energy between the elastic and kinetic stores, with the total fixed (ticks at step 4)
4. Find the speed anywhere from energy: $v = \omega\sqrt{A^2 - x^2}$ (ticks at step 6)
5. See that the energy grows as the amplitude squared (ticks at step 8)

## Misconceptions this lesson fixes

- **The work done is the final force times the distance** → the force grows from 0 to 5 N, so the work is the triangle under the graph, 0.25 J, not 0.5 J (step 2).
- **At the ends the block has no energy** → it is stopped, but all 0.25 J is in the stretched spring (step 4).
- **Halfway out, the energy is half stored and half moving** → halfway out stores only a quarter; half and half happens at 7.1 cm (step 5).
- **Twice the amplitude means twice the energy** → it means four times the energy, 1.0 J instead of 0.25 J (step 8).

## Metrics (HUD)

| key     | label    | meaning                                                  |
| ------- | -------- | -------------------------------------------------------- |
| x       | Position | displacement $x$ of the block from the middle, cm        |
| elastic | Elastic  | energy in the spring's elastic store, $\tfrac12 kx^2$, J |
| kinetic | Kinetic  | energy in the block's kinetic store, $\tfrac12 mv^2$, J  |
| speed   | Speed    | how fast the block is moving, m/s                        |

Model (as in `simple-harmonic-motion`): a 0.50 kg block on a smooth floor, spring $k = 50$ N/m, pulled to $A = 10$ cm and let go; friction, air and the spring's own mass are ignored. $\omega = 10$ rad/s, $T = 0.63$ s. Checked (python3): biggest force $50 \times 0.10 = 5$ N; work $\tfrac12 \times 0.10 \times 5 = 0.25$ J (wrong choices $5 \times 0.10 = 0.5$ J, $5 \times 10 = 50$); total $\tfrac12 \times 50 \times 0.10^2 = 0.25$ J $= \tfrac12 \times 0.5 \times 1.0^2$. Elastic $25x^2$ ($x$ in m), kinetic $0.25 - 25x^2$, speed $\sqrt{2 \times \text{kinetic} / 0.5}$: 0 cm → 0, 0.25 J, 1.0 m/s; 2 cm → 0.01, 0.24 J, 0.98 m/s; 5 cm → 0.0625 (0.063), 0.1875 (0.188) J, 0.87 m/s; 6 cm → 0.09, 0.16 J, 0.80 m/s; 8 cm → 0.16, 0.09 J, 0.60 m/s; 10 cm → 0.25, 0, 0. Half and half: $25x^2 = 0.125$, $x = 0.0707$ m = 7.1 cm (speed 0.71 m/s); halfway (5 cm) stores $0.0625 \div 0.25 = \tfrac14$. $v = \omega\sqrt{A^2 - x^2}$: 6 cm → $10\sqrt{0.01 - 0.0036} = 10 \times 0.08 = 0.80$ m/s. Over time: elastic $0.25\cos^2(10t)$, kinetic $0.25\sin^2(10t)$; each repeats every $T/2 = 0.314$ s (0.31 s); half and half at $t = 0.0785$ s. Amplitude 20 cm: $\tfrac12 \times 50 \times 0.2^2 = 1.0$ J, top speed 2.0 m/s, $\tfrac12 \times 0.5 \times 2^2 = 1.0$ J.

## Storyboard

### Step 1 · Stopped at the ends · problem

**Title:** Where is the energy when it stops?

**Scene:** Bottom left: the wall, floor, spring and 0.5 kg block from `simple-harmonic-motion`, pulled to +10 cm, with the ruler (y 280, ticks at −10, −5, 0, +5, +10 cm). Right: two empty energy bars (`rect` outlines, x 480–770, y 142 and y 207) named "Elastic (spring)" and "Kinetic (moving)", each with "? J" at its end (tone `unknown`), and under them "Total: ? J". Top left: `text` "stopped here" with a small arrow to the block, and "1.0 m/s here" over the middle of the ruler.

**Body:**

The 0.5 kg block is pulled to +10 cm on its 50 N/m spring and let go. It stops for an instant at each end. In the middle it moves at 1.0 m/s, as you found in the first lesson of this module.

So <b>where is its energy</b> when it stops, and how much does it have?

**Callout (concept):** Energy is held in stores. Here there are two: the <b>elastic</b> store of the stretched or squashed spring, and the <b>kinetic</b> store of the moving block.

**Changes:** `+ block on a spring, pulled to +10 cm` · `+ two empty energy bars` · `+ the question`

**Metrics:** x = +10 cm · elastic = ? · kinetic = ? · speed = 0 m/s

### Step 2 · Pulling it out · predict

**Title:** How much work does the pull take?

**Scene:** The bars and labels go. Right: `axes` (x 470–750, y 80–300) of force (0–6 N) against stretch (0–12 cm), with the line $F = kx$ from (0, 0) to (10 cm, 5 N) (tone `blue`), its end marked "5 N at 10 cm". Top left: `text` "You pull it out to 10 cm." and "The spring's pull grows from 0 to 5 N." After the reveal: the triangle under the line shaded (tone `result`) with "area = 0.25 J" inside.

**Body:**

To store energy in the spring, you pull the block slowly from 0 to 10 cm. Work is force × distance. But the force isn't fixed: by Hooke's law it grows from 0 at the start to $50 \times 0.10 = 5$ N at 10 cm. How much work do you do?

After the reveal:

<b>0.25 J.</b> When the force changes, the work is the <b>area under the force-distance graph</b>, just as distance is the area under a velocity-time graph. Here the area is a triangle: $\tfrac12 \times 0.10\ \text{m} \times 5\ \text{N} = 0.25$ J.

You only pulled with 5 N at the very end. On average you pulled with half of that, 2.5 N, over 0.10 m.

**Changes:** `− energy bars` · `+ graph of force against stretch` · `~ (after you answer) + the shaded area`

**Metrics:** x = +10 cm · elastic = ? · kinetic = 0 J · speed = 0 m/s (after the answer: elastic = 0.25 J)

**Interaction:** `predict`: "Pulling it out to 10 cm takes…" Choices: (a) "0.5 J: 5 N × 0.10 m" (b) "0.25 J" ✔ (c) "50 J: 5 N × 10 cm". Hint for (a): "5 N is the force only at the very end. At the start the spring hardly pulls at all." Hint for (c): "Work in joules needs newtons × metres. 10 cm is 0.10 m."

### Step 3 · Energy in a spring · derive

**Title:** $E = \tfrac12 kx^2$

**Scene:** The graph and shaded triangle stay; a smaller dashed triangle up to 5 cm (2.5 N) is added, labelled "0.063 J" inside it. The left texts are replaced by a `panel` titled "Energy in a spring" (x 40, y 40, w 400): "Force at stretch $x$: $F = kx$", "Work = area = $\tfrac12 \times x \times kx$", "$E = \tfrac12 kx^2$" (highlighted), "10 cm: $\tfrac12 \times 50 \times 0.10^2 = 0.25$ J", "5 cm: $\tfrac12 \times 50 \times 0.05^2 = 0.063$ J".

**Body:**

For any stretch $x$, the triangle has base $x$ and height $kx$. Its area is $\tfrac12 \times x \times kx$, so the energy stored in the spring is <b>$E = \tfrac12 kx^2$</b>. It is the same for a squash.

Because $x$ is squared, half the stretch stores only <b>a quarter</b> of the energy: 0.063 J at 5 cm against 0.25 J at 10 cm.

**Callout (insight):** Units check: $\frac{\text{N}}{\text{m}} \times \text{m}^2 = \text{N}\,\text{m} = \text{J}$. Energy, as it must be.

**Changes:** `− question texts` · `+ "energy in a spring" working` · `+ smaller triangle at 5 cm`

**Metrics:** x = +10 cm · elastic = 0.25 J · kinetic = 0 J · speed = 0 m/s

### Step 4 · The trade · explore

**Title:** From the spring to the motion and back

**Scene:** The graph and panel go. The energy bars return (scale: full bar = 0.25 J): "Elastic (spring)" (tone `blue`) and "Kinetic (moving)" (tone `accent`), each with its value, and "Total: 0.25 J" under them. The block sits at the slider's position on the ruler.

**Body:**

Move the block. Away from the middle, the spring holds energy, $\tfrac12 kx^2$. The rest is in the block's motion, $\tfrac12 mv^2$. <b>The total stays 0.25 J</b> everywhere: energy is never made or destroyed.

At the middle it is all kinetic: $\tfrac12 \times 0.5 \times v^2 = 0.25$ gives $v = 1.0$ m/s. At 6 cm the spring holds 0.09 J, leaving 0.16 J to move at 0.80 m/s.

**Callout (warn):** At the ends the block has no kinetic energy, but its energy isn't gone. All 0.25 J is in the stretched (or squashed) spring, ready to push it back.

**Changes:** `− graph and working` · `+ energy bars` · `+ position slider`

**Metrics:** x = +10 cm · elastic = 0.25 J · kinetic = 0 J · speed = 0 m/s (live: 6 cm → 0.09 J, 0.16 J, 0.80 m/s; 5 cm → 0.063 J, 0.188 J, 0.87 m/s; 0 → 0 J, 0.25 J, 1.0 m/s; −10 cm → 0.25 J, 0 J, 0 m/s)

**Interaction:** `slider`: position, −10 to +10 cm in steps of 1 cm (starts at +10). The block, the spring, the bars and the metrics update live.

### Step 5 · Half and half · predict

**Title:** Where is the energy shared equally?

**Scene:** The block goes (a "?" marker over the ruler instead). The bars show 0.125 J each. After the reveal: the block appears at +7.1 cm with "7.1 cm" over it (tone `result`), and a faint block (alpha 0.35) at +5 cm labelled "halfway: only $\tfrac14$ in the spring".

**Body:**

Somewhere between the middle and the end, the energy is shared equally: 0.125 J in the spring and 0.125 J in the motion. Where is the block then?

After the reveal:

<b>At 7.1 cm, not 5 cm.</b> Halfway out the spring holds only a quarter of the energy, because $x$ is squared. For half, $\tfrac12 kx^2 = 0.125$ J, so $x^2 = 0.005\ \text{m}^2$ and $x = 0.071$ m.

**Changes:** `− block` · `+ "?" marker` · `~ bars: half and half` · `~ (after you answer) + block at 7.1 cm and a faint one at 5 cm`

**Metrics:** x = ? · elastic = 0.125 J · kinetic = 0.125 J · speed = 0.71 m/s (after the answer: x = +7.1 cm)

**Interaction:** `predict`: "The energy is half in the spring, half in the motion, at…" Choices: (a) "5 cm, halfway out" (b) "7.1 cm" ✔ (c) "2.5 cm, a quarter of the way out". Hint for (a): "At 5 cm the spring holds $\tfrac12 \times 50 \times 0.05^2 = 0.063$ J: a quarter of 0.25 J, not half." Hint for (c): "Closer to the middle the spring holds even less. You need to go further out."

### Step 6 · The energy bowl · derive

**Title:** Speed from energy

**Scene:** The rig and bars go. Left: `axes` (x 60–400, y 60–330) of energy (0–0.3 J) against position (−10 to +10 cm). The curve $E = \tfrac12 kx^2$ (tone `blue`), a U shape, and a dashed line "total 0.25 J" across the top. At $x = 6$ cm a vertical bar split in two: blue from 0 to 0.09 J and orange from 0.09 to 0.25 J, named under the graph "elastic 0.09 J" (blue) and "kinetic 0.16 J" (orange). Right: a `panel` titled "Speed from energy" (x 430, w 340): "$\tfrac12 mv^2 + \tfrac12 kx^2 = \tfrac12 kA^2$", "$v^2 = \frac{k}{m}(A^2 - x^2)$", "$v = \omega\sqrt{A^2 - x^2}$" (highlighted), "6 cm: $10\sqrt{0.10^2 - 0.06^2} = 0.80$ m/s".

**Body:**

Draw the spring's energy against position and you get a <b>bowl</b>. The block is like a marble rolling in it: it climbs the side until the bowl's height reaches the total, 0.25 J, then rolls back.

At any point, kinetic = total − elastic. Write that out and solve for $v$: $v = \omega\sqrt{A^2 - x^2}$, with $\omega^2 = \frac{k}{m}$. At 6 cm, $v = 10 \times 0.08 = 0.80$ m/s. No stopwatch needed.

**Callout (tip):** At $x = 0$ this gives the top speed $v = \omega A$, and at $x = \pm A$ it gives 0, the two facts from the first lesson of this module.

**Changes:** `− rig and bars` · `+ energy bowl graph` · `+ "speed from energy" working`

**Metrics:** x = +6 cm · elastic = 0.09 J · kinetic = 0.16 J · speed = 0.8 m/s

### Step 7 · Over time · insight

**Title:** Each store fills and empties twice a cycle

**Scene:** The bowl and panel go. Wide `axes` (x 90–740, y 60–300) of energy (0–0.3 J) against time (0–0.63 s, one cycle). Curves: elastic $0.25\cos^2(10t)$ (tone `blue`, labelled "elastic"), kinetic $0.25\sin^2(10t)$ (tone `accent`, labelled "kinetic"), and their sum as a flat dashed line "total 0.25 J". Under the graph: `text` "one cycle: 0.63 s · each store repeats every 0.31 s".

**Body:**

Plot both stores against time over one cycle. The spring is full at both ends, $t = 0$ and $t = 0.31$ s, and the motion is fastest at the middle twice. So each store fills and empties <b>twice per cycle</b>, every 0.31 s.

The two curves always add up to the flat line. A pendulum does the same, trading between its gravitational and kinetic stores, like the swing in the energy lessons.

**Callout (concept):** Position repeats every 0.63 s, but energy repeats every 0.31 s: energy doesn't care which side the block is on.

**Changes:** `− bowl and working` · `+ energy against time over one cycle`

**Metrics:** x = +10 cm · elastic = 0.25 J · kinetic = 0 J · speed = 0 m/s

### Step 8 · A bigger pull · predict

**Title:** Twice the amplitude

**Scene:** The energy bowl returns, widened (x 90–740, y 60–330): position −20 to +20 cm, energy 0–1.1 J. The curve $\tfrac12 kx^2$ and the old total line at 0.25 J ("10 cm: 0.25 J") are shown; `text` "Now pull to 20 cm: total ? J" (tone `unknown`). After the reveal: a new dashed total line at 1.0 J ("20 cm: 1.0 J", tone `result`) meeting the curve at ±20 cm.

**Body:**

Now pull the block out to 20 cm instead of 10 cm and let go. How much energy does it have?

After the reveal:

<b>1.0 J, four times as much.</b> $\tfrac12 \times 50 \times 0.20^2 = 1.0$ J. Check with the motion: the top speed is now $\omega A = 2.0$ m/s, and $\tfrac12 \times 0.5 \times 2.0^2 = 1.0$ J.

**Callout (warn):** An oscillator's energy grows as the <b>square</b> of its amplitude. Twice the swing needs four times the energy, which is why big vibrations, like an earthquake's, carry so much.

**Changes:** `− time graph` · `+ wider energy bowl` · `~ (after you answer) + the 1.0 J line`

**Metrics:** x = +20 cm · elastic = ? · kinetic = 0 J · speed = 0 m/s (after the answer: elastic = 1 J)

**Interaction:** `predict`: "Pulled to 20 cm, the total energy is…" Choices: (a) "0.25 J: the same spring, the same energy" (b) "0.5 J: twice as far, twice the energy" (c) "1.0 J" ✔. Hint for (a): "You pull much further, and with a bigger force at the end, so you do more work." Hint for (b): "The force at the end is twice as big too, so the triangle is twice as wide and twice as tall."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The rig at +10 cm with its ruler on the left, beside a `panel` of rules (x 470, w 300).

**Body:**

- The energy in a spring is the area under its force-stretch graph: <b>$E = \tfrac12 kx^2$</b>.
- In SHM, energy trades between the elastic and kinetic stores; the <b>total stays $\tfrac12 kA^2$</b>.
- At the ends it is all elastic; in the middle it is all kinetic, $\tfrac12 mv_{max}^2$.
- Speed anywhere: $v = \omega\sqrt{A^2 - x^2}$. Half and half at $x = A/\sqrt2$, not $A/2$.
- Twice the amplitude stores <b>four times</b> the energy.

**Callout (next):** Next: real oscillators lose energy. Damping, and how a small push at the right moment builds a huge swing.

**Changes:** `− graph` · `+ rig at +10 cm` · `+ recap card`

**Metrics:** x = +10 cm · elastic = 0.25 J · kinetic = 0 J · speed = 0 m/s

## Recap

- Elastic energy $E = \tfrac12 kx^2$ (the area under $F = kx$).
- Total energy in SHM $= \tfrac12 kA^2 = \tfrac12 m v_{max}^2$, constant if nothing is lost.
- $\tfrac12 mv^2 + \tfrac12 kx^2 = \tfrac12 kA^2$ gives $v = \omega\sqrt{A^2 - x^2}$.
- Kinetic and potential energy each oscillate at twice the frequency of the motion.
- Energy ∝ amplitude²: equal shares at $x = A/\sqrt2$.

## Practice

1. A spring with $k = 200$ N/m is stretched by 0.10 m. How much energy does it store? — **Answer:** 1 J — _Why:_ $\tfrac12 \times 200 \times 0.10^2 = 1$ J.
2. The 0.5 kg block on the 50 N/m spring is at $x = 8$ cm while oscillating with amplitude 10 cm. Find the energy in each store and its speed. — **Answer:** elastic 0.16 J, kinetic 0.09 J, 0.60 m/s — _Why:_ $\tfrac12 \times 50 \times 0.08^2 = 0.16$ J; $0.25 - 0.16 = 0.09$ J; $v = \sqrt{2 \times 0.09 \div 0.5} = 0.6$ m/s.
3. A 0.2 kg mass on an 80 N/m spring oscillates with amplitude 5 cm. Find its total energy and top speed. — **Answer:** 0.1 J, 1.0 m/s — _Why:_ $\tfrac12 \times 80 \times 0.05^2 = 0.1$ J; $\tfrac12 \times 0.2 \times v^2 = 0.1$ gives $v = 1.0$ m/s (or $\omega A = 20 \times 0.05$).
4. An oscillator's amplitude is cut to a third. What happens to its energy? — **Answer:** it becomes $\tfrac19$ — _Why:_ energy ∝ $A^2$ and $(\tfrac13)^2 = \tfrac19$.
5. Arjun's gulel (catapult) has rubber with $k = 200$ N/m. He pulls it back 15 cm and fires a 20 g stone. Ignoring losses, how fast does the stone leave? — **Answer:** 15 m/s — _Why:_ stored $\tfrac12 \times 200 \times 0.15^2 = 2.25$ J; $\tfrac12 \times 0.020 \times v^2 = 2.25$ gives $v^2 = 225$, $v = 15$ m/s.

## Visuals needed

- `spring` + `body` (as in `simple-harmonic-motion`): zigzag `polygon` and `rect` block on a ruler.
- Energy bars (as in `conservation-of-energy`): outline and filled `rect`s with names and values, total under them.
- `axes` + `plot` + `polygon` (with `frame`): force against stretch with the shaded triangle; the energy bowl $\tfrac12 kx^2$ with total lines and a split vertical bar; energy against time.
- `panel`: energy in a spring; speed from energy; recap.

## Next up

`damping-and-resonance`: real oscillators leak energy into thermal stores; next you see how the swing dies away, and how small pushes in step with it build a huge swing.
