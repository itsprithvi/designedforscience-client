---
id: pressure
module: 02-forces
title: 'Pressure: force spread over an area'
summary: The same push that hardly dents your thumb drives a drawing pin into wood. Find out why spreading a force out, or squeezing it onto a point, changes everything.
level: beginner
minutes: 9
requires: [what-is-a-force, measuring-length]
curricula: [CBSE 8, CBSE 9, ICSE 9, TN 8, IGCSE]
---

# Pressure: force spread over an area

## Why this matters

Press a drawing pin into a board with your thumb. The same push acts at both ends, yet the point sinks into the wood and your thumb is fine. Snowshoes, sharp knives and a heel that dents a floor more than an elephant does are all explained by one idea: pressure.

## Goals

1. See that the same force does more when it is squeezed onto a small area (ticks at step 2)
2. Work out pressure as force per square metre, $P = F \div A$, in pascals (ticks at step 4)
3. Tell pressure apart from force: a small force on a tiny area can beat a huge force on a big area (ticks at step 5)
4. Explain pins, knives and snowshoes with pressure (ticks at step 7)

## Misconceptions this lesson fixes

- **A bigger force always presses harder** → a 490 N heel gives 40 times the pressure of a 49,000 N elephant (step 5).
- **Pressure and force are the same thing** → the same 24 N brick gives three different pressures on its three faces (steps 3–4).
- **1 m² is 100 cm²** → it is 100 cm × 100 cm = 10,000 cm², so 1 cm² is 0.0001 m² (step 4).
- **A sharp knife cuts because you push harder** → the same 20 N cuts with a thin edge and only squashes with a thick one (step 6).

## Metrics (HUD)

| key | label    | meaning                                     |
| --- | -------- | ------------------------------------------- |
| F   | Force    | the push, in newtons (N)                    |
| A   | Area     | the area it is spread over                  |
| P   | Pressure | force on each square metre, in pascals (Pa) |

Checked numbers: drawing pin, 10 N; head 1 cm² $= 0.0001$ m², so $10 \div 0.0001 = 100{,}000$ Pa = 100 kPa; point 0.1 mm² $= 0.0000001$ m², so $10 \div 0.0000001 = 100{,}000{,}000$ Pa = 100,000 kPa, 1000 times as much ($1\ \text{cm}^2 = 100\ \text{mm}^2$, and $100 \div 0.1 = 1000$). Snow: you weigh 600 N (61 kg); boots 0.05 m² in all, $600 \div 0.05 = 12{,}000$ Pa; snowshoes 0.3 m², $600 \div 0.3 = 2000$ Pa (six times less). Brick 20 cm × 10 cm × 5 cm weighing 24 N (2.4 kg); faces 0.02, 0.01 and 0.005 m² (8, 4 and 2 squares of 5 cm × 5 cm), so 3, 6 and 12 N per square and 1200, 2400 and 4800 Pa. Paper: 80 g/m² sheet, $0.08 \times 9.8 = 0.78$ N on 1 m², about 1 Pa. Elephant 5000 kg: $5000 \times 9.8 = 49{,}000$ N on four 0.1 m² feet (0.4 m²): 122,500 Pa. Person 50 kg: 490 N on one 1 cm² heel: $490 \div 0.0001 = 4{,}900{,}000$ Pa, 40 times the elephant. Knife: 20 N on an edge 5 cm long; widths 0.1, 0.2, 0.5, 1, 2 mm give 5, 10, 25, 50, 100 mm² and 4000, 2000, 800, 400, 200 kPa; the tomato skin splits above 1000 kPa.

## Storyboard

### Step 1 · Same push, both ends · problem

**Title:** Why does the pin go in, but not into your thumb?

**Scene:** A wooden board (`polygon`, x 560–620, y 100–350, tone `accent`) on the right. A drawing pin lying sideways: a flat head (`polygon`, x 300–316, y 175–275), a shaft (`segment`) and a sharp point just inside the board. Your thumb (oval `polygon`, tone `teal`) presses on the head from the left. A push arrow (accent) above the shaft, "10 N". Labels: "your thumb: fine" under the thumb, "wood: pierced" under the board. `text` at the top "Same 10 N at both ends. Why does only one end go in?" (tone `unknown`).

**Body:**

You press a drawing pin into a board with 10 N. Your thumb pushes on the head, and the head pushes back on your thumb just as hard: you can feel it. The point passes the same 10 N to the wood.

Same force at both ends. Yet the point <b>sinks into the wood</b> and your thumb is not hurt. What is different about the two ends?

