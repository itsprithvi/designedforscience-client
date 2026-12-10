---
id: electromagnetic-waves
module: 13-magnetism-and-induction
title: Maxwell's equations and electromagnetic waves
summary: Charges shaking in a radio mast make charges shake in your radio, kilometres away, through empty space. Find the missing piece Maxwell added to the laws of electricity, and why it predicts the speed of light.
level: intermediate
minutes: 10
requires: [faradays-law, amperes-law, electromagnetic-spectrum]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Maxwell's equations and electromagnetic waves

## Why this matters

In the waves module you met a whole family of light, from radio waves to gamma rays, all travelling at $3.00 \times 10^8$ m/s. But what is actually waving? In 1865 James Clerk Maxwell found the answer by adding one missing piece to the laws of electricity and magnetism. The laws then predicted a wave of fields, and its speed came out as the speed of light.

## Goals

1. Explain how a changing electric field makes a magnetic field (ticks at step 3)
2. Find the displacement current $I_d = \varepsilon_0\,\Delta\Phi_E/\Delta t$ (ticks at step 4)
3. State Maxwell's four equations in words (ticks at step 5)
4. Describe an electromagnetic wave: E and B at right angles, rising and falling together (ticks at step 6)
5. Calculate $c = 1/\sqrt{\mu_0\varepsilon_0}$ and use $E = cB$ (ticks at step 8)

## Misconceptions this lesson fixes

- **No charge crosses a capacitor's gap, so there is no magnetic field around it** → a loop round the gap has the same 8.0 μT as a loop round the wire (step 3).
- **Something in space moves up and down as the wave passes** → the curves are graphs of field strength; nothing moves sideways (step 6).
- **E and B are a quarter cycle out of step, like a coil's voltage and current** → in the travelling wave they peak together (step 6).
- **Light and radio have nothing to do with electricity and magnetism** → the speed of light comes out of two numbers measured with charges and currents (step 7).

## Metrics (HUD)

| key   | label            | meaning                                                  |
| ----- | ---------------- | -------------------------------------------------------- |
| id    | Gap current      | the displacement current between the capacitor plates    |
| speed | Wave speed       | how fast the electromagnetic wave travels in empty space |
| b0    | Peak B, sunlight | the largest magnetic field in sunlight at noon           |

Constants as in earlier lessons: $\mu_0 = 4\pi \times 10^{-7}$ T m/A, $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N m}^2)$, $c = 3.00 \times 10^8$ m/s. Checked with python3. Wire: $B = \mu_0 I/(2\pi r) = 2 \times 10^{-7} \times 2.0 / 0.050 = 8.0 \times 10^{-6}$ T = 8.0 μT. Plates of radius 4.0 cm: $A = \pi \times 0.040^2 = 5.03 \times 10^{-3}$ m²; $\Delta E/\Delta t = I/(\varepsilon_0 A) = 2.0/(8.85 \times 10^{-12} \times 5.03 \times 10^{-3}) = 4.50 \times 10^{13}$ V/m per second (4.5 × 10¹³). $\mu_0\varepsilon_0 = 1.112 \times 10^{-17}$ s²/m², $1/\sqrt{\ } = 2.9986 \times 10^8 = 3.00 \times 10^8$ m/s. Sunlight 1361 W/m²: $E_0 = \sqrt{2I/(c\varepsilon_0)} = 1013$ V/m (about 1000 V/m). $B_0 = 1000 / 3.00 \times 10^8 = 3.33 \times 10^{-6}$ T. Wave readout at the dashed line: $E/E_0 = B/B_0 = \cos(2\pi t/8)$ for $t$ = 0…8 eighths: 1, 0.71, 0, −0.71, −1, −0.71, 0, 0.71, 1. Practice: 0.50 A; $0.030 / 3.00 \times 10^8 = 1.0 \times 10^{-10}$ T; $3.00 \times 10^8 \times 2.0 \times 10^{-9} = 0.60$ V/m; up × south = east; $A = \pi \times 0.050^2 = 7.85 \times 10^{-3}$ m², $1.5/(8.85 \times 10^{-12} \times 7.85 \times 10^{-3}) = 2.16 \times 10^{13}$ V/m per second.

## Storyboard

### Step 1 · Across empty space · problem

**Title:** What crosses the gap?

