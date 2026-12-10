---
id: rainbow-angle
module: cases
category: nature
uses: [refraction, dispersion-and-colour]
title: Why a rainbow is always a circle
summary: Every rainbow is part of a circle, and its centre is always in the same place. Find out where, and why you can never reach its end.
level: beginner
minutes: 6
requires: []
---

# Why a rainbow is always a circle

## Why this matters

Rainbows look like objects hanging in the sky, but they are not. Two ideas from the course explain them: refraction bends light at the surface of each raindrop, and dispersion turns each colour by a slightly different amount. Put the two together with your own position, and the circle and its centre follow.

## Metrics (HUD)

| key    | label      | meaning                                              |
| ------ | ---------- | ---------------------------------------------------- |
| sun    | Sun height | how high the Sun is above the horizon, behind you    |
| red    | Red angle  | how far red light is turned back by a drop           |
| centre | Centre     | where the centre of the bow is (opposite the Sun)    |
| top    | Top of bow | how high the top of the red bow is above the horizon |

## Storyboard

Model for the whole case: the Sun is far away, so its rays are parallel; raindrops are tiny spheres of water. Water indices as in the dispersion lesson: red 1.331, violet 1.343. Rainbow angle $= 4r - 2i$ at the angle of least turning, where $\cos^2 i = (n^2 - 1) \div 3$: red 42.4°, violet 40.6° (python3). Front views (steps 1, 2, 5, 7): ground `rect` (tone `teal`) below the horizon at y 300; the bow is six concentric `arc`s (red outside, violet inside; red and violet at their real angles, the four colours between spaced evenly for the picture), centred on the point opposite the Sun, 5 scene units per degree. Only the part above the horizon is drawn.

### Step 1 · A circle in the sky · problem

**Title:** Why is a rainbow always round?

**Scene:** Front view with the Sun 20° up: ground, the bow (top 22.4° above the horizon), "Sun behind you, 20° up" top-left, "red outside" beside the bow, and "Why a circle? Where is its centre?" (tone `unknown`) above.

**Body:**

Late afternoon, the Sun is low behind you and rain is falling in front of you. A rainbow appears. It is always <b>part of a circle</b>, never a straight band or a wiggle.

Where is the centre of that circle, and why is it round at all?

**Changes:** `+ a rainbow, Sun 20° up behind you` · `+ ? the centre`

**Metrics:** sun = 20° · red = ? · centre = ? · top = ?

### Step 2 · Your guess · predict

**Title:** Where is the centre of the circle?

**Scene:** As step 1. After the reveal: the question goes; a dot at the centre, 20° below the horizon, "your head’s shadow", and a dashed radius (tone `error`) labelled "42°".

**Body:**

The rainbow is made by sunlight bouncing back out of millions of raindrops. Think about where the light comes from and where it goes.

**Interaction:** `predict`

- Question: "Where is the centre of the rainbow’s circle?"
- "At the Sun" — hint: "The Sun is behind you, but the rainbow is in front of you. The centre is on the other side of the sky."
- "Where the rain is heaviest" — hint: "Heavier rain makes the bow brighter, but it doesn’t move it. Walk along and the bow moves with you, so it is not fixed to the rain."
- "At the point exactly opposite the Sun" ✓
- "On the horizon, every time" — hint: "Only when the Sun is right on the horizon. When the Sun is higher, the centre sinks below the horizon by the same angle."

**After the reveal:** "At the point <b>exactly opposite the Sun</b>: the shadow of your own head. Every part of the bow is about 42° from that point, so it is a circle."

**Changes:** `+ (after you answer) the centre and a 42° radius`

**Metrics:** sun = 20° · red = ? · centre = ? · top = ? (after the reveal: red = 42.4° · centre = 20° below · top = 22.4° up)

### Step 3 · One raindrop · derive

**Title:** Each drop turns red light back by 42°

**Scene:** − the sky. One big raindrop (`circle`, tone `blue`, filled) on the right; horizontal sunlight from the left, "sunlight, from behind you". The red ray traced with the real index: "1 bends in", "2 bounces", "3 bends out", leaving down-left "to your eye", with a dashed "back towards the Sun" line and an `arc` "42°". `panel` bottom-left (title "Turned back by"): "red: about 42°", "violet: about 40.6°".

**Body:**

In <i>Prisms, rainbows and colour</i> you saw what one raindrop does. Sunlight bends in, bounces off the back of the drop and bends out again. Bending at a surface is <b>refraction</b>.

Most red light comes out about <b>42°</b> from the line back towards the Sun, violet about 40.6°. Every drop does the same, because every drop is a ball of water.

