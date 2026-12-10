---
id: connected-bodies
module: 07-vectors-and-2d-motion
title: Pulleys, strings and connected bodies
summary: A 1 kg mass hangs over a pulley and drags a trolley across a bench. Why does the string pull with less than 9.8 N?
level: intermediate
minutes: 9
requires: [free-body-diagrams, inclined-planes]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Pulleys, strings and connected bodies

## Why this matters

A lift cabin hangs on a cable over a pulley, with a heavy counterweight on the other side. A bucket is hauled up a well. In the school lab, a hanging mass drags a trolley along a bench. In each case two bodies are tied together by one string and must move together. One free-body diagram for each body, plus one fact about the string, tells you how fast they speed up and how hard the string pulls.

## Goals

1. Explain why bodies joined by a tight string share one acceleration and one tension (ticks at step 2)
2. Draw a free-body diagram for each body and solve for $a$ and $T$ (ticks at step 4)
3. Treat the joined bodies as one object to find the acceleration quickly (ticks at step 5)
4. Explain why the tension is less than the hanging weight while things speed up (ticks at step 6)
5. Solve two masses over a pulley, and a trolley pulled up a slope (ticks at step 8)

## Misconceptions this lesson fixes

- **The string passes on the whole hanging weight, so it pulls with 9.8 N** → the hanging mass speeds up downwards, so the string must pull it up with less than its weight: 7.35 N here (steps 3–4).
- **The hanging mass falls at $g$, and only the trolley is slower** → the string ties them together, so both have the same acceleration, 2.45 m/s² (steps 2 and 4).
- **The tension is different at the two ends of the string** → a light string over a smooth pulley pulls with the same $T$ at both ends (step 2).
- **A heavy enough hanging mass makes the tension equal its weight** → the tension always stays below the hanging weight, and the acceleration always stays below $g$ (step 6).

## Metrics (HUD)

| key   | label         | meaning                                                       |
| ----- | ------------- | ------------------------------------------------------------- |
| drive | Driving force | the resultant force on the joined bodies, taken as one object |
| a     | Acceleration  | the acceleration both bodies share                            |
| t     | Tension       | how hard the string pulls, the same all along it              |

Checked numbers (python3), $g = 9.8$ m/s². Bench: trolley 3 kg, hanging mass 1 kg; driving force $1 \times 9.8 = 9.8$ N; $a = 9.8 \div 4 = 2.45$ m/s²; $T = 3 \times 2.45 = 7.35$ N, and also $1 \times (9.8 - 2.45) = 7.35$ N. Slider, hanging mass $m$ with the 3 kg trolley: $a = 9.8m \div (3 + m)$, $T = 3a$: 0.5 kg → 1.40 m/s², 4.20 N (W 4.9 N); 1 kg → 2.45, 7.35 (9.8); 2 kg → 3.92, 11.76 (19.6); 3 kg → 4.90, 14.70 (29.4); 5 kg → 6.125, 18.375 (49 N). Two hanging masses 6 kg and 4 kg: driving force $(6 - 4) \times 9.8 = 19.6$ N; $a = 19.6 \div 10 = 1.96$ m/s²; $T = 4 \times (9.8 + 1.96) = 47.04$ N $= 6 \times (9.8 - 1.96)$. Slope 30°, smooth, trolley 2 kg, hanging 3 kg: down the slope $2 \times 9.8 \times 0.5 = 9.8$ N; hanging weight 29.4 N; driving force 19.6 N; $a = 19.6 \div 5 = 3.92$ m/s²; $T = 3 \times (9.8 - 3.92) = 17.64$ N $= 2 \times 3.92 + 9.8$. Arrows: 5 scene units per newton (9.8 N = 49 units, 7.35 N = 36.75 units).

## Storyboard

### Step 1 · Trolley and hanging mass · problem

**Title:** How fast does the trolley speed up?

