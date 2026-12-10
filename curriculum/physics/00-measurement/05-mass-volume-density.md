---
id: mass-volume-density
module: 00-measurement
title: 'Mass, volume and density: sink or float?'
summary: A 30 kg log floats and a 5 g nail sinks. Measure mass and volume, and find the one number that decides sink or float.
level: beginner
minutes: 10
requires: [si-units, measuring-length]
curricula: [CBSE 8–9, ICSE 7, TN 7, IGCSE]
---

# Mass, volume and density: sink or float?

## Why this matters

Drop a heavy log into a river and it floats. Drop a tiny steel nail in and it sinks. So "heavy things sink" can't be right. In this lesson you measure how much stuff is in an object and how much space it takes, and find the one number that decides whether it sinks or floats.

## Goals

1. Measure mass with a balance, in grams and kilograms (ticks at step 2)
2. Find the volume of a box and of an odd-shaped stone (ticks at step 4)
3. Work out density as mass ÷ volume (ticks at step 6)
4. Use density to predict sink or float, in g/cm³ and kg/m³ (ticks at step 9)

## Misconceptions this lesson fixes

- **Heavy things sink** → a 30 kg log floats while a 5 g nail sinks; 100 g of wood floats while 100 g of steel sinks (steps 1, 5).
- **Big things sink** → the bigger block in the test is the one that floats (step 5).
- **A bigger piece of a material is denser** → cut a wooden block and the density stays 0.5 g/cm³ (step 7).
- **Steel always sinks** → a steel ship floats because it is mostly air inside (step 8).

## Metrics (HUD)

| key     | label   | meaning                                  |
| ------- | ------- | ---------------------------------------- |
| mass    | Mass    | how much stuff is in the object          |
| volume  | Volume  | how much space the object takes up       |
| density | Density | mass in each cubic centimetre (or metre) |

Checked values (python3): box $5 \times 4 \times 3 = 60\ \text{cm}^3$. Pebble: water $50 \to 60$ mL, so $10\ \text{cm}^3$; $26\ \text{g} \div 10\ \text{cm}^3 = 2.6\ \text{g/cm}^3$. Wood block $10 \times 5 \times 4 = 200\ \text{cm}^3$, $100 \div 200 = 0.5\ \text{g/cm}^3$. 100 g of steel at $7.9\ \text{g/cm}^3$: $100 \div 7.9 = 12.66 \approx 12.7\ \text{cm}^3$, and $100 \div 12.7 = 7.87 \approx 7.9$. Cut block: length $L$ cm gives $20L\ \text{cm}^3$ and $10L$ g, density $0.5$ for every $L$. $1\ \text{m}^3 = 100^3 = 1\,000\,000\ \text{cm}^3$, so $1\ \text{g/cm}^3 = 1\,000\,000\ \text{g/m}^3 = 1000\ \text{kg/m}^3$; table: cork 0.24 → 240, pine 0.5 → 500, ice 0.92 → 920, water 1.00 → 1000, pebble 2.6 → 2600, steel 7.9 → 7900, gold 19.3 → 19,300. Log: 30 kg of pine is $30\,000 \div 0.5 = 60\,000\ \text{cm}^3$. Practice: $4 \times 3 \times 2 = 24$; $55 - 40 = 15$; $39 \div 15 = 2.6$; $2000 \div 2200 = 0.909$; $38.6 \div 2.0 = 19.3$.

## Storyboard

### Step 1 · Log and nail · problem

**Title:** Why does a big log float and a tiny nail sink?

**Scene:** A tank of water on the left (`polygon` outline, x 60–440, y 170–410; water a blue filled `polygon` from y 230 down). A wooden log (`polygon`, accent, 180 × 50) floats half under the surface, labelled "log, 30 kg". A steel nail (thin `polygon`, ink) lies on the bottom, labelled "nail, 5 g". On the right: `text` "Heavy things sink?" with a big "?" in tone `unknown`.

**Body:**

A 30 kg log, as heavy as a 10-year-old child, floats on a river. A 5 g steel nail sinks straight to the bottom.

So "heavy things sink" is wrong. <b>What does decide whether something sinks or floats?</b> To find out, you need to measure two things about each object.

**Changes:** `+ tank of water` · `+ floating log and sunken nail` · `+ the question`

**Metrics:** mass = ? · volume = ? · density = ?

### Step 2 · Mass · explore

**Title:** Mass: how much stuff

