---
id: length-contraction
module: 18-relativity-and-cosmos
title: Moving rulers shrink
summary: A muon is born 10 km up and lives only 2.2 microseconds by its own clock. To the muon, its clock is perfectly normal. So how does it reach the ground?
level: advanced
minutes: 9
requires: [time-dilation]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Moving rulers shrink

## Why this matters

Muons rain down on you all the time, made by cosmic rays about 10 km up. Seen from the ground, they survive the trip because their clocks run slow. But ride along with a muon and its clock ticks normally. The only way the story still works is if the distance to the ground shrinks. It does: moving lengths really are shorter.

## Goals

1. Predict how far away the ground is, measured by the muon (ticks at step 2)
2. Use $L = L_0 / \gamma$ to find the length of a moving object (ticks at step 3)
3. Show why length contraction must happen, from time dilation and an agreed speed (ticks at step 4)
4. Say that only lengths along the motion shrink, and why we never notice it (ticks at step 7)

## Misconceptions this lesson fixes

- **Distances are the same for everyone** → the muon measures the atmosphere as 1 km deep, not 10 km (step 2).
- **In its own frame the muon's clock runs slow** → no clock is slow in its own frame; it is the distance that changes (step 2).
- **The moving thing is squashed by some force, and its crew would feel it** → nothing pushes on it; the crew measure their ship at full length (step 6).
- **Everything shrinks, in every direction** → only the length along the motion shrinks; height and width stay the same (step 6).

## Metrics (HUD)

| key    | label        | meaning                                             |
| ------ | ------------ | --------------------------------------------------- |
| speed  | Speed        | the speed of the moving thing, as a fraction of $c$ |
| gamma  | $\gamma$     | the stretch factor $\gamma = 1/\sqrt{1 - v^2/c^2}$  |
| length | Length       | the length or distance measured in the frame drawn  |
| clock  | Muon's clock | time ticked on the muon's own clock during the trip |

Constants and checks (python3): $c = 3.00 \times 10^8$ m/s. Muon at $0.995c = 2.985 \times 10^8$ m/s: $\gamma = 1/\sqrt{1 - 0.995^2} = 10.01$ ("10"). Average muon life (its own clock) 2.2 μs; at 0.995c it would cover $2.985 \times 10^8 \times 2.2 \times 10^{-6} = 657$ m ("about 660 m"). Ground frame: trip $10\,000 / 2.985 \times 10^8 = 33.5$ μs, which is $33.5 / 2.2 = 15.2$ lifetimes; survivors $e^{-15.2} = 2.4 \times 10^{-7}$ ("about 1 in 4 million"). Muon's clock: $33.5 / 10.01 = 3.35$ μs, $3.35 / 2.2 = 1.52$ lifetimes; survivors $e^{-1.52} = 0.22$ ("about 1 in 5"). Muon frame: $10\,000 / 10.01 = 999$ m ("1.0 km"); $999 / 2.985 \times 10^8 = 3.35$ μs, the same. Spaceship 100 m: $\gamma$ and length at 0 → 1, 100 m; 0.5c → 1.15, 86.6 m; 0.6c → 1.25, 80 m; 0.8c → 1.67, 60 m; 0.9c → 2.29, 43.6 m; 0.95c → 3.20, 31.2 m; 0.99c → 7.09, 14.1 m; 0.995c → 10.0, 10.0 m. Small speeds: $L_0 - L \approx L_0 v^2 / (2c^2)$: 400 m train at 44 m/s (160 km/h) $400 \times 44.4^2 / (2 \times 9 \times 10^{16}) = 4.4 \times 10^{-12}$ m; 37.6 m plane at 250 m/s: $1.3 \times 10^{-11}$ m; 109 m space station at 7.66 km/s: $3.6 \times 10^{-8}$ m. An atom is about $10^{-10}$ m across. Plane: $\gamma - 1 = 250^2 / (2 \times 9 \times 10^{16}) = 3.5 \times 10^{-13}$. Scene scale: atmosphere 34 units per km (10 km = 340, 1 km = 34); spaceship 5 units per metre (100 m = 500).

## Storyboard

### Step 1 · A muon's long trip · problem

**Title:** How does the muon reach the ground?

**Scene:** Left: a tall column of air (`rect`, x 90–170, y 60–400, faint `blue`) standing on the ground (`segment`, x 40–200, y 400, "ground" under it). A muon (`counter`, r 9, accent) at the top, "muon" above it, and a down arrow (`segment`, x 55) "0.995c" left of the column. A dimension arrow (`segment`, both ends) at x 215 from y 60 to 400, "10 km". Right: a `panel` "The muon" (x 330–775): "made 10 km up by a cosmic ray", "speed: $0.995c$", "lives about 2.2 μs (its own clock)", "in 2.2 μs it covers only 660 m". Under the panel a big "how does it get down?" (tone `unknown`).

