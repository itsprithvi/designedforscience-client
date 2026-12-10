---
id: doping
module: 17-electronics
title: 'Doping: n-type and p-type'
summary: Add one phosphorus atom for every million silicon atoms and the free electrons multiply millions of times. Choose the extra atom and you choose the carriers.
level: advanced
minutes: 9
requires: [semiconductors]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Doping: n-type and p-type

## Why this matters

Pure silicon is a poor conductor: at room temperature only about 1 atom in 9 trillion has lost an electron. Yet every chip in your phone is silicon. The trick is to add a pinch of another element, as little as 1 atom in a million, and choose whether the silicon gets extra electrons or extra holes. This lesson shows how that works and how much difference so little makes.

## Goals

1. Picture the silicon crystal as atoms sharing electrons in bonds (ticks at step 2)
2. Explain how phosphorus makes n-type silicon with free electrons (ticks at step 4)
3. Explain how boron makes p-type silicon with holes (ticks at step 5)
4. Work out how many carriers a tiny amount of doping adds (ticks at step 6)

## Misconceptions this lesson fixes

- **n-type silicon is negatively charged (and p-type positively)** → every free electron is matched by a fixed + phosphorus ion; count the charges (steps 3–5).
- **An extra atom in a million can't matter** → it multiplies the free electrons about 8.6 million times (step 6).
- **Doping adds both electrons and holes** → in n-type silicon the holes become even rarer than in pure silicon, about $6.8 \times 10^{8}$ per m³ (step 6).
- **Doped silicon still changes hugely with temperature, like pure silicon** → from 0 °C to 120 °C the phosphorus electrons still outnumber the heat-made ones by 20,000 to 1 or more (step 7).

## Metrics (HUD)

| key   | label                 | meaning                                       |
| ----- | --------------------- | --------------------------------------------- |
| type  | Type                  | pure, n-type or p-type                        |
| free  | Free electrons per m³ | free electrons in each cubic metre of silicon |
| holes | Holes per m³          | holes in each cubic metre of silicon          |

Constants and checks (python3): silicon has $5.0 \times 10^{28}$ atoms per m³ (as in semiconductors). Pure silicon's free electrons, same model as semiconductors: $n_i(T) = 1.0 \times 10^{16} (T/300)^{3/2} e^{-(E_g/2k_B)(1/T - 1/300)}$ m⁻³, $E_g = 1.12$ eV, $k_B = 8.617 \times 10^{-5}$ eV/K: 20 °C → $5.82 \times 10^{15}$ ("$5.8 \times 10^{15}$", 1 per $8.6 \times 10^{12}$ atoms). In pure silicon holes = free electrons. Doping 1 phosphorus per million: $5.0 \times 10^{28} \times 10^{-6} = 5.0 \times 10^{22}$ m⁻³; $5.0 \times 10^{22} \div 5.82 \times 10^{15} = 8.59 \times 10^{6}$ ("about 8.6 million times"). Holes in n-type: $n_i^2/N = (5.82 \times 10^{15})^2 \div 5.0 \times 10^{22} = 6.78 \times 10^{8}$ ("$6.8 \times 10^{8}$"); check $5.0 \times 10^{22} \times 6.78 \times 10^{8} = 3.39 \times 10^{31} = (5.82 \times 10^{15})^2$. Phosphorus donor energy in silicon 0.045 eV; boron acceptor 0.045 eV; typical jiggle at 20 °C 0.025 eV (from semiconductors). Heat-made electrons in n-type silicon (step 7): 0 °C $1.03 \times 10^{15}$ (phosphorus wins 48 million to 1), 20 °C $5.82 \times 10^{15}$ (8.6 million), 60 °C $1.01 \times 10^{17}$ (490,000), 100 °C $9.69 \times 10^{17}$ (52,000), 120 °C $2.54 \times 10^{18}$ (20,000). Holes at 100 °C: $(9.69 \times 10^{17})^2 / 5.0 \times 10^{22} = 1.9 \times 10^{13}$. Pure silicon from 20 °C to 100 °C: ×166, "about 170 times" (semiconductors). Practice: $5.0 \times 10^{28} \div 10^{7} = 5.0 \times 10^{21}$; $5.0 \times 10^{21} \div 5.82 \times 10^{15} = 8.6 \times 10^{5}$; $(5.82 \times 10^{15})^2 \div 5.0 \times 10^{21} = 6.8 \times 10^{9}$.

