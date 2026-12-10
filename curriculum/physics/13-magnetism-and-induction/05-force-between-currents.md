---
id: force-between-currents
module: 13-magnetism-and-induction
title: Why two wires attract
summary: Two wires carrying current pull on each other, though neither is charged. Find out why, which way, how hard, and how this once defined the ampere.
level: intermediate
minutes: 9
requires: [field-of-a-current]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Why two wires attract

## Why this matters

In a power substation, thick copper bars called busbars carry huge currents side by side. They are bolted down very firmly, because during a short circuit they can bend and tear loose. Nothing touches them, and they carry no charge. In this lesson you find the push between two currents, which way it points and how big it gets.

## Goals

1. Explain the force between two currents: one wire's field pushes on the other wire's current (ticks at step 3)
2. Say that currents in the same direction attract and currents in opposite directions repel (ticks at step 4)
3. Calculate the force per metre with $F/L = \mu_0 I_1 I_2 / (2\pi d)$ (ticks at step 6)

## Misconceptions this lesson fixes

- **The wires are not charged, so they cannot push on each other** → each current makes a magnetic field, and the other current feels it (steps 2 and 3).
- **Like currents repel, the way like charges do** → currents in the same direction attract; it is the opposite of charges (step 4).
- **The wire with the bigger current pulls harder** → both wires always feel the same size of force, by Newton's third law (step 5).
- **The force is the same at any distance** → double the gap and the force halves (step 5).

## Metrics (HUD)

| key | label     | meaning                                   |
| --- | --------- | ----------------------------------------- |
| I1  | Current 1 | current in wire 1, amps                   |
| I2  | Current 2 | current in wire 2, amps                   |
| d   | Gap       | distance between the wires                |
| F   | Force/m   | force on each metre of either wire, N / m |

Constants: $\mu_0 = 4\pi \times 10^{-7}$ T m/A, so $\mu_0 / 2\pi = 2 \times 10^{-7}$ T m/A. The field of a long straight wire is $B = \mu_0 I / (2\pi r)$ (from `field-of-a-current`). Checked values (python3): wire 1's field at 0.10 m from 10 A: $2 \times 10^{-7} \times 10 / 0.10 = 2.0 \times 10^{-5}$ T; force on 1 m of wire 2 with 10 A: $2.0 \times 10^{-5} \times 10 \times 1 = 2.0 \times 10^{-4}$ N. Step 5 ($I_1 = 10$ A; $F/L$ in units of $10^{-4}$ N/m): $I_2$ = 5, 10, 15, 20 A at $d$ = 10 cm → 1.0, 2.0, 3.0, 4.0; at 20 cm → 0.5, 1.0, 1.5, 2.0; at 30 cm → 0.33, 0.67, 1.0, 1.33; at 15 cm → 0.67, 1.33, 2.0, 2.67; at 25 cm → 0.4, 0.8, 1.2, 1.6. Step 6: $2 \times 10^{-7} \times 20\,000^2 / 0.20 = 400$ N/m (about the weight of 41 kg); wrong paths: one current only $2 \times 10^{-7} \times 20\,000 / 0.20 = 0.02$; no $2\pi$: $4\pi \times 10^{-7} \times 20\,000^2 / 0.20 = 2513$; gap as 0.02 m: 4000. Step 7: 1 A, 1 A, 1 m → $2 \times 10^{-7}$ N per metre. Directions: wire 1 at the left with current out of the screen ($+z$); its field at wire 2 (to the right) points up ($+y$); wire 2 with current out: $\hat z \times \hat y = -\hat x$, pushed left, towards wire 1.

## Storyboard

### Step 1 · Two busbars · problem

**Title:** Do two currents push or pull?

**Scene:** Side view. Two long copper bars (`polygon` rects, tone `accent`): wire 1 at y 140–156 and wire 2 at y 290–306, both x 140–680, labelled "wire 1" and "wire 2" at their right ends. Teal current arrows (`segment` with arrow) pointing right: above wire 1 (y 120) and below wire 2 (y 330), each with "10 A" beside it. A double arrow at x 105 between the bars with "10 cm" to its left. Between the bars, "F = ?" (tone `unknown`).

**Body:**

Two long, straight wires lie side by side, 10 cm apart. Each carries a current of 10 A, and both currents flow the same way.

Neither wire is charged: each has as many electrons as protons. But every current makes a magnetic field around it. <b>Does one wire push or pull on the other?</b>

**Callout (concept):** Our model: the wires are long and straight, and far longer than the gap between them. We look at the force on each metre of wire.

**Changes:** `+ two parallel wires` · `+ currents in the same direction`

