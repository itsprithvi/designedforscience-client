---
id: motor-effect
module: 06-electricity-and-magnetism
title: 'The motor effect: current + magnet = push'
summary: A ceiling fan has no engine and burns nothing, yet it spins all day. Put a wire carrying a current between two magnet poles and watch it jump.
level: beginner
minutes: 9
requires: [electromagnets]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# The motor effect: current + magnet = push

## Why this matters

Switch on a ceiling fan, a mixer-grinder or a toy car and something spins. No fuel burns. Inside each one is an electric motor: magnets and a coil of copper wire. This lesson finds the push that turns it, which way it points, and how to make it stronger.

## Goals

1. See that a wire carrying a current across a magnet's field is pushed, at right angles to the field (ticks at step 2)
2. Explain the push as the wire's field adding to the magnet's field (ticks at step 3)
3. Say that the push grows with the current, and flips when the current or the magnet is reversed (ticks at step 5)
4. Use Fleming's left-hand rule to find the direction of the push (ticks at step 7)
5. Explain how two pushes on a coil make a motor turn (ticks at step 8)

## Misconceptions this lesson fixes

- **The wire is pulled towards one of the poles, like a pin** → the push is at right angles to the field lines, up or down, never towards N or S (steps 2 and 7).
- **Magnets don't affect copper, so nothing happens** → copper alone feels nothing, but copper carrying a current is pushed (step 2).
- **Reversing the current and the magnet together reverses the push** → two flips cancel; the push is back where it started (step 5).
- **Any hand works for the rule** → the right hand gives the opposite answer; motors use the left hand (step 6).

## Metrics (HUD)

| key  | label     | meaning                                         |
| ---- | --------- | ----------------------------------------------- |
| cur  | Current   | current in the wire, in amps, and its direction |
| push | Push      | size of the push on the wire, in millinewtons   |
| dir  | Direction | which way the push points                       |

Checked values (python3): the model wire has 5 cm in the field of a magnet of strength 0.10 T (not named for learners), so the push is $F = BIL = 0.10 \times I \times 0.05$ N $= 5$ mN per amp: 0.5 A → 2.5 mN, 1 A → 5 mN, 2 A → 10 mN, 3 A → 15 mN, 4 A → 20 mN. A 1 g paper clip weighs $0.001 \times 9.8 = 0.0098$ N ≈ 10 mN. Directions: field +x (right), current out of the screen (+z): $\hat z \times \hat x = +\hat y$, push up; current into the screen gives push down; field down (−y) and current in (−z): $(-\hat z) \times (-\hat y) = -\hat x$, push left. Coil (practice 5): 50 turns × 10 mN = 500 mN = 0.5 N.

## Storyboard

### Step 1 · A fan with no engine · problem

**Title:** What pushes a fan round?

**Scene:** Left: a ceiling fan seen from below (centre (220, 245)): a hub (`circle`, r 40) and three blades (`polygon`s) at 90°, 210° and 330°, with a curved arrow (`arc`, arrow) labelled "spins" and the caption "ceiling fan, seen from below". Right: a box (`polygon` rect, x 470–770, y 110–330) titled "Inside the motor", holding a red N block, a blue S block and a copper coil (`polygon` rect outline, tone `accent`) between them, labelled "coil of copper wire". At the top: "Electricity in, spinning out. What pushes the coil?" (tone `unknown`).

**Body:**

A ceiling fan burns no fuel and has no engine. Yet when you switch it on, it <b>spins</b>.

Open up the motor in its hub and you find two things you have met already: <b>magnets</b>, and a <b>coil of copper wire</b> that carries a current. Something pushes that coil round. What is it?

**Callout (concept):** A motor turns electrical energy into kinetic energy: the energy of movement.

**Changes:** `+ ceiling fan` · `+ the motor inside: magnets and a coil` · `+ the question`

**Metrics:** cur = ? · push = ? · dir = ?

### Step 2 · Switch on · predict

**Title:** A wire between two poles

**Scene:** The fan goes. A strong magnet's two poles face each other: a red block "N" (x 30–110, y 90–390) and a blue block "S" (x 450–530). Seven thin blue field lines (`segment`, arrow at the S end) run from N to S at y 105, 150, …, 375. A copper wire seen end-on (`counter`, r 18, tone `accent`) sits at (280, 240) with a dot in its centre (current out of the screen). Right column (x 560–780): "current: 2 A, out of the screen", "field: from N to S", "push: ?". After the reveal: a green push arrow (`segment`, tone `result`) points up from the wire, and "push: up" replaces "push: ?".

