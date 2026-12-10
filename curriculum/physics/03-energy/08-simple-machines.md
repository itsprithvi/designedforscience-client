---
id: simple-machines
module: 03-energy
title: Levers, pulleys and mechanical advantage
summary: You can't lift a 600 N rock, but with a plank and a log you can. Find out what a machine really gives you, and what it never can.
level: beginner
minutes: 9
requires: [work, efficiency]
curricula: [ICSE 10, IGCSE]
---

# Levers, pulleys and mechanical advantage

## Why this matters

A rock in your garden weighs 600 N, and the hardest you can push is 200 N. With a long plank and a log you move it anyway. Crowbars, scissors, cranes, ramps and bicycle gears all work the same way. They make a job feel easier, but they never give you something for nothing.

## Goals

1. Find the push a lever needs from the distances to its pivot (ticks at step 3)
2. Work out mechanical advantage as load ÷ effort (ticks at step 3)
3. Explain that a machine trades a smaller force for a longer distance, so the work is never less (ticks at step 5)
4. Find the efficiency of a real machine and say where the wasted energy goes (ticks at step 8)

## Misconceptions this lesson fixes

- **A machine multiplies everything, so it gives you extra energy** → the rock rises 10 cm for your 30 cm, and 60 J in gives 60 J out (steps 4 and 5).
- **Both ends of a lever move the same distance** → the end three times as far from the pivot moves three times as far (step 4).
- **A pulley always makes lifting easier** → a single fixed pulley needs the full 400 N; it only changes the direction (step 6).
- **A longer ramp means more work** → every ramp needs the same 600 J; a longer one needs a smaller push for longer (step 7).
- **Real machines can be 100% efficient** → the real ramp turns 800 J into 600 J of useful work: 75% (step 8).

## Metrics (HUD)

| key    | label      | meaning                                  |
| ------ | ---------- | ---------------------------------------- |
| load   | Load       | the force the machine has to overcome, N |
| effort | Effort     | the force you put in, N                  |
| ma     | Mech. adv. | load ÷ effort (no unit)                  |
| eff    | Efficiency | useful work out ÷ work in × 100%         |

Checked numbers: rock 600 N at 0.5 m from the log, turning effect $600 \times 0.5 = 300$ N m. Push needed $= 300 \div d$: 0.5 m → 600 N, 0.75 m → 400 N, 1 m → 300 N, 1.5 m → 200 N, 2 m → 150 N, 2.5 m → 120 N, 3 m → 100 N (MA 1, 1.5, 2, 3, 4, 5, 6). At 1.5 m, your end moves 30 cm, the rock rises $30 \div 3 = 10$ cm (plank turns about 11.5°); work in $200 \times 0.3 = 60$ J, work out $600 \times 0.1 = 60$ J. Pulleys, load 400 N, no friction: 1 rope 400 N (pull 1 m), 2 ropes 200 N (pull 2 m), 4 ropes 100 N (pull 4 m); work 400 J each. Ramp onto a 1 m deck, box 600 N: push $= 600 \times 1 \div L$: 2 m → 300 N, 3 m → 200 N, 4 m → 150 N, 5 m → 120 N, 6 m → 100 N; work $= 600$ J each. Real 4 m ramp needs 200 N: work in $200 \times 4 = 800$ J, useful $600 \times 1 = 600$ J, efficiency $600 \div 800 = 75\%$, wasted 200 J, real MA $600 \div 200 = 3$ (perfect ramp 4).

## Storyboard

### Step 1 · A rock too heavy · problem

**Title:** How can you move a rock you can't lift?

**Scene:** Ground line (`segment`, y 360). A long plank (`polygon` rect, x 60–520, y 268–280, tone `accent`) rests on a log (`polygon` triangle, apex at x 150, y 280). A rock (`polygon`, tone `muted`) sits on the left end, 0.5 m from the log, labelled "rock: 600 N" above it. Over the right part of the plank: "push here?" (tone `unknown`). On the right a `panel` "You": "You can push 200 N at most", "Rock: 600 N", "Push needed: ?".

**Body:**

A rock in your garden weighs 600 N. The hardest you can push is 200 N, so you can't lift it.

You slide a long plank under one side and rest it on a log, 0.5 m from the rock. Now you push down on the other end. <b>Where should you push</b>, and why does it help at all?

**Changes:** `+ rock, plank and log` · `+ your strength: 200 N`

**Metrics:** load = 600 N · effort = ? · ma = ? · eff = ?

### Step 2 · Where to push · explore

**Title:** Push further from the log

**Scene:** As step 1, and a downward effort arrow (`segment`, tone `accent`) on the plank where you push, its length set by the force (0.2 units per newton), with the force written above it. Under the plank, two dimension arrows (`segment`, both ends): rock to log "0.5 m", log to your hand "1.5 m". The panel "Your push": "Rock: 600 N at 0.5 m", "You push at 0.5 m", "Push needed: 600 N", "Your best: 200 N"; under it `text` "Too hard for you" (tone `error`) or "You can do it!" (tone `result`).

