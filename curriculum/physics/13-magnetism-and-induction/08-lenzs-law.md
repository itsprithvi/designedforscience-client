---
id: lenzs-law
module: 13-magnetism-and-induction
title: Lenz's law and eddy currents
summary: Drop a magnet down a copper pipe and it drifts down like a feather, though copper is not magnetic. Find out which way induced currents flow, and why they always fight back.
level: intermediate
minutes: 10
requires: [faradays-law, conservation-of-energy]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Lenz's law and eddy currents

## Why this matters

Drop a strong magnet through a 1 m copper pipe and it takes about 5 seconds to come out, ten times longer than in air. A magnet does not even stick to copper. The same effect stops trains, heats pans on an induction cooktop and wastes energy in transformers. This lesson finds the rule behind it.

## Goals

1. Find the direction of an induced current with Lenz's law (ticks at step 4)
2. Explain Lenz's law as conservation of energy, and check it with a sliding rod (ticks at step 5)
3. Explain eddy currents and how they brake, heat and waste energy (ticks at step 8)

## Misconceptions this lesson fixes

- **The induced current helps the magnet along** → it always pushes back; helping would make energy from nothing (steps 2 and 5).
- **The induced field always points against the magnet's field** → it opposes the change; when the field shrinks, the induced field points the same way (step 4).
- **Only magnetic metals like iron react to a magnet** → copper and aluminium are pushed by the currents a moving magnet induces in them (steps 1 and 7).
- **Induced currents need a coil of wire** → any lump of metal carries them, as eddy currents (step 7).

## Metrics (HUD)

| key  | label     | meaning                                         |
| ---- | --------- | ----------------------------------------------- |
| pipe | Pipe drop | time for the magnet to fall 1.0 m down the pipe |
| emf  | Rod EMF   | induced EMF in the sliding rod, volts           |
| I    | Current   | current round the rod's circuit, amperes        |
| F    | Drag      | magnetic force on the rod, newtons              |

Checked values (python3): free fall through 1.0 m: $t = \sqrt{2 \times 1.0 / 9.8} = 0.452$ s ≈ 0.45 s. A strong magnet down a copper pipe falls at a steady speed of about 0.2 m/s, so 1.0 m takes about 5 s (a typical classroom demonstration; the exact time depends on the magnet and the pipe). Sliding rod: $B = 0.50$ T, $L = 0.20$ m, $R = 0.50\ \Omega$. At $v = 2.0$ m/s: $\varepsilon = BLv = 0.50 \times 0.20 \times 2.0 = 0.20$ V; $I = 0.20 / 0.50 = 0.40$ A; $F = BIL = 0.50 \times 0.40 \times 0.20 = 0.040$ N; power in $Fv = 0.040 \times 2.0 = 0.080$ W; heat $I^2R = 0.40^2 \times 0.50 = 0.080$ W. At $v = 4.0$ m/s: $\varepsilon = 0.40$ V, $I = 0.80$ A, $F = 0.080$ N, power 0.32 W (both ways). Directions: rod moving $+x$ in $B$ along $-z$: force on positive charges $\hat x \times (-\hat z) = +\hat y$, so the current flows up the rod, anticlockwise round the circuit; force on the rod $\hat y \times (-\hat z) = -\hat x$, backwards. Falling magnet with N at the bottom: field near both ends points down; ring below: downward flux grows, induced field up, top face N, pushes the magnet up; ring above: downward flux shrinks, induced field down, bottom face N, pulls the magnet's S end up.

## Storyboard

### Step 1 · Magnet down a pipe · problem

**Title:** Why does the magnet fall so slowly?

**Scene:** Left: a small bar magnet (`polygon` rects, N red at the bottom, S blue on top) at (140, 100) above a dashed fall line (`segment`) to the ground, labelled "in air". Middle: a copper pipe, two tall copper walls (`segment`s, tone accent, x 305 and 355, y 70–400), with an identical magnet inside at the top, labelled "copper pipe". A ground line along y 405. Right: notes (`text`): "drop: 1.0 m", "in air: 0.45 s", "down a copper pipe: ? s" (tone `unknown`), "copper is not magnetic: a magnet won't stick to it" (muted).

