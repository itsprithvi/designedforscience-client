---
id: refraction
module: 05-waves-sound-light
title: 'Refraction: why a straw looks bent'
summary: Put a straw in a glass of water and it looks broken at the surface. Light changes speed as it enters the water, and that bends it. Find out by how much.
level: beginner
minutes: 9
requires: [reflection, wave-speed]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Refraction: why a straw looks bent

## Why this matters

Drop a straw into a glass of nimbu pani and it looks snapped at the water's surface. A coin at the bottom of a bucket seems to float up when you pour in water, and a swimming pool looks shallower than it is. The straw isn't bent and the pool isn't shallow. The light is bending, and it bends because it slows down.

## Goals

1. See that light bends towards the normal as it goes from air into water, and away from it coming out (ticks at step 3)
2. Explain the bending with a change of speed, using wave crests and $v = f\lambda$ (ticks at step 4)
3. Use the refractive index: $n = \frac{c}{v}$ and $\frac{\sin i}{\sin r} = n$ (ticks at step 5)
4. Explain why a straw looks bent and water looks shallower than it is (ticks at step 7)

## Misconceptions this lesson fixes

- **Light bends away from the normal when it enters water** → it bends towards the normal, because it slows down (steps 2–3).
- **Light that hits the surface straight on also bends** → along the normal there is no bend, though the light still slows down (step 3).
- **Light bends because water pushes or pulls on it** → one side of each crest reaches the slow water first and lags behind, so the crest turns (step 4).
- **The straw really bends** → light from the underwater part bends at the surface, and your brain traces it back in a straight line (step 6).
- **Water is as deep as it looks** → from straight above it looks only about three-quarters as deep (step 7).

## Metrics (HUD)

| key | label            | meaning                                                    |
| --- | ---------------- | ---------------------------------------------------------- |
| i   | Angle in air     | angle between the ray in air and the normal (incidence)    |
| r   | Angle in water   | angle between the ray in water and the normal (refraction) |
| v   | Speed in water   | speed of light in water                                    |
| n   | Refractive index | how many times slower light is than in a vacuum            |

Checked (python3), water $n = 1.33$: $r = \sin^{-1}(\sin i / 1.33)$: $i = 0° \to 0°$, $10° \to 7.5°$, $20° \to 14.9°$, $30° \to 22.1°$, $40° \to 28.9°$, $50° \to 35.2°$, $60° \to 40.6°$, $70° \to 45.0°$, $80° \to 47.8°$. At 40°: $\sin 40° = 0.643$, $\sin 28.9° = 0.483$, ratio 1.33. Speed in water $3.00 \times 10^8 / 1.33 = 2.26 \times 10^8$ m/s; glass ($n = 1.50$) $2.00 \times 10^8$ m/s; diamond ($n = 2.42$) $1.24 \times 10^8$ m/s, less than half of $c$. Crest spacing drawn 48 units in air, $48 / 1.33 = 36$ units in water. Pool from straight above: $2.0 / 1.33 = 1.50$ m (drawn with rays 5° from the vertical: they trace back to 1.50 m). Practice: $\sin r = 0.5 / 1.33 = 0.376$, $r = 22.1°$; well $3.0 \times 1.33 = 3.99 \approx 4.0$ m.

## Storyboard

### Step 1 · A bent straw · problem

**Title:** Why does the straw look broken?

**Scene:** A glass (`polygon` outline, slightly wider at the top) with water (`polygon`, blue, fill) up to y 220. A straw (thick `segment`s, accent) goes in at a slant: the part above the water is straight, and the part under the water is drawn where you see it, kinked at the surface and less steep. An eye (almond `polygon`) at the upper left looks at it. At the top: "Why does the straw look broken at the surface?" (tone `unknown`).

**Body:**

Put a straw in a glass of water and look from the side. The straw seems to <b>snap</b> at the water's surface, and the bottom part looks raised.

Pull it out and it is perfectly straight. Nothing happened to the straw. <b>So what is the water doing to the light?</b>

