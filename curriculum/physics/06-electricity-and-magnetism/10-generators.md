---
id: generators
module: 06-electricity-and-magnetism
title: 'Generators: moving a magnet makes current'
summary: A bicycle lamp with no battery glows while you pedal and dies when you stop. Find out how moving a magnet makes a current, and why the mains in your home flips 50 times a second.
level: beginner
minutes: 9
requires: [motor-effect]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Generators: moving a magnet makes current

## Why this matters

Many bicycles in India once had a dynamo: a little bottle-shaped box pressed against the tyre. Pedal, and the headlamp glows. Stop, and it goes dark. There is no battery anywhere. The same trick, made enormous, lights every home: almost all of our electricity comes from generators. This lesson shows how they work.

## Goals

1. See that a magnet and a coil make a current only while one moves relative to the other (ticks at step 2)
2. Say how the direction of the current depends on the direction of motion and the pole (ticks at step 3)
3. Say that faster motion and more turns give a bigger voltage (ticks at step 4)
4. Explain the current as the motor effect acting on the charges in a moving wire, and use Fleming's right-hand rule (ticks at step 6)
5. Explain why a turning coil makes alternating current, and what 50 Hz means (ticks at step 8)

## Misconceptions this lesson fixes

- **A magnet sitting inside a coil makes a current** → no motion, no current, however strong the magnet (step 2).
- **The current comes out of the magnet, which slowly runs down** → the magnet loses nothing; the energy comes from whoever moves it (step 2).
- **The meter always swings the same way** → reverse the motion or the pole and the current reverses (step 3).
- **A generator makes a steady, one-way current** → a turning coil makes a current that reverses every half turn: alternating current (steps 7 and 8).
- **The left-hand rule works for generators too** → the left hand gives the wrong direction here; generators use the right hand (step 6).

## Metrics (HUD)

| key    | label   | meaning                                |
| ------ | ------- | -------------------------------------- |
| motion | Motion  | how the magnet, wire or coil is moving |
| meter  | Meter   | the voltage the meter reads, mV or V   |
| cur    | Current | which way the current flows (or none)  |

Checked values (python3): the model coil and magnet give a reading of $0.2\ \text{mV} \times$ turns $\times$ speed (m/s): 200 turns at 1 m/s → 40 mV; 100 turns: 10, 20, 30, 40 mV at 0.5, 1, 1.5, 2 m/s; 200 turns: 20, 40, 60, 80 mV; 300 turns: 30, 60, 90, 120 mV. The meter needle turns 60° at 120 mV (0.5° per mV). Turning coil: $V = 6\sin\theta$ V: 30° → 3.0 V, 60° → 5.2 V, 90° → 6.0 V, 120° → 5.2 V, 150° → 3.0 V, 180° → 0, 210° → −3.0 V, 240° → −5.2 V, 270° → −6.0 V, 300° → −5.2 V, 330° → −3.0 V, 360° → 0. 50 turns a second: one turn takes $1/50$ s = 0.02 s = 20 ms; $50 \times 60 = 3000$ turns a minute; the current reverses twice per turn, 100 times a second. Directions: wire moving up (+y) through a field to the right (+x): $\hat y \times \hat x = -\hat z$, current into the screen; moving down: out of the screen. Practice 5: twice as fast → peak 12 V and 20 Hz.

## Storyboard

### Step 1 · A lamp with no battery · problem

**Title:** Where does the lamp's current come from?

**Scene:** Left: a bicycle wheel (`circle`s r 130 and 120, eight spokes as `segment`s, a hub `counter`) centred at (220, 270). A dynamo (`polygon` rect, x 302–338, y 100–170) with a small roller (`counter`) pressed against the tyre, labelled "dynamo". Two wires (open `polygon`s) run to a headlamp (`circle`, filled, tone `accent`, with short rays) at (540, 160), labelled "lamp". Under the lamp: "pedalling: lamp on", "stopped: lamp off", "no battery". At the top: "No battery. Where does the lamp's current come from?" (tone `unknown`).

