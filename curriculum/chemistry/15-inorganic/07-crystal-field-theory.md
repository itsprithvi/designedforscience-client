---
id: crystal-field-theory
module: 15-inorganic
title: 'Crystal field theory: why complexes are coloured'
summary: The same copper ion is pale blue in water, deep blue in ammonia and yellow-green in chloride. See how ligands split the d orbitals, and how that gap picks the colour and the magnetism.
level: advanced
minutes: 10
requires: [coordination-compounds, orbitals]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Crystal field theory: why complexes are coloured

## Why this matters

Copper sulfate is blue, but add ammonia and it turns deep blue; add concentrated hydrochloric acid and it turns yellow-green. The copper ion hasn't changed, only the ligands around it. Crystal field theory explains this with one idea: ligands split the metal's five d orbitals into two energy levels, and the size of the gap decides which light is absorbed, and even whether the complex is pulled by a magnet.

## Goals

1. Explain why the d orbitals pointing at the ligands are pushed up in energy (ticks at step 2)
2. Draw the octahedral splitting into $e_g$ and $t_{2g}$, with $+0.6\Delta$ and $-0.4\Delta$ (ticks at step 3)
3. Link a d–d jump to the colour absorbed and find Δ from a wavelength (ticks at step 4)
4. Use the spectrochemical series to compare ligands (ticks at step 5)
5. Decide between high spin and low spin and count unpaired electrons (ticks at step 6)
6. Explain why tetrahedral splitting is upside down and smaller (ticks at step 7)

## Misconceptions this lesson fixes

- **In a complex the five d orbitals still have the same energy** → the two that point at the ligands are pushed up more than the three between them (step 2).
- **A complex looks the colour it absorbs** → $\ce{[Ti(H2O)6]^3+}$ absorbs blue-green and looks purple (step 4).
- **A bigger gap absorbs redder light** → a bigger gap needs a more energetic photon, so a shorter wavelength (step 5).
- **Hund's rule always spreads electrons out** → with a large Δ, pairing up costs less than climbing to $e_g$: $\ce{[Fe(CN)6]^4-}$ has no unpaired electrons (step 6).

## Metrics (HUD)

| key   | label       | meaning                                 |
| ----- | ----------- | --------------------------------------- |
| lam   | Absorbed    | wavelength of light absorbed            |
| delta | Splitting Δ | gap between $e_g$ and $t_{2g}$          |
| d     | d electrons | d-electron count of the metal ion       |
| unp   | Unpaired e⁻ | unpaired electrons in the split d level |

Constants as in `colour-and-light`: $h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^8$ m/s, $N_A = 6.02 \times 10^{23}$ /mol. Checks (python3): 498 nm: $E = 3.99 \times 10^{-19}$ J; × $N_A$ = $2.40 \times 10^5$ J/mol = 240 kJ/mol. 800 nm → 150 kJ/mol (149.7); 600 nm → 200 kJ/mol (199.6); 450 nm → 266 kJ/mol. Barycentre: $2 \times 0.6 = 3 \times 0.4 = 1.2$. d counts: Ti³⁺ (Z 22) $d^1$; Fe²⁺ (26) $d^6$; Co²⁺ (27) $d^7$; Co³⁺ $d^6$; Mn²⁺ (25) $d^5$; Sc³⁺ $d^0$. $d^6$ high spin $t_{2g}^4 e_g^2$: 4 unpaired; low spin $t_{2g}^6$: 0. Spin-only $\sqrt{4 \times 6} = 4.90$ BM. $d^7$ octahedral high spin $t_{2g}^5 e_g^2$: 3 unpaired; tetrahedral $e^4 t_2^3$: 3 unpaired. $\Delta_t \approx \tfrac{4}{9}\Delta_o$. $\ce{[Cu(H2O)6]^2+ + 4Cl- <=> [CuCl4]^2- + 6H2O}$: Cu 1, Cl 4, H 12, O 6, charge 2 − 4 = −2 both sides.

## Storyboard

### Step 1 · One ion, three colours · problem

**Title:** Same copper, three colours

