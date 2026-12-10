---
id: bearings
module: 08-trigonometry
title: Compass bearings
summary: Give any direction as one three-figure number, and find the way home by turning it around.
level: intermediate
minutes: 9
requires: [heights-and-distances, angle-relationships]
curricula: [IGCSE (Core & Extended), GCSE Maths, IB MYP 4–5, ICSE 9–10 (map reading)]
---

# Compass bearings

## Why this matters

Ships, planes and hikers cannot say "turn left a bit". They need one exact number for a direction. A bearing does this with an angle. With trigonometry, a bearing and a distance also tell you how far north and how far east you have gone.

## Goals

1. Read and write three-figure bearings, measured clockwise from North (ticks at step 2)
2. Split a journey into north and east parts with sin and cos (ticks at step 5)
3. Find a back bearing, and explain why it differs by 180° (ticks at step 7)

## Misconceptions this lesson fixes

- **Bearings are measured anticlockwise from East, like angles on a graph** → the scene shows both and they point in different directions (step 4, warn).
- **"60°" is fine as a bearing** → bearings always use three figures: 060° (step 2).
- **The way back has the same bearing** → the back bearing turns through 180° (step 7).

## Metrics (HUD)

| key   | label   | meaning                    |
| ----- | ------- | -------------------------- |
| brg   | Bearing | direction from the port    |
| north | North   | distance north of the port |
| east  | East    | distance east of the port  |

## Storyboard

Coordinates: stage 800 × 500 px, y up in the maths frame. Port P at stage (250, 380). 1 km = 25 px.

### Step 1 · The voyage · problem

**Title:** Where is the ship now?

**Scene:** `counter` port P (anchor icon) at stage (250, 380). `compass` at P: a north arrow pointing up with N, E, S, W labels. `segment` path from P to S, length 10 km (250 px), heading 60° clockwise from North, so S is at stage (250 + 216.5, 380 − 125) = (466.5, 255). `counter` ship at S. Label on the path: "10 km". `text` q: "north = ? east = ? way home = ?" (tone unknown).

**Body:**

A ship leaves port and sails 10 km. Its captain writes the direction as <b>060°</b>.

How far north and how far east of the port is the ship now? And what direction should it sail to get home?

**Changes:** `+ port` · `+ compass` · `+ 10 km path` · `+ ship`

**Metrics:** brg = 060° · north = ? · east = ?

### Step 2 · What a bearing is · explore

**Title:** Start at North, turn clockwise

**Scene:** The path fades to grey. A `ray` turn starts pointing North from P and sweeps clockwise; an `angle` arc grows with it, label counting up. It pauses at 090° (East), 180° (South), 270° (West), then returns to 060°. Each pause adds a label on the `compass`: "000°", "090°", "180°", "270°".

**Body:**

A <b>bearing</b> is an angle measured from North, turning <b>clockwise</b> (the way clock hands move).

We always write three figures: East is 090°, South is 180°, West is 270°. So "60°" is written <b>060°</b>, which leaves no room for mistakes.

**Callout (concept):** Bearing: start facing North, turn clockwise, write three figures.

**Changes:** `+ sweeping ray with angle` · `+ 000°, 090°, 180°, 270° labels`

**Metrics:** brg = 060° · north = ? · east = ?

### Step 3 · Which way? · predict

**Title:** Where does 135° point?

**Scene:** `compass` alone, larger, centred. Before the reveal, three faint candidate rays: towards NE (045°), SE (135°), SW (225°). After the reveal, the SE ray goes solid with an `angle` arc from North clockwise, label "135°".

**Body:**

Using the rule, which way does a bearing of 135° point?

After the reveal: 90° gets you to East, and 45° more is halfway to South. That is <b>south-east</b>.

**Changes:** `+ three candidate rays` · `~ SE ray confirmed`

**Metrics:** brg = 135° · north = ? · east = ?

**Interaction:** `predict`: Choices: "South-east" (correct) · "North-east" (hint: "North-east is halfway to 090°, which is 045°. Keep turning.") · "South-west" (hint: "South-west is past 180°. You have turned too far.")

### Step 4 · Not like a graph · explore

**Title:** A bearing is not a graph angle

**Scene:** Back to the voyage. On P, two rays: blue `ray` at bearing 060° (60° clockwise from North), and a grey dashed `ray` at 60° anticlockwise from East (as on a graph). The grey one points 30° from North, i.e. bearing 030°. Labels: "bearing 060°" and "graph angle 60° = bearing 030°".

**Body:**

On a graph, angles start at the positive x-axis (East) and turn anticlockwise. Bearings do the opposite: they start at North and turn clockwise.

The same "60" gives two different directions. The ship follows the <b>blue</b> one.

**Callout (warn):** Always start from the North line and turn clockwise. Draw the North arrow first at every point you measure from.

**Changes:** `+ grey graph-angle ray for comparison`

**Metrics:** brg = 060° · north = ? · east = ?

### Step 5 · North and east · derive

**Title:** Split the journey with a right triangle

**Scene:** Grey ray removed. From S, a dashed `segment` goes straight down to the North line through P, meeting it at Q = stage (250, 255). `polygon` tri PQS with right angle at Q. Sides: PQ (along North, green, "north = 5 km"), QS (East direction, orange, "east ≈ 8.66 km"), PS (hypotenuse, "10 km"). `angle` 60° at P between PQ and PS. `panel`: "north = adjacent = 10 × cos 60° = 5 km", "east = opposite = 10 × sin 60° ≈ 8.66 km".

**Body:**

