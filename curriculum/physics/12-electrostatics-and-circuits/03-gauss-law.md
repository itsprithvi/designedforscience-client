---
id: gauss-law
module: 12-electrostatics-and-circuits
title: "Gauss's law: counting field lines"
summary: A metal dome holds enough charge to make your hair stand on end, yet inside it the field is exactly zero. Count field lines through closed surfaces to see why.
level: intermediate
minutes: 10
requires: [electric-field]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# Gauss's law: counting field lines

## Why this matters

When lightning strikes a car, the people inside are safe. A charged metal dome at a science centre can make your hair stand on end, but a coin dropped inside it feels no push at all. Coulomb's law handles point charges; for charge spread over a sphere, a wire or a sheet, physicists use Gauss's law instead. It turns "count the field lines coming out" into a shortcut for finding fields.

## Goals

1. See that the same number of field lines crosses every closed surface around a charge (ticks at step 2)
2. Predict that the shape and size of the surface don't matter, only the charge inside (ticks at step 4)
3. State Gauss's law, $\Phi = Q/\varepsilon_0$, and find a flux (ticks at step 5)
4. Use it to find the field outside a charged sphere (ticks at step 6)
5. Explain why the field inside a charged hollow conductor is zero (ticks at step 8)

## Misconceptions this lesson fixes

- **A bigger surface catches more field lines** → a sphere of 5 cm and one of 25 cm both have $E \times A = 1.13 \times 10^5$ N m²/C around 1 μC (steps 2–3).
- **Charges outside a surface add to the flux through it** → their lines go in and come out again: 3 in, 3 out, net 0 (step 4).
- **Inside a charged dome the field is strongest, because you are surrounded by charge** → it is zero everywhere inside (step 7).
- **Zero flux always means zero field** → only with symmetry; lines can pass straight through a surface (step 7).

## Metrics (HUD)

| key  | label  | meaning                                                   |
| ---- | ------ | --------------------------------------------------------- |
| Q    | Inside | charge inside the closed surface, in μC                   |
| r    | Radius | radius of the surface, or distance from the centre, in cm |
| flux | Flux   | electric flux out of the surface, in N m²/C               |
| E    | Field  | electric field strength on the surface, in N/C            |

Model: point charges and spheres in air; $k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$, $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N m}^2)$, $4\pi k = 1/\varepsilon_0$. Checked values (python3) for 1 μC: $E \times 4\pi r^2$ at 5, 10, 15, 20, 25 cm = $1.131 \times 10^5$ each time ($E$: $3.6 \times 10^6$, $9.0 \times 10^5$, $4.0 \times 10^5$, $2.25 \times 10^5$, $1.44 \times 10^5$ N/C; $A$: 0.0314, 0.126, 0.283, 0.503, 0.785 m²); $Q/\varepsilon_0 = 10^{-6}/8.85 \times 10^{-12} = 1.130 \times 10^5$ N m²/C; both round to $1.13 \times 10^5$. 2 μC → $2.26 \times 10^5$. Dome: 5 μC, radius 15 cm: surface $E = 9.0 \times 10^9 \times 5 \times 10^{-6} / 0.15^2 = 2.0 \times 10^6$ N/C (below the $3 \times 10^6$ N/C at which air sparks); 20 cm → $1.125 \times 10^6$; 30 cm → $5.0 \times 10^5$; 45 cm → $2.22 \times 10^5$ N/C; inside → 0. Flux round the dome $5 \times 10^{-6}/8.85 \times 10^{-12} = 5.65 \times 10^5$ N m²/C. Step 4 "outside" circle: charge 150 units from the centre of a circle of radius 70; half-angle $\sin^{-1}(70/150) = 27.8°$, so the lines at 0° and ±22.5° cross it (each ±22.5° line passes 57 units from the centre) and the ±45° lines miss (3 in, 3 out).

## Storyboard

### Step 1 · The charged dome · problem

**Title:** What is the field inside a charged dome?

**Scene:** A hollow metal dome (`circle`, filled, muted, r 105) at (230, 225), labelled "metal dome, radius 15 cm" below. Twelve small + charges (`counter`, r 7, red, "+") spaced round its rim. Point A (`circle`, dashed, r 9) inside at (230, 200), labelled "A"; point B (dashed) just outside at (347, 225), labelled "B". Right: `text` "Charge on the dome: +5 μC", "Field at B, just outside: ?", "Field at A, inside: ?" (both tone `unknown`).

