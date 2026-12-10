---
id: electric-field
module: 12-electrostatics-and-circuits
title: Electric fields and field lines
summary: A charge pushes on anything you bring near it, before you even bring it. Describe that waiting push at every point, draw it as field lines, and find out where it cancels.
level: intermediate
minutes: 9
requires: [coulombs-law, vectors-in-physics]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# Electric fields and field lines

## Why this matters

A charged ball pushes on a dust speck, on your hair and on an electron in the air, each with a different force. Instead of working out every force separately, physicists describe the space around the charge: how hard it would push on each coulomb, at every point. That description, the electric field, is how engineers design photocopiers, spark plugs and lightning conductors, and it is the idea behind every lesson that follows.

## Goals

1. Predict that twice the test charge feels twice the force, so force per coulomb stays the same (ticks at step 2)
2. Use $E = F/q$ and $E = kQ/r^2$, in N/C (ticks at step 3)
3. Know that the field points away from + charges and towards − charges (ticks at step 5)
4. Draw and read field lines (ticks at step 6)
5. Add fields from two charges as vectors, and find a neutral point (ticks at step 8)

## Misconceptions this lesson fixes

- **The field at a point depends on what you put there** → 1 μC feels 0.9 N and 2 μC feels 1.8 N, but both give 0.9 N per μC: $9.0 \times 10^5$ N/C (steps 2–3).
- **A bigger charge is harder to push, like a bigger mass** → the force grows with the test charge: $F = qE$ (step 2).
- **Between a + and a − charge the fields cancel** → at the midpoint they point the same way and add to $1.8 \times 10^6$ N/C (step 7).
- **An electron is pushed along the field arrows** → the arrows show the push on a positive charge; an electron is pushed the opposite way (step 5).

## Metrics (HUD)

| key | label  | meaning                                                    |
| --- | ------ | ---------------------------------------------------------- |
| Q   | Source | the charge that makes the field, in μC                     |
| r   | Dist.  | distance from the source to the point P, in cm             |
| F   | Force  | force on the test charge at P, in newtons                  |
| E   | Field  | electric field strength at P, in newtons per coulomb (N/C) |

Model: point charges in air; $k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$ (as in `coulombs-law`). Checked values (python3), $E = kQ/r^2$ for $Q = 1$ μC: 5 cm → $3.6 \times 10^6$; 10 cm → $9.0 \times 10^5$; 15 cm → $4.0 \times 10^5$; 20 cm → $2.25 \times 10^5$; 25 cm → $1.44 \times 10^5$; 30 cm → $1.0 \times 10^5$ N/C. $0.9 / 10^{-6} = 1.8 / (2 \times 10^{-6}) = 9.0 \times 10^5$ N/C. Midpoint of +1 μC and −1 μC, 20 cm apart: $2 \times 9.0 \times 10^5 = 1.8 \times 10^6$ N/C towards the − charge; two +1 μC: 0. Air breaks down at about $3 \times 10^6$ N/C. Scene scale: 14 units per cm (steps 1–3 and 5–6), 10 units per cm (step 4), 12 units per cm (steps 7–8). Field arrows: 4.5 units per $10^5$ N/C in step 4.

## Storyboard

### Step 1 · The push waiting at P · problem

**Title:** What is it like at a point near a charge?

**Scene:** A charged ball Q (`counter`, r 22, red, "+") at (150, 220), labelled "Q = +1 μC" above. An empty point P (`circle`, dashed, r 10) at (290, 220), 10 cm away (14 units per cm), labelled "P". A distance marker (`segment`, arrows both ends) at y 280, "10 cm". A big "?" (tone `unknown`) to the right of P. Right: three lines of `text`: "+1 μC at P: 0.9 N", "+2 μC at P: ?", "an electron at P: ?".

**Body:**

A small ball carries a charge Q = +1 μC. Point P is 10 cm away, in empty air. In the last lesson, a +1 μC charge placed at P was pushed with 0.9 N.

But the push depends on what you put there. A bigger charge, a negative charge, a speck of dust: each feels something different. <b>Can you describe point P itself, before anything is put there?</b>