**Scene:** Three test tubes (`glass` tube, w 50, h 200, base y 330, fill 0.6) at x 110, 330 and 550: pale blue ("with water"), deep blue ("with ammonia") and yellow-green ("with chloride"), labels at y 358; formulas under them (y 392): $\ce{[Cu(H2O)6]^2+}$, $\ce{[Cu(NH3)4(H2O)2]^2+}$, $\ce{[CuCl4]^2-}$. Right: a big "?" (tone `unknown`) at (700, 230).

**Body:**

Every one of these tubes holds copper(II), $\ce{Cu^2+}$. With water around it the solution is pale blue. Swap in ammonia and it turns deep blue; swap in chloride ions and it turns yellow-green.

The metal is the same, so the colour must come from the <b>ligands</b>. <b>How can the molecules around an ion change which light it absorbs?</b>

**Callout (concept):** The chloride complex forms in concentrated hydrochloric acid, which is corrosive: a teacher makes it in a fume cupboard, with goggles and gloves.

**Changes:** `+ three copper solutions` · `+ their formulas`

**Metrics:** lam = ? · delta = ? · d = d⁹ · unp = ?

### Step 2 · Orbitals meet ligands · explore

**Title:** Which d orbitals feel the ligands?

**Scene:** The tubes go. Left: the chosen d orbital (`orbital`, at (200, 230), r 85) with four ligands as small circles "L" (tone `accent`, r 16) 130 away on the axes it is drawn in, and axis letters beside them ("x", "y", or "x", "z" for $d_{z^2}$). Right: an energy arrow (x 440, "energy"), two boxes on top ($d_{x^2-y^2}$, $d_{z^2}$, y 150, labelled $e_g$) and three below ($d_{xy}$, $d_{xz}$, $d_{yz}$, y 300, labelled $t_{2g}$); the chosen orbital's box outlined. Bottom right: the verdict (y 395).

**Body:**

A d subshell has five orbitals. In a free ion they all have the same energy. Now bring six ligands in along the x, y and z axes. Their lone pairs are negative, and they repel the d electrons.

Two orbitals, $d_{x^2-y^2}$ and $d_{z^2}$, point <b>straight at</b> the ligands, so an electron in them is pushed up in energy. The other three point <b>between</b> the ligands and are pushed less. Choose an orbital.

**Callout (tip):** $d_{xz}$ and $d_{yz}$ have the same clover shape as $d_{xy}$, turned onto other planes, so all three behave alike.

**Changes:** `− the tubes` · `+ a d orbital with ligands on the axes` · `+ two sets of orbital boxes` · `+ orbital toggle`

**Metrics:** lam = ? · delta = ? · d = ? · unp = ?

**Interaction:** `toggle` "Orbital": $d_{x^2-y^2}$ (start) · $d_{z^2}$ · $d_{xy}$. Verdicts: "points at the ligands: pushed up" (for the first two), "points between the ligands: lower".

### Step 3 · Splitting the five · derive

**Title:** Two levels, a gap Δ apart

**Scene:** The orbital and labelled boxes go. Left: the free ion's five boxes in one row (x 40–210, y 228), "free ion" and "5 equal d orbitals" under it. Middle: two boxes ($e_g$, y 120) above three ($t_{2g}$, y 300), a double arrow "Δ" (x 300) between them, a dashed "average" line at y 228, and arrows "$+0.6\Delta$" up and "$-0.4\Delta$" down from it (x 500). Right: `panel` "Balance" (x 590, y 100, w 190): "$2 \times (+0.6\Delta)$", "$= +1.2\Delta$", "$3 \times (-0.4\Delta)$", "$= -1.2\Delta$", "total: 0".

**Body:**

So the five d orbitals split into two sets: the higher pair, called $e_g$, and the lower three, $t_{2g}$. The energy gap between them is the <b>crystal field splitting</b>, Δ (delta).

The ligands don't change the average energy of the d orbitals. Two orbitals go up by $0.6\Delta$ and three go down by $0.4\Delta$: $2 \times 0.6\Delta = 3 \times 0.4\Delta$, so the ups and downs balance.

**Callout (concept):** This is a <b>model</b>: it treats the ligands as points of negative charge. It explains colour and magnetism well; molecular orbital theory, later in the course, gives a fuller picture.

