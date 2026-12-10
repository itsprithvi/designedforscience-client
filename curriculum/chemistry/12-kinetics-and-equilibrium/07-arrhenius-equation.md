---
id: arrhenius-equation
module: 12-kinetics-and-equilibrium
title: The Arrhenius equation
summary: A pressure cooker cooks dal in less than half the time, but not in a quarter of it. One equation says exactly how a rate constant grows with temperature, and lets you find the height of the energy hill from two measurements.
level: intermediate
minutes: 10
requires: [factors-affecting-rate, rate-equations]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# The Arrhenius equation

## Why this matters

Cooks, food scientists and drug makers all need to know how much faster a reaction goes when it is hotter: how long a medicine keeps, how fast milk spoils, how quickly dal softens in a pressure cooker. "About twice as fast every 10 °C" is only a rough guide. The Arrhenius equation gives the real answer, and turns two rate measurements into the activation energy.

## Goals

1. Use $k = A\,e^{-E_a/RT}$ to see how the rate constant grows with temperature (ticks at step 2)
2. Explain what $A$ and $e^{-E_a/RT}$ each stand for (ticks at step 3)
3. Find $E_a$ from the slope of a graph of $\ln k$ against $1/T$ (ticks at step 5)
4. Find $E_a$ from rate constants at two temperatures (ticks at step 6)

## Misconceptions this lesson fixes

- **Every reaction doubles its rate for each 10 °C** → a reaction with $E_a$ = 25 kJ/mol speeds up only × 1.4, one with 100 kJ/mol × 3.9 (step 4).
- **Reactions that are already easy speed up most when heated** → the higher the hill, the bigger the effect of temperature (step 4).
- **You can put °C into the equation** → only kelvin works; at 0 °C, 1/T would be infinite (step 7).

## Metrics (HUD)

| key  | label             | meaning                                    |
| ---- | ----------------- | ------------------------------------------ |
| T    | Temperature       | temperature of the reaction                |
| Ea   | Activation energy | height of the energy hill                  |
| k    | k compared        | rate constant compared with a cooler start |
| time | Cooking time      | time to cook the dal                       |

Checked values (python3), $R$ = 8.31 J/(mol K), $E_a$ = 50 kJ/mol: $e^{-E_a/RT}$ and $k$ compared with 20 °C: 20 °C (293 K) $E_a/RT$ = 20.5, 1.2 × 10⁻⁹, × 1; 40 °C 19.2, 4.5 × 10⁻⁹, × 3.7; 60 °C 18.1, 1.4 × 10⁻⁸, × 12 (11.8); 80 °C 17.0, 4.0 × 10⁻⁸, × 33 (32.8); 100 °C 16.1, 9.9 × 10⁻⁸, × 82 (81.8); 120 °C 15.3, 2.2 × 10⁻⁷, × 186. 20 → 30 °C: $E_a$ = 25 kJ/mol × 1.40; 50 kJ/mol × 1.97; 100 kJ/mol × 3.88. Graph: $k$ = 2.0 min⁻¹ at 20 °C; 30 °C 3.94, 40 °C 7.43, 50 °C 13.5 min⁻¹; $1000/T$ = 3.413, 3.300, 3.195, 3.096; $\ln k$ = 0.693, 1.371, 2.005, 2.600; slope = (2.600 − 0.693) ÷ (3.096 − 3.413) × 1000 = −6.02 × 10³ K = −$E_a/R$; $6017 \times 8.31$ = 50 000 J/mol. Doubling 20 → 30 °C: $1/293 - 1/303 = 1.13 \times 10^{-4}$; $E_a = 0.693 \times 8.31 \div 1.13 \times 10^{-4}$ = 51 000 J/mol (51.1 kJ/mol unrounded). With °C: $0.693 \times 8.31 \div (1/20 - 1/30)$ = 346 J/mol = 0.35 kJ/mol. Cooker: $1/373 - 1/393 = 1.36 \times 10^{-4}$; × 6017 = 0.821; $e^{0.821}$ = 2.27; 40 ÷ 2.27 = 17.6 min, about 18 min; rule of thumb × 4 → 10 min. 100 → 110 °C: × 1.52.

