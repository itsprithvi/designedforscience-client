---
id: moon-jump
module: cases
category: space
uses: [free-fall, mass-and-weight]
title: How high could you jump on the Moon?
summary: Your legs are the same on the Moon, but gravity is six times weaker. Work out how high you would go, and what does not change.
level: beginner
minutes: 6
requires: []
---

# How high could you jump on the Moon?

## Why this matters

Films show astronauts bounding across the Moon in slow, floaty hops. Two ideas from the course explain it: falling objects slow down and speed up at $g$, and $g$ on the Moon is about six times smaller. They also show what does not change: your mass.

## Metrics (HUD)

| key | label       | meaning                                  |
| --- | ----------- | ---------------------------------------- |
| g   | Gravity $g$ | the free-fall acceleration on that world |
| h   | Jump height | how far your body rises after take-off   |
| t   | Time in air | from take-off to landing                 |
| W   | Weight      | the weight of a 60 kg person there       |

## Storyboard

Model for the whole case: you leave the ground at the same speed on every world (same legs, ignore the space suit), and there is no air to slow you. "Jump height" is how far your body rises after your feet leave the ground. Stage split in two: Earth on the left (ground `rect` tone `teal`), the Moon on the right (ground `rect` tone `muted`), each with its name and $g$ under the ground. You are a `counter` (style `person`); a faint copy (alpha 0.35) stands on the ground and the solid one is at the top of the jump. 90 scene units per metre; heights are two-headed `segment`s.

### Step 1 · Jump on the Moon · problem

**Title:** How high could you jump on the Moon?

**Scene:** Left: Earth jumper at the top of a 0.5 m jump, "0.5 m". Right: Moon jumper on the ground with a dashed upward arrow, "? m" (tone `unknown`).

**Body:**

On Earth, a good jump lifts your body about <b>0.5 m</b> off the ground. Then gravity pulls you back down.

On the Moon, gravity is much weaker. If you jumped there with the same legs, how high would you go?

**Changes:** `+ Earth: a 0.5 m jump` · `+ Moon: ? m`

**Metrics:** g = 1.62 m/s² · h = ? · t = ? · W = ?

### Step 2 · Your guess · predict

**Title:** Same legs, weaker gravity

**Scene:** As step 1.

**Body:**

On the Moon, $g = 1.62$ m/s²: about 6 times smaller than Earth's 9.8 m/s². You leave the ground at the same speed as on Earth.

**Interaction:** `predict`

- Question: "How high does your body rise on the Moon?"
- "About 0.5 m: your legs are just as strong" — hint: "Your legs give the same take-off speed, but the Moon pulls you back far more gently, so it takes longer to stop you rising."
- "About 1 m: a bit higher" — hint: "How high you go depends on how hard gravity pulls back. The Moon's pull is about 6 times weaker, not 2 times."
- "About 3 m: about six times higher" ✓
- "You would float off into space" — hint: "The Moon still pulls you down at 1.62 m/s². To get away from it you would need about 2.4 km/s, not 3 m/s."

**After the reveal:** "<b>About 3 m</b>: about as high as a basketball hoop. The next two steps work it out." The Moon jumper rises to 3.0 m and its label becomes "3.0 m" (tone `result`).

**Changes:** `~ (after you answer) the Moon jump`

**Metrics:** g = 1.62 m/s² · h = ? · t = ? · W = ? (after the reveal: h = 3.0 m)

### Step 3 · Take-off speed · derive

**Title:** How fast do you leave the ground?

**Scene:** − the Moon half. Left: the Earth jumper on the ground with an upward velocity arrow (tone `blue`) "3.13 m/s" and the faint copy at 0.5 m. Right: `panel` (title "On Earth"): "at the top: $v = 0$, $a = -9.8$ m/s²", "$v^2 = u^2 + 2as$", "$0 = u^2 - 2 \times 9.8 \times 0.5$", "$u^2 = 9.8$, so $u \approx 3.13$ m/s".

**Body:**

After take-off you are in free fall: gravity slows you by 9.8 m/s every second until you stop at the top. Use $v^2 = u^2 + 2as$ with $v = 0$ at the top and $s = 0.5$ m.

$0 = u^2 - 2 \times 9.8 \times 0.5$, so $u^2 = 9.8$ and your take-off speed is $u \approx$ <b>3.13 m/s</b>.

**Callout (concept):** Going up, the acceleration is $-9.8$ m/s² (down) the whole time, the same as when you fall. That is free fall.

**Changes:** `− Moon` · `+ take-off arrow` · `+ the take-off speed worked out`

