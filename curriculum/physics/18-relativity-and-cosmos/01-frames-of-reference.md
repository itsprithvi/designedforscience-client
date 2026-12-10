---
id: frames-of-reference
module: 18-relativity-and-cosmos
title: 'Frames of reference: who is really moving?'
summary: Toss a ball up on a moving train and it lands back in your hand. To someone on the platform it flew 5 m. Who is right?
level: advanced
minutes: 9
requires: [relative-velocity, newtons-first-law]
curricula: [CBSE 11, ISC 11, TN 11, A Level 9702]
---

# Frames of reference: who is really moving?

## Why this matters

Sit in a smooth train and toss a ball straight up: it falls back into your hand, as if the train were standing still. Someone on the platform sees the same ball fly forward in a long curve. Both are right. Every speed and every path depends on who is watching, and this idea is where Einstein's relativity begins.

## Goals

1. Predict where a ball tossed up in a smoothly moving train lands (ticks at step 2)
2. See that the ball's path and speed depend on who is watching (ticks at step 3)
3. Change positions and speeds from one frame to another: $x' = x - vt$, $u' = u - v$ (ticks at step 5)
4. Tell steady motion, which can't be felt, from speeding up, which can (ticks at step 7)

## Misconceptions this lesson fixes

- **A ball tossed up in a moving train lands behind you** → it keeps the train's forward speed and lands in your hand (step 2).
- **The ball's path is "really" a straight line (or "really" a curve)** → each is right in its own frame; no frame is the true one (steps 3 and 6).
- **Something must push the ball forward to keep up with the train** → nothing does: it keeps its speed by itself (Newton's first law) (step 2).
- **If you are moving, you can feel it** → you feel only changes in speed or direction; steady speed feels exactly like rest (steps 6–7).

## Metrics (HUD)

| key   | label         | meaning                                            |
| ----- | ------------- | -------------------------------------------------- |
| frame | Watching from | the frame of reference the scene is drawn in       |
| side  | Ball sideways | the ball's sideways (forward) speed in that frame  |
| land  | Lands         | where the ball comes down, compared with your hand |
| fall  | Falls at      | the ball's downward acceleration in that frame     |

Constants and checks (python): $g = 9.8\ \text{m/s}^2$; ball tossed up at 4.9 m/s, so it rises for $4.9/9.8 = 0.5$ s, is in the air for 1.0 s and rises $4.9^2/(2 \times 9.8) = 1.225$ m ("about 1.2 m"). Height at 0.1 s steps: 0, 0.441, 0.784, 1.029, 1.176, 1.225, 1.176, 1.029, 0.784, 0.441, 0 m. Train 5 m/s (18 km/h), so in 1.0 s the ball goes 5 m forward as seen from the platform; from a train going the other way at 5 m/s, $5 + 5 = 10$ m/s and 10 m. Speed at the toss seen from the platform: $\sqrt{5^2 + 4.9^2} = 7.0$ m/s. Speeding-up train, 2 m/s²: in 1.0 s the hand goes $5 \times 1 + \tfrac{1}{2} \times 2 \times 1^2 = 6$ m, the ball 5 m, so the ball comes down 1 m behind the hand. Earth: equator speed $2\pi \times 6378\ \text{km} / 86\,164\ \text{s} = 465$ m/s; in Delhi (28.6° N) $465 \cos 28.6° = 408$ m/s ("about 410 m/s"); orbit $2\pi \times 1.496 \times 10^{11}\ \text{m} / (365.26 \times 86\,400\ \text{s}) = 29.8$ km/s ("about 30 km/s"). Scene scale 55 units per metre (1.225 m = 67 units, 5 m = 275, 10 m = 550).

## Storyboard

### Step 1 · A ball on a train · problem

**Title:** Where will the ball land?

**Scene:** A train carriage drawn side-on (`polygon`, 3 m of carriage = x 30–195, y 185–330, faint `blue`, two wheel `counter`s), a track line (`segment`, y 348). Inside: you (head `counter`, body and arm `segment`s, standing just behind your hand) with the ball (`counter`, r 8, accent) in your hand at (130, 267). A dashed `segment` arrow up from the ball, "4.9 m/s up". Over the carriage a velocity arrow (`segment` with arrow) "5 m/s" pointing right. Right: `text` "The train glides at a steady 5 m/s." / "You toss the ball straight up." and a big "lands where?" (tone `unknown`).

**Body:**

You are on a train gliding out of a station at a steady <b>5 m/s</b> (18 km/h). The ride is perfectly smooth. You toss a ball straight up at 4.9 m/s.

The ball is in the air for 1.0 s. In that second the train moves 5 m along the track. <b>Where does the ball come down?</b>

**Callout (concept):** "Steady" means the train keeps the same speed in the same direction: it is not speeding up, slowing down or turning.

**Changes:** `+ train carriage, moving at 5 m/s` · `+ you, tossing a ball up`

**Metrics:** frame = platform · side = ? · land = ? · fall = ?

### Step 2 · Behind, or in hand? · predict

**Title:** Where does it come down?

**Scene:** Now drawn as you see it from your seat: the carriage stands still, and a note "the platform slides backwards" appears under the track. The speed arrow goes. Right: three `card`s (x 470–770): "behind your hand", "in your hand", "in front of your hand". After the reveal: a strobe trail (`counter`s every 0.1 s, faint accent) straight up 1.2 m (67 units) and straight down, the ball back in your hand, and the cards flip ("in your hand" in tone `result`, the others `muted`).

**Body:**

The train moves 5 m while the ball is in the air. Does the ball fall behind your hand, into it, or in front of it?

After the reveal:

It lands <b>in your hand</b>, exactly as if the train were standing still.

When you let go, the ball was already moving forward at 5 m/s, along with you and the train. Nothing slows it down sideways, so it <b>keeps</b> that 5 m/s and stays right above your hand the whole time.

**Callout (warn):** Nothing pushes the ball forward to keep up with the train. It keeps its forward speed by itself: that is Newton's first law. (Air inside the carriage moves with the train, so it doesn't hold the ball back.)

