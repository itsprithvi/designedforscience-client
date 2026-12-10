---
id: what-is-a-wave
module: 05-waves-sound-light
title: 'Waves carry energy, not stuff'
summary: Drop a stone in a pond and the ripples reach the bank. Does the water go with them? Watch a wave pass and find out what really travels.
level: beginner
minutes: 8
requires: [what-is-energy]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Waves carry energy, not stuff

## Why this matters

Drop a stone in a pond and ripples spread all the way to the bank. Shake one end of a rope and a bump runs to the other end. Something is definitely travelling. But a ball floating on the pond doesn't sail to the bank. So what is it that moves? The answer explains sound, light and earthquakes too.

## Goals

1. See that a wave moves along while the water or rope only wiggles in place (ticks at step 3)
2. Say what a wave is: a travelling disturbance that carries energy, not stuff (ticks at step 4)
3. Tell transverse and longitudinal waves apart (ticks at step 5)
4. Name the crest, trough and amplitude of a wave (ticks at step 6)

## Misconceptions this lesson fixes

- **The water travels with the ripples** → a floating ball bobs up and down and ends where it started (steps 2–3).
- **A floating ball is slowly pushed to the bank by each ripple** → each ripple lifts it forward and back by the same amount (step 2).
- **A wave carries the rope or water to the far end** → each bit copies its neighbour a moment later; only energy is passed along (step 4).
- **Amplitude is the height from trough to crest** → it is measured from the rest position to a crest, half of that (step 6).

## Metrics (HUD)

| key    | label              | meaning                                                          |
| ------ | ------------------ | ---------------------------------------------------------------- |
| wave   | Wave moved         | how far the wave (a crest, a pulse or the ripples) has travelled |
| along  | Marker moved along | how far the marked bit (ball, ribbon, bead) has travelled along  |
| wiggle | Marker's wiggle    | how the marked bit moves                                         |

Rope model (steps 3, 5, 6, 8), checked with python3: height $y = 0.2\sin\!\big(2\pi(x/2 - t/2)\big)$ m, so crests are 2 m apart, each crest moves 1 m every second and the amplitude is 20 cm. The tracked crest is at $x = 0.5 + t$ m: 0 s → 0.5 m, 1 s → 1.5 m, 2 s → 2.5 m. The ribbon at $x = 1.5$ m sits at $20\sin\!\big(2\pi(0.75 - t/2)\big)$ cm: 0 s → −20 (20 cm down), 0.25 s → −14.1, 0.5 s → 0, 0.75 s → +14.1, 1 s → +20 (20 cm up), 1.5 s → 0, 2 s → −20. Pulse (step 4): moves 0.75 m every second; centre at 0.75 m, 1.5 m and 2.25 m at 1 s, 2 s and 3 s.

## Storyboard

### Step 1 · Ripples on a pond · problem

**Title:** Does the water travel with the ripples?

**Scene:** A side view of a pond: water (`polygon`, blue, x 40–700, surface at y 240, bottom y 360) with a grassy bank (`polygon`, teal) rising on the right (x 700–780). A dashed arrow points down to where a stone went in (x 100), labelled "stone". Ripples (4 crests, 0.5 m apart, heights drawn larger than real) spread out from the stone and have reached 2.4 m. A red floating ball (`counter`, r 14) sits on calm water 3 m from the stone, labelled "ball". Distance arrows under the pond: "3 m" (stone to ball) and "2 m" (ball to bank). At the top: "Does the ball travel to the bank with the ripples?" (tone `unknown`).

**Body:**

Drop a stone into a still pond. Rings of ripples spread out from the splash, all the way to the bank 5 m away.

A ball floats on the water, 3 m from the splash. The ripples will reach it in a moment. <b>Will the ripples carry the ball to the bank?</b>

**Changes:** `+ pond with a bank` · `+ ripples spreading from the stone` · `+ floating ball, 3 m out`

**Metrics:** wave = ? · along = ? · wiggle = ?

