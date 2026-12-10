---
id: radioactivity
module: 18-modern-chemistry
title: Radioactive decay: alpha, beta, gamma
summary: A smoke alarm holds a speck of americium that is slowly turning into neptunium. See how a nucleus can change element, and balance the nuclear equations that track it.
level: advanced
minutes: 10
requires: [isotopes]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Radioactive decay: alpha, beta, gamma

## Why this matters

Chemistry rearranges atoms but never changes one element into another. Radioactive decay does: it happens in the nucleus, and it was how Marie Curie found polonium and radium. Smoke alarms, cancer treatment, sterilised syringes and carbon dating all rely on it. This lesson writes decay as balanced nuclear equations and uses the band of stability to predict which nuclei decay, and how.

## Goals

1. Say what alpha, beta and gamma radiation are and what stops each one (ticks at step 2)
2. Balance alpha and beta decay equations, keeping $A$ and $Z$ in step (ticks at step 4)
3. Use the band of stability to predict whether a nucleus decays, and how (ticks at step 5)
4. Count the alpha and beta decays in a decay chain (ticks at step 6)

## Misconceptions this lesson fixes

- **An element can never change into another** → in nuclear decay the number of protons changes, so the element changes (steps 1 and 3).
- **The beta electron comes from the electron shells** → it is made in the nucleus when a neutron turns into a proton; losing a shell electron would only make an ion (step 4).
- **Losing a particle always lowers the mass number, and losing a charge lowers $Z$** → beta decay keeps $A$ and raises $Z$ (step 4).
- **Radiation goes through everything** → paper stops alpha (step 2).
- **Exposure to radiation makes you radioactive** → only taking in radioactive atoms (contamination) does (step 7).

## Metrics (HUD)

| key | label           | meaning                                            |
| --- | --------------- | -------------------------------------------------- |
| rad | Radiation       | the kind of radiation in the step                  |
| A   | Mass number A   | protons + neutrons in the nucleus (before → after) |
| Z   | Atomic number Z | protons (before → after); fixes the element        |
| el  | Element         | the element, before → after                        |

Checks (tops = $A$, bottoms = $Z$): $\ce{^{241}_{95}Am -> ^{237}_{93}Np + ^{4}_{2}He}$: $241 = 237 + 4$, $95 = 93 + 2$; americium 95 protons, $241 - 95 = 146$ neutrons; neptunium $237 - 93 = 144$. $\ce{^{14}_{6}C -> ^{14}_{7}N + ^{0}_{-1}e}$: $14 = 14 + 0$, $6 = 7 - 1$; carbon-14 has 8 neutrons, nitrogen-14 has 7. $\ce{^{1}_{0}n -> ^{1}_{1}p + ^{0}_{-1}e}$: $1 = 1 + 0$, $0 = 1 - 1$. Uranium chain: U-238 (92) → α → Th-234 (90) → β → Pa-234 (91) → β → U-234 (92). Thorium chain: $232 - 208 = 24 = 6 \times 4$ → 6 α; $90 - 12 = 78$; $82 - 78 = 4$ β. Neutrons per proton: C-12 1.00; C-14 1.33; Fe-56 30/26 = 1.15; Co-60 33/27 = 1.22 (stable Co-59 has 32); Pb-208 126/82 = 1.54; U-238 146/92 = 1.59. Band drawn as $N \approx Z + 0.0064Z^2$ (Fe: 30.3; Pb: 125), stable up to $Z = 83$. Ranges as in the physics lesson `radioactivity`: alpha a few cm of air, stopped by paper or dead skin; beta stopped by about 3 mm of aluminium; gamma only weakened by several cm of lead. Practice: Ra-226 (88) → α → Rn-222 (86); Sr-90 (38) → β → Y-90 (39); Po-210 (84) → α → Pb-206 (82); U-238 → Pb-206 (82): $(238 - 206) \div 4 = 8$ α, $92 - 16 = 76$, so 6 β.

## Storyboard

### Step 1 · A changing element · problem

**Title:** How can americium turn into neptunium?

