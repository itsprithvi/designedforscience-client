---
id: huygens-principle
module: 14-optics
title: "Huygens' principle: every point is a source"
summary: Out at sea the waves roll in at an angle, yet they reach Marina Beach almost parallel to the sand. One simple idea, that every point on a wave starts a new little wave, explains it, and proves the laws of reflection and refraction too.
level: intermediate
minutes: 10
requires: [refraction, travelling-waves]
curricula: [CBSE 12, ISC 12, TN 12]
---

# Huygens' principle: every point is a source

## Why this matters

Stand on Marina Beach in Chennai and watch the waves. Far out they come in at an angle, but by the time they break they run almost parallel to the shore. In `refraction` you saw that light bends because it slows down. Here a 350-year-old idea from Christiaan Huygens shows exactly how much it bends, and why, for water, sound and light alike.

## Goals

1. Describe a wave by its wavefronts, with rays at right angles to them (ticks at step 2)
2. Use Huygens' principle to find where a wavefront will be next (ticks at step 3)
3. Prove the law of reflection, $i = r$, with wavelets (ticks at step 5)
4. Prove Snell's law, $\frac{\sin i}{\sin r} = \frac{v_1}{v_2}$, with wavelets (ticks at step 6)

## Misconceptions this lesson fixes

- **Waves go through a gap in a straight strip, like a beam** → a narrow gap sends out half-circles that spread behind the wall (step 4).
- **A wave bends because one side is "pulled" or "attracted"** → no force is needed: the side that slows first falls behind, and the wavefront swings round (steps 6 and 7).
- **When a wave slows down, its frequency changes** → the frequency stays the same and the wavelength shrinks; light in glass keeps its colour (step 7).

## Metrics (HUD)

| key | label        | meaning                                                         |
| --- | ------------ | --------------------------------------------------------------- |
| v1  | Speed before | speed of the wave where it starts                               |
| v2  | Speed after  | speed of the wave after it crosses the boundary                 |
| i   | Incidence    | angle between the ray and the normal (= wavefront and boundary) |
| r   | Refraction   | the same angle after the boundary                               |

Model: the sea is drawn from above with a sharp step from deep water (2.0 m) to a shallow shelf (0.5 m). For waves much longer than the water is deep, $v = \sqrt{g d}$. Checked with python3: deep $\sqrt{9.8 \times 2.0} = 4.43$ m/s (4.4 m/s), shallow $\sqrt{9.8 \times 0.5} = 2.21$ m/s (2.2 m/s), ratio exactly 2. At $i = 40°$: $\sin r = \frac{0.643}{2} = 0.321$, $r = 18.7°$. Slider depth 0.2–2.0 m: 0.2 m → 1.40 m/s, 11.7°; 1.0 m → 3.13 m/s, 27.0°; 2.0 m → 4.43 m/s, 40.0° (no bend). Wavelength drawn 8.8 m in deep water, so $8.8 \times \frac{2.21}{4.43} = 4.4$ m on the shelf (frequency 0.5 Hz both sides). Wavelets: 4.4 m/s, so 1.1 m in 0.25 s, 4.4 m in 1 s. Construction: $AC = 300$ units, $BC = 300 \sin 40° = 193$; reflection $AD = 193$; refraction $AE = 193 \times \frac{2.2}{4.4} = 96$. Light: $v_1 = 3.00 \times 10^8$ m/s (air), $v_2 = 2.00 \times 10^8$ m/s (glass, $n = 1.50$), $i = 30°$: $\sin r = 0.5 \times \frac{2}{3} = 0.333$, $r = 19.5°$; wrong ratio upside down: $\sin r = 0.75$, $48.6°$; angles in ratio: $30 \times \frac{2}{3} = 20°$.

## Storyboard

### Step 1 · Waves at the beach · problem

**Title:** Why do the waves arrive parallel to the shore?