**Scene:** The tank goes. A `balance` (pivot (270, 190), beam 340) with a pebble (`polygon`, muted) on the left pan, labelled "pebble", and three small masses on the right pan, labelled "20 g + 5 g + 1 g". The beam is level and the stand shows "=". On the right a `panel` titled "Mass": "Pebble: 26 g", "$1\ \text{kg} = 1000\ \text{g}$", "SI unit: the kilogram (kg)".

**Body:**

The <b>mass</b> of an object is how much stuff (matter) is in it. We measure it with a balance: put the object on one pan and known masses on the other until the beam is level.

This pebble balances 20 g + 5 g + 1 g, so its mass is 26 g. The SI unit of mass is the kilogram (kg), and 1 kg = 1000 g.

**Changes:** `− tank` · `+ balance with a pebble and masses` · `+ mass card`

**Metrics:** mass = 26 g · volume = ? · density = ?

### Step 3 · Volume of a box · explore

**Title:** Volume: how much space

**Scene:** The balance goes. A box drawn in 3D (`isoBox`, 5 × 4 × 3 units, grid of 1 cm cubes) with edges labelled "5 cm", "4 cm", "3 cm". On the right a `panel` titled "Volume": "$5 \times 4 \times 3 = 60$ cubes", "$V = 60\ \text{cm}^3$", "$1\ \text{cm}^3 = 1\ \text{mL}$", "$1000\ \text{cm}^3 = 1\ \text{L}$".

**Body:**

The <b>volume</b> of an object is how much space it takes up. We measure it in cubic centimetres (cm³): one cm³ is a cube 1 cm along each edge.

This box holds 5 cubes along, 4 across and 3 up: 5 × 4 × 3 = <b>60 cm³</b>. For any box, volume = length × width × height. A millilitre (mL) is the same as 1 cm³.

**Changes:** `− balance` · `+ box of 1 cm cubes` · `+ volume working`

**Metrics:** mass = ? · volume = 60 cm³ · density = ?

### Step 4 · Volume of a stone · technique

**Title:** The volume of a lumpy pebble

**Scene:** The box goes. Two measuring cylinders (tall `polygon` tubes, 0–100 mL, a tick every 5 mL and a number every 20 mL; water a blue filled `polygon`). Left, "before": water at 50 mL. Right, "after": the pebble at the bottom and the water at 60 mL. Arrows point to each water level with "50 mL" and "60 mL". On the right a `panel` titled "Pebble": "Before: 50 mL", "After: 60 mL", "$60 - 50 = 10\ \text{mL} = 10\ \text{cm}^3$" (highlighted).

**Body:**

A pebble has no edges to measure. So put water in a <b>measuring cylinder</b>, read the level, then lower the pebble in. The pebble pushes the water up by its own volume.

The water rises from 50 mL to 60 mL. So the pebble's volume is 60 − 50 = <b>10 cm³</b>.

**Callout (tip):** Water curves up at the sides of the tube. Read the level at the bottom of the curve, with your eye level with the water.

**Changes:** `− box` · `+ measuring cylinders, before and after` · `+ pebble working`

**Metrics:** mass = 26 g · volume = 10 cm³ · density = ?

### Step 5 · Same mass · predict

**Title:** Wood and steel with the same mass

**Scene:** The cylinders go. The balance returns (same place). On the left pan a big wooden block (`polygon`, accent) labelled "wood, 100 g"; on the right pan a small steel block (`polygon`, ink) labelled "steel, 100 g". The beam is level. On the right a tank of water (x 545–775, y 230–410, water from y 270), empty. After the reveal the two blocks move into the tank: the wood floats half under the surface, the steel lies on the bottom; the balance pans are empty and still level.

**Body:**

These two blocks balance, so they have the same mass: 100 g each. The wooden block is much bigger.

You drop both blocks into the water. What happens?

After the reveal:

The <b>wood floats</b> and the <b>steel sinks</b>, though they have exactly the same mass. So mass alone does not decide. Size alone does not decide either: the bigger block is the one that floats.

**Changes:** `− cylinders` · `+ balance with wood and steel` · `+ tank` · `~ (after you answer) the blocks drop into the water`

**Metrics:** mass = 100 g · volume = ? · density = ?

**Interaction:** `predict`: "Drop both blocks in water. What happens?" Choices: (a) "both sink: they are equally heavy" (b) "the big wooden block sinks: it is bigger" (c) "the wood floats and the steel sinks" ✔ (d) "both float". Hint for (a): "Equal mass doesn't mean they behave the same. Think of a log and a nail." Hint for (b): "A big log floats on a river. Being big doesn't make something sink." Hint for (d): "Steel is very tightly packed stuff. A steel nail sinks."

### Step 6 · Density · derive

**Title:** Density: mass in each cubic centimetre

