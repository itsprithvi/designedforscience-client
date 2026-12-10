---
id: charges-in-magnetic-fields
module: 13-magnetism-and-induction
title: 'Circling charges: the cyclotron'
summary: A magnetic field bends a proton into a circle. Find how big the circle is, why every lap takes the same time, and how a cyclotron uses that to make protons fly.
level: intermediate
minutes: 10
requires: [magnetic-force-on-charges, centripetal-force]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Circling charges: the cyclotron

## Why this matters

Hospitals use machines called cyclotrons to make the tracers for cancer scans, and the Variable Energy Cyclotron Centre in Kolkata uses big ones for research. Inside, protons race round in circles in a magnetic field. In this lesson you find the size of the circle, the time for one lap, and how the machine speeds protons up.

## Goals

1. Find the radius of a charge's circle with $r = \dfrac{mv}{qB}$ (ticks at step 2)
2. Show that the time for one lap does not depend on the speed (ticks at step 5)
3. Explain how a cyclotron speeds protons up, and what sets their final speed (ticks at step 7)

## Misconceptions this lesson fixes

- **A stronger field makes a bigger circle** → a stronger field bends harder, so the circle gets smaller (step 3).
- **A faster proton takes longer to go round** → its circle is bigger in the same proportion, so every lap takes the same time (steps 4 and 5).
- **The magnetic field speeds the protons up in a cyclotron** → the field only turns them; the voltage across the gap speeds them up (step 6).
- **A bigger voltage makes the protons leave faster** → the exit speed is set by the field and the size of the machine; more voltage only means fewer laps (step 7).
- **A charge in a magnetic field always moves in a flat circle** → crossing at an angle, it moves in a corkscrew (step 8).

## Metrics (HUD)

| key | label  | meaning                                      |
| --- | ------ | -------------------------------------------- |
| v   | Speed  | the proton's speed, m/s                      |
| B   | Field  | the magnetic field strength, tesla (T)       |
| r   | Radius | the radius of its circle                     |
| T   | Lap    | the time for one lap (one full circle), in s |

Constants (as in `magnetic-force-on-charges`): proton charge $e = 1.60 \times 10^{-19}$ C, proton mass $1.67 \times 10^{-27}$ kg, electron mass $9.11 \times 10^{-31}$ kg. Checked values (python3): $r = mv/qB$: $2.0 \times 10^6$ m/s, 0.50 T → 0.04175 m = 4.2 cm. Slider ($r = 1.04375 \times v/B$ cm, $v$ in $10^6$ m/s): 1.0 at 0.50 T → 2.1 cm; 4.0 at 0.50 T → 8.35 cm (8.4); 1.0 at 1.0 T → 1.04 cm (1.0); 2.0 at 1.0 T → 2.09 cm (2.1). Lap: $2\pi \times 4.175 = 26.2$ cm and $2\pi \times 8.35 = 52.5$ cm; $0.2623 \div 2.0 \times 10^6 = 0.5246 \div 4.0 \times 10^6 = 1.31 \times 10^{-7}$ s; $T = 2\pi m/qB = 1.3116 \times 10^{-7}$ s, $f = 1/T = 7.62 \times 10^6$ Hz (7.6 MHz). Cyclotron, 20 kV across the gap: each crossing gives $qV = 3.2 \times 10^{-15}$ J; after $n$ crossings $v = \sqrt{2nqV/m}$: 1.96, 2.77, 3.39, 3.92, 4.38, 4.80 × 10⁶ m/s for $n$ = 1…6, radius 4.1, 5.8, 7.1, 8.2, 9.1, 10.0 cm. Exit at $R = 0.50$ m: $v = qBR/m = 2.395 \times 10^7$ m/s (2.4), 8% of $c$; kinetic energy $\tfrac12 mv^2 = 4.79 \times 10^{-13}$ J; at $2qV = 6.4 \times 10^{-15}$ J per lap that is 74.9 ≈ 75 laps, taking $75 \times 1.31 \times 10^{-7} = 9.8 \times 10^{-6}$ s (about 10 μs). Wrong answers: $qB/(mR) = 9.6 \times 10^7$; with 1.0 T, $4.8 \times 10^7$. Helix at 60°: along $2.0 \times 10^6 \cos 60° = 1.0 \times 10^6$ m/s, across $1.73 \times 10^6$ m/s; radius $= 1.67 \times 10^{-27} \times 1.732 \times 10^6 \div (1.60 \times 10^{-19} \times 0.50) = 3.6$ cm; distance along per lap $1.0 \times 10^6 \times 1.31 \times 10^{-7} = 0.131$ m = 13 cm. Scene scales: steps 1–5 and 9, 20 units per cm; step 6, 14 units per cm (the first half-turns only; the real dees are far bigger); step 8, 12 units per cm.