**Body:**

Drag the slider to push at different places along the plank. Watch the arrow: it shows how hard you have to push to lift the rock.

Push close to the log and you need the whole 600 N. Push <b>three times as far</b> from the log as the rock, at 1.5 m, and you need only a third: 200 N. Twice as far again, at 3 m, and 100 N is enough.

**Changes:** `+ your push, an arrow` · `+ distances from the log` · `+ slider: where you push`

**Metrics:** load = 600 N · effort = 600 N · ma = ? · eff = ? (live: 1 m → 300 N; 1.5 m → 200 N; 3 m → 100 N)

**Interaction:** `slider`: "Where you push (m from the log)", snaps 0.5, 0.75, 1, 1.5, 2, 2.5, 3; starts at 0.5. The arrow, its label, the hand distance, the panel and the effort update live.

### Step 3 · Turning effect · derive

**Title:** Force × distance must match on both sides

**Scene:** The slider goes; you push at 1.5 m with 200 N. The panel becomes "Turning effects about the log": "turning effect = force × distance", "rock: $600 \times 0.5 = 300$ N m", "you: $200 \times 1.5 = 300$ N m", "equal, so the plank balances", "$\text{MA} = \dfrac{600\ \text{N}}{200\ \text{N}} = 3$".

**Body:**

A force that tries to turn something about a pivot has a <b>turning effect</b>, called its <b>moment</b>: force × distance from the pivot. The rock's moment is $600\ \text{N} \times 0.5\ \text{m} = 300$ N m. Yours is $200\ \text{N} \times 1.5\ \text{m} = 300$ N m.

When the moments on the two sides are equal, the plank balances; push a little more and the rock lifts. This is the <b>principle of moments</b>.

The force you push with is the <b>effort</b>; the force the machine moves is the <b>load</b>. <b>Mechanical advantage</b> (MA) = load ÷ effort $= 600\ \text{N} \div 200\ \text{N} = 3$. Newtons cancel, so MA has no unit.

**Callout (concept):** You will meet moments again when you study turning and rotation. For now: a pivot, a force, and its distance from the pivot.

**Changes:** `− slider` · `+ moments on each side` · `+ mechanical advantage`

**Metrics:** load = 600 N · effort = 200 N · ma = 3 · eff = ?

### Step 4 · How far does it rise? · predict

**Title:** You push down 30 cm. How far does the rock go up?

**Scene:** As step 3, without the panel's working; the panel shows "MA = 3", "your end: down 30 cm", "rock: up ?". Beside your arrow: "down 30 cm"; beside the rock: "up ?" (tone `unknown`). After the answer: the plank tilts about the log (about 11.5°), with a faint copy (alpha 0.35) of the flat plank behind it; your end has gone down 30 cm and the rock has risen 10 cm; "up 10 cm" (tone `result`).

**Body:**

The lever lets you lift 600 N with only 200 N. You push your end of the plank down 30 cm. How far does the rock rise?

After the reveal:

<b>Only 10 cm.</b> The plank turns about the log. Your hand is 3 times as far from the log as the rock, so it swings 3 times as far: $30\ \text{cm} \div 3 = 10\ \text{cm}$.

**Changes:** `− the moment working` · `+ "down 30 cm" and "up ?"` · `~ (after you answer) the plank tilts`

**Metrics:** load = 600 N · effort = 200 N · ma = 3 · eff = ?

**Interaction:** `predict`: "When your end goes down 30 cm, the rock goes up…" Choices: (a) "30 cm: the plank is one stiff piece" (b) "90 cm: the lever makes everything 3 times bigger" (c) "10 cm" ✔. Hint for (a): "The plank is stiff, but it turns about the log. A point far from the log swings through a bigger distance than a point close to it." Hint for (b): "The rock is the end close to the log. Which end swings further when the plank turns?"

### Step 5 · No free work · derive

**Title:** Less force, more distance, same work

**Scene:** The tilted plank and the faint flat copy stay. The panel becomes "Work in and work out": "work in: $200 \times 0.3 = 60$ J", "work out: $600 \times 0.1 = 60$ J", "a third of the force,", "3 times the distance".

**Body:**

Work is force × distance. You do $200\ \text{N} \times 0.3\ \text{m} = 60$ J of work on the plank. The plank does $600\ \text{N} \times 0.1\ \text{m} = 60$ J of work on the rock. Newtons times metres gives joules on both sides.

The lever did not make your 60 J any bigger. It <b>traded force for distance</b>: a third of the force, pushed three times as far. That is what every machine does.

**Callout (warn):** A machine never gives you more energy out than you put in. A smaller force always has to move further. In a real machine some of the work is wasted, so the work out is always a little less than the work in.

