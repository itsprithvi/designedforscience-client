---
id: seatbelts-and-airbags
module: cases
category: transport
uses: [momentum, newtons-second-law]
title: Why a seatbelt saves your life
summary: A crash at 50 km/h, the same change in momentum either way, and why stretching the stop from 0.01 s to 0.15 s cuts the force fifteen times.
level: beginner
minutes: 6
requires: []
---

# Why a seatbelt saves your life

## Why this matters

Every car has seatbelts and most have airbags, and the law tells you to wear the belt. The reason is a single line of physics from the momentum lesson: force × time = change in momentum. Stretch the time and the force shrinks.

## Metrics (HUD)

| key | label     | meaning                                    |
| --- | --------- | ------------------------------------------ |
| p   | Momentum  | the passenger's momentum before the crash  |
| t   | Stop time | how long the stop takes                    |
| F   | Force     | the average force that stops the passenger |
| x   | × weight  | that force compared with your weight       |

## Storyboard

Model for the whole case: a 70 kg passenger in a car at 50 km/h (13.9 m/s) that hits a wall and stops. Forces are average forces over the stop. Car: a side-view `rect` body, a `polygon` cabin and two `circle` wheels; the passenger is a `counter` (style `person`) inside the cabin. The wall is a `rect` (tone `muted`).

### Step 1 · A crash at 50 km/h · problem

**Title:** What does it take to stop you?

**Scene:** Ground line at y 340. The car (front at x 430) heads right towards the wall (x 660–690). The passenger sits in the cabin. A velocity arrow (tone `blue`) above the car: "13.9 m/s (50 km/h)". Under the car: "you: 70 kg". Top: "How hard must something push to stop you?" (tone `unknown`).

**Body:**

You are a passenger in a car driving at 50 km/h, about 13.9 m/s. Your mass is 70 kg. The car hits a wall and stops.

The car stops, but you keep moving until something pushes you back. With no seatbelt, that something is the dashboard or the windscreen. How hard does it push?

**Changes:** `+ car at 50 km/h` · `+ you, 70 kg` · `+ wall`

**Metrics:** p = ? · t = ? · F = ? · x = ?

### Step 2 · Guess the force · predict

**Title:** Stopped by the dashboard in 0.01 s

**Scene:** The car slides to the wall (front at x 660). The passenger has slid to the front of the cabin. Top: "no seatbelt: the dashboard stops you in about 0.01 s". Below the car: "force on you: ? N" (tone `unknown`).

**Body:**

A hard dashboard does not give. It stops you in about 0.01 s: one hundredth of a second (a typical figure for a hard hit).

Your weight is about 690 N. How big is the force that stops you?

**Interaction:** `predict`

- Question: "How big is the force from the dashboard?"
- "About 700 N, like your weight: you could hold yourself back with your arms" — hint: "Your weight is the push of gravity. Here you lose 13.9 m/s in just 0.01 s: that takes a far bigger push. Try $F = ma$."
- "About 7000 N" — hint: "That would stop you in about 0.14 s. The dashboard does it in 0.01 s, so the force is 14 times bigger again."
- "About 97 000 N" ✓
- "None: you stop when the car stops" — hint: "The wall pushes the car, not you. A moving body keeps moving until a force acts on it (Newton's first law)."

**After the reveal:** "<b>About 97 000 N</b>: as much as the weight of about 10 tonnes. The next step works it out." The label becomes "force on you: 97 300 N" (tone `error`).

**Changes:** `~ the car hits the wall` · `~ you slide forward` · `~ (after you answer) the force`

**Metrics:** p = ? · t = 0.01 s · F = ? · x = ? (after the reveal: F = 97 300 N)

### Step 3 · Work it out · derive

**Title:** Force × time = change in momentum

**Scene:** − the car. `panel` (left, title "No seatbelt"): "before: $p = 70 \times 13.9 \approx 973$ kg·m/s", "after: $p = 0$", "so $F \times t = 973$ N s", "$F = 973 \div 0.01 = 97\,300$ N", "your weight: $70 \times 9.8 = 686$ N", "$97\,300 \div 686 \approx 140$". Right: two bars on a base line at y 360: "your weight" (686 N, a sliver) and "dashboard push" (97 300 N, 260 units tall, tone `error`), with "140 ×" between.

**Body:**

Before the crash your momentum is $p = mv = 70 \times 13.9 \approx 973$ kg·m/s. After it, zero. The force × time (the impulse) must equal that change: $F \times t = 973$ N s.

So $F = 973 \div 0.01 = 97\,300$ N. Your weight is $70 \times 9.8 = 686$ N, so this push is about <b>140 times your weight</b>. No arms can hold that.

**Callout (concept):** The same answer from $F = ma$: you lose 13.9 m/s in 0.01 s, so $a = 13.9 \div 0.01 = 1390$ m/s², and $F = 70 \times 1390 = 97\,300$ N.

