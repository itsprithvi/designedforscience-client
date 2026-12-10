---
id: banked-road
module: cases
category: transport
uses: [centripetal-force, inclined-planes]
title: Why mountain roads tilt on bends
summary: On a sharp ghat-road bend the road leans in, like a cycle track. With no grip at all, a car can still get round at one speed. Here is how the tilt does the turning.
level: intermediate
minutes: 6
requires: []
---

# Why mountain roads tilt on bends

## Why this matters

Drive up a ghat road and the sharp bends lean inwards, higher on the outside. That tilt, called banking, lets the road itself push a car round the bend. Two ideas from the course explain it: going round a circle needs a force towards the centre, and a surface pushes at right angles to itself.

## Metrics (HUD)

| key | label              | meaning                                      |
| --- | ------------------ | -------------------------------------------- |
| th  | Bank angle         | how far the road is tilted                   |
| R   | Road’s push        | the normal reaction on the car               |
| F   | Inward force       | the part of the push towards the centre      |
| v   | Speed with no grip | the one speed at which no friction is needed |

## Storyboard

Pictures: the road seen from behind the car, as a `polygon` embankment rising to the right (tone `muted`), its surface a thick `segment`, a dashed flat line and an `angle` mark at its foot; the centre of the bend is to the left (a `muted` arrow, "towards the centre of the bend"). The car is a body `polygon`, a cabin `polygon` and two `counter` wheels, tilted with the road. Forces are arrows from the car's middle, 0.01 scene units per newton: weight $W$ (tone `accent`) down, the road's push $R$ (tone `blue`) at right angles to the road; $R$'s parts are dashed and drawn tip to tail: up ($R\cos\theta$, `blue`), then sideways ($R\sin\theta$, `result`), above the car. Car 1000 kg, bend radius 50 m, $g = 9.8$ m/s².

### Step 1 · A tilted bend · problem

**Title:** How fast can a car take a bend with no grip?

**Scene:** Left: the road at 15° and the car. Right: `panel` (title "The bend"): "bend radius: $r$ = 50 m", "tilted at $\theta$ = 15°", "no grip: spilt oil"; below it "$v$ = ? m/s" (tone `unknown`).

**Body:**

On a mountain road, a sharp bend has a radius of 50 m. The road is not flat: it is <b>tilted 15°</b>, higher on the outside of the bend. Engineers call this banking.

Spilt oil has made the road so slippery there is no grip at all. Is there a speed at which a car can still get round? $v$ = ?

**Changes:** `+ the road, tilted 15° (seen from behind the car)` · `+ the car` · `+ the question`

**Metrics:** th = 15° · R = ? · F = ? · v = ?

### Step 2 · Your guess · predict

**Title:** With no friction, what turns the car?

**Scene:** The road and car with the weight arrow; right: "What pushes the car / towards the centre?". After the reveal: + the road's push $R$, and the text becomes "The road’s push $R$ / tilts towards the centre" (tone `result`).

**Body:**

To go round a bend, a car needs a resultant force <b>towards the centre</b>, the centripetal force. On a flat road that force is friction. Here there is no friction. Only two forces act: the car’s weight $W$ and the road’s push $R$.

**Interaction:** `predict`

- Question: "On the tilted, slippery road, what pushes the car towards the centre?"
- "Nothing: with no friction, the car must skid" — hint: "On a flat road that is true. But on a tilted road one of the two forces is no longer straight up or down."
- "The road’s push, which tilts towards the centre" ✓
- "The weight: it pulls the car down the slope" — hint: "The weight points straight down, not sideways. It cannot pull the car towards the centre."
- "An outward force balances it, so nothing is needed" — hint: "There is no outward force (the centripetal force lesson). Going round a bend needs a real force towards the centre."

**After the reveal:** "<b>The road’s push.</b> A road can only push at right angles to its surface. Tilt the road and its push tilts too, leaning <b>towards the centre</b> of the bend." · "So part of $R$ points sideways, towards the centre. That part can turn the car, with no friction at all."

**Changes:** `− the question` · `+ the weight` · `~ (after you answer) + the road’s push R`

**Metrics:** th = 15° · R = ? · F = ? · v = ?

### Step 3 · Split the push · technique

**Title:** Split the road’s push into up and in

**Scene:** The car with $W$, $R$ and $R$'s two dashed parts. Right: `panel` (title "Car 1000 kg"): "up: $R\cos\theta = W = 9800$ N", "$R = 9800 \div \cos 15°$", "$= 10\,146$ N", "in: $R\sin\theta = 2626$ N".

**Body:**

The car does not rise or sink, so the forces up and down balance: the <b>up part</b> of the push, $R\cos\theta$, equals the weight. For a 1000 kg car, $W = 1000 \times 9.8 = 9800$ N.

So $R = 9800 \div \cos 15° = 10\,146$ N. Its sideways part, $R\sin\theta = 10\,146 \times \sin 15° = 2626$ N, points towards the centre. That is the <b>centripetal force</b>.

**Callout (warn):** Don’t use $R = W\cos\theta$ from the slope lesson here. The crate on the ramp did not move into or out of the slope. The car on the bend is accelerating sideways, towards the centre. So split $R$ into up and sideways instead: $R = W \div \cos\theta$, more than the weight.

**Changes:** `+ R’s up part` · `+ R’s sideways part` · `+ the working`

**Metrics:** th = 15° · R = 10 146 N · F = 2626 N · v = ?