### Step 2 · Watch the ball · predict

**Title:** Where does the ball end up?

**Scene:** As step 1; the top text becomes "Where will the ball end up?". After the reveal: the ripples move on until they reach the bank (the train now runs from 3.5 m to the bank) and the water at the ball is calm again. The ball is in the same place, with faint ghost copies (alpha 0.35) above and below it and a red double arrow beside it: "only bobbed up and down".

**Body:**

The ripples arrive at the ball, pass under it and move on to the bank. What does the ball do?

After the reveal:

The ball <b>bobs up and down</b> as each ripple passes, then sits still again, in the same place. The ripples reached the bank. The ball, and the water around it, did not.

**Changes:** `~ the question` · `~ (after you answer) the ripples pass the ball and reach the bank`

**Metrics:** wave = ? · along = ? · wiggle = ? (after the reveal: wave = 5 m · along = 0 m · wiggle = up and down 2 cm)

**Interaction:** `predict`: "As the ripples pass, the ball…" Choices: (a) "rides the ripples all the way to the bank" (b) "is pushed a little closer to the bank by each ripple" (c) "bobs up and down and stays where it is" ✔ (d) "sinks as the ripples go over it". Hint for (a): "The ripples reach the bank, but the water they pass through stays where it is. The ball floats on that water." Hint for (b): "Each ripple nudges the ball forward and then back by the same amount, so it ends where it started." Hint for (d): "A floating ball stays on the surface. The surface itself rises and falls under it."

### Step 3 · A wave on a rope · explore

**Title:** The wave moves on, the rope stays

**Scene:** The pond goes. A long rope (`plot`, from x 80 to 720 for 0 to 4 m, 160 units per metre, rest line dashed at y 246) shaken up and down at the left end by a hand (small dark `polygon`, labelled "hand"). A red ribbon (`counter`, r 9) is tied to the rope at 1.5 m, with a dashed vertical guide showing its path (20 cm up to 20 cm down) and the label "ribbon". One crest is marked with an arrow above it and the label "this crest". A faint dashed line marks where that crest started (0.5 m), and an arrow from there to the crest is labelled with how far it has moved. Under the rope: "t = 0 s: crest moved 0 m, ribbon moved along 0 m". The slider changes the time.

**Body:**

Shake one end of a long rope up and down, again and again. Drag the time slider and watch two things: the marked crest, and the red ribbon tied to the rope.

The crest moves along the rope, <b>1 m every second</b>. The ribbon only goes up and down, 20 cm each way. After 2 s the crest has moved 2 m, and the ribbon has not moved along at all.

**Callout (warn):** The wave moves along, but the rope and the water don't travel with it. Watch a floating ball closely and it also rocks a little forward and back, but it ends up where it started.

**Changes:** `− pond` · `+ rope shaken at one end` · `+ red ribbon on the rope` · `+ time slider`

**Metrics:** wave = 0 m · along = 0 m · wiggle = 20 cm down (live: 1 s → wave 1 m · wiggle 20 cm up; 2 s → wave 2 m · wiggle 20 cm down)

**Interaction:** `slider`: time, 0–2 s in steps of 0.25 s (starts at 0 s). The rope, the hand, the ribbon, the crest arrow, the readout and the metrics update live.

### Step 4 · Bit by bit · derive

**Title:** Each bit copies its neighbour

**Scene:** The slider and rope go. Three snapshots of a rope made of 13 beads (`counter`, r 8, 0.25 m apart) joined by short `segment`s, stacked like frames of a film: "t = 1 s" (y 130), "t = 2 s" (y 240), "t = 3 s" (y 350). One flick of the hand sent a single bump (a pulse) along; it is centred at 0.75 m, 1.5 m and 2.25 m in the three frames. The bead at 1.5 m is red in every frame, and a dashed vertical line runs through it: it is flat, then at the top of the bump, then flat again. Under the frames, an arrow `segment` from 0 m to 3 m labelled "energy travels this way".

