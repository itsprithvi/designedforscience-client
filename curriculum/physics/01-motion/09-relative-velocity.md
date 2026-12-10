---
id: relative-velocity
module: 01-motion
title: 'Relative velocity: trains, boats and rain'
summary: A train on the next track can crawl past you or flash by at the same speed. Find out why, and why rain seems to slant when you run.
level: beginner
minutes: 9
requires: [velocity]
curricula: [CBSE 11, ISC 11, TN HSC 1]
---

# Relative velocity: trains, boats and rain

## Why this matters

Sit in a train and watch another train on the next track. When it overtakes you, it creeps past for ages. When it comes the other way at the same speed, it is gone in a flash. A velocity depends on who is watching, and once you see how, you can work out overtaking times, where a boat lands, and how to hold an umbrella.

## Goals

1. Say that a velocity depends on who is watching (ticks at step 2)
2. Find the velocity one moving thing sees of another: $v_\text{seen} = v_\text{it} - v_\text{you}$ (ticks at step 4)
3. Use relative velocity to find how long one train takes to pass another (ticks at step 6)
4. Find where a boat lands when the river carries it (ticks at step 7)
5. Explain why rain seems to slant when you run (ticks at step 8)

## Misconceptions this lesson fixes

- **Every object has one true velocity** → the same tree is still for someone on the platform and moves at −15 m/s for someone on the train (step 2).
- **Relative velocity is always the difference of the speeds** → going opposite ways, 25 m/s and 15 m/s give 40 m/s, because $-25 - 15 = -40$ (step 5).
- **To see a train overtake you, add the speeds** → same direction, 25 m/s and 15 m/s give only +10 m/s (step 3).
- **A current slows a boat's crossing** → the crossing takes 30 s whatever the current; the current only moves where the boat lands (step 7).
- **Rain falling straight down hits you from above, however you move** → running into it, it comes at you slanting from the front (step 8).

## Metrics (HUD)

| key  | label            | meaning                                                       |
| ---- | ---------------- | ------------------------------------------------------------- |
| rel  | Velocity you see | the velocity of the thing, as the watcher sees it             |
| time | Time             | time to pass (trains) or to cross (boat)                      |
| dist | Distance         | length of the other train, or how far downstream a boat lands |

Checked values (python3), right is +: your train +15 m/s (54 km/h), other train 25 m/s (90 km/h), 200 m long. Same way: $25 - 15 = +10$ m/s, passes in $200 \div 10 = 20$ s. Other way: $-25 - 15 = -40$ m/s, passes in $200 \div 40 = 5$ s; wrong answers $200 \div 25 = 8$ s, $200 \div 15 = 13.3$ s. Tree: $0 - 15 = -15$ m/s; bag: $15 - 15 = 0$. Slider (other train −30 to +30 m/s): seen $= v - 15$: −30 → −45 m/s, 4.4 s; −25 → −40, 5 s; −20 → −35, 5.7 s; −15 → −30, 6.7 s; −10 → −25, 8 s; −5 → −20, 10 s; 0 → −15, 13.3 s; +5 → −10, 20 s; +10 → −5, 40 s; +15 → 0, never; +20 → +5, 40 s; +25 → +10, 20 s; +30 → +15, 13.3 s. Boat: river 60 m, 2 m/s across, $60 \div 2 = 30$ s; drift $= 30 \times$ current: 0, 15, 30, 45, 60 m for 0, 0.5, 1, 1.5, 2 m/s. Rain 4 m/s down, you run at 3 m/s: seen 4 m/s down and 3 m/s back, $\sqrt{3^2 + 4^2} = 5$ m/s; tilt $\tan^{-1}(3/4) = 36.9°$ from upright. Practice: $20 - 15 = 5$ m/s; $4 + 6 = 10$ m/s, $100 \div 10 = 10$ s; $1 + 20 = 21$ m/s; $40 \div 2 = 20$ s, $0.5 \times 20 = 10$ m; $30 - 20 = 10$ m/s, $(150 + 100) \div 10 = 25$ s.

