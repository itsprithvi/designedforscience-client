---
id: radioactivity
module: 16-nuclear-and-particles
title: Alpha, beta and gamma
summary: In 1896 a rock of uranium blackened a photographic plate shut away in a dark drawer. Something was pouring out of its nuclei, and it came in three kinds.
level: advanced
minutes: 9
requires: [isotopes, electromagnetic-spectrum]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Alpha, beta and gamma

## Why this matters

In 1896 Henri Becquerel left some uranium on a photographic plate wrapped in black paper, inside a dark drawer. When he developed the plate, it had a dark patch the shape of the uranium. No light had reached it. Something invisible was coming out of the uranium, and finding out what it was opened up the nucleus: smoke alarms, cancer treatment, nuclear power and carbon dating all grew from it.

## Goals

1. Name the three kinds of radiation an unstable nucleus gives out, and say what each one is (ticks at step 2)
2. Compare how far alpha, beta and gamma get through paper, aluminium and lead (ticks at step 4)
3. Use the bending between charged plates to find each one's charge (ticks at step 5)
4. Write balanced equations for alpha and beta decay, keeping $A$ and $Z$ in step (ticks at step 7)
5. Link how strongly each kind ionises to how far it travels (ticks at step 8)

## Misconceptions this lesson fixes

- **Radiation goes through everything** → a sheet of paper stops alpha completely (step 3).
- **Alpha is the biggest and fastest, so it gets furthest** → it is the least penetrating, because it ionises so strongly that it uses up its energy in a few centimetres of air (steps 3 and 8).
- **Gamma is a particle, like the other two** → it is an electromagnetic wave with no charge, so the plates don't bend it (step 5).
- **Beta electrons come from the atom's electron cloud** → a neutron in the nucleus turns into a proton and an electron, and the electron is thrown out, so the element changes (step 7).
- **Losing a particle always lowers the mass number** → beta decay keeps $A$ the same; only $Z$ goes up by 1 (step 7).

## Metrics (HUD)

| key    | label          | meaning                                             |
| ------ | -------------- | --------------------------------------------------- |
| out    | Radiation      | which kind of radiation the step is about           |
| q      | Charge         | its charge, in units of $e = 1.6 \times 10^{-19}$ C |
| stop   | Stopped by     | the thinnest everyday material that stops it        |
| change | Nucleus change | what happens to $A$ and $Z$ of the nucleus it left  |

Constants and checks (python3): $e = 1.6 \times 10^{-19}$ C. Alpha mass $6.645 \times 10^{-27}$ kg, electron $9.109 \times 10^{-31}$ kg: ratio 7295, "about 7,300 times lighter" (as in `the-nucleus`). A 5 MeV alpha: $v = \sqrt{2 \times 5 \times 1.602 \times 10^{-13} / 6.645 \times 10^{-27}} = 1.55 \times 10^7$ m/s, about 5% of the speed of light. Ions made by one 5 MeV alpha in air (about 34 eV per ion): $5 \times 10^6 / 34 = 147\,000$, "about 150,000", in about 4 cm of air. Gamma wavelength about 0.001 nm, as in `electromagnetic-spectrum`. Ranges (textbook values): alpha a few cm of air, stopped by paper or the outer layer of skin; beta up to a metre or so of air, stopped by a few mm (3 mm) of aluminium; gamma only weakened, by several cm of lead or metres of concrete. Equations: uranium-238 alpha decay $238 = 234 + 4$, $92 = 90 + 2$ (thorium-234); americium-241 (smoke alarms, $Z = 95$) $\to$ neptunium-237 ($Z = 93$); carbon-14 beta decay $14 = 14 + 0$, $6 = 7 + (-1)$ (nitrogen-14); neutron $\to$ proton + electron: $1 = 1 + 0$, $0 = 1 + (-1)$. Practice: radium-226 $226 - 4 = 222$, $88 - 2 = 86$ (radon); strontium-90 $38 + 1 = 39$ (yttrium-90); uranium-238 after α, β, β: $A = 234$, $Z = 92 - 2 + 1 + 1 = 92$ (uranium-234).

