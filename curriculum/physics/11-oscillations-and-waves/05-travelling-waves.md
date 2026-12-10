---
id: travelling-waves
module: 11-oscillations-and-waves
title: 'The wave equation: y = A sin(kx − ωt)'
summary: Every bit of a shaken rope does simple harmonic motion, a little later than its neighbour. Put that into one line of maths and you can say where every bit of the rope is at every moment.
level: intermediate
minutes: 10
requires: [simple-harmonic-motion, wave-speed]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# The wave equation: y = A sin(kx − ωt)

## Why this matters

You have met waves as crests and troughs rolling along, with $v = f\lambda$. But a wave on a rope is thousands of little bits, each bobbing up and down. One short formula tells you the height of every bit at every moment, which way the wave goes and how fast. Engineers use it for guitar strings, earthquakes and radio signals, and the next lessons build on it: waves adding up, standing waves and beats.

## Goals

1. Describe a frozen photo of a wave as $y = A\sin kx$, with $k = 2\pi/\lambda$ (ticks at step 2)
2. See that each bit of the rope does SHM with $\omega = 2\pi/T$ (ticks at step 3)
3. Show that a shape sliding along at speed $v$ gives $y = A\sin(kx - \omega t)$, with $v = \omega/k$ (ticks at step 4)
4. Tell which way a wave travels from the sign in its equation (ticks at step 5)
5. Find the phase difference between two points on a wave (ticks at step 6)
6. Read $A$, $\lambda$, $f$ and $v$ from a wave's equation (ticks at step 7)

## Misconceptions this lesson fixes

- **The bits of rope travel along at the wave speed** → each bit only moves up and down; its top speed here is 0.63 m/s while the wave moves at 2 m/s (step 3).
- **A plus sign in $kx + \omega t$ means the wave goes forwards, to the right** → it goes to the left: the crest has to move to smaller $x$ to keep $kx + \omega t$ the same (step 5).
- **$k$ is the wavelength** → $k$ is the number of radians of the wave in each metre, $2\pi/\lambda$; a long wave has a small $k$ (step 2).

## Metrics (HUD)

| key    | label               | meaning                                                   |
| ------ | ------------------- | --------------------------------------------------------- |
| lambda | Wavelength λ        | distance from one crest to the next, m                    |
| k      | Wave number k       | radians of the wave in each metre, $2\pi/\lambda$, rad/m  |
| omega  | Angular frequency ω | radians of each bit's SHM in each second, $2\pi/T$, rad/s |
| v      | Wave speed v        | how fast the crests move along, m/s                       |

Rope model (steps 1–6, 8), checked with python3: an 8 m rope, amplitude $A = 0.20$ m, wavelength $\lambda = 4$ m, period $T = 2$ s ($f = 0.5$ Hz). So $k = 2\pi/4 = 1.571$ rad/m (1.57), $\omega = 2\pi/2 = 3.142$ rad/s (3.14), $v = \omega/k = 2.0$ m/s $= f\lambda = 0.5 \times 4$. Height $y = 0.20\sin(1.57x - 3.14t)$ m. At $t = 0$ crests at $x = 1$ m and 5 m, troughs at 3 m and 7 m; the crest that starts at 1 m is at $x = 1 + 2t$. The ribbon at $x = 1$ m: $y = 0.20\sin(\pi/2 - \pi t) = 0.20\cos(\pi t)$ m: 0 s → +20 cm, 0.25 s → +14.1 cm, 0.5 s → 0, 1 s → −20 cm, 1.5 s → 0, 2 s → +20 cm; its top speed $A\omega = 0.20 \times 3.14 = 0.63$ m/s. Step 5: $y = 0.20\sin(1.57x + 3.14t)$ at $t = 0.5$ s is $0.20\cos(1.57x)$, crests at 0, 4 and 8 m: the crest from 5 m is at 4 m (moved 1 m left in 0.5 s, 2 m/s). Step 6: phase difference $\varphi = kd = 90°$ per metre: 0.5 m → 45°, 1 m → 90°, 2 m → 180°, 3 m → 270°, 4 m → 360°; B lags A by $d/v$ = 0.25 s per 0.5 m. Wire (step 7): $y = 0.004\sin(15.7x - 3140t)$: $A = 4$ mm, $\lambda = 2\pi/15.7 = 0.400$ m, $f = 3140/2\pi = 499.7$ Hz (500 Hz), $v = 3140/15.7 = 200$ m/s exactly; check $f\lambda = 500 \times 0.40 = 200$ m/s; top speed of a bit $A\omega = 0.004 \times 3140 = 12.6$ m/s. Wrong-answer values: $k/\omega = 0.005$, $k\omega = 49\,298$. Practice: $2\pi/2 = 3.14$ m, $10/2\pi = 1.59$ Hz, $10/2 = 5$ m/s; $2\pi/0.5 = 12.6$ rad/m; $6/3 = 2$ m/s; $2\pi \times 0.25 = \pi/2$ rad; $\lambda = 10/5 = 2$ m, $k = \pi = 3.14$ rad/m, $\omega = 10\pi = 31.4$ rad/s, $A\omega = 0.03 \times 31.4 = 0.94$ m/s.

