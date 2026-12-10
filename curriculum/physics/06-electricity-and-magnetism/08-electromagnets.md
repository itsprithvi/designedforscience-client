---
id: electromagnets
module: 06-electricity-and-magnetism
title: A current makes a magnet
summary: A scrapyard crane lifts a whole car, then drops it at the flick of a switch. Find how a current makes a magnet you can turn on and off.
level: beginner
minutes: 9
requires: [magnets-and-fields, current]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# A current makes a magnet

## Why this matters

A scrapyard crane lifts a car with a giant magnet, swings it over a pile and drops it, all with a switch. An ordinary magnet can't be switched off. This one is made by an electric current, and the same idea runs electric bells, door locks, MRI scanners and every electric motor.

## Goals

1. Show that a current in a wire makes a magnetic field (ticks at step 2)
2. Describe the field round a straight wire: circles, stronger with more current and closer in (ticks at step 3)
3. Use the right-hand grip rule to find the direction of the field (ticks at step 5)
4. Make an electromagnet stronger with more current, more turns and a soft iron core (ticks at step 7)

## Misconceptions this lesson fixes

- **Copper wire is magnetic** → with the switch off, the compass ignores the wire; the current makes the field (step 2).
- **The field points straight out from the wire, like spokes** → the compasses line up in circles round it (steps 3 and 4).
- **Reversing the current doesn't change the field** → the needle swings the other way and the rings go the other way round (steps 2 and 4).
- **Any metal core works, and it stays magnetised** → the core is soft iron because it stops being a magnet when the current stops; steel would keep the clips stuck (step 7).

## Metrics (HUD)

| key     | label   | meaning                                                            |
| ------- | ------- | ------------------------------------------------------------------ |
| current | Current | the current in the wire, in amperes (A), and its direction         |
| turns   | Turns   | a straight wire, or how many turns of wire in the coil             |
| field   | Field   | what the field does, or how strong it is compared with a reference |

Checked values (python3). Step 3 picture: ring k (k = 1 … I) is drawn at radius 40 × I ÷ k units, so 1 A → 40; 2 A → 80, 40; 3 A → 120, 60, 40; 4 A → 160, 80, 53, 40; 5 A → 200, 100, 67, 50, 40: I rings, packed closer near the wire, because the field ∝ current ÷ distance. Field compared with 1 A: 1 ×, 2 ×, 3 ×, 4 ×, 5 ×. Step 6: field inside ∝ turns on the same length: 4 → 1 ×, 6 → 1.5 ×, 8 → 2 ×, 10 → 2.5 ×, 12 → 3 × (drawn with turns ÷ 2 field lines: 2, 3, 4, 5, 6). Step 2: current up the middle wire is north (the long thin plate of the cell, the + end, is at the bottom), and the wire runs over the compass, so the field under the wire points west and the N end swings west; reversed, east (needle drawn 60° from north, an illustration). Practice 4: $2 \times \tfrac12 = 1$, the same field. Practice 5: $6 \div 3 = 2$ and $3 \div 1.5 = 2$, the same field.

## Storyboard

### Step 1 · The scrapyard crane · problem

**Title:** How can a magnet be switched off?

**Scene:** Ground line (`segment`, y 400). A crane: cab and mast (`rect`s, tone `given`), a long arm (`segment`, y 92) with a cable down to a grey disc (`rect`, x 440–560, y 160–186) labelled "electromagnet". A blue car (`polygon` with two wheel `circle`s) hangs from the disc. A scrap pile (`polygon`) at the bottom right, "scrap pile". Above the mast: "switch ON" (tone `result`). At the top: "How can a magnet be switched off?" (tone `unknown`).

**Body:**

At a scrapyard, a crane lowers a flat disc onto an old car. Someone presses a switch, and the car rises, held only by the disc's pull.

Over the scrap pile, they switch off, and the car drops. A fridge magnet can't do that. <b>What kind of magnet can be switched off?</b>

**Callout (concept):** A bar magnet's field is always there. This magnet's field comes and goes with the switch.

**Changes:** `+ a crane holding a car with a disc` · `+ the question`

**Metrics:** current = ? · turns = ? · field = ?

### Step 2 · Ørsted's compass · explore

**Title:** A current moves a compass needle

**Scene:** Seen from above. A compass (faint disc, r 40, red/dark needle) at (400, 240). A copper wire (`segment`, tone `accent`) runs straight up the screen (north) over the compass, from y 70 to 400. It is part of a loop: a cell (two plates: long thin = +, short thick = −) on the left side at x 160 and a switch on the top wire. A `compassRose` at the top right; "the wire runs over the compass" (muted). A caption on the right changes with the `toggle`:

