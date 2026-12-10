---
id: semiconductors
module: 17-electronics
title: Conductors, insulators and semiconductors
summary: Copper conducts, glass doesn't, and silicon sits in between and conducts better when warm. Energy bands explain all three.
level: advanced
minutes: 10
requires: [resistivity-and-drift, energy-levels-and-lasers]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Conductors, insulators and semiconductors

## Why this matters

Every phone, laptop and solar panel is built on silicon. Silicon is a strange in-between material: it conducts far worse than copper and far better than glass, and it conducts <b>better</b> when it gets warm, the opposite of a metal wire. In this lesson the energy levels you met in atoms explain why.

## Goals

1. See how the energy levels of many atoms spread into bands in a solid (ticks at step 2)
2. Tell conductors, semiconductors and insulators apart by their energy gap (ticks at step 3)
3. Explain current in a semiconductor with electrons and holes (ticks at step 4)
4. Explain why warming a semiconductor makes it conduct better (ticks at step 7)

## Misconceptions this lesson fixes

- **Heating always makes things conduct worse** → it does for copper (resistance up 31% from 20 °C to 100 °C), but silicon's free electrons multiply about 170 times (steps 6–7).
- **Insulators have no electrons to move** → diamond is full of electrons; they are stuck in a full band behind a wide gap (step 3).
- **A hole is a positive particle** → it is a missing electron; it moves because neighbouring electrons shuffle into it (step 4).
- **Semiconductors are just bad conductors** → their number of free charges changes enormously with temperature, which is what makes them useful (steps 5 and 7).

## Metrics (HUD)

| key  | label          | meaning                                                          |
| ---- | -------------- | ---------------------------------------------------------------- |
| gap  | Energy gap     | energy between the full band and the empty band, in eV           |
| free | Free electrons | how many atoms there are for each electron free to carry current |
| temp | Temperature    | temperature of the material, °C                                  |

Constants and checks (python): rods 1 cm long and 1 mm² across, so $L/A = 0.01\ \text{m} \div 10^{-6}\ \text{m}^2 = 10^4\ \text{m}^{-1}$. Resistivities at 20 °C: copper $1.68 \times 10^{-8}\ \Omega$ m → $R = 1.7 \times 10^{-4}\ \Omega$; pure silicon $2.3 \times 10^{3}\ \Omega$ m → $2.3 \times 10^7\ \Omega$; glass about $10^{12}\ \Omega$ m → about $10^{16}\ \Omega$. Copper: $8.5 \times 10^{28}$ atoms and free electrons per m³, so 1 per atom. Silicon: $4.99 \times 10^{28}$ atoms per m³ ($\approx 5.0 \times 10^{28}$); 1 g has $6.022 \times 10^{23} / 28.09 = 2.14 \times 10^{22}$ atoms. Gaps: silicon 1.12 eV, diamond 5.5 eV, germanium 0.67 eV. Free electrons in pure silicon, $n_i(T) = n_i(300\ \text{K}) (T/300)^{3/2} e^{-E_g/2k_BT}$ scaled from $n_i(300\ \text{K}) = 1.0 \times 10^{16}\ \text{m}^{-3}$, $E_g = 1.12$ eV, $k_B = 8.617 \times 10^{-5}$ eV/K: 0 °C $1.03 \times 10^{15}$ (×0.18 of 20 °C), 20 °C $5.82 \times 10^{15}$ (1 per $8.6 \times 10^{12}$ atoms, "about 1 in 9 trillion"), 30 °C ×2.18, 60 °C ×17.3, 100 °C $9.69 \times 10^{17}$ (×166, "about 170 times"; 1 per $5.2 \times 10^{10}$ atoms), 120 °C ×437. Typical jiggle energy $k_BT$ at 20 °C (293 K) $= 0.0253$ eV; $1.12 / 0.0253 = 44$; $5.5 / 0.0253 = 218$. Copper: temperature coefficient $\alpha = 0.0039$ per °C, so from 20 °C to 100 °C, $R$ is multiplied by $1 + 0.0039 \times 80 = 1.31$. (NCERT quotes an older $n_i = 1.5 \times 10^{16}\ \text{m}^{-3}$ at 300 K; the story is the same: a few trillion atoms per free electron.)

