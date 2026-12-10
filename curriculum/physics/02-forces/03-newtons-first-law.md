---
id: newtons-first-law
module: 02-forces
title: 'Inertia: things keep doing what they do'
summary: Does a moving thing need a push to keep it going? Almost everyone thinks so, and almost everyone is wrong. Slide a puck, flick a coin and see why.
level: beginner
minutes: 9
requires: [balanced-forces, velocity]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE, CBSE 11]
---

# Inertia: things keep doing what they do

## Why this matters

Push a trolley and let go: it slows down and stops. So it seems that moving things need a push to keep moving. For about 2000 years most people, including great thinkers, believed exactly that. It is wrong, and seeing why is the first big step in physics. It also explains why buses throw you forward and why cars have seatbelts.

## Goals

1. Explain why a sliding object stops: a force (friction) slows it (ticks at step 2)
2. State Newton's first law: with no unbalanced force, an object keeps its velocity (ticks at step 4)
3. Explain how a moving object can have balanced forces on it (ticks at step 5)
4. Use inertia to explain the coin-and-card trick and why seatbelts matter (ticks at step 7)

## Misconceptions this lesson fixes

- **A moving object needs a force to keep it moving** → with less and less friction the puck slides further and further; with none, it would never stop (steps 3–4), and a car at a steady speed has balanced forces (step 5).
- **Moving things run out of force and stop on their own** → the puck stops because friction pushes it backwards; on ice it goes 4 times as far as on a wooden floor (steps 2–3).
- **Balanced forces mean the object is still** → a car at a steady 20 m/s has 500 N forward and 500 N back (step 5).
- **When a bus brakes, a force throws you forward** → nothing pushes you forward; your body keeps going while the bus slows (step 7).

## Metrics (HUD)

| key    | label          | meaning                                                         |
| ------ | -------------- | --------------------------------------------------------------- |
| fwd    | Forward force  | the forces pushing the object forward, added up                 |
| back   | Backward force | the forces pushing the object backwards, added up               |
| net    | Resultant      | all the forces added up, with their directions                  |
| motion | Motion         | what the object's velocity does: steady, speeding up or slowing |

Checked numbers: the puck leaves your hand at 4 m/s every time. Its mass, 0.5 kg, is used only to make the picture; the learner never needs it. With friction $f$ newtons it slows by $f \div 0.5 = 2f$ m/s every second, so it stops after $4 \div 2f = 2/f$ s and slides $4^2 \div (2 \times 2f) = 4/f$ m: $f = 2$ N → 2 m in 1 s; 1 N → 4 m in 2 s; 0.5 N → 8 m in 4 s; 0.25 N → 16 m in 8 s; 0 N → never stops (4 m each second). Positions each second (m): 1 N: 0, 3, 4; 0.5 N: 0, 3.5, 6, 7.5, 8; 0.25 N: 0, 3.75, 7, 9.75, 12, 13.75, 15, 15.75, 16. Friction × distance = 4 in every case, so half the grip means twice as far. Car: 72 km/h $= 72 \div 3.6 = 20$ m/s, 500 N each way. Bus: 36 km/h = 10 m/s. Practice 4: $12 \times 3600 = 43\,200$ km. Track scale: 40 scene units per metre (0 m at x 80, 16 m at x 720); friction arrows 80 units per newton, drawn from the puck's back edge; car arrows 0.25 units per newton (500 N = 125 units).

## Storyboard

### Step 1 · A puck that stops · problem

**Title:** Why does a sliding puck stop?

**Scene:** A wooden floor (`segment`, y 300, x 40–760) with a metre scale under it (`numberLine`, 0 m at x 80 to 16 m at x 720, labels every 4 m). You (`counter`, style `person`) at the left end. Small dots on the floor where the puck was each second: 0 m and 3 m. The puck (`counter`) has stopped at 4 m. Under the scale: "wooden floor: stops after 4 m, in 2 s" and a muted "dots: where it was each second". At the top: `text` "Why does it stop?" (tone `unknown`).

**Body:**

You slide a puck across a wooden floor. It leaves your hand at 4 m/s. It slows down, and stops after 4 m.

Nobody touches it after it leaves your hand. So <b>why does it stop</b>? And could anything make it keep going for ever?