## Storyboard

### Step 1 · One in a million · problem

**Title:** A pinch of phosphorus

**Scene:** Left: two blocks (`rect`, x 50–220 and 250–420, y 120–250, tone `blue`): "pure silicon" and "with phosphorus" above them. The second block has six small red specks (`counter`s, tone `error`) and under it "1 phosphorus atom / per million silicon" (tone `error`). Right: a `table` (x 460): "1 m³ at 20 °C" | "free electrons"; "pure silicon | $5.8 \times 10^{15}$"; "with phosphorus | ?". Bottom: "Can so little make a difference?" (tone `unknown`).

**Body:**

Pure silicon at 20 °C has very few free electrons: about $5.8 \times 10^{15}$ in each cubic metre, 1 for every 9 trillion atoms. That is why it conducts so poorly.

Chip makers mix in a pinch of phosphorus: about <b>1 phosphorus atom per million silicon atoms</b>, like one person in a city of a million. <b>Can so little make any difference?</b>

**Callout (concept):** Adding a tiny, carefully measured amount of another element to a pure semiconductor is called <b>doping</b>.

**Changes:** `+ a block of pure silicon` · `+ a block with phosphorus added` · `+ table of free electrons`

**Metrics:** type = pure · free = 5.8 × 10¹⁵ · holes = 5.8 × 10¹⁵

### Step 2 · Four bonds each · insight

**Title:** How silicon atoms hold on

**Scene:** Blocks and table go. Left: the crystal drawn flat: 5 × 3 silicon atoms (`counter`s, r 18, tone `blue`, "Si") at x 70, 160, 250, 340, 430 and y 120, 210, 300. Each pair of neighbours is joined by a bond (`segment`, muted) with two electron dots (`counter`s, r 4, ink) on it; short dashed stubs at the edges lead to atoms beyond the picture. Under it: "blue: silicon atoms" and "black dots: electrons in bonds". Right: `panel` "Silicon" (x 490–775): "4 outer electrons", "4 neighbours", "each bond: 2 electrons", "free electrons: none here".

**Body:**

A silicon atom has 4 outer electrons. In the crystal, each atom has 4 neighbours and shares one electron with each. Each link, a <b>bond</b>, holds a pair of electrons. (The real crystal is 3D; here it is drawn flat.)

With every outer electron locked in a bond, none is free to carry current. The few free electrons in pure silicon are ones that heat has <b>shaken out of a bond</b>, leaving a hole behind.

**Callout (concept):** The bond electrons are the full band of the last lesson. Shaking one loose means lifting it across the 1.12 eV gap.

**Changes:** `− blocks and table` · `+ the silicon crystal, drawn flat`

**Metrics:** type = pure · free = 5.8 × 10¹⁵ · holes = 5.8 × 10¹⁵

### Step 3 · A fifth electron · predict

**Title:** Swap in a phosphorus atom

**Scene:** The middle atom (250, 210) becomes phosphorus (tone `error`, "P"). Its fifth electron (`counter`, r 8, tone `unknown`) sits beside it at (281, 180). Under the crystal: "P: phosphorus" and "5th electron: where does it go?". Panel "Phosphorus": "phosphorus: 5 outer electrons", "4 bonds need 4", "1 electron left over". After the reveal: the electron (tone accent) moves away to (385, 255); a dashed red ring appears round the P; the notes read "P is now a fixed + ion" and "its 5th electron wanders free"; the panel reads "4 electrons: in 4 bonds", "5th: held very weakly", "breaks free at 20 °C".

**Body:**

Phosphorus has <b>5 outer electrons</b>, one more than silicon. Put a phosphorus atom in place of one silicon atom. Four of its electrons make the four bonds. What happens to the fifth?

