---
id: colour-and-light
module: 18-modern-chemistry
title: Why things have colour
summary: White light goes into copper sulfate solution and blue-green light comes out. Find out where the other colours went, and why some ions are coloured and others not.
level: advanced
minutes: 10
requires: [crystal-field-theory, line-spectra]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Why things have colour

## Why this matters

Copper sulfate is blue, zinc sulfate is white, rubies are red, carrots are orange and turmeric is yellow. All of them get their colour the same way: they absorb some colours of white light and send back the rest. This lesson links that to energy gaps, from the d-orbital splitting of crystal field theory to the band gaps of solids, and lets you turn a colour into a number in kJ/mol.

## Goals

1. Explain that the colour you see is white light minus the colours absorbed (ticks at step 2)
2. Turn an absorbed wavelength into the size of the gap, in kJ/mol (ticks at step 3)
3. Explain why a ligand with a bigger splitting shifts the colour (ticks at step 4)
4. Explain why $d^0$ and $d^{10}$ ions are colourless (ticks at step 5)

## Misconceptions this lesson fixes

- **A blue solution absorbs blue light** → it absorbs red and orange; blue is what is left (step 2).
- **A bigger energy gap absorbs redder light** → a bigger gap needs more energetic photons, which have shorter wavelengths (step 4).
- **All transition-metal ions are coloured** → $\ce{Sc^3+}$ ($d^0$) and $\ce{Zn^2+}$ ($d^{10}$) can't make a d jump and are colourless (step 5).
- **Things make their own colour** → in daylight, coloured things only remove colours from white light (steps 1 and 2).

## Metrics (HUD)

| key  | label       | meaning                                  |
| ---- | ----------- | ---------------------------------------- |
| abs  | Absorbed    | the light taken out, nm (and its colour) |
| seen | Colour seen | what is left of white light              |
| gap  | Energy gap  | the gap that light matches, kJ/mol       |
| d    | d electrons | d-electron count of the metal ion        |

Constants as in `line-spectra`: $h = 6.63 \times 10^{-34}$ J s, $c = 3.00 \times 10^8$ m/s, $N_A = 6.02 \times 10^{23}$. Checks (python3): 498 nm: $E = 3.99 \times 10^{-19}$ J; × $N_A$ = $2.40 \times 10^5$ J/mol = 240 kJ/mol. 600 nm: $3.32 \times 10^{-19}$ J, 200 kJ/mol (199.6). 800 nm: 150 kJ/mol. 700 nm: 171 kJ/mol; 400 nm: 299 kJ/mol ("about 170 to 300"). In eV ($hc = 1243$ eV nm): cadmium sulfide gap 2.4 eV → 518 nm, "about 520 nm"; silicon 1.12 eV → 1110 nm (infrared), so every visible photon has enough energy and is absorbed. Equation: $\ce{[Cu(H2O)6]^2+ + 4NH3 <=> [Cu(NH3)4(H2O)2]^2+ + 4H2O}$: Cu 1 = 1; N 4 = 4; O 6 = 2 + 4; H 12 + 12 = 24 = 12 + 4 + 8; charge 2+ = 2+. d counts: Sc³⁺ (Z 21, [Ar]) $d^0$; Ti³⁺ (22) $d^1$; Cu²⁺ (29) $d^9$; Zn²⁺ (30) $d^{10}$. Opposite colours used (a simple colour wheel): violet ↔ yellow, blue ↔ orange, green ↔ purple, yellow → blue, orange → greenish blue, red → blue-green.

## Storyboard

### Step 1 · Blue from white · problem

**Title:** White light in, blue-green light out

**Scene:** Top left: "white light in", a rainbow strip (`spectrum`, continuous, x 60–280) and an arrow into a beaker (`glass` beaker at x 410) of blue-green liquid labelled "copper sulfate solution". An arrow out to a teal strip (`rect`) with "blue-green light out". Right: "Where did the" / "other colours go?" (tone `unknown`).

