---
id: potential-energy
module: 03-energy
title: 'Gravitational potential energy: lifting up'
summary: Carry a box up the stairs, or push it up a long ramp. Which puts more energy into it? Find the formula, and the surprise that the path doesn't matter.
level: beginner
minutes: 9
requires: [work, mass-and-weight]
curricula: [CBSE 9, ICSE 10, TN 9, IGCSE]
---

# Gravitational potential energy: lifting up

## Why this matters

Every time you climb stairs, lift a bag onto a shelf or ride a lift, energy goes into a store. That energy can come back: a dropped book speeds up, and water falling from a dam turns a generator. Here you find out exactly how much energy lifting stores, and why a long, gentle ramp stores no more than a steep staircase.

## Goals

1. Explain why lifting something puts energy into its gravitational store (ticks at step 3)
2. Work out gravitational potential energy with $E_p = mgh$ (ticks at step 4)
3. Show that only the height gained matters, not the path taken (ticks at step 6)
4. Use $E_p = mgh$ for a real climb (ticks at step 7)

## Misconceptions this lesson fixes

- **A longer path stores more energy** → the 5 m ramp needs a smaller push for a longer distance; the work is 294 J, the same as lifting straight up 3 m (steps 5–6).
- **Climbing stairs stores more energy than taking a ramp, because it is harder work** → on the stairs only the 6 rises of 0.5 m lift the box; $6 \times 49$ J = 294 J again (step 6).
- **The $h$ in $mgh$ is the distance travelled** → it is the height gained, measured straight up (step 6).
- **Height has no fixed meaning** → you choose a zero level (the ground floor, the floor of the room) and measure height from it; the energy gained between two levels is the same whatever zero you choose (step 7).

## Metrics (HUD)

| key | label  | meaning                                            |
| --- | ------ | -------------------------------------------------- |
| m   | Mass   | the mass being lifted, in kg                       |
| W   | Weight | the pull of gravity on it, $mg$, in newtons        |
| h   | Height | the height gained, measured straight up, in m      |
| Ep  | Energy | energy put into its gravitational store, in joules |

Checked numbers (python3), $g = 9.8$ m/s². Box 10 kg: weight $10 \times 9.8 = 98$ N. Lifting it 1 m: $98 \times 1 = 98$ J; 1.5 m: 147 J; 3 m: 294 J. Ramp 5 m long and 3 m high (a 3–4–5 triangle, 4 m across): the push along a smooth ramp is $98 \times 3 \div 5 = 58.8$ N, and $58.8 \times 5 = 294$ J. Stairs: 6 steps, each 0.5 m high: $98 \times 0.5 = 49$ J per step, $6 \times 49 = 294$ J. Girl 50 kg, 9 m (three floors of 3 m): weight 490 N, $50 \times 9.8 \times 9 = 4410$ J; wrong answers 450 ($50 \times 9$), 490 ($50 \times 9.8$), 1470 (one floor: $50 \times 9.8 \times 3$). 1st to 3rd floor: $50 \times 9.8 \times 6 = 2940$ J. Force arrows: 0.6 units per newton (98 N = 59 units). Scene scale: 70 units per metre (3 m = 210 units, ground y 390, landing top y 180); gravitational bar 280 units = 294 J.

## Storyboard

### Step 1 · Up to the landing · problem

**Title:** How much energy does lifting store?

**Scene:** On the left, a ground line (`segment`, tone `teal`, y 390) and a landing (`rect`, x 340–440, top at y 180, tone `muted`). A dimension line (`segment` with arrows at both ends) at x 455 from y 390 to y 180, labelled "3 m". A box (`rect` 40 × 40, tone `given`) on the ground at x 280–320, labelled "10 kg". Over the landing: `text` "? J" (tone `unknown`). On the right: `text` "How much energy" / "goes into the box?".

**Body:**

You need to get a 10 kg box of books up to a landing 3 m above the ground. You could carry it up the stairs, push it up a long ramp, or haul it straight up on a rope.

Lifting the box puts energy into it. How much? And does the way you take it up change the answer?

**Changes:** `+ landing 3 m up` · `+ 10 kg box on the ground` · `+ the question`

**Metrics:** m = 10 kg · W = ? · h = ? · Ep = ?

### Step 2 · Lift it steadily · explore

**Title:** To lift it, push up with its weight