## Storyboard

### Step 1 · A shaken rope · problem

**Title:** One formula for the whole rope?

**Scene:** An 8 m rope (`plot` on a frame x 80–720 for 0 to 8 m, 80 units per metre; $y$ from −0.4 to +0.4 m over y 140–300, so heights are drawn 2.5 times bigger than real). A dashed rest line at y 220. A hand (`rect`, dark) at the left end; the rope carries on past the right edge to the gatepost. The rope at $t = 0$: $y = 0.20\sin(1.57x)$, crests at 1 m and 5 m. Arrow above: "wave travels this way →". Under the rope: "crests 4 m apart · one shake every 2 s · 20 cm high". At the top a big "$y(x, t) = \ ?$" (tone `unknown`).

**Body:**

Riya ties a long rope to a gatepost and shakes her end up and down, steadily, once every 2 s. Waves roll along the rope: crests 4 m apart and 20 cm high.

Each bit of rope has its own height $y$, which changes with time. Can one formula give the height of <b>every bit at every moment</b>?

**Callout (concept):** $y(x, t)$ means "the height at the place $x$ along the rope, at the time $t$". It depends on both where you look and when.

**Changes:** `+ the rope and the hand` · `+ crests 4 m apart` · `+ the question`

**Metrics:** lambda = ? · k = ? · omega = ? · v = ?

### Step 2 · Freeze it · insight

**Title:** A photo of the wave: y = A sin kx

**Scene:** The rope frozen at $t = 0$, without the question. Under the rope, a second row of tick labels at 0, 1, 2, 3, 4 m: "0", "$\frac{\pi}{2}$", "$\pi$", "$\frac{3\pi}{2}$", "$2\pi$" (tone `blue`), with "$kx$ (rad)" at the left. A double arrow above the first wave, from 1 m to 5 m: "λ = 4 m" (tone `result`). At the top: "$y = A\sin kx$".

**Body:**

Take a photo of the rope. Its shape is a sine curve: $y = A\sin kx$, with amplitude $A = 0.20$ m. A sine repeats every $2\pi$ radians (one full turn).

So one wavelength along the rope must be $2\pi$ radians of the sine: $k\lambda = 2\pi$. That gives the <b>wave number</b> $k = \frac{2\pi}{\lambda} = \frac{2\pi}{4} = 1.57$ rad/m: the radians of wave in each metre.

**Callout (tip):** $k$ is not a length. A long wavelength means few radians per metre, so a small $k$. Doubling $\lambda$ halves $k$.

**Changes:** `− the question` · `+ angle labels $kx$ under the rope` · `+ wavelength arrow`

**Metrics:** lambda = 4 m · k = 1.57 rad/m · omega = ? · v = ?

### Step 3 · One bit of rope · explore

**Title:** Each bit does simple harmonic motion

**Scene:** The angle labels and the λ arrow go. A red ribbon (`counter`, r 9, tone `error`) tied at $x = 1$ m, with its dashed up-and-down path from +20 cm to −20 cm, labelled "ribbon". A clock at the top: "$t$ = 0 s". Under the rope two readouts: "ribbon: $y$ = +20 cm" (tone `error`) and "the crest has moved 0 m" (tone `accent`). A small arrow (`segment`, accent) marks the crest that started at 1 m. The time slider moves the rope; the ribbon goes up and down while the marked crest moves right.

**Body:**

Now watch one place: the ribbon, 1 m along. Drag the time. The ribbon starts at the top, goes down and comes back up: it does the <b>simple harmonic motion</b> of the last lessons, $y = A\cos\omega t$, the shadow of a circle.

Riya's hand makes one shake in $T = 2$ s, and so does every bit of the rope. So $\omega = \frac{2\pi}{T} = \frac{2\pi}{2} = 3.14$ rad/s, the same for every bit.

