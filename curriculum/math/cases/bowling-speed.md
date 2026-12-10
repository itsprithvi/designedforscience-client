---
id: bowling-speed
module: cases
category: sport
uses: [rates-and-speed, units-of-measurement, decimal-operations]
title: How fast was that ball?
summary: A fast camera, two photos and one division turn a cricket ball's flight into "150 km/h" on the big screen.
level: intermediate
minutes: 6
requires: []
---

# How fast was that ball?

## Why this matters

Seconds after a fast bowler lets go, the big screen at the ground shows the ball's speed. Nobody chased it with a stopwatch. The trick is two photos, a ruler, speed = distance ÷ time, and one unit change from m/s to km/h.

## Metrics (HUD)

| key  | label    | meaning                                   |
| ---- | -------- | ----------------------------------------- |
| dist | Distance | how far the ball moved between two photos |
| time | Time     | the time between two photos               |
| ms   | m/s      | the speed in metres per second            |
| kmh  | km/h     | the speed in kilometres per hour          |

## Storyboard

Pitch scene (side view): grass `rect` from x 30 to 770 at y 340, pitch strip at y 336 from x 110 to 690, stumps (three `segment`s, 50 units tall, with a bail) at x 120 and x 680. Bowler `counter` (person) at x 170, batter `counter` (person, blue) at x 635 with a bat. Ball `counter` (dot, red). Camera (`rect` + `circle` lens) at the bottom middle.

Zoom scene: `ruler` from 0 to 24 cm at x 40, y 300, 480 units wide (20 units per cm). The ball is drawn big (r 20) above it.

### Step 1 · Speed board · problem

**Title:** How fast was that ball?

**Scene:** Pitch scene. The ball is in mid-air between the bowler and the batter, with a dashed path from the bowler's hand, bouncing on the pitch, to the bat. A speed board `card` at the top: "? km/h" (unknown tone).

**Body:**

A fast bowler runs in and bowls. A moment later, the big screen shows the ball's speed in <b>km/h</b> (kilometres per hour).

Nobody chased the ball with a stopwatch. So how does the system know the speed?

**Changes:** `+ pitch and stumps` · `+ bowler and batter` · `+ speed board "? km/h"`

**Metrics:** dist = ? · time = ? · ms = ? · kmh = ?

### Step 2 · Two photos · explore

**Title:** A camera takes 250 photos a second

**Scene:** Zoom scene. The pitch fades. A faint ball (`alpha` 0.35) at 2 cm on the ruler, labelled "photo 1"; the ball at 18.67 cm, labelled "photo 2". A double arrow `segment` between them, labelled "16.67 cm". At the top right: "photos $\frac{1}{250}$ s apart".

**Body:**

A fast camera beside the pitch takes 250 photos every second. So two photos in a row are $\frac{1}{250}$ of a second apart.

$\frac{1}{250} = 1 \div 250 = 0.004$ s. In that tiny time, the ball moved <b>16.67 cm</b> (centimetres) along the ruler.

**Callout (concept):** Speed is the distance travelled in each unit of time. Metres per second (m/s) means metres travelled in each second.

**Changes:** `− pitch` · `+ ruler` · `+ ball in photo 1 and photo 2` · `+ gap 16.67 cm`

**Metrics:** dist = 16.67 cm · time = 0.004 s · ms = ? · kmh = ?

### Step 3 · Metres per second · derive

**Title:** Speed = distance ÷ time

**Scene:** As step 2, plus a `panel` at the right: "16.67 cm = 0.1667 m", "speed = distance ÷ time", "$= 0.1667 \div 0.004$", "≈ 41.7 m/s".

**Body:**

First, put the distance in metres. 100 cm make 1 m, so 16.67 cm = 0.1667 m.

Speed is distance ÷ time: $0.1667 \div 0.004 \approx 41.7$. The ball travels about <b>41.7 metres every second</b>.

**Callout (tip):** Dividing by 0.004 is the same as multiplying by 250: $0.1667 \times 250 = 41.675$.

**Changes:** `+ panel`

**Metrics:** dist = 16.67 cm · time = 0.004 s · ms = 41.7 · kmh = ?

### Step 4 · To km/h · predict

**Title:** What is that in km/h?

**Scene:** Back to the pitch scene: the ball has reached the bat. Under the speed board, text "41.7 m/s" (given). The board shows "? km/h". After the reveal: "150 km/h" (result tone).

**Body:**

The big screen does not show m/s. It shows km/h: the kilometres the ball would travel in one hour.