**Changes:** `− speed arrow` · `+ three possible landing places` · `~ (after you answer) the ball's path appears`

**Metrics:** frame = train · side = 0 m/s · land = ? · fall = ? (after the answer: land = in your hand)

**Interaction:** `predict`: "The ball comes down…" Choices: (a) "behind your hand: the train moves on while the ball is in the air" (b) "in your hand" ✔ (c) "in front of your hand" (d) "behind you if the train is fast, in your hand if it is slow". Hint for (a): "The ball was moving forward at 5 m/s with you before you let go. What could slow it down sideways?" Hint for (c): "Nothing pushes the ball forward faster than the train. It keeps the speed it already had." Hint for (d): "At any steady speed, the ball keeps the train's speed, so speed doesn't change the answer."

### Step 3 · Who is watching? · explore

**Title:** One ball, three paths

**Scene:** The cards go. The same toss drawn in the chosen frame (scale 55 units per metre), with a header "Watching from …" at the top and a caption at the bottom. A `toggle` picks the frame:

- **The train:** carriage still; trail straight up and down (1.2 m high). Caption: "Straight up and down. The platform slides back at 5 m/s."
- **The platform:** a faint ghost of the carriage where it started, the carriage now 5 m (275 units) on, an arrow "5 m/s"; the trail is a curve 5 m across and 1.2 m high, ending in your hand. Caption: "A curve 5 m across, landing in your hand."
- **A train going the other way at 5 m/s:** the carriage moves 10 m (550 units), arrow "10 m/s"; the trail is a curve 10 m across. Caption: "A curve 10 m across, landing in your hand."

**Body:**

Switch between three watchers. Each one measures from where they are, with their own ruler and clock. That viewpoint is called a <b>frame of reference</b>.

The ball's path is a straight line, a short curve or a long curve, depending on who is watching. But every watcher agrees on what happens: the ball rises 1.2 m, stays up 1.0 s and <b>lands in your hand</b>.

**Callout (insight):** Asking which path is the "real" one has no answer. Each is correct in its own frame.

**Changes:** `− cards` · `+ switch between three watchers` · `~ the trail redrawn in each frame`

**Metrics:** frame = train · side = 0 m/s · land = in your hand · fall = ? (platform: side = 5 m/s; other train: side = 10 m/s)

**Interaction:** `toggle`: "The train", "The platform", "Other train". The carriage, ghost, arrow, trail, caption and metrics update.

### Step 4 · Two rulers · explore

**Title:** Two rulers, one ball

**Scene:** Drawn from the platform. A platform ruler (`numberLine`, 0–10 m, x 130–680, y 405, "platform" at its end) fixed to the ground, and a train ruler (`numberLine`, −2 to 4 m, 330 units, y 362, "train" at its end) fixed to the carriage, sliding along with it. The carriage, you and the ball move with time; trail dots appear up to the current time. Top right: `panel` "Where is the ball?" (x 480–775): "time: 0.5 s", "platform ruler: x = 2.5 m", "train ruler: x′ = 0 m".

**Body:**

Drag the time slider. The platform ruler is fixed to the ground. The train ruler is fixed to the train and slides along with it at 5 m/s.

