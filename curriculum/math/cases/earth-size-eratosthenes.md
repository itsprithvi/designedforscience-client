---
id: earth-size-eratosthenes
module: cases
category: space
uses: [angle-relationships, parallel-lines, proportion-and-unitary-method, circles-and-pi]
title: Measuring the Earth with a stick
summary: More than 2,000 years ago, a stick, a well and one shadow showed that the Earth is about 40,000 km round. Follow the reasoning yourself.
level: intermediate
minutes: 7
requires: []
---

# Measuring the Earth with a stick

## Why this matters

Nobody can walk around the Earth with a tape measure. About 2,200 years ago, Eratosthenes measured it anyway, with a stick, a well and a shadow. His reasoning uses only parallel lines, one angle and a proportion, and it still works today.

## Metrics (HUD)

| key   | label          | meaning                                        |
| ----- | -------------- | ---------------------------------------------- |
| dist  | Distance       | how far the stick is from Syene                |
| angle | Shadow angle   | the angle between the stick and the Sun's rays |
| part  | Part of circle | what fraction of a full turn that angle is     |
| circ  | Circumference  | the distance all the way round the Earth       |

## Storyboard

### Step 1 · A stick and a well · problem

**Title:** How big is the Earth?

**Scene:** To scale: the curved ground (`polygon`, part of a circle with centre (400, 1300) and radius 1000) across the bottom. Syene at the top of the curve with a deep well (`rect`, water at the bottom). Alexandria 7.2° round to the left with an upright stick (`segment`) and its tiny shadow. The Sun at top right, "Sun, very far away"; its rays are parallel dashed vertical lines; one goes down the well, one touches the top of the stick. Under the ground between the towns: an `arc` and "800 km". At right: "Earth's circumference = ?" and "(the distance all the way round)".

**Body:**

About 2,200 years ago, a scholar called Eratosthenes lived in Alexandria, in Egypt. He wanted to know how far it is all the way round the Earth. He could not travel round it.

He knew that the town of Syene (today Aswan) lies about 800 km south of Alexandria. On one day each year, at noon, sunlight shone straight down a deep well in Syene. How could a well and a stick measure the whole Earth?

**Changes:** `+ curved ground` · `+ Sun and its rays` · `+ well at Syene` · `+ stick at Alexandria` · `+ "circumference = ?"`

**Metrics:** dist = 800 km · angle = ? · part = ? · circ = ?

### Step 2 · Two shadows · explore

**Title:** Noon in two towns

**Scene:** Two close-up boxes. Left, "Alexandria, noon": sand, an upright stick, parallel Sun rays coming down 7.2° from upright, one through the top of the stick; the shadow on the sand, labelled "shadow"; an `angle` "7.2°" at the top of the stick between the stick and the ray. Right, "Syene, noon": the well with water at the bottom and a vertical ray reaching the water; an upright pole with a ray running along it, labelled "no shadow".

**Body:**

At noon on that day, the Sun was straight overhead in Syene. Its light reached the water at the bottom of the well, and upright poles had no shadow.

At the same moment in Alexandria, an upright stick did cast a short shadow. Eratosthenes measured the angle between the stick and the Sun's rays: <b>7.2°</b>.

**Callout (warn):** Measure the shadow angle from the upright stick, not from the ground. Measured from the ground, the same rays make 82.8°.

**Changes:** `− view of both towns` · `+ close-up of Alexandria with stick, shadow and 7.2°` · `+ close-up of Syene with the well and a pole with no shadow`

**Metrics:** dist = 800 km · angle = 7.2° · part = ? · circ = ?

### Step 3 · Parallel rays · derive

**Title:** The same angle at the centre

**Scene:** The whole Earth (`polygon` disc, centre (250, 290), radius 140), "angles drawn bigger than real" (drawn 21.6° for clarity). A dashed line from the centre up through Syene, "down the well". A dashed line from the centre through Alexandria, carrying on as the stick. The Sun's ray through the top of the stick, parallel to the well line. A faint thick Z along ray → stick line → well line. Two `angle`s "7.2°": at the top of the stick and at the centre.

**Body:**

The Sun is so far away that its rays reach the Earth <b>parallel</b>: they all point the same way. The line down the well points at the centre of the Earth. So does the stick, if you carry it on underground.

The Sun's ray at the stick is parallel to the line down the well. The line along the stick crosses both of them, making a Z shape. Angles in the corners of a Z between parallel lines are <b>alternate angles</b>, and they are equal. So the angle at the centre is also <b>7.2°</b>.

**Changes:** `+ whole Earth (angles drawn bigger)` · `+ lines to the centre` · `+ Z shape` · `+ 7.2° at the centre`

**Metrics:** dist = 800 km · angle = 7.2° · part = ? · circ = ?

### Step 4 · One fiftieth · derive

**Title:** 7.2° out of 360°

**Scene:** A smaller Earth (centre (230, 235), radius 160, true angles) with 50 tick marks round its edge, every 7.2°. The first slice (`sector`, accent) is shaded and labelled "800 km". A `panel` at right: "$360 \div 7.2 = 50$", "7.2° is $\frac{1}{50}$ of a turn", "800 km is $\frac{1}{50}$ of the way round".

**Body:**

A full turn round the centre is 360°. The two towns are 7.2° apart, and $360 \div 7.2 = 50$. So 50 slices like this one fit round the Earth.

The distance round the edge grows in step with the angle. So the 800 km between the towns is <b>$\frac{1}{50}$</b> of the way round.