**Callout (concept):** The charge that makes the push, Q, is called the source charge. A small charge you place to feel the push is called a test charge.

**Changes:** `+ a +1 μC source charge` · `+ an empty point P, 10 cm away` · `+ the question`

**Metrics:** Q = +1 μC · r = 10 cm · F = ? · E = ?

### Step 2 · Double the test charge · predict

**Title:** Put twice the charge at P

**Scene:** The scene splits into two rows, each with its own source Q (r 22) at x 150 and point P at x 290. Top row (y 130): a +1 μC test charge (`counter`, r 12, red, "+") at P, with a force arrow (`segment`, arrow, red, 35 units per newton: 31.5 units) pointing away from Q, "0.9 N". Bottom row (y 310): a +2 μC test charge (r 14) at P, with "?" beside it. Right: `text` "1 μC: 0.9 N" (top row) and "2 μC: ? N" (bottom row). After the reveal the bottom charge gets an arrow twice as long (63 units), "1.8 N", and the right-hand texts become "0.9 N ÷ 1 μC = 0.9 N per μC" and "1.8 N ÷ 2 μC = 0.9 N per μC" (tone `result`).

**Body:**

Keep Q where it is. Take away the +1 μC test charge and put a +2 μC charge at P instead, twice as much. How hard is it pushed?

After the reveal:

<b>1.8 N</b>: twice the charge, twice the force. But the force on each microcoulomb is the same both times: 0.9 N per μC. That number belongs to the point P, not to the test charge.

**Changes:** `~ the picture splits into two rows` · `+ a 1 μC and a 2 μC test charge at P` · `~ (after you answer) + the 1.8 N arrow`

**Metrics:** Q = +1 μC · r = 10 cm · F = ? (after the answer: 1.8 N) · E = ?

**Interaction:** `predict`: "A +2 μC test charge at P is pushed with…" Choices: (a) "0.9 N: P is the same place, so the same push" (b) "1.8 N: twice the charge, twice the push" ✔ (c) "3.6 N: Coulomb's law squares things" (d) "0.45 N: more charge is harder to push". Hint for (a): "The place is the same, but there is twice as much charge for Q to push on." Hint for (c): "Only the distance is squared. The force grows in step with each charge." Hint for (d): "Charge is not mass. More charge gives Q more to push on, so the force grows."

### Step 3 · Force per coulomb · derive

**Title:** Electric field strength: the force on each coulomb

**Scene:** Back to one row at y 220: Q at (150, 220) and the empty point P at (290, 220), marker "10 cm". At P a field arrow (`segment`, arrow, teal, 40 units) pointing away from Q, labelled "E". Right: a `panel` (x 410, w 360) titled "Electric field strength": "$E = \dfrac{F}{q}$ (N/C)", "$E = \dfrac{0.9\ \text{N}}{1 \times 10^{-6}\ \text{C}} = 9.0 \times 10^5\ \text{N/C}$", "$E = \dfrac{kQq/r^2}{q} = \dfrac{kQ}{r^2}$", "$E = \dfrac{9.0 \times 10^9 \times 1 \times 10^{-6}}{0.10^2} = 9.0 \times 10^5\ \text{N/C}$".

**Body:**

Divide the force by the test charge. The answer, the force on each coulomb, is the <b>electric field strength</b> $E = F/q$, measured in newtons per coulomb (N/C). At P it is $9.0 \times 10^5$ N/C.

Put Coulomb's law in for $F$ and the test charge cancels: $E = \dfrac{kQ}{r^2}$. The field depends only on the source charge and the distance. It is the same idea as the gravitational field, $g = F/m$ in N/kg.

**Callout (concept):** The field is a vector: it has a size and a direction. Its direction is the way a positive test charge would be pushed. Turn it round and $F = qE$ gives the force on any charge at P.

**Changes:** `− the second row and the test charges` · `+ the field arrow at P` · `+ E = F/q = kQ/r²`

**Metrics:** Q = +1 μC · r = 10 cm · F = 0.9 N (on 1 μC) · E = 9.0 × 10⁵ N/C

### Step 4 · Move P away · explore