## Storyboard

### Step 1 · A fogged plate · problem

**Title:** What blackened the plate in the dark?

**Scene:** Left: a drawer (`rect`, x 40–360, y 170–330, tone `muted`, with a small handle `rect` on its front) seen from the side. Inside: a photographic plate wrapped in black paper (`rect`, x 80–320, y 280–300, tone `ink`, fill 0.8) and a lump of uranium on it (`polygon`, about x 160–240, y 240–280, tone `teal`), labelled "uranium" above and "plate in black paper" under the drawer. Right: the developed plate (`rect`, x 450–730, y 150–290, tone `muted`, fill 0.15) with a dark patch (`polygon` the same shape as the lump, tone `ink`, fill 0.7) and the label "developed plate" under it. Under that: `text` "No light got in. What did?" and a "?" (tone `unknown`).

**Body:**

In 1896 Henri Becquerel left a lump of uranium on a photographic plate. The plate was wrapped in thick black paper and shut in a dark drawer. When he developed it, there was a <b>dark patch the shape of the uranium</b>.

No light could get through the paper. Something else was coming out of the uranium, all by itself, without sunlight, heat or electricity. <b>What was it?</b>

**Callout (concept):** A photographic plate darkens wherever light, or anything else with enough energy, hits it.

**Changes:** `+ drawer with uranium on a wrapped plate` · `+ the developed plate with its dark patch`

**Metrics:** out = ? · q = ? · stop = ? · change = ?

### Step 2 · Three kinds · explore

**Title:** An unstable nucleus throws out radiation

**Scene:** The drawer and plate go. Left: a big nucleus (19 `counter`s, r 11.5, protons tone `error` with "+", neutrons tone `blue`, as in `isotopes`) centred at (170, 225), labelled "unstable nucleus" under it. Three paths leave it to the right. Up-right: an alpha (2 protons + 2 neutrons, r 9) with an arrow (`segment`, tone `error`), labelled "alpha, α" and "2 protons + 2 neutrons". Right: a beta (one small `counter`, r 6, tone `blue`, "−") with an arrow (tone `blue`), labelled "beta, β" and "a fast electron". Down-right: a gamma ray (a short wavy open `polygon`, tone `accent`, with an arrowhead), labelled "gamma, γ" and "a ray of very short-wavelength light".

**Body:**

Uranium's nuclei are <b>unstable</b>: they have the wrong mix of protons and neutrons to hold together for ever. Sooner or later each one throws out some <b>radiation</b> and changes. This is called <b>radioactive decay</b>, and a material that does it is <b>radioactive</b>.

There are three kinds, and Ernest Rutherford named them after the first Greek letters. An <b>alpha</b> is a helium nucleus, 2 protons and 2 neutrons. A <b>beta</b> is a fast electron. A <b>gamma ray</b> is electromagnetic radiation with a very short wavelength, shorter than X-rays.

**Callout (insight):** Nothing outside sets it off. Heating, squeezing or dissolving uranium doesn't change how it decays: the decay happens deep inside the nucleus.

**Changes:** `− drawer and plates` · `+ an unstable nucleus` · `+ alpha, beta and gamma leaving it`

**Metrics:** out = α, β, γ · q = ? · stop = ? · change = ?

### Step 3 · The paper test · predict

**Title:** Which one can't get through paper?

**Scene:** The nucleus goes. Left: a source (`rect`, x 30–100, y 190–260, tone `muted`, labelled "source") sends three beams to the right at y 150, 225 and 300: alpha (`segment`, tone `error`), beta (tone `blue`), gamma (wavy `polygon`, tone `accent`), each labelled at its start ("α", "β", "γ"). A sheet of paper (`rect`, x 380–386, y 110–340, tone `muted`, labelled "paper" above). Each beam reaches the paper; to its right, a "?" (tone `unknown`) on each row. After the reveal: the alpha beam ends at the paper with a short stop mark; the beta and gamma beams carry on to x 720.