**Changes:** `+ glass of water` · `+ straw that looks broken` · `+ eye`

**Metrics:** i = ? · r = ? · v = ? · n = ?

### Step 2 · Into the water · predict

**Title:** Which way does the beam go?

**Scene:** The glass goes. Air above, water below (`rect`, blue, fill 0.2, from y 240 down) with labels "air" and "water". A dashed normal (`segment`, x 400, y 60–420) where the beam meets the surface. A torch (small dark `polygon`) at the upper left shines a beam (`segment`, accent, arrow) at 40° to the normal, ending at the surface. Angle arc "i = 40°". After the reveal: the beam carries on into the water (`segment`, given, arrow), bent towards the normal, with an arc "r = 28.9°"; a faint dashed line shows where it would have gone without bending.

**Body:**

Shine a torch into a tank of water at 40° to the normal. Does the beam carry straight on when it enters the water?

After the reveal:

The beam <b>bends towards the normal</b>: in the water it makes only about 29° with the normal. Bending as light passes from one material into another is called <b>refraction</b>. The angle in the water is the <b>angle of refraction</b> $r$.

**Changes:** `− glass and straw` · `+ air and water with a normal` · `+ torch beam at 40°` · `~ (after you answer) the beam in the water`

**Metrics:** i = 40° · r = ? · v = ? · n = ? (after the reveal: r = 28.9°)

**Interaction:** `predict`: "In the water, the beam…" Choices: (a) "carries straight on" (b) "bends towards the normal" ✔ (c) "bends away from the normal" (d) "bounces off the water instead". Hint for (a): "Look at the straw again: something happens to light at the surface. Here it changes direction." Hint for (c): "Away from the normal happens when light comes out of water into air. Going in, it bends the other way." Hint for (d): "A little light does reflect, but most goes into the water. Watch where that part goes."

### Step 3 · Tilt the torch · explore

**Title:** Bigger angle, bigger bend

**Scene:** As the step-2 reveal, without the faint "no bend" line. Angle arcs "i" (above, accent) and "r" (below, given), and a readout under the water: "i = 40° → r = 28.9°". The slider tilts the torch.

**Body:**

Tilt the torch. Going into water, the beam always bends <b>towards the normal</b>, so $r$ is smaller than $i$. The bigger $i$, the bigger the bend: at 80° the beam leaves at only 47.8°.

At $i = 0°$, straight down the normal, the beam doesn't bend at all.

**Callout (warn):** Straight down the normal there is no bend, but the light still slows down. Bending is what happens when light hits the boundary at a slant.

**Changes:** `− the "no bend" line` · `+ angle arcs and readout` · `+ angle slider`

**Metrics:** i = 40° · r = 28.9° · v = ? · n = ? (live: i = 0° → r = 0°; i = 30° → r = 22.1°; i = 80° → r = 47.8°)

**Interaction:** `slider`: angle in air $i$, 0°–80° in steps of 10° (starts at 40°). The torch, both beams, the arcs, the readout and the metrics update live.

### Step 4 · Slower in water · derive

**Title:** Why slowing down bends light

**Scene:** The slider goes. The same boundary with the beam at $i = 40°$, now drawn as a wide band of wave crests (`segment`s, accent above, given below), each crest at right angles to the beam. In air the crests are 48 units apart; in water 36 units apart. Each crest is straight in air and in water, and kinked where it crosses the surface. Labels: "air: light fast, crests far apart" and "water: slower, crests closer together". An arrow along the beam in each part.

**Body:**

Light is a wave, and it travels <b>more slowly in water</b> than in air. Look at one crest as it reaches the surface at a slant. Its left end hits the water first and slows down, while the right end is still racing through the air.

So the crest swings round, like a cart whose left wheels roll off the road onto sand. The beam now points more steeply down: <b>towards the normal</b>.

**Callout (insight):** The frequency $f$ can't change at the surface: every crest that arrives must leave. So in $v = f\lambda$, a smaller speed means a shorter wavelength. That is why the crests bunch up.

