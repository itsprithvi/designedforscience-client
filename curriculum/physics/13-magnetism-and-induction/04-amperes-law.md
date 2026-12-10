---
id: amperes-law
module: 13-magnetism-and-induction
title: Ampère's law and the solenoid
summary: An MRI scanner needs a field of 1.5 T, the same everywhere inside its tube. Walk round a current, add up the field, and find how a long coil makes it.
level: intermediate
minutes: 10
requires: [field-of-a-current]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Ampère's law and the solenoid

## Why this matters

In an MRI scanner you lie inside a long tube, in a magnetic field 30 000 times stronger than Earth's. For a sharp picture the field must be the same all through the tube. Adding up the field of every small piece of the coil, as in the last lesson, would take for ever. Ampère's law gets the answer in one line.

## Goals

1. Use Ampère's law, $\sum B_\parallel \Delta l = \mu_0 I_{\text{enc}}$, for any closed path round a current (ticks at step 4)
2. Derive the field inside a long solenoid, $B = \mu_0 n I$, and explain why it is the same everywhere inside (ticks at step 6)
3. Calculate the field of a solenoid or a toroid (ticks at step 8)

## Misconceptions this lesson fixes

- **Farther from the wire, the total round the path gets smaller** → the field falls, but the path grows just as fast; the total stays $\mu_0 I$ (step 2).
- **A longer path collects more field** → round a square the total is the same as round a circle (step 3).
- **A total of zero means there is no field on the path** → beside a wire the field is there all the way round, but its pluses and minuses cancel (step 4).
- **The field inside a coil is strongest next to the wires** → it is the same everywhere inside (step 6).
- **More turns always means a stronger field** → what counts is turns per metre, $n$ (step 7).

## Metrics (HUD)

| key | label          | meaning                                                      |
| --- | -------------- | ------------------------------------------------------------ |
| I   | Current        | the current in the wire, amperes (A)                         |
| n   | Turns/metre    | turns of wire per metre of coil ("—" for a single wire)      |
| sum | Sum round path | $\sum B_\parallel \Delta l$, added up round the path, in T m |
| B   | Field          | the magnetic field, tesla (T)                                |

Constants: $\mu_0 = 4\pi \times 10^{-7}$ T m/A (as in `field-of-a-current`), so $\mu_0 \times 10$ A $= 1.26 \times 10^{-5}$ T m. Earth's field $5.0 \times 10^{-5}$ T; MRI field 1.5 T (as in `magnetic-materials`), $1.5 \div (5.0 \times 10^{-5}) = 30\,000$. Checked values (python3): long wire, 10 A: $r$ = 1, 2, 3, 5, 10 cm → $B$ = 2.0, 1.0, 0.67, 0.40, 0.20 × 10⁻⁴ T; $2\pi r$ = 6.28, 12.6, 18.8, 31.4, 62.8 cm; $B \times 2\pi r = 1.26 \times 10^{-5}$ T m every time. Square of side 6 cm centred on the wire: perimeter 24 cm; at the middle of a side ($r$ = 3 cm) $B = 6.7 \times 10^{-5}$ T along the path; at a corner ($r$ = 4.24 cm) $B = 4.7 \times 10^{-5}$ T at 45° to the path, so $B_\parallel = 3.3 \times 10^{-5}$ T; adding 200 000 small steps round the square by computer gives $1.2566 \times 10^{-5}$ T m $= \mu_0 I$. Lab coil: $n = 1000$ per m, $I = 2.0$ A: $B = 4\pi \times 10^{-7} \times 1000 \times 2.0 = 2.51 \times 10^{-3}$ T. MRI: 3000 turns on 1.5 m, $n = 2000$ per m; $I = 1.5 \div (4\pi \times 10^{-7} \times 2000) = 597$ A (about 600 A). Wrong answers: $n = 3000$ → 398 A; $2 \times 10^{-7}$ instead of $\mu_0$ → 3750 A; $n = 3000 \times 1.5 = 4500$ → 265 A. Toroid: 500 turns, 2.0 A, $r$ = 10 cm: $B = 2 \times 10^{-7} \times 1000 \div 0.10 = 2.0 \times 10^{-3}$ T. Scene scales: step 2, 18 units per cm and field arrows 0.5 units per μT; step 3, 30 units per cm and 0.6 units per μT; steps 5–6, 20 units per cm (coil radius 4 cm).