**Body:**

Shine white light through a solution of copper sulfate, the blue crystals sold as neela thotha, and blue-green light comes out the other side. Turmeric looks yellow; a ripe tomato looks red.

White light contains every colour of the rainbow, and the solution makes no light of its own. <b>So where did the other colours go?</b>

**Callout (concept):** Copper sulfate is harmful if swallowed and irritates eyes: handle it with gloves and goggles, and wash your hands afterwards.

**Changes:** `+ white light into a beaker` · `+ copper sulfate solution` · `+ blue-green light out`

**Metrics:** abs = ? · seen = blue-green · gap = ? · d = ?

### Step 2 · What's left over · explore

**Title:** You see the colours that are not absorbed

**Scene:** Top: a rainbow strip (`spectrum`, x 100–700, 400–700 nm) with a dark band 50 nm wide over the absorbed colour, "absorbed" above it, and "white light: 400 nm (violet) to 700 nm (red)" under it. Bottom left: a beaker whose liquid is the colour left over, labelled "absorbs red → looks blue-green". Bottom right: a `table` "absorbed | you see" (violet | yellow, blue | orange, green | purple, yellow | blue, orange | greenish blue, red | blue-green) with the chosen row highlighted. A slider picks the colour absorbed: 420, 470, 530, 580, 610 or 680 nm.

**Body:**

A substance takes some colours out of white light, <b>absorbing</b> them. The rest pass through or bounce back to your eye. You see what is left.

Remove one colour and the mixture left looks like its "opposite". Copper sulfate absorbs red, so it looks blue-green. Drag the slider to choose the colour absorbed.

**Callout (warn):** The colour you see is <b>not</b> the colour absorbed: it is the colour left over. A blue solution is busy absorbing orange and red.

**Changes:** `− light beams` · `+ rainbow with an absorbed band` · `+ beaker and table of opposite colours` · `+ slider: colour absorbed`

**Metrics:** abs = 680 nm (red) · seen = blue-green · gap = ? · d = — (live: 420 violet → yellow; 470 blue → orange; 530 green → purple; 580 yellow → blue; 610 orange → greenish blue)

**Interaction:** `slider`: light absorbed, 420 to 680 nm, snapping to 420, 470, 530, 580, 610, 680; starts at 680. The dark band, the beaker colour and label, the highlighted row and the metrics update.

### Step 3 · Light lifts electrons · derive

**Title:** The light absorbed matches a gap

**Scene:** Left: "$\ce{[Ti(H2O)6]^3+}$" and the split d orbitals: three $t_{2g}$ boxes (`orbitalBoxes`) at y 300 with one electron, two $e_g$ boxes at y 160, an orange double arrow "Δ" between them, and a dashed green arrow for the electron's jump; "absorbs 498 nm light" (green) under it and a small beaker of purple solution. Right: `panel` (x 420–780) "The size of the gap": "$E = \tfrac{hc}{\lambda}$", "$= \tfrac{6.63 \times 10^{-34} \times 3.00 \times 10^{8}}{498 \times 10^{-9}}$", "$= 3.99 \times 10^{-19}$ J per ion", "$\times N_A$: $3.99 \times 10^{-19} \times 6.02 \times 10^{23}$", "$\Delta = 240$ kJ/mol" (highlighted).

**Body:**

Light is absorbed only when one photon's energy exactly matches a jump an electron can make. In a transition-metal ion, the ligands split the five d orbitals into a lower set ($t_{2g}$) and a higher set ($e_g$), a gap Δ apart.

$\ce{[Ti(H2O)6]^3+}$ has one d electron. It absorbs blue-green light at 498 nm, lifting that electron across Δ, so the solution looks purple. Use $E = \tfrac{hc}{\lambda}$, then multiply by $N_A$ to get the gap for a mole of ions: <b>240 kJ/mol</b>.

