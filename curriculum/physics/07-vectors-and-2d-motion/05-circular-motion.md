---
id: circular-motion
module: 07-vectors-and-2d-motion
title: 'Moving in a circle: angular speed'
summary: Anu and Dev ride the same merry-go-round, turning together. Why is Dev moving three times as fast?
level: intermediate
minutes: 9
requires: [resolving-vectors, velocity]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Moving in a circle: angular speed

## Why this matters

Everything on a merry-go-round turns together, yet a rider at the edge feels the wind far more than one near the middle. Fans, wheels, giant wheels at a mela and the spinning Earth all move in circles. To describe them you need a new kind of speed, an angle per second, and one surprise: something moving round a circle at a steady speed is always accelerating.

## Goals

1. See that riders turning together can move at different speeds (ticks at step 2)
2. Measure angles in radians: angle = arc ÷ radius (ticks at step 4)
3. Find the angular speed $\omega$ and use $v = \omega r$ (ticks at step 5)
4. See that an object leaving a circle flies off along the tangent (ticks at step 6)
5. Explain why steady motion in a circle is accelerated, towards the centre, with $a = v^2/r$ (ticks at step 8)

## Misconceptions this lesson fixes

- **Everyone on a merry-go-round moves at the same speed** → they turn the same angle, but Dev at 3 m covers 3 times the distance of Anu at 1 m (steps 2 and 3).
- **A ball whirled on a string flies straight outwards when the string snaps** → it flies off along the tangent, the way it was moving at that instant (step 6).
- **Steady speed means no acceleration** → the direction of the velocity keeps changing, so the velocity changes, and the body accelerates towards the centre (steps 7 and 8).

## Metrics (HUD)

| key | label              | meaning                                      |
| --- | ------------------ | -------------------------------------------- |
| w   | Angular speed      | angle turned each second, $\omega$, in rad/s |
| vA  | Anu's speed        | Anu's speed, 1 m from the centre             |
| vD  | Dev's speed        | Dev's speed, 3 m from the centre             |
| a   | Dev's acceleration | Dev's acceleration, towards the centre       |

Top view, 60 scene units per metre, centre (220, 230), anticlockwise. Checked values (python3): one turn in $T = 6$ s, so 60° each second; $\omega = 2\pi/6 = 1.047$ rad/s ≈ 1.05 rad/s; $f = 1/6 = 0.167$ Hz. Circles: Anu $2\pi \times 1 = 6.28$ m, Dev $2\pi \times 3 = 18.85$ m per turn; speeds $6.28/6 = 1.05$ m/s and $18.85/6 = 3.14$ m/s ($\omega r = \pi$). Arcs after $t$ s ($\theta = 60t$°): Anu $r\theta$ = 1.05, 2.09, 3.14, 4.19, 5.24, 6.28 m; Dev 3.14, 6.28, 9.42, 12.57, 15.71, 18.85 m. 1 rad = 57.3°. Dev's velocity parts at angle $\theta$: $v_x = -3.14\sin\theta$, $v_y = 3.14\cos\theta$; at 60°: −2.72 and +1.57 m/s. Acceleration $a = v^2/r = 3.14^2/3 = 3.29$ m/s² $= \omega^2 r = 1.097 \times 3$; Anu $1.10$ m/s². From 60° to 90° (0.5 s, $\Delta\theta = 0.524$ rad): $|\Delta v| = 2 \times 3.14 \times \sin 15° = 1.63$ m/s, $v\,\Delta\theta = 1.64$ m/s.

## Storyboard

### Step 1 · Two riders · problem

**Title:** Who is moving faster?

**Scene:** Top view of a merry-go-round: a disc (`circle`, filled, muted, radius 190 units) with four spokes (`segment`) and a centre pole (`counter`). Anu (`counter`, blue, letter "A") 1 m from the centre and Dev (`counter`, teal, "D") 3 m out, both to the right of the centre, with labels "Anu, 1 m" and "Dev, 3 m". A curved arrow (`arc`) above shows it turning anticlockwise. On the right: `text` "One turn every 6 s", "Who is moving faster?", "Anu: ? m/s" and "Dev: ? m/s" (tone `unknown`).

**Body:**

Anu and Dev ride a merry-go-round at the village fair. Anu sits 1 m from the centre; Dev stands near the edge, 3 m out. The ride turns once every <b>6 s</b>.

They always stay in line with the centre. So are they moving at the same speed?

**Callout (concept):** We look down from above and treat each rider as a dot. The ride turns at a steady rate.

**Changes:** `+ merry-go-round, seen from above` · `+ Anu at 1 m, Dev at 3 m` · `+ the question`

**Metrics:** w = ? · vA = ? · vD = ? · a = ?

