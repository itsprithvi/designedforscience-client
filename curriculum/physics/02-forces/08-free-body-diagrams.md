---
id: free-body-diagrams
module: 02-forces
title: 'Free-body diagrams: one object, every force'
summary: A book on a table has more forces around it than you might think. Pick one object, draw every force on it, and F = ma does the rest.
level: beginner
minutes: 10
requires: [newtons-second-law, newtons-third-law]
curricula: [CBSE 9, CBSE 11, ICSE 9, TN 9, IGCSE]
---

# Free-body diagrams: one object, every force

## Why this matters

A book on a table, a lamp on a cable, you in a lift: each has several forces acting at once, some on it and some on the things around it. Draw them all in one picture and you get a tangle. A free-body diagram picks one object and shows only the forces on it. Then you can add them up and use $F = ma$.

## Goals

1. Draw a free-body diagram: one object, alone, with every force on it (ticks at step 3)
2. Name the common forces: weight, normal reaction, tension, friction and drag (ticks at step 4)
3. Add the forces to find the resultant, then use $F = ma$ (ticks at step 5)
4. Use a free-body diagram to find an unknown force (ticks at step 6)
5. Explain why scales in a lift read more or less than your weight (ticks at step 7)

## Misconceptions this lesson fixes

- **A force diagram should show every force in the picture** → a free-body diagram shows only forces on the one object you picked (steps 1–2).
- **The book's push on the table belongs on the book's diagram** → that force acts on the table, so it is left out (step 3).
- **An object that isn't moving has no forces on it** → the book has two forces that balance (step 3).
- **Weight and the table's push are a third-law pair** → they are equal and opposite, but both act on the book, so they can't be a pair (step 3).
- **Bathroom scales always show your weight** → they show how hard they push you up, which changes when the lift speeds up or slows down (step 7).

## Metrics (HUD)

| key | label        | meaning                                             |
| --- | ------------ | --------------------------------------------------- |
| n   | Forces       | how many forces act on the object                   |
| net | Resultant    | all the forces on it added up, with their direction |
| a   | Acceleration | the resultant divided by the mass, $a = F \div m$   |

Checked numbers (python3), $g = 9.8$ m/s². Book 0.5 kg: $W = 0.5 \times 9.8 = 4.9$ N, so $R = 4.9$ N. Lamp 2 kg: $W = 2 \times 9.8 = 19.6$ N, so $T = 19.6$ N. Box 5 kg: $W = 5 \times 9.8 = 49$ N $= R$; push 30 N, friction 20 N; resultant $30 - 20 = 10$ N; $a = 10 \div 5 = 2$ m/s². Ball 0.5 kg falling: $W = 4.9$ N, drag 1.5 N. Lift, you 50 kg: $W = 490$ N, $R = 50 \times (9.8 + a)$: $a = -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2$ m/s² gives $R = 390, 415, 440, 465, 490, 515, 540, 565, 590$ N; resultant $50a$ from −100 N to 100 N. Arrow scales: book and ball 16 units per newton (4.9 N = 78 units, 1.5 N = 24 units); lamp 4 units per newton (19.6 N = 78 units); box 2 units per newton (49 N = 98, 30 N = 60, 20 N = 40 units); lift 0.25 units per newton (490 N = 122.5, 590 N = 147.5 units). Practice: $3 \times 9.8 = 29.4$ N; $15 - 9 = 6$ N, $6 \div 2 = 3$ m/s²; $60 \times (9.8 + 1.5) = 678$ N.

## Storyboard

### Step 1 · Too many arrows · problem

**Title:** Which arrows decide what the book does?

**Scene:** A floor (`segment`, y 380). A table (`rect` top x 200–600, y 250–270, two `rect` legs). A book (`rect`, 100 × 35, x 350–450) lying on it. Four force arrows, each with a short label: on the book, "table on book" (up) and "Earth on book" (down); on the table, "book on table" (down, tone `teal`) and "floor on table" (up, at the left leg, tone `teal`). At the top: `text` "Which arrows decide what the book does?" (tone `unknown`) and "Some of the forces in this picture" (muted).

**Body:**

A book lies on a table. Here are some of the forces in the picture: on the book, on the table, between the table and the floor. There are even more we haven't drawn.

Will the book move? With arrows everywhere, it is hard to tell <b>which ones matter for the book</b>.

**Changes:** `+ a book on a table` · `+ four forces, on two objects`

