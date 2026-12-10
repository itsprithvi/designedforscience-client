---
id: band-theory
module: 18-modern-chemistry
title: Bands: metals, insulators and semiconductors
summary: Copper carries a current, glass carries none, and silicon carries a little that grows as it warms. Join billions of atoms' orbitals into bands and all three make sense.
level: advanced
minutes: 9
requires: [molecular-orbitals, metallic-bonding]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Bands: metals, insulators and semiconductors

## Why this matters

Every phone, solar panel and LED depends on semiconductors such as silicon, which conduct only a little and conduct better when warm or lit. Metals conduct well and get worse when hot; diamond and glass hardly conduct at all. Band theory, molecular orbitals for a whole lump of solid, explains all three with one picture.

## Goals

1. Explain how the orbitals of $N$ atoms make $N$ levels that crowd into a band (ticks at step 2)
2. Explain why a partly full band conducts and a full band can't (ticks at step 5)
3. Sort solids into metals, semiconductors and insulators by their band gap (ticks at step 6)
4. Explain why warming helps a semiconductor conduct but hinders a metal (ticks at step 7)

## Misconceptions this lesson fixes

- **Conductors conduct because they have more electrons** → diamond is packed with electrons and doesn't conduct; what matters is empty levels right above them (step 4).
- **A semiconductor is a poor metal** → its electrons must first be lifted across a gap, so it conducts better when warm, unlike a metal (step 7).
- **All the electrons in a metal carry the current** → only those near the top of the filled part can move into empty levels (step 3).

## Metrics (HUD)

| key  | label     | meaning                                                 |
| ---- | --------- | ------------------------------------------------------- |
| N    | Atoms     | how many atoms' orbitals are combined                   |
| gap  | Band gap  | energy between the top full band and the next empty one |
| band | Bands     | how full the bands are (or the temperature, in step 7)  |
| cond | Conducts? | whether a current flows                                 |

Checks (python3): 1 g of sodium: $6.02 \times 10^{23} \div 23.0 = 2.62 \times 10^{22}$ atoms, so $2.6 \times 10^{22}$ levels in the 3s band, room for $5.2 \times 10^{22}$ electrons, half filled by $2.6 \times 10^{22}$. Levels of a chain of $N$ atoms: $E_j = E_0 + 2\beta\cos\tfrac{j\pi}{N + 1}$, so $N = 1$ gives one level at the centre and the spread approaches the full band width as $N$ grows. $kT$ at 25 °C (298 K) $= 8.617 \times 10^{-5} \times 298 = 0.0257$ eV. Jump chance $e^{-E_g/2kT}$: germanium 0.67 eV $2.2 \times 10^{-6}$; silicon 1.12 eV $3.4 \times 10^{-10}$; gallium arsenide 1.42 eV $9.8 \times 10^{-13}$ (shown as $1 \times 10^{-12}$); diamond 5.5 eV $3.1 \times 10^{-47}$. Each extra 0.1 eV: $e^{0.1/0.0514} = 7.0$ times smaller. Silicon 25 °C → 100 °C: $e^{-1.12/(2 \times 8.617 \times 10^{-5} \times 373)} \div e^{-1.12/(2 \times 8.617 \times 10^{-5} \times 298)} = 80$. Copper: resistance rises 0.39% per °C, so $\times 1.29$ over 75 °C; it conducts $1/1.29 = 0.77$ as well, about a quarter less. Germanium vs silicon: $2.16 \times 10^{-6} \div 3.38 \times 10^{-10} = 6400$. Silicon: about $5 \times 10^{22}$ atoms per cm³.

## Storyboard

### Step 1 · Three rods · problem

**Title:** Why does copper conduct, glass not, and silicon a little?

**Scene:** Three rods (`rect`s) side by side at x 150, 400 and 650: copper (tone `accent`), glass (tone `teal`), pure silicon (tone `muted`), each wired up to a meter (`circle` with "A"). Under each: its name and the reading: "big current" (green), "no current" (red), "tiny current" / "bigger when warm" (blue). At the bottom: "Why so different?" (tone `unknown`).

**Body:**