### Step 2 · Your guess · predict

**Title:** Who covers more ground?

**Scene:** As step 1. After the reveal: dashed circles show each rider's path, the right-hand text reads "Anu: 6.28 m per turn → 1.05 m/s" and "Dev: 18.85 m per turn → 3.14 m/s" (tone `result`).

**Body:**

Both riders go round once every 6 s. Who is moving faster?

After the reveal:

In 6 s Anu goes once round a circle of radius 1 m: $2\pi \times 1 = 6.28$ m, so 1.05 m/s. Dev's circle is 3 times as big: 18.85 m, so 3.14 m/s. <b>Dev moves 3 times as fast</b>, though they turn together.

**Changes:** `− "Who is moving faster?"` · `~ (after you answer) both paths and both speeds`

**Metrics:** w = ? · vA = ? · vD = ? (after the answer: vA = 1.05 m/s, vD = 3.14 m/s) · a = ?

**Interaction:** `predict`: "Who is moving faster?" Choices: (a) "Neither: they go round together" (b) "Anu: she is nearer the middle" (c) "Dev: his circle is bigger" ✔. Hint for (a): "They do turn together, once every 6 s. But Dev's circle is much bigger, so he covers more ground in the same 6 s." Hint for (b): "Anu's circle is the small one. She covers less ground in each turn."

### Step 3 · Watch it turn · explore

**Title:** Same angle, different distance

**Scene:** The labels and paths go. The ride turns: a dashed line marks the starting direction, the spokes and the line through both riders turn by the angle for the chosen time, an `angle` mark at the centre shows it, and `arc`s trace each rider's path so far (blue for Anu, teal for Dev; a full dashed circle at 6 s). On the right a `panel` "After 2 s": "Both turned: 120°", "Anu's arc: 2.09 m", "Dev's arc: 6.28 m" (highlighted). A slider picks the time.

**Body:**

Drag the slider to let the ride turn. Every second, both riders turn through the same angle, <b>60°</b>. That angle is what they share.

The distance along the arc is different: Dev's arc is always 3 times as long as Anu's, because his radius is 3 times as big.

**Changes:** `− labels and paths` · `+ the ride turns, with arcs and the angle` · `+ time slider`

**Metrics:** w = ? · vA = 1.05 m/s · vD = 3.14 m/s · a = ?

**Interaction:** `slider`: "Time (s)", 0 to 6 in steps of 1, starts at 2. The spokes, riders, arcs, angle mark and panel update (arcs: Anu 1.05 m per second, Dev 3.14 m per second).

### Step 4 · Radians · derive

**Title:** Measure the angle with the arc

**Scene:** The ride stops at 57.3°. Dev's arc from the start line is labelled "3 m", Anu's arc "1 m", and the start radius "3 m". On the right a `panel` "Radians": "angle (rad) = arc ÷ radius", "Dev: $3\ \text{m} \div 3\ \text{m} = 1$ rad", "Anu: $1\ \text{m} \div 1\ \text{m} = 1$ rad", "1 rad = 57.3°", "Full turn: $2\pi$ rad = 360°", "So arc $s = r\theta$" (highlighted).

**Body:**

Physicists measure turning in <b>radians</b>: angle = arc length ÷ radius. When the arc is as long as the radius, the angle is 1 radian, about 57.3°. Here Dev's arc is 3 m on a 3 m radius, and Anu's is 1 m on 1 m: both 1 rad.

A full turn is the whole circle, $2\pi r$, divided by $r$: $2\pi$ rad ≈ 6.28 rad = 360°. Turn it round: arc $s = r\theta$.

**Changes:** `− time slider` · `~ ride turned to 1 rad` · `+ arc and radius lengths` · `+ radians working`

**Metrics:** w = ? · vA = 1.05 m/s · vD = 3.14 m/s · a = ?

### Step 5 · Angular speed · derive

**Title:** One angular speed, many speeds

**Scene:** The ride at 60° (after 1 s). Arcs labelled "1.05 m" (Anu) and "3.14 m" (Dev). On the right a `panel` "Angular speed": "$\omega = \dfrac{\theta}{t} = \dfrac{2\pi}{6\ \text{s}} = 1.05$ rad/s", "$v = \dfrac{s}{t} = \dfrac{r\theta}{t} = \omega r$", "Anu: $1.05 \times 1 = 1.05$ m/s", "Dev: $\tfrac{2\pi}{6} \times 3 = 3.14$ m/s" (highlighted), "$T = 6$ s, $\omega = \dfrac{2\pi}{T}$".

**Body:**