**Callout (tip):** Measuring which colour is absorbed is how chemists measure Δ: the spectrum of a solution is a picture of its energy gaps.

**Changes:** `− rainbow, table and slider` · `+ split d orbitals with an electron jumping` · `+ working: the gap from 498 nm`

**Metrics:** abs = 498 nm (blue-green) · seen = purple · gap = 240 kJ/mol · d = $d^1$

### Step 4 · Add ammonia · predict

**Title:** A bigger split: which way does the colour move?

**Scene:** Top: "$\ce{[Cu(H2O)6]^2+ + 4NH3 <=> [Cu(NH3)4(H2O)2]^2+ + 4H2O}$". Left: a beaker of pale blue solution, "with water: pale blue", "absorbs red (~800 nm)". An arrow "+ ammonia" to a second beaker, pale grey, "with ammonia: ?", "absorbs ?" (tone `unknown`). After the answer it turns deep blue: "with ammonia: deep blue", "absorbs orange (~600 nm)" (green).

**Body:**

Pale blue copper sulfate solution contains $\ce{[Cu(H2O)6]^2+}$, which absorbs red light (around 800 nm). Add ammonia solution and ammonia replaces four of the water ligands. Ammonia splits the d orbitals <b>more</b> than water, so Δ gets bigger.

Which way does the absorbed light move? (In a school lab this is done with dilute ammonia, goggles and good ventilation.)

After the reveal:

A bigger gap needs more energetic photons, which have a <b>shorter</b> wavelength. The absorption moves from about 800 nm to about 600 nm, into the orange.

Take orange out of white light and you see a <b>deep blue</b>. The gap grew from about 150 to 200 kJ/mol.

**Callout (concept):** Bigger Δ → shorter wavelength absorbed. Changing the ligands is how chemists tune the colour of an ion.

**Changes:** `− the titanium ion` · `+ copper ion with water, then with ammonia` · `~ (after you answer) the deep-blue solution`

**Metrics:** abs = ~800 → ? · seen = ? · gap = 150 → ? · d = $d^9$ (after the answer: ~800 → ~600 nm · pale blue → deep blue · 150 → 200 kJ/mol)

**Interaction:** `predict`: "With a bigger gap, the absorbed light…" Choices: (a) "moves to a longer wavelength, deeper into the red" (b) "moves to a shorter wavelength, towards orange" ✔ (c) "stays the same: the copper ion is unchanged". Hint for (a): "Longer wavelengths carry less energy. A bigger gap needs more energy per photon." Hint for (c): "The copper is the same, but the ligands around it decide Δ, and Δ decides which photon fits."

### Step 5 · Colourless ions · prove

**Title:** Why zinc and scandium ions have no colour

**Scene:** Left: "$\ce{Ti^3+}$ in water: $d^1$" and the split d orbitals ($t_{2g}$ and $e_g$ `orbitalBoxes`, Δ arrow) filled for the chosen ion. Right: a beaker of its solution, the verdict ("purple", green, or "colourless", muted) and the reason: "one electron can jump up", "no d electron to jump", "one gap left in $e_g$ to jump into", "no empty place to jump into". A toggle picks $\ce{Sc^3+}$, $\ce{Ti^3+}$, $\ce{Cu^2+}$ or $\ce{Zn^2+}$.

**Body:**

For a d electron to absorb light, two things are needed: an electron in the lower set, and an <b>empty place</b> in the upper set for it to jump into.

$\ce{Sc^3+}$ ($d^0$) has no d electron to lift. $\ce{Zn^2+}$ ($d^{10}$) has every place full. Either way no d jump is possible, no visible light is absorbed, and the solution is colourless. Pick an ion.

**Callout (insight):** That is why zinc sulfate is white while copper sulfate is blue, though both are salts of neighbouring metals.

**Changes:** `− copper beakers` · `+ split d orbitals for the chosen ion` · `+ its solution` · `+ toggle: Sc³⁺, Ti³⁺, Cu²⁺, Zn²⁺`

