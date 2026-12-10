---
id: electrolysis
module: 13-ionic-and-electrochemistry
title: Electrolysis: splitting with electricity
summary: A galvanic cell turns a reaction into electricity. Electrolysis runs the other way, electricity forcing a reaction that plates spoons with silver and makes chlorine from salt water, and Faraday's constant says exactly how much.
level: intermediate
minutes: 10
requires: [galvanic-cells, ions]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Electrolysis: splitting with electricity

## Why this matters

Silver-plated spoons, chrome taps and gold-plated jewellery all get their shiny coat from an electric current. The same idea makes chlorine for clean drinking water and sodium hydroxide for soap, out of salt water. And because electricity can be counted, chemists can work out exactly how much metal a current lays down.

## Goals

1. Describe electrolysis as ions moving to electrodes and gaining or losing electrons (ticks at step 2)
2. Compare the electrodes of electrolytic and galvanic cells (ticks at step 3)
3. Predict the products of electrolysing a salt solution (ticks at step 4)
4. Use $Q = It$ and $F = 96{,}500$ C/mol to find the mass deposited (ticks at step 6)

## Misconceptions this lesson fixes

- **The anode is always positive** → it is positive in electrolysis but negative in a galvanic cell; it is always where oxidation happens (step 3).
- **Electrolysing salt water gives sodium** → water is reduced instead, giving hydrogen (step 4).
- **Electrons swim through the solution** → ions move in the liquid; electrons only enter and leave at the electrodes (step 2).
- **The same charge deposits the same number of atoms of any metal** → copper needs 2 electrons per atom, silver 1 (step 7).

## Metrics (HUD)

| key  | label       | meaning                                |
| ---- | ----------- | -------------------------------------- |
| q    | Charge      | coulombs passed, $Q = It$              |
| mole | Moles of e⁻ | $Q \div F$                             |
| m    | Mass        | mass of metal deposited at the cathode |

Constants: $F = 96{,}500$ C/mol (= $N_A e$: $6.02 \times 10^{23} \times 1.60 \times 10^{-19} = 96{,}320 \approx 96{,}500$); Cu 63.5, Ag 107.9, Al 27.0 (kit). $E^\circ(\ce{Cl2/Cl-}) = +1.36$ V, $E^\circ(\ce{Na+/Na}) = -2.71$ V. Checks: $\ce{CuCl2 -> Cu + Cl2}$: $0.34 - 1.36 = -1.02$ V. $\ce{Cu^2+ + 2e- -> Cu}$; $\ce{2Cl- -> Cl2 + 2e-}$ ($-2 = 0 - 2$); $\ce{2H2O + 2e- -> H2 + 2OH-}$ (H 4, O 2; charge $-2 = -2$). 2.0 A × 1800 s = 3600 C; $3600 \div 96{,}500 = 0.0373$ mol e⁻; Cu $0.0187$ mol × 63.5 = 1.18 g. Slider (current 1–4 A, time 10–60 min): mass $= It \times 60 \div 96{,}500 \div 2 \times 63.5$, from 0.20 g (1 A, 10 min) to 4.74 g (4 A, 60 min). Silver: 0.50 × 1800 = 900 C; 0.00933 mol; × 107.9 = 1.01 g. Practice: 3.0 × 600 = 1800 C; 9650 ÷ 96,500 = 0.100 mol; 0.200 mol e⁻ → 0.100 mol Cu = 6.35 g; Al: 3600 ÷ 96,500 = 0.0373 ÷ 3 = 0.0124 mol × 27.0 = 0.336 g.

## Storyboard

### Step 1 · Silver plating · problem

**Title:** How do you coat a spoon in silver?

**Scene:** Left: an electrolysis cell built from pieces: a wide `glass` beaker (base (230, 360), 260 × 180) of clear solution, two `rect` electrodes (x 173 and 287), wires (`segment`s) up to a cell symbol (long thin and short thick plates at y 80) marked "power on", "−" by the left electrode and "+" by the right. Labels "spoon", "silver", "silver salt solution". Right: "how does a current move metal?" (tone `unknown`), "0.50 A for 30 minutes:", "silver laid down = ? g" (tone `unknown`).

**Body:**

Silver-plated spoons and gold-plated jewellery look precious but are mostly cheaper metal under a thin shiny coat. The coat is laid down atom by atom by an electric current.

How does electricity move metal from one place to another? And how much silver does 0.50 A lay down in 30 minutes?

**Callout (concept):** In a galvanic cell, a reaction makes electricity. In electrolysis, electricity forces a reaction that would not go by itself.

**Changes:** `+ a plating cell with a spoon` · `+ the questions`

**Metrics:** q = ? · mole = ? · m = ?

### Step 2 · Ions move · explore

**Title:** Switch on: ions head for the electrodes

