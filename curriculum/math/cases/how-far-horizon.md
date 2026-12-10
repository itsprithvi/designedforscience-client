---
id: how-far-horizon
module: cases
category: space
uses: [pythagoras-theorem, squares-cubes-and-roots, expanding-brackets]
title: How far away is the horizon?
summary: Stand on a beach and the sea seems to end about 4.65 km away. Find out why, with one right triangle and the size of the Earth.
level: intermediate
minutes: 7
requires: []
---

# How far away is the horizon?

## Why this matters

Look out to sea and the water seems to stop at a line: the horizon. Ships far away sink below it, hull first. How far away is that line, and how much further can you see from a cliff, a tall tower or a plane? A right triangle drawn on the round Earth answers all of it.

## Metrics (HUD)

| key | label      | meaning                              |
| --- | ---------- | ------------------------------------ |
| h   | Eye height | how high your eyes are above the sea |
| R   | Earth      | the Earth's radius, about 6,371 km   |
| d   | Horizon    | how far away the horizon is          |

## Storyboard

### Step 1 · The beach · problem

**Title:** Where does the sea end?

**Scene:** A beach: sand (`polygon`) at bottom left, the sea (`polygon` with a very slightly curved top) reaching to the horizon at y ≈ 200, and sky above. A person (`counter` style person) stands on the sand at left. A dashed line of sight runs from their eye to the horizon, labelled "? km". Far out, a ship's mast and sails show above the horizon, its hull hidden.

**Body:**

You stand on a beach and look out to sea. Your eyes are about 1.7 m above the water. Far away, the sea seems to end at a line called the <b>horizon</b>.

Out there, a ship shows only its mast and sails. Its hull is hidden. How far away is the horizon?

**Changes:** `+ beach and sea` · `+ you` · `+ line of sight "? km"` · `+ ship's mast on the horizon`

**Metrics:** h = 1.7 m · R = ? · d = ?

### Step 2 · The curve · explore

**Title:** The sea curves away

**Scene:** Zoom out: the Earth as a blue disc (`polygon`, centre (250, 300), radius 120), labelled "not to scale". A short tower at the top with "you" at its tip (point P). Your line of sight (`segment`, accent) runs down and just touches the Earth at T, labelled "horizon", then carries on (dashed). Right: "A tangent touches a circle at one point."

**Body:**

The Earth is a ball, so the sea is curved. Your line of sight skims the sea and touches it at one point: the horizon. Beyond it, the sea curves away below your line of sight. That is why the ship's hull is hidden.

A straight line that touches a circle at exactly one point is called a <b>tangent</b>.

**Callout (concept):** A tangent always makes a right angle (90°) with the radius at that point. The radius is the line from the centre to the edge.

**Changes:** `− beach scene` · `+ the Earth (not to scale)` · `+ you on a tower` · `+ line of sight touching at the horizon`

**Metrics:** h = 1.7 m · R = ? · d = ?

### Step 3 · The triangle · derive

**Title:** A right triangle hides in the picture

**Scene:** Same Earth. The radius from the centre C to T (`segment`, labelled "R"), the line from C up to you (labelled "R + h"), the line of sight from you to T (labelled "d") and a right-angle mark at T. The tower is labelled "h". Right: a `panel`: "$d^2 + R^2 = (R + h)^2$".

**Body:**

Join the centre of the Earth, C, to the horizon point T and to you. You get a triangle with a <b>right angle at T</b>, because the line of sight is a tangent.

Its sides are the radius $R$, the distance $d$ to the horizon, and $R + h$, where $h$ is your height above the sea. The longest side, $R + h$, is opposite the right angle. Pythagoras' theorem says $d^2 + R^2 = (R + h)^2$.

**Callout (insight):** The Earth's radius is about 6,371 km. It was first measured with shadows more than 2,000 years ago.

**Changes:** `+ radius CT` · `+ line from C to you` · `+ right-angle mark` · `+ side labels` · `+ panel`

**Metrics:** h = 1.7 m · R = 6,371 km · d = ?

### Step 4 · Expand · derive

**Title:** Open the brackets

**Scene:** Same triangle. The `panel` grows: "$(R + h)^2 = R^2 + 2Rh + h^2$", "$d^2 + R^2 = R^2 + 2Rh + h^2$", "$d^2 = 2Rh + h^2$", "$R = 6371000$ m, $h = 1.7$ m", "$d^2 = 21661400 + 2.89$", "$d \approx 4654$ m $\approx 4.65$ km". The last line highlighted.

**Body:**

Expand the brackets: $(R + h)^2 = R^2 + 2Rh + h^2$. Take $R^2$ from both sides and you are left with $d^2 = 2Rh + h^2$.

Use metres for both: $R$ = 6,371,000 m and $h$ = 1.7 m. Then $d^2 = 21{,}661{,}400 + 2.89$, so $d = \sqrt{21{,}661{,}402.89} \approx 4{,}654$ m. The horizon is only about <b>4.65 km</b> away.

**Callout (warn):** Put $R$ and $h$ in the same unit. If you write $R$ = 6,371 (km) next to $h$ = 1.7 (m), the answer is nonsense.

