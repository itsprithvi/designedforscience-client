---
id: lightning-distance
module: cases
category: nature
uses: [sound, speed]
title: Counting seconds after lightning
summary: See the flash, count the seconds, hear the thunder. That count tells you how far away the storm is. Here is the 3-second rule and why it works.
level: beginner
minutes: 5
requires: []
---

# Counting seconds after lightning

## Why this matters

When a monsoon storm rolls in, people count the seconds between the flash and the thunder to tell how close it is. The count works because light and sound race to you at very different speeds. Two ideas from the course explain it: sound travels at about 343 m/s, and distance = speed × time.

## Metrics (HUD)

| key | label          | meaning                           |
| --- | -------------- | --------------------------------- |
| t   | Time gap       | seconds between flash and thunder |
| v   | Speed of sound | in air at 20 °C                   |
| d   | Distance       | how far away the bolt struck      |

## Storyboard

Pictures: a storm cloud of four filled `circle`s (tone `muted`), the bolt an open zig-zag `polygon` (tone `given`) down to a ground `segment` (y 290), and you, a person `counter` (tone `teal`) on the ground at the left. A double arrow under the ground shows the distance. Light and sound paths are `segment`s (sound dashed, tone `accent`), as in the sound lesson. Sound in air: 343 m/s (20 °C); light: $3.00 \times 10^8$ m/s.

### Step 1 · Flash, then boom · problem

**Title:** How far away was that lightning?

**Scene:** The cloud and bolt on the right ("flash!"), you on the left counting "1… 2… 3…", then "thunder!"; the distance arrow between you and the bolt labelled "? km" (tone `unknown`).

**Body:**

A storm is coming. Lightning flashes, and you start counting: one, two, three. Then the thunder rolls in, <b>3 seconds</b> after the flash.

The flash and the thunder were made at the same moment, by the same bolt. How far away did it strike?

**Changes:** `+ storm cloud and bolt` · `+ you, counting` · `+ the distance: ? km`

**Metrics:** t = 3 s · v = ? · d = ?

### Step 2 · Your guess · predict

**Title:** How far is 3 seconds?

**Scene:** As step 1. After the reveal, the distance label becomes "about 1 km" (tone `result`).

**Body:**

From the sound lesson: sound travels at about 343 m/s in air. Light is far faster.

**Interaction:** `predict`

- Question: "The thunder came 3 s after the flash. The bolt struck about…"
- "343 m away: sound goes 343 m/s" — hint: "343 m is how far sound goes in one second. You counted three."
- "About 1 km away" ✓
- "About 3 km away: a kilometre for each second" — hint: "Sound is slower than that: it takes about 3 s, not 1 s, to go 1 km."
- "Right overhead: they start at the same time" — hint: "They do start together, at the bolt. But light reaches you almost at once, and sound takes its time."

**After the reveal:** "<b>About 1 km.</b> The flash reaches you almost at once. The thunder travels at 343 m/s, so in 3 s it covers about $3 \times 343 = 1029$ m."

**Changes:** `~ (after you answer) the distance`

**Metrics:** t = 3 s · v = ? · d = ? (after the reveal: v = 343 m/s · d = about 1 km)

### Step 3 · Light wins the race · insight

**Title:** Why you see it before you hear it

**Scene:** The bolt, you and the distance "1.03 km". Two arrows from the bolt to you: "light: 0.000 003 4 s" (tone `given`) and, dashed, "sound: 3 s" (tone `accent`). `panel` (title "Who gets there first?"): "light: 300 000 000 m/s", "1 km in about 0.000 003 3 s", "sound: 343 m/s", "1 km in about 2.9 s".

**Body:**

Light travels at 300 000 000 m/s. It crosses 1 km in about 0.000 003 3 s, far too short to notice. For counting, the flash arrives <b>at once</b>.

Sound is nearly a million times slower: 343 m/s. It takes about <b>2.9 s</b> to cross the same kilometre. The gap you count is the time the sound spent on its way.

**Changes:** `− counting` · `+ light and sound paths` · `+ the race in numbers`

**Metrics:** t = 3 s · v = 343 m/s · d = ?

### Step 4 · Distance = speed × time · derive

**Title:** Distance = speed × time

**Scene:** The bolt, you and the distance "1.03 km". `panel` (title "Speed = distance ÷ time"): "distance = speed × time", "$= 343\ \text{m/s} \times 3\ \text{s} = 1029$ m", "1 km: $1000 \div 343 = 2.9$ s", "km ≈ seconds ÷ 3".