**Metrics:** abs = some visible light · seen = purple · gap = — · d = $d^1$ (live: Sc³⁺ none, colourless, $d^0$; Cu²⁺ blue, $d^9$; Zn²⁺ none, colourless, $d^{10}$)

**Interaction:** `toggle`: Sc³⁺ / Ti³⁺ / Cu²⁺ / Zn²⁺, starts at Ti³⁺. The electrons, the solution colour, the verdict and the metrics update.

### Step 6 · Other colours · insight

**Title:** Three ways to absorb light

**Scene:** Three columns. Left, "d-electron jumps": small split d boxes with an electron jumping, "ruby: chromium ions", "copper sulfate: blue". Middle, "long chains of C=C": a zigzag chain (`plot`, tone `accent`), "carrot: absorbs blue" / "→ looks orange", "haldi: absorbs violet" / "→ looks yellow". Right, "band gaps": a full and an empty band with "2.4 eV", "cadmium sulfide:" / "absorbs below 520 nm" / "→ looks yellow", "silicon: absorbs all → dark". Bottom: "Every time: colour seen = white light − the colours absorbed" (green).

**Body:**

d-electron jumps colour gems and metal salts: a ruby is red because of chromium ions. In carrots and turmeric (haldi), electrons jump along <b>long chains of alternating double bonds</b>; the longer the chain, the smaller the gap.

In solids, light can lift electrons across a <b>band gap</b>. Cadmium sulfide (gap 2.4 eV) absorbs everything bluer than about 520 nm and looks yellow; silicon (1.12 eV) absorbs every visible colour and looks dark.

**Callout (tip):** Haldi turns red-brown with chuna (an alkali) because the alkali changes the molecule, so it absorbs a different colour. That is why haldi works as an indicator.

**Changes:** `− ion toggle and beaker` · `+ d jumps, C=C chains and band gaps side by side`

**Metrics:** abs = depends on the gap · seen = white − absorbed · gap = d split, chain, band · d = —

### Step 7 · Your turn · technique

**Title:** The gap in the deep-blue copper–ammonia ion

**Scene:** Two `panel`s. Left, "Worked: titanium(III)": "$\ce{[Ti(H2O)6]^3+}$ absorbs 498 nm", "$E = \tfrac{hc}{\lambda} = 3.99 \times 10^{-19}$ J", "$\times 6.02 \times 10^{23} = 2.40 \times 10^{5}$ J/mol", "$\Delta = 240$ kJ/mol". Right, "Your turn: copper–ammonia": "copper–ammonia ion absorbs 600 nm", "$\Delta = ?$ kJ/mol". Under them the constants. After the answer the right panel fills in: "$E = \tfrac{hc}{\lambda} = 3.32 \times 10^{-19}$ J", "$\times 6.02 \times 10^{23} = 2.00 \times 10^{5}$ J/mol", "$\Delta = 200$ kJ/mol".

**Body:**

The deep-blue copper–ammonia ion absorbs most strongly at about 600 nm. Follow the worked example to find Δ, in kJ/mol.

After the reveal:

$E = \tfrac{6.63 \times 10^{-34} \times 3.00 \times 10^{8}}{600 \times 10^{-9}} = 3.32 \times 10^{-19}$ J per ion.

$3.32 \times 10^{-19} \times 6.02 \times 10^{23} = 2.00 \times 10^{5}$ J/mol, so <b>Δ ≈ 200 kJ/mol</b>: bigger than about 150 kJ/mol with water, as step 4 said.

**Callout (concept):** A rough guide: visible light from 700 nm to 400 nm carries about 170 to 300 kJ/mol. Gaps in that range give colour.

**Changes:** `− three sources of colour` · `+ worked example: 498 nm` · `+ your turn: 600 nm` · `~ (after you answer) the working fills in`