## Storyboard

### Step 1 · Round and round · problem

**Title:** How big is the circle?

**Scene:** The field box from the last lesson (`polygon` rect x 160–560, y 50–420, faint blue, "×" marks every 60 units kept clear of the path), labelled "B = 0.50 T, into the screen". Left: a "proton source" box (x 30–110, y 375–415) with a dashed beam to the proton (`counter`, accent, "+") at (300, 395), its blue $v$ arrow pointing right. A dashed `circle` path, centre (300, 311.5), radius 83.5, with a radius line labelled $r$ (tone `unknown`). On the right: "radius r = ?" and "one lap takes T = ?" (tone `unknown`).

**Body:**

In the last lesson a magnetic field bent a proton's path into a circle. Here the proton again moves at $2.0 \times 10^6$ m/s, at right angles to a 0.50 T field.

Machines called <b>cyclotrons</b> keep protons racing round circles like this. To build one, you need two numbers: <b>how big is the circle, and how long does one lap take?</b>

**Callout (concept):** Hospitals use cyclotrons to make the tracers for PET scans, which show where a cancer is growing.

**Changes:** `+ proton in a field` · `+ circular path` · `+ questions r = ?, T = ?`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · r = ? · T = ?

### Step 2 · Size of the circle · derive

**Title:** The magnetic push keeps it turning

**Scene:** The source goes and the field box moves left (x 40–440); the proton at (240, 395) with $v$ to the right and a red $F$ arrow up, towards the centre (240, 311.5); the radius line now reads $r$. On the right a `panel` "Radius of the circle" (x 460, y 60, w 320): "magnetic push = centripetal force", "$qvB = \dfrac{mv^2}{r}$", "$r = \dfrac{mv}{qB}$", "$r = \dfrac{(1.67 \times 10^{-27})(2.0 \times 10^{6})}{(1.60 \times 10^{-19})(0.50)}$", "$r = 0.042$ m $= 4.2$ cm" (highlighted).

**Body:**

Anything moving in a circle needs a force towards the centre of size $\dfrac{mv^2}{r}$, the centripetal force. Here the magnetic push $qvB$ does that job.

Set them equal and rearrange: $qvB = \dfrac{mv^2}{r}$, so <b>$r = \dfrac{mv}{qB}$</b>. For our proton, $r = 0.042$ m, about 4.2 cm.

Units: $\text{kg} \times \text{m/s} \div (\text{C} \times \text{T})$. A tesla is a newton per (C × m/s), so this leaves metres.

**Changes:** `− source` · `~ field box moves left` · `+ force towards the centre` · `+ the radius worked out`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · r = 4.2 cm · T = ?

### Step 3 · Faster, stronger · explore

**Title:** What sets the size of the circle?

**Scene:** As step 2 without the $F$ arrow. The circle (20 units per cm) and the radius line change live; the $v$ arrow is 25 units per $10^6$ m/s. The `panel` "Radius of the circle" (x 460, y 100, w 320) shows $v$, $B$ and "$r = \dfrac{mv}{qB} =$ …" (highlighted). Two sliders: speed $1.0$–$4.0 \times 10^6$ m/s (steps of 0.5) and field 0.50–1.0 T (steps of 0.1).

**Body:**

Drag the sliders. Double the speed and the circle doubles: a faster proton is harder to turn.

Double the field and the circle <b>halves</b>. A stronger field pushes harder, so it bends the path more tightly.

**Callout (warn):** A stronger field does not make a bigger circle. In $r = \dfrac{mv}{qB}$, the field is on the bottom: more field, smaller circle.

**Changes:** `− force arrow` · `+ speed and field sliders` · `~ circle changes size`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · r = 4.2 cm · T = ? (live: $4.0 \times 10^6$ m/s and 0.50 T → 8.4 cm; $1.0 \times 10^6$ m/s and 1.0 T → 1.0 cm)

**Interaction:** `slider`: speed 1.0–4.0 (× 10⁶ m/s, step 0.5, starts at 2.0) and field 0.50–1.0 T (step 0.1, starts at 0.5). The circle, the radius line, the $v$ arrow, the panel and the metrics update.