## Storyboard

### Step 1 · Two trains · problem

**Title:** How fast does the other train go past?

**Scene:** Two straight tracks (muted `segment`s, y 190 and y 320). On the top track, your train (blue `polygon` with windows, x 100–360) labelled "your train" inside, with a velocity arrow above it (`segment` with arrow, y 120) labelled "+15 m/s". On the bottom track, the other train (`polygon`, x 380–660) labelled "other train · 200 m", with a double-headed arrow (y 250) labelled "25 m/s, either way". `text` "→ is +" at the top right. At the bottom: `text` "How fast does it seem to pass you? ? m/s" in tone `unknown`.

**Body:**

You are on a train going at 15 m/s (54 km/h). A 200 m long train on the next track goes at 25 m/s (90 km/h).

When it overtakes you, it creeps past for ages. When it comes the other way, it is gone in a flash. How fast does it <b>seem</b> to move, and how long does it take to pass your window?

**Callout (concept):** We treat each train as moving along a straight line, with right as + and left as −, as in the lesson on velocity.

**Changes:** `+ two tracks and two trains` · `+ their velocities` · `+ the question`

**Metrics:** rel = ? · time = ? · dist = 200 m

### Step 2 · Who is watching? · explore

**Title:** Velocity depends on who is watching

**Scene:** The other train goes. Your train stays on the top track. Below it, beside the bottom track, a person on the platform (`counter`, style person, x 300) and a tree (`polygon`s: green triangle and trunk, x 640), each labelled underneath. A heading `text` at the top. A `toggle` switches the watcher:

- **The platform:** heading "Watching from the platform". Your train's arrow "+15 m/s"; the person and the tree show "0 m/s".
- **Your train:** heading "Watching from your train". Your train shows "0 m/s"; the person and the tree each get an arrow to the left labelled "−15 m/s".

**Body:**

Switch between the two watchers. To the person on the platform, your train moves at +15 m/s and the tree stands still. To you on the train, the train is still and the tree <b>rushes backwards</b> at 15 m/s.

Both are right. A velocity is always measured by someone, and it is called the <b>relative velocity</b>: the velocity as that watcher sees it.

**Callout (insight):** This is why, at a station, you sometimes can't tell whether your train or the one beside it has started to move.

**Changes:** `− other train` · `+ a person on the platform and a tree` · `+ watcher to switch between`

**Metrics:** rel = −15 m/s (the tree, seen from your train; live: from the platform 0 m/s) · time = ? · dist = 200 m

**Interaction:** `toggle`: "The platform", "Your train" (starts here). The heading, the arrows and labels on the train, the person and the tree, and the rel metric change.

### Step 3 · Overtaking · predict

**Title:** The other train overtakes you

**Scene:** The person and the tree go; the other train comes back on the bottom track, now with a single arrow to the right (y 250) labelled "+25 m/s". After the reveal: a `result` arrow under it (y 360) labelled "+10 m/s" with `text` "as you see it:" at the left, and `text` "200 m in 20 s" at the bottom.

**Body:**

The other train goes the same way as you, at +25 m/s. You go at +15 m/s. How fast does it seem to move past your window?

After the reveal:

<b>+10 m/s.</b> Each second it goes 25 m and you go 15 m, so it gets 10 m further ahead. Its 200 m length takes $200 \div 10 = 20$ s to pass you.

**Changes:** `− person and tree` · `+ the other train, going your way at +25 m/s` · `~ (after you answer) + the velocity you see`

**Metrics:** rel = ? · time = ? · dist = 200 m (after the answer: rel = +10 m/s, time = 20 s)

