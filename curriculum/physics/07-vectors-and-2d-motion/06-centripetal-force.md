---
id: centripetal-force
module: 07-vectors-and-2d-motion
title: 'Centripetal force: what keeps it turning'
summary: A ball whirls round on a string at a steady speed. Why does it need a force at all, and what happens the moment the string snaps?
level: intermediate
minutes: 9
requires: [circular-motion, newtons-second-law]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Centripetal force: what keeps it turning

## Why this matters

A ball on a string, a car on a bend, the Moon round Earth, clothes in a spinning washing machine: all of them go round in circles. In the last lesson you found that anything going round at a steady speed is accelerating towards the centre. Newton's second law says an acceleration needs a resultant force. This lesson finds which way that force points, how big it must be, and what supplies it.

## Goals

1. Explain why something going round needs a resultant force towards the centre (ticks at step 2)
2. Work out the centripetal force $F = mv^2/r$ (ticks at step 3)
3. Predict how the force changes with speed and radius (ticks at step 4)
4. Name the real force that does the pulling: tension, friction, gravity or a push (ticks at step 5)
5. Find the fastest speed a string or a road's grip allows (ticks at step 7)

## Misconceptions this lesson fixes

- **Something going round needs a force pushing it forwards** → on a smooth table nothing pushes it forwards; the only sideways force pulls inwards (step 2).
- **At a steady speed the forces on it balance** → balanced forces give a straight line; the resultant points to the centre (step 2).
- **An outward (centrifugal) force holds it on the circle** → the string can only pull inwards, and there is no outward force (steps 2 and 5).
- **Centripetal force is an extra force to add to the diagram** → it is the job a real force does: tension, friction, gravity or a push (step 5).
- **A heavy lorry skids on a bend at a lower speed than a car** → the mass cancels: the safe speed is $\sqrt{\mu g r}$ for both (step 7).

## Metrics (HUD)

| key | label        | meaning                                           |
| --- | ------------ | ------------------------------------------------- |
| v   | Speed        | how fast the object goes round                    |
| r   | Radius       | the radius of its circle                          |
| a   | Acceleration | its acceleration towards the centre, $v^2 \div r$ |
| F   | Inward force | the resultant force towards the centre, $ma$      |

Checked numbers (python3), $g = 9.8$ m/s². Ball 0.5 kg on a 1 m string at 4 m/s: $a = 4^2 \div 1 = 16$ m/s², $F = 0.5 \times 16 = 8$ N; angular speed $\omega = 4 \div 1 = 4$ rad/s and $\omega^2 r = 16$ m/s². Slider ($F = 0.5v^2/r$): r = 1 m: 0.5, 2, 4.5, 8 N for 1–4 m/s; r = 0.75 m: 0.67, 2.67, 6, 10.67 N; r = 0.5 m: 1, 4, 9, 16 N. String that breaks at 20 N: $v^2 = 20 \times 1 \div 0.5 = 40$, $v = 6.32$ m/s, $a = 40$ m/s². Car 1000 kg on a flat bend, r = 50 m: needed $F = 1000v^2 \div 50 = 20v^2$: 10 → 2000 N, 12 → 2880, 14 → 3920, 16 → 5120, 18 → 6480, 20 → 8000, 22 → 9680, 24 → 11 520 N. Grip limit $0.8 \times 1000 \times 9.8 = 7840$ N; $v_{max} = \sqrt{0.8 \times 9.8 \times 50} = \sqrt{392} = 19.8$ m/s = 71 km/h. Wet, $\mu = 0.4$: $\sqrt{196} = 14$ m/s = 50 km/h. Scene scales: circle centre (190, 240); 140 units per metre (1 m string = 140 units); velocity arrows 15 units per m/s; the string's pull 3 units per newton; car bend 5 units per metre, friction 0.01 units per newton.

## Storyboard

### Step 1 · A ball on a string · problem

