---
id: friction
module: 02-forces
title: 'Friction: the force that grips and slows'
summary: Push a heavy box and nothing happens. Find the hidden force that pushes back, why it gives up at a limit, and why you could not walk without it.
level: beginner
minutes: 9
requires: [balanced-forces, mass-and-weight]
curricula: [CBSE 8, CBSE 11, ICSE 9, TN 8, IGCSE]
---

# Friction: the force that grips and slows

## Why this matters

You lean on a heavy box of books and it does not budge. Push harder and, all at once, it jerks into a slide. A hidden force is fighting you, and the same force lets your shoes grip the floor and a car stop at a red light. This lesson shows how that force, friction, behaves.

## Goals

1. Explain why a box you push can stay still: friction matches your push (ticks at step 2)
2. Describe how friction grows with your push up to a grip limit, then drops when the box slides (ticks at step 4)
3. Say what sets the grip limit: how hard the surfaces press together and how rough they are (ticks at step 5)
4. Explain why we need friction to walk and to brake (ticks at step 7)

## Misconceptions this lesson fixes

- **Friction only acts once something is moving** → the box stays still because friction pushes back on it (step 2).
- **Friction has one fixed size for an object** → it grows to match your push, up to a limit (step 3).
- **If the box stays still, friction must be stronger than your push** → if friction were bigger, the box would move backwards; the forces are equal (step 2).
- **Friction always points backwards, against the way you move** → when you walk, friction on your shoe points forwards (step 6).
- **Friction is always a nuisance** → without it you could not walk, hold a pen or stop a car (steps 6–7).

## Metrics (HUD)

| key      | label      | meaning                                          |
| -------- | ---------- | ------------------------------------------------ |
| push     | Push       | the push on the box (or what your foot does)     |
| friction | Friction   | the friction force from the floor or road        |
| limit    | Grip limit | the biggest friction force the surfaces can give |
| motion   | Motion     | what the box (or you, or the car) does           |

Checked numbers: the box of books weighs 100 N (mass $100 \div 9.8 = 10.2$ kg). Grip limit $0.5 \times 100 = 50$ N; sliding friction $0.3 \times 100 = 30$ N. Two boxes (200 N): $0.5 \times 200 = 100$ N and $0.3 \times 200 = 60$ N. Slider: push $P \le 50$ N gives friction $= P$, still; $P > 50$ N gives friction 30 N and an unbalanced force $P - 30$ (at 60 N: 30 N, so the box speeds up at $30 \div 10.2 = 2.9$ m/s²). Car: 1000 kg at 20 m/s (72 km/h). Dry road, 7000 N: $a = 7000 \div 1000 = 7$ m/s², $s = 20^2 \div (2 \times 7) = 28.6$ m. Wet road, 3500 N: $a = 3.5$ m/s², $s = 400 \div 7 = 57.1$ m. Arrow scales: 3 units per newton (steps 1–3), 1.5 units per newton (steps 4, 5 and the recap), 0.02 units per newton for the car; road 11 units per metre.

## Storyboard

### Step 1 · Push, but no move · problem

**Title:** You push the box. Why doesn't it move?

**Scene:** A floor (`segment`, y 320) with short hatching lines under it (rough). A box of books (`polygon`, x 300–420, y 220–320) labelled "books, 100 N". Your arm (thick `segment`) and hand (`polygon`) press on its left side. A push arrow (accent, width 4) from the box's centre to the right, 60 units long (3 units per newton), labelled "push 20 N". Under the floor, a `text` "friction = ?" (tone `unknown`). At the top: `text` "It doesn't move. Where did your push go?" (tone `unknown`).

**Body:**

A box of books weighs 100 N. You push it to the right with 20 N. It <b>does not move</b>.

In the last lessons, a force on something still made it start moving, unless another force cancelled it. So what is cancelling your push here?

**Changes:** `+ box of books on a rough floor` · `+ your 20 N push` · `+ the question`

**Metrics:** push = 20 N · friction = ? · limit = ? · motion = still

### Step 2 · How big is friction? · predict

**Title:** How big is the force that holds the box?

**Scene:** As step 1, without the question at the top. After the answer: a friction arrow (tone `error`, width 4) along the bottom of the box, from its middle to the left, 60 units long, labelled "friction 20 N" under the floor.

**Body:**

