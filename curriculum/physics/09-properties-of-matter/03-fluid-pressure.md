---
id: fluid-pressure
module: 09-properties-of-matter
title: Pressure in liquids grows with depth
summary: A dam wall is many times thicker at the bottom than at the top. The water explains why, and it doesn't care how much of it there is.
level: intermediate
minutes: 9
requires: [pressure, mass-volume-density]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Pressure in liquids grows with depth

## Why this matters

Dams are built thin at the top and enormously thick at the bottom. Divers' ears hurt a few metres down, and a tap on the ground floor gushes harder than one on the top floor, though both are fed by the same roof tank. All three come from one rule: the deeper you go in a liquid, the bigger the pressure, by an amount you can work out from the depth and the density.

## Goals

1. See that the pressure in a liquid grows steadily with depth (ticks at step 2)
2. Derive $P = \rho g h$ from the weight of the liquid above (ticks at step 3)
3. Know that the pressure depends on depth, not on the shape or amount of liquid (ticks at step 4)
4. Compare liquids by density (ticks at step 5)
5. Add the air's pressure: total pressure $P_0 + \rho g h$ (ticks at step 7)

## Misconceptions this lesson fixes

- **More water means more pressure** → a wide tank, a thin tube and a flared vase, all 0.5 m deep, have the same 4900 Pa at the bottom (step 4).
- **Pressure in a liquid only pushes down** → at any point it pushes equally in every direction, which is why water pushes sideways on a dam (step 6).
- **Pressure grows faster and faster as you go down** → each metre of water adds the same 9800 Pa: the graph is a straight line (step 2).
- **At the surface the pressure is zero** → the air above already presses with about 101 kPa; the water adds to it (step 7).

## Metrics (HUD)

| key   | label           | meaning                                               |
| ----- | --------------- | ----------------------------------------------------- |
| h     | Depth           | how far below the surface, in metres                  |
| rho   | Density         | the liquid's density, in kg/m³                        |
| P     | Liquid pressure | the pressure from the liquid alone, $\rho g h$, in Pa |
| total | Total pressure  | liquid pressure plus the air's 101 kPa                |

Checked numbers (python3), $g = 9.8$ m/s²: water 1000 kg/m³ gives 9800 Pa per metre; 0–10 m → 0, 9800, 19,600, …, 98,000 Pa (3 m: 29,400 Pa). Three vessels 0.5 m deep: $1000 \times 9.8 \times 0.5 = 4900$ Pa. At 20 cm: cooking oil 920 → 1803 Pa; water 1000 → 1960 Pa; sea water 1030 → 2019 Pa (2018.8); mercury 13,600 → 26,656 Pa (13.6 times water). Dam 100 m deep: 20, 40, 60, 80, 100 m → 196, 392, 588, 784, 980 kPa; 980,000 N on 1 m² is the weight of $980{,}000 \div 9.8 = 100{,}000$ kg = 100 tonnes. Sea water 1030 kg/m³: 10, 20, 30, 40 m → 100.9, 201.9, 302.8, 403.8 kPa; with the air's 101 kPa: 202, 303, 404, 505 kPa. Practice: $1000 \times 9.8 \times 5 = 49{,}000$; $13{,}600 \times 9.8 \times 0.76 = 101{,}293$; $200{,}000 \div (1030 \times 9.8) = 19.8$ m; $1000 \times 9.8 \times 12 = 117{,}600$ and $\times 3 = 29{,}400$, ratio 4. Scene scales: dam 3 units per metre (surface y 100, bed y 400); tank 30 units per metre (surface y 90, 10 m at y 390); vessels 300 units per metre; jar 1000 units per metre; sea 8 units per metre (surface y 80).

## Storyboard

### Step 1 · A dam · problem

**Title:** Why is a dam so thick at the bottom?

**Scene:** A dam seen from the side. Ground (`segment`, y 400) across the stage. On the left, water 100 m deep (`rect`, tone `blue`, pale, x 30–380, y 100–400). The dam (`polygon`, tone `muted`): its water face vertical at x 380, 10 m thick at the top (x 380–410, y 100) and 70 m thick at the bottom (x 380–590, y 400). Depth marks inside the water on the left: "0 m", "50 m", "100 m". Three "?" (tone `unknown`) against the wall at 25 m, 50 m and 100 m. On the right a `panel` "The dam": "water 100 m deep", "top: 10 m thick", "bottom: 70 m thick".

**Body:**

A dam holds back a lake 100 m deep. Its concrete wall is only 10 m thick at the top, but <b>70 m thick at the bottom</b>.