**Body:**

Drop a strong magnet from 1.0 m and it hits the floor in 0.45 s. Now drop it down a copper pipe 1.0 m long. It drifts down and comes out after about <b>5 seconds</b>.

Copper is not magnetic: a magnet won't stick to it. Nothing touches the magnet as it falls. <b>So what is holding it up?</b>

**Callout (concept):** You saw in Faraday's law that a changing flux through a loop makes an EMF. The pipe is a stack of copper rings, and the falling magnet changes the flux through every one.

**Changes:** `+ magnet falling in air` · `+ magnet in a copper pipe` · `+ the question`

**Metrics:** pipe = ? · emf = — · I = — · F = —

### Step 2 · Your guess · predict

**Title:** Push the magnet at a ring

**Scene:** The pipe goes. A bar magnet lying flat (`polygon` rects, x 120–280, y 200–240, N on the right) with a teal motion arrow above it "pushed towards the ring". A copper ring seen from the side (`polygon` ellipse, centre (430, 220), 14 × 70, tone accent), labelled "copper ring". Right: a circle (centre (650, 210), radius 60) labelled "the ring's face, seen from the magnet", with "?" (tone `unknown`) in the middle. After the reveal: "N" (tone `error`) in the circle, an anticlockwise `arc` arrow round it, and a red arrow under the magnet pointing left, "push back".

**Body:**

Push the N end of a magnet towards a copper ring. The flux through the ring grows, so a current flows round it, and a current loop is a magnet with two faces.

What does the face nearest the magnet become?

After the reveal:

The near face becomes an <b>N pole</b>. N faces N, so the ring <b>pushes the magnet back</b>. You have to push harder to move the magnet in.

**Changes:** `− pipe` · `+ magnet and ring` · `~ (after you answer) the near face is N, and it pushes back`

**Metrics:** pipe = ? · emf = — · I = — · F = —

**Interaction:** `predict`: "As the N end comes closer, the ring's near face becomes…" Choices: (a) "an S pole, pulling the magnet in faster" (b) "an N pole, pushing the magnet back" ✔ (c) "no pole: a copper ring can't be a magnet" (d) "N or S, depending on how fast you push". Hint for (a): "Then the magnet would speed up, the current would grow, the pull would grow… energy from nothing. That never happens." Hint for (c): "Copper isn't magnetic, but a current in it is. A current loop has an N face and an S face." Hint for (d): "Speed changes how big the current is, not which way it flows."

### Step 3 · In and out · explore

**Title:** Four ways to move the magnet

**Scene:** As step 2 after the reveal. A toggle picks the move: "N in", "N out", "S in", "S out". The magnet flips (ids follow the poles) and slides: in is x 160–320 with the teal arrow pointing right; out is x 90–250 with the arrow pointing left. The circle shows the near face (N, tone `error`, anticlockwise arc; or S, tone `blue`, clockwise arc). The red force arrow under the magnet points left, "pushes it back" (in), or right, "pulls it back" (out). A line under the picture names the face and what it does.

**Body:**

Try all four moves. Push a pole in, and the ring makes the <b>same</b> pole to push it away. Pull a pole out, and the ring makes the <b>opposite</b> pole to hold it back.

Every time, the ring fights the motion. This is <b>Lenz's law</b>: an induced current always flows so as to oppose the change that makes it.

**Callout (tip):** Looking at a face of a current loop: anticlockwise current makes it an N pole, clockwise makes it an S pole.

**Changes:** `+ toggle: N in, N out, S in, S out` · `~ the ring's face and the force on the magnet`

**Metrics:** pipe = ? · emf = — · I = — · F = —

**Interaction:** `toggle`: "N in", "N out", "S in", "S out" (starts at "N in"). The magnet, the motion arrow, the ring's face, the arc and the force arrow update.

### Step 4 · Oppose the change · technique

**Title:** Finding the direction from the flux