**Body:**

A bicycle dynamo is a small box pressed against the tyre. As the wheel turns, it spins a little wheel on top of the dynamo, and the lamp <b>glows</b>.

Stop pedalling and the lamp goes dark. There is no battery anywhere. So where does the current come from?

**Callout (concept):** Inside the dynamo is a magnet that spins next to a coil of copper wire. You met that pair in the motor. Here it runs the other way round.

**Changes:** `+ bicycle wheel with a dynamo` · `+ lamp` · `+ the question`

**Metrics:** motion = ? · meter = ? · cur = ?

### Step 2 · A magnet in a coil · predict

**Title:** A magnet resting inside a coil

**Scene:** The bicycle goes. A coil of copper wire (eight tall `polygon` ellipses, tone `accent`, x 340–520, centred at y 220), labelled "coil: 200 turns". A bar magnet (`polygon` rects: blue half "S", red half "N", 160 × 40) sits inside the coil, N end to the right. Wires (open `polygon`s) run from the two ends of the coil to a meter on the right: a box (x 580–760, y 130–280) with a scale `arc` marked "−", "0" and "+", and a needle (`segment`) from its pivot. Under the meter: "reading: ? mV". Above the magnet: "held still". After the reveal the needle points straight up at 0 and the reading says "0 mV".

**Body:**

Push a bar magnet into a coil, then <b>hold it still</b> there. The coil is joined to a sensitive meter, with zero in the middle of its scale, that shows any voltage, either way.

The magnet's field passes right through every turn of the coil. What does the meter read?

After the reveal:

<b>Zero.</b> A magnet resting in a coil makes no current, however strong it is. Something has to change: the magnet has to <b>move</b>.

**Callout (warn):** The current never comes out of the magnet, and the magnet never runs down. The energy comes from whoever moves the magnet. No movement, no current.

**Changes:** `− bicycle` · `+ coil, magnet and meter` · `~ (after you answer) the needle rests at 0`

**Metrics:** motion = held still · meter = ? · cur = ? (after the reveal: 0 mV · none)

**Interaction:** `predict`: "With the magnet held still inside the coil, the meter reads…" Choices: (a) "a steady voltage: the field passes through the coil" (b) "zero" ✔ (c) "a voltage that slowly fades as the magnet runs down". Hint for (a): "A field sitting still does nothing to the charges in the wire. Something must change." Hint for (c): "A magnet doesn't run down by sitting in a coil. Look for what is missing: movement."

### Step 3 · In and out · explore

**Title:** Move the magnet and the needle swings

**Scene:** As step 2. A `toggle` with four cases:

- **Push in:** the magnet sits half inside (x 250–410) with an arrow above it pointing right, "pushing in". Needle 20° right; "reading: +40 mV".
- **Hold still:** the magnet fully inside, "held still". Needle at 0; "reading: 0 mV".
- **Pull out:** the magnet half inside with an arrow pointing left, "pulling out". Needle 20° left; "reading: −40 mV".
- **Push S end in:** the magnet turned round (S end to the right), arrow pointing right, "pushing in, S end first". Needle 20° left; "reading: −40 mV".

**Body:**

Try each one. While the magnet moves in, the needle swings one way. Hold it still and the needle drops back to zero. Pull it out and the needle swings the <b>other way</b>.

Turn the magnet round and push the S end in: the needle swings the other way again. The current flows only <b>while something moves</b>, and its direction depends on the motion and on the pole.

**Callout (tip):** It doesn't matter which one moves. Hold the magnet still and move the coil over it, and you get the same readings. Only the movement of one relative to the other counts.

**Changes:** `+ switch: push in, hold still, pull out, push the S end in` · `~ the needle swings`

**Metrics:** motion = N end in, 1 m/s · meter = +40 mV · cur = one way (hold still: held still · 0 mV · none; pull out: N end out, 1 m/s · −40 mV · the other way; push S end in: S end in, 1 m/s · −40 mV · the other way)

