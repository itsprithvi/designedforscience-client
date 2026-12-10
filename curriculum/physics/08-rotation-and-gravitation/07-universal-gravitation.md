---
id: universal-gravitation
module: 08-rotation-and-gravitation
title: "Newton's law of gravitation"
summary: The pull that drops a coconut from a palm tree also holds the Moon in the sky. Follow Newton's test that proved it, and find the law that works for every pair of masses.
level: intermediate
minutes: 9
requires: [newtons-second-law, mass-and-weight]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Newton's law of gravitation

## Why this matters

A coconut falls from a palm tree because the Earth pulls it. The Moon, 384 000 km away, goes round the Earth instead of flying off into space. Newton's great idea was that these are the same pull. Working out how that pull changes with distance and mass gives one law that explains falling, orbits, tides and satellites.

## Goals

1. Predict that twice as far from the Earth's centre gives a quarter of the pull (ticks at step 2)
2. See how the pull falls with distance: an inverse-square law (ticks at step 3)
3. Follow Newton's Moon test (ticks at step 4)
4. Use $F = G\dfrac{m_1 m_2}{r^2}$ to work out a pull (ticks at step 5)
5. Know that both masses feel the same size of pull (ticks at step 6)

## Misconceptions this lesson fixes

- **There is no gravity in space** → 6400 km up, the Earth still pulls each kilogram with 2.45 N, and it reaches all the way to the Moon (steps 2 and 4).
- **Gravity is the same everywhere / twice as far means half the pull** → twice as far from the centre gives a quarter of the pull (steps 2–3).
- **A small thing can't pull a big thing** → Asha pulls the Earth up with the same 490 N that it pulls her down; the Earth's acceleration is tiny because its mass is huge (step 6).
- **Only planets have gravity** → every pair of masses pulls; two big ships 100 m apart pull each other with about 17 N (step 7).

## Metrics (HUD)

| key | label    | meaning                                           |
| --- | -------- | ------------------------------------------------- |
| m1  | Mass 1   | the bigger mass (the Earth, unless the step says) |
| m2  | Mass 2   | the smaller mass, in kg                           |
| r   | Distance | distance between the centres, in km or m          |
| F   | Force    | the pull of gravity on each mass, in newtons      |

Constants: $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$, Earth's mass $6.0 \times 10^{24}$ kg, Earth's radius $R = 6.4 \times 10^6$ m (6400 km), Moon's mass $7.4 \times 10^{22}$ kg, Moon's distance $3.84 \times 10^8$ m (384 000 km $= 60R$), Moon's orbit 27.3 days. Checked values (python3). Pull on 1 kg at $n$ Earth radii from the centre, $9.8 / n^2$: 1 → 9.8 N, 1.5 → 4.36 N, 2 → 2.45 N, 2.5 → 1.57 N, 3 → 1.09 N, 3.5 → 0.80 N, 4 → 0.61 N, 4.5 → 0.48 N, 5 → 0.39 N, 6 → 0.27 N; 60 → 0.00272 N. Moon test: $v = 2\pi \times 3.84 \times 10^8 / (27.3 \times 86\,400) = 1023$ m/s, $a = v^2/r = 0.00272$ m/s². Law at the surface: $6.67 \times 10^{-11} \times 6.0 \times 10^{24} / (6.4 \times 10^6)^2 = 9.77$ N per kg ≈ 9.8 N. Asha 50 kg: 490 N; Earth's acceleration $490 / 6.0 \times 10^{24} = 8.2 \times 10^{-23}$ m/s². Two 60 kg people 1 m apart: $2.4 \times 10^{-7}$ N. Two 50 000 t ships ($5.0 \times 10^7$ kg) 100 m apart: 16.7 N, the weight of 1.7 kg. Earth and Moon: $2.0 \times 10^{20}$ N. Scene scales: step 2 Earth radius 80 units, arrows 8 units per newton; step 3 Earth radius 50 units, arrows 6 units per newton.

## Storyboard

### Step 1 · A falling coconut · problem

**Title:** Does the pull that drops a coconut reach the Moon?