- **Switch off:** switch open, no current, needle points north. "no current: needle points north".
- **Switch on:** switch closed, + plate at the bottom, a current arrow points up beside the wire, needle swings 60° to the west. "current north: needle swings west".
- **Current reversed:** the cell is turned round, the arrow points down, needle swings 60° to the east. "current south: needle swings east".

**Body:**

In 1820, Hans Christian Ørsted noticed a compass needle twitch beside a wire whenever he switched on a current. Try it: here a wire runs north–south, over a compass.

Switch on: the needle <b>swings away</b> from north. Reverse the current: it swings the other way. Switch off: it goes back to north. <b>A current makes a magnetic field.</b>

**Callout (warn):** The copper wire itself isn't magnetic: with the switch off, the compass ignores it. The magnetism comes from the current flowing through it.

**Changes:** `− the crane` · `+ a circuit whose wire runs over a compass` · `+ switch: off, on, reversed`

**Metrics:** current = 0 A · turns = straight wire · field = none (on: 2 A · straight wire · needle swings west; reversed: 2 A, reversed · straight wire · needle swings east)

**Interaction:** `toggle` "Switch": "Switch off", "Switch on", "Current reversed". The switch, the cell, the current arrow, the needle, the caption and the metrics update.

### Step 3 · Circles round the wire · explore

**Title:** The field circles the wire

**Scene:** The circuit goes. The wire seen end on: a copper disc (`counter`, r 18, tone `accent`) with a dark dot (current out of the screen) at (290, 225). Four compasses at 150 units from it, on the diagonals. Field rings (`polygon` circles, tone `blue`, arrow heads at top and bottom, anticlockwise) at radius 40 × I ÷ k for k = 1 … I. Right column (x 505): "dot: current out of screen", the readout, "rings crowd near the wire". At 0 A: no rings, every needle points up the screen (north) and the readout says "no current: all point north"; with current, the needles line up anticlockwise round the wire and the readout says "field: 3 × as strong as 1 A" (for 3 A).

**Body:**

Now look along the wire, end on. The dot means the current comes <b>out of the screen</b>, towards you. Turn up the current.

The compasses line up round a circle: the field lines are <b>rings round the wire</b>. More current gives more rings, packed tighter: a stronger field. The rings crowd together close to the wire, where the field is strongest.

**Callout (concept):** Double the current and the field doubles. Go twice as far from the wire and the field halves. Our model ignores Earth's weak field once the current flows.

**Changes:** `− circuit and switch` · `+ the wire seen end on, with four compasses` · `+ current slider`

**Metrics:** current = 0 A · turns = straight wire · field = none (live: 1 A → 1 ×, 2 A → 2 ×, … 5 A → 5 ×)

**Interaction:** `slider`: current, 0–5 A in steps of 1 A (starts at 0). The rings, the needles, the readout and the metrics update live.

### Step 4 · Flip the current · predict

**Title:** Which way do the rings go now?

**Scene:** As step 3, but the wire shows a cross (current into the screen) and carries 3 A. Before the answer: three dashed grey rings (r 120, 60, 40) with no arrows, and a "?" in each compass. Right column: "cross: current into screen", "current: 3 A", "field: which way?" (tone `unknown`). After the reveal: the rings turn blue with clockwise arrow heads, the needles point clockwise round the wire, and the last line becomes "field: clockwise" (tone `result`).

**Body:**

Now the current flows the other way: <b>into the screen</b>, away from you. The cross is the tail of the current's arrow. Which way do the field lines circle?

After the reveal:

They circle <b>clockwise</b>, the opposite way. Reverse the current and the field reverses, just as Ørsted's needle swung the other way.

**Callout (insight):** The field always goes round the wire, at right angles to the current: never along the wire, and never straight out from it.

**Changes:** `~ the current flows into the screen (3 A)` · `~ (after you answer) the rings and needles go clockwise`

**Metrics:** current = 3 A, into screen · turns = straight wire · field = ? (after the reveal: clockwise)

**Interaction:** `predict`: "With the current into the screen, the field lines…" Choices: (a) "still go anticlockwise" (b) "go clockwise" ✔ (c) "point straight out from the wire, like spokes". Hint for (a): "Remember the compass under the wire: reversing the current made the needle swing the other way." Hint for (c): "In the last step the compasses lined up round a circle, not pointing away from the wire."

### Step 5 · Right-hand grip rule · technique

**Title:** The right-hand grip rule

