---
id: nmr-spectroscopy
module: 17-biomolecules-and-analysis
title: 'NMR: listening to hydrogen atoms'
summary: Two bottles hold molecules with the same atoms and the same bonds. Put them in a strong magnet, tune in with radio waves, and every hydrogen atom tells you who its neighbours are.
level: advanced
minutes: 10
requires: [infrared-spectroscopy]
curricula: [A Level 9701]
---

# NMR: listening to hydrogen atoms

## Why this matters

Propan-1-ol and propan-2-ol have the same formula, the same mass and the same bonds, so mass spectra and infrared barely tell them apart. NMR (nuclear magnetic resonance) can, because it reports on every hydrogen atom and its neighbours. It is the most used tool for working out structures in chemistry, and the same physics, in a much bigger magnet, is the MRI scanner in a hospital.

## Goals

1. Explain how hydrogen nuclei absorb radio waves in a magnet (ticks at step 2)
2. Use chemical shift to tell where a hydrogen sits (ticks at step 3)
3. Count hydrogen environments and use peak areas (ticks at step 5)
4. Explain splitting with the n + 1 rule (ticks at step 6)
5. Tell isomers apart from their NMR spectra (ticks at step 7)

## Misconceptions this lesson fixes

- **"Nuclear" means radioactive** → it means the atom's nucleus; nothing is split or made radioactive (step 2).
- **There is one peak for each hydrogen atom (or each carbon)** → H atoms in the same environment share one peak; methoxymethane's six H give one peak (step 5).
- **Isomers with the same formula give the same spectrum** → ethanol and methoxymethane, and the two propanols, give very different spectra (steps 5 and 7).

## Metrics (HUD)

| key   | label      | meaning                                           |
| ----- | ---------- | ------------------------------------------------- |
| peaks | Peaks      | number of peaks (hydrogen environments)           |
| ratio | Peak areas | ratio of the areas, i.e. of the numbers of H      |
| split | Splitting  | how the peaks split in a high-resolution spectrum |

Checks: shifts (CDCl₃, rounded) ethanol $\ce{CH3}$ δ 1.2 (triplet), $\ce{CH2}$ δ 3.7 (quartet), OH δ 2.6 (singlet, varies); methoxymethane δ 3.3 (6 H, singlet); propan-1-ol δ 0.9, 1.6, 3.6, OH 2.3 → 4 peaks, 3 : 2 : 2 : 1; propan-2-ol δ 1.2, 4.0, OH 2.0 → 3 peaks, 6 : 1 : 1. Shift ranges (Cambridge data booklet, rounded): C–H in a chain 0.9–1.7, H–C–C=O 2.0–2.7, H–C–O 3.3–4.3, benzene ring 6.5–8.0, –CHO 9.4–10.0, –COOH 10–12, O–H about 1–5. Splitting: 2 neighbours → ↑↑, ↑↓, ↓↑, ↓↓ → 1 : 2 : 1; 3 neighbours → 1 : 3 : 3 : 1 (binomial). Formulas: ethanol and methoxymethane $\ce{C2H6O}$ (2 C, 6 H, 1 O ✓); propanols $\ce{C3H8O}$, $M_r$ = 36 + 8 + 16 = 60 ✓. Step 2 spins: 5 with the field, 3 against, then 2 flipped. MRI: body about 60 % water; 1.5–3 T ÷ Earth's ≈ 50 µT = 30 000–60 000, "tens of thousands" ✓.

## Storyboard

### Step 1 · Twin bottles · problem

**Title:** Same atoms, same bonds: which is which?

**Scene:** Top: `text` $\ce{CH3-CH2-CH2-OH}$ "propan-1-ol" (left) and $\ce{CH3-CH(OH)-CH3}$ "propan-2-ol" (right). Bottom left: two stoppered tubes (`glass` tube) marked "?". Right: `panel` "both: $\ce{C3H8O}$, $M_r = 60$", "IR: O–H, C–H, C–O in both", "where is the OH?" (highlighted).