**Scene:** Left: a smoke alarm seen from below (`circle`s, tone `muted`) with a small teal `rect` source inside; "smoke alarm" / "a speck of americium inside". Right: "$\ce{^{241}_{95}Am}$" (large) with "95 protons, 146 neutrons" under it, an arrow labelled "centuries" to "neptunium" (tone `accent`), and "A new element? How?" (tone `unknown`).

**Body:**

Many home smoke alarms hold a speck of <b>americium-241</b>. Over the centuries, its atoms slowly turn into atoms of <b>neptunium</b>, a different element.

In every chemical reaction you have met, atoms keep their element: they only swap partners. So how can one element turn into another?

**Callout (concept):** The americium is sealed in, and what it gives out is stopped by a few cm of air and the case, so an alarm on the ceiling is safe. Never open one.

**Changes:** `+ smoke alarm with americium` · `+ americium-241 → neptunium`

**Metrics:** rad = ? · A = 241 → ? · Z = 95 → ? · el = americium → neptunium

### Step 2 · Three kinds · explore

**Title:** What comes out of an unstable nucleus

**Scene:** The alarm goes. Left: a source (`rect`, teal). In a row: a sheet of paper (thin `rect`, x 296), aluminium 3 mm (x 440) and lead several cm (thick dark `rect`, x 590–640), labelled underneath. A ray (`segment` with arrow) leaves the source and stops at the barrier that stops it; gamma passes the lead as a thin dashed ray. Top: the radiation's name and symbol ("alpha (α) $\ce{^{4}_{2}He}$"), what it is ("2 protons + 2 neutrons: a helium nucleus") and its charge; bottom: "stopped by: paper". A toggle picks alpha, beta or gamma.

**Body:**

Some nuclei are unstable: sooner or later, all by themselves, they throw out radiation and change. This is <b>radioactive decay</b>. Chemistry can't speed it up or stop it, because it happens in the nucleus, not among the electrons.

There are three common kinds. Switch between them to see what each one is, and what stops it.

**Callout (tip):** The heavier and more highly charged the radiation, the sooner it is stopped: alpha by paper, beta by a few mm of aluminium, gamma only weakened by thick lead.

**Changes:** `− smoke alarm` · `+ a source, paper, aluminium and lead` · `+ toggle: alpha, beta, gamma`

**Metrics:** rad = alpha (α) · A = ? · Z = ? · el = ? (live: beta (β); gamma (γ))

**Interaction:** `toggle`: Alpha / Beta / Gamma, starts at Alpha. Beta: "a fast electron, thrown out of the nucleus", $\ce{^{0}_{-1}e}$, charge −1, "stopped by: a few mm of aluminium". Gamma: "a flash of very high-energy light", $\gamma$, charge 0, "stopped by: only weakened by thick lead". The ray, the captions and the metric update.

### Step 3 · Alpha decay · derive

**Title:** Balance the americium equation

**Scene:** Top: "$\ce{^{241}_{95}Am -> ^{237}_{93}Np + ^{4}_{2}He}$". Below: three nuclei (`counter`s with proton and neutron counts): "95 p / 146 n" (americium) → "93 p / 144 n" (neptunium) + "2 p / 2 n" (alpha). Right: `panel` "Both rows balance": "top: $241 = 237 + 4$", "bottom: $95 = 93 + 2$", "$Z = 93$: neptunium" (highlighted).

**Body:**

Americium-241 gives out an alpha particle: 2 protons and 2 neutrons leave the nucleus together. In a nuclear equation each nucleus is written with its mass number $A$ on top and its atomic number $Z$ underneath.

Nothing is lost, so <b>the tops balance and the bottoms balance</b>. $A$ goes down by 4: $241 - 4 = 237$. $Z$ goes down by 2: $95 - 2 = 93$. Element 93 is neptunium: the americium has become a new element.

**Callout (insight):** The element is fixed by $Z$, the number of protons. Change the protons and you change the element. Only nuclear changes can do that.

**Changes:** `− barriers and toggle` · `+ the alpha decay equation` · `+ the nuclei before and after` · `+ working: tops and bottoms`