**Scene:** As step 1; "? J" goes. The box is now 1 m up (bottom at y 320), beside the landing. Two force arrows (thick `segment` with arrowhead, tail on the box): up from its top centre, "lift 98 N" (tone `accent`, 59 units long); down from its bottom centre, "weight 98 N" (tone `result`, 59 units long). The question on the right becomes `text` "Steady lift:" / "lift = weight = 98 N" (tone `accent`).

**Body:**

Gravity pulls the box down with its <b>weight</b>: $W = mg = 10\ \text{kg} \times 9.8\ \text{m/s}^2 = 98\ \text{N}$. To lift it at a steady speed, you pull up with a force equal to its weight, 98 N.

The two forces balance, so the box rises steadily, with no speeding up. Getting it started takes a tiny bit more for a moment, and stopping a tiny bit less; that evens out.

**Callout (concept):** A force that moves something along its direction does <b>work</b>: work = force × distance. The work done is the energy moved, in joules.

**Changes:** `− "? J"` · `~ box raised 1 m` · `+ lift and weight arrows` · `~ question → "lift = weight = 98 N"`

**Metrics:** m = 10 kg · W = 98 N · h = 1 m · Ep = ?

### Step 3 · Higher and higher · explore

**Title:** Every metre up adds 98 J

**Scene:** The lift arrow stays on the box; the weight arrow and its label go. Beside the box, `text` "h = 1 m" (tone `accent`). On the right, `text` "Work done = force × distance" and below it a live line "98 N × 1 m = 98 J" (tone `accent`); under that a horizontal bar "Gravitational store" (outline `rect` 280 wide, x 490–770, filled part tone `blue`; 280 units = 294 J) with its value at the right end. The slider moves the box up and down beside the landing.

**Body:**

Drag the slider to lift the box. Your 98 N pull moves it up $h$ metres, so the work you do is $98\ \text{N} \times h$.

That work doesn't vanish. It goes into the box's <b>gravitational store</b>, and the bar fills: 98 J for each metre. At the landing, 3 m up, the store holds 294 J. Let go, and that energy comes back as the box falls.

**Callout (insight):** The energy in the gravitational store is called <b>gravitational potential energy</b> ("potential" because it can turn back into movement later). Its symbol is $E_p$.

**Changes:** `− weight arrow` · `+ height slider` · `+ work line and gravitational bar`

**Metrics:** m = 10 kg · W = 98 N · h = 1 m · Ep = 98 J (live: 0 m → 0 J; 1.5 m → 147 J; 3 m → 294 J)

**Interaction:** `slider`: "Height lifted (m)", 0 to 3 in steps of 0.1, starts at 1. The box, its height label, the work line, the bar and the metrics update live.

### Step 4 · The formula · derive

**Title:** Weight × height: $E_p = mgh$

**Scene:** The slider and bar go; the box sits on the landing (3 m up) with a faint copy (alpha 0.35) on the ground where it started. The work line goes. On the right a `panel` (x 480, width 290), lines revealed together: "Force needed = weight = $mg$", "Distance moved up = $h$", "Work = force × distance", "$E_p = mg \times h = mgh$", "$10 \times 9.8 \times 3 = 294$ J", "kg × m/s² × m = N × m = J".

**Body:**

Put the pieces together. The force you need is the weight, $mg$. The distance it moves up is the height, $h$. Work is force × distance, so the energy stored is

$E_p = m \times g \times h$, or <b>$E_p = mgh$</b>.

For the box: $10\ \text{kg} \times 9.8\ \text{m/s}^2 \times 3\ \text{m} = 294\ \text{J}$. The units multiply too: kg × m/s² is a newton, and a newton × a metre is a joule.

**Callout (tip):** Twice the mass stores twice the energy. Twice the height stores twice the energy too. On the Moon, where $g = 1.6$ m/s², the same lift stores far less.

**Changes:** `− slider, work line and bar` · `+ box on the landing, faint copy on the ground` · `+ the formula, step by step`

**Metrics:** m = 10 kg · W = 98 N · h = 3 m · Ep = 294 J

### Step 5 · Which way? · predict

**Title:** Straight up, stairs or ramp?

**Scene:** The big picture and panel go. Three small pictures side by side (each about 240 wide, at the same scale of 40 units per metre, landing 3 m = 120 units up, ground at y 330), each with the box on its landing and a faint box on the ground: "Straight up" (a dashed vertical path with a rope over the landing edge), "Stairs" (6 steps), "Ramp, 5 m long" (a straight slope). Under each: `text` "? J" (tone `unknown`). After the answer each "? J" becomes "294 J" (tone `result`).