**Scene:** The sea from above. Deep water (`rect`, blue, fill 0.15, x 30–520, y 40–250) labelled "deep: 2.0 m", a shallow shelf (`rect`, teal, fill 0.15, y 250–400) labelled "shallow: 0.5 m", and the sand (`rect`, accent, fill 0.2, y 400–430) labelled "beach". Straight wave crests (`plot`, blue) cross the deep water at 40° to the edge of the shelf, with a ray arrow (accent) at right angles to them. The shelf is empty, with a big "?" (tone `unknown`). On the right: "far out: crests at 40° to the shore".

**Body:**

Far out at sea, the waves off Marina Beach roll in at an angle, here 40° to the shore. Yet when they break on the sand they run almost <b>parallel to the shore</b>, whichever way the wind blew them.

Near the shore the water gets shallower, and waves move more slowly in shallow water. <b>How does slowing down turn a wave round, and by exactly how much?</b>

**Changes:** `+ deep water, shallow shelf, beach` · `+ wave crests at 40°` · `+ "?" on the shelf`

**Metrics:** v1 = ? · v2 = ? · i = 40° · r = ?

### Step 2 · Wavefronts and rays · insight

**Title:** Wavefronts and rays

**Scene:** The beach goes. Left half: a stone dropped at (180, 225) (`counter`, ink), with circular crests (`circle`s, blue, r 40, 80, 120, 160) and three ray arrows (accent) pointing straight out from the centre, labelled "rays". Right half: straight crests (`segment`s, blue, vertical, x 520–720) with two ray arrows (accent) at right angles to them. Labels: "close to the source: circles", "far away: straight lines", and one crest labelled "wavefront" (tone `blue`).

**Body:**

Join up all the points of a wave that are doing the same thing at the same moment, for example the top of every crest, and you get a <b>wavefront</b>. Ripples from a stone have circular wavefronts. Far from the stone, a small piece of a huge circle looks straight.

A <b>ray</b> is the direction the wave travels. It is always at <b>right angles</b> to the wavefronts. The rays you drew for light in earlier lessons are these.

**Callout (concept):** Sunlight reaching Earth has straight (plane) wavefronts: the Sun is so far away that its circles are enormous.

**Changes:** `− the beach` · `+ circular wavefronts from a stone` · `+ straight wavefronts far away` · `+ rays at right angles`

**Metrics:** v1 = ? · v2 = ? · i = 40° · r = ?

### Step 3 · Huygens' wavelets · explore

**Title:** Every point starts a new wave

**Scene:** The stone goes. A straight wavefront (`segment`, blue, dashed) at x 150 from y 80 to 380, labelled "wavefront now", with five dots on it (`counter`, ink). From each dot a half-circle wavelet (`arc`, blue, from −90° to 90°) of radius $v t$, 25 units per metre. The line touching the front of all the wavelets (`segment`, result) is the new wavefront, labelled "new wavefront". A readout on the right: "$t$ = 0.50 s: wavelets 2.2 m" and "new wavefront 2.2 m ahead". A slider sets the time from 0 to 1 s.

**Body:**

In 1678 Christiaan Huygens had an idea: treat <b>every point on a wavefront as a tiny source</b>. Each sends out a little wave, a <b>wavelet</b>, at the wave's speed. Slide the time.

After a time $t$ each wavelet has grown to radius $vt$. The line that touches the front of all of them is the <b>new wavefront</b>. Here the deep-water waves move at 4.4 m/s, so in 0.5 s the front moves 2.2 m ahead.

**Callout (insight):** This is <b>Huygens' principle</b>. It needs only the wave speed, and it works for water, sound and light.

**Changes:** `− the stone and the circles` · `+ one wavefront with five sources on it` · `+ time slider`

**Metrics:** v1 = 4.4 m/s · v2 = ? · i = 40° · r = ? (live: the readout follows the time, 0 → 1 s)

**Interaction:** `slider`: time $t$, 0–1 s in steps of 0.25 s (starts at 0.5). The wavelets grow, the new wavefront moves and the readout updates.

### Step 4 · A gap in the wall · predict

**Title:** What comes through the gap?