**Body:**

Two bottles hold propan-1-ol and propan-2-ol, but the labels are lost. Both are $\ce{C3H8O}$ with $M_r = 60$, so the mass spectrum gives the same molecular ion. Both have O–H, C–H and C–O bonds, so their infrared spectra look almost the same.

The only difference is <b>where the OH sits</b>: on the end carbon or the middle one. <b>Is there a way to see which carbon it is on?</b>

**Callout (concept):** Molecules with the same formula but a different structure are isomers. Telling them apart is one of the most common jobs in a chemistry lab.

**Changes:** `+ two unlabelled bottles` · `+ the two possible structures` · `+ what we already know`

**Metrics:** peaks = ? · ratio = ? · split = ?

### Step 2 · Tiny magnets · explore

**Title:** Hydrogen nuclei are tiny magnets

**Scene:** A box (`rect`) with eight hydrogen nuclei: orange dots (`circle`) with arrows (`segment`, arrow end) pointing every way. "On" adds magnet poles above and below (`rect`s "magnet N", "magnet S") and the arrows turn up (5) or down (3). "On + radio" adds a green radio wave (open `polygon`) coming in from the right; two of the up arrows flip down and turn green. Right: `panel` describing each case.

**Body:**

The nucleus of a hydrogen atom is a single proton. It spins, and that makes it behave like a tiny bar magnet. Normally these little magnets point every which way.

In a strong magnet they line up, either with the field or against it, and pointing against it takes a little more energy. A radio wave of <b>exactly the right frequency</b> flips them. Switch through the three cases: the machine records which radio frequencies are absorbed.

**Callout (warn):** "Nuclear" here means the nucleus of an atom, not radioactivity. Nothing is split and nothing becomes radioactive. NMR stands for nuclear magnetic resonance, and hospitals use it in MRI scanners.

**Changes:** `− bottles and structures` · `+ eight hydrogen nuclei as arrows` · `~ magnet off, on, on with radio waves (toggle)` · `+ panel`

**Metrics:** peaks = ? · ratio = ? · split = ?

**Interaction:** `toggle` "Magnet": off (start) / on / on + radio. Panel: off "each H nucleus: tiny magnet", "no field: any direction", "no signal"; on "strong field: they line up", "with it (5), against it (3)", "against costs more energy"; radio "radio of the right frequency", "flips 2: energy absorbed", "the machine records it".

### Step 3 · Chemical shift · insight

**Title:** Neighbours shift the signal

**Scene:** The spins go. A δ scale from 12 (left) to 0 (right), "δ / ppm", with "TMS" at 0. Coloured bands (`rect`s) in three rows, each labelled: "C–H in a chain" 0.9–1.7, "H–C–C=O" 2.0–2.7, "H–C–O" 3.3–4.3, "benzene ring" 6.5–8.0, "–CHO" 9.4–10.0, "–COOH" 10–12. Under the axis an arrow pointing left: "near O, C=O or a ring: further left".

**Body:**

The electrons around a hydrogen shield it from the magnet a little. A nearby oxygen pulls electrons away, so that H feels more of the field and absorbs at a slightly different frequency.

Chemists measure this <b>chemical shift</b>, δ, in parts per million (ppm) from a standard substance, TMS, set at 0. As in infrared, the scale runs backwards: δ grows to the left. H atoms near oxygen sit at δ 3.3–4.3; H in a plain carbon chain sit near δ 1.

**Callout (tip):** The H on an O–H group is the odd one out: its δ can be anywhere from about 1 to 5, depending on the solvent and how much hydrogen bonding there is.

**Changes:** `− nuclei and magnet` · `+ δ scale from 12 to 0` · `+ where each kind of H appears`

**Metrics:** peaks = ? · ratio = ? · split = ?

### Step 4 · Ethanol's peaks · explore

**Title:** One peak for each kind of hydrogen

