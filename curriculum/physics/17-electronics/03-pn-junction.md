---
id: pn-junction
module: 17-electronics
title: The p–n junction diode
summary: Join p-type and n-type silicon and a thin layer at the join builds a 0.7 V hill. Push one way and it flattens; push the other and it grows. That is a diode.
level: advanced
minutes: 10
requires: [doping, electric-potential]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# The p–n junction diode

## Why this matters

Every charger, every LED and every radio has diodes in it: little slabs of silicon that let current through one way and block it the other. Nothing moves inside them and there is no valve. This lesson shows how joining p-type to n-type silicon builds a one-way barrier, and how to use it safely in a circuit.

## Goals

1. Explain how a depletion layer forms where p-type meets n-type (ticks at step 2)
2. Describe the 0.7 V barrier and the field that makes it (ticks at step 3)
3. Tell forward bias from reverse bias and predict which conducts (ticks at step 5)
4. Read a diode's I–V curve and use the 0.7 V drop in a circuit (ticks at step 7)

## Misconceptions this lesson fixes

- **Electrons keep crossing the junction until one side runs out** → the fixed ions they leave behind build a field that stops them (step 3).
- **The diode conducts with + on the n side, because electrons come from there** → + must go to the p side; joined the other way the battery pulls carriers away and the layer widens (steps 4–5).
- **A diode is a resistor with a fixed resistance** → its current rises 10 times for every 0.06 V, so it holds about 0.7 V whatever the current (step 6).
- **A diode can go straight across a cell** → nothing would limit the current; always use a series resistor (step 7).

## Metrics (HUD)

| key     | label           | meaning                                      |
| ------- | --------------- | -------------------------------------------- |
| barrier | Barrier         | height of the potential hill at the junction |
| width   | Depletion layer | thickness of the layer with no free carriers |
| current | Current         | current through the diode                    |

Model and checks (python3): both sides doped 1 per million ($N = 5.0 \times 10^{22}$ m⁻³, as in doping). Built-in barrier 0.7 V, the textbook value for silicon (this simple model would give $0.0259 \ln(N^2/n_i^2) = 0.80$ V with $n_i = 10^{16}$ m⁻³; NCERT quotes about 0.7 V). Depletion width $W = \sqrt{2\varepsilon (0.7 - V)(2/N)/e}$ with $\varepsilon = 11.7 \times 8.854 \times 10^{-12}$ F/m: at $V = 0$, $W = 0.190$ μm ("about 0.2 μm", HUD "0.19 μm"); $V = -2$ V → 0.374 μm; $V = 0.6$ V → 0.072 μm. Average field $0.7 \div 0.2 \times 10^{-6} = 3.5 \times 10^{6}$ V/m. Diode current $I = I_s(e^{V/0.0259} - 1)$ with $I_s = 10\ \text{mA} \div e^{0.7/0.0259} = 1.83 \times 10^{-14}$ A: 0.40 V → $9.3 \times 10^{-5}$ mA, 0.50 V → 0.0044 mA, 0.55 V → 0.031 mA, 0.60 V → 0.21 mA ("0.2 mA"), 0.65 V → 1.45 mA ("1.5 mA"), 0.70 V → 10 mA, 0.71 V → 14.7 mA, 0.75 V → 69 mA. Ten times per $0.0259 \ln 10 = 0.0596$ V ("0.06 V"); per 0.1 V: $e^{0.1/0.0259} = 47.5$ ("about 50"). Reverse: $-1.8 \times 10^{-14}$ A ("practically zero"). Germanium turns on near 0.3 V. Circuit: $(5.0 - 0.7) \div 430 = 0.0100$ A = 10 mA; wrong answers $5.0 / 430 = 11.6$ mA, $0.7/430 = 1.63$ mA, 0.01 (amperes). Practice: $(9.0 - 0.7)/1000 = 8.3$ mA; $(3.0 - 0.3)/270 = 10$ mA; $1.5 \times 10 = 15$ mA (model: 14.7 mA).

## Storyboard

### Step 1 · One way only · problem

**Title:** A one-way street for current

**Scene:** Two torch circuits side by side (wires as `segment`s): left x 80–340, right x 450–710, y 140–300. Each has a cell on its left wire (long + plate on top, "+"), a bulb (`circle` with a cross) on its top wire and a diode (filled `polygon` triangle with a bar) on its bottom wire, labelled "diode". Left diode points left (the way current flows round from +): its bulb is lit (filled, tone `given`, with rays), "bulb lights" (tone `result`). Right diode points right: its bulb is dark, "bulb stays dark" (muted). Bottom: "How does the silicon know which way?" (tone `unknown`).

**Body:**

A <b>diode</b> is a tiny slab of silicon with two wires. Put one in a circuit with a cell and a torch bulb, and the bulb lights. Turn the diode round, and the bulb stays dark.