**Body:**

Put a single sheet of paper in front of each kind of radiation in turn. One of them is stopped completely. The other two get through as if the paper weren't there.

Which one does paper stop?

After the reveal:

<b>Alpha.</b> A sheet of paper, or the dead outer layer of your skin, stops it. Even in air it only gets a few centimetres. Beta and gamma pass through the paper easily.

**Changes:** `− the unstable nucleus` · `+ a source and three beams` · `+ a sheet of paper` · `~ (after you answer) alpha stops at the paper`

**Metrics:** out = α · q = ? · stop = ? · change = ? (after the answer: stop = paper)

**Interaction:** `predict`: "A sheet of paper stops…" Choices: (a) "alpha" ✔ (b) "beta" (c) "gamma" (d) "none of them: radiation goes through everything". Hint for (b): "Beta electrons are small and fast. Paper hardly slows them; it takes a few millimetres of metal." Hint for (c): "Gamma rays are like X-rays, which pass through your whole body. Paper barely touches them." Hint for (d): "Radiation is not all alike. One kind is stopped by something as thin as paper, or even skin."

### Step 4 · Through the wall · explore

**Title:** Paper, aluminium and lead

**Scene:** The three beams and the paper go. One beam from the source at y 225, chosen by the toggle. In its path: paper (`rect`, x 230–236, labelled "paper"), aluminium (`rect`, x 390–402, labelled "aluminium" / "3 mm"), lead (`rect`, x 540–580, tone `ink`, labelled "lead" / "several cm"). A caption under the walls: "α: stopped by paper", "β: stopped by 3 mm of aluminium" or "γ: lead only weakens it". Alpha (tone `error`) ends at the paper. Beta (tone `blue`) passes the paper and ends at the aluminium. Gamma (wavy, tone `accent`) passes paper and aluminium, and comes out of the lead fainter (alpha 0.35) to x 740, labelled "weaker".

**Body:**

Use the toggle to send each kind at three walls: paper, 3 mm of aluminium and several centimetres of lead. Alpha stops at the paper. <b>Beta</b> gets through paper but is stopped by a few millimetres of aluminium.

<b>Gamma</b> goes through paper and aluminium. Lead weakens it a lot, but some always gets through. To shield gamma you need thick lead or metres of concrete.

**Callout (tip):** This is how you tell the three apart with a detector: put paper in the way, then aluminium, and see when the count drops.

**Changes:** `− three beams and the paper` · `+ one beam, chosen by a toggle` · `+ paper, aluminium and lead`

**Metrics:** out = α · q = ? · stop = paper · change = ? (live: β → stop = 3 mm aluminium; γ → stop = lead weakens it)

**Interaction:** `toggle`: alpha / beta / gamma (starts on alpha). The beam, its colour and where it stops, and the metrics update.

### Step 5 · Bent by charge · insight

**Title:** Charged plates sort them out

**Scene:** The walls go. The source sends all three beams to the right at y 225, between two long plates: top plate (`segment`, y 120, x 160–560, width 4, tone `error`, row of "+" above it) and bottom plate (y 330, tone `blue`, row of "−" under it). Gamma (wavy, tone `accent`) goes straight on to x 690, labelled "γ: no charge". Alpha (open `polygon`, tone `error`) bends gently down towards the − plate and leaves at the right, labelled "α: +2e". Beta (tone `blue`) bends sharply up and hits the + plate near x 414, labelled "β: −e".

**Body:**

Now send all three between two charged plates. <b>Alpha bends towards the negative plate</b>, so it is positive: its charge is $+2e$, from its 2 protons. <b>Beta bends the other way</b>, so it is negative: it is an electron, charge $-e$.

<b>Gamma goes straight on.</b> It has no charge at all, because it is not a particle of matter but a wave of electric and magnetic fields, like light.

**Callout (insight):** Beta bends much more than alpha. It has half the charge, but an electron is about 7,300 times lighter than an alpha, so the same kind of push turns it far more easily.