## Storyboard

### Step 1 · Three rods · problem

**Title:** Same size, wildly different

**Scene:** Left: three rods (`polygon` rectangles, x 40–260, 30 high) at y 120, 210 and 300: copper (tone `unknown`), pure silicon (tone `blue`), glass (tone `teal`, faint), each named above it. Right: a `table` (x 330): "Rod 1 cm long, 1 mm² across" | "Resistance"; rows "copper | $1.7 \times 10^{-4}\ \Omega$", "silicon | $2.3 \times 10^{7}\ \Omega$", "glass | about $10^{16}\ \Omega$". Bottom: `text` "Why such huge differences?" and "And why is silicon in every phone?" (tone `unknown`).

**Body:**

Take three rods, each 1 cm long and 1 mm² across: copper, pure silicon and glass. Their resistances, from $R = \rho L/A$, are in the table.

Silicon resists about $10^{11}$ times more than copper, and glass about 400 million times more than silicon. Materials with resistance in between, like silicon, are called <b>semiconductors</b>. <b>What makes them so different?</b>

**Callout (concept):** $\rho$ (rho) is the resistivity: how strongly a material resists, whatever its size. Copper's is $1.7 \times 10^{-8}\ \Omega$ m, pure silicon's $2.3 \times 10^{3}\ \Omega$ m.

**Changes:** `+ three rods` · `+ table of resistances` · `+ the question`

**Metrics:** gap = ? · free = ? · temp = 20 °C

### Step 2 · Levels become bands · explore

**Title:** Many atoms, many levels

**Scene:** Rods and table go. An energy axis (`segment` with arrow, x 70, y 360 → 50, label "energy"). Two groups of level lines (`segment`s, x 120–340): an upper group around y 130 (muted, "empty") and a lower group around y 260 (accent, each with an electron `counter`, "full"). Under them, a row of silicon atoms (`counter`s, r 14, tone `blue`, "Si") at y 395. With $N$ atoms, each group has $N$ lines, spread out as $E_0 + W\cos\left(\dfrac{j\pi}{N+1}\right)$, $j = 1 \ldots N$. Right: `panel` (x 420–775): "atoms side by side: N", "lines in each group: N". Below it: "A 1 g chip has $2 \times 10^{22}$ atoms:" / "its lines merge into bands."

**Body:**

You know that an electron in an atom can only have certain energies, its <b>energy levels</b>. Here each silicon atom has a full level (its electrons are there) and an empty level above it.

Drag the slider to put more atoms side by side. When atoms are close, each level <b>splits</b>: $N$ atoms give $N$ lines, packed into the same range. In a real crystal there are so many lines that they merge into a smooth <b>band</b>.

**Callout (concept):** Two electrons can't share exactly the same state, so when atoms meet, their levels have to shift apart.

**Changes:** `− rods and table` · `+ energy levels for N atoms` · `+ atoms slider`

**Metrics:** gap = ? · free = ? · temp = 20 °C

**Interaction:** `slider`: number of atoms, 1–8 (starts at 1). The atoms, the level lines and the panel update live.

### Step 3 · Three kinds of solid · explore

**Title:** It's all about the gap

**Scene:** The atoms go; the axis stays (x 80). Two bands (`polygon` rectangles, x 140–400): the full band (y 300–370, accent, filled, with a row of electron `counter`s and "full band" under it) and the empty band above (muted outline, "empty band" inside). A double-headed `segment` at x 420 spans the gap, with its size beside it. Right: `panel` (x 520–775) titled with the material. Scale 30 scene units per eV, so the empty band moves when you switch:

