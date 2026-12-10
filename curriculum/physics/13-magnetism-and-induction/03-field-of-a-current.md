---
id: field-of-a-current
module: 13-magnetism-and-induction
title: 'The magnetic field of a current: Biot–Savart'
summary: One wire from a rooftop solar panel carries 10 A. Is its magnetic field stronger than Earth's? Find how strong a current's field is, piece by piece.
level: intermediate
minutes: 10
requires: [electromagnets, magnetic-force-on-charges]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# The magnetic field of a current: Biot–Savart

## Why this matters

You saw that a current makes a magnetic field in circles round the wire. But how strong is it? Strong enough to fool a compass, or to matter next to Earth's own field? In this lesson you work out the field of a straight wire and of a loop, by adding up the field from every small piece of wire.

## Goals

1. Calculate the field near a long straight wire with $B = \dfrac{\mu_0 I}{2\pi r}$ (ticks at step 3)
2. Use the Biot–Savart law to find the field from one small piece of wire, and add the pieces up (ticks at step 5)
3. Calculate the field at the centre of a loop or a flat coil, $B = \dfrac{\mu_0 N I}{2R}$ (ticks at step 7)

## Misconceptions this lesson fixes

- **A wire's field falls off with the square of the distance, like a charge's** → twice as far from a long wire, the field only halves (step 2).
- **Every part of the wire adds the same amount** → the nearest few centimetres give most of the field (steps 4 and 5).
- **The field points along the wire, or straight out from it** → it is at right angles to both the wire and the line to the point (step 4).
- **A cable carrying a big current must make a big field** → the two wires in a cable carry opposite currents, and their fields nearly cancel (step 8).

## Metrics (HUD)

| key | label    | meaning                                                   |
| --- | -------- | --------------------------------------------------------- |
| I   | Current  | the current in the wire, amperes (A)                      |
| r   | Distance | how far the point is from the wire (or the loop's radius) |
| B   | Field    | the magnetic field at the point, tesla (T)                |

Constants: $\mu_0 = 4\pi \times 10^{-7}$ T m/A, so $\dfrac{\mu_0}{2\pi} = 2 \times 10^{-7}$ and $\dfrac{\mu_0}{4\pi} = 10^{-7}$ T m/A. Earth's field $5.0 \times 10^{-5}$ T (as in `magnetic-force-on-charges`). Checked values (python3): $B = 2 \times 10^{-7} I/r$: 10 A at 2 cm → $1.0 \times 10^{-4}$ T (2.0 × Earth's); at 4 cm → $5.0 \times 10^{-5}$ T; at 1 cm → $2.0 \times 10^{-4}$ T; 20 A at 1 cm → $4.0 \times 10^{-4}$ T; 2 A at 10 cm → $4.0 \times 10^{-6}$ T. One 1 cm piece, 10 A, point 2 cm from the wire, piece $y$ cm along: $\Delta B = 10^{-7} \times 10 \times 0.01 \times \sin\theta / r^2$: $y = 0$: $r = 2.0$ cm, θ = 90°, $2.5 \times 10^{-5}$ T; $y = \pm 1$: 2.24 cm, sin θ = 0.894, $1.8 \times 10^{-5}$ T; $\pm 2$: 2.83 cm, 0.707 (θ = 45° or 135°), $8.8 \times 10^{-6}$ T; $\pm 3$: 3.61 cm, 0.555, $4.3 \times 10^{-6}$ T; $\pm 4$: 4.47 cm, 0.447, $2.2 \times 10^{-6}$ T. Adding a straight wire from $-L$ to $L$: $B = \dfrac{\mu_0 I}{2\pi d} \cdot \dfrac{L}{\sqrt{L^2 + d^2}}$, with $d = 2$ cm: $L$ = 1, 2, 4, 10, 20, 50 cm → 4.5, 7.1, 8.9, 9.8, 9.95, 9.99 × 10⁻⁵ T (45%, 71%, 89%, 98%, 99.5%, 99.9%); adding 1 cm pieces from −50 to 50 cm by computer: $9.99 \times 10^{-5}$ T. Loop: 10 A, $R = 5.0$ cm: $4\pi \times 10^{-7} \times 10 \div 0.10 = 1.26 \times 10^{-4}$ T. Coil: 50 turns, 2.0 A, 5.0 cm: $1.26 \times 10^{-3}$ T. Wrong answers: no $N$: $2.5 \times 10^{-5}$ T (0.025 × 10⁻³); straight-wire formula: $50 \times 2 \times 10^{-7} \times 2 \div 0.05 = 4.0 \times 10^{-4}$ T (0.40 × 10⁻³); $R$ instead of $2R$: $2.5 \times 10^{-3}$ T. Cable, wires 2 mm apart, point 2 cm from the middle on the line through both: $2 \times 10^{-7} \times 10 \div 0.019 = 1.05 \times 10^{-4}$ T and $\div 0.021 = 9.5 \times 10^{-5}$ T, difference $1.0 \times 10^{-5}$ T (a tenth of one wire's, a fifth of Earth's). Scene scales: step 1, 40 units per cm; step 2, 40 units per cm and field arrows 0.6 units per μT; step 3, 18 units per cm and 0.5 units per μT; step 4, 40 units per cm; steps 6–7, 24 units per cm.