**Scene:** Left: a radio mast (`polygon` lattice, legs from (90, 390) and (150, 390) to (120, 120), four cross bars) with an aerial on top (`segment` to (120, 80)), labelled "radio mast" under it. A two-headed arrow (`segment`, tone `blue`) beside the aerial, labelled "charges shake". Right: a radio (`rect` x 600–750, y 300–390, speaker `circle`) with an aerial (`segment` up to y 190), a two-headed arrow beside it and "charges here shake too" under the radio. Middle: a big "?" (tone `unknown`) at (420, 220) and "empty space: no wire, no air needed" (muted) under it. Top: "What crosses the gap? How fast?" (tone `unknown`).

**Body:**

An AC current in a radio mast makes charges shake up and down in its aerial. A moment later, charges in a radio aerial far away start to shake in the same rhythm. That is how the radio receives the station.

Nothing joins the two: no wire, and the signal crosses empty space too, as it did from Chandrayaan-3 on the Moon. <b>What crosses the gap, and how fast?</b>

**Changes:** `+ radio mast with shaking charges` · `+ a radio far away` · `+ the question`

**Metrics:** id = ? · speed = ? · b0 = ?

### Step 2 · Two rules you know · insight

**Title:** Each kind of field can make the other

**Scene:** The mast and radio go. A dashed divider at x 400. Left, titled "Faraday: changing B makes E": three blue arrows pointing up (x 160, 200, 240, y 330 to 170) labelled "B growing", with an `accent` loop (an ellipse `polygon`, centre (200, 250), 100 × 30) round them and an arrowhead on its front, labelled "E circles round". Right, titled "Ampère: current makes B": a vertical wire at x 600 (y 120–380) with an upward arrow "I" beside it, a `blue` loop (ellipse, centre (600, 250)) round it labelled "B circles round". Bottom: "Does a changing E make B too?" (tone `unknown`).

**Body:**

You have met two rules. Faraday's law: a <b>changing magnetic field</b> makes an electric field that circles round it. That is what drives the current in a generator.

Ampère's law: a <b>current</b> makes a magnetic field that circles round it. Maxwell noticed that the rules were lopsided. A changing B makes E, but nothing said that a changing E makes B.

**Callout (concept):** A field is what a charge would feel at each point. E pushes on any charge; B pushes only on a moving one.

**Changes:** `− mast and radio` · `+ Faraday's rule` · `+ Ampère's rule`

**Metrics:** id = ? · speed = ? · b0 = ?

### Step 3 · Round the gap · predict

**Title:** Is there a magnetic field round the gap?

**Scene:** The two rules go. A wire (`segment`s, y 240) from x 40 to x 330 and from x 400 to x 450, with a capacitor's two plates (x 330 and x 400, y 170–310) in between, "+" on the left plate and "−" on the right. Blue arrow "I = 2.0 A" on the wire at left. Two loops (thin ellipses, 40 × 190, edge-on): loop 1 round the wire at x 180 (tone `blue`), loop 2 in the gap at x 365 (dashed, tone `unknown`), labelled "loop 1" and "loop 2" above them. Right: a `panel` (x 480, w 290) titled "Both loops: radius 5 cm": "Wire current: 2.0 A", "Loop 1, round the wire: 8.0 μT", "Loop 2, round the gap: ?". After the reveal: three `accent` arrows from plate to plate labelled "E growing" under the plates; loop 2 turns solid `blue`; the last line becomes "Loop 2, round the gap: 8.0 μT".

**Body:**

A capacitor is charging: a current of 2.0 A flows in the wire, and charge piles up on the plates. Ampère's law gives 8.0 μT round loop 1, which circles the wire.

Loop 2 is the same size, but it circles the gap, where no charge flows. It is bigger than the plates. Is there a magnetic field round loop 2?

After the reveal:

Experiments find <b>the same 8.0 μT</b> round the gap. No charge crosses it, but the electric field between the plates is growing as charge piles up. A <b>changing electric field makes a magnetic field</b>, the same way a current does.

Maxwell called it the <b>displacement current</b>. It is not moving charge, but it makes a magnetic field exactly as a current would.

**Callout (warn):** "No current crosses the gap" is true for charge. But the changing electric field in the gap counts as a current for making B, so the magnetic field doesn't stop at the plates.

**Changes:** `− the two rules` · `+ a charging capacitor with two loops` · `~ (after you answer) the field in the gap and loop 2's 8.0 μT`

**Metrics:** id = ? · speed = ? · b0 = ? (after the reveal: id = 2.0 A)