**Title:** The speed never changes. Why does it need a pull?

**Scene:** Top view of a smooth table. A dashed `circle` (centre (190, 240), radius 140) is the ball's path. A peg (`counter`, r 7) at the centre with "peg" under it. A string (`segment`, muted) from the peg to the ball (`counter`, r 13, tone `given`) at the right of the circle, (330, 240). A velocity arrow (`segment`, blue, 60 units) from the ball straight up, labelled "4 m/s". A curved arrow (`arc`) at the lower left with "anticlockwise". `text` "top view" (muted) at the top left. On the right: "0.5 kg ball, 1 m string", "steady speed 4 m/s", and "Pull of the string:" over a big "? N" (tone `unknown`).

**Body:**

A 0.5 kg ball is tied to a peg by a 1 m string, and slides round and round on a smooth table. It goes at a <b>steady 4 m/s</b>, never faster, never slower.

If the speed never changes, does the ball need a force at all? <b>How hard must the string pull?</b>

**Callout (concept):** You are looking down on the table from above. The ball goes round anticlockwise (counter-clockwise).

**Changes:** `+ ball, string and peg (top view)` · `+ velocity 4 m/s` · `+ the question`

**Metrics:** v = 4 m/s · r = 1 m · a = ? · F = ?

### Step 2 · Which way? · predict

**Title:** Which way does the resultant force point?

**Scene:** As step 1, with the question replaced by `text` "Resultant force on the ball: which way?". After the reveal: an arrow (accent, 4 wide) from the ball along the string towards the peg, labelled "resultant", and a dashed arrow (tone `result`) "$a$" under it, also towards the peg; on the right, "Towards the centre, along the string" (tone `result`).

**Body:**

Its weight and the table's push cancel, so only the sideways forces matter. Which way does the resultant force on the ball point as it goes round?

After the reveal:

<b>Towards the centre.</b> Newton's second law says the resultant force points the same way as the acceleration, and in the last lesson you found that anything going round a circle accelerates towards the centre.

Here the only sideways force on the ball is the string's pull, along the string to the peg. Without it, the ball would go straight on along the tangent.

**Changes:** `~ the question: which way?` · `~ (after you answer) + the inward resultant and acceleration`

**Metrics:** v = 4 m/s · r = 1 m · a = ? · F = ? (after the answer: a = to the centre · F = to the centre)

**Interaction:** `predict`: "The resultant force on the ball points…" Choices: (a) "forwards, along its velocity, to keep it moving" (b) "outwards, away from the peg, to stop it falling in" (c) "towards the centre, along the string" ✔ (d) "nowhere: the speed is steady, so the forces balance". Hint for (a): "On a smooth table nothing is needed to keep it moving (Newton's first law). A forward force would speed it up." Hint for (b): "Then nothing would pull it in, and it would leave the circle. A string can only pull, towards the peg." Hint for (d): "Balanced forces mean a steady velocity: a straight line. The ball's direction keeps changing."

### Step 3 · How hard? · derive

**Title:** $F = ma$ with $a = v^2/r$

**Scene:** The question goes. The ball with its velocity and the string's pull (accent, 3 units per newton, 24 units) labelled "8 N". On the right a `panel` "Centripetal force": "second law: $F = ma$", "last lesson: $a = \dfrac{v^2}{r}$", "so $F = \dfrac{mv^2}{r}$", "$F = \dfrac{0.5 \times 4^2}{1} = 8\ \text{N}$" (highlighted), "units: $\text{kg} \times \text{m}^2/\text{s}^2 \div \text{m} = \text{N}$".

**Body:**

The resultant force and the acceleration are linked by $F = ma$. From the last lesson, the acceleration towards the centre is $a = v^2/r$. Put the two together: $F = \dfrac{mv^2}{r}$.

For the ball, $a = 4^2 \div 1 = 16$ m/s², so the string pulls with <b>$F = 0.5 \times 16 = 8$ N</b>, towards the peg.

