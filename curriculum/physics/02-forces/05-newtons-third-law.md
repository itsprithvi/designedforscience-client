---
id: newtons-third-law
module: 02-forces
title: Every push pushes back
summary: On the ice, a girl pushes her dad and she is the one who flies backwards. Find out why every force comes with a partner.
level: beginner
minutes: 9
requires: [what-is-a-force]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE, CBSE 11]
---

# Every push pushes back

## Why this matters

Push off from the side of a swimming pool and you shoot away from the wall. Lean on a wall and it holds you up. Fire a rocket in empty space and it speeds up with nothing to push against. All three come from one rule: forces always come in pairs.

## Goals

1. See that when you push something, it pushes back on you (ticks at step 2)
2. State Newton's third law: the two forces are equal in size and opposite in direction (ticks at step 3)
3. Explain why the two forces must be equal (ticks at step 5)
4. Explain why the pair does not cancel: the forces act on different objects (ticks at step 6)
5. Use force pairs to explain walking, swimming, jumping and rockets (ticks at step 8)

## Misconceptions this lesson fixes

- **Only the object you push feels a force** → Asha pushes her dad and she is the one who glides backwards fastest (step 2).
- **The bigger or heavier object pushes harder** → the two newton meters always read the same, whichever pulls (steps 3–4).
- **Equal and opposite forces cancel, so nothing can move** → the two forces act on different objects; each object has its own force, and nothing cancels it (step 6).
- **A rocket pushes against the air** → it pushes its own hot gas out backwards, and the gas pushes it forwards, even in empty space (step 8).

## Metrics (HUD)

| key  | label     | meaning                                                   |
| ---- | --------- | --------------------------------------------------------- |
| push | Push      | the force the first object puts on the second             |
| back | Push back | the force the second object puts back on the first object |

Checked numbers (python3). Asha 40 kg, Dad 80 kg, each push is 80 N and lasts 0.5 s on ice (ignore friction from the ice). Asha's acceleration $80 \div 40 = 2$ m/s², Dad's $80 \div 80 = 1$ m/s². After 0.5 s: Asha $2 \times 0.5 = 1$ m/s, Dad $1 \times 0.5 = 0.5$ m/s. In 3 s after that, Asha glides 3 m and Dad 1.5 m (scene: 60 units per metre, so 180 and 90 units). Arrow scale for the push: 1.5 units per newton (80 N = 120 units). Newton meters: 0 to 50 N, both read the slider value. Practice: $0.2 \times 9.8 = 1.96$ N; $100 \div 50 = 2$ m/s², $100 \div 25 = 4$ m/s².

## Storyboard

### Step 1 · Push on the ice · problem

**Title:** Asha pushes her dad. Who moves?

**Scene:** A sheet of ice (`segment`, tone `blue`, width 4, y 330, x 40–760). Asha (`counter`, style `person`, tone `accent`, r 34) at x 350 and her dad (`counter`, style `person`, tone `teal`, r 50) at x 420, both standing on the ice, Asha's arm (`segment`) touching his back. Under the ice: "Asha, 40 kg" and "Dad, 80 kg" (muted). An arrow (accent, width 4) from Dad's centre pointing right, 120 units long, labelled "Asha's push, 80 N". At the top: `text` "Who moves?" (tone `unknown`) and "Asha pushes. Dad keeps still and does nothing." (muted).

**Body:**

Asha (40 kg) and her dad (80 kg) stand still on ice skates. Asha puts her hands on his back and gives him a hard push of 80 N. Her dad does nothing: he doesn't push back.

Ice is very slippery, so we ignore its grip. <b>Who moves, and which way?</b>

**Changes:** `+ Asha and her dad on the ice` · `+ Asha's push on Dad`

**Metrics:** push = 80 N → · back = ?

### Step 2 · Who glides? · predict

**Title:** Only Asha pushes. What happens?

**Scene:** As step 1, with the question "Who moves?" kept. After the reveal: the push arrow and the question go. Faint copies (alpha 0.3) of both skaters stay at their starting places. Asha has glided 180 units to the left (to x 170) and Dad 90 units to the right (to x 510), with "← 1 m/s" above Asha and "0.5 m/s →" above Dad (tone `result`), and `text` "3 s later" at the top. Their name labels move with them.

**Body:**

Asha pushes her dad with 80 N, and he does nothing. What happens next?

After the reveal:

<b>They both move</b>, in opposite directions. Dad glides forwards at 0.5 m/s. Asha glides backwards at 1 m/s, twice as fast.

Asha only pushed, yet she moved too. Something must have pushed <b>her</b>, backwards. The only thing touching her is her dad.

**Callout (concept):** Asha has half Dad's mass, so the same size of force speeds her up twice as much. That is $F = ma$ from the last lesson.

**Changes:** `~ (after you answer) − the push arrow` · `+ both skaters glide apart`

**Metrics:** push = 80 N → · back = ?

**Interaction:** `predict`: "After Asha's push…" Choices: (a) "only Dad moves; Asha stays where she is" (b) "Dad stays put: he is heavier, so her push can't move him" (c) "they both move, in opposite directions" ✔ (d) "they both move forwards together". Hint for (a): "Try pushing a friend on skates, or a wall while you stand on a skateboard. Who rolls away?" Hint for (b): "On slippery ice, any push moves an object, even a heavy one. It speeds up the heavy one less." Hint for (d): "Asha's hands leave his back the moment he glides away. Nothing pulls her along after him."

### Step 3 · Forces come in pairs · insight

**Title:** When you push, you get pushed back

**Scene:** The skaters slide back to the moment of the push (Asha x 350, Dad x 420); the faint copies and speeds go. Two arrows, each drawn on the object it acts on: on Dad, from his centre to the right, 120 units, accent, "Asha on Dad, 80 N"; on Asha, from her centre to the left, 120 units, tone `teal`, "Dad on Asha, 80 N". At the top a `panel` titled "One push, two forces": "Asha pushes Dad: 80 N, to the right", "Dad pushes Asha: 80 N, to the left".

**Body:**

When Asha's hands push on her dad, his back pushes on her hands. That is <b>one push between two objects</b>, and it makes two forces: one on Dad, one on Asha.

The two forces are the <b>same size</b> and point in <b>opposite directions</b>. This is <b>Newton's third law</b>: if object A pushes or pulls on object B, then B pushes or pulls on A with a force of the same size, the opposite way.

**Callout (tip):** Each arrow sits on a different skater. Draw every force on the object it acts on, and you will always see the pair split between two objects.

**Changes:** `− faint copies and speeds` · `+ Dad's push on Asha` · `+ the pair, in words`

**Metrics:** push = 80 N → · back = 80 N ←

### Step 4 · Try to win · explore

**Title:** Two newton meters always agree

**Scene:** The ice goes. A wall on the left (`rect`, x 100–120, y 150–330, muted). Two newton meters (spring balances), each a `rect` 180 × 40 with a coloured bar inside that grows with its reading: meter A (x 160–340, y 220–260) is hooked to the wall; meter B (x 390–570) is hooked to A. A rope runs from B to you (`counter`, style `person`, r 40, at x 686). Above each meter: "A reads 30 N" and "B reads 30 N". Below: a `panel` "B pulls A: 30 N" and "A pulls B: 30 N".

**Body:**

Hook two newton meters together, fix one to a wall, and pull the other. A <b>newton meter</b> is a spring that measures a pull in newtons. Each one shows how hard the other one pulls it.

Drag the slider. Pull gently, pull hard: <b>the two readings are always the same</b>. Neither meter can pull harder than the other.

**Changes:** `− the skaters and the ice` · `+ two newton meters hooked together` · `+ slider for your pull`

**Metrics:** push = 30 N · back = 30 N (live: both equal the slider)

**Interaction:** `slider`: "Your pull (N)", 0 to 50 in steps of 5, starts at 30. Both bars, both readings, the panel and both metrics update live.

### Step 5 · Why they must match · prove

**Title:** Why the pair is always equal

**Scene:** The meters go. A floor (`segment`, y 400). Two trolleys (`rect` bodies, `circle` wheels): one carries a magnet (left, x 200–320), the other a lump of iron (right, x 480–600), joined by a stiff rod (`segment`) between them. Above them, two arrows of 80 units: on the iron cart, pointing left, "pull on the iron"; on the magnet cart, pointing right, "pull on the magnet". At the top a `panel` titled "Suppose they were not equal": "Say the iron pulled harder than the magnet.", "Then the joined pair would roll off by itself,", "with nothing outside pushing it.", "That never happens. So the pulls are equal."

**Body:**

The magnet pulls the iron, and the iron pulls the magnet back. Now join the two trolleys with a stiff rod, so they must move together.