**Title:** The field fades as $1/r^2$

**Scene:** The panel goes. Q moves to (70, 220). P (dashed circle) on the same line, 10 units per cm, with its field arrow (teal, 4.5 units per $10^5$ N/C) and the value above it. Marker below, "10 cm". Right: `axes` (x 470–760, y 70–360): distance 0–30 cm across, field 0–40 ($\times 10^5$ N/C) up. A `plot` of $E = 900/r^2$ (r in cm, $E$ in units of $10^5$ N/C), drawn from 4.75 cm, and a `point` on it at P's distance. Readout `text` above the graph: "10 cm → 9.0 × 10⁵ N/C".

**Body:**

Drag the slider to move P. Close to Q the field is strong; far away it is weak. Like the force in Coulomb's law, it falls as $1/r^2$: twice as far, a quarter of the field.

At 5 cm, $E = 3.6 \times 10^6$ N/C. At 30 cm it is only $1.0 \times 10^5$ N/C, one ninth of its value at 10 cm.

**Callout (tip):** Air stops insulating and sparks when the field passes about $3 \times 10^6$ N/C. That is how lightning starts, and why a strongly charged ball crackles.

**Changes:** `− the panel` · `+ graph of field against distance` · `+ distance slider`

**Metrics:** Q = +1 μC · r = 10 cm · F = — · E = 9.0 × 10⁵ N/C (live: 5 cm → 3.6 × 10⁶; 15 cm → 4.0 × 10⁵; 20 cm → 2.25 × 10⁵; 30 cm → 1.0 × 10⁵ N/C)

**Interaction:** `slider`: distance, 5–30 cm in steps of 1 cm (starts at 10). P, its arrow and value, the graph point, the readout and the metrics update live.

### Step 5 · Plus or minus · explore

**Title:** Which way does the field point?

**Scene:** The graph goes. The source sits at (230, 225). Field arrows (teal) at 8 points 5 cm away (70 units) and 8 points 10 cm away (140 units), each centred on its point (the points at 22.5° + multiples of 45°), length 60 units at 5 cm and 15 units at 10 cm (both $\propto 1/r^2$). Faint dashed circles (`circle`) through the two sets of points, labelled "5 cm" and "10 cm" at the bottom. Right: a `panel` (x 470, w 300) titled "Direction": "+Q: arrows point away", "−Q: arrows point in", "5 cm: 3.6 × 10⁶ N/C", "10 cm: 9.0 × 10⁵ N/C", "electron: pushed against the arrow"; the matching first or second line is highlighted.

- **+Q:** red "+" source, arrows point outward.
- **−Q:** blue "−" source, arrows point inward.

**Body:**

Switch the source between +1 μC and −1 μC. Around a positive charge the field arrows point <b>away</b> from it. Around a negative charge they point <b>in</b>, towards it.

The size is the same either way. The arrows show the push on a positive test charge. A negative charge, such as an electron, is pushed the opposite way to the arrow.

**Changes:** `− graph and slider` · `+ field arrows all round the source` · `+ a switch for the source's sign`

**Metrics:** Q = +1 μC (−Q: −1 μC) · r = 5 and 10 cm · F = — · E = 3.6 × 10⁶ and 9.0 × 10⁵ N/C

**Interaction:** `toggle`: "+Q", "−Q". The source's sign and colour, the arrow directions, the highlighted panel line and the metric Q update.

### Step 6 · Field lines · insight

**Title:** Join the arrows: field lines

**Scene:** The arrows and panel go. The +1 μC source at (230, 225) with 12 straight field lines (`polygon`, open, teal, an arrowhead half-way along) going out every 30°, from the ball's edge to 190 units away. Two faint dashed circles (`circle`) at 5 cm and 10 cm, showing the lines farther apart on the bigger circle. Right: a `panel` (x 450, w 320) titled "Field lines": "Start on + charges, end on − charges", "The arrow shows the field's direction", "Lines close together: strong field", "Two lines never cross".

**Body:**

Join the arrows head to tail and you get <b>field lines</b>, the same idea you met with magnets. Around one charge they are straight lines going out in every direction.

