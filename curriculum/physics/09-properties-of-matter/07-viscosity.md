---
id: viscosity
module: 09-properties-of-matter
title: Viscosity and terminal velocity
summary: With no air, a raindrop from a cloud 2 km up would land at 198 m/s. Real rain lands at about 9 m/s. Find out what stops it speeding up, and why honey pours so slowly.
level: intermediate
minutes: 10
requires: [fluid-flow, friction]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Viscosity and terminal velocity

## Why this matters

Rain falls from clouds kilometres high, yet it lands gently. Honey pours slowly while water splashes, and a marble sinks slowly through shampoo. All of these come from one idea: fluids have friction inside them, called viscosity. It explains why every falling object, from a raindrop to a skydiver, stops speeding up and falls at a steady terminal velocity.

## Goals

1. Explain why a falling object reaches a steady terminal velocity (ticks at step 2)
2. Describe viscosity as friction between layers of a fluid (ticks at step 3)
3. See that the drag on a small ball grows in step with its speed (ticks at step 4)
4. Find the terminal velocity of a ball in a liquid with Stokes' law (ticks at step 5)
5. Explain why bigger balls sink faster through a liquid (ticks at step 6)
6. Measure a viscosity with a falling ball (ticks at step 7)

## Misconceptions this lesson fixes

- **A falling object keeps speeding up until it lands** → drag grows with speed until it balances the weight; the raindrop levels off at about 9 m/s, not 198 m/s (step 2).
- **At terminal velocity there is no force on it, or gravity has stopped** → the weight still acts; drag and upthrust balance it, so the net force is zero (steps 2 and 4).
- **Thick liquids are just heavier** → viscosity is about layers rubbing, not density: honey is less than 1.5 times as dense as water but about 10,000 times as viscous (step 3).
- **Size can't matter: everything falls together** → that is true with no fluid; in a liquid a ball with twice the radius sinks four times as fast (step 6).

## Metrics (HUD)

| key  | label             | meaning                                      |
| ---- | ----------------- | -------------------------------------------- |
| eta  | Viscosity         | how strongly the fluid's layers rub, in Pa s |
| v    | Speed             | how fast the object or plate moves           |
| drag | Drag              | the fluid's push against the motion          |
| vt   | Terminal velocity | the steady speed where the forces balance    |

Checked numbers (python3), $g = 9.8$ m/s². Raindrop with no air from 2000 m: $\sqrt{2 \times 9.8 \times 2000} = 198$ m/s = 713 km/h; a big real drop lands at about 9 m/s (graph $v = 9 \tanh(9.8t \div 9)$: 4.5, 7.2, 8.8, 9.0 m/s at 0.5, 1, 2, 3 s). Plate 10 cm × 10 cm (0.01 m²) at 0.1 m/s on 1 mm of liquid: $F = \eta \times 0.01 \times 0.1 \div 0.001 = \eta \times 1$, so water 0.001 N, sunflower oil 0.05 N, glycerine 1.4 N, honey 10 N (honey ÷ water = 10,000). Steel ball $r = 2$ mm, $\rho = 7800$ kg/m³, in glycerine $\sigma = 1260$ kg/m³, $\eta = 1.4$ Pa s: volume $\tfrac43 \pi r^3 = 3.35 \times 10^{-8}$ m³; weight 2.56 mN; upthrust 0.41 mN; weight − upthrust 2.15 mN; drag $6\pi\eta r v = 0.0528$ N per m/s = 0.528 mN per cm/s; $v_t = 2r^2(\rho - \sigma)g \div 9\eta = 0.512736 \div 12.6 = 0.0407$ m/s = 4.07 cm/s. Slider: 1 cm/s → drag 0.53 mN, net 1.62 mN; 2 → 1.06, 1.09; 3 → 1.58, 0.56; 4 → 2.11, 0.04; 4.07 → 2.15, 0; 5 → 2.64, −0.49. Radius 1 mm: 0.27 mN, 1.02 cm/s; 3 mm: 7.25 mN, 9.16 cm/s. Viscometer: 20 cm in 4.9 s, $v = 0.0408$ m/s, $\eta = 0.512736 \div (9 \times 0.0408) = 1.40$ Pa s. Scene scales: forces 40 units per mN; jar 10 units per cm in step 7.