Connect a battery and a meter through a copper rod and a big current flows. Through a glass rod, none. Through a rod of pure silicon, the stuff of computer chips, a tiny current flows, and it grows when the silicon is warmed.

All three are solids packed with atoms and electrons. <b>Why do electrons flow freely in one, not at all in another, and a little in the third?</b>

**Callout (concept):** A current is electrons drifting one way through a solid. The meter (A, an ammeter) measures how much flows.

**Changes:** `+ copper, glass and silicon rods` · `+ a meter on each`

**Metrics:** N = ? · gap = ? · band = ? · cond = ?

### Step 2 · Levels become bands · explore

**Title:** Many atoms, many levels

**Scene:** The rods go. Bottom left: a row of sodium atoms (`counter`s, tone `given`) with "1 sodium atom". Right: an "energy" arrow and the atoms' levels as horizontal `segment`s (x 470–700, tone `blue`) spread about y 200, with "1 level" under them. A slider adds atoms: 1, 2, 4, 8, 16, then "a lump", when the levels merge into a shaded band (`rect`) labelled "a band: too close to count" and the caption reads "about $10^{22}$ atoms in 1 g of sodium".

**Body:**

Two atoms' orbitals make two molecular orbitals. Four atoms make four, eight make eight: <b>$N$ atoms make $N$ levels</b>, all spread over about the same range of energy.

A grain of sodium has billions of billions of atoms, so its levels are packed so close they form a smooth <b>band</b>. Drag the slider to add atoms.

**Callout (insight):** This is the sea of electrons from metallic bonding, seen as orbitals: each band belongs to the whole lump of metal.

**Changes:** `− rods and meters` · `+ a row of sodium atoms` · `+ their energy levels` · `+ slider: atoms`

**Metrics:** N = 1 · gap = — · band = 1 levels · cond = ? (live: N and "N levels"; a lump: $2.6 \times 10^{22}$, "a band")

**Interaction:** `slider`: atoms (1, 2, 4, 8, 16, a lump), 1 to 6, step 1, starts at 1. The atoms, the levels, the captions and the metrics update.

### Step 3 · Half-full band · insight

**Title:** Sodium's band is only half full

**Scene:** One band (`rect`, x 140–370, y 90–310), the lower half shaded dark ("filled levels"), the upper half pale ("empty levels"), "sodium's 3s band" under it. A small green arrow points up from the top of the filled part. Right: "an empty level is right above", "a tiny push lifts electrons into it", "they move: a current flows" (green).

**Body:**

Each level holds two electrons, so a band of $N$ levels holds $2N$. Each sodium atom gives one outer electron, so its 3s band is <b>half full</b>.

Right above the top electrons lie empty levels. The tiny push from a battery lifts electrons into them, so they can move through the metal. That is why sodium, and every metal, conducts.

**Callout (tip):** The top of the filled part is where the action is. Electrons deep in the band can't move: the levels right above them are already taken.

**Changes:** `− atoms and slider` · `~ the band, half filled` · `+ a push into the empty levels`

**Metrics:** N = $2.6 \times 10^{22}$ · gap = — · band = half full · cond = yes

### Step 4 · Diamond's bands · predict

**Title:** Diamond: a full band, and a big gap

**Scene:** Two bands: a full one at the bottom (dark, "full band") and an empty one at the top (pale, "empty band"), with a red double arrow between them, "gap 5.5 eV". Right: "diamond", "a push from a battery:", "current?" (tone `unknown`). After the answer: "no current", "nowhere for electrons" / "to move into", "an insulator" (red).

**Body:**

In diamond, every outer electron is in a C–C bond. The bonding orbitals make a band that is <b>completely full</b>. The next band, made from antibonding orbitals, is empty and lies 5.5 eV higher.

Connect a battery across a diamond. Will a current flow?

After the reveal:

<b>No.</b> A full band has no empty level for its electrons to move into, and the next band is far too high for a battery's push to reach.

The energy range with no levels is called the <b>band gap</b>. A wide gap makes an insulator.

**Callout (warn):** Conducting is not about how many electrons a solid has. Diamond is packed with electrons; what it lacks is empty levels right above them.

**Changes:** `− sodium's band` · `+ a full band and an empty band` · `+ the gap between them`