**Scene:** The magnet and ring go. Left: a field box (`polygon` rect, x 40–420, y 60–400) of × marks, "B into the screen", with a square copper loop (`polygon` rect, x 130–330, y 130–330, tone accent). Inside the loop: an `arc` arrow (radius 60, centre (230, 230)) for the current and a small symbol at the centre for the loop's own field: ⊙ (out of the screen) or ⊗ (into the screen). A toggle: "B growing", "B steady", "B shrinking"; the crosses brighten, stay or fade. Right: a `panel` "Three questions": "Flux into the screen: growing", "Loop's field: out of the screen", "Current: anticlockwise" (highlighted). Steady: "steady", "none needed", "no current". Shrinking: "shrinking", "into the screen", "clockwise".

**Body:**

Without a magnet to look at, ask three questions. Is the flux through the loop growing or shrinking? The loop's own field must <b>fight that change</b>. Then the right-hand grip rule gives the current: fingers curl with the current, thumb points along the field inside.

Growing flux into the screen: the loop makes a field out of the screen, so the current is anticlockwise. Shrinking: the loop props the flux up with a field into the screen, so the current is clockwise.

**Callout (warn):** Lenz's law opposes the <b>change</b>, not the field. When the field shrinks, the induced field points the same way as the magnet's field, to keep it from falling.

**Changes:** `− magnet and ring` · `+ loop in a field into the screen` · `+ toggle: growing, steady, shrinking`

**Metrics:** pipe = ? · emf = — · I = — · F = —

**Interaction:** `toggle`: "B growing", "B steady", "B shrinking" (starts at "B growing"). The crosses, the current arc, the centre symbol and the panel update.

### Step 5 · Why it must be so · derive

**Title:** Lenz's law is energy conservation

**Scene:** The loop goes. Left: field box (x 40–440, y 60–400) of × marks. Two copper rails (`segment`s, y 120 and 300, x 80–400) joined at the left by a resistor (zigzag `polygon`, x 80, labelled $R$). A copper rod (`segment`, x 300, y 110–310) slides on the rails: teal arrow right "$v$", red arrow left "$F$" on the rod, and current arrows (tone `blue`, "$I$") along the top rail (pointing left) and the bottom rail (pointing right). A double arrow "$L$" at x 55. Above the panel: "B = 0.50 T, L = 0.20 m, R = 0.50 Ω, v = 2.0 m/s". Right: `panel` "Follow the energy": "$\varepsilon = BLv = 0.20$ V", "$I = \varepsilon / R = 0.40$ A", "$F = BIL = 0.040$ N, backwards", "You put in $Fv = 0.080$ W", "Heat out: $I^2R = 0.080$ W" (highlighted).

**Body:**

Slide the rod to the right. The loop's area grows by $L \times v$ every second, so its flux grows by $BLv$: that is the EMF, <b>$\varepsilon = BLv$</b> = 0.50 T × 0.20 m × 2.0 m/s = 0.20 V. It drives 0.40 A round the circuit.

The current in the rod feels the motor-effect force $F = BIL$ = 0.040 N, and it points <b>backwards</b>. To keep the rod moving you push with 0.040 N, putting in $Fv$ = 0.080 W. The resistor turns exactly 0.080 W into heat.

If the force pointed forwards, the rod would speed up by itself and heat the resistor for free. Energy can't come from nowhere, so the force must oppose the motion. That is why Faraday's law has a <b>minus sign</b>: $\varepsilon = -N\,\Delta\Phi / \Delta t$.

**Callout (concept):** Our model ignores friction and the resistance of the rails and rod. Friction makes you push a little harder, and the rails and rod share the heating with the resistor. Either way, the work you put in still all comes out as heat.

**Changes:** `− loop` · `+ rod sliding on rails` · `+ the energy worked out`

**Metrics:** pipe = ? · emf = 0.20 V · I = 0.40 A · F = 0.040 N

### Step 6 · Your turn · technique

**Title:** Push twice as fast

**Scene:** As step 5, but the $v$ arrow doubles in length and the note reads "v = 4.0 m/s". The `panel` "Find F": "$\varepsilon = BLv = 0.40$ V", "$I = \varepsilon / R = 0.80$ A", "$F = BIL = ?$". After the answer: "$F = 0.50 \times 0.80 \times 0.20$", "$F = 0.080$ N" (highlighted), and the $F$ arrow doubles.