**Body:**

Think of the rope as a chain of beads. When your hand flicks the first bead up, it pulls on the next one, which pulls on the next. Each bead <b>copies its neighbour, a moment later</b>.

So the bump moves along, 0.75 m every second, while each bead only goes up and back down. The red bead was still, then moving, then still again: the bump gave it energy and passed that energy on.

The energy came from your hand. A <b>wave</b> is a disturbance that travels, carrying energy from place to place without carrying the stuff along.

**Callout (concept):** A single bump is called a pulse. A wave made of many bumps, one after another, is a train of pulses.

**Changes:** `− rope and slider` · `+ three snapshots of a bead rope with one pulse` · `+ red bead at 1.5 m` · `+ energy arrow`

**Metrics:** wave = 1.5 m · along = 0 m · wiggle = up and back down

### Step 5 · Two ways to wiggle · explore

**Title:** Transverse and longitudinal waves

**Scene:** The snapshots go. An arrow at the top: "the wave travels this way →". A `toggle` picks the kind of wave:

- **Rope (shake up and down):** the rope from step 3 at 0 s, with the red ribbon and a red up-and-down double arrow beside it. Below: "Transverse wave" and "each bit moves across the way the wave travels".
- **Slinky (push and pull):** a slinky drawn as 31 thin vertical coils (`segment`s, x 100–700), bunched in some places and spread out in others; labels "squashed" and "stretched" above. One coil is red, with a red back-and-forth double arrow under it. Below: "Longitudinal wave" and "each bit moves back and forth along the way the wave travels".

**Body:**

There are two ways to wiggle. Shake a rope up and down and each bit moves <b>across</b> the way the wave travels. That is a <b>transverse</b> wave.

Push and pull the end of a slinky and each coil moves <b>back and forth along</b> the way the wave travels. The coils bunch up and spread out. That is a <b>longitudinal</b> wave.

**Callout (tip):** Sound is a longitudinal wave: air particles bunch up and spread out as it passes. You will meet it soon.

**Changes:** `− snapshots` · `+ switch: rope or slinky` · `+ direction of travel`

**Metrics:** wave = → along the rope · along = 0 m · wiggle = up and down (slinky: wave = → along the slinky · along = 0 m · wiggle = back and forth)

**Interaction:** `toggle`: "Rope: up and down", "Slinky: push and pull". The picture, the labels and the metrics swap.

### Step 6 · Parts of a wave · insight

**Title:** Crest, trough and amplitude

**Scene:** The rope from step 3 at 0 s, without the ribbon. The dashed rest line is labelled "rest position" at the right. Labels: "crest" above the crest at 2.5 m, "trough" under the trough at 3.5 m. A double arrow from the rest line up to the crest, labelled "amplitude = 20 cm". A second double arrow beside the trough, from trough up to crest height, faint, labelled "crest to trough = 40 cm".

**Body:**

The highest points of a wave are <b>crests</b> and the lowest points are <b>troughs</b>. The rest position is where the rope lies when there is no wave.

The <b>amplitude</b> is how far the rope moves away from its rest position: from the rest line up to a crest. For this rope it is 20 cm. A wave with a bigger amplitude carries more energy. That is why a big sea wave can knock you over and a ripple can't.

**Callout (warn):** Amplitude is not the height from trough to crest. That is twice the amplitude: here 40 cm, not 20 cm.

**Changes:** `− slinky` · `+ labels: crest, trough, rest position` · `+ amplitude arrow`

**Metrics:** wave = 0 m · along = 0 m · wiggle = 20 cm each way

### Step 7 · Waves everywhere · insight

**Title:** Sound, light and earthquakes are waves too

**Scene:** The rope goes. A `table` (x 60, three columns): "Wave | What wiggles | Carries energy to"; rows "Pond ripple | the water surface | the bank", "Sound | the air | your ear", "Earthquake | the rock | towns far away", "Light | no stuff at all | your eye". Below: "All of them carry energy. None of them carries the stuff along."

