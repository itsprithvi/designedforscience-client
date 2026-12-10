---
id: speed-of-light
module: 18-relativity-and-cosmos
title: Light's speed is the same for everyone
summary: A spaceship flying at half the speed of light switches on its torch. Speeds should add, so Earth should see the light go 1.5 times faster. It doesn't.
level: advanced
minutes: 9
requires: [frames-of-reference, electromagnetic-waves]
curricula: [University year 1]
---

# Light's speed is the same for everyone

## Why this matters

Throw a ball forward from a moving train and the platform sees the two speeds add up. Shine a torch forward from a fast spaceship and the light does not go any faster: everyone, moving or not, measures exactly the same speed of light. This one strange fact is the starting point of Einstein's relativity, and it forces us to give up the idea that everyone's clocks and rulers agree.

## Goals

1. Predict the speed of light from a moving torch, measured from Earth (ticks at step 2)
2. See that adding speeds fails for light at every speed of the source (ticks at step 3)
3. Explain why Maxwell's laws and the principle of relativity together demand the same $c$ for everyone (ticks at step 5)
4. Conclude that moving watchers must disagree about distances and times (ticks at step 6)

## Misconceptions this lesson fixes

- **Light from a moving torch goes faster, as a ball thrown from a train does** → it goes at $c$, whatever the torch's speed (steps 2–3).
- **Light moves through some "ether", so its speed depends on how you move through it** → Michelson and Morley found no difference in any direction (step 4).
- **If two watchers disagree about something, one of them has made a mistake** → both are right; their rulers and clocks disagree (step 6).
- **Two speeds below $c$ can add up to more than $c$** → Einstein's rule never gives more than $c$ (step 7).

## Metrics (HUD)

| key  | label               | meaning                                                   |
| ---- | ------------------- | --------------------------------------------------------- |
| src  | Light source moving | how fast the torch (or the lab) moves, seen from Earth    |
| add  | Adding speeds says  | the speed of the light the old rule $u = u' + v$ predicts |
| meas | Light measured at   | the speed of the light actually measured                  |

