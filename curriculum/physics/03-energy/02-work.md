---
id: work
module: 03-energy
title: 'Work: force times distance'
summary: Push a box of books across the floor and count the joules you hand over. Then find out why carrying a heavy bag across a room does no work on it at all.
level: beginner
minutes: 9
requires: [what-is-energy, what-is-a-force]
curricula: [CBSE 9, ICSE 10, TN 9, IGCSE, CBSE 11]
---

# Work: force times distance

## Why this matters

When you push a box across the floor, energy leaves you and goes into the box and the floor. How much? Physics measures it with one multiplication, force times distance, and calls the answer <b>work</b>. The same rule explains why holding a heavy bag still, or carrying it across a flat room, makes you tired but does no work on the bag.

## Goals

1. Say what work is: the energy a force moves when it moves something (ticks at step 2)
2. Work it out with $W = F \times s$, in joules (ticks at step 4)
3. Use only the distance moved along the force (ticks at step 6)

## Misconceptions this lesson fixes

- **Feeling tired means you did work** → carrying a 40 N bag 8 m across a flat room does 0 J of work on it, because it moves no distance up, the way your force points (step 5).
- **Pushing hard on something is work, even if it doesn't move** → pushing a wall with 200 N moves it 0 m, so the work is 0 J (step 6).
- **Multiply any force by any distance** → only the distance along the force counts: the porter's 200 N times 1.5 m up, not times the 50 m he walks (steps 5–7).
- **Work and energy are different things** → work is energy being moved by a force, measured in the same joules (steps 2 and 4).

## Metrics (HUD)

| key   | label          | meaning                              |
| ----- | -------------- | ------------------------------------ |
| force | Force          | the force doing the work, in N       |
| dist  | Distance along | distance moved along the force, in m |
| work  | Work           | energy moved by the force, in J      |

Numbers (checked with python3): box $50\ \text{N} \times 4\ \text{m} = 200\ \text{J}$; slider $W = F \times s$, from $10 \times 0 = 0$ J to $100 \times 5 = 500$ J. Table: $50 \times 1 = 50$, $50 \times 4 = 200$, $100 \times 4 = 400$, $50 \times 2 = 100$ J. Bag weighs 40 N (about 4 kg, since $40 \div 9.8 = 4.08$): carried 8 m on the flat → $40 \times 0 = 0$ J (wrong guess $40 \times 8 = 320$ J); lifted 1.5 m to a shelf → $40 \times 1.5 = 60$ J. Wall: $200 \times 0 = 0$ J. Porter: suitcase weighs 200 N; lift 1.5 m → $200 \times 1.5 = 300$ J; walk 50 m on the flat → 0 J; total 300 J (wrong: $200 \times 50 = 10\,000$, $200 \times 51.5 = 10\,300$). Practice: $30 \times 5 = 150$ J; rice $2 \times 9.8 = 19.6$ N, $19.6 \times 1 = 19.6$ J; $600 \div 20 = 30$ N; crane $500 \times 9.8 = 4900$ N, $4900 \times 12 = 58\,800$ J.

## Storyboard

### Step 1 · Push a box · problem

**Title:** How much energy did your push hand over?

**Scene:** A floor (`segment`, y 200) across the stage. A box of books (`rect` 60 × 60, tone `given`, labelled "books") drawn faintly (alpha 0.35) at its start and solid 4 m further right, with you (`counter`, style `person`) behind it. A push arrow (`segment` with arrowhead, tone `accent`) from the box's centre, labelled "50 N". Under the floor, a two-headed dimension line from start to end, labelled "4 m". Below: `text` "Energy handed over: $W$ = ? J" (tone `unknown`).

**Body:**

You push a heavy box of books across the floor. Your push is 50 N, and the box slides 4 m.

Pushing tires you out, so energy left you. Where did it go, and <b>how many joules</b> did you hand over?

**Changes:** `+ box of books on a floor` · `+ 50 N push, 4 m slide` · `+ the question`

**Metrics:** force = 50 N · dist = 4 m · work = ?

### Step 2 · What work is · insight

**Title:** A force that moves something moves energy

**Scene:** As step 1; the question goes. Below the floor, one transfer row as in the last lesson: `card` "Chemical: you (food)" → arrow (`segment`) labelled "by your push (a force)" → `card` "Kinetic + thermal: box and floor".

