---
id: balanced-forces
module: 02-forces
title: Balanced and unbalanced forces
summary: Two teams pull a rope as hard as they can, and nothing moves. Find out how forces add up, and when they cancel out.
level: beginner
minutes: 8
requires: [what-is-a-force]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Balanced and unbalanced forces

## Why this matters

In a tug of war, two teams can pull with all their strength while the rope stays perfectly still. Most objects have more than one force on them at once. To know what an object will do, you need to add its forces up, with their directions, into one total force. This lesson shows you how.

## Goals

1. Add two forces along a line, using + for one direction and − for the other (ticks at step 3)
2. Find the resultant force and say which way it points (ticks at step 4)
3. Tell balanced forces from unbalanced forces, and what each does to an object (ticks at step 5)
4. Spot balanced forces on an object that is standing still (ticks at step 6)

## Misconceptions this lesson fixes

- **Two forces on one object add up, whatever their directions** → 40 N right and 30 N left give 10 N, not 70 N (steps 2–3).
- **The bigger force wins and the smaller one does nothing** → the 30 N push still holds back 30 N of the 40 N push (steps 2–3).
- **A tug of war that doesn't move has no forces in it** → each team pulls with 300 N; the forces cancel (steps 1, 4).
- **Something standing still has no forces on it** → a still book has its weight down and the table's push up, equal and opposite (step 6).

## Metrics (HUD)

| key    | label        | meaning                                                         |
| ------ | ------------ | --------------------------------------------------------------- |
| f1     | First force  | one force on the object, with its direction                     |
| f2     | Second force | the other force on the object, with its direction               |
| net    | Resultant    | the forces added up, with their directions: the one total force |
| motion | What it does | what the object's motion does                                   |

Checked numbers: tug of war 300 N each way: $+300 + (-300) = 0$ N. Box on ice: $+40 + (-30) = +10$ N (10 N to the right); same way $+40 + (+30) = +70$ N. Slider (left team fixed at 300 N, right team 0 to 500 N in steps of 50 N): resultant $= R - 300$, from $-300$ N (300 N to the left) through 0 N at $R = 300$ N to $+200$ N (200 N to the right). A 500 g book: $0.5 \times 9.8 = 4.9$ N. Arrow scales: tug of war 0.4 scene units per newton (300 N = 120 units, 500 N = 200 units); box 4 units per newton (40 N = 160, 30 N = 120, 10 N = 40, 70 N = 280); book 10 units per newton (4.9 N = 49 units).

## Storyboard

### Step 1 · Tug of war · problem

**Title:** Two teams pull hard. Why doesn't the rope move?

**Scene:** A ground line (y 300). Three people (`counter`, style `person`) on the left (x 60, 110, 160) and three on the right (x 640, 690, 740) holding a rope (`segment`, muted, y 250, x 180–620). A red flag (`polygon`, small triangle) hangs from the middle of the rope at x 400. Two force arrows on the rope with tails at the flag: 120 units to the left, labelled "300 N" above it, and 120 units to the right, labelled "300 N". At the top: `text` "Both teams pull hard. Why doesn't the flag move?" (tone `unknown`).

**Body:**

Two teams play tug of war. The left team pulls the rope with a force of 300 N. The right team pulls with 300 N too.

Both teams pull as hard as they can, yet the flag in the middle stays exactly where it is. <b>Two big forces, and nothing happens.</b> Where did the forces go?

**Changes:** `+ two teams and a rope` · `+ a 300 N arrow each way`

**Metrics:** f1 = 300 N ← · f2 = 300 N → · net = ? · motion = stays still

### Step 2 · Two pushes on a box · predict

**Title:** One box, two pushes. What happens?

**Scene:** The tug of war goes. A sheet of ice (`segment`, teal, y 330, labelled "ice"). A box (`polygon`, 100 × 100, x 250–350) with "box" on it. Riya (`counter`, style `person`) at its left side, Arjun at its right side, names under the ice. Two arrows on the box, tails at (300, 245), above the people's heads: 160 units to the right labelled "40 N", and 120 units to the left labelled "30 N". `text` "What does the box do?" at the top (tone `unknown`). After the answer: the question goes, and a single arrow (tone `result`) 40 units long to the right appears under the box, labelled "resultant: 10 N to the right".

**Body:**

A box sits still on smooth ice, so the ice's grip is too small to matter. Riya pushes it to the right with 40 N. At the same moment, Arjun pushes it to the left with 30 N.

What does the box do?

After the reveal:

The box starts to move to the right, exactly as if <b>one push of 10 N</b> to the right acted on it. Arjun's 30 N cancels 30 N of Riya's 40 N, and 10 N is left over.

**Changes:** `− the tug of war` · `+ box on ice, pushed from both sides` · `~ (after you answer) + one 10 N arrow`

**Metrics:** f1 = 40 N → · f2 = 30 N ← · net = ? · motion = ? (after the answer: net = 10 N → · motion = starts moving →)