## Storyboard

### Step 1 · Pressure cooker · problem

**Title:** How much faster does the cooker cook?

**Scene:** Left: a pan (`glass` beaker, wide, bubbling), label "open pan: 100 °C" and above it "40 min" (`text`). Right: a pressure cooker drawn from `rect`s (body, lid, whistle weight), label "pressure cooker: 120 °C" and above it "? min" (tone `unknown`). Bottom: "Rule of thumb: × 2 per 10 °C, so 10 min?" (muted).

**Body:**

Dal takes about 40 minutes to soften in an open pan, at 100 °C. A pressure cooker raises the boiling point of water to about 120 °C. How long does it take now?

The rule of thumb from earlier says the rate doubles every 10 °C: × 4, so 10 minutes. That is too hopeful: the rule is only rough. You need the real law.

**Callout (concept):** Model: treat softening as one reaction with a typical activation energy, $E_a$ = 50 kJ/mol.

**Changes:** `+ open pan, 40 min` · `+ pressure cooker, ? min` · `+ the rule-of-thumb guess`

**Metrics:** T = 100 → 120 °C · Ea = 50 kJ/mol · k = ? · time = ?

### Step 2 · Hotter, bigger k · explore

**Title:** The rate constant climbs steeply

**Scene:** Pans go. Left: `axes` temperature 0–120 °C, "k compared with 20 °C" 0–200, with the curve $e^{-E_a/RT}$ ÷ its 20 °C value (blue) and a dot at the chosen temperature. Right: `panel` "$E_a$ = 50 kJ/mol": "T = 293 K", "$E_a \div RT$ = 20.5", "$e^{-E_a/RT}$ = 1.2 × 10⁻⁹", "k: × 1" (highlighted). Slider: 20–120 °C, step 20 (values in the checked list).

**Body:**

Collision theory says only collisions with energy at least $E_a$ can react. The fraction of collisions that hard is <b>$e^{-E_a/RT}$</b>, with T in kelvin and R = 8.31 J/(mol K). Drag the temperature up.

At 20 °C only about 1 collision in 800 million is hard enough. Each 20 °C step multiplies that fraction again, so the curve bends upward: by 120 °C, $k$ is <b>186 times</b> bigger.

**Callout (tip):** $e$ is a number, 2.718…. $e^{-x}$ shrinks very fast as $x$ grows, so a small change in $E_a/RT$ makes a big change in the fraction.

**Changes:** `− pans` · `+ graph of k against temperature` · `+ working` · `+ slider: temperature`

**Metrics:** T = 20 °C · Ea = 50 kJ/mol · k = × 1 (live: 40 °C × 3.7; 60 °C × 12; 80 °C × 33; 100 °C × 82; 120 °C × 186) · time = ?

**Interaction:** `slider`: temperature 20–120 °C, step 20. Dot, panel and metrics update.

### Step 3 · Two parts · derive

**Title:** Hit right, hit hard: the two parts of k

**Scene:** Graph and panel go. Centre: big `text` "$k = A\,e^{-E_a/RT}$" (size 40) at (400, 150). Two `segment` arrows down from $A$ and from $e^{-E_a/RT}$ to two `panel`s: left (x 60, y 230, w 320) "A": "how often particles collide", "the right way round", "barely changes with T"; right (x 420, y 230, w 320) "$e^{-E_a/RT}$": "fraction of collisions", "hard enough to react", "grows fast with T" (highlighted).

**Body:**

Collision theory says a reaction needs particles to <b>hit right</b> (the right way round) and <b>hit hard</b> (energy at least $E_a$). The rate constant is the product of the two.

$A$, the <b>frequency factor</b>, counts the collisions that come the right way round. $e^{-E_a/RT}$ is the fraction of them hard enough. Together: <b>$k = A\,e^{-E_a/RT}$</b>, the Arrhenius equation.