Read the ball's position on each. On the platform ruler it goes 0, 2.5, 5 m. On the train ruler it <b>stays at 0</b>, right above the train ruler's zero. Same ball, same moment, different numbers.

**Callout (tip):** Physicists put a dash on numbers measured in the moving frame: $x'$ is said "x dash" (or "x prime").

**Changes:** `− the frame switch` · `+ a platform ruler and a train ruler` · `+ time slider`

**Metrics:** frame = platform · side = 5 m/s · land = in your hand · fall = ?

**Interaction:** `slider`: time, 0–1 s in steps of 0.1 s (starts at 0.5 s). The carriage, the train ruler, the ball, its trail and the panel update live; $x = 5t$ m and $x' = 0$.

### Step 5 · Changing frames · derive

**Title:** Positions and speeds change; falling doesn't

**Scene:** The rulers go. Two small pictures side by side (scale 40 units per metre): "seen from the train" (trail straight up and down) and "seen from the platform" (trail a 5 m curve). Under them a `panel` (x 60–740), lines revealed together: "position: $x' = x - vt$: at 1 s, $x' = 5 - 5 \times 1 = 0$ m", "speed: $u' = u - v$: sideways, $5 - 5 = 0$ m/s", "toss speed: 4.9 m/s (train), $\sqrt{5^2 + 4.9^2} = 7.0$ m/s (platform)", "falling: $a' = a = 9.8\ \text{m/s}^2$ in both frames".

**Body:**

The train ruler's zero is $vt$ ahead of the platform's zero, so a position on the train ruler is $x' = x - vt$. A speed changes the same way: $u' = u - v$. At the toss, the platform even sees a faster ball, 7.0 m/s instead of 4.9 m/s.

But the ball's <b>speed changes</b> by the same 9.8 m/s every second in both frames, because subtracting a steady $v$ from every speed doesn't change the differences. So the acceleration is the same, the forces are the same, and <b>Newton's laws work the same in both frames</b>.

**Callout (concept):** A frame where Newton's first law works (nothing speeds up unless a force acts) is called an inertial frame. Any frame moving steadily past an inertial frame is inertial too.

**Changes:** `− rulers` · `+ the two views side by side` · `+ working: x′ = x − vt, u′ = u − v, a′ = a`

**Metrics:** frame = train and platform · side = 0 and 5 m/s · land = in your hand · fall = 9.8 m/s²

### Step 6 · Who is really moving? · insight

**Title:** You can't feel a steady speed

**Scene:** The two views go. Left: Earth (`circle`, centre (200, 230), r 120, `blue`, filled) with you (`counter`, small, accent) on it, a spin arrow "about 410 m/s (Delhi)" along its surface, and an orbit arrow "about 30 km/s round the Sun" over the top. Right: a `panel` "Right now, you move at" (x 400–775): "about 410 m/s as Earth spins", "about 30 km/s round the Sun", "yet you feel perfectly still".

**Body:**

Galileo noticed this 400 years ago, below the deck of a ship: drops fall, fish swim and balls bounce just the same whether the ship is moored or sailing smoothly. <b>No experiment inside can tell a steady speed from standing still.</b>

Even now, sitting in Delhi, Earth's spin carries you at about 410 m/s, and Earth carries you round the Sun at about 30 km/s. You feel none of it. (Earth's turns are so gentle that you can't feel them either.)

**Callout (warn):** There is no "truly at rest". Every speed is measured from some frame, and all steady frames are equally good. "Who is really moving?" has no answer.

**Changes:** `− train pictures` · `+ Earth, with your speeds` · `+ speeds panel`

**Metrics:** frame = any steady frame · side = — · land = in your hand · fall = 9.8 m/s²

### Step 7 · Speeding up · predict

**Title:** What if the train speeds up?

**Scene:** Back in the carriage, drawn from your seat (as step 2). Over the carriage an arrow "speeding up: 2 m/s faster each second" (tone `error`). The ball in your hand, and a big "lands where?" (tone `unknown`) on the right. After the reveal: the trail curves backwards (the ball drifts $t^2$ m back after $t$ s, as seen from the train), ending 1 m (55 units) behind your hand, with a double-headed `segment` "1 m" under the track and the "?" replaced by "1 m behind your hand".

**Body:**

Now the driver speeds up: the train gains 2 m/s every second while the ball is in the air for 1.0 s. Seen from your seat, where does the ball come down?

After the reveal:

It comes down <b>1 m behind your hand</b>. The ball keeps the 5 m/s it had when you let go, so it goes 5 m. Your hand, speeding up, goes 6 m.

