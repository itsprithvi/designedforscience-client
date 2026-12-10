---
id: magnetic-force-on-charges
module: 13-magnetism-and-induction
title: The force on a moving charge
summary: A magnet never touches a proton, yet it bends its path. Find which way the push points, how strong it is, and why it never speeds the proton up.
level: intermediate
minutes: 10
requires: [motor-effect, electric-field]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# The force on a moving charge

## Why this matters

Particle accelerators, old TV tubes and the northern lights all depend on one strange push. A magnet pushes on a charged particle only while it moves, and always sideways. In this lesson you find which way that push points, how big it is, and why it bends paths into circles.

## Goals

1. Find the direction of the magnetic force on a moving charge (ticks at step 6)
2. Calculate its size with $F = qvB\sin\theta$ (ticks at step 7)
3. Explain why the force changes a charge's direction but never its speed (ticks at step 8)

## Misconceptions this lesson fixes

- **The magnet pushes the proton forward, along its motion** → the push is sideways, and the speed stays $2.0 \times 10^6$ m/s (steps 2 and 8).
- **The push points along the field, like an electric force** → it is at right angles to the field (step 2).
- **Magnets only act on iron** → they push on any charge moving across their field (step 2).
- **A strong magnet pushes on a charge sitting still** → at $v = 0$ the force is zero (step 3).
- **Any motion in a field gives a force** → moving along the field lines gives no force (step 4).
- **Electrons are pushed the same way as protons** → the push flips for a negative charge (step 6).

## Metrics (HUD)

| key   | label | meaning                                                     |
| ----- | ----- | ----------------------------------------------------------- |
| v     | Speed | the particle's speed, m/s                                   |
| B     | Field | the magnetic field strength, tesla (T)                      |
| angle | Angle | angle $\theta$ between the motion and the field, in degrees |
| F     | Force | size of the magnetic force on the particle, newtons         |

Constants: $e = 1.60 \times 10^{-19}$ C (charge of a proton; an electron has $-1.60 \times 10^{-19}$ C), proton mass $1.67 \times 10^{-27}$ kg, electron mass $9.11 \times 10^{-31}$ kg, $g = 9.8\ \text{m/s}^2$. Checked values (python): $(1.60 \times 10^{-19})(2.0 \times 10^{6})(0.50) = 1.6 \times 10^{-13}$ N; at $4.0 \times 10^6$ m/s and 1.0 T, $6.4 \times 10^{-13}$ N; at θ = 30°, 45°, 60°, 90° with $v = 2.0 \times 10^6$ m/s, $B = 0.50$ T: 0.80, 1.13, 1.39, 1.60 × 10⁻¹³ N. Step 7: $(1.60 \times 10^{-19})(4.0 \times 10^{6})(0.50)(\sin 30° = 0.5) = 1.6 \times 10^{-13}$ N (using cos 30° by mistake gives $2.77 \times 10^{-13}$ N). Gravity on the proton: $1.67 \times 10^{-27} \times 9.8 = 1.6 \times 10^{-26}$ N, about $10^{13}$ times smaller than the magnetic force.

## Storyboard

### Step 1 · A beam meets a magnet · problem

**Title:** Does a magnet push a moving proton?

**Scene:** Left: a "proton source" box (`polygon` rect, x 30–120, y 280–320) with its label above. A dashed beam line (`segment`) from the box to the field. The field region (`polygon` rect, x 330–760, y 50–410, faint blue fill) is filled with `text` "×" marks every 60 units (muted), with the label "B = 0.50 T, into the screen" along its top. One proton (`counter`, accent, "+") at (390, 300) with a blue velocity arrow (`segment` with arrow) to the right labelled $v$. Above the proton: "F = ?" in tone `unknown`.

**Body:**

A <b>proton</b> is a tiny particle with a positive charge of $1.60 \times 10^{-19}$ C (coulombs). Here a beam of protons flies at $2.0 \times 10^6$ m/s into a magnetic field.

The field is 0.50 T (tesla, the unit of magnetic field), about as strong as a big lab magnet. It points straight into the screen. The magnet never touches the protons. <b>Does it push them at all?</b>

**Callout (concept):** Each × is the tail of an arrow flying away from you into the screen. A dot ⊙ would be an arrow tip coming out towards you.

**Changes:** `+ proton beam` · `+ magnetic field into the screen`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · angle = 90° · F = ?

### Step 2 · Your guess · predict

**Title:** Which way is the push?

**Scene:** As step 1. Before the answer, "F = ?" stays above the proton. After the reveal: a red force arrow (`segment`, tone `error`) points up from the proton, labelled $F$; a dashed `arc` shows the beam curving upward (a circle of radius 200 units centred above the proton); the "?" goes.

**Body:**

The proton moves to the right. The field points into the screen. Which way does the field push the proton?