**Scene:** The balance goes; the tank stays on the right with the wood floating and the steel on the bottom. Each block gets its size: "200 cm³" beside the wood, "12.7 cm³" beside the steel. At top left, `text` "density = mass ÷ volume". Below it a `panel` titled "Same 100 g": "Wood: $100\ \text{g} \div 200\ \text{cm}^3 = 0.5\ \text{g/cm}^3$", "Steel: $100\ \text{g} \div 12.7\ \text{cm}^3 = 7.9\ \text{g/cm}^3$", "Water: $1\ \text{g/cm}^3$" (highlighted).

**Body:**

The 100 g of wood is spread through 200 cm³. The 100 g of steel is packed into only 12.7 cm³. What matters is <b>how much mass is packed into each cubic centimetre</b>. This is the <b>density</b>.

Density = mass ÷ volume. Wood: 100 g ÷ 200 cm³ = 0.5 g/cm³. Steel: 100 g ÷ 12.7 cm³ = 7.9 g/cm³. The units divide too: g ÷ cm³ gives g/cm³, said "grams per cubic centimetre".

Water's density is 1 g/cm³. Wood is less dense than water, so it floats. Steel is denser, so it sinks.

**Changes:** `− balance` · `+ each block's volume` · `+ density working`

**Metrics:** mass = 100 g · volume = 200 cm³ · density = 0.5 g/cm³ (the wooden block)

### Step 7 · Cut the block · explore

**Title:** Cut the wood: does the density change?

**Scene:** The tank and working go. The wooden block in 3D (`isoBox`, accent, grid of 1 cm cubes), 5 cm wide and 4 cm high, with its length set by the slider (1–10 cm) and labelled. On the right a `panel` titled "This piece": "Length: 10 cm", "Volume: $5 \times 4 \times 10 = 200\ \text{cm}^3$", "Mass: 100 g", "Density: $100 \div 200 = 0.5\ \text{g/cm}^3$" (highlighted). Under the panel: "Every piece floats" in tone `result`.

**Body:**

Saw the block shorter. Drag the slider and watch the mass, the volume and the density.

Half the block has half the volume and half the mass, so mass ÷ volume stays the same: <b>0.5 g/cm³ for every piece</b>. Density belongs to the material, not to the size of the piece. Every piece of this wood floats.

**Callout (warn):** Many people think heavy things sink. Mass doesn't decide; density does. A 30 kg log (0.5 g/cm³) floats, while a 5 g nail (7.9 g/cm³) sinks.

**Changes:** `− tank and working` · `+ wooden block you can cut` · `+ length slider`

**Metrics:** mass = 100 g · volume = 200 cm³ · density = 0.5 g/cm³ (live: 1 cm → 10 g, 20 cm³; 5 cm → 50 g, 100 cm³; density always 0.5 g/cm³)

**Interaction:** `slider`: block length, 1–10 cm in steps of 1 cm (starts at 10 cm). The block, the panel and the mass and volume metrics update live; density stays 0.5 g/cm³.

### Step 8 · Sink or float · insight

**Title:** Compare with water

**Scene:** The block goes. A `table` (x 40): "Material | g/cm³ | In water", rows "cork | 0.24 | floats", "pine wood | 0.5 | floats", "ice | 0.92 | floats", "water | 1.00 | —" (highlighted), "our pebble | 2.6 | sinks", "steel | 7.9 | sinks", "gold | 19.3 | sinks". On the right two `card`s: "less than 1 g/cm³ → floats" (tone `result`) and "more than 1 g/cm³ → sinks" (tone `error`).

**Body:**

Put the densities in a table, from least to most dense. Water sits in the middle at 1.00 g/cm³.

Anything <b>less dense than water floats</b>, and anything denser sinks. Our pebble (26 g ÷ 10 cm³ = 2.6 g/cm³) sinks. Ice (0.92 g/cm³) floats, which is why icebergs float.

**Callout (insight):** A steel ship floats because it is mostly air inside. Its total mass ÷ its total volume is less than 1 g/cm³.

**Changes:** `− wooden block` · `+ table of densities` · `+ the sink-or-float rule`

**Metrics:** mass = 26 g · volume = 10 cm³ · density = 2.6 g/cm³ (the pebble)

### Step 9 · SI units · derive

**Title:** The same densities in kg/m³

**Scene:** The two cards go. The table gains a fourth column "kg/m³": 240, 500, 920, 1000, 2600, 7900, 19,300. On the right a `panel` titled "1 m³ of water": "$1\ \text{m} = 100\ \text{cm}$", "$1\ \text{m}^3 = 100 \times 100 \times 100$", "$= 1\,000\,000\ \text{cm}^3$", "mass $= 1\,000\,000\ \text{g}$", "$= 1000\ \text{kg}$" (highlighted).