**Scene:** Left: the Earth (`circle`, blue, filled) at (150, 250), radius 80, labelled "Earth", with a radius line (`segment`) to its right edge, "6400 km". A coconut (`counter`, teal, r 10) just above the top of the Earth at (150, 150), with "coconut, 1 kg" above it and a down arrow (`segment`, 8 units per newton) "9.8 N". Right: the Moon (`circle`, grey, filled) at (700, 250), radius 20, labelled "Moon", with a "?" (tone `unknown`) on its Earth side. A distance line (`segment`, arrows both ends) at y 395 from the Earth's centre to the Moon's, "384 000 km = 60 × 6400 km (not to scale)". At the top right: `text` "Does the same pull reach the Moon?" / "How strong is it there?".

**Body:**

A 1 kg coconut drops from a palm tree. The Earth pulls it down with 9.8 N: its weight.

The Moon is 384 000 km away, and it goes round the Earth instead of flying off into space. Something must pull it. Newton asked: <b>is it the same pull that drops the coconut?</b> And if it is, how strong is it out there?

**Callout (concept):** Newton (1643–1727) is the scientist whose laws of motion you have already used. The newton, the unit of force, is named after him.

**Changes:** `+ the Earth, with a 1 kg coconut` · `+ the Moon, 384 000 km away` · `+ the question`

**Metrics:** m1 = ? · m2 = 1 kg · r = 6400 km · F = 9.8 N

### Step 2 · Twice as far · predict

**Title:** Lift the coconut twice as far from the centre

**Scene:** The Moon and the distance line go. The Earth moves to (120, 240). The coconut sits on the surface at 1 radius from the centre (x 200), with a left-pointing arrow (8 units per newton) towards the Earth's centre, "9.8 N" above. A second 1 kg mass (`counter`, teal) at 2 radii (x 280), with "?" above it. A distance line below the Earth (y 345), from the Earth's centre to the second mass: "12 800 km from the centre (2 × 6400 km)". Right: `text` "Ground: 9.8 N on 1 kg" and "Twice as far: ? N" (tone `unknown`). After the reveal the second mass gets an arrow one quarter as long, "2.45 N", and the text becomes "9.8 ÷ 4 = 2.45 N" (tone `result`).

**Body:**

Measure distance from the <b>centre</b> of the Earth. On the ground, the coconut is 6400 km from the centre, and the pull is 9.8 N.

Now carry the same 1 kg up 6400 km, so it is 12 800 km from the centre: twice as far. How hard does the Earth pull it now?

After the reveal:

<b>A quarter as hard</b>: 9.8 N ÷ 4 = 2.45 N. Twice as far from the centre gives one quarter of the pull.

**Callout (warn):** There is gravity in space. 6400 km up, the Earth still pulls every kilogram with 2.45 N. The pull gets weaker with distance, but it never switches off.

**Changes:** `− the Moon` · `~ the coconut sits on the ground with its 9.8 N pull` · `+ a 1 kg mass twice as far from the centre` · `~ (after you answer) + its 2.45 N arrow`

**Metrics:** m1 = ? · m2 = 1 kg · r = 12 800 km · F = ? (after the answer: 2.45 N)

**Interaction:** `predict`: "Twice as far from the centre, the pull on 1 kg is…" Choices: (a) "9.8 N: gravity is the same everywhere" (b) "4.9 N: half as much" (c) "2.45 N: a quarter as much" ✔ (d) "0 N: there is no gravity up in space". Hint for (a): "Then the Moon would be pulled as hard as a coconut. The pull does get weaker as you go out." Hint for (b): "It falls faster than that. Think of the pull spreading out over a sphere: twice as far, four times the area." Hint for (d): "Gravity reaches far into space: it is what keeps the Moon going round the Earth."

### Step 3 · Farther and farther · explore

**Title:** The inverse-square law

**Scene:** The predict text goes; the Earth shrinks to radius 50 at (80, 230) so there is room. One 1 kg mass (`counter`, teal) at the slider's distance $n$ radii from the centre ($x = 80 + 50n$), with a left-pointing arrow (6 units per newton) and its pull written above it. A distance line under it, "12 800 km (2R)". Right: `axes` (x 450–750, y 60–360): distance from the centre 0–6 Earth radii across, pull on 1 kg 0–10 N up. A `plot` of $9.8 / n^2$ from 1 to 6, and a `point` on it at the slider's value. A readout `text` above the graph: "2R → 2.45 N".

**Body:**

Drag the slider to move the 1 kg mass out from the Earth. $R$ is the Earth's radius, 6400 km.

At 2R the pull is a quarter of 9.8 N. At 3R it is a ninth: 1.09 N. At 5R it is a twenty-fifth: 0.39 N. The pull goes as <b>one over the distance squared</b>, $F \propto \dfrac{1}{r^2}$. This is an <b>inverse-square law</b>.