**Metrics:** n = ? · net = ? · a = ?

### Step 2 · One object alone · insight

**Title:** Draw one object on its own

**Scene:** The table, floor and arrows go. The book slides to the right (`rect`, 120 × 40, centred at (585, 230)) and stands alone, with "0.5 kg" on it and `text` "forces on it: ?" (tone `unknown`) above it. Under it: "the book, on its own" (muted). On the left, a `panel` titled "Free-body diagram": "1. Pick one object", "2. Draw it alone, as a box or a dot", "3. Draw every force acting ON it", "4. Leave out forces it puts on others".

**Body:**

A <b>free-body diagram</b> is a drawing of <b>one object, on its own</b>, with every force that acts on it. Nothing else goes in: no table, no floor, no forces on other things.

Each arrow starts on the object and points the way its force acts, with its length showing the size, as in the first lesson of this module.

**Changes:** `− table, floor and their arrows` · `~ the book, drawn alone` · `+ the four rules`

**Metrics:** n = ? · net = ? · a = ?

### Step 3 · The book's forces · predict

**Title:** Which forces act on the book?

**Scene:** As step 2. After the reveal: "forces on it: ?" goes, and two arrows grow from the book: up from its top edge, 78 units, accent, "$R$ = 4.9 N"; down from its bottom edge, 78 units, accent, "$W$ = 4.9 N".

**Body:**

The book (0.5 kg) lies still on the table. Which forces act <b>on the book</b>?

After the reveal:

Two forces. Earth pulls it down with its <b>weight</b>, $W = 0.5 \times 9.8 = 4.9$ N. The table pushes it up with the <b>normal reaction</b> $R$. "Normal" means at right angles to the surface. Some books call it $N$.

The book stays still, so these two balance: $R = 4.9$ N, and the <b>resultant</b> (all the forces added up) is 0 N.

**Callout (warn):** $W$ and $R$ are equal and opposite, but they are <b>not</b> a third-law pair: both act on the book. $W$'s partner is the book pulling Earth up; $R$'s partner is the book pushing the table down.

**Changes:** `~ (after you answer) + weight and normal reaction on the book`

**Metrics:** n = ? · net = ? · a = ? (after the answer: 2 · 0 N · 0 m/s²)

**Interaction:** `predict`: "The forces on the book are…" Choices: (a) "only its weight, pulling it down" (b) "its weight down and the table's push up" ✔ (c) "its weight, the table's push, and the book's push on the table" (d) "none: it isn't moving". Hint for (a): "With only a pull down, the book would speed up downwards, through the table. Something holds it up." Hint for (c): "The book's push acts on the table, not on the book. A free-body diagram shows only forces on the object." Hint for (d): "Not moving means the forces balance, not that there are none. Earth still pulls the book."

### Step 4 · Name the forces · explore

**Title:** Five forces you will meet again and again

**Scene:** The book's diagram stays on the right. On the left, a `panel` titled "Forces and their letters": "$W$ weight: Earth's pull", "$R$ normal reaction: surface push", "$T$ tension: rope or cable pull", "$F$ friction: grip against sliding", "$D$ drag: air or water resistance". On the right (centre (585, 230)), one free-body diagram, picked with a `toggle`, with a caption under it:

- **Book:** the book, $R$ = 4.9 N up and $W$ = 4.9 N down. "Book resting on a table".
- **Lamp:** a hanging lamp (a `polygon` shade with a `counter` bulb), $T$ = 19.6 N up and $W$ = 19.6 N down. "Lamp hanging from a cable".
- **Box:** a box (70 × 70), $R$ = 49 N up, $W$ = 49 N down, $P$ = 30 N to the right (your push), $F$ = 20 N to the left. "Box pushed across a floor".
- **Ball:** a ball (`counter`), $D$ = 1.5 N up and $W$ = 4.9 N down. "Ball falling through the air".

Arrows are to scale within each picture.

**Body:**

Switch between four objects. Every force on them is one of a few kinds: <b>weight</b>, the push of a surface (<b>normal reaction</b>), the pull of a rope (<b>tension</b>), <b>friction</b>, or <b>drag</b> from air or water. A push from a hand is drawn the same way, here as $P$.

Weight acts on everything, all the time. The others need something touching the object.

**Callout (tip):** To find every force, first draw the weight. Then go round the object and ask: what is touching it here, and how does that thing push or pull?