Constants and checks (python3): $c = 3.00 \times 10^8$ m/s (as in earlier lessons). Ship at $0.5c = 1.50 \times 10^8$ m/s; adding speeds gives $3.00 + 1.50 = 4.50 \times 10^8$ m/s. Slider: $(1 + v/c) \times 3.00$: 0.1c → 3.30, 0.3c → 3.90, 0.9c → 5.70 × 10⁸ m/s. CERN 1964: neutral pions at 0.99975c gave off gamma rays measured at $3.00 \times 10^8$ m/s. Maxwell: $1/\sqrt{4\pi \times 10^{-7} \times 8.85 \times 10^{-12}} = 2.9986 \times 10^8 = 3.00 \times 10^8$ m/s. Michelson–Morley (1887): light path 11 m, wavelength $5.5 \times 10^{-7}$ m, Earth 30 km/s; expected shift $2 \times 11 \times (3 \times 10^4 / 3 \times 10^8)^2 / 5.5 \times 10^{-7} = 0.40$ of a fringe; seen less than 0.02 (less than a twentieth of it). Light sphere: in 1.0 μs light goes $3.00 \times 10^8 \times 10^{-6} = 300$ m; the ship at 0.5c goes 150 m. Einstein's rule $u = (u' + v)/(1 + u'v/c^2)$: $0.5c$ and $0.5c$ → $1/1.25 = 0.8c$; $c$ and $0.5c$ → $1.5/1.5 = c$; 20 m/s and 30 m/s → $50/(1 + 600/9 \times 10^{16}) = 50 - 3.3 \times 10^{-13}$ m/s. Practice: $0.6c$ and $0.6c$ → $1.2/1.36 = 0.882c = 2.65 \times 10^8$ m/s; $c \pm 30$ km/s = 299 970 and 300 030 km/s; $u'v/c^2 = 6.7 \times 10^{-15}$, $50 \times 6.7 \times 10^{-15} = 3.3 \times 10^{-13}$ m/s. Scene: speed bars 270 units per $c$.

## Storyboard

### Step 1 · A torch on a spaceship · problem

**Title:** How fast is the torch's light?

**Scene:** Space, with a ground line (`segment`, y 380) and you on Earth at the left (head `counter`, body `segment`s, x 70), labelled "you, on Earth". A spaceship (`polygon` with fins, faint `blue`, centred (230, 200)) with a window `counter`. Over it a velocity arrow (`segment`, arrow) "ship: 0.5c". A light beam (`segment`, thick, accent, arrow) from the ship's nose to x 440, labelled "light: $c$, measured on the ship". Right: a big "from Earth: ?" (tone `unknown`).

**Body:**

In the last lesson, speeds added up: throw a ball forward at 20 m/s from a train doing 30 m/s, and the platform sees it go 50 m/s.

Now a spaceship flies past Earth at half the speed of light, $0.5c$, where $c = 3.00 \times 10^8$ m/s. The astronaut shines a torch forward and measures the light: $3.00 \times 10^8$ m/s. <b>How fast is that light, measured from Earth?</b>

**Callout (concept):** No spaceship goes this fast yet, but particles in accelerators do. The question can be tested.

**Changes:** `+ a spaceship at half the speed of light` · `+ its torch beam` · `+ you, on Earth`

**Metrics:** src = 0.5c · add = ? · meas = ?

### Step 2 · Add the speeds? · predict

**Title:** What does Earth measure?

**Scene:** The "?" goes. Right: three `card`s (x 620, w 280): "4.50 × 10⁸ m/s", "3.00 × 10⁸ m/s", "between the two". After the reveal they flip: "3.00 × 10⁸ m/s" in tone `result`, the others `muted`.

**Body:**

The torch's light leaves the ship at $3.00 \times 10^8$ m/s, and the ship moves at $1.50 \times 10^8$ m/s. What speed does Earth measure for the light?

After the reveal:

Earth measures <b>$3.00 \times 10^8$ m/s</b>: exactly the same as the astronaut. The ship's speed adds nothing.

This has been tested many times. In 1964 at CERN, particles flying at 99.975% of the speed of light gave off flashes of light. The flashes still travelled at $3.00 \times 10^8$ m/s, not almost twice that.

**Callout (warn):** Light from a moving torch is not faster. The speed of light in empty space doesn't depend on how fast the torch moves, or how fast you move.

**Changes:** `− the question mark` · `+ three possible answers` · `~ (after you answer) the cards flip`

**Metrics:** src = 0.5c · add = ? · meas = ? (after the answer: add = 4.50 × 10⁸ m/s · meas = 3.00 × 10⁸ m/s)

**Interaction:** `predict`: "From Earth, the light travels at…" Choices: (a) "4.50 × 10⁸ m/s: add the two speeds, as for a ball on a train" (b) "3.00 × 10⁸ m/s, the same as on the ship" ✔ (c) "a bit more than 3.00 × 10⁸ m/s: the ship gives the light a small push". Hint for (a): "That rule works for balls and trains. Light is different: measurements of light from very fast particles never find it faster." Hint for (c): "Measurements find no push at all, not even a small one. The light's speed is exactly the same."

### Step 3 · Faster ship? · explore

**Title:** Speed up the ship

**Scene:** The cards go. The ship moves up (centred (200, 130)), its beam to x 420. Below: two bars (`rect`s, from x 200) on a speed scale (`numberLine`, x 200–740, y 360, 0 to $2c$, labels "0", "0.5c", "c", "1.5c", "2c"), with "speed of the light, seen from Earth" under it. Top bar "adding speeds" (tone `error`, length $(1 + v/c) \times 270$, value at its end, e.g. "1.5c"); bottom bar "measured" (tone `result`, length 270, value "c").

**Body:**

Drag the ship's speed from 0 up to $0.9c$. Adding speeds says the light should go faster and faster: up to $1.9c$.

But the measured speed never moves. Whether the torch stands still or races along at $0.9c$, its light goes at <b>exactly $c$</b>.

**Callout (insight):** The ship sees its light leave at $c$, and Earth sees the same light go at $c$. Both are right at once, for every speed of the ship.

**Changes:** `− cards` · `+ a speed slider` · `+ bars: adding speeds and measured`

**Metrics:** src = 0.5c · add = 4.50 × 10⁸ m/s · meas = 3.00 × 10⁸ m/s (live: add = $(1 + v/c) \times 3.00 \times 10^8$ m/s)

**Interaction:** `slider`: ship's speed, 0 to 0.9 in steps of 0.1 (in units of $c$), starts at 0.5. The ship's arrow and label, the "adding speeds" bar and its value, and the metrics update live.

### Step 4 · Looking for the ether · explore

**Title:** Racing light along and across Earth's motion

**Scene:** The ship and bars go. Left: Michelson and Morley's apparatus seen from above: a lamp (`counter`, (60, 300)) "lamp", a half-silvered mirror (`segment`, diagonal at (200, 300)), mirror A at x 380 (beam "along" Earth's motion), mirror B at y 120 (beam "across"), the eye at (200, 385) "eye". Beams as accent `segment`s. An arrow "Earth moves at 30 km/s" under the apparatus. Right: a window (`rect`, x 470–760, y 110–200) of bright stripes (5 `rect`s) with a dashed marker, titled "stripes where the beams meet". Under it a `panel` (x 470, w 290): "Earth's speed: 30 km/s", "Ether idea: stripes shift 0.4", "Measured: less than 0.02". A `toggle` picks "Ether idea" (stripes slide 0.4 of a gap to the right of the marker, line 2 highlighted) or "1887 result" (stripes stay on the marker, line 3 highlighted).