**Changes:** `+ floor and metre scale` · `+ a puck that slides 4 m and stops`

**Metrics:** fwd = ? · back = ? · net = ? · motion = slowing down

### Step 2 · What slows it · predict

**Title:** What makes the puck slow down?

**Scene:** As step 1, with the question "What slows it down?". After the answer: the question goes and a card appears top left, "While it slides:", with the puck and one arrow on it pointing backwards from its back edge, 80 units long, labelled "friction 1 N".

**Body:**

The puck slows from 4 m/s to a stop in 2 s. What causes that?

After the reveal:

The floor rubs against the puck and pushes it <b>backwards</b>. This rubbing force is called <b>friction</b>. Here it is about 1 N. It is the only force along the floor, so it is unbalanced, and it slows the puck down.

**Callout (concept):** Friction is the grip between two surfaces that pushes against sliding. Rough surfaces grip more; smooth ones grip less. It gets its own lesson later.

**Changes:** `~ the question` · `~ (after you answer) + friction arrow on the sliding puck`

**Metrics:** fwd = ? · back = ? · net = ? · motion = slowing down (after the answer: fwd = 0 N · back = 1 N ← · net = 1 N ← · motion = slowing down)

**Interaction:** `predict`: "The puck slows down and stops because…" Choices: (a) "the force from your hand runs out" (b) "moving things stop on their own" (c) "the floor rubs on it and pushes it backwards" ✔ (d) "gravity pulls it to a stop". Hint for (a): "Your hand's push ended the moment the puck left it. A moving object doesn't carry a store of force that runs out." Hint for (b): "Then it would stop as fast on ice as on carpet. On ice it slides much further." Hint for (d): "Earth's pull points straight down. On its own it can't push the puck backwards along the floor."

### Step 3 · Less and less grip · explore

**Title:** What if the floor were smoother?

**Scene:** The question goes; the card stays. A slider sets the floor's friction: 2 N (carpet), 1 N (wooden floor), 0.5 N (smooth tiles), 0.25 N (ice), 0 N (no friction at all). The friction arrow on the card is 80 units per newton; at 0 N the arrow goes and the card says "no force at all". The dots and the stopped puck move to match (see Checked numbers). At 0 N: dots at 0, 4, 8 and 12 m, the puck at 16 m, and a dashed arrow past it, "keeps going". The line under the scale reads, for example, "ice: stops after 16 m, in 8 s", or at 0 N "no friction: it never stops, 4 m every second".

**Body:**

Slide the friction down, from carpet to ice. Each time, the puck leaves your hand at the same 4 m/s.

Less grip, further slide: <b>half the friction, twice as far</b>. On ice it goes 16 m. Now imagine no friction at all. Nothing would slow the puck. It would never stop, sliding on at 4 m/s: the same 4 m every second.

**Changes:** `− the question` · `+ a slider for the floor's friction` · `~ the dots and the puck follow it`

**Metrics:** fwd = 0 N · back = 1 N ← · net = 1 N ← · motion = slowing down (live: 0.25 → back = 0.25 N ←; 0 → back = 0 N, net = 0 N, motion = steady 4 m/s)

**Interaction:** `slider`: "Floor's friction (N)", 0 to 2, only the values 0, 0.25, 0.5, 1, 2, starts at 1. The card, the dots, the puck, the line of text and the metrics update live.

### Step 4 · Newton's first law · derive

**Title:** With no force, motion never changes

**Scene:** As step 3 at 0 N (evenly spaced dots, the puck at 16 m, "keeps going"). Top right, a `panel` titled "Newton's first law": "If the forces on it are balanced,", "a still object stays still,", "a moving object keeps moving", "at the same speed,", "in a straight line."

**Body:**

The puck shows the pattern. Friction is what stops it. Take friction away and nothing changes its motion: same speed, same direction, for ever. Its velocity stays the same.

That is <b>Newton's first law</b>: an object stays still, or keeps moving at a steady speed in a straight line, unless an <b>unbalanced force</b> acts on it. Things keep doing what they are doing. This is called <b>inertia</b>.

**Callout (insight):** Space is almost empty, so there is almost nothing to slow a spacecraft down. The Voyager 1 probe has coasted for over 40 years at about 17 km/s, with no engine pushing it.