- **Copper:** empty band y 230–300, touching the full one; label "no gap". Panel: "gap: none", "empty levels right", "next to the full ones", "1 free electron per atom".
- **Silicon:** empty band starts 1.12 eV (34 units) above the full one, y 196–266. Panel: "gap: 1.12 eV", "1 free electron per 9 trillion atoms".
- **Diamond:** empty band starts 5.5 eV (165 units) above, y 65–135. Panel: "gap: 5.5 eV", "practically no free electrons".

**Body:**

In a solid, the electrons that hold the atoms together fill a <b>full band</b>. Above it is an <b>empty band</b>. To carry current, an electron needs empty levels to move into, so electrons in a completely full band can't carry any.

Switch between the three. In a metal the empty levels sit right next to the full ones. In an insulator there is a wide <b>energy gap</b>. A semiconductor has a <b>small gap</b>.

**Callout (concept):** An electronvolt (eV) is the energy an electron gains crossing 1 volt: $1\ \text{eV} = 1.6 \times 10^{-19}$ J.

**Changes:** `− atoms` · `+ full and empty bands` · `+ conductor / semiconductor / insulator switch`

**Metrics:** gap = 1.12 eV · free = 1 in 9 trillion · temp = 20 °C (copper: gap = none · free = 1 per atom; diamond: gap = 5.5 eV · free = almost none)

**Interaction:** `toggle`: "Copper", "Silicon", "Diamond" (starts on Silicon). The empty band, the gap arrow, the panel and the metrics update.

### Step 4 · Electrons and holes · insight

**Title:** Two ways to carry current

**Scene:** Bands drawn as two rows of eight seats (`polygon` outlines, 50 × 40, x 140–680). Top row (y 120–160) "empty band"; bottom row (y 260–300) "full band": an electron `counter` in every seat except seat 4, whose electron has jumped to the top row. The empty seat is a `circle` (dashed, tone `result`) labelled "hole". A "−" (x 80) and "+" (x 752) at the ends for the battery. Row labels "empty band" and "full band" at the left above each row; "free electron" above the jumped electron. Under the rows: "electron drifts towards + →" (accent) and "← hole drifts towards −" (result). The time slider moves the top electron one seat right per tick, and in the bottom row the electron left of the hole moves into it, so the hole moves one seat left.

**Body:**

Now and then an electron in silicon gets enough energy to jump the gap. It is free to move through the empty band. It also leaves a gap in the full band, called a <b>hole</b>.

Connect a battery and drag the slider. The free electron drifts towards +. In the full band, a neighbour slides into the hole, then the next one does, so the <b>hole drifts the other way</b>, as if it were a positive charge. A semiconductor carries current both ways at once.

**Callout (warn):** A hole is not a particle. It is a missing electron, like the gap in a full row of parked cars. The cars move one way; the gap moves the other.

**Changes:** `− band picture` · `+ two rows of seats: one electron jumped up, leaving a hole` · `+ time slider`

**Metrics:** gap = 1.12 eV · free = 1 in 9 trillion · temp = 20 °C

**Interaction:** `slider`: time, 0–3 ticks (starts at 0). The free electron, the shuffling electrons and the hole move live.

### Step 5 · Why the gap matters · derive

**Title:** A small gap, a few jumps

**Scene:** Seats go. Three bars (`polygon`, scale 50 scene units per eV, baseline y 380) labelled under: "typical jiggle at 20 °C" (0.025 eV: a thin line), "silicon gap" (1.12 eV, 56 high, tone `blue`), "diamond gap" (5.5 eV, 275 high, tone `teal`); values above each. Right: `panel` "At 20 °C" (x 480–775): "jiggle ≈ 0.025 eV", "silicon gap = 44 jiggles", "diamond gap = 218 jiggles", "silicon: 1 in 9 trillion atoms", "diamond: practically none".