**Metrics:** I1 = 10 A · I2 = 10 A · d = 10 cm · F = ?

### Step 2 · Your guess · predict

**Title:** Push apart, pull together, or nothing?

**Scene:** As step 1. After the reveal, "F = ?" goes and two red force arrows (`segment`, tone `error`) appear at the middle of the bars: one on wire 1 pointing down towards wire 2, one on wire 2 pointing up towards wire 1, each labelled $F$.

**Body:**

Both currents flow to the right. What happens to the two wires?

After the reveal:

They <b>pull together</b>. Each wire is pulled towards the other, though neither one is charged.

The pull is small here, but real. With the huge currents of a short circuit, it is strong enough to bend thick copper bars.

**Changes:** `~ (after you answer) force arrows pointing towards each other`

**Metrics:** I1 = 10 A · I2 = 10 A · d = 10 cm · F = ?

**Interaction:** `predict`: "Two parallel currents flowing the same way…" Choices: (a) "push the wires apart, like two equal charges" (b) "pull the wires together" ✔ (c) "do nothing: the wires carry no charge". Hint for (a): "Currents are not charges sitting still. Think about the field one current makes where the other wire is." Hint for (c): "The wires are not charged, but each current makes a magnetic field, and a field pushes on a current."

### Step 3 · Field meets current · derive

**Title:** Wire 1's field pushes on wire 2

**Scene:** End-on view: the wires now point straight out of the screen. Wire 1 (copper `counter` with a dot, current out of the screen) at (220, 240); wire 2 (copper `counter` with a dot) at (380, 240), 160 units away. Three dashed blue circles around wire 1 (radius 55, 110 and 160), each drawn as two `arc`s with arrows going anticlockwise, leaving a gap where the outer circle passes through wire 2. At wire 2: a blue arrow up labelled $B_1$, and a red arrow pointing left (towards wire 1) labelled $F$. On the right a `panel` "Force on 1 m of wire 2": "$B_1 = \dfrac{\mu_0 I_1}{2\pi d} = \dfrac{(2 \times 10^{-7})(10)}{0.10}$", "$B_1 = 2.0 \times 10^{-5}$ T", "$F = B_1 I_2 L = (2.0 \times 10^{-5})(10)(1)$", "$F = 2.0 \times 10^{-4}$ N" (highlighted), "$\dfrac{F}{L} = \dfrac{\mu_0 I_1 I_2}{2\pi d}$".

**Body:**

Turn the wires to point out of the screen. Wire 1's current makes circles of field around it. At wire 2, 10 cm away, that field points <b>up</b>, and its size is $B_1 = \mu_0 I_1 / (2\pi d) = 2.0 \times 10^{-5}$ T.

Wire 2 carries a current across this field, so it feels the motor-effect push $F = BIL$. By the left-hand rule the push points <b>towards wire 1</b>, and on each metre it is $2.0 \times 10^{-5} \times 10 \times 1 = 2.0 \times 10^{-4}$ N.

Put the two steps together: <b>$F/L = \mu_0 I_1 I_2 / (2\pi d)$</b>, the force on each metre of wire.

**Callout (tip):** $\mu_0 = 4\pi \times 10^{-7}$ T m/A, so $\mu_0 / 2\pi$ is $2 \times 10^{-7}$ T m/A. Then $F/L = 2 \times 10^{-7} \times I_1 I_2 / d$ is quick to use.

**Changes:** `~ wires turned to point out of the screen` · `+ wire 1's field circles` · `+ the force worked out`

**Metrics:** I1 = 10 A · I2 = 10 A · d = 10 cm · F = 2.0 × 10⁻⁴ N/m

### Step 4 · Same or opposite · explore

**Title:** Flip one current

**Scene:** The panel goes. Wire 1 (dot) at (220, 240) with its dashed field circles and the $B_1$ arrow at wire 2 (380, 240). A toggle sets wire 2's current:

- **Same way:** wire 2 shows a dot; red $F$ arrows on both wires point towards each other. On the right: "same direction", "attract" (tone `result`), "$2.0 \times 10^{-4}$ N/m on each".
- **Opposite way:** wire 2 shows a cross (into the screen); the arrows point away from each other. On the right: "opposite directions", "repel" (tone `error`), "$2.0 \times 10^{-4}$ N/m on each".
- **Wire 2 off:** wire 2 shows no symbol and no arrows appear. On the right: "no current in wire 2", "no force" (tone `muted`), "the field is still there".

**Body:**

Flip the current in wire 2. Same direction: the wires <b>attract</b>. Opposite directions: they <b>repel</b>, with the same size of force.