**Callout (warn):** The ribbon never moves along the rope. Its top speed is $A\omega = 0.20 \times 3.14 = 0.63$ m/s, straight up or down. The crest moves along at 2 m/s. These are two different speeds.

**Changes:** `− angle labels and wavelength arrow` · `+ red ribbon at 1 m` · `+ marked crest` · `+ time slider`

**Metrics:** lambda = 4 m · k = 1.57 rad/m · omega = 3.14 rad/s · v = ? (the same at every time)

**Interaction:** `slider`: time, 0–2 s in steps of 0.25 s (starts at 0). The rope, the hand, the ribbon, the crest marker, the clock and the readouts update: 0 s → +20 cm, crest moved 0 m; 0.25 s → +14.1 cm, 0.5 m; 0.5 s → 0 cm, 1 m; 1 s → −20 cm, 2 m; 1.5 s → 0 cm, 3 m; 2 s → +20 cm, 4 m.

### Step 4 · Slide the photo · derive

**Title:** Why y = A sin(kx − ωt)

**Scene:** The rope shrinks to the left (frame x 40–420 for 0 to 8 m). A faint ghost of the rope at $t = 0$ (alpha 0.35) and the solid rope at $t = 0.5$ s, slid 1 m to the right. A short arrow above from the ghost crest at 1 m to the new crest at 2 m: "$vt$ = 1 m". Right: a `panel` titled "Slide the shape" (x 430, w 346): "At $t = 0$: $y = A\sin kx$", "Slide by $vt$: put $x - vt$ for $x$", "$y = A\sin(kx - kvt)$", "$kv = \frac{2\pi}{\lambda} \times f\lambda = 2\pi f = \omega$", "$y = A\sin(kx - \omega t)$", "$v = \frac{\omega}{k} = \frac{3.14}{1.57} = 2$ m/s".

**Body:**

The whole shape slides along without changing. After a time $t$ it has moved a distance $vt$. The crest that was at $x = 1$ m is now where $x - vt = 1$, so we <b>put $x - vt$ in place of $x$</b>.

That gives $y = A\sin k(x - vt) = A\sin(kx - kvt)$. And $kv = \frac{2\pi}{\lambda} \times f\lambda = 2\pi f$, which is $\omega$. So the travelling wave is <b>$y = A\sin(kx - \omega t)$</b>, and its speed is $v = \omega/k$.

**Callout (insight):** Units check: $\omega/k$ has units $\frac{\text{rad/s}}{\text{rad/m}} = \text{m/s}$. And $v = \omega/k$ is $v = f\lambda$ in disguise: $\frac{2\pi f}{2\pi/\lambda} = f\lambda = 0.5 \times 4 = 2$ m/s.

**Changes:** `− ribbon, clock and slider` · `~ rope moves left` · `+ ghost rope at 0 s, rope at 0.5 s` · `+ the working`

**Metrics:** lambda = 4 m · k = 1.57 rad/m · omega = 3.14 rad/s · v = 2 m/s

### Step 5 · Plus or minus? · predict

**Title:** Which way does this wave go?

**Scene:** The panel goes; the rope fills the stage again at $t = 0$ with the hand. At the top: "$y = 0.20\sin(1.57x + 3.14t)$" (tone `unknown`). After the reveal: a faint ghost at $t = 0$ and the solid rope at $t = 0.5$ s, slid 1 m to the left; an arrow above from the crest at 5 m to the crest at 4 m; under the rope: "moves left at 2 m/s" (tone `result`).

**Body:**

Here is a wave with a plus sign: $y = 0.20\sin(1.57x + 3.14t)$. At $t = 0$ it looks exactly like Riya's wave. Which way does it travel?

After the reveal:

<b>To the left, at 2 m/s.</b> Follow a crest: it sits where $1.57x + 3.14t$ has a fixed value. As $t$ grows, $x$ must shrink to keep the total the same. So the crest moves to smaller $x$.

The speed is still $\omega/k = 2$ m/s. The sign only sets the direction: $kx - \omega t$ goes towards $+x$, $kx + \omega t$ towards $-x$.

**Changes:** `− panel` · `~ rope fills the stage` · `+ the new equation` · `~ (after you answer) the rope at 0.5 s and the direction`

**Metrics:** lambda = 4 m · k = 1.57 rad/m · omega = 3.14 rad/s · v = ? (after the reveal: v = 2 m/s, to the left)