**Body:**

At a science centre, a hollow metal dome 15 cm in radius holds +5 μC of charge, spread over its outside surface. Touch it and your hair stands on end.

What is the field at B, just outside? And at A, inside the dome, surrounded by all that charge? Coulomb's law is for point charges, not charge spread over a sphere. <b>You need a new tool.</b>

**Callout (concept):** On a metal (a conductor), charges are free to move. Like charges push each other as far apart as they can, so they spread out over the outside surface.

**Changes:** `+ a charged metal dome` · `+ points A (inside) and B (outside)` · `+ the questions`

**Metrics:** Q = +5 μC · r = 15 cm · flux = ? · E = ?

### Step 2 · Count the lines · explore

**Title:** Every closed surface catches the same lines

**Scene:** The dome goes. A +1 μC point charge (`counter`, r 18, red) at (230, 225) with 16 straight field lines (teal, one arrowhead each) every 22.5°, out to the edge of a box (x 30–500, y 30–420). A dashed closed surface (`circle`, tone `accent`, dashed) around it, radius 7 units per cm, set by the slider. Right: a `panel` (x 520, w 250) titled "Through the surface": "Lines out: 16", "$E = 9.0 \times 10^5$ N/C", "$A = 4\pi r^2 = 0.126\ \text{m}^2$", "$E \times A = 1.13 \times 10^5$" (highlighted).

**Body:**

The dashed circle is a closed surface around the charge; in 3D it is a sphere. Drag the slider to make it bigger. However big it gets, <b>the same 16 lines cross it</b>.

Farther out, the field is weaker by $1/r^2$, but the sphere's area $4\pi r^2$ is bigger by $r^2$. So field × area stays the same: $1.13 \times 10^5$ N m²/C. Field × area is called the <b>electric flux</b>, $\Phi$: it measures how many field lines pass through.

**Callout (tip):** The picture is a slice through the middle. In 3D the lines spread over the whole sphere, which is why the field falls as $1/r^2$.

**Changes:** `− the dome` · `+ a point charge with 16 field lines` · `+ a closed surface you can resize`

**Metrics:** Q = +1 μC · r = 10 cm · flux = 1.13 × 10⁵ N m²/C · E = 9.0 × 10⁵ N/C (live: 5 cm → 3.6 × 10⁶; 20 cm → 2.25 × 10⁵; 25 cm → 1.44 × 10⁵ N/C; flux 1.13 × 10⁵ every time)

**Interaction:** `slider`: radius of the surface, 5–25 cm in steps of 1 cm (starts at 10). The circle, the panel and the metrics update live.

### Step 3 · A different shape · predict

**Title:** What if the surface is a lopsided box?

**Scene:** The circle and panel go. The same charge, now at (200, 240), with its 16 lines. A dashed square surface (`polygon`, tone `accent`) from (110, 110) to (360, 370), with the charge off-centre inside it. Right: `text` "Circle: 16 lines out" and "Lopsided box: ? lines out" (tone `unknown`). After the reveal the second text becomes "Lopsided box: 16 lines out" (tone `result`), and a third appears: "Each line crosses once".

**Body:**

Now the closed surface is a square box, and the charge is not even in the middle. Part of the box is close to the charge; its far corners are a long way off. How many lines come out through it?

After the reveal:

<b>Still 16.</b> Every line starts on the charge and runs out to far away, so it must cross the surface once, wherever the surface is. The flux is still $1.13 \times 10^5$ N m²/C.

**Changes:** `~ the circle becomes a lopsided square box` · `~ the charge moves off-centre` · `~ (after you answer) + the count`

**Metrics:** Q = +1 μC · r = — · flux = ? (after the answer: 1.13 × 10⁵ N m²/C) · E = —

**Interaction:** `predict`: "How many lines come out through the box?" Choices: (a) "more than 16: the box is bigger" (b) "fewer than 16: its corners are far from the charge" (c) "16: the same as the circle" ✔ (d) "it depends where the charge sits". Hint for (a): "A bigger surface doesn't make more lines. Count where each line leaves the box." Hint for (b): "The field is weak at the corners, but every line still has to cross the box to get out." Hint for (d): "Move the charge anywhere inside: each of its 16 lines still leaves through the box exactly once."

