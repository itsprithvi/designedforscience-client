---
id: the-cartesian-plane
module: 07-coordinate-geometry
title: The Cartesian plane
summary: Two number lines, one crossing the other, and suddenly every spot on a page has its own address.
level: intermediate
minutes: 8
requires: [negative-numbers]
curricula: [CBSE 9, ICSE 9, IGCSE, IB MYP 1, Common Core 5.G.A.1, Common Core 6.NS.C.8]
---

# The Cartesian plane

## Why this matters

You have hidden a treasure on a flat map and want to tell a friend exactly where it is, using only numbers. One number is not enough. Two numbers, read in the right order, are. This idea is behind maps, screens, games and every graph you will ever draw.

## Goals

1. Explain why one number can only fix a spot on a line, and two numbers fix a spot on a flat surface (ticks at step 3)
2. Read and plot a point $(x, y)$: across first, then up or down (ticks at step 4)
3. Use negative coordinates and name the four quadrants (ticks at step 7)

## Misconceptions this lesson fixes

- **"(2, 3) and (3, 2) are the same point"** → both are plotted; they land in different places (step 5).
- **"Negative numbers can't be positions"** → the axes are number lines, so they already run below zero (step 6).
- **"A point like (0, 3) has no x"** → its x is 0, so it sits on the y-axis (step 8).

## Metrics (HUD)

| key  | label  | meaning                               |
| ---- | ------ | ------------------------------------- |
| x    | Across | the x-coordinate of the current point |
| y    | Up     | the y-coordinate of the current point |
| quad | Where  | quadrant name, or which axis it is on |

## Storyboard

### Step 1 · The question · problem

**Title:** How do you tell someone exactly where a spot is?

**Scene:** A square map (`grid`, id `map`, 10 × 10 light cells, no numbers) filling the left of the stage. A treasure mark (`point`, id `t`, shape ✕, tone `unknown`) sits 3 cells left of the map's centre and 2 cells above it. `text` id `q` above the map: "Where is the ✕? Use only numbers."

**Body:**

You buried a treasure at the ✕. Your friend has the same map but cannot see your ✕.

You may only send <b>numbers</b>. Which numbers would let your friend find the exact spot?

**Changes:** `+ map` · `+ treasure mark` · `+ question`

**Metrics:** x = ? · y = ? · quad = ?

### Step 2 · One line · explore

**Title:** One number works on a line, but not on a map

**Scene:** A horizontal `numberLine` id `xLine` from −5 to 5 is laid across the middle of the map. A `dot` id `p1` sits at 3 on the line, label "3". Three faint `point`s (ids `g1`, `g2`, `g3`) appear directly above and below 3, at 1, 2 and 3 cells off the line, each with a "?" label. The ✕ is unchanged.

**Body:**

A number line (a straight line with numbers evenly spaced along it) lets one number pick one place. "3" means the dot at 3.

But on a map, "3" could be any of these spots above or below the line. <b>One number is not enough</b> on a flat surface.

**Changes:** `+ horizontal number line` · `+ dot at 3` · `+ three possible spots`

**Metrics:** x = 3 · y = ? · quad = ?

### Step 3 · Two lines · derive

**Title:** Why two numbers are enough

**Scene:** `g1`–`g3` fade out. A vertical `numberLine` id `yLine` from −5 to 5 is added, crossing `xLine` at 0 on both lines. The crossing gets a `point` id `o`, label "O (0, 0)". The `grid` now becomes `axes` id `ax` (x from −5 to 5, y from −5 to 5, 1 unit per cell, ticks labelled). Dashed guide `segment`s run from the ✕ straight down to the x-axis (lands at −3) and straight across to the y-axis (lands at 2).

**Body:**

Add a second number line going <b>up</b>, crossing the first at 0. The flat line is the <b>x-axis</b>; the upright one is the <b>y-axis</b>. They meet at the <b>origin</b>, the point where both numbers are 0.