Near the charge the lines are close together, where the field is strong. Farther out they spread apart, as the field weakens. Lines never cross, because at each point the field has only one direction.

**Changes:** `− arrows and panel` · `+ 12 field lines` · `+ field-line rules`

**Metrics:** Q = +1 μC · r = — · F = — · E = —

### Step 7 · Plus meets minus · predict

**Title:** What is the field halfway between + and −?

**Scene:** The lines and rules go. A +1 μC charge (red) at (140, 225) and a −1 μC charge (blue) at (380, 225), 20 cm apart (12 units per cm), marker "20 cm" at y 300. The midpoint M (dashed circle) at (260, 225), labelled "M", with "?" above. Right: a `panel` (x 520, w 250) titled "Field at M": "From +Q: ?", "From −Q: ?", "Total: ?". After the reveal: faint dipole field lines (teal, traced) appear behind the charges; at M, two arrows (teal, each 9.0 × 10⁵ N/C) both pointing towards the − charge, and under M a total arrow twice as long (tone `result`); the panel lines become "From +Q: 9.0 × 10⁵ N/C →", "From −Q: 9.0 × 10⁵ N/C →", "Total: 1.8 × 10⁶ N/C →" (highlighted).

**Body:**

Now there are two charges: +1 μC and −1 μC, 20 cm apart. Point M is halfway between them, 10 cm from each. What is the electric field at M?

After the reveal:

<b>$1.8 \times 10^6$ N/C, towards the − charge.</b> Each charge alone makes $9.0 \times 10^5$ N/C at M. A positive test charge there is pushed away from + and pulled towards −: both the same way, so the fields add.

Fields add as vectors: work out each charge's field at the point, then add the arrows tip to tail.

**Callout (warn):** A + and a − charge do not cancel each other's field between them. There both fields point from + to −, so they add. Fields cancel only where they point opposite ways.

**Changes:** `− the field lines and rules` · `+ a +1 μC and a −1 μC charge, with midpoint M` · `~ (after you answer) + the two field arrows at M and their total`

**Metrics:** Q = +1 and −1 μC · r = 10 cm from each · F = — · E = ? (after the answer: 1.8 × 10⁶ N/C)

**Interaction:** `predict`: "At M, the field is…" Choices: (a) "0 N/C: the + and − cancel out" (b) "1.8 × 10⁶ N/C, pointing towards the − charge" ✔ (c) "9.0 × 10⁵ N/C: only one charge counts" (d) "1.8 × 10⁶ N/C, pointing towards the + charge". Hint for (a): "At M, +Q pushes a positive test charge to the right, and −Q pulls it to the right too. Both act the same way." Hint for (c): "M is 10 cm from both charges, and both act at once." Hint for (d): "A positive test charge at M is pushed away from + and pulled towards −."

### Step 8 · Like or unlike · explore

**Title:** Dipoles and neutral points

**Scene:** The panel and M's arrows go; the traced field lines stay. A `toggle` picks the pair (charges at x 140 and 380, y 225):

- **+ and −:** red "+" and blue "−". Lines leave + and curve round into −, crowded between them. `text` "dipole: 1.8 × 10⁶ N/C at M" (tone `result`).
- **+ and +:** two red "+". Lines leave both and bend away from each other; none crosses the middle. M becomes a small `point` labelled "E = 0". `text` "neutral point: E = 0 at M" (tone `result`).

Right: a `panel` (x 520, w 250) titled "At M": "+ and −: fields add", "+ and +: fields cancel", highlighting the matching line.

**Body:**

Switch between the two pairs. Between a + and a − charge, the lines run from one to the other, crowded together: a strong field. This pair is called an <b>electric dipole</b>.

Between two + charges the lines bend away from each other. At M the two fields are equal and opposite, so $E = 0$: a <b>neutral point</b>, where a test charge feels no force at all.

**Callout (tip):** Compare the magnets lesson: + and − look like N facing S, and + and + look like N facing N.

**Changes:** `− the arrows and panel at M` · `+ field lines for two pairs` · `+ a switch between the pairs`