**Callout (concept):** Heating changes $A$ only a little. Almost all of the speed-up comes from the exponential part.

**Changes:** `− graph and panel` · `+ the Arrhenius equation` · `+ what each part means`

**Metrics:** T = any · Ea = 50 kJ/mol · k = $A\,e^{-E_a/RT}$ · time = ?

### Step 4 · Which speeds up more? · predict

**Title:** Low hill or high hill?

**Scene:** Equation and panels go. Left: `table` (x 60, y 100) "$E_a$ (kJ/mol)" | "20 → 30 °C": 25 | ?, 50 | ?, 100 | ?. Right: three bars (`rect`, from a baseline at y 370, 60 px per × 1, x 470, 570, 670) labelled 25, 50 and 100 kJ/mol, hidden until the reveal. After the reveal the table fills in "× 1.4", "× 1.97", "× 3.9" and the bars grow to those heights.

**Body:**

Three reactions have different activation energies: 25, 50 and 100 kJ/mol. Warm each one from 20 °C to 30 °C. Which one speeds up the most?

After the reveal:

<b>The one with the highest hill.</b> Comparing 30 °C with 20 °C, $k$ grows by $e^{(E_a/R)(1/293 - 1/303)}$. $E_a$ sits in the power, so doubling it squares the speed-up: 1.97 × 1.97 = 3.9.

**Callout (warn):** "Twice as fast every 10 °C" fits only reactions with $E_a$ near 50 kJ/mol. A low hill barely notices the heat; a high hill notices it a lot.

**Changes:** `− equation` · `+ table of three reactions` · `~ (after you answer) the speed-ups fill in`

**Metrics:** T = 20 → 30 °C · Ea = 25, 50, 100 kJ/mol · k = ? (after: × 1.4, × 1.97, × 3.9) · time = ?

**Interaction:** `predict`: "Warmed from 20 °C to 30 °C, which speeds up the most?" (a) "The 25 kJ/mol one: it is the easiest reaction" — hint: "An easy reaction already has plenty of hard-enough collisions. Warming it adds relatively few." (b) "All three double, by the rule of thumb" — hint: "The rule of thumb is a rough guide. The speed-up depends on how high the hill is." (c) "The 100 kJ/mol one: it has the highest hill" ✔

### Step 5 · A straight line · derive

**Title:** Take logs and the curve goes straight

**Scene:** Table and bars go. Left: `axes` "1000/T (1/K)" 3.05–3.45, "ln k" 0–3, with four dots (20, 30, 40 and 50 °C) on a straight orange line, and a slope triangle (dashed `segment`s) from the 50 °C dot to the 20 °C dot. Right: `panel` "One reaction, $k$ = 2.0 min⁻¹ at 20 °C": "$\ln k = \ln A - \dfrac{E_a}{R} \times \dfrac{1}{T}$", "a line: $y = c + mx$", "slope $= -6.02 \times 10^{3}$ K", "$E_a = 6020 \times 8.31$", "$E_a$ = 50 000 J/mol = 50 kJ/mol" (highlighted).

**Body:**

Measure $k$ at a few temperatures. Plotted against temperature, it curves. Take the natural log of both sides of $k = A\,e^{-E_a/RT}$ and you get <b>$\ln k = \ln A - \tfrac{E_a}{R} \times \tfrac{1}{T}$</b>.

That is a straight line, $y = c + mx$, with $y = \ln k$ and $x = 1/T$. Its slope is $-E_a/R$. Here the slope is −6020 K, so $E_a = 6020 \times 8.31$ = <b>50 kJ/mol</b>.

**Callout (tip):** ln undoes $e$: $\ln(e^{x}) = x$. That is why the exponential turns into a straight line.

**Changes:** `− table and bars` · `+ graph of ln k against 1/T` · `+ working`