**Metrics:** rad = alpha (α) · A = 241 → 237 · Z = 95 → 93 · el = americium → neptunium

### Step 4 · Beta decay · predict

**Title:** Carbon-14 gives out a beta electron. What is left?

**Scene:** Top: "$\ce{^{14}_{6}C -> ? + ^{0}_{-1}e}$". A carbon-14 nucleus ("6 p / 8 n") with an arrow to "?" (tone `unknown`). After the answer: the equation reads "$\ce{^{14}_{6}C -> ^{14}_{7}N + ^{0}_{-1}e}$", a nitrogen-14 nucleus ("7 p / 7 n", blue) replaces the "?", and a `panel` "Inside the nucleus": "$\ce{^{1}_{0}n -> ^{1}_{1}p + ^{0}_{-1}e}$", "top: $14 = 14 + 0$", "bottom: $6 = 7 + (-1)$".

**Body:**

Carbon-14 (6 protons, 8 neutrons) is a beta emitter: its nucleus throws out a fast electron, written $\ce{^{0}_{-1}e}$ because its mass is tiny and its charge is −1. What does the carbon-14 become?

After the reveal:

<b>Nitrogen-14.</b> Inside the nucleus, a neutron turns into a proton and an electron, and the electron is thrown out. $A$ stays 14; $Z$ goes up from 6 to 7.

Check the bottoms: $6 = 7 + (-1)$. They balance, so losing a negative particle <b>raises</b> $Z$.

**Callout (warn):** The beta electron comes from the nucleus, not from the electron shells. Losing a shell electron makes an ion of the same element; beta decay makes a new element.

**Changes:** `− americium equation` · `+ carbon-14 and a beta electron` · `~ (after you answer) nitrogen-14 and what happens inside`

**Metrics:** rad = beta (β) · A = 14 → ? · Z = 6 → ? · el = carbon → ? (after the answer: 14 → 14 · 6 → 7 · carbon → nitrogen)

**Interaction:** `predict`: "After giving out the beta electron, carbon-14 becomes…" Choices: (a) "carbon-13: it lost a particle, so its mass dropped" (b) "boron-14: it lost a charge, so $Z$ went down" (c) "nitrogen-14" ✔ (d) "a $\ce{C+}$ ion: it lost one of its electrons". Hint for (a): "An electron has almost no mass: the top number stays 14." Hint for (b): "It lost a negative charge. Balance the bottoms: $6 = Z + (-1)$, so $Z = 7$." Hint for (d): "That would be a shell electron. A beta electron is made in, and thrown out of, the nucleus."

### Step 5 · Band of stability · explore

**Title:** Which nuclei decay, and how?

**Scene:** Left: `axes` (x 70–400, y 40–380), protons $Z$ 0–100 across, neutrons $N$ 0–150 up. A green shaded band (`polygon`) of stable nuclei curving up from $N = Z$ to $N \approx 1.5Z$ and ending at $Z = 83$; a dashed line "$N = Z$". A dot (`point`) marks the chosen nucleus. Right: its symbol, name, "6 protons, 8 neutrons", "neutrons per proton: 1.33", the verdict ("beta decay", blue; "stable", green; "alpha decay", red) and the reason; at the bottom "green band: stable nuclei". A slider steps through carbon-12, carbon-14, iron-56, cobalt-60, lead-208 and uranium-238.

**Body:**

Plot every stable nucleus by its protons and neutrons and they fall in a narrow <b>band of stability</b>. Light ones have about one neutron per proton; heavy ones need about 1.5, because the extra neutrons help hold the protons together against their repulsion.

A nucleus <b>above</b> the band has too many neutrons, so it decays by beta: a neutron becomes a proton. A nucleus <b>beyond</b> the band (more than 83 protons) is too big, so it sheds alpha particles. Slide through the nuclei.

**Callout (concept):** Nuclei below the band, with too few neutrons, do the opposite: a proton becomes a neutron. That kind of decay is used in hospital PET scans.

**Changes:** `− carbon-14 decay` · `+ chart of neutrons against protons, with the band` · `+ slider: nucleus`

