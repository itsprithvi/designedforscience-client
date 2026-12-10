---
id: galvanic-cells
module: 13-ionic-and-electrochemistry
title: Galvanic cells: electricity from a reaction
summary: Zinc in copper sulfate only gets warm. Put the two halves in separate beakers, join them with a wire, and the same reaction pushes a current.
level: intermediate
minutes: 10
requires: [balancing-redox, reactivity-series]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Galvanic cells: electricity from a reaction

## Why this matters

Zinc dropped into copper sulfate solution reacts, but all the energy is wasted as a little warmth. Separate the two half-reactions, join them with a wire, and the same reaction drives a current through a voltmeter. Every battery in a torch, phone or car works this way.

## Goals

1. Explain how separating two half-reactions makes a current (ticks at step 2)
2. Name the anode and cathode and write their half-equations (ticks at step 4)
3. Explain why a salt bridge is needed (ticks at step 5)
4. Write a cell in cell notation (ticks at step 6)

## Misconceptions this lesson fixes

- **Electrons flow from the less reactive metal** → they leave the more reactive zinc (step 3).
- **Electrons travel through the solution and the salt bridge** → only through the wire; ions carry the current in the liquids (step 5).
- **The salt bridge is only there to complete the wire** → it keeps both solutions electrically neutral (step 5).
- **Any two metals give the same voltage** → the further apart in the reactivity series, the bigger the voltage (step 7).

## Metrics (HUD)

| key  | label          | meaning                               |
| ---- | -------------- | ------------------------------------- |
| v    | Voltage        | the voltmeter reading                 |
| flow | Electrons flow | which way electrons go along the wire |
| zn   | Zinc electrode | what happens to the zinc              |

Checks: $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$ (Zn 1, Cu 1; charge +2 = +2). Half-equations: $\ce{Zn -> Zn^2+ + 2e-}$ ($0 = +2 - 2$), $\ce{Cu^2+ + 2e- -> Cu}$ ($+2 - 2 = 0$). Meter readings (standard values, the same ones the next lesson uses): Mg–Cu $0.34 - (-2.37) = 2.71$ V; Zn–Cu $0.34 - (-0.76) = 1.10$ V; Fe–Cu $0.34 - (-0.44) = 0.78$ V; Cu–Cu 0.00 V. Daniell cell: 1836. Practice: $0.654 \div 65.4 = 0.0100$ mol Zn = mol Cu; $0.0100 \times 63.5 = 0.635$ g.

## Storyboard

### Step 1 · Wasted heat · problem

**Title:** Same reaction: heat or electricity?

**Scene:** Left: a beaker (`glass`, base (200, 340)) of blue copper sulfate solution with a zinc strip (`rect`, tone `muted`) and brown copper specks (`counter`s, tone `accent`) on it; label "zinc in copper sulfate: it gets warm". Right: $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$ (size 26, (570, 110)), "electrons jump straight across", "the energy comes out as heat" (muted), "through a wire instead?" (tone `unknown`).

**Body:**

Drop zinc into blue copper sulfate solution. The zinc turns brown with copper, the blue fades, and the beaker gets warm: $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$.

Electrons pass straight from zinc atoms to copper ions where they touch, so the energy comes out as heat. Could you make those electrons travel through a wire and do work on the way?

**Callout (tip):** Copper sulfate is harmful if swallowed and irritates eyes: wear goggles and wash your hands afterwards.

**Changes:** `+ zinc in copper sulfate` · `+ the reaction` · `+ the question`

**Metrics:** v = ? · flow = ? · zn = ?

### Step 2 · Two beakers · explore

**Title:** Separate the halves, then join them

**Scene:** The single beaker becomes two (`glass` beakers, base y 350, x 200 and 600, 160 × 150): left, a zinc strip (`rect`) in clear zinc sulfate solution; right, a copper strip (`rect`, tone `accent`) in blue copper sulfate. Labels under each: "zinc" / "$\ce{ZnSO4(aq)}$", "copper" / "$\ce{CuSO4(aq)}$". A wire (`segment`s) from each strip up to y 100, through a voltmeter (`circle` "V" at (400, 100)); the reading above it. Toggle "Salt bridge": out / in. In: an upside-down U of thick grey `segment`s dips into both liquids, labelled "salt bridge", and the reading goes from "0.00 V" (muted) to "1.10 V" (tone `result`).

**Body:**

Put zinc in zinc sulfate solution and copper in copper sulfate solution, in separate beakers. Join the metals with a wire through a voltmeter. Then dip in a <b>salt bridge</b>: a tube of salt solution joining the two liquids.

Without the bridge, nothing flows. With it, the meter reads <b>1.10 V</b>. This is a <b>galvanic cell</b> (also called a voltaic cell): a redox reaction that pushes electrons round a circuit.

**Callout (concept):** This zinc–copper cell is the Daniell cell, invented in 1836 and used to power the first telegraphs.

**Changes:** `− the single beaker` · `+ two half-cells, a wire and a voltmeter` · `+ salt bridge switch`

**Metrics:** v = 0.00 V (live: 1.10 V with the bridge in) · flow = ? · zn = ?

