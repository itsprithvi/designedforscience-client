---
id: thunder-distance
module: cases
category: health
uses: [rates-and-speed, units-of-measurement]
title: Count the seconds to the lightning
summary: See the flash, count to the boom, divide by 3. Why counting tells you how far away a storm is.
level: intermediate
minutes: 6
requires: []
---

# Count the seconds to the lightning

## Why this matters

In a thunderstorm, people count the seconds between the flash and the boom. It is not a superstition: it is speed = distance ÷ time, and it tells you how close the storm is and whether it is time to go indoors.

## Metrics (HUD)

| key  | label      | meaning                               |
| ---- | ---------- | ------------------------------------- |
| time | Delay      | seconds from the flash to the thunder |
| dist | Distance   | how far away the lightning struck     |
| rule | Quick rule | the "seconds ÷ 3" estimate, in km     |

## Storyboard

Scene for steps 1–4: sky (`polygon`, tone `blue`, faint) above a ground line at y 360. You (`counter` style `person`) stand at x 100. The storm is to the right: a cloud of overlapping `pie`s (tone `muted`) and a zig-zag lightning bolt (`polygon`, tone `given`) striking the ground. A `numberLine` in km under the ground, 0 at your feet, 150 units per km. Text "1, 2, 3, 4, 5, 6… BOOM!" at the top left.

### Step 1 · Flash, then boom · problem

**Title:** How far away is the storm?

**Scene:** The storm scene, bolt at about 2 km. Three sound-wave `arc`s spread from the strike towards you, still on the way. A `segment` with arrows from you to the strike, labelled "? km" (tone `unknown`).

**Body:**

You see a flash of lightning. You count: one, two, three, four, five, six. Then you hear the thunder.

Lightning makes the flash and the thunder at the same moment. So why do they reach you at different times, and how far away was the strike?

**Changes:** `+ storm` · `+ you` · `+ sound waves` · `+ distance ?`

**Metrics:** time = 6 s · dist = ? · rule = ?

### Step 2 · A race · insight

**Title:** Light wins the race

**Scene:** As step 1, plus a dashed `segment` (tone `given`) straight from the bolt to your eyes labelled "light: about 300,000 km/s", and a label on the sound waves "sound: about 343 m/s".

**Body:**

Light travels about <b>300,000 km every second</b>. Across 3 km it takes about 10 millionths of a second: for you, no wait at all.

Sound in air is far slower: about <b>343 metres every second</b>, written 343 m/s (at about 20 °C). The thunder is still on its way while you count.

**Callout (concept):** Speed = distance ÷ time. The light's time is so tiny that the whole delay you count is the sound's travel time.

**Changes:** `+ light ray` · `+ speed labels`

**Metrics:** time = 6 s · dist = ? · rule = ?

### Step 3 · Your guess · predict

**Title:** Six seconds of sound

**Scene:** As step 2.

**Body:**

The sound took about 6 seconds to reach you, moving at about 343 m each second.

**Interaction:** `predict`

- Question: "How far away was the lightning?"
- "About 6 km" — hint: "That needs sound to go 1 km every second. It goes about 343 m: about a third of that."
- "About 2 km" ✓
- "About 343 m" — hint: "343 m is how far sound goes in one second. You counted six."
- "About 20 km" — hint: "Too far. Sound covers 1 km in about 3 seconds."

**After the reveal:** "About <b>2 km</b>. Six seconds of sound at about 343 m each second is about 2,058 m." The distance label becomes "≈ 2.1 km" (tone `result`).

**Changes:** `~ distance ? → about 2 km`

**Metrics:** time = 6 s · dist = ? · rule = ? (after the reveal: dist = 2.1 km)

### Step 4 · Work it out · derive

**Title:** Distance = speed × time

**Scene:** − the light ray. The sound waves reach you. `panel` (top left): "distance = speed × time", "$= 343 \times 6 = 2058$ m", "$2058 \div 1000 \approx 2.1$ km", "1 km: $1000 \div 343 \approx 2.9$ s".

**Body:**

Distance = speed × time, so $343 \times 6 = 2058$ m. There are 1,000 m in a kilometre, so that is about <b>2.1 km</b>.

Turn it round: sound needs $1000 \div 343 \approx 2.9$ seconds to cover 1 km. Call it <b>3 seconds per km</b>. So: count the seconds and divide by 3.

**Callout (warn):** You may hear "divide by 5". That rule gives the distance in miles, not kilometres. In km, divide by 3.

**Changes:** `− light ray` · `+ panel` · `~ sound reaches you`

**Metrics:** time = 6 s · dist = 2.1 km · rule = 2 km

### Step 5 · Count again · explore

**Title:** Count any storm

**Scene:** The `numberLine` zooms out to 0–12 km (55 units per km). The storm slides to match the slider: the bolt stands at seconds × 0.343 km. The distance `segment` and its label follow.

**Body:**

Drag the slider to change how many seconds you count. The distance is the seconds × 343 m. As a quick rule, seconds ÷ 3 gives kilometres.

The quick rule gives a little less than the true distance, about 3% short. That errs on the safe side: the storm seems a little closer than it is.

**Interaction:** `slider` seconds, 1 to 30, step 1, start 6. The storm, distance label and metrics update.

**Changes:** `~ scale zooms out` · `~ storm follows the count`

**Metrics:** time = live · dist = live (seconds × 0.343 km) · rule = live (seconds ÷ 3 km)

### Step 6 · Stay safe · insight

**Title:** The 30-second rule

**Scene:** The storm at 30 seconds, about 10.3 km away. A shaded band (`polygon`, tone `error`, faint) over the ground from you to the storm, labelled "lightning can reach here". A small house (`polygon`s) behind you.

**Body:**

Lightning can strike more than 10 km away from the storm that makes it. If you count <b>30 seconds or less</b>, the storm is within about 10 km: go indoors.

Then wait about 30 minutes after the last thunder before going back out. Counting turns a scary sound into a number you can act on.

**Callout (tip):** Thunder can be heard up to about 15 km away. If you can hear it, the storm is close enough to matter.

**Changes:** `+ danger zone` · `+ house` · `~ storm at 30 seconds`

**Metrics:** time = 30 s · dist = 10.3 km · rule = 10 km

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The step 4 scene, small numbers: "6 s → about 2 km", and the panel "seconds ÷ 3 = km".

**Body:**

- Light arrives almost instantly; thunder travels at about 343 m/s.
- Distance = speed × time: 6 s × 343 m/s = 2,058 m, about 2 km.
- Quick rule: seconds ÷ 3 = kilometres (÷ 5 is for miles).
- 30 seconds or less: go indoors.
- Maths used: rates and speed; units of measurement.

**Callout (insight):** The same trick measures many things: an echo off a cliff, a firework far away, even how deep the sea is (with sound in water).

**Changes:** `+ summary`

**Metrics:** time = 6 s · dist = 2.1 km · rule = 2 km

## Visuals needed

- Cloud: overlapping one-part `pie`s; bolt: a `polygon`; sound: `arc`s centred on the strike; house: `polygon`s.