**Callout (tip):** Every arrow is drawn to scale. Near the Earth the pull falls fast; far out it is small but never zero.

**Changes:** `~ the Earth shrinks` · `− the second mass` · `+ graph of pull against distance` · `+ distance slider`

**Metrics:** m1 = ? · m2 = 1 kg · r = 12 800 km · F = 2.45 N (live: 1R → 9.8 N; 3R → 1.09 N; 4R → 0.61 N; 6R → 0.27 N)

**Interaction:** `slider`: distance from the Earth's centre, 1R–6R in steps of 0.5R (starts at 2R). The mass, its arrow and label, the distance line, the point, the readout and the metrics update live.

### Step 4 · The Moon test · derive

**Title:** Newton's Moon test

**Scene:** The graph and slider go. Left: a small Earth (`circle`, blue, filled) at (165, 230), radius 14, and the Moon's path (`circle`, dashed) around it, radius 140. The Moon (`circle`, grey, filled, radius 9) on the path at (305, 230), with a short arrow towards the Earth, "0.00272 m/s²", and an arrow up along the path, "1023 m/s". Under it: `text` "not to scale". Right: a `panel` (x 400, w 370) titled "Newton's Moon test": "$\dfrac{9.8}{60^2} = 0.00272$ N on each kg", "Moon: $r = 3.84 \times 10^8$ m", "once round in $T = 27.3$ days", "$v = \dfrac{2\pi r}{T} = 1023\ \text{m/s}$", "$a = \dfrac{v^2}{r} = 0.00272\ \text{m/s}^2$ ✓".

**Body:**

The Moon is 60 times as far from the Earth's centre as the coconut. If gravity is inverse-square, each kilogram of Moon is pulled with $9.8 \div 60^2 = 0.00272$ N, so the Moon should accelerate towards the Earth at <b>0.00272 m/s²</b>.

Now measure it. The Moon goes once round its path in 27.3 days, at 1023 m/s. Anything moving in a circle accelerates towards the centre at $v^2/r$ (from circular motion): 0.00272 m/s². <b>They match.</b> The pull that drops the coconut is the pull that holds the Moon.

**Callout (insight):** The Moon is falling towards the Earth all the time. It moves sideways so fast that it keeps missing.

**Changes:** `− graph and slider` · `+ the Moon on its path, 60R away` · `+ the Moon test`

**Metrics:** m1 = ? · m2 = 1 kg · r = 384 000 km · F = 0.00272 N

### Step 5 · The law · derive

**Title:** Gravity depends on both masses

**Scene:** The Moon and its path go. Left: the Earth (`circle`, blue, filled) at (140, 230), radius 60, labelled "$m_1$" below; a coconut (`counter`, teal) at (340, 230), "$m_2$" below. An arrow on the Earth pointing right towards the coconut (from x 200 to 255) and an arrow on the coconut pointing left towards the Earth (x 330 to 275), each with "$F$" above. A distance line at y 330 between the centres: "$r$ (centre to centre)". Right: a `panel` (x 410, w 360) titled "Newton's law of gravitation": "$F = G\,\dfrac{m_1 m_2}{r^2}$", "$G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$", "$F = \dfrac{6.67 \times 10^{-11} \times 6.0 \times 10^{24} \times 1}{(6.4 \times 10^6)^2}$", "$F = 9.77 \approx 9.8\ \text{N}$ ✓".

**Body:**

Two coconuts weigh twice as much as one, so the pull grows with the small mass $m_2$. By Newton's third law the coconut pulls the Earth just as hard, so the pull must grow with the Earth's mass $m_1$ in the same way. Add the inverse square, and you get <b>Newton's law of gravitation</b>:

$F = G\,\dfrac{m_1 m_2}{r^2}$, where $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$ is the gravitational constant. With the Earth's mass, $6.0 \times 10^{24}$ kg, and its radius, $6.4 \times 10^6$ m, it gives 9.8 N on a 1 kg coconut.

**Callout (concept):** Units: $\dfrac{\text{N m}^2}{\text{kg}^2} \times \dfrac{\text{kg} \times \text{kg}}{\text{m}^2} = \text{N}$. $G$ was first measured in 1798 by Henry Cavendish, with lead balls on a fine twisting wire. That is how we know the Earth's mass.

**Changes:** `− the Moon` · `+ two masses pulling each other` · `+ the law, checked on the coconut`

