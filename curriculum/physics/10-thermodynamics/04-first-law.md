---
id: first-law
module: 10-thermodynamics
title: 'The first law: heat, work and internal energy'
summary: A flame gives a gas 500 J of heat, but only 300 J stays inside it. Follow every joule as the gas warms up and lifts a piston, and see why a spray can goes cold.
level: intermediate
minutes: 9
requires: [thermal-equilibrium, work]
curricula: [CBSE 11, ISC 11, TN 11, A Level]
---

# The first law: heat, work and internal energy

## Why this matters

Every car engine, every steam turbine and every pressure cooker does the same thing: it heats a gas, and the gas pushes on something. Some of the energy the gas takes in comes back out as work; the rest warms the gas. Keeping track of every joule gives one rule, the first law of thermodynamics, which is energy conservation for anything that can be heated or pushed.

## Goals

1. Predict that part of the heat given to a gas leaves it as work (ticks at step 2)
2. Write the first law, $Q = \Delta U + W$, and use it (ticks at step 3)
3. Show that heating and pushing both change a gas's internal energy (ticks at step 4)
4. Find the change in internal energy of an ideal gas from its temperature change (ticks at step 5)
5. Use the signs of $Q$ and $W$ correctly when a gas is squeezed or cooled (ticks at step 7)

## Misconceptions this lesson fixes

- **All the heat given to a gas stays in it** → 200 J of the 500 J leaves as work when the gas lifts the piston (step 2).
- **The same heat always gives the same temperature rise** → with the piston locked, 300 J warms the gas by 200 K; with it free, it takes 500 J (step 4).
- **Only heating can warm a gas** → pushing the piston in, with no heat at all, warms it by the same 200 K (step 4).
- **A spray can goes cold because cold gas comes out, or because it is emptier** → the gas does work pushing the spray out and pays for it from its own internal energy (step 6).
- **Work done on a gas counts as positive $W$** → in $Q = \Delta U + W$, $W$ is the work done by the gas, so squeezing it makes $W$ negative (step 7).

## Metrics (HUD)

| key | label       | meaning                                                 |
| --- | ----------- | ------------------------------------------------------- |
| Q   | Heat in     | heat that flows into the gas (negative if it flows out) |
| W   | Work by gas | work the gas does on the piston (negative if squeezed)  |
| dU  | Change in U | change in the gas's internal energy, $\Delta U$         |
| T   | Temperature | temperature of the gas, in K                            |

Checked values (python3). Helium in a cylinder with a piston of area 100 cm² (0.0100 m²), at 100 kPa: the gas pushes up with $100\,000 \times 0.0100 = 1000$ N. Start: 30 cm of gas = 3.0 L at 300 K, so $nR = pV \div T = 100\,000 \times 0.0030 \div 300 = 1.0$ J/K ($n = 0.12$ mol). Heated with the piston free (pressure stays 100 kPa) to 500 K: volume $3.0 \times 500 \div 300 = 5.0$ L, so the piston rises 20 cm. Work $= 1000 \times 0.20 = 200$ J. Helium: $\Delta U = \tfrac32 nR\,\Delta T = 1.5 \times 1.0 \times 200 = 300$ J. Heat $Q = 300 + 200 = 500$ J. Piston locked: 3.0 L, $p = 1.0 \times 500 \div 0.0030 = 166\,700$ Pa (167 kPa), $Q = 300$ J. Pushed in with no heat (helium, $TV^{2/3}$ fixed): $V = 3.0 \times (300 \div 500)^{1.5} = 1.39$ L (13.9 cm), $p = 500 \div 0.001394 = 358\,600$ Pa (359 kPa), work done on the gas 300 J, so $W = -300$ J. Step 7: $Q = -150$ J, $W = -400$ J, $\Delta U = -150 + 400 = +250$ J, $\Delta T = 250 \div 1.5 = 167$ K, $300 \to 467$ K. Practice: 350 J; 0 J and 400 J; +300 J; $1.5 \times 0.50 \times 8.31 \times 100 = 623$ J; $600 \div (1.5 \times 2.0 \times 8.31) = 24.1$ K.

## Storyboard

### Step 1 · Heat a gas · problem

**Title:** Where do the flame's 500 J go?