**Scene:** The slider goes. A harbour wall (`rect`s, ink) labelled "harbour wall" runs from y 50 to 400 at x 300, with a narrow gap from y 205 to 245; "open sea" on the left, "harbour" on the right. Straight crests (`plot`, blue), 40 units apart, arrive from the left. The water behind the wall is empty, with "?" (tone `unknown`). After the answer: half-circle crests (`plot`, blue) spread out from the gap into the whole harbour.

**Body:**

Straight sea waves arrive at a harbour wall with a narrow gap, about as wide as the distance between two crests. What does the water look like behind the wall?

After the reveal:

Only the few points in the gap get through, and each one sends out wavelets. Together they make <b>half-circles</b> that spread into the "shadow" behind the wall. This spreading is called <b>diffraction</b>, and two such gaps are the key to the next lesson.

**Callout (warn):** Rays alone predict a straight strip as wide as the gap. Real waves spread out from a narrow gap. Light does too, but its waves are so short that you only notice with very narrow slits.

**Changes:** `− wavelets` · `+ a harbour wall with a gap` · `~ (after you answer) half-circles spread from the gap`

**Metrics:** v1 = 4.4 m/s · v2 = ? · i = 40° · r = ?

**Interaction:** `predict`: "Behind the wall you see…" Choices: (a) "a straight strip of waves, as wide as the gap" (b) "waves spreading out in half-circles" ✔ (c) "almost nothing: the gap is too narrow for waves". Hint for (a): "That is what straight rays would do. But each point in the gap is a source of wavelets, and wavelets spread in all forward directions." Hint for (c): "The water in the gap still moves up and down, so it starts wavelets of its own."

### Step 5 · Reflection · derive

**Title:** Why the angles match

**Scene:** The harbour goes. A wall (`segment`, ink, thick) along y 360 from x 40 to 440. A wavefront AB (`segment`, given) arrives at 40°: A (80, 360) has just touched the wall; B (256, 212) still has to travel BC (`segment`, accent, arrow) to C (380, 360). A dashed wavelet (`arc`, blue) around A of the same radius, 193 units. The reflected wavefront CD (`segment`, result) touches it at D (204, 212); a ray arrow AD (accent). `angle` marks "i" at A and "r" at C, right-angle marks at B and D. On the right a `panel` "Reflection": "Same time: $BC = AD = vt$", "$AC$ is shared", "Right angles at B and D", "So ABC and CDA match", "$i = r$" (highlighted).

**Body:**

A straight wavefront AB meets a wall at an angle. End A touches first. While end B travels the distance $BC = vt$ to the wall, the wavelet from A also grows to radius $vt$, back into the same water.

The reflected wavefront is the line from C that touches that wavelet, at D. The two right-angled triangles ABC and CDA have the same long side AC and equal short sides, so they match. So <b>$i = r$</b>: the law of reflection, proved.

**Changes:** `− the harbour` · `+ a wavefront meeting a wall` · `+ the wavelet from A, and the matching triangles`

**Metrics:** v1 = 4.4 m/s · v2 = ? · i = 40° · r = ?

### Step 6 · Refraction · derive

**Title:** Slower water, shorter wavelets

**Scene:** The wall goes. The edge of the shelf along y 250 from x 40 to 440; above it "deep: 4.4 m/s" (blue), below "shallow: 2.2 m/s" (teal). Wavefront AB (given) at 40°: A (100, 250), B (276, 102), C (400, 250); BC (accent, arrow) $= v_1 t = 193$ units. The wavelet from A (`arc`, teal, dashed) goes down into the shallow water with radius only $v_2 t = 96$ units. The new wavefront CE (result) touches it at E (131, 341); ray AE (accent). `angle`s "i = 40°" at A and "r" at C. On the right a `panel` "Refraction": "$\sin i = \dfrac{BC}{AC} = \dfrac{v_1 t}{AC}$", "$\sin r = \dfrac{AE}{AC} = \dfrac{v_2 t}{AC}$", "$\dfrac{\sin i}{\sin r} = \dfrac{v_1}{v_2}$" (highlighted), "$\dfrac{4.4}{2.2} = 2$, so $r = 18.7^\circ$".

**Body:**

