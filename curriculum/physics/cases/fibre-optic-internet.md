---
id: fibre-optic-internet
module: cases
category: tech
uses: [total-internal-reflection, refraction, speed]
title: Light in a glass thread
summary: Internet cables carry light through glass inside glass. Find the angle that keeps the light trapped, and how long a message takes to cross 1000 km.
level: beginner
minutes: 6
requires: []
---

# Light in a glass thread

## Why this matters

Almost every message, video call and web page crosses the world as flashes of light in glass threads. A real fibre is not glass in air: it is a glass core inside a coat of slightly different glass, the cladding. This case finds out why such nearly identical glasses can still trap the light, and how fast a message really travels.

## Metrics (HUD)

| key  | label            | meaning                                                           |
| ---- | ---------------- | ----------------------------------------------------------------- |
| crit | Critical angle   | the smallest angle at the wall (from the normal) that traps light |
| wall | Angle at wall    | angle between the light and the normal where it meets the wall    |
| v    | Speed in glass   | speed of light in the core                                        |
| t    | Time per 1000 km | how long light takes to cross 1000 km of fibre                    |

Checked with python3 (typical values for a fibre: core $n = 1.47$, cladding $n = 1.46$; core about 9 μm across, cladding 125 μm): $\sin c = 1.46 \div 1.47 = 0.9932$, $c = 83.3°$, so light within $90 - 83.3 = 6.7°$ of the fibre's axis is trapped. Beam at 4° to the axis meets the wall at 86°. Slider (tilt $t$ from 1° to 12°): angle at wall $90 - t$; trapped for $t \le 6.5°$; leaks for $t \ge 7°$, into the cladding at $\sin^{-1}(\frac{1.47}{1.46}\sin(90° - t))$: 7° → 87.9°, 8° → 85.6°, 10° → 82.5°, 12° → 80.0°. Speed $3.00 \times 10^8 \div 1.47 = 2.04 \times 10^8$ m/s; 1000 km: $10^6 \div (2.04 \times 10^8) = 0.0049$ s $= 4.9$ ms; in a vacuum 3.3 ms; there and back 9.8 ms. Zigzag at 4°: path longer by $1 \div \cos 4° = 1.0024$, 0.24%.

## Storyboard

Close-up picture (steps 2–4): the wall between core and cladding is a horizontal line at y 140. Cladding (`rect`, tone `teal`, y 60–140) above, core (`rect`, tone `blue`, y 140–240) below, both from x 140 to 760, with "cladding / n = 1.46" and "core / n = 1.47" to their left. A dashed normal (vertical `segment`) through the meeting point (450, 140), labelled "normal". The beam (red `segment`s, tone `error`) comes from the lower left, meets the wall at the normal, and reflects to the lower right; an `angle` mark between the normal and the incoming beam. The angles are drawn true; the glass is drawn far wider than real. Caption at the top left: "close-up of one reflection".

### Step 1 · Glass in glass · problem

**Title:** How does light stay inside a glass thread?

**Scene:** Top left: a side view of a fibre (cladding band, tone `teal`, with a thinner core band inside, tone `blue`), a laser (`rect`, "laser") at its left end sending flashes (small `counter`s, tone `error`) along the core; at its right end "cladding: n = 1.46" and "core: n = 1.47"; under it a double arrow "1000 km (not to scale)" with "? ms" (tone `unknown`) at its end. Top right: "end view" (`circle`s): cladding "cladding: 125 μm across" around a tiny core, "core: about 9 μm" above with a leader line. Lower left, tone `unknown`: "1. How does the light stay in the core?" and "2. How long does it take to cross 1000 km?".

**Body:**

An internet cable carries light along fibres thinner than a hair. Each fibre is a <b>core</b> of glass inside a coat of slightly different glass, the <b>cladding</b>. The core has refractive index 1.47; the cladding, 1.46.

Two questions: how can two such similar glasses keep the light in? And how long does a flash take to cross 1000 km?

**Changes:** `+ a fibre, side view and end view` · `+ a laser sending flashes` · `+ 1000 km: ? ms`

**Metrics:** crit = ? · wall = ? · v = ? · t = ?

### Step 2 · At the wall · predict

**Title:** What happens at the wall?

**Scene:** − the fibre views. The close-up picture: the beam comes in at 4° to the wall, so it meets the wall at 86° from the normal (angle mark "86°"). At the meeting point "?" (tone `unknown`). After the reveal: the reflected beam appears, labelled "all reflected" (tone `result`).

**Body:**

A laser sends light in almost along the fibre, at 4° to its axis. So it meets the wall between core and cladding at <b>86°</b> from the normal.

The light is going from the core (1.47) into the cladding (1.46): into a glass where it is slightly faster.

**Interaction:** `predict`

- Question: "What happens to the light at the wall?"
- "It passes into the cladding: the two glasses are almost the same" — hint: "Nearly the same glass means a critical angle close to 90°, not no critical angle. At 86°, the light may be beyond it."
- "A little leaks into the cladding at every bounce" — hint: "Beyond the critical angle there is no way out at all: all of the light reflects, bounce after bounce."
- "All of it reflects back into the core" ✓
- "It reflects only if the cladding is silvered like a mirror" — hint: "No mirror is needed. Total internal reflection happens between two clear materials, when light goes from slower to faster and meets the wall at a big enough angle."

