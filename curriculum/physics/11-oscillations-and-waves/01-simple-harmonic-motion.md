---
id: simple-harmonic-motion
module: 11-oscillations-and-waves
title: 'Simple harmonic motion: the shadow of a circle'
summary: A block bouncing on a spring and the shadow of a ball going round a circle move in exactly the same way. Find out why, and what it means for every oscillation.
level: intermediate
minutes: 10
requires: [circular-motion, hookes-law]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# Simple harmonic motion: the shadow of a circle

## Why this matters

A guitar string, a child on a swing, a car bouncing on its springs, the atoms in a crystal: all of them go back and forth. Most of these wobbles follow one simple rule, and that rule turns out to be the shadow of something going round a circle. Learn it once and you understand them all.

## Goals

1. Describe the restoring force: it grows with the displacement and points back to the middle (ticks at step 2)
2. Say where an oscillating block is fastest and where it stops (ticks at step 3)
3. See that the block moves exactly like the shadow of a ball going round a circle (ticks at step 4)
4. Show that both obey $a = -\omega^2 x$, the rule of simple harmonic motion (ticks at step 5)
5. Read amplitude, period and frequency from $x = A\cos\omega t$ (ticks at step 6)

## Misconceptions this lesson fixes

- **It moves fastest at the ends, where the spring pulls hardest** → it stops at the ends and is fastest in the middle, where the force is zero (step 3).
- **The force is biggest in the middle, where it moves fastest** → the force is zero in the middle and biggest at the ends (step 2).
- **A bigger oscillation takes longer** → twice the amplitude gives the same period; the block moves twice as fast (step 7).
- **Every back-and-forth motion is simple harmonic** → only when the force is proportional to the displacement and points back to the middle (step 6).

## Metrics (HUD)

| key   | label    | meaning                                                       |
| ----- | -------- | ------------------------------------------------------------- |
| x     | Position | displacement $x$ of the block from the middle (right = +), cm |
| force | Force    | force of the spring on the block (right = +), newtons         |
| speed | Speed    | how fast the block is moving, m/s                             |
| time  | Time     | time since the block was let go, seconds                      |

Model: a 0.50 kg block on a smooth floor, spring $k = 50$ N/m, pulled to $x = +10$ cm and let go; friction and the spring's own mass are ignored. So $a = -(k/m)x = -100x$, $\omega = \sqrt{100} = 10$ rad/s, $T = 2\pi/10 = 0.628$ s (0.63 s), $f = 1/T = 1.59$ Hz, top speed $\omega A = 10 \times 0.10 = 1.0$ m/s, biggest force $50 \times 0.10 = 5.0$ N, biggest acceleration $\omega^2 A = 10$ m/s². Position $x = 10\cos(10t)$ cm; speed at position $x$: $v = \omega\sqrt{A^2 - x^2}$, e.g. $x = 5$ cm → 0.87 m/s. Checked angles: 60° → $x = 5.0$ cm, $t = 0.105$ s; 90° → $x = 0$, $t = 0.157$ s; 180° → $x = -10$ cm, $t = 0.314$ s.

## Storyboard

### Step 1 · A block on a spring · problem

**Title:** How does a bouncing block move?

**Scene:** Bottom left: a wall (`segment`, thick, x 60, y 330–400) and a smooth floor (`segment`, y 400, x 60–480). A spring (`polygon`, open zigzag, y 372) joins the wall to a block (`polygon` square, 50 × 50, accent, labelled "0.5 kg"). A ruler (`segment`, y 290, x 200–400, scale 10 units per cm) with ticks at −10, −5, 0, +5, +10 cm and labels "−10 cm", "0", "+10 cm" under it. The block is pulled out to +10 cm (centre x 400). Right: `text` "Pull it to +10 cm and let go." / "Where is it at each moment?" and a big "$x(t) = \ ?$" (tone `unknown`).

**Body:**

A 0.5 kg block sits on a smooth floor, joined to a wall by a spring. You pull it 10 cm to the right and let go. It slides back and forth, again and again.

Where is the block at each moment? We want a rule for its position $x$ at any time $t$.

**Callout (concept):** We ignore friction, so it never stops. Real springs slow down slowly; a later lesson adds that back.

**Changes:** `+ wall, floor and spring` · `+ 0.5 kg block, pulled to +10 cm` · `+ ruler` · `+ the question`

**Metrics:** x = +10 cm · force = −5 N · speed = ? · time = 0 s

### Step 2 · The spring pulls back · explore

**Title:** The restoring force