Current gets through one way only. <b>How can a slab of silicon tell one direction from the other?</b>

**Callout (concept):** In the symbol, the triangle points the way current (from + round to −) can flow. The bar marks the end where it is blocked.

**Changes:** `+ two torch circuits` · `+ a diode in each, facing opposite ways` · `+ the question`

**Metrics:** barrier = ? · width = ? · current = ?

### Step 2 · Where p meets n · explore

**Title:** Join p-type to n-type

**Scene:** Circuits go. A slab (x 100–700, y 90–210): left half p-type (`rect`, tone `blue`, faint, "p-type" above), right half n-type (tone `error`, "n-type" above), joined at x 400. In each half, 3 rows × 5 sites: a fixed ion (`counter`, r 14: "−" blue on the p side, "+" red on the n side) with its carrier beside it (a hole: dashed `circle`, tone `result`; a free electron: `counter`, tone accent). Under each half: "holes (dashed), fixed − ions" and "free electrons, fixed + ions". A time slider (0–2): at each tick, the electrons in the next column on the n side slide across onto the holes in the mirror column on the p side and both vanish; a dashed `rect` (tone `unknown`) marks the emptied layer, "depletion layer: no free carriers". Note (live): "Just joined: electrons and holes wander across." / "Electrons cross and fill holes: both vanish." / "Left behind: fixed ions, and no free carriers."

**Body:**

A diode is one crystal of silicon, doped p-type at one end and n-type at the other. Near the join, free electrons from the n side wander across and <b>fall into holes</b> on the p side. Drag the slider to watch.

Each meeting removes an electron and a hole, but the fixed ions stay. Soon a thin layer at the join has <b>no free carriers at all</b>: the <b>depletion layer</b>.

**Callout (concept):** Carriers spread out from where they are crowded to where they are scarce, like a drop of ink spreading in water. This spreading is called diffusion.

**Changes:** `− circuits` · `+ a p–n slab with ions, holes and electrons` · `+ time slider`

**Metrics:** barrier = ? · width = ? · current = 0 mA

**Interaction:** `slider`: time, 0–2 ticks (starts at 0). Electrons cross, holes and electrons vanish, the depletion layer and the note update live.

### Step 3 · The 0.7 V hill · derive

**Title:** The ions build a barrier

**Scene:** The slab at its final state (two columns emptied each side). "depletion layer" under it; a field arrow (`segment`, tone `blue`) from x 510 to 290 pointing left (n to p), "field E". Below: the potential across the slab (`plot`, tone `result`, x 100–700, y 280–390, 0 to 2.8 V up): flat at 0 V on the p side, an S-shaped rise across the layer, flat at 0.7 V on the n side. A vertical axis "potential", "0 V" at its foot, and a double-headed arrow at x 715 with "0.7 V".

**Body:**

Why don't the carriers keep crossing until none are left? The ions left behind, − on the p side and + on the n side, make an <b>electric field</b> across the depletion layer, pointing from n to p. It pushes holes back into p and electrons back into n.

Across the layer the potential rises by about <b>0.7 V</b> for silicon. A hole crossing from p to n must climb this hill. An electron, being negative, finds the climb is from n to p. Either way, this <b>barrier</b> stops the crossing.

**Callout (insight):** The layer is thin, about 0.2 μm, so the field is strong: $E = V/d = 0.7 \div (0.2 \times 10^{-6}) = 3.5 \times 10^{6}$ V/m.

**Changes:** `+ field arrow` · `+ graph of the potential across the slab`

**Metrics:** barrier = 0.7 V · width = 0.19 μm · current = 0 mA

### Step 4 · Which way round? · predict

**Title:** Connect a battery

**Scene:** The graph goes. Wires (`segment`s) run from the slab's ends out to x 60 and x 740, down to y 380 and in to a cell at x 400, drawn as two equal plates with "?" over each (tone `unknown`). "which way round?" (tone `unknown`) under the slab. After the reveal: the left plate becomes the long + plate and the right the short − plate; "forward bias: + to p" (tone `result`); the depletion layer shrinks; a current arrow (tone `blue`, pointing left along the bottom-left wire) with "current flows".

**Body:**

Now join a battery across the slab. One way round, the diode conducts; the other way, it blocks. Which way lets the current through?

After the reveal:

<b>+ to the p side.</b> The battery pushes holes in p and electrons in n towards the join. That works against the built-in field, so the hill gets lower and the depletion layer thinner. This is <b>forward bias</b>.

Joined the other way, the battery pulls both kinds of carrier away from the join: the layer widens, the hill grows, and almost nothing flows. This is <b>reverse bias</b>.

**Changes:** `− potential graph` · `+ battery with unknown ends` · `~ (after you answer) + to p, and current flows`