Where the box touches the floor, the floor grips it. This grip is a force called <b>friction</b>: it acts along the surfaces where they touch, against sliding. You push with 20 N and the box stays still. How big is the friction?

After the reveal:

The box stays still, so the forces on it must be <b>balanced</b>: the force to the right equals the force to the left. Your push is 20 N to the right, so friction is <b>20 N to the left</b>.

The floor does not decide in advance how hard to grip. It pushes back exactly as hard as it needs to so the box does not slide.

**Callout (warn):** Friction is not bigger than your push. If it were, the forces would be unbalanced and the box would start moving backwards, towards you.

**Changes:** `− the question` · `~ (after you answer) + a 20 N friction arrow`

**Metrics:** push = 20 N · friction = ? · limit = ? · motion = still (after the answer: friction = 20 N)

**Interaction:** `predict`: "You push with 20 N and the box stays still. The friction on it is…" Choices: (a) "zero: friction only acts when something moves" (b) "more than 20 N, so it beats your push" (c) "exactly 20 N, to the left" ✔ (d) "always the same, whatever you push". Hint for (a): "With no friction, your 20 N would be the only sideways force, and the box would start moving." Hint for (b): "If friction were bigger, it would win and push the box back towards you." Hint for (d): "Push with 10 N or 30 N and the box still stays put. For balance, friction must change to match."

### Step 3 · Push harder · explore

**Title:** Friction grows, up to a limit

**Scene:** As step 2, with a slider for your push from 0 to 70 N. While the push is 50 N or less, the friction arrow is the same length as the push arrow, pointing left, and the box stays put. Above 50 N, the box slides: the friction arrow shrinks to 30 N (90 units), and a `text` above the box reads "sliding, speeding up →". At 0 N: no arrows and the `text` "no push, no friction" above the box.

**Body:**

Drag the slider. As you push harder, friction grows to match you, newton for newton, and the box stays still.

But the floor can only grip so hard. For this box the <b>grip limit</b> is 50 N. Push past it and the box breaks free and slides. Then friction <b>drops to 30 N</b>, so the forces are unbalanced and the box speeds up.

**Callout (tip):** That drop is why a stuck box suddenly jerks forward when it starts to slide. Keeping it sliding takes less push than getting it going.

**Changes:** `+ slider for your push` · `~ friction follows the push, then drops when the box slides`

**Metrics:** push = 20 N · friction = 20 N · limit = ? · motion = still (live: e.g. 50 → 50 N, 50 N, ?, still; 60 → 60 N, 30 N, 50 N, sliding)

**Interaction:** `slider`: "Your push (N)", 0 to 70 in steps of 5, starts at 20. The arrows, the box's motion label and the metrics update live. (Each push is a fresh start from rest.)

### Step 4 · The friction graph · insight

**Title:** Two kinds of friction on one graph

**Scene:** The box scene shrinks to the left half (box x 150–250, floor x 40–400, arrows 1.5 units per newton), showing a push of 50 N and friction of 50 N. On the right, `axes` (x 470–740, y 70–300): "your push (N)" from 0 to 70 and "friction (N)" from 0 to 60. A `plot` (accent) rises from (0, 0) to (50, 50), labelled "still"; a dashed drop to (50, 30); a `plot` (tone `error`) flat at 30 N from 50 to 70, labelled "sliding". A `point` at (50, 50) labelled "grip limit".

**Body:**

Here is the whole story on one graph. While the box is still, friction equals your push: a straight line up. This is <b>static friction</b> ("static" means not moving).

At the grip limit, 50 N, the box starts to slide. From then on, friction stays at 30 N however hard you push. This is <b>sliding friction</b>, and it is smaller than the grip limit.

**Changes:** `~ box scene moves left` · `+ graph of friction against your push`

**Metrics:** push = 50 N · friction = 50 N · limit = 50 N · motion = just still

### Step 5 · What sets the limit · derive

**Title:** Heavier and rougher means more grip

**Scene:** As step 4, but the graph goes. On the right: a `panel` "Grip numbers for this floor" and, below it, a close-up of the two surfaces: two jagged lines (open `polygon`s) whose bumps fit into each other, captioned "close up: tiny bumps catch". A `toggle` stacks a second box on top (`polygon` x 150–250, y 120–220). The push and friction arrows show the grip limit each time.