**Changes:** `− the three walls` · `+ two charged plates` · `~ all three beams at once, bending`

**Metrics:** out = α, β, γ · q = +2e, −e, 0 · stop = ? · change = ?

### Step 6 · Alpha decay · derive

**Title:** Alpha decay: two places back in the table

**Scene:** The plates and beams go. Top: a big equation (`text`, size 34, y 80) $^{238}_{92}\text{U} \to\ ^{234}_{90}\text{Th} + ^{4}_{2}\text{He}$. Middle left: a big nucleus (`counter`, r 52, tone `muted`, text "U-238") at (140, 220); an arrow (`segment`) to a slightly smaller one (r 50, text "Th-234") at (360, 220) and an alpha (2p + 2n, r 9) flying off up-right with an arrow (tone `error`) to about (520, 170). Labels under: "uranium-238", "thorium-234", "alpha". Right: a `panel` (x 470, y 250, w 300) titled "Balance": "Top: $238 = 234 + 4$", "Bottom: $92 = 90 + 2$", "Alpha: $A - 4$, $Z - 2$" (highlighted).

**Body:**

Uranium-238 decays by throwing out an alpha. It loses 2 protons and 2 neutrons, so what is left has $A = 238 - 4 = 234$ and $Z = 92 - 2 = 90$. Element 90 is <b>thorium</b>.

Write it with the $^{A}_{Z}\text{X}$ notation from the last lesson, and count: the top numbers add up on both sides, and so do the bottom ones. <b>Nucleons and charge are never lost</b>; they are only shared out differently.

**Callout (tip):** Smoke alarms hold a speck of americium-241 ($Z = 95$), an alpha source: $^{241}_{95}\text{Am} \to\ ^{237}_{93}\text{Np} + ^{4}_{2}\text{He}$. The alphas make the air in a small chamber conduct, and smoke cuts the current.

**Changes:** `− plates and beams` · `+ uranium-238 throwing out an alpha` · `+ the alpha-decay equation` · `+ balance panel`

**Metrics:** out = α · q = +2e · stop = paper · change = A − 4, Z − 2

### Step 7 · Beta decay · predict

**Title:** What does carbon-14 become?

**Scene:** The uranium picture goes. Left: a carbon-14 nucleus (6 protons, 8 neutrons, r 11.5, as in `isotopes`) at (150, 220), labelled "carbon-14". Arrow (`segment`) to a second nucleus at (430, 220): 14 grey nucleons (tone `unknown`), labelled "?". A beta (`counter`, r 6, tone `blue`, "−") flies off up-right with an arrow to (620, 130), labelled "beta (electron)". Top: equation (`text`, size 30) $^{14}_{6}\text{C} \to\ ? + ^{0}_{-1}\text{e}$. After the reveal: the grey nucleus colours in (7 protons, 7 neutrons), label "nitrogen-14" (tone `result`), the equation reads $^{14}_{6}\text{C} \to\ ^{14}_{7}\text{N} + ^{0}_{-1}\text{e}$, and a line appears at the bottom (y 390): "inside: $^{1}_{0}\text{n} \to\ ^{1}_{1}\text{p} + ^{0}_{-1}\text{e}$".

**Body:**

Carbon-14 is radioactive: it throws out a <b>beta</b>, a fast electron. An electron is written $^{0}_{-1}\text{e}$: almost no mass, so $A = 0$, and a charge of $-1$.

What is left behind?

After the reveal:

<b>Nitrogen-14.</b> Inside the nucleus, a <b>neutron turns into a proton and an electron</b>, and the electron is shot out. The nucleus keeps all 14 nucleons, but now has 7 protons: $Z$ goes up by 1. Check the balance: $14 = 14 + 0$ and $6 = 7 + (-1)$.

**Callout (warn):** The beta electron is not one of the atom's own electrons from outside the nucleus. It is made in the nucleus at the moment of decay, which is why the element changes. (A tiny neutral particle, an antineutrino, also leaves; it changes neither $A$ nor $Z$.)