**Scene:** A lab bench (`rect` top x 40–430, y 240–258, two `rect` legs to y 420), with "smooth bench" (muted) under its top. A trolley (`rect` 120 × 46, x 170–290, y 180–226, tone `accent`, "3 kg" on it, two `circle` wheels on the bench). A pulley (`circle`, centre (440, 222), r 18) clamped to the bench's corner. A string (`segment`) from the trolley's front, over the pulley, down to a hanging mass (`rect` 50 × 50, x 433–483, y 300–350, tone `teal`, "1 kg"). On the right: `text` "Let go. Then…", "$a$ = ? m/s²" and "string pull $T$ = ? N" (the "?" in tone `unknown`).

**Body:**

A 3 kg trolley sits on a smooth lab bench. A string runs from it over a pulley at the edge to a 1 kg mass hanging in the air. You let go.

The hanging mass falls and drags the trolley along. <b>How quickly do they speed up, and how hard does the string pull?</b>

**Changes:** `+ bench, trolley, pulley and hanging mass` · `+ the questions`

**Metrics:** drive = 9.8 N · a = ? · t = ?

### Step 2 · One string · insight

**Title:** One string: one acceleration, one tension

**Scene:** The questions go. The string turns tone `accent`. Two dashed acceleration arrows (`segment`, tone `result`) labelled "$a$": one above the trolley pointing right, one beside the hanging mass pointing down. On the right a `panel` "The model": "string: light, no stretch", "pulley: turns freely", "bench: smooth", "so: same $a$ for both" (highlighted), "and same $T$ all along".

**Body:**

The string doesn't stretch, so when the hanging mass drops 1 cm, the trolley moves 1 cm. They always have the same speed, so they have <b>the same acceleration</b> $a$.

The string is light (its mass is tiny) and the pulley turns freely, so the string pulls with the <b>same tension $T$ at both ends</b>: forwards on the trolley, upwards on the hanging mass.

**Callout (concept):** Tension is the pull of a tight string or rope. It acts along the string, pulling on whatever the string is tied to.

**Changes:** `− the questions` · `+ the same $a$ on both bodies` · `+ the model`

**Metrics:** drive = 9.8 N · a = ? · t = ?

### Step 3 · Your guess · predict

**Title:** How hard does the string pull the hanging mass?

**Scene:** The model panel and $a$ arrows go. On the hanging mass: its weight (`segment` arrow, tone `accent`) 49 units down from its bottom, "$W$ = 9.8 N", and "$T$ = ?" (tone `unknown`) beside the string above it. On the right: `text` "$T$ = ? N". After the reveal: a $T$ arrow 36.75 units up from the mass's top, along the string, "$T$ < 9.8 N" (tone `result`), and the right-hand text becomes "$T$ is less than $W$".

**Body:**

The 1 kg mass weighs $1 \times 9.8 = 9.8$ N. The string holds it up while it falls. How hard does the string pull up on it?

After the reveal:

The mass <b>speeds up downwards</b>, so the resultant force on it must point down. That only happens if the string pulls up with <b>less than its weight</b>.

If the string pulled with the full 9.8 N, the forces on the mass would balance, and it couldn't speed up at all.

**Changes:** `− model and acceleration arrows` · `+ weight on the hanging mass` · `~ (after you answer) the tension arrow, shorter than the weight`

**Metrics:** drive = 9.8 N · a = ? · t = ? (after the answer: t = less than 9.8 N)

**Interaction:** `predict`: "While the mass falls, the string pulls it up with…" Choices: (a) "exactly 9.8 N: the string passes on the whole weight" (b) "less than 9.8 N" ✔ (c) "more than 9.8 N: it has to drag the trolley too" (d) "0 N: the string is falling too". Hint for (a): "Then the forces on the mass would balance, and it would stay still or move at a steady speed. But it speeds up." Hint for (c): "A pull bigger than its weight would make the mass speed up upwards." Hint for (d): "The string is tight: it drags the trolley, so it must be pulling on both ends."

### Step 4 · Two free-body diagrams · derive

**Title:** One equation for each body

**Scene:** On the trolley, a $T$ arrow (36.75 units) from its front along the string, "$T$". On the hanging mass, $T$ = 36.75 units up and $W$ = 49 units down. Under the bench top, "smooth bench" becomes "on the trolley, $R$ and $W$ cancel" (muted). On the right a `panel` "Resultant = mass × acceleration": "trolley: $T = 3a$", "hanging mass: $9.8 - T = 1 \times a$", "add them: $9.8 = 4a$", "$a = 9.8 \div 4 = 2.45$ m/s²" (highlighted), "$T = 3 \times 2.45 = 7.35$ N".