**Scene:** Top left: ethanol drawn with every H (`molecule`, letters), with dashed boxes (`rect`) around the $\ce{CH3}$ group, the $\ce{CH2}$ group and the OH. Bottom: low-resolution spectrum (δ 5 → 0) with three peaks (`plot`): δ 3.7 "2 H", δ 2.6 "1 H", δ 1.2 "3 H". Top right: `panel` "tap a group of H atoms", "same surroundings: one peak", "area ∝ number of H". A tapped group's box and peak turn green and the first panel line describes it, e.g. "$\ce{CH3}$: 3 H, far from O: δ 1.2".

**Body:**

H atoms in the same surroundings, the same <b>environment</b>, absorb together and give one peak. Ethanol, $\ce{CH3CH2OH}$, has three environments: the three H of $\ce{CH3}$, the two of $\ce{CH2}$ and the one on O.

Tap each group. The <b>area under each peak</b> is proportional to the number of H atoms in it, so the areas are 3 : 2 : 1.

**Callout (tip):** The machine also draws an integration line that climbs a step at each peak. The step heights give the ratio of H atoms.

**Changes:** `− shift chart` · `+ ethanol with its three groups boxed` · `+ low-resolution spectrum` · `~ tap a group to light up its peak`

**Metrics:** peaks = 3 · ratio = 3 : 2 : 1 · split = ?

**Interaction:** `tap` "Tap a group of H atoms", mode one, targets: the three group boxes. Tapping one highlights it and its peak; the panel says "$\ce{CH3}$: 3 H, far from O: δ 1.2", "$\ce{CH2}$: 2 H on C next to O: δ 3.7" or "OH: 1 H on O: δ 2.6 (varies)".

### Step 5 · Methoxymethane · predict

**Title:** How many peaks for $\ce{CH3OCH3}$?

**Scene:** Ethanol is replaced by methoxymethane (letters, every H) with both $\ce{CH3}$ groups boxed; empty δ axis with a "?". Panel: "$\ce{CH3OCH3}$, formula $\ce{C2H6O}$", "same formula as ethanol", "how many peaks?". After the reveal: both boxes turn green, one tall green peak at δ 3.3 labelled "6 H, δ 3.3"; panel "both $\ce{CH3}$ on the same O", "one environment: 1 peak".

**Body:**

Methoxymethane has the same formula as ethanol, $\ce{C2H6O}$, but its O sits in the middle. How many peaks does it give?

After the reveal:

<b>One peak.</b> All six H are on carbons joined to the same oxygen, and the molecule looks the same from either end. One environment, one peak, at δ 3.3 because each H–C is next to an O.

Same formula as ethanol, completely different spectrum: <b>NMR tells isomers apart</b>.

**Callout (insight):** To test whether two H are in the same environment, swap them: if the molecule looks exactly the same afterwards, they give one peak.

**Changes:** `− ethanol and its peaks` · `+ methoxymethane with empty axes` · `~ (after you answer) one tall peak at δ 3.3`

**Metrics:** peaks = ? · ratio = ? · split = ? (after the answer: peaks = 1 · ratio = 6 H)

**Interaction:** `predict`: "Methoxymethane gives…" Choices: (a) 6 peaks, one for each H (b) 2 peaks, one for each carbon (c) 1 peak ✔ (d) 3 peaks, like ethanol, because the formula is the same. Hint for (a): "H atoms in the same surroundings absorb together. Are any of these six H in different surroundings?" Hint for (b): "Look from each $\ce{CH3}$: both are joined to the same O, so both are in the same environment." Hint for (d): "Same formula, different structure: here there is no O–H and no $\ce{CH2}$."

### Step 6 · Split peaks · prove

**Title:** Neighbours split peaks: the n + 1 rule

**Scene:** Top left: "$\ce{CH3}$ peak: 2 neighbours" with the ways two neighbouring H can point: "↑↑" (1 way), "↑↓ ↓↑" (2 ways), "↓↓" (1 way), and "lines 1 : 2 : 1". Top right: "$\ce{CH2}$ peak: 3 neighbours": "↑↑↑" 1, "↑↑↓ ×3" 3, "↑↓↓ ×3" 3, "↓↓↓" 1, and "lines 1 : 3 : 3 : 1". Bottom: high-resolution ethanol spectrum (δ 4.5 → 0): a quartet at 3.7, a singlet at 2.6 and a triplet at 1.2, each labelled.