**Body:**

When a force moves the thing it pushes, it moves energy from one store to another. Physics calls the energy moved by a force <b>work</b>.

Your push moves energy out of the chemical store in your body (from food) into the box's kinetic store. The box rubs on the floor, so much of it ends up in the thermal stores of the box and the floor.

**Callout (concept):** Work is measured in joules, like all energy. A force of 1 N pushing something 1 m moves 1 J. That is about the energy to lift an apple 1 m.

**Changes:** `− the question` · `+ transfer: your chemical store → box and floor`

**Metrics:** force = 50 N · dist = 4 m · work = ?

### Step 3 · More push, more slide · explore

**Title:** Change the push and the distance

**Scene:** The transfer row goes. Two sliders. The solid box and you sit at the chosen distance from the faint box; the arrow's length follows the force (1.2 units per newton) and its label shows the force; the dimension line shows the distance. Below the floor: an energy bar (outline `rect` 520 wide, 0–500 J) labelled "Energy moved by your push", filling to the work, with its value at the end, and `text` "Each metre adds 50 J" that follows the force.

**Body:**

Drag the sliders. Push harder, or push for longer, and watch the energy bar.

With a 50 N push, every metre the box slides adds another 50 J. Double the push and each metre adds twice as much. Push for twice as far and you hand over twice as much.

**Changes:** `− transfer row` · `+ force and distance sliders` · `+ energy bar`

**Metrics:** force = 50 N · dist = 4 m · work = 200 J (live: 10 N, 0 m → 0 J; 100 N, 5 m → 500 J)

**Interaction:** `slider`: "Push (N)", 10 to 100 in steps of 10, starts at 50; "Distance (m)", 0 to 5 in steps of 0.5, starts at 4. The box, you, the arrow, the dimension line, the bar, the "each metre" line and the metrics update live.

### Step 4 · W = F × s · derive

**Title:** Work = force × distance

**Scene:** The sliders and bar go; the box is back at 4 m with its 50 N arrow. Below the floor on the left, a `table` "Push $F$ | Distance $s$ | Work $W$": "50 N | 1 m | 50 J", "50 N | 2 m | 100 J", "50 N | 4 m | 200 J" (highlighted), "100 N | 4 m | 400 J". On the right a `panel` "The rule": "$W = F \times s$", "$= 50\ \text{N} \times 4\ \text{m}$", "$= 200\ \text{N m}$", "$= 200\ \text{J}$".

**Body:**

Put the results in a table. Doubling the distance doubles the work. Doubling the force doubles it too. Each time, the work is the force multiplied by the distance:

<b>$W = F \times s$</b>, where $F$ is the force in newtons and $s$ is the distance moved in metres.

Units multiply like numbers: newtons times metres gives newton metres, and $1\ \text{N m} = 1\ \text{J}$. So your push handed over $50\ \text{N} \times 4\ \text{m} = 200\ \text{J}$.

**Callout (insight):** The joule is named after James Prescott Joule, who showed that the same amount of work, spent turning a paddle in water, always warms the water by the same amount.

**Changes:** `− sliders and bar` · `+ table of results` · `+ $W = F \times s$`

**Metrics:** force = 50 N · dist = 4 m · work = 200 J

### Step 5 · Carry a bag · predict

**Title:** Carrying a bag across a room

**Scene:** The box, table and panel go. You (`counter`, style `person`) holding a bag (`counter`, style `suitcase`) at your side: faint (alpha 0.35) on the left, solid 8 m to the right, on the same flat floor. An upward arrow (tone `accent`) from the solid bag, labelled "40 N up". A dimension line under the floor, "8 m". After the answer: `text` "moved up: 0 m, so $W = 40 \times 0 = 0$ J" (tone `result`).

**Body:**

You hold a bag that weighs 40 N and walk 8 m across a flat room at a steady speed. To hold the bag, your hand pushes up on it with 40 N.

How much work does your upward push do on the bag?

After the reveal:

<b>None: 0 J.</b> Your force points up, but the bag moves sideways. It moves 0 m up, the way your force points, so $W = 40\ \text{N} \times 0\ \text{m} = 0\ \text{J}$.

Check with energy: the bag ends at the same height and the same speed, so none of its stores changed. No energy went into it.

