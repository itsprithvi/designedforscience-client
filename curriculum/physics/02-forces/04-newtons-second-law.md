---
id: newtons-second-law
module: 02-forces
title: 'F = ma: push harder, speed up faster'
summary: Push a shopping trolley harder and it speeds up faster. Fill it with shopping and it speeds up slower. One short rule, F = ma, says exactly how much.
level: beginner
minutes: 9
requires: [newtons-first-law, acceleration]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE, CBSE 11]
---

# F = ma: push harder, speed up faster

## Why this matters

An empty shopping trolley shoots off when you push it, and a full one barely gets going. A car needs a big engine force to reach 20 m/s quickly. Newton's second law links three things you already know: the force, the mass, and the acceleration from Module 01. With it you can work out any one of them from the other two.

## Goals

1. See that a bigger push gives a bigger acceleration (ticks at step 2)
2. See that a bigger mass gives a smaller acceleration (ticks at step 3)
3. Use $F = m \times a$ and $a = F \div m$ (ticks at step 4)
4. Say what one newton is (ticks at step 5)
5. Use the net force when more than one force acts (ticks at step 6)

## Misconceptions this lesson fixes

- **A steady push gives a steady speed** → a steady 40 N gives a steady acceleration: the trolley gains 2 m/s every second, and keeps getting faster (step 2).
- **The same push speeds everything up the same** → the full 40 kg trolley gets half the acceleration of the 20 kg one (step 3).
- **A small push can't move a heavy thing at all** → on a smooth floor any push gives some acceleration; a heavy trolley only gets a smaller one (step 3).
- **F is the biggest force on the object** → F in $F = ma$ is the net force: 60 N forward and 20 N back give 40 N (step 6).

## Metrics (HUD)

| key | label        | meaning                                    |
| --- | ------------ | ------------------------------------------ |
| F   | Net force    | the total force on the trolley, in newtons |
| m   | Mass         | the trolley's mass, in kilograms           |
| a   | Acceleration | velocity gained every second, in m/s²      |

Checked numbers (python3). Trolley 20 kg: $a = F \div 20$, so 0, 10, 20 … 80 N give 0, 0.5, 1 … 4 m/s²; the velocity after $t$ s is $a \times t$ (40 N: 0, 2, 4, 6, 8 m/s at 0–4 s; 80 N: 16 m/s at 4 s, the top of the graph). Full trolley 40 kg with 40 N: $40 \div 40 = 1$ m/s² (0, 1, 2, 3, 4 m/s). Table: $20 \times 1 = 20$, $20 \times 2 = 40$, $20 \times 4 = 80$, $40 \times 1 = 40$. One newton: 1 kg at 1 m/s² gains 0, 1, 2, 3 m/s at 0–3 s. Net force: $60 - 20 = 40$ N, $40 \div 20 = 2$ m/s². Car: $a = (20 - 0) \div 10 = 2$ m/s², $F = 1200 \times 2 = 2400$ N. Arrow scale: 2 scene units per newton (80 N = 160 units).

## Storyboard

### Step 1 · Push a trolley · problem

**Title:** How quickly does the trolley speed up?

**Scene:** A shop floor (`segment`, y 170). A shopping trolley (`rect` basket with "20 kg" on it, a handle `segment`, two `circle` wheels) with its centre at x 200, and you (`counter`, style `person`) behind it on the left. A force arrow (`segment`, accent, width 4) from the basket's centre pointing right, 80 units long, labelled "40 N push". Below: `text` "How fast does it speed up? a = ?" (tone `unknown`) and two muted lines "Push harder?" and "Fill it with shopping?".

**Body:**

You push an empty shopping trolley of mass 20 kg with a steady force of 40 N. How quickly does it speed up?

And what if you push harder? Or fill it with shopping? To answer, you need a rule that links <b>force</b>, <b>mass</b> and <b>acceleration</b>.

**Callout (concept):** For now, pretend the floor is perfectly smooth and the wheels roll freely: nothing else pushes on the trolley. Step 6 adds the floor's grip back in.

**Changes:** `+ trolley, floor and you` · `+ 40 N push arrow` · `+ the question`