**Body:**

High in the sky, cosmic rays smash into air and make <b>muons</b>: tiny particles, like heavy electrons. A muon lives about 2.2 μs (millionths of a second) on average, then breaks up.

Even at $0.995c$ (99.5% of the speed of light), 2.2 μs carries it only 660 m. Yet plenty of muons reach the ground, 10 km down. <b>How?</b>

**Callout (concept):** From the ground, the answer is time dilation: the muon's clock runs slow by $\gamma = 1/\sqrt{1 - v^2/c^2}$, which is 10 here. But how does the story look to the muon itself?

**Changes:** `+ a 10 km column of air` · `+ a muon at the top, falling at 0.995c` · `+ the muon's facts`

**Metrics:** speed = 0.995c · gamma = 10.0 · length = 10 km · clock = ?

### Step 2 · The muon's view · predict

**Title:** How far away is the ground, for the muon?

**Scene:** Now drawn as the muon sees it: the muon stays at the top and the ground rushes up (arrow up beside the column, "0.995c"). The panel goes; a `text` on the right: "The muon's clock ticks normally." / "It reaches the ground before it breaks up." and a big "how far?" (tone `unknown`). After the reveal: the column shrinks to 1 km (y 60–94, 34 units), the ground line rises with it, a faint ghost (`rect`, alpha 0.25) of the 10 km column stays, the dimension label reads "1.0 km" and "how far?" becomes "1.0 km" (tone `result`).

**Body:**

Ride along with the muon. To it, it is standing still and the Earth rushes up at $0.995c$. Its own clock ticks <b>normally</b>, and it lasts long enough to meet the ground. How deep is the air, measured by the muon?

After the reveal:

The muon measures the air as only <b>1.0 km deep</b>, a tenth of 10 km. At $0.995c$ the ground covers 1.0 km in 3.35 μs on the muon's clock, well within its lifetime.

Both frames agree on the speed, $0.995c$, and on what happens. They disagree on the <b>distance</b>.

**Callout (warn):** It is tempting to say "the muon's clock is slow". But in the muon's own frame the muon is at rest, and a clock at rest ticks normally. Something else must give: the length.

**Changes:** `− the facts panel` · `~ drawn in the muon's frame: the ground rushes up` · `~ (after you answer) the air shrinks to 1 km`

**Metrics:** speed = 0.995c · gamma = 10.0 · length = ? · clock = ? (after the answer: length = 1.0 km · clock = 3.35 μs)

**Interaction:** `predict`: "Measured by the muon, the air is…" Choices: (a) "10 km deep, but the muon's clock runs slow" (b) "10 km deep, and the Earth comes up faster than light" (c) "1.0 km deep" ✔ (d) "10 km deep, and most muons break up on the way". Hint for (a): "In its own frame the muon is at rest. Is a clock at rest slow?" Hint for (b): "Nothing goes faster than light, in any frame. Both frames agree the speed is $0.995c$." Hint for (d): "Experiments count the muons at the top of a mountain and at sea level: far more survive than 10 km at 2.2 μs allows."

### Step 3 · Shrink a spaceship · explore

**Title:** How short does a moving ship get?

**Scene:** The column goes. A spaceship (`polygon`: body and pointed nose, 100 m × 10 m at rest, 5 units per metre) drawn twice: a faint ghost at rest at the top (x 150–650, y 80–130, "at rest: 100 m"), and the moving ship below it (left end at x 150, y 180–230) with an arrow over it showing its speed. Under the ships a ruler (`numberLine`, 0–100 m, x 150–650, y 290) at rest. Under the ruler: $L = L_0 / \gamma$ worked for the chosen speed, e.g. "$L = 100 \div 1.67 = 60$ m".

**Body:**

Drag the slider to send a spaceship past you. At rest it is 100 m long: its <b>proper length</b> $L_0$, measured in its own frame.

Moving, it measures shorter: <b>$L = L_0 / \gamma$</b>. At $0.6c$ it is 80 m; at $0.8c$, 60 m; at $0.995c$, only 10 m. Below about $0.3c$ the change is hard to see.

**Callout (tip):** $\gamma$ is never less than 1, so a moving length is never longer than its proper length. Proper length is the longest anyone measures.

**Changes:** `− the muon's column` · `+ a 100 m spaceship and a speed slider` · `+ a ruler`

**Metrics:** speed = 0.8c · gamma = 1.67 · length = 60 m · clock = — (live: 0 → 1, 100 m; 0.5c → 1.15, 86.6 m; 0.6c → 1.25, 80 m; 0.8c → 1.67, 60 m; 0.9c → 2.29, 43.6 m; 0.95c → 3.20, 31.2 m; 0.99c → 7.09, 14.1 m; 0.995c → 10.0, 10.0 m)