**Body:**

Now push the rod at 4.0 m/s. The EMF and the current both double. What force must you push with to keep it moving steadily?

After the reveal:

$F = BIL = 0.50 \times 0.80 \times 0.20 = 0.080$ N. Twice the speed, twice the drag. Your power is now $0.080 \times 4.0 = 0.32$ W, four times as much, and the resistor heats four times as fast: $0.80^2 \times 0.50 = 0.32$ W.

**Changes:** `~ rod speed doubles` · `~ (after you answer) the drag doubles`

**Metrics:** pipe = ? · emf = 0.40 V · I = 0.80 A · F = ? (after the answer: 0.080 N)

**Interaction:** `input`: "Force, in newtons". Answer 0.08, tolerance 0.002. Hint for 0.04: "That is the force at 2.0 m/s. The current has doubled to 0.80 A." Hint for 0.16: "The force grows with the current, not the current squared: $F = BIL$." Hint for 0.32: "That is the power in watts. Force is $BIL$." Any other answer: "Multiply B × I × L: 0.50 × 0.80 × 0.20."

### Step 7 · Back to the pipe · insight

**Title:** Eddy currents hold the magnet up

**Scene:** The rails go. Centre: the copper pipe, tall faint walls (`segment`s, x 330 and 470, y 40–410). The magnet inside (`polygon` rects, N red at the bottom, centre (400, 225)). Two copper rings drawn across the pipe (`polygon` ellipses, 64 × 14) at y 90 (above) and y 360 (below), each with a small current arrow (`segment`, tone `blue`) under its front edge: pointing left above, right below. A red arrow up from the magnet "magnetic drag" and an equal grey arrow down "weight". Left notes (anchored right, x 310): "ring above: pulls it up", "ring below: pushes it up". Right notes (x 495): "drag = weight", "steady speed ≈ 0.2 m/s", "1.0 m in about 5 s" (tone `result`).

**Body:**

Below the falling magnet, the flux through the pipe grows, so the copper there pushes it up, like the ring in step 2. Above it, the flux shrinks, so the copper there pulls it back up. Both fight the fall.

These swirls of current in a solid piece of metal are <b>eddy currents</b>. The faster the magnet falls, the bigger they are, until the drag equals its weight. Then it falls at a steady 0.2 m/s or so, and takes <b>about 5 s</b>.

**Callout (insight):** The magnet's lost gravitational energy is not lost: it heats the pipe, a tiny bit, through the eddy currents.

**Changes:** `− rod and rails` · `+ pipe with two rings` · `+ drag and weight`

**Metrics:** pipe = about 5 s · emf = 0.20 V · I = 0.40 A · F = 0.040 N

### Step 8 · Solid or slotted · explore

**Title:** Brakes, cookers and wasted heat

**Scene:** Left: a pendulum, pivot `counter` at (180, 50), rod (`segment`) to a copper plate at the bottom. The plate is a solid rect (x 120–240, y 230–310), or a comb shape (`polygon`) with four deep slots. Under it a magnet's pole face (`polygon` rect, tone `error`, x 110–250, y 330–360, "magnet"). Right: `axes` (x 380–760, y 70–330), time 0–5 s, swing angle −30° to 30°: a `plot` of the swing, $30°\,e^{-t/\tau}\cos(2\pi t)$, with $\tau$ = 0.6 s (solid) or 6 s (slotted); the other case dashed and faint. Under the graph: "solid: stops in about 2 swings" or "slotted: keeps swinging". A toggle switches the plate.

**Body:**

A copper plate swings through a magnet's field. Solid, it stops within about two swings: big eddy currents swirl round inside it and brake it. Cut slots in it and the swirls are broken up. It <b>keeps swinging</b>.

Eddy-current brakes stop some trains and roller coasters smoothly, with nothing rubbing. An <b>induction cooktop</b> sets eddy currents swirling in the pan's base, which heats it.

**Callout (insight):** Transformer cores are built from thin, insulated iron sheets for the same reason as the slots: to break up eddy currents, which would waste energy as heat.

**Changes:** `− pipe` · `+ swinging plate over a magnet` · `+ toggle: solid or slotted`

