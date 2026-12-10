---
id: coulombs-law
module: 12-electrostatics-and-circuits
title: "Coulomb's law"
summary: Two charged balls push each other apart. Move them twice as far apart and the push drops to a quarter. Find the law behind it, and how it compares with gravity.
level: intermediate
minutes: 9
requires: [electric-charge, universal-gravitation]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# Coulomb's law

## Why this matters

Rub a balloon and it lifts your hair from a distance. The force between charges holds every atom together, makes things solid and lets your phone work. In 1785 Charles-Augustin de Coulomb measured exactly how strong it is, and found a law with the same shape as Newton's law of gravity.

## Goals

1. Predict that twice the distance gives a quarter of the force (ticks at step 2)
2. Explore how the force falls with distance: the inverse-square law (ticks at step 3)
3. Use $F = k\dfrac{q_1 q_2}{r^2}$, with units, to find a force (ticks at step 4)
4. Know that both charges feel the same size of force, and like charges repel while unlike charges attract (ticks at step 6)
5. Compare the electric force with gravity (ticks at step 7)

## Misconceptions this lesson fixes

- **Twice as far means half the force** → it is a quarter: 0.9 N at 10 cm, 0.225 N at 20 cm (steps 2–3).
- **The bigger charge pushes harder than it gets pushed** → 3 μC and 1 μC push each other with the same 2.7 N (step 5).
- **The electric force is weak compared with gravity** → between two 1 g balls carrying 1 μC each it is about $10^{14}$ times stronger (step 7).
- **The force only depends on how much charge there is, not the sign** → like charges repel, unlike charges attract (step 6).

## Metrics (HUD)

| key   | label    | meaning                                          |
| ----- | -------- | ------------------------------------------------ |
| q1    | Charge A | charge on ball A, in microcoulombs (μC)          |
| q2    | Charge B | charge on ball B, in μC                          |
| r     | Distance | distance between the centres of the balls, in cm |
| force | Force    | size of the force on each ball, in newtons       |

Model: small balls in air, treated as point charges; $k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$ (CBSE value; with $k = 8.99 \times 10^9$ every answer changes by about 0.1%). Checked values for two 1 μC charges: 5 cm → 3.6 N; 10 cm → 0.9 N; 15 cm → 0.4 N; 20 cm → 0.225 N; 25 cm → 0.144 N. 3 μC and 1 μC at 10 cm → 2.7 N. Gravity between two 1 g balls at 10 cm: $6.674 \times 10^{-11} \times (10^{-3})^2 / 0.10^2 = 6.7 \times 10^{-15}$ N; ratio $0.9 / 6.674 \times 10^{-15} = 1.3 \times 10^{14}$. $1/(4\pi \times 8.85 \times 10^{-12}) = 8.99 \times 10^9$. Electron–proton ratio of electric to gravitational force: $2.3 \times 10^{39}$.

## Storyboard

### Step 1 · Two charged balls · problem

**Title:** How hard do two charges push?

**Scene:** Two small balls (`counter`, r 16, red, "+" inside) at y 200, 10 cm apart (scale 14 units per cm, centred at x 220: x 150 and 290), each with a charge label above: "+1 μC". A distance marker (`segment`, arrows both ends, y 260) between their centres, labelled "10 cm". A big "?" (tone `unknown`) beside each ball on its outer side, where a force arrow will go. Right: `text` "How hard do they push?" / "And if they are farther apart?".

**Body:**

Two tiny metal balls each carry a charge of +1 μC (a microcoulomb, a millionth of a coulomb). Their centres are 10 cm apart, in air.

Like charges repel, so each ball is pushed away from the other. <b>How hard do they push, and how does the push change with distance?</b>

**Callout (concept):** Charge is measured in coulombs (C). Rubbing a balloon on your hair moves about 0.1 μC, so 1 μC is a lot of charge for a small ball.

**Changes:** `+ two +1 μC balls, 10 cm apart` · `+ distance marker` · `+ the question`

**Metrics:** q1 = +1 μC · q2 = +1 μC · r = 10 cm · force = ?

### Step 2 · Twice as far · predict

**Title:** Move them twice as far apart

