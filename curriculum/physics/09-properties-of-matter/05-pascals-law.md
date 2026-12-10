---
id: pascals-law
module: 09-properties-of-matter
title: "Pascal's law and hydraulic lifts"
summary: At a car service station, a 1500 kg car rises on a lift. The push that holds it up is about what you need to lift a bucket of water. Find out how.
level: intermediate
minutes: 9
requires: [fluid-pressure]
curricula: [CBSE 11, ISC 11, TN 11]
---

# Pascal's law and hydraulic lifts

## Why this matters

At a car service station, a car weighing nearly 15,000 N rises smoothly on a lift so a mechanic can work underneath. A car jack, the brakes on a car or a scooter, a dentist's chair and the arm of a JCB digger all use the same trick: squeeze a liquid in one small place and the pressure appears everywhere else, ready to push on a much bigger area. Blaise Pascal described it in the 1600s.

## Goals

1. See that pressure added to a trapped liquid reaches every part of it equally (ticks at step 3)
2. Use $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$ to find the force a hydraulic lift gives (ticks at step 4)
3. Use the area of a circle to see why ten times the radius gives a hundred times the force (ticks at step 5)
4. Explain why a hydraulic lift doesn't give free energy (ticks at step 6)
5. Explain how hydraulic brakes push equally on every wheel (ticks at step 7)

## Misconceptions this lesson fixes

- **Pressure only travels in the direction you push** → water squirts equally hard from every hole in the ball, even the ones behind the plunger (step 2).
- **The extra pressure is biggest close to where you push** → every gauge shows the same +50 kPa (step 3).
- **A hydraulic lift makes energy from nothing** → you push 100 times further than the car rises; work in = work out = 147 J (step 6).

## Metrics (HUD)

| key   | label      | meaning                                      |
| ----- | ---------- | -------------------------------------------- |
| F1    | Push       | the force on the small piston                |
| P     | Pressure   | the extra pressure in the liquid             |
| F2    | Force out  | the force the liquid gives on the big piston |
| ratio | Area ratio | big piston area ÷ small piston area          |

Checked numbers (python3, $g = 9.8$ N/kg). Ball: plunger 2 cm² = 0.0002 m²; push 0–20 N in steps of 2 → $F \div 0.0002$ = 0, 10, 20, … 100 kPa; 10 N → 50 kPa. Depth across the 10 cm ball: $1000 \times 9.8 \times 0.1 = 980$ Pa, about 1 kPa. Car 1500 kg: $1500 \times 9.8 = 14{,}700$ N. Small piston radius 2 cm: $\pi \times 2^2 = 12.6$ cm² (0.00126 m²). Big piston radius 4, 6, 10, 20 cm: 50.3, 113.1, 314.2, 1256.6 cm²; ratios $(r \div 2)^2$ = 4, 9, 25, 100; push $14{,}700 \div$ ratio = 3675, 1633, 588, 147 N; pressure $14{,}700 \div A$ = 2924, 1300, 468, 117 kPa (116,979 Pa at 20 cm). 147 N is the weight of $147 \div 9.8 = 15$ kg. Volume: small piston down 1 m moves $12.57 \times 100 = 1257$ cm³; big piston rises $1257 \div 1257 = 1$ cm. Work: $147 \times 1 = 147$ J; $14{,}700 \times 0.01 = 147$ J. Jack: 10 cm lift needs 10 m of pumping, 100 strokes of 10 cm. Brakes: 300 N on a 3 cm² (0.0003 m²) master piston → $300 \div 0.0003 = 1{,}000{,}000$ Pa = 1000 kPa; each 12 cm² (0.0012 m²) brake piston: $1{,}000{,}000 \times 0.0012 = 1200$ N; ratio 4.

## Storyboard

### Step 1 · A car on a lift · problem

**Title:** How can a small push hold up a car?

**Scene:** A hydraulic lift on the left: a narrow cylinder (x 60–80) and a wide cylinder (centre x 230, 200 wide) joined by a pipe along the bottom, all full of oil (tone `blue`). Each has a piston (`rect`). The small piston has a handle rod with a down arrow (tone `accent`) "your push: ? N". The big piston carries a rod and a platform with a car on it (`polygon` body, `circle` wheels) labelled "1500 kg car: 14,700 N". Labels under the pipe: "small piston", "big piston". On the right, `text` "One hand holds up a car?" and a `table`: "car's weight | 14,700 N", "your push | ?".