**Interaction:** `toggle`: "Push in", "Hold still", "Pull out", "Push S end in". The magnet, the arrow, the needle, the reading and the metrics update.

### Step 4 · Faster, more turns · explore

**Title:** What makes a bigger voltage?

**Scene:** The magnet half inside the coil with its "pushing in" arrow, whose length grows with the speed. Two sliders: speed of the magnet, 0 to 2 m/s in steps of 0.5; turns on the coil, 100 to 300 in steps of 100. The coil shows one drawn loop for every 25 turns (4, 8 or 12 loops) and its label says "coil: 200 turns". The needle turns 0.5° per mV; the reading shows the voltage.

**Body:**

Push the magnet in <b>faster</b>: the reading grows. At 1 m/s the 200-turn coil gives 40 mV (millivolts); at 2 m/s, 80 mV. Twice as fast, twice the voltage.

Now give the coil <b>more turns</b>. Each turn makes its own small voltage, and they add up: 300 turns give 1.5 times as much as 200.

**Callout (concept):** A stronger magnet works too. All three make the field through the coil change faster, and the faster it changes, the bigger the voltage.

**Changes:** `− switch` · `+ speed and turns sliders` · `~ the needle and the coil grow`

**Metrics:** motion = N end in, 1 m/s · meter = 40 mV · cur = one way (live: 2 m/s, 200 turns → 80 mV; 2 m/s, 300 turns → 120 mV; 0.5 m/s, 100 turns → 10 mV; 0 m/s → 0 mV, none)

**Interaction:** `slider`: speed 0–2 m/s (step 0.5, starts at 1) and turns 100–300 (step 100, starts at 200). The arrow, the coil, the needle, the reading and the metrics update live.

### Step 5 · Why it works · derive

**Title:** The motor effect, run backwards

**Scene:** The magnet poles from the motor lesson: a red "N" block (x 30–110, y 90–390) and a blue "S" block (x 450–530), with seven blue field lines from N to S. A copper wire seen end-on at (280, 240). A `toggle` moves it:

- **Move up:** a teal arrow points up from the wire, labelled in the right column "wire moves up"; the wire shows a cross (current into the screen). Right column: "its charges move too", "push: along the wire", "current: into the screen".
- **Hold still:** no arrow, no symbol. Right column: "wire held still", "its charges stay put", "no push on them", "current: none".
- **Move down:** a teal arrow down; the wire shows a dot (current out of the screen). Right column: "its charges move too", "push: along the wire", "current: out of the screen".

**Body:**

Why should moving make a current? Look at one wire moving up through a magnet's field. Every charge inside the wire moves up with it.

In the last lesson you saw that a charge moving across a field gets a <b>push at right angles</b> (the motor effect). For these charges, that push points <b>along the wire</b>. So the charges flow along it: a current, here into the screen.

Move the wire down and the push, and the current, reverse. Hold it still: no motion, no push, no current.

**Callout (insight):** A motor: current in, movement out. A generator: movement in, current out. It is the same push, used in opposite directions.

**Changes:** `− coil and meter` · `+ wire between magnet poles` · `+ switch: move up, hold still, move down`

**Metrics:** motion = wire up · meter = — · cur = into the screen (hold still: held still · — · none; move down: wire down · — · out of the screen)

**Interaction:** `toggle`: "Move up", "Hold still", "Move down" (starts on "Move up"). The motion arrow, the current symbol, the notes and the metrics update.

### Step 6 · The right-hand rule · technique

**Title:** Fleming's right-hand rule

**Scene:** Left: three arrows from one point (200, 250), like the corner of a box: a green arrow up labelled "thuMb: Motion", a blue arrow to the right labelled "First finger: Field", and a teal arrow slanting up-right, away from you, labelled "seCond finger: Current". Right: a small copy of step 5 (N at x 510–544, S at x 726–760, wire at (635, 250) with a cross and a teal arrow up). Under it: "motion ↑, field →, current in".

**Body:**