**Scene:** As step 1, without the question. A force arrow (`segment`, arrow, red, y 328) starts at the block's centre and points back towards 0; its length is 15 units per newton. Right: a `panel` titled "Hooke's law" (x 490, w 280): "$x = +10\ \text{cm} = 0.10\ \text{m}$", "$F = -kx = -50 \times 0.10 = -5\ \text{N}$", "$a = F/m = -5 \div 0.5 = -10\ \text{m/s}^2$". The slider moves the block; the arrow and panel follow.

**Body:**

The middle, $x = 0$, is where the spring is neither stretched nor squashed. The distance from there is the <b>displacement</b> $x$, positive to the right.

Drag the block. The spring always pulls it <b>back towards the middle</b>, and twice as far gives twice the force. This is Hooke's law, $F = -kx$, with $k = 50$ N/m. The minus sign means "back towards the middle".

**Callout (tip):** Dividing by the mass: $a = -\frac{k}{m}x = -100\,x$. The acceleration is always proportional to the displacement, and opposite to it.

**Changes:** `− the question` · `+ force arrow` · `+ Hooke's law working` · `+ position slider`

**Metrics:** x = +10 cm · force = −5 N · speed = ? · time = 0 s (live: +5 cm → −2.5 N; 0 → 0 N; −10 cm → +5 N)

**Interaction:** `slider`: position, −10 to +10 cm in steps of 1 cm (starts at +10). The block, the arrow, the panel and the metrics update live.

### Step 3 · Fastest where? · predict

**Title:** Where does it move fastest?

**Scene:** The block back at +10 cm, the panel gone. Right: `text` "Let go from +10 cm." After the reveal: a strobe of seven faint blocks' centres (`counter`s on the ruler) at equal time steps of $T/12$ (0.052 s): +10, +8.7, +5, 0, −5, −8.7, −10 cm. They are crowded at the ends and spread out in the middle. `text` "one dot every 0.052 s" under them and "top speed 1.0 m/s at $x = 0$" (tone `result`).

**Body:**

The spring pulls hardest at the ends and not at all in the middle. So where is the block moving fastest?

After the reveal:

<b>In the middle.</b> All the way from +10 cm to 0 the spring pulls it forward, so it keeps speeding up. Past the middle the spring pulls backwards, so it slows down and stops at −10 cm.

The dots show where the block is at equal time steps. They are far apart in the middle (fast) and bunched at the ends (slow, then stopped). The top speed is 1.0 m/s.

**Changes:** `− panel` · `~ (after you answer) + strobe dots at equal time steps`

**Metrics:** x = +10 cm · force = −5 N · speed = ? · time = 0 s (after the answer: x = 0 · force = 0 N · speed = 1.0 m/s · time = 0.16 s)

**Interaction:** `predict`: "The block moves fastest…" Choices: (a) "at the ends, where the spring pulls hardest" (b) "in the middle, where the spring doesn't pull at all" ✔ (c) "at the same speed all the way across". Hint for (a): "At each end the block has to stop for an instant to turn round. A big force there means a big change in speed, not a big speed." Hint for (c): "It must stop at each end to turn round, so its speed can't stay the same."

### Step 4 · The shadow · explore

**Title:** A ball going round a circle

**Scene:** Above the ruler: a turntable circle (`circle`, centre (300, 145), radius 100 = 10 cm) with a ball (`counter`, blue) on its rim at angle $\theta$, measured from the right. A dashed `segment` falls straight down from the ball to its shadow (`counter`, dark, small) on the ruler. The block below sits at the shadow's $x$. Small `text` "light from above" with two short down arrows at top left. An `angle` arc at the centre shows $\theta$. Right: `text` readouts "turned $\theta$ = 60°", "shadow at $x = 5.0$ cm", "block at $x = 5.0$ cm". The slider turns the ball; the shadow and block move together.

**Body:**

A ball goes round a circle of radius 10 cm at a steady rate: <b>10 radians every second</b>, so one turn ($2\pi$ rad) takes 0.63 s. Light shines straight down, so the ball's shadow falls on the ruler.

Turn the ball. The shadow slides back and forth between +10 cm and −10 cm, and the block on the spring is <b>exactly under it</b> every moment, if both start at +10 cm together.

**Callout (concept):** The shadow's position is $x = A\cos\theta$, with $A = 10$ cm. At 60°, $x = 10 \cos 60° = 5$ cm.

**Changes:** `+ circle with a ball` · `+ shadow on the ruler` · `+ angle slider`

**Metrics:** x = +10 cm · force = −5 N · speed = 0 m/s · time = 0 s (live: 60° → +5.0 cm, −2.5 N, 0.87 m/s, 0.10 s; 90° → 0, 0 N, 1.0 m/s, 0.16 s; 180° → −10 cm, +5 N, 0, 0.31 s)