**Changes:** `− "down 30 cm" and "up 10 cm"` · `+ work in and work out`

**Metrics:** load = 600 N · effort = 200 N · ma = 3 · eff = 100% (a perfect lever)

### Step 6 · Pulleys · explore

**Title:** Count the ropes holding the load

**Scene:** The lever goes. On the left, a beam across the top (`polygon` rect, x 60–420, y 40–52) holds pulleys (`circle` wheels) and ropes (`segment`s); the ropes that hold up the load are tone `accent`, the end you pull is `ink`, with a downward effort arrow (0.25 units per newton) and its force. A load (`polygon` rect, tone `muted`) labelled "400 N" hangs below. On the right a `panel` with the toggle's name as title. A `toggle` picks:

- **One fixed pulley:** one wheel hangs from the beam; one rope holds the load. Panel: "Load: 400 N", "Ropes holding it: 1", "Effort: 400 N", "Lift it 1 m: pull 1 m of rope", "Work: 400 N × 1 m = 400 J".
- **One movable pulley:** the rope is tied to the beam, runs down under a wheel on the load, then up over the fixed wheel; two ropes hold the load. "Ropes holding it: 2", "Effort: 400 N ÷ 2 = 200 N", "Lift it 1 m: pull 2 m of rope", "Work: 200 N × 2 m = 400 J".
- **Four ropes:** two wheels above, two below; four ropes hold the load. "Ropes holding it: 4", "Effort: 400 N ÷ 4 = 100 N", "Lift it 1 m: pull 4 m of rope", "Work: 100 N × 4 m = 400 J".

**Body:**

A <b>pulley</b> is a wheel with a rope over it. Switch between the three set-ups and count the ropes that hold up the 400 N load.

With one fixed pulley, you still pull 400 N: it only lets you pull down to lift up. When <b>2 ropes</b> share the load, each carries 200 N, so you pull 200 N, but you must pull 2 m of rope to lift it 1 m. With 4 ropes: 100 N, and 4 m of rope. The work is 400 J every time.

**Callout (concept):** These pulleys have no friction and weigh nothing. With real ones you pull a little harder, so the efficiency is below 100%.

**Changes:** `− the lever` · `+ pulleys, ropes and a 400 N load` · `+ toggle: three set-ups`

**Metrics:** load = 400 N · effort = 400 N · ma = 1 · eff = 100% (live: movable 200 N, MA 2; four ropes 100 N, MA 4)

**Interaction:** `toggle`: "One fixed pulley" (starts here), "One movable pulley", "Four ropes". The wheels, the ropes, the effort arrow, the panel and the metrics update.

### Step 7 · Ramps · explore

**Title:** A longer ramp, a smaller push

**Scene:** The pulleys go. A loading deck (`polygon` rect, x 560–630, y 310–390, labelled "deck" under it), 1 m high, with a dimension arrow "1 m" beside it (80 units per metre). A ramp (`polygon` triangle) from the ground up to the deck, its length set by the slider. A box (`polygon`, tone `muted`, 600 N) on the ramp, with an effort arrow up the slope (0.2 units per newton) labelled with the push. On the right a `panel` "Push a 600 N box up 1 m": "Lift it straight up: 600 N", "Ramp 4 m long", "Push: $600 \times 1 \div 4 = 150$ N", "Work: $150 \times 4 = 600$ J".

**Body:**

A <b>ramp</b> is a machine too. To get a 600 N box onto a deck 1 m high, you could lift it straight up with 600 N. Drag the slider to try ramps of different lengths.

A 2 m ramp needs 300 N; a 6 m ramp only 100 N. The push gets smaller, but you push it further. The work is always the same: <b>600 J</b>, the work it takes to lift 600 N up 1 m.

**Callout (concept):** We are ignoring friction here: the box slides perfectly. Step 8 puts it back.

**Changes:** `− pulleys` · `+ ramp, deck and box` · `+ slider: ramp length`

**Metrics:** load = 600 N · effort = 300 N · ma = 2 · eff = 100% (live: 4 m → 150 N, MA 4; 6 m → 100 N, MA 6)

**Interaction:** `slider`: "Ramp length (m)", 2 to 6 in steps of 1, starts at 2. The ramp, the box, the arrow, the panel and the metrics update live.

### Step 8 · A real ramp · predict

**Title:** How efficient is a real ramp?

**Scene:** The ramp is fixed at 4 m; its surface is drawn rough (tone `error`, dashed line along the slope). The arrow reads "200 N". The panel "A real 4 m ramp": "Work in: $200 \times 4 = 800$ J", "Useful out: $600 \times 1 = 600$ J", and after the answer "Efficiency: $\tfrac{600}{800} \times 100\%$", "$= 75\%$", "Wasted: 200 J, as heat".