**Interaction:** `toggle` "Salt bridge": out / in. The bridge appears and the reading and v metric change.

### Step 3 · Which way? · predict

**Title:** Which way do the electrons flow?

**Scene:** The cell with the bridge in, 1.10 V; "electrons: which way? ?" (tone `unknown`) under the wire. After the reveal: blue arrows labelled "$\ce{e-}$" along the wire from zinc to copper, "−" by the zinc and "+" by the copper.

**Body:**

The meter shows a current. Which way do electrons travel along the wire?

After the reveal:

<b>From zinc to copper.</b> Zinc is higher in the reactivity series: its atoms give up electrons more readily. They flow through the wire to the copper, where copper ions pick them up.

Electrons leave the zinc, so zinc is the <b>negative</b> electrode; copper is the <b>positive</b> one.

**Callout (insight):** The more reactive metal is always the electron source, the negative electrode, of a galvanic cell.

**Changes:** `~ the salt bridge stays in` · `~ (after you answer) electron arrows and + and − signs`

**Metrics:** v = 1.10 V · flow = ? (after: Zn → Cu) · zn = ?

**Interaction:** `predict`: "Electrons flow along the wire…" Choices: (a) "from zinc to copper" ✔ (b) "from copper to zinc" (c) "both ways equally". Hint for (b): "Copper is less reactive: copper atoms hold on to their electrons. It's copper ions that take electrons." Hint for (c): "Then the meter would read 0. One metal gives up electrons more readily than the other."

### Step 4 · Anode and cathode · derive

**Title:** Oxidation at one electrode, reduction at the other

**Scene:** The same cell with arrows. The zinc strip narrows (30 → 22) and the copper strip widens (30 → 38). Under each beaker the labels become the half-equation and its name: "$\ce{Zn -> Zn^2+ + 2e-}$" / "anode: oxidation"; "$\ce{Cu^2+ + 2e- -> Cu}$" / "cathode: reduction" (names in tone `accent`).

**Body:**

At the zinc, atoms lose electrons and dissolve: $\ce{Zn -> Zn^2+ + 2e-}$. The electrode where <b>oxidation</b> happens is the <b>anode</b>. The zinc slowly gets thinner.

At the copper, ions from the solution gain those electrons: $\ce{Cu^2+ + 2e- -> Cu}$. The electrode where <b>reduction</b> happens is the <b>cathode</b>. Copper builds up and the blue fades. Add the halves and you get $\ce{Zn + Cu^2+ -> Zn^2+ + Cu}$, the reaction from step 1.

**Callout (tip):** Name electrodes by what happens there: the anode is where oxidation happens and the cathode is where reduction happens, in every kind of cell.

**Changes:** `~ the zinc gets thinner, the copper thicker` · `+ a half-equation under each beaker` · `+ the names anode and cathode`

**Metrics:** v = 1.10 V · flow = Zn → Cu · zn = gets thinner

### Step 5 · Salt bridge · explore

**Title:** Why the salt bridge is needed

**Scene:** The strips and labels return to normal. Along the bridge: two small "$\ce{K+}$" `counter`s (tone `teal`) and two "$\ce{NO3-}$" `counter`s (tone `accent`), mixed. Toggle "Time": at the start / after a while. After a while: the nitrate ions have drifted towards the zinc end and the potassium ions towards the copper end, with an arrow in each colour under the bridge.

**Body:**

As zinc dissolves, the left beaker fills with extra $\ce{Zn^2+}$ ions. As copper ions leave the right beaker, $\ce{SO4^2-}$ ions are left over. Without help, the charges would build up and stop the flow within moments.

The salt bridge holds potassium nitrate. Its $\ce{NO3-}$ ions drift towards the zinc side and its $\ce{K+}$ ions towards the copper side, keeping both liquids neutral. <b>Ions</b> carry the current through the solutions; <b>electrons</b> carry it through the wire.

**Callout (warn):** Electrons never swim through the solution or the salt bridge. They travel only through the metal wire. In the liquids, the current is carried by moving ions.

**Changes:** `− the half-equations` · `+ potassium and nitrate ions in the bridge` · `+ time switch`

**Metrics:** v = 1.10 V · flow = Zn → Cu · zn = gets thinner

**Interaction:** `toggle` "Time": at the start / after a while. The ions in the bridge drift to opposite ends.

### Step 6 · Cell notation · technique

**Title:** Writing a cell in one line

**Scene:** The drawing goes. Top: $\ce{Zn(s)} \mid \ce{Zn^2+(aq)} \parallel \ce{Cu^2+(aq)} \mid \ce{Cu(s)}$ (size 30, y 90). Below: a `table` (x 170, y 160): part / means; left end / anode: oxidation, −; | / a metal meets its solution; || / the salt bridge; right end / cathode: reduction, +.

**Body:**

Drawing the whole cell takes time, so chemists write it in one line. The anode goes on the left, the cathode on the right.

A single line, |, is where a metal meets its solution. The double line, ||, is the salt bridge. Read left to right, it follows the electrons' story: zinc loses them, copper ions gain them.