After the reveal:

The fifth electron has no bond to sit in, and the phosphorus holds it very weakly: about <b>0.045 eV</b> frees it, against 1.12 eV to break a bond. So at 20 °C, with a typical jiggle of 0.025 eV, almost every phosphorus atom loses it.

It becomes a <b>free electron</b>. The phosphorus atom, one electron short, is left as a <b>fixed positive ion</b>, locked into the crystal where it can't move.

**Changes:** `+ a phosphorus atom in the middle` · `~ (after you answer) its fifth electron breaks free`

**Metrics:** type = ? · free = ? · holes = ? (after the answer: type = n-type)

**Interaction:** `predict`: "The phosphorus atom's fifth electron…" Choices: (a) "stays on the phosphorus atom: atoms keep their electrons" (b) "breaks free and wanders through the crystal" ✔ (c) "makes the silicon negatively charged" (d) "pushes out a silicon electron and makes a hole". Hint for (a): "It has no bond to sit in, and phosphorus holds it very weakly. A little jiggling shakes it loose." Hint for (c): "The phosphorus brought one extra proton in its nucleus too. Count the charges: the crystal stays neutral." Hint for (d): "A hole is a missing electron in a bond. Here every bond is full, with one electron to spare."

### Step 4 · More phosphorus · explore

**Title:** Each phosphorus gives one electron

**Scene:** As step 3 after the reveal. A slider adds phosphorus atoms at (250, 210), (430, 120) and (70, 300), each with a dashed red ring, and its free electron in a nearby gap between atoms: (385, 255), (385, 165), (115, 255). Under the crystal: "red ring: fixed + ion" and "orange dot: free electron". Panel "Count the charges": "phosphorus atoms: 1", "free electrons (−): 1", "fixed + ions: 1", "total charge: 1 − 1 = 0" (highlighted, live).

**Body:**

Drag the slider to add phosphorus atoms. Each one gives the crystal <b>one free electron</b> and leaves one fixed positive ion behind.

The free carriers are negative electrons, so silicon doped like this is called <b>n-type</b> (n for negative). Phosphorus is a <b>donor</b>: it donates electrons.

**Callout (warn):** n-type silicon is <b>not</b> negatively charged. Each free electron is matched by a fixed positive phosphorus ion: count them in the panel. The crystal as a whole stays neutral.

**Changes:** `+ phosphorus slider` · `+ charge count`

**Metrics:** type = n-type · free = ? · holes = ? (live: 0 atoms → type = pure, free = holes = 5.8 × 10¹⁵)

**Interaction:** `slider`: phosphorus atoms, 0–3 (starts at 1). The dopant atoms, rings, free electrons and panel update live.

### Step 5 · Boron instead · explore

**Title:** Boron: one electron short

**Scene:** One dopant in the middle again. On Boron: the middle atom is "B" (tone `teal`) with a dashed blue ring; one bond dot to its right (on the bond between (340, 210) and (430, 210)) is replaced by a dashed `circle` (tone `result`): the hole, wandered one bond away. Notes: "B⁻: fixed − ion" and "hole (dashed): carries current". Panel "Boron": "3 outer electrons", "1 bond short → a hole", "carriers: holes (+)", "p-type: B is an acceptor". On Phosphorus: as step 4 with one atom; panel "Phosphorus": "5 outer electrons", "1 spare electron → free", "carriers: electrons (−)", "n-type: P is a donor".

**Body:**

Boron has only <b>3 outer electrons</b>. In the crystal one of its four bonds is an electron short: a <b>hole</b>. A neighbouring electron easily hops in, so the hole wanders off, and the boron, now with an extra electron, is a fixed <b>negative ion</b>.

Holes act as positive carriers, so this is <b>p-type</b> silicon (p for positive). Boron is an <b>acceptor</b>: it accepts an electron. Switch between the two.

**Callout (insight):** p-type is neutral too: every wandering hole is matched by a fixed boron ion carrying one extra electron.