**Body:**

At a car service station, a 1500 kg car sits on a hydraulic lift. Its weight is $1500 \times 9.8 = 14{,}700$ N.

The lift is two pistons, a small one and a big one, joined by a pipe full of oil. Push down on the small piston and the big one rises with the car. <b>How hard must you push to hold the car up?</b>

**Callout (concept):** A piston is a disc that slides snugly inside a cylinder, like the plunger of a syringe.

**Changes:** `+ hydraulic lift with a car` · `+ the question`

**Metrics:** F1 = ? · P = ? · F2 = 14,700 N · ratio = ?

### Step 2 · Squeeze the ball · predict

**Title:** Which holes squirt hardest?

**Scene:** The lift goes. A round glass ball full of water (`circle`, r 90, centre (260, 250), tone `blue` filled) with seven small holes around it (`point`s at the top, top right, right, bottom right, bottom, bottom left and top left). A syringe enters from the left (`rect` barrel, plunger rod and handle) with a push arrow "10 N". Before the reveal, the holes are dots. After the reveal: a water jet (`segment`, tone `blue`) from every hole, all the same length. On the right a `panel` "Your push": "10 N on a 2 cm² plunger", "$P = 10 \div 0.0002$", "$= 50{,}000\ \text{Pa} = 50$ kPa".

**Body:**

A glass ball full of water has small holes all round it. A syringe plunger pushes into the water from the left with 10 N, on an area of 2 cm². Water squirts out of the holes.

Which holes squirt hardest?

After the reveal:

<b>Every hole squirts equally hard</b>, even the ones behind the plunger. The extra 50 kPa you make doesn't stay in front of the plunger: it spreads to every part of the water.

**Changes:** `− lift` · `+ ball of water with holes and a syringe` · `~ (after you answer) + equal jets from every hole`

**Metrics:** F1 = 10 N · P = 50 kPa · F2 = — · ratio = —

**Interaction:** `predict`: "Which holes squirt hardest?" Choices: (a) "the hole straight in front of the plunger" (b) "the holes at the bottom, because they are deepest" (c) "all of them, equally" ✔ (d) "the holes nearest the plunger". Hint for (a): "A liquid isn't a solid rod. Its particles push on each other in every direction, not only forwards." Hint for (b): "Depth adds a little, but this ball is only 10 cm across: about 1 kPa, tiny next to the 50 kPa from your push." Hint for (d): "Liquids hardly squash, so the push can't pile up near the plunger. It is passed on everywhere."

### Step 3 · Push harder · explore

**Title:** The same extra pressure everywhere

**Scene:** As step 2 after the reveal, and a slider for the push. Every jet's length follows the pressure (0.8 units per kPa); beside three of the holes (top, right, bottom) a small gauge label "+50 kPa". The panel follows: "10 N on a 2 cm² plunger", "$P = 10 \div 0.0002$", "$= 50$ kPa at every hole".

**Body:**

Push harder and every jet grows by the same amount; ease off and they all shrink together. The gauges always agree.

This is <b>Pascal's law</b>: pressure added to a liquid shut in a container reaches <b>every part of the liquid, and every wall, equally</b>. It works because a liquid hardly squashes, so a push on one part is passed straight on to all the rest.

**Callout (tip):** The deeper holes still have a little more pressure from the water's own weight, as in the last lesson. Pascal's law is about the extra pressure you add: that part is the same everywhere.

**Changes:** `+ gauges on three holes` · `~ jets follow the push` · `+ push slider`

**Metrics:** F1 = 10 N · P = 50 kPa · F2 = — · ratio = — (live: 2 N → 10 kPa; 20 N → 100 kPa)

**Interaction:** `slider`: "Push on the plunger (N)", 0–20 in steps of 2 (starts at 10). The jets, the gauges, the panel and the metrics update live.

### Step 4 · Small in, big out · derive

**Title:** $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$

**Scene:** The ball goes; the lift from step 1 returns, with "radius 2 cm" by the small piston and "radius 20 cm" by the big one. The push arrow now reads "147 N". On the right a `panel` "Pressure in, pressure out": "$A_1 = \pi \times 2^2 = 12.6\ \text{cm}^2$", "$A_2 = \pi \times 20^2 = 1257\ \text{cm}^2$", "$\dfrac{A_2}{A_1} = 100$", "$F_1 = \dfrac{14{,}700}{100} = 147$ N", "$P = 117$ kPa".