**Metrics:** m1 = 6.0 × 10²⁴ kg · m2 = 1 kg · r = 6400 km · F = 9.8 N

### Step 6 · Who pulls whom? · predict

**Title:** Does Asha pull the Earth?

**Scene:** The panel and the two masses go. The Earth (`circle`, blue, filled) at (400, 335), radius 85. Asha (`counter`, style `person`, r 26) standing on top at (400, 222), "Asha, 50 kg" above her. A down arrow beside her (x 445, from y 200 to 260), "490 N". Left: `text` "The Earth pulls Asha down with 490 N." / "How hard does she pull the Earth?". A "?" (tone `unknown`) inside the Earth, above its centre. After the reveal an up arrow on the Earth (from its centre, 60 units), "490 N", and a `panel` (x 545, w 225): "Asha: $a = \dfrac{490}{50}$", "$= 9.8\ \text{m/s}^2$", "Earth: $a = \dfrac{490}{6.0 \times 10^{24}}$", "$= 8.2 \times 10^{-23}\ \text{m/s}^2$".

**Body:**

Asha has a mass of 50 kg. The Earth pulls her down with $50 \times 9.8 = 490$ N. Does Asha pull the Earth too? How hard?

After the reveal:

<b>Asha pulls the Earth up with 490 N</b>, exactly as hard as it pulls her. The law has $m_1 m_2$, the same number for both.

So why doesn't the Earth jump up to meet her? Its mass is so huge that 490 N gives it an acceleration of only $8.2 \times 10^{-23}$ m/s².

**Changes:** `− the law panel` · `+ Asha on the Earth with her 490 N weight` · `~ (after you answer) + the Earth's 490 N pull towards her`

**Metrics:** m1 = 6.0 × 10²⁴ kg · m2 = 50 kg · r = 6400 km · F = 490 N

**Interaction:** `predict`: "Asha pulls the Earth with…" Choices: (a) "no force: a person is too small to pull a planet" (b) "a tiny force, far less than 490 N" (c) "490 N, the same as the Earth pulls her" ✔. Hint for (a): "Every mass pulls every other mass. The law needs both masses, so if she is pulled, she pulls back." Hint for (b): "The pull is $G m_1 m_2 / r^2$ for both of them: one number, one size. Newton's third law says the same."

### Step 7 · Everything pulls · explore

**Title:** Every pair of masses pulls

**Scene:** Asha and the Earth go. A `toggle` picks a pair, drawn on the left (x 40–380) with a distance line under it; on the right a `panel` (x 410, w 360) with the working:

- **Two people:** two `counter`s (style `person`, r 30) at x 130 and 290, "60 kg" under each, distance "1 m". Panel: "$F = \dfrac{6.67 \times 10^{-11} \times 60 \times 60}{1^2}$", "$F = 2.4 \times 10^{-7}$ N", "about the weight of one grain of sand".
- **Two ships:** two hulls (`polygon`, blue) at x 70–190 and 230–350, "50 000 t" over each, distance "100 m". Panel: "$F = \dfrac{6.67 \times 10^{-11} \times (5.0 \times 10^7)^2}{100^2}$", "$F = 17$ N", "the weight of a 1.7 kg bag of rice".
- **Earth and Moon:** the Earth (`circle`, radius 50) at x 110 and the Moon (`circle`, radius 14) at x 340, distance "384 000 km (not to scale)". Panel: "$F = \dfrac{6.67 \times 10^{-11} \times 6.0 \times 10^{24} \times 7.4 \times 10^{22}}{(3.84 \times 10^8)^2}$", "$F = 2.0 \times 10^{20}$ N", "the pull that keeps the Moon on its path".

**Body:**

Switch between the pairs. Every two masses pull each other, not only planets. But $G$ is tiny, so the pull is only big enough to notice when at least one mass is enormous.

Two people standing 1 m apart pull each other with less than a millionth of a newton. Two huge ships, 50 000 tonnes each (a tonne is 1000 kg), pull with about 17 N. The Earth and the Moon pull with <b>$2.0 \times 10^{20}$ N</b>.

**Callout (insight):** Gravity is the weakest force you know, but it always pulls and never cancels. Add up enough mass, like a planet or a star, and it wins.

**Changes:** `− Asha and the Earth` · `+ three pairs to switch between`