Now drop a line from the ✕ straight down to the x-axis: it lands on −3. Slide across to the y-axis: it lands on 2. Every spot gets <b>exactly one</b> "across" number and <b>exactly one</b> "up" number, and no two spots share both. So two numbers always fix one spot.

**Callout (concept):** The two crossing number lines make the <b>Cartesian plane</b>, named after René Descartes, who used this idea in 1637.

**Changes:** `+ vertical number line (y-axis)` · `~ map becomes axes` · `+ origin O` · `+ guide lines from ✕`

**Metrics:** x = −3 · y = 2 · quad = ?

### Step 4 · Reading a point · technique

**Title:** Across first, then up

**Scene:** The ✕ and its guides dim. A new `point` id `p` appears at (3, 2), tone `given`. A `jump` from O to (3, 0) labelled "3 across", then a `jump` from (3, 0) up to (3, 2) labelled "2 up". `text` beside the point: "(3, 2)".

**Body:**

We write a spot as two numbers in brackets: <b>(across, up)</b>. The pair is called its <b>coordinates</b>.

The first number is the <b>x-coordinate</b>: how far across from the origin. The second is the <b>y-coordinate</b>: how far up. To plot (3, 2), start at O, walk 3 across, then 2 up.

**Callout (tip):** One way to remember: you walk along the corridor before you go up the stairs. Across, then up.

**Changes:** `+ point (3, 2)` · `+ two walking arrows`

**Metrics:** x = 3 · y = 2 · quad = ?

### Step 5 · Does order matter? · predict

**Title:** Is (2, 3) the same as (3, 2)?

**Scene:** Point `p` at (3, 2) stays, label "(3, 2)". A second `point` id `p2` with label "(2, 3)?" is hidden until the reveal, then appears at (2, 3) with its own two walking `jump`s (2 across, 3 up). Both are drawn in different tones.

**Body:**

Same two numbers, different order. Do they land on the same spot?

After the reveal: no. (2, 3) is 2 across and 3 up. (3, 2) is 3 across and 2 up. <b>Swapping the numbers moves the point.</b>

**Callout (warn):** The most common mistake is reading the up number first. Always: x first (across), y second (up or down). Alphabetical order helps: x comes before y.

**Changes:** `+ point (2, 3)` · `+ its walking arrows`

**Metrics:** x = 2 · y = 3 · quad = ?

**Interaction:** `predict`: "Are (2, 3) and (3, 2) the same point?" Choices: "Yes, same numbers" (hint: "Walk them both. How far across is each one?"), "No, they are different points" (correct), "Only if the grid is square" (hint: "The grid's shape doesn't change which number means across.").

### Step 6 · Below zero · explore

**Title:** Left and down use negative numbers

**Scene:** `p` and `p2` dim. The ✕ returns at (−3, 2), now labelled "(−3, 2)", tone `result`. Two more `point`s appear one by one: (−2, −3) and (3, −2), each with walking arrows (left arrows and down arrows in a different colour from right/up).

**Body:**

The axes are number lines, so they already go below zero. A negative x means walk <b>left</b>. A negative y means walk <b>down</b>.

Your treasure is at <b>(−3, 2)</b>: 3 left, then 2 up. Send your friend those two numbers, in that order, and they will dig in exactly the right place.

**Changes:** `~ ✕ labelled (−3, 2)` · `+ point (−2, −3)` · `+ point (3, −2)`

**Metrics:** x = −3 · y = 2 · quad = ?

**Interaction:** `drag`: the learner drags a point anywhere on the grid (snaps to whole numbers); the label and the metrics x, y update live.

### Step 7 · Four rooms · explore

**Title:** The axes cut the plane into four quadrants

**Scene:** The four regions get light tints and Roman-numeral labels: I top-right, II top-left, III bottom-left, IV bottom-right (anticlockwise from top-right). A small `table` id `signs` appears at the right: I (+, +), II (−, +), III (−, −), IV (+, −). The points (3, 2), (−3, 2), (−2, −3), (3, −2) sit one in each quadrant.