For a generator, use your <b>right hand</b>, fingers at right angles like the corner of a box.

Point your thu<b>M</b>b along the <b>M</b>otion of the wire and your <b>F</b>irst finger along the <b>F</b>ield (N to S). Your se<b>C</b>ond finger then points along the <b>C</b>urrent.

Check it: thumb up, first finger right, and your second finger points <b>into the screen</b>, as in step 5.

**Callout (warn):** Left hand for motors, right hand for generators. Using the wrong hand gives exactly the opposite direction. One way to remember: gene<b>R</b>ators, <b>R</b>ight hand.

**Changes:** `− switch` · `+ three finger arrows (right hand)` · `+ small copy of the moving wire`

**Metrics:** motion = wire up · meter = — · cur = into the screen

### Step 7 · A turning coil · explore

**Title:** Spin a coil, and the current swings both ways

**Scene:** Left: narrower poles (N at x 30–90, S at x 370–430, y 90–390) with faint field lines. A coil seen end-on turns about (230, 240) on a dashed circle of radius 85: side A (copper `counter` with a small "A" beside it) and side B, joined by a thick copper line. The coil starts upright (A at the bottom). Right: a graph (`axes`, angle 0–360° in steps of 90, voltage −7 to 7 V in steps of 3), a faint dashed full curve $V = 6\sin\theta$, a solid green curve traced up to the current angle and a dot at it. A slider turns the coil, 0° to 360° in steps of 30°. While A moves up it shows a cross and B a dot; while A moves down, the symbols swap; at 0°, 180° and 360° neither shows a symbol.

**Body:**

A real generator turns a coil in a magnetic field. Turn it with the slider. This model coil, turned 50 times a second, gives up to 6 V.

When the sides move <b>straight across</b> the field lines (90°), the voltage is biggest: 6 V. When they slide <b>along</b> the lines (0° and 180°), it drops to zero.

After half a turn each side is moving the other way, so the current <b>reverses</b>. A current that keeps reversing like this is <b>alternating current</b> (AC).

