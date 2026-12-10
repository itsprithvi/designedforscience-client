---
id: why-astronauts-float
module: cases
category: space
uses: [universal-gravitation, centripetal-force, free-fall]
title: Gravity on the space station
summary: Astronauts float in the space station, yet Earth's gravity up there is almost as strong as on the ground. They float because they are falling, all the time, and missing.
level: intermediate
minutes: 7
requires: []
---

# Gravity on the space station

## Why this matters

Videos of astronauts floating make many people think there is no gravity in space. There is plenty: the floating comes from falling. Three ideas from the course, the inverse-square law, free fall and centripetal force, explain why the station never lands.

## Metrics (HUD)

| key | label         | meaning                               |
| --- | ------------- | ------------------------------------- |
| g   | Gravity there | the pull on each kilogram at 408 km   |
| v   | Speed         | the station's sideways speed          |
| T   | One lap       | how long one orbit of the Earth takes |

## Storyboard

Pictures: the Earth to scale, a filled `circle` (tone `blue`) of radius 150 units = 6371 km, centre (230, 235), "drawn to scale" bottom left. The space station is a small `rect` with two solar-panel `segment`s (tone `teal`) 408 km up, 159.6 units from the centre, labelled "space station, 408 km up". The inside of the station is a large `rect` on the right ("inside the station") with an astronaut (`person` counter, tilted), a pen (`segment`, tone `accent`) and bathroom scales (`rect`). Pulls and accelerations are arrowed `segment`s (tone `error`, 6 units per m/s²); the sideways speed is an arrow (tone `blue`).

Numbers (python3): $g = 9.8 \times (6371 \div 6779)^2 = 8.66$ m/s², 88% of 9.8. $v = \sqrt{g r} = \sqrt{8.66 \times 6\,779\,000} = 7660$ m/s = 27 600 km/h; lap $2\pi r \div v = 5560$ s ≈ 93 min (92.7); 86 400 ÷ 5560 = 15.5 laps a day. A 60 kg astronaut: 588 N on the ground, 520 N there. Sideways launch from 6779 km, ignoring air, with $k = v^2/v_c^2$: path $r(\varphi) = r_0 k \div (1 + (k-1)\cos\varphi)$. It lands 620, 1400, 2900, 5280 and 13 220 km away (along the ground) at 2, 4, 6, 7 and 7.5 km/s; at 7.66 km/s it circles; at 7.9 km/s it swings out to 1329 km up on the far side.

### Step 1 · Floating · problem

**Title:** Is there no gravity up there?

**Scene:** Left: the Earth and the station to scale, "g = ?" (tone `unknown`) under the station. Right: inside the station, the astronaut floating and a pen hanging in the air.

**Body:**

The International Space Station circles the Earth about <b>408 km</b> up. Inside it, astronauts float, and a pen they let go of hangs in the air.

Is there no gravity up there? How strong is the Earth's pull at 408 km, and why do they float?

**Callout (concept):** Drawn to scale, 408 km is a thin sliver above the Earth: the Earth's radius is 6371 km.

**Changes:** `+ the Earth and the station, to scale` · `+ inside the station` · `+ g = ?`

**Metrics:** g = ? · v = ? · T = ?

### Step 2 · Your guess · predict

**Title:** Why do astronauts float?

**Scene:** As step 1.

**Body:**

The station is 408 km up and moving fast. The astronauts float inside it.

**Interaction:** `predict`

- Question: "Why do the astronauts float?"
- "There is no gravity in space" — hint: "Gravity reaches far into space: it holds the Moon in its orbit, 384 000 km away. The station is only 408 km up."
- "They are too far away for Earth's pull to matter" — hint: "408 km is small next to the Earth's 6371 km radius. The next step works out how strong the pull is."
- "There is no air up there to push them down" — hint: "Air doesn't hold you on the ground; gravity does. In a room with the air pumped out, you would still fall."
- "They and the station are falling together" ✓

**After the reveal:** "<b>They are falling</b>, all the time, and so is the station around them. Nothing pushes them against the floor, so they float. The next steps show how strong the pull is, and why they never land." A pull arrow appears on the station, labelled "falling".

**Changes:** `~ (after you answer) + the pull on the station`

**Metrics:** g = ? · v = ? · T = ?

### Step 3 · Gravity at 408 km · derive

**Title:** How strong is gravity up there?

**Scene:** − inside the station. The pull arrow on the station, "8.7 m/s²". Right: `panel` (title "Inverse square"): "ground: 6371 km, 9.8 m/s²", "station: $6371 + 408 = 6779$ km", "$g = 9.8 \times (6371 \div 6779)^2$", "$= 9.8 \times 0.883 \approx 8.7$ m/s²", "88% of the pull on the ground".

**Body:**

Newton's law of gravitation: the pull falls with the square of the distance from the Earth's centre. On the ground you are 6371 km from the centre. In the station you are 6371 + 408 = 6779 km away.

$g = 9.8 \times (6371 \div 6779)^2 = 9.8 \times 0.883 \approx$ <b>8.7 m/s²</b>. The pull is still 88% as strong as on the ground.

