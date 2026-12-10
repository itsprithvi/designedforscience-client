---
id: lithium-battery
module: cases
category: tech
uses: [electrode-potentials, batteries-and-fuel-cells]
title: Why phone batteries use lithium
summary: Lithium is the lightest metal and the most eager to give away electrons. Count the charge in one gram and see why your phone runs on it.
level: intermediate
minutes: 6
requires: []
---

# Why phone batteries use lithium

## Why this matters

A phone battery has to be light and still last all day. Electrode potentials say how hard each electron is pushed, and the molar mass says how many electrons a gram of metal can give. Lithium wins on both, which is why it is in almost every phone, laptop and electric scooter. It also explains why these batteries need care.

## Metrics (HUD)

| key | label           | meaning                                       |
| --- | --------------- | --------------------------------------------- |
| q   | Charge per gram | charge one gram of the metal can give         |
| v   | Voltage         | the cell's voltage                            |
| li  | Lithium needed  | lithium that carries a 4,000 mAh phone charge |

## Storyboard

Numbers (checked with python3): values from the kit and the course: Li 6.9 g/mol, $E^\circ(\ce{Li+/Li}) = -3.04$ V, $E^\circ(\ce{Cu^2+/Cu}) = +0.34$ V, $F = 96{,}500$ C/mol, lithium-ion about 3.7 V. $\ce{Li -> Li+ + e-}$ (Li 1 = 1; charge 0 = +1 − 1). 1 g Li: $1 \div 6.9 = 0.145$ mol → 0.145 mol e⁻ → $96{,}500 \div 6.9 = 13{,}986 \approx 14{,}000$ C per gram. 1 mAh $= 0.001 \times 3600 = 3.6$ C, so $13{,}986 \div 3.6 = 3{,}885 \approx 3{,}900$ mAh per gram. Others ($n F \div M$): Mg (24.3, 2 e⁻) 7,942 C/g = 2,206 mAh/g; Zn (65.4, 2 e⁻) 2,951 C/g = 820 mAh/g; Fe (55.8, 2 e⁻) 3,459 C/g = 961 mAh/g; Pb (207.2, 2 e⁻) 932 C/g. Li ÷ Zn = 4.74 ("almost five times"); Li ÷ Pb = 15.0; $65.4 \div 6.9 = 9.5$; $1 \div 207.2 = 0.0048$ mol. Paired with copper: Li 3.38 V, Mg 2.71 V, Zn 1.10 V, Fe 0.78 V; energy = charge × voltage: Li $13{,}986 \times 3.38 = 47{,}300$ J ≈ 47 kJ/g, Mg 21.5 ≈ 22 kJ/g, Zn 3.25 ≈ 3.2 kJ/g, Fe 2.70 ≈ 2.7 kJ/g; Li ÷ Zn = 14.5. Phone: 4,000 mAh (a typical figure) $\times 3.6 = 14{,}400$ C; $\div 96{,}500 = 0.149$ mol e⁻; $\times 6.9 = 1.03$ g (or $4000 \div 3885 = 1.03$). Wrong routes: $4000 \div 14{,}000 = 0.29$ (mAh not changed to C); 0.149 (stopped at moles). 1 g lumps drawn to scale (densities Pb 11.3, Zn 7.1, Li 0.53 g/cm³; side ∝ cube root of volume, 60 px per cm: 27, 31, 74 px).

### Step 1 · A phone battery · problem

**Title:** What makes lithium so special?

**Scene:** Left: a flat phone battery (`rect`, tone `blue`) reading "3.7 V" and "4,000 mAh", labelled "a phone battery (typical)". Right: `panel` "What we know": "phone battery: about 3.7 V", "lithium: $E^\circ = -3.04$ V", "lithium: 6.9 g/mol, the lightest metal", "$F = 96{,}500$ C per mole of electrons", "charge from 1 g of lithium: ?" (highlighted).

