---
id: heights-and-distances
module: 08-trigonometry
title: Angles of elevation and depression
summary: Measure a tree you cannot climb and a boat you cannot reach, with one angle and one distance.
level: intermediate
minutes: 9
requires: [trig-ratios]
curricula: [CBSE 10, ICSE 10, IGCSE Extended, IB MYP 4–5, Common Core HSG-SRT.C.8]
---

# Angles of elevation and depression

## Why this matters

Surveyors find the height of buildings, trees and mountains without climbing them. They measure one distance along the ground and one angle. You already know enough trigonometry to do the same.

## Goals

1. Say what an angle of elevation and an angle of depression are (ticks at steps 2 and 6)
2. Find a height from a distance and an angle of elevation (ticks at step 5)
3. Use the equal elevation and depression angles to find a distance (ticks at step 8)

## Misconceptions this lesson fixes

- **The angle of depression is measured from the vertical (the cliff face)** → the scene shows the horizontal line at eye level and measures down from it (step 6, warn).
- **The answer is the height of the tree** → the triangle stops at eye level, so you must add the eye height (step 5).
- **Walking closer makes the angle smaller** → the predict step shows it grows (step 3).

## Metrics (HUD)

| key    | label    | meaning                          |
| ------ | -------- | -------------------------------- |
| dist   | Distance | ground distance to the object    |
| angle  | Angle    | angle of elevation or depression |
| result | Answer   | the height or distance we want   |

## Storyboard

Coordinates: stage 800 × 500 px. Ground at stage y = 430. 1 m = 9 px for the tree scene. The observer stands at stage x = 120.

### Step 1 · The tree · problem

**Title:** How tall is the tree?

**Scene:** `line` ground across the stage at y = 430. `counter` person at x = 120 (a simple standing figure, eyes 1.5 m = 13.5 px above ground). `counter` tree at x = 390 (trunk plus crown, top at 26.7 m = 240 px above ground, so stage y = 190). `segment` dist along the ground from person to tree base, label "30 m" (tone given). `text` q next to the tree: "height = ?" (tone unknown).

**Body:**

You stand 30 m from the base of a tall tree. You cannot climb it, and you have no tape long enough.

You do have a tool to measure angles. How can one angle tell you the tree's height?

**Changes:** `+ ground` · `+ you` · `+ tree` · `+ 30 m distance`

**Metrics:** dist = 30 m · angle = ? · result = ?

### Step 2 · Look up · explore

**Title:** The angle of elevation

**Scene:** A dashed `line` horizontal from the eyes (stage y = 416.5) to the tree trunk. A `ray` sight from the eyes to the tree top. `angle` elev between the horizontal and the sight line, label "40°". A `counter` clinometer (a protractor with a hanging weight) appears in the person's hand.

**Body:**

Hold your eyes level and look straight ahead: that is the <b>horizontal</b>. Now tilt up to look at the top of the tree. The line from your eye to the top is your <b>line of sight</b>.

The angle you tilt up through, from the horizontal to the line of sight, is the <b>angle of elevation</b>. Here it is 40°.

**Callout (concept):** "Elevation" means "raising up". The angle is always measured from the horizontal.

**Changes:** `+ horizontal at eye level` · `+ line of sight` · `+ 40° angle`

**Metrics:** dist = 30 m · angle = 40° · result = ?

### Step 3 · Walk closer · predict

**Title:** What if you walk closer?

**Scene:** The person slides from 30 m away to 15 m away (stage x = 255). The sight line swings up to stay on the tree top. Before reveal, the angle label shows "?". After reveal: "59°".

**Body:**

You walk from 30 m away to 15 m away, and look at the same treetop.

After the reveal: you have to tilt your head <b>further up</b>. The angle of elevation grows from 40° to about 59°. Closer means steeper.

**Changes:** `~ distance 30 m → 15 m` · `~ angle 40° → 59°`

**Metrics:** dist = 15 m · angle = 59° · result = ?

**Interaction:** `predict`: "Walking closer, the angle of elevation…" Choices: "gets bigger" (correct) · "gets smaller" (hint: "Imagine standing right next to the trunk. Where do you look?") · "stays 40°" (hint: "The tree did not move, but your line of sight did. Watch its slope.")