**Scene:** The end-on view goes. A copper wire standing up the screen (x 220), with a current arrow pointing up beside it. A right fist (`polygon`, tone `given`) grips the wire, thumb pointing up along it. Two field loops (`polygon` ellipses, tone `blue`) round the wire at y 115 and 360: back halves dashed, front halves solid with an arrow head pointing right (anticlockwise, seen from above). Labels "thumb: current" and "fingers: field". Right: a `panel` "Right-hand grip rule": "Grip the wire with your right hand.", "Thumb: along the current.", "Fingers: the way the field goes." Under it two small end-on wires: a dot with an anticlockwise `arc` arrow, "out: anticlockwise", and a cross with a clockwise arc arrow, "in: clockwise".

**Body:**

You don't need compasses to find the direction. Imagine gripping the wire with your <b>right hand</b>, thumb pointing along the current.

Your fingers curl the way the field lines go. Thumb out of the screen: fingers curl anticlockwise. Thumb into the screen: clockwise. That matches both pictures.

**Callout (tip):** Use your right hand every time. The left hand gives the opposite answer.

**Changes:** `− end-on view` · `+ a wire gripped by a right hand` · `+ the rule, and both end-on cases`

**Metrics:** current = up the wire · turns = straight wire · field = anticlockwise from above

### Step 6 · Coil it up · derive

**Title:** Coil the wire to make a bar magnet

**Scene:** The hand and panel go. A coil (solenoid) from x 250 to 550, radius 55, centred on y 215: each turn is a thin ellipse with a dashed grey back half and a solid copper front half with an arrow head pointing down (the current). Field lines (tone `blue`): turns ÷ 2 straight lines inside, arrows to the right, each leaving the right end and looping round outside (smooth curves, tight near the edge of the coil, wider near its middle) back into the left end; a line on the axis runs straight out of both ends. "S" (blue) and "N" (red) just beyond the field lines at the left and right ends. Top: "4 turns, 2 A". Bottom: "field inside: 1 × as strong as with 4 turns" (tone `result`).

**Body:**

Wind the wire into a long coil, called a <b>solenoid</b>. Inside it, the fields of all the turns point the same way and add up. Outside, the field looks just like a bar magnet's, with an N end and an S end.

Add more turns on the same length. Each turn adds its own field, so <b>more turns make a stronger field</b>.

**Callout (tip):** To find the N end, curl your right-hand fingers round the coil the way the current flows. Your thumb points to the N end.

**Changes:** `− the hand` · `+ a coil carrying 2 A, with its field lines` · `+ turns slider`

**Metrics:** current = 2 A · turns = 4 · field = 1 × (live: 6 → 1.5 ×, 8 → 2 ×, 10 → 2.5 ×, 12 → 3 ×)

**Interaction:** `slider`: turns, 4–12 in steps of 2 (starts at 4). The turns, the field lines, the top label, the readout and the metrics update live.

### Step 7 · An iron core · explore

**Title:** An iron core makes it far stronger

**Scene:** A shorter coil of 8 turns (x 280–520, radius 42, centred on y 150) above a table (`segment`, y 420) with eight paper clips. A `toggle` picks:

- **No core:** two field lines; one clip hangs from each end of the coil, six lie on the table. "coil alone: holds 2 clips".
- **Iron core:** a grey soft-iron bar (x 250–550) fills the coil; six field lines; four clips hang in a chain from each end, none on the table. "with a soft iron core: holds 8 clips" (tone `result`).
- **Iron core, off:** no field lines; all eight clips lie on the table. "switched off: the clips drop".

**Body:**

Slide a bar of soft iron into the coil. The coil's field turns the iron into a magnet too, and its field adds to the coil's. Now it holds <b>many more clips</b>.

Switch off the current. Soft iron loses its magnetism almost at once, and <b>the clips drop</b>. This is an <b>electromagnet</b>: a magnet you can switch on and off.

**Callout (warn):** The core must be soft iron, not steel. Steel keeps much of its magnetism after the current stops, so the clips would stay stuck.

**Changes:** `~ a shorter coil with 8 turns` · `+ paper clips` · `+ switch: no core, iron core, switched off`

**Metrics:** current = 2 A · turns = 8 · field = weak (iron core: 2 A · 8 · much stronger; off: 0 A · 8 · none)

**Interaction:** `toggle` "Core": "No core", "Iron core", "Iron core, off". The core, the field lines, the clips, the caption and the metrics update.

### Step 8 · Back to the crane · insight

**Title:** How the crane drops the car

**Scene:** The crane from step 1 comes back without the question; the disc is labelled "coil of copper wire" / "round a soft iron core". A `toggle`: **Switch on** holds the car under the disc ("switch ON"); **Switch off** drops the car to the ground ("switch OFF") and the disc turns paler.

**Body:**