**Changes:** `− the orbital picture` · `+ free ion and split levels` · `+ balance card`

**Metrics:** lam = ? · delta = Δ · d = ? · unp = ?

### Step 4 · Light lifts an electron · insight

**Title:** Light lifts an electron across Δ

**Scene:** The free ion and balance card go; the split levels move left (x 100–210) and get one electron in $t_{2g}$; a dashed green arrow from $t_{2g}$ up to $e_g$. "$\ce{[Ti(H2O)6]^3+}$" above (160, 60), "absorbs 498 nm" under (160, 370), and a small beaker of purple liquid (320, 400). Right: an absorption `spectrum` (x 420, y 50, w 355) with a dark line at 498 nm, and a `panel` (x 420, y 150, w 355): "$E = \tfrac{hc}{\lambda} = \tfrac{6.63 \times 10^{-34} \times 3.00 \times 10^{8}}{498 \times 10^{-9}}$", "$= 3.99 \times 10^{-19}$ J per ion", "$\times 6.02 \times 10^{23} = 2.40 \times 10^{5}$ J/mol", "$\Delta = 240$ kJ/mol" (highlighted).

**Body:**

$\ce{[Ti(H2O)6]^3+}$ has one d electron, sitting in $t_{2g}$. A photon whose energy equals Δ can lift it to $e_g$. For this ion that is blue-green light, 498 nm, so the solution looks <b>purple</b>: the colours left over.

The energy of one photon is $E = hc/\lambda$; multiply by $N_A$ for a mole of ions: <b>Δ = 240 kJ/mol</b>. So measuring the colour absorbed measures Δ.

**Callout (warn):** A complex does not show the colour it absorbs. Titanium(III) absorbs blue-green and looks purple; copper(II) in water absorbs red and looks blue.

**Changes:** `− free ion and balance card` · `+ one electron jumping across Δ` · `+ absorption at 498 nm and working`

**Metrics:** lam = 498 nm · delta = 240 kJ/mol · d = d¹ · unp = 1

### Step 5 · Strong and weak ligands · explore

**Title:** Some ligands split more than others

**Scene:** The spectrum, panel and beaker go. Left: the split levels (boxes empty) whose gap grows with the slider (from 60 to 210 scene units, around y 230). Right: the chosen ligand (size 30, at (560, 110)), its field strength (560, 160) and "absorbs longer / shorter wavelengths" (560, 200, muted). Bottom: the series in a row (y 400, x 85 to 715): $\ce{I-}$, $\ce{Br-}$, $\ce{Cl-}$, $\ce{F-}$, $\ce{H2O}$, $\ce{NH3}$, en, $\ce{CN-}$; the chosen one in tone `accent`, the rest muted; an arrow above it (y 365) with "Δ grows" (560, 330).

**Body:**

Different ligands split the d orbitals by different amounts. Lined up from smallest Δ to largest, they form the <b>spectrochemical series</b>: $\ce{I-} < \ce{Br-} < \ce{Cl-} < \ce{F-} < \ce{H2O} < \ce{NH3} < \text{en} < \ce{CN-}$.

Slide along the series. As Δ grows, the photon needed gets more energetic, so the light absorbed moves to <b>shorter wavelengths</b>.

**Callout (insight):** That explains copper. $\ce{[Cu(H2O)6]^2+}$ absorbs at about 800 nm (150 kJ/mol). Ammonia splits more, so the deep-blue ammonia complex absorbs at about 600 nm (200 kJ/mol).

**Changes:** `− spectrum, working and beaker` · `~ the gap grows along the series` · `+ the spectrochemical series` · `+ ligand slider`

**Metrics:** lam = longer λ · delta = smallest · d = — · unp = — (live: smallest, small ×3, medium, larger ×2, largest; longer λ for the halides, middle for water, shorter λ from ammonia on)

**Interaction:** `slider` "Ligand", 0 to 7 (start 0, $\ce{I-}$). The gap, the highlighted ligand, the labels and metrics update.

### Step 6 · High spin or low spin · predict

**Title:** Spread out, or pair up?