- **One box (100 N):** panel lines "floor pushes up: 100 N", "grip limit $= 0.5 \times 100\ \text{N} = 50\ \text{N}$", "sliding $= 0.3 \times 100\ \text{N} = 30\ \text{N}$".
- **Two boxes (200 N):** "floor pushes up: 200 N", "grip limit $= 0.5 \times 200\ \text{N} = 100\ \text{N}$", "sliding $= 0.3 \times 200\ \text{N} = 60\ \text{N}$".

**Body:**

Up close, every surface is bumpy, even ones that feel smooth. The bumps on the box catch on the bumps of the floor, and that catching is friction.

Stack a second box on top. The boxes press down twice as hard, so the floor pushes up twice as hard, and the bumps dig in further. The grip limit doubles, from 50 N to <b>100 N</b>. The <b>grip limit is a fixed fraction of how hard the surfaces press together</b>: here 0.5 of it, and 0.3 once sliding. Newtons times a plain number gives newtons.

**Callout (concept):** Physicists call these fractions the coefficients of friction, written $\mu$ ("mew"). Rubber on dry concrete is near 1; ice on ice is about 0.03. They have no unit.

**Changes:** `− graph` · `+ grip panel and a close-up of the bumps` · `+ toggle for a second box`

**Metrics:** push = 50 N · friction = 50 N · limit = 50 N · motion = just still (live, two boxes: 100 N · 100 N · 100 N · just still)

**Interaction:** `toggle`: "One box (100 N)" (starts here), "Two boxes (200 N)". The second box, the arrows, the panel and the metrics update.

### Step 6 · How you walk · insight

**Title:** Friction pushes you forwards

**Scene:** The box scene goes. A close-up of your back foot pushing off: a leg (`polygon`) and shoe (`polygon`) on a floor (`segment`, y 320). A dashed muted arrow under the floor pointing left, "your foot pushes back on the floor". On the shoe, a friction arrow (tone `error`) pointing right, "friction pushes you forward". `text` "you walk →" at the top. A `toggle` changes the floor:

- **Dry floor:** as above; the friction arrow is 140 units long.
- **Icy floor:** the floor becomes a pale ice slab (`polygon`, tone `blue`); a faint ghost shoe (alpha 0.3) further right shows where the foot started before it slid back; the friction arrow is only 15 units long, "tiny grip"; the top `text` reads "your foot slips ←".

**Body:**

To walk, your foot pushes <b>backwards</b> on the floor. Friction stops your shoe sliding back, so the floor pushes your shoe <b>forwards</b>. That forward friction is what moves you.

Switch to ice. Ice grips very little, so your foot slides back and you go nowhere. That is why you take tiny steps on ice.

**Callout (warn):** Friction does not always point backwards. It acts against <b>sliding</b> between two surfaces. When you walk, your shoe would slide back, so friction on it points forwards, the way you go.

**Changes:** `− box scene` · `+ your foot pushing off` · `+ toggle: dry floor or ice`

**Metrics:** push = back ← · friction = forward → · limit = big · motion = walking (live, ice: back ← · tiny · tiny · slipping)

**Interaction:** `toggle`: "Dry floor" (starts here), "Icy floor". The floor, the arrows, the ghost shoe and the metrics update.

### Step 7 · Stopping a car · explore

**Title:** Why cars need more room in the rain

**Scene:** The foot goes. A road (`segment`, y 331) with "brakes on" at the left. A faint ghost car (alpha 0.3) where braking starts (front at x 130) and the car (`polygon` with two wheel `counter`s) where it stops. A friction arrow (tone `error`) on the car pointing left, labelled with its size. A distance arrow (`segment`, both ends) under the road from x 130 to the car's front, with the stopping distance under it. Top right: a `panel` "Car: 1000 kg at 20 m/s". A `toggle`:

- **Dry road:** friction 7000 N (140 units); car front at x 444 (28.6 m at 11 units per metre); panel "$a = \dfrac{7000\ \text{N}}{1000\ \text{kg}} = 7\ \text{m/s}^2$", "$s = \dfrac{u^2}{2a} = \dfrac{20^2}{2 \times 7} = 28.6\ \text{m}$".
- **Wet road:** friction 3500 N (70 units); car front at x 758 (57.1 m); panel "$a = \dfrac{3500\ \text{N}}{1000\ \text{kg}} = 3.5\ \text{m/s}^2$", "$s = \dfrac{20^2}{2 \times 3.5} = 57.1\ \text{m}$".