**Body:**

Heat makes the atoms jiggle, and the jiggling hands out energy to the electrons. At 20 °C a typical share is about <b>0.025 eV</b>. To jump silicon's gap, an electron needs 44 times that, all at once.

That is rare, like a long lucky run of dice throws, and every extra step needed makes it far rarer. In silicon, about <b>1 atom in 9 trillion</b> loses an electron this way: few, but enough to carry a small current. Diamond's gap is 218 times the typical share, and practically no electrons ever cross it.

**Callout (insight):** Copper doesn't need any jumps: its electrons already have empty levels right next to them. That is why it conducts so well.

**Changes:** `− seats` · `+ bars comparing the jiggle energy with the gaps` · `+ working panel`

**Metrics:** gap = 1.12 eV · free = 1 in 9 trillion · temp = 20 °C

### Step 6 · Heat them up · predict

**Title:** What happens when they get hot?

**Scene:** Bars go. Left: a copper rod and a silicon rod (`polygon`s, x 60–300, y 140 and 250), each with three small flames (`polygon` triangles, tone `error`) under it, and the heading "20 °C → 100 °C". Right: two `card`s (x 470–770): "Copper: ?", "Silicon: ?". After the reveal they flip: "Copper: resistance up 31%" (tone `error`), "Silicon: free electrons × 170" (tone `result`).

**Body:**

Warm both rods from 20 °C to 100 °C. What happens to how well each one conducts?

After the reveal:

<b>Copper conducts worse</b>: its atoms jiggle more and get in the electrons' way, so its resistance goes up by 31%.

<b>Silicon conducts better</b>: the stronger jiggling lets far more electrons jump the gap. Its free electrons multiply about 170 times.

**Changes:** `− bars` · `+ copper and silicon rods, heated` · `~ (after you answer) the cards turn over`

**Metrics:** gap = 1.12 eV · free = ? · temp = 100 °C (after the answer: free = 1 in 52 billion)

**Interaction:** `predict`: "Warmed from 20 °C to 100 °C…" Choices: (a) "both conduct worse: heat always increases resistance" (b) "both conduct better" (c) "copper conducts worse, silicon conducts better" ✔ (d) "copper conducts better, silicon conducts worse". Hint for (a): "That's true for metals. But in silicon, heat is what frees the electrons in the first place." Hint for (b): "In copper every atom already gives a free electron. Heat can't add more, but it makes the atoms jiggle in their way." Hint for (d): "Think about which one needs heat to free its electrons."

### Step 7 · Warmer silicon · explore

**Title:** Turn up the temperature

**Scene:** Rods and cards go. Left: `axes` (x 80–460, y 50–370): temperature 0–120 °C across, "free electrons (× the number at 20 °C)" 0–500 up. A `plot` of $n_i(T)/n_i(20\ °\text{C})$ and a `point` at the slider's temperature with guides. Right: `panel` (x 500–775) titled "At 60 °C": "silicon: free electrons × 17", "copper: resistance × 1.16". Note under it: "Copper gets a little worse;" / "silicon gets far better."

**Body:**

Drag the temperature. Warming silicon from 20 °C to 30 °C already more than <b>doubles</b> its free electrons, and the curve gets steeper and steeper.

Copper changes only gently, and the other way. This is why a semiconductor's resistance can be used to measure temperature, and why chips need cooling: a hot chip lets current through where it shouldn't.

**Callout (warn):** Heat makes a metal conduct worse but a semiconductor conduct better. A rule learned for metal wires is not a rule for every material.

**Changes:** `− rods and cards` · `+ graph of free electrons against temperature` · `+ temperature slider`

**Metrics:** gap = 1.12 eV · free = 1 in 9 trillion · temp = 20 °C (live: 0 °C → 1 in 48 trillion, 60 °C → 1 in 495 billion, 100 °C → 1 in 52 billion, 120 °C → 1 in 20 billion)