**Changes:** `~ the middle atom: phosphorus or boron` · `+ a hole in a bond`

**Metrics:** type = p-type · free = ? · holes = ? (Phosphorus: type = n-type)

**Interaction:** `toggle`: "Phosphorus", "Boron" (starts on Boron). The middle atom, its ring, the hole or free electron, the notes and the panel update.

### Step 6 · Count the carriers · derive

**Title:** How many more?

**Scene:** The crystal goes. Top: `panel` "In 1 m³ at 20 °C" (x 90–710): "silicon atoms: $5.0 \times 10^{28}$", "1 in a million: $5.0 \times 10^{28} \div 10^{6} = 5.0 \times 10^{22}$", "free electrons ≈ $5.0 \times 10^{22}$", "pure silicon had $5.8 \times 10^{15}$", "$5.0 \times 10^{22} \div 5.8 \times 10^{15} \approx 8.6$ million times more" (highlighted). Below: `table` (x 145–655): "per m³ | free electrons | holes"; "pure silicon | $5.8 \times 10^{15}$ | $5.8 \times 10^{15}$"; "n-type | $5.0 \times 10^{22}$ | $6.8 \times 10^{8}$".

**Body:**

One cubic metre of silicon has $5.0 \times 10^{28}$ atoms. One in a million of them is $5.0 \times 10^{22}$ phosphorus atoms, each giving a free electron. Pure silicon had only $5.8 \times 10^{15}$. The free electrons multiply about <b>8.6 million times</b>.

So in n-type silicon electrons are the <b>majority carriers</b>. Holes get even rarer than in pure silicon, because the crowd of free electrons keeps falling into them: they are the <b>minority carriers</b>. In p-type silicon it is the other way round.

**Callout (insight):** Electrons × holes stays the same as in pure silicon: $5.0 \times 10^{22} \times 6.8 \times 10^{8} \approx (5.8 \times 10^{15})^2$. That is why the holes fall by the same 8.6 million times.

**Changes:** `− crystal` · `+ the count for 1 m³` · `+ table: pure against n-type`

**Metrics:** type = n-type · free = 5.0 × 10²² · holes = 6.8 × 10⁸

### Step 7 · Warm it up · explore

**Title:** Heat hardly matters now