**Metrics:** barrier = 0.7 V · width = 0.19 μm · current = ? (after the answer: barrier = lower · width = thinner · current = flows)

**Interaction:** `predict`: "The diode conducts when the battery's + end is joined to…" Choices: (a) "the p side" ✔ (b) "the n side" (c) "either side: silicon conducts both ways" (d) "neither: the depletion layer always blocks". Hint for (b): "Then the battery pulls holes and electrons away from the join: the depletion layer grows and the hill gets higher." Hint for (c): "Pure silicon would. But the junction has a built-in hill that one way of connecting lowers and the other raises." Hint for (d): "A push the right way shrinks the layer and lowers the hill until carriers stream across."

### Step 5 · Forward and reverse · explore

**Title:** Raise and lower the hill

**Scene:** The battery loop goes. The slab with its depletion layer (half-width $120\sqrt{(0.7 - V)/0.7}$ scene units; carriers inside it hidden), "layer: 0.19 μm" under it; the potential graph below with hill height $0.7 - V$ across the same layer, its height beside the arrow. Top: "no battery" / "forward: + to p, 0.3 V" (tone `result`) / "reverse: + to n, 1.5 V" (tone `blue`). Bottom: "current: 0 mA" (bold, live).

**Body:**

Drag the battery voltage. Forward (+ to p): the hill drops by the battery's voltage and the layer thins. Reverse (+ to n): the hill grows, the layer widens, and the current stays practically zero.

Watch the current above 0.4 V: each extra 0.1 V multiplies it by about 50. Only the luckiest carriers have the energy to climb the hill, so lowering it a little lets <b>far more</b> of them over.

**Callout (insight):** Reverse current isn't exactly zero. The few minority carriers (electrons in p, holes in n) are swept across by the field, giving a tiny leak.

**Changes:** `− battery loop` · `+ potential graph with the bias added` · `+ battery voltage slider`

**Metrics:** barrier = 0.7 V · width = 0.19 μm · current = 0 mA (live: −2.0 V → 2.7 V, 0.37 μm, ≈ 0 mA; 0.5 V → 0.2 V, 0.10 μm, 0.0044 mA; 0.6 V → 0.1 V, 0.07 μm, 0.21 mA)

**Interaction:** `slider`: battery voltage, −2.0 to +0.6 V in steps of 0.1 V (starts at 0). The depletion layer, hidden carriers, the hill, the labels and the metrics update live.

### Step 6 · The I–V curve · derive

**Title:** Off, then suddenly on

**Scene:** Slab and hill go. Left: `axes` (x 90–470, y 60–360): voltage −1 to 0.8 V across (step 0.2), current 0–25 mA up (step 5). The curve $I = I_s(e^{V/0.0259} - 1)$ (`plot`, tone `result`) lying on the axis until about 0.5 V, then shooting up, with dots at 0.60, 0.65 and 0.70 V. "on near 0.7 V" by the steep part; "reverse: blocked" (tone `blue`) on the left. Right: `panel` "Silicon diode" (x 510–775): "0.60 V → 0.2 mA", "0.65 V → 1.5 mA", "0.70 V → 10 mA", "+0.06 V → current × 10" (highlighted), "reverse → practically 0".

**Body:**

Plot the current against the voltage and you get the diode's <b>I–V curve</b>. In reverse, and forward up to about 0.5 V, practically nothing flows. Then the current shoots up: near <b>0.7 V</b> a silicon diode is fully on.

Every extra 0.06 V multiplies the current by about 10. So once it is on, the voltage across a silicon diode stays close to 0.7 V whatever the current: you can treat it as a fixed <b>0.7 V drop</b>.

**Callout (insight):** Germanium, with its smaller gap, has a lower hill: a germanium diode turns on near 0.3 V.

**Changes:** `− slab and hill` · `+ current against voltage graph` · `+ readings panel`

**Metrics:** barrier = 0.7 V · width = 0.19 μm · current = 10 mA at 0.7 V

### Step 7 · Add a resistor · technique

**Title:** Always add a resistor

**Scene:** Graph and panel go. Left: a circuit (x 90–390, y 110–340): a 5.0 V cell on the left wire, a 430 Ω resistor (`rect`) on the top wire with "? V" under it (tone `unknown`), a diode on the right wire pointing down with "0.7 V" beside it, and a current arrow (tone `blue`) along the bottom with "I = ?" (tone `unknown`). Right: `panel` "Share the voltage" (x 470–775): "supply: 5.0 V", "diode (on): 0.7 V", "resistor: the rest", "I = ? mA" (highlighted). After the answer: "4.3 V" and "I = 10 mA" (tone `result`); the panel's last two lines become "resistor: 5.0 − 0.7 = 4.3 V" and "I = 4.3 V ÷ 430 Ω = 10 mA".

**Body:**