## Storyboard

### Step 1 · A solar cable · problem

**Title:** Can a wire beat Earth's magnetism?

**Scene:** Side view. A long straight wire (`segment`, accent, thick) down the screen at x 300, labelled at the top "one wire from the solar panels"; a current arrow beside it pointing up, "I = 10 A". A point P (`counter`, small, ink) at (380, 230), 2.0 cm to the right (a double-headed `segment` below, "2.0 cm"), with "B = ?" (tone `unknown`). On the right a `panel` "Compare" (x 500, y 130, w 272): "wire: 10 A, 2.0 cm away", "Earth's field: $5.0 \times 10^{-5}$ T", "wire's field: ?".

**Body:**

Rooftop solar panels send a direct current (DC) down a cable to the house. On a sunny day one wire carries about 10 A.

You know from the electromagnets lesson that a current makes a magnetic field. Earth's field is about $5.0 \times 10^{-5}$ T. <b>Is the wire's field, 2 cm away, stronger or weaker than Earth's?</b>

**Callout (concept):** Direct current flows one way all the time, so its field stays steady. A compass can feel it.

**Changes:** `+ a straight wire with 10 A` · `+ point P, 2.0 cm away` · `+ question B = ?`

**Metrics:** I = 10 A · r = 2.0 cm · B = ?

### Step 2 · Twice as far · predict

**Title:** What happens twice as far away?

**Scene:** End-on view: the wire comes out of the screen as a copper `counter` with a dot (⊙) at (220, 230), "current out of the screen" below it. P₁ at (300, 230), 2 cm away, with a blue field arrow up labelled $B$; P₂ at (380, 230), 4 cm away, with "?" above it. On the right a `panel` "Field of the wire": "2 cm away: $B$", "4 cm away: ?". After the reveal: dashed field rings through P₁ and P₂ (`polygon`s with arrow heads, anticlockwise); P₂'s arrow appears, half as long, labelled $\tfrac12 B$; the panel's last line reads "4 cm away: $\tfrac12 B$" and a new line "twice as far, half the field" (highlighted).

**Body:**

Now look along the wire, with the current coming out of the screen towards you. The field runs in circles round it.

At 2 cm the field is $B$. <b>What is it at 4 cm, twice as far away?</b>

After the reveal:

It is <b>half</b>: $\tfrac12 B$. A long wire's field falls as $\dfrac{1}{r}$, not as $\dfrac{1}{r^2}$.

A single charge's field spreads out over a sphere. A long wire's field spreads round circles, whose length only grows as $r$.

**Changes:** `~ view along the wire` · `+ two points, 2 cm and 4 cm away` · `+ (after you answer) field rings`