**Changes:** `− uranium and thorium` · `+ carbon-14 throwing out a beta` · `~ (after you answer) the new nucleus colours in`

**Metrics:** out = β · q = −e · stop = 3 mm aluminium · change = ? (after the answer: change = A same, Z + 1)

**Interaction:** `predict`: "After the beta leaves, the nucleus is…" Choices: (a) "carbon-13: it lost a particle, so its mass number drops" (b) "boron-14: it lost charge, so $Z$ goes down" (c) "nitrogen-14: $Z$ goes up by 1" ✔ (d) "still carbon-14: the electron came from outside the nucleus". Hint for (a): "An electron is 1836 times lighter than a nucleon, and the nucleus still has 14 nucleons. $A$ stays 14." Hint for (b): "It lost a negative charge. Take away $-1$ and what is left is more positive: $6 = Z + (-1)$." Hint for (d): "Beta electrons come out of the nucleus itself. Something inside the nucleus has changed."

### Step 8 · Ionising power · insight

**Title:** Why alpha stops so soon

**Scene:** The carbon picture goes. A `table` (x 25, y 50, columns 160, 195, 195, 195, row height 40) with a header row " | alpha α | beta β | gamma γ" and rows: "What it is | helium nucleus | fast electron | EM wave"; "Charge | $+2e$ | $-e$ | 0"; "Ionising | strong | medium | weak"; "Gets through | few cm of air | about 1 m of air | far: thick lead"; "Nucleus change | $A - 4$, $Z - 2$ | $Z + 1$ | none". The "Ionising" row is highlighted. Under the table (y 330–400): a short alpha track (`segment`, tone `error`, x 80–240, y 365) with small `counter`s (r 4, tone `accent`) crowded along it, labelled "alpha: about 150,000 ions in 4 cm of air", and a long thin gamma path (tone `accent`, x 420–760) with only two ion dots, labelled "gamma: a few ions, far apart".

**Body:**

As radiation passes through matter, it knocks electrons off atoms, leaving them charged. This is called <b>ionising</b>. Each knock costs some energy. An alpha is big, slow and doubly charged, so it ionises a huge number of atoms: one alpha makes about 150,000 ions in 4 cm of air, then it has no energy left.

<b>The strongest ioniser is the least penetrating.</b> Gamma has no charge and ionises only now and then, so it goes a long way. A gamma ray leaves the nucleus with the same $A$ and $Z$; the nucleus only loses some extra energy.

**Callout (insight):** Ionising is also what makes radiation harmful: knocking electrons off the molecules in your cells can damage them. Alpha is safe outside the body, behind skin, but dangerous if breathed in or swallowed.

**Changes:** `− carbon-14` · `+ table comparing alpha, beta and gamma` · `+ ion tracks`

**Metrics:** out = γ · q = 0 · stop = lead weakens it · change = none

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The table and tracks go. Left: the unstable nucleus from step 2, smaller (centre (130, 220)), with its three short arrows and labels "α", "β", "γ". Right: a `panel` "Rules" (x 360, y 50, w 410): "Unstable nuclei decay by themselves", "α: $^{4}_{2}\text{He}$, $+2e$, stopped by paper", "β: $^{0}_{-1}\text{e}$, $-e$, stopped by 3 mm Al", "γ: EM wave, no charge, weakened by lead", "Alpha: $A - 4$, $Z - 2$; beta: $Z + 1$", "Top and bottom numbers balance".

**Body:**

<ul class="takeaways"><li>Unstable nuclei <b>decay</b> by themselves, throwing out radiation; nothing outside the nucleus starts or stops it.</li><li><b>Alpha</b> = helium nucleus, $^{4}_{2}\text{He}$, charge $+2e$: stopped by paper or a few cm of air.</li><li><b>Beta</b> = fast electron from the nucleus, $^{0}_{-1}\text{e}$, charge $-e$: stopped by a few mm of aluminium.</li><li><b>Gamma</b> = very short-wavelength electromagnetic wave, no charge: only weakened by thick lead or concrete.</li><li>Alpha decay: $A - 4$, $Z - 2$. Beta decay: a neutron becomes a proton, so $A$ stays and $Z + 1$. Gamma: no change in $A$ or $Z$.</li><li>The more strongly radiation ionises, the sooner it stops.</li></ul>