**Callout (concept):** "Centripetal" means "centre-seeking". The inward resultant force on anything going round a circle is called the <b>centripetal force</b>, $F = mv^2/r$.

**Changes:** `− the question` · `+ the string's pull, 8 N` · `+ the working`

**Metrics:** v = 4 m/s · r = 1 m · a = 16 m/s² · F = 8 N

### Step 4 · Faster, tighter · explore

**Title:** Speed matters most

**Scene:** As step 3, with the arrows to scale (velocity 15 units per m/s, pull 3 units per newton). On the right a `panel` "Ball, 0.5 kg": "speed 4 m/s, radius 1 m", "$a = \dfrac{v^2}{r} = \dfrac{4^2}{1} = 16\ \text{m/s}^2$", "$F = ma = 0.5 \times 16 = 8\ \text{N}$" (highlighted). Two sliders: speed and string length. The circle, the ball, both arrows, the labels and the panel follow.

**Body:**

Drag the sliders. Speed the ball up and the string must pull much harder: <b>double the speed and the pull goes up four times</b>, because $v$ is squared.

Shorten the string at the same speed and the pull grows too, because the ball has to turn more sharply. Halve the radius and the pull doubles.

**Callout (tip):** With the angular speed from the last lesson, $v = \omega r$, the same rule reads $a = \omega^2 r$. For this ball, $\omega = 4$ rad/s and $4^2 \times 1 = 16$ m/s².

**Changes:** `~ the working becomes a live panel` · `+ speed and radius sliders`

**Metrics:** v = 4 m/s · r = 1 m · a = 16 m/s² · F = 8 N (live: 2 m/s, 1 m → 4 m/s², 2 N; 4 m/s, 0.5 m → 32 m/s², 16 N; 1 m/s, 1 m → 1 m/s², 0.5 N)

**Interaction:** `slider`: "Speed (m/s)", 1 to 4 in steps of 1, starts at 4; "String length (m)", 0.5 to 1 in steps of 0.25, starts at 1. The circle, the arrows, the panel and the metrics update live.

### Step 5 · Who does the pulling? · insight

**Title:** Centripetal force is a job, not a new force

**Scene:** On the left, one of four top-view pictures, each with a dashed circle round (190, 240) and one arrow (accent, 60 units) pointing to the centre. On the right a `panel` "What pulls it inwards?": "Ball: tension in the string", "Car: friction from the road", "Moon: Earth's gravity", "Clothes: push of the drum wall"; the line for the picture shown is highlighted. A `toggle` picks the picture:

- **Ball:** peg, string and ball as before; arrow "$T$ tension".
- **Car:** two road edges (`arc`s, radius 120 and 160), "centre of the bend" at the middle, a car (`polygon`) at the right; arrow "$F$ friction".
- **Moon:** Earth (`counter`, blue, r 40) at the centre, the Moon (`counter`, r 12) at the right; arrow "$W$ gravity".
- **Clothes:** the drum (solid `circle`, radius 140), a shirt (`counter`, style `shirt`) against its wall; arrow "$R$ push of the wall".

**Body:**

Something real must supply that inward pull. Switch between four things that go round. For the ball it is the string's <b>tension</b>; for a car on a bend, <b>friction</b> from the road on the tyres; for the Moon, Earth's <b>gravity</b>; for clothes in a spinning drum, the <b>push of the drum wall</b>.

Centripetal force is not a new kind of force. It is the name for the job that one of these familiar forces is doing.

**Callout (warn):** Never add an extra "centripetal force" to a free-body diagram, and never an outward "centrifugal" force. In a turning car you feel thrown outwards because your body tries to go straight on; the door pushes you round.

**Changes:** `~ the ball becomes one of four examples` · `+ what pulls inwards` · `+ four-way switch`

**Metrics:** v = 4 m/s · r = 1 m · a = 16 m/s² · F = 8 N