**Body:**

Hang a copper wire between the poles of a strong magnet. Look at it end-on, so the wire is the orange circle. The dot means the current comes <b>out of the screen</b> towards you.

Copper isn't magnetic, so with the current off nothing happens. Now switch on 2 A. What does the wire do?

After the reveal:

The wire is <b>pushed up</b>, at right angles to the field lines. A wire carrying a current across a magnetic field feels a force. This is the <b>motor effect</b>.

**Callout (warn):** The wire isn't pulled towards N or towards S, the way a magnet pulls a pin. The push is at right angles to the field lines.

**Changes:** `− fan` · `+ magnet poles and field lines` · `+ wire carrying 2 A out of the screen` · `~ (after you answer) push arrow, up`

**Metrics:** cur = 2 A, out · push = ? · dir = ? (after the reveal: up)

**Interaction:** `predict`: "With 2 A flowing, the wire…" Choices: (a) "is pulled towards the N pole" (b) "is pulled towards the S pole" (c) "is pushed up, across the field lines" ✔ (d) "stays put: magnets don't pull on copper". Hint for (a) and (b): "A pole pulls on iron, not on copper. The push on a current is at right angles to the field lines, not along them." Hint for (d): "True with the current off. But a current makes its own magnetic field, and that changes things."

### Step 3 · Two fields meet · derive

**Title:** Why the wire is pushed

**Scene:** As step 2 with the push arrow. A `toggle` picks which field is drawn:

- **Magnet's field:** the seven straight lines from N to S.
- **Wire's field:** the poles fade (alpha 0.25) and the straight lines go; three circles (`arc`s with arrows, r 38, 66 and 100) run anticlockwise round the wire.
- **Both together:** the poles come back. Six field lines start at the N pole at the same heights as before (without the one at y 195) and bend: under the wire they bunch together, above it they spread out.

Right column: a note for each view; for "Both together": "below the wire: strong", "above the wire: weak", "push: strong → weak".

**Body:**

The current makes its own magnetic field: circles round the wire, as you saw with electromagnets. Here they go anticlockwise.

Now add the two fields. <b>Under the wire</b>, the circles point the same way as the magnet's field (left to right), so the field is stronger and the lines bunch up. <b>Above the wire</b>, they point opposite ways and partly cancel, so the field is weaker.

The bunched lines act like a stretched catapult band. They push the wire <b>from the strong side to the weak side</b>: up.

**Callout (tip):** Field lines behave a little like stretched rubber bands that also push each other apart. Where they crowd together, they push hardest.

**Changes:** `+ switch: magnet's field, wire's field, both` · `~ the field lines combine`

**Metrics:** cur = 2 A, out · push = ? · dir = up

**Interaction:** `toggle`: "Magnet's field", "Wire's field", "Both together" (starts on "Both together"). The field lines and the right-column note update.

### Step 4 · More current · explore

**Title:** More current, bigger push

**Scene:** Back to the step-2 picture. The push arrow's length is 6 units per mN (60 units at 2 A). Right column: "current: 2 A", "push: 10 mN up", and at 2 A, "about the weight of a paper clip". A slider sets the current from 0 to 4 A in steps of 0.5 A. At 0 A the arrow vanishes and the readout says "no push".

**Body:**

Drag the current slider. With no current, there is no push at all. At 2 A the push is 10 mN (millinewtons; 1 mN is a thousandth of a newton), about the weight of a paper clip.

Double the current to 4 A and the push <b>doubles</b> to 20 mN. The push is <b>proportional to the current</b>.

**Callout (concept):** Two other things also make the push bigger: a stronger magnet, and a longer piece of wire inside the field. Here 5 cm of wire sits in the field.

**Changes:** `− switch` · `+ current slider` · `~ the push arrow grows and shrinks`

**Metrics:** cur = 2 A, out · push = 10 mN · dir = up (live: 1 A → 5 mN, 3 A → 15 mN, 4 A → 20 mN, 0 A → 0 mN, none)

**Interaction:** `slider`: current 0–4 A, steps of 0.5 A (starts at 2 A). The arrow, the readout and the metrics update live.

### Step 5 · Flip it · explore