**Body:**

The two axes split the plane into four parts called <b>quadrants</b>. They are numbered I, II, III, IV, going anticlockwise from the top right.

You can tell the quadrant from the signs alone. In quadrant II, x is negative and y is positive, like the treasure at (−3, 2).

**Changes:** `+ quadrant tints and labels` · `+ signs table`

**Metrics:** x = −3 · y = 2 · quad = II

### Step 8 · On the axes · insight

**Title:** When one coordinate is 0

**Scene:** Quadrant tints fade. Two `point`s appear: (0, 3) on the y-axis and (4, 0) on the x-axis, each labelled. Their walking arrows show "0 across, 3 up" and "4 across, 0 up".

**Body:**

The point (0, 3) means 0 across, 3 up. It sits <b>on the y-axis</b>. The point (4, 0) sits on the x-axis.

Points on an axis belong to no quadrant. And the origin is the point (0, 0), where everything starts.

**Changes:** `+ point (0, 3)` · `+ point (4, 0)` · `− quadrant tints`

**Metrics:** x = 0 · y = 3 · quad = on the y-axis

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Axes with the points (3, 2), (2, 3), (−3, 2) as the ✕, and the origin. `text` id `rule`: "(x, y) = (across, up)".

**Body:**

- Two crossing number lines make the <b>Cartesian plane</b>; they meet at the <b>origin</b> (0, 0).
- A point is written <b>(x, y)</b>: across first, then up.
- Negative x means left; negative y means down.
- Swapping the numbers moves the point: (2, 3) ≠ (3, 2).
- The axes split the plane into four <b>quadrants</b>, I to IV, anticlockwise.

**Callout (next):** Next: if two friends stand at two points, where exactly is halfway between them?

**Changes:** `− extra points` · `+ rule text`

**Metrics:** x = −3 · y = 2 · quad = II

## Recap

- A point's address is $(x, y)$: across first, then up.
- The origin is $(0, 0)$; negative x is left, negative y is down.
- $(a, b)$ and $(b, a)$ are different points unless $a = b$.
- Quadrants I, II, III, IV go anticlockwise from the top right: $(+,+), (−,+), (−,−), (+,−)$.
- A point with a 0 coordinate lies on an axis.

## Practice

1. Start at the origin, go 4 right and 1 up. What are the coordinates? — **Answer:** $(4, 1)$ — _Why:_ across 4 is x, up 1 is y.
2. Which quadrant is $(−5, 2)$ in? — **Answer:** II — _Why:_ x negative, y positive is top-left.
3. Where does the point $(0, −6)$ lie? — **Answer:** on the y-axis, 6 below the origin — _Why:_ x = 0 means no movement across.
4. Start at $(2, 3)$. Move 5 left and 4 down. Where are you? — **Answer:** $(−3, −1)$ — _Why:_ $2 − 5 = −3$ and $3 − 4 = −1$.
5. A rectangle has corners at $(1, 1)$, $(5, 1)$ and $(5, 3)$. Where is the fourth corner? — **Answer:** $(1, 3)$ — _Why:_ it needs the same x as $(1, 1)$ and the same y as $(5, 3)$.

## Visuals needed

- `grid`: plain 10 × 10 map that can morph into `axes` (same cells become unit squares).
- `numberLine`: horizontal and vertical orientation; vertical one rotates in on top of the horizontal one.
- `axes`: −5..5 on both axes, unit grid, optional quadrant tints with labels I–IV.
- `point`: shapes dot and ✕; label in "(x, y)" form; snap-to-grid drag.
- `jump`: straight-ish arrows along the grid (horizontal then vertical), coloured by direction (right/up vs left/down).
- `table`: 4-row signs table.

## Next up

`midpoint`: once points have addresses, you can calculate new points from them, starting with the spot exactly halfway between two.