After the reveal: In one hour (3,600 seconds) the ball would go about $41.7 \times 3600 \approx 150{,}000$ m. That is <b>150 km</b>, so the speed is about 150 km/h.

**Changes:** `+ pitch` · `− ruler and panel` · `~ board "? km/h" → "150 km/h"`

**Metrics:** dist = 16.67 cm · time = 0.004 s · ms = 41.7 · kmh = ? (after the reveal: 150)

**Interaction:** `predict`: "41.7 m/s is about how many km/h?" Choices: "about 41.7 km/h" (hint: "A kilometre is 1,000 metres and an hour is 3,600 seconds. Changing both units changes the number.") · "about 12 km/h" (hint: "That is slower than a bicycle. In a whole hour, would the ball go more or less than 41.7 km?") · "about 150 km/h" (correct) · "about 2,500 km/h" (hint: "That is $41.7 \times 60$: metres in one minute, not kilometres in one hour.")

### Step 5 · Why × 3.6 · derive

**Title:** Why multiply by 3.6?

**Scene:** The pitch fades; the board stays at the top showing "150 km/h". A `table` at the left: "time | distance" / "1 second | 1 m" / "1 minute = 60 s | 60 m" / "1 hour = 3,600 s | 3,600 m = 3.6 km". A `panel` at the right: "1 m/s → 3,600 m in an hour", "3,600 m = 3.6 km", "so 1 m/s = 3.6 km/h", "41.675 × 3.6 ≈ 150 km/h" (last line highlighted).

**Body:**

Picture something moving at 1 m/s. In one hour, 3,600 seconds, it goes 3,600 m, which is 3.6 km. So <b>1 m/s = 3.6 km/h</b>.

Every m/s is worth 3.6 km/h: $41.675 \times 3.6 \approx 150$ km/h. That is the number on the big screen.

**Callout (warn):** From m/s to km/h, multiply by 3.6. From km/h to m/s, divide by 3.6. Check: the km/h number is always the bigger one.

**Changes:** `− pitch` · `+ table: 1 m/s for a second, a minute, an hour` · `+ panel`

**Metrics:** dist = 16.67 cm · time = 0.004 s · ms = 41.7 · kmh = 150

### Step 6 · Other bowlers · explore

**Title:** Spinners and fast bowlers

**Scene:** Zoom scene again. The ball's position follows the slider; the arrow label shows the gap. `panel` at the right: "gap = g cm = … m", "speed = … ÷ 0.004", "= … m/s", "= … km/h". Text under the panel: "20 m pitch: … s".

**Body:**

Drag the slider to change how far the ball moves between two photos. Watch both speeds change. A spin bowler's ball moves about 5.5 cm between photos: about 50 km/h.

The pitch is about 20 m long. So even a 150 km/h ball reaches the batter in <b>under half a second</b>.

**Callout (insight):** Here every 1 cm of gap means 9 km/h: 1 cm in 0.004 s is 2.5 m/s, and $2.5 \times 3.6 = 9$.

**Changes:** `+ ruler and ball` · `+ slider for the gap` · `+ panel that updates`

**Metrics:** dist = (slider) cm · time = 0.004 s · ms = 2.5 × gap · kmh = 9 × gap

**Interaction:** `slider` "Gap between photos (cm)", 4 to 20, step 0.5, starts at 10. The ball, the arrow label, the panel, the pitch time and all four metrics update. At 10 cm: 25 m/s, 90 km/h, 0.8 s.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Pitch scene with the board showing "150 km/h" and the line "41.7 m/s × 3.6 ≈ 150 km/h" under it.

**Body:**

<ul class="takeaways"><li>Speed = distance ÷ time.</li><li>Photos $\frac{1}{250}$ s apart: 16.67 cm in 0.004 s is about 41.7 m/s.</li><li>1 m/s = 3.6 km/h, because an hour has 3,600 seconds and a kilometre has 1,000 metres.</li></ul>

<b>Maths used:</b> rates and speed (distance ÷ time), converting units (cm to m, m/s to km/h) and dividing decimals.

**Changes:** `+ pitch` · `~ board shows 150 km/h`

**Metrics:** dist = 16.67 cm · time = 0.004 s · ms = 41.7 · kmh = 150

## Visuals needed

- Pitch, stumps and bails: `rect`s and `segment`s, built in the case file.
- Camera: a `rect` body with a `circle` lens.
- Speed board: a `card`.
- `ruler` 0–24 cm with the ball drawn large above it; a faint copy (`alpha`) for photo 1.
