---
id: conic-sections
module: 07-coordinate-geometry
title: Slicing a cone
summary: Tilt a flat cut through a cone and four famous curves appear, all decided by one comparison of angles.
level: intermediate
minutes: 8
requires: [equation-of-a-circle, 3d-shapes-and-nets]
curricula: [CBSE 11, ISC 11, IB DP AA HL, Common Core HSG-GMD.B.4]
---

# Slicing a cone

## Why this matters

Shine a torch straight at a wall and you get a circle of light. Tilt the torch and the circle stretches into an oval, and then into a curve that never closes. The light leaving a torch forms a cone, and the wall slices it. These slices are the paths of planets, thrown balls and comets.

## Goals

1. Build a double cone by spinning a slanted line around an axis (ticks at step 2)
2. Prove that a level slice is a circle (ticks at step 3)
3. Name the four conic sections and predict which one a slice gives by comparing its tilt with the cone's side (ticks at step 8)

## Misconceptions this lesson fixes

- **"A hyperbola is two parabolas back to back"** → its branches straighten out toward two lines; a parabola's never do (step 7).
- **"Any oval or egg shape is an ellipse"** → an ellipse is a specific, perfectly symmetric slice (step 4).
- **"Tilting further only makes the oval longer"** → at one exact tilt the curve stops closing (step 5).

## Metrics (HUD)

| key   | label     | meaning                                        |
| ----- | --------- | ---------------------------------------------- |
| tilt  | Cut tilt  | angle of the cutting plane from horizontal     |
| side  | Cone side | angle of the cone's side from horizontal (60°) |
| curve | Curve     | name of the slice                              |

## Storyboard

### Step 1 · The question · problem

**Title:** Why does the patch of light change shape?

**Scene:** Left: a torch (simple icon) pointing at a wall (`polygon`, light grey). The light beam is drawn as a cone (`isoCone`, translucent yellow) meeting the wall; where they meet, a bright outline labelled "?" (tone `unknown`). A small toggle hint shows the torch tilted three ways, each with a "?" outline.

**Body:**

Point a torch straight at a wall: the lit patch is a circle. Tilt the torch and the patch stretches. Tilt more and one side of the patch runs off forever.

Why does tilting change the shape so dramatically? The answer is in the <b>cone</b> of light.

**Changes:** `+ torch` · `+ light cone` · `+ wall with ? outline`

**Metrics:** tilt = ? · side = ? · curve = ?

### Step 2 · Making a double cone · explore

**Title:** Spin a slanted line

**Scene:** The torch fades. An upright axis line (`line`, dashed). A slanted `line` id `gen` crosses it at point V, making 60° with the horizontal. `gen` spins around the axis (animated), sweeping out a `coneSlice` id `cone` with two cones tip to tip at V (upper and lower), translucent.

**Body:**

Take an upright line, the <b>axis</b>, and a second straight line that crosses it at a point V, slanting at 60° to the horizontal. Spin the slanted line around the axis.

It sweeps out <b>two cones joined at their tips</b>, one above V and one below. Each cone is called a <b>nappe</b>, and V is the <b>vertex</b>. The cone's sides all slope at 60°.

**Changes:** `− torch` · `+ axis` · `+ slanted line` · `+ double cone swept out`

**Metrics:** tilt = ? · side = 60° · curve = ?

### Step 3 · A level cut · prove

**Title:** Why a flat cut makes a circle

**Scene:** A horizontal cutting plane (part of `coneSlice`, translucent blue) cuts the upper nappe above V. The cut outline is highlighted. Inset (2D, right): looking down the axis, the outline with a centre dot on the axis and three radius `segment`s, all labelled "r".

**Body:**

Cut the cone with a flat, level plane (a flat surface, like a sheet of glass). Every point of the cut is at the same height.

The cone was made by spinning, so at one height, every point of its surface is the <b>same distance from the axis</b>. All points at one distance from a centre: that is exactly a circle.

**Callout (concept):** The curves you get by slicing a double cone with a plane are called <b>conic sections</b>, or conics.