**Metrics:** F = 40 N · m = 20 kg · a = ?

### Step 2 · Push harder · explore

**Title:** Twice the push, twice the acceleration

**Scene:** The question lines go. Under the trolley: a velocity-time graph (`axes`, time 0–4 s, velocity 0–16 m/s, frame x 90–420, y 200–370) with a straight line from (0, 0) whose slope is the acceleration (`plot`, accent). On the right, a `table` "time (s)" 0–4 and "velocity (m/s)". A slider sets the push from 0 to 80 N; the arrow grows (2 units per newton), the line steepens, the table updates. At 0 N: no arrow, the line lies flat along the time axis.

**Body:**

Drag the slider to change your push, and watch how fast the trolley's velocity grows. The table shows its velocity every second.

With 40 N, it gains 2 m/s every second: an acceleration of 2 m/s². Double the push to 80 N and it gains 4 m/s every second. <b>Twice the force gives twice the acceleration.</b> With no push at all, it stays still.

**Callout (warn):** A steady push does not give a steady speed. It gives a steady acceleration: the trolley gains the same speed every second, and goes on getting faster for as long as you push.

**Changes:** `− the question` · `+ velocity-time graph and table` · `+ slider for your push`

**Metrics:** F = 40 N · m = 20 kg · a = 2 m/s² (live: $a = F \div 20$, e.g. 80 N → 4 m/s², 0 N → 0 m/s²)

**Interaction:** `slider`: "Your push (N)", 0 to 80 in steps of 10, starts at 40. The arrow, its label, the graph line, the table and the metrics update live.

### Step 3 · Fill it up · predict

**Title:** Same push, twice the mass

**Scene:** The slider goes and the push is back at 40 N. The trolley fills with shopping (three small `rect`s in the basket) and its label reads "40 kg". On the graph the 20 kg line stays, faint and dashed, labelled "20 kg". The table's velocities show "?". After the answer: a solid line for 40 kg, half as steep, labelled "40 kg", and the table fills in: 0, 1, 2, 3, 4 m/s.

**Body:**

Now the trolley is full of shopping. With the shopping, its mass is 40 kg, twice as much. You push with the same 40 N. What is its acceleration?

After the reveal:

<b>1 m/s²</b>, half as much. It gains only 1 m/s every second. Twice the mass, pushed by the same force, gets <b>half the acceleration</b>.

That is why a full trolley is hard to get going: the push is the same, but there is more mass to speed up.

**Callout (insight):** Mass measures how hard something is to speed up or slow down. The more mass, the smaller the acceleration a force can give it.

**Changes:** `− slider` · `~ trolley full, 40 kg` · `~ (after you answer) + the 40 kg line, half as steep`

**Metrics:** F = 40 N · m = 40 kg · a = ? (after the answer: 1 m/s²)

**Interaction:** `predict`: "With 40 kg and the same 40 N push, the acceleration is…" Choices: (a) "2 m/s², the same: it's the same push" (b) "1 m/s², half as much" ✔ (c) "4 m/s², twice as much" (d) "0: 40 N is too small to move 40 kg". Hint for (a): "The push is the same, but now there is twice as much mass to speed up. Does that make it easier or harder?" Hint for (c): "A heavier trolley is harder to speed up, not easier. Think of how a full trolley feels to push." Hint for (d): "On a smooth floor nothing holds it back. Any push gets it speeding up; a small push on a big mass only gives a small acceleration."

### Step 4 · The pattern · derive

**Title:** Force = mass × acceleration

**Scene:** The trolley and graph go. A `table` of the four results so far, with columns "push F", "mass m", "acceleration a" and "m × a": 20 N, 20 kg, 1 m/s², $20 \times 1 = 20$; 40 N, 20 kg, 2 m/s², $20 \times 2 = 40$; 80 N, 20 kg, 4 m/s², $20 \times 4 = 80$; 40 N, 40 kg, 1 m/s², $40 \times 1 = 40$. On the right, a `panel` titled "The pattern": "Double $F$ → double $a$", "Double $m$ → half $a$", "$a = F \div m$", "$F = m \times a$".