**Interaction:** `slider`: angle turned, 0–360° in steps of 15° (starts at 0). The ball, the dashed line, the shadow, the block, the readouts and the metrics update live.

### Step 5 · Same rule · derive

**Title:** Why the shadow obeys the spring's rule

**Scene:** Ball fixed at 60°. A red arrow (`segment`, arrow) from the ball towards the centre, labelled "$10\ \text{m/s}^2$" (just outside the circle). Its across part (`segment`, arrow, dashed) from the ball pointing left, labelled "$-5\ \text{m/s}^2$" above it. Right: a `panel` titled "Same rule" (x 470, w 300): "Circle: $a = \omega^2 A = 10^2 \times 0.10 = 10\ \text{m/s}^2$", "Across: $a_x = -\omega^2 A\cos\theta = -\omega^2 x$", "Spring: $a = -\frac{k}{m}x = -100\,x$", "Same when $\omega^2 = \frac{k}{m} = 100$".

**Body:**

Anything going round a circle at steady speed is always accelerating <b>towards the centre</b>, by $\omega^2 A$ (you met this with circular motion). Here that is $10^2 \times 0.10 = 10\ \text{m/s}^2$.

The shadow only feels the across part of that arrow. At 60°, $x = 5$ cm and the across part is $-5\ \text{m/s}^2$. In general it is $a_x = -\omega^2 x$.

That is the spring's rule, $a = -100\,x$, with $\omega^2 = 100$. Same rule, same start, so <b>the same motion</b>.

**Callout (insight):** Units check: $\omega^2$ has units $(\text{rad/s})^2 = \text{s}^{-2}$, and $k/m$ has units $\frac{\text{N/m}}{\text{kg}} = \frac{\text{kg m/s}^2}{\text{m kg}} = \text{s}^{-2}$. They match.

**Changes:** `+ acceleration arrow towards the centre` · `+ its across part` · `+ "same rule" working`

**Metrics:** x = +5 cm · force = −2.5 N · speed = 0.87 m/s · time = 0.10 s

### Step 6 · The graph · insight

**Title:** Simple harmonic motion

**Scene:** Ball at 0° and block at +10 cm on the left. Right: `axes` (x 490–770, y 60–300): time 0–1.26 s across, $x$ from −20 to +20 cm up. A `plot` of $x = 10\cos(10t)$ cm for two full cycles. Labels: a double arrow (`segment`, both ends) from 0 to the first peak labelled "$A = 10$ cm", a double arrow along the time axis over one cycle labelled "$T = 0.63$ s". Under the graph: `text` "$x = A\cos\omega t$".

**Body:**

Any motion with $a = -\omega^2 x$ is called <b>simple harmonic motion</b> (SHM). Its graph is a cosine curve: $x = A\cos\omega t$.

The <b>amplitude</b> $A$ is the biggest displacement, 10 cm. The <b>period</b> $T$ is the time for one full cycle, one turn of the circle: $T = \frac{2\pi}{\omega} = \frac{2\pi}{10} = 0.63$ s. The <b>frequency</b> is cycles per second: $f = \frac{1}{T} = 1.59$ Hz. $\omega$ is called the angular frequency.

**Callout (concept):** Not every back-and-forth is SHM. A ball bouncing on the floor isn't: gravity pulls it down with the same force wherever it is. SHM needs a force proportional to $x$, pointing back to the middle.

**Changes:** `− arrows and working` · `+ graph of $x$ against time` · `+ amplitude and period labels`

**Metrics:** x = +10 cm · force = −5 N · speed = 0 m/s · time = 0 s

### Step 7 · A bigger pull · predict

**Title:** Pull it out twice as far

**Scene:** The circle and block go; the graph widens (x 90–740, y 60–330). The 10 cm curve stays; a `text` "Now let go from +20 cm: period ?" (tone `unknown`). After the reveal, a second `plot` (accent) of $x = 20\cos(10t)$ cm appears, crossing zero at the same times as the first, with `text` "both: $T = 0.63$ s" (tone `result`).

**Body:**

Now pull the block out to +20 cm and let go. What happens to the period, the time for one full cycle?

After the reveal:

<b>The period stays 0.63 s.</b> Twice as far to go, but the spring pulls twice as hard, so the block moves twice as fast. Its top speed is now 2.0 m/s.

On the circle: a circle twice as big, turning at the same 10 rad/s, still takes 0.63 s per turn. The period depends only on $\omega$, not on $A$.