**Body:**

Your push $F_1$ on the small piston's area $A_1$ makes a pressure $P = F_1 \div A_1$ in the oil. By Pascal's law the same pressure presses on the big piston, so it pushes up with $F_2 = P \times A_2$. Put together, $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$.

The pistons are circles, area $\pi r^2$. Ten times the radius gives $10 \times 10 = 100$ times the area, so the big piston gets <b>100 times the force</b>. To hold the car you push with $14{,}700 \div 100 = 147$ N: about the weight of a 15 kg bucket of water.

**Changes:** `− ball` · `+ lift with piston sizes` · `+ working`

**Metrics:** F1 = 147 N · P = 117 kPa · F2 = 14,700 N · ratio = 100

### Step 5 · Change the piston · explore

**Title:** Bigger piston, smaller push

**Scene:** As step 4, and a slider changes the big piston's radius (the platform and car stay the same; the cylinder and piston widen or narrow, 10 units per cm of radius). The push arrow's label and the panel follow: "$A_2 = \pi \times 10^2 = 314\ \text{cm}^2$", "ratio $= 25$", "push $= 14{,}700 \div 25 = 588$ N".

**Body:**

Change the size of the big piston. The small piston stays 2 cm in radius.

With a 4 cm piston (twice the radius), the area is only 4 times bigger, so you need 3675 N: far too much. At 10 cm the ratio is 25 and you push 588 N. At 20 cm the ratio is 100 and you push only 147 N. The force grows with the <b>square of the radius</b>.

**Changes:** `+ big-piston radius slider`

**Metrics:** F1 = 588 N · P = 468 kPa · F2 = 14,700 N · ratio = 25 (live: 4 cm → 3675 N, 2924 kPa, 4; 6 cm → 1633 N, 1300 kPa, 9; 20 cm → 147 N, 117 kPa, 100)

**Interaction:** `slider`: "Big piston radius (cm)", snaps 4, 6, 10, 20 (starts at 10). The big cylinder and piston, the push label, the panel and the metrics update live.

### Step 6 · The catch · insight

**Title:** You push 100 times further

**Scene:** Back to the 20 cm piston. The small piston has moved down (its old place a faint dashed `rect`) and the big piston and car have risen a little; the labels under them read "small: down 1 m", "big: up 1 cm" and "(not to scale)". The `panel` becomes "Where the oil goes": "oil moved: $12.6\ \text{cm}^2 \times 100\ \text{cm} = 1257\ \text{cm}^3$", "big piston rises: $1257 \div 1257 = 1$ cm", "work in: $147 \times 1 = 147$ J", "work out: $14{,}700 \times 0.01 = 147$ J".

**Body:**

The oil pushed out of the small cylinder has to go somewhere. Push the small piston down 1 m and you move 1257 cm³ of oil. Spread over the big piston's 1257 cm², that lifts the car only <b>1 cm</b>.

Work = force × distance. You put in 147 N × 1 m = 147 J; the car gains 14,700 N × 0.01 m = 147 J. The force is 100 times bigger, but the distance is 100 times smaller. That is why a jack like this, pumped 10 cm at a time, needs about 100 pumps to raise a car 10 cm.

**Callout (warn):** A hydraulic lift multiplies force, not energy. Like a lever, it trades a small force over a long distance for a big force over a short one.

**Changes:** `− slider` · `~ small piston down, car up` · `~ panel: oil and work`

**Metrics:** F1 = 147 N · P = 117 kPa · F2 = 14,700 N · ratio = 100

### Step 7 · Car brakes · technique

**Title:** One foot, four wheels

**Scene:** The lift goes. On the left, a brake pedal (`polygon` lever) pushing a master cylinder (`rect`, small piston). Brake pipes (`segment`s, tone `blue`) run from it to four wheels (`circle`s), each with a brake piston (`rect`) pressing a pad. Labels "3 cm²" at the master cylinder and "12 cm²" at a brake piston; "1200 N" by every wheel. On the right a `panel` "Brakes": "push on master piston: 300 N on 3 cm²", "$P = 300 \div 0.0003 = 1{,}000{,}000$ Pa", "each brake piston: 12 cm²", "$F = 1{,}000{,}000 \times 0.0012 = 1200$ N".