## Storyboard

### Step 1 · A raindrop · problem

**Title:** How fast does a raindrop land?

**Scene:** Top left a cloud (`circle`s, tone `muted`, filled) at y 40–90. A raindrop (`circle`, tone `blue`) at (150, 200) with a short arrow down. Ground (`segment`) at y 400. A height bracket (`segment`, arrows at both ends) at x 60 from the cloud to the ground, labelled "2 km". On the right a `table`: "Air? | Landing speed", "no air | 198 m/s", "real air | ?" (the "?" in tone `unknown`).

**Body:**

A raindrop falls from a cloud 2 km up. With no air in the way, energy gives its landing speed: $v = \sqrt{2gh} = \sqrt{2 \times 9.8 \times 2000} = 198$ m/s. That is over 700 km/h.

Rain that fast would hurt badly. Yet rain lands gently on your hand. <b>How fast does a real raindrop land, and why?</b>

**Changes:** `+ cloud, raindrop and ground` · `+ landing speeds, one unknown`

**Metrics:** eta = — · v = ? · drag = ? · vt = ?

### Step 2 · Your guess · predict

**Title:** How does its speed change as it falls?

**Scene:** The table goes. On the right `axes` (x 420–750, y 60–350): time 0–4 s across, speed 0–20 m/s up. A dashed `plot` "no air" climbs at 9.8 m/s every second and leaves the top at 2 s. After the reveal: a curve (`plot`, tone `result`) rises fast and levels off at 9 m/s, with a dashed line at 9 m/s labelled "terminal velocity: 9 m/s".

**Body:**

The drop starts from rest at the cloud. Air pushes back on it as it moves. What happens to its speed?

After the reveal:

The speed grows fast, then <b>levels off</b>: about 9 m/s for a big drop. The faster the drop falls, the harder the air pushes back. Soon that push, the <b>drag</b>, equals the drop's weight. The forces balance, so the speed stops changing.

This steady speed is called the <b>terminal velocity</b>.

**Callout (warn):** At terminal velocity gravity hasn't switched off. The weight still pulls down; the drag balances it, so the net force is zero and the speed stays the same.

**Changes:** `− the table` · `+ speed–time graph with the no-air line` · `~ (after you answer) the real drop's curve and terminal velocity`

**Metrics:** eta = — · v = ? · drag = ? · vt = ? (after the answer: vt = 9 m/s)

**Interaction:** `predict`: "As the raindrop falls, its speed…" Choices: (a) "keeps growing all the way down" (b) "grows at first, then stays steady" ✔ (c) "grows, then drops again near the ground" (d) "is steady from the moment it leaves the cloud". Hint for (a): "Then it would land at 198 m/s. Air pushes back harder the faster the drop goes." Hint for (c): "The air is much the same all the way down. Once the forces balance, nothing changes them." Hint for (d): "It starts from rest, so it must speed up first. Air only pushes back once the drop is moving."

### Step 3 · Layers that rub · explore

**Title:** Viscosity: friction inside a liquid

**Scene:** The cloud and graph go. Left: a thin layer of liquid (`rect`, tinted by liquid) between a fixed bottom plate (`rect`, x 80–460, y 330) and a top plate (`rect`, x 120–400, y 216) that moves right, with a pull arrow and "0.1 m/s". Inside the liquid, four layer arrows (`segment`s) get shorter towards the bottom; "fixed" under the bottom plate and "1 mm (drawn bigger)" beside a bracket. Right: a `table` "liquid | η (Pa s) | force": water 0.001 | 0.001 N; sunflower oil 0.05 | 0.05 N; glycerine 1.4 | 1.4 N; honey 10 | 10 N, with the chosen row highlighted. Under it the readout "$F = \eta \times 0.01 \times 0.1 \div 0.001 = 1.4$ N".