**Body:**

The SI unit of density is the kilogram per cubic metre (kg/m³). A cubic metre is a cube 1 m along each edge.

A metre is 100 cm, so a cubic metre holds 100 × 100 × 100 = 1,000,000 cm³. Filled with water, at 1 g in each cm³, that is 1,000,000 g = <b>1000 kg</b>. So water is 1000 kg/m³, and every density in g/cm³ becomes <b>1000 times bigger</b> in kg/m³.

**Changes:** `− sink-or-float cards` · `+ kg/m³ column` · `+ cubic-metre working`

**Metrics:** mass = 1000 kg · volume = 1 m³ · density = 1000 kg/m³ (water)

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The tank from step 1 (log floating, nail on the bottom) on the left, beside a `panel` of rules.

**Body:**

- <b>Mass</b> is how much stuff is in an object; a balance measures it. 1 kg = 1000 g.
- <b>Volume</b> is how much space it takes: length × width × height for a box, or the rise of water in a measuring cylinder. 1 cm³ = 1 mL.
- <b>Density = mass ÷ volume</b>. It belongs to the material, not the size of the piece.
- Less dense than water (1 g/cm³) floats; denser sinks.
- 1 g/cm³ = 1000 kg/m³.

**Callout (next):** Next: powers of ten. How do you write the size of an atom and of a galaxy without a page of zeros?

**Changes:** `− table and working` · `+ log and nail` · `+ recap card`

**Metrics:** mass = 30 kg · volume = 60,000 cm³ · density = 0.5 g/cm³ (the log)

## Recap

- Mass: how much stuff; measured with a balance; 1 kg = 1000 g.
- Volume: how much space; box = length × width × height; odd shapes by water displacement; 1 cm³ = 1 mL.
- Density = mass ÷ volume, in g/cm³ or kg/m³ (× 1000).
- Density, not mass or size, decides sink or float: less than water's 1 g/cm³ floats.

## Practice

1. A box is 4 cm long, 3 cm wide and 2 cm high. What is its volume? — **Answer:** 24 cm³ — _Why:_ 4 × 3 × 2 = 24.
2. The water in a measuring cylinder rises from 40 mL to 55 mL when a stone is lowered in. What is the stone's volume? — **Answer:** 15 cm³ — _Why:_ 55 − 40 = 15 mL, and 1 mL = 1 cm³.
3. That stone has a mass of 39 g. What is its density, and does it sink or float? — **Answer:** 2.6 g/cm³; it sinks — _Why:_ 39 g ÷ 15 cm³ = 2.6 g/cm³, which is more than water's 1 g/cm³.
4. A 2 kg block of candle wax takes up 2200 cm³. Does it float? — **Answer:** yes, about 0.91 g/cm³ — _Why:_ 2 kg = 2000 g, and 2000 g ÷ 2200 cm³ = 0.91 g/cm³, less than 1 g/cm³.
5. A jeweller says a ring is pure gold (19.3 g/cm³). The ring's mass is 38.6 g, and it raises the water in a measuring cylinder from 20.0 mL to 22.0 mL. Is the jeweller right? In kg/m³, what is its density? — **Answer:** yes; 19,300 kg/m³ — _Why:_ volume = 22.0 − 20.0 = 2.0 cm³, density = 38.6 g ÷ 2.0 cm³ = 19.3 g/cm³, and × 1000 gives 19,300 kg/m³.

## Visuals needed

- `measuringCylinder` (new, for kit `physics-2d`): a tall tube with a scale in mL (minor and major ticks, numbers), a water level, optional object at the bottom. Until the kit exists: `polygon` tube and water, `segment` ticks, `text` numbers.
- `tank` (new): a water tank with a surface line, holding floating and sunken objects at depths set by their density. Until the kit exists: `polygon`s.
- `balance`: equal masses on both pans; items drawn as `polygon`s sitting on the pans (pebble, wood block, steel block) and small mass cubes.
- `isoBox` (kit iso-3d): 5 × 4 × 3 box with a cube grid and edge labels; a wooden block 5 × 4 with a length the slider changes.
- `table`: densities with a sink/float column, then a kg/m³ column; `card`s for the rule; `panel`s for working and rules.

## Next up

`powers-of-ten`: densities run from 240 kg/m³ to 19,300 kg/m³, and the world's sizes run much wider; powers of ten let you write the tiny and the huge without strings of zeros.