**Interaction:** `toggle`: "Ball" (starts here), "Car", "Moon", "Clothes". The picture, its arrow and the highlighted panel line change.

### Step 6 · Breaking point · technique

**Title:** How fast before the string snaps?

**Scene:** The four examples go. The ball on its 1 m string again, with the string's pull (accent, 60 units) labelled "20 N" and its velocity labelled "? m/s". On the right a `panel` "String breaks at 20 N": "$F = \dfrac{mv^2}{r}$", "$20 = \dfrac{0.5 \times v^2}{1}$", "$v^2 = \dfrac{Fr}{m} = ?$". After the answer: the velocity arrow grows to 6.32 m/s (95 units), its label reads "6.32 m/s", and the panel ends "$v^2 = \dfrac{20 \times 1}{0.5} = 40$", "$v = \sqrt{40} = 6.32$ m/s" (highlighted).

**Body:**

A new string snaps if it is pulled with more than 20 N. Same 0.5 kg ball, same 1 m circle. The faster the ball goes, the harder the string must pull.

Turn $F = mv^2/r$ round to find $v$. <b>What is the fastest the ball can go before the string snaps?</b>

**Callout (tip):** Any faster and the string breaks. Then nothing pulls the ball in, and it flies off along the tangent, as you saw in the last lesson.

**Changes:** `− the four examples` · `+ the ball with a 20 N pull` · `+ the working, to finish`

**Metrics:** v = ? · r = 1 m · a = ? · F = 20 N (after the answer: v = 6.32 m/s · a = 40 m/s²)

**Interaction:** `input`: "The fastest speed is … m/s." Answer 6.32, tolerance 0.05. Hint for 40: "That is $v^2$. Take its square root." Hint for 4.47: "Don't forget the mass: $v^2 = 20 \times 1 \div 0.5$." Hint for 3.16: "Divide by the 0.5 kg, don't multiply: $v^2 = 20 \times 1 \div 0.5$." Any other answer: "Set $20 = 0.5 \times v^2 \div 1$, find $v^2$, then take the square root."

### Step 7 · Round the bend · technique

**Title:** How fast can a car take a bend?

**Scene:** The ball goes. Top view of a flat bend: two road edges (`arc`s centred at (110, 410), radius 225 and 275, from 0° to 90°), a dashed radius "r = 50 m" from the centre (at 85°), the car (`polygon`, 40 × 22, pointing along the road) at 40° round, and a friction arrow from the car towards the centre (accent, 0.01 units per newton). The speed beside the car. On the right a `panel` "Car 1000 kg, bend 50 m": "needed $F = \dfrac{mv^2}{r} = 5120$ N", "grip limit $\mu mg$ = 7840 N", "5120 N < 7840 N: it holds the bend". Above 19.8 m/s: the friction arrow stops at the grip limit (tone `error`), a dashed straight path leaves the road from the car with "skids off the road", and the last line reads "8000 N > 7840 N: it skids".

**Body:**

A 1000 kg car takes a flat bend of radius 50 m. The only inward force is <b>friction</b> from the road. The road pushes up with $R = mg = 9800$ N, so on a dry road ($\mu = 0.8$) the grip limit is $0.8 \times 9800 = 7840$ N. Drag the slider to change the speed.

At the limit, $\mu mg = mv^2/r$. The mass cancels: $v = \sqrt{\mu g r} = \sqrt{0.8 \times 9.8 \times 50} = 19.8$ m/s, about 71 km/h. <b>Any faster and the car skids</b>, whether it is a small car or a heavy lorry.

**Callout (tip):** On a wet road $\mu$ drops to about 0.4 and the safe speed falls to $\sqrt{0.4 \times 9.8 \times 50} = 14$ m/s (50 km/h). That is why bends have speed signs.

**Changes:** `− the ball` · `+ a car on a flat bend` · `+ needed force and grip limit` · `+ speed slider`