**Body:**

Slide a plate over a thin layer of liquid. The liquid touching the plate moves with it; the liquid at the bottom stays still. Each layer in between slides over the next one and <b>rubs</b> on it.

This friction inside a fluid is called <b>viscosity</b>, $\eta$ (eta), measured in pascal seconds (Pa s). The force to slide the plate is $F = \dfrac{\eta A v}{d}$: bigger plate area $A$, faster speed $v$ or thinner layer $d$ all need more force. Switch liquids: honey needs 10,000 times the force water does.

**Callout (concept):** Viscosity isn't density. Honey is less than 1.5 times as dense as water, but about 10,000 times as viscous.

**Changes:** `− cloud and graph` · `+ plate sliding over a liquid` · `+ table of viscosities` · `+ liquid chooser`

**Metrics:** eta = 1.4 Pa s · v = 0.1 m/s · drag = 1.4 N · vt = — (live: water 0.001 Pa s, 0.001 N; oil 0.05, 0.05 N; honey 10, 10 N)

**Interaction:** `toggle`: "Water", "Sunflower oil", "Glycerine" (starts here), "Honey". The liquid's tint, the highlighted row, the readout and the metrics update.

### Step 4 · Drag grows with speed · explore

**Title:** A steel ball sinking in glycerine

**Scene:** Left: a tall jar of glycerine (`rect`, x 70–230, y 50–420) with a steel ball (`circle`, filled, radius 14, "drawn bigger") at (150, 210). Three force arrows on the ball (40 units per mN): weight (tone `accent`) down, 102 units; upthrust (tone `teal`) up, 16 units; drag (tone `error`) up, length set by the speed. Labels right of the jar: "drag 0.53 mN", "upthrust 0.41 mN", "weight 2.56 mN". Right: `axes` (x 440–760, y 60–330): speed 0–5 cm/s across, force 0–3 mN up; the drag line from the origin (tone `error`), a dashed level line at 2.15 mN labelled "weight − upthrust", and a `point` at the current speed on the drag line. A readout under the graph: "1 cm/s: drag 0.53 mN, net 1.62 mN down: speeds up".

**Body:**

A steel ball 2 mm in radius sinks through glycerine. Its <b>weight</b> is 2.56 mN (millinewtons: 1 mN = 0.001 N). The liquid also pushes up with an <b>upthrust</b> of 0.41 mN, the weight of glycerine the ball pushes aside.

Drag the speed. For a small, slow ball, the drag grows <b>in step with the speed</b>: 0.53 mN for every 1 cm/s. At 4.07 cm/s, drag + upthrust = weight, and the ball sinks at a steady speed. Go faster and drag wins: the ball slows back down.

**Changes:** `− plates and table` · `+ jar of glycerine with a steel ball and its three forces` · `+ graph of drag against speed` · `+ speed slider`

**Metrics:** eta = 1.4 Pa s · v = 1 cm/s · drag = 0.53 mN · vt = ? (live: at 4.07 cm/s, drag 2.15 mN, vt = 4.07 cm/s)

**Interaction:** `slider`: speed, 0–5 cm/s in steps of 0.5 cm/s, plus a stop at 4.07 cm/s (starts at 1 cm/s). The drag arrow, its label, the graph point, the readout and the metrics update. The readout says "speeds up", "balanced: steady speed" (at 4.07) or "slows down".

### Step 5 · Where the forces balance · derive

**Title:** Stokes' law and the terminal velocity

**Scene:** The slider and graph go; the ball sinks at 4.07 cm/s, with drag 2.15 mN so the arrows balance. On the right a `panel` "At terminal velocity": "drag + upthrust = weight", "$6\pi\eta r v = \tfrac43 \pi r^3 (\rho - \sigma) g$", "$v_t = \dfrac{2 r^2 (\rho - \sigma) g}{9 \eta}$", "$= \dfrac{2 \times 0.002^2 \times 6540 \times 9.8}{9 \times 1.4}$", "$= 0.0407$ m/s $= 4.07$ cm/s".