**Changes:** `− slider and torch` · `+ the beam drawn as wave crests` · `+ crests closer together in the water`

**Metrics:** i = 40° · r = 28.9° · v = slower than in air · n = ?

### Step 5 · The refractive index · derive

**Title:** How much slower, how much bend

**Scene:** The ray picture at $i = 40°$, moved to the left (normal at x 240). On the right a `panel` "Water": "$n = \dfrac{c}{v}$", "$= \dfrac{3.00 \times 10^8}{2.26 \times 10^8} = 1.33$", "$\dfrac{\sin i}{\sin r} = n$", "$\dfrac{\sin 40^\circ}{\sin 28.9^\circ} = \dfrac{0.643}{0.483} = 1.33$" (highlighted). Below the panel, small text: "glass 1.50 · diamond 2.42".

**Body:**

Light in water travels at $2.26 \times 10^8$ m/s, against $c = 3.00 \times 10^8$ m/s in a vacuum (air is almost the same). The <b>refractive index</b> says how many times slower: <b>$n = \frac{c}{v}$</b> $= 1.33$ for water. It has no unit.

The same number fixes the bend. The <b>sine</b> of an angle (in a right-angled triangle, the opposite side divided by the longest side) grows as the angle grows. <b>Snell's law</b> says <b>$\frac{\sin i}{\sin r} = n$</b>. Check at 40°: $\frac{0.643}{0.483} = 1.33$.

**Callout (tip):** Glass has $n = 1.50$, so light crosses it at $2.00 \times 10^8$ m/s. In diamond ($n = 2.42$) it slows to less than half its speed in air, and bends a lot.

**Changes:** `− the crests` · `+ the ray picture moved left` · `+ the working: n = c/v and Snell's law`

**Metrics:** i = 40° · r = 28.9° · v = 2.26 × 10⁸ m/s · n = 1.33

### Step 6 · The straw explained · insight

**Title:** Your brain traces light back in straight lines

**Scene:** The glass of water from step 1. The real straw is shown under the water as a faint dashed line, down to its real tip T. One ray (`segment`s, given, arrows) leaves T, reaches the surface, bends <b>away</b> from the normal (a short dashed normal there) and goes to the eye. A dashed line (muted) traces the ray from the eye back in a straight line, past the surface, to where the tip seems to be (`counter`, alpha 0.4, labelled "where you see the tip"). The seen straw (accent) runs from the surface to that point.

**Body:**

Now the light runs the other way: out of the water into the air. It speeds up, so it bends <b>away from the normal</b>.

Light from the tip of the straw bends at the surface on its way to your eye. Your brain assumes light travels in straight lines, so it traces the ray straight back and sees the tip <b>higher</b> than it really is. Every point of the underwater straw is lifted the same way, so the straw looks broken at the surface.

**Changes:** `− the panel and the ray picture` · `+ the glass, with the real straw dashed` · `+ a ray from the tip to your eye, traced back`

**Metrics:** i = ? · r = ? · v = 2.26 × 10⁸ m/s · n = 1.33

### Step 7 · Deeper than it looks · insight

**Title:** Water is deeper than it looks

**Scene:** A side view of a swimming pool (`polygon`, blue fill) 2.0 m deep (100 units per metre, surface y 160, bottom y 360). A coin (`counter` style coin) on the bottom. Two rays leave the coin nearly straight up, bend away from the normal at the surface and enter an eye above. Dashed lines trace them back to a faint coin 1.5 m below the surface. Dimension lines on the right: "really 2.0 m" and "looks 1.5 m".

**Body:**

Look straight down into a pool. Light from a coin on the bottom bends away from the normal as it leaves the water, and the lines your brain traces back meet higher up.

From straight above, water looks about <b>three-quarters</b> as deep as it really is: the real depth divided by $n = 1.33$. A pool 2.0 m deep looks only 1.5 m deep.