**Body:**

Draw a free-body diagram for each body and use resultant = mass × acceleration. Across, only $T$ pulls the trolley: $T = 3a$. On the hanging mass, down is +: $9.8 - T = 1 \times a$.

Add the two equations and $T$ cancels: $9.8 = 4a$, so <b>$a = 2.45$ m/s²</b>. Then $T = 3 \times 2.45 = 7.35$ N. Check on the mass: $9.8 - 7.35 = 2.45$ N $= 1 \times 2.45$ ✓.

**Callout (tip):** For each body, choose + as the way it moves. Then $a$ is positive for both, and the equations add neatly.

**Changes:** `+ tension on the trolley` · `~ "R and W cancel" under the bench` · `+ an equation for each body`

**Metrics:** drive = 9.8 N · a = 2.45 m/s² · t = 7.35 N

### Step 5 · One object · technique

**Title:** A shortcut: treat them as one object

**Scene:** The force arrows go. A dashed outline (`polygon`, tone `result`) wraps the trolley, the string, the pulley and the hanging mass, with "one object: 4 kg" above it. On the right a `panel` "All of it together": "driving force: $W$ = 9.8 N", "total mass: $3 + 1 = 4$ kg", "$a = 9.8 \div 4 = 2.45$ m/s²", "$T$ is inside: it drops out".

**Body:**

Think of the trolley, the string and the mass as <b>one object</b> of 4 kg. The only force that drives it along the string is the hanging weight, 9.8 N. So $a = 9.8 \div 4 = 2.45$ m/s², the same answer, in one line.

The tension pulls the trolley forwards and the mass backwards along the string, equally. Inside the one object, these two cancel. That is why $T$ disappeared when you added the equations.

**Callout (tip):** Use the shortcut for $a$. To find $T$, go back to one body on its own: $T = 3 \times 2.45 = 7.35$ N.

**Changes:** `− force arrows` · `+ the outline around everything` · `+ one-object working`

**Metrics:** drive = 9.8 N · a = 2.45 m/s² · t = 7.35 N

### Step 6 · Change the mass · explore

**Title:** Can the tension ever reach the hanging weight?

**Scene:** The outline goes. The hanging mass grows with the slider (side 44 + 6 units per kg, top at y 300), with its mass written on it. On the right a `panel` "Hanging mass 1 kg": "$W = 1 \times 9.8 = 9.8$ N", "$a = 9.8 \div (3 + 1) = 2.45$ m/s²", "$T = 3 \times 2.45 = 7.35$ N", "$T$ is less than $W$" (highlighted).

**Body:**

Drag the slider to change the hanging mass. The trolley stays 3 kg. Watch the acceleration and the tension.

A heavier mass speeds things up, but the acceleration never reaches $g$ = 9.8 m/s², because the hanging weight must always drag the trolley as well. And <b>$T$ always stays below $W$</b>: at 5 kg, $W$ = 49 N but $T$ is only 18.4 N.

**Callout (warn):** The string does not pass on the whole hanging weight. $T = W$ only when nothing speeds up or slows down. While the mass speeds up downwards, $T$ is less than $W$.

**Changes:** `− the outline` · `+ slider for the hanging mass` · `~ the mass and the working follow it`

**Metrics:** drive = 9.8 N · a = 2.45 m/s² · t = 7.35 N (live: 0.5 kg → 4.9 N, 1.4 m/s², 4.2 N; 2 kg → 19.6 N, 3.92 m/s², 11.76 N; 5 kg → 49 N, 6.13 m/s², 18.38 N)

**Interaction:** `slider`: "Hanging mass (kg)", 0.5 to 5 in steps of 0.5, starts at 1. The hanging mass, the panel and the metrics update live.

### Step 7 · Two hanging masses · technique

**Title:** Two masses over one pulley