**Body:**

Look closer and the peaks split into lines. The H on the next carbon are tiny magnets too. Each points with or against the field and nudges the signal a little up or down.

The $\ce{CH3}$ has 2 H next door. They can point ↑↑, ↑↓, ↓↑ or ↓↓: three different nudges, the middle one twice as likely. So its peak splits into <b>3 lines, 1 : 2 : 1</b>. The $\ce{CH2}$ has 3 neighbours: 4 lines, 1 : 3 : 3 : 1. <b>n neighbouring H give n + 1 lines.</b>

**Callout (concept):** The O–H peak stays a single line: its H hops between molecules so fast that the nudges from its neighbours average out.

**Changes:** `− methoxymethane` · `+ high-resolution spectrum of ethanol` · `+ the ways neighbours can point`

**Metrics:** peaks = 3 · ratio = 3 : 2 : 1 · split = triplet, quartet

### Step 7 · Name the bottles · technique

**Title:** How many peaks for propan-1-ol?

**Scene:** The two structures from step 1 return (same ids) with a "?" under each. After the answer: a low-resolution spectrum under each, with peak areas written above the peaks: propan-1-ol δ 3.6 (2), 2.3 (1), 1.6 (2), 0.9 (3), titled "4 peaks: 3 : 2 : 2 : 1"; propan-2-ol δ 4.0 (1), 2.0 (1), 1.2 (6), titled "3 peaks: 6 : 1 : 1".

**Body:**

Back to the two bottles. Count the hydrogen environments in propan-1-ol, $\ce{CH3CH2CH2OH}$. How many peaks will its spectrum have?

After the reveal:

<b>4.</b> In $\ce{CH3-CH2-CH2-OH}$ every carbon has different neighbours, so there are four environments, with areas 3 : 2 : 2 : 1.

Propan-2-ol has two identical $\ce{CH3}$ groups on the middle carbon: three peaks, areas 6 : 1 : 1. The bottle whose spectrum has three peaks, one of them six times as big, is propan-2-ol.

**Callout (tip):** Count environments group by group from one end of the molecule, and check for symmetry: groups that swap into each other share a peak.

**Changes:** `− ethanol spectrum` · `+ the two structures` · `~ (after you answer) both spectra with their peak areas`

**Metrics:** peaks = ? · ratio = ? · split = ? (after the answer: peaks = 4 · ratio = 3 : 2 : 2 : 1)

**Interaction:** `input`: "Peaks for propan-1-ol:" Answer 4, tolerance 0. Hint for 8: "That counts every H. H atoms in the same environment share one peak." Hint for 3: "Three is propan-2-ol, whose two $\ce{CH3}$ groups match. In propan-1-ol each carbon is different." Hint for 2: "Count each carbon's H separately, and the H on O as well." Other: "Count the groups: $\ce{CH3}$, $\ce{CH2}$, $\ce{CH2}$, OH."

### Step 8 · MRI scanners · insight

**Title:** NMR inside a hospital scanner

**Scene:** Left: an MRI scanner seen end-on: a big grey ring (`circle`, filled) with a bore (`circle`) and a patient bed (`rect`) passing through it; labels "magnet ring: 1.5–3 T" and "patient lies on the bed". Right: `panel` "MRI": "body: about 60 % water", "H in water and fat give signals", "radio waves, strong magnet", "no X-rays, no radioactivity" (highlighted).

**Body:**

Your body is about 60 % water, so it is full of hydrogen nuclei. An MRI (magnetic resonance imaging) scanner is an NMR machine big enough for a person. It maps where the hydrogen signals come from, slice by slice.

Water in different tissues, and fat, give slightly different signals, so the picture shows soft tissue such as the brain, muscles and the discs of the spine, which X-rays show poorly.