**Body:**

For a small ball moving slowly, the drag is $6\pi\eta r v$. This is <b>Stokes' law</b>: drag grows with the viscosity, the radius and the speed. Here $6\pi \times 1.4 \times 0.002 = 0.0528$ N per m/s, which is 0.53 mN per cm/s.

Weight − upthrust is $\tfrac43 \pi r^3 (\rho - \sigma) g$, with $\rho$ the steel's density (7800 kg/m³) and $\sigma$ (sigma) the glycerine's (1260 kg/m³). Set it equal to the drag and solve for $v$: the <b>terminal velocity</b> $v_t = \dfrac{2 r^2 (\rho - \sigma) g}{9 \eta}$.

**Callout (concept):** Stokes' law is for small, slow balls in smooth flow. A raindrop or a skydiver is fast, and its drag grows faster than its speed, but the idea is the same: drag rises until it balances the weight.

**Changes:** `− slider and graph` · `~ ball at terminal velocity, forces balanced` · `+ Stokes' law working`

**Metrics:** eta = 1.4 Pa s · v = 4.07 cm/s · drag = 2.15 mN · vt = 4.07 cm/s

### Step 6 · Bigger balls · insight

**Title:** Twice the radius, four times as fast

**Scene:** The panel goes. The jar holds one ball whose size follows the toggle (radius 7, 14 or 21 units for 1, 2 or 3 mm). On the right three bars (`rect`, 30 units per cm/s) for the three balls' terminal velocities, labelled "1 mm: 1.02 cm/s", "2 mm: 4.07 cm/s", "3 mm: 9.16 cm/s"; the chosen one in tone `result`, the others faint. Under them: "$v_t$ grows with $r^2$".

**Body:**

Switch between steel balls of radius 1, 2 and 3 mm. The terminal velocity has $r^2$ in it, so <b>twice the radius gives four times the speed</b>, and three times the radius gives nine times.

Why? The weight grows with $r^3$ (the volume) but Stokes' drag only with $r$. A bigger ball has much more weight for each bit of drag, so it must go faster before the drag catches up.

**Callout (insight):** With no fluid at all, every ball would fall together, as in free fall. It is the drag that makes size matter.

**Changes:** `− the working` · `+ terminal-velocity bars` · `+ ball size chooser`

**Metrics:** eta = 1.4 Pa s · v = 4.07 cm/s · drag = 2.15 mN · vt = 4.07 cm/s (live: 1 mm: 1.02 cm/s, 0.27 mN; 3 mm: 9.16 cm/s, 7.25 mN)

**Interaction:** `toggle`: "1 mm", "2 mm" (starts here), "3 mm". The ball, the highlighted bar and the metrics update.

### Step 7 · Measuring viscosity · technique

**Title:** Time a ball, find the viscosity

**Scene:** The bars go. The jar has two marks (`segment`s, dashed) 20 cm apart (y 120 and 320, 10 units per cm), labelled "start" and "stop", with the 2 mm ball between them and "20 cm" beside a bracket; a stopwatch `text` "4.9 s". On the right a `panel` "Measuring $\eta$": "$v_t = 0.20 \div 4.9 = 0.0408$ m/s", "$\eta = \dfrac{2 r^2 (\rho - \sigma) g}{9 v_t}$", "$= \dfrac{2 \times 0.002^2 \times 6540 \times 9.8}{9 \times 0.0408}$", "$\eta = 1.4$ Pa s".

**Body:**

Turn the formula round to measure a viscosity. Let the ball reach its terminal velocity first, then time it between two marks 20 cm apart: 4.9 s.

Its speed is $0.20 \div 4.9 = 0.0408$ m/s. Solving the terminal-velocity formula for $\eta$ gives <b>1.4 Pa s</b>. This is a <b>falling-ball viscometer</b>; factories use the same idea to check oils and syrups.