If one pull were bigger, the pair would set off all by itself, with nothing else touching it. No object has ever done that. So the two pulls <b>must be equal</b> and opposite, and they cancel inside the joined pair.

**Callout (insight):** Earth pulls you down, and you pull Earth up with the same size of force. Earth's huge mass means your pull hardly changes its motion at all.

**Changes:** `− the newton meters` · `+ magnet and iron trolleys, joined by a rod` · `+ what would go wrong`

**Metrics:** push = pull on the iron ← · back = pull on the magnet →

### Step 6 · One object at a time · explore

**Title:** Equal and opposite, so why don't they cancel?

**Scene:** The skaters at the moment of the push again, both arrows as in step 3. A `toggle` picks what to look at:

- **Both skaters:** both skaters and both arrows; `text` "Two forces, on two different objects".
- **Asha only:** Dad and his arrow fade (alpha 0.2); "One force on Asha. Nothing cancels it, so she speeds up to the left."
- **Dad only:** Asha and her arrow fade; "One force on Dad. Nothing cancels it, so he speeds up to the right."

At the top: `text` "Look at one object at a time" (muted).

**Body:**

The two forces are equal and opposite. So why don't they cancel out? Switch between the three views.

Forces cancel only when they act on the <b>same object</b>, like two people pushing one box from opposite sides. Asha's force is on Dad, and Dad's force is on Asha. Each skater has <b>only one</b> of the two forces, so each one moves.

**Callout (warn):** The two forces of a third-law pair act on different objects, so they never cancel each other. Only add up forces that act on the same object.

**Changes:** `− the trolleys` · `+ the skaters again` · `+ switch: look at one skater at a time`

**Metrics:** push = 80 N → · back = 80 N ← (live: Asha only "—" · 80 N ←; Dad only 80 N → · "—")

**Interaction:** `toggle`: "Both skaters" (starts here), "Asha only", "Dad only". The faded skater, the arrows, the caption and the metrics update.

### Step 7 · Push back, go forward · explore

**Title:** Walking, swimming and jumping

**Scene:** The skaters go. A `toggle` picks the case; each shows one person with two arrows, one on each object:

- **Walking:** ground (`segment`, y 360) and you at x 400. On the ground, under your foot: an arrow to the left, tone `teal`, "your foot on the ground". On you: an arrow to the right, accent, "the ground on you".
- **Swimming:** water (`rect`, tone `blue`, light fill, y 220–340) and you lying flat in it (`counter` style `person`, turned on its side). On the water, behind you: an arrow to the left, "your hands on the water". On you: an arrow to the right, "the water on you".
- **Jumping:** ground and you, about to jump. On the ground: an arrow down, "your feet on the ground". On you: an arrow up, "the ground on you".

At the top: `text` "Push back on the world, and the world pushes you forward".

**Body:**

To walk forwards, your foot pushes the ground <b>backwards</b>. The ground pushes your foot forwards, and that is the force that moves you. A swimmer pushes water back; a jumper pushes the ground down.

Earth is so massive that your push hardly moves it at all. But you feel its push back every step you take.

**Callout (tip):** The ground's forward push on your foot is grip, called friction. On ice there is almost no grip, so it is hard to walk: your foot slips back instead.

**Changes:** `− the skaters` · `+ three ways to move` · `+ a force pair in each`

**Metrics:** push = on the ground ← · back = on you → (live: swimming "on the water ←", "on you →"; jumping "on the ground ↓", "on you ↑")

**Interaction:** `toggle`: "Walking" (starts here), "Swimming", "Jumping". The scene, the two arrows, their labels and the metrics update.

### Step 8 · A rocket in space · predict

**Title:** How does a rocket speed up in empty space?

**Scene:** The walker goes. Empty space with a few faint stars (`counter`, style `dot`, alpha 0.4). A rocket (`polygon` body with nose and fins, pointing up) in the middle, with a flame and puffs of hot gas (`polygon` and faint `counter`s, tone `accent`) coming out of its bottom. `text` "Nothing out here to push against" (muted) at the top. After the reveal: two arrows, one on each object: on the gas, pointing down, tone `teal`, "rocket on the gas"; on the rocket, from its nose pointing up, accent, "gas on the rocket".

**Body:**

Out in space there is no air and no ground. Yet a rocket can fire its engine and speed up. What pushes it?

After the reveal:

The engine burns fuel and <b>pushes hot gas out of the bottom</b>, very fast. By Newton's third law, the gas pushes the rocket <b>the other way</b>, forwards. The rocket brings along the thing it pushes against: its own gas.

**Changes:** `− the walker` · `+ rocket in space` · `~ (after you answer) + the force pair`

**Metrics:** push = ? · back = ? (after the answer: on the gas ↓ · on the rocket ↑)

**Interaction:** `predict`: "A rocket speeds up in empty space because…" Choices: (a) "its flame pushes against the air behind it" (b) "it can't: a rocket in space only drifts" (c) "it pushes hot gas out backwards, and the gas pushes it forwards" ✔ (d) "the flame pushes on the empty space behind it". Hint for (a): "There is no air in space, yet rockets still speed up there. Look for something the rocket carries with it." Hint for (b): "Spacecraft fire their engines in space to speed up and to turn. Something pushes them." Hint for (d): "Empty space is nothing at all, so it can't push back. The only other object here is the gas."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The skaters at the moment of the push with both arrows, as in step 3, under a `panel` titled "Newton's third law": "A pushes B, so B pushes A", "Same size, opposite direction", "On two different objects: no cancelling".

**Body:**

- Forces always come in <b>pairs</b>: if A pushes or pulls B, then B pushes or pulls A.
- The two forces are <b>equal in size</b> and <b>opposite in direction</b>. This is <b>Newton's third law</b>.
- They act on <b>different objects</b>, so they never cancel each other.
- The lighter object speeds up more, because the same force moves less mass.
- You walk, swim, jump and fly rockets by pushing something backwards and being pushed forwards.

**Callout (next):** Next: Earth pulls everything down. How is that pull, your weight, different from your mass?

**Changes:** `− the rocket` · `+ the skaters and their pair` · `+ recap card`

**Metrics:** push = 80 N → · back = 80 N ←

## Recap

- Every force has a partner: A on B, and B on A.
- The partners are equal in size and opposite in direction (Newton's third law).
- They act on different objects, so they never cancel.
- Same force, less mass, more speeding up.
- To move forwards, push something backwards.

## Practice

1. You lean on a wall with a force of 30 N. How big is the wall's push on you, and which way does it point? — **Answer:** 30 N, away from the wall (towards you) — _Why:_ your push on the wall and the wall's push on you are a third-law pair: same size, opposite way.
2. Earth pulls a 200 g apple down with a force of 1.96 N. What is the other force of this pair? — **Answer:** the apple pulls Earth up with 1.96 N — _Why:_ Earth's pull on the apple is $0.2 \times 9.8 = 1.96$ N; the partner is the same size, the opposite way, on the other object (Earth).
3. Skaters of 50 kg and 25 kg push apart. The push between them is 100 N. What force acts on each, and what is each one's acceleration? — **Answer:** 100 N on each; 2 m/s² and 4 m/s² — _Why:_ the forces are a pair, so both are 100 N; $a = F \div m$ gives $100 \div 50 = 2$ m/s² and $100 \div 25 = 4$ m/s².
4. A book rests on a table. The table pushes the book up. What is the third-law partner of that push? — **Answer:** the book pushes the table down — _Why:_ the partner swaps the two objects: table on book becomes book on table. (Earth's pull on the book is a different force, between the book and Earth.)
5. A horse pulls a cart. The cart pulls back on the horse with the same size of force. So how can the cart ever move? — **Answer:** the two forces act on different objects, so they don't cancel — _Why:_ to see if the cart moves, look only at forces on the cart: the horse's pull forwards and friction backwards. If the pull is bigger, the cart speeds up.

## Visuals needed

- `body` (future kit `physics-2d`): skaters, trolleys, rocket. Until then: `counter` (style `person`, turned on its side for the swimmer) and `rect`/`polygon` shapes, with stable ids so the skaters slide between steps.
- `force` (future kit): arrows with their tails on the object they act on, 1.5 units per newton for the skaters. Until then: thick `segment` with `arrow: 'end'` + `text`.
- Newton meter (new): a `rect` case with a growing bar inside and its reading above. Until then: two `rect`s and a `text`.
- `trail`: faint copies (alpha 0.3) of the skaters at their starting places.
- `panel`: the pair in words; the "suppose they were not equal" argument; recap.

## Next up

`mass-and-weight`: Earth's pull on you is your weight; next you see why it is not the same thing as your mass.