**Metrics:** g = 9.8 m/s² · h = 0.5 m · t = 0.64 s · W = 588 N

### Step 4 · On the Moon · derive

**Title:** Same speed, six times higher

**Scene:** − Earth. Right: the Moon jumper with the same arrow "3.13 m/s" and the solid jumper at 3.0 m, "3.0 m" (tone `result`). Left: `panel` (title "On the Moon"): "same take-off: $u = 3.13$ m/s, $u^2 = 9.8$", "$0 = 9.8 - 2 \times 1.62 \times s$", "$s = 9.8 \div 3.24 \approx 3.0$ m", "time in the air: $2u \div g$", "Earth 0.64 s, Moon 3.9 s".

**Body:**

Same take-off speed, but now $a = -1.62$ m/s². $0 = 9.8 - 2 \times 1.62 \times s$, so $s = 9.8 \div 3.24 \approx$ <b>3.0 m</b>.

That is $0.5 \times 6.05$: gravity is 6.05 times weaker, so it takes 6.05 times as far to stop you. You also hang in the air for about 3.9 s instead of 0.64 s, which is why Moon hops look slow.

**Callout (insight):** Time up = $u \div g$, and coming down takes as long again: $2 \times 3.13 \div 1.62 \approx 3.9$ s on the Moon.

**Changes:** `− Earth` · `+ Moon jump worked out` · `+ time in the air`

**Metrics:** g = 1.62 m/s² · h = 3.0 m · t = 3.9 s · W = 97 N

### Step 5 · Other worlds · explore

**Title:** Jump on another world

**Scene:** Earth on the left (0.5 m) stays fixed. The right half shows the chosen world: its name and $g$, its ground, and the jumper at the top of the jump with its height.

**Body:**

Switch between worlds. With the same take-off speed of 3.13 m/s, the height is $9.8 \div 2g$: the weaker the gravity, the higher you go.

On Mars ($g$ about 3.7 m/s²) you rise about 1.3 m. On the Moon, about 3.0 m.

**Interaction:** `toggle` world: Earth (9.8 m/s²), Mars (3.7 m/s²), Moon (1.62 m/s²); start Moon. The right half, its jumper's height and the metrics update. Height $= 9.8 \div 2g$; time in air $= 2 \times 3.13 \div g$; weight $= 60 \times g$.

**Changes:** `− panel` · `+ Earth and a world you choose`

**Metrics:** g = live · h = live · t = live · W = live

### Step 6 · Mass stays · insight

**Title:** Lighter, but not less of you

**Scene:** Earth and Moon halves again, each jumper standing on the ground with "60 kg" above, and a `table` under the stage centre: rows "mass: 60 kg, 60 kg", "weight: 588 N, 97 N", "jump: 0.5 m, 3.0 m".

**Body:**

A 60 kg astronaut weighs $60 \times 9.8 = 588$ N on Earth and $60 \times 1.62 \approx 97$ N on the Moon. Her <b>mass stays 60 kg</b>: there is just as much of her.

Real Apollo astronauts jumped much less than 3 m. Their stiff suits and backpacks had a mass of about 80 kg (a typical figure), and bending in them was hard.

**Callout (warn):** "Weaker gravity" does not make you easier to stop. Running into a wall on the Moon hurts as much as on Earth at the same speed: that depends on your mass, which does not change.

**Changes:** `− the toggle` · `+ mass and weight on both worlds`

**Metrics:** g = 1.62 m/s² · h = 3.0 m · t = 3.9 s · W = 97 N

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Earth and Moon jumps side by side (0.5 m and 3.0 m), with a `panel` "height $= u^2 \div 2g$".

**Body:**

- After take-off you are in free fall: gravity slows you at $g$.
- Same take-off speed, 3.13 m/s: height $= u^2 \div 2g$.
- Moon $g$ is 6.05 times smaller, so 0.5 m becomes about 3.0 m.
- Your weight drops from 588 N to 97 N; your mass stays 60 kg.
- Physics used: free fall; mass and weight.

**Callout (insight):** A ball thrown up on the Moon at the same speed also goes about 6 times higher and stays up about 6 times longer.

**Changes:** `− table` · `+ both jumps` · `+ the height rule`

**Metrics:** g = 1.62 m/s² · h = 3.0 m · t = 3.9 s · W = 97 N

## Visuals needed

- Grounds: `rect`s; jumpers: `counter` (person) with a faint copy on the ground; heights: two-headed `segment`s; velocity: `segment` with an arrow (tone `blue`).