**Scene:** The bench goes. A ceiling (`segment`, y 40) with a pulley (`circle`, centre (210, 90), r 30) hanging from it. Ropes down each side: on the left to a 6 kg mass (`rect` 56 × 56, tone `accent`, x 152–208, y 260–316), on the right to a 4 kg mass (`rect` 48 × 48, tone `teal`, x 216–264, y 230–278). Dashed $a$ arrows: down beside the 6 kg, up beside the 4 kg. On the right a `panel` "6 kg and 4 kg": "driving force: $(6 - 4) \times 9.8 = 19.6$ N", "total mass: $6 + 4 = 10$ kg", "$a$ = ? m/s²". After the answer: "$a = 19.6 \div 10 = 1.96$ m/s²" and "$T = 4 \times (9.8 + 1.96) = 47.04$ N".

**Body:**

A lift works like this: the cabin hangs on one side of a pulley and a heavy counterweight on the other. Here a 6 kg mass and a 4 kg mass hang over one pulley. The 6 kg side goes down, the 4 kg side goes up.

As one object, the two weights pull against each other: the driving force is $(6 - 4) \times 9.8 = 19.6$ N, and the total mass is 10 kg. What is the acceleration?

After the reveal:

$a = 19.6 \div 10 = $ <b>1.96 m/s²</b>. For $T$, take the 4 kg mass alone: it speeds up upwards, so $T - 39.2 = 4 \times 1.96$, and $T = 47.04$ N. That is more than its weight (39.2 N) but less than the 6 kg weight (58.8 N).

**Changes:** `− bench and trolley` · `+ two masses over a pulley` · `+ one-object working` · `~ (after you answer) a and T`

**Metrics:** drive = 19.6 N · a = ? · t = ? (after the answer: a = 1.96 m/s² · t = 47.04 N)

**Interaction:** `input`: "The acceleration is … m/s²." Answer 1.96, tolerance 0.01. Hint for 9.8: "That is free fall. The 4 kg mass on the other side holds the 6 kg mass back." Hint for 19.6: "That is the driving force in newtons. Divide it by the total mass." Hint for 3.27: "Both masses speed up, so divide by the total mass, 10 kg, not 6 kg." Hint for 4.9: "Both masses speed up, so divide by the total mass, 10 kg, not 4 kg." Any other answer: "Driving force ÷ total mass: 19.6 ÷ 10."

### Step 8 · Up a slope · technique

**Title:** A trolley pulled up a slope

**Scene:** The hanging pair goes. A smooth ramp (`polygon`, right-angled triangle from (60, 400) to (380, 400) up to (380, 215)), with an `angle` mark "30°" at its foot. A 2 kg trolley (`polygon`, 60 × 37, tone `accent`) on the slope, centre 200 units up it. A pulley (`circle`, r 14) at the top corner, the string parallel to the slope from the trolley over the pulley, and down to a 3 kg mass (`rect` 44 × 44, tone `teal`, x 382–426, y 280–324). Dashed $a$ arrows: up the slope above the trolley, down beside the mass. On the right a `panel` "Slope 30°: 2 kg and 3 kg": "down the slope: $mg\sin 30°$", "$= 2 \times 9.8 \times 0.5 = 9.8$ N", "hanging weight: $3 \times 9.8 = 29.4$ N", "driving force: $29.4 - 9.8 = 19.6$ N", "$a = 19.6 \div 5 = 3.92$ m/s²" (highlighted), "$T = 3 \times (9.8 - 3.92) = 17.64$ N".

**Body:**

Now the trolley (2 kg) sits on a smooth 30° slope, tied over a pulley at the top to a 3 kg hanging mass. Along the slope, only the part of the trolley's weight that points down the slope matters: $mg\sin 30° = 9.8$ N, as in the slope lesson.

The hanging weight, 29.4 N, wins. Driving force $29.4 - 9.8 = 19.6$ N on 5 kg: <b>$a = 3.92$ m/s²</b>, with the trolley going up. The hanging mass alone gives $T = 3 \times (9.8 - 3.92) = 17.64$ N.

**Callout (insight):** Same method every time: one acceleration, one tension, and resultant = mass × acceleration along the string for each body.

**Changes:** `− the two hanging masses` · `+ trolley on a 30° slope with a hanging mass` · `+ working along the string`