**Scene:** The same cell with carbon electrodes in blue copper(II) chloride solution, labelled "cathode", "anode", "$\ce{CuCl2(aq)}$". Two "Cu" `counter`s (label "2+", tone `accent`) and four "Cl" `counter`s (label "−", tone `teal`) scattered in the liquid. Right: a `panel` (x 400, y 110, w 370). Toggle "Power": off / on. Off: "power off", the panel reads "ions wander at random", "nothing happens at the electrodes". On: the copper ions slide to the − electrode, which gains a copper coat (`rect`, tone `accent`), the chloride ions slide to the + electrode where bubbles (small `counter`s) rise, and the panel reads "− electrode: $\ce{Cu^2+ + 2e- -> Cu}$", "+ electrode: $\ce{2Cl- -> Cl2 + 2e-}$", "copper coats the − electrode", "chlorine bubbles at the + electrode".

**Body:**

Dissolve copper(II) chloride in water: the solution holds blue $\ce{Cu^2+}$ ions and $\ce{Cl-}$ ions, free to move. Dip in two carbon rods joined to a power supply, and switch on.

Positive copper ions drift to the <b>negative</b> electrode and gain electrons: copper metal coats it. Negative chloride ions drift to the <b>positive</b> electrode and lose electrons: bubbles of chlorine gas. This is <b>electrolysis</b>.

**Callout (tip):** Chlorine is toxic: teachers do this with a dilute solution, for a few minutes, in a fume cupboard or a well-aired room.

**Changes:** `− the spoon` · `+ copper chloride solution with its ions` · `+ power switch`

**Metrics:** q = ? · mole = ? · m = ?

**Interaction:** `toggle` "Power": off / on. Ions move to the electrodes, copper coats the cathode, bubbles appear and the panel fills in.

### Step 3 · Opposite signs · derive

**Title:** Same names, opposite signs

**Scene:** The cell goes. A `table` (x 90, y 70): (blank) / galvanic cell / electrolysis; energy / reaction → electricity / electricity → reaction; anode / oxidation, − / oxidation, + (highlighted); cathode / reduction, + / reduction, −; $E^\circ_{cell}$ / positive / negative. Below: "$\ce{CuCl2 -> Cu + Cl2}$: $E^\circ_{cell} = 0.34 - 1.36 = -1.02$ V" and "so the power supply must push with more than 1.02 V" (muted).

**Body:**

Electrolysis is a galvanic cell run backwards. Splitting copper chloride has $E^\circ_{cell} = 0.34 - 1.36 = -1.02$ V: negative, so it never happens by itself. A power supply pushing harder than 1.02 V forces the electrons the other way.

The names still follow the chemistry: the <b>anode</b> is where oxidation happens and the <b>cathode</b> is where reduction happens. Only the signs swap: in electrolysis the anode is positive.

**Callout (warn):** “The anode is always positive” is wrong. It is positive in electrolysis but negative in a galvanic cell. Name an electrode by what happens there: oxidation at the anode, reduction at the cathode.

**Changes:** `− the cell` · `+ galvanic and electrolytic cells compared` · `+ why a push is needed`

**Metrics:** q = ? · mole = ? · m = ?

### Step 4 · Salt water · predict

**Title:** Electrolysing salt water: what forms at the cathode?

**Scene:** The cell returns with clear concentrated salt water ("$\ce{NaCl(aq)}$, concentrated"): two "Na" `counter`s (label "+", tone `muted`) near the cathode, three chloride ions near the anode, bubbles at both electrodes; "$\ce{Cl2}$" (tone `result`) above the anode and "?" (tone `unknown`) above the cathode. The panel: "+ electrode: chlorine", "− electrode: ?", "arriving: $\ce{Na+}$ and $\ce{H2O}$". After the reveal: "?" becomes "$\ce{H2}$" and the panel reads "−: $\ce{2H2O + 2e- -> H2 + 2OH-}$" (highlighted), "+: $\ce{2Cl- -> Cl2 + 2e-}$", "left: $\ce{Na+}$ and $\ce{OH-}$", "= sodium hydroxide".

**Body:**

Now electrolyse concentrated salt water, sodium chloride solution. Chlorine bubbles at the anode as before. At the cathode, sodium ions and water molecules both arrive.

Which one gains the electrons?

After the reveal:

<b>Hydrogen gas forms, not sodium.</b> Water is far easier to reduce than $\ce{Na+}$ ($E^\circ = -2.71$ V): $\ce{2H2O + 2e- -> H2 + 2OH-}$. Even if sodium did form, it would react with the water at once.

The sodium ions stay in solution with the new hydroxide ions, so the liquid slowly becomes sodium hydroxide. Factories make chlorine, hydrogen and sodium hydroxide this way: the <b>chlor-alkali</b> industry.