**Interaction:** `predict`: "Riya pushes 40 N to the right, Arjun pushes 30 N to the left. The box…" Choices: (a) "stays still: the two pushes fight and cancel out" (b) "moves right, as if pushed with 70 N" (c) "moves right, as if pushed with 40 N: the stronger push wins" (d) "moves right, as if pushed with 10 N" ✔. Hint for (a): "They would cancel only if they were the same size. 40 N is more than 30 N." Hint for (b): "The pushes point opposite ways, so they work against each other. You can only add sizes like that when they point the same way." Hint for (c): "Arjun's push doesn't vanish because it is smaller. It still holds back part of Riya's push."

### Step 3 · Add with signs · derive

**Title:** Add forces like numbers on a line

**Scene:** As the end of step 2, without the question. Under the box, the arrows are redrawn tip to tail (each on its own row): "+40 N" from x 180 to 340 (y 375), then "−30 N" from x 340 back to 220 (y 397), then the resultant "= +10 N" from 180 to 220 (y 419, tone `result`). Right: a `panel` titled "Resultant force": "Right is +, left is −", "$F = (+40\ \text{N}) + (-30\ \text{N})$", "$F = +10\ \text{N}$", "+ means to the right", "If both pushed right:", "$(+40) + (+30) = +70$ N".

**Body:**

Forces along a line add up like numbers on a number line. Pick one direction to be <b>+</b> (here, right) and the other to be <b>−</b> (left). Then add, keeping the signs.

$(+40\ \text{N}) + (-30\ \text{N}) = +10\ \text{N}$. The answer's size is 10 N and its sign says the direction: + means to the right. This one total force is called the <b>resultant force</b>.

Walk it on the arrows: 40 N to the right, then 30 N back. You end up 10 N to the right of where you started.

**Callout (concept):** The resultant force is also called the net force. It is the single force that would have the same effect as all the forces together.

**Changes:** `− the question` · `+ the arrows tip to tail` · `+ the resultant worked out`

**Metrics:** f1 = 40 N → · f2 = 30 N ← · net = 10 N → · motion = starts moving →

### Step 4 · Change one team's pull · explore

**Title:** When do the forces cancel?

**Scene:** The box goes. The tug of war returns, the left team's arrow fixed at 300 N. A slider sets the right team's pull, 0 to 500 N; its arrow is 0.4 units per newton. Under the ground, a resultant arrow (tone `result`) with its tail under the flag (y 350), labelled for example "resultant 100 N →". At the bottom, `text`: "balanced: the flag stays still" (tone `result`) or "unbalanced: the rope starts moving right" (or "left").

**Body:**

The left team keeps pulling with 300 N. Drag the slider to change the right team's pull.

When the right team pulls harder, the resultant points right and the rope starts moving right. When it pulls less, the resultant points left. At exactly 300 N, $(-300\ \text{N}) + (+300\ \text{N}) = 0\ \text{N}$: the forces <b>cancel</b>, and the flag doesn't move.

**Changes:** `− box` · `+ tug of war with a slider` · `+ resultant arrow`

**Metrics:** f1 = 300 N ← · f2 = 300 N → · net = 0 N · motion = stays still (live: e.g. 400 → f2 = 400 N →, net = 100 N →, motion = starts moving →; 100 → net = 200 N ←, starts moving ←)

**Interaction:** `slider`: "Right team's pull (N)", 0 to 500 in steps of 50, starts at 300. The right arrow, the resultant arrow, its label, the bottom line and the metrics update live.

### Step 5 · Balanced or not · insight

**Title:** Balanced and unbalanced forces

**Scene:** The tug of war goes. Two `panel`s side by side. Left, titled "Balanced": "Resultant = 0 N", "Motion does not change", "A still object stays still". Right, titled "Unbalanced": "Resultant is not 0 N", "Motion changes", "towards the resultant". Under the left panel: a small box with 20 N arrows each way and "resultant 0 N" under it. Under the right panel: a small box with 20 N to the left and 50 N to the right, and "resultant 30 N →" under it.

**Body:**

When the resultant force is zero, the forces are <b>balanced</b>. They cancel, and the object's motion does not change: a still box stays still.

When the resultant is not zero, the forces are <b>unbalanced</b>. Then the object's motion changes: it speeds up, slows down or turns, in the direction of the resultant.

**Callout (tip):** To find out what an object will do, don't look at its biggest force. Add all its forces with their signs, and look at the resultant.

**Changes:** `− tug of war` · `+ balanced and unbalanced cards` · `+ an example of each`

**Metrics:** f1 = 20 N ← · f2 = 50 N → · net = 30 N → · motion = starts moving →

### Step 6 · A book on a table · predict

**Title:** What forces act on a book that isn't moving?