**Metrics:** I = 10 A · r = 2.0 and 4.0 cm · B = ?

**Interaction:** `predict`: "Twice as far from the wire, the field is…" Choices: (a) "half as strong" ✔ (b) "a quarter as strong, like the force between charges" (c) "just as strong: the field fills the space evenly". Hint for (b): "A quarter is right for a point charge, whose field spreads over a sphere. A long wire's field spreads round circles." Hint for (c): "The rings get longer farther out, so the field there is spread thinner."

### Step 3 · Current and distance · explore

**Title:** How strong is a wire's field?

**Scene:** The wire end-on at (220, 230). A probe point at distance $r$ to its right (18 units per cm) on a dashed field ring, with a blue field arrow up, 0.5 units per μT (microtesla, $10^{-6}$ T). On the right a `panel` "Field of a long wire" (x 450, y 90, w 320): "$I =$ …", "$r =$ …", "$B = \dfrac{\mu_0 I}{2\pi r} =$ …" (highlighted), "… × Earth's field". Sliders: current 0–20 A (step 2), distance 1–10 cm (step 1). At 0 A the arrow goes and the third line reads "no field".

**Body:**

Drag the sliders. Twice the current gives twice the field; twice the distance gives half. The field is $B = \dfrac{\mu_0 I}{2\pi r}$, where <b>$\mu_0 = 4\pi \times 10^{-7}$ T m/A</b> is a fixed number of nature, the permeability of free space.

For the solar wire: $B = \dfrac{4\pi \times 10^{-7} \times 10}{2\pi \times 0.02} = 1.0 \times 10^{-4}$ T. That is <b>twice</b> Earth's field: a compass 2 cm away swings round.

**Callout (tip):** $\dfrac{\mu_0}{2\pi} = 2 \times 10^{-7}$ T m/A, so for a long wire $B = 2 \times 10^{-7} \times \dfrac{I}{r}$, with $r$ in metres.

**Changes:** `− second point` · `+ probe on a field ring` · `+ current and distance sliders`

**Metrics:** I = 10 A · r = 2.0 cm · B = 1.0 × 10⁻⁴ T (live: 20 A at 1 cm → $4.0 \times 10^{-4}$ T; 10 A at 4 cm → $5.0 \times 10^{-5}$ T; 0 A → 0 T)

**Interaction:** `slider`: current 0–20 A (step 2, starts at 10) and distance 1–10 cm (step 1, starts at 2). The ring, the arrow, the panel and the metrics update.

### Step 4 · One small piece · explore

**Title:** The field from one piece of wire

**Scene:** Side view again, 40 units per cm. The wire at x 160 with an arrow head at the top, "I = 10 A" by its foot. P at (240, 230), 2 cm away. One 1 cm piece of the wire (a thick `segment`, tone `result`, labelled $\Delta l$) at height $y$ above or below P; a dashed line from the piece to P labelled $r$; an `angle` θ at the piece, between the current's direction (up) and the line to P. At P a ⊗ (`circle` and two crossed `segment`s, tone `error`) whose size grows with $\Delta B$, labelled $\Delta B$. On the right a `panel` "One piece, $\Delta l = 1$ cm" (x 470, y 70, w 310): "$\Delta B = \dfrac{\mu_0}{4\pi} \cdot \dfrac{I\,\Delta l \sin\theta}{r^2}$", "$r =$ …", "$\theta =$ …", "$\Delta B =$ …" (highlighted). A slider moves the piece from 4 cm below P to 4 cm above.

**Body:**

To find the field of any shape of wire, split the wire into tiny pieces. Jean-Baptiste Biot and Félix Savart found the field from one piece of length $\Delta l$: <b>$\Delta B = \dfrac{\mu_0}{4\pi} \cdot \dfrac{I\,\Delta l \sin\theta}{r^2}$</b>.

Here $r$ is the distance from the piece to P, and θ is the angle between the current and the line to P. Slide the piece: the one right beside P gives the most, and pieces far away give almost nothing.