**Interaction:** `slider`: temperature, 0–120 °C in steps of 10 °C (starts at 20 °C). The point, the panel and the metrics update live.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the three band pictures side by side, small (copper, silicon, diamond), each labelled "conductor", "semiconductor", "insulator". Right: a `panel` of rules.

**Body:**

- In a solid, atoms' energy levels spread into <b>bands</b>: a full band and an empty band above it.
- <b>Conductor</b> (copper): empty levels right next to the full ones. <b>Insulator</b> (diamond): a wide gap, 5.5 eV. <b>Semiconductor</b> (silicon): a small gap, 1.12 eV.
- An electron that jumps the gap leaves a <b>hole</b>; electrons and holes both carry current.
- Warming a semiconductor frees many more electrons, so it conducts <b>better</b>; a metal conducts worse.

**Callout (next):** Next: add a pinch of another element to silicon and you can choose how many electrons or holes it has. That is doping.

**Changes:** `− graph` · `+ the three band pictures` · `+ recap card`

**Metrics:** gap = 1.12 eV · free = 1 in 9 trillion · temp = 20 °C

## Recap

- Many atoms together turn each energy level into a band.
- Conductor: no gap. Semiconductor: small gap (silicon 1.12 eV). Insulator: big gap (diamond 5.5 eV).
- A jump across the gap makes a free electron and a hole; both carry current.
- At 20 °C, about 1 silicon atom in 9 trillion frees an electron; at 100 °C, about 170 times more.
- Hotter: metals conduct worse, semiconductors conduct better.

## Practice

1. Silicon's gap is 1.12 eV and diamond's is 5.5 eV. Which conducts better at room temperature? — **Answer:** silicon — _Why:_ its smaller gap lets some electrons jump into the empty band; across diamond's gap practically none do.
2. Germanium's gap is 0.67 eV. At the same temperature, does pure germanium have more or fewer free electrons than pure silicon? — **Answer:** more — _Why:_ a smaller gap needs a smaller lucky share of jiggle energy, so jumps happen far more often.
3. At 20 °C, pure silicon has 1 free electron for every $8.6 \times 10^{12}$ atoms. A 1 g chip has $2.1 \times 10^{22}$ atoms. About how many free electrons does it have? — **Answer:** about $2.4 \times 10^{9}$ (2.4 billion) — _Why:_ $2.1 \times 10^{22} \div 8.6 \times 10^{12} \approx 2.4 \times 10^{9}$.
4. A battery's + end is on the right. Which way do the holes in a semiconductor drift? — **Answer:** left, towards the − end — _Why:_ electrons drift right, towards +; each one that fills a hole leaves a new hole to its left, so the hole moves left, like a positive charge.
5. A copper wire has a resistance of 2.0 Ω at 20 °C. What is its resistance at 100 °C ($\alpha = 0.0039$ per °C)? Would a pure silicon rod change the same way? — **Answer:** about 2.6 Ω; no, silicon's resistance would fall a lot — _Why:_ $2.0 \times (1 + 0.0039 \times 80) = 2.0 \times 1.31 = 2.6\ \Omega$; silicon's free electrons multiply about 170 times instead.

## Visuals needed

- `energyBands` (new, for kit `physics-2d`): an energy axis with a full band and an empty band, a gap arrow and electrons; bands can split from $N$ level lines. Until it exists: `segment`s (axis, level lines, gap arrow), `polygon` rectangles (bands), `counter`s (electrons), `circle` (hole).
- `seats`: two rows of `polygon` outlines with electron `counter`s, for electrons and holes moving.
- `card`: two result cards that flip after the prediction.
- `axes` + `plot` + `point`: free electrons in silicon against temperature.
- `table`, `panel`: resistances, working, recap rules.

## Next up

`doping`: pure silicon has very few free charges; next you add a tiny amount of phosphorus or boron to choose exactly how many electrons or holes it has.