**Body:**

In the 1880s, people thought light was a wave in an invisible "ether" filling space. Earth moves through it at 30 km/s, so light should go a little slower against the ether wind and faster with it, as sound does in wind.

Michelson and Morley split a beam in two: one half went along Earth's motion and back, the other across and back. Where they met, they made bright and dark stripes (interference). <b>Switch between the two cases.</b> The ether idea said turning the apparatus would shift the stripes by 0.4 of a stripe. They saw less than 0.02: <b>no shift</b>.

**Callout (insight):** Light went at the same speed along Earth's motion and across it. There is no ether wind to measure.

**Changes:** `− ship and bars` · `+ Michelson and Morley's apparatus` · `+ the stripes, and a switch: ether idea or 1887 result`

**Metrics:** src = 30 km/s (Earth) · add = c ± 30 km/s · meas = c, every way

**Interaction:** `toggle`: "Ether idea", "1887 result". The stripes, header and the panel's highlighted line update.

### Step 5 · Why must it be? · derive

**Title:** Two ideas that force the same $c$

**Scene:** The apparatus goes. A `panel` (x 60–740, y 40), lines revealed together: "Maxwell: $c = 1/\sqrt{\mu_0 \varepsilon_0}$", "$= 1/\sqrt{(4\pi \times 10^{-7})(8.85 \times 10^{-12})} = 3.00 \times 10^8$ m/s", "$\mu_0$, $\varepsilon_0$ come from magnets and charges: no lab speed in them", "Last lesson: the laws are the same in every steady frame", "So every steady watcher measures the same $c$" (highlighted). Under it two `card`s: "lab on Earth: $c$" and "lab on the ship: $c$".

**Body:**

In the electromagnetic waves lesson, Maxwell's laws gave the speed of light from two numbers, $\mu_0$ and $\varepsilon_0$, measured with magnets and charges. Nothing in them says how fast the lab is moving.

In the last lesson you saw that the laws of physics are <b>the same in every steady frame</b>. So Maxwell's laws work on the ship too, and they give the astronaut the same $c$. Both ideas together demand it: <b>every steady watcher measures the same speed of light</b>.