The field from every piece points into the screen at P: at right angles to the current and to the line joining them.

**Callout (tip):** Compare $F = qvB\sin\theta$: the same $\sin\theta$, the same "at right angles" direction. Pieces in line with P (θ = 0°) add nothing, and $\sin 135° = \sin 45°$.

**Changes:** `~ side view again` · `+ one small piece and the line to P` · `+ piece slider`

**Metrics:** I = 10 A · r = 2.0 cm · B = ΔB = 2.5 × 10⁻⁵ T (live: 2 cm along → 2.8 cm, $8.8 \times 10^{-6}$ T; 4 cm along → 4.5 cm, $2.2 \times 10^{-6}$ T)

**Interaction:** `slider`: piece position −4 to 4 cm (step 1, starts at 0). The piece, the line, the angle, the ⊗, the panel and the metrics update.

### Step 5 · Add up the pieces · derive

**Title:** From one piece to a whole wire

**Scene:** The wire picture goes. `axes` (x 80–460, y 60–360): across, "wire counted each side (cm)", 0 to 50; up, "B (× 10⁻⁵ T)", 0 to 12. A dashed `line` at 10, "long wire: $\dfrac{\mu_0 I}{2\pi d}$". A `plot` of the total field against the length of wire counted on each side of P, rising towards the line, with a `point` at the slider's value. On the right a `panel` "Adding the pieces" (x 490, y 90, w 290): "counted: … cm each side", "$B =$ …", "… of the long-wire field" (highlighted). A slider: 1, 2, 4, 10, 20 or 50 cm.

**Body:**

Now add up the pieces, starting beside P and working outwards. With 2 cm of wire on each side you already have 71% of the field; with 10 cm, 98%.

Adding every tiny piece of a very long wire (adding up tiny pieces like this is what calculus calls an <b>integral</b>) gives exactly <b>$B = \dfrac{\mu_0 I}{2\pi d}$</b>, the rule from step 3. Here that is $1.0 \times 10^{-4}$ T.

**Callout (insight):** That is why "long" matters: the wire only needs to be long compared with your distance from it. A few centimetres away, a 1 m wire is as good as an endless one.

**Changes:** `− wire picture` · `+ graph of the total field` · `+ length slider`

**Metrics:** I = 10 A · r = 2.0 cm · B = 7.1 × 10⁻⁵ T (live: 1 cm → $4.5 \times 10^{-5}$ T; 50 cm → $1.0 \times 10^{-4}$ T)

**Interaction:** `slider`: wire counted each side, stops at 1, 2, 4, 10, 20, 50 cm (starts at 2). The point, the panel and the metrics update.

### Step 6 · A loop of wire · derive

**Title:** The field at the centre of a loop

**Scene:** The graph goes. A circular loop face-on (`circle`, accent, thick), centre (220, 235), radius 120 (5.0 cm, 24 units per cm), with current arrows (`arc`s with arrow heads) going anticlockwise, "I = 10 A". One piece at the top highlighted ($\Delta l$), a dashed line to the centre labelled $r = R$, a right-angle `angle` at the piece. At the centre a ⊙ (`circle` with a dot, tone `error`), "B out of the screen". On the right a `panel` "Centre of a loop" (x 412, y 60, w 366): "every piece: $r = R$, $\theta = 90°$", "$\Delta B = \dfrac{\mu_0}{4\pi} \cdot \dfrac{I\,\Delta l}{R^2}$", "all out of the screen", "add them: $\sum \Delta l = 2\pi R$", "$B = \dfrac{\mu_0}{4\pi} \cdot \dfrac{I \times 2\pi R}{R^2} = \dfrac{\mu_0 I}{2R}$", "10 A, $R = 5.0$ cm: $B = 1.26 \times 10^{-4}$ T" (highlighted).

**Body:**

Bend the wire into a circle of radius $R$. Every piece is the same distance $R$ from the centre, at 90° to the line joining them, and every piece's field points the same way: <b>out of the screen</b>.