**Interaction:** `predict`: "The wave $y = 0.20\sin(1.57x + 3.14t)$ travels…" Choices: (a) "to the right, because plus means forwards" (b) "to the left, at 2 m/s" ✔ (c) "to the right, but faster" (d) "nowhere: it only moves up and down". Hint for (a): "Follow a crest. If $t$ goes up, what must $x$ do to keep $1.57x + 3.14t$ the same?" Hint for (c): "The speed is $\omega/k$, and neither number changed. Only the sign did." Hint for (d): "The pattern still moves: at a later time the crest is somewhere else. Find where."

### Step 6 · In step or not? · explore

**Title:** Phase difference between two points

**Scene:** Back to $y = 0.20\sin(1.57x - 3.14t)$ (the top equation in tone `ink`). Two ribbons: A at 1 m (`counter`, tone `error`, label "A") and B at $1 + d$ m (`counter`, tone `blue`, label "B"), each with a dashed up-and-down path. A double arrow under the rope from A to B: "$d$ = 2 m". Under the rope, readouts: "$\varphi = kd = 1.57 \times 2 = 3.14$ rad = 180°" and "B moves opposite to A" (tone `result`). Two sliders: the distance $d$ and the time $t$.

**Body:**

Two points on the same wave both do SHM, with the same $A$ and $\omega$. But B is further along, so the wave reaches it later: B does what A did $d/v$ seconds earlier.

The <b>phase difference</b> is how far apart they are in the cycle: $\varphi = kd = \frac{2\pi d}{\lambda}$. Here that is 90° for every metre. Try $d = 2$ m: half a wavelength, 180°, so B is down when A is up. At $d = 4$ m, one whole wavelength, they move <b>in step</b> again.

**Callout (concept):** Points a whole number of wavelengths apart are in phase (in step). Points half a wavelength apart, or 1½, 2½…, are in antiphase (opposite). You need this for the next lesson, when two waves meet.

**Changes:** `~ back to the minus sign` · `+ ribbons A and B` · `+ phase difference readout` · `+ distance and time sliders`

**Metrics:** lambda = 4 m · k = 1.57 rad/m · omega = 3.14 rad/s · v = 2 m/s

**Interaction:** `slider` (two controls): distance $d$ from A to B, 0.5–4 m in steps of 0.5 m (starts at 2 m); time, 0–2 s in steps of 0.25 s (starts at 0). The rope, both ribbons, the arrow and the readouts update: 0.5 m → 45°, "B is ⅛ of a cycle behind A"; 1 m → 90°, "a quarter cycle behind"; 2 m → 180°, "opposite to A"; 3 m → 270°, "three quarters of a cycle behind"; 4 m → 360°, "in step with A".

### Step 7 · Read an equation · technique

**Title:** A wave on a steel wire

**Scene:** The rope goes. Left: a long tight wire (`plot` on a frame x 40–400 for 0 to 0.8 m, two wavelengths, heights not to scale) with a note under it: "heights not to scale". Above it: "$y = 0.004\sin(15.7x - 3140t)$" (SI units: metres and seconds). Right: a `panel` titled "Read the equation" (x 430, w 340): "$A = 0.004$ m $= 4$ mm", "$\lambda = \frac{2\pi}{k} = \frac{6.28}{15.7} = 0.40$ m", "$f = \frac{\omega}{2\pi} = \frac{3140}{6.28} = 500$ Hz", and, after the answer, "$v = \frac{\omega}{k} = \frac{3140}{15.7} = 200$ m/s" and "check: $f\lambda = 500 \times 0.40 = 200$ m/s".

**Body:**

A wave travels along a long, tight steel wire. Its equation is $y = 0.004\sin(15.7x - 3140t)$, with $x$ and $y$ in metres and $t$ in seconds. Compare it with $y = A\sin(kx - \omega t)$: $A = 0.004$ m, $k = 15.7$ rad/m and $\omega = 3140$ rad/s.

The panel turns $k$ into the wavelength and $\omega$ into the frequency. Now find the speed of the wave. It travels towards $+x$, because of the minus sign.

After the answer:

<b>$v = \omega/k = 200$ m/s</b>, and $f\lambda$ agrees. Each bit of the wire moves much more slowly: its top speed is $A\omega = 0.004 \times 3140 = 12.6$ m/s.

**Changes:** `− the rope` · `+ the wire and its equation` · `+ the working` · `~ (after you answer) + the speed`

**Metrics:** lambda = 0.40 m · k = 15.7 rad/m · omega = 3140 rad/s · v = ? (after the answer: v = 200 m/s)