**Callout (warn):** Tired is not the same as work. Your arm muscles use energy to stay tight while you hold the bag, and that energy warms you up. None of it goes into the bag, so no work is done on the bag.

**Changes:** `− box, table and rule` · `+ you carrying a 40 N bag 8 m` · `~ (after you answer) + "moved up: 0 m"`

**Metrics:** force = 40 N · dist = ? · work = ? (after the answer: dist = 0 m · work = 0 J)

**Interaction:** `predict`: "Your 40 N upward push on the bag does…" Choices: (a) "320 J: 40 N × 8 m" (b) "0 J: the bag doesn't move up at all" ✔ (c) "a lot, because your arms get tired" (d) "40 J: the force is 40 N". Hint for (a): "The 8 m is sideways, but your force points up. Which way does the bag move along your force?" Hint for (c): "Tired arms show that energy left your muscles. Did any of it go into the bag? Its height and speed don't change." Hint for (d): "Work is force times a distance. How far does the bag move up?"

### Step 6 · Which distance counts · explore

**Title:** Only the distance along the force counts

**Scene:** On the left (x 30–470) one of four pictures, chosen by a `toggle`, on a floor at y 330; on the right a `panel` "Along the force?" with four lines: the force, how the thing moves, the distance along the force, and the work.

- **Push the box:** box slides 4 m right, 50 N arrow right. Panel: "Force: 50 N, sideways", "Moves: 4 m sideways", "Along the force: 4 m", "$W = 50 \times 4 = 200$ J".
- **Lift the bag:** bag faint on the floor, solid on a shelf (`segment`) 1.5 m up, 40 N arrow up, vertical dimension line "1.5 m". Panel: "Force: 40 N, up", "Moves: 1.5 m up", "Along the force: 1.5 m", "$W = 40 \times 1.5 = 60$ J".
- **Carry the bag:** as step 5. Panel: "Force: 40 N, up", "Moves: 8 m sideways", "Along the force: 0 m", "$W = 40 \times 0 = 0$ J".
- **Push a wall:** a wall (`rect`, tone `muted`) with you pushing it, 200 N arrow on the wall, `text` "the wall moves 0 m". Panel: "Force: 200 N, sideways", "Moves: 0 m", "Along the force: 0 m", "$W = 200 \times 0 = 0$ J".

**Body:**

Switch between the four cases. In each one, ask: <b>how far does the thing move the way the force points?</b> That distance is the $s$ in $W = F \times s$.

Lifting the bag moves it up, along your force, so you hand over 60 J: it ends in the bag's gravitational store. Carrying it sideways, or pushing a wall that doesn't move, gives a distance of 0 m along the force, so the work is 0 J.

**Changes:** `− the carry question` · `+ four cases to switch between` · `+ "Along the force?" panel`

**Metrics:** force = 40 N · dist = 1.5 m · work = 60 J (live: push 50 N / 4 m / 200 J; carry 40 N / 0 m / 0 J; wall 200 N / 0 m / 0 J)

**Interaction:** `toggle`: "Push the box", "Lift the bag" (starts here), "Carry the bag", "Push a wall". The picture, the panel and the metrics update.

### Step 7 · The porter · technique

**Title:** A porter at the station

**Scene:** The cases go. On the left, a station platform (floor at y 330). A porter (`counter`, style `person`) on the left, with a suitcase (`counter`, style `suitcase`) faint on the floor and solid on top of his head, an arrow "200 N up" and a vertical dimension line "1.5 m". A dashed arrow along the platform, "walks 50 m", to a faint porter on the right. On the right a `panel` "Work on the suitcase": "Lift: 200 N up, moves 1.5 m up", "Walk: 200 N up, moves 0 m up", "Total work = ? J". After the answer the panel adds "Lift: $200 \times 1.5 = 300$ J", "Walk: $200 \times 0 = 0$ J", "Total: 300 J".

**Body:**

A porter lifts a suitcase that weighs 200 N from the platform onto his head, 1.5 m up. Then he carries it 50 m along the flat platform to the train.

How much work does his upward push do on the suitcase, in total?

After the reveal:

<b>300 J.</b> Lifting: $200\ \text{N} \times 1.5\ \text{m} = 300\ \text{J}$, which goes into the suitcase's gravitational store. Walking: the suitcase moves 0 m up, so his upward push does 0 J. The walk tires him, but it puts no energy into the suitcase.