**Interaction:** `predict`: "Round loop 2, the magnetic field is…" Choices: (a) "zero: no charge crosses the gap, so no current goes through loop 2" (b) "there, but much weaker than round the wire" (c) "the same 8.0 μT: the changing electric field in the gap acts like a current" ✔ (d) "there only if the gap is filled with metal". Hint for (a): "That is what Ampère's law with currents alone would say. But something in the gap is changing all the time: the electric field between the plates grows as charge piles up." Hint for (b): "Measurements find it as strong as round the wire. Something in the gap must count exactly like the 2.0 A in the wire." Hint for (d): "Metal would join the plates and stop the capacitor charging. The field is there with air, or even empty space, in the gap."

### Step 4 · Displacement current · derive

**Title:** Why the gap "carries" exactly 2.0 A

**Scene:** The capacitor, loops and field arrows stay. The panel is replaced by a `panel` (x 480, w 290) titled "Displacement current": "Gap field: $E = Q/(\varepsilon_0 A)$", "Flux: $\Phi_E = EA = Q/\varepsilon_0$", "$\varepsilon_0 \times \Delta\Phi_E/\Delta t = \Delta Q/\Delta t$", "$= I = 2.0$ A" (highlighted), "$I_d = \varepsilon_0\,\Delta\Phi_E/\Delta t$".

**Body:**

From the capacitors lesson, the field between the plates is $E = Q/(\varepsilon_0 A)$. The electric flux through the gap, field × area, is then $\Phi_E = Q/\varepsilon_0$. As charge flows on, the flux grows: $\varepsilon_0\,\Delta\Phi_E/\Delta t = \Delta Q/\Delta t$, which is the current in the wire.

So the <b>displacement current</b> $I_d = \varepsilon_0\,\Delta\Phi_E/\Delta t$ is always exactly the current that feeds the plates: 2.0 A here. Maxwell added it to Ampère's law, next to the ordinary current.

**Callout (insight):** For 2.0 A, the field between plates 4.0 cm in radius must grow by $4.5 \times 10^{13}$ V/m every second. A tiny $\varepsilon_0$ hides the effect, which is why nobody noticed it before Maxwell.

**Changes:** `~ the panel shows where 2.0 A comes from`

**Metrics:** id = 2.0 A · speed = ? · b0 = ?

### Step 5 · Maxwell's equations · insight

**Title:** Four laws for all of electricity and magnetism

**Scene:** The capacitor goes. A `table` (x 20, y 90, columns 150, 360, 250, header row) "Law | What it says | In symbols": "Gauss (E) | Charges make E fields that spread out | $\Phi_E = Q/\varepsilon_0$"; "Gauss (B) | No magnetic charges; B lines are loops | $\Phi_B = 0$"; "Faraday | A changing B field makes an E field | $\varepsilon = -\Delta\Phi_B/\Delta t$"; "Ampère–Maxwell | A current or a changing E field makes B | $\oint B\,dl = \mu_0(I + I_d)$" (this row highlighted). Above: "Maxwell's equations" (bold). Under the table: "Gauss: flux out of a closed surface · Faraday: flux through a loop" (muted).

**Body:**

With the displacement current added, four laws describe every electric and magnetic effect you have met. These are <b>Maxwell's equations</b>.

The first two say where fields start: E lines start and end on charges, but B lines never end, because there are no magnetic charges. The last two say how fields make each other. In the fourth, $\oint B\,dl$ means "add up B along the loop", as in Ampère's law.

**Callout (concept):** Now the laws are balanced: a changing B makes E, and a changing E makes B. That balance is what lets a wave exist.

**Changes:** `− capacitor` · `+ table of Maxwell's equations`

**Metrics:** id = 2.0 A · speed = ? · b0 = ?

### Step 6 · The wave itself · explore

**Title:** Fields that keep each other going

**Scene:** The table goes. A travel axis (`segment`, muted) from x 40 to 470 at y 230. An E wave (open `polygon`, tone `accent`, amplitude 80, drawn wavelength 210) going up and down, with thin `accent` arrows from the axis to the curve every eighth of a wavelength. A B wave (open `polygon`, tone `blue`, amplitude 60) slanting down-left, drawn as if in and out of the screen, with thin `blue` arrows. A dashed watch line at x 250. Key at top left: "E field: up and down" (`accent`) and "B field: in and out of the screen" (`blue`). Under the wave: an arrow labelled "travels this way". Right: a `panel` (x 490, w 290) titled "At the dashed line": "$E$ = 1.00 $E_0$, up", "$B$ = 1.00 $B_0$, out of screen", "They peak together". Time slider moves both waves to the right.

**Body:**

Now put the two rules together. A changing E field makes a B field. That B field is changing too, so it makes an E field, and so on. Each keeps the other going, and the pair <b>travels away on its own</b>, even through empty space. Drag time forward.