**Scene:** The cards go. A table (`polygon`: top x 230–570 at y 300–312, two legs to y 420). A book (`polygon`, x 350–450, y 270–300) lying on it. `text` "Which forces act on the still book?" at the top (tone `unknown`). After the answer: two arrows from the book's centre (400, 285), each 49 units long: down (tone `accent`) labelled "weight 4.9 N", and up (tone `result`) labelled "push of the table 4.9 N".

**Body:**

A 500 g book lies still on a table. Is there any force on it at all? If so, which?

After the reveal:

Two forces act on the book. Earth pulls it <b>down</b> with $0.5 \times 9.8 = 4.9$ N, its weight. The table pushes it <b>up</b> with 4.9 N. The resultant is $(+4.9\ \text{N}) + (-4.9\ \text{N}) = 0$ N, so the forces are balanced and the book stays still.

**Callout (warn):** "Not moving" does not mean "no forces". A still object usually has several forces on it. They are balanced, so they cancel.

**Changes:** `− the cards` · `+ book on a table` · `~ (after you answer) + its weight and the table's push`

**Metrics:** f1 = ? · f2 = ? · net = ? · motion = stays still (after the answer: f1 = 4.9 N ↓ · f2 = 4.9 N ↑ · net = 0 N)

**Interaction:** `predict`: "The forces on the still book are…" Choices: (a) "none: it isn't moving" (b) "only its weight, pulling down" (c) "its weight down, and an equal push up from the table" ✔ (d) "its weight down, and a bigger push up from the table". Hint for (a): "Earth pulls on everything near it, moving or not. The book has weight." Hint for (b): "If only its weight acted, the book would fall. Something holds it up." Hint for (d): "A bigger push up would make the resultant point up, and the book would start to rise."

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The box on ice again, with Riya's 40 N, Arjun's 30 N and the 10 N resultant, beside a `panel` titled "Rules": "Add with signs: + and −", "Resultant = the total", "Balanced: 0 N", "Unbalanced: not 0 N".

**Body:**

- Forces on the same object add up, <b>with their directions</b>.
- Along a line, call one direction + and the other −, then add the numbers.
- The total is the <b>resultant force</b>: its size, and its sign for the direction.
- <b>Balanced</b>: the resultant is 0 N, and the motion does not change.
- <b>Unbalanced</b>: the resultant is not 0 N, and the motion changes towards it.
- A still object can have forces on it. They are balanced.

**Callout (next):** Next: a box sliding on ice with no forces left on it. Does it stop?

**Changes:** `− book and table` · `+ box with its three arrows` · `+ recap card`

**Metrics:** f1 = 40 N → · f2 = 30 N ← · net = 10 N → · motion = starts moving →

## Recap

- Add forces with their directions: + one way, − the other.
- Resultant force = the forces added up; its sign gives its direction.
- Balanced forces: resultant 0 N, motion unchanged.
- Unbalanced forces: resultant not 0 N, motion changes in the resultant's direction.
- Still objects have balanced forces, not no forces.

## Practice

1. A trolley is pushed with 50 N to the right and 50 N to the left. What is the resultant force? Are the forces balanced? — **Answer:** 0 N; balanced — _Why:_ $(+50) + (-50) = 0$ N.
2. Two friends push a car the same way, one with 250 N and one with 150 N. What is the resultant force? — **Answer:** 400 N, in the direction they push — _Why:_ both are +, so $(+250) + (+150) = +400$ N.
3. In a tug of war, the left team pulls with 450 N and the right team with 380 N. What is the resultant force on the rope, and which way does the rope start to move? — **Answer:** 70 N to the left; it moves left — _Why:_ with right as +, $(+380) + (-450) = -70$ N, and − means left.
4. A 2 kg lamp hangs still from a cord. How big is the cord's upward pull on it? — **Answer:** 19.6 N — _Why:_ its weight is $2 \times 9.8 = 19.6$ N down; it is still, so the forces are balanced and the cord pulls up with 19.6 N.
5. Kabir pulls a cart to the right with 60 N. Meera pulls it to the left with 25 N and Sam pulls it to the left with 35 N. (a) What is the resultant? (b) Sam lets go. What is the resultant now? — **Answer:** (a) 0 N, balanced; (b) 35 N to the right — _Why:_ (a) $(+60) + (-25) + (-35) = 0$ N; (b) $(+60) + (-25) = +35$ N.

## Visuals needed

- `force` (future kit `physics-2d`): arrows with tails on the object, labelled with their size; drawn tip to tail to add them. Until then: `segment` with `arrow: 'end'` + `text`.
- `body` (future kit): tug-of-war teams, rope and flag, box, book, table. Until then: `counter` (style `person`), `segment` and `polygon`.
- `surface` (future kit): ground, ice, table top. Until then: `segment` and `polygon`.
- `panel`: resultant working; balanced and unbalanced cards; recap.

## Next up

`newtons-first-law`: you know what balanced forces do to a still object; next you find out what they do to a moving one.
