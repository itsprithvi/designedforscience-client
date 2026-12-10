---
id: transistors
module: 17-electronics
title: 'Transistors: switches and amplifiers'
summary: A light sensor can only give a couple of milliamperes, but the garden lamp needs 100 mA. A transistor lets the tiny current control the big one.
level: advanced
minutes: 10
requires: [pn-junction]
curricula: [ISC 12, TN 12]
---

# Transistors: switches and amplifiers

## Why this matters

A garden lamp that switches itself on at dusk, a microphone signal made loud enough to fill a hall, and the billions of switches inside every phone all use the same device: the transistor. In it, a tiny current controls a much bigger one. Two p–n junctions, back to back, explain how.

## Goals

1. Describe an n–p–n transistor as an emitter, a thin base and a collector (ticks at step 2)
2. Explain why almost all the electrons from the emitter reach the collector (ticks at step 3)
3. Use $I_C = \beta I_B$ and $I_E = I_B + I_C$ (ticks at step 4)
4. Use a transistor as a switch, off or fully on (ticks at step 6)
5. Explain how a transistor amplifies a small signal, and where the energy comes from (ticks at step 7)

## Misconceptions this lesson fixes

- **The current splits evenly, or goes to the nearest + connection** → only about 1 electron in 100 leaves through the base; the rest cross the thin base into the collector (step 3).
- **More base current always means more collector current** → once the lamp's resistance limits the current to 100 mA, extra base current changes nothing (step 5).
- **A transistor makes extra energy** → the big current comes from the 9 V supply; the small base current only controls it, like a hand on a tap (step 7).
- **An amplifier can make any signal bigger** → a wiggle too big hits off and fully on, and its tops and bottoms are cut off (step 7).

## Metrics (HUD)

| key  | label             | meaning                                             |
| ---- | ----------------- | --------------------------------------------------- |
| ib   | Base current      | current into the base, $I_B$, in mA                 |
| ic   | Collector current | current through the collector, $I_C$, in mA         |
| gain | Current gain      | $\beta = I_C / I_B$ while the transistor is between |

Constants and checks (python): current gain $\beta = 100$, so 100 of every 101 electrons from the emitter reach the collector ($100/101 = 0.990$, "about 99 in 100"). Step 4: $I_B = 0.5$ mA → $I_C = 50$ mA, $I_E = 50.5$ mA. Lamp circuit: 9 V supply, 90 Ω lamp, so the most current is $9/90 = 0.1$ A = 100 mA (model: ignore the about 0.2 V left across a fully-on transistor, which would make it 98 mA). Full on from $I_B = 100/100 = 1.0$ mA. Slider $I_B$ 0–1.5 mA in 0.1 mA steps: $I_C = 100 I_B$ up to 1.0 mA, then 100 mA; voltage across the lamp $= 90 \times I_C$: 0.5 mA → 4.5 V. Night lamp: 9 V across a 4.7 kΩ resistor in series with an LDR, base joined between them. Day, LDR 200 Ω: base at $9 \times 200 / 4900 = 0.37$ V, below 0.7 V, so off. Night, LDR 100 kΩ: base held at 0.7 V; current through 4.7 kΩ $= (9 - 0.7)/4700 = 1.77$ mA, LDR takes $0.7/100\,000 = 0.007$ mA, so $I_B = 1.76 ≈ 1.8$ mA, more than the 1.0 mA needed: fully on. Swapped (practice 5): day base $9 \times 4700/4900 = 8.6$ V (on), night $9 \times 4700/104\,700 = 0.40$ V (off). Amplifier: $I_B = 0.5$ mA $\pm a$, $I_C = 50 \pm 100a$ mA, clipped at 0 and 100 mA when $a > 0.5$ mA. Practice: $150 \times 0.2 = 30$ mA, $I_E = 30.2$ mA; $40/0.25 = 160$; $20 - 0.2 = 19.8$ mA, $19.8/0.2 = 99$.

## Storyboard

### Step 1 · A garden lamp · problem

**Title:** Can a tiny current switch on a big one?

**Scene:** Left: a light sensor (`circle` with two arrows pointing in, "light sensor") and under it "can give under 2 mA" with a thin current arrow (`segment`, width 2). Right: a lamp (`circle` with a cross, x 640) and under it "needs 100 mA" with a thick arrow (width 8). Between them a box (`rect`, dashed, tone `unknown`) with "?" in it. Bottom: `text` "How can a tiny current control a big one?" (tone `unknown`).

**Body:**

A garden lamp should switch itself on at dusk. A light sensor can tell when it gets dark, but the current it can give is tiny: under 2 mA. The lamp needs 100 mA, more than 50 times as much.