**Scene:** The pair moves up to y 120 and gets its force arrows (`segment`, arrow, red, length 35 units per newton, pointing outward): 0.9 N each, labelled "0.9 N" under each arrow. Below, a second pair (same balls, ids c and d) at y 300, 20 cm apart (x 80 and 360), marker "20 cm", with "?" by each ball. Right: `text` "10 cm: 0.9 N each" and "20 cm: ? N each". After the reveal the lower pair gets arrows one quarter as long, labelled "0.225 N", and the text becomes "20 cm: 0.9 ÷ 4 = 0.225 N" (tone `result`).

**Body:**

Coulomb measured forces like these with a very fine twisting balance. At 10 cm, each ball is pushed with 0.9 N, about the weight of a 90 g apple.

Now move the balls to 20 cm apart, twice as far. What is the push now?

After the reveal:

<b>A quarter</b>: 0.9 N ÷ 4 = 0.225 N. Twice the distance gives one quarter of the force.

**Callout (warn):** Twice as far does not halve the force. It divides it by $2 \times 2 = 4$. Three times as far divides it by 9.

**Changes:** `~ the first pair moves up and gets force arrows` · `+ a second pair, 20 cm apart` · `~ (after you answer) + its arrows, ¼ as long`

**Metrics:** q1 = +1 μC · q2 = +1 μC · r = 20 cm · force = ? (after the answer: 0.225 N)

**Interaction:** `predict`: "At 20 cm, each ball is pushed with…" Choices: (a) "0.45 N: half as much" (b) "0.225 N: a quarter as much" ✔ (c) "0.9 N: the charges haven't changed" (d) "0 N: too far apart to feel anything". Hint for (a): "Close, but the force falls faster than that. Think of how gravity fades with distance." Hint for (c): "The charges are the same, but the distance matters too: closer charges push harder." Hint for (d): "The force gets weaker with distance, but it never switches off completely."

### Step 3 · Slide them apart · explore

**Title:** The inverse-square law

**Scene:** The lower pair goes; the upper pair returns to y 200. A slider sets the distance; the balls move apart symmetrically about x 220 and their arrows (35 units per newton) and labels follow. Right: `axes` (x 460–760, y 60–360): distance 0–25 cm across, force 0–4 N up. A `plot` of $F = 0.09 / r^2$ (r in m), drawn from 4.75 cm, and a `point` on it at the slider's distance. A readout `text` above the graph: "10 cm → 0.9 N".

**Body:**

Drag the slider from 5 cm to 25 cm. The force drops very fast as the balls move apart, and grows very fast as they come close.

Try 5 cm: 3.6 N, four times the force at 10 cm. Try 15 cm: 0.4 N, one ninth of it. The force goes as <b>one over the distance squared</b>, $F \propto \dfrac{1}{r^2}$. This is called an <b>inverse-square law</b>.

**Callout (tip):** Every arrow is drawn to scale. At 25 cm the arrows are tiny: 0.144 N.

**Changes:** `− second pair` · `+ graph of force against distance` · `+ distance slider`

**Metrics:** q1 = +1 μC · q2 = +1 μC · r = 10 cm · force = 0.9 N (live: 5 cm → 3.6 N; 15 cm → 0.4 N; 20 cm → 0.225 N; 25 cm → 0.144 N)

**Interaction:** `slider`: distance, 5–25 cm in steps of 1 cm (starts at 10). The balls, arrows, labels, point, readout and metrics update live.

### Step 4 · The law · derive

**Title:** Coulomb's law

**Scene:** The graph and ball B go. Ball A sits at (200, 230) with two dashed circles (`circle`) around it, radius 60 and 120, labelled "$r$" and "$2r$" along a radius (`segment`). Under them: `text` "twice as far: 4 × the area". Right: a `panel` titled "Coulomb's law" (x 420, w 350): "$F = k\,\dfrac{q_1 q_2}{r^2}$", "$k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$", "$F = \dfrac{9.0 \times 10^9 \times (1 \times 10^{-6})^2}{0.10^2}$", "$F = 0.9\ \text{N}$ ✓".

**Body:**

Why one over $r^2$? Think of the charge's push spreading out evenly in every direction, over a sphere around it. A sphere twice as big has <b>four times the area</b>, so the push is spread four times as thin. Gravity spreads in the same way, and has the same $1/r^2$.

The force also grows with each charge. Together: $F = k\,\dfrac{q_1 q_2}{r^2}$, with $k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$. Put in $q$ in coulombs and $r$ in metres: two 1 μC charges 0.10 m apart give 0.9 N.