The crane's disc is a giant electromagnet: a thick coil of copper wire wound round a soft iron core. Switch on, and a large current makes the core a strong magnet that grips the steel car.

Switch off, and the core stops being a magnet. The car drops. Electric bells, door locks and MRI scanners use the same idea.

**Callout (insight):** Electromagnets win whenever you need to switch a magnet off, turn it up or down, or swap its N and S ends.

**Changes:** `− coil and clips` · `+ the crane, with its electromagnet labelled` · `+ switch: on or off`

**Metrics:** current = on · turns = hundreds · field = strong (off: 0 A · hundreds · none)

**Interaction:** `toggle` "Switch": "Switch on", "Switch off". The car and the switch label update.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The crane goes. Left: a coil of 8 turns on a soft iron core, "S" and "N" at its ends. Right: "Stronger electromagnet:", "• more current", "• more turns", "• a soft iron core", and "Switch off: the field disappears" (tone `result`).

**Body:**

- A <b>current makes a magnetic field</b>. Switch off the current and the field disappears.
- Round a straight wire, the field lines are <b>circles</b>. More current, or closer to the wire, means a stronger field.
- <b>Right-hand grip rule:</b> thumb along the current, fingers curl the way the field goes.
- A coil (solenoid) makes a field like a bar magnet's, with an N end and an S end.
- An electromagnet gets stronger with <b>more current, more turns and a soft iron core</b>.

**Callout (next):** Next: a magnet pushes on a current. Put a wire carrying a current in a magnet's field, and the wire moves: the motor effect.

**Changes:** `− the crane` · `+ an electromagnet and the three ways to make it stronger`

**Metrics:** current = more → stronger · turns = more → stronger · field = circles; N and S on a coil

## Recap

- An electric current makes a magnetic field; no current, no field.
- The field round a straight wire is circles centred on the wire; it doubles with double the current and halves at double the distance.
- Right-hand grip rule: thumb along the current, fingers give the direction of the field.
- A solenoid's field is like a bar magnet's; the grip rule (fingers with the current) gives the N end.
- An electromagnet is a coil with a soft iron core; more current, more turns and the core make it stronger.

## Practice

1. A compass sits under a wire. The current is switched off. Which way does the needle point? — **Answer:** north — _Why:_ the copper wire isn't magnetic; with no current only Earth's field acts on the needle.
2. A current flows up a wire standing on a table. Seen from above, which way do the field lines circle? — **Answer:** anticlockwise — _Why:_ grip the wire with your right thumb pointing up (towards you, looking down): your fingers curl anticlockwise.
3. Give three ways to make an electromagnet stronger. — **Answer:** more current, more turns, a soft iron core — _Why:_ each adds to the field: more current per turn, more turns adding their fields, and the iron becoming a magnet too.
4. A coil has 100 turns and carries 2 A. It is rewound with 200 turns on the same length, carrying 1 A. Is its field stronger, weaker or the same? — **Answer:** the same — _Why:_ double the turns doubles the field, half the current halves it: $2 \times \tfrac12 = 1$.
5. Wire A carries 6 A; you measure its field 3 cm away. Wire B carries 3 A; you measure its field 1.5 cm away. Which field is stronger? — **Answer:** they are the same — _Why:_ the field grows with the current and shrinks with the distance: $6 \div 3 = 2$ and $3 \div 1.5 = 2$.

## Visuals needed

- `wire` end-on (shared with `motor-effect`): a copper disc with a dot (current out of the screen) or a cross (into it). Until the kit exists: `counter` plus a small `counter` dot or two `segment`s.
- `fieldLines` (planned for `physics-2d`): rings round a wire with arrow heads; a solenoid's field, straight inside and looping outside. Until then: closed `polygon` circles with `arrows`, and, for the coil, straight segments inside plus smooth Bézier loops outside drawn as open `polygon`s.
- `coil` (new): a solenoid of n turns, each a thin ellipse with a dashed back half and a solid front half carrying a current arrow; optional iron core. Until then: open `polygon` half-ellipses and a `rect` core.
- `compass` (as in `magnets-and-fields`): faint disc and a two-colour needle. Until then: `polygon`s.
- `circuit` pieces: cell (long thin + plate, short thick − plate) and a switch that opens and closes, from `segment`s and `counter`s.
- `crane` (new): mast, arm, cable, electromagnet disc and a car that drops when switched off (`ty`). Until then: `rect`s, `segment`s, `polygon`s and `circle`s.
- A right fist gripping a wire: `polygon`s for the fist and thumb, `segment`s for the fingers.

## Next up

`motor-effect`: a current makes a field, so a magnet can push on a current: put a wire in a magnet's field and it moves.