**Scene:** Left: an upright cylinder (`polygon`, open at the top, walls x 90–250, y 70–360, tone `muted`) standing over a flame (three `polygon` triangles, tone `error`, y 368–405, label "flame"). Inside, helium (`rect`, tone `blue`, light fill) up to a piston (`rect`, tone `accent`) at 30 cm (5 units per cm, top of the gas at y 210), with a load block (`rect`, tone `muted`) on top of it. Eight helium atoms (`counter`, r 7, tone `blue`) with short motion arrows (`segment`, arrow). A dashed outline (`rect`, dashed, tone `unknown`) of the piston 20 cm higher, with a double arrow (`segment`, both ends) labelled "20 cm". Readings to the right of the cylinder: "T = 300 K", "V = 3.0 L". Right: a `panel` (x 420, w 350) titled "The gas": "Helium: 3.0 L at 300 K", "Flame gives: $Q = 500$ J", "Pushes the piston up 20 cm", "Ends at 5.0 L and 500 K", "Stays in the gas: ? J" (highlighted).

**Body:**

A cylinder holds 3.0 L of helium at 300 K, under a piston that can slide up and down. A flame gives the gas <b>500 J</b> of heat. The gas warms to 500 K and pushes the piston up 20 cm.

The energy in a gas's particles is its <b>internal energy</b>, $U$. How much of the 500 J ends up there?

**Callout (concept):** From Module 04: internal energy is the kinetic and potential energy of all the particles. Heat is energy that flows because of a temperature difference.

**Changes:** `+ cylinder of helium over a flame` · `+ piston and its end position` · `+ the question`

**Metrics:** Q = 500 J · W = ? · dU = ? · T = 300 K → 500 K

### Step 2 · Where it goes · predict

**Title:** Does all the heat stay in the gas?

**Scene:** As step 1, with the panel replaced by the question `text` "Flame: 500 J in" / "Gas: ΔU = ? J". After the reveal the piston slides up to 50 cm (top of the gas at y 110), the dashed outline goes, the atoms spread out and their arrows grow, and on the right three energy bars (`rect`, filled, 0.6 units per J): "heat in: $Q = 500$ J" (tone `error`, x 430–730, y 170), and under it, side by side, $\Delta U = 300$ J (tone `accent`, x 430–610, labelled "stays in the gas") and $W = 200$ J (tone `blue`, x 610–730, labelled "leaves as work").

**Body:**

The flame gives the gas 500 J. By how much does the gas's internal energy go up?

After the reveal:

<b>Only 300 J.</b> The gas pushes the piston and its load up, and doing that takes energy: 200 J leaves the gas as <b>work</b>. Only the other 300 J stays inside as internal energy.

Energy is never lost or made. It goes in as heat and splits two ways.

**Changes:** `~ the question` · `~ (after you answer) piston rises 20 cm` · `+ (after you answer) energy bars: 500 J = 300 J + 200 J`

**Metrics:** Q = 500 J · W = ? · dU = ? · T = 300 K (after the answer: W = 200 J · dU = 300 J · T = 500 K)

**Interaction:** `predict`: "The flame gives the gas 500 J of heat. Its internal energy goes up by…" Choices: (a) "500 J: all the heat stays in the gas" (b) "less than 500 J, because the gas does work lifting the piston" ✔ (c) "nothing, because a gas that expands stays at the same temperature". Hint for (a): "The gas lifts the piston and its load. Lifting something takes energy. Where does it come from?" Hint for (c): "The thermometer says 300 K → 500 K. The atoms are faster, so the internal energy has gone up."

### Step 3 · Count the joules · derive

**Title:** The first law: $Q = \Delta U + W$

**Scene:** The cylinder stays at 50 cm with the double arrow "20 cm" beside the piston and a force arrow (`segment`, arrow, tone `blue`) up on the piston, labelled "push: 1000 N". Right: the energy bars move up (y 60). Under them a `panel` (x 420, y 205, w 350) titled "Follow every joule": "Work: $W = F \times d$", "$= 1000\ \text{N} \times 0.20\ \text{m} = 200\ \text{J}$", "Heat in = stays + goes out", "$Q = \Delta U + W$" (highlighted), "$500 = \Delta U + 200$, so $\Delta U = 300\ \text{J}$".

**Body:**