Switch wire 2 off. Wire 1's field is still there, but with no current in wire 2 there is nothing for it to push on. And wire 2 now makes no field, so wire 1 feels nothing either.

**Callout (warn):** This is the opposite of charges. Like charges repel, but like (same-direction) currents attract. Don't carry the charge rule over to currents.

**Changes:** `− panel` · `+ switch: same way, opposite way, wire 2 off` · `+ force arrows on both wires`

**Metrics:** I1 = 10 A · I2 = 10 A · d = 10 cm · F = 2.0 × 10⁻⁴ N/m (opposite way: I2 = 10 A, reversed · same F, apart; wire 2 off: I2 = 0 A · F = 0 N/m)

**Interaction:** `toggle`: "Same way", "Opposite way", "Wire 2 off" (starts on "Same way"). Wire 2's symbol, the force arrows, the notes and the metrics update.

### Step 5 · Gap and current · explore

**Title:** Who pulls harder?

**Scene:** The field circles go. Wire 1 (dot, "10 A") at x 100, wire 2 (dot, "$I_2$") to its right at $100 + 12d$ (d in cm), both at y 240, with a double arrow between them labelled with the gap. Red arrows on both wires point towards each other, each 34 units long at $4.0 \times 10^{-4}$ N/m (proportional). On the right a `panel` "Force on each metre": "$I_1 = 10$ A, $I_2 = $ …", "$d = $ …", "On wire 1: …", "On wire 2: …" (highlighted). Under it, two red bars (`polygon` rects) labelled "on wire 1" and "on wire 2", 240 units at $4.0 \times 10^{-4}$ N/m, always the same length. Two sliders: current in wire 2, 0 to 20 A (steps of 5); gap, 10 to 30 cm (steps of 5).

**Body:**

Wire 1 keeps 10 A. Change the current in wire 2 and the gap.

Give wire 2 twice the current of wire 1. The forces on the two wires stay <b>equal</b>: the bars always match. Double the gap and the force <b>halves</b>.

**Callout (insight):** Newton's third law: the push of wire 1 on wire 2 is equal and opposite to the push of wire 2 on wire 1. $I_1 I_2$ is the same number whichever wire you start from.

**Changes:** `− field circles` · `+ current and gap sliders` · `+ force bars for both wires`

**Metrics:** I1 = 10 A · I2 = 10 A · d = 10 cm · F = 2.0 × 10⁻⁴ N/m (live: 20 A at 10 cm → 4.0 × 10⁻⁴ N/m; 10 A at 20 cm → 1.0 × 10⁻⁴ N/m; 20 A at 30 cm → 1.3 × 10⁻⁴ N/m; 0 A → 0 N/m)

**Interaction:** `slider`: current in wire 2, 0–20 A (step 5, starts at 10) and gap 10–30 cm (step 5, starts at 10). Wire 2's position, the arrows, the panel, the bars and the metrics update live.

### Step 6 · Your turn · technique

**Title:** Busbars in a short circuit

**Scene:** Side view again: two busbars (as step 1) 20 cm apart, with "20 000 A" current arrows pointing in opposite directions (wire 1 to the right, wire 2 to the left) and "20 cm" by the double arrow. On the right a `panel` "Find F / L": "$\dfrac{F}{L} = \dfrac{\mu_0 I_1 I_2}{2\pi d}$", "$\dfrac{F}{L} = ?$". After the answer: "$= \dfrac{(2 \times 10^{-7})(20\,000)(20\,000)}{0.20}$", "$= 400$ N/m, apart" (highlighted), and red arrows push the bars apart.

**Body:**

In a short circuit, 20 000 A flows out along one busbar and back along the other, 20 cm away. What is the force on each metre of busbar?

After the reveal:

$F/L = 2 \times 10^{-7} \times 20\,000 \times 20\,000 \div 0.20 = 400$ N on every metre, about the weight of a 41 kg sack, pushing the bars <b>apart</b> because the currents are opposite.

**Changes:** `− sliders` · `+ busbars with opposite currents` · `~ (after you answer) the working fills in`

**Metrics:** I1 = 20 000 A · I2 = 20 000 A · d = 20 cm · F = ? (after the answer: 400 N/m)

**Interaction:** `input`: "F / L = … N/m". Answer 400, tolerance 2. Hint for 0.02: "Both currents count: multiply by 20 000 twice." Hint for 2513 or 2500: "You left out the $2\pi$. Use $\mu_0 / 2\pi = 2 \times 10^{-7}$." Hint for 4000: "Check the gap: 20 cm is 0.20 m." Any other answer: "Work out $2 \times 10^{-7} \times 20\,000 \times 20\,000 \div 0.20$."