**Callout (concept):** Light leaves at many angles, but it piles up near 42° for red. That bright edge is what you see as the bow.

**Changes:** `− the sky` · `+ one raindrop` · `+ red turned back by 42°`

**Metrics:** sun = 20° · red = 42.4° · centre = ? · top = ?

### Step 4 · A cone of drops · derive

**Title:** Only drops 42° from your shadow line glow red

**Scene:** − raindrop. Side view, Sun 20° up: ground; you (`counter` person) on the left; two sunlight arrows (tone `given`) "sunlight, 20° up"; a dashed line from your eye "away from the Sun" (20° below level, into the ground); a dashed red line 42° above it ending at a drop, "its red reaches you", with its red ray into your eye; a second drop higher up, "its red passes over you", whose red ray passes above your head; the dashed red line 42° below the shadow line hits the ground at once, "lower half: in the ground"; `arc` "42°" at your eye. `panel` right (title "Every drop at 42°"): "spin the red line round", "the dashed one: a cone", "drops on it: a circle".

**Body:**

Draw a line from the Sun through your head: it points to your head’s shadow. A drop sends red into your eye only if it sits <b>42° from that line</b>. Drops elsewhere send their red above or below you.

All the points 42° from a line make a cone around it, with your eye at the tip. Where the cone meets the rain you see red: <b>a circle</b> around your head’s shadow. Violet comes from a slightly smaller circle, so red is outside.

**Callout (insight):** The lower half of the cone points into the ground. No drops there, so from the ground you see only an arc.

**Changes:** `− raindrop` · `+ side view: you, the line, the 42° cone`

**Metrics:** sun = 20° · red = 42.4° · centre = 20° below · top = ?

### Step 5 · Sun height · explore

**Title:** Raise and lower the Sun

**Scene:** − side view. Front view for the chosen Sun height $e$: the bow centred $e$ degrees below the horizon; a two-headed `segment` (tone `result`) from the horizon to the top of the red bow with its angle ($42.4 - e$); the centre dot "your head’s shadow" while it is on the stage (otherwise "centre: $e$° below the horizon"). Above 42.4°: "No rainbow: the whole circle is below the horizon".

**Body:**

Drag the Sun’s height. The centre of the bow is always as far below the horizon as the Sun is above it, so the top of the bow is $42.4^\circ - $ the Sun’s height.

At sunset the centre is on the horizon and you see a half circle. Once the Sun is higher than about 42°, the whole circle is below the horizon: no rainbow at midday in summer.

**Interaction:** `slider` Sun height (°), 0–50, step 1, start 20. The bow, centre and top update; top = 42.4 − e (none above 42.4).

**Changes:** `− side view` · `+ the bow for any Sun height`

**Metrics:** sun = live · red = 42.4° · centre = live · top = live

### Step 6 · Your own rainbow · insight

**Title:** A full circle, and a rainbow of your own

**Scene:** − slider. "from a plane, rain below you" top-left; six full concentric `circle`s (4 scene units per degree) round a dot "the plane’s shadow".

**Body:**

From a plane, with rain below you, the cone does not hit the ground. Then you can see the <b>whole circle</b>, centred on the plane’s shadow.

The person beside you has a different shadow line, so the light reaching them comes from different drops. Everyone sees their own rainbow.

**Callout (warn):** A rainbow is not an object standing in one place. It is a direction: 42° from your shadow. Walk towards it and it moves with you, so nobody can reach its end.

**Changes:** `− slider` · `+ a full circle seen from a plane`

**Metrics:** sun = 20° · red = 42.4° · centre = plane’s shadow · top = full circle

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Front view, Sun 20° up, with the centre and 42° radius, and a `panel` "red: 42° from your shadow".

**Body:**

- Each raindrop refracts, reflects and refracts sunlight, turning red back by about 42° and violet by about 40.6°.
- Only drops 42° from the line through your head’s shadow send red to your eye: a cone, so a circle.
- The centre is opposite the Sun, as far below the horizon as the Sun is above it.
- Sun higher than about 42°: no bow. From a plane: a full circle.
- Physics used: refraction; prisms, rainbows and colour.

**Callout (insight):** Sometimes a fainter second bow appears outside, at about 51°, with its colours the other way round. It comes from light that bounces twice inside each drop.

**Changes:** `− circle` · `+ the bow and its centre`

**Metrics:** sun = 20° · red = 42.4° · centre = 20° below · top = 22.4° up

## Visuals needed

- Bow: concentric `arc`s clipped at the horizon; raindrop: filled `circle` with rays traced by Snell's law in the case file; side view: `counter` person, dashed `segment`s, `arc` for the angle.