**Body:**

Almost every phone runs on a lithium-ion battery: about 3.7 V from one thin, flat cell. Older batteries used zinc or lead instead.

Lithium sits at the very bottom of the electrochemical series, and it is the lightest metal there is. <b>How much charge can one gram of lithium give?</b>

**Callout (concept):** The battery's label often says "mAh", milliamp-hours. It tells you how much charge the battery can deliver before it is flat.

**Changes:** `+ a phone battery` · `+ what we know and what we want`

**Metrics:** q = ? · v = 3.7 V · li = ?

### Step 2 · Your guess · predict

**Title:** Which gram gives the most electrons?

**Scene:** − the panel and the battery. Three 1 g lumps drawn to scale (`rect`s, side 27, 31 and 74): lead (tone `muted`), zinc (tone `teal`), lithium (tone `accent`), labelled "1 g of lead", "1 g of zinc", "1 g of lithium" and (muted) "207.2 g/mol", "65.4 g/mol", "6.9 g/mol". Under each "? C" (tone `unknown`); "each lump is 1 g, drawn to scale" at the top. After the reveal: "about 930 C", "about 2,950 C", "about 14,000 C" (lithium tone `result`).

**Body:**

Each metal gives away electrons as the cell runs. Lead and zinc atoms give 2 electrons each; a lithium atom gives only 1.

Here are three lumps, each weighing exactly 1 g. Lithium is so light that 1 g of it is a big lump: it floats on oil. Which gram can give away the most electrons?

**Interaction:** `predict` "The most electrons come from…"

- "1 g of lead: heavy atoms, more stuff" — hint: "Heavy atoms mean fewer atoms in each gram. 1 g of lead is only $1 \div 207.2 = 0.0048$ mol of atoms."
- "1 g of zinc: 2 electrons per atom" — hint: "Zinc gives 2 electrons per atom, but its atoms are 9.5 times heavier than lithium’s, so a gram holds far fewer of them."
- "1 g of lithium" ✓
- "all the same: a gram is a gram" — hint: "The same mass doesn’t mean the same number of atoms. The lighter the atoms, the more of them in each gram."

**After the reveal:** "<b>Lithium, by far.</b> Its atoms are the lightest of any metal, so a gram holds the most of them, and each gives up one electron: about 14,000 C per gram, almost five times as much as zinc."

**Changes:** `− the battery and the panel` · `+ three 1 g lumps` · `~ (after you answer) the charge from each`

**Metrics:** q = ? (after the reveal: 14,000 C/g) · v = 3.7 V · li = ?

### Step 3 · Count the charge · derive

**Title:** One gram of lithium, in coulombs and mAh

**Scene:** − the lumps. Top: "$\ce{Li -> Li+ + e-}$". Left: a lithium `atom` [2, 1] → arrow → a lithium ion [2] with "+" in brackets, "+", an electron (`counter` "e", tone `blue`); labels "lithium atom", "lithium ion", "electron". Below (muted): "zinc: $2 \times 96{,}500 \div 65.4 \approx 2{,}950$ C per gram", "= about 820 mAh per gram". Right: `panel` "One gram of lithium": "$1 \div 6.9 = 0.145$ mol of Li atoms", "so 0.145 mol of electrons", "$0.145 \times 96{,}500 \approx 14{,}000$ C", "1 mAh $= 0.001 \times 3600 = 3.6$ C", "$14{,}000 \div 3.6 \approx 3{,}900$ mAh" (highlighted).

**Body:**

Each lithium atom gives one electron: $\ce{Li -> Li+ + e-}$. One gram is $1 \div 6.9 = 0.145$ mol of atoms, so 0.145 mol of electrons. Every mole of electrons carries 96,500 C, so that is about <b>14,000 C per gram</b>.

Battery labels use milliamp-hours: 1 milliamp (0.001 A) flowing for an hour (3600 s). Charge is current × time, so 1 mAh is 3.6 C, and one gram of lithium gives about <b>3,900 mAh</b>.