### Step 4 · The no-grip speed · derive

**Title:** $v = \sqrt{rg\tan\theta}$

**Scene:** As step 3. `panel` (title "No grip needed"): "in: $R\sin\theta = \dfrac{mv^2}{r}$", "up: $R\cos\theta = mg$", "divide: $\tan\theta = \dfrac{v^2}{rg}$", "$v = \sqrt{50 \times 9.8 \times \tan 15°}$", "$= 11.5$ m/s, about 41 km/h".

**Body:**

The sideways part must be exactly the centripetal force: $R\sin\theta = mv^2/r$. The up part balances the weight: $R\cos\theta = mg$. Divide the first by the second: $R$ and $m$ cancel, and $\tan\theta = v^2/(rg)$.

So $v = \sqrt{rg\tan\theta} = \sqrt{50 \times 9.8 \times \tan 15°} = 11.5$ m/s, about <b>41 km/h</b>. The mass cancelled, so the same speed works for a scooter or a loaded lorry.

**Callout (tip):** Check the units: $\text{m} \times \text{m/s}^2 = \text{m}^2/\text{s}^2$, and its square root is m/s. $\tan\theta$ has no unit.

**Changes:** `~ the working: from forces to speed`

**Metrics:** th = 15° · R = 10 146 N · F = 2626 N · v = 11.5 m/s

### Step 5 · Change the tilt · explore

**Title:** Steeper bank, faster bend

**Scene:** The road tilts with the slider, carrying the car and its forces. `panel` (title "Bank at …°"): "$\tan θ = …$", "$v = \sqrt{50 \times 9.8 \times …}$", "$= …$ m/s, … km/h". At 0°: "$\tan 0° = 0$", "no sideways part of $R$", "with no grip it cannot turn".

**Body:**

Drag the slider to tilt the road more or less. A steeper bank tilts the push further towards the centre, so the sideways part grows and the car can go <b>faster</b>.

At 0° the road is flat. The push is straight up, there is no sideways part, and with no grip the car cannot turn at all.

**Interaction:** `slider` bank angle, 0° to 30°, step 1, start 15. The road, the car, the forces, the panel and the metrics update. Values: 5° → 6.55 m/s, 10° → 9.30 m/s, 15° → 11.5 m/s, 20° → 13.4 m/s, 25° → 15.1 m/s, 30° → 16.8 m/s (61 km/h).

**Callout (insight):** Compare the flat bend in the centripetal force lesson: there, a dry road’s grip ($\mu = 0.8$) allowed 19.8 m/s on the same 50 m bend. On real roads, banking and grip work together.

**Changes:** `~ the bank angle follows the slider` · `~ the working`

**Metrics:** th = live · R = live · F = live · v = live

### Step 6 · Too slow, too fast · insight

**Title:** What happens at other speeds?

**Scene:** The car at 15° with all forces, and a dashed `error` arrow along the road showing which way it would slide ("slides in" down the bank, "slides out" up it). `panel` (title "Car at … m/s"): "needed: $\dfrac{mv^2}{r} = …$ N", "$R\sin\theta$ gives 2626 N", and the verdict.

**Body:**

The tilt gives exactly the inward force needed at one speed. Slower than that, the push is <b>more than needed</b>: with no grip the car slides down the bank, inwards. Faster, it is <b>not enough</b>: the car slides up and out.

On a normal road, friction makes up the difference, up or down the slope. Switch the speed to see which way the car would slide.

**Interaction:** `toggle` car’s speed: 8 m/s (needs 1280 N: too much inward push, slides in) · 11.5 m/s (just right: no grip needed) · 15 m/s (needs 4500 N: not enough inward push, slides out). Start: 15 m/s.

**Callout (tip):** Real roads tilt gently, usually less than about 6°, so a slow lorry on a wet day does not slide inwards. Indoor cycle-racing tracks tilt by up to about 45° on their bends.

**Changes:** `+ which way the car would slide` · `+ toggle: car’s speed`

**Metrics:** th = 15° · R = 10 146 N · F = 2626 N · v = 11.5 m/s

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The car at 15° with its forces; `panel` (title "Rules"): "up: $R\cos\theta = mg$", "in: $R\sin\theta = \dfrac{mv^2}{r}$", "$v = \sqrt{rg\tan\theta}$", "50 m, 15°: 11.5 m/s".

**Body:**

- A tilted road pushes at right angles to its surface, so its push leans <b>towards the centre</b> of the bend.
- Up part: $R\cos\theta = mg$. Sideways part: $R\sin\theta = mv^2/r$, the centripetal force.
- With no grip, the one safe speed is $v = \sqrt{rg\tan\theta}$, for any mass: 11.5 m/s on a 50 m bend banked at 15°.
- Slower or faster, friction must help.
- Physics used: centripetal force; forces on a slope.

**Callout (insight):** A cyclist or a bird leans into a turn for the same reason: tilting makes the push from the road, or the lift from the wings, point partly towards the centre.

**Changes:** `− the toggle` · `+ rules`

**Metrics:** th = 15° · R = 10 146 N · F = 2626 N · v = 11.5 m/s

## Visuals needed

- Banked road: `polygon` embankment, `segment` surface, dashed flat `segment`, `angle` mark.
- Car from behind: two `polygon`s and two `counter` wheels, placed along the tilted road.
- Forces: `segment`s with arrow heads; R's parts dashed, tip to tail.