**Changes:** `− car` · `+ the momentum worked out` · `+ bars: your weight and the dashboard's push`

**Metrics:** p = 973 kg·m/s · t = 0.01 s · F = 97 300 N · x = 140

### Step 4 · Stretch the stop · explore

**Title:** Take longer to stop

**Scene:** Left: you (`counter` person, r 36) in front of a padded wall, with the stopping force as an arrow (tone `accent`) whose tail is on you and whose length grows with the force; its size above it. Top left: "$F = 973 \div t$" with the numbers filled in, and "≈ … × your weight". Right: force–time graph (`axes`, 0–0.2 s, 0–100 kN) with a `rect` bar from 0 to $t$, height $F$: "area = 973 N s".

**Body:**

Drag the slider to make the stop take longer. The change in momentum is always 973 kg·m/s, so the bar's area stays the same: a longer bar must be a lower one.

Ten times the time, a tenth of the force. At 0.15 s the force is about <b>6490 N</b>, about 9.5 times your weight.

**Interaction:** `slider` stopping time, 0.01 to 0.20 s, step 0.01, start 0.01. The arrow, its label, the bar, the equation and the metrics update. $F = 973 \div t$, shown to the nearest 10 N.

**Changes:** `− panel and bars` · `+ you with the stopping force` · `+ force–time graph`

**Metrics:** p = 973 kg·m/s · t = live · F = live · x = live

### Step 5 · Belt and airbag · insight

**Title:** What the belt and airbag really do

**Scene:** The car at the wall again (top half, base y 220). This time a belt (`segment` across the passenger, tone `given`) and an airbag (`circle`, filled, tone `given`) in front. `table` below: rows "dashboard: 0.01 s, 97 300 N, 140 ×" and "belt and airbag: 0.15 s, 6490 N, 9.5 ×" (highlighted).

**Body:**

A seatbelt stretches a little, the airbag squashes, and the car's front crumples. Together they stretch your stop to about 0.15 s, over about a metre instead of a few centimetres.

Same 973 kg·m/s lost, but the force falls to about <b>6490 N</b>: about 15 times smaller than the dashboard's push. That is the difference between walking away and not.

**Callout (insight):** The belt also spreads the push over your hips and chest, the strongest parts of your body, instead of your head hitting one small spot.

**Changes:** `− you and graph` · `+ car with belt and airbag` · `+ table: hard stop and soft stop`

**Metrics:** p = 973 kg·m/s · t = 0.15 s · F = 6490 N · x = 9.5

### Step 6 · Hold on tight? · insight

**Title:** Could you hold a child on your lap?

**Scene:** `panel` (left, title "A 10 kg child"): "$p = 10 \times 13.9 = 139$ kg·m/s", "stopped in 0.15 s, like you", "$F = 139 \div 0.15 \approx 930$ N", "holding up 95 kg: $95 \times 9.8 \approx 930$ N". Right: you (big `counter` person) and the child (small `counter` person) in front of you, with "your arms would need about 930 N" (tone `error`) above, and a heavy box `rect` "95 kg" beside them.

**Body:**

Some people think they can hold a small child safely on their lap. A 10 kg child at 50 km/h has $10 \times 13.9 = 139$ kg·m/s. Even in a soft 0.15 s stop, your arms would need $139 \div 0.15 \approx 930$ N.

That is like holding up a <b>95 kg weight</b> in a split second. Nobody can.

**Callout (warn):** "I'll brace myself" and "I'll hold on" are the traps. In a crash the forces are many times your weight, so only a belt or a child seat, fixed to the car, can supply them.

**Changes:** `− car and table` · `+ you holding a 10 kg child` · `+ the force your arms would need`

**Metrics:** p = 139 kg·m/s · t = 0.15 s · F = 930 N · x = —

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** `panel` (left, title "Rules"): "$Ft$ = change in $p$", "same $p$ to lose either way", "0.01 s → 97 300 N", "0.15 s → 6490 N". Right: the force–time graph at 0.15 s.

**Body:**

- In a crash you keep moving until a force stops you.
- Force × time = change in momentum: 973 kg·m/s to lose at 50 km/h.
- A dashboard stops you in 0.01 s: about 97 000 N, 140 times your weight.
- Belt, airbag and crumple zone stretch it to 0.15 s: about 6500 N.
- Physics used: momentum; Newton's second law.

**Callout (insight):** Helmets, crash barriers and the sand at the end of a long-jump pit all work the same way: they make the stop take longer.

**Changes:** `− child` · `+ rules` · `+ graph at 0.15 s`

**Metrics:** p = 973 kg·m/s · t = 0.15 s · F = 6490 N · x = 9.5

## Visuals needed

- Car: `rect` body, `polygon` cabin, `circle` wheels; passenger `counter` (person); belt `segment`; airbag filled `circle`.
- Force–time graph: `axes` plus a `rect` bar whose area is the impulse, as in the momentum lesson.