### Step 4 · Spot the triangle · derive

**Title:** A right triangle is hiding here

**Scene:** Person back at 30 m, angle 40°. A `polygon` tri highlights: eye (0, 0), point on trunk at eye level (30, 0), tree top (30, h). Right-angle box at the trunk point. Sides coloured: adjacent (eye to trunk, "30 m", green), opposite (up the trunk, "h", orange), hypotenuse (sight line, blue, no length). `panel` lines: "know: adjacent = 30", "want: opposite = h", "opposite and adjacent → tan", "tan 40° = h ÷ 30", "h = 30 × tan 40°".

**Body:**

The horizontal, the trunk and the line of sight make a right triangle. From the 40° angle, the ground distance is <b>adjacent</b> and the height above your eyes is <b>opposite</b>.

The ratio that links opposite and adjacent is tangent. So $\tan 40^\circ = \dfrac{h}{30}$, and multiplying both sides by 30 gives $h = 30 \times \tan 40^\circ$.

**Callout (insight):** This works for any object: height above eye = distance × tan(angle of elevation).

**Changes:** `~ person back to 30 m` · `+ highlighted right triangle` · `+ panel`

**Metrics:** dist = 30 m · angle = 40° · result = ?

### Step 5 · Don't forget your eyes · technique

**Title:** Add the eye height

**Scene:** `panel` continues: "tan 40° ≈ 0.839", "h ≈ 30 × 0.839 ≈ 25.2 m", "tree = 25.2 + 1.5 = 26.7 m". A small vertical `segment` from the ground to eye level at the trunk is labelled "1.5 m" and flashes. The "height = ?" label becomes "26.7 m" (tone result).

**Body:**

$h = 30 \times \tan 40^\circ \approx 30 \times 0.839 \approx 25.2$ m. But that is the height <b>above your eyes</b>, because the triangle starts at eye level.

Your eyes are 1.5 m above the ground. So the tree is about 25.2 + 1.5 = <b>26.7 m</b> tall.

**Callout (tip):** Many textbook questions say "ignore the height of the observer". Then the triangle starts at the ground and you add nothing.

**Changes:** `+ eye-height segment 1.5 m` · `~ height ? → 26.7 m`

**Metrics:** dist = 30 m · angle = 40° · result = 26.7 m

### Step 6 · Look down · explore

**Title:** The angle of depression

**Scene:** New scene. `line` sea level at y = 430. `counter` lighthouse at x = 120, top at 50 m (scale 4 px per m: top at stage y = 230). `counter` boat at x = 670 on the sea. A dashed horizontal `line` from the lighthouse top going right. `ray` sight from the top down to the boat. `angle` dep between the horizontal and the sight line, label "20°". The vertical lighthouse wall is drawn in grey with a faint crossed-out angle against it, shown only during the warn callout.

**Body:**

Now you stand at the top of a 50 m lighthouse and look <b>down</b> at a boat. Start with your eyes level, then tilt down to the boat.

The angle you tilt down through, from the horizontal to the line of sight, is the <b>angle of depression</b>. Here it is 20°.

**Callout (warn):** Measure the angle of depression from the horizontal, never from the wall of the lighthouse. The angle against the wall here would be 70°, a different angle.

**Changes:** `− tree scene` · `+ lighthouse, sea and boat` · `+ horizontal and 20° angle of depression`

**Metrics:** dist = ? · angle = 20° · result = ?

### Step 7 · Same angle at the boat · prove

**Title:** Why the boat sees the same angle

**Scene:** A second dashed horizontal `line` along the sea through the boat, parallel to the top one. `angle` elevB at the boat between the sea line and the sight line (looking up at the lighthouse top), label "20°". The two 20° angles flash together; a "Z" shape traces along the two horizontals and the sight line.

**Body:**

The horizontal at the top and the sea level are <b>parallel</b>. The line of sight crosses both of them.

Angles inside a "Z" shape across parallel lines are equal (alternate angles). So the angle of elevation from the boat up to the top is also <b>20°</b>.

**Callout (insight):** Angle of depression from A to B = angle of elevation from B to A.

**Changes:** `+ horizontal through the boat` · `+ 20° at the boat` · `+ Z highlight`