<b>How can a tiny current switch on, or even control, a much bigger one?</b> The answer sits in every phone and computer, billions of times over.

**Callout (concept):** 1 mA (milliampere) is a thousandth of an ampere: $1\ \text{mA} = 0.001$ A.

**Changes:** `+ light sensor and lamp` · `+ their currents` · `+ the question`

**Metrics:** ib = ? · ic = ? · gain = ?

### Step 2 · Two junctions · insight

**Title:** A sandwich of n, p and n

**Scene:** Sensor and lamp go. Three blocks side by side (y 150–250): the emitter (`polygon` rectangle, x 90–250, tone `blue`, faint), the base (x 250–290, tone `accent`) and the collector (x 290–480, tone `blue`, faint), labelled above "emitter (n)", "base (p)", "collector (n)". Wires: E to the left (x 40–90), C to the right (x 480–530), B down from the base (x 270, y 250–320), each with its letter and its voltage: "E, 0 V", "C, 9 V", "B, 0.7 V". Under them: "the base is thin and lightly doped". Right: the circuit symbol (`circle` r 45 at (665, 200), a base bar, a collector line and an emitter line with an arrow), with B, C, E and "circuit symbol" under it.

**Body:**

A <b>transistor</b> (here an n–p–n type) is a sandwich: an n-type <b>emitter</b>, a very thin p-type <b>base</b>, and an n-type <b>collector</b>. It has two p–n junctions, back to back.

The base is 0.7 V above the emitter, so the emitter–base junction is forward biased and conducts. The collector is at 9 V, so the base–collector junction is reverse biased: on its own, it would block.

**Callout (concept):** The emitter is heavily doped, so it has plenty of free electrons to send. The base is thin and lightly doped, so it has few holes.

**Changes:** `− sensor and lamp` · `+ n–p–n sandwich with its three wires` · `+ circuit symbol`

**Metrics:** ib = ? · ic = ? · gain = ?

### Step 3 · Where do they go? · predict

**Title:** 100 electrons enter the base

**Scene:** The symbol goes; the sandwich stays. Twelve electrons (`counter`s) in the emitter, at the edge of the base. Right: "Out of 100 electrons:" and two `card`s (x 560–760, y 150 and 250): "base wire: ?" and "collector: ?". After the reveal: eleven electrons slide across into the collector and one slides down the base wire; the cards flip to "base wire: about 1" (tone `accent`) and "collector: about 99" (tone `result`).

**Body:**

Electrons pour from the emitter into the base. The base wire is the + connection right next to them. Out of every 100 electrons that enter the base, how many leave through the base wire?

After the reveal:

<b>Only about 1 in 100 leaves through the base.</b> The base is so thin, with so few holes, that almost every electron reaches the base–collector junction before it meets a hole or the base wire.

There, the junction's electric field sweeps it across into the collector. So the collector current is about 99 times the base current.

**Changes:** `− symbol` · `+ electrons arriving from the emitter` · `~ (after you answer) the electrons move and the cards turn over`

**Metrics:** ib = ? · ic = ? · gain = ?

**Interaction:** `predict`: "Of 100 electrons entering the base…" Choices: (a) "about 50 leave by the base wire: the current splits evenly" (b) "all 100 leave by the base wire: it is the nearest + connection" (c) "about 1 leaves by the base wire; 99 cross into the collector" ✔. Hint for (a): "The two ways out are not alike. The base is very thin, and the collector junction is right next door." Hint for (b): "Most electrons cross the thin base before they ever reach its wire or one of its few holes."

### Step 4 · Current gain · derive

**Title:** A small current controls one 100 times bigger

**Scene:** Cards go; the sandwich and electrons stay. Right: `panel` (x 558–775) "The currents": "$\beta = I_C / I_B \approx 100$", "$I_B = 0.5$ mA", "$I_C = 100 \times 0.5 = 50$ mA", "$I_E = I_B + I_C = 50.5$ mA". Small labels on the wires: "$I_E$" (left), "$I_B$" (base), "$I_C$" (right).

**Body:**

Call the base current $I_B$ and the collector current $I_C$. Their ratio is the transistor's <b>current gain</b>, $\beta$ (beta): here about 100. So $I_C = \beta I_B$.

Every electron leaves by one of the two wires, so the emitter current is the sum: $I_E = I_B + I_C$. Feed 0.5 mA into the base and 50 mA flows through the collector. <b>The small current controls the big one.</b>

**Callout (tip):** Real transistors have $\beta$ anywhere from about 50 to 500, and it varies from one to the next. Good circuits are designed not to depend on its exact value.