**Metrics:** rad = β · A = 14 · Z = 6 · el = carbon-14 (live: carbon-12 none, 12, 6; iron-56 none, 56, 26; cobalt-60 β, 60, 27; lead-208 none, 208, 82; uranium-238 α, 238, 92)

**Interaction:** `slider`: nucleus, 0 to 5, step 1, starts at 1 (carbon-14). The dot, the readout and the metrics update. Verdicts: carbon-12 "stable" / "in the band"; carbon-14 "beta decay" / "too many neutrons"; iron-56 "stable" / "in the band"; cobalt-60 "beta decay" / "one neutron more than cobalt-59"; lead-208 "stable" / "the heaviest stable nucleus"; uranium-238 "alpha decay" / "too big: beyond the band".

### Step 6 · Your turn · technique

**Title:** Thorium-232 decays, step by step, to lead-208

**Scene:** Two `panel`s. Left, "Worked: uranium-238, three steps": "$\ce{^{238}_{92}U ->[\alpha] ^{234}_{90}Th}$", "$\ce{->[\beta] ^{234}_{91}Pa ->[\beta] ^{234}_{92}U}$", "only α changes $A$: by 4 each", "each α: $Z - 2$; each β: $Z + 1$". Right, "Your turn: thorium-232": "$\ce{^{232}_{90}Th -> ... -> ^{208}_{82}Pb}$", "how many α?", "how many β?". After the answer: "$A$: $232 - 208 = 24 = 6 \times 4$", "6 α: $Z = 90 - 12 = 78$" (highlighted), "to reach 82: 4 β".

**Body:**

Heavy nuclei decay in a chain of alpha and beta steps until they reach a stable one. Thorium-232 ($Z = 90$) ends as lead-208 ($Z = 82$). How many alpha particles are given out along the way?

After the reveal:

Only alpha changes $A$, by 4 each time: $232 - 208 = 24$, so <b>6 alphas</b>.

Six alphas lower $Z$ by 12, to 78. Lead is 82, so 4 betas must have raised it by 4. The chain gives out 6 α and 4 β.

**Callout (tip):** Always count alphas first, from the change in $A$. Then use $Z$ to find the betas.

**Changes:** `− chart and slider` · `+ worked example: uranium-238` · `+ your turn: thorium-232` · `~ (after you answer) the count fills in`

**Metrics:** rad = ? α, ? β (after the answer: 6 α, 4 β) · A = 232 → 208 · Z = 90 → 82 · el = thorium → lead

**Interaction:** `input`: "The chain gives out … alpha particles." Answer 6, tolerance 0. Hint for 24: "24 is the drop in $A$. Each alpha carries away 4 of it." Hint for 4: "That is the number of betas. Count alphas from the change in $A$: $232 - 208$." Hint for 8: "8 is the drop in $Z$, but betas raise $Z$ too. Use $A$: only alphas change it." Any other answer: "Each alpha lowers $A$ by 4 and betas don't change $A$. Divide $232 - 208$ by 4."

### Step 7 · Danger and use · insight

**Title:** Strongly ionising, weakly penetrating

**Scene:** A `table` (x 40–760): columns "ionising", "stopped by", "used for"; rows alpha (strongly, paper, skin, smoke alarms), beta (medium, a few mm Al, thickness gauges), gamma (weakly, thick lead, sterilising, cancer). Under it: "Outside the body: alpha is stopped by dead skin." and "Inside (breathed in or swallowed): alpha does the most harm." (red).

**Body:**

Radiation is harmful because it <b>ionises</b>: it knocks electrons off atoms in its path, which can damage the molecules in living cells. Alpha ionises most strongly, so it uses up its energy fastest and travels least far.

So an alpha source outside the body is stopped by the dead outer layer of skin, but radon gas or polonium breathed in or swallowed does great harm. Gamma passes through, which makes it useful for sterilising medical tools and treating cancer.

**Callout (warn):** Being hit by radiation does not make you radioactive. Only taking radioactive atoms into or onto your body (contamination) does.

**Changes:** `− decay chains` · `+ table: ionising, stopped by, used for` · `+ inside versus outside the body`

