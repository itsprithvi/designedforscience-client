---
id: hook-beginner
module: hooks
title: The hammer and the feather
summary: An astronaut drops a hammer and a feather on the Moon. Which one lands first?
level: beginner
minutes: 3
requires: []
curricula: [Hook for the Beginner layer (Modules 00–06)]
---

# The hammer and the feather

## Why this matters

For about 2,000 years, people believed heavy things fall faster, because that is what you see every day. Testing that belief carefully is where physics begins. The Beginner layer teaches you to measure, to describe motion and to find the forces behind it.

## Metrics (HUD)

| key    | label  | meaning                            |
| ------ | ------ | ---------------------------------- |
| time   | Time   | seconds since the astronaut let go |
| height | Height | height of both objects, in metres  |
| speed  | Speed  | how fast they are falling, in m/s  |

## Storyboard

### Step 1 · The puzzle · problem

**Title:** A hammer and a feather on the Moon

**Scene:** Grey Moon ground (`polygon`, y 400 to the bottom). An astronaut (`counter` style `person`, large) at x 300. At shoulder height (1.6 m, y 150), a hammer (`group` box, dark, "1.32 kg") at x 360 and a feather (`counter`, light, "0.03 kg") at x 420. A height ruler on the left (0 m at the ground, 1.6 m at the hand). Right: `text` "Which lands first? ?" (tone `unknown`).

**Body:**

In 1971 an astronaut on the Moon held out a <b>hammer</b> (1.32 kg) and a <b>falcon feather</b> (0.03 kg), and let go of both at the same moment, from 1.6 m up.

The hammer is 44 times heavier. Which one reached the ground first?

**Changes:** `+ Moon ground` · `+ astronaut, hammer, feather` · `+ question`

**Metrics:** time = 0 s · height = 1.6 m · speed = 0 m/s

### Step 2 · Your guess · predict

**Title:** Which lands first?

**Scene:** As step 1, with four answer cards on the right.

**Body:**

Think about dropping a coin and a feather in your room. Now make a guess for the Moon.

**Interaction:** `predict`

- Question: "On the Moon, which lands first?"
- "The hammer: it is heavier" — hint: "The hammer is pulled harder, yes. But a heavier thing is also harder to get moving. Which wins?"
- "The feather: it is lighter" — hint: "Nothing pushes the feather down faster than the hammer. It has no engine."
- "They land together" ✓
- "The feather floats away" — hint: "The Moon has gravity: it is why astronauts come back down when they jump. And there is no air to carry the feather."

**After the reveal:** "They <b>land together</b>, 1.4 seconds later. The astronaut said: 'Mr Galileo was correct.' Drag time forward and watch."

**Changes:** `+ answer cards`

**Metrics:** time = 0 s · height = 1.6 m · speed = 0 m/s

### Step 3 · Let go · explore

**Title:** Side by side all the way down

**Scene:** As step 1 without cards. Hammer and feather sit at the same height, given by the slider. A faint trail of dots shows where both were every 0.2 s (`counter`s, small): the gaps grow, because they speed up.

**Body:**

Drag the slider to move time forward. The hammer and the feather stay <b>level the whole way</b>. Both start slowly and speed up.

They land after about <b>1.4 seconds</b>, moving at 2.3 m/s. On Earth, with no air, the same drop would take only 0.57 s, because Earth pulls harder.

**Interaction:** `slider` time, 0–1.40 s, step 0.05, start 0.

**Changes:** `+ slider` · `+ trail dots` · `− answer cards`

**Metrics:** time = t s · height = 1.6 − 0.81t² m (to 2 dp, never below 0) · speed = 1.62t m/s (1 dp)

Check values: 0.5 s → 1.40 m, 0.8 m/s · 1.0 s → 0.79 m, 1.6 m/s · 1.40 s → 0.01 m, 2.3 m/s. Lands at 1.41 s at 2.28 m/s.

### Step 4 · Why feathers float · insight

**Title:** Blame the air

**Scene:** Two side-by-side tubes on Earth, each with a coin and a feather after the same time (0.4 s). Left tube "with air": coin near the bottom, feather near the top, small `vector`s pushing up on the feather (air resistance). Right tube "air pumped out": coin and feather level, near the bottom.

**Body:**

On Earth, the feather falls slowly because it has to push its way through <b>air</b>. Air pushes back on a wide, light feather much more than on a small, heavy coin.

Pump the air out of a tube and a feather drops like a stone. The Moon has no air, so it is a perfect test.

**Interaction:** `toggle` air: "With air" / "No air". With air, the feather lags; without, both are level.

**Callout (warn):** "Heavy things fall faster" is really "air slows light, wide things more". Without air, every object falls the same way.

**Changes:** `− Moon` · `+ two tubes` · `+ air-resistance arrows` · `+ toggle`

**Metrics:** time = 0.4 s · height = — · speed = —

### Step 5 · Why the same? · derive

**Title:** Pulled harder, but harder to move

**Scene:** Hammer and feather side by side, each with a downward weight `vector` (hammer's arrow 44× longer, drawn with a break). Right: `panel`, lines revealed together: "pull on hammer: 1.32 kg × 1.62 = 2.14 N" · "pull on feather: 0.03 kg × 1.62 = 0.0486 N" · "speed-up = pull ÷ mass" · "hammer: 2.14 ÷ 1.32 = 1.62 m/s²" · "feather: 0.0486 ÷ 0.03 = 1.62 m/s²".

**Body:**

The Moon pulls the hammer 44 times harder. But the hammer has 44 times more mass, so it is 44 times harder to speed up. The two effects <b>cancel exactly</b>.

So both speed up by 1.62 m/s every second. You will meet this rule properly as <b>F = ma</b>.

**Changes:** `− tubes` · `+ weight arrows` · `+ panel`

**Metrics:** time = 1.41 s · height = 0 m · speed = 2.3 m/s

### Step 6 · Your Beginner path · recap

**Title:** What you'll learn next

**Scene:** Module cards: "00 Measuring: units, sizes and errors" · "01 Motion: speed and acceleration" · "02 Forces: Newton's laws" · "03 Energy" · "04 Heat" · "05 Waves, sound and light" · "06 Electricity and magnetism".

**Body:**

You just measured a fall, described it with numbers and explained it with forces. That is the whole method of physics, and the Beginner layer teaches each part properly.

<b>Don't trust what things seem to do. Test it.</b>

**Callout (next):** Start with what physics is: noticing, measuring and predicting.

**Changes:** `− panel` · `+ module cards`

**Metrics:** time = 1.41 s · height = 0 m · speed = 2.3 m/s

## Visuals needed

- Ground and tubes from `polygon`/`group`; astronaut, feather and trail from `counter`; hammer from `group` or `block`.
- Weight and air-resistance arrows from `vector`.
- Module cards (as in the math hooks).