**Metrics:** T = 20–50 °C · Ea = 50 kJ/mol · k = 2.0 → 13.5 min⁻¹ · time = ?

### Step 6 · Two temperatures · technique

**Title:** Find $E_a$ from the rule of thumb

**Scene:** Graph goes. Left: `panel` "Your turn" (x 50, y 60, w 440): "$\ln \dfrac{k_2}{k_1} = \dfrac{E_a}{R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right)$", "k doubles: $\ln 2 = 0.693$", "$T_1$ = 293 K, $T_2$ = 303 K", "$E_a$ = ? kJ/mol". After the answer: "$\dfrac{1}{293} - \dfrac{1}{303} = 1.13 \times 10^{-4}$", "$E_a = 0.693 \times 8.31 \div 1.13 \times 10^{-4}$", "$E_a$ = 51 000 J/mol = 51 kJ/mol" (highlighted). Right: two dots joined by a line on small `axes` (ln k against 1/T, no numbers), labelled "20 °C" and "30 °C".

**Body:**

You need only two points for a line. Write $\ln k$ at $T_1$ and at $T_2$ and subtract: $A$ cancels, leaving the two-temperature form on the card.

A reaction doubles its rate constant from 20 °C to 30 °C. What is its activation energy, in kJ/mol?

After the reveal:

$\ln 2 = 0.693$, and $\tfrac{1}{293} - \tfrac{1}{303} = 1.13 \times 10^{-4}$. So $E_a = 0.693 \times 8.31 \div 1.13 \times 10^{-4}$ = 51 000 J/mol, <b>about 51 kJ/mol</b>. The rule of thumb is a hidden $E_a$ of about 50 kJ/mol.

**Changes:** `− ln k graph` · `+ working` · `+ two points` · `~ (after you answer) the working fills in`

**Metrics:** T = 20 → 30 °C · Ea = ? (after: 51 kJ/mol) · k = × 2 · time = ?

**Interaction:** `input`: "$E_a$ = … kJ/mol", answer 51 (tolerance 1.5). Hints: 51 000 or 51 100 → "That is in J/mol. Divide by 1000 for kJ/mol."; 0.35 or 346 → "Use kelvin: 20 °C is 293 K and 30 °C is 303 K."; other → "Work out $1/293 - 1/303$, then $E_a = 0.693 \times 8.31 \div$ that."

### Step 7 · Back to the cooker · insight

**Title:** Why the cooker is × 2.3, not × 4

**Scene:** Working goes. Left: the open pan "100 °C: 40 min" and the pressure cooker "120 °C: 18 min" (tone `result`), smaller. Right: `panel` "$E_a$ = 50 kJ/mol" (x 400, y 60, w 380): "373 K → 393 K", "$\dfrac{1}{373} - \dfrac{1}{393} = 1.36 \times 10^{-4}$", "$6017 \times 1.36 \times 10^{-4} = 0.82$", "k: $e^{0.82}$ = × 2.27", "time: 40 ÷ 2.27 = 18 min" (highlighted).

**Body:**

Use the same formula for the cooker: 100 °C is 373 K and 120 °C is 393 K. The rate constant grows by $e^{0.82}$ = <b>× 2.27</b>, so the dal needs 40 ÷ 2.27, about <b>18 minutes</b>.

Why not × 4? What matters is the change in $1/T$. At 373 K, 10 °C changes $1/T$ less than it does at room temperature, so each 10 °C step gives only about × 1.5.

**Callout (warn):** Always put T in kelvin (add 273) and $E_a$ in J/mol, to match R = 8.31 J/(mol K). With °C, 0 °C would make $1/T$ infinite.

**Changes:** `− two-point graph` · `+ pan and cooker again` · `+ working for the cooker`