**Metrics:** m1 = 60 kg · m2 = 60 kg · r = 1 m · F = 2.4 × 10⁻⁷ N (ships: 5.0 × 10⁷ kg each, 100 m, 17 N; Earth and Moon: 6.0 × 10²⁴ kg, 7.4 × 10²² kg, 384 000 km, 2.0 × 10²⁰ N)

**Interaction:** `toggle`: "Two people" (starts here), "Two ships", "Earth and Moon". The drawing, the distance, the panel and the metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The Earth and the 1 kg mass at 2R with its 2.45 N arrow (as in step 3, without the graph) on the left, beside a `panel` of rules.

**Body:**

- Every two masses pull each other: $F = G\,\dfrac{m_1 m_2}{r^2}$, with $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$.
- <b>Inverse square:</b> twice as far from the centre, a quarter of the pull. Measure $r$ between the centres.
- Both masses feel the <b>same size</b> of pull, in opposite directions.
- The same pull drops a coconut and holds the Moon: the Moon test.
- There is gravity in space; it weakens with distance but never switches off.

**Callout (next):** Next: the pull waiting at every point around the Earth, its gravitational field, and the energy it takes to climb out.

**Changes:** `− the pairs` · `+ recap card`

**Metrics:** m1 = 6.0 × 10²⁴ kg · m2 = 1 kg · r = 12 800 km · F = 2.45 N

## Recap

- $F = G m_1 m_2 / r^2$, $G = 6.67 \times 10^{-11}\ \text{N m}^2/\text{kg}^2$, $r$ between the centres.
- Force ∝ each mass; force ∝ $1/r^2$.
- Newton's third law: equal and opposite pulls on the two masses.
- The Moon's acceleration, 0.00272 m/s², is $9.8 / 60^2$: one law for the coconut and the Moon.
- Gravity is weak between small things and huge between planets.

## Practice

1. Two 100 kg balls have their centres 1 m apart. How hard do they pull each other? — **Answer:** $6.67 \times 10^{-7}$ N — _Why:_ $F = 6.67 \times 10^{-11} \times 100 \times 100 / 1^2 = 6.67 \times 10^{-7}$ N.
2. The Earth pulls a space probe with 1800 N. The probe moves to three times as far from the Earth's centre. What is the pull now? — **Answer:** 200 N — _Why:_ three times as far divides the pull by $3^2 = 9$: $1800 \div 9 = 200$ N.
3. How far from the Earth's centre is the pull on 1 kg only one hundredth of its value on the ground? — **Answer:** 64 000 km (10 Earth radii) — _Why:_ $1/n^2 = 1/100$ gives $n = 10$, and $10 \times 6400 = 64\,000$ km.
4. Mars has a mass of $6.4 \times 10^{23}$ kg and a radius of $3.4 \times 10^6$ m. How hard does it pull 1 kg on its surface? — **Answer:** about 3.7 N — _Why:_ $6.67 \times 10^{-11} \times 6.4 \times 10^{23} \times 1 / (3.4 \times 10^6)^2 = 3.69$ N.
5. The Moon has a mass of $7.4 \times 10^{22}$ kg and is $3.84 \times 10^8$ m from the Earth (mass $6.0 \times 10^{24}$ kg). Find the pull between them, then the Moon's acceleration. — **Answer:** $2.0 \times 10^{20}$ N; 0.0027 m/s² — _Why:_ $F = 6.67 \times 10^{-11} \times 6.0 \times 10^{24} \times 7.4 \times 10^{22} / (3.84 \times 10^8)^2 = 2.0 \times 10^{20}$ N, and $a = F/m = 2.0 \times 10^{20} / 7.4 \times 10^{22} = 0.0027$ m/s², as in the Moon test.

## Visuals needed

- `body` (planet): `circle` (filled) for the Earth and the Moon, radius changing between steps; `counter` (teal) for the 1 kg coconut; `counter` style `person` for Asha and the two people; `polygon` hulls for the ships.
- `force`: `segment` arrows to scale (8 units per newton in step 2, 6 in step 3), always pointing at the centre of the other mass, with value labels.
- Distance line: `segment` with arrows at both ends and a label.
- `axes` + `plot` + `point`: pull on 1 kg against distance in Earth radii, the point following the slider.
- `circle` (dashed): the Moon's path.
- `panel`: Moon test; the law, checked on the coconut; Asha and the Earth's accelerations; working for each pair; recap rules.

## Next up

`gravitational-field-and-potential`: instead of the force between two masses, describe the pull waiting at every point around the Earth, and the energy it takes to climb away from it.
