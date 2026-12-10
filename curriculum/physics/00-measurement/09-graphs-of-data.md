---
id: graphs-of-data
module: 00-measurement
title: From a table of readings to a best-fit line
summary: Hang weights on a spring, plot the readings, spot the odd one out and draw the best-fit line. Then read off a stretch you never measured.
level: beginner
minutes: 9
requires: [errors-and-uncertainty]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# From a table of readings to a best-fit line

## Why this matters

A table of readings is hard to read: the numbers wobble, and the pattern hides. Put them on a graph and the pattern jumps out. One straight line through the points averages out the small errors, shows up a bad reading, and lets you answer questions you never measured.

## Goals

1. Plot readings: what you change goes across, what you measure goes up (ticks at step 2)
2. Spot an anomalous reading and deal with it (ticks at step 4)
3. Draw a line of best fit, not dot to dot (ticks at step 5)
4. Find the gradient of a line, with its units (ticks at step 6)
5. Read a new value from the line (ticks at step 7)

## Misconceptions this lesson fixes

- **Join the dots** → readings carry small errors; a zigzag copies the errors, a best-fit line averages them out (step 3).
- **The line must go through every point, or through the first and last** → no straight line passes through every point; every good reading helps place the line (steps 3, 5).
- **Bend the line to reach an odd point, or rub it out quietly** → check an anomaly by measuring again (step 4).
- **A gradient is a plain number** → it has units: 3 cm for every 100 g (step 6).
- **Every straight-line graph means "double one, double the other"** → only a straight line through (0, 0) does (step 8).

## Metrics (HUD)

| key     | label     | meaning                                       |
| ------- | --------- | --------------------------------------------- |
| mass    | Mass      | the mass hung on the spring, in grams         |
| stretch | Stretch   | how far the spring stretches, in centimetres  |
| per100  | Per 100 g | the extra stretch for every 100 g (the slope) |

Readings (mass in g → stretch in cm): 0 → 0.0, 100 → 3.2, 200 → 5.8, 300 → 11.0 (anomaly; re-measured 9.1), 400 → 12.1, 500 → 14.9. Checked (python3): best line through (0, 0) by least squares: with the four good non-zero readings 13 770 ÷ 460 000 = 0.0299 cm/g; with 9.1 at 300 g, 16 500 ÷ 550 000 = 0.0300 cm/g exactly, so the line ends at (500 g, 15.0 cm). Gaps from the line ending at 15.0 cm: +0.2, −0.2, +0.1, +0.1, −0.1 → 3 above, 2 below, total 0.7 cm. At 14.5 cm: 4 above, the 200 g point on the line, total 1.6 cm; at 15.5 cm: 1 above, 4 below, total 1.6 cm; at 18 cm (start): all 5 below, total 8.9 cm. Gradient: 15 cm ÷ 500 g = 0.03 cm per g = 3 cm per 100 g. 350 g → 0.03 × 350 = 10.5 cm. Total length with a 10 cm spring: 10 + 0.03 × mass, so 400 g → 22 cm. Pendulum curve in step 8: $T = 2\pi\sqrt{L/9.8}$ (1 m → 2.01 s, 4 m → 4.01 s).

## Storyboard

### Step 1 · Stretching a spring · problem

**Title:** How far will 350 g stretch the spring?

**Scene:** Left: a support (`segment`, thick, y 60, x 60–320). Spring A (a zigzag of `segment`s, no weight, 100 units long) at x 120, with `text` "no weight" under it. Spring B at x 250, stretched by "? cm" (drawn 105 units longer, 10 units per cm), with a weight (`polygon` box) labelled "350 g" hanging from it and a bracket (`segment` with arrows) beside the stretch labelled "? cm" (tone `unknown`). Right: a `table` (x 500, y 70) "Mass (g) | Stretch (cm)" with six rows: 0 | 0.0, 100 | 3.2, 200 | 5.8, 300 | 11.0, 400 | 12.1, 500 | 14.9. Under the table: `text` "350 g → ? cm".

**Body:**

Hang weights on a spring and it stretches. Priya hung six different masses and measured the stretch each time, from 0 g up to 500 g.

Her table has no reading for 350 g. <b>How far will 350 g stretch the spring?</b> And does anything in the table look odd to you?

**Changes:** `+ spring with and without a weight` · `+ table of six readings`

**Metrics:** mass = 350 g · stretch = ? · per100 = ?