After the reveal:

The push is <b>up the screen</b>: at right angles to the proton's motion, and at right angles to the field. So the beam curves upward.

This sideways push is the <b>magnetic force</b> on a moving charge. Many people guess "forward" or "along the field". Neither is right.

**Changes:** `~ (after you answer) force arrow F, pointing up` · `+ curved path`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · angle = 90° · F = ?

**Interaction:** `predict`: "The magnetic field pushes the proton…" Choices: (a) "forward, along its motion, so it speeds up" (b) "into the screen, along the field" (c) "up the screen, at right angles to both" ✔ (d) "not at all: magnets only pull on iron". Hint for (a): "A push along the motion would speed the proton up. Its speed stays $2.0 \times 10^6$ m/s, so the push must be sideways." Hint for (b): "That is how an electric field pushes a charge. A magnetic field pushes at right angles to its own direction." Hint for (d): "Magnets act on more than iron. They push on any charge moving across their field."

### Step 3 · Faster, stronger · explore

**Title:** What makes the push bigger?

**Scene:** The field box shrinks to the left (x 40–420, y 50–410), crosses inside, fading when $B$ is small. The proton sits at (200, 320). Its blue $v$ arrow to the right is 37.5 units long per $10^6$ m/s; its red $F$ arrow points up, 30 units long per $10^{-13}$ N. On the right a `panel` "Push on the proton" with three lines: $v$, $B$ and $F$. Two sliders: speed $v$ from 0 to $4.0 \times 10^6$ m/s (steps of 0.5) and field $B$ from 0 to 1.0 T (steps of 0.1). With $v = 0$ or $B = 0$ the $F$ arrow vanishes and the panel's last line reads "no push".

**Body:**

Drag the sliders. Set the speed to 0: the push vanishes. Double the speed, or double the field, and the push doubles.

So the force is proportional to the speed $v$ and to the field $B$. A bigger charge is pushed harder too: twice the charge, twice the force.

**Callout (warn):** A charge sitting still feels no magnetic force at all, however strong the magnet. An electric field is different: it pushes on charges even when they are still.

**Changes:** `~ field box moves left` · `+ speed and field sliders` · `+ force readout`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · angle = 90° · F = 1.6 × 10⁻¹³ N (live: $v = 4.0 \times 10^6$ m/s, $B = 1.0$ T gives $6.4 \times 10^{-13}$ N; $v = 0$ gives 0 N)

**Interaction:** `slider`: speed 0–4.0 (× 10⁶ m/s, step 0.5, starts at 2.0) and field 0–1.0 T (step 0.1, starts at 0.5). The arrows, the panel and the metrics update live.

### Step 4 · Along or across · explore

**Title:** Does the direction of motion matter?