**Callout (warn):** More electrons per atom doesn’t win. Zinc gives 2 electrons per atom and lithium only 1, but zinc atoms are 9.5 times heavier ($65.4 \div 6.9$). Per gram, lithium gives almost five times the charge.

**Changes:** `− the lumps` · `+ a lithium atom giving its electron` · `+ the working`

**Metrics:** q = 3,900 mAh/g · v = 3.7 V · li = ?

### Step 4 · Compare metals · explore

**Title:** Charge and push together

**Scene:** − the atoms and the working. Left: "energy per gram of metal, paired with copper" (top), four horizontal bars (`rect`s, length ∝ energy, 260 px for 47 kJ): lithium "47 kJ", magnesium "22 kJ", zinc "3.2 kJ", iron "2.7 kJ"; the chosen metal's bar `accent`, the rest `muted`. Under them (muted): "counting the metal only: a whole cell," "with its case and other chemicals, stores far less". Right: `panel` "<Metal> paired with copper", e.g. lithium: "$E^\circ = -3.04$ V, 6.9 g/mol, 1 $\ce{e-}$", "charge: 14,000 C per gram", "= 3,900 mAh per gram", "$E^\circ_{cell} = 0.34 - (-3.04) = 3.38$ V", "energy: $14{,}000 \times 3.38 \approx 47$ kJ" (highlighted).

**Body:**

Charge is only half the story. The voltage is the push on each electron, the gap between two electrode potentials. The energy a cell gives is <b>charge × voltage</b>: one coulomb pushed by one volt gives one joule.

Switch between metals, each paired with a copper half-cell. Lithium gives the most charge per gram and the biggest voltage, so it wins twice: about 14 times the energy of zinc, gram for gram.

**Interaction:** `toggle` "Metal": lithium / magnesium / zinc / iron. The highlighted bar, the panel and the metrics change. Magnesium: −2.37 V, 24.3 g/mol, 2 e⁻; 7,940 C; 2,200 mAh; $0.34 - (-2.37) = 2.71$ V; $7{,}940 \times 2.71 \approx 22$ kJ. Zinc: −0.76 V, 65.4 g/mol, 2 e⁻; 2,950 C; 820 mAh; 1.10 V; $2{,}950 \times 1.10 \approx 3.2$ kJ. Iron: −0.44 V, 55.8 g/mol, 2 e⁻; 3,460 C; 960 mAh; 0.78 V; $3{,}460 \times 0.78 \approx 2.7$ kJ.

**Callout (tip):** Magnesium gives a fair amount of charge too, but its push is weaker and it is hard to make it recharge well. Lithium is the best on both counts.

**Changes:** `− the atoms and the working` · `+ energy bars for four metals` · `+ a metal switch`

**Metrics:** q = live (lithium 3,900 mAh/g) · v = live (lithium 3.38 V) · li = ?

### Step 5 · Inside your phone · technique

**Title:** How much lithium carries a phone's charge?

**Scene:** − the bars. The phone battery returns, "4,000 mAh (typical)". Right: `panel` "Work it out": "4,000 mAh $= 4{,}000 \times 3.6 = ?$ C", "mol $\ce{e-}$ = ? $\div 96{,}500$", "mass of lithium = ? g". After the answer: "$4{,}000 \times 3.6 = 14{,}400$ C", "$14{,}400 \div 96{,}500 = 0.149$ mol $\ce{e-}$", "$0.149 \times 6.9 = 1.03$ g of lithium" (highlighted), and a small lithium lump (`rect`, tone `accent`) "about 1 g" appears under the panel.

**Body:**

A typical phone battery holds 4,000 mAh. How many grams of lithium give up that much charge?

Change mAh to coulombs, then to moles of electrons, then to grams of lithium (one electron per atom).