## Storyboard

### Step 1 · An MRI scanner · problem

**Title:** How does a coil make an even field?

**Scene:** An MRI scanner cut open along its length: two grey walls (`rect`s, tone `muted`, x 40–470, y 100–175 and y 285–360) with the tube between them. In each wall a row of 14 copper `counter`s (the coil's wires, cut through) at y 137 and y 322. A patient lies on a bed in the tube (head `counter`, body `rect`, tone `given`; bed `segment`). A long blue arrow along the tube (y 205), "B = 1.5 T, the same all through the tube". Top: "MRI scanner, cut open along its length"; bottom: "coil wires, cut through". On the right a `panel` "The MRI magnet" (x 500, y 120, w 270): "field inside: 1.5 T", "30 000 × Earth's field", "3000 turns, 1.5 m long", "current: ?" (highlighted).

**Body:**

In a hospital MRI scanner you lie inside a long tube. A coil of wire wound round the tube makes a field of 1.5 T, about 30 000 times Earth's.

For a sharp picture the field must be <b>the same everywhere in the tube</b>, near the walls and in the middle. How can a coil do that, and what current does it need?

**Callout (concept):** MRI stands for magnetic resonance imaging. It makes pictures of the inside of your body without X-rays.

**Changes:** `+ an MRI scanner, cut open` · `+ the coil's wires in its walls` · `+ question: current = ?`

**Metrics:** I = ? · n = ? · sum = ? · B = 1.5 T

### Step 2 · Walk round a wire · explore

**Title:** Add up the field round a circle

**Scene:** The scanner goes. A long wire end-on at (220, 230): a copper `counter` with a dot (current out of the screen), "I = 10 A, out of the screen" at the top left. A dashed circular path (`polygon`, tone `result`, with arrow heads, anticlockwise) of radius $r$ round it, 18 units per cm. A probe point on the right of the path with a blue field arrow up (along the path), 0.5 units per μT, labelled $B$. On the right a `panel` "Walk round a circle" (x 450, y 80, w 320): "$r =$ …", "$B =$ …", "path: $2\pi r =$ …", "$B \times 2\pi r =$ …" (highlighted), "$= \mu_0 I$, for every circle". A slider for $r$, 1–10 cm.

**Body:**

Look along a long wire again, with the current coming out of the screen. Walk once round a circle centred on the wire. At each small step $\Delta l$, multiply the field along your path by the step, and add them all up.

On a circle, $B$ is the same all the way round and points along the path, so the total is $B \times 2\pi r$. Drag the circle bigger: $B$ falls, but the path grows just as fast. <b>The total stays $1.26 \times 10^{-5}$ T m, which is $\mu_0 I$.</b>

**Callout (insight):** Read it the other way round: $B \times 2\pi r = \mu_0 I$ gives $B = \dfrac{\mu_0 I}{2\pi r}$, the long-wire rule from the last lesson, in one line, with no pieces to add up.

**Changes:** `− the scanner` · `+ a wire, end-on, and a circular path` · `+ radius slider`

**Metrics:** I = 10 A · n = — · sum = 1.26 × 10⁻⁵ T m · B = 1.0 × 10⁻⁴ T (live: 1 cm → $2.0 \times 10^{-4}$ T; 10 cm → $2.0 \times 10^{-5}$ T; the sum never changes)

**Interaction:** `slider`: path radius 1–10 cm (step 1, starts at 2). The path, the probe, its arrow, the panel and the metrics update.

### Step 3 · A square path · predict

**Title:** What about a square?

**Scene:** The wire at (220, 230), now 30 units per cm. A faint dashed circle of radius 3 cm (`polygon`, tone `muted`). A dashed square path 6 cm on a side round the wire (`polygon`, tone `result`, corners (130, 140) to (310, 320), one arrow head per side, anticlockwise). On the right a `panel` "Walk round a square" (x 440, y 90, w 336): "circle, $r = 3$ cm: $\sum B_\parallel \Delta l = \mu_0 I$", "square, 6 cm sides: ?". After the reveal: a blue arrow at the middle of the right side, along the path (40 units, $6.7 \times 10^{-5}$ T), "along the path"; a shorter blue arrow at the top-right corner, slanting at 45° to the path (28 units, $4.7 \times 10^{-5}$ T), "weaker, slanting"; the panel reads "square path: 24 cm, longer", "corners: $B$ weaker, and slanting", "only $B_\parallel$ counts", "total: $\mu_0 I$ again" (highlighted).

**Body:**

Now walk round a square instead, 6 cm on each side, with the wire in the middle. At each step, take only the part of $B$ that points along your path, $B_\parallel$, and add up $B_\parallel \Delta l$.

<b>How does the total compare with the circle's?</b>

After the reveal:

It is <b>the same</b>: $\mu_0 I$. The square's path is longer, 24 cm against 18.8 cm. But at the corners the field is weaker ($4.7 \times 10^{-5}$ T against $6.7 \times 10^{-5}$ T) and slants across the path, so only part of it counts.

The gains and losses cancel exactly. It works for any closed path round the wire, whatever its shape.

**Changes:** `~ the circle becomes a square path` · `+ (after you answer) field arrows on the square`

**Metrics:** I = 10 A · n = — · sum = ? (after the reveal: 1.26 × 10⁻⁵ T m) · B = varies on the path

**Interaction:** `predict`: "Round the square, $\sum B_\parallel \Delta l$ is…" Choices: (a) "the same as round the circle: $\mu_0 I$" ✔ (b) "bigger: the square's path is longer" (c) "smaller: the corners are farther from the wire". Hint for (b): "The path is longer, but at the corners the field is weaker and slants across the path. Only the part along the path counts." Hint for (c): "The corners do have a weaker field, but the square's path is longer too. The two effects cancel."

### Step 4 · What counts · insight

**Title:** Only the current through the path counts

**Scene:** The square goes; a dashed circular path (`polygon`, tone `result`, radius 100 or 90) with the wire end-on. A toggle switches the path: "round the wire" (wire at (220, 230), path centred on it); "beside the wire" (wire at (90, 230), path centred at (260, 230), radius 90, with a blue arrow up on its near side, "against you", and a short one up on its far side, "with you, weaker" beside it); "round a cable" (out-wire ⊙ at (200, 230), in-wire ⊗ at (240, 230), path round both). On the right a `panel` (x 480, y 100, w 290): "through the path: 10 A", "$\sum B_\parallel \Delta l = \mu_0 \times 10$ A", "$= 1.26 \times 10^{-5}$ T m" / "through the path: 0 A", "$B$ on the path: not zero", "$\sum B_\parallel \Delta l = 0$" / "through it: 10 A − 10 A = 0", "$\sum B_\parallel \Delta l = 0$" (the last line highlighted).

**Body:**

This is <b>Ampère's law</b>, found by André-Marie Ampère: walk round any closed path and add up $B_\parallel \Delta l$. You get $\mu_0$ times the current passing through the path: <b>$\sum B_\parallel \Delta l = \mu_0 I_{\text{enc}}$</b>. $I_{\text{enc}}$, the enclosed current, is the current through the path.

Switch the path. Beside the wire, the field runs against you on the near side and with you, but weaker, on the far side: the total is zero. Round both wires of a cable, 10 A out and 10 A back, the current through is zero, and so is the total.

**Callout (warn):** A total of zero does not mean there is no field on the path. Beside the wire, the field is there all the way round; its pluses and minuses cancel.

**Changes:** `− the square` · `+ toggle: round the wire, beside it, round a cable`

**Metrics:** I = 10 A · n = — · sum = 1.26 × 10⁻⁵ T m (beside the wire: 0; round a cable: 0) · B = varies on the path

**Interaction:** `toggle`: "round the wire" (default) / "beside the wire" / "round a cable". The wires, the path, the arrows, the panel and the metrics update.

### Step 5 · Inside a long coil · derive

**Title:** The field inside a solenoid

**Scene:** A long coil (solenoid) cut along its length, 20 units per cm: a top row of 14 wires ⊙ (current out of the screen) at y 150 and a bottom row of 14 wires ⊗ (current into it) at y 310, x 65–455. Four straight blue field lines inside (y 185, 215, 245, 275, x 60–470) with arrow heads to the right; nothing outside. Top: "top row: current out of the screen"; bottom: "bottom row: current into the screen". A dashed rectangular path (`polygon`, tone `result`, arrow heads anticlockwise) from x 170 to 350, halfway between wires: its top side outside the coil at y 110, its bottom side inside on the axis at y 230; "$l$" above its top side. On the right a `panel` "Ampère round the rectangle" (x 500, y 70, w 280): "bottom side, inside: $B \times l$", "short sides: across $B$, 0", "top side, outside: $B \approx 0$", "current through: $n l \times I$", "$B l = \mu_0 n l I$", "$B = \mu_0 n I$" (highlighted).

**Body:**

Now a long coil, a <b>solenoid</b>, cut along its length. The top row of wires carries current out of the screen, the bottom row into it. Inside, their fields add up; outside, they nearly cancel. Treat the coil as long, much longer than it is wide, with no field outside.

Walk round the rectangle. Only its inside side counts: $B \times l$. Through it pass $n l$ turns, where <b>$n$ is the number of turns per metre</b>, each carrying $I$. So $B l = \mu_0 n l I$, and $l$ cancels: <b>$B = \mu_0 n I$</b>.

**Callout (concept):** Near the very ends of a coil the field falls to about half. $B = \mu_0 n I$ is for the long middle part.

**Changes:** `− the single wire` · `+ a long coil, cut along its length` · `+ a rectangular path`

**Metrics:** I = 2.0 A · n = 1000 per m · sum = $\mu_0 n l I$ · B = 2.5 × 10⁻³ T

### Step 6 · Same everywhere inside · explore

**Title:** Why the field inside is even

**Scene:** The same coil and rectangle. A slider moves the rectangle's bottom side to height $h$ above or below the axis, from 3 cm above to 6 cm below (it skips the row of wires at 4 cm below). The `panel` "1000 turns per metre, 2.0 A" (x 500, y 90, w 280): inside the coil: "bottom side: $h =$ … cm", "current through: still $n l I$", "$B =$ $2.5 \times 10^{-3}$ T" (highlighted); below the coil: "bottom side: below the coil", "both rows: out + in $= 0$", "$B$ below the coil $= 0$" (highlighted).

**Body:**

Drag the bottom of the rectangle up and down inside the coil. The same row of turns passes through it wherever it is, so <b>$B$ is the same everywhere inside</b>, near the wires or on the axis. For 1000 turns per metre and 2.0 A, $B = 4\pi \times 10^{-7} \times 1000 \times 2.0 = 2.5 \times 10^{-3}$ T.

Drag it below the coil: now both rows pass through, one out and one in, for a total of zero. So the field below the coil is zero too.

**Callout (insight):** Nothing in $B = \mu_0 n I$ depends on where you are inside, or on how wide the coil is. That even field is why an MRI magnet is a long coil.

**Changes:** `+ slider for the bottom of the path`

**Metrics:** I = 2.0 A · n = 1000 per m · sum = $\mu_0 n l I$ · B = 2.5 × 10⁻³ T (live: below the coil → sum = 0, B = 0)

**Interaction:** `slider`: bottom side height, stops at 3, 2, 1, 0, −1, −2, −3, −5, −6 cm (starts at 0). The rectangle, the panel and the metrics update.

### Step 7 · The MRI current · technique

**Title:** What current does the MRI need?

**Scene:** The step-1 scanner comes back. The `panel` "Find the current" (x 500, y 110, w 270): "$B = \mu_0 n I$, so $I = \dfrac{B}{\mu_0 n}$", "3000 turns, 1.5 m long, 1.5 T", "$I = \ ?$" (highlighted). After the answer: "$n = 3000 \div 1.5 = 2000$ per m", "$I = \dfrac{1.5}{4\pi \times 10^{-7} \times 2000}$", "$I \approx 600$ A" (highlighted).

**Body:**

Back to the MRI. Suppose its coil has 3000 turns on a length of 1.5 m, and the field inside must be 1.5 T. What current does the coil need?

After the reveal:

$n = 3000 \div 1.5 = 2000$ turns per metre, so $I = \dfrac{B}{\mu_0 n} = \dfrac{1.5}{4\pi \times 10^{-7} \times 2000} \approx 600$ A.

Ordinary copper wire would overheat. So the coil is made of <b>superconducting</b> wire, cooled by liquid helium to about −269 °C, which carries the current with no resistance at all.

**Callout (warn):** $n$ is turns per metre, not the total number of turns. Spread the same 3000 turns over 3 m and $n$ halves, so the field halves too.

**Changes:** `− the coil cut-away` · `+ the MRI scanner again` · `~ (after you answer) the working fills in`

**Metrics:** I = ? (after the answer: about 600 A) · n = ? (after the answer: 2000 per m) · sum = — · B = 1.5 T

**Interaction:** `input`: "I = … A". Answer 597, tolerance 10. Hint for 398: "Use turns per metre: $n = 3000 \div 1.5 = 2000$, not 3000." Hint for 3750: "That uses $2 \times 10^{-7}$, the long-wire number. For a coil, use $\mu_0 = 4\pi \times 10^{-7}$ T m/A." Hint for 265: "$n$ is turns divided by length: $3000 \div 1.5$, not $3000 \times 1.5$." Any other answer: "Work out $n = 3000 \div 1.5$, then $I = 1.5 \div (4\pi \times 10^{-7} \times n)$."

### Step 8 · A coil in a ring · insight

**Title:** Bend the coil into a ring: the toroid

**Scene:** The scanner goes. Seen from above, a ring-shaped core (two `circle`s, tone `muted`, centre (230, 235), radii 70 and 150) wound with 16 turns of wire (copper `segment`s across the ring). A dashed circular path (`polygon`, tone `result`, arrow heads) of radius 110 inside the ring, with a dashed radius labelled $r$. "$B = 0$" in the hole and "$B = 0$ outside" at the top left; "$N$ turns, current $I$" at the bottom. On the right a `panel` "Toroid" (x 412, y 70, w 366): "path inside: $N I$ through it", "$B \times 2\pi r = \mu_0 N I$", "$B = \dfrac{\mu_0 N I}{2\pi r}$", "in the hole and outside: $B = 0$", "500 turns, 2.0 A, $r = 10$ cm:", "$B = 2.0 \times 10^{-3}$ T" (highlighted).

**Body:**

Bend a long coil round into a ring, and you have a <b>toroid</b>. Walk round a circle of radius $r$ inside the ring: every turn passes through it once, so the current through is $N I$.

So $B \times 2\pi r = \mu_0 N I$, which gives <b>$B = \dfrac{\mu_0 N I}{2\pi r}$</b>. A path in the hole has no current through it. A path round the outside has each turn passing through it twice, once each way. Both give zero field.

**Callout (insight):** A toroid keeps all its field inside the ring, with no N or S end. Tokamaks, machines built to test nuclear fusion, hold their very hot gas in a toroid's field.

**Changes:** `− the scanner` · `+ a toroid seen from above` · `+ a circular path inside the ring`

**Metrics:** I = 2.0 A · n = — (500 turns in all) · sum = $\mu_0 N I$ · B = 2.0 × 10⁻³ T

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The step-5 coil and rectangle on the left; a `panel` "Rules" on the right.

**Body:**

- Ampère's law: walk round any closed path and <b>$\sum B_\parallel \Delta l = \mu_0 I_{\text{enc}}$</b>.
- Only current through the path counts. A total of zero does not mean zero field.
- Long straight wire: $B = \dfrac{\mu_0 I}{2\pi r}$, in one line.
- Long coil (solenoid): <b>$B = \mu_0 n I$</b>, the same everywhere inside and about zero outside; $n$ is turns per metre.
- Toroid: $B = \dfrac{\mu_0 N I}{2\pi r}$ inside the ring, zero elsewhere.

**Callout (next):** Next: two wires side by side each sit in the other's field. Find out why they attract.

**Changes:** `− toroid` · `+ the coil and the recap card`

**Metrics:** I = 2.0 A · n = 1000 per m · sum = $\mu_0 n l I$ · B = 2.5 × 10⁻³ T

## Recap

- $\sum B_\parallel \Delta l = \mu_0 I_{\text{enc}}$ round any closed path (Ampère's law).
- Long wire: $B = \dfrac{\mu_0 I}{2\pi r}$.
- Solenoid: $B = \mu_0 n I$, even inside, about zero outside.
- Toroid: $B = \dfrac{\mu_0 N I}{2\pi r}$ inside the ring.
- $n$ is turns per metre; $N$ is the total number of turns.

## Practice

1. A long solenoid has 500 turns per metre and carries 4.0 A. What is the field inside? — **Answer:** $2.5 \times 10^{-3}$ T — _Why:_ $B = 4\pi \times 10^{-7} \times 500 \times 4.0 = 2.51 \times 10^{-3}$ T.
2. A closed path has 3.0 A passing up through it and 5.0 A passing down. What is $\sum B_\parallel \Delta l$ round it? — **Answer:** $2.5 \times 10^{-6}$ T m (in the sense set by the 5.0 A) — _Why:_ the net current through is 2.0 A, and $4\pi \times 10^{-7} \times 2.0 = 2.51 \times 10^{-6}$ T m.
3. A coil 20 cm long has 400 turns and carries 1.5 A. What is the field inside? — **Answer:** $3.8 \times 10^{-3}$ T — _Why:_ $n = 400 \div 0.20 = 2000$ per m, so $B = 4\pi \times 10^{-7} \times 2000 \times 1.5 = 3.77 \times 10^{-3}$ T.
4. A toroid has 1000 turns and carries 0.50 A. What is the field inside it, 8.0 cm from its centre? — **Answer:** $1.25 \times 10^{-3}$ T — _Why:_ $B = \dfrac{\mu_0 N I}{2\pi r} = 2 \times 10^{-7} \times 1000 \times 0.50 \div 0.080 = 1.25 \times 10^{-3}$ T.
5. A lab needs a field of 0.010 T inside a coil 30 cm long, using a current of 5.0 A. How many turns must it wind? — **Answer:** about 480 turns — _Why:_ $n = \dfrac{B}{\mu_0 I} = \dfrac{0.010}{4\pi \times 10^{-7} \times 5.0} = 1592$ per m, and $N = n l = 1592 \times 0.30 = 477$, so about 480 turns.

## Visuals needed

- Wire end-on (as in `field-of-a-current`): a copper `counter` with a dot (out of the screen) or a cross (into it).
- Ampère paths: closed dashed `polygon`s (tone `result`) with `arrows` for the walking direction: circles, a square, a rectangle.
- Solenoid cut along its length: two rows of end-on wires (⊙ on top, ⊗ below) with straight `segment` field lines inside.
- MRI scanner: wall `rect`s, wire `counter`s, a patient from a `counter` and a `rect`.
- Toroid from above: two `circle`s with radial copper `segment`s for the turns.
- `panel` for workings and readouts.

## Next up

`force-between-currents`: each of two wires side by side sits in the other's field, so each feels a force; find why parallel currents attract.