**Interaction:** `input`: "Speed of the wave, in m/s:" Answer 200 (tolerance 2). Hints: 0.005 → "That is $k \div \omega$. Speed is $\omega \div k$: it comes out in m/s." · 49298 → "You multiplied $\omega$ by $k$. Divide $\omega$ by $k$ instead." · 0.4 → "That is the wavelength. Multiply it by the frequency, or work out $\omega \div k$." · 500 → "That is the frequency. Multiply it by the wavelength, 0.40 m." Other: "Use $v = \omega/k$ with $\omega = 3140$ and $k = 15.7$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Riya's rope at $t = 0$ on the left (frame x 40–420), with the hand, beside a `panel` of rules.

**Body:**

- A photo of a wave is $y = A\sin kx$, with <b>wave number</b> $k = 2\pi/\lambda$.
- Each bit does SHM with <b>angular frequency</b> $\omega = 2\pi/T$, but never travels along.
- A shape sliding at speed $v$: put $x - vt$ for $x$. So <b>$y = A\sin(kx - \omega t)$</b>, with $v = \omega/k = f\lambda$.
- $kx - \omega t$ travels towards $+x$; $kx + \omega t$ towards $-x$.
- Two points $d$ apart have a <b>phase difference</b> $\varphi = kd = 2\pi d/\lambda$.

**Callout (next):** Next: what happens when two waves meet on the same rope? They add up, and sometimes cancel.

**Changes:** `− the wire and its working` · `+ the rope` · `+ recap card`

**Metrics:** lambda = 4 m · k = 1.57 rad/m · omega = 3.14 rad/s · v = 2 m/s

## Recap

- $y = A\sin(kx - \omega t)$ is a sine wave travelling towards $+x$; $kx + \omega t$ travels towards $-x$.
- $k = 2\pi/\lambda$ (rad/m), $\omega = 2\pi/T = 2\pi f$ (rad/s), $v = \omega/k = f\lambda$.
- Each bit of the medium does SHM with amplitude $A$ and angular frequency $\omega$; its top speed $A\omega$ is not the wave speed.
- Phase difference between points $d$ apart: $\varphi = 2\pi d/\lambda$.

## Practice

1. A wave is $y = 0.05\sin(2x - 10t)$ in SI units. Find its amplitude, wavelength, frequency and speed. — **Answer:** 0.05 m, 3.14 m, 1.59 Hz, 5 m/s — _Why:_ $\lambda = 2\pi/2 = 3.14$ m; $f = 10/2\pi = 1.59$ Hz; $v = \omega/k = 10/2 = 5$ m/s.
2. A wave has a wavelength of 0.5 m. What is its wave number $k$? — **Answer:** 12.6 rad/m — _Why:_ $k = 2\pi/\lambda = 6.28/0.5 = 12.6$ rad/m.
3. Which way, and how fast, does $y = 0.1\sin(3x + 6t)$ travel? — **Answer:** towards $-x$ at 2 m/s — _Why:_ the plus sign means $-x$; $v = \omega/k = 6/3 = 2$ m/s.
4. Two points on a wave with $\lambda = 1$ m are 0.25 m apart. What is their phase difference? — **Answer:** $\pi/2$ rad (90°) — _Why:_ $\varphi = 2\pi d/\lambda = 2\pi \times 0.25/1 = \pi/2$; a quarter of a wavelength is a quarter of a cycle.
5. A wave on a rope has amplitude 3 cm, frequency 5 Hz and speed 10 m/s, travelling towards $+x$. Write its equation, and find the top speed of a bit of the rope. — **Answer:** $y = 0.03\sin(3.14x - 31.4t)$; 0.94 m/s — _Why:_ $\lambda = v/f = 2$ m, so $k = 2\pi/2 = 3.14$ rad/m; $\omega = 2\pi \times 5 = 31.4$ rad/s; top speed $A\omega = 0.03 \times 31.4 = 0.94$ m/s, far less than 10 m/s.

## Visuals needed

- `wave` (for kit `physics-2d`): a transverse wave $y = A\sin(kx \mp \omega t)$ on a rope at a given time, with a hand, ghost copies at an earlier time, and marked bits. Until the kit exists: `plot` on a `Frame`, `rect` for the hand, `counter`s for the ribbons.
- `segment` arrows: the crest marker, "$vt$" shift arrow, $d$ double arrow, λ double arrow.
- `text`: angle labels $kx$ under the rope, readouts.
- `panel`: the sliding-shape derivation, reading the wire's equation, recap rules.

## Next up

`superposition`: two waves on the same rope add up point by point; with the phase difference from this lesson you can tell when they make a bigger wave and when they cancel.
