---
id: electrode-potentials
module: 13-ionic-and-electrochemistry
title: Electrode potentials and E°cell
summary: A voltmeter always needs two connections, so how can one half-cell have a voltage? Measure every half-cell against one reference and predict any cell's voltage before you build it.
level: intermediate
minutes: 10
requires: [galvanic-cells]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Electrode potentials and E°cell

## Why this matters

The zinc–copper cell gives 1.10 V and magnesium–copper gives 2.71 V. Building every possible pair to find out is slow. Give each half-cell one number, measured against an agreed zero, and you can predict the voltage of any cell, and whether a reaction will go at all, with one subtraction.

## Goals

1. Describe the standard hydrogen electrode and standard electrode potential (ticks at step 2)
2. Use the electrochemical series to compare how easily species gain or lose electrons (ticks at step 3)
3. Calculate $E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$ (ticks at step 5)
4. Predict whether a redox reaction goes from the sign of $E^\circ_{cell}$ (ticks at step 6)

## Misconceptions this lesson fixes

- **A single half-cell has a voltage you can measure on its own** → a voltmeter always measures a difference, so a reference is needed (step 1).
- **Add the two electrode potentials** → $E^\circ_{cell}$ is the gap: cathode minus anode (step 4).
- **Double $E^\circ$ when you double a half-equation** → a voltage is a push on each electron, not an amount (step 5).
- **A negative $E^\circ$ means the half-cell doesn't work** → it means the metal gives electrons more easily than hydrogen (step 3).

## Metrics (HUD)

| key  | label            | meaning                                         |
| ---- | ---------------- | ----------------------------------------------- |
| zn   | $E^\circ$ zinc   | standard electrode potential of $\ce{Zn^2+/Zn}$ |
| cu   | $E^\circ$ copper | standard electrode potential of $\ce{Cu^2+/Cu}$ |
| cell | $E^\circ_{cell}$ | the cell's standard voltage                     |