### Step 4 · Inside or outside · explore

**Title:** Only the charge inside counts

**Scene:** The box goes. A `toggle` picks the case; a `panel` (x 520, w 250) titled "Lines" shows "Out: …", "In: …", "Net out: …" (highlighted):

- **One inside:** the +1 μC charge at (230, 225), 16 lines, a dashed circle of radius 100 around it. Out 16, in 0, net 16.
- **Two inside:** two +1 μC charges at (190, 225) and (290, 225), their field lines traced (16 from each, bending away from each other), a dashed circle of radius 150 round both. Out 32, in 0, net 32.
- **Outside:** the charge at (130, 225) with 16 lines; a dashed circle of radius 70 at (280, 225), 150 units from it, not round the charge. Three lines (0° and ±22.5°) pass through it. Out 3, in 3, net 0.

**Body:**

Switch between the three cases. Two charges inside send out twice as many lines: <b>the flux doubles</b>. A charge outside the surface sends lines in one side and out the other, so the net flux is zero.

So the net number of lines leaving a closed surface depends only on the <b>charge inside it</b>. Not its size, not its shape, not charges outside.

**Changes:** `− the box` · `+ three cases to switch between` · `+ a line count`

**Metrics:** Q = +1 μC (two inside: +2 μC; outside: 0) · r = — · flux = 1.13 × 10⁵ N m²/C (two: 2.26 × 10⁵; outside: 0) · E = —

**Interaction:** `toggle`: "one inside", "two inside", "outside". The charges, lines, surface, panel and metrics update.

### Step 5 · Gauss's law · derive

**Title:** Flux out = charge inside ÷ $\varepsilon_0$

**Scene:** One +1 μC charge at (200, 225) with its 16 lines and a dashed circle of radius 100. Right: a `panel` (x 390, w 380) titled "Gauss's law": "Sphere: $E = \dfrac{kQ}{r^2}$, $A = 4\pi r^2$", "$\Phi = EA = 4\pi kQ$", "$4\pi k = \dfrac{1}{\varepsilon_0}$, so $\Phi = \dfrac{Q}{\varepsilon_0}$", "$\Phi = \dfrac{1 \times 10^{-6}}{8.85 \times 10^{-12}} = 1.13 \times 10^5\ \text{N m}^2/\text{C}$" (highlighted).

**Body:**

Work out the flux through a sphere around a point charge. The field is $kQ/r^2$ and the area is $4\pi r^2$, so the $r^2$ cancels: $\Phi = 4\pi kQ$. Since $k = \dfrac{1}{4\pi\varepsilon_0}$, this is $Q/\varepsilon_0$.

That is <b>Gauss's law</b>: the total flux out of any closed surface equals the charge inside divided by $\varepsilon_0$, $\Phi = \dfrac{Q_\text{inside}}{\varepsilon_0}$. The surface you choose is called a Gaussian surface.

**Callout (concept):** Units: N/C × m² = N m²/C. When the field crosses a flat surface at right angles, $\Phi = EA$. Tilt the surface by an angle θ and fewer lines cross it: $\Phi = EA\cos\theta$.

**Changes:** `− the toggle cases` · `+ one charge and a sphere` · `+ Gauss's law working`

**Metrics:** Q = +1 μC · r = — · flux = 1.13 × 10⁵ N m²/C · E = —

### Step 6 · Outside the dome · technique

**Title:** Outside a charged sphere: as if the charge were at the centre

**Scene:** The point charge goes. The dome (r 90, 6 units per cm) at (200, 225) with its 12 + charges, and 16 straight field lines out from its rim. A dashed Gaussian circle (tone `accent`) of radius 120 around it, labelled "Gaussian sphere, radius r" below. Right: a `panel` (x 390, w 380) titled "Outside the dome": "Symmetry: the same $E$ all over it", "$E \times 4\pi r^2 = \dfrac{Q}{\varepsilon_0}$", "$E = \dfrac{Q}{4\pi\varepsilon_0 r^2} = \dfrac{kQ}{r^2}$", "At the surface, $r = 0.15$ m:", "$E = \dfrac{9.0 \times 10^9 \times 5 \times 10^{-6}}{0.15^2} = 2.0 \times 10^6$ N/C" (highlighted).