### Step 2 · Plot the points · explore

**Title:** Each reading becomes a point

**Scene:** The springs go. The table slides right and shrinks (x 560, y 80, columns 100 and 110). On the left, `axes` (x 90–510, y 70–370): mass 0–600 g across in steps of 100, stretch 0–18 cm up in steps of 3. One `point` per reading, appearing as the slider moves; the newest point has dashed guides to both axes and its table row is highlighted.

**Body:**

Put <b>what you change</b> (the mass) across the bottom, and <b>what you measure</b> (the stretch) up the side. Each row of the table becomes one point.

Drag the slider to plot the readings one at a time. Go up from the mass, across from the stretch, and mark the point where they meet.

**Callout (tip):** Pick a scale with even steps that uses most of the graph: here each square is 100 g across and 3 cm up.

**Changes:** `− springs` · `~ table moves right` · `+ axes` · `+ points, one per reading`

**Metrics:** mass = 500 g · stretch = 14.9 cm · per100 = ? (live: the newest reading's mass and stretch)

**Interaction:** `slider`: readings plotted, 1–6 (starts at 6). Points, guides, the highlighted row and the metrics update.

### Step 3 · Which line? · predict

**Title:** How should the line go?

**Scene:** All six points stay, without guides; the table stays. Under the table: `text` "Real readings never" / "sit exactly in a row" (tone `muted`). After the reveal: a faint dashed zigzag joining the points dot to dot (tone `error`, alpha 0.5) with "✗ dot to dot" beside it, and a straight line through (0, 0) and (500, 15) in tone `result` labelled "✓ best fit".

**Body:**

The points nearly make a straight line, but not quite. Each reading has a small error. How should you draw the line?

After the reveal:

Draw <b>one smooth line</b> that follows the trend, with the points scattered on both sides of it. It is called the <b>line of best fit</b>.

Joining dot to dot copies every small error. The best-fit line averages them out.

**Changes:** `− guides` · `~ (after you answer) + a dot-to-dot zigzag and the best-fit line`

**Metrics:** mass = 350 g · stretch = ? · per100 = ?

**Interaction:** `predict`: "Which is the best way to draw the line?" Choices: (a) "join each point to the next, dot to dot" (b) "a straight line through the first and the last points only" (c) "one smooth straight line, with points scattered on both sides" ✔ (d) "a line that passes exactly through every point". Hint for (a): "Every reading has a small error. A zigzag copies the errors; the real rule is smooth." Hint for (b): "That trusts two readings and ignores the other four. Every good reading should help place the line." Hint for (d): "No straight line can do that here: the points don't sit perfectly in a row."

### Step 4 · The odd one out · insight

**Title:** One reading doesn't fit

**Scene:** The zigzag and the line go. A `circle` (tone `error`, dashed) rings the 300 g point, with `text` "anomaly" above it. The point slides down from 11.0 cm to 9.1 cm; a hollow ghost `point` stays at 11.0 cm. The table's 300 g row is highlighted and changes from "11.0" to "11.0 → 9.1". Under the table: `text` "Measured again: 9.1 cm".

**Body:**

The 300 g point is far from the others: 11.0 cm. A reading that doesn't fit the pattern is called an <b>anomaly</b> (an anomalous result). Maybe the weight was still bouncing when Priya read the ruler.

Don't bend the line to reach it, and don't quietly rub it out. Check it: measure again. The new reading is 9.1 cm, right on the trend.

**Callout (warn):** Never pull the line towards one odd point. If you can't measure again, leave the anomaly out of the line, and say that you did.

**Changes:** `+ ring round the 300 g point` · `~ 300 g reading 11.0 → 9.1 cm`

**Metrics:** mass = 300 g · stretch = 9.1 cm · per100 = ?

### Step 5 · Fit the line · explore

**Title:** Drag the line to fit

**Scene:** The ring and ghost go; the anomaly stays as a faint hollow `point` at 11.0 cm. A straight `line` from (0, 0) to a draggable handle (`point`, tone `result`) at 500 g. From each reading a dashed vertical `segment` (gap) runs to the line. The table is replaced by a readout `panel` (x 550, w 220) titled "Gaps": "Above the line: …", "Below the line: …", "Total gap: … cm". At the best place (15 cm at 500 g) the line turns tone `result` and the panel adds "Best fit ✓". Under the graph: `text` "Drag the end of the line" (tone `muted`).

**Body:**

The line starts at (0, 0), because no weight means no stretch. That is a reading too. Drag the other end until the line fits.

A good line has <b>about as many points above as below</b>, and the gaps between the points and the line add up to as little as possible.

**Changes:** `− ring and table` · `+ line with a handle` · `+ gaps from each point` · `+ gap readout`

**Metrics:** mass = 500 g · stretch = 18 cm · per100 = 3.6 cm (live: at the best fit, stretch = 15 cm · per100 = 3.0 cm)

**Interaction:** `drag`: the handle at 500 g moves up and down, 10–18 cm in steps of 0.5 cm (starts at 18 cm). The line, the gaps, the readout and the metrics update. Checked values: 18 cm → all 5 below, total 8.9 cm; 15.5 cm → 1 above, 4 below, total 1.6 cm; 15 cm → 3 above, 2 below, total 0.7 cm (best); 14.5 cm → 4 above, 1 on the line, total 1.6 cm.

### Step 6 · Read the slope · derive

**Title:** How steep is the line?

**Scene:** The gaps, handle and readout go; the best-fit line (tone `result`) stays. A right-angled triangle under the line: a dashed `segment` across from (50 g, 1.5 cm) to (550 g, 1.5 cm) labelled "500 g across", and up from (550 g, 1.5 cm) to (550 g, 16.5 cm) labelled "15 cm up". On the right a `panel` (x 550, w 220) titled "Gradient": "up ÷ across", "= 15 cm ÷ 500 g", "= 0.03 cm per g", "= 3 cm per 100 g" (highlighted).

**Body:**

How steep the line is tells you the rule. Pick two points <b>on the line</b>, far apart. Go across from one and up to the other.

The line rises 15 cm for 500 g across. Divide: 15 cm ÷ 500 g = 0.03 cm per gram, which is <b>3 cm for every 100 g</b>. This steepness is called the <b>gradient</b> (or slope), and it has units.

**Callout (tip):** Use a big triangle and read its corners from the line, not from the readings. Then every reading helps, and small reading errors matter less.

**Changes:** `− gaps, handle and readout` · `+ triangle: 500 g across, 15 cm up` · `+ gradient working`

**Metrics:** mass = 500 g · stretch = 15 cm · per100 = 3.0 cm

### Step 7 · Read off 350 g · predict

**Title:** How far for 350 g?

**Scene:** The triangle goes; the gradient `panel` stays. A dashed vertical `segment` rises from 350 g on the mass axis to the line, and a `text` "350 g" sits by the axis. After the answer: a `point` on the line at (350, 10.5) with dashed guides across to the stretch axis, and `text` "10.5 cm" (tone `result`).

**Body:**

Now answer Priya's question. Go up from 350 g to the line, then across to the stretch axis. Or use the gradient: 3 cm for every 100 g.

After the reveal:

The line gives <b>10.5 cm</b>. With the gradient: 350 g is 3.5 lots of 100 g, and 3.5 × 3 cm = 10.5 cm.

**Callout (insight):** Reading between your readings is safe. Going far beyond them is risky: with 5 kg the spring might stretch out of shape, and the line would no longer be true.

**Changes:** `− triangle` · `+ guide up from 350 g` · `~ (after you answer) + the point at 10.5 cm`

**Metrics:** mass = 350 g · stretch = ? (after the answer: 10.5 cm) · per100 = 3.0 cm

**Interaction:** `input`: "A 350 g mass stretches the spring by about … cm." Answer 10.5, tolerance 0.3. Hint for 9.1: "That is the reading for 300 g. 350 g is halfway between 300 g and 400 g." Hint for 12.1: "That is the reading for 400 g. 350 g is a little less." Any other answer: "Go up from 350 g to the line, then across. Or: 3.5 × 3 cm."

### Step 8 · Shapes of graphs · insight

**Title:** The shape tells you the rule

**Scene:** The big graph and panel go. Three small `axes` side by side (each about 180 wide, y 110–260), each with a title above and two caption lines below:

- **Stretch against mass:** a straight `line` through (0, 0) to (500 g, 15 cm). Caption: "Straight, through (0, 0)" / "proportional".
- **Length against mass:** the same spring, but its whole length (10 cm with no weight): a straight `line` from (0, 10 cm) to (500 g, 25 cm). Caption: "Straight, not through (0, 0)" / "starts at 10 cm".
- **Swing time against string length:** the pendulum `plot` curve from the first lesson, 0–4 m and 0–5 s. Caption: "A curve:" / "a different rule".

**Body:**

The shape of a graph tells you what kind of rule you have. A straight line through (0, 0) means <b>double one, double the other</b>. The stretch does this, so stretch and mass are <b>proportional</b>.

Plot the spring's whole length instead and the line starts at 10 cm. It is still straight, but 200 g doesn't give twice the length of 100 g. The pendulum from the first lesson gave a curve: a different rule again.

**Changes:** `− big graph` · `+ three small graphs: through (0, 0), not through (0, 0), a curve`

**Metrics:** mass = 350 g · stretch = 10.5 cm · per100 = 3.0 cm

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The big graph returns with the six readings (300 g at 9.1 cm) and the best-fit line, beside a `panel` of rules (x 530, w 245).

**Body:**

- Plot <b>what you change across</b> and <b>what you measure up</b>. Each reading is one point.
- Draw <b>one smooth line of best fit</b>, with points on both sides. Never join the dots.
- An <b>anomaly</b> is a reading that doesn't fit. Measure it again; don't bend the line to it.
- The <b>gradient</b> is up ÷ across, with units: 15 cm ÷ 500 g = 3 cm per 100 g.
- Read new values from the line: 350 g → 10.5 cm. A straight line through (0, 0) means proportional.

**Callout (next):** Next, in the Motion module: where is something? Position, distance and displacement.

**Changes:** `− small graphs` · `+ best-fit graph` · `+ recap card`

**Metrics:** mass = 350 g · stretch = 10.5 cm · per100 = 3.0 cm

## Recap

- What you change goes across; what you measure goes up.
- Line of best fit: one smooth line, points on both sides; never dot to dot.
- Anomaly: re-measure it; never bend the line to it.
- Gradient = up ÷ across, with units.
- Straight through (0, 0) → proportional; read values between your readings from the line.

## Practice

1. You hang different masses on a spring and measure the stretch. Which goes along the bottom (x-axis)? — **Answer:** the mass — _Why:_ the mass is what you change; the stretch is what you measure, so it goes up the side.
2. A best-fit line goes through (0 g, 0 cm) and (400 g, 10 cm). What is its gradient? — **Answer:** 2.5 cm per 100 g (0.025 cm per g) — _Why:_ 10 cm ÷ 400 g = 0.025 cm per g, and 100 × 0.025 cm = 2.5 cm.
3. Readings for 100, 200, 300, 400 and 500 g: 2.0, 4.1, 7.5, 7.9 and 10.1 cm. Which reading is the anomaly? — **Answer:** 7.5 cm at 300 g — _Why:_ the others rise by about 2 cm per 100 g (2, 4, 6, 8, 10), so 300 g should give about 6.0 cm, not 7.5 cm.
4. Priya's spring stretches 3 cm for every 100 g. How far does 250 g stretch it? — **Answer:** 7.5 cm — _Why:_ 250 g is 2.5 lots of 100 g, and 2.5 × 3 cm = 7.5 cm.
5. The same spring is 10 cm long with no weight. You plot its whole length against mass. Where does the line meet the length axis, and how long is the spring with 400 g? — **Answer:** at 10 cm; 22 cm — _Why:_ with 0 g it is 10 cm long; 400 g adds 4 × 3 cm = 12 cm, so 10 cm + 12 cm = 22 cm. The line is straight but doesn't pass through (0, 0).

## Visuals needed

- `spring` (kit `physics-2d`): a coil between two points that stretches. Until it exists: a zigzag of `segment`s with fixed ids, so it stretches between steps.
- `table`: readings, with a highlighted row and a changed cell.
- `axes` + `point`: readings as points (hollow for the old anomaly), with guides for the newest one.
- `plot`: the dot-to-dot zigzag; the pendulum curve in the small third graph.
- `line`: the best-fit line through (0, 0) with a draggable `point` handle at 500 g; small lines in step 8.
- `segment`: dashed gaps from each point to the line; the gradient triangle; the guide up from 350 g.
- `circle`: a dashed ring round the anomaly.
- `panel`: gap readout; gradient working; recap rules.

## Next up

`position-and-distance`: Module 01 starts measuring motion; distance-time graphs there use the same skills: plot readings, draw the line, read its gradient.