**Callout (concept):** In 1905 Einstein made these his two starting points (postulates): the laws of physics are the same in every inertial frame, and light in empty space goes at $c$ for every inertial watcher.

**Changes:** `− apparatus` · `+ working: Maxwell's $c$ and the principle of relativity` · `+ two labs, one $c$`

**Metrics:** src = any · add = — · meas = c for everyone

### Step 6 · Something must give · predict

**Title:** One flash, two centres

**Scene:** The panel and cards go. At the moment the ship passes an Earth station, a flash goes off. 1.0 μs later (scale 0.4 units per metre): the station (`counter`, (250, 250)) "Earth", the ship (small `polygon`) 150 m on at (310, 250). A solid `circle` (`blue`, centre (250, 250), r 120) labelled "Earth: the light is a sphere around me", and a dashed `circle` (accent, centre (310, 250), r 120) labelled "ship: no, around me". Right: a `panel` (x 470, w 305) titled "1.0 μs after the flash": "light has gone 300 m", "the ship has moved 150 m", "each: the light is 300 m from me". After the reveal a line "so their rulers and clocks disagree" is added, highlighted.

**Body:**

The flash spreads out at $c$. After 1.0 μs, Earth measures the light 300 m away in every direction, so it is a sphere centred on Earth. But the ship measures the same light going at $c$ too, so for the ship it is a sphere centred on the ship, 150 m away. <b>Both are right. What has to give?</b>

After the reveal:

Speed is distance ÷ time. If two watchers moving past each other measure the same speed for the same light, they must <b>measure distances and times differently</b>. They even disagree about whether two far-apart events happen at the same moment.

Their rulers and clocks don't agree. The next two lessons work out exactly how: moving clocks run slow, and moving rulers shrink.

**Changes:** `− panel and cards` · `+ one flash, seen as two spheres` · `~ (after you answer) the conclusion`

**Metrics:** src = 0.5c · add = — · meas = 3.00 × 10⁸ m/s

**Interaction:** `predict`: "Earth and the ship both measure the flash going at $c$. That means…" Choices: (a) "one of them has measured wrong" (b) "light slows down for the moving ship" (c) "they must measure distances and times differently" ✔ (d) "the flash makes two separate spheres of light". Hint for (a): "Each measured carefully in their own frame, and all experiments agree with both. Neither is the true frame (last lesson)." Hint for (b): "Step 2 showed the opposite: the speed of light is the same for every watcher." Hint for (d): "There is one flash and one light. The two watchers describe the same light differently."

### Step 7 · Adding speeds, properly · technique

**Title:** Einstein's rule for adding speeds

**Scene:** The spheres and panel go. Top: the rule (`text`, big) $u = \dfrac{u' + v}{1 + u'v/c^2}$. Under it a `table` (x 125, columns 170, 120, 120, 120, 120), header "", "$u'$", "$v$", "add", "Einstein": "ball from a train": 20 m/s, 30 m/s, 50 m/s, 50 m/s; "probe from a rocket": $0.5c$, $0.5c$, $c$, $0.8c$; "light from a rocket": $c$, $0.5c$, $1.5c$, $c$ (highlighted).

**Body:**

Speeds do combine, but by a rule Einstein found: $u = (u' + v)/(1 + u'v/c^2)$, where $u'$ is the speed on the ship and $v$ is the ship's speed. For a ball and a train, $u'v/c^2$ is about $10^{-14}$, so the old rule $u = u' + v$ is right to 13 decimal places.

Now put in light, $u' = c$: $u = (c + v)/(1 + v/c) = c$. Whatever the ship's speed, light comes out at $c$. And two speeds below $c$, like $0.5c$ and $0.5c$, always combine to <b>less than $c$</b>.

**Callout (tip):** Check a rule by its extremes: slow things must give the everyday answer, and light must give $c$. Einstein's rule passes both.