**Metrics:** pipe = about 5 s · emf = 0.20 V · I = 0.40 A · F = 0.040 N

**Interaction:** `toggle`: "Solid plate", "Slotted plate" (starts at "Solid plate"). The plate shape, the highlighted curve and the line under the graph update. (The curves are an illustration of the two cases, not measured data.)

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The step-7 pipe on the left, smaller (walls x 130 and 230), with the magnet, the two rings and the drag and weight arrows; a `panel` "Rules" on the right.

**Body:**

- <b>Lenz's law:</b> an induced current flows so as to oppose the change that makes it.
- Push a pole in: the same pole faces it. Pull it out: the opposite pole holds it back.
- It opposes the change in flux, not the field itself.
- It is energy conservation: you do work against the drag, and it comes out as heat. That is the minus sign in $\varepsilon = -N\,\Delta\Phi/\Delta t$.
- A sliding rod gives $\varepsilon = BLv$. Eddy currents in solid metal brake, heat and waste energy.

**Callout (next):** Next: a coil's own changing current changes its own flux. Lenz's law then makes the coil fight changes in its own current: inductance.

**Changes:** `− pendulum` · `+ recap card`

**Metrics:** pipe = about 5 s · emf = 0.20 V · I = 0.40 A · F = 0.040 N

## Recap

- An induced current always opposes the change that causes it (Lenz's law).
- A ring makes the same pole as an approaching magnet, and the opposite pole to a leaving one.
- Lenz's law opposes the change in flux, not the field: a shrinking field is propped up.
- It follows from conservation of energy, and it is the minus sign in Faraday's law.
- Eddy currents in solid metal brake motion, heat pans and waste energy in cores.

## Practice

1. The S end of a magnet is pushed towards a ring. What pole does the ring's near face become, and does it attract or repel? — **Answer:** S, it repels — _Why:_ the ring opposes the approach by making the same pole.
2. A loop sits in a field pointing out of the screen, and the field is getting weaker. Which way does the induced current flow, seen from the front? — **Answer:** anticlockwise — _Why:_ the loop props up the shrinking field with its own field out of the screen; anticlockwise current gives a field out of the screen.
3. A rod 0.50 m long slides at 3.0 m/s across a 0.20 T field on rails. What EMF is induced? — **Answer:** 0.30 V — _Why:_ $\varepsilon = BLv = 0.20 \times 0.50 \times 3.0 = 0.30$ V.
4. The rails in question 3 are joined by a 1.5 Ω resistor. Find the current, the backward force on the rod and the power you must supply. — **Answer:** 0.20 A, 0.020 N, 0.060 W — _Why:_ $I = 0.30/1.5 = 0.20$ A; $F = BIL = 0.20 \times 0.20 \times 0.50 = 0.020$ N; $Fv = 0.020 \times 3.0 = 0.060$ W, the same as $I^2R = 0.04 \times 1.5$.
5. A magnet is dropped down an aluminium pipe, and then down an identical pipe with a slit cut along its whole length. Which magnet falls faster, and why? — **Answer:** the one in the slit pipe — _Why:_ the slit breaks every ring, so the eddy currents can't flow all the way round; the drag is much smaller.

## Visuals needed

- Bar magnet: two `polygon` rects (N red, S blue) whose ids follow the poles, as in `generators`.
- Copper ring seen from the side: `polygon` ellipse (tone accent); its face seen from the magnet: `circle` with a pole letter and an `arc` arrow (anticlockwise for N, clockwise for S).
- `fieldLines` into the screen: field box of × marks kept clear of the loop and labels, as in `magnetic-force-on-charges`; ⊙ and ⊗ symbols from `circle`, `counter` and `segment`s.
- Rails, rod and resistor: `segment`s and a zigzag `polygon`; force, velocity and current arrows as `segment`s.
- Pipe: two `segment` walls and `polygon` ellipse rings; pendulum plate as a `rect` or a comb `polygon`; decaying swing as `axes` + `plot`.

## Next up

`inductance`: Lenz's law turned inward: a coil fights changes in its own current, stores energy in its field, and links to its neighbours.
