---
id: position-and-distance
module: 01-motion
title: 'Where is it? Position, distance, displacement'
summary: Riya walks to the shop and part of the way back. How far did she go? There are two right answers, and you will learn when to use each.
level: beginner
minutes: 8
requires: [si-units]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Where is it? Position, distance, displacement

## Why this matters

"How far did you go?" sounds like a question with one answer. It has two. A step counter and a map can disagree about the same walk, and both are right. Motion, the topic of this whole module, starts by saying exactly where something is and how far it has moved.

## Goals

1. Give a position from an origin, using + and − for direction (ticks at step 3)
2. Find the distance travelled along a path (ticks at step 4)
3. Find displacement as end position − start position (ticks at step 5)
4. Tell distance and displacement apart (ticks at step 6)

## Misconceptions this lesson fixes

- **A negative position means "less than nothing"** → on the road it means west of home, the other direction (step 3).
- **Walking back makes the distance smaller** → the step counter only ever adds: 400 m + 300 m = 700 m (step 4).
- **Distance and displacement are two names for the same thing** → four trips with the same start; three have displacement +100 m but distances of 100 m, 700 m and 500 m (step 6).
- **If you end where you started, you didn't really move** → the round trip to the shop is 800 m of walking with displacement 0 m (steps 6–7).

## Metrics (HUD)

| key  | label        | meaning                                                 |
| ---- | ------------ | ------------------------------------------------------- |
| pos  | Position     | where the walker is now, measured from the origin       |
| dist | Distance     | length of the whole path walked so far                  |
| disp | Displacement | end position − start position (straight line, with + −) |

Road positions (east is +, home is 0 m): bus stop −200 m, home 0 m, friend's house +100 m, shop +400 m. Checked: via the shop, distance 400 + 300 = 700 m, displacement +400 − 300 = +100 m; straight there, 100 m and +100 m; via the bus stop, 200 + 300 = 500 m and −200 + 300 = +100 m; shop and back home, 400 + 400 = 800 m and +400 − 400 = 0 m. Pool: 3 lengths of 50 m, distance 150 m, displacement +50 − 50 + 50 = +50 m.

## Storyboard

### Step 1 · A walk to the shop · problem

**Title:** How far did Riya go?

**Scene:** A straight road (thick muted `segment`, y 214, x 40–760). Above it, left to right: a bus stop (post and sign) at x 145, Riya's home (house `polygon`) at x 315, her friend's house at x 400, the shop (wider `polygon`) at x 655, each with a `text` name above (y 74). Riya (`counter`, style `person`) stands on the road at home. Below the road, two arrows (`segment` with arrow): the first from home to the shop labelled "400 m", the second from the shop back to the friend's house labelled "300 m back". At the bottom: `text` "How far did she go? How far from home is she?" in tone `unknown`.

**Body:**

Riya walks from her home to the shop, 400 m (metres) along a straight road. Then she walks 300 m back the way she came, to her friend's house.

How far did Riya go? And <b>how far from home</b> is she now? These sound like the same question. They are not.

**Callout (concept):** We treat Riya as a dot on a straight road. Her size and how she swings her arms don't matter here, only where she is.

**Changes:** `+ road: bus stop, home, friend's house, shop` · `+ Riya's two walks` · `+ the two questions`

**Metrics:** pos = ? · dist = ? · disp = ?

### Step 2 · Pick a starting point · insight

**Title:** Position: where, and measured from where?

**Scene:** The arrows and questions go; Riya is back at home. A `numberLine` appears under the road (y 250, x 60–740) from −300 m to 500 m, a tick every 100 m, labelled "−300 m" … "500 m", with "0 m" under home (tone `result`). `text` "← west" at the left end and "east →" at the right end, under the labels.

**Body:**

To say where something is, you need a <b>starting point</b> and a direction. Here the starting point is Riya's home, marked 0 m. Going east counts as +, and going west counts as −.

The <b>position</b> of something is where it is, measured from the starting point. The shop's position is +400 m: 400 m east of home. The bus stop is at −200 m: 200 m west of home.

**Callout (concept):** The starting point is called the origin. You may choose any origin you like, but then you must keep the same one.

**Changes:** `− the walks and questions` · `+ number line under the road, 0 m at home` · `+ east is +, west is −`

**Metrics:** pos = 0 m · dist = ? · disp = ?

### Step 3 · Move Riya · explore

**Title:** Plus and minus mean east and west

**Scene:** As step 2. A dashed `segment` (y 320) runs from 0 m to Riya, and under it a readout `text` "position = +400 m" with "400 m east of home" (or "west of home", or "at home" at 0 m). The slider moves Riya, the dashed line and the readout together.