**Changes:** `− the four cases` · `+ porter lifting and walking` · `~ (after you answer) + the work for each part`

**Metrics:** force = 200 N · dist = ? · work = ? (after the answer: dist = 1.5 m · work = 300 J)

**Interaction:** `input`: "Total work on the suitcase: … J". Answer 300, tolerance 0. Hint for 10000: "You used the 50 m walk. His push points up, and the walk is sideways." Hint for 10300: "Only the distance along the force counts. The 50 m walk is sideways, so it adds 0 J." Hint for 0: "The walk does no work, but the lift does: the suitcase moves 1.5 m up, the way his push points." Hint for 200: "200 N is the force. Multiply it by the distance moved up." Any other answer: "Work = force × distance along the force: 200 N × 1.5 m for the lift, and 0 J for the walk."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The porter goes. The box of books at 4 m with its 50 N arrow, as in step 1, and beside it below the floor a `panel` of rules.

**Body:**

- <b>Work</b> is the energy a force moves when it moves something.
- <b>$W = F \times s$</b>: force in newtons times distance in metres gives work in joules.
- $1\ \text{J} = 1\ \text{N} \times 1\ \text{m}$.
- Only the distance moved <b>along the force</b> counts. No movement along the force means no work.
- Feeling tired is not the same as doing work on something.

**Callout (next):** Next: your work made the box move. How much energy does a moving thing hold? That is its kinetic energy, and it grows much faster than you might think.

**Changes:** `− porter` · `+ box of books` · `+ recap card`

**Metrics:** force = 50 N · dist = 4 m · work = 200 J

## Recap

- Work = energy moved by a force.
- $W = F \times s$, in joules; $1\ \text{J} = 1\ \text{N m}$.
- $s$ is the distance moved along the force.
- Force at right angles to the motion, or no motion: no work.
- Tired muscles don't mean work is done on the object.

## Practice

1. You push a shopping trolley with a force of 30 N for 5 m. How much work do you do? — **Answer:** 150 J — _Why:_ $W = F \times s = 30\ \text{N} \times 5\ \text{m} = 150\ \text{J}$.
2. You lift a 2 kg bag of rice 1 m up onto a table. How much work do you do? ($g = 9.8\ \text{m/s}^2$) — **Answer:** 19.6 J — _Why:_ its weight is $2 \times 9.8 = 19.6$ N, so lifting it takes 19.6 N; $19.6\ \text{N} \times 1\ \text{m} = 19.6\ \text{J}$.
3. A waiter carries a tray 10 m across a flat restaurant at a steady speed, pushing up on it with 15 N. How much work does her upward push do on the tray? — **Answer:** 0 J — _Why:_ the tray moves sideways, so it moves 0 m along her upward force: $15 \times 0 = 0$ J.
4. You do 600 J of work pulling a cart 20 m. How big was your pull? — **Answer:** 30 N — _Why:_ $W = F \times s$, so $F = W \div s = 600\ \text{J} \div 20\ \text{m} = 30\ \text{N}$.
5. A crane lifts a 500 kg load 12 m straight up, then swings it 20 m sideways at the same height. How much work does the crane's upward pull do on the load? — **Answer:** 58 800 J — _Why:_ the pull equals the weight, $500 \times 9.8 = 4900$ N; lifting: $4900 \times 12 = 58\,800$ J; the sideways swing moves 0 m up, so it adds 0 J.

## Visuals needed

- `surface` (future kit): a floor, a shelf, a wall, a platform. Until then: `segment` and `rect`.
- `body` (future kit): box of books (`rect` + `text`), you and the porter (`counter`, style `person`), bags and suitcases (`counter`, style `suitcase`), with faint copies for start positions.
- `force` (future kit): thick `segment` arrows with the tail on the object, length proportional to the force.
- Dimension lines (new): two-headed `segment` with a distance label, horizontal or vertical.
- Energy bar: outline + filled `rect` on a 0–500 J scale.
- `card` + `segment`: store → way → store transfer row (as in `what-is-energy`).
- `table` and `panel`: results, the rule, the four cases, the porter's working.

## Next up

`kinetic-energy`: work done on something speeds it up; next you find how much energy a moving thing holds, and why doubling the speed makes it four times as big.