**Title:** What reverses the push?

**Scene:** As step 4 at 2 A. A `toggle` with four cases:

- **As before:** N on the left, current out of the screen (dot): push up.
- **Flip the current:** the dot becomes a cross (current into the screen): push down.
- **Flip the magnet:** N and S swap sides, the field arrows point left; current out: push down.
- **Flip both:** S on the left, current into the screen: push up.

Right column: what was flipped and "push: up" or "push: down".

**Body:**

Try each switch. Reverse the current and the push reverses: <b>down</b> instead of up. Turn the magnet round and the push reverses too.

Reverse both, and the two flips cancel: the push is <b>up</b> again, as at the start.

**Callout (insight):** So the direction of the push depends on two directions: the field's and the current's. The next step turns that into a rule you can carry in your hand.

**Changes:** `− current slider` · `+ switch: flip the current, the magnet, or both`

**Metrics:** cur = 2 A, out · push = 10 mN · dir = up (flip the current: 2 A, in · down; flip the magnet: 2 A, out · down; flip both: 2 A, in · up)

**Interaction:** `toggle`: "As before", "Flip the current", "Flip the magnet", "Flip both". The poles, field arrows, wire symbol, push arrow, note and metrics update.

### Step 6 · The left-hand rule · technique

**Title:** Fleming's left-hand rule

**Scene:** Left: three arrows from one point (210, 250), drawn like the corner of a box: a blue arrow to the right labelled "First finger: Field", a teal arrow slanting down-left towards you labelled "seCond finger: Current", and a green arrow up labelled "thuMb: Motion (push)". Right: a small copy of the step-2 setup (N at x 440–480, S at x 700–740, wire at (590, 250) with a dot, green push arrow up). Under it: "field →, current out, push ↑".

**Body:**

Hold out your <b>left hand</b>. Point your first finger, second finger and thumb at right angles to each other, like the corner of a box.

Point your <b>F</b>irst finger along the <b>F</b>ield (from N to S). Point your se<b>C</b>ond finger along the <b>C</b>urrent. Your thu<b>M</b>b now points along the <b>M</b>otion: the direction of the push.

Check it on the wire: field to the right, current towards you, thumb up. That matches.

**Callout (warn):** Use your left hand. Your right hand gives exactly the opposite answer. (The right hand has its own rule, for generators, in the next lesson.)

**Changes:** `− flip switch` · `+ three finger arrows` · `+ small copy of the wire`

**Metrics:** cur = 2 A, out · push = 10 mN · dir = up

### Step 7 · Your turn · predict

**Title:** A magnet turned on its side

**Scene:** The magnet is turned: a red "N" block on top (x 120–440, y 30–100) and a blue "S" block below (y 360–430), with seven field lines running down from N to S. The wire at (280, 230) now has a cross: current into the screen. Right column: "current: 2 A, into the screen", "field: down, N to S", "push: ?". After the reveal: a green push arrow points left from the wire, and "push: left" replaces "push: ?".

**Body:**

Now the field points down the screen, and the current flows <b>into</b> the screen. Use your left hand. Which way is the wire pushed?

After the reveal:

First finger down (the field), second finger away from you (the current): your thumb points <b>left</b>. The push is still at right angles to both the field and the current.

**Changes:** `− finger arrows` · `+ magnet turned on its side` · `~ current into the screen` · `~ (after you answer) push arrow, left`

**Metrics:** cur = 2 A, in · push = 10 mN · dir = ? (after the reveal: left)

**Interaction:** `predict`: "The wire is pushed…" Choices: (a) "down, towards S" (b) "left" ✔ (c) "right" (d) "up, towards N". Hint for (a) and (d): "That is along the field lines. The push is always at right angles to the field." Hint for (c): "Check the current: into the screen, so your second finger points away from you."

### Step 8 · Wire to motor · insight

**Title:** Two pushes turn a coil

**Scene:** The step-2 magnet again (N left, S right), field lines faded. A coil seen end-on, lying flat: its left side at (190, 240) with a dot (current out), its right side at (370, 240) with a cross (current in), joined by a thick copper line (the coil seen edge-on). A dashed `circle` (r 90) shows the path the sides will follow. A green push arrow up on the left side, a green push arrow down on the right side, and a curved arrow (`arc`, r 125) clockwise over the top labelled "turns". Right column: "left side: pushed up", "right side: pushed down", "so the coil turns".

