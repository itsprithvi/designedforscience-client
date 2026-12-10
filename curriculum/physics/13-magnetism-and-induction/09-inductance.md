---
id: inductance
module: 13-magnetism-and-induction
title: Self- and mutual inductance
summary: An old tube light's choke turns the 230 V mains into a kick of over 600 V, with one coil of wire. Find out how a coil fights changes in its own current, and where it hides the energy.
level: intermediate
minutes: 10
requires: [faradays-law]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Self- and mutual inductance

## Why this matters

Older tube lights in Indian homes have a heavy black box called a choke: a coil of copper wire on an iron core. The tube needs a kick of several hundred volts to light, but the mains gives 230 V. The choke makes the kick by itself, with no second coil. This lesson shows how a coil fights changes in its own current, and how two coils talk to each other.

## Goals

1. Explain self-induction: a changing current in a coil makes an EMF in the same coil (ticks at step 3)
2. Use $\varepsilon = -L\,\Delta I/\Delta t$ and the henry (ticks at step 5)
3. Find the energy stored in a coil, $\tfrac12 LI^2$ (ticks at step 6)
4. Explain mutual inductance between two coils (ticks at step 7)

## Misconceptions this lesson fixes

- **Current starts at full strength the moment you close a switch** → in a coil it grows over a few tenths of a second (step 2).
- **A coil resists current like a resistor** → it fights only changes in current; a steady current meets just the wire's resistance (step 3).
- **A circuit with only 230 V in it can't make more than 230 V** → breaking the current in a coil fast gives 640 V (step 5).
- **The energy of the kick comes from nowhere** → it was stored in the coil's magnetic field (step 6).

## Metrics (HUD)

| key  | label       | meaning                                                  |
| ---- | ----------- | -------------------------------------------------------- |
| L    | Inductance  | inductance of the coil (or M for two coils), H           |
| rate | Change rate | how fast the current changes, $\Delta I/\Delta t$ in A/s |
| emf  | Induced EMF | EMF the changing current induces, volts                  |
| E    | Energy      | energy stored in the coil's field, joules                |

Constants: $\mu_0 = 4\pi \times 10^{-7}$ T m/A. Checked values (python3): lab coil $L = 1.2$ H, resistance 12 Ω, battery 6 V: final current $6/12 = 0.50$ A; $L/R = 0.10$ s; $I = 0.50(1 - e^{-t/0.10})$: 0.05 s → 0.197 A, 0.10 s → 0.316 A, 0.20 s → 0.432 A, 0.30 s → 0.475 A, 0.50 s → 0.497 A. Back-EMF $= 6 - 12I$: 6.0, 3.6, 2.2, 0.81, 0.30, 0.04 V. Rate $= (6 - 12I)/1.2$: 5.0 A/s at switch-on, 1.84 A/s at 0.10 s. At switch-on: $1.2 \times 5.0 = 6.0$ V. Long coil: $\mu_0 N^2 A / l = 4\pi \times 10^{-7} \times 1000^2 \times 1.0 \times 10^{-3} / 0.10 = 0.0126$ H = 12.6 mH. Choke: $L = 1.6$ H, 0.40 A stopped in 1.0 ms: rate 400 A/s, $\varepsilon = 1.6 \times 400 = 640$ V (wrong answers: forgetting ms → 0.64; $L/I = 4$). Energy $\tfrac12 \times 1.6 \times I^2$: 0.1 A → 0.008 J, 0.2 A → 0.032 J, 0.3 A → 0.072 J, 0.4 A → 0.128 J; flux linkage $LI$ = 0.16, 0.32, 0.48, 0.64 Wb. Mutual: $M = 0.050$ H, 20 A/s → $0.050 \times 20 = 1.0$ V.

## Storyboard

### Step 1 · The choke · problem

**Title:** Where does the tube light's kick come from?