**Body:**

Three ways to take the same 10 kg box up to the same 3 m landing: straight up on a rope, up the stairs, or up a smooth ramp 5 m long. Which puts the most energy into the box's gravitational store?

After the reveal:

<b>All three store the same 294 J.</b> The box ends 3 m higher in every case, and $E_p = mgh$ only asks how high it ends up, not how it got there. The next step shows why.

**Changes:** `− the big landing and panel` · `+ three ways up, side by side` · `~ (after you answer) each "? J" → "294 J"`

**Metrics:** m = 10 kg · W = 98 N · h = 3 m · Ep = ? (after the answer: 294 J)

**Interaction:** `predict`: "Which way stores the most energy in the box?" Choices: (a) "the ramp: the path is longest" (b) "the stairs: climbing is the hardest work" (c) "straight up: it's the most direct" (d) "all three store the same" ✔. Hint for (a): "On the ramp you push a long way, but the push is smaller. Is the box any higher at the end?" Hint for (b): "Walking along each flat step doesn't lift the box at all. Only the rises do." Hint for (c): "Straight up is the shortest path, but the box ends at the same height as on the other two."

### Step 6 · Only height counts · insight

**Title:** The path doesn't matter, only the height

**Scene:** The three small pictures go; the big landing from step 4 comes back, with the box on it and the faint box on the ground. A `toggle` picks the path, drawn from the ground to the landing (x 60–340), with the box's route as a dashed line:

- **Straight up:** a dashed vertical path at x 300. Right-hand `panel`: "Push: 98 N", "Distance: 3 m (straight up)", "Work: 98 N × 3 m = 294 J".
- **Stairs:** 6 steps (`polygon`), each 0.5 m (35 units) high and 0.67 m (47 units) deep. Panel: "Each rise: 98 N × 0.5 m = 49 J", "Flat parts: no lifting, 0 J", "Work: 6 × 49 J = 294 J".
- **Ramp:** a straight slope (`polygon`) 5 m long, 4 m across, 3 m high, with "5 m" along it. Panel: "Push along the ramp: 58.8 N", "Distance: 5 m (along the ramp)", "Work: 58.8 N × 5 m = 294 J".

**Body:**

Switch between the three paths. On the ramp you push a longer way, 5 m, but a smooth ramp needs a smaller push, only 58.8 N (a spring balance would show it). On the stairs, only the rises lift the box; carrying it across a flat step at a steady height doesn't lift it at all.

Every path does the same work, 294 J, because every path lifts the box the same 3 m. <b>Only the height gained matters.</b>

**Callout (warn):** The $h$ in $E_p = mgh$ is the height gained, measured straight up. It is never the length of the ramp or the distance you walked. Using 5 m for the ramp would give 490 J, which is wrong.

**Changes:** `− three small pictures` · `+ big landing again` · `+ three paths to switch between, each with its work`

**Metrics:** m = 10 kg · W = 98 N · h = 3 m · Ep = 294 J (the same for every path)

**Interaction:** `toggle`: "Straight up" (starts here), "Stairs", "Ramp". The path and the work panel change; the metrics stay the same.

### Step 7 · Up three floors · technique

**Title:** Your turn: climbing three floors

**Scene:** The landing and paths go. On the left a building section: a ground line and three floors (`segment`s at 3 m, 6 m and 9 m; 30 units per metre, ground y 390), with "Ground floor", "1st", "2nd", "3rd floor" labels at the left. A girl (`counter`, style `person`) stands on the 3rd floor, with a faint copy (alpha 0.35) on the ground floor; a dimension line at x 360 labelled "9 m". On the right a `panel`: "$m$ = 50 kg", "$g$ = 9.8 m/s²", "$h$ = 9 m", "$E_p$ = ? J". After the answer the last line reads "$E_p = 50 \times 9.8 \times 9 = 4410$ J".

**Body:**

A girl with a mass of 50 kg walks up the stairs from the ground floor to the 3rd floor, 9 m higher. How much energy goes into her gravitational store?

After the reveal:

<b>4410 J.</b> $E_p = mgh = 50\ \text{kg} \times 9.8\ \text{m/s}^2 \times 9\ \text{m} = 4410\ \text{J}$. Taking the lift would store exactly the same, because she ends up 9 m higher either way.