So the pieces just add up. Their lengths add up to $2\pi R$, which gives <b>$B = \dfrac{\mu_0 I}{2R}$</b>. Wind $N$ turns on top of each other and the field is $N$ times bigger: $B = \dfrac{\mu_0 N I}{2R}$.

**Callout (concept):** The right-hand grip rule still works: curl your fingers round with the current, and your thumb points along the field through the middle.

**Changes:** `− graph` · `+ a circular loop` · `+ field out of the screen at the centre`

**Metrics:** I = 10 A · r = 5.0 cm (radius) · B = 1.26 × 10⁻⁴ T

### Step 7 · Your turn · technique

**Title:** A flat coil of 50 turns

**Scene:** The loop becomes a flat coil (three close `circle`s, accent), "50 turns", with "I = 2.0 A" and the dashed radius "R = 5.0 cm". The single piece and its angle go. On the right a `panel` "Find B at the centre": "$B = \dfrac{\mu_0 N I}{2R}$", "$B = \ ?$". After the answer the panel shows "$B = \dfrac{(4\pi \times 10^{-7})(50)(2.0)}{2 \times 0.050}$" and "$B = 1.26 \times 10^{-3}$ T" (highlighted), and the ⊙ at the centre is labelled with it.

**Body:**

A flat coil has 50 turns of wire, each of radius 5.0 cm, carrying 2.0 A. What is the field at its centre?

After the reveal:

$B = \dfrac{\mu_0 N I}{2R} = \dfrac{4\pi \times 10^{-7} \times 50 \times 2.0}{2 \times 0.050} = 1.26 \times 10^{-3}$ T, about 25 times Earth's field.

**Changes:** `~ loop becomes a coil of 50 turns` · `~ (after you answer) the working fills in`

**Metrics:** I = 2.0 A · r = 5.0 cm (radius) · B = ? (after the answer: 1.26 × 10⁻³ T)

**Interaction:** `input`: "B = … × 10⁻³ T". Answer 1.26, tolerance 0.05. Hint for 0.025: "That is one turn. Multiply by the 50 turns." Hint for 0.4: "That is the straight-wire rule. At the centre of a loop, use $B = \dfrac{\mu_0 N I}{2R}$." Hint for 2.5: "Divide by $2R = 0.10$ m, not by $R$." Any other answer: "Work out $4\pi \times 10^{-7} \times 50 \times 2.0$, then divide by $2 \times 0.050$ m."

### Step 8 · Two wires in a cable · insight

**Title:** Why a cable hardly moves a compass

**Scene:** The coil goes. End-on: a cable with two wires, drawn farther apart than the real 2 mm: the "+" wire with current out of the screen (⊙) at (170, 230) and the "−" wire with current into it (⊗) at (210, 230), inside a grey sheath (`circle`). P at (430, 230), 2 cm from the middle. At P two blue arrows side by side: up from the ⊙ wire ($9.5 \times 10^{-5}$ T, 57 units) and down from the ⊗ wire ($1.05 \times 10^{-4}$ T, 63 units). On the right a `panel` "At P, 2 cm away" (x 498, y 110, w 280): "out-wire: $9.5 \times 10^{-5}$ T up", "in-wire: $1.05 \times 10^{-4}$ T down", "total: $1.0 \times 10^{-5}$ T" (highlighted).

**Body:**

A real solar cable has two wires side by side: the current goes out along one and comes back along the other. At P, their fields point in <b>opposite directions</b>.

The nearer wire wins, but only just. The total is $1.0 \times 10^{-5}$ T: a tenth of one wire's field, and a fifth of Earth's.

**Callout (warn):** A big current in a cable does not mean a big field around it. Its two wires carry opposite currents, so their fields nearly cancel. To feel a current's field, hold the compass by one wire on its own.

**Changes:** `− coil` · `+ a two-wire cable, end-on` · `+ two opposite field arrows at P`