**Body:**

Here are the results. In every row, mass × acceleration gives exactly the push. So the force, the mass and the acceleration are linked by one rule:

$F = m \times a$, or, to find the acceleration, $a = F \div m$.

This is <b>Newton's second law</b>. A bigger force means a bigger $a$; a bigger mass means a smaller $a$. For the empty trolley, $a = 40 \div 20 = 2$ m/s², as you saw.

**Changes:** `− trolley and graph` · `+ table of results` · `+ the rule`

**Metrics:** F = 40 N · m = 20 kg · a = 2 m/s²

### Step 5 · One newton · derive

**Title:** What one newton really is

**Scene:** The table goes. On a smooth floor (`segment`, y 200), a 1 kg block (`rect` with "1 kg") with an arrow 60 units long, "1 N". On the right, a `table`: "time (s)" 0, 1, 2, 3; "velocity (m/s)" 0, 1, 2, 3. Below, a `panel` titled "One newton": "$F = m \times a$", "$1\ \text{N} = 1\ \text{kg} \times 1\ \text{m/s}^2$", "$\text{N} = \text{kg} \times \text{m/s}^2$".

**Body:**

Why does $F = m \times a$ come out exactly, with no extra number? Because the newton is chosen to make it work.

<b>One newton is the force that gives 1 kg an acceleration of 1 m/s².</b> Push a 1 kg block with 1 N on a smooth floor, and it gains 1 m/s every second.

So the units match too: a kilogram times metres per second squared is a newton. Units multiply like numbers.

**Callout (tip):** A 100 g apple is pulled down by Earth with about 1 N. So one newton is roughly the weight of an apple in your hand.

**Changes:** `− table of results` · `+ 1 kg block with a 1 N push` · `+ the units`

**Metrics:** F = 1 N · m = 1 kg · a = 1 m/s²

### Step 6 · More than one force · insight

**Title:** Use the net force

**Scene:** The block goes. The 20 kg trolley comes back on the floor, now a rough floor (hatched `segment`s). Two arrows on it: your push, 120 units to the right from the basket's centre, "your push 60 N"; and the floor's grip, 40 units to the left from the bottom of the trolley, "friction 20 N". Under the floor, a third arrow (tone `result`), 80 units to the right, "net force 40 N". Bottom right: a `panel`: "Net force $= 60 - 20 = 40$ N", "$a = 40 \div 20 = 2$ m/s²".

**Body:**

A real floor grips the wheels a little. This grip is called <b>friction</b>: a force from the floor that pushes against the motion. Say you push with 60 N and friction pushes back with 20 N.

Only what is left over speeds the trolley up: $60 - 20 = 40$ N. This total is the <b>net force</b>, and it is the $F$ in $F = m \times a$. So $a = 40 \div 20 = 2$ m/s², the same as a 40 N push on a smooth floor.

**Callout (insight):** If the forces balance, the net force is 0, so $a = 0$: the trolley keeps a steady velocity or stays still. That is Newton's first law, hiding inside the second.

**Changes:** `− 1 kg block` · `+ friction arrow` · `+ net force arrow`

**Metrics:** F = 40 N · m = 20 kg · a = 2 m/s²

### Step 7 · The car from Module 01 · technique

**Title:** What force speeds up the car?

**Scene:** The trolley goes. A road (`segment`, y 160) with a car (`rect` body and cabin, two wheels) at the left, and `text` "0 → 20 m/s in 10 s" and "mass 1200 kg" above the road. Below, a `panel` titled "Two steps": "1. $a = (20 - 0) \div 10 = ?$", "2. $F = 1200 \times a = ?$". After the answer: the panel shows "1. $a = (20 - 0) \div 10 = 2$ m/s²", "2. $F = 1200 \times 2 = 2400$ N", and an arrow (accent, 120 units) appears on the car, "net force 2400 N".

**Body:**

Remember the car at the green light? It went from 0 to 20 m/s in 10 s. Its mass is 1200 kg. What net force speeds it up?

Two steps: first find the acceleration, as in Module 01, then use $F = m \times a$.

After the reveal:

$a = (20 - 0) \div 10 = 2$ m/s², so $F = 1200 \times 2 = $ <b>2400 N</b>. That is the net force: the forward push through the tyres minus the air and the road holding the car back.

**Callout (tip):** Always check the units: kg × m/s² gives N. If your answer for a force comes out in m/s or kg, a step is missing.

**Changes:** `− trolley` · `+ car from the acceleration lesson` · `~ (after you answer) + net force arrow and working`

**Metrics:** F = ? · m = 1200 kg · a = ? (after the answer: 2400 N · 1200 kg · 2 m/s²)

**Interaction:** `input`: "The net force on the car is … N." Answer 2400, tolerance 0. Hints: 24000 → "That uses 20 m/s as if it were the acceleration. First divide by the 10 s to get m/s²."; 2 → "2 m/s² is the acceleration. Now multiply by the mass, 1200 kg."; 600 → "Force is mass times acceleration: multiply 1200 by 2, don't divide." Other: "First find a = (v − u) ÷ t. Then F = m × a."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The empty trolley again, with you and the 40 N arrow, beside a `panel` of rules: "$F = m \times a$", "$a = F \div m$", "1 N = 1 kg × 1 m/s²", "$F$ is the net force".

**Body:**

- A <b>net force</b> makes an object accelerate. No net force, no acceleration.
- Twice the force gives twice the acceleration; twice the mass gives half.
- <b>Newton's second law:</b> $F = m \times a$, so $a = F \div m$.
- <b>1 N</b> is the force that gives 1 kg an acceleration of 1 m/s².
- $F$ is the <b>net force</b>: add forces that point the same way and subtract those that point against them.
- A steady force gives a steady acceleration, not a steady speed.

**Callout (next):** Next: when you push the trolley, does the trolley push you back? Newton's third law.

**Changes:** `− car` · `+ trolley with its 40 N push` · `+ recap card`

**Metrics:** F = 40 N · m = 20 kg · a = 2 m/s²

## Recap

- $F = m \times a$, where $F$ is the net force in N, $m$ the mass in kg and $a$ the acceleration in m/s².
- Bigger force → bigger acceleration; bigger mass → smaller acceleration.
- 1 N = 1 kg × 1 m/s².
- Balanced forces: net force 0, so $a = 0$ (Newton's first law).

## Practice

1. A net force of 10 N acts on a 2 kg ball. What is its acceleration? — **Answer:** 5 m/s² — _Why:_ $a = F \div m = 10 \div 2 = 5$ m/s².
2. What net force gives a 50 kg sledge an acceleration of 2 m/s²? — **Answer:** 100 N — _Why:_ $F = m \times a = 50 \times 2 = 100$ N.
3. The same force acts on a 3 kg cart and a 6 kg cart. Which accelerates more, and how many times as much? — **Answer:** the 3 kg cart, twice as much — _Why:_ $a = F \div m$; half the mass gives twice the acceleration.
4. A net force of 12 N gives a box an acceleration of 4 m/s². What is its mass? — **Answer:** 3 kg — _Why:_ $m = F \div a = 12 \div 4 = 3$ kg.
5. A 1500 kg car speeds up from 0 to 15 m/s in 5 s. What net force acts on it? — **Answer:** 4500 N — _Why:_ $a = (15 - 0) \div 5 = 3$ m/s², then $F = 1500 \times 3 = 4500$ N.

## Visuals needed

- `body` (future kit `physics-2d`): shopping trolley (empty and full), 1 kg block, car. Until then: `rect` basket and body, `segment` handle, `circle` wheels, `counter` style `person` for you.
- `force` (future kit): arrows with their tail on the object, 2 scene units per newton. Until then: `segment` with `arrow: 'end'` + `text`.
- `surface` (future kit): smooth floor and rough floor. Until then: `segment`, with short slanted `segment`s for the rough hatching.
- `axes` + `plot`: velocity-time graph whose slope is the acceleration.
- `table`: velocities second by second; results table. `panel`: the rule, one newton, the two-step car working, recap.

## Next up

`newtons-third-law`: you now know what a force does to the object it acts on; next you find out that every push comes with a push back, on the other object.