**Body:**

Draw a Gaussian sphere around the dome, a little bigger than it. Inside is the dome's +5 μC. By symmetry the field is the same size everywhere on the sphere and points straight out.

So $E \times 4\pi r^2 = Q/\varepsilon_0$, which gives $E = kQ/r^2$: <b>the same as if all the charge sat at the centre</b>. At B, just outside the surface, $E = 2.0 \times 10^6$ N/C. That is close to the $3 \times 10^6$ N/C at which air sparks, which is why such domes crackle.

**Changes:** `− the point charge` · `+ the dome with a Gaussian sphere round it` · `+ the working`

**Metrics:** Q = +5 μC · r = 15 cm · flux = 5.65 × 10⁵ N m²/C · E = 2.0 × 10⁶ N/C

### Step 7 · Inside the dome · predict

**Title:** What is the field inside the dome?

**Scene:** The field lines outside stay. The Gaussian circle shrinks inside the dome, radius 60 (10 cm), around point A (dashed circle at (200, 225), labelled "A"). The panel goes; right: `text` "Charge inside the dashed sphere: 0" and "Field at A: ?" (tone `unknown`). After the reveal the text becomes "Field at A: 0 N/C" (tone `result`), and a third appears: "Zero everywhere inside".

**Body:**

Now draw the Gaussian sphere inside the dome, 10 cm in radius. All the charge sits on the outside of the metal, so there is <b>no charge inside</b> this sphere. What is the field at A?

After the reveal:

<b>Zero.</b> No charge inside means zero flux. By symmetry the field on the sphere would have to point straight out (or in) everywhere, and that would make a flux. So the field must be zero, on this sphere and on every sphere inside the dome.

**Callout (warn):** Zero flux does not always mean zero field: lines can go in one side and out the other, as in step 4. Here symmetry is what forces the field to be zero.

**Changes:** `− the working` · `~ the Gaussian sphere shrinks inside the dome` · `~ (after you answer) + the field inside: 0`

**Metrics:** Q = 0 · r = 10 cm · flux = 0 · E = ? (after the answer: 0 N/C)

**Interaction:** `predict`: "The field at A, inside the dome, is…" Choices: (a) "stronger than at B: you are surrounded by charge" (b) "$2.0 \times 10^6$ N/C, the same as on the surface" (c) "0 N/C" ✔ (d) "about half of $2.0 \times 10^6$ N/C". Hint for (a): "The charge pushes from every side at once. Count the charge inside the dashed sphere." Hint for (b): "Gauss's law uses the charge inside the surface. How much is inside the small dashed sphere?" Hint for (d): "There is no charge inside the dashed sphere at all, so there is no flux."

### Step 8 · Field across the dome · explore

**Title:** Zero inside, $kQ/r^2$ outside

**Scene:** The dome moves left and shrinks: (130, 225), r 75 (5 units per cm), with its 12 + charges. A point P (dashed circle) on a line out from the centre, at the slider's distance, with its field arrow (teal, 5 units per $10^5$ N/C) pointing outward, and the value above it. Right: `axes` (x 470–760, y 80–360): distance from the centre 0–45 cm across, field 0–25 ($\times 10^5$ N/C) up. A `plot`: zero from 0 to 15 cm, then $E = 4500/r^2$ (r in cm, $E$ in $10^5$ N/C) from 15 to 45 cm; a dashed line marks the surface at 15 cm. A `point` at P. Readout `text` above the dome: "30 cm → 5.0 × 10⁵ N/C".

**Body:**

Drag P from the centre out to 45 cm. Inside the dome the field is zero all the way. At the surface it jumps to $2.0 \times 10^6$ N/C, then falls as $1/r^2$, exactly like a point charge at the centre.

This is why a metal box shields what is inside it from electric fields: the charges arrange themselves on the outside so the field inside is zero. It is called a <b>Faraday cage</b>.

**Callout (insight):** A car's metal body works as a rough Faraday cage. When lightning strikes, the charge flows over the outside and into the ground, and the people inside are safe.

**Changes:** `− the Gaussian sphere` · `+ graph of field against distance` · `+ a point P you move with the slider`

