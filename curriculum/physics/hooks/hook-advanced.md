---
id: hook-advanced
module: hooks
title: The clocks in GPS satellites
summary: Satellite clocks gain 38 millionths of a second a day. Does that tiny slip matter to your phone's map?
level: advanced
minutes: 3
requires: []
curricula: [Hook for the Advanced layer (Modules 15–18)]
---

# The clocks in GPS satellites

## Why this matters

Relativity sounds like something for spaceships near the speed of light. Yet your phone's map would be useless without it. The Advanced layer goes past everyday physics: relativity, quantum physics, the nucleus and the electronics they make possible.

## Metrics (HUD)

| key   | label     | meaning                                                    |
| ----- | --------- | ---------------------------------------------------------- |
| days  | Days      | days since the satellite clock was set                     |
| gap   | Clock gap | how far ahead the satellite clock is, in microseconds (μs) |
| error | Map error | how far off your position would be, in km                  |

## Storyboard

### Step 1 · The puzzle · problem

**Title:** A clock that runs fast in space

**Scene:** Earth (`counter` large circle, blue) at the bottom-left, with a phone dot on it. A satellite (`group` box with panels) high up, at 20,200 km, with a clock face label. A dashed signal line from the satellite to the phone. Right: `text` "38 μs a day: does it matter? ?" (tone `unknown`).

**Body:**

GPS satellites fly 20,200 km up. Each carries a very precise clock. Your phone works out where you are from <b>how long their signals take</b> to arrive.

Up there, the satellite clocks run fast by <b>38 microseconds a day</b> (38 millionths of a second). If engineers ignored this, would your map notice?

**Changes:** `+ Earth and phone` · `+ satellite` · `+ signal` · `+ question`

**Metrics:** days = 1 · gap = 38.5 μs · error = ?

### Step 2 · Your guess · predict

**Title:** How far off after one day?

**Scene:** As step 1, with four answer cards.

**Body:**

38 microseconds is far shorter than a blink, which takes about 100,000 microseconds. Make a guess.

**Interaction:** `predict`

- Question: "After one day, how far off would your position be?"
- "About 1 cm" — hint: "Think about how far a radio signal travels in one microsecond."
- "About 1 m" — hint: "Bigger. The signal moves at the speed of light."
- "About 100 m" — hint: "Bigger still: 38 microseconds is 38 × 300 m."
- "More than 10 km" ✓

**After the reveal:** "About <b>11.5 km</b>, and it keeps growing every day. Drag the days forward."

**Changes:** `+ answer cards`

**Metrics:** days = 1 · gap = 38.5 μs · error = ?

### Step 3 · Let the days pass · explore

**Title:** A map that drifts away

**Scene:** A map strip of a city (`segment` streets on a light grid). A blue dot "where you are" fixed; a red dot "where GPS says" moving away along a ruler labelled in km as days grow. Right: two clock faces "ground" and "satellite" with the satellite clock's gap in μs.

**Body:**

Drag the slider. Every day the satellite clock gains about 38.5 μs, and the position error grows by about <b>11.5 km</b>.

After a week you would be <b>80 km</b> away from where you are: a different city.

**Interaction:** `slider` days, 0–7, step 0.5, start 1.

**Changes:** `− answer cards` · `+ map and dots` · `+ clocks` · `+ slider`

**Metrics:** days = d · gap = 38.5 × d μs (1 dp) · error = 11.5 × d km (1 dp)

Check values: 0.5 → 19.3 μs, 5.8 km · 1 → 38.5, 11.5 · 2 → 77.0, 23.1 · 7 → 269.5, 80.8.

### Step 4 · Where 38 μs comes from · derive

**Title:** Two effects of relativity

**Scene:** The satellite with two labelled `vector`s: "moving fast (3.87 km/s): −7.2 μs a day" and "weaker gravity up high: +45.7 μs a day". Right: `panel`, lines revealed together: "moving clocks run slow: −7.2 μs" · "clocks higher in gravity run fast: +45.7 μs" · "together: +38.5 μs a day" · "light goes 300 m each μs" · "38.5 × 0.3 km = 11.5 km".

**Body:**

Two strange facts of relativity pull in opposite ways. A <b>moving clock runs slow</b>, and a clock <b>higher up in gravity runs fast</b>. For GPS the second effect wins.

Light travels 300 m in one microsecond, so every microsecond of clock error is 300 m of map error. That is why GPS clocks are deliberately set to tick slow before launch.

**Callout (warn):** "Relativity only matters near the speed of light" is wrong. Tiny effects matter whenever you measure precisely, and GPS times signals to a few billionths of a second.

**Changes:** `− map` · `+ effect arrows` · `+ panel`

**Metrics:** days = 1 · gap = 38.5 μs · error = 11.5 km

### Step 5 · Your Advanced path · recap

**Title:** What you'll learn next

**Scene:** Module cards: "15 Quantum physics: light in lumps, waves of matter" · "16 Nuclear and particle physics" · "17 Electronics: diodes, transistors, logic" · "18 Relativity and the universe".

**Body:**

You just met a clock that ticks at a different rate depending on speed and height. The Advanced layer explains this and the other big surprises of modern physics: quantum physics, the nucleus, electronics and the history of the universe.

<b>The deeper you look, the stranger the world gets, and the more precisely we can test it.</b>

**Callout (next):** Start with the photoelectric effect: the experiment that showed light comes in lumps.

**Changes:** `− panel` · `+ module cards`

**Metrics:** days = 1 · gap = 38.5 μs · error = 11.5 km

## Visuals needed

- Earth, satellite, phone from `counter`/`group`/`polygon`; map from `segment`s; clock faces from `circle`/`segment` or `card`.
- Effect arrows from `vector`.
- Module cards.