Inside the train, the ball seems pushed backwards with nothing pushing it. Newton's first law fails here: a speeding-up train is <b>not an inertial frame</b>. That is why you can feel speeding up, but never a steady speed.

**Changes:** `− Earth` · `+ the carriage, now speeding up` · `~ (after you answer) the curved path, 1 m behind your hand`

**Metrics:** frame = train · side = ? · land = ? · fall = 9.8 m/s² (after the answer: side = drifts back · land = 1 m behind)

**Interaction:** `predict`: "With the train speeding up, the ball comes down…" Choices: (a) "in your hand, as before" (b) "1 m behind your hand" ✔ (c) "1 m in front of your hand" (d) "5 m behind your hand: the train has moved on 5 m". Hint for (a): "Your hand speeds up after you let go, but nothing speeds the ball up." Hint for (c): "The train, not the ball, is gaining speed. Which gets ahead?" Hint for (d): "The ball still has the 5 m/s it had when you let go. Only the extra speed the train gains counts: $\tfrac{1}{2} \times 2 \times 1^2 = 1$ m."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the two small views from step 5 ("seen from the train", "seen from the platform"). Right: a `panel` of rules.

**Body:**

- A <b>frame of reference</b> is a viewpoint with its own ruler and clock.
- Positions and speeds depend on the frame: $x' = x - vt$ and $u' = u - v$.
- Accelerations are the same in all steady frames, so <b>Newton's laws work the same</b> in all of them.
- No experiment can tell a steady speed from rest: there is no "truly at rest".
- Speeding up, slowing down or turning <b>can</b> be felt: those frames are not inertial.

**Callout (next):** Next: light breaks the rule $u' = u - v$. Everyone measures the same speed of light, however fast they move.

**Changes:** `− carriage` · `+ the two views` · `+ recap card`

**Metrics:** frame = any steady frame · side = — · land = in your hand · fall = 9.8 m/s²

## Recap

- Frame of reference: a viewpoint with a ruler and a clock.
- A ball tossed up in a steadily moving train lands back in your hand.
- Changing frames: $x' = x - vt$, $u' = u - v$, $a' = a$.
- Newton's laws are the same in every inertial (steady) frame, so no one is "really" at rest.
- Acceleration can be felt: in a speeding-up train, things drift backwards with no force.

## Practice

1. You walk towards the front of a train at 1.5 m/s. The train moves at 20 m/s. How fast are you moving, seen from the platform? — **Answer:** 21.5 m/s — _Why:_ $u = u' + v = 1.5 + 20 = 21.5$ m/s.
2. In a plane flying smoothly at 250 m/s, you drop a coin. Where does it land? — **Answer:** right below your hand, at your feet — _Why:_ the coin keeps the plane's 250 m/s, so in the plane's frame it falls straight down.
3. A ball tossed straight up in a train moving steadily at 10 m/s is in the air for 0.8 s. How far forward does it travel, seen from the platform? And seen from the train? — **Answer:** 8 m; 0 m — _Why:_ from the platform it keeps 10 m/s: $10 \times 0.8 = 8$ m; from the train its sideways speed is $10 - 10 = 0$.
4. A train speeds up at 3 m/s² while a ball you tossed is in the air for 1.0 s. Where does the ball come down? — **Answer:** 1.5 m behind your hand — _Why:_ the hand gains $\tfrac{1}{2} \times 3 \times 1^2 = 1.5$ m on the ball.
5. Rain falls straight down at 6 m/s. You cycle at 8 m/s. How fast does the rain hit you, and from which way? — **Answer:** 10 m/s, slanting towards you from in front — _Why:_ in your frame the rain also moves back at 8 m/s ($u' = 0 - 8$); $\sqrt{8^2 + 6^2} = 10$ m/s.

## Visuals needed

- `train` (new, for kit `physics-2d`): a carriage section with wheels, a person with a hand, a ghost copy at an earlier position, and a velocity arrow. Until it exists: `polygon` (carriage), `counter`s (wheels, head, ball), `segment`s (body, arm, track, arrows), ghost with `alpha: 0.3`.
- `trail`: strobe dots every 0.1 s (`counter`s), computed for each frame.
- `card`: landing-place cards that flip after the prediction.
- `numberLine`: a fixed platform ruler and a sliding train ruler.
- `circle` + `segment` arrows: Earth with spin and orbit speeds.
- `panel`: positions, working, speeds, recap rules.

## Next up

`speed-of-light`: you saw that speeds change from frame to frame by $u' = u - v$; next you see that light refuses to obey this rule, and what that forces us to give up.