**Changes:** `+ level cutting plane` · `+ cut outline` · `+ top-down inset with radii`

**Metrics:** tilt = 0° · side = 60° · curve = circle

### Step 4 · Tilt a little · explore

**Title:** A gentle tilt makes an ellipse

**Scene:** The plane tilts to 30°. The cut outline stretches into an oval that still goes all the way around the upper nappe. Inset shows the flat outline with two lines of symmetry marked.

**Body:**

Tilt the plane a little: here 30°, still <b>less steep than the cone's side</b> (60°). The cut still goes all the way round, so it is a closed curve, but now it is stretched.

This curve is an <b>ellipse</b>. It is not any oval: it has two lines of symmetry and a precise shape you will measure with pins and string soon.

**Changes:** `~ plane tilt 0° → 30°` · `~ outline becomes ellipse`

**Metrics:** tilt = 30° · side = 60° · curve = ellipse

**Interaction:** `slider`: tilt from 0° to 55°; the plane turns, the outline and inset update, curve stays "circle" at 0° and "ellipse" above it.

### Step 5 · The exact match · predict

**Title:** What if the cut is exactly as steep as the side?

**Scene:** The plane tilts to 60°, parallel to one slanted side of the cone (that side is highlighted). Before the reveal, the outline is hidden behind "?". After: an open curve on the upper nappe whose two arms run off the edge of the drawn cone.

**Body:**

Keep tilting until the plane is <b>exactly as steep as the cone's side</b>, 60°. Predict the shape.

After the reveal: the curve no longer closes. Its two arms keep spreading as the cone widens, forever. This curve is a <b>parabola</b>.

**Changes:** `~ plane tilt to 60°` · `+ highlighted cone side` · `~ outline becomes open curve`

**Metrics:** tilt = 60° · side = 60° · curve = parabola

**Interaction:** `predict`: "The cut is exactly as steep as the cone's side. What happens to the curve?" Choices: "A longer closed oval" (hint: "Can the plane ever reach the side it is parallel to?"), "A curve that never closes" (correct), "Two separate pieces" (hint: "Does a plane this steep reach the lower cone?").

### Step 6 · Why it never closes · derive

**Title:** The plane never meets that side

**Scene:** Side view (2D inset): the cone's outline as two crossing lines through V at 60° and 120°; the cutting plane as a line parallel to the right-hand side. Arrows run along both lines, the gap between them labelled "same distance, forever".

**Body:**

Look from the side. The plane runs <b>parallel</b> to one side line of the cone, so the two never meet, however far you go.

To close up, the curve would have to come back round across that side. It never can. So the slice is open. A slightly smaller tilt meets that side far away and closes up: an ellipse. Exactly 60°: parabola.

**Changes:** `+ side-view inset with parallel lines`

**Metrics:** tilt = 60° · side = 60° · curve = parabola

### Step 7 · Steeper still · explore

**Title:** Cutting both cones: the hyperbola

**Scene:** The plane tilts to 75°. It now cuts the upper nappe and the lower nappe. Two open curves appear, one on each. In the inset, the two curves are drawn flat with two dashed crossing lines (asymptotes) that their arms approach.

**Body:**

Tilt <b>steeper than the side</b>, here 75°. The plane now cuts through both cones, so the slice has <b>two separate pieces</b>, called branches. This curve is a <b>hyperbola</b>.

Far out, each arm of a hyperbola gets closer and closer to a straight line, called an asymptote.

**Callout (warn):** A hyperbola is not two parabolas. A parabola's arms keep bending forever; a hyperbola's arms get closer and closer to straight lines.

**Changes:** `~ plane tilt to 75°` · `~ outline becomes two branches` · `+ asymptotes in inset`

**Metrics:** tilt = 75° · side = 60° · curve = hyperbola

### Step 8 · One comparison · insight

**Title:** Compare the cut with the side

**Scene:** Full tilt slider 0° to 90°. A scale bar under it is coloured in bands: 0° (circle), 0°–60° (ellipse), exactly 60° (parabola, a single tick), 60°–90° (hyperbola). The 3D cut and inset update live.