**Callout (insight):** In a solution, whatever is easiest to reduce wins at the cathode. That is why reactive metals like sodium and aluminium are made from molten compounds, with no water present.

**Changes:** `− the table` · `+ salt water being electrolysed` · `~ (after you answer) the cathode gas and both half-equations`

**Metrics:** q = ? · mole = ? · m = ?

**Interaction:** `predict`: "At the cathode you get…" Choices: (a) "hydrogen gas" ✔ (b) "sodium metal" (c) "chlorine gas" (d) "oxygen gas". Hint for (b): "Na⁺ is very hard to reduce (E° = −2.71 V). Water is much easier." Hint for (c): "Chlorine forms from negative ions, which go to the positive anode." Hint for (d): "Oxygen would come from an oxidation, and oxidation happens at the anode."

### Step 5 · Counting electrons · derive

**Title:** Count electrons in coulombs: the Faraday constant

**Scene:** The cell goes. Left: a wire (`segment`s, y 150) through an ammeter (`circle` "A" at (210, 150)) with six blue "e" `counter`s on it and an arrow showing their direction; under it "2.0 A for 30 min", "$Q = 2.0 \times 1800 = 3600$ C", "$3600 \div 96{,}500 = 0.0373$ mol" (tone `result`). Right: a `panel` (x 420, y 90, w 350): "$Q = I \times t$ (C = A × s)", "1 electron: $1.60 \times 10^{-19}$ C", "1 mol: $6.02 \times 10^{23}$ of them", "$F \approx 96{,}500$ C/mol" (highlighted), "mol of $\ce{e-} = Q \div F$".

**Body:**

Electricity is counted in <b>coulombs</b>: charge $Q = I \times t$, current in amps times time in seconds. A current of 2.0 A for 30 minutes carries $2.0 \times 1800 = 3600$ C.

One mole of electrons carries $6.02 \times 10^{23} \times 1.60 \times 10^{-19} \approx 96{,}500$ C. This is the <b>Faraday constant</b>, $F$. So 3600 C is $3600 \div 96{,}500 = 0.0373$ mol of electrons.

**Callout (tip):** 1 A means 1 coulomb flowing every second. Always change minutes to seconds first.

**Changes:** `− the salt water cell` · `+ a wire with an ammeter and electrons` · `+ the Faraday constant`

**Metrics:** q = 3600 C · mole = 0.0373 mol · m = ?

### Step 6 · Copper plating · explore

**Title:** More current, more time, more copper

**Scene:** The cell returns as a copper plating cell: a steel key (`rect`, tone `muted`) as the cathode, a copper anode (tone `accent`), blue copper sulfate; labels "steel key", "copper", "$\ce{CuSO4(aq)}$". A copper coat on the key (`rect`, tone `accent`) whose thickness grows with the mass. Right: a `panel` (x 400, y 90, w 370), e.g. "$Q = 2 \times 1800 = 3600$ C", "mol $\ce{e-} = 3600 \div 96{,}500 = 0.0373$", "mol Cu $= 0.0373 \div 2 = 0.0187$", "mass $= 0.0187 \times 63.5 = 1.18$ g" (highlighted), and under it $\ce{Cu^2+ + 2e- -> Cu}$. Sliders "Current (A)" 1–4 and "Time (min)" 10–60.

**Body:**

Plate copper onto a steel key in copper sulfate solution. Each $\ce{Cu^2+}$ needs 2 electrons, $\ce{Cu^2+ + 2e- -> Cu}$, so moles of copper = moles of electrons ÷ 2.

Change the current and the time. Double either one and you double the copper: the mass deposited is <b>proportional to the charge</b> passed. This is Faraday's first law.

**Callout (tip):** The anode is copper too. It dissolves as fast as copper plates onto the key, so the blue colour of the solution stays the same.

**Changes:** `− the wire` · `+ a copper plating cell` · `+ working from charge to mass` · `+ current and time sliders`

**Metrics:** q = 3600 C · mole = 0.0373 mol · m = 1.18 g (all live)

**Interaction:** `slider` "Current (A)" 1 to 4, step 1 (start 2) and "Time (min)" 10 to 60, step 10 (start 30). The working (3 significant figures for moles, 2 decimal places for mass), the coat and all three metrics update.

### Step 7 · Silver spoon · technique

**Title:** Back to the silver spoon

**Scene:** The plating cell from step 1 (spoon, silver, silver salt solution). The panel: "$Q = 0.50 \times 1800 = 900$ C", "mol $\ce{e-} = 900 \div 96{,}500 = 0.00933$", "$\ce{Ag+ + e- -> Ag}$: 1 electron each", "mass $= 0.00933 \times 107.9 = \ ?$ g". After the answer: the last line ends "1.01 g" (highlighted) and the spoon gets a coat.