**Metrics:** abs = 600 nm (orange) · seen = deep blue · gap = ? (after the answer: 200 kJ/mol) · d = $d^9$

**Interaction:** `input`: "Δ is about … kJ/mol." Answer 200, tolerance 2. Hint for 240: "That is the titanium example at 498 nm. Use 600 nm." Hint for 199563 (or 200000): "That is in J/mol. Divide by 1000 to get kJ/mol." Hint for 0.2: "Check the units: the answer is in kJ/mol, not MJ/mol." Any other answer: "Work out $E = hc/\lambda$ with $\lambda = 600 \times 10^{-9}$ m, multiply by $6.02 \times 10^{23}$, then divide by 1000."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: a rainbow with red darkened and a beaker of blue-green solution, "absorbs red → blue-green". Right: a `panel` of rules (x 400–780).

**Body:**

- The colour you see is <b>white light minus the colours absorbed</b>: absorb red, see blue-green.
- Light is absorbed only when a photon matches a gap: $\Delta = \tfrac{hc}{\lambda}$, times $N_A$ for kJ/mol.
- Ligands split the d orbitals by Δ. A bigger Δ absorbs shorter wavelengths, so water → ammonia turns copper from pale blue to deep blue.
- $d^0$ and $d^{10}$ ions can't make a d jump, so they are colourless.
- Long chains of C=C bonds and band gaps in solids make colour the same way.

**Callout (next):** Next: from the electrons to the nucleus. Some nuclei are unstable and fling out particles, turning one element into another.

**Changes:** `− worked example` · `+ copper sulfate, absorbing red` · `+ rules`

**Metrics:** abs = a gap's worth · seen = white − absorbed · gap = $hc/\lambda$ · d = $d^0$, $d^{10}$ colourless

## Recap

- Colour seen = white light − colours absorbed.
- Absorbed photon energy = gap: $\Delta = N_A hc/\lambda$.
- Bigger Δ → shorter wavelength absorbed.
- $d^0$, $d^{10}$: colourless.

## Practice

1. A solution absorbs yellow light. What colour does it look? — **Answer:** blue — _Why:_ blue is the colour left when yellow is taken out of white light (opposite colours).
2. Find Δ in kJ/mol for an ion that absorbs at 500 nm. — **Answer:** 239 kJ/mol (about 240) — _Why:_ $E = 6.63 \times 10^{-34} \times 3.00 \times 10^8 \div 500 \times 10^{-9} = 3.98 \times 10^{-19}$ J; × $6.02 \times 10^{23}$ = $2.39 \times 10^5$ J/mol.
3. Is a solution of $\ce{Zn(NO3)2}$ coloured? — **Answer:** no — _Why:_ $\ce{Zn^2+}$ is $d^{10}$: no empty d place to jump into.
4. Ion A absorbs at 650 nm, ion B at 450 nm. Which has the bigger Δ? — **Answer:** B — _Why:_ shorter wavelength means more energy per photon, so a bigger gap.
5. Zinc oxide has a band gap of about 3.3 eV. Why does it look white, and why is it used in sunscreen? — **Answer:** it absorbs only light with wavelengths shorter than about 380 nm, which is ultraviolet — _Why:_ $1243 \div 3.3 = 377$ nm; all visible light (400–700 nm) is left, so it looks white, while the harmful UV is absorbed.

## Visuals needed

- `spectrum` (continuous) with a dark `rect` over the absorbed band.
- `glass` beakers with CSS liquid colours for each solution.
- Split d orbitals: two chem-2d `orbitalBoxes` rows ($t_{2g}$ ×3 below, $e_g$ ×2 above) with a Δ arrow and a jump arrow.
- `table` of opposite colours; `panel` for working and rules; a zigzag `plot` for a C=C chain; `rect` bands.

## Next up

`radioactivity`: from electrons to the nucleus: unstable nuclei give out alpha, beta and gamma radiation and change into other elements.