**Body:**

Everything depends on one comparison: the tilt of the cut against the slope of the cone's side.

- Level (0°): <b>circle</b>.
- Less steep than the side: <b>ellipse</b>.
- Exactly as steep: <b>parabola</b>.
- Steeper: <b>hyperbola</b>.

**Callout (tip):** Cuts through the vertex V give a single point, one line or two crossing lines. These are called degenerate conics, the "squashed" cases.

**Changes:** `+ full slider with coloured bands`

**Metrics:** tilt = 30° · side = 60° · curve = ellipse

**Interaction:** `slider`: tilt 0°–90°, snapping exactly to 60° within ±1°; curve name, 3D slice and inset update live.

### Step 9 · Where they live · insight

**Title:** Conics in the real world

**Scene:** Five small tiles: a planet orbit around the Sun (ellipse), a thrown ball's path (parabola), a satellite dish cross-section (parabola), the shadow edge of a lampshade on a wall (hyperbola). A circular ripple in water (circle).

**Body:**

Planets travel in ellipses around the Sun. A thrown ball follows a curve very close to a parabola, and satellite dishes are shaped like parabolas. A lampshade throws hyperbola-shaped edges of light onto a wall.

The ancient Greek mathematician Apollonius named the ellipse, parabola and hyperbola over 2000 years ago.

**Changes:** `+ five example tiles` · `− cone`

**Metrics:** tilt = — · side = — · curve = all four

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The double cone with four cutting planes at 0°, 30°, 60°, 75°, each slice outlined and labelled.

**Body:**

- Spinning a slanted line around an axis makes a <b>double cone</b>.
- A level cut gives a <b>circle</b>: every point is the same distance from the axis.
- Less steep than the side: <b>ellipse</b> (closed). Exactly as steep: <b>parabola</b> (open). Steeper: <b>hyperbola</b> (two branches).
- A hyperbola's arms approach straight lines; a parabola's do not.

**Callout (next):** Next: you can draw a parabola without any cone, using one point and one line.

**Changes:** `− tiles` · `+ cone with four labelled slices`

**Metrics:** tilt = 0°, 30°, 60°, 75° · side = 60° · curve = all four

## Recap

- Conic sections are the curves made by cutting a double cone with a plane.
- Compare the plane's tilt with the cone's side: level → circle; gentler → ellipse; equal → parabola; steeper → hyperbola.
- Ellipses close; parabolas and hyperbolas do not.
- Cuts through the vertex give degenerate cases: a point, a line, or two lines.

## Practice

1. A level plane cuts a cone (not through the vertex). What curve do you get? — **Answer:** a circle — _Why:_ every point at one height is the same distance from the axis.
2. A cone's side slopes at 60°. A plane at 40° cuts it. Which conic is it? — **Answer:** ellipse — _Why:_ 40° is less steep than 60°.
3. Same cone, plane at 60°. Which conic? — **Answer:** parabola — _Why:_ the plane is parallel to the side.
4. Which conic has two separate pieces? — **Answer:** the hyperbola — _Why:_ the plane is steep enough to cut both nappes.
5. A cone's side slopes at 50°. Name the conic for planes at 20°, 50° and 80°. — **Answer:** ellipse, parabola, hyperbola — _Why:_ 20° < 50°, 50° = 50°, 80° > 50°.

## Visuals needed

- **New: `coneSlice`** — an isometric double cone (axis, vertex V, adjustable side angle, default 60°) plus a cutting plane whose tilt (0–90°) and height are bound to props; draws the intersection curve highlighted on the cone and, optionally, a flat 2D inset of the curve (with symmetry lines or asymptotes) and a side-view inset (cone as two crossing lines, plane as one line).
- Sweep animation: a `line` spinning around an axis to generate the cone.
- `isoCone` (torch beam), `polygon` (wall).
- Slider with coloured range bands and a snap point.
- Small illustrative tiles (static drawings) for step 9.

## Next up

`parabola-focus-directrix`: defines the parabola on flat paper with a focus point and a directrix line, and finds its equation.