Engineers don't waste concrete. The water must push much harder on the bottom of the wall than on the top. <b>How hard does the water push at each depth?</b>

**Changes:** `+ lake and dam` · `+ the question at three depths`

**Metrics:** h = 100 m · rho = 1000 kg/m³ · P = ? · total = ?

### Step 2 · Go deeper · explore

**Title:** Each metre adds the same pressure

**Scene:** The dam goes. Left: a tall tank (`polygon`, open top, x 40–330, y 70–392) of water, surface at y 90, 30 units per metre. A column (`rect`, tone `accent`, dashed edge) 1 m wide (30 units) from the surface down to depth $h$, ending on a 1 m² patch (`segment`, tone `result`). A depth bracket beside it, "3 m". Under the tank: "column of water above 1 m²". Right: `axes` (x 450–740, y 80–340): depth 0–10 m across, pressure 0–100 kPa up, with a `point` for every whole metre down to $h$. A readout under the graph: "3 m down: 29.4 kPa from the water".

**Body:**

Why does pressure grow with depth? Look at a patch of 1 m² under the water. It holds up the whole <b>column of water</b> above it.

Each metre of the column is 1 m³ of water, which has a mass of 1000 kg and weighs $1000 \times 9.8 = 9800$ N. So <b>each metre down adds 9800 Pa</b>. Drag the depth and watch the graph: a straight line.

**Changes:** `− dam` · `+ tank with a column above a 1 m² patch` · `+ graph of pressure against depth` · `+ depth slider`

**Metrics:** h = 3 m · rho = 1000 kg/m³ · P = 29,400 Pa · total = ? (live: 0 m → 0 Pa; 1 m → 9800 Pa; 10 m → 98,000 Pa)

**Interaction:** `slider`: depth, 0–10 m in steps of 1 m (starts at 3 m). The column, the patch, the bracket, the graph's points, the readout and the metrics update live.

### Step 3 · The formula · derive

**Title:** $P = \rho g h$

**Scene:** The graph goes. The tank stays with the column 10 m deep. On the right a `panel` "Liquid above an area $A$": "volume $= A h$", "mass $= \rho A h$", "weight $= \rho A h g$", "$P = \dfrac{\rho A h g}{A} = \rho g h$" (highlighted), "$1000 \times 9.8 \times 10 = 98{,}000$ Pa".

**Body:**

Now do it for any liquid and any patch. A column of area $A$ and height $h$ has volume $Ah$. Its mass is density × volume, $\rho A h$, where $\rho$ (the Greek letter rho) is the density. Its weight is $\rho A h g$.

Pressure is weight ÷ area, and the area <b>cancels</b>: $P = \rho g h$. For water 10 m deep: $1000 \times 9.8 \times 10 = 98{,}000$ Pa, about 98 kPa.

**Callout (tip):** Units: $\text{kg/m}^3 \times \text{m/s}^2 \times \text{m} = \text{kg/(m s}^2)$. A newton is $\text{kg m/s}^2$, so this is $\text{N/m}^2$: pascals.

**Changes:** `− graph and slider` · `+ derivation of $P = \rho g h$`

**Metrics:** h = 10 m · rho = 1000 kg/m³ · P = 98,000 Pa · total = ?

### Step 4 · Shape or depth? · predict

**Title:** Which bottom feels the biggest pressure?

**Scene:** The tank goes. Three open vessels (`polygon`) side by side, each filled with water to the same level, 0.5 m deep (bottoms at y 380, water surface at y 230): a wide tank (x 40–240), a thin tube (x 300–330), and a flared vase, narrow at the bottom and wide at the top (bottom x 440–500, top x 380–560). Labels above: "wide tank", "thin tube", "flared vase". A bracket on the right, "all 0.5 m deep". Under each bottom "? Pa" (tone `unknown`). After the reveal: each becomes "4900 Pa" (tone `result`), and a line above reads "Same depth, same pressure".

**Body:**

Three vessels hold very different amounts of water: a wide tank, a thin tube, and a vase that is wider at the top. The water in each is 0.5 m deep. Which has the biggest pressure on its bottom?

After the reveal:

All three have <b>the same pressure</b>: $1000 \times 9.8 \times 0.5 = 4900$ Pa. In $P = \rho g h$ there is no area and no amount of water, only depth and density.

The wide tank's water is heavier, but it is spread over a bigger bottom. In the vase, the sloping walls hold up the extra water.

**Changes:** `− tank` · `+ three vessels, 0.5 m deep` · `~ (after you answer) all three show 4900 Pa`