**Callout (concept):** The coil connects to the outside through two slip rings, one for each end of the coil, so the alternating current reaches the lamp. (A motor's split ring would flip it back into one direction.)

**Changes:** `− finger arrows` · `+ coil turning between the poles` · `+ voltage graph` · `+ angle slider`

**Metrics:** motion = turned 90° · meter = 6.0 V · cur = one way (live: 30° → 3.0 V, 60° → 5.2 V, 180° → 0 V, none; 270° → −6.0 V, the other way)

**Interaction:** `slider`: angle 0°–360°, steps of 30° (starts at 90°). The coil, the current symbols, the dot, the traced curve and the metrics update live.

### Step 8 · 50 times a second · insight

**Title:** Why the mains is 50 Hz

**Scene:** The coil goes. One wide graph (`axes`, time 0–40 ms in steps of 10, voltage −7 to 7 V in steps of 3) showing $V = 6\sin(2\pi t / 20\ \text{ms})$: two full waves. A double arrow (`segment`) over the second wave, from 20 ms to 40 ms, labelled "one turn = 20 ms". Right column: "50 turns a second", "= 50 cycles a second", "= 50 Hz", "current flips", "100 times a second".

**Body:**

Each turn of the coil makes one full wave: one <b>cycle</b>. Turn it 50 times a second and you get 50 cycles a second. Cycles per second are measured in <b>hertz</b> (Hz): this is 50 Hz.

The generators in Indian power stations turn their magnets 50 times a second (3000 times a minute), so the mains supply in your home is <b>AC at 50 Hz</b>. Its current flips direction 100 times every second, too fast for a lamp to flicker.

**Callout (tip):** In a power station, a turbine spins the generator. Big generators spin a magnet inside fixed coils instead of a coil between magnets. Only the relative movement matters.

**Changes:** `− coil` · `+ time graph of two cycles` · `+ 50 Hz`

**Metrics:** motion = 50 turns a second · meter = peak 6.0 V · cur = AC, 50 Hz

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The step-7 coil at 360° on the left and the full traced curve on the right.

**Body:**

- Moving a magnet and a coil relative to each other makes a voltage, and a current if the circuit is complete. <b>No movement, no current.</b>
- Reverse the motion, or the pole, and the current reverses.
- <b>Faster</b> movement, <b>more turns</b> and a <b>stronger magnet</b> make a bigger voltage.
- The charges in a moving wire feel the motor-effect push along the wire. Direction: <b>Fleming's right-hand rule</b> (thuMb Motion, First finger Field, seCond finger Current).
- A coil turning in a field makes <b>alternating current</b>. Indian mains: 50 Hz, 50 cycles every second.

**Callout (next):** Next: an alternating current keeps changing, so its magnetic field keeps changing. A transformer uses that to change 11,000 V into the 230 V at your socket.

**Changes:** `− time graph` · `+ the coil and its full wave`

**Metrics:** motion = one full turn · meter = 0 V to ±6.0 V · cur = AC

## Recap

- Relative movement between a magnet and a coil makes a voltage; with no movement there is none.
- The direction depends on the direction of motion and on which pole moves.
- Faster movement, more turns or a stronger magnet → a bigger voltage.
- A moving wire's charges are pushed along it (the motor effect), which drives the current.
- Fleming's right-hand rule: thuMb = Motion, First finger = Field, seCond finger = Current.
- A turning coil makes AC: one cycle per turn. 50 turns a second → 50 Hz.

## Practice

1. A magnet rests inside a coil joined to a meter. What does the meter read? — **Answer:** zero — _Why:_ nothing moves, so no voltage is made.
2. Pushing the N end of a magnet into a coil gives a reading of +40 mV. What do you read when you pull it out at the same speed? — **Answer:** −40 mV — _Why:_ reversing the motion reverses the voltage; same speed, same size.
3. Pushing a magnet at 1 m/s into a 200-turn coil gives 40 mV. What would you read at 2 m/s with a 300-turn coil? — **Answer:** 120 mV — _Why:_ twice the speed doubles it (80 mV); 1.5 times the turns makes it 1.5 times bigger: $80 \times 1.5 = 120$ mV.
4. A wire moves down through a field that points from left to right across the screen. Which way is the current in the wire? — **Answer:** out of the screen — _Why:_ right hand: thumb down, first finger right, second finger points towards you.
5. A small generator gives a peak of 6 V when its coil turns 10 times a second. You turn it twice as fast. What are its new peak voltage and frequency? — **Answer:** 12 V and 20 Hz — _Why:_ twice as fast cuts the field twice as fast, doubling the voltage; 20 turns a second make 20 cycles a second.

## Visuals needed

- `coil` (new, for kit `physics-2d`): a solenoid seen from the side, as a row of tall ellipses, with a set number of drawn loops. Until the kit exists: `polygon` ellipses (tone `accent`).
- `magnet` (new): a bar magnet, red N half and blue S half, that can slide and turn round. Until the kit exists: two `polygon` rects with `text`.
- `meter` (new): a centre-zero meter: a box, a scale `arc` with "−", "0", "+" and a needle `segment` turned 0.5° per mV.
- Magnet poles, field lines, end-on wires with dot/cross and motion arrows: as in `motor-effect` (`polygon`, `segment`, `counter`).
- Fleming's right-hand rule: three `segment` arrows from one point with `text` labels.
- Turning coil: two copper `counter`s on a dashed `circle`, joined by a thick `segment`; voltage graphs with `axes` and `plot` (traced part solid, the rest dashed) and a `point`/`counter` dot.
- Bicycle wheel and dynamo: `circle`s, spoke `segment`s, `polygon` rect, wires as open `polygon`s, a lamp `circle` with ray `segment`s.

## Next up

`transformers-and-mains`: AC's field keeps changing, so a second coil nearby gets a voltage too; that is how transformers step 11,000 V down to the 230 V at your socket.