**Changes:** `+ drawing pin, thumb and board` · `+ the question`

**Metrics:** F = 10 N · A = ? · P = ?

### Step 2 · Boots or snowshoes · explore

**Title:** Same weight, different sinking

**Scene:** The pin goes. A deep layer of snow (`polygon`, tone `blue`, pale) across the bottom, from y 300. You (a simple figure: a `counter` head, a `polygon` body and two `polygon` legs) stand on it with a weight arrow (accent) pointing down from your middle, "weight 600 N". A `toggle` picks what is on your feet:

- **Boots:** you sink 60 units, so your lower legs are hidden in the snow. Caption "boots: 0.05 m² in all", "sinks deep".
- **Snowshoes:** two wide, flat ovals (`polygon`) under your feet on top of the snow; you stand on the surface. Caption "snowshoes: 0.3 m² in all", "stays on top".

**Body:**

You weigh 600 N and walk into deep snow. In boots, you sink up to your knees. Switch to <b>snowshoes</b>: wide, flat frames strapped to your boots.

Your weight is still 600 N. But now it is <b>spread over a bigger area</b>, six times bigger, and you stay on top. The force did not change; the area did.

**Changes:** `− the pin` · `+ you on deep snow` · `+ toggle: boots or snowshoes`

**Metrics:** F = 600 N · A = 0.05 m² · P = ? (live, snowshoes: 600 N · 0.3 m² · ?)

**Interaction:** `toggle`: "Boots" (starts here), "Snowshoes". You, your feet and the captions update.

### Step 3 · Share it out · explore

**Title:** How much force does each square get?

**Scene:** The snow goes. Left: a brick (`polygon`, tone `error`) on a table (`segment`, y 340), seen from the front, with "24 N" on it and its size beside it. Right: a `grid` of squares (6 × 4, cell 40, each square 5 cm × 5 cm), captioned "seen from above: squares 5 cm × 5 cm". The squares the brick stands on are shaded, each with its share written in it. A `toggle` turns the brick:

- **Flat:** the brick is 120 × 30 units (20 cm long, 5 cm tall); 4 × 2 shaded squares, each "3 N"; caption "24 N ÷ 8 squares = 3 N each".
- **On its side:** 120 × 60 units (10 cm tall); 4 × 1 squares, each "6 N"; "24 N ÷ 4 squares = 6 N each".
- **On its end:** 30 × 120 units (20 cm tall); 2 × 1 squares, each "12 N"; "24 N ÷ 2 squares = 12 N each".

**Body:**

A brick 20 cm long, 10 cm wide and 5 cm thick weighs 24 N. Its weight is shared out among the squares of table it stands on.

Lying flat, it covers 8 squares: 3 N each. Stand it on its end and only 2 squares carry all 24 N: <b>12 N each</b>, four times as much. The force on each bit of area is what decides how hard it presses.

**Changes:** `− snow` · `+ a brick and a grid of squares under it` · `+ toggle: three ways to stand it`

**Metrics:** F = 24 N · A = 8 squares · P = ? (live: side 4 squares; end 2 squares)

**Interaction:** `toggle`: "Flat" (starts here), "On its side", "On its end". The brick, the shaded squares, their shares and the caption update.

### Step 4 · Force per square metre · derive

**Title:** Pressure = force ÷ area

**Scene:** The brick lies flat again on the left, and the grid goes. Right: a `panel` "Pressure under the flat brick": "area $= 0.2\ \text{m} \times 0.1\ \text{m} = 0.02\ \text{m}^2$", "$P = \dfrac{F}{A} = \dfrac{24\ \text{N}}{0.02\ \text{m}^2}$", "$P = 1200\ \text{N/m}^2 = 1200\ \text{Pa}$". Below it a `table`: face · area · pressure: flat · 0.02 m² · 1200 Pa; side · 0.01 m² · 2400 Pa; end · 0.005 m² · 4800 Pa.

**Body:**

Scientists share the force out over <b>square metres</b>. The force on each square metre is called <b>pressure</b>: $P = \dfrac{F}{A}$, force divided by area.

The flat brick covers 20 cm × 10 cm, which is 0.2 m × 0.1 m = 0.02 m². So $P = 24 \div 0.02 = 1200$ newtons per square metre. Units work like numbers: N ÷ m² = N/m². One N/m² is called a <b>pascal</b> (Pa).

A pascal is tiny: a sheet of paper lying on a desk presses with about 1 Pa. Big pressures are written in kilopascals: 1 kPa = 1000 Pa. Back in the snow: boots give $600 \div 0.05 = 12{,}000$ Pa; snowshoes only 2000 Pa.