### Step 4 · Race round · predict

**Title:** Does the faster proton take longer?

**Scene:** The field back to 0.50 T. Two dashed circles touching at the bottom (240, 395): "slow" (radius 4.2 cm, centre (240, 311.5)) and "fast" (radius 8.4 cm, centre (240, 228)). A slow proton at the small circle's right side (323.5, 311.5) with a short $v$ arrow up; a fast proton at the big circle's right side (407, 228) with a $v$ arrow twice as long, labelled $2v$. On the right a `panel` "One lap each": "slow: $2.0 \times 10^6$ m/s, $r = 4.2$ cm", "fast: $4.0 \times 10^6$ m/s, $r = 8.4$ cm", "time for one lap: ?". After the reveal the last line becomes "slow lap: 26 cm in $1.31 \times 10^{-7}$ s" and a new line "fast lap: 52 cm in $1.31 \times 10^{-7}$ s" (highlighted).

**Body:**

Two protons go round in the same 0.50 T field. One moves twice as fast as the other, so its circle is twice as big. Which one finishes a lap first?

After the reveal:

<b>Neither: they take exactly the same time.</b> The fast proton has twice as far to go, but it goes twice as fast.

So every lap in a given field takes $1.31 \times 10^{-7}$ s, whatever the speed.

**Changes:** `~ (after you answer) the lap times appear`

**Metrics:** v = 2.0 and 4.0 × 10⁶ m/s · B = 0.50 T · r = 4.2 and 8.4 cm · T = ? (after the answer: 1.31 × 10⁻⁷ s)

**Interaction:** `predict`: "The fast proton takes…" Choices: (a) "twice as long: it has twice as far to go" (b) "the same time as the slow one" ✔ (c) "half as long: it moves twice as fast". Hint for (a): "It does go twice as far. But it also moves twice as fast." Hint for (c): "It moves twice as fast, yes. But its circle is twice as big."

### Step 5 · The lap time · derive

**Title:** Why the speed cancels out

**Scene:** The two circles and protons stay, the panel lines go. A new `panel` "Time for one lap" (x 460, y 60, w 320): "$T = \dfrac{2\pi r}{v}$", "$T = \dfrac{2\pi}{v} \times \dfrac{mv}{qB} = \dfrac{2\pi m}{qB}$", "$T = \dfrac{2\pi (1.67 \times 10^{-27})}{(1.60 \times 10^{-19})(0.50)}$", "$T = 1.31 \times 10^{-7}$ s", "$f = \dfrac{1}{T} = 7.6 \times 10^{6}$ Hz" (highlighted).

**Body:**

One lap is a distance $2\pi r$, so it takes $T = \dfrac{2\pi r}{v}$. Put in $r = \dfrac{mv}{qB}$, and the $v$ on top cancels the $v$ underneath: <b>$T = \dfrac{2\pi m}{qB}$</b>.

The proton makes $f = \dfrac{1}{T} = 7.6 \times 10^{6}$ laps every second, 7.6 MHz (megahertz). This lap rate is called the <b>cyclotron frequency</b>.

**Callout (insight):** The lap time depends only on the particle ($m$ and $q$) and the field $B$. Speed it up, and it still keeps the same beat.

**Changes:** `~ panel shows the lap time worked out`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · r = 4.2 cm · T = 1.31 × 10⁻⁷ s

### Step 6 · The cyclotron · explore

**Title:** A kick every half-lap

**Scene:** The field box goes. Two hollow D-shaped boxes, the "dees" (`polygon` half-discs, radius 175, faint, centre (250, 230), a gap 16 units wide between them), each labelled "dee". A proton starts at the centre of the gap. The path: semicircles (`arc`s, accent) alternately in the right and left dee, joined by short crossings of the gap (`segment`s, tone `result`); the proton (`counter`, r 10) at the end of the last one. "+" and "−" beside the dees show the voltage for the next crossing. On the right a `panel` "B = 0.50 T, 20 kV across the gap" (x 476, y 70, w 300): "gap crossings: $n$", "energy: $n \times 3.2 \times 10^{-15}$ J", "speed: …", "radius: …", "half-lap: $6.6 \times 10^{-8}$ s" (highlighted). A slider sets the number of crossings, 1 to 6.

**Body:**

A cyclotron has two hollow metal D-shaped boxes, the <b>dees</b>, in a magnetic field. Each time the proton crosses the gap between them, a 20 000 V (20 kV) voltage gives it a kick, and it speeds up.