**Scene:** The crosses go. The field now points across the screen to the right: five faint blue field lines (`segment` with arrow, x 40–440, at y 70, 130, 190, 310 and 370, leaving the proton's row clear) labelled $B$. The proton at (240, 250). Its velocity is a `vector` 130 units long at angle θ above the field, with dashed legs "along" (across the screen) and "across" (up the screen). On the right: "Push on the proton" at the top; a ⊗ symbol (`circle` with two crossed `segment`s) at (650, 150) whose radius grows with the force (up to 40 units), with "into the screen" under it; when θ is 0° or 180° the symbol shrinks to nothing and the text reads "no push". Below, a `panel` with $\theta$, $\sin\theta$ and $F$. A slider sets θ.

**Body:**

Now the field points across the screen, to the right. Turn the proton's direction of motion with the slider.

Moving <b>along</b> the field lines (0° or 180°), there is no push at all. The push is biggest at 90°. Only the part of the motion <b>across</b> the field counts, and that part is $v\sin\theta$.

Here the push points into the screen: at right angles to the field and to the motion again.

**Callout (tip):** $\sin\theta$ is 0 at 0°, 0.5 at 30°, 1 at 90° and 0 again at 180°. It measures how much of the motion is across the field.

**Changes:** `~ field now points to the right` · `+ angle slider` · `+ push into the screen (⊗)`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · angle = 90° · F = 1.6 × 10⁻¹³ N (live: 30° → 8.0 × 10⁻¹⁴ N, 60° → 1.4 × 10⁻¹³ N, 0° → 0 N)

**Interaction:** `slider`: angle θ, stops at 0°, 30°, 45°, 60°, 90°, 120°, 135°, 150°, 180° (starts at 90°). The velocity arrow, its legs, the ⊗ symbol, the panel and the metrics update live.

### Step 5 · Put it together · derive

**Title:** The rule: F = qvB sin θ

**Scene:** The step-2 picture comes back on the left (field box x 40–420 with crosses, the proton at (200, 320), $v$ arrow right, $F$ arrow up). On the right a `panel` "Building the rule" with four lines: "$F$ grows with $q$, $v$, $B$ and $\sin\theta$", "$F = qvB\sin\theta$", "$F = (1.60 \times 10^{-19})(2.0 \times 10^{6})(0.50)(1)$", "$F = 1.6 \times 10^{-13}$ N" (highlighted).

**Body:**

Each change multiplied the force: twice the charge, the speed or the field gives twice the push, and only the across part $v\sin\theta$ counts. Multiply them all: <b>$F = qvB\sin\theta$</b>.

For our proton at 90°: $F = 1.60 \times 10^{-19}\ \text{C} \times 2.0 \times 10^{6}\ \text{m/s} \times 0.50\ \text{T} \times 1 = 1.6 \times 10^{-13}$ N.

This rule defines the tesla: a 1 T field pushes with 1 N on a 1 C charge moving across it at 1 m/s. So C × m/s × T gives N.

**Callout (concept):** Our model ignores gravity. The proton's weight is about $1.6 \times 10^{-26}$ N, ten million million times smaller than this push.

**Changes:** `− angle picture` · `+ field into the screen again` · `+ the rule, worked out`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · angle = 90° · F = 1.6 × 10⁻¹³ N

### Step 6 · Proton or electron · technique

**Title:** Finding the direction

**Scene:** The field box on the left (as step 5) with the particle at (200, 240) moving right. A toggle switches the particle: a proton (accent, "+") with $F$ pointing up, or an electron (blue, "−") with $F$ pointing down; the red $F$ arrow flips and a faint "current" arrow (`segment`, dashed, muted) shows the current direction: along the motion for the proton, backwards for the electron. On the right a `panel` "Left-hand rule": "First finger: Field (into screen)", "seCond finger: Current", "thuMb: force", then "Proton: current → right" / "Electron: current → left", and "Force: up" or "Force: down" (highlighted).

**Body:**

You met Fleming's left-hand rule for a wire carrying a current. A moving positive charge <b>is</b> a current, so the same rule works: point your second finger along the proton's motion.

Switch to an electron moving the same way. Its charge is negative, so its current points backwards, and the push flips to <b>down</b>. The size is the same, $1.6 \times 10^{-13}$ N, because its charge has the same size.

**Callout (warn):** Many people use the electron's motion as the current and get the direction backwards. For a negative charge, point your second finger against its motion.

**Changes:** `~ field box back to step-5 position` · `+ left-hand rule` · `+ proton / electron switch`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · angle = 90° · F = 1.6 × 10⁻¹³ N

**Interaction:** `toggle`: "Proton (+)", "Electron (−)". The particle, the current arrow, the force arrow and the panel's last two lines update.

### Step 7 · Your turn · technique

**Title:** A proton crossing at an angle

**Scene:** The field lines to the right come back (x 40–440, at y 70, 130, 190 and 370), with a dashed "field direction" line through the proton. A proton at (220, 280) with a `vector` at 30° above the field labelled "$4.0 \times 10^6$ m/s", an `angle` arc "30°" between the motion and the dashed field direction, and "B = 0.50 T" by the field lines. On the right a `panel` "Find F": "$F = qvB\sin\theta$", "$F = ?$". After the answer the panel shows "$F = (1.60 \times 10^{-19})(4.0 \times 10^{6})(0.50)(0.50)$" and "$F = 1.6 \times 10^{-13}$ N, into the screen", and a ⊗ appears beside the proton.

**Body:**

A proton moves at $4.0 \times 10^6$ m/s, at 30° to a 0.50 T field. How big is the push on it?

After the reveal:

$F = qvB\sin\theta = 1.60 \times 10^{-19} \times 4.0 \times 10^{6} \times 0.50 \times 0.50 = 1.6 \times 10^{-13}$ N, into the screen.

Twice the speed of before, but only half of the motion is across the field: the same push as before.

**Changes:** `− left-hand rule` · `+ a proton at 30° to the field` · `~ (after you answer) the working fills in`

**Metrics:** v = 4.0 × 10⁶ m/s · B = 0.50 T · angle = 30° · F = ? (after the answer: 1.6 × 10⁻¹³ N)

**Interaction:** `input`: "F = … × 10⁻¹³ N". Answer 1.6, tolerance 0.05. Hint for 3.2: "That is the push at 90°. At 30°, multiply by sin 30° = 0.5." Hint for 2.77 or 2.8: "You used cos 30°. The force uses sin θ, the part of the motion across the field." Hint for 6.4: "Check the field: it is 0.50 T, not 1 T." Any other answer: "Multiply q × v × B × sin 30°: 1.60 × 10⁻¹⁹ × 4.0 × 10⁶ × 0.50 × 0.5."

### Step 8 · Sideways forever · insight

**Title:** Why the path becomes a circle

**Scene:** The field box returns, wider (x 170–630, y 30–420) with crosses kept clear of the path. A dashed `circle` path, centre (400, 225), radius 130. The proton at the bottom (400, 355) with $v$ to the right and $F$ up towards the centre; three faint copies (alpha 0.35) at the right, top and left of the circle, each with its $v$ along the circle and its $F$ pointing to the centre. Beside the circle: "speed stays 2.0 × 10⁶ m/s" and "F always points to the centre".

**Body:**

The push is always at right angles to the motion. So it can turn the proton, but it can never speed it up or slow it down.

As the proton turns, the push turns with it, always pointing to the same centre. The path closes into a <b>circle</b>.

**Callout (insight):** A force at right angles to the motion does no work, so the proton's kinetic energy never changes. The next lesson uses this circle to build a particle accelerator.

**Changes:** `− angle problem` · `+ circular path` · `+ the proton at four points on it`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · angle = 90° · F = 1.6 × 10⁻¹³ N

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The step-2 picture (field box, proton, $v$, $F$, curved path) on the left; a `panel` of rules on the right.

**Body:**

- A magnetic field pushes on a charge only while it <b>moves</b> across the field.
- Size: <b>$F = qvB\sin\theta$</b>. No push at rest, and none along the field lines.
- Direction: Fleming's left-hand rule, with the current along a positive charge's motion. Negative charges are pushed the other way.
- The push is at right angles to the motion, so it changes the direction, never the speed.
- 1 T pushes with 1 N on 1 C moving across it at 1 m/s.

**Callout (next):** Next: a push that always points sideways bends charges into circles. That idea builds the cyclotron.

**Changes:** `− circle` · `+ recap card`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · angle = 90° · F = 1.6 × 10⁻¹³ N

## Recap

- A magnetic field pushes only on moving charges, and never along their motion.
- $F = qvB\sin\theta$, where θ is the angle between the motion and the field.
- Direction: left-hand rule, current = direction a positive charge moves; flip it for negative charges.
- The force is at right angles to the motion: it turns the charge but never changes its speed.
- 1 T = 1 N per (C · m/s).

## Practice

1. An alpha particle (charge $3.2 \times 10^{-19}$ C) moves at $1.0 \times 10^6$ m/s at right angles to a 0.50 T field. What is the force on it? — **Answer:** $1.6 \times 10^{-13}$ N — _Why:_ $F = qvB = 3.2 \times 10^{-19} \times 1.0 \times 10^{6} \times 0.50 = 1.6 \times 10^{-13}$ N.
2. A proton moves at $5.0 \times 10^6$ m/s along the field lines of a 2.0 T magnet. What is the force on it? — **Answer:** 0 N — _Why:_ θ = 0°, and $\sin 0° = 0$.
3. A proton sits still between the poles of a 1.0 T magnet. What is the magnetic force on it? — **Answer:** 0 N — _Why:_ $v = 0$, so $F = qvB\sin\theta = 0$.
4. An electron moves to the right through a field that points into the screen. Which way is it pushed? — **Answer:** down the screen — _Why:_ a proton would be pushed up; the electron's negative charge flips the force.
5. An electron moves at $3.0 \times 10^7$ m/s at right angles to Earth's magnetic field, $5.0 \times 10^{-5}$ T. Find the force, and compare it with the electron's weight (mass $9.11 \times 10^{-31}$ kg). — **Answer:** $2.4 \times 10^{-16}$ N, about $3 \times 10^{13}$ times its weight — _Why:_ $F = 1.60 \times 10^{-19} \times 3.0 \times 10^{7} \times 5.0 \times 10^{-5} = 2.4 \times 10^{-16}$ N; weight $= 9.11 \times 10^{-31} \times 9.8 = 8.9 \times 10^{-30}$ N; ratio $2.7 \times 10^{13}$.

## Visuals needed

- `fieldLines` (new, for kit `physics-2d`): a rectangle of × marks (field into the screen) with keep-out holes around particles and arrows, or a set of parallel arrows (field in the plane). Until the kit exists: `polygon` rect, `text` "×", `segment` arrows.
- `body` (charged particle): `counter` with "+" or "−", tone accent (proton) or blue (electron).
- `force`: `segment` arrows for $v$ (blue) and $F$ (red), lengths proportional to size; a ⊗ symbol (`circle` plus two crossed `segment`s) for a force into the screen, radius proportional to size.
- `vector` with component legs for "along" and "across" the field; `angle` for θ.
- `arc` / `circle` (dashed) for the curved and circular paths; `panel` for the readouts, the rule and the left-hand rule.

## Next up

`charges-in-magnetic-fields`: the sideways push bends a charge into a circle; next you find its radius and how a cyclotron uses it to speed particles up.