**Interaction:** `slider`: speed, 0 to 0.995c, snapping to 0, 0.5, 0.6, 0.8, 0.9, 0.95, 0.99, 0.995 (starts at 0.8). The moving ship's length, its arrow and label, the working line and the metrics update.

### Step 4 · Why it must shrink · derive

**Title:** Why L = L₀/γ

**Scene:** The ships go. Two columns of air side by side, same scale as step 1: "ground's view" (x 70–120, 10 km tall, the muon at the ground and "muon's clock: 3.35 μs" under it) and "muon's view" (x 220–270, 1 km tall, "1.0 km", "clock: 3.35 μs"). Right: a `panel` (x 330–775), lines revealed together: "ground: trip $= \dfrac{L_0}{v} = 33.5$ μs", "muon's clock: $\dfrac{L_0}{v\gamma} = 3.35$ μs", "muon: distance $= v \times$ its time", "$L = v \times \dfrac{L_0}{v\gamma} = \dfrac{L_0}{\gamma} = 1.0$ km".

**Body:**

Both frames agree on the speed $v$. From the ground the trip takes $L_0 / v$ = 33.5 μs, and the muon's slow clock shows $\gamma$ times less: 3.35 μs.

The muon agrees its clock read 3.35 μs at the ground. In its frame the ground came up at $v$ for that time, so the distance was $v \times \frac{L_0}{v\gamma}$. The $v$s cancel: <b>$L = L_0 / \gamma$</b>.

**Callout (concept):** Units check: $\text{m/s} \times \text{s} = \text{m}$, and $\gamma$ has no unit, so $L_0/\gamma$ is a length.

**Changes:** `− spaceship and ruler` · `+ the two columns side by side` · `+ working: L = L₀/γ`

**Metrics:** speed = 0.995c · gamma = 10.0 · length = 1.0 km · clock = 3.35 μs

### Step 5 · Two stories · insight

**Title:** Two stories, one answer

**Scene:** The two columns stay. The panel is replaced by a new `panel` "What each frame says" (x 330–775): "ground: the muon's clock runs slow", "muon: the air is only 1 km deep", "both: 3.35 μs on the muon's clock", "both: about 1 in 5 muons arrive". Under it, faint: "Without relativity: about 1 in 4 million."

**Body:**

The ground says the muon's <b>clock</b> is slow. The muon says the <b>distance</b> is short. Each story uses its own frame, and both give the same 3.35 μs on the muon's clock.

So they agree on every result you can check. About 1 in 5 muons made 10 km up reach the ground. Without relativity it would be about 1 in 4 million.

**Callout (insight):** Time dilation and length contraction are two halves of one idea. Whichever frame you pick, the facts come out the same.

**Changes:** `~ panel: what each frame says` · `+ the result without relativity`

**Metrics:** speed = 0.995c · gamma = 10.0 · length = 1.0 km · clock = 3.35 μs

### Step 6 · Only along the way · insight

**Title:** What shrinks, and what doesn't?

**Scene:** The columns go. The spaceship at $0.8c$ (60 m long, 10 m tall) with its ghost at rest above it, as in step 3. A vertical dimension arrow at the moving ship's tail "10 m" (unchanged) and a horizontal one under it "60 m along the motion". Right: a `panel` "What shrinks?" (x 480–775): "along: 100 m → 60 m", "across: 10 m stays 10 m", "the crew's ruler: 100 m", "the crew see your rulers shrink".

**Body:**

Only lengths <b>along the motion</b> shrink. The ship is still 10 m tall. Its height is across the motion, and that doesn't change.

Inside, the crew feel nothing. Their own ruler says their ship is 100 m. To them, you are the one moving, so <b>your</b> rulers are the short ones.

**Callout (warn):** Nothing squashes the ship. No force acts and no atom is pressed closer by a push. Length contraction is a difference in how two frames measure space, and it works both ways.

**Changes:** `− the two columns` · `+ the ship at 0.8c with its height marked` · `+ panel: what shrinks`

**Metrics:** speed = 0.8c · gamma = 1.67 · length = 60 m · clock = —

### Step 7 · Too small to see · insight

**Title:** Why you have never seen it

**Scene:** The ship goes. Left: a big `text` "shrink ≈ $L_0 \times \dfrac{v^2}{2c^2}$". Right: a `panel` "How much shorter?" (x 330–775): "train, 400 m at 160 km/h: $4 \times 10^{-12}$ m", "plane, 38 m at 250 m/s: $1 \times 10^{-11}$ m", "space station, 109 m at 7.7 km/s: $4 \times 10^{-8}$ m", "one atom: about $10^{-10}$ m across". Under the formula: "$v^2/c^2$ is tiny at everyday speeds".