**Changes:** `− spheres` · `+ Einstein's rule` · `+ table: three examples`

**Metrics:** src = any · add = Einstein's rule · meas = c

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the ship and its beam (as in step 1, smaller), with "$c$ on the ship" and "$c$ from Earth" under the beam. Right: a `panel` of rules.

**Body:**

- Light in empty space goes at <b>$c = 3.00 \times 10^8$ m/s for every watcher</b>, however fast the torch or the watcher moves.
- Adding speeds, $u = u' + v$, fails for light; experiments from Michelson and Morley to CERN agree.
- Maxwell's laws give $c$, and the laws are the same in every steady frame, so <b>$c$ must be the same</b>.
- So watchers moving past each other must <b>disagree about distances and times</b>.
- Einstein's rule $u = (u' + v)/(1 + u'v/c^2)$ never gives more than $c$.

**Callout (next):** Next: a clock made of light shows how much a moving clock slows down.

**Changes:** `− table` · `+ the ship again` · `+ recap card`

**Metrics:** src = any · add = — · meas = c for everyone

## Recap

- The speed of light in empty space, $c = 3.00 \times 10^8$ m/s, is the same for every steady watcher.
- Adding speeds works for balls and trains, but not for light.
- Michelson and Morley found no ether wind: light goes at $c$ in every direction.
- Same laws everywhere + Maxwell's $c$ = same $c$ for everyone (Einstein's postulates).
- Watchers moving past each other measure distances and times differently.

## Practice

1. A train moving at 30 m/s switches on its headlight. How fast does the light travel, measured from the platform? — **Answer:** $3.00 \times 10^8$ m/s — _Why:_ the speed of light doesn't depend on the speed of its source.
2. A rocket moving at $0.6c$ shines a torch backwards. How fast does Earth measure that light? — **Answer:** $c = 3.00 \times 10^8$ m/s — _Why:_ forwards or backwards, from any source, light goes at $c$ for every watcher.
3. If an ether wind of 30 km/s blew past Earth, what speeds would light have going with it and against it? What was measured? — **Answer:** 300 030 km/s and 299 970 km/s; measured 300 000 km/s both ways — _Why:_ adding speeds gives $c \pm 30$ km/s with $c = 300\,000$ km/s, but Michelson and Morley found no difference.
4. A rocket moving at $0.6c$ fires a probe forward at $0.6c$ (measured on the rocket). How fast does Earth see the probe go? — **Answer:** $0.882c$, about $2.65 \times 10^8$ m/s — _Why:_ $u = (0.6 + 0.6)/(1 + 0.6 \times 0.6) \times c = 1.2/1.36 \times c = 0.882c$, not $1.2c$.
5. You throw a ball forward at 20 m/s from a car doing 30 m/s. By how much does Einstein's rule differ from $20 + 30 = 50$ m/s? — **Answer:** about $3.3 \times 10^{-13}$ m/s less — _Why:_ $u'v/c^2 = 600/(9.0 \times 10^{16}) = 6.7 \times 10^{-15}$, and $50 \times 6.7 \times 10^{-15} = 3.3 \times 10^{-13}$ m/s: far too small to notice.

## Visuals needed

- `body` (spaceship): `polygon` hull with fins, window `counter`, velocity arrow `segment`.
- `ray` (light beam): thick accent `segment` with an arrowhead.
- `card`: three answers that flip after the prediction.
- `rect` bars on a `numberLine` speed scale ($0$ to $2c$), live from the slider.
- Michelson–Morley interferometer (new, for kit `physics-2d`): lamp, half-silvered mirror, two mirrors, eye, beams, and a fringe window whose stripes slide by a given fraction. Until it exists: `counter`, `segment`s and `rect`s.
- `circle` (solid and dashed): one flash as two spheres.
- `table`: Einstein's rule on three examples.
- `panel`: working and recap rules.

## Next up

`time-dilation`: if everyone measures the same speed of light, a clock made of bouncing light must tick slower when it moves; you work out how much slower.