**Interaction:** `input` "Lithium needed: … g". Answer 1.03, tolerance 0.05. Hint for 0.29: "Change mAh to coulombs first: $4{,}000 \times 3.6 = 14{,}400$ C." Hint for 0.149 or 0.15: "That is moles of electrons, and of lithium atoms. Multiply by 6.9 g/mol to get grams." Hint for 14,400: "That is the charge in coulombs. Divide by 96,500 to get moles of electrons." Any other: "$4{,}000 \times 3.6$ C, divide by 96,500, then multiply by 6.9 g/mol."

**After the answer:** "<b>About 1 g.</b> $4{,}000 \times 3.6 = 14{,}400$ C, which is $14{,}400 \div 96{,}500 = 0.149$ mol of electrons and of lithium atoms: $0.149 \times 6.9 = 1.03$ g. Or in one step: $4{,}000 \div 3{,}900 \approx 1.0$ g."

"The whole battery weighs about 50 g (a typical figure). The graphite, the metal oxide, the liquid and the case make up most of it, and real cells hold extra lithium that never moves."

**Changes:** `− the bars` · `+ the phone battery` · `+ working from mAh to grams` · `~ (after you answer) the lithium it needs`

**Metrics:** q = 3,900 mAh/g · v = 3.7 V · li = ? (after the answer: 1.03 g)

### Step 6 · Handle with care · insight

**Title:** Lots of energy in a small space

**Scene:** − the working. The phone battery turns `accent`, labelled "swollen, hot or smelly? stop". Right: `panel` "Battery safety": "don’t puncture, crush or bend a cell", "don’t leave it in the sun or a hot car", "don’t charge a swollen or damaged cell", "use the charger made for it", "recycle it; never put it in the bin".

**Body:**

The same things that make lithium great make its batteries need care. A lot of energy is packed into very little mass, and the liquid inside that carries the ions can burn.

If a cell is pierced, crushed or overheated, its two electrodes can touch inside. The cell then heats itself up faster and faster and can catch fire.

**Callout (warn):** Never puncture, crush, overheat or charge a damaged or swollen lithium cell. If a battery swells, gets hot or smells odd, stop using it, keep it away from anything that burns, and tell an adult.

**Changes:** `− the working` · `~ the battery, as a warning` · `+ safety rules`

**Metrics:** q = 3,900 mAh/g · v = 3.7 V · li = 1.03 g

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The phone battery (tone `blue`) "3.7 V", "4,000 mAh", labelled "charge of about 1 g of lithium". `panel` "Rules": "$\ce{Li -> Li+ + e-}$: 1 electron per atom", "6.9 g/mol: the most atoms per gram", "$96{,}500 \div 6.9 \approx 14{,}000$ C per gram", "$14{,}000 \div 3.6 \approx 3{,}900$ mAh per gram", "$E^\circ = -3.04$ V: the biggest push".

**Body:**

- Lithium is the lightest metal (6.9 g/mol), so a gram holds the most atoms, and each gives one electron.
- One gram gives $96{,}500 \div 6.9 \approx 14{,}000$ C, about 3,900 mAh: almost five times zinc.
- Its $E^\circ$ of −3.04 V gives the biggest push, so lithium cells give about 3.7 V.
- Energy = charge × voltage, so lithium wins twice. Treat its batteries with care.
- Chemistry used: electrode potentials; batteries and fuel cells.

**Callout (insight):** A phone's whole day of charge is carried by about one gram of lithium ions, shuttling back and forth hundreds of times.

**Changes:** `− the safety rules` · `+ the rules`

**Metrics:** q = 3,900 mAh/g · v = 3.7 V · li = 1.03 g

## Visuals needed

- Phone battery: a `rect` with `text`; lumps: `rect`s to scale; lithium atom and ion: the kit's `atom` (`charge: '+'`); electron: `counter`; energy bars: `rect`s with `text` labels.