**Body:**

A real ramp rubs against the box. On the 4 m ramp, the perfect push was 150 N, but you actually need <b>200 N</b>. You still lift the box 1 m. What is the ramp's efficiency?

After the reveal:

<b>75%.</b> You put in 800 J of work, and 600 J of it lifts the box. The other 200 J warms the box and the ramp as they rub. The real mechanical advantage is $600 \div 200 = 3$, less than the perfect ramp's 4.

**Changes:** `~ ramp fixed at 4 m, rough surface` · `~ push becomes 200 N` · `~ (after you answer) + efficiency working`

**Metrics:** load = 600 N · effort = 200 N · ma = 3 · eff = ? (after the answer: 75%)

**Interaction:** `input`: "Efficiency: … %". Answer 75, tolerance 0.5. Hint for 133: "You divided the work in by the work out. Efficiency is useful work out ÷ work in, so it can't be over 100%." Hint for 25: "25% is the part that was wasted. What share of the 800 J lifted the box?" Hint for 600 or 800: "Those are the two amounts of work. Divide the useful 600 J by the 800 J put in, then × 100%." Any other answer: "Divide the useful work out, 600 J, by the work in, 800 J, then multiply by 100%."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The ramp goes. The lever from step 3 (push at 1.5 m, 200 N), beside a `panel` "Rules": "MA = load ÷ effort", "Moments balance", "Less force, more distance", "Work out ≤ work in", "Efficiency below 100%".

**Body:**

- A <b>machine</b> lets a small effort move a big load: levers, pulleys and ramps.
- A lever balances when force × distance from the pivot is the same on both sides.
- <b>Mechanical advantage</b> = load ÷ effort. It has no unit.
- A machine trades force for distance: work out is never more than work in.
- Real machines waste some work as heat, so their efficiency is below 100%.

**Callout (next):** Next: all the energy our machines and homes use has to come from somewhere. Trace it back, from your socket to the Sun.

**Changes:** `− ramp` · `+ lever` · `+ recap card`

**Metrics:** load = 600 N · effort = 200 N · ma = 3 · eff = 100%

## Recap

- Machines: levers, pulleys and ramps let a small effort move a big load.
- Principle of moments: a lever balances when force × distance from the pivot is equal on both sides.
- Mechanical advantage = load ÷ effort (no unit).
- A machine trades force for distance; it never gives free work.
- Efficiency = useful work out ÷ work in × 100%, always below 100% for real machines.

## Practice

1. A crowbar lifts a 900 N load when you push with 300 N. What is its mechanical advantage? — **Answer:** 3 — _Why:_ MA = load ÷ effort = 900 N ÷ 300 N = 3.
2. On a see-saw, a child weighing 300 N sits 2 m from the pivot. Where must a 400 N child sit on the other side to balance? — **Answer:** 1.5 m from the pivot — _Why:_ 300 N × 2 m = 600 N m, and 600 N m ÷ 400 N = 1.5 m.
3. A perfect movable pulley (two ropes holding the load) lifts a 500 N load by 2 m. What effort is needed, and how much rope do you pull? — **Answer:** 250 N, 4 m of rope — _Why:_ two ropes share the load, 500 N ÷ 2 = 250 N; each rope must shorten by 2 m, so 2 × 2 m = 4 m.
4. A friend says: "My lever lifts 1000 N when I push with 100 N, so I get 10 times the energy out." What is wrong? — **Answer:** the work out is not bigger — _Why:_ the load moves only a tenth as far as the effort, so work out = 1000 N × (a tenth of the distance) is at most the work in, and less in a real lever.
5. You push an 800 N box up a 5 m ramp onto a stage 1 m high, using a push of 200 N. Find the efficiency, and the push a perfect ramp would need. — **Answer:** 80%; 160 N — _Why:_ work in = 200 N × 5 m = 1000 J, useful work = 800 N × 1 m = 800 J, 800 ÷ 1000 = 80%; perfect push = 800 J ÷ 5 m = 160 N.

## Visuals needed

- Lever (would suit the future `physics-2d` kit as `lever`): plank `polygon` rect on a triangle pivot, turned about the pivot with `turn` + `origin`; a rock `polygon` that turns with it; effort arrow `segment` sized by force; dimension `segment`s with arrows at both ends.
- `pulley` (future kit): `circle` wheels, `segment` ropes and hangers, a beam `polygon`; three set-ups with 1, 2 and 4 supporting ropes.
- `surface` (future kit): a ramp `polygon` whose length follows a slider, a deck `polygon`, a box `polygon` placed along the slope, and an arrow along the slope; a rough version (dashed `segment` in tone `error`).
- `panel`: moments, work in and out, pulley and ramp working, efficiency; recap.

## Next up

`energy-resources`: machines move energy around but never make it; next you trace where the energy we use comes from in the first place.