**Callout (tip):** The order is always: anode metal | its ions || cathode ions | cathode metal.

**Changes:** `− the drawing of the cell` · `+ cell notation` · `+ what each part means`

**Metrics:** v = 1.10 V · flow = left → right · zn = anode

### Step 7 · Other metals · explore

**Title:** Swap the zinc for another metal

**Scene:** The cell returns with its arrows. Toggle "Left metal": magnesium / zinc / iron / copper. The left strip, its labels ("magnesium" / "$\ce{MgSO4(aq)}$" and so on) and the reading change: 2.71 V, 1.10 V, 0.78 V, 0.00 V. With copper on both sides the left liquid turns blue and the arrows and signs disappear.

**Body:**

Keep the copper half-cell and change the other metal. Try each one and watch the meter.

The further apart the two metals are in the reactivity series, the <b>bigger the voltage</b>. Copper against copper gives nothing: there is no difference to push the electrons.

**Callout (concept):** Each half-cell has its own push on electrons. The voltage measures the difference between the two pushes. The next lesson puts a number on each one.

**Changes:** `− the cell notation` · `+ the cell again` · `+ metal switch`

**Metrics:** v = 1.10 V (live: 2.71, 1.10, 0.78, 0.00 V) · flow = Zn → Cu (live: Mg → Cu, Fe → Cu, none) · zn = ?

**Interaction:** `toggle` "Left metal": magnesium / zinc / iron / copper. The strip, labels, reading, arrows and metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The cell goes. A `panel` "Rules" (x 150, y 60, w 500): "two halves apart: electrons take the wire", "anode: oxidation (−, more reactive metal)", "cathode: reduction (+)", "salt bridge: ions keep both sides neutral", "further apart in the series: more volts". Below: the cell notation (size 26, y 340).

**Body:**

<ul class="takeaways"><li>A <b>galvanic cell</b> keeps the two halves of a redox reaction apart, so electrons must flow through a wire.</li><li>The <b>anode</b> is where oxidation happens; in a galvanic cell it is the negative electrode, the more reactive metal.</li><li>The <b>cathode</b> is where reduction happens; here it is positive.</li><li>Electrons flow through the wire; ions flow through the solutions and the <b>salt bridge</b>, which keeps them neutral.</li><li>Cell notation: $\ce{Zn(s)} \mid \ce{Zn^2+(aq)} \parallel \ce{Cu^2+(aq)} \mid \ce{Cu(s)}$.</li></ul>

**Callout (next):** Next: give every half-cell its own voltage, and predict any cell before you build it.

**Changes:** `− the cell` · `+ recap card` · `+ the cell in one line`

**Metrics:** v = 1.10 V · flow = Zn → Cu · zn = anode

## Recap

- Galvanic cell: two half-cells, a wire and a salt bridge; a redox reaction pushes a current.
- Anode: oxidation (negative here); cathode: reduction (positive here).
- Electrons in the wire; ions in the solutions and salt bridge.
- $\ce{Zn(s)} \mid \ce{Zn^2+(aq)} \parallel \ce{Cu^2+(aq)} \mid \ce{Cu(s)}$, 1.10 V.

## Practice

1. In a magnesium–copper cell, which electrode is the anode? — **Answer:** magnesium — _Why:_ magnesium is more reactive, so it loses electrons (oxidation): $\ce{Mg -> Mg^2+ + 2e-}$.
2. A zinc–silver cell has silver ions at the cathode. Write the cathode half-equation. — **Answer:** $\ce{Ag+ + e- -> Ag}$ — _Why:_ reduction happens at the cathode; each silver ion gains one electron.
3. Why does a cell stop working almost at once without a salt bridge? — **Answer:** charge builds up in each beaker — _Why:_ extra positive ions collect on the anode side and extra negative ions on the cathode side, which stops more electrons flowing.
4. Write the cell notation for an iron–copper cell. — **Answer:** $\ce{Fe(s)} \mid \ce{Fe^2+(aq)} \parallel \ce{Cu^2+(aq)} \mid \ce{Cu(s)}$ — _Why:_ iron is more reactive, so it is the anode and goes on the left.
5. In a Daniell cell, the zinc electrode loses 0.654 g. What mass of copper is deposited? — **Answer:** 0.635 g — _Why:_ $0.654 \div 65.4 = 0.0100$ mol of zinc releases 0.0200 mol of electrons, exactly enough for 0.0100 mol of copper: $0.0100 \times 63.5 = 0.635$ g.

## Visuals needed

- Galvanic cell built from two `glass` beakers, `rect` electrodes, `segment` wire and salt bridge, and a voltmeter (`circle` + "V" `text`), as in physics 06/03-voltage. No new kit entity.
- Electron arrows (`segment`, tone `blue`) and small `counter` ions ($\ce{K+}$, $\ce{NO3-}$) that slide along the bridge.
- `table` for cell notation; `panel` for the recap.

## Next up

`electrode-potentials`: measures each half-cell against a standard hydrogen electrode, so any cell's voltage can be worked out before it is built.