**Changes:** `+ the five kinds of force` · `+ switch between four objects`

**Metrics:** n = 2 · net = 0 N · a = 0 m/s² (live: lamp 2 · 0 N · 0 m/s²; box 4 · ? · ?; ball 2 · ? · ?)

**Interaction:** `toggle`: "Book" (starts here), "Lamp", "Box", "Ball". The object, its arrows and labels, the caption and the metrics update.

### Step 5 · Add them up · derive

**Title:** From the diagram to the acceleration

**Scene:** The box's diagram from step 4 stays on the right; its caption goes. The names panel becomes a `panel` titled "Box, 5 kg": "Up and down: $R$ = 49 N, $W$ = 49 N", "They cancel: no up or down motion", "Across: $30 - 20 = 10$ N to the right", "$a = F \div m = 10 \div 5 = 2$ m/s²". Under the box, a short dashed arrow (tone `result`, 20 units, to the right) labelled "resultant: 10 N →".

**Body:**

You push a 5 kg box with 30 N, and friction pulls back with 20 N. Its weight is $W = 5 \times 9.8 = 49$ N. Add the forces in each direction, counting one way as + and the other as −.

Up and down, $R$ and $W$ cancel. Across, $30 - 20 = 10$ N to the right. That 10 N is the <b>resultant</b>, the $F$ in $F = ma$: $a = 10 \div 5 = 2$ m/s², to the right.

**Callout (insight):** Units check: $\text{N} \div \text{kg} = (\text{kg m/s}^2) \div \text{kg} = \text{m/s}^2$.

**Changes:** `− the names and the caption` · `+ the working for the box` · `+ the resultant arrow`

**Metrics:** n = 4 · net = 10 N → · a = 2 m/s² →

### Step 6 · Find the tension · technique

**Title:** How hard does the cable pull?

**Scene:** The box goes. A ceiling (`segment`, y 40) and a cable (`segment`, muted) down to the lamp (shade and bulb) at (585, 230). Two arrows on the lamp: up from its top, along the cable, labelled "$T$ = ?"; down from its bottom, "$W$ = ?". On the left a `panel` titled "Lamp, 2 kg": "It hangs still, so the resultant is 0", "So the forces balance: $T = W$", "$W = m \times g = 2 \times 9.8$". After the answer: the labels read "$T$ = 19.6 N" and "$W$ = 19.6 N", and the panel shows "$T$ = 19.6 N".

**Body:**

A 2 kg lamp hangs still from a cable. Its free-body diagram has two forces: its weight $W$ down and the cable's <b>tension</b> $T$ up.

It isn't moving, so the resultant is 0 and the two must balance. How big is the tension?

**Changes:** `− the box` · `+ a lamp hanging from a cable` · `+ its two forces`

**Metrics:** n = 2 · net = 0 N · a = 0 m/s²

**Interaction:** `input`: "The tension in the cable is … N." Answer 19.6, tolerance 0.05. Hint for 2: "That is the mass in kg. The weight is m × g." Hint for 20: "Close. With g = 9.8 m/s², the weight is 2 × 9.8." Hint for 9.8: "That is the weight of 1 kg. This lamp is 2 kg." Any other answer: "The lamp is still, so T = W = 2 × 9.8."

### Step 7 · Scales in a lift · explore

**Title:** Why do you feel heavier when a lift sets off upwards?

**Scene:** The lamp goes. On the left, a lift (`rect`, x 60–260, y 80–390) with you (`counter`, style `person`, r 58) standing on bathroom scales (`rect`), `text` "lift: $a$ = 2 m/s² up" above it and "scales read 590 N" under it. In the middle, your free-body diagram: you as a dot at (335, 250) with $R$ up (0.25 units per newton, 147.5 units at 590 N) and $W$ = 490 N down (122.5 units). On the right, a `panel` titled "You: 50 kg, weight 490 N": "Resultant $= m \times a = 50 \times 2 = 100$ N", "Resultant $= R - W$, so $R = W + 100$", "$R = 490 + 100 = 590$ N".

**Body:**

You (50 kg) stand on bathroom scales in a lift. Two forces act on you: your weight, 490 N down, and the scales pushing you up, $R$. The scales show $R$, because by the third law you push down on them with the same force.

Drag the slider. When the lift <b>speeds up going up</b>, $R$ must be bigger than $W$ to give you an upward resultant. Make $a$ negative and $R$ drops below 490 N.