### Step 7 · One amp, one metre · insight

**Title:** How this once defined the ampere

**Scene:** End-on view: two wires 1 m apart (dots, at x 150 and 450, y 240), each labelled "1 A", with a double arrow between them labelled "1 m" and tiny red arrows pointing towards each other. On the right: "force on each metre:", "$2 \times 10^{-7}$ N" (tone `result`), "old definition of 1 A".

**Body:**

Two wires 1 m apart, each carrying 1 A: $F/L = 2 \times 10^{-7} \times 1 \times 1 \div 1 = 2 \times 10^{-7}$ N on every metre.

For decades this was <b>the definition of the ampere</b>: the current that gives exactly this force. That is why $\mu_0$ came out as exactly $4\pi \times 10^{-7}$ T m/A. Since 2019 the ampere has been defined by the charge of an electron, and $\mu_0$ is still very nearly that value.

**Callout (insight):** The turns of a coil all carry current the same way, so they pull on each other. A coil with a big current squeezes itself, which is why large electromagnets are clamped so tightly.

**Changes:** `− busbar problem` · `+ two wires 1 m apart, 1 A each`

**Metrics:** I1 = 1 A · I2 = 1 A · d = 1 m · F = 2 × 10⁻⁷ N/m

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The step-4 picture (same way) on the left; a `panel` of rules on the right.

**Body:**

- Each current makes a magnetic field, and the other current feels a push in it. Neither wire needs to be charged.
- Currents in the <b>same direction attract</b>; currents in <b>opposite directions repel</b>.
- Size: <b>$F/L = \mu_0 I_1 I_2 / (2\pi d)$</b>, with $\mu_0 / 2\pi = 2 \times 10^{-7}$ T m/A.
- Both wires feel the same size of force (Newton's third law), whatever their currents.
- Double the gap and the force halves.

**Callout (next):** Next: why does a magnet grab iron, gently push water away, and barely notice aluminium? The answer is tiny currents inside atoms.

**Changes:** `− 1 m picture` · `+ recap card`

**Metrics:** I1 = 10 A · I2 = 10 A · d = 10 cm · F = 2.0 × 10⁻⁴ N/m

## Recap

- One current's field pushes on the other current.
- Same direction → attract; opposite → repel.
- $F/L = \mu_0 I_1 I_2 / (2\pi d) = 2 \times 10^{-7} I_1 I_2 / d$.
- Equal and opposite forces on the two wires.
- Force ∝ $1/d$: double the gap, half the force.

## Practice

1. Two long wires 5.0 cm apart carry 4.0 A and 6.0 A in the same direction. Find the force on each metre. — **Answer:** $9.6 \times 10^{-5}$ N/m, attracting — _Why:_ $2 \times 10^{-7} \times 4.0 \times 6.0 \div 0.050 = 9.6 \times 10^{-5}$ N/m.
2. Two parallel wires carry currents in opposite directions. Do they move together or apart? — **Answer:** apart — _Why:_ opposite currents repel.
3. You double both currents and also double the gap. What happens to the force per metre? — **Answer:** it doubles — _Why:_ $I_1 I_2$ becomes 4 times bigger, $d$ twice as big: $4 \div 2 = 2$.
4. Wire 1 carries 2.0 A and wire 2 carries 8.0 A. The force on each metre of wire 1 is $3.2 \times 10^{-5}$ N. What is the force on each metre of wire 2? — **Answer:** $3.2 \times 10^{-5}$ N — _Why:_ Newton's third law; the forces are equal and opposite (the wires are 0.10 m apart).
5. Two 1.5 m jump-start cables lie side by side, 2.0 cm apart, and carry 200 A to and from a car battery. Find the force between them, and say whether they attract or repel. — **Answer:** 0.60 N, repel — _Why:_ $F/L = 2 \times 10^{-7} \times 200 \times 200 \div 0.020 = 0.40$ N/m; $0.40 \times 1.5 = 0.60$ N; the currents are opposite.

## Visuals needed

- Side-view wires: `polygon` rects (tone `accent`) with teal current arrows (`segment`) and a double-arrow gap marker.
- End-on wires: copper `counter` with a dot (current out of the screen) or a cross of two `segment`s (into the screen), as in `generators`.
- Field circles around a wire (new `fieldLines` mode for kit `physics-2d`): dashed `arc`s with arrows, anticlockwise for current out of the screen.
- Force arrows (`segment`, tone `error`) and force bars (`polygon` rects) to compare the two forces; `panel` for working and readouts.

## Next up

`magnetic-materials`: atoms hold tiny current loops of their own; how they respond to a field decides whether a material is pushed away, pulled gently or grabbed hard.