**Callout (concept):** Arc length and angle are in proportion: twice the angle at the centre means twice the distance round the edge.

**Changes:** `− Z diagram` · `+ Earth cut into 50 slices of 7.2°` · `+ panel`

**Metrics:** dist = 800 km · angle = 7.2° · part = 1/50 · circ = ?

### Step 5 · All the way round · predict

**Title:** How far round the Earth?

**Scene:** Same Earth and ticks. Panel: "50 slices of 800 km", "all the way round = ?". After the reveal, all 50 slices fill in, in alternating colours, and the panel reads "50 slices of 800 km", "$50 \times 800 = 40000$", "about 40,000 km round".

**Body:**

800 km is $\frac{1}{50}$ of the way round the Earth. How far is it all the way round?

**After the reveal:**

50 slices of 800 km each: $50 \times 800 = $ <b>40,000 km</b>. That is the Earth's <b>circumference</b>, the distance all the way round.

Today, satellites measure about 40,075 km round the equator. A stick, a well and careful thinking came remarkably close.

**Changes:** `~ (after the reveal) all 50 slices fill in` · `~ circumference ? → 40,000 km`

**Metrics:** dist = 800 km · angle = 7.2° · part = 1/50 · circ = ? (after the reveal: circ = 40,000 km)

**Interaction:** `predict`: "The Earth is about … all the way round." Choices: **40,000 km** (correct) · 5,760 km — hint: "800 × 7.2 multiplies a distance by an angle. Ask instead: how many 800 km slices fit round the Earth?" · 288,000 km — hint: "800 × 360 would be right if each degree were 800 km. But 800 km covers 7.2°."

### Step 6 · Move the stick · explore

**Title:** Any town will do

**Scene:** An Earth with true angles (centre (210, 270), radius 150). Syene at the top with its well line. A stick further round, its ray, the `arc` of ground between them, the shadow `angle` at the stick and the matching `angle` at the centre (labelled). A `panel`: distance, shadow angle, "360 ÷ angle = n", "n × distance = 40,000 km".

**Body:**

Move the stick further north of Syene. The further away it stands, the bigger its shadow angle. Every 800 km adds 7.2°.

At 4,000 km the angle is 36°, which is $\frac{1}{10}$ of a turn, and $10 \times 4000 = 40000$ km again. Every town gives the same Earth.

**Changes:** `− slices` · `+ Earth with a stick that moves` · `+ panel`

**Metrics:** dist, angle and part follow the slider (start: 800 km · 7.2° · 1/50) · circ = 40,000 km

**Interaction:** `slider` "distance north of Syene (km)" 400–4,000, step 400, starts at 800. Angle = distance ÷ 40,000 × 360°: 400 km → 3.6°, 800 km → 7.2°, 1,200 km → 10.8°, …, 4,000 km → 36°.

### Step 7 · The radius · insight

**Title:** From circumference to radius

**Scene:** The Earth with a radius (`segment`, accent) "r = ?" and "40,000 km round" under it. A `panel`: "$C = 2\pi r$", "$r = 40000 \div (2\pi)$", "$r \approx 6366$ km", "today: about 6,371 km".

**Body:**

The circumference of a circle is $2\pi r$, where $r$ is the radius and $\pi \approx 3.14$. So the Earth's radius is about $40000 \div (2 \times 3.14) \approx$ <b>6,366 km</b>.

Today's value is about 6,371 km. From one shadow, Eratosthenes found the size of the whole planet.

**Callout (tip):** You can try this. Two schools far apart north to south measure noon shadows on the same day. The difference between their two angles plays the part of 7.2°.

**Changes:** `− stick` · `+ radius` · `+ panel`

**Metrics:** dist = 800 km · angle = 7.2° · part = 1/50 · circ = 40,000 km

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The Z diagram from step 3, with a `panel`: "$360 \div 7.2 = 50$", "$50 \times 800 = 40000$ km", "$r \approx 6366$ km".

**Body:**

<ul class="takeaways"><li>The Sun's rays reach the Earth parallel.</li><li>Alternate angles: the shadow angle at Alexandria equals the angle at the Earth's centre, 7.2°.</li><li>7.2° is $\frac{1}{50}$ of 360°, so 800 km is $\frac{1}{50}$ of the way round: $50 \times 800 = 40000$ km.</li><li>Radius: $40000 \div 2\pi \approx 6366$ km.</li></ul>

<b>Maths used:</b> angle relationships and parallel lines (alternate angles), proportion (arc length grows with the angle) and circles and π.

**Changes:** `− radius` · `+ Z diagram with the answer`

**Metrics:** dist = 800 km · angle = 7.2° · part = 1/50 · circ = 40,000 km

## Visuals needed

- `polygon` arcs for the ground and the Earth (a circle drawn as a polygon so it can be partly off the stage or tinted).
- Parallel Sun rays as dashed `segment`s; the well as `rect`s; the stick as a thick `segment`.
- `angle` arcs for the shadow angle and the angle at the centre; a faint thick open `polygon` for the Z.
- `sector`s for the 50 slices of 7.2°, with tick `segment`s round the edge.

## Notes on accuracy

- "About 800 km" and "7.2°" are the classic rounded values; Eratosthenes worked in stadia, whose exact length is not known, and Syene is not exactly due south of Alexandria.
- The Earth is about 40,075 km round the equator and 40,008 km round the poles; its mean radius is about 6,371 km.