**Metrics:** Q = +1 and −1 μC (+ and +: +1 and +1 μC) · r = 10 cm from each · F = — · E = 1.8 × 10⁶ N/C (+ and +: 0 N/C)

**Interaction:** `toggle`: "+ and −", "+ and +". The second charge's sign and colour, the field lines, the label at M, the panel and the metrics update.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The +1 μC charge with its 12 field lines on the left, beside a `panel` of rules.

**Body:**

- <b>Electric field strength</b> $E = F/q$, in N/C: the force on each coulomb at a point.
- For a point charge, $E = \dfrac{kQ}{r^2}$: it fades as $1/r^2$.
- The field points away from + charges and towards − charges; an electron is pushed against it.
- <b>Field lines</b> start on + and end on −; close lines mean a strong field; they never cross.
- Fields from several charges <b>add as vectors</b>; where they cancel there is a neutral point.

**Callout (next):** Next: count the field lines coming out of a closed surface, and you learn how much charge is inside. That is Gauss's law.

**Changes:** `− the pairs` · `+ recap card`

**Metrics:** Q = +1 μC · r = 10 cm · F = 0.9 N (on 1 μC) · E = 9.0 × 10⁵ N/C

## Recap

- $E = F/q$ (N/C), a vector in the direction of the force on a + test charge; $F = qE$.
- Point charge: $E = kQ/r^2$, radially out from + and in to −.
- Field lines: + to −, density shows strength, never cross.
- Superposition: add the fields of each charge as vectors.
- Dipole: fields add between the charges; like charges: a neutral point between them.

## Practice

1. A +2 μC test charge feels a force of 0.6 N. What is the field strength there? — **Answer:** $3.0 \times 10^5$ N/C — _Why:_ $E = F/q = 0.6 / (2 \times 10^{-6}) = 3.0 \times 10^5$ N/C.
2. Find the field 30 cm from a +3 μC charge, and say which way it points. — **Answer:** $3.0 \times 10^5$ N/C, away from the charge — _Why:_ $E = kQ/r^2 = 9.0 \times 10^9 \times 3 \times 10^{-6} / 0.30^2 = 27\,000 / 0.09 = 3.0 \times 10^5$ N/C.
3. An electron ($1.6 \times 10^{-19}$ C) sits in a field of $5.0 \times 10^4$ N/C. Find the force on it. — **Answer:** $8.0 \times 10^{-15}$ N, opposite to the field — _Why:_ $F = qE = 1.6 \times 10^{-19} \times 5.0 \times 10^4 = 8.0 \times 10^{-15}$ N; a negative charge is pushed against the field arrows.
4. The field 10 cm from a charge is $9.0 \times 10^5$ N/C. What is it 30 cm from the charge? — **Answer:** $1.0 \times 10^5$ N/C — _Why:_ three times as far divides $E$ by $3^2 = 9$.
5. A +2 μC and a −2 μC charge are 40 cm apart. Find the field at the midpoint. What would it be if both were +2 μC? — **Answer:** $9.0 \times 10^5$ N/C towards the − charge; 0 for two + charges — _Why:_ each gives $9.0 \times 10^9 \times 2 \times 10^{-6} / 0.20^2 = 4.5 \times 10^5$ N/C; for + and − they point the same way and add, for + and + they point opposite ways and cancel.

## Visuals needed

- `body` (charged ball): `counter` with "+" (red) or "−" (blue); a test charge is a smaller one; an empty point is a small dashed `circle`.
- `force`: red `segment` arrows, 35 units per newton, as in `coulombs-law`.
- Field arrow: teal `segment` arrows, length ∝ $E$.
- `fieldLines`: radial open `polygon`s for one charge; for two charges, open `polygon`s traced along the field from each + charge (step 2.5 units, midpoint method), with one arrowhead half-way along, as in `magnets-and-fields`.
- `axes` + `plot` + `point`: field against distance.
- `panel`: E = F/q working; direction rules; field-line rules; field at M; recap rules.

## Next up

`gauss-law`: the number of field lines crossing a closed surface depends only on the charge inside it, and that gives a quick way to find fields.