**Metrics:** N = — · gap = 5.5 eV · band = full · cond = ? (after the answer: no)

**Interaction:** `predict`: "A battery across a diamond…" Choices: (a) "makes a big current: diamond is full of electrons" (b) "makes no current: the band is full and the gap too big" ✔ (c) "makes a current, because the carbon atoms touch". Hint for (a): "Having electrons is not enough. To move, an electron needs an empty level to move into." Hint for (c): "They touch, but every level in the band is taken, and the empty band is 5.5 eV up."

### Step 5 · Full means stuck · prove

**Title:** Why a full band can't carry a current

**Scene:** Two boxes of five levels each. Left, "full band, with a push": on every level a green arrow right and an orange arrow left; "5 right, 5 left: no flow" (red). Right, "half-full band, with a push": the bottom two levels have both arrows, the next two have only right arrows, the top is empty; "4 right, 2 left: a current" (green).

**Body:**

In each level of a band, one electron can move right and one can move left. In a <b>full</b> band every place is taken, so for every electron moving right there is one moving left. A push can't change that: there is nowhere new to go. No net flow.

In a <b>half-full</b> band, the push moves electrons up into empty right-moving places. Now more move right than left, and a current flows.

**Callout (concept):** So the rule is: <b>partly full band → conductor; full band with a gap above → no current</b>, until something lifts electrons across the gap.

**Changes:** `− diamond's bands` · `+ a full band with right and left movers` · `+ a half-full band after a push`

**Metrics:** N = — · gap = — · band = full vs half full · cond = no vs yes

### Step 6 · Size of the gap · explore

**Title:** Small gap, big gap

**Scene:** A full band (dark, x 120–360, y 330–400) and an empty band above it, raised 40 scene units per eV of gap, with a red double arrow for the gap. Right (x 600): the material's name, "gap: 1.12 eV", "jump chance at 25 °C:", "$3 \times 10^{-10}$", and its kind ("semiconductor", blue). A slider steps through copper (the bands overlap: "bands overlap: no gap", "no jump needed", "metal: conducts"), germanium, silicon, gallium arsenide and diamond ("insulator", red).

**Body:**

Heat can lift a few electrons across the gap. The chance for each electron is about $e^{-E_g/2kT}$, where $E_g$ is the gap and $kT = 0.0257$ eV at 25 °C. Every extra 0.1 eV of gap makes the chance about 7 times smaller.

A small gap (up to about 3 eV) gives a <b>semiconductor</b>: a few electrons jump, so it conducts a little. A big gap gives an <b>insulator</b>. Slide through the materials.

**Callout (tip):** Silicon has about $5 \times 10^{22}$ atoms in every cm³, so even a chance of $3 \times 10^{-10}$ lifts a great many electrons. Diamond's chance is effectively zero.

**Changes:** `− the right- and left-movers` · `+ two bands with a gap` · `+ slider: material`

**Metrics:** N = — · gap = 1.12 eV · band = full + empty · cond = a little (live: copper 0 (overlap), partly full, yes; germanium 0.67 eV, $2 \times 10^{-6}$; gallium arsenide 1.42 eV, $1 \times 10^{-12}$; diamond 5.5 eV, $3 \times 10^{-47}$, no)

**Interaction:** `slider`: material, 0 to 4 (copper, germanium, silicon, gallium arsenide, diamond), step 1, starts at 2 (silicon). The upper band moves, and the readout and metrics update.

### Step 7 · Warm it up · insight

**Title:** Heat helps silicon and hinders copper

**Scene:** Left: silicon's two bands ("silicon", "gap 1.12 eV") with electrons (`counter`s) in the upper band: one at 25 °C ("a few jump"), eight at 100 °C ("80 times as many jump", drawn not to scale). Right: a copper rod (`rect`, tone `accent`) with "atoms shake a little" / "conducts very well" (green), or at 100 °C "atoms shake harder" / "conducts about a quarter less" (red). A toggle switches 25 °C / 100 °C.

**Body:**

Warm silicon from 25 °C to 100 °C and the jump chance grows about <b>80 times</b>, so it conducts far better. Warm copper the same way and it conducts about a quarter less: its atoms shake harder and get in the electrons' way.