E and B are at right angles to each other and to the direction of travel, which is the direction of $\vec E \times \vec B$. They rise and fall <b>together</b>. Shaking charges in an aerial keep both fields changing, and so launch the wave.

**Callout (warn):** The curves are graphs of field strength, not a path. Nothing in space moves up and down: at each point, only the size and direction of the fields change.

**Changes:** `− table` · `+ the travelling wave of E and B` · `+ time slider`

**Metrics:** id = 2.0 A · speed = ? · b0 = ? (live: E and B at the line, as a fraction of their peaks: t = 0 → 1.00, 1 → 0.71, 2 → 0, 3 → −0.71 (down, into the screen), 4 → −1.00, 5 → −0.71, 6 → 0, 7 → 0.71, 8 → 1.00)

**Interaction:** `slider`: time from 0 to 8 eighths of a cycle in steps of 1 (starts at 0). Both waves shift right by an eighth of a wavelength each step; the panel shows E and B at the dashed line.

### Step 7 · The speed of light · derive

**Title:** How fast does the wave travel?

**Scene:** The wave stays at time 0. The panel is replaced by a `panel` (x 490, w 290) titled "Speed from two lab numbers": "$\mu_0 = 4\pi \times 10^{-7}$ T m/A", "$\varepsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N m}^2)$", "$c = 1/\sqrt{\mu_0\varepsilon_0}$", "$= 1/\sqrt{1.11 \times 10^{-17}\ \text{s}^2/\text{m}^2}$", "$c = 3.00 \times 10^8$ m/s" (highlighted).

**Body:**

Maxwell's equations fix how fast the wave must travel. The speed depends only on $\mu_0$, from the magnetic field of a current, and $\varepsilon_0$, from the electric field of a charge: <b>$c = 1/\sqrt{\mu_0\varepsilon_0}$</b>.

Units first: T m/A is N/A², and N/A² × C²/(N m²) = C²/(A² m²) = s²/m², because a coulomb is an ampere-second. So $1/\sqrt{\mu_0\varepsilon_0}$ is in m/s. The number is $3.00 \times 10^8$ m/s, the speed of light. Maxwell concluded that <b>light is an electromagnetic wave</b>.

**Callout (insight):** Every kind in the electromagnetic spectrum, from radio waves to gamma rays, is this same wave of E and B. Only the frequency is different.

**Changes:** `~ the panel works out the speed`

**Metrics:** id = 2.0 A · speed = $3.00 \times 10^8$ m/s · b0 = ?

### Step 8 · Sunlight's B field · technique

**Title:** How strong is the magnetic field in sunlight?

**Scene:** The wave stays. The panel is replaced by a `panel` (x 490, w 290) titled "Sunlight at noon": "Peak field: $E_0 \approx 1000$ V/m", "$B_0 = E_0 / c$", "$B_0 = ?$". After the answer the last line becomes "$= 1000 \div (3.00 \times 10^8)$" and a new line "$B_0 = 3.33 \times 10^{-6}$ T $= 3.33$ μT".

**Body:**

In the wave, E and B are locked together: <b>$E = cB$</b> at every point. Faraday's law gives this. As the wave sweeps across a loop of height $h$ at speed $c$, the magnetic flux through it grows by $Bch$ each second, and that must equal the voltage $Eh$ round the loop.

Sunlight at noon has a peak electric field of about 1000 V/m. Find its peak magnetic field in microtesla (1 μT $= 10^{-6}$ T).

After the answer:

$B_0 = 1000 \div (3.00 \times 10^8) = 3.33 \times 10^{-6}$ T, about <b>3.3 μT</b>: smaller than Earth's own magnetic field, about 50 μT. Yet the B part carries exactly as much of the wave's energy as the E part.

**Changes:** `~ the panel: sunlight's fields`

**Metrics:** id = 2.0 A · speed = $3.00 \times 10^8$ m/s · b0 = ? (after the answer: b0 = 3.33 μT)

**Interaction:** `input`: "The peak magnetic field in sunlight is … μT." Answer 3.33, tolerance 0.05 (3.3 and 3.33 are accepted). Hint for 0.00000333 or 3.33 × 10⁻⁶: "That is in tesla. One microtesla is $10^{-6}$ T, so divide by $10^{-6}$." Hint for 3 × 10¹¹: "You multiplied. $E = cB$, so $B = E \div c$." Any other answer: "Work out $1000 \div (3.00 \times 10^8)$ to get tesla, then divide by $10^{-6}$ for microtesla."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The wave stays. The panel is replaced by a `panel` (x 490, w 290) titled "Rules": "Changing B makes E (Faraday)", "Changing E makes B (Maxwell)", "$I_d = \varepsilon_0\,\Delta\Phi_E/\Delta t$", "$c = 1/\sqrt{\mu_0\varepsilon_0} = 3.00 \times 10^8$ m/s", "$E = cB$; E ⊥ B ⊥ travel".