**Scene:** Left: a tube light circuit. The tube (`polygon` rect, x 100–400, y 80–116, tone blue, faint fill) labelled "tube light". Wires (open `polygon`s) from each end of the tube: the left one down to an AC source (`circle` with "~", centre (60, 290)) labelled "230 V AC"; along the bottom (y 380) through the choke, drawn as the coil symbol (five `arc` humps, x 170–300) with two core lines above it, labelled "choke"; and up the right side (x 440) back to the tube. A starter (`circle`, centre (250, 200)) joins the two ends of the tube from below, labelled "starter". Right notes (`text`, x 470): "mains: 230 V", "the tube needs several", "hundred volts to start", "choke's kick: ? V" (tone `unknown`).

**Body:**

An old-style tube light has a <b>choke</b>: a coil of copper wire wound on an iron core. When you switch on, the starter lets current flow through the choke for a moment, then breaks the circuit.

At that instant the tube gets a kick of several hundred volts, far more than the 230 V mains, and it lights. There is only one coil. <b>Where does the extra voltage come from?</b>

**Callout (concept):** You saw in Faraday's law that a changing flux makes an EMF. The flux through the choke is made by its own current.

**Changes:** `+ tube light circuit` · `+ choke and starter` · `+ the question`

**Metrics:** L = 1.6 H · rate = ? · emf = ? · E = ?

### Step 2 · Your guess · predict

**Title:** Switch on a big coil

**Scene:** The tube light goes. Left: a lab circuit (x 40–330): a 6 V cell (two plates, long and short) on the left side, a switch on the bottom wire, the coil symbol (humps) on the top wire labelled "coil: 1.2 H, 12 Ω", and an ammeter (`circle` with "A") on the right side. Right: `axes` (x 420–750, y 70–330), time after switch-on 0–0.5 s, current 0–0.6 A, with a dashed line at 0.50 A labelled "0.50 A = 6 V ÷ 12 Ω". "current = ?" (tone `unknown`) on the graph. After the reveal: a `plot` of the current rising smoothly towards 0.50 A, $I = 0.50(1 - e^{-t/0.10})$, and the "?" goes.

**Body:**

A coil has resistance 12 Ω, so with a 6 V cell the current ends up at $6 \div 12 = 0.50$ A. Close the switch. How does the current get there?

After the reveal:

It <b>grows gradually</b>: about 0.32 A after 0.1 s, almost 0.50 A after 0.5 s. A plain 12 Ω resistor would jump to 0.50 A at once. Something in the coil holds the current back while it changes.

**Changes:** `− tube light` · `+ coil, cell and switch` · `+ current graph` · `~ (after you answer) the current curve`

**Metrics:** L = 1.2 H · rate = ? · emf = ? · E = —

**Interaction:** `predict`: "After you close the switch, the current…" Choices: (a) "jumps to 0.50 A at once" (b) "grows gradually up to 0.50 A" ✔ (c) "never flows: a coil blocks current" (d) "jumps above 0.50 A, then settles down". Hint for (a): "A sudden jump in current would make a sudden jump in the coil's flux, and that would induce a huge EMF pushing back." Hint for (c): "The coil is copper wire. Once the current stops changing, it flows like in any 12 Ω wire." Hint for (d): "Nothing pushes harder than the 6 V cell. The coil can only push back, never add."

### Step 3 · The coil pushes back · explore

**Title:** Watching the current grow

**Scene:** As step 2 after the reveal. A slider sets the time after switch-on, 0 to 0.5 s; the curve is drawn up to that time with a dot at its end. Under the graph (`text`): "current: 0.32 A" and "coil pushes back with 2.2 V" (live). A teal arrow (`segment`) beside the coil, pointing against the current, shrinks as the back-EMF falls.

**Body:**

As the current grows, the flux through the coil grows, and by Lenz's law the coil makes an EMF that <b>opposes the change</b>: a back-EMF. At the start it pushes back with the full 6.0 V, so the current starts from zero.

As the current levels off, the change slows and the back-EMF fades: 2.2 V at 0.1 s, almost nothing by 0.5 s. A coil's own current inducing an EMF in it is <b>self-induction</b>.