**Callout (tip):** Careful with areas: 1 m² is 100 cm × 100 cm = 10,000 cm², not 100 cm². So 1 cm² = 0.0001 m².

**Changes:** `− grid` · `+ working for the flat brick` · `+ table of all three faces`

**Metrics:** F = 24 N · A = 0.02 m² · P = 1200 Pa

### Step 5 · Elephant or heel · predict

**Title:** Which presses harder on the floor?

**Scene:** The brick goes. Left: an elephant (`polygon` body, head and four legs, tone `muted`) labelled "elephant, 5000 kg". Right: a person (the same simple figure as step 2) in stiletto heels, labelled "person, 50 kg". Under the elephant "four feet, 0.1 m² each"; under the person "one stiletto heel: 1 cm²". A floor line (y 330) under both. After the answer: under each, its working ("49,000 N ÷ 0.4 m²" and "490 N ÷ 0.0001 m²"), and two pressure bars (`polygon`, same scale: 300 units for 4900 kPa): elephant 122.5 kPa (7.5 units) and heel 4900 kPa (300 units, tone `error`).

**Body:**

An elephant of 5000 kg stands on four feet, each about 0.1 m². A person of 50 kg walks in stiletto heels; as she steps, for a moment almost all her weight rests on one heel of 1 cm². Which presses on the floor with more pressure?

After the reveal:

The elephant's weight is $5000 \times 9.8 = 49{,}000$ N, spread over $4 \times 0.1 = 0.4$ m²: about <b>122,500 Pa</b>. The person's weight is $50 \times 9.8 = 490$ N, on 0.0001 m²: <b>4,900,000 Pa</b>.

The heel presses <b>40 times harder</b>. That is why some old wooden floors and ships' decks were dented by stiletto heels but not by heavy furniture.

**Callout (warn):** Pressure is not the same as force. The elephant's force is 100 times bigger, but the heel's area is 4000 times smaller, so the heel wins.

**Changes:** `− the brick` · `+ an elephant and a person in heels` · `~ (after you answer) + pressure bars`

**Metrics:** F = ? · A = ? · P = ? (after the answer: F = 490 N · A = 1 cm² · P = 4900 kPa)

**Interaction:** `predict`: "Which gives the bigger pressure on the floor?" Choices: (a) "the elephant: it is 100 times heavier" (b) "the stiletto heel" ✔ (c) "they are the same: weight is weight" (d) "neither: floors feel no pressure from things standing still". Hint for (a): "A bigger force helps, but area matters too. The elephant's huge feet spread its weight out." Hint for (c): "Their weights are very different, and so are their areas. Work out force ÷ area for each." Hint for (d): "Anything resting on a floor pushes on it with its weight, spread over the area it touches."

### Step 6 · Sharp or blunt · explore

**Title:** A sharp knife squeezes the force onto a line

**Scene:** The elephant and the person go. Left: a tomato (`counter` circle, tone `error`, r 70) on a board (`segment`, y 410), and a knife blade (`polygon`, tone `muted`) coming down onto it; its bottom edge is drawn 15 units wide per millimetre of edge width. A push arrow (accent) beside the blade, "20 N". Right: a `panel` "Knife edge 5 cm long" with the working, and below it a pressure bar (0 to 4000 kPa, 300 units) with a mark at 1000 kPa, "skin splits". Under the bar: "cuts!" (tone `result`) or "only squashes" (tone `error`).

**Body:**

You press a knife into a tomato with 20 N. The edge is 5 cm long. Drag the slider to change how thin the edge is.

A sharp edge, 0.1 mm thin, touches only 5 mm²: the pressure is <b>4000 kPa</b>, and the skin splits. A blunt edge, 1 mm thick, spreads the same 20 N over 50 mm²: only 400 kPa, and the tomato squashes instead. To cut with the blunt knife you would have to push 2.5 times harder.

**Callout (tip):** 1 mm² is 0.000001 m², so 5 mm² is 0.000005 m², and $20 \div 0.000005 = 4{,}000{,}000$ Pa = 4000 kPa.

**Changes:** `− elephant and heel` · `+ knife, tomato and pressure bar` · `+ slider for the edge width`

**Metrics:** F = 20 N · A = 5 mm² · P = 4000 kPa (live: e.g. 1 mm → 20 N · 50 mm² · 400 kPa)

**Interaction:** `slider`: "Edge width (mm)", snaps 0.1, 0.2, 0.5, 1, 2, starts at 0.1. The blade's edge, the panel, the bar, the result and the metrics update live.