**Metrics:** I = 10 A · r = 2.0 cm · B = 1.0 × 10⁻⁵ T

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The step-3 picture (wire end-on, field ring, probe with its arrow) on the left at 10 A and 2 cm; a `panel` "Rules" on the right.

**Body:**

- Biot–Savart: each small piece gives $\Delta B = \dfrac{\mu_0}{4\pi} \cdot \dfrac{I\,\Delta l \sin\theta}{r^2}$, at right angles to the piece and to $r$.
- Add up all the pieces to get the field of any wire.
- Long straight wire: <b>$B = \dfrac{\mu_0 I}{2\pi r}$</b>. Twice as far, half the field.
- Centre of a flat coil: <b>$B = \dfrac{\mu_0 N I}{2R}$</b>.
- $\mu_0 = 4\pi \times 10^{-7}$ T m/A.

**Callout (next):** Next: adding up pieces is hard work. Ampère's law finds these fields in one line, and gives the field inside a long coil.

**Changes:** `− cable` · `+ recap card`

**Metrics:** I = 10 A · r = 2.0 cm · B = 1.0 × 10⁻⁴ T

## Recap

- $\Delta B = \dfrac{\mu_0}{4\pi} \cdot \dfrac{I\,\Delta l \sin\theta}{r^2}$ for each piece of wire (Biot–Savart law).
- Long straight wire: $B = \dfrac{\mu_0 I}{2\pi r}$, falling as $1/r$.
- Centre of a loop: $B = \dfrac{\mu_0 I}{2R}$; $N$ turns: $\dfrac{\mu_0 N I}{2R}$.
- Direction: right-hand grip rule.
- Opposite currents side by side nearly cancel each other's field.

## Practice

1. What is the field 5.0 cm from a long straight wire carrying 10 A? — **Answer:** $4.0 \times 10^{-5}$ T — _Why:_ $B = 2 \times 10^{-7} \times 10 \div 0.05 = 4.0 \times 10^{-5}$ T.
2. The field 3 cm from a long wire is $6.0 \times 10^{-5}$ T. What is it 6 cm from the wire? — **Answer:** $3.0 \times 10^{-5}$ T — _Why:_ twice as far, half the field.
3. A single loop of radius 10 cm carries 5.0 A. What is the field at its centre? — **Answer:** $3.1 \times 10^{-5}$ T — _Why:_ $B = \dfrac{4\pi \times 10^{-7} \times 5.0}{2 \times 0.10} = 3.14 \times 10^{-5}$ T.
4. A 1.0 mm piece of wire carries 4.0 A. Find the field it makes at a point 5.0 cm away, at 90° to the piece. — **Answer:** $1.6 \times 10^{-7}$ T — _Why:_ $\Delta B = 10^{-7} \times 4.0 \times 0.001 \times 1 \div 0.05^2 = 1.6 \times 10^{-7}$ T.
5. How much current must a long straight wire carry for its field 1.0 cm away to equal Earth's field, $5.0 \times 10^{-5}$ T? — **Answer:** 2.5 A — _Why:_ $I = \dfrac{2\pi r B}{\mu_0} = \dfrac{5.0 \times 10^{-5} \times 0.01}{2 \times 10^{-7}} = 2.5$ A.

## Visuals needed

- Wire side view: a thick `segment` (accent) with an arrow head for the current; a highlighted piece (`segment`, tone `result`); `angle` for θ.
- Wire end-on (as in `electromagnets`): a copper `counter` with a dot (out of the screen) or a cross (into it); field rings as closed `polygon`s with arrow heads.
- `fieldLines` ⊙ / ⊗ symbols for fields out of / into the screen (`circle` with a dot or two crossed `segment`s), sized by strength.
- `axes`, `plot`, `line`, `point` for adding the pieces up.
- Loop face-on: `circle` with `arc` current arrows; coil as three close `circle`s.
- `panel` for workings and readouts.

## Next up

`amperes-law`: instead of adding up pieces, walk round a loop and add up the field along it; that gives the straight wire's field in one line, and the field inside a solenoid.