**Body:**

When you press a car's brake pedal, the pedal (a lever) pushes a small <b>master piston</b> with 300 N. Its area is 3 cm², so the brake fluid's pressure rises by $300 \div 0.0003 = 1{,}000{,}000$ Pa.

By Pascal's law that same pressure reaches all four wheels at once. Each brake piston is 12 cm², four times bigger, so each presses its brake pad with <b>1200 N</b>, and every wheel gets the same push.

**Callout (tip):** That is why air in the brake pipes is dangerous: air squashes, so the pedal sinks and the push isn't passed on fully. Mechanics "bleed" the brakes to get the air out.

**Changes:** `− lift` · `+ brake pedal, pipes and four wheels` · `~ panel: brakes`

**Metrics:** F1 = 300 N · P = 1000 kPa · F2 = 1200 N · ratio = 4

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The lift with the 20 cm piston and the car, beside a `panel` of rules.

**Body:**

- <b>Pascal's law:</b> pressure added to a trapped liquid reaches every part of it, and every wall, equally.
- A hydraulic lift: $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$, so the big piston's force is bigger by the area ratio.
- Area is $\pi r^2$: ten times the radius gives 100 times the force. 147 N holds a 14,700 N car.
- It multiplies force, not energy: the small piston moves 100 times further.
- Brakes, jacks, dentist's chairs and diggers all use it.

**Callout (next):** Next: liquids that move. Why does water speed up through a narrow pipe, and why does its pressure drop?

**Changes:** `− brakes` · `+ lift` · `+ recap card`

**Metrics:** F1 = 147 N · P = 117 kPa · F2 = 14,700 N · ratio = 100

## Recap

- Pressure added to an enclosed liquid is passed on equally everywhere.
- $F_1 / A_1 = F_2 / A_2$: force out = force in × area ratio.
- Area ratio = (radius ratio)².
- Work in = work out: the small piston moves further by the same ratio.
- Hydraulic brakes give every wheel the same pressure.

## Practice

1. You push a 4 cm² plunger with 20 N. What extra pressure does that make in the liquid? — **Answer:** 50,000 Pa (50 kPa) — _Why:_ 4 cm² = 0.0004 m²; $20 \div 0.0004 = 50{,}000$ Pa.
2. A hydraulic press has a small piston of 5 cm² and a big piston of 500 cm². You push with 80 N. What force does the big piston give? — **Answer:** 8000 N — _Why:_ area ratio $500 \div 5 = 100$, so $80 \times 100 = 8000$ N.
3. The big piston's radius is 3 times the small piston's. How many times bigger is the force out? — **Answer:** 9 times — _Why:_ area $= \pi r^2$, so $3 \times 3 = 9$ times the area, and the force grows the same.
4. In that press (5 cm² and 500 cm²), you push the small piston down 20 cm. How far does the big piston rise? — **Answer:** 2 mm — _Why:_ oil moved $= 5 \times 20 = 100$ cm³; $100 \div 500 = 0.2$ cm = 2 mm.
5. A garage jack must lift one corner of a car, 4000 N. Its small piston has radius 1 cm and its big piston radius 5 cm. What push is needed, and why does the jack need many pumps? — **Answer:** 160 N; each pump moves the big piston only $\tfrac{1}{25}$ as far as the small one — _Why:_ area ratio $= (5 \div 1)^2 = 25$; $4000 \div 25 = 160$ N; work in = work out, so the small piston must travel 25 times further.

## Visuals needed

- Hydraulic lift: narrow and wide cylinders and a pipe (`polygon` outlines), oil (`rect`s, tone `blue`), pistons (`rect`), rod and platform, and a car (`polygon` body, `circle` wheels); the big cylinder's width changes with a slider.
- Ball with holes and a syringe: `circle`, `point` holes, `rect` barrel and plunger, jets as `segment`s whose length follows the pressure.
- `force` (future kit `physics-2d`): the push on the small piston. Until then: `segment` with an arrow head + `text`.
- Brakes: a lever `polygon`, `rect` cylinders and pads, `segment` pipes, `circle` wheels.
- `panel` and `table`: working, oil and work, brakes, recap.

## Next up

`fluid-flow`: so far the liquids sat still; next they flow through pipes, speeding up where the pipe narrows.