**Interaction:** `predict`: "To you, the other train seems to move at…" Choices: (a) "+40 m/s" (b) "+25 m/s" (c) "+10 m/s" ✔ (d) "0 m/s". Hint for (a): "Adding is for trains going opposite ways. This one is going your way, so you are partly keeping up with it." Hint for (b): "+25 m/s is its velocity seen from the ground. You are moving too, the same way." Hint for (d): "It would look still only if it went at your velocity, +15 m/s. It is faster."

### Step 4 · One second later · derive

**Title:** Subtract your velocity

**Scene:** The trains go. A `numberLine` (x 80–680, y 230) from 0 m to 30 m. Two rows above it, starting together at 0 m: "you" (blue `counter`) moves to 15 m with an arrow (y 100), and "other train" (`counter`) moves to 25 m (y 170), faint copies at 0 m. A dashed `segment` from 15 m to 25 m on the top row labelled "10 m gap". Below the line, a `panel` titled "Velocity you see": "$v_\text{seen} = v_\text{it} - v_\text{you}$", "Other train: $25 - 15 = +10$ m/s", "Tree: $0 - 15 = -15$ m/s".

**Body:**

Start both trains side by side. After 1 s you have moved 15 m and the other train 25 m, so it is 10 m ahead. To you, it moves at +10 m/s.

Whatever you watch, take away your own velocity: $v_\text{seen} = v_\text{it} - v_\text{you}$. The tree checks out too: $0 - 15 = -15$ m/s, <b>backwards</b>, as you saw from the train.

**Callout (tip):** The units match, so you can subtract: m/s − m/s = m/s. Keep the signs: a velocity to the left goes in as a negative number.

**Changes:** `− trains` · `+ positions after 1 s on a number line` · `+ working: v_seen = v_it − v_you`

**Metrics:** rel = +10 m/s · time = 20 s · dist = 200 m

### Step 5 · Change its velocity · explore

**Title:** Same way, other way

**Scene:** The number line and working go; the two trains come back. The other train's arrow, the `result` arrow "as you see it" and a `text` readout at the bottom follow a slider. The other train faces the way it moves. At +15 m/s the result arrow is replaced by `text` "0 m/s: level with you"; at 0 m/s the train's arrow is replaced by "0 m/s: standing still". Readouts: "it overtakes you: 200 m in 20 s", "you overtake it: 200 m in 40 s", "coming the other way: 200 m in 5 s", "level with you: it never passes".

**Body:**

Drag the slider to change the other train's velocity. Right is +, left is −. Watch the velocity you see: $v_\text{it} - 15$.

Coming the other way at −25 m/s, it seems to move at $-25 - 15 = -40$ m/s: <b>the speeds add</b>. That is why it is past your window in only 5 s.

**Callout (warn):** Subtract velocities, not speeds. For trains going opposite ways the signs differ, so taking away a velocity adds the speeds: 25 m/s and 15 m/s give 40 m/s, not 10 m/s.

**Changes:** `− number line and working` · `+ the trains again` · `+ slider for the other train's velocity`

**Metrics:** rel = +10 m/s · time = 20 s · dist = 200 m (live: −25 → −40 m/s, 5 s; 0 → −15 m/s, 13.3 s; +10 → −5 m/s, 40 s; +15 → 0 m/s, never; +30 → +15 m/s, 13.3 s)

**Interaction:** `slider`: "Other train's velocity (m/s)", −30 to +30 in steps of 5, starts at +25. The other train's direction and arrow, the result arrow, the readout and the rel and time metrics update ($v_\text{seen} = v - 15$, time $= 200 \div |v_\text{seen}|$).

### Step 6 · Head-on · predict

**Title:** How long does it take to pass?

**Scene:** As step 5 with the other train going left: arrow "−25 m/s" and result arrow "−40 m/s". At the bottom, `text` "passes your window in ? s" (tone `unknown`). After the answer: "200 m ÷ 40 m/s = 5 s" (tone `result`).

**Body:**

The 200 m train comes the other way at −25 m/s, and you go at +15 m/s. From the moment its front reaches your window until its back goes past, how many seconds pass?

After the reveal:

To you it moves at 40 m/s, so its 200 m goes past in $200 \div 40 = 5$ s. Overtaking you, it took 20 s: <b>4 times as long</b>.

**Callout (tip):** Time = distance ÷ speed works for relative motion too. Use the speed you see, and the length that has to go past you.

**Changes:** `− slider` · `~ other train going left at −25 m/s` · `~ (after you answer) the time filled in`

**Metrics:** rel = −40 m/s · time = ? · dist = 200 m (after the answer: time = 5 s)

**Interaction:** `input`: "It takes … s to pass your window." Answer 5, tolerance 0. Hint for 20: "20 s is for the train going your way, at 10 m/s as you see it. This one comes towards you." Hint for 8: "8 s uses its speed from the ground, 25 m/s. You are moving towards it too." Hint for 13 or 13.3: "That uses your speed, 15 m/s. Use the speed you see: 40 m/s." Any other answer: "Divide its length, 200 m, by the speed you see, 40 m/s."

### Step 7 · Crossing a river · explore

**Title:** Where does the boat land?

**Scene:** The trains go. A river (`polygon`, blue, light fill, y 110–350) labelled "far bank" above and "near bank" below. A boat (small `polygon`) starts at the near bank (x 150) and lands at the far bank; a faint copy stays at the start, a dashed `segment` shows its path, and two `counter` dots mark where it is after 10 s and 20 s. On the right, a velocity picture: an arrow up "rowing 2 m/s", then an arrow right "current 1 m/s", and a dashed `result` arrow from start to end. `text` readout at the bottom: "across in 30 s, lands 30 m downstream".

**Body:**

You row a boat at 2 m/s through the water, pointing straight across a 60 m river. The water itself flows to the right. Seen from the bank, the boat <b>moves across and downstream</b> at the same time.

Drag the slider to change the current. Crossing always takes $60 \div 2 = 30$ s. A faster current carries you further in those 30 s.

**Callout (insight):** The current doesn't slow the crossing. Your 2 m/s across is measured relative to the water, and the water's flow only changes where you land.

**Changes:** `− trains` · `+ a river and a boat` · `+ slider for the current`

**Metrics:** rel = 2 m/s across + 1 m/s downstream · time = 30 s · dist = 30 m (live: 0 m/s → 2 m/s across, 0 m; 0.5 → 15 m; 1.5 → 45 m; 2 → 60 m)

**Interaction:** `slider`: "Current (m/s)", 0 to 2 in steps of 0.5, starts at 1. The boat's landing point, its path and dots, the current arrow, the result arrow, the readout and the rel and dist metrics update (drift = current × 30 s).

### Step 8 · Running in the rain · predict

**Title:** Which way should you tilt the umbrella?

**Scene:** The river goes. Ground (`segment`, y 380). A person (`counter`, style person) with an umbrella (`arc` and handle `segment`) at x 250, with an arrow under the ground line labelled "you: 3 m/s". Rain: twelve short `segment`s falling straight down. On the right, an arrow down labelled "4 m/s", headed "rain, seen from the ground". After the reveal: the raindrops slant towards the person from the front, the umbrella tilts forward (about 37°), and the right-hand picture gains an arrow "3 m/s back" and a `result` arrow "5 m/s", headed "rain as you see it".

**Body:**

Rain falls straight down at 4 m/s on a still day. You run through it at 3 m/s. To stay dry, which way should you tilt your umbrella?

After the reveal:

<b>Forwards.</b> Take away your velocity: to you, the rain falls 4 m/s down and also comes 3 m/s back towards you. So it seems to slant at you from the front.

**Callout (tip):** If you have met Pythagoras' theorem: to you, the rain moves at $\sqrt{3^2 + 4^2} = 5$ m/s, faster than it really falls.

**Changes:** `− river and boat` · `+ a runner with an umbrella, in the rain` · `~ (after you answer) the rain slants and the umbrella tilts`