**Scene:** Panel and table go. Left: a powers-of-ten scale: a vertical axis (`segment` with arrow, x 110) from $10^{14}$ (y 380) to $10^{24}$ (y 60), 32 units per power of ten, faint grid lines every two powers labelled $10^{16}$ … $10^{24}$; "free electrons per m³" at the top. Two bars (`rect`): "from phosphorus" (x 170–270, tone `error`, up to $5.0 \times 10^{22}$) and "from heat" (x 330–430, tone `unknown`, up to the heat-made electrons at the slider's temperature), each with its value above. Right: `panel` "At 20 °C" (x 500–775): "from phosphorus: $5.0 \times 10^{22}$", "from heat: $5.8 \times 10^{15}$", "phosphorus wins:", "8.6 million to 1" (highlighted, live).

**Body:**

Warming pure silicon from 20 °C to 100 °C multiplied its free electrons about 170 times. Now drag the temperature for n-type silicon. Heat still shakes a few electrons out of bonds, but the phosphorus electrons outnumber them by <b>tens of thousands to one</b>, even at 120 °C.

So the number of carriers in doped silicon is set by <b>how much dopant you add</b>, not by the weather. Engineers choose it, region by region, on every chip.

**Callout (concept):** The scale goes up in powers of ten: each grid line is 100 times the one below it. A bar 7 powers of ten taller means 10 million times more.

**Changes:** `− count and table` · `+ bars on a powers-of-ten scale` · `+ temperature slider`

**Metrics:** type = n-type · free = 5.0 × 10²² · holes = 6.8 × 10⁸ (live: 100 °C → free = 5.0 × 10²², holes = 1.9 × 10¹³)

**Interaction:** `slider`: temperature, 0–120 °C in steps of 10 °C (starts at 20 °C). The heat bar, its value, the panel and the metrics update live (0 °C → 48 million to 1; 60 °C → 490,000; 100 °C → 52,000; 120 °C → 20,000).

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: two small blocks: "n-type" (tone `error`) with three ringed "+" ions and three free electrons, captioned "phosphorus: donor"; "p-type" (tone `blue`) with three ringed "−" ions and three holes, captioned "boron: acceptor". Key under them: "ringed: fixed ions", "dots: free electrons", "dashed: holes". Right: `panel` "Rules".

**Body:**

- Silicon atoms share their 4 outer electrons in <b>bonds</b>; pure silicon has very few free carriers.
- Phosphorus (5 outer electrons) <b>donates</b> a free electron: <b>n-type</b>. The phosphorus is left as a fixed + ion.
- Boron (3 outer electrons) <b>accepts</b> an electron, making a hole: <b>p-type</b>. The boron is left as a fixed − ion.
- 1 dopant atom per million multiplies the carriers millions of times, and heat hardly changes that number.
- Doped silicon is still <b>neutral</b>.

**Callout (next):** Next: put p-type and n-type silicon side by side. Where they meet, current can flow only one way.

**Changes:** `− bars` · `+ n-type and p-type pictures` · `+ recap card`

**Metrics:** type = n-type · free = 5.0 × 10²² · holes = 6.8 × 10⁸

## Recap

- Silicon atoms share 4 outer electrons in bonds; pure silicon has few free carriers.
- Phosphorus (5 outer electrons) gives n-type silicon: free electrons and fixed + ions.
- Boron (3 outer electrons) gives p-type silicon: holes and fixed − ions.
- 1 dopant atom per million: about 8.6 million times more free electrons than pure silicon.
- Doped silicon is neutral, and its carrier count hardly changes with temperature.

## Practice

1. Arsenic has 5 outer electrons. What type of silicon does it make, and what are its majority carriers? — **Answer:** n-type; electrons — _Why:_ like phosphorus, four electrons make the bonds and the fifth is freed, so arsenic is a donor.
2. Gallium has 3 outer electrons. What type of silicon does it make? — **Answer:** p-type (gallium is an acceptor) — _Why:_ one of its four bonds is an electron short, which makes a hole.
3. A piece of n-type silicon holds $10^{22}$ free electrons. Is it negatively charged? — **Answer:** no — _Why:_ each free electron left behind a fixed positive donor ion, so the + and − charges balance.
4. Silicon is doped with 1 boron atom for every 10 million silicon atoms. How many holes are there per m³? — **Answer:** $5.0 \times 10^{21}$ — _Why:_ $5.0 \times 10^{28} \div 10^{7} = 5.0 \times 10^{21}$ boron atoms, each making one hole.
5. For that p-type silicon at 20 °C, how many times more holes does it have than pure silicon ($5.8 \times 10^{15}$ per m³), and about how many free electrons per m³? — **Answer:** about 860,000 times; about $6.8 \times 10^{9}$ free electrons — _Why:_ $5.0 \times 10^{21} \div 5.8 \times 10^{15} \approx 8.6 \times 10^{5}$; electrons × holes stays $(5.8 \times 10^{15})^2 = 3.4 \times 10^{31}$, so electrons $= 3.4 \times 10^{31} \div 5.0 \times 10^{21} \approx 6.8 \times 10^{9}$.

## Visuals needed

- `crystal` (new, for kit `physics-2d`): a flat 2D silicon lattice with bonds of two electrons each, swappable dopant atoms, fixed-ion rings, holes and free electrons. Until it exists: `counter`s (atoms, electrons), `segment`s (bonds, dashed edge stubs), dashed `circle`s (holes, ion rings).
- `logBars`: two bars on a powers-of-ten scale. Until it exists: `segment`s (axis, grid lines), `text` labels, `rect` bars.
- `table`, `panel`: free electrons and holes, working, recap rules.

## Next up

`pn-junction`: join p-type and n-type silicon; electrons and holes meet at the boundary and build a barrier that lets current through one way only.