**Callout (concept):** Units: $\dfrac{\text{N m}^2}{\text{C}^2} \times \dfrac{\text{C} \times \text{C}}{\text{m}^2} = \text{N}$. You will also see $k$ written as $\dfrac{1}{4\pi\varepsilon_0}$, with $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N m}^2)$, the permittivity of free space.

**Changes:** `− graph and ball B` · `+ two spheres, r and 2r` · `+ Coulomb's law working`

**Metrics:** q1 = +1 μC · q2 = +1 μC · r = 10 cm · force = 0.9 N

### Step 5 · Big and small · predict

**Title:** Which ball feels the bigger force?

**Scene:** The circles and panel go. Ball A (r 22, "+") with label "+3 μC" and ball B (r 16, "+") with label "+1 μC", 10 cm apart at y 200, marker "10 cm". Right: `text` "Which ball is pushed harder?". After the reveal both balls get outward arrows of the same length (2.7 N × 35 = 94.5 units), each labelled "2.7 N", and a `panel` (x 470, w 300) "$F = \dfrac{9.0 \times 10^9 \times 3 \times 10^{-6} \times 1 \times 10^{-6}}{0.10^2}$", "$= 2.7\ \text{N}$ on each ball".

**Body:**

Now give ball A three times the charge: +3 μC. Ball B still has +1 μC. They are 10 cm apart. Which ball feels the bigger force?

After the reveal:

<b>Both feel 2.7 N</b>, in opposite directions. The formula uses $q_1 \times q_2$, and $3 \times 1$ is the same whichever ball you are looking at.

This is Newton's third law: when A pushes B, B pushes A back just as hard.

**Changes:** `− spheres and working` · `~ ball A grows to +3 μC` · `~ (after you answer) + equal arrows, 2.7 N each`

**Metrics:** q1 = +3 μC · q2 = +1 μC · r = 10 cm · force = ? (after the answer: 2.7 N)

**Interaction:** `predict`: "Which ball feels the bigger force?" Choices: (a) "the +1 μC ball: the bigger charge pushes harder" (b) "the +3 μC ball: it has more charge for the force to act on" (c) "both feel the same force" ✔. Hint for (a): "Every push comes in a pair. If A pushes B, B pushes A back." Hint for (b): "Look at the formula: it has $q_1 \times q_2$, the same number for both balls."

### Step 6 · Push or pull · explore

**Title:** Like charges repel, unlike charges attract

**Scene:** Two 1 μC balls back at 10 cm (r 16, x 150 and 290), arrows 0.9 N (31.5 units). A `toggle` picks the signs:

- **+ and +:** both red "+", arrows point outward. `text` "push apart" (tone `result`).
- **+ and −:** A red "+", B blue "−", arrows point inward, towards each other. `text` "pull together".
- **− and −:** both blue "−", arrows point outward. `text` "push apart".

Right: a `panel` (x 470, w 300) titled "Signs": "$q_1 q_2 > 0$: push apart", "$q_1 q_2 < 0$: pull together", highlighting the matching line.

**Body:**

Switch between the three pairs. Two positive charges push apart. Two negative charges push apart too. A positive and a negative charge pull together.

The size is 0.9 N every time. Only the <b>direction</b> changes. In the formula, a positive $q_1 q_2$ means a push apart, and a negative one means a pull together.

**Changes:** `− the panel from step 5` · `~ both balls back to 1 μC` · `+ three sign pairs to switch between`

**Metrics:** q1 = +1 μC · q2 = +1 μC · r = 10 cm · force = 0.9 N (+ and −: q2 = −1 μC; − and −: q1 = q2 = −1 μC; force 0.9 N each time)

**Interaction:** `toggle`: "+ and +", "+ and −", "− and −". The signs, colours, arrow directions, the label and the panel update.

### Step 7 · Against gravity · insight

**Title:** Far stronger than gravity

**Scene:** The two +1 μC balls at 10 cm, arrows 0.9 N, each with a label below "1 g". Right: a `panel` (x 450, w 320) titled "Compare": "Electric: $F = 0.9\ \text{N}$", "Gravity: $G\dfrac{m_1 m_2}{r^2} = 6.7 \times 10^{-15}\ \text{N}$", "Electric ≈ $1.3 \times 10^{14}$ × gravity".