**Body:**

A motor uses a <b>coil</b>: a loop of wire. The current goes out of the screen along one side and back into the screen along the other.

So the two sides are pushed opposite ways: the left side up, the right side down. Together the pushes <b>turn the coil</b>.

After half a turn the sides would swap places, and the pushes would turn it back. A <b>split-ring commutator</b>, a ring cut in two that turns with the coil, reverses the current every half turn, so the coil keeps turning the same way.

**Callout (tip):** Real motors use many turns of wire, a stronger magnet and a bigger current to get a bigger turning effect. Each turn of the coil adds its own push.

**Changes:** `− the turned magnet` · `+ a coil seen end-on` · `+ opposite pushes on its two sides` · `+ turning arrow`

**Metrics:** cur = 2 A · push = 10 mN on each side · dir = the coil turns

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The step-8 coil between the poles stays. The right-column labels are replaced by three short rules: "current + field → a push", "push ⟂ field and current", "left hand: F field, C current, M motion".

**Body:**

- A wire carrying a current across a magnetic field is <b>pushed</b>: the motor effect.
- The push is at right angles to the field and to the current, never towards a pole.
- It grows with the current, the strength of the magnet and the length of wire in the field.
- Reverse the current or the magnet and the push reverses. Reverse both and it doesn't.
- <b>Fleming's left-hand rule:</b> First finger Field, seCond finger Current, thuMb Motion.
- In a motor, the two sides of a coil are pushed opposite ways, so it turns; a commutator keeps it turning.

**Callout (next):** Next: run the motor backwards. Move a wire through a magnetic field and a current appears. That is a generator.

**Changes:** `− labels on the coil` · `+ the three rules`

**Metrics:** cur = 2 A · push = 10 mN · dir = ⟂ field and current

## Recap

- Current + magnetic field → a push on the wire (the motor effect).
- The push is at right angles to both the field and the current.
- Bigger current, stronger magnet or longer wire in the field → bigger push.
- Reversing the current or the field reverses the push; reversing both leaves it unchanged.
- Fleming's left-hand rule: First finger = Field, seCond finger = Current, thuMb = Motion.
- A motor's coil turns because its two sides are pushed opposite ways; the commutator reverses the current every half turn.

## Practice

1. The current in a wire between two magnet poles is tripled. What happens to the push? — **Answer:** it is 3 times as big — _Why:_ the push is proportional to the current.
2. A wire carrying 2 A feels a push of 10 mN. What push does it feel with 5 A? — **Answer:** 25 mN — _Why:_ 5 A is 2.5 times 2 A, and $2.5 \times 10 = 25$ mN.
3. The field points from left to right across the screen (N on the left). The current flows into the screen. Which way is the wire pushed? — **Answer:** down — _Why:_ first finger right, second finger away from you: the thumb points down. (Current out of the screen would give up.)
4. In a motor, you reverse both the battery and the magnet. Which way does the motor turn now? — **Answer:** the same way as before — _Why:_ each reversal flips the push; two flips cancel.
5. One side of a motor coil feels a push of 10 mN for each turn of wire. The coil has 50 turns. What is the total push on that side, in newtons? — **Answer:** 0.5 N — _Why:_ each turn adds its own push: $50 \times 10 = 500$ mN $= 0.5$ N.

## Visuals needed

- `magnet` (new, for kit `physics-2d`): a pair of facing poles, N red and S blue, with field lines between them. Until the kit exists: `polygon` rects with `text` "N"/"S" and `segment` field lines with arrows.
- `wire` end-on (new): a copper circle with a dot (current out of the screen) or a cross (into the screen). Until the kit exists: `counter` (tone `accent`) plus a small `counter` dot or two crossed `segment`s.
- `fieldLines` (planned): the combined field of a magnet and a wire. Until the kit exists: open `polygon`s traced from the field's stream function $\psi = y - k\ln r$ (lines bunch under the wire, spread above it).
- `force`: `segment` arrows (tone `result`), length 6 units per mN.
- Fleming's left-hand rule: three `segment` arrows from one point (one slanting, to look 3D) with `text` labels.
- A ceiling fan from below: `circle` hub and `polygon` blades; an `arc` with an arrow for spinning.

## Next up

`generators`: run the motor effect backwards: moving a wire or a magnet makes a current, which is how power stations and bicycle dynamos work.