**Callout (tip):** Height is always measured from a level you choose; here, the ground floor. What matters is the change: from the 1st floor (3 m) to the 3rd (9 m) she gains $50 \times 9.8 \times 6 = 2940$ J, whichever floor you call zero.

**Changes:** `− landing and paths` · `+ three-floor building with a girl` · `~ (after you answer) the energy line fills in`

**Metrics:** m = 50 kg · W = 490 N · h = 9 m · Ep = ? (after the answer: 4410 J)

**Interaction:** `input`: "Energy stored: … J". Answer 4410, tolerance 1. Hint for 450: "You multiplied the mass by the height. The force is her weight, mass × 9.8." Hint for 490: "490 N is her weight. Now multiply by the height she climbs." Hint for 1470: "That is one floor, 3 m. She climbs three floors, 9 m." Any other answer: "Multiply all three: $E_p = m \times g \times h$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The building goes. The big landing from step 4 again, the box on it and the faint box on the ground, beside a `panel` of rules.

**Body:**

- Lifting something takes a force equal to its <b>weight</b>, $mg$.
- The work done lifting it goes into its <b>gravitational store</b>: its gravitational potential energy.
- <b>$E_p = mgh$</b>, in joules, with $m$ in kg, $g = 9.8$ m/s² and $h$ in metres.
- $h$ is the <b>height gained</b>, measured straight up. The path doesn't matter.
- The energy can come back: let go, and it turns into movement.

**Callout (next):** Next: let the box fall, and watch its gravitational energy turn into kinetic energy without a single joule going missing.

**Changes:** `− building` · `+ landing and box` · `+ recap card`

**Metrics:** m = 10 kg · W = 98 N · h = 3 m · Ep = 294 J

## Recap

- Lifting at a steady speed needs a force equal to the weight, $mg$.
- That work is stored as gravitational potential energy, $E_p = mgh$.
- Units: kg × m/s² × m = N × m = J.
- Only the height gained (measured straight up) counts, not the path.
- Height is measured from a zero level you choose; changes in energy don't depend on that choice.

## Practice

1. A 2 kg bag of flour is lifted onto a shelf 1.5 m high. How much energy goes into its gravitational store? — **Answer:** 29.4 J — _Why:_ $E_p = mgh = 2 \times 9.8 \times 1.5 = 29.4$ J.
2. You lift a 500 g book from the floor to a shelf 2 m up. How much gravitational potential energy does it gain? — **Answer:** 9.8 J — _Why:_ 500 g = 0.5 kg, so $0.5 \times 9.8 \times 2 = 9.8$ J.
3. A lift carries a 70 kg man up 30 m. How much energy goes into his gravitational store? — **Answer:** 20,580 J — _Why:_ $70 \times 9.8 \times 30 = 20{,}580$ J.
4. A temple is on a hill 40 m high. A 60 kg pilgrim can climb the steps or walk up a long winding road. Which stores more energy in her gravitational store, and how much? — **Answer:** both store 23,520 J — _Why:_ she gains the same 40 m either way: $60 \times 9.8 \times 40 = 23{,}520$ J.
5. A 40 kg crate is pushed up a smooth ramp 8 m long to a platform 2 m high. How much energy does it gain, and how big is the push along the ramp? — **Answer:** 784 J; 98 N — _Why:_ $E_p = 40 \times 9.8 \times 2 = 784$ J; the push does this work over 8 m, so push $= 784 \div 8 = 98$ N.

## Visuals needed

- `surface` (future kit `physics-2d`): a landing, a staircase of 6 steps and a smooth ramp between the same two levels, and a building section with floors. Until the kit exists: `rect`, `polygon` and `segment`.
- `body` (future kit): a box (`rect`) that slides up beside the landing as the slider moves; a girl (`counter`, style `person`).
- `force` (future kit): lift and weight arrows with their tails on the box (thick `segment` with an arrowhead).
- Energy bar: one horizontal bar for the gravitational store, outline and filled `rect` + `text`, as in `what-is-energy`.
- Dimension line: `segment` with arrows at both ends and a label ("3 m", "9 m").
- `panel`: the formula step by step; the work for each path; the given values; recap.

## Next up

`conservation-of-energy`: drop the box or swing on a swing, and its gravitational energy turns into kinetic energy and back, with the total never changing.