**Callout (warn):** A coil fights only <b>changes</b> in current. Once the current is steady, the back-EMF is zero and the coil is just a 12 Ω piece of wire.

**Changes:** `+ time slider` · `+ back-EMF readout` · `~ curve drawn up to the chosen time`

**Metrics:** L = 1.2 H · rate = 1.8 A/s · emf = 2.2 V · E = — (live: 0 s → 5.0 A/s, 6.0 V; 0.5 s → 0.03 A/s, 0.04 V)

**Interaction:** `slider`: time after switch-on, 0–0.5 s, step 0.05 (starts at 0.1). The curve, the dot, the readouts, the arrow and the metrics update.

### Step 4 · Inductance · derive

**Title:** The rule: ε = −L ΔI/Δt

**Scene:** The circuit goes; the graph moves left (x 60–390). A dashed accent line (`plot`) touches the curve at $t = 0$, rising 0.50 A in 0.10 s, labelled "slope 5.0 A/s". Right: `panel` "Self-induction" (x 440, w 335): "Flux linkage: $N\Phi = LI$", "$\varepsilon = -\Delta(N\Phi)/\Delta t = -L\,\Delta I/\Delta t$", "$L = 6.0 \div 5.0 = 1.2$ H", "1 H = 1 V s/A", "Long coil: $L = \mu_0 N^2 A / l$".

**Body:**

The coil's flux is made by its own current, so the flux through all its turns, $N\Phi$, is proportional to the current: $N\Phi = LI$. The constant $L$ is the coil's <b>inductance</b>.

Faraday's law then gives <b>$\varepsilon = -L\,\Delta I / \Delta t$</b>. At switch-on the current grows at 5.0 A/s and the back-EMF is 6.0 V, so $L = 6.0 \div 5.0 = 1.2$ H. The unit is the <b>henry</b> (H): 1 H gives 1 V when the current changes by 1 A each second.

For a long coil, $L = \mu_0 N^2 A / l$, with $\mu_0 = 4\pi \times 10^{-7}$ T m/A. $N^2$ because every turn makes flux and every turn feels it. 1000 turns, 10 cm long, 10 cm² across, give only 12.6 mH. An iron core multiplies that hundreds of times.

**Callout (concept):** The minus sign is Lenz's law again: the induced EMF always opposes the change in current.

**Changes:** `− circuit` · `+ slope at switch-on` · `+ the rule`

**Metrics:** L = 1.2 H · rate = 5.0 A/s · emf = 6.0 V · E = —

### Step 5 · Your turn · technique

**Title:** The choke's kick

**Scene:** The tube light circuit from step 1 returns on the left (x 40–440). Right: `panel` "Find the kick" (x 470, w 305): "$L = 1.6$ H", "0.40 A drops to 0 in 1.0 ms", "$\varepsilon = L\,\Delta I / \Delta t = ?$". After the answer: "$\varepsilon = 1.6 \times 0.40 \div 0.0010$", "$\varepsilon = 640$ V" (highlighted), and "640 V kick" (tone `result`) appears beside the tube.

**Body:**

The choke has an inductance of 1.6 H and carries 0.40 A. The starter breaks the circuit, and the current falls to zero in 1.0 ms (a thousandth of a second). How big is the EMF?

After the reveal:

$\varepsilon = L\,\Delta I / \Delta t = 1.6 \times 0.40 \div 0.0010 = 640$ V. The choke fights the sudden fall in its current with a <b>640 V kick</b>, and that lights the tube. The faster the current stops, the bigger the kick.

**Callout (warn):** This is why switching off a big coil makes a spark at the switch. Electronics put a diode across relay coils to give the current a gentle way to die away.

**Changes:** `− graph` · `+ tube light circuit` · `~ (after you answer) the kick fills in`

**Metrics:** L = 1.6 H · rate = 400 A/s · emf = ? (after the answer: 640 V) · E = —