**Body:**

- A changing magnetic field makes an electric field (Faraday), and a changing electric field makes a magnetic field (Maxwell).
- The <b>displacement current</b> $I_d = \varepsilon_0\,\Delta\Phi_E/\Delta t$ joins the ordinary current in Ampère's law; round a charging capacitor it equals the current in the wire.
- <b>Maxwell's equations</b>: two Gauss laws, Faraday's law and the Ampère–Maxwell law describe all of electricity and magnetism.
- An electromagnetic wave is E and B at right angles, rising and falling together, travelling along $\vec E \times \vec B$.
- Its speed is $c = 1/\sqrt{\mu_0\varepsilon_0} = 3.00 \times 10^8$ m/s, and $E = cB$. Light is an electromagnetic wave.

**Callout (next):** Next module: optics. You will follow light as rays through mirrors and lenses, and then as waves that spread and interfere.

**Changes:** `~ the panel: the rules`

**Metrics:** id = 2.0 A · speed = $3.00 \times 10^8$ m/s · b0 = 3.33 μT

## Recap

- Changing B makes E (Faraday); changing E makes B (Maxwell).
- Displacement current: $I_d = \varepsilon_0\,\Delta\Phi_E/\Delta t$, equal to the current feeding a capacitor.
- Maxwell's equations: Gauss for E, Gauss for B, Faraday, Ampère–Maxwell.
- An electromagnetic wave: E ⊥ B ⊥ travel, in step, along $\vec E \times \vec B$.
- $c = 1/\sqrt{\mu_0\varepsilon_0} = 3.00 \times 10^8$ m/s and $E = cB$.

## Practice

1. A capacitor is charged by a steady current of 0.50 A. What is the displacement current between its plates? — **Answer:** 0.50 A — _Why:_ the displacement current always equals the current that feeds the plates: $\varepsilon_0\,\Delta\Phi_E/\Delta t = \Delta Q/\Delta t = 0.50$ A.
2. A radio wave has a peak electric field of 0.030 V/m. Find its peak magnetic field. — **Answer:** $1.0 \times 10^{-10}$ T — _Why:_ $B = E/c = 0.030 \div (3.00 \times 10^8) = 1.0 \times 10^{-10}$ T.
3. A microwave beam has a peak magnetic field of $2.0 \times 10^{-9}$ T. Find its peak electric field. — **Answer:** 0.60 V/m — _Why:_ $E = cB = 3.00 \times 10^8 \times 2.0 \times 10^{-9} = 0.60$ V/m.
4. A radio wave travels east, and its electric field points straight up. Which way does its magnetic field point? — **Answer:** south (or north half a cycle later) — _Why:_ B is at right angles to both E and the travel, and $\vec E \times \vec B$ must point east: up × south = east by the right-hand rule.
5. A capacitor with circular plates of radius 5.0 cm is charged by a current of 1.5 A. How fast must the electric field between the plates grow? — **Answer:** $2.2 \times 10^{13}$ V/m per second — _Why:_ $A = \pi \times 0.050^2 = 7.85 \times 10^{-3}$ m², and $\Delta E/\Delta t = I/(\varepsilon_0 A) = 1.5 \div (8.85 \times 10^{-12} \times 7.85 \times 10^{-3}) = 2.16 \times 10^{13}$ V/m per second.

## Visuals needed

- Radio mast and radio: `polygon` lattice, `rect`, `circle`, `segment`s.
- Field loops seen at a slant: ellipses as closed `polygon`s, with a short `segment` arrowhead for direction.
- Capacitor: two thick `segment` plates, `accent` field arrows between them.
- `table`: Maxwell's four equations.
- `wave` (planned for `physics-2d`) in pseudo-3D: an E sine drawn up and down and a B sine drawn slanting (in and out of the screen), both as open `polygon`s with thin `segment` arrows from the axis; they shift with a time slider.
- `panel`s for the loop readings, the derivations, the wave readout, sunlight and the rules.

## Next up

`mirror-and-lens-formulas`: the optics module starts with light as rays, the shortest description of this electromagnetic wave when it meets mirrors and lenses.