The gas presses on the piston with 100 kPa on 100 cm², a force of 1000 N. Moving it 0.20 m, the gas does work $W = F \times d = 1000 \times 0.20 = 200$ J.

The heat in, $Q$, must all go somewhere: into the gas as $\Delta U$, or out as work $W$. So <b>$Q = \Delta U + W$</b>. This is the <b>first law of thermodynamics</b>: energy conservation for a gas.

**Callout (concept):** $\Delta$ (delta) means "change in". $\Delta U$ is the internal energy at the end minus the internal energy at the start.

**Changes:** `+ force on the piston` · `~ energy bars move up` · `+ the first-law working`

**Metrics:** Q = 500 J · W = 200 J · dU = 300 J · T = 500 K

### Step 4 · Heat or push · explore

**Title:** Three ways to warm the same gas by 200 K

**Scene:** The cylinder on the left, drawn for the case picked. Right: `text` "300 K → 500 K in every case" (tone `result`) at the top, a `panel` (x 420, y 100, w 350) titled with the case: "Heat in: $Q = …$", "Work by gas: $W = …$", "$\Delta U = Q - W = 300$ J" (highlighted), and a one-line note under it ("All the heat stays inside", "200 J leaves as work", "Your push does 300 J on the gas"). Readings beside the cylinder: "T", "V" and "p". A `toggle` picks the case:

- **Piston locked:** two pins (`rect`, tone `error`) hold the piston at 30 cm; flame on. 3.0 L, 167 kPa. Q = 300 J, W = 0 J.
- **Piston free:** the piston rises to 50 cm; flame on. 5.0 L, 100 kPa. Q = 500 J, W = 200 J.
- **Pushed, no heat:** no flame; the cylinder is wrapped (thick `rect` walls, tone `muted`, label "wrapped: no heat"); a push arrow (`segment`, arrow, tone `accent`) on the load, labelled "you push", and the piston moves down to 13.9 cm. 1.4 L, 359 kPa. Q = 0 J, W = −300 J.

**Body:**

Switch between the cases. Each one takes the helium from 300 K to 500 K, so each one gives it the same <b>$\Delta U = 300$ J</b>.

Locked, the gas can't move the piston, so all 300 J of heat stays inside. Free, it needs 500 J, because 200 J leaves as work. Pushed, no heat goes in at all: <b>your push does 300 J of work on the gas</b>, and that warms it.

**Callout (insight):** The gas can't tell where its energy came from. Heat and work are two ways of moving energy in or out. Once it is inside, it is all internal energy.

**Changes:** `+ three cases to switch between` · `~ cylinder, readings and working follow the case`

**Metrics:** Q = 500 J · W = 200 J · dU = 300 J · T = 500 K (locked: Q = 300 J · W = 0 J; pushed: Q = 0 J · W = −300 J)

**Interaction:** `toggle`: "Piston locked", "Piston free" (starts here), "Pushed, no heat". The cylinder, readings, panel and metrics change.

### Step 5 · Why 300 J? · derive

**Title:** The internal energy of an ideal gas

**Scene:** The cylinder back in the free case at 50 cm (500 K). Right: a `panel` (x 412, y 50, w 360) titled "Helium's internal energy": "One atom: average KE $= \tfrac32 kT$", "$N$ atoms: $U = \tfrac32 NkT = \tfrac32 nRT$", "$nR = \frac{pV}{T} = \frac{100\,000 \times 0.0030}{300} = 1.0$ J/K", "$\Delta U = \tfrac32 nR\,\Delta T = \tfrac32 \times 1.0 \times 200$", "$= 300\ \text{J}$ ✓" (highlighted).

**Body:**

From the last lesson: an atom's average kinetic energy is $\tfrac32 kT$. Ideal gas atoms don't pull on each other, so they have no potential energy. Add up all $N$ atoms: <b>$U = \tfrac32 NkT = \tfrac32 nRT$</b>, since $Nk = nR$.

So an ideal gas's internal energy depends <b>only on its temperature</b>. For this helium, $\Delta U = \tfrac32 \times 1.0 \times 200 = 300$ J, whichever way it was warmed.

**Callout (concept):** Helium atoms only fly about. The molecules in air are pairs of atoms that also spin, which stores more energy: for air, $U = \tfrac52 nRT$.