**Metrics:** dist = ? · angle = 20° · result = ?

### Step 8 · How far is the boat? · technique

**Title:** Find the distance

**Scene:** `polygon` tri highlighted: boat, lighthouse base, lighthouse top. From the 20° at the boat: opposite = 50 m (lighthouse, orange), adjacent = d (sea, green, "?"). `panel`: "tan 20° = 50 ÷ d", "d × tan 20° = 50", "d = 50 ÷ tan 20°", "d ≈ 50 ÷ 0.364 ≈ 137 m". The "?" becomes "137 m".

**Body:**

From the boat's 20° angle, the lighthouse is opposite (50 m) and the sea distance d is adjacent. Tangent links them: $\tan 20^\circ = \dfrac{50}{d}$.

Multiply both sides by d, then divide by tan 20°: $d = \dfrac{50}{\tan 20^\circ} \approx \dfrac{50}{0.364} \approx$ <b>137 m</b>.

**Changes:** `+ highlighted triangle` · `~ distance ? → 137 m`

**Metrics:** dist = 137 m · angle = 20° · result = 137 m

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Tree scene (left, small) and lighthouse scene (right, small) side by side, each with its right triangle highlighted.

**Body:**

- Angle of elevation: from the horizontal, up to the line of sight.
- Angle of depression: from the horizontal, down to the line of sight. Never from the vertical.
- Depression from the top = elevation from the bottom (alternate angles).
- Find the right triangle, label sides from your angle, pick the ratio that links known and unknown.
- If the triangle starts at eye level, add the eye height.

**Callout (next):** Next: compass bearings, a way to give directions with angles.

**Changes:** `+ both scenes side by side`

**Metrics:** dist = 137 m · angle = 20° · result = 137 m

## Recap

- Angle of elevation: from the horizontal, up to the line of sight.
- Angle of depression: from the horizontal, down to the line of sight. Never from the vertical.
- Depression from the top = elevation from the bottom (alternate angles).
- Find the right triangle, label sides from your angle, pick the ratio that links known and unknown.
- If the triangle starts at eye level, add the eye height.

## Practice

1. You stand 10 m from a flagpole. The angle of elevation of its top is 50°. Ignoring your height, how tall is the pole? — **Answer:** about 11.9 m — _Why:_ 10 × tan 50° ≈ 10 × 1.192 = 11.92.
2. A building is 20 m tall. You stand 20 m from its base. What is the angle of elevation of the top? — **Answer:** 45° — _Why:_ tan θ = 20 ÷ 20 = 1, and a calculator gives tan 45° = 1 (half a square has equal legs).
3. From the top of an 80 m cliff, the angle of depression of a boat is 25°. How far is the boat from the foot of the cliff? — **Answer:** about 172 m — _Why:_ d = 80 ÷ tan 25° ≈ 80 ÷ 0.4663 ≈ 171.6.
4. The sun is 30° above the horizon. How long is the shadow of a 6 m pole? — **Answer:** about 10.4 m — _Why:_ tan 30° = 6 ÷ s, so s = 6 ÷ 0.5774 ≈ 10.39.
5. From point A, the angle of elevation of a tower top is 30°. You walk 20 m towards the tower and it becomes 60°. How tall is the tower? — **Answer:** about 17.3 m — _Why:_ with x the new distance, h = x × tan 60° = (x + 20) × tan 30°. tan 60° ≈ 1.732 is 3 times tan 30° ≈ 0.577, so 3x = x + 20, x = 10 and h ≈ 10 × 1.732 ≈ 17.3.

## Visuals needed

- `counter`: person (with eye height), tree, lighthouse, boat, clinometer icons.
- `line`: ground/sea, dashed horizontals at eye level.
- `ray`: line of sight that tracks a target point as the observer moves.
- `angle`: elevation and depression arcs measured from a horizontal; a faint "wrong" arc against a vertical for the warn.
- `polygon`: highlighted right triangle hidden inside the scene, with coloured sides.
- `panel`: step-by-step solution lines.
- Z-shape highlight across two parallel lines (can be a `segment` path with a glow).

## Next up

`bearings`: use angles measured clockwise from North to describe directions and positions.