**Body:**

Drag the slider to move Riya along the road. Watch her position change.

East of home her position is positive. West of home it is negative. A minus sign here doesn't mean "less than nothing". It means <b>the other direction</b>.

**Changes:** `+ position slider` · `+ dashed line from home to Riya, with a readout`

**Metrics:** pos = +400 m (live: −200 m at the bus stop, 0 m at home, +100 m at the friend's house) · dist = ? · disp = ?

**Interaction:** `slider`: "Riya's position (m)", −300 to 500 in steps of 50, starts at 400. Riya, the dashed line, the readout and the position metric update live.

### Step 4 · Count the steps · predict

**Title:** What does her step counter show?

**Scene:** The slider and dashed line go. Riya stands at the friend's house (+100 m). The two walk arrows come back under the number line: home → shop (y 330, "400 m") and shop → friend's house (y 370, "300 m"). At the bottom: `text` "Step counter: ? m" (tone `unknown`). After the reveal: "Step counter: 700 m" (tone `result`).

**Body:**

Riya's phone has a step counter. It adds up how far her feet carry her. She walks from home to the shop, then back to her friend's house. What does the counter show?

After the reveal:

<b>700 m</b>: 400 m to the shop, plus 300 m back. Every step counts, whichever way she walks.

This total is called the <b>distance</b>: the length of the whole path travelled. Distance only ever adds up, so it is never negative.

**Changes:** `+ the two walks, under the number line` · `+ step counter` · `~ (after you answer) "?" → "700 m"`

**Metrics:** pos = +100 m · dist = ? (after the answer: 700 m) · disp = ?

**Interaction:** `predict`: "Riya's step counter shows…" Choices: (a) "100 m" (b) "400 m" (c) "700 m" ✔. Hint for (a): "100 m is how far she ends up from home. Her feet walked much farther than that." Hint for (b): "400 m is only the walk to the shop. Walking back takes steps too."

### Step 5 · From start to finish · derive

**Title:** Displacement: start to finish, in a straight line

**Scene:** The step counter goes. The walk labels gain signs: "+400 m" and "−300 m". A third arrow appears (y 410, tone `result`) straight from home (0 m) to the friend's house (+100 m), labelled "displacement +100 m".

**Body:**

Distance adds up the whole path. <b>Displacement</b> only cares where you start and where you finish: how far, and which way, in a straight line.

Use the positions: $\text{end} - \text{start} = 100\ \text{m} - 0\ \text{m} = +100\ \text{m}$. Or add the walks with their signs: $(+400\ \text{m}) + (-300\ \text{m}) = +100\ \text{m}$. Both give 100 m east of home.

**Callout (tip):** Metres minus metres is still metres, the way 5 apples − 2 apples is 3 apples. So displacement is in metres too, with a + or − for its direction.

**Changes:** `− step counter` · `~ walks labelled +400 m and −300 m` · `+ displacement arrow, home to friend's house`

**Metrics:** pos = +100 m · dist = 700 m · disp = +100 m

### Step 6 · Four trips · explore

**Title:** Same finish, different distances

**Scene:** As step 5, but a `toggle` picks one of four trips, all starting at home. The walk arrows, Riya, the displacement arrow and the metrics change:

- **Straight there:** one walk, 0 → +100 m ("+100 m"). Displacement arrow "+100 m".
- **Via the shop:** 0 → +400 m, then +400 → +100 m ("+400 m", "−300 m"). Displacement "+100 m".
- **Via the bus stop:** 0 → −200 m, then −200 → +100 m ("−200 m", "+300 m"). Displacement "+100 m".
- **Shop and home:** 0 → +400 m, then +400 → 0 m ("+400 m", "−400 m"). Riya is back at home; no displacement arrow, only the `text` "displacement 0 m: back where she started".

**Body:**

Switch between Riya's trips. Three of them end at her friend's house, so they all have the same displacement, +100 m. Their distances are very different.

The last trip ends where it started. She walked 800 m, but her displacement is <b>zero</b>.

**Callout (warn):** Distance and displacement are not two names for the same thing. Distance is the whole path. Displacement is the straight line from start to finish, with a direction. Displacement can never be bigger than the distance.

**Changes:** `+ four trips to switch between`

**Metrics:** pos = +100 m · dist = 700 m · disp = +100 m (live: straight there 100 m / +100 m; via the bus stop 500 m / +100 m; shop and home pos 0 m, 800 m / 0 m)

**Interaction:** `toggle`: "Straight there", "Via the shop" (starts here), "Via the bus stop", "Shop and home". The walks, Riya, the displacement arrow and all three metrics update to the values above.

### Step 7 · Lengths of a pool · predict

**Title:** A swim of three lengths

**Scene:** The road goes. A swimming pool (`polygon`, blue, light fill, x 100–700, y 140–220) with "start wall" and "far wall" labels above its ends, and a `numberLine` under it from 0 m to 50 m (a tick every 10 m). A swimmer (`counter`) at the far wall. Three arrows under the line: 0 → 50 m ("+50 m"), 50 → 0 m ("−50 m"), 0 → 50 m ("+50 m"). After the answer, a `result` arrow from 0 m to 50 m labelled "displacement +50 m".

**Body:**

A swimming pool is 50 m long. Meera swims 3 lengths: there, back, and there again. Her distance is 150 m. What is her displacement?

After the reveal:

<b>+50 m</b>. She finishes at the far wall, 50 m from where she started. The 150 m is her distance, and the +50 m is her displacement.

**Callout (insight):** In a 100 m race in a 50 m pool, swimmers finish at the wall they started from: distance 100 m, displacement 0 m.

**Changes:** `− road and Riya` · `+ 50 m pool with a swimmer` · `+ three lengths` · `~ (after you answer) + displacement arrow`

**Metrics:** pos = ? · dist = 150 m · disp = ? (after the answer: pos = +50 m, disp = +50 m)

**Interaction:** `input`: "Meera's displacement is … m." Answer 50, tolerance 0. Hint for 150: "150 m is her distance, the whole swim. Displacement only compares where she starts and finishes." Hint for 0: "That would be right after 2 lengths. After 3 lengths she is at the far wall." Hint for −50: "The far wall is in the + direction from the start wall." Any other answer: "Where does she start? Where does she finish? Displacement = end − start."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The pool goes. A `panel` of rules at the top. Below it, the road's `numberLine` with Riya's trip via the shop: the walks "+400 m" and "−300 m" and the `result` arrow "displacement +100 m".

**Body:**

- <b>Position</b>: where something is, measured from an origin, with + and − for the two directions.
- <b>Distance</b>: the length of the whole path. It only adds up, and it is never negative.
- <b>Displacement</b> = end position − start position: a straight line, with a direction.
- The same start and finish give the same displacement, whatever the path.
- Displacement is never bigger than distance.

**Callout (next):** Next: Riya walked 700 m. How quickly? Distance per second is called speed.

**Changes:** `− pool` · `+ recap card` · `+ Riya's trip via the shop`

**Metrics:** pos = +100 m · dist = 700 m · disp = +100 m

## Recap

- Position = where, measured from a chosen origin; + and − show direction.
- Distance = length of the whole path; never negative.
- Displacement = end − start; straight line with a direction.
- Same start and finish → same displacement, however long the path.
- Displacement ≤ distance.

## Practice

1. A bus drives 5 km north, then 3 km south along the same road. What distance did it travel, and what is its displacement? — **Answer:** distance 8 km; displacement 2 km north — _Why:_ 5 km + 3 km = 8 km; (+5 km) + (−3 km) = +2 km, and + is north.
2. You run one full lap of a 400 m running track and stop at the starting line. Distance? Displacement? — **Answer:** 400 m; 0 m — _Why:_ you ran the whole 400 m path, but you finish where you started.
3. On a road where the school gate is 0 m and east is +, a dog sits at −30 m. Where is it? — **Answer:** 30 m west of the gate — _Why:_ the minus sign means the west direction, not "less than nothing".
4. A lift (elevator) starts 12 m above the ground floor and goes down to a basement 3 m below it. Taking up as +, what is its displacement? — **Answer:** −15 m (15 m down) — _Why:_ end − start = (−3 m) − (+12 m) = −15 m; the distance is also 15 m because it never turned back.
5. A delivery rider leaves the shop and rides 2.5 km east, then 4 km west, then 0.5 km east. Find the distance and the displacement. — **Answer:** distance 7 km; displacement 1 km west — _Why:_ 2.5 + 4 + 0.5 = 7 km; (+2.5) + (−4) + (+0.5) = −1 km, and − is west.

## Visuals needed

- `numberLine`: a road scale from −300 m to 500 m with custom "… m" labels; a pool scale 0–50 m.
- `counter` (style `person`): Riya, sliding along the road with a stable id.
- `polygon`: houses, shop, bus-stop sign, swimming pool.
- `segment` with `arrow: 'end'`: walk arrows in rows under the number line, plus a `result` displacement arrow; dashed segment for the position readout.
- `trail`/`body` (future kit `physics-2d`): a walker on a straight track with a position marker. Until the kit exists: `counter` + `segment` + `text`.

## Next up

`speed`: Riya walked 700 m; next you find how many metres she covers each second.