**Body:**

At everyday speeds $v^2/c^2$ is tiny, so the shrink is about $L_0 \times \frac{v^2}{2c^2}$. A plane at 250 m/s gets shorter by about $10^{-11}$ m: a tenth of the width of one atom.

That is why Newton's world, with one length for everyone, works perfectly in daily life. The difference shows only near the speed of light, as for <b>muons</b>.

**Callout (tip):** Even the space station, at 7.7 km/s, shrinks by only about 40 nm (billionths of a metre): less than the width of a typical virus.

**Changes:** `− the ship` · `+ the small-speed rule` · `+ panel: everyday shrinks`

**Metrics:** speed = 250 m/s · gamma = 1.000 000 000 000 3 · length = 37.6 m · clock = —

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the ghost ship (100 m) and the ship at $0.8c$ (60 m), smaller (scale 2.5 units per metre). Right: a `panel` "Rules" (x 360–775).

**Body:**

- A moving length is shorter: <b>$L = L_0 / \gamma$</b>, with $\gamma = 1/\sqrt{1 - v^2/c^2}$.
- The <b>proper length</b> $L_0$ is measured in the object's own frame. It is the longest.
- Only lengths along the motion shrink; height and width stay the same.
- It works both ways, and nothing is squashed: it is how each frame measures space.
- To the muon, the air is 1 km deep, not 10 km. Time dilation and length contraction tell one story.

**Callout (next):** Next: if moving clocks and rulers change, what about energy? Pushing a particle towards $c$ takes more and more energy, and $E = mc^2$ appears.

**Changes:** `− the formula and panel` · `+ the two ships, smaller` · `+ recap card`

**Metrics:** speed = 0.995c · gamma = 10.0 · length = 1.0 km · clock = 3.35 μs

## Recap

- $L = L_0 / \gamma$: a moving object or distance is shorter along its motion.
- Proper length $L_0$: measured where the object is at rest; the longest.
- Muon at $0.995c$ ($\gamma = 10$): 10 km of air is 1.0 km in its frame.
- Only the length along the motion changes; it works both ways; nothing is squashed.
- At everyday speeds the shrink is about $L_0 v^2/(2c^2)$, far smaller than an atom.

## Practice

1. A spaceship is 50 m long at rest. How long is it when it passes you at $0.6c$? — **Answer:** 40 m — _Why:_ $\gamma = 1/\sqrt{1 - 0.36} = 1.25$, so $L = 50 / 1.25 = 40$ m.
2. How fast must a ruler move to measure half its proper length? — **Answer:** $0.866c$ — _Why:_ half length needs $\gamma = 2$, so $1 - v^2/c^2 = \tfrac14$ and $v = \sqrt{0.75}\,c = 0.866c$.
3. A 2.0 m pole moves at $0.8c$. How long is it if it moves along its length? And if it is held upright and moves sideways? — **Answer:** 1.2 m; 2.0 m — _Why:_ $\gamma = 1.67$, $2.0 / 1.67 = 1.2$ m along the motion; across the motion nothing shrinks.
4. A muon is made 15 km up and falls at $0.98c$. How deep is the air in the muon's frame? — **Answer:** about 3.0 km — _Why:_ $\gamma = 1/\sqrt{1 - 0.98^2} = 5.03$, and $15 / 5.03 = 2.98$ km.
5. A star is 4.2 light-years away. A ship flies there at $0.99c$. How far is the trip for the crew, and how long does it take on their clocks? — **Answer:** about 0.59 light-years; about 0.60 years (7 months) — _Why:_ $\gamma = 7.09$, $4.2 / 7.09 = 0.59$ light-years, and $0.59 / 0.99 = 0.60$ years. (On Earth the trip takes $4.2 / 0.99 = 4.2$ years.)

## Visuals needed

- `atmosphere column` (new, for kit `physics-2d`): a column of air over a ground line with a falling particle and a height marker. Until it exists: `rect` (air, faint `blue`), `segment`s (ground, arrows, dimension), `counter` (muon), ghost `rect` with `alpha: 0.25`.
- `spaceship` (new): a body and a pointed nose whose length follows the speed, with a ghost copy at rest. Until it exists: `polygon` with points computed from $L_0/\gamma$.
- `numberLine`: a 0–100 m ruler at rest.
- `panel`: muon facts, working, the two stories, everyday shrinks, recap rules.

## Next up

`relativistic-energy`: lengths and times depend on speed; next you see that energy does too, why nothing with mass can reach $c$, and where $E = mc^2$ fits.