**Metrics:** h = 0.5 m · rho = 1000 kg/m³ · P = ? · total = ? (after the answer: P = 4900 Pa)

**Interaction:** `predict`: "Which has the biggest pressure on its bottom?" Choices: (a) "the wide tank: it holds the most water" (b) "the thin tube: the water is squeezed into a small space" (c) "the vase: it is widest at the top, where the water presses down" (d) "all three are the same" ✔. Hint for (a): "More water is heavier, but it also covers a bigger bottom. Weight ÷ area comes out the same." Hint for (b): "Water isn't squeezed by a narrow tube. Work out $\rho g h$ for each." Hint for (c): "The sloping sides of the vase hold up the extra water. Only the depth above the bottom counts."

### Step 5 · Other liquids · explore

**Title:** A denser liquid presses harder

**Scene:** The vessels go. Left: a glass jar (`polygon`, open top, x 120–320, y 150–392) filled with the chosen liquid to y 170 (its colour changes), with a small sensor (`circle`) 20 cm down at y 370 and a bracket "20 cm". Right: a `table` Liquid · Density · Pressure 20 cm down: cooking oil · 920 kg/m³ · 1803 Pa; water · 1000 · 1960 Pa; sea water · 1030 · 2019 Pa; mercury · 13,600 · 26,656 Pa; the chosen row highlighted. Under it the working for the chosen liquid, e.g. "$P = 1000 \times 9.8 \times 0.2 = 1960$ Pa". A `toggle` picks the liquid.

**Body:**

Fill the jar with different liquids and read the pressure 20 cm down. The depth is the same each time, so only the <b>density</b> changes the answer.

Sea water is a little denser than fresh water, so it presses a little harder. Mercury, a liquid metal, is 13.6 times as dense as water, so 20 cm of mercury presses <b>13.6 times as hard</b>: 26,656 Pa.

**Callout (concept):** Double the density, double the pressure; double the depth, double the pressure. $P$ is proportional to both.

**Changes:** `− the three vessels` · `+ jar with a sensor 20 cm down` · `+ table of four liquids` · `+ liquid toggle`

**Metrics:** h = 0.2 m · rho = 1000 kg/m³ · P = 1960 Pa · total = ? (live: oil 920, 1803 Pa; sea water 1030, 2019 Pa; mercury 13,600, 26,656 Pa)

**Interaction:** `toggle`: "Cooking oil", "Water" (starts here), "Sea water", "Mercury". The liquid's colour, the highlighted row, the working and the metrics update.

### Step 6 · Back to the dam · insight

**Title:** Water pushes sideways too

**Scene:** The dam from step 1 again. Arrows (`segment`, arrow at the end, tone `accent`) push on the wall at 20, 40, 60, 80 m, each as long as its pressure, labelled "196 kPa", "392 kPa", "588 kPa", "784 kPa"; the "?"s go. In the water on the left, a small cube (`rect`) with four equal arrows pointing out from it (up, down, left, right), captioned "pushes equally every way". On the right a `panel` "100 m down": "$P = 1000 \times 9.8 \times 100$", "$= 980$ kPa", "980,000 N on each m²", "the weight of 100 tonnes".

**Body:**

The pressure at a point in a liquid pushes <b>equally in every direction</b>: down, up and sideways. So water presses on a dam wall with $\rho g h$ at every depth.

At 20 m that is 196 kPa; at 80 m, four times as much. At the bottom, 100 m down, it is 980 kPa: every square metre of wall is pushed with 980,000 N, the weight of 100 tonnes. That is why the wall <b>grows thicker with depth</b>.

**Callout (warn):** Pressure in a liquid is not a downward push only. A hole in the side of a bucket spurts sideways, and the water under a floating boat pushes up on it.

**Changes:** `− jar and table` · `+ dam again, with pressure arrows on the wall` · `+ a cube pushed every way`

**Metrics:** h = 100 m · rho = 1000 kg/m³ · P = 980 kPa · total = ?

### Step 7 · Diving in the sea · technique

**Title:** Add the air above

**Scene:** The dam goes. Left: the sea (`rect`, tone `teal`, pale, x 20–380, y 80–410) with depth marks "10 m" to "40 m" every 10 m (8 units per metre), and the sky above labelled "air: 101 kPa". A diver (`counter`, person) at the chosen depth. Right: a `panel` "At 20 m": "air: $P_0 = 101$ kPa", "sea: $\rho g h = 1030 \times 9.8 \times 20 = 202$ kPa", "total: $P_0 + \rho g h = 303$ kPa" (highlighted). Under it: "every 10 m of sea adds about one atmosphere".