**After the reveal:** "<b>All of it reflects.</b> The next step shows that any angle above 83.3° traps the light."

**Changes:** `− fibre views` · `+ close-up of the wall` · `~ (after you answer) the reflected beam`

**Metrics:** crit = ? · wall = 86° · v = ? · t = ?

### Step 3 · Critical angle · derive

**Title:** Glass against glass: 83.3°

**Scene:** The close-up with the beam at the critical angle (6.7° to the wall, angle mark "c = 83.3°"); a beam along the wall in the cladding direction, labelled "skims the wall (90°)". Below: a `panel` "Core to cladding": "sines in the ratio of the speeds: $1.47 \div 1.46$", "skims the wall: $\sin 90^\circ = 1$", "$\sin c = 1.46 \div 1.47 = 0.9932$", "$c = 83.3^\circ$" (highlighted).

**Body:**

Snell's law compares speeds: the sines of the angles are in the same ratio as the speeds. Since $n = \frac{c}{v}$, light is $\frac{1.47}{1.46}$ times faster in the cladding.

At the critical angle the light skims the wall at 90° on the cladding side. So $\sin c = \frac{1.46}{1.47} = 0.9932$ and <b>$c = 83.3°$</b>. With air outside instead ($n = 1$) this is the lesson's $\sin c = \frac{1}{n}$.

**Callout (concept):** 83.3° from the normal is only 6.7° from the wall. Light running within 6.7° of the fibre's axis stays trapped.

**Changes:** `~ the beam at the critical angle` · `+ the working`

**Metrics:** crit = 83.3° · wall = 83.3° · v = ? · t = ?

### Step 4 · Tilt the beam · explore

**Title:** How steep can the light be?

**Scene:** − panel. The close-up with the beam at the chosen tilt and its angle mark. Trapped: the reflected beam bright, readouts "angle at the wall: 86°" and "more than 83.3°: all of it reflects" (tone `result`). Leaking: a beam into the cladding (tone `error`), labelled "leaks out", and a faint reflected beam (alpha 0.35); readout "less than 83.3°: light leaks into the cladding" (tone `error`).

**Body:**

Drag the slider to tilt the beam. Up to 6.5° from the wall, the light meets it at more than 83.3° and all of it reflects.

Tilt it 7° or more and the angle at the wall drops below 83.3°: light escapes into the cladding and is lost.

**Interaction:** `slider` tilt from 1° to 12° (step 0.5°), start 4°. The beam, the angle mark, the readouts and the wall metric update.

**Changes:** `− panel` · `+ a tilt you choose` · `+ readouts`

**Metrics:** crit = 83.3° · wall = live · v = ? · t = ?

### Step 5 · 1000 km · derive

**Title:** How long to cross 1000 km?

**Scene:** − close-up. The side view of the fibre from step 1, with "1000 km" and now "4.9 ms" (tone `result`). Below: a `panel` "Speed in the core": "$v = \dfrac{c}{n} = \dfrac{3.00 \times 10^8}{1.47} = 2.04 \times 10^8$ m/s", "time $= \dfrac{\text{distance}}{\text{speed}} = \dfrac{1\,000\,000}{2.04 \times 10^8}$", "$= 0.0049$ s $= 4.9$ ms" (highlighted).

**Body:**

In the core, light travels at $v = \frac{c}{n} = \frac{3.00 \times 10^8}{1.47} = 2.04 \times 10^8$ m/s.

Time = distance ÷ speed: $1\,000\,000 \text{ m} \div (2.04 \times 10^8 \text{ m/s}) = 0.0049$ s. That is <b>4.9 milliseconds</b> for 1000 km, or 9.8 ms there and back.

**Callout (warn):** Messages don't travel at "the speed of light" of $3.00 \times 10^8$ m/s. In glass light is 1.47 times slower: 1000 km takes 4.9 ms, not 3.3 ms. Routers on the way add more.

**Changes:** `− close-up` · `+ the fibre again` · `+ the time worked out`

**Metrics:** crit = 83.3° · wall = 86° · v = 2.04 × 10⁸ m/s · t = 4.9 ms

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** The side view with "4.9 ms". Below: a `panel` "Optical fibre": "$\sin c = \dfrac{n_\text{cladding}}{n_\text{core}}$", "$v = \dfrac{c}{n}$", "time = distance ÷ speed".

**Body:**

- A fibre is a glass core (1.47) in glass cladding (1.46): light goes from slower to faster glass at the wall.
- $\sin c = 1.46 \div 1.47$, so $c = 83.3°$: light within 6.7° of the axis is totally internally reflected.
- In the core, $v = c \div 1.47 = 2.04 \times 10^8$ m/s: 1000 km in 4.9 ms.
- Physics used: total internal reflection; refraction; speed.

**Callout (insight):** The zigzag adds almost nothing: at 4° to the axis the path is only $1 \div \cos 4° = 1.0024$ times longer, 0.24% more.

**Changes:** `− the working` · `+ the fibre rules`

**Metrics:** crit = 83.3° · wall = 86° · v = 2.04 × 10⁸ m/s · t = 4.9 ms

## Visuals needed

- Fibre side view: nested `rect`s (cladding, core), laser `rect`, flashes as small `counter`s, double-arrow `segment`; end view: two `circle`s.
- Close-up: band `rect`s, dashed normal `segment`, beam `segment`s with arrows, `angle` mark.