**Callout (insight):** If the cable snapped, you would fall with $a = -9.8$ m/s². Then $R = 50 \times (9.8 - 9.8) = 0$ N: the scales read zero, and you feel weightless.

**Changes:** `− the lamp` · `+ you on scales in a lift` · `+ your free-body diagram` · `+ slider for the lift's acceleration`

**Metrics:** n = 2 · net = 100 N ↑ · a = 2 m/s² ↑ (live: a = 0 → 0 N, 0 m/s², R = 490 N; a = −2 → 100 N ↓, 2 m/s² ↓, R = 390 N)

**Interaction:** `slider`: "Lift's acceleration (m/s², + is up)", −2 to 2 in steps of 0.5, starts at 2. The $R$ arrow, the scale reading, the lift's label, the working and the metrics update live.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The book alone with $R$ = 4.9 N and $W$ = 4.9 N, as in step 3, beside a `panel` titled "Free-body diagrams": "1. One object, drawn alone", "2. Every force on it, tail on the object", "3. Add them up: the resultant", "4. Resultant $= m \times a$".

**Body:**

- A <b>free-body diagram</b> shows one object on its own, with every force that acts on it.
- Leave out forces the object puts on other things.
- Common forces: <b>weight</b> $W$, <b>normal reaction</b> $R$, <b>tension</b> $T$, <b>friction</b> $F$ and <b>drag</b> $D$.
- Add the forces, with their directions, to find the <b>resultant</b>. Then $a = F \div m$.
- Resultant 0 means still or steady speed: the forces balance.
- Scales show the normal reaction, not your weight.

**Callout (next):** Next: a moving lorry is much harder to stop than a moving football. Momentum puts a number on that.

**Changes:** `− the lift` · `+ the book's diagram` · `+ recap card`

**Metrics:** n = 2 · net = 0 N · a = 0 m/s²

## Recap

- One object, alone, every force on it: that is a free-body diagram.
- Forces it puts on other objects don't belong on its diagram.
- Weight, normal reaction, tension, friction, drag.
- Resultant = all the forces added with their directions; $a = F \div m$.
- In a lift, the scales read $R = m(g + a)$.

## Practice

1. A 3 kg bag hangs still from a hook on a rope. Draw its free-body diagram. What is the tension in the rope? — **Answer:** 29.4 N (weight down, tension up) — _Why:_ it is still, so $T = W = 3 \times 9.8 = 29.4$ N.
2. A car drives at a steady speed along a flat road. Name the forces on its free-body diagram, and give the resultant. — **Answer:** weight down, normal reaction up, the forward push from the road, and drag and friction backwards; resultant 0 N — _Why:_ steady speed in a straight line means no acceleration, so the forces balance.
3. You push a 2 kg box with 15 N and friction pulls back with 9 N. What are the resultant and the acceleration? — **Answer:** 6 N forwards; 3 m/s² — _Why:_ $15 - 9 = 6$ N, and $a = 6 \div 2 = 3$ m/s².
4. A pupil says: "A book on a table has weight 4.9 N down and normal reaction 4.9 N up. That's Newton's third law." What is wrong? — **Answer:** both forces act on the book, so they are not a third-law pair — _Why:_ third-law partners act on different objects; these two balance because the book is still (first law).
5. A 60 kg girl stands on bathroom scales in a lift that speeds up going up at 1.5 m/s². What do the scales read? — **Answer:** 678 N — _Why:_ resultant $= 60 \times 1.5 = 90$ N up, so $R = W + 90 = 588 + 90 = 678$ N; or $R = 60 \times (9.8 + 1.5) = 678$ N.

## Visuals needed

- `force` (future kit `physics-2d`): arrows with their tails on the object's edge (or on a dot), a letter label and a size, drawn to a scale per picture. Until then: thick `segment` with `arrow: 'end'` + `text`.
- `body` (future kit): book, box, ball, lamp, table, lift, scales, a person as a dot. Until then: `rect`, `counter` (styles `person`, `dot`), a `polygon` lamp shade with stable ids so the book slides from the table to its own diagram.
- `panel`: the free-body rules; force names; the box working; the lamp working; the lift working; recap.

## Next up

`momentum`: free-body diagrams tell you the resultant; next you see what a force does over time, and why a heavy, fast object is hard to stop.