**Changes:** `~ cylinder: piston free` · `+ the working for U`

**Metrics:** Q = 500 J · W = 200 J · dU = 300 J · T = 500 K

### Step 6 · A cold spray can · predict

**Title:** Why does a spray can get cold?

**Scene:** The cylinder and panel go. Left: a spray can (`rect` body x 110–210, y 190–400, tone `muted`; cap and nozzle `rect`s on top) with gas inside (`rect`, tone `blue`, light fill) and a few atoms (`counter`). A fan of spray (`polygon`, tone `blue`, light) from the nozzle to the right (x 214–360). A finger (`counter`, tone `accent`) on the nozzle. Right: `text` "Spray for 10 s:" / "the can feels cold. Why?". After the reveal: arrows on the gas pushing the spray out (`segment`, arrow, tone `blue`) and a `panel` (x 380, w 390) titled "First law": "Too fast for heat to flow: $Q \approx 0$", "Gas pushes the spray out: $W > 0$", "$\Delta U = Q - W < 0$" (highlighted), "Less internal energy: colder".

**Body:**

Hold down the button of a spray can (deodorant, or a can of air for cleaning keyboards) for 10 seconds. The can gets cold in your hand, although nothing inside was cold to begin with. Why?

After the reveal:

The gas inside expands and <b>pushes the spray out</b> against the air outside. That is work done by the gas, so $W$ is positive.

It happens too fast for much heat to flow in from your hand: $Q \approx 0$. So $\Delta U = Q - W$ is negative. The gas <b>pays for the work with its own internal energy</b>, and it cools. In most real cans some of the gas is stored as a liquid, which boils to refill the space; boiling takes in energy too, so the can cools even more.

**Changes:** `− cylinder and panel` · `+ spray can` · `~ (after you answer) the first law for the can`

**Metrics:** Q ≈ 0 J · W = ? · dU = ? · T = ? (after the answer: W > 0 · dU < 0 · T = falls)

**Interaction:** `predict`: "The can gets cold because…" Choices: (a) "the gas does work pushing the spray out, using its own internal energy" ✔ (b) "the can is emptier, and less gas means a lower temperature" (c) "cold gas flows out and leaves the can cold too". Hint for (b): "A half-empty can left on a shelf is at room temperature. It is the spraying that cools it." Hint for (c): "The gas went in at room temperature. Nothing called cold flows. Ask where the gas's energy went."

### Step 7 · Watch the signs · technique

**Title:** Squeeze the gas while heat leaks out

**Scene:** The spray can goes. The cylinder returns with no flame; a push arrow (`segment`, arrow, tone `accent`) on the load labelled "400 J of work on the gas", the piston at 20 cm, and three red arrows (`segment`, arrow, tone `error`) pointing out of the walls, labelled "150 J of heat out". Right: a `panel` (x 420, w 350) titled "Signs": "Heat flows out: $Q = -150$ J", "Work on the gas: $W = -400$ J", "$\Delta U = Q - W$", "$= -150 - (-400) = ?$" (highlighted). After the reveal the last line reads "$= -150 + 400 = +250$ J" and the temperature reading "467 K" appears.

**Body:**

You push the piston in, doing <b>400 J of work on the gas</b>. At the same time 150 J of heat leaks out through the walls. What is $\Delta U$, in joules?

After the reveal:

<b>$\Delta U = +250$ J.</b> Your 400 J goes in, 150 J leaks out, and 250 J stays. With $nR = 1.0$ J/K, $\Delta T = 250 \div 1.5 = 167$ K, so the helium warms from 300 K to 467 K.

**Callout (warn):** In $Q = \Delta U + W$, $W$ is the work done <b>by</b> the gas. Squeeze the gas and $W$ is negative; let heat out and $Q$ is negative. Some books write $\Delta U = Q + W$ with $W$ done <b>on</b> the gas: same physics, opposite sign for $W$.

**Changes:** `− spray can` · `+ cylinder being squeezed, losing heat` · `+ signs working`

**Metrics:** Q = −150 J · W = −400 J · dU = ? · T = 300 K (after the answer: dU = +250 J · T = 467 K)