**Metrics:** v = 16 m/s · r = 50 m · a = 5.12 m/s² · F = 5120 N (live: 10 m/s → 2 m/s², 2000 N; 20 m/s → 8 m/s², 8000 N, skids; 24 m/s → 11.52 m/s², 11 520 N, skids)

**Interaction:** `slider`: "Car's speed (m/s)", 10 to 24 in steps of 2, starts at 16. The friction arrow, the speed label, the skid path, the panel and the metrics update live.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The ball on its string from step 3 (4 m/s, 8 N pull) on the left, beside a `panel` of rules.

**Body:**

- Going round at a steady speed is accelerating towards the centre: $a = v^2/r$.
- So it needs a resultant force towards the centre, the <b>centripetal force</b>: $F = mv^2/r$.
- Double the speed and the force goes up four times. Halve the radius and it doubles.
- A real force does the job: tension, friction, gravity or a push. There is no outward force.
- Faster than the string or the road's grip allows, and it flies off along the tangent.

**Callout (next):** Next: forces on a slope. Split the weight into two parts to see why a crate slides.

**Changes:** `− the car` · `+ the ball and its pull` · `+ recap card`

**Metrics:** v = 4 m/s · r = 1 m · a = 16 m/s² · F = 8 N

## Recap

- Going round needs a resultant force towards the centre.
- $F = ma = mv^2/r$ (or $m\omega^2 r$).
- The centripetal force is supplied by a real force.
- No force: straight on along the tangent.

## Practice

1. A 2 kg ball goes round a circle of radius 1.5 m at 3 m/s. What are its acceleration and the centripetal force? — **Answer:** 6 m/s²; 12 N — _Why:_ $a = 3^2 \div 1.5 = 9 \div 1.5 = 6$ m/s², and $F = 2 \times 6 = 12$ N.
2. A stone on a string goes round at 2 m/s. You whirl it at 4 m/s on the same string. How does the pull change? — **Answer:** it becomes four times as big — _Why:_ $F = mv^2/r$; doubling $v$ multiplies $v^2$ by $2^2 = 4$.
3. An 800 kg car goes round a bend of radius 40 m at 10 m/s. How big is the centripetal force, and what supplies it? — **Answer:** 2000 N, from friction between the tyres and the road — _Why:_ $F = 800 \times 10^2 \div 40 = 80\,000 \div 40 = 2000$ N.
4. A 0.2 kg stone is whirled in a flat circle on a 0.5 m string that breaks at 50 N. What is the fastest it can go? — **Answer:** 11.2 m/s — _Why:_ $50 = 0.2 \times v^2 \div 0.5$, so $v^2 = 50 \times 0.5 \div 0.2 = 125$ and $v = \sqrt{125} = 11.2$ m/s.
5. What is the fastest a car can take a flat bend of radius 20 m if the grip fraction is $\mu = 0.5$? — **Answer:** 9.9 m/s (about 36 km/h) — _Why:_ friction can supply at most $\mu mg$, so $\mu mg = mv^2/r$ and $v = \sqrt{\mu g r} = \sqrt{0.5 \times 9.8 \times 20} = \sqrt{98} = 9.9$ m/s.

## Visuals needed

- `body` (future kit `physics-2d`): ball, peg, car (top view), Earth and Moon, a drum with a shirt. Until then: `counter` (styles `dot`, `shirt`), `circle` and `polygon`, with stable ids so the ball slides round the circle between steps.
- `force` (future kit): the string's pull and the other inward forces, to scale where stated. Until then: thick `segment` with `arrow: 'end'` + `text`.
- `segment`: velocity arrows that grow with the speed.
- `arc`: the anticlockwise arrow; road edges on a bend.
- `panel`: $F = ma$ working; the live force; who pulls inwards; the breaking string; the car's needed force and grip limit; recap.

## Next up

`inclined-planes`: friction and the normal reaction appear again on a slope, where the weight has to be split into two parts.