**Changes:** `− cards` · `+ the three currents` · `+ working panel`

**Metrics:** ib = 0.5 mA · ic = 50 mA · gain = 100

### Step 5 · Turn up the base · explore

**Title:** Off, in between, fully on

**Scene:** The sandwich goes. Left: a circuit: "+9 V" at the top (230, 45), a lamp (`circle` with a cross, at (230, 130), "lamp, 90 Ω"), the transistor symbol (`circle` r 38 at (214, 260)), and an earth symbol "0 V" below. An arrow into the base labelled "$I_B$" with its value. The collector current is written beside the wire, and the lamp's glow follows it. Right: `axes` (x 400–740, y 70–330): base current 0–1.5 mA across, collector current 0–120 mA up; a `plot` that rises along $I_C = 100\,I_B$ and turns flat at 100 mA; a `point` at the slider. Under the graph, the state: "off", "in between: $I_C = 100\,I_B$" or "fully on: the lamp limits it to 100 mA".

**Body:**

Now the transistor drives a lamp from a 9 V supply. Drag the base current. With no base current, it is <b>off</b>: no collector current. In between, the collector current follows $I_C = 100\,I_B$.

At 1.0 mA it stops rising: the 90 Ω lamp allows at most $9 \div 90 = 0.1$ A = 100 mA. The transistor is now <b>fully on</b>, like a closed switch, and more base current changes nothing.

**Callout (concept):** A fully-on transistor still keeps about 0.2 V across it; we ignore that here. Switches use only off and fully on. Amplifiers work in between.

**Changes:** `− sandwich` · `+ transistor driving a lamp` · `+ graph of collector current against base current` · `+ base current slider`

**Metrics:** ib = 0.5 mA · ic = 50 mA · gain = 100 (live: 1.0 mA and above, ic = 100 mA and gain = "fully on")

**Interaction:** `slider`: base current, 0–1.5 mA in steps of 0.1 mA (starts at 0.5 mA). The point, the lamp, the labels, the state and the metrics update live.

### Step 6 · Night lamp · explore

**Title:** A switch that knows when it's dark

**Scene:** Graph goes; the transistor and lamp move right (symbol at (300, 260)). A "+9 V" rail along the top (y 60). Left branch at x 100: a 4.7 kΩ resistor (`rect`, vertical) from the rail down to a junction dot at (100, 230), then the LDR (`rect` with two arrows pointing in) down to the "0 V" rail (y 390). A wire from the junction dot to the base. The resistor's and LDR's values beside them. Right: `panel` (x 450–775).

- **Day:** LDR "200 Ω"; lamp dark. Panel "Day": "LDR: 200 Ω", "base at 0.37 V", "below 0.7 V: no $I_B$", "lamp off".
- **Night:** LDR "100 kΩ"; lamp lit. Panel "Night": "LDR: 100 kΩ", "$I_B \approx 1.8$ mA", "more than 1.0 mA", "fully on: lamp lit".

**Body:**

Here the light sensor is an <b>LDR</b> (light-dependent resistor): its resistance is low in light and high in the dark. It shares the 9 V with a 4.7 kΩ resistor, and the base is joined between them.

In daylight the LDR holds the base at only 0.37 V. The base–emitter junction needs about 0.7 V to conduct, so the lamp stays off. At night, the current through the 4.7 kΩ resistor flows into the base instead, and switches the transistor fully on. Switch between day and night.

**Callout (insight):** This is the transistor as a <b>switch</b>: only off or fully on. A phone's chip uses billions of tiny transistors as switches.

**Changes:** `− graph` · `+ LDR and resistor sharing the 9 V` · `+ day / night switch`

**Metrics:** ib = 0 mA · ic = 0 mA · gain = 100 (night: ib = 1.8 mA · ic = 100 mA · gain = fully on)

**Interaction:** `toggle`: "Day", "Night" (starts on Day). The LDR value, the lamp, the panel and the metrics update.

### Step 7 · Amplifier · explore

**Title:** A small wiggle becomes a big one

**Scene:** Circuit goes. Two graphs, one above the other (x 90–500): top, "base current (mA)" 0–1.5 against time; bottom, "collector current (mA)" 0–150 against time ("time" under it). Each shows a wave over two cycles: top $0.5 + a\sin$, bottom the collector current, $100\times$ it, cut flat at 0 and 100 mA. A dashed line at 100 mA, "fully on". Right: `panel` (x 540–775) "input: 0.5 ± 0.2 mA", "output: 50 ± 20 mA", "100 times bigger"; when the wiggle is bigger than 0.5 mA the last line becomes "too big: cut off" (highlighted).

**Body:**