**Metrics:** rel = ? (after the answer: 4 m/s down, 3 m/s back) · time = — · dist = —

**Interaction:** `predict`: "You should tilt your umbrella…" Choices: (a) "straight up: the rain falls straight down" (b) "backwards, behind you" (c) "forwards" ✔. Hint for (a): "That is right for someone standing still. You are running into the rain." Hint for (b): "Running forward, you meet the rain from the front, the way a car's windscreen gets wet first."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The runner and rain go. A `panel` of rules in the middle of the stage.

**Body:**

- A velocity depends on <b>who is watching</b>: it is always relative to someone.
- The velocity you see: $v_\text{seen} = v_\text{it} - v_\text{you}$. Keep the signs.
- Same direction: the speeds subtract. Opposite directions: the speeds add.
- Time to pass = length ÷ the speed you see.
- A river current doesn't change the crossing time, only where you land.
- Running in rain, the rain seems to come from the front, so tilt your umbrella forwards.

**Callout (next):** Next: forces. What makes a train speed up, slow down or stop?

**Changes:** `− runner and rain` · `+ recap card`

**Metrics:** rel = +10 m/s · time = 20 s · dist = 200 m

## Recap

- Velocity is relative: it depends on the watcher.
- $v_\text{seen} = v_\text{it} - v_\text{you}$, with signs for direction.
- Same way → speeds subtract; opposite ways → speeds add.
- Time to pass = length ÷ relative speed.
- Boat across a river: time = width ÷ rowing speed; drift = current × time.
- Moving through vertical rain, it seems to slant towards you.

## Practice

1. A car at 20 m/s overtakes a bus at 15 m/s on a straight road. What is the car's velocity as seen from the bus? — **Answer:** +5 m/s (5 m/s forward) — _Why:_ $v_\text{seen} = 20 - 15 = +5$ m/s.
2. Two cyclists ride straight towards each other at 4 m/s and 6 m/s. How fast does each see the other coming? If they start 100 m apart, when do they meet? — **Answer:** 10 m/s; after 10 s — _Why:_ taking one cyclist's way as +, $-6 - 4 = -10$ m/s, so they close at 10 m/s; $100 \div 10 = 10$ s.
3. You walk forwards at 1 m/s along the aisle of a train moving at 20 m/s. What is your velocity as seen from the platform? — **Answer:** +21 m/s — _Why:_ your velocity relative to the train is $v_\text{you} - 20 = 1$, so $v_\text{you} = 1 + 20 = 21$ m/s.
4. A boat rows straight across a 40 m river at 2 m/s relative to the water. The current flows at 0.5 m/s. How long does the crossing take, and how far downstream does the boat land? — **Answer:** 20 s; 10 m — _Why:_ $40 \div 2 = 20$ s across; the water carries it $0.5 \times 20 = 10$ m.
5. A 150 m train at 30 m/s overtakes a 100 m train at 20 m/s on the next track. How long from when its front reaches the back of the slow train until its back passes the front of the slow train? — **Answer:** 25 s — _Why:_ relative velocity $30 - 20 = 10$ m/s; it must gain both lengths, $150 + 100 = 250$ m; $250 \div 10 = 25$ s.

## Visuals needed

- `polygon`: trains (body with a sloped nose and windows, facing the way they move), a tree, a boat, a river.
- `segment` with `arrow: 'end'`: velocity arrows (5 units per m/s), result arrows in tone `result`, rain drops that slant after the reveal.
- `numberLine`: 0–30 m, positions after 1 s.
- `counter`: the person on the platform and the runner (style person), train fronts, the boat's positions every 10 s.
- `arc` + `segment` with `turn` and `origin`: an umbrella that tilts.
- `vector`/`body` (future kit `physics-2d`): velocity arrows attached to moving bodies and a tip-to-tail velocity triangle. Until the kit exists: `segment` arrows.

## Next up

`what-is-a-force`: you can now describe any motion in a straight line; next you find out what makes motion start, stop and change.