**Body:**

You meet waves all day. Sound is a wave in the air. An earthquake is a wave in the rock: the ground shakes, but your town doesn't move to the next one.

Light is a wave too, and it is special: it needs no stuff to wiggle. Sunlight crosses about 150 million km of empty space to warm you. Every one of these waves carries <b>energy</b>, not stuff.

**Changes:** `− rope` · `+ table of waves`

**Metrics:** wave = 150 million km (sunlight) · along = 0 m · wiggle = depends on the wave

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The rope from step 3 at 0 s with the red ribbon and its up-and-down arrow, the arrow "the wave travels this way →" above, and under it the line "Waves carry energy, not stuff."

**Body:**

- A <b>wave</b> is a disturbance that travels, carrying <b>energy</b> from place to place.
- The water, rope or air only wiggles in place: a floating ball bobs and stays put.
- Each bit copies its neighbour a moment later. That is how the wave moves on.
- <b>Transverse:</b> bits move across the way the wave travels. <b>Longitudinal:</b> back and forth along it.
- <b>Amplitude</b> is from the rest position to a crest. A bigger amplitude carries more energy.

**Callout (next):** Next: how far apart are the crests, how often do they come, and how fast does a wave go?

**Changes:** `− table` · `+ the rope and the rule`

**Metrics:** wave = 1 m every second · along = 0 m · wiggle = 20 cm each way

## Recap

- A wave is a travelling disturbance that carries energy, not stuff.
- The material the wave passes through only wiggles about one place.
- Each bit passes the motion to its neighbour a moment later.
- Transverse waves wiggle across the direction of travel; longitudinal waves wiggle along it.
- Amplitude = distance from the rest position to a crest; bigger amplitude, more energy.

## Practice

1. A cork floats on the sea as waves pass under it. Describe how it moves. — **Answer:** it bobs up and down (rocking a little back and forth) and stays in about the same place — _Why:_ the wave passes through the water; the water and the cork don't travel with it.
2. You flick one end of a skipping rope and a bump runs to your friend's hand. What travelled from you to your friend? — **Answer:** energy (in the form of the bump), not the rope — _Why:_ each bit of rope only moves up and down and passes the motion to its neighbour.
3. Is each of these transverse or longitudinal: (a) a rope shaken up and down, (b) a slinky pushed and pulled along its length? — **Answer:** (a) transverse, (b) longitudinal — _Why:_ the rope wiggles across the direction of travel; the slinky coils move back and forth along it.
4. A wave measures 30 cm from the bottom of a trough to the top of a crest. What is its amplitude? — **Answer:** 15 cm — _Why:_ amplitude is from the rest position to a crest, half of trough-to-crest: 30 cm ÷ 2 = 15 cm.
5. Suppose a stadium crowd wave moves 20 seats every second around a ring of 1200 seats. How long does it take to go once round, and how far round the ring does each fan travel? — **Answer:** 60 s; each fan travels 0 seats round the ring — _Why:_ 1200 seats ÷ 20 seats per second = 60 s; each fan only stands up and sits down in their own seat while the wave passes.

## Visuals needed

- `wave` (planned for `physics-2d`): a transverse wave on a rope (amplitude, crest spacing, phase from a time value) with a marked bit and its path; a longitudinal wave on a slinky (coils bunched and spread). Until the kit exists: `plot` on a `Frame` for the rope, `segment`s for slinky coils, `counter` for the ribbon.
- `pond` (new): side view of water with a surface that ripples out from a point, a bank and a floating ball. Until the kit exists: one `polygon` whose top edge is the ripple curve, a `polygon` bank, a `counter` ball with ghost copies (`alpha`).
- Bead rope: `counter`s joined by `segment`s, three snapshots stacked.
- `table`: waves, what wiggles, where the energy goes.

## Next up

`wave-speed`: you saw crests 2 m apart moving 1 m every second; next you name those numbers (wavelength, frequency) and find the rule that links them to wave speed.