Inside a dee, the field turns it round. It moves faster, so it swings out on a bigger half-circle, but each half-lap still takes the same time. So a voltage that swings back and forth 7.6 million times a second, once per lap, is always ready to kick it again.

**Callout (warn):** The magnetic field never speeds the proton up: its push is at right angles to the motion. Only the voltage across the gap does that. The field just brings the proton back to the gap.

**Changes:** `− field box` · `+ two dees and a gap` · `+ spiral path` · `+ crossings slider`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · r = 4.1 cm · T = 1.31 × 10⁻⁷ s (live: 1 crossing → $2.0 \times 10^6$ m/s, 4.1 cm; 6 crossings → $4.8 \times 10^6$ m/s, 10.0 cm)

**Interaction:** `slider`: gap crossings 1–6 (step 1, starts at 1). The path grows half-circle by half-circle; the proton, the "+"/"−" signs, the panel and the metrics update.

### Step 7 · Your turn · technique

**Title:** How fast do the protons leave?

**Scene:** The dees stay, with the first six half-circles faint (alpha 0.35). A dashed radius from the centre to the dee's edge, labelled "R = 0.50 m". On the right a `panel` "Find the exit speed": "$R = \dfrac{mv}{qB}$, so $v = \dfrac{qBR}{m}$", "$v = \ ?$". After the answer the last line becomes "$v = \dfrac{(1.60 \times 10^{-19})(0.50)(0.50)}{1.67 \times 10^{-27}}$" and "$v = 2.4 \times 10^{7}$ m/s" (highlighted).

**Body:**

This cyclotron's dees have a radius of 0.50 m, in a 0.50 T field. The protons leave when their circle reaches the edge. How fast are they going then?

After the reveal:

$v = \dfrac{qBR}{m} = \dfrac{1.60 \times 10^{-19} \times 0.50 \times 0.50}{1.67 \times 10^{-27}} = 2.4 \times 10^{7}$ m/s, 8% of the speed of light.

With 20 kV across the gap, that takes about 75 laps, in about 10 microseconds.

**Callout (warn):** A bigger gap voltage does not make the protons leave faster. They still leave at $\dfrac{qBR}{m}$, only after fewer laps. To go faster you need a stronger field or bigger dees.

**Changes:** `+ the edge of the dee, R = 0.50 m` · `~ (after you answer) the working fills in`

**Metrics:** v = ? (after the answer: 2.4 × 10⁷ m/s) · B = 0.50 T · r = 0.50 m · T = 1.31 × 10⁻⁷ s

**Interaction:** `input`: "v = … × 10⁷ m/s". Answer 2.4, tolerance 0.05. Hint for 9.6: "$R$ goes on the top: $v = \dfrac{qBR}{m}$, not $\dfrac{qB}{mR}$." Hint for 4.8: "Check the field: it is 0.50 T, not 1 T." Any other answer: "Work out $1.60 \times 10^{-19} \times 0.50 \times 0.50$, then divide by $1.67 \times 10^{-27}$."

### Step 8 · At an angle · insight

**Title:** A corkscrew path

**Scene:** The dees go. Faint blue field lines pointing right (`segment`s with arrows, x 40–480, at y 70, 130, 330 and 390), labelled $B$. A corkscrew path (`polygon`, open, accent, two and a half turns) along the field from x 84 to 409, around y 230, 3.6 cm in radius (12 units per cm); the proton at its end with its $v$ arrow. Below it, a double-headed `segment` one turn long with "13 cm each lap" under it. On the right a `panel` "Proton at 60° to B" (x 510, y 110, w 270): "along B: $1.0 \times 10^6$ m/s", "across B: $1.7 \times 10^6$ m/s", "circle: $r = 3.6$ cm", "lap: $1.31 \times 10^{-7}$ s".

**Body:**

What if the proton crosses the field at an angle, say 60°? Split its velocity in two. The part along the field feels no push, so it carries on steadily.

The part across the field is bent into a circle, as before. Put the two together and you get a <b>corkscrew</b>, called a helix, wrapped round the field lines.

**Callout (insight):** Charged particles from the Sun corkscrew along Earth's field lines down towards the poles. Where they hit the air, it glows: the northern and southern lights.

**Changes:** `− dees` · `+ field lines across the screen` · `+ corkscrew path`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · r = 3.6 cm · T = 1.31 × 10⁻⁷ s

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The step-2 picture (field box, proton, $v$ and $F$ arrows, circle with radius $r$) on the left; a `panel` "Rules" on the right.