**Callout (tip):** Warm honey pours much faster than cold honey: most liquids get far less viscous as they warm up. That is why engine oils are tested at set temperatures.

**Changes:** `− bars and toggle` · `+ start and stop marks, stopwatch` · `+ viscosity working`

**Metrics:** eta = 1.4 Pa s · v = 4.08 cm/s · drag = 2.15 mN · vt = 4.08 cm/s

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The jar with the ball at terminal velocity and its balanced forces, beside a `panel` of rules.

**Body:**

- <b>Viscosity</b> $\eta$ (Pa s) is friction between the layers of a fluid.
- <b>Drag</b> grows with speed. For a small, slow ball it is $6\pi\eta r v$ (Stokes' law).
- A falling object speeds up until drag (plus upthrust) equals its weight: then it moves at its <b>terminal velocity</b>.
- At terminal velocity the forces are balanced, not gone.
- In a liquid, $v_t = \dfrac{2 r^2 (\rho - \sigma) g}{9 \eta}$: twice the radius, four times as fast.

**Callout (next):** Next: the surface of a liquid behaves like a stretched skin. Surface tension, and why drops are round.

**Changes:** `− marks and working` · `+ recap card`

**Metrics:** eta = 1.4 Pa s · v = 4.07 cm/s · drag = 2.15 mN · vt = 4.07 cm/s

## Recap

- Viscosity is internal friction in a fluid, in Pa s.
- Drag grows with speed until it balances the weight: terminal velocity.
- Stokes' law: drag $= 6\pi\eta r v$ for a small, slow ball.
- $v_t = 2r^2(\rho - \sigma)g \div 9\eta$, so $v_t$ grows with $r^2$.

## Practice

1. A ball sinks through oil at a steady 3 cm/s. What is the net force on it? — **Answer:** zero — _Why:_ its speed isn't changing, so the forces on it (weight down, drag and upthrust up) are balanced.
2. A plate of area 0.02 m² slides at 0.2 m/s over a layer of oil 2 mm thick ($\eta = 0.05$ Pa s). What force is needed? — **Answer:** 0.1 N — _Why:_ $F = \eta A v \div d = 0.05 \times 0.02 \times 0.2 \div 0.002 = 0.1$ N.
3. What is the Stokes drag on a ball of radius 1 mm moving at 2 cm/s through glycerine ($\eta = 1.4$ Pa s)? — **Answer:** about 0.53 mN — _Why:_ $6\pi \times 1.4 \times 0.001 \times 0.02 = 0.000528$ N.
4. A 2 mm steel ball sinks through glycerine at 4.07 cm/s. How fast does a 4 mm steel ball sink, if Stokes' law still holds? — **Answer:** about 16.3 cm/s — _Why:_ twice the radius gives $2^2 = 4$ times the terminal velocity: $4 \times 4.07 = 16.3$ cm/s.
5. A steel ball of radius 1 mm (7800 kg/m³) falls at a steady speed through an oil of density 900 kg/m³, taking 10 s to fall 10 cm. What is the oil's viscosity? — **Answer:** about 1.5 Pa s — _Why:_ $v_t = 0.01$ m/s; $\eta = 2 \times 0.001^2 \times 6900 \times 9.8 \div (9 \times 0.01) = 1.50$ Pa s.

## Visuals needed

- `body` (ball) with `force` arrows: a ball in a jar with weight, upthrust and drag arrows to scale. Until the physics kit exists: a filled `circle` and `segment` arrows.
- Layers of a fluid between two plates: `rect` plates, a tinted `rect` of liquid and `segment` arrows getting shorter towards the fixed plate.
- `axes`, `plot`, `point`: speed against time (no-air line, a curve levelling off), drag against speed with a level line.
- `table` of viscosities; `rect` bars for terminal velocities; `panel` for Stokes' law and the viscometer; cloud from filled `circle`s.

## Next up

`surface-tension`: the particles at a liquid's surface are pulled inwards, so the surface acts like a stretched skin; it explains round drops and floating needles.