**Metrics:** Q = +5 μC · r = 30 cm · flux = — · E = 5.0 × 10⁵ N/C (live: inside → 0; 15 cm → 2.0 × 10⁶; 20 cm → 1.125 × 10⁶; 45 cm → 2.22 × 10⁵ N/C)

**Interaction:** `slider`: distance from the centre, 0–45 cm in steps of 1 cm (starts at 30). P, its arrow and value, the graph point, the readout and the metrics update live.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The +1 μC charge with its 16 lines and a dashed sphere on the left, beside a `panel` of rules.

**Body:**

- <b>Flux</b> $\Phi$ counts field lines through a surface: $\Phi = EA$ when the field crosses at right angles (N m²/C).
- <b>Gauss's law:</b> the flux out of any closed surface is $\Phi = \dfrac{Q_\text{inside}}{\varepsilon_0}$, whatever its size or shape.
- Charges outside the surface add nothing: their lines go in and out again.
- Outside a charged sphere, $E = \dfrac{kQ}{r^2}$, as if the charge were at its centre.
- Inside a charged hollow conductor, $E = 0$: a Faraday cage.

**Callout (next):** Next: how much energy does it take to push a charge towards another one? That is the electric potential.

**Changes:** `− the dome and graph` · `+ recap card`

**Metrics:** Q = +1 μC · r = 10 cm · flux = 1.13 × 10⁵ N m²/C · E = 9.0 × 10⁵ N/C

## Recap

- $\Phi = EA\cos\theta$; closed surface: $\Phi = Q_\text{inside}/\varepsilon_0$, $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N m}^2)$.
- Size, shape and outside charges don't change the net flux.
- Use symmetry to take $E$ out of the flux: sphere → $E = kQ/r^2$ outside.
- Hollow conductor: charge on the outside, $E = 0$ inside (Faraday cage).
- Zero flux means zero field only when symmetry says so.

## Practice

1. A uniform field of $2.0 \times 10^4$ N/C passes straight through a flat sheet of area 0.5 m². What is the flux through it? — **Answer:** $1.0 \times 10^4$ N m²/C — _Why:_ $\Phi = EA = 2.0 \times 10^4 \times 0.5 = 1.0 \times 10^4$ N m²/C.
2. What is the total flux out of a closed surface around a +2 μC charge? — **Answer:** $2.26 \times 10^5$ N m²/C — _Why:_ $\Phi = Q/\varepsilon_0 = 2 \times 10^{-6} / 8.85 \times 10^{-12} = 2.26 \times 10^5$ N m²/C.
3. A closed box contains a +3 μC charge and a −3 μC charge. What is the net flux out of it? — **Answer:** 0 — _Why:_ the charge inside is $+3 - 3 = 0$ μC, so $\Phi = 0$; lines leave the + charge and end on the − charge without leaving the box.
4. A hollow metal sphere of radius 10 cm carries +4 μC. Find the field 20 cm from its centre, and 5 cm from its centre. — **Answer:** $9.0 \times 10^5$ N/C; 0 — _Why:_ outside, $E = kQ/r^2 = 9.0 \times 10^9 \times 4 \times 10^{-6} / 0.20^2 = 9.0 \times 10^5$ N/C; inside a hollow conductor there is no charge, so $E = 0$.
5. The flux out of a closed surface is $4.52 \times 10^5$ N m²/C. How much charge is inside? — **Answer:** about 4 μC — _Why:_ $Q = \varepsilon_0 \Phi = 8.85 \times 10^{-12} \times 4.52 \times 10^5 = 4.0 \times 10^{-6}$ C.

## Visuals needed

- `body` (charged ball and dome): `counter` with "+"; the dome is a filled `circle` with small + `counter`s round its rim.
- `fieldLines`: straight open `polygon`s with one arrowhead, out to the edge of the picture; traced lines for two charges (as in `electric-field`).
- Gaussian surface: dashed `circle` or square `polygon` in the `accent` tone.
- `axes` + `plot` + `point`: field against distance for the dome (zero inside, $1/r^2$ outside), with a dashed `segment` at the surface.
- `panel`: flux readout; line counts; Gauss's law working; dome working; recap rules.

## Next up

`electric-potential`: instead of the force on each coulomb, find the energy each coulomb has at each point, and draw the surfaces where that energy is the same.