**Metrics:** T = 100 → 120 °C · Ea = 50 kJ/mol · k = × 2.27 · time = 18 min

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: big `text` "$k = A\,e^{-E_a/RT}$" (size 34) at (210, 120) and the small ln k graph from step 5 under it. Right: `panel` "Rules" (x 420, y 60, w 360): "$A$: collisions the right way round", "$e^{-E_a/RT}$: fraction hard enough", "higher $E_a$: bigger effect of heat", "slope of ln k against 1/T $= -E_a/R$", "T in K, $E_a$ in J/mol".

**Body:**

- <b>Arrhenius equation</b>: $k = A\,e^{-E_a/RT}$, with T in kelvin and R = 8.31 J/(mol K).
- $A$ counts collisions the right way round; $e^{-E_a/RT}$ is the fraction hard enough.
- The higher $E_a$, the more a rise in temperature speeds the reaction up.
- A graph of $\ln k$ against $1/T$ is a straight line with slope $-E_a/R$.
- Two temperatures: $\ln \tfrac{k_2}{k_1} = \tfrac{E_a}{R}\left(\tfrac{1}{T_1} - \tfrac{1}{T_2}\right)$.

**Callout (next):** Next: most reactions happen in several small steps. The slowest one decides the rate equation.

**Changes:** `− pan and cooker` · `+ equation and graph` · `+ rules`

**Metrics:** T = in kelvin · Ea = from the slope · k = $A\,e^{-E_a/RT}$ · time = 18 min

## Recap

- $k = A\,e^{-E_a/RT}$: $A$ is the frequency factor, $e^{-E_a/RT}$ the fraction of collisions with energy ≥ $E_a$.
- Raising T makes $k$ grow steeply; reactions with a higher $E_a$ are more sensitive to temperature.
- $\ln k = \ln A - \tfrac{E_a}{R} \cdot \tfrac{1}{T}$: plot $\ln k$ against $1/T$; slope $= -E_a/R$.
- $\ln \tfrac{k_2}{k_1} = \tfrac{E_a}{R}\left(\tfrac{1}{T_1} - \tfrac{1}{T_2}\right)$ finds $E_a$ from two temperatures.
- Use kelvin and J/mol.

## Practice

1. A reaction has $E_a$ = 60 kJ/mol. By what factor does $k$ grow from 20 °C to 40 °C? — **Answer:** about × 4.8 — _Why:_ $e^{(60\,000/8.31)(1/293 - 1/313)} = e^{1.57} = 4.83$.
2. $k$ = 1.0 × 10⁻³ s⁻¹ at 300 K and 4.0 × 10⁻³ s⁻¹ at 320 K. Find $E_a$. — **Answer:** about 55 kJ/mol — _Why:_ $E_a = 8.31 \ln 4 \div (1/300 - 1/320) = 8.31 \times 1.386 \div 2.08 \times 10^{-4} = 55\,300$ J/mol.
3. Why must T be in kelvin in the Arrhenius equation? — **Answer:** the energy of particles depends on the absolute temperature — _Why:_ at 0 °C particles still move; 1/0 would be infinite, which makes no sense.
4. Reaction X has $E_a$ = 30 kJ/mol and reaction Y has $E_a$ = 90 kJ/mol. Both are heated by 10 °C. Which speeds up more? — **Answer:** Y — _Why:_ $E_a$ is multiplied in the power, so the bigger $E_a$ gives the bigger factor.
5. A graph of $\ln k$ against $1/T$ has a slope of −1.2 × 10⁴ K. Find $E_a$. — **Answer:** about 100 kJ/mol — _Why:_ $E_a = -\text{slope} \times R = 1.2 \times 10^{4} \times 8.31 = 99\,700$ J/mol.

## Visuals needed

- `glass` beaker for the open pan; a pressure cooker from `rect`s (body, lid, weight).
- `axes` + `plot` (with a moving dot) for k against temperature; `panel` for working.
- `table` and `rect` bars for three activation energies.
- `axes`, `plot` (dots and a line) and dashed `segment`s for the ln k against 1/T graph.

## Next up

`reaction-mechanisms`: a reaction is often a chain of single collisions; the slowest step, with the highest hill, sets the rate equation.