**Callout (warn):** Many people expect a bigger swing to take longer. In SHM it doesn't: the period doesn't depend on the amplitude. That is why springs and small pendulum swings keep good time.

**Changes:** `− circle and block` · `~ graph widens` · `~ (after you answer) + the 20 cm curve`

**Metrics:** x = +20 cm · force = −10 N · speed = 0 m/s · time = 0 s

**Interaction:** `predict`: "With a 20 cm pull, one cycle takes…" Choices: (a) "1.26 s: twice as far, twice as long" (b) "0.31 s: a harder pull, so half the time" (c) "0.63 s: the same as before" ✔. Hint for (a): "It does go twice as far, but the force is twice as big too, so it moves twice as fast." Hint for (b): "The bigger force makes it go faster, but it also has twice as far to travel."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The circle, ball, shadow and block at 0° on the left, beside a `panel` of rules.

**Body:**

- A spring pulls back with $F = -kx$: proportional to the displacement, towards the middle.
- That gives $a = -\omega^2 x$, the rule of <b>simple harmonic motion</b>.
- SHM is the <b>shadow of steady circular motion</b>: $x = A\cos\omega t$.
- Fastest in the middle (top speed $\omega A$), stopped at the ends, where the force is biggest.
- Period $T = 2\pi/\omega$, frequency $f = 1/T$. The period <b>doesn't depend on the amplitude</b>.

**Callout (next):** Next: what sets $\omega$? Pendulums and springs, and why $\omega^2 = k/m$.

**Changes:** `− graph` · `+ circle and block` · `+ recap card`

**Metrics:** x = +10 cm · force = −5 N · speed = 0 m/s · time = 0 s

## Recap

- Restoring force proportional to displacement → $a = -\omega^2 x$ → simple harmonic motion.
- SHM is the projection (shadow) of uniform circular motion: $x = A\cos\omega t$.
- Speed is greatest at $x = 0$ ($v_{max} = \omega A$); acceleration is greatest at $x = \pm A$ ($a_{max} = \omega^2 A$).
- $T = 2\pi/\omega$, $f = 1/T$; for a spring, $\omega^2 = k/m$.
- The period does not depend on the amplitude.

## Practice

1. A block oscillates between $x = -6$ cm and $x = +6$ cm. What is its amplitude? — **Answer:** 6 cm — _Why:_ the amplitude is the biggest distance from the middle, not the full 12 cm from end to end.
2. A block makes 20 full oscillations in 12.6 s. Find its period and frequency. — **Answer:** $T = 0.63$ s, $f = 1.59$ Hz — _Why:_ $12.6 \div 20 = 0.63$ s; $1 \div 0.63 = 1.59$ Hz.
3. The 0.5 kg block on the 50 N/m spring is at $x = +4$ cm. Find the force on it and its acceleration. — **Answer:** 2 N and 4 m/s², both towards the middle — _Why:_ $F = 50 \times 0.04 = 2$ N; $a = 2 \div 0.5 = 4\ \text{m/s}^2$ (or $100 \times 0.04$).
4. A ball goes round a circle of radius 5 cm, 2 turns every second. Describe its shadow's motion. — **Answer:** SHM with amplitude 5 cm and period 0.5 s — _Why:_ the amplitude is the radius; one turn takes $1 \div 2 = 0.5$ s, which is one cycle.
5. The block has amplitude 10 cm and period 0.63 s, with top speed 1.0 m/s. You pull it out to 15 cm instead. Find the new period and top speed. — **Answer:** 0.63 s and 1.5 m/s — _Why:_ the period doesn't depend on the amplitude; top speed $\omega A = 10 \times 0.15 = 1.5$ m/s.

## Visuals needed

- `spring` (for kit `physics-2d`): a zigzag coil from a wall to a block that stretches as the block moves. Until the kit exists: an open `polygon` zigzag recomputed for each position.
- `body`: the block, a `polygon` square with a mass label.
- `circle` + `counter` + dashed `segment`: the turntable, the ball and its shadow on the ruler; `angle` for $\theta$.
- `force` arrows: `segment` with arrow, length proportional to the force (15 units per newton).
- `trail`: strobe dots of the block's position at equal time steps (`counter`s, faint).
- `axes` + `plot`: $x$ against $t$ for $A = 10$ cm and $A = 20$ cm, with double-arrow labels for $A$ and $T$.
- `panel`: Hooke's law working; "same rule" working; recap rules.

## Next up

`pendulums-and-springs`: you know SHM is set by $\omega$; next you find what decides $\omega$ for a spring ($\omega^2 = k/m$) and for a pendulum, and test it.