**Callout (insight):** The magnet in an MRI scanner is about 1.5 to 3 tesla, tens of thousands of times stronger than the Earth's magnetic field. That is why no metal objects are allowed in the room.

**Changes:** `− propanol spectra` · `+ an MRI scanner` · `+ facts panel`

**Metrics:** peaks = 3 · ratio = 3 : 2 : 1 · split = triplet, quartet

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: ethanol with its three groups boxed (same ids as step 4). Right: `panel` "Rules": "Magnet + radio: H nuclei flip", "One peak per H environment", "Near O: larger δ, to the left", "Peak area ∝ number of H", "n neighbours: n + 1 lines".

**Body:**

<ul class="takeaways"><li>In a strong magnet, hydrogen nuclei absorb radio waves of a frequency set by their surroundings.</li><li>Each hydrogen <b>environment</b> gives one peak; H atoms that swap by symmetry share a peak.</li><li><b>Chemical shift</b> δ (ppm, TMS = 0) grows to the left; H near O sit at δ 3.3–4.3.</li><li>The <b>area</b> under a peak is proportional to the number of H: ethanol 3 : 2 : 1.</li><li><b>n + 1 rule</b>: n neighbouring H split a peak into n + 1 lines (triplet 1 : 2 : 1, quartet 1 : 3 : 3 : 1).</li></ul>

**Callout (next):** Next: medicines, where chemists use these tools to make and check drugs such as aspirin.

**Changes:** `− scanner` · `+ ethanol` · `+ recap card`

**Metrics:** peaks = 3 · ratio = 3 : 2 : 1 · split = triplet, quartet

## Recap

- H nuclei in a magnet absorb radio waves; the frequency depends on their surroundings.
- Number of peaks = number of H environments; symmetric groups share a peak.
- Chemical shift δ (ppm from TMS) grows to the left: chain C–H ≈ 1, H–C–O 3.3–4.3, –COOH 10–12.
- Peak area ∝ number of H in that environment.
- n neighbouring H on the next carbon → n + 1 lines; O–H usually a singlet.

## Practice

1. How many peaks does ethane, $\ce{CH3CH3}$, give? — **Answer:** 1 — _Why:_ both $\ce{CH3}$ groups are the same; all six H share one environment.
2. Give the ratio of peak areas for ethanol. — **Answer:** 3 : 2 : 1 — _Why:_ 3 H in $\ce{CH3}$, 2 in $\ce{CH2}$, 1 in OH.
3. Into how many lines is the $\ce{CH3}$ peak of propan-2-ol split? — **Answer:** 2 (a doublet) — _Why:_ its neighbouring carbon carries 1 H, and 1 + 1 = 2.
4. Which appears further left: H on a carbon next to O, or H in a plain carbon chain? — **Answer:** H next to O — _Why:_ oxygen pulls electrons away, so the H is less shielded and its δ is larger (3.3–4.3 vs about 1).
5. An unknown $\ce{C2H6O}$ gives a single peak at δ 3.3. Is it ethanol or methoxymethane? — **Answer:** methoxymethane — _Why:_ ethanol would give three peaks (3 : 2 : 1); one peak means all six H are alike, as in $\ce{CH3OCH3}$.

## Visuals needed

- NMR spectrum (built in the lesson): one `plot` per peak on a frame whose x is −δ, so δ grows to the left; Lorentzian lines, binomial heights for split peaks, a hand-drawn axis (`segment`, `text`).
- Nuclear spins (built in the lesson): `circle` nuclei with `segment` arrows whose ends tween; magnet poles as `rect`s; a radio wave as an open sine `polygon`.
- Shift chart: coloured `rect` bands above the δ axis.
- `molecule` (letters mode) for ethanol and methoxymethane, with dashed `rect` tap targets around each group; `glass` tubes; MRI scanner from `circle`s and a `rect`; `panel`, `text`.

## Next up

`chemistry-in-medicine`: making a medicine, aspirin, and checking what you made.