A diode that is on keeps about 0.7 V across it whatever the current, so it can't set the current itself. It is always used with a <b>resistor</b> in series. Here a 5.0 V supply drives a silicon diode through 430 Ω. What current flows, in mA?

After the reveal:

The diode takes about 0.7 V, so the resistor gets $5.0 - 0.7 = 4.3$ V. Then $I = V/R = 4.3 \div 430 = 0.010$ A, which is <b>10 mA</b>. That matches the I–V curve: at 10 mA the diode sits at 0.7 V.

**Callout (warn):** Never connect a diode straight across a cell. Nothing would limit the current: every 0.06 V more means 10 times more current, until the diode overheats.

**Changes:** `− graph` · `+ supply, resistor and diode in series` · `~ (after you answer) the voltages and current fill in`

**Metrics:** barrier = low (on) · width = thin · current = ? (after the answer: 10 mA)

**Interaction:** `input`: "Current, in mA". Answer 10, tolerance 0.2. Hint for 11.6: "You gave the resistor all 5.0 V. The diode takes 0.7 V of it first." Hint for 1.6: "0.7 V is across the diode, not the resistor. The resistor gets the rest: 5.0 − 0.7." Hint for 0.01: "That is in amperes. Give the answer in mA (1 A = 1000 mA)." Any other answer: "Resistor voltage = 5.0 − 0.7 V. Then $I = V/R$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: a small p–n slab ("p" blue, "n" red) with the dashed depletion layer, "depletion layer"; under it the diode symbol on a wire, "p (anode)" at the triangle's end and "n" at the bar's end, and "current this way only →" (tone `result`). Right: `panel` "Rules".

**Body:**

- Where p-type meets n-type, electrons fill holes and leave a <b>depletion layer</b> of fixed ions with no free carriers.
- The ions make a field and a <b>barrier</b> of about 0.7 V for silicon.
- <b>Forward bias</b> (+ to p) lowers the hill and current flows; <b>reverse bias</b> (+ to n) raises it and practically none flows.
- A silicon diode that is on keeps about <b>0.7 V</b> across it; every extra 0.06 V means 10 times the current.
- Always set the current with a <b>series resistor</b>.

**Callout (next):** Next: the mains pushes current both ways, 50 times a second. Put diodes in its path and you can turn AC into DC.

**Changes:** `− circuit` · `+ junction and diode symbol` · `+ recap card`

**Metrics:** barrier = 0.7 V · width = 0.19 μm · current = 0 mA

## Recap

- p meets n → electrons fill holes → a depletion layer of fixed ions.
- The ions' field makes a barrier of about 0.7 V (silicon).
- Forward bias (+ to p) lowers the barrier and conducts; reverse bias raises it and blocks.
- On, a silicon diode keeps about 0.7 V across it; +0.06 V gives 10 times the current.
- Always use a series resistor to set the current.

## Practice

1. Which side of a diode must be joined to the + end of a battery for current to flow? — **Answer:** the p side (the triangle end of the symbol) — _Why:_ that pushes holes and electrons towards the junction and lowers the barrier.
2. A silicon diode and a 1.0 kΩ resistor are in series across a 9.0 V battery, diode forward. What current flows? — **Answer:** 8.3 mA — _Why:_ the resistor gets $9.0 - 0.7 = 8.3$ V, so $I = 8.3 \div 1000 = 0.0083$ A.
3. The same diode is turned round (reverse bias). About how much current flows, and what happens to the depletion layer? — **Answer:** practically none; the layer gets wider — _Why:_ the battery pulls the carriers away from the junction and raises the barrier.
4. A germanium diode turns on near 0.3 V. With a 3.0 V cell and a 270 Ω resistor, what current flows? — **Answer:** 10 mA — _Why:_ $(3.0 - 0.3) \div 270 = 2.7 \div 270 = 0.010$ A.
5. A silicon diode carries 1.5 mA at 0.65 V. Roughly what current flows at 0.71 V? — **Answer:** about 15 mA — _Why:_ 0.06 V more multiplies the current by about 10: $1.5 \times 10 = 15$ mA.

## Visuals needed

- `junction` (new, for kit `physics-2d`): a p–n slab with fixed ions, holes and free electrons, a depletion layer whose width follows the bias, and carriers that cross. Until it exists: `rect`s, `counter`s (ions with − and +, electrons), dashed `circle`s (holes).
- `diode` symbol: filled `polygon` triangle and a bar `segment`, as in special-diodes; `circuit` pieces (cell plates, bulb with cross, resistor box) from `segment`, `circle`, `rect`.
- `plot`: the potential hill across the junction; `axes` + `plot` with dots: the I–V curve.
- `panel`: readings, the voltage share, recap rules.

## Next up

`rectifiers`: the mains swings both ways 50 times a second; one diode keeps only the halves that push the right way, and four diodes turn both halves the same way.