**Interaction:** `input`: "EMF, in volts". Answer 640, tolerance 5. Hint for 0.64: "1.0 ms is 0.0010 s, not 1 s. Divide by 0.0010." Hint for 4: "Multiply L by the rate: 1.6 × (0.40 ÷ 0.0010)." Hint for 230: "The kick comes from the coil, not the mains. Use $L\,\Delta I/\Delta t$." Any other answer: "Rate = 0.40 A ÷ 0.0010 s = 400 A/s. Multiply by 1.6 H."

### Step 6 · Energy in the field · derive

**Title:** Where the kick's energy was hiding

**Scene:** The circuit goes. Left: `axes` (x 60–390, y 70–330), flux linkage $N\Phi$ across (0–0.7 Wb), current up (0–0.5 A). The line $I = N\Phi / 1.6$ (`plot`). A shaded triangle (`polygon` on the frame, tone accent) under the line up to the chosen current, with a dot at its corner. Right: `panel` "Energy stored" (x 440, w 335): "Push $I$ while $N\Phi$ grows", "Work $= I \times \Delta(N\Phi)$: a thin strip", "All strips: $\tfrac12 \times I \times LI$", "$E = \tfrac12 LI^2$", and "$E = \tfrac12 \times 1.6 \times 0.40^2 = 0.128$ J" (live, highlighted). A slider sets the current, 0 to 0.40 A.

**Body:**

While the current builds up, the source must push it against the back-EMF. Each small growth in flux linkage, $\Delta(N\Phi)$, costs work $I \times \Delta(N\Phi)$: a thin strip under the line. Add the strips and you get the triangle.

Its area is $\tfrac12 \times I \times LI$, so the energy stored is <b>$E = \tfrac12 LI^2$</b>. The choke at 0.40 A holds 0.128 J in its magnetic field. When the current is cut, that energy comes back out as the kick.

**Callout (tip):** Twice the current, four times the energy: drag the slider from 0.20 A (0.032 J) to 0.40 A (0.128 J). It is the same shape as $\tfrac12 mv^2$, with $L$ in place of mass.

**Changes:** `− tube light` · `+ flux-linkage graph` · `+ current slider`

**Metrics:** L = 1.6 H · rate = — · emf = — · E = 0.128 J (live: 0.1 A → 0.008 J, 0.2 A → 0.032 J, 0.3 A → 0.072 J, 0 A → 0 J)

**Interaction:** `slider`: current 0–0.40 A, step 0.05 (starts at 0.40). The triangle, the dot, the panel's last line and E update.

### Step 7 · Two coils · explore

**Title:** Mutual inductance

**Scene:** The graph goes. Left: two coils side by side on a shared iron rod (`polygon` rect, x 90–470, y 214–226, tone muted): coil 1 (six `polygon` ellipse loops, x 110–250) and coil 2 (six loops, x 310–450). Coil 1's wires go down to a box "supply" (x 130–230, y 330–380); coil 2's go down to a meter (`circle` with "V", centre (380, 355)) with its reading under it ("reads +1.0 V", "0 V" or "−1.0 V"). A teal arrow above coil 1, labelled "current rising" (or steady, falling), is long, medium or short. Right: `panel` "M = 0.050 H" (x 500, w 275): "Coil 1: rising at 20 A/s", "$\varepsilon_2 = -M\,\Delta I_1 / \Delta t$", "Size: $0.050 \times 20 = 1.0$ V" (highlighted). A toggle: "Rising", "Steady", "Falling".

**Body:**

Put a second coil next to the first. The flux made by coil 1's current passes through coil 2 too. Change the current in coil 1, and an EMF appears in coil 2: <b>mutual induction</b>.

$\varepsilon_2 = -M\,\Delta I_1 / \Delta t$, where $M$ is the <b>mutual inductance</b>, in henries. Here $M = 0.050$ H, so 20 A/s gives 1.0 V. Steady current, no EMF. Falling current, the EMF reverses.

**Callout (insight):** This is how the transformer you met earlier works, and how a phone charges on a wireless pad. $M$ is the same both ways round, and it grows with more turns, closer coils and an iron core.