**Interaction:** `input`: "ΔU = ? J", answer 250. Hint for 550: "Heat leaks out, so $Q$ is negative: $Q = -150$ J." Hint for −550: "You did work on the gas, so $W = -400$ J, and $-(-400) = +400$." Hint for −250: "Check both signs: $\Delta U = -150 - (-400)$." Other answers: "Start from $\Delta U = Q - W$ with $Q = -150$ and $W = -400$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The cylinder in the free case at 50 cm (500 K) with the energy bars above a `panel` (x 420, w 350) titled "Rules": "$Q = \Delta U + W$", "$Q$: heat into the gas", "$W$: work done by the gas", "Heat or work: both change $U$", "Ideal gas: $U = \tfrac32 nRT$ (helium)".

**Body:**

- The <b>first law</b>: heat in = rise in internal energy + work done by the gas, <b>$Q = \Delta U + W$</b>. It is energy conservation.
- Heat a gas that can expand and part of the heat leaves as work: 500 J in, 200 J out, 300 J stays.
- Heating and pushing both change internal energy. The gas can't tell which.
- An ideal gas's internal energy depends only on its temperature: $U = \tfrac32 nRT$ for helium, $\tfrac52 nRT$ for air.
- Signs: $Q < 0$ when heat leaves; $W < 0$ when the gas is squeezed.

**Callout (next):** Next: draw a gas's pressure against its volume, and see the work as an area.

**Changes:** `− signs working` · `+ energy bars` · `+ recap card`

**Metrics:** Q = 500 J · W = 200 J · dU = 300 J · T = 500 K

## Recap

- First law of thermodynamics: $Q = \Delta U + W$, with $W$ the work done by the gas.
- Heat given to a gas that expands splits into internal energy and work.
- Heat and work are two ways of moving energy; both change internal energy.
- Ideal gas: $U$ depends only on $T$; $\Delta U = \tfrac32 nR\,\Delta T$ for a gas of single atoms like helium.
- A gas that does work with no heat flowing in cools down (a spray can); one that is squeezed warms up.

## Practice

1. A gas takes in 600 J of heat and does 250 J of work pushing a piston. What is the change in its internal energy? — **Answer:** +350 J — _Why:_ $\Delta U = Q - W = 600 - 250 = 350$ J.
2. 400 J of heat goes into gas in a sealed steel tin that can't change shape. How much work does the gas do, and what is $\Delta U$? — **Answer:** $W = 0$, $\Delta U = +400$ J — _Why:_ nothing moves, so no work is done; all the heat stays: $\Delta U = 400 - 0$.
3. You squeeze a gas, doing 500 J of work on it, while 200 J of heat leaks out. What is $\Delta U$? — **Answer:** +300 J — _Why:_ $Q = -200$ J and $W = -500$ J, so $\Delta U = -200 - (-500) = +300$ J.
4. 0.50 mol of helium is warmed from 300 K to 400 K. By how much does its internal energy rise? — **Answer:** about 623 J — _Why:_ $\Delta U = \tfrac32 nR\,\Delta T = 1.5 \times 0.50 \times 8.31 \times 100 = 623$ J.
5. A party balloon holds 2.0 mol of helium. Sunlight gives it 1000 J of heat, and as it swells it does 400 J of work pushing the air aside. By how much does its temperature rise? — **Answer:** about 24 K — _Why:_ $\Delta U = 1000 - 400 = 600$ J; $\Delta T = \frac{600}{1.5 \times 2.0 \times 8.31} = 24.1$ K.

## Visuals needed

- Upright cylinder: an open `polygon` (walls and floor), a gas `rect` whose top follows the piston, a piston `rect` with a load `rect` on it, helium atoms (`counter`) with motion `segment`s that grow with temperature; a flame of three `polygon` triangles under it; pins (`rect`) to lock the piston; thick wall `rect`s for "wrapped".
- Energy bars: filled `rect`s 0.6 units per joule, for heat in, $\Delta U$ and $W$.
- Force and push arrows (`segment`, arrow); heat-leak arrows out of the walls.
- Spray can: `rect` body, cap and nozzle; spray fan `polygon`; finger `counter`.
- `panel`: the first-law working, the cases, the signs and the rules.

## Next up

`thermodynamic-processes`: the work done by a gas becomes the area under its path on a pressure–volume graph, and the first law tells you the heat in slow and fast squeezes.