**Body:**

A spoon is silver-plated with a current of 0.50 A for 30 minutes. Silver ions need one electron each: $\ce{Ag+ + e- -> Ag}$. What mass of silver is deposited?

After the reveal:

<b>1.01 g.</b> $Q = 0.50 \times 1800 = 900$ C, which is $900 \div 96{,}500 = 0.00933$ mol of electrons, and so 0.00933 mol of silver: $0.00933 \times 107.9 = 1.01$ g.

Silver costs far more than copper, so platers work out the charge to lay down exactly as much as they need.

**Callout (tip):** Check the electrons in the half-equation: copper needs 2 per atom, silver only 1, so the same charge deposits twice as many silver atoms.

**Changes:** `− the copper plating cell` · `+ the spoon in its plating cell` · `+ working` · `~ (after you answer) the mass of silver`

**Metrics:** q = 900 C · mole = 0.00933 mol · m = ? (after: 1.01 g)

**Interaction:** `input`: "mass of silver = ? g" Answer 1.01, tolerance 0.02. Hint for 0.50 or 0.503: "You divided by 2, as for copper. Silver needs only 1 electron per atom." Hint for 0.0168 or 0.017: "Change 30 minutes to seconds first: 1800 s." Other: "$Q = 0.50 \times 1800$ C; divide by 96,500, then multiply by 107.9."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The copper chloride cell from step 2, switched on. Right: a `panel` "Rules" (x 400, y 90, w 370): "electricity forces a reaction", "cathode (−): reduction", "anode (+): oxidation", "$Q = It$; mol $\ce{e-} = Q \div F$", "$F = 96{,}500$ C/mol".

**Body:**

<ul class="takeaways"><li><b>Electrolysis</b> uses electricity to force a reaction with a negative $E^\circ_{cell}$.</li><li>Positive ions go to the <b>cathode</b> (−) and are reduced; negative ions go to the <b>anode</b> (+) and are oxidised.</li><li>In solutions, whatever is easiest to reduce wins: salt water gives hydrogen, not sodium.</li><li>Charge $Q = It$; moles of electrons $= Q \div F$, with $F = 96{,}500$ C/mol.</li><li>The half-equation says how many electrons each atom needs: 2 for copper, 1 for silver.</li></ul>

**Callout (next):** Next: batteries and fuel cells, galvanic cells built to be carried around, some of which are recharged by electrolysis.

**Changes:** `− the spoon` · `+ copper chloride electrolysis` · `+ recap card`

**Metrics:** q = 900 C · mole = 0.00933 mol · m = 1.01 g

## Recap

- Electrolysis: electricity forces a reaction; positive ions to the cathode (−), negative ions to the anode (+).
- Anode = oxidation and cathode = reduction in every cell; only the signs swap.
- Salt water: hydrogen at the cathode, chlorine at the anode, sodium hydroxide left.
- $Q = It$; mol $\ce{e-} = Q \div F$; $F = 96{,}500$ C/mol; then use the half-equation.

## Practice

1. Molten sodium chloride is electrolysed. What forms at each electrode? — **Answer:** sodium at the cathode, chlorine at the anode — _Why:_ with no water, $\ce{Na+ + e- -> Na}$ and $\ce{2Cl- -> Cl2 + 2e-}$.
2. What charge flows when 3.0 A runs for 10 minutes? — **Answer:** 1800 C — _Why:_ $Q = 3.0 \times 600 = 1800$ C.
3. How many moles of electrons are in 9650 C? — **Answer:** 0.100 mol — _Why:_ $9650 \div 96{,}500 = 0.100$.
4. What mass of copper is deposited by 0.200 mol of electrons? — **Answer:** 6.35 g — _Why:_ 2 electrons per Cu, so 0.100 mol × 63.5 = 6.35 g.
5. Aluminium is made by electrolysis: $\ce{Al^3+ + 3e- -> Al}$. What mass forms from 1.0 A for 1 hour? — **Answer:** 0.34 g — _Why:_ $Q = 3600$ C; $3600 \div 96{,}500 = 0.0373$ mol e⁻; $\div 3 = 0.0124$ mol Al; $\times 27.0 = 0.336$ g.

## Visuals needed

- Electrolysis cell built from a `glass` beaker, two `rect` electrodes, `segment` wires and a cell symbol (long thin and short thick plates), as in physics 06/03-voltage. No new kit entity.
- Ions as `counter`s with their charge in the label; small `counter` bubbles; a `rect` coat that thickens on the cathode.
- Wire with an ammeter (`circle` "A") and electron `counter`s; `table`; `panel`s; two-control `slider`.

## Next up

`batteries-and-fuel-cells`: galvanic cells designed to be carried around, why some can be recharged (by electrolysis) and how a fuel cell runs on hydrogen.