### Step 7 · Back to the pin · insight

**Title:** Small area to pierce, big area to spread

**Scene:** The knife goes. At the top, the drawing pin from step 1 again (smaller), with "head: 1 cm² → 100 kPa" under the head and "point: 0.1 mm² → 100,000 kPa" under the point. Below, two `panel`s side by side. Left, "Small area: big pressure": "drawing pins and nails", "knives and scissors", "needles", "football studs". Right, "Big area: small pressure": "snowshoes and skis", "wide tractor tyres", "wide school-bag straps", "a camel's broad feet".

**Body:**

Now the pin makes sense. The head is 1 cm², so 10 N on your thumb is 100 kPa: you feel it, but it does no harm. The point is only 0.1 mm², a thousand times smaller, so the same 10 N gives <b>100,000 kPa</b> on the wood, a thousand times the pressure.

Whenever we want to pierce or cut, we make the area tiny. Whenever we want not to sink or not to hurt, we <b>spread the force over a big area</b>.

**Changes:** `− knife and tomato` · `+ the pin, with its two pressures` · `+ small-area and big-area examples`

**Metrics:** F = 10 N · A = 0.1 mm² · P = 100,000 kPa

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The brick lying flat on the left with "24 N" and its 1200 Pa label, beside a `panel` of rules and a big `text` "$P = \dfrac{F}{A}$".

**Body:**

- <b>Pressure</b> is the force on each square metre: $P = F \div A$.
- Its unit is the <b>pascal</b>: 1 Pa = 1 N/m². 1 kPa = 1000 Pa.
- Same force on a smaller area gives a bigger pressure.
- Pressure is not force: a light heel can press harder than an elephant.
- Pins, knives and studs use small areas; snowshoes, tyres and straps use big ones.

**Callout (next):** Next: Module 03 starts on energy, what it takes to lift, push and speed things up. Pressure comes back when you dive into liquids.

**Changes:** `− the pin and examples` · `+ brick` · `+ recap card`

**Metrics:** F = 24 N · A = 0.02 m² · P = 1200 Pa

## Recap

- Pressure = force ÷ area, $P = F/A$.
- Unit: pascal (Pa) = N/m²; 1 kPa = 1000 Pa.
- Halve the area, double the pressure.
- 1 m² = 10,000 cm²; 1 cm² = 0.0001 m².
- Small area to pierce or cut; big area to spread a load.

## Practice

1. A box weighing 400 N rests on 2 m² of floor. What pressure does it give? — **Answer:** 200 Pa — _Why:_ $P = F \div A = 400 \div 2 = 200$ N/m² = 200 Pa.
2. You press a drawing pin with 15 N. The head is 1 cm² (0.0001 m²). What pressure is on your thumb? — **Answer:** 150,000 Pa (150 kPa) — _Why:_ $15 \div 0.0001 = 150{,}000$ Pa.
3. A block gives 3000 Pa on a table. You turn it so it stands on a face with half the area. What is the pressure now? — **Answer:** 6000 Pa — _Why:_ same weight on half the area means each square metre carries twice the force.
4. Why do heavy lorries and tractors have many wide tyres? — **Answer:** to spread their weight over a big area — _Why:_ a big area gives a small pressure, so they don't sink into soft ground or damage the road.
5. A 60 kg skier stands on two skis, each 1.6 m long and 0.1 m wide. What pressure does she put on the snow? (Use $g = 9.8$ m/s².) — **Answer:** 1837.5 Pa (about 1800 Pa) — _Why:_ weight $= 60 \times 9.8 = 588$ N; area $= 2 \times 1.6 \times 0.1 = 0.32$ m²; $588 \div 0.32 = 1837.5$ Pa.

## Visuals needed

- `body` (future kit `physics-2d`): drawing pin, thumb, wooden board, person on snow with boots or snowshoes, brick, elephant, stiletto heel, knife, tomato. Until then: `polygon`, `counter` (heads, tomato) and `segment`s.
- `force` (future kit): push and weight arrows. Until then: `segment` with `arrow: 'end'` + `text`.
- `grid`: 5 cm squares under the brick, with the shaded footprint and each square's share.
- `table`: pressure under each face of the brick.
- Pressure bar: a horizontal bar on a fixed scale with a threshold mark. Until a kit entity exists: `polygon` + `segment` + `text`.
- `panel`: brick working, knife working, small-area and big-area lists, recap.

## Next up

`what-is-energy`: forces push and pull things around; Module 03 asks what it costs to do that, and finds the idea of energy.