**Body:**

Each ball has a mass of 1 g. Gravity pulls them together too, with Newton's law of gravitation, $F = G\dfrac{m_1 m_2}{r^2}$. Same shape of law, but the gravity is only $6.7 \times 10^{-15}$ N.

The electric push is about <b>$10^{14}$ times stronger</b>. So why don't we feel electric forces all the time? Because almost everything carries equal amounts of + and − charge, and their pushes and pulls cancel.

**Callout (insight):** Between the electron and proton in a hydrogen atom, the electric force is about $2 \times 10^{39}$ times the gravity. Gravity only wins for huge, neutral things like planets.

**Changes:** `− signs panel` · `+ mass labels` · `+ comparison with gravity`

**Metrics:** q1 = +1 μC · q2 = +1 μC · r = 10 cm · force = 0.9 N

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The two +1 μC balls at 10 cm with their 0.9 N arrows on the left, beside a `panel` of rules.

**Body:**

- <b>Coulomb's law:</b> $F = k\,\dfrac{q_1 q_2}{r^2}$, with $k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$ (charges in C, distance in m).
- <b>Inverse square:</b> twice as far, a quarter of the force; three times as far, a ninth.
- Both charges feel the <b>same size of force</b>, in opposite directions.
- Like charges repel; unlike charges attract.
- The electric force has the same shape as gravity, but is enormously stronger.

**Callout (next):** Next: every charge fills the space around it with an electric field. What does that field look like?

**Changes:** `− comparison` · `+ recap card`

**Metrics:** q1 = +1 μC · q2 = +1 μC · r = 10 cm · force = 0.9 N

## Recap

- $F = k q_1 q_2 / r^2$, $k = 1/(4\pi\varepsilon_0) \approx 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$, for point charges in air or vacuum.
- Force ∝ each charge; force ∝ $1/r^2$.
- Newton's third law: equal and opposite forces on the two charges.
- Like charges repel, unlike attract; the sign of $q_1 q_2$ tells you which.
- Electric forces dwarf gravity, but matter is usually neutral, so they cancel.

## Practice

1. Two 2 μC charges are 30 cm apart. Find the force on each. — **Answer:** 0.4 N, pushing apart — _Why:_ $9.0 \times 10^9 \times (2 \times 10^{-6})^2 / 0.30^2 = 0.036 / 0.09 = 0.4$ N.
2. Two charges push each other with 0.9 N when 10 cm apart. What is the force at 30 cm? — **Answer:** 0.1 N — _Why:_ three times as far divides the force by $3^2 = 9$: $0.9 \div 9 = 0.1$ N.
3. You halve the distance between two charges. What happens to the force? — **Answer:** it becomes 4 times bigger — _Why:_ $F \propto 1/r^2$, and $1 / (\tfrac{1}{2})^2 = 4$.
4. A +4 μC charge and a −2 μC charge are 20 cm apart. Find the force on each, and say whether it pushes or pulls. — **Answer:** 1.8 N on each, pulling them together — _Why:_ $9.0 \times 10^9 \times 4 \times 10^{-6} \times 2 \times 10^{-6} / 0.20^2 = 0.072 / 0.04 = 1.8$ N; opposite signs attract, and both feel the same 1.8 N.
5. Two 1 μC charges are moved apart until the force between them is 0.1 N. How far apart are they? — **Answer:** 30 cm — _Why:_ $r^2 = k q_1 q_2 / F = 9.0 \times 10^9 \times 10^{-12} / 0.1 = 0.09\ \text{m}^2$, so $r = 0.3$ m.

## Visuals needed

- `body` (charged ball): a `counter` with "+" or "−" inside, red for positive and blue for negative, radius showing which charge is bigger, with a charge label above.
- `force`: `segment` arrows on each ball, 35 units per newton, pointing outward (repel) or inward (attract), with a value label under each.
- Distance marker: a `segment` with arrows at both ends and a label.
- `axes` + `plot` + `point`: force against distance, with the point following the slider.
- `circle` (dashed): spheres of radius $r$ and $2r$ for the spreading argument.
- `panel`: Coulomb's law working; equal forces; signs; gravity comparison; recap rules.

## Next up

`electric-field`: instead of asking what force one charge feels from another, you describe the push waiting at every point around a charge: its electric field.