**Body:**

- The magnetic push supplies the centripetal force: $qvB = \dfrac{mv^2}{r}$.
- Radius: <b>$r = \dfrac{mv}{qB}$</b>. Faster or heavier, bigger circle; stronger field, smaller circle.
- Time for one lap: <b>$T = \dfrac{2\pi m}{qB}$</b>, the same at every speed.
- A cyclotron kicks the proton at the gap every half-lap; the field only turns it. It leaves at $v = \dfrac{qBR}{m}$.
- Crossing the field at an angle gives a corkscrew.

**Callout (next):** Next: where do magnetic fields come from? You find the field made by a current in a wire.

**Changes:** `− corkscrew` · `+ recap card`

**Metrics:** v = 2.0 × 10⁶ m/s · B = 0.50 T · r = 4.2 cm · T = 1.31 × 10⁻⁷ s

## Recap

- $qvB = \dfrac{mv^2}{r}$ gives $r = \dfrac{mv}{qB}$.
- $T = \dfrac{2\pi m}{qB}$ and $f = \dfrac{qB}{2\pi m}$: independent of speed.
- In a cyclotron the gap voltage speeds the particle up; the field only turns it.
- Exit speed $v = \dfrac{qBR}{m}$, set by the field and the size of the dees.
- At an angle to the field the path is a helix.

## Practice

1. An electron (mass $9.11 \times 10^{-31}$ kg) moves at $2.0 \times 10^6$ m/s at right angles to a 0.50 T field. What is the radius of its circle? — **Answer:** $2.3 \times 10^{-5}$ m (0.023 mm) — _Why:_ $r = \dfrac{9.11 \times 10^{-31} \times 2.0 \times 10^{6}}{1.60 \times 10^{-19} \times 0.50} = 2.28 \times 10^{-5}$ m.
2. The proton from the lesson ($2.0 \times 10^6$ m/s) enters a 1.0 T field instead of 0.50 T. What is its radius now? — **Answer:** 2.1 cm — _Why:_ twice the field, half the radius: $4.175 \div 2 = 2.09$ cm.
3. How long does one lap take for a proton in a 1.0 T field? — **Answer:** $6.6 \times 10^{-8}$ s — _Why:_ $T = \dfrac{2\pi \times 1.67 \times 10^{-27}}{1.60 \times 10^{-19} \times 1.0} = 6.56 \times 10^{-8}$ s, half of $1.31 \times 10^{-7}$ s.
4. An alpha particle (mass $6.64 \times 10^{-27}$ kg, charge $3.2 \times 10^{-19}$ C) moves at $2.0 \times 10^6$ m/s across a 0.50 T field. Find the radius of its circle. — **Answer:** 8.3 cm — _Why:_ $r = \dfrac{6.64 \times 10^{-27} \times 2.0 \times 10^{6}}{3.2 \times 10^{-19} \times 0.50} = 0.083$ m.
5. A hospital cyclotron has dees of radius 0.40 m in a 1.0 T field. At what frequency must its voltage flip, and how fast do its protons leave? — **Answer:** 15 MHz; $3.8 \times 10^7$ m/s — _Why:_ $f = \dfrac{qB}{2\pi m} = \dfrac{1.60 \times 10^{-19} \times 1.0}{2\pi \times 1.67 \times 10^{-27}} = 1.52 \times 10^7$ Hz; $v = \dfrac{qBR}{m} = \dfrac{1.60 \times 10^{-19} \times 1.0 \times 0.40}{1.67 \times 10^{-27}} = 3.83 \times 10^7$ m/s.

## Visuals needed

- `fieldLines` (as in `magnetic-force-on-charges`): a box of × marks kept clear of the path; parallel arrows for a field in the plane.
- `body` (charged particle): `counter` with "+", tone accent; `segment` arrows for $v$ (blue) and $F$ (red).
- `circle` / `arc` (dashed) for the circular paths; `segment` radius line.
- Cyclotron (new): two D-shaped `polygon`s (half-discs) with a gap; the path as `arc` semicircles alternating sides, joined by short gap `segment`s, radius growing as $\sqrt{n}$.
- Helix (new): an open `polygon` tracing a corkscrew seen from the side ($x = x_0 + 25\theta + 34\cos\theta$, $y = y_0 - 43\sin\theta$).
- `panel` for the workings and readouts.

## Next up

`field-of-a-current`: so far the field was just there; next you find how a current in a wire makes one, and how strong it is.