**Metrics:** rad = α, β, γ · A = — · Z = — · el = —

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the alpha equation for americium ("alpha: $A - 4$, $Z - 2$", red), the beta equation for carbon-14 ("beta: $A$ same, $Z + 1$", blue) and "gamma: $A$ and $Z$ unchanged". Right: a `panel` of rules (x 400–780).

**Body:**

- Unstable nuclei decay by themselves, giving out <b>alpha</b> ($\ce{^{4}_{2}He}$), <b>beta</b> ($\ce{^{0}_{-1}e}$) or <b>gamma</b> (high-energy light).
- In a nuclear equation the tops ($A$) balance and the bottoms ($Z$) balance.
- Alpha: $A - 4$, $Z - 2$. Beta: $A$ same, $Z + 1$ (a neutron becomes a proton). Gamma: no change.
- Above the band of stability (too many neutrons) → beta; beyond it ($Z > 83$) → alpha.
- Alpha is stopped by paper, beta by a few mm of aluminium; gamma is only weakened by thick lead.

**Callout (next):** Next: you can't say when one nucleus will decay, but you can say exactly how long it takes for half of them. That clock dates ancient bones.

**Changes:** `− table` · `+ the two decay equations` · `+ rules`

**Metrics:** rad = α, β, γ · A = balances · Z = balances · el = changes with $Z$

## Recap

- Alpha $\ce{^{4}_{2}He}$: $A - 4$, $Z - 2$. Beta $\ce{^{0}_{-1}e}$: $A$ same, $Z + 1$. Gamma: no change.
- Tops and bottoms of a nuclear equation balance.
- Too many neutrons → β; too big → α.
- Alpha: paper; beta: aluminium; gamma: thick lead.

## Practice

1. Radium-226 ($Z = 88$) gives out an alpha particle. Write the equation and name the product. — **Answer:** $\ce{^{226}_{88}Ra -> ^{222}_{86}Rn + ^{4}_{2}He}$, radon-222 — _Why:_ $226 - 4 = 222$, $88 - 2 = 86$, and element 86 is radon.
2. Strontium-90 ($Z = 38$) is a beta emitter. What does it become? — **Answer:** yttrium-90 — _Why:_ $A$ stays 90; $Z = 38 + 1 = 39$, yttrium: $\ce{^{90}_{38}Sr -> ^{90}_{39}Y + ^{0}_{-1}e}$.
3. Polonium-210 decays to lead-206. Which radiation is given out? — **Answer:** alpha — _Why:_ $A$ drops by 4 ($210 \to 206$) and $Z$ by 2 ($84 \to 82$).
4. Sodium-24 has 11 protons and 13 neutrons; the only stable sodium has 12 neutrons. How will sodium-24 decay? — **Answer:** by beta decay, to magnesium-24 — _Why:_ it has one neutron too many (above the band), so a neutron becomes a proton: $Z = 12$, magnesium.
5. Uranium-238 ($Z = 92$) decays in a chain to lead-206 ($Z = 82$). How many alpha and beta particles are given out? — **Answer:** 8 alpha and 6 beta — _Why:_ $(238 - 206) \div 4 = 8$ alphas, lowering $Z$ to $92 - 16 = 76$; reaching 82 needs 6 betas.

## Visuals needed

- Nuclear equations with mhchem isotope notation ($\ce{^{241}_{95}Am}$, $\ce{^{0}_{-1}e}$, arrows labelled $\ce{->[\alpha]}$).
- Barriers (`rect`s) and rays (`segment`s with arrows, dashed after the lead for gamma); smoke alarm from `circle`s and a `rect`.
- Nuclei as `counter`s with proton and neutron counts as `text`.
- Band of stability: `axes` with a filled `polygon` on the same frame, a dashed `plot` for $N = Z$ and a `point` for the nucleus.
- `table` for ionising and uses; `panel`s for working and rules.

## Next up

`nuclear-half-life`: each unstable nucleus decays at random, but half of any large sample decays in a fixed time, the half-life, which lets carbon-14 date ancient objects.