**Body:**

Even at the surface there is pressure: the air above presses with about <b>101 kPa</b>, one atmosphere. Under water, the water's pressure adds on top: total pressure $P = P_0 + \rho g h$, where $P_0$ is the air's pressure.

Sea water is 1030 kg/m³, so each 10 m adds $1030 \times 9.8 \times 10 \approx 101$ kPa, about one more atmosphere. At 20 m a diver feels 303 kPa, three atmospheres. Take the diver down and watch the total grow.

**Callout (tip):** A pressure gauge, like a tyre gauge, reads only the extra above the air, $\rho g h$. This is called gauge pressure.

**Changes:** `− dam` · `+ sea and diver` · `+ total-pressure working` · `+ depth slider`

**Metrics:** h = 20 m · rho = 1030 kg/m³ · P = 202 kPa · total = 303 kPa (live: 0 m → 0, 101 kPa; 10 m → 101, 202 kPa; 30 m → 303, 404 kPa; 40 m → 404, 505 kPa)

**Interaction:** `slider`: depth, 0–40 m, snaps 0, 10, 20, 30, 40 (starts at 20 m). The diver, the panel and the metrics update live.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The tank of water with the column 10 m deep on the left, beside a `panel` of rules.

**Body:**

- Pressure in a liquid comes from the <b>weight of the liquid above</b>.
- $P = \rho g h$: it grows in step with depth and with density. Water adds 9800 Pa every metre.
- It depends on depth only, <b>not on the shape</b> or the amount of liquid.
- At a point, it pushes <b>equally in every direction</b>, sideways and up too.
- Total pressure = air pressure + liquid pressure: $P = P_0 + \rho g h$, with $P_0 \approx 101$ kPa.

**Callout (next):** Next: if water pushes up on things under it, what happens to a boat? Archimedes' principle.

**Changes:** `− sea and diver` · `+ tank` · `+ recap card`

**Metrics:** h = 10 m · rho = 1000 kg/m³ · P = 98,000 Pa · total = 199 kPa

## Recap

- $P = \rho g h$: depth × density × $g$.
- Same depth, same pressure, whatever the shape.
- Pressure acts equally in all directions at a point.
- Total pressure $= P_0 + \rho g h$; gauges read $\rho g h$.

## Practice

1. What is the pressure from the water 5 m below the surface of a lake? — **Answer:** 49,000 Pa (49 kPa) — _Why:_ $P = \rho g h = 1000 \times 9.8 \times 5 = 49{,}000$ Pa.
2. A swimming pool and a huge lake are both 2 m deep. Compare the water pressure on their bottoms. — **Answer:** the same, 19,600 Pa — _Why:_ $\rho g h$ depends on depth and density only, not on how much water there is.
3. What pressure does a column of mercury 76 cm tall give at its bottom? (Mercury: 13,600 kg/m³.) — **Answer:** about 101,000 Pa (101 kPa) — _Why:_ $13{,}600 \times 9.8 \times 0.76 = 101{,}293$ Pa, about the pressure of the air.
4. A diver's gauge reads 200 kPa (gauge pressure) in the sea (1030 kg/m³). How deep is she? — **Answer:** about 19.8 m — _Why:_ $h = P \div (\rho g) = 200{,}000 \div (1030 \times 9.8) = 19.8$ m.
5. A roof tank's water surface is 12 m above a ground-floor tap and 3 m above a top-floor tap. Find the gauge pressure at each tap, and how many times stronger the ground-floor one is. — **Answer:** 117,600 Pa and 29,400 Pa; 4 times — _Why:_ $1000 \times 9.8 \times 12 = 117{,}600$ Pa; $1000 \times 9.8 \times 3 = 29{,}400$ Pa; $12 \div 3 = 4$.

## Visuals needed

- Dam cross-section: `polygon` wall, `rect` water, `segment` arrows whose length is the pressure, `rect` cube with four arrows.
- Tank (open-topped `polygon`) with a dashed `rect` column above a `segment` patch, and a depth bracket.
- `axes`, `point`: pressure against depth, points added live.
- Three vessels of different shapes (open `polygon`s) with water to the same level; the vase's water is a `polygon` that follows its sloping walls.
- Jar with a liquid whose tone changes, a `circle` sensor, `table` of liquids.
- Sea with depth marks and a `counter` (person) diver; `panel`s for the working and the recap.

## Next up

`buoyancy`: water pushes harder on the bottom of a boat than on its top, and that difference is the upthrust that keeps ships afloat.