Switch between the two temperatures. This opposite behaviour is how you tell a semiconductor from a metal.

**Callout (warn):** A semiconductor is not a "bad metal". A metal's electrons are already free to move; a semiconductor's must first be lifted across the gap, which warmth or light can do.

**Changes:** `− material slider` · `+ silicon's bands and a copper rod` · `+ toggle: 25 °C / 100 °C`

**Metrics:** N = — · gap = 1.12 eV (silicon) · band = 25 °C · cond = silicon a little, copper well (live at 100 °C: silicon ×80, copper less)

**Interaction:** `toggle`: 25 °C / 100 °C, starts at 25 °C. The electrons, captions and metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: three small band pictures: "metal" (one band partly filled), "semiconductor" (small gap), "insulator" (big gap). Right: a `panel` of rules (x 400–780).

**Body:**

- The orbitals of $N$ atoms make $N$ levels; in a solid they crowd into <b>bands</b>.
- A <b>partly full</b> band conducts: empty levels sit right above the electrons. That is a metal.
- A <b>full</b> band can't carry a current: every right-mover is matched by a left-mover.
- The <b>band gap</b> decides the rest: a small gap (silicon, 1.12 eV) makes a semiconductor, a big gap (diamond, 5.5 eV) an insulator.
- Warmth helps a semiconductor conduct and makes a metal conduct a little less.

**Callout (next):** Next: light can lift electrons across gaps too. The gaps that light can jump decide what colour things are.

**Changes:** `− silicon and copper` · `+ the three kinds of band picture` · `+ rules`

**Metrics:** N = $N$ → $N$ levels · gap = metal 0, Si 1.12, C 5.5 eV · band = — · cond = —

## Recap

- $N$ atoms → $N$ levels → a band.
- Partly full band: metal. Full band + big gap: insulator. Full band + small gap: semiconductor.
- Jump chance across a gap ≈ $e^{-E_g/2kT}$.
- Heat: semiconductors conduct more, metals less.

## Practice

1. How many levels are in the 3s band of 1 g of sodium, and how many electrons fill it? — **Answer:** $2.6 \times 10^{22}$ levels; $2.6 \times 10^{22}$ electrons, half full — _Why:_ $6.02 \times 10^{23} \div 23.0 = 2.6 \times 10^{22}$ atoms, one level and one outer electron each; the levels could hold twice as many.
2. Magnesium has two outer electrons (3s²), so its 3s band is full. Yet magnesium is a metal. Why? — **Answer:** its 3s band overlaps the empty 3p band — _Why:_ with no gap, empty levels lie right above the electrons, as for copper in step 6.
3. Germanium's gap is 0.67 eV, silicon's 1.12 eV. Which conducts better when pure at 25 °C, and by roughly how much? — **Answer:** germanium, about 6,400 times — _Why:_ chances $2.2 \times 10^{-6}$ and $3.4 \times 10^{-10}$; $2.2 \times 10^{-6} \div 3.4 \times 10^{-10} \approx 6400$.
4. Graphite conducts, diamond doesn't; both are pure carbon. What must be different about graphite's bands? — **Answer:** graphite has no gap: its full and empty bands touch — _Why:_ electrons need empty levels right above them, which only a zero (or tiny) gap gives.
5. A kitchen thermometer uses a part whose resistance falls as it warms. Is it made of a metal or a semiconductor? — **Answer:** a semiconductor — _Why:_ warming lifts more electrons across its gap, so it conducts better; a metal's resistance rises when warm.

## Visuals needed

- Band diagram (built from math-2d): bands as `rect`s (dark = filled, pale = empty), levels as `segment`s, gap as a double-headed `segment`; the upper band moves with the gap (40 scene units per eV).
- Level spreading: up to 16 `segment`s at $E_0 + 2\beta\cos\tfrac{j\pi}{N+1}$, fading into a shaded band; atoms as `counter`s.
- Right- and left-movers: short `segment` arrows on level lines.
- Rods and meters: `rect`s, `circle`s with "A".
- `panel` for the rules.

## Next up

`colour-and-light`: light lifts electrons across gaps too; the colours a substance absorbs, and so the colour you see, depend on the size of its gaps.