**Changes:** `~ friction set to 0 N` · `+ Newton's first law`

**Metrics:** fwd = 0 N · back = 0 N · net = 0 N · motion = steady 4 m/s

### Step 5 · A car at steady speed · insight

**Title:** Moving, with balanced forces

**Scene:** The floor goes. A road (`segment`, y 330). A car (`polygon` body 160 × 40 with a cabin and two `circle` wheels) centred at x 400. Two arrows from the car's centre (400, 290), 125 units each: forward "driving force 500 N" (accent) and backward "air and road 500 N" (blue), labels above. Above the car: "steady 72 km/h = 20 m/s". Under the road: "resultant: $(+500) + (-500) = 0$ N" (tone `result`).

**Body:**

A car drives along a straight road at a steady 72 km/h, which is 20 m/s. The engine and wheels drive it forward with 500 N. The air and the road push back on it with 500 N.

Resultant: $(+500\ \text{N}) + (-500\ \text{N}) = 0$ N. The forces are <b>balanced</b>, and yet the car is moving. Balanced forces don't stop a moving car. They keep its velocity the same.

**Callout (warn):** A moving object does not need a force to keep it moving. It needs an unbalanced force only to speed up, slow down or turn. The car's engine is not keeping it going; it is cancelling the forces that would slow it down.

**Changes:** `− floor and puck` · `+ car with two balanced forces`

**Metrics:** fwd = 500 N → · back = 500 N ← · net = 0 N · motion = steady 20 m/s

### Step 6 · The coin and the card · insight

**Title:** A coin that stays put

**Scene:** The car goes. A glass (open `polygon`: rim x 340–460 at y 230, base at y 380) with a playing card (`polygon`, 160 × 8) across its top and a coin (`counter`, style `coin`) on the card above the middle of the glass. A `toggle` picks:

- **Before:** as described, with an arrow at the card's left edge, "flick or pull the card".
- **Pull slowly:** the card has moved 80 units right and the coin has moved with it. Text: "slow pull: the card's grip drags the coin along".
- **Flick fast:** the card is far to the right, tilted and faint; a ghost coin (alpha 0.3) where the coin was, a dashed line down, and the coin lying at the bottom of the glass. Text: "fast flick: the coin stays, then drops in".

**Body:**

Put a card on a glass and a coin on the card. Switch between pulling the card slowly and flicking it away fast.

Pull slowly, and the card's grip has time to drag the coin along. Flick fast, and the grip acts for only a moment: too short to get the coin moving. <b>The coin's inertia keeps it where it was.</b> With the card gone, Earth's pull drops it into the glass.

**Changes:** `− car` · `+ glass, card and coin` · `+ switch: slow pull or fast flick`