**Scene:** The series goes. Left: $\ce{[Fe(H2O)6]^2+}$ (150, 60) with a small gap ($e_g$ y 180, $t_{2g}$ y 270): four electrons in $t_{2g}$, two in $e_g$; "small Δ: high spin" (150, 345) and "4 unpaired" (150, 380, tone `accent`). Right: $\ce{[Fe(CN)6]^4-}$ (530, 60) with a big gap ($e_g$ y 110, $t_{2g}$ y 320), empty boxes and a "?" (tone `unknown`); "large Δ: ?" and "? unpaired". After the reveal: six paired electrons in $t_{2g}$, "large Δ: low spin", "0 unpaired".

**Body:**

$\ce{Fe^2+}$ has six d electrons. In $\ce{[Fe(H2O)6]^2+}$ Δ is small, so putting an electron up in $e_g$ costs less than pairing it with another. The electrons spread out: four unpaired, called <b>high spin</b>.

Cyanide splits far more. Now climbing to $e_g$ costs more than pairing up. How many unpaired electrons does $\ce{[Fe(CN)6]^4-}$ have?

After the reveal:

<b>None.</b> All six electrons pair up in the three $t_{2g}$ orbitals: <b>low spin</b>. A magnet doesn't attract it, while it does attract $\ce{[Fe(H2O)6]^2+}$.

Spin-only moments: $\sqrt{4 \times 6} = 4.90$ BM for the water complex, 0 for the cyanide complex.

**Callout (warn):** Hund's rule (spread out before pairing) is not absolute. It holds only while Δ is smaller than the <b>pairing energy</b>, the cost of squeezing two electrons into one orbital.

**Changes:** `− the series and slider` · `+ high-spin iron(II) with water` · `+ iron(II) with cyanide` · `~ (after you answer) six paired electrons`

**Metrics:** lam = — · delta = small vs large · d = d⁶ · unp = 4 and ? (after the answer: 4 and 0)

**Interaction:** `predict`: "Unpaired electrons in $\ce{[Fe(CN)6]^4-}$…" Choices: (a) "4: Hund's rule always spreads electrons out" (b) "0" ✔ (c) "2". Hint for (a): "That is true while Δ is small. With cyanide, climbing to $e_g$ costs more than pairing in $t_{2g}$." Hint for (c): "Count again: three $t_{2g}$ orbitals hold up to six electrons, all paired."

### Step 7 · Tetrahedral splitting · insight

**Title:** Four ligands: upside down and smaller

**Scene:** The cyanide complex goes. Left: "octahedral" (165, 60) with $e_g$ (y 140) above $t_{2g}$ (y 300), "$\Delta_o$", and seven electrons ($t_{2g}^5 e_g^2$); "pink $\ce{[Co(H2O)6]^2+}$" under it (165, 370). Right: "tetrahedral" (555, 60) with three $t_2$ boxes (y 194) above two $e$ boxes (y 262), "$\Delta_t \approx \tfrac{4}{9}\Delta_o$", seven electrons ($e^4 t_2^3$); "blue $\ce{[CoCl4]^2-}$" (555, 370).

**Body:**

In a tetrahedral complex the four ligands sit between the axes. Now the three orbitals between the axes ($t_2$) are pushed up most, and the pair on the axes ($e$) less: the pattern is <b>upside down</b>.

With only four ligands, none pointing straight at an orbital, the split is small: about $\tfrac{4}{9}$ of the octahedral Δ. So tetrahedral complexes are almost always high spin, and absorb longer wavelengths.

**Callout (concept):** Cobalt chloride paper shows the switch: blue tetrahedral $\ce{[CoCl4]^2-}$ turns pink octahedral $\ce{[Co(H2O)6]^2+}$ when water reaches it. Cobalt chloride is toxic, so handle the paper with tweezers.

**Changes:** `− the iron complexes` · `+ octahedral cobalt(II)` · `+ tetrahedral cobalt(II)`

**Metrics:** lam = longer · delta = Δt ≈ 4/9 Δo · d = d⁷ · unp = 3

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The cobalt diagrams go. Left: the titanium(III) levels from step 4, with the electron and its jump arrow. Right: `panel` "Rules" (x 400, y 70, w 375): "ligands split d: $e_g$ up, $t_{2g}$ down", "light absorbed: $\Delta = N_A hc/\lambda$", "series: $\ce{I-}$ < … < $\ce{NH3}$ < $\ce{CN-}$", "large Δ: low spin; small Δ: high spin", "tetrahedral: upside down, about 4/9".