**Callout (warn):** Never judge the depth of a river, well or pool by looking. It is deeper than it looks, about a third deeper again.

**Changes:** `− glass and straw` · `+ pool 2.0 m deep with a coin` · `+ two rays traced back`

**Metrics:** i = ? · r = ? · v = 2.26 × 10⁸ m/s · n = 1.33

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The ray picture from step 3 at $i = 40°$, with "faster" above the surface and "slower" below. Under it: "Slower → bends towards the normal. $\dfrac{\sin i}{\sin r} = n = \dfrac{c}{v}$".

**Body:**

- <b>Refraction</b> is light bending as it passes from one material into another.
- Into a slower material (air → water) it bends <b>towards</b> the normal; out of it, away.
- It bends because one side of each crest slows down first. Along the normal, no bend.
- <b>Refractive index:</b> $n = \frac{c}{v}$. Water 1.33, glass 1.50, diamond 2.42.
- <b>Snell's law:</b> $\frac{\sin i}{\sin r} = n$. Straws look bent and water looks shallow.

**Callout (next):** Next: coming out of water, light bends away from the normal. Tilt it far enough and it can't get out at all.

**Changes:** `− pool` · `+ the ray picture and the rules`

**Metrics:** i = 40° · r = 28.9° · v = 2.26 × 10⁸ m/s · n = 1.33

## Recap

- Refraction: light changes direction when it crosses into a material where its speed is different.
- Slower → bends towards the normal; faster → bends away. No bend along the normal.
- Refractive index $n = \frac{c}{v}$; water 1.33, glass 1.50.
- Snell's law: $\frac{\sin i}{\sin r} = n$ for light going from air into the material.
- Your brain traces light back in straight lines, so underwater things look higher and nearer.

## Practice

1. Light passes from air into glass. Does it bend towards or away from the normal? — **Answer:** towards — _Why:_ light is slower in glass, so the crest's leading side slows first and the beam swings towards the normal.
2. Glass has a refractive index of 1.50. How fast does light travel in it? — **Answer:** $2.00 \times 10^8$ m/s — _Why:_ $v = \frac{c}{n} = \frac{3.00 \times 10^8}{1.50} = 2.00 \times 10^8$ m/s.
3. Light hits water ($n = 1.33$) at an angle of incidence of 30°. What is the angle of refraction? — **Answer:** 22.1° — _Why:_ $\sin r = \frac{\sin 30°}{1.33} = \frac{0.5}{1.33} = 0.376$, so $r = 22.1°$.
4. A beam enters a glass block straight along the normal. Does it bend? Does it slow down? — **Answer:** no bend; yes, it slows to $2.00 \times 10^8$ m/s — _Why:_ the whole crest reaches the glass at once, so nothing turns it, but light is always slower in glass.
5. Looking straight down, a well seems to be 3.0 m deep. About how deep is it really? — **Answer:** about 4.0 m — _Why:_ water looks $\frac{1}{1.33}$ of its real depth, so the real depth is $3.0 \times 1.33 = 3.99 \approx 4.0$ m.

## Visuals needed

- `ray`: beams as `segment`s with arrows; dashed `segment`s for normals and for rays traced back.
- Air and water: a blue `rect` (or `polygon` for the glass and the pool); torch as a small dark `polygon`; eye as an almond `polygon` with a `counter` pupil.
- `angle` arcs for $i$ and $r$.
- `wave` (planned for `physics-2d`): a beam drawn as straight crests that kink at the boundary and bunch up in the slower material. Until then: one `segment` per crest, clipped to the beam's width and to each side of the surface.
- Straw: thick `segment`s for the seen straw and a faint dashed one for the real underwater part. Coin: `counter` style coin, with a faint copy where it seems to be.
- `panel` for $n = \frac{c}{v}$ and Snell's law.

## Next up

`total-internal-reflection`: light leaving water bends away from the normal; at a steep enough angle it can't escape at all and reflects completely, which is how optical fibres carry the internet.