**Metrics:** drive = 19.6 N · a = 3.92 m/s² · t = 17.64 N

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The bench, trolley, pulley and hanging mass with their $T$ and $W$ arrows as in step 4, beside a `panel` "Connected bodies": "One string: same $a$, same $T$", "Each body: resultant $= ma$", "$a$ = driving force ÷ total mass", "Speeding up: $T < W$".

**Body:**

- Bodies joined by a tight string that doesn't stretch have <b>the same acceleration</b>.
- A light string over a smooth pulley has <b>the same tension</b> all along it.
- Draw a free-body diagram for <b>each body</b>: resultant = mass × acceleration.
- Shortcut: <b>$a$ = driving force ÷ total mass</b>. The tension cancels inside.
- While the hanging mass speeds up, the tension is <b>less than its weight</b>.

**Callout (next):** Next: when two objects collide, which survives, momentum or kinetic energy? And what happens when they fly apart at an angle?

**Changes:** `− the slope` · `+ the bench picture` · `+ recap card`

**Metrics:** drive = 9.8 N · a = 2.45 m/s² · t = 7.35 N

## Recap

- One string, no stretching: the same $a$ for every body on it.
- Light string, smooth pulley: the same $T$ at both ends.
- One equation per body: resultant $= ma$ along the string.
- $a$ = driving force ÷ total mass.
- $T < W$ for a hanging mass that speeds up downwards.

## Practice

1. A 2 kg block on a smooth table is tied over a pulley to a 2 kg hanging mass. Find the acceleration and the tension. — **Answer:** 4.9 m/s²; 9.8 N — _Why:_ $a = 2 \times 9.8 \div (2 + 2) = 4.9$ m/s²; $T = 2 \times 4.9 = 9.8$ N, half the hanging weight of 19.6 N.
2. A 3 kg mass and a 2 kg mass hang over one pulley. Find the acceleration and the tension. — **Answer:** 1.96 m/s²; 23.52 N — _Why:_ $a = (3 - 2) \times 9.8 \div 5 = 1.96$ m/s²; $T = 2 \times (9.8 + 1.96) = 23.52$ N.
3. A pupil says: "The hanging mass weighs 9.8 N, so the string pulls the trolley with 9.8 N." What is wrong? — **Answer:** the tension is less than 9.8 N while the mass speeds up — _Why:_ the mass accelerates downwards, so the resultant on it points down, and $T$ must be smaller than $W$.
4. Two 5 kg masses hang over one pulley, and someone gives them a gentle push so they move. What happens next, and what is the tension? — **Answer:** they keep moving at a steady speed; $T = 49$ N — _Why:_ driving force $(5 - 5) \times 9.8 = 0$, so $a = 0$; each mass is balanced, so $T = 5 \times 9.8 = 49$ N.
5. A 4 kg trolley on a smooth 30° slope is tied over a pulley at the top to a 3 kg hanging mass. Which way do they move, how fast do they speed up, and what is the tension? — **Answer:** the hanging mass goes down; 1.4 m/s²; 25.2 N — _Why:_ down the slope $4 \times 9.8 \times 0.5 = 19.6$ N, hanging weight 29.4 N; $a = (29.4 - 19.6) \div 7 = 1.4$ m/s²; $T = 3 \times (9.8 - 1.4) = 25.2$ N.

## Visuals needed

- `body` (future kit `physics-2d`): trolley, hanging masses, a lab bench. Until then: `rect` and `polygon` bodies with `circle` wheels, stable ids (`trolley`, `hang`) so the hanging mass grows with the slider.
- `pulley`: a `circle` wheel with `segment` strings that leave it at a tangent; on the slope the string runs parallel to the slope.
- `force`: thick `segment` arrows with the tail on the body (5 units per newton); dashed `segment` arrows for the shared acceleration.
- `surface`: the bench and the 30° ramp (`polygon`) with an `angle` mark.
- `panel`: the model; the two equations; the one-object working; the live slider working; two hanging masses; the slope; recap.

## Next up

`collisions-in-2d`: from bodies pulled together by a string to bodies that crash into each other, and what momentum and kinetic energy do in a collision.