**Body:**

From the speed lesson, speed = distance ÷ time, so <b>distance = speed × time</b>. Sound went for 3 s at 343 m/s: $343\ \text{m/s} \times 3\ \text{s} = 1029$ m, about 1.03 km. The units: m/s × s leaves m.

A shortcut: 1 km takes sound $1000 \div 343 = 2.9$ s, about 3 s. So <b>divide the seconds by 3</b> to get kilometres.

**Callout (warn):** It is not one kilometre per second. Sound needs about 3 s for each kilometre, so 3 s means about 1 km, not 3 km. (In miles, it is about 5 s per mile.)

**Changes:** `− light and sound paths` · `+ the working` · `~ the distance: 1.03 km`

**Metrics:** t = 3 s · v = 343 m/s · d = 1.03 km

### Step 5 · Count the seconds · explore

**Title:** Longer gap, farther storm

**Scene:** Zoomed out: a 0–10 km `numberLine` under the ground, 60 scene units per km, starting at you. The cloud and bolt move to the distance for the slider's count. Below: "… s × 343 m/s = … m = … km" (tone `result`) and "rule of 3: … ÷ 3 = … km" (tone `muted`).

**Body:**

Drag the slider to change how many seconds you count. Each extra second puts the storm another 343 m away.

Compare the exact answer with the rule of 3. It is a little short, by about 3%, but close enough to judge a storm.

**Interaction:** `slider` seconds counted, 3 to 30, step 1, start 3. The bolt, the working and the metrics update. Values: 3 s → 1.03 km (rule: 1 km), 10 s → 3.43 km (3.3 km), 30 s → 10.29 km (10 km).

**Callout (tip):** If you can hear thunder at all, the storm is close enough for lightning to reach you. Go indoors, and wait 30 minutes after the last thunder before going out.

**Changes:** `~ zoom out: a 10 km ruler` · `+ slider: seconds counted` · `~ the working`

**Metrics:** t = live · v = 343 m/s · d = live

### Step 6 · Why thunder rumbles · insight

**Title:** One crack, a long rumble

**Scene:** A tall bolt, 3 km up, 1.03 km from you (80 scene units per km). Two dashed sound paths: from its bottom, "from the bottom: 3.0 s", and from its top, "from the top: 9.2 s"; "bolt 3 km tall". `panel` (title "One bolt, many distances"): "bottom: 1.03 km away", "sound takes $1029 \div 343 = 3.0$ s", "top, 3 km up: about 3.17 km away", "sound takes $3170 \div 343 = 9.2$ s", "rumble lasts from 3 s to 9 s".

**Body:**

A bolt is not a dot: it can be several kilometres long. Sound from its bottom, 1.03 km away, arrives first, after 3 s. Sound from its top, 3 km up and about 3.17 km away, arrives <b>about 9 s</b> after the flash.

So one bolt gives a long rumble. Count to the <b>first</b> sound of the thunder: that comes from the nearest part.

**Callout (insight):** 343 m/s is the speed in air at 20 °C. In colder air sound is a little slower, about 331 m/s at 0 °C, which changes the answer by only a few percent.

**Changes:** `− the slider` · `+ a tall bolt` · `+ sound from its top and bottom`

**Metrics:** t = 3 s · v = 343 m/s · d = 1.03 km

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The bolt, you and the distance "1.03 km"; `panel` (title "Rules"): "light: arrives at once", "sound: 343 m/s", "km ≈ seconds ÷ 3".

**Body:**

- Light from the bolt arrives almost at once. Thunder travels at about 343 m/s.
- Distance = speed × time: 3 s × 343 m/s = 1029 m, about 1 km.
- Sound takes about 3 s per kilometre: divide the seconds by 3.
- Count to the first sound of the thunder.
- Physics used: sound; speed.

**Callout (insight):** Count again a minute later. If the gap is shrinking, the storm is coming towards you.

**Changes:** `− the tall bolt` · `+ rules`

**Metrics:** t = 3 s · v = 343 m/s · d = 1.03 km

## Visuals needed

- Storm: filled `circle`s for the cloud, an open zig-zag `polygon` for the bolt, a ground `segment`, a person `counter`.
- Paths and distance: `segment`s with arrow heads (sound dashed); a `numberLine` in km for the explore step.