**Callout (next):** Next: you can't say when one nucleus will decay, but you can say exactly how long it takes for half of them to go.

**Changes:** `− table and tracks` · `+ the three kinds` · `+ recap card`

**Metrics:** out = α, β, γ · q = +2e, −e, 0 · stop = paper, Al, lead · change = Z − 2, Z + 1, none

## Recap

- Radioactive decay: an unstable nucleus throws out radiation by itself and becomes a different nucleus (or a calmer one).
- Alpha α = $^{4}_{2}\text{He}$, $+2e$; strongly ionising; stopped by paper, a few cm of air.
- Beta β = $^{0}_{-1}\text{e}$, $-e$; made when a neutron turns into a proton; stopped by a few mm of aluminium.
- Gamma γ: electromagnetic, no charge; weakly ionising; reduced by thick lead or concrete.
- In plates: alpha bends towards −, beta towards + (more), gamma straight.
- Alpha: $^{A}_{Z}\text{X} \to\ ^{A-4}_{Z-2}\text{Y} + ^{4}_{2}\text{He}$; beta: $^{A}_{Z}\text{X} \to\ ^{A}_{Z+1}\text{Y} + ^{0}_{-1}\text{e}$; top and bottom numbers balance.

## Practice

1. Radium-226 ($Z = 88$) gives out an alpha. What nucleus is left? — **Answer:** radon-222, $^{222}_{86}\text{Rn}$ — _Why:_ $A = 226 - 4 = 222$, $Z = 88 - 2 = 86$, and element 86 is radon.
2. Strontium-90 ($Z = 38$) is a beta emitter. Write what it becomes. — **Answer:** $^{90}_{39}\text{Y}$ (yttrium-90) — _Why:_ beta decay keeps $A = 90$ and raises $Z$ by 1 to 39.
3. A paper mill checks the thickness of its paper with a radioactive source on one side and a detector on the other. Which kind of radiation should it use? — **Answer:** beta — _Why:_ alpha would be stopped by any paper, and gamma would go through almost unchanged; beta is partly absorbed, so the count changes when the thickness changes.
4. A nucleus gives out a gamma ray. What happens to its mass number and atomic number? — **Answer:** neither changes — _Why:_ a gamma ray has no mass number and no charge; the nucleus only loses energy, and stays the same element.
5. Uranium-238 ($Z = 92$) gives out an alpha, and then the new nucleus gives out two betas, one after the other. What is the final nucleus? — **Answer:** uranium-234, $^{234}_{92}\text{U}$ — _Why:_ $A = 238 - 4 = 234$; $Z = 92 - 2 + 1 + 1 = 92$. Same $Z$, so it is uranium again: an isotope of the starting nucleus.

## Visuals needed

- `nucleus` (as in `isotopes`): protons and neutrons as packed `counter`s; used for the unstable nucleus, the alpha, carbon-14 and nitrogen-14.
- `beam`: a `segment` with an arrow (alpha, beta) or a wavy open `polygon` with an arrowhead (gamma), coloured by kind; it ends where it is stopped, and a faint copy shows the weakened gamma past the lead.
- `absorber`: thin `rect`s for paper and aluminium, a thick dark `rect` for lead, each labelled.
- `plates`: two long `segment`s with rows of "+" and "−" `text`; curved beams as open `polygon`s (parabolas between the plates).
- `table`: comparison of the three kinds. `panel`: balance working and recap rules.
- `drawer`: `rect`s for the drawer and the wrapped plate, a `polygon` lump of uranium and its dark copy on the developed plate.

## Next up

`half-life`: each nucleus decays at a random moment, yet a large sample always halves in the same time, its half-life.