**Changes:** `~ panel: expand, simplify and work out d` · `~ d label → "4.65 km"`

**Metrics:** h = 1.7 m · R = 6,371 km · d = 4.65 km

### Step 5 · Climb higher · predict

**Title:** From the top of a 100 m cliff

**Scene:** The tower in the diagram grows into a cliff about 59 times as tall (still not to scale). The line of sight touches the Earth further round. Its label reads "d = ?" until the reveal, then "35.7 km".

**Body:**

From 1.7 m up, the horizon is 4.65 km away. Now you stand on a cliff, with your eyes 100 m above the sea. That is about 59 times higher. How far away is the horizon now?

**After the reveal:**

$d = \sqrt{2 \times 6{,}371{,}000 \times 100 + 100^2} \approx 35{,}696$ m, about <b>35.7 km</b>.

That is about 7.7 times further, not 59 times. 7.7 is about $\sqrt{59}$: the distance grows like the <b>square root</b> of the height.

**Changes:** `~ tower 1.7 m → cliff 100 m` · `~ (after the reveal) d = ? → 35.7 km`

**Metrics:** h = 100 m · R = 6,371 km · d = ? (after the reveal: d = 35.7 km)

**Interaction:** `predict`: "From 100 m up, the horizon is about…" Choices: **35.7 km** (correct) · 274 km — hint: "That is 59 × 4.65 km. But d is a square root: 59 times the height does not give 59 times the distance." · 4.75 km — hint: "Put h = 100 into $d^2 = 2Rh + h^2$. Climbing 100 m adds far more than 100 m of view."

### Step 6 · Go higher · explore

**Title:** From a tower, a mountain, a plane

**Scene:** The same diagram; the tower height follows the slider (drawn larger for larger heights, not to scale). Right: a `panel` with the place, the eye height and "d ≈ … km".

**Body:**

Move the slider to stand in different places: on a beach, a 10 m tower, a 100 m cliff, the top of the Burj Khalifa (828 m), the top of Mount Everest (8,849 m) and a plane at 10 km.

From the Burj Khalifa you can see about 103 km. From a plane at 10 km, about 357 km. Each time the height grows 100 times, the distance grows only 10 times.

**Changes:** `~ tower height follows the slider` · `~ panel`

**Metrics:** h and d follow the slider (start: 100 m · 35.7 km) · R = 6,371 km

**Interaction:** `slider` "eye height (m)" with snaps 1.7, 10, 100, 828, 8,849 and 10,000; starts at 100. Values: 1.7 m → 4.65 km; 10 m → 11.3 km; 100 m → 35.7 km; 828 m → 102.7 km; 8,849 m → 335.9 km; 10,000 m → 357.1 km.

### Step 7 · A shortcut · insight

**Title:** $d \approx 3.57\sqrt{h}$

**Scene:** Diagram removed. A `table` (x 150, y 150): "you are…", "h", "d"; rows beach 1.7 m 4.65 km; 10 m tower 10 m 11.3 km; cliff 100 m 35.7 km; Burj Khalifa 828 m 102.7 km; plane 10,000 m 357 km. Above: "$d \approx 3.57\sqrt{h}$ (h in m, d in km)".

**Body:**

$h^2$ is tiny next to $2Rh$ (2.89 against 21,661,400), so you can drop it: $d \approx \sqrt{2Rh}$. With $R$ = 6,371 km and $h$ in metres, this becomes $d \approx 3.57\sqrt{h}$ km.

Try it: from 100 m, $3.57 \times \sqrt{100} = 3.57 \times 10 = 35.7$ km.

**Callout (tip):** Air bends light very slightly downwards, so in real life you can usually see a little further than this.

**Changes:** `− diagram` · `+ rule` · `+ table of heights`

**Metrics:** h = 100 m · R = 6,371 km · d = 35.7 km

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The Earth diagram with the right triangle and its labels "R", "R + h", "d", and "$d^2 = 2Rh + h^2$" at right.

**Body:**

<ul class="takeaways"><li>Your line of sight to the horizon is a tangent, so it meets the radius at a right angle.</li><li>Pythagoras: $d^2 + R^2 = (R + h)^2$. Expand and simplify: $d^2 = 2Rh + h^2$.</li><li>From 1.7 m up the horizon is about 4.65 km away; from 100 m, about 35.7 km.</li><li>Shortcut: $d \approx 3.57\sqrt{h}$ km, with h in metres. 100 times higher, only 10 times further.</li></ul>

<b>Maths used:</b> Pythagoras' theorem, squares and square roots, and expanding brackets.

**Changes:** `− table` · `+ diagram and formula`

**Metrics:** h = 1.7 m · R = 6,371 km · d = 4.65 km

## Visuals needed

- `polygon` beach scene: sand, sea with a slightly curved top, ship's mast and sails above the horizon.
- `polygon` disc for the Earth (not to scale), with a tower `segment` and the tangent line `segment`; tangent point computed in the case file.
- `angle` right-angle mark at the tangent point.
- `panel` and `table` for the working and the heights.