Set the base current to 0.5 mA, halfway, and add a small wiggle, like the signal from a microphone. Drag the size of the wiggle.

The collector current copies the wiggle <b>100 times bigger</b>: an <b>amplifier</b>. Make the wiggle bigger than 0.5 mA and the output hits off and fully on. Its tops and bottoms are cut off, and music would sound harsh.

**Callout (warn):** A transistor doesn't create energy. The big current comes from the 9 V supply; the small base current only controls how much flows, like a hand on a tap.

**Changes:** `− night-lamp circuit` · `+ input and output graphs` · `+ wiggle slider`

**Metrics:** ib = 0.5 ± 0.2 mA · ic = 50 ± 20 mA · gain = 100 (live: ib = 0.5 ± a mA, ic = 50 ± 100a mA; above 0.5 mA, ic = "cut off")

**Interaction:** `slider`: wiggle size, 0–0.8 mA in steps of 0.1 mA (starts at 0.2 mA). Both waves, the panel and the metrics update live.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the transistor symbol, large, with B, C, E, and under it "$I_C = \beta I_B$" and "$I_E = I_B + I_C$". Right: a `panel` of rules.

**Body:**

- A <b>transistor</b> is an n–p–n sandwich: emitter, thin base, collector.
- About 99 in 100 electrons from the emitter cross the base into the collector, so $I_C = \beta I_B$ with $\beta \approx 100$, and $I_E = I_B + I_C$.
- As a <b>switch</b> it is off or fully on; as an <b>amplifier</b> it works in between and copies a small signal, bigger.
- The energy comes from the supply; the base current only controls it.

**Callout (next):** Next: join transistor switches together and they can make decisions: AND, OR and NOT. That is how a computer works things out.

**Changes:** `− graphs` · `+ transistor symbol with the two rules` · `+ recap card`

**Metrics:** ib = 0.5 mA · ic = 50 mA · gain = 100

## Recap

- n–p–n transistor: emitter, very thin base, collector; two junctions back to back.
- $I_C = \beta I_B$ ($\beta$ about 100); $I_E = I_B + I_C$.
- Off: no base current. Fully on: the load limits the current. In between: amplifier.
- Switch: an LDR and a resistor can switch a lamp on at dusk.
- Amplifier: a small wiggle in $I_B$ becomes a wiggle $\beta$ times bigger in $I_C$; too big and it is cut off.

## Practice

1. A transistor has $\beta = 150$. The base current is 0.2 mA. What are the collector and emitter currents? — **Answer:** 30 mA and 30.2 mA — _Why:_ $I_C = 150 \times 0.2 = 30$ mA; $I_E = 0.2 + 30 = 30.2$ mA.
2. A collector current of 40 mA needs a base current of 0.25 mA. What is $\beta$? — **Answer:** 160 — _Why:_ $\beta = I_C / I_B = 40 / 0.25 = 160$.
3. The emitter current is 20 mA and the base current is 0.2 mA. Find $I_C$ and $\beta$. — **Answer:** 19.8 mA; 99 — _Why:_ $I_C = I_E - I_B = 20 - 0.2 = 19.8$ mA; $\beta = 19.8 / 0.2 = 99$.
4. A transistor with $\beta = 100$ drives a 90 Ω lamp from 9 V. What is the smallest base current that switches it fully on? — **Answer:** 1.0 mA — _Why:_ the most current the lamp allows is $9/90 = 0.1$ A = 100 mA; $I_B = 100/100 = 1.0$ mA.
5. In the night lamp, someone swaps the LDR and the 4.7 kΩ resistor. What happens? — **Answer:** the lamp is on in the day and off at night — _Why:_ in daylight the LDR (200 Ω) is now at the top, so the base sits at about $9 \times 4700/4900 = 8.6$ V, well above 0.7 V; at night it is $9 \times 4700/104\,700 = 0.40$ V, too low.

## Visuals needed

- `transistor` (new, for `physics-2d`): a circle with a base bar, a collector line and an emitter arrow (as in `logic-gates`). Until it exists: `circle` and `segment`s.
- `circuit` pieces: lamp, resistor, LDR (resistor box with arrows in), earth symbol, rails. From `segment`, `rect`, `circle`, as in `emf-and-internal-resistance`.
- n–p–n sandwich: three `polygon` rectangles with electron `counter`s that slide between steps.
- `card`: two result cards that flip after the prediction.
- `axes` + `plot` + `point`: collector current against base current; input and output waves against time.
- `panel`: working, day/night readings, recap rules.

## Next up

`logic-gates`: a transistor used as a switch makes a NOT gate, and switches in series and in parallel make AND and OR, the building blocks of every computer.