The angle turned each second is the <b>angular speed</b>, $\omega$ (the Greek letter omega): $\omega = \theta \div t$. One turn, $2\pi$ rad, takes 6 s, so $\omega = 2\pi \div 6 = 1.05$ rad/s, the same for every rider.

Divide $s = r\theta$ by the time and you get $v = \omega r$. The time for one turn is the period, $T$; the turns each second are the frequency, $f = 1/T$, here 0.167 Hz.

**Callout (insight):** A radian is a length divided by a length, so it has no real unit: rad/s × m gives m/s.

**Changes:** `~ ride at 60°, after 1 s` · `~ arcs show 1 s of travel` · `+ angular speed working`

**Metrics:** w = 1.05 rad/s · vA = 1.05 m/s · vD = 3.14 m/s · a = ?

### Step 6 · Snap! · predict

**Title:** Where does the ball go when the string snaps?

**Scene:** The ride goes. Top view: a hand (`counter`) at the centre whirls a ball (`counter`, accent) anticlockwise on a string (`segment`, 2.5 m long at the same scale) round a dashed circular path. The ball is at the right of the circle, moving up the page. Three dashed paths start from it: A curving on round the circle, B straight outwards away from the hand, C straight up the page, along the tangent. After the reveal: the string is gone, path C is solid (tone `result`), the ball has moved along it, and A and B fade.

**Body:**

Swing a ball on a string in a flat circle, anticlockwise. The string snaps just as the ball reaches the point shown. Which path does the ball take?

After the reveal:

<b>Path C, along the tangent</b>, the line that just touches the circle there. The string was the only thing pulling the ball towards the middle. Once it snaps, no force turns the ball, so it carries straight on the way it was moving (Newton's first law).

**Callout (insight):** Spin a wet umbrella in the monsoon: the drops fly off in straight lines along tangents, not straight outwards.

**Changes:** `− merry-go-round` · `+ ball on a string` · `+ three possible paths` · `~ (after you answer) the ball flies off along C`

**Metrics:** w = 1.05 rad/s · vA = 1.05 m/s · vD = 3.14 m/s · a = ?

**Interaction:** `predict`: "When the string snaps, the ball…" Choices: (a) "keeps curving round (path A)" (b) "flies straight outwards, away from the hand (path B)" (c) "flies off straight, along the tangent (path C)" ✔. Hint for (a): "Curving needs a pull towards the centre. With the string gone, nothing pulls the ball sideways." Hint for (b): "At that instant the ball is moving up the page, not outwards. Nothing pushes it outwards."

### Step 7 · Velocity keeps turning · explore

**Title:** Steady speed, changing velocity

**Scene:** Back to the merry-go-round (riders, spokes). Faint ghost velocity arrows at four places round Dev's path. Dev at the chosen angle with his velocity `vector` (3.14 m/s, along the tangent, tone `teal`) and its dashed $x$ and $y$ parts. A small key with $x$ and $y$ arrows. On the right a `panel` "Dev at 60°": "speed: 3.14 m/s", "$v_x = -2.72$ m/s", "$v_y = +1.57$ m/s" (highlighted). A slider moves Dev round.

**Body:**

Drag the slider to move Dev round his circle. His velocity arrow always points along the tangent, and it is <b>always the same length</b>: 3.14 m/s.

But its direction keeps turning. Split it into parts, as you did with resolving vectors: $v_x$ and $v_y$ change all the time, so the velocity is changing.

**Callout (warn):** Steady speed is not steady velocity. Dev's speed never changes, but his direction does, all the time. A changing velocity means Dev is accelerating.

**Changes:** `− ball on a string` · `+ merry-go-round again` · `+ Dev's velocity and its parts` · `+ position slider`

**Metrics:** w = 1.05 rad/s · vA = 1.05 m/s · vD = 3.14 m/s · a = ?

**Interaction:** `slider`: "Dev's angle (°)", 0 to 330 in steps of 30, starts at 60. Dev, his velocity arrow, its parts and the panel update.

### Step 8 · Towards the centre · derive

**Title:** The acceleration points to the centre

**Scene:** Dev at 90° with a faint copy at 60° (0.5 s earlier), each with its velocity arrow; at Dev an acceleration `vector` "a" pointing to the centre (tone `result`). Top right, `text` "Velocities, tip to tail": $v_1$ and $v_2$ drawn from one point and the change $\Delta v$ joining their tips. Below, a `panel` "Centripetal acceleration": "$v$ turns by $\Delta\theta$, like the radius", "$\Delta v \approx v\,\Delta\theta$", "$a = \dfrac{\Delta v}{\Delta t} = v\omega = \omega^2 r = \dfrac{v^2}{r}$", "Dev: $\dfrac{3.14^2}{3} = 3.29\ \text{m/s}^2$" (highlighted).

**Body:**

Compare Dev's velocity 0.5 s apart. Draw both arrows from one point: the change, $\Delta v$, <b>points towards the centre</b> of the circle. So does the acceleration. It is called centripetal (centre-seeking) acceleration.

The velocity arrow turns through the same angle as the radius, so $\Delta v \approx v\,\Delta\theta$ (arc = radius × angle again). Divide by the time: $a = v\omega = v^2/r$. For Dev, $3.14^2 \div 3 = 3.29$ m/s².

**Changes:** `− position slider` · `+ two velocities 0.5 s apart, tip to tail` · `+ acceleration towards the centre` · `+ working`

**Metrics:** w = 1.05 rad/s · vA = 1.05 m/s · vD = 3.14 m/s · a = 3.29 m/s²

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The merry-go-round with Dev, his velocity along the tangent and his acceleration towards the centre, beside a `panel` of rules.

**Body:**

- Everything on a turning ride shares one <b>angular speed</b> $\omega$, the angle turned each second.
- Angle in radians = arc ÷ radius; a full turn is $2\pi$ rad = 360°.
- $\omega = 2\pi/T$, and the speed is $v = \omega r$: <b>further out means faster</b>.
- The velocity points along the tangent; let go and the object flies off along it.
- Steady speed in a circle is still <b>accelerated, towards the centre</b>: $a = v^2/r = \omega^2 r$.

**Callout (next):** Next: what force gives that acceleration towards the centre?

**Changes:** `− tip-to-tail velocities` · `+ recap card`

**Metrics:** w = 1.05 rad/s · vA = 1.05 m/s · vD = 3.14 m/s · a = 3.29 m/s²

## Recap

- Angular speed $\omega = \theta/t$, in rad/s; the same for every point on a turning object.
- Radians: $\theta = s/r$; $2\pi$ rad = 360°; 1 rad ≈ 57.3°.
- $\omega = 2\pi/T = 2\pi f$; $v = \omega r$.
- Velocity is along the tangent; released objects fly off along it.
- Centripetal acceleration $a = v^2/r = \omega^2 r$, towards the centre.

## Practice

1. How many radians are there in half a turn? In a quarter turn (90°)? — **Answer:** 3.14 rad; 1.57 rad — _Why:_ a full turn is $2\pi$ rad, so half is $\pi = 3.14$ rad and a quarter is $\pi/2 = 1.57$ rad.
2. A ceiling fan turns 3 times every second. What is its angular speed, and how fast does a blade tip 0.6 m from the centre move? — **Answer:** 18.8 rad/s; 11.3 m/s — _Why:_ $\omega = 3 \times 2\pi = 18.8$ rad/s; $v = \omega r = 18.85 \times 0.6 = 11.3$ m/s.
3. A giant wheel at a mela has a radius of 10 m and turns once every 40 s. How fast does a rider move, and what is the rider's acceleration? — **Answer:** 1.57 m/s; 0.25 m/s² towards the centre — _Why:_ $v = 2\pi \times 10 \div 40 = 1.57$ m/s; $a = v^2/r = 1.57^2 \div 10 = 0.25$ m/s².
4. A stone on a 0.5 m string is whirled at 4 m/s. What are its angular speed and its acceleration? — **Answer:** 8 rad/s; 32 m/s² — _Why:_ $\omega = v/r = 4 \div 0.5 = 8$ rad/s; $a = v^2/r = 16 \div 0.5 = 32$ m/s².
5. The Earth turns once a day. How fast does a point on the equator move? (Radius of the Earth $6.4 \times 10^6$ m.) — **Answer:** about 465 m/s — _Why:_ $v = 2\pi r / T = 2\pi \times 6.4 \times 10^6 \div 86\,400\ \text{s} = 465$ m/s.

## Visuals needed

- `circle`: the merry-go-round disc, riders' paths (dashed), the ball's path.
- `segment`: spokes that turn with the ride (`turn` about the centre), the line through the riders, the string, the three possible paths.
- `counter`: riders with letters "A" and "D", centre pole, hand, ball (stable ids `anu`, `dev`, `ball`).
- `arc`: the turning arrow, each rider's arc so far, the arc of 1 rad.
- `angle`: the angle turned at the centre.
- `vector`: Dev's velocity and its parts, ghost velocities, acceleration, the tip-to-tail velocity triangle (on a scene-unit frame).
- `panel`: angle and arc readout, radians, angular speed, Dev's velocity parts, centripetal acceleration, recap.

## Next up

`centripetal-force`: an acceleration towards the centre needs a force towards the centre, $F = mv^2/r$: the string, friction or gravity that keeps things turning.