Now the wavefront crosses into shallow water. While B covers $BC = v_1 t$ in the deep water, the wavelet from A grows only $AE = v_2 t$ in the slow water. The new wavefront CE is <b>tilted round</b>, closer to the edge of the shelf.

Both triangles share AC, so $\sin i = \frac{v_1 t}{AC}$ and $\sin r = \frac{v_2 t}{AC}$. Divide: <b>$\frac{\sin i}{\sin r} = \frac{v_1}{v_2}$</b>. For light, $v = \frac{c}{n}$, which turns this into Snell's law, $n_1 \sin i = n_2 \sin r$.

**Callout (insight):** Nothing pulls the wave round. The end that reaches the slow water first falls behind, and the whole wavefront swings.

**Changes:** `− the wall` · `+ the shelf: deep, then shallow` · `+ the shorter wavelet from A, and the working`

**Metrics:** v1 = 4.4 m/s · v2 = 2.2 m/s · i = 40° · r = 18.7°

### Step 7 · Shallower and shallower · explore

**Title:** Make the shelf shallower

**Scene:** The construction goes. The deep water and shelf from step 1, now with crests on both sides: on the shelf they are closer together and turned, with the ray (accent) bent towards the normal (`segment`, muted, dashed). `angle`s "i = 40°" and "r". A readout on the right: "shelf 0.5 m deep: $v_2$ = 2.2 m/s, $r$ = 18.7°". A slider sets the depth of the shelf from 0.2 m to 2.0 m.

**Body:**

Slide the depth of the shelf. The shallower it is, the slower the waves, and the more the crests swing round to lie <b>along the shore</b>. At 2.0 m nothing changes, so there is no bend.

This is the answer to the puzzle. As a wave runs up a beach, the water gets ever shallower, so its crests turn until they run almost parallel to the sand.

**Callout (warn):** The crests get closer together on the shelf, but they arrive just as often as before: the frequency never changes, only the wavelength. Light in glass also keeps its frequency, so it keeps its colour.

**Changes:** `− the construction` · `+ crests on both sides` · `+ depth slider`

**Metrics:** v1 = 4.4 m/s · v2 = 2.2 m/s · i = 40° · r = 18.7° (live: 0.2 m → 1.4 m/s, 11.7°; 1.0 m → 3.1 m/s, 27.0°; 2.0 m → 4.4 m/s, 40.0°)

**Interaction:** `slider`: depth of the shelf, 0.2–2.0 m in steps of 0.1 m (starts at 0.5). The crests on the shelf, the bent ray, the angle $r$, the readout and the metrics update live.

### Step 8 · Into glass · technique

**Title:** Light into glass

**Scene:** The same crest picture, relabelled: above "air: $3.00 \times 10^8$ m/s", below "glass: $2.00 \times 10^8$ m/s"; crests (much bigger than real light waves) arrive at $i = 30°$. Before the answer the glass side is empty with "r = ?" (tone `unknown`). After the answer: crests and the bent ray in the glass, "r = 19.5°".

**Body:**

Light travels at $3.00 \times 10^8$ m/s in air and $2.00 \times 10^8$ m/s in glass. A beam meets a glass block at $i = 30°$. What is the angle of refraction, in degrees?

After the reveal:

$\sin r = \sin 30° \times \frac{v_2}{v_1} = 0.5 \times \frac{2.00}{3.00} = 0.333$, so $r = 19.5°$. The same rule as the sea waves, with light's speeds.

**Changes:** `− slider` · `+ air and glass` · `~ (after you answer) the crests and ray in the glass`

**Metrics:** v1 = 3.00 × 10⁸ m/s · v2 = 2.00 × 10⁸ m/s · i = 30° · r = ? (after the answer: r = 19.5°)

**Interaction:** `input`: "Angle of refraction r = … °" Answer 19.5, tolerance 0.3. Hint for 48.6 or 49: "The ratio is upside down. Light slows down in glass, so it bends towards the normal and $r$ is smaller than $i$." Hint for 20: "The sines are in the ratio $\frac{v_1}{v_2}$, not the angles. Work out $\sin r$ first." Any other answer: "Use $\frac{\sin i}{\sin r} = \frac{v_1}{v_2}$: $\sin r = \sin 30° \times \frac{2.00}{3.00}$."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The beach picture at a 0.5 m shelf, crests turning on the shelf, and a `panel` on the right: "Huygens' principle": "Each point → wavelet", "New front touches all", "Reflection: $i = r$", "$\dfrac{\sin i}{\sin r} = \dfrac{v_1}{v_2}$" (highlighted).