**Body:**

<ul class="takeaways"><li>Ligands split the five d orbitals: in an octahedron, $e_g$ goes up by $0.6\Delta$ and $t_{2g}$ down by $0.4\Delta$.</li><li>Light whose photons match Δ lifts an electron from $t_{2g}$ to $e_g$; you see the colours <b>not</b> absorbed. $\ce{[Ti(H2O)6]^3+}$: 498 nm, Δ = 240 kJ/mol.</li><li>The <b>spectrochemical series</b> ranks ligands by Δ; a bigger Δ absorbs shorter wavelengths.</li><li>Small Δ: electrons spread out (<b>high spin</b>). Large Δ: they pair up (<b>low spin</b>).</li><li>Tetrahedral splitting is upside down and only about $\tfrac{4}{9}$ as big.</li></ul>

**Callout (next):** Next: below the d-block sit two long rows where 4f and 5f orbitals fill: the lanthanides and actinides.

**Changes:** `− the cobalt diagrams` · `+ the titanium(III) jump` · `+ rules card`

**Metrics:** lam = 498 nm · delta = 240 kJ/mol · d = d¹ · unp = 1

## Recap

- Octahedral: $e_g$ ($d_{x^2-y^2}$, $d_{z^2}$) up $0.6\Delta$; $t_{2g}$ ($d_{xy}$, $d_{xz}$, $d_{yz}$) down $0.4\Delta$.
- $\Delta = N_A hc/\lambda$; colour seen = colours not absorbed.
- $\ce{I-} < \ce{Br-} < \ce{Cl-} < \ce{F-} < \ce{H2O} < \ce{NH3} < \text{en} < \ce{CN-}$.
- Δ < pairing energy: high spin; Δ > pairing energy: low spin.
- $\Delta_t \approx \tfrac{4}{9}\Delta_o$, levels reversed.

## Practice

1. Which d orbitals make up the $e_g$ set in an octahedral complex, and why are they higher? — **Answer:** $d_{x^2-y^2}$ and $d_{z^2}$ — _Why:_ their lobes point straight at the ligands, so their electrons are repelled most.
2. A titanium(III) complex absorbs at 450 nm. Find Δ, and say whether its ligands split more or less than water. — **Answer:** 266 kJ/mol; more — _Why:_ $6.63 \times 10^{-34} \times 3.00 \times 10^8 \div 450 \times 10^{-9} = 4.42 \times 10^{-19}$ J; × $6.02 \times 10^{23}$ = 266 000 J/mol, bigger than 240 kJ/mol.
3. How many unpaired electrons are in high-spin $\ce{[Mn(H2O)6]^2+}$ ($d^5$)? — **Answer:** 5 — _Why:_ three in $t_{2g}$ and two in $e_g$, one per orbital.
4. Is low-spin $\ce{[Co(NH3)6]^3+}$ attracted by a magnet? — **Answer:** no — _Why:_ $\ce{Co^3+}$ is $d^6$; low spin puts all six paired in $t_{2g}$: 0 unpaired.
5. $\ce{[Sc(H2O)6]^3+}$ is colourless. Use crystal field theory to explain why. — **Answer:** it has no d electrons to lift — _Why:_ $\ce{Sc^3+}$ is $d^0$; with no electron in $t_{2g}$, no d–d jump can absorb visible light.

## Visuals needed

- `glass` tubes in pale blue, deep blue and yellow-green; a small purple beaker.
- `orbital` ($d_{x^2-y^2}$, $d_{z^2}$, $d_{xy}$) with ligand `circle`s on the axes and hand-placed axis letters (the kit's own axes draw z upright, which doesn't suit a top view).
- Split d levels: chem-2d `orbitalBoxes` rows with `segment` Δ arrows and a dashed average line; electrons and jump arrows.
- `spectrum` (absorption, line at 498 nm); `panel`s for the balance, working and rules; `text` row for the spectrochemical series.

## Next up

`f-block`: the lanthanides and actinides, where 4f and 5f orbitals fill deep inside the atom.