**Body:**

A 1000 kg car is going at 20 m/s (72 km/h) when the driver brakes hard. The only force slowing it is <b>friction from the road on the tyres</b>, pointing backwards.

On a dry road the tyres can get 7000 N of friction, so the car slows by $7000 \div 1000 = 7$ m/s². Using $v^2 = u^2 + 2as$ with $v = 0$, it stops in 28.6 m. Switch to a wet road: water halves the grip, so the car needs <b>twice the distance</b>.

**Callout (tip):** That is why drivers leave a bigger gap in the rain, and why worn, smooth tyres are dangerous: less grip, longer stops.

**Changes:** `− the foot` · `+ a braking car` · `+ toggle: dry or wet road`

**Metrics:** push = — · friction = 7000 N · limit = 7000 N · motion = stops in 28.6 m (live, wet: — · 3500 N · 3500 N · stops in 57.1 m)

**Interaction:** `toggle`: "Dry road" (starts here), "Wet road". The car's stopping place, the arrow, the distance and the panel update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The box of books on the left again (as step 4) with your 20 N push and 20 N friction, beside a `panel` of rules.

**Body:**

- <b>Friction</b> is a force along two touching surfaces that acts against sliding.
- While nothing slides, friction grows to match the push, so the forces balance.
- It can only grow up to a <b>grip limit</b>. Past it, things slide, and sliding friction is smaller.
- The grip limit grows when the surfaces press harder together or are rougher.
- Friction lets you walk and lets cars brake. Less grip (ice, rain) means slipping and longer stops.

**Callout (next):** Next: you have met pushes, pulls, weight and friction. Free-body diagrams put every force on one object into a single picture.

**Changes:** `− the car` · `+ box with balanced push and friction` · `+ recap card`

**Metrics:** push = 20 N · friction = 20 N · limit = 50 N · motion = still

## Recap

- Friction acts along touching surfaces, against sliding.
- Static friction matches the push, up to the grip limit.
- Sliding friction is smaller than the grip limit.
- Grip limit = (a fraction $\mu$) × (how hard the surfaces press together).
- Walking and braking both need friction.

## Practice

1. You push a sofa with 60 N and it stays still. How big is the friction on it, and which way does it point? — **Answer:** 60 N, opposite to your push — _Why:_ the sofa stays still, so the forces balance: friction equals your push.
2. A crate has a grip limit of 80 N. You push with 50 N. Does it slide, and what is the friction? — **Answer:** no; friction is 50 N — _Why:_ 50 N is below the 80 N limit, so friction only needs to match your 50 N.
3. A box weighs 300 N on a floor where the grip fraction is 0.4. What is its grip limit? — **Answer:** 120 N — _Why:_ on a flat floor the floor pushes up with 300 N, and $0.4 \times 300 = 120$ N.
4. Why do football boots have studs, and why is it hard to walk on a polished, wet floor? — **Answer:** studs dig in to raise the grip; water makes the floor slippery — _Why:_ walking needs friction to push you forward; more grip lets you push harder without slipping, and less grip makes your foot slide back.
5. A 1200 kg car brakes from 15 m/s with 6000 N of friction from the road. How far does it go before stopping? — **Answer:** 22.5 m — _Why:_ $a = 6000 \div 1200 = 5$ m/s², and $s = u^2 \div 2a = 15^2 \div (2 \times 5) = 225 \div 10 = 22.5$ m.

## Visuals needed

- `body` (future kit `physics-2d`): box of books, stacked boxes, a car with wheels, a leg and shoe. Until then: `polygon`, `counter` (wheels) and thick `segment`s (arm).
- `force` (future kit): push and friction arrows with their tail on the object, length to scale. Until then: `segment` with `arrow: 'end'` + `text`.
- `surface` (future kit): rough floor with hatching, an icy floor, a road. Until then: `segment`s and a pale `polygon`.
- `axes` + `plot` + `point`: friction against push, with the static line, the drop and the sliding line.
- `panel`: grip numbers, car braking working, recap.

## Next up

`free-body-diagrams`: you now know weight, pushes and friction; next you draw every force on one object at once and use them to predict its motion.