Values used (V, 25 °C): $\ce{Li+/Li}$ −3.04, $\ce{Mg^2+/Mg}$ −2.37, $\ce{Zn^2+/Zn}$ −0.76, $\ce{Fe^2+/Fe}$ −0.44, $\ce{H+/H2}$ 0.00, $\ce{Cu^2+/Cu}$ +0.34, $\ce{Ag+/Ag}$ +0.80. Scale: 110 px per volt, $y = 70 + (0.80 - E^\circ) \times 110$ above −0.9 V and $y = 290 + (-2.20 - E^\circ) \times 110$ below −2.2 V (the empty stretch between is cut out with a break mark, so close values don't collide). Checks: Zn–Cu $0.34 - (-0.76) = 1.10$ (as measured in galvanic-cells); Mg–Cu 2.71; Fe–Cu 0.78; Cu–Ag $0.80 - 0.34 = 0.46$; Cu left, H right $0.00 - 0.34 = -0.34$; Li–Cu $0.34 - (-3.04) = 3.38$, $3.38 / 1.10 = 3.1$ ("about three times"); Zn left, Li right $-3.04 - (-0.76) = -2.28$; Zn–Ag 1.56. Practice: Mg–Zn $-0.76 - (-2.37) = 1.61$; Fe + $\ce{Cu^2+}$ $+0.78$; Ag + $\ce{H+}$ $-0.80$; X = −1.66 V, X–Cu $0.34 + 1.66 = 2.00$ V.

## Storyboard

### Step 1 · One half-cell · problem

**Title:** Can you measure one half-cell on its own?

**Scene:** Left: one zinc half-cell (`glass` beaker, base (200, 350), zinc `rect`), labelled "zinc" / "$\ce{ZnSO4(aq)}$". A wire runs up to a voltmeter (`circle` "V" at (400, 100)) reading "? V" (tone `unknown`); the meter's second lead hangs loose, ending at (500, 220) above "to where?" (tone `unknown`). Right: a `table` (x 570, y 140) of last lesson's cells: Mg–Cu 2.71 V, Zn–Cu 1.10 V, Fe–Cu 0.78 V.

**Body:**

Last lesson, the zinc–copper cell gave 1.10 V and magnesium–copper gave 2.71 V. It would be handy to give each half-cell its own number, then work out any cell without building it.

But a voltmeter has two leads. It always measures a <b>difference</b> between two points. Where would the second lead go?

**Callout (concept):** It is like the height of a hill: you can only measure how high it is above something else, usually sea level.

**Changes:** `+ a zinc half-cell` · `+ a voltmeter with one lead loose` · `+ last lesson's voltages`

**Metrics:** zn = ? · cu = ? · cell = ?

### Step 2 · Hydrogen zero · explore

**Title:** Measure against a standard hydrogen electrode

**Scene:** The table goes. Right: a standard hydrogen electrode (`glass` beaker, base (600, 350)): a platinum strip (`rect`, tone `muted`) inside an open-bottomed glass hood (outlined `rect`), hydrogen bubbles (small blue `counter`s) and an arrow of gas in labelled "$\ce{H2}$, 1 bar"; labels "platinum in $\ce{H2}$" / "1 mol/dm³ $\ce{H+}$". The loose lead joins it; a salt bridge joins the beakers; under the bridge the result (tone `result`). Toggle "Half-cell": zinc / copper. Zinc: reading 0.76 V, zinc "−", hydrogen "+", electrons flow left to right, "$E^\circ = -0.76$ V". Copper (copper strip, blue solution): reading 0.34 V, copper "+", hydrogen "−", electrons flow right to left, "$E^\circ = +0.34$ V".

**Body:**

Chemists chose one half-cell as the zero: hydrogen gas bubbling over platinum in 1 mol/dm³ acid, at 25 °C. This <b>standard hydrogen electrode</b> is given 0.00 V by agreement.

Connect another half-cell to it and the voltmeter reads that half-cell's <b>standard electrode potential</b>, $E^\circ$. Zinc is the negative side, so $E^\circ = -0.76$ V. Copper is the positive side, so $E^\circ = +0.34$ V.

**Callout (tip):** Standard means 25 °C (298 K), solutions at 1 mol/dm³ and gases at 1 bar (about 1 atmosphere). Change any of these and the potential changes too.

**Changes:** `+ a standard hydrogen electrode` · `+ salt bridge and voltmeter` · `+ half-cell switch`

**Metrics:** zn = −0.76 V · cu = ? (live: +0.34 V) · cell = ?

**Interaction:** `toggle` "Half-cell": zinc / copper. The left half-cell, reading, signs, electron arrow, result and metrics update.

### Step 3 · The series · insight

**Title:** Line up the electrode potentials

**Scene:** The cell goes. Left: a vertical scale (`segment`s at x 260, broken with a zigzag between −0.9 and −2.2 V, where no half-cell sits) with a tick for each half-cell, 110 px per volt; the value at x 240 (anchor end) and the reduction half-equation at x 280 (anchor start): $\ce{Ag+ + e- <=> Ag}$ +0.80, $\ce{Cu^2+ + 2e- <=> Cu}$ +0.34, $\ce{2H+ + 2e- <=> H2}$ 0.00, $\ce{Fe^2+ + 2e- <=> Fe}$ −0.44, $\ce{Zn^2+ + 2e- <=> Zn}$ −0.76, $\ce{Mg^2+ + 2e- <=> Mg}$ −2.37, $\ce{Li+ + e- <=> Li}$ −3.04. Right: a `panel` (x 500, y 90, w 275): "top: ions take electrons", "bottom: metals give them", "order = reactivity series".

**Body:**

Measure each half-cell against hydrogen and line them up. Every value is written for the half-equation as a <b>reduction</b>: ions gaining electrons.

At the bottom, lithium at −3.04 V gives its electrons away most easily. At the top, silver ions take electrons most easily. This is the <b>electrochemical series</b>, and it matches the reactivity series you already know.

**Callout (concept):** A more negative $E^\circ$ means a stronger push to lose electrons. A more positive $E^\circ$ means a stronger pull to gain them.

**Changes:** `− the cell` · `+ seven half-cells on a scale of $E^\circ$` · `+ what the order means`

**Metrics:** zn = −0.76 V · cu = +0.34 V · cell = ?

### Step 4 · Daniell again · predict

**Title:** Predict the zinc–copper voltage

**Scene:** The scale stays; zinc and copper turn `accent` with a dot on their ticks, the rest muted. The panel: "$E^\circ$ copper: +0.34 V", "$E^\circ$ zinc: −0.76 V", "$E^\circ_{cell} = \ ?$". After the reveal: "$E^\circ_{cell} = (+0.34) - (-0.76)$", "$= 1.10$ V, as measured" (highlighted).

**Body:**

Zinc is −0.76 V and copper is +0.34 V. What voltage should the zinc–copper cell give?

After the reveal:

<b>1.10 V</b>, the value the meter showed. Take the positive electrode's value minus the negative electrode's: $(+0.34) - (-0.76) = 1.10$ V.

In symbols: $E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$. The cathode is the half-cell higher up the series.

**Callout (insight):** A positive $E^\circ_{cell}$ means the reaction goes by itself, as written. Here zinc really does reduce copper ions.

**Changes:** `~ zinc and copper highlighted` · `+ the question` · `~ (after you answer) the working`

**Metrics:** zn = −0.76 V · cu = +0.34 V · cell = ? (after: +1.10 V)

**Interaction:** `predict`: "E°cell for Zn | Zn²⁺ || Cu²⁺ | Cu?" Choices: (a) "1.10 V" ✔ (b) "−0.42 V" (c) "0.42 V" (d) "−1.10 V". Hint for (b): "You added the two values. The meter reads the gap between them: subtract." Hint for (c): "Watch the signs: 0.34 − (−0.76) = 0.34 + 0.76." Hint for (d): "Right way round: cathode minus anode, and copper is the cathode."

### Step 5 · Why subtract · derive

**Title:** The voltage is the gap on the ladder

**Scene:** A double-headed arrow (`segment`, tone `result`, x 140) spans from zinc's rung to copper's, labelled "1.10 V". The panel: "gap = higher − lower", "$(+0.34) - (-0.76) = 1.10$ V" (highlighted), "silver and copper:", "$0.80 - 0.34 = 0.46$ V".

**Body:**

Think of the series as a ladder of voltages. Copper's rung is at +0.34 V and zinc's at −0.76 V. The voltmeter reads the <b>distance between the rungs</b>, like the distance between two points on a number line: higher minus lower.

That is why the hydrogen zero cancels out. Measure from any zero you like: the gap stays 1.10 V.

**Callout (warn):** Never multiply $E^\circ$ by the numbers in the balanced equation. For $\ce{Cu + 2Ag+ -> Cu^2+ + 2Ag}$, $E^\circ_{cell} = 0.80 - 0.34 = 0.46$ V, not $2 \times 0.80 - 0.34$. A voltage is a push on each electron, not an amount.

**Changes:** `+ the gap between zinc and copper` · `~ the working: higher minus lower`

**Metrics:** zn = −0.76 V · cu = +0.34 V · cell = +1.10 V

### Step 6 · Any pair · explore

**Title:** Pick any two half-cells

**Scene:** Two sliders choose a left and a right half-cell (1 Li, 2 Mg, 3 Zn, 4 Fe, 5 H₂, 6 Cu, 7 Ag; start 3 and 6). Both chosen rungs turn `accent`, the gap arrow spans them with its size, and the panel reads e.g. "left: Zn, −0.76 V", "right: Cu, +0.34 V", "$E^\circ_{cell} = 0.34 - (-0.76)$", "$= +1.10$ V", and (highlighted) "positive: goes as written", "negative: runs backwards" or "zero: no push either way".

**Body:**

Choose a left half-cell (the one you guess is the anode) and a right half-cell. The working uses $E^\circ_{cell} = E^\circ_{right} - E^\circ_{left}$.

If $E^\circ_{cell}$ is positive, the cell works as written. If it is negative, the reaction runs the other way: swap the half-cells. Try copper on the left and hydrogen on the right: −0.34 V, which is why copper doesn't fizz in dilute acid.

**Callout (tip):** The half-cell lower in the series is always the anode, the negative electrode.

**Changes:** `~ any two half-cells highlighted` · `+ the gap between them` · `+ two half-cell sliders`

**Metrics:** zn = −0.76 V · cu = +0.34 V · cell = +1.10 V (live)

**Interaction:** `slider` "Left half-cell" 1–7 (start 3) and "Right half-cell" 1–7 (start 6). Highlights, gap arrow, working, verdict and cell metric update.

### Step 7 · Lithium · technique

**Title:** Why lithium makes powerful cells

**Scene:** Lithium and copper highlighted. The panel: "$E^\circ$ lithium: −3.04 V", "$E^\circ$ copper: +0.34 V", "$E^\circ_{cell} = \ ?$". After the answer: the long gap arrow labelled "3.38 V" appears, and the panel ends "$E^\circ_{cell} = 0.34 - (-3.04)$", "$= 3.38$ V" (highlighted).

**Body:**

Lithium sits at the very bottom of the series, at −3.04 V. Work out $E^\circ_{cell}$ for a lithium half-cell joined to a copper half-cell.

After the reveal:

<b>3.38 V</b>: $0.34 - (-3.04) = 3.38$ V, about three times the zinc–copper cell. The bigger the gap on the ladder, the bigger the voltage.

That is why phones and laptops use lithium: one lithium cell does the work of two or three zinc ones.

**Callout (tip):** Lithium reacts with water, so real lithium cells contain no water at all. You'll see how in the last lesson of this module.

**Changes:** `~ lithium and copper highlighted` · `+ the question` · `~ (after you answer) the gap and the working`

**Metrics:** zn = −0.76 V · cu = +0.34 V · cell = ? (after: +3.38 V)

**Interaction:** `input`: "E°cell = ? V" Answer 3.38, tolerance 0.01. Hint for −2.7 or 2.7: "You added. Subtract: right minus left, $0.34 - (-3.04)$." Hint for −3.38: "Copper is the cathode (higher up), so it goes first: $0.34 - (-3.04)$." Other: "Higher minus lower: $0.34 - (-3.04)$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The scale stays with element symbols in place of the half-equations, nothing highlighted. Right: a `panel` "Rules" (x 340, y 80, w 430): "$E^\circ$: against hydrogen, 0.00 V", "written as reductions", "more negative: gives electrons", "$E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$", "positive $E^\circ_{cell}$: it goes".

**Body:**

<ul class="takeaways"><li>A half-cell's <b>standard electrode potential</b> $E^\circ$ is measured against the standard hydrogen electrode, 0.00 V, at 25 °C, 1 mol/dm³ and 1 bar.</li><li>$E^\circ$ values are written for reductions. The more negative, the more easily the metal gives away electrons.</li><li>The <b>electrochemical series</b> follows the reactivity series.</li><li>$E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$: the gap between the two rungs. Never multiply $E^\circ$ by equation numbers.</li><li>A positive $E^\circ_{cell}$ means the reaction goes by itself.</li></ul>

**Callout (next):** Next: push electrons the other way with a power supply, and split compounds with electricity.

**Changes:** `~ the scale shows symbols only` · `+ recap card`

**Metrics:** zn = −0.76 V · cu = +0.34 V · cell = +1.10 V

## Recap

- $E^\circ$: measured against the standard hydrogen electrode (0.00 V) under standard conditions.
- Electrochemical series: more negative $E^\circ$ gives electrons more easily.
- $E^\circ_{cell} = E^\circ_{cathode} - E^\circ_{anode}$; don't multiply $E^\circ$.
- Positive $E^\circ_{cell}$: the reaction goes as written.

## Practice

1. Find $E^\circ_{cell}$ for $\ce{Zn(s)} \mid \ce{Zn^2+(aq)} \parallel \ce{Ag+(aq)} \mid \ce{Ag(s)}$. — **Answer:** 1.56 V — _Why:_ $0.80 - (-0.76) = 1.56$ V.
2. A cell is made from magnesium and zinc half-cells. Which is the anode, and what is $E^\circ_{cell}$? — **Answer:** magnesium; 1.61 V — _Why:_ magnesium is lower (−2.37 V); $-0.76 - (-2.37) = 1.61$ V.
3. Will an iron nail react with copper sulfate solution? — **Answer:** yes — _Why:_ iron anode, copper cathode: $0.34 - (-0.44) = +0.78$ V, positive.
4. Will silver react with dilute acid to give hydrogen? — **Answer:** no — _Why:_ silver as anode, hydrogen as cathode: $0.00 - 0.80 = -0.80$ V, negative.
5. A half-cell X joined to the standard hydrogen electrode reads 1.66 V, with X negative. Find $E^\circ$ for X, and the voltage of an X–copper cell. — **Answer:** −1.66 V; 2.00 V — _Why:_ X is 1.66 V below hydrogen; $0.34 - (-1.66) = 2.00$ V.

## Visuals needed

- Half-cells and salt bridge as in `galvanic-cells`; the standard hydrogen electrode adds an outlined `rect` hood, a platinum `rect`, bubble `counter`s and a gas arrow.
- Vertical scale of $E^\circ$ from `segment` ticks and `text` labels; highlighted rungs get a `counter` dot; a double-headed `segment` arrow shows the gap.
- `panel` for each working; two-control `slider` for any pair.

## Next up

`electrolysis`: uses a power supply to push electrons the other way, forcing reactions with a negative $E^\circ_{cell}$.