**Callout (warn):** Astronauts don't float because there is no gravity. A 60 kg astronaut is pulled down with about $60 \times 8.66 \approx 520$ N up there, against 588 N on the ground.

**Changes:** `− inside the station` · `+ the pull on the station` · `+ $g$ worked out`

**Metrics:** g = 8.7 m/s² · v = ? · T = ?

### Step 4 · Falling together · insight

**Title:** Everything inside falls together

**Scene:** − panel. The Earth and station with its pull arrow; inside the station again, with equal downward arrows on the astronaut, the pen and the station's wall, "all fall at 8.7 m/s²" (tone `error`) and "scales: 0 N" below.

**Body:**

In free fall everything speeds up downwards at the same rate, whatever its mass. The station, the astronaut and the pen all fall at 8.7 m/s².

They keep pace with each other, so the floor never pushes up on the astronaut. With no push from a floor or a seat, she feels <b>weightless</b>, though the Earth still pulls her.

**Callout (concept):** Bathroom scales measure the push between you and the floor. In a lift whose cable has snapped, or in the station, that push is zero, so the scales read 0 N.

**Changes:** `− panel` · `+ inside the station` · `+ equal falling arrows`

**Metrics:** g = 8.7 m/s² · v = ? · T = ?

### Step 5 · Fall, but miss · explore

**Title:** Newton's cannon: fall, but miss

**Scene:** − inside the station. The Earth and station, and the path (dashed open `polygon`, tone `accent`) of something fired sideways from the station, with a dot where it lands. Right: `panel` (title "Fire it sideways"): "sideways speed: … km/s", then "falls straight down" / "lands … km away" / "falls all the way round", then "it hits the ground" / "it is in orbit, 408 km up" / "swings out to 1330 km up".

**Body:**

So why doesn't the station hit the ground? It also moves sideways, very fast. Fire something sideways from 408 km up and drag its speed (ignore the thin air up there).

Slow, it soon lands. Faster, it lands further away, because the Earth curves away beneath it. At about 7.66 km/s the ground curves away as fast as it falls: it <b>falls all the way round</b>.

**Interaction:** `slider` sideways speed, 0 to 7.9 km/s, snapping to 0, 2, 4, 6, 7, 7.5, 7.66 and 7.9; start 4. The path, the panel and the speed metric update. Paths are the exact conic for that launch (see Numbers), drawn to scale; distances along the ground are rounded to 10 km.

**Callout (tip):** Isaac Newton drew this picture over 300 years ago, with a cannon on a very tall mountain.

**Changes:** `− inside the station` · `+ a path fired sideways` · `+ speed slider`

**Metrics:** g = 8.7 m/s² · v = live · T = ?

### Step 6 · How fast? · derive

**Title:** How fast must the station go?

**Scene:** − slider and path. The orbit (dashed `circle`, tone `accent`), the pull arrow "8.7 m/s²" and a sideways speed arrow (tone `blue`) on the station. Right: `panel` (title "Centripetal force"): "gravity does the centripetal job", "$v^2 / r = g$", "$v = \sqrt{8.66 \times 6.779 \times 10^6}$", "$v \approx 7660$ m/s", "lap: $2\pi r \div v \approx 5560$ s", "about 93 minutes".

**Body:**

To go round a circle of radius $r$ at speed $v$, something must pull inwards: the centripetal acceleration is $v^2/r$. For the station, gravity does that job, so $v^2/r = g$.

$v = \sqrt{g r} = \sqrt{8.66 \times 6\,779\,000} \approx$ <b>7660 m/s</b>, about 27 600 km/h. One lap, $2\pi r$, takes $2\pi \times 6\,779\,000 \div 7660 \approx 5560$ s: about 93 minutes.

**Callout (insight):** That is about 15.5 laps a day, so astronauts see about 16 sunrises every 24 hours.

**Changes:** `− slider and path` · `+ the orbit, speed and pull` · `+ $v$ worked out`

**Metrics:** g = 8.7 m/s² · v = 7.66 km/s · T = 93 min

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The Earth, the orbit and the station, and a `panel` (title "Rules"): "$g = 9.8 \times (R \div r)^2$", "free fall: everything falls together", "orbit: $v^2 / r = g$", "ISS: 7.66 km/s, about 93 min".

**Body:**

- At 408 km, gravity is still 8.7 m/s²: 88% of its pull on the ground.
- Astronauts float because they and the station fall together, so nothing presses them on the floor.
- Moving sideways at about 7.66 km/s, the station falls all the way round: it is in orbit.
- Gravity supplies the centripetal force: $v = \sqrt{gr}$, one lap about every 93 minutes.
- Physics used: universal gravitation; centripetal force; free fall.

**Callout (insight):** The Moon does the same, more slowly: it has been falling round the Earth for billions of years.

**Changes:** `− arrows and panel` · `+ the orbit` · `+ rules`

**Metrics:** g = 8.7 m/s² · v = 7.66 km/s · T = 93 min

## Visuals needed

- Earth and orbit: `circle`s; station: `rect` and `segment`s; inside the station: `rect`s, a `person` counter and a `segment` pen; pulls and speeds: arrowed `segment`s; Newton's-cannon path: an open dashed `polygon`.