**Body:**

- A <b>wavefront</b> joins points that are in step; <b>rays</b> are at right angles to it.
- <b>Huygens' principle:</b> every point on a wavefront sends out wavelets at the wave speed; the new wavefront touches them all.
- Wavelets prove <b>$i = r$</b> for reflection and <b>$\frac{\sin i}{\sin r} = \frac{v_1}{v_2}$</b> for refraction.
- Slowing down turns the wavefront; the frequency stays the same and the wavelength shrinks.
- Waves spread out from a narrow gap: <b>diffraction</b>.

**Callout (next):** Next: send light through two narrow slits. Their wavelets overlap and paint stripes on the wall.

**Changes:** `− air and glass` · `+ the beach again` · `+ recap card`

**Metrics:** v1 = 4.4 m/s · v2 = 2.2 m/s · i = 40° · r = 18.7°

## Recap

- Wavefront: points in step; rays are perpendicular to wavefronts.
- Huygens' principle: each point is a source of wavelets; the envelope is the new wavefront.
- Reflection: $i = r$. Refraction: $\frac{\sin i}{\sin r} = \frac{v_1}{v_2} = \frac{n_2}{n_1}$.
- On crossing a boundary the frequency is unchanged; $\lambda \propto v$.

## Practice

1. What angle does a ray make with the wavefront it belongs to? — **Answer:** 90° — _Why:_ a ray points the way the wave travels, which is always at right angles to the wavefronts.
2. A sound wavefront travels at 343 m/s. How far ahead of it is the new wavefront 0.010 s later? — **Answer:** 3.43 m — _Why:_ each wavelet grows to radius $vt = 343 \times 0.010 = 3.43$ m, and the new wavefront touches their fronts.
3. Water waves pass from a region where they travel at 4.0 m/s into one where they travel at 2.0 m/s, with $i = 30°$. Find $r$. — **Answer:** 14.5° — _Why:_ $\sin r = \sin 30° \times \frac{2.0}{4.0} = 0.25$, so $r = 14.5°$.
4. Light passes from air into water ($n = 1.33$) at $i = 50°$. What is its speed in the water, and the angle of refraction? — **Answer:** $2.26 \times 10^8$ m/s; 35.2° — _Why:_ $v = \frac{3.00 \times 10^8}{1.33} = 2.26 \times 10^8$ m/s, and $\sin r = \frac{\sin 50°}{1.33} = 0.576$, so $r = 35.2°$.
5. Red light of wavelength 650 nm in air enters glass with $n = 1.50$. What are its wavelength and frequency in the glass? — **Answer:** 433 nm; $4.6 \times 10^{14}$ Hz — _Why:_ the frequency doesn't change: $f = \frac{3.00 \times 10^8}{650 \times 10^{-9}} = 4.6 \times 10^{14}$ Hz; the speed falls to $\frac{c}{1.50}$, so $\lambda = \frac{650}{1.50} = 433$ nm.

## Visuals needed

- `wave` (for kit `physics-2d`): straight and circular wavefronts, crests that refract at a boundary, moving with time. Until the kit exists: `plot`s on scene-unit frames (clipped to each region), lines separated by NaN breaks.
- Huygens wavelets: `arc`s (half-circles) from `counter` sources; the new wavefront as a `segment`.
- Construction: `segment`s for wavefronts and rays, `counter`s for A, B, C, D, E, `angle`s for i and r with right-angle marks, a dashed `arc` for the wavelet.
- `rect`s for water regions, the harbour wall and the beach; `panel` for the working; `text` for the readout.

## Next up

`youngs-double-slit`: two narrow slits each send out wavelets in step; where they meet in step the wall is bright, and where they meet out of step it is dark.