**Metrics:** fwd = 0 N · back = 0 N · net = 0 N · motion = still (live: slow → fwd = card's grip, net = forward, motion = moves with card; fast → fwd = for an instant, net = about 0 N, motion = stays, then drops)

**Interaction:** `toggle`: "Before" (starts here), "Pull slowly", "Flick fast". The card, the coin, the text and the metrics update.

### Step 7 · The bus brakes · predict

**Title:** Why do passengers lurch forward?

**Scene:** The glass goes. A road (y 370) and a bus (`polygon` body x 260–520, y 250–340, low fill, with windows and two `circle` wheels), moving right: "10 m/s →" above it. A standing passenger (`counter`, style `person`) inside. `text` "The bus brakes hard. Why do the passengers lurch forward?" at the top (tone `unknown`). After the answer: the question goes; a backward arrow on the bus, "braking force"; the passenger leans forward (turned 20° about the feet), with a dashed arrow from the head, and above the bus "your body keeps going at 10 m/s".

**Body:**

You are standing in a bus moving at 36 km/h, which is 10 m/s. The driver brakes hard, and you lurch forward. What makes you lurch?

After the reveal:

<b>Nothing pushes you forward.</b> The brakes slow the bus. The floor's grip slows your feet with it. But the rest of your body keeps going at 10 m/s, because of its inertia, so you tip forward until a hand or a pole stops you.

**Callout (insight):** That's why cars have seatbelts. In a crash the car stops in a moment, but you keep going. The seatbelt is the unbalanced force that slows you down with the car, instead of the windscreen doing it.

**Changes:** `− glass and coin` · `+ bus braking with a passenger` · `~ (after you answer) the passenger leans forward`

**Metrics:** fwd = ? · back = ? · net = ? · motion = ? (after the answer: fwd = 0 N · back = grip on feet · net = feet only ← · motion = body keeps going)

**Interaction:** `predict`: "When the bus brakes, the passengers lurch forward because…" Choices: (a) "a force throws them forward" (b) "their bodies keep moving forward while the bus slows" ✔ (c) "the brakes push them forward" (d) "the air in the bus pushes them forward". Hint for (a): "Look for what could push them forward. Nothing touches them except the floor, and its grip on their feet points backwards." Hint for (c): "The brakes push on the wheels and slow the bus. They don't touch you." Hint for (d): "The air moves along with the bus. It doesn't shove you."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The car again, with its two balanced 500 N arrows and the resultant line; "steady 72 km/h = 20 m/s" gives way to a `panel` above the car titled "Rules": "No unbalanced force:", "velocity stays the same", "Friction slows things", "Inertia: keep doing it".

**Body:**

- A moving object stops because a force, usually friction, slows it. It doesn't run out of force.
- <b>Newton's first law</b>: with no unbalanced force, a still object stays still, and a moving object keeps the same speed in a straight line.
- <b>Inertia</b> is this habit of keeping still or keeping moving.
- Balanced forces can act on a moving object: then its velocity stays the same.
- You need an unbalanced force only to speed up, slow down or turn.
- Inertia explains the coin-and-card trick, the lurch in a braking bus, and seatbelts.

**Callout (next):** Next: push harder, and an object speeds up faster. By how much? That is $F = ma$.

**Changes:** `− bus` · `+ car with balanced forces` · `+ recap card`

**Metrics:** fwd = 500 N → · back = 500 N ← · net = 0 N · motion = steady 20 m/s

## Recap

- No unbalanced force → no change in velocity: still stays still, moving keeps moving straight at the same speed.
- Things slow down because a force (friction, air) acts on them, not because their force runs out.
- Inertia = the tendency to keep doing what you are doing.
- Steady motion can have balanced forces; only speeding up, slowing down or turning needs an unbalanced force.

## Practice

1. A hockey puck slides on ice and slowly comes to a stop. Which force stops it, and which way does it point? — **Answer:** friction from the ice (with a little air), pointing backwards — _Why:_ only an unbalanced force can slow the puck, and friction pushes against its sliding.
2. A car drives on a straight road at a steady 60 km/h. Its driving force is 400 N. How big are the backward forces on it, all together? — **Answer:** 400 N — _Why:_ its velocity isn't changing, so the forces are balanced: $(+400) + (-400) = 0$ N.
3. A bus starts off suddenly. Standing passengers lurch which way, and why? — **Answer:** backwards — _Why:_ the floor drags their feet forward, but their bodies tend to stay where they were (inertia), so they tip back.
4. A space probe far from any planet moves at 12 km/s with its engines off. How fast is it moving one hour later, and how far has it gone? — **Answer:** still 12 km/s, in the same direction; 43 200 km — _Why:_ no unbalanced force acts, so its velocity doesn't change; $12\ \text{km/s} \times 3600\ \text{s} = 43\,200$ km.
5. The puck in this lesson slides 4 m when the friction is 1 N. With the same start, how far would it slide if the friction were 0.1 N? — **Answer:** 40 m — _Why:_ half the friction, twice as far, so friction × distance stays the same: $1 \times 4 = 4$, and $4 \div 0.1 = 40$ m.

## Visuals needed

- `body` (future kit `physics-2d`): puck, car, bus, glass, card, coin, passenger. Until then: `counter` (styles `dot`, `coin`, `person`), `circle` wheels and `polygon` shapes.
- `force` (future kit): friction, driving and braking forces as arrows with tails on the object. Until then: `segment` with `arrow: 'end'` + `text`.
- `trail` (future kit): where the puck was each second. Until then: small `counter` dots.
- `surface` (future kit): wooden floor, road. Until then: `segment`.
- `numberLine`: metre scale from 0 m to 16 m.
- `panel`: Newton's first law; recap.

## Next up

`newtons-second-law`: an unbalanced force changes an object's velocity; next you find out how much, with $F = ma$.