**Changes:** `− graph` · `+ two coils on an iron rod` · `+ toggle: rising, steady, falling`

**Metrics:** L = M = 0.050 H · rate = 20 A/s · emf = 1.0 V · E = — (live: steady → 0 A/s, 0 V; falling → −20 A/s, −1.0 V)

**Interaction:** `toggle`: "Rising", "Steady", "Falling" (starts at "Rising"). The current arrow, the meter reading, the panel and the metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The tube light circuit on the left (as step 5, with "640 V kick"); a `panel` "Rules" on the right.

**Body:**

- A changing current in a coil induces an EMF in the <b>same coil</b> that opposes the change: self-induction.
- <b>$\varepsilon = -L\,\Delta I/\Delta t$</b>. 1 H gives 1 V for a change of 1 A each second.
- A coil fights only changes: current in it grows and dies away gradually, and cutting it fast gives a big kick.
- A coil stores energy in its field: <b>$E = \tfrac12 LI^2$</b>.
- Two coils: $\varepsilon_2 = -M\,\Delta I_1/\Delta t$. That is the transformer.

**Callout (next):** Next: the mains current changes all the time. You will describe AC with rms values and rotating arrows, ready for coils in AC circuits.

**Changes:** `− two coils` · `+ recap card`

**Metrics:** L = 1.6 H · rate = 400 A/s · emf = 640 V · E = 0.128 J

## Recap

- Self-induction: a coil's changing current induces an EMF in itself, opposing the change.
- $\varepsilon = -L\,\Delta I/\Delta t$; inductance in henries, 1 H = 1 V s/A.
- Long coil: $L = \mu_0 N^2 A / l$; an iron core makes $L$ much bigger.
- Energy stored: $E = \tfrac12 LI^2$.
- Mutual inductance: $\varepsilon_2 = -M\,\Delta I_1/\Delta t$.

## Practice

1. The current in a 0.20 H coil rises steadily from 0 to 3.0 A in 0.10 s. What EMF is induced? — **Answer:** 6.0 V — _Why:_ $\varepsilon = L\,\Delta I/\Delta t = 0.20 \times 3.0 \div 0.10 = 6.0$ V.
2. A coil gives a back-EMF of 12 V when its current changes at 40 A/s. What is its inductance? — **Answer:** 0.30 H — _Why:_ $L = 12 \div 40 = 0.30$ H.
3. How much energy is stored in a 0.50 H coil carrying 2.0 A? — **Answer:** 1.0 J — _Why:_ $E = \tfrac12 \times 0.50 \times 2.0^2 = 1.0$ J.
4. A long coil has 500 turns, length 0.25 m and cross-section $2.0 \times 10^{-3}$ m². Find its inductance (air core). — **Answer:** 2.5 mH — _Why:_ $L = 4\pi \times 10^{-7} \times 500^2 \times 2.0 \times 10^{-3} \div 0.25 = 2.51 \times 10^{-3}$ H.
5. Two coils have $M = 0.080$ H. The current in the first falls from 5.0 A to 0 in 0.020 s. What EMF appears in the second, and why does its direction differ from when the current was switched on? — **Answer:** 20 V, reversed — _Why:_ $0.080 \times 5.0 \div 0.020 = 20$ V; the flux is now falling instead of growing, so by Lenz's law the EMF opposes the other way.

## Visuals needed

- Coil (inductor) symbol: five `arc` humps on a wire, two straight core lines above for an iron core; cell plates, switch and resistor as `segment`s; ammeter and voltmeter as `circle` + letter.
- Tube light: `polygon` rect tube, `circle` starter, `circle` "~" AC source, open `polygon` wires.
- Current-growth curve and its tangent: `axes` + `plot`; energy triangle: `polygon` on the frame.
- Two coils on an iron rod: `polygon` ellipse loops on a `rect`, as in `transformers-and-mains`.

## Next up

`alternating-current`: the mains current changes all the time; next you describe it with peak and rms values and rotating arrows (phasors).