Draw a line from the ship straight across to the North line. This makes a right triangle with the 60° at the port.

From the 60° angle, the North part is <b>adjacent</b> and the East part is <b>opposite</b>. So north = 10 × cos 60° = 5 km and east = 10 × sin 60° ≈ 8.66 km.

**Callout (tip):** For a bearing under 090°, north = distance × cos(bearing) and east = distance × sin(bearing). For other bearings, find the angle with the nearest North or South line first.

**Changes:** `+ right triangle PQS` · `+ panel`

**Metrics:** brg = 060° · north = 5 km · east = 8.66 km

### Step 6 · Going home · explore

**Title:** What bearing takes the ship home?

**Scene:** Triangle fades. A second `compass` appears at S with its own North arrow, parallel to the one at P. `segment` home from S back to P, dashed, with an arrowhead at P. `angle` at S from S's North clockwise round to the line SP, label "?".

**Body:**

To go home, the ship measures a new bearing <b>from where it is</b>. Draw a North arrow at the ship, then turn clockwise until you face the port.

You turn past East and past South, and keep going. How far round is that?

**Changes:** `+ compass at the ship` · `+ path home` · `+ bearing ?`

**Metrics:** brg = ? · north = 5 km · east = 8.66 km

### Step 7 · Why 180° more · prove

**Title:** Parallel North lines give the answer

**Scene:** At S, the clockwise arc is split in two: first part from North to South at S (label "180°", blue), second part from South at S to SP (label "60°", orange). The 60° at P and the 60° at S flash together, joined by a "Z" highlight: the North line at P, the path PS, and the South line at S. `panel`: "North lines at P and S are parallel", "alternate angles: 60° = 60°", "bearing home = 180° + 60° = 240°".

**Body:**

All North lines are <b>parallel</b>. The path crosses the North line at the port and the South line at the ship, making a "Z" shape, so the two marked angles are equal: 60°.

Turning from North to South at the ship is 180°. Then 60° more brings you to the port. So the way home is 180° + 60° = <b>240°</b>.

**Callout (insight):** Back bearing = bearing + 180°. If that is 360° or more, subtract 180° instead.

**Changes:** `~ arc at S split into 180° + 60°` · `+ Z highlight` · `~ bearing ? → 240°`

**Metrics:** brg = 240° · north = 5 km · east = 8.66 km

### Step 8 · Another one · technique

**Title:** Back bearing of 300°

**Scene:** New pair of points A and B with compasses. `segment` from A to B on bearing 300°. `panel`: "300° + 180° = 480° (too big)", "300° − 180° = 120°". `angle` at B from North clockwise to BA, label "120°".

**Body:**

B is on a bearing of 300° from A. What is the bearing of A from B?

Adding 180° gives 480°, which is more than a full turn. So subtract instead: 300° − 180° = <b>120°</b>. Check on the picture: from B, A lies 30° south of East, between 090° and 180°.

**Changes:** `− voyage` · `+ points A and B` · `+ panel`

**Metrics:** brg = 120° · north = – · east = –

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The voyage picture again: compass at P and at S, the 060° and 240° arcs, the right triangle with 5 km and 8.66 km.

**Body:**

- A bearing starts at North and turns clockwise. Always write three figures: 060°, not 60°.
- Draw a North arrow at the point you measure from.
- A right triangle splits a journey: north = d × cos θ, east = d × sin θ (θ from the North line).
- Back bearing = bearing ± 180°, because North lines are parallel.

**Callout (next):** Next: radians, a new way to measure angles using the circle's own radius.

**Changes:** `− A and B` · `+ voyage summary`

**Metrics:** brg = 060° · north = 5 km · east = 8.66 km

## Recap

- A bearing starts at North and turns clockwise. Always write three figures: 060°, not 60°.
- Draw a North arrow at the point you measure from.
- A right triangle splits a journey: north = d × cos θ, east = d × sin θ (θ from the North line).
- Back bearing = bearing ± 180°, because North lines are parallel.

## Practice

1. What is the bearing of due West? — **Answer:** 270° — _Why:_ North to East is 90°, to South 180°, to West 270°, all clockwise.
2. What is the bearing of north-east? — **Answer:** 045° — _Why:_ halfway between 000° and 090°.
3. B is on a bearing of 075° from A. What is the bearing of A from B? — **Answer:** 255° — _Why:_ 075° + 180° = 255°, which is less than 360°.
4. A hiker walks 5 km on a bearing of 040°. How far north and east is she? — **Answer:** about 3.83 km north, 3.21 km east — _Why:_ 5 × cos 40° ≈ 3.83 and 5 × sin 40° ≈ 3.21.
5. A plane flies 200 km on a bearing of 150°. How far south and east of its start is it? — **Answer:** about 173 km south, 100 km east — _Why:_ 150° is 30° short of South, so south = 200 × cos 30° ≈ 173.2 and east = 200 × sin 30° = 100.

## Visuals needed

- `compass` (new): a compass rose placed at any point: North arrow plus N/E/S/W labels, optional bearing labels (000°, 090°…); several can be shown at once and stay parallel.
- `ray`: sweeping ray that turns clockwise from North with a growing `angle` arc and live label in three-figure form.
- `angle`: arc that can be split into two coloured parts (180° + 60°).
- `polygon`: right triangle built from a journey and its North line.
- `segment`: journey and return paths with arrowheads; Z-shape highlight over parallel lines.
- `counter`: port (anchor), ship, points A and B.

## Next up

`radians`: measure angles by wrapping the radius around the circle, the unit that calculus and the unit circle use.
