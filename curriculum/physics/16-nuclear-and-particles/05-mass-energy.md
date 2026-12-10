---
id: mass-energy
module: 16-nuclear-and-particles
title: 'E = mc² and binding energy'
summary: A helium nucleus weighs less than the four particles it is made of. The missing mass is the key to every nuclear power station and every star.
level: advanced
minutes: 9
requires: [isotopes, kinetic-energy]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# E = mc² and binding energy

## Why this matters

Put 2 protons and 2 neutrons on a very fine balance. Then put a helium nucleus, made of exactly those four particles, on the other side. The helium nucleus is lighter. Some mass has vanished. Finding where it went explains why the Sun shines and why a nuclear power station needs so little fuel.

## Goals

1. Say where the missing mass of a nucleus goes (ticks at step 2)
2. Use $E = mc^2$ to turn a mass into an energy (ticks at step 3)
3. Turn a mass defect in u into a binding energy in MeV (ticks at step 4)
4. Read the binding-energy-per-nucleon curve and explain why nuclei near iron are at the top (ticks at step 6)

## Misconceptions this lesson fixes

- **Mass can never change, so the balance must be wrong** → the gap is measured to better than one part in a million; mass leaves as energy (step 2).
- **A squashed, smaller nucleus weighs less because it is smaller** → mass doesn't depend on size; it is the energy given out that carries mass away (step 2).
- **$E = mc^2$ is only about nuclear bombs** → every energy has mass: even a hot cup of chai is a tiny bit heavier than a cold one (step 3).
- **Binding energy is energy stored in the nucleus, waiting to come out** → it is energy the nucleus has already given away; it is what you must put back to pull it apart (step 5).

## Metrics (HUD)

| key | label          | meaning                                         |
| --- | -------------- | ----------------------------------------------- |
| nuc | Nucleus        | which nucleus the numbers are about             |
| dm  | Missing mass   | mass of the separate parts minus the nucleus, u |
| be  | Binding energy | energy given out when the nucleus forms, MeV    |
| per | Per nucleon    | binding energy ÷ number of protons and neutrons |

Constants and checks (python): $c = 3.00 \times 10^8$ m/s, $1\ \text{u} = 1.66 \times 10^{-27}$ kg, $1\ \text{MeV} = 1.6 \times 10^{-13}$ J, $1\ \text{u} \leftrightarrow 931.5$ MeV. Proton 1.007276 u, neutron 1.008665 u, helium-4 nucleus $4.002602 - 2 \times 0.000549 = 4.001505$ u. Parts: $2 \times 1.007276 + 2 \times 1.008665 = 4.031882$ u ("4.0319 u"). Missing: $0.030377$ u ("0.0304 u"), $0.75\%$ of the parts. Binding energy $0.030377 \times 931.494 = 28.30$ MeV; per nucleon $7.07$ MeV ("7.1 MeV"). $1.66 \times 10^{-27} \times (3.00 \times 10^8)^2 = 1.494 \times 10^{-10}$ J $\div 1.6 \times 10^{-13} = 934$ MeV ("about 930 MeV"; with exact constants 931.5). $E = mc^2$ for 1 g: $0.001 \times 9 \times 10^{16} = 9.0 \times 10^{13}$ J; petrol 45 MJ/kg (NCERT): $9.0 \times 10^{13} / 4.5 \times 10^7 = 2.0 \times 10^6$ kg $= 2{,}000$ tonnes; 2 g → $1.8 \times 10^{14}$ J, 4,000 t; 3 g → $2.7 \times 10^{14}$ J, 6,000 t; 4 g → $3.6 \times 10^{14}$ J, 8,000 t; 5 g → $4.5 \times 10^{14}$ J, 10,000 t. Chai: 0.2 kg heated by 70 °C: $0.2 \times 4200 \times 70 = 58{,}800$ J, $\div 9 \times 10^{16} = 6.5 \times 10^{-13}$ kg. Binding energy per nucleon (MeV, from atomic masses): hydrogen-2 1.112, helium-4 7.074, carbon-12 7.680, oxygen-16 7.976, iron-56 8.790, barium-138 8.393, lead-208 7.868, uranium-235 7.591; totals 2.22, 28.3, 92.2, 127.6, 492, 1,158, 1,636, 1,784 MeV; missing masses (÷ 931.5) 0.0024, 0.0304, 0.0989, 0.137, 0.528, 1.24, 1.76, 1.92 u. Check carbon-12: $6 \times 1.007825 + 6 \times 1.008665 - 12 = 0.09894$ u → 92.2 MeV → 7.68. Deuteron: $1.007276 + 1.008665 - 2.013553 = 0.002388$ u → 2.22 MeV. Sun: $3.8 \times 10^{26}$ W $\div (3.00 \times 10^8)^2 = 4.2 \times 10^9$ kg/s.

## Storyboard

### Step 1 · A lighter nucleus · problem

**Title:** Why is the nucleus lighter than its parts?

**Scene:** A top-pan balance drawn from pieces: a stand (`polygon` triangle, pivot (300, 170)), a beam (`segment`, tilted 8°, left end down) and two pans (`polygon`s on short posts). Left pan: 2 protons (`counter`, r 14, tone `error`, "+") and 2 neutrons (`counter`, r 14, tone `muted`) side by side; under it "2 protons + 2 neutrons". Right pan: the same four counters packed into a 2 × 2 block, a helium-4 nucleus; under it "helium-4 nucleus". Right: a `panel` "Masses" (x 565–775): "4 parts: 4.0319 u", "nucleus: 4.0015 u", "missing: ?".

**Body:**

A helium-4 nucleus is made of <b>2 protons and 2 neutrons</b>, held tightly together. Weigh the four particles one by one and add them up: 4.0319 u. Now weigh the helium nucleus they make: 4.0015 u.

The nucleus is <b>lighter than its parts</b>. The same four particles, yet some mass has gone. Where did it go?

**Callout (concept):** 1 u (one atomic mass unit) is $1.66 \times 10^{-27}$ kg, about the mass of one proton or one neutron.

**Changes:** `+ a balance` · `+ 2 protons and 2 neutrons on one pan` · `+ a helium-4 nucleus on the other`

**Metrics:** nuc = helium-4 · dm = ? · be = ? · per = ?

### Step 2 · Where did it go? · predict

**Title:** Where did the missing mass go?

**Scene:** As step 1; the panel's last line now reads "missing: 0.0304 u (0.75%)". After the reveal: an arrow (`segment`, tone `accent`) leaves the helium nucleus to the right, labelled "energy out" / "(gamma rays)".

**Body:**

$4.0319 - 4.0015 = 0.0304$ u is missing. That is 0.75% of the mass, far too much to be a mistake. What happened to it?

After the reveal:

When the four particles pull together, they <b>give out energy</b>: a burst of gamma rays and fast motion. That energy carries the missing mass away.

<b>Energy has mass.</b> Lose energy, and you lose mass. The missing mass is called the <b>mass defect</b>.

**Changes:** `~ the missing mass: 0.0304 u` · `~ (after you answer) energy leaves the nucleus`

**Metrics:** nuc = helium-4 · dm = 0.0304 u · be = ? · per = ?

**Interaction:** `predict`: "Where did the 0.0304 u go?" Choices: (a) "A tiny piece broke off and flew away" (b) "Nowhere: mass can't vanish, so the measurement is wrong" (c) "It left as energy when the particles pulled together" ✔ (d) "Squeezed close, the particles take less room, so they weigh less". Hint for (a): "Count the particles: 2 protons and 2 neutrons go in, and all four are in the nucleus. Nothing is left over." Hint for (b): "These masses are measured to better than one part in a million. The 0.75% gap is real, and it is the same every time." Hint for (d): "Mass doesn't depend on how much room a thing takes. A squashed sponge weighs the same as a fluffy one."

### Step 3 · E = mc² · explore

**Title:** How much energy is in a little mass?

**Scene:** The balance goes. Left: a small mass (`counter`, r 22, tone `given`, "1 g") with "mass: 1 g" and "(a paper clip)" under it. An arrow (`segment`) labelled "$\times c^2$" to a 10 × 10 `grid` of dots (cell 26, x 238–498, y 80–340): the first 20 dots lit (tone `accent`), "each dot: 100 tonnes of petrol" under it. Right: a `panel` (x 520–775): "$E = mc^2$", "$m$ = 1 g = 0.001 kg", "$E = 9.0 \times 10^{13}$ J", "= 2,000 t of petrol".

**Body:**

In 1905, Albert Einstein worked out how much energy goes with a mass: <b>$E = mc^2$</b>. Here $c$ is the speed of light, $3.00 \times 10^8$ m/s.

$c^2 = 9 \times 10^{16}\ \text{m}^2/\text{s}^2$ is enormous, so a tiny mass is a <b>huge energy</b>. Drag the slider. One gram, a paper clip's worth, matches burning 2,000 tonnes of petrol.

**Callout (insight):** It works for every energy, not only nuclear. Heat a cup of chai and it gets heavier by about $6.5 \times 10^{-13}$ kg: far too little to weigh, but real.

**Changes:** `− the balance` · `+ a mass and its energy, with a mass slider`

**Metrics:** nuc = helium-4 · dm = 0.0304 u · be = ? · per = ?

**Interaction:** `slider`: mass, 1–5 g in steps of 1 g (starts at 1 g). The mass label, the lit dots (20 per gram) and the panel update: 2 g → $1.8 \times 10^{14}$ J, 4,000 t; 3 g → $2.7 \times 10^{14}$ J, 6,000 t; 4 g → $3.6 \times 10^{14}$ J, 8,000 t; 5 g → $4.5 \times 10^{14}$ J, 10,000 t.

### Step 4 · From u to MeV · derive

**Title:** How much energy is 1 u?

**Scene:** The grid goes. Left: the helium nucleus (the 2 × 2 block of counters) with "missing: 0.0304 u" under it, an arrow to the right and "28.3 MeV" (tone `result`) at its tip. Right: a `panel` "One u of mass" (x 360–775): "$1\ \text{u} = 1.66 \times 10^{-27}$ kg", "$E = (1.66 \times 10^{-27})(3.00 \times 10^8)^2$", "$= 1.49 \times 10^{-10}$ J ≈ 930 MeV", "exact constants give 931.5 MeV", "helium: $0.0304 \times 931.5 = 28.3$ MeV".

**Body:**

Use $E = mc^2$ on one atomic mass unit. It comes to $1.49 \times 10^{-10}$ J, which is about 930 MeV. With more exact constants: <b>1 u of mass is 931.5 MeV of energy</b>.

So helium's missing 0.0304 u is $0.0304 \times 931.5 = 28.3$ MeV. This is helium's <b>binding energy</b>: the energy given out when the nucleus forms.

**Callout (concept):** Units check: $\text{kg} \times (\text{m/s})^2 = \text{kg m}^2/\text{s}^2 = \text{J}$. And 1 MeV $= 1.6 \times 10^{-13}$ J, as in the gold-foil lesson.

**Changes:** `− mass slider and dots` · `+ helium's missing mass` · `+ working: u to MeV`

**Metrics:** nuc = helium-4 · dm = 0.0304 u · be = 28.3 MeV · per = ?

### Step 5 · Pay it back · insight

**Title:** Binding energy: the price of pulling apart

**Scene:** Left: the bound helium nucleus (2 × 2 block) with "bound: 4.0015 u" under it. An arrow (`segment`, tone `error`) to the right labelled "put in 28.3 MeV". Right of it: the four particles far apart (new `counter`s) with "free: 4.0319 u" under them. Below: a `panel` (x 140–660): "binding energy per nucleon", "$= 28.3\ \text{MeV} \div 4 = 7.1$ MeV".

**Body:**

To pull the helium nucleus apart, you must <b>put the 28.3 MeV back</b>. Then the four free particles weigh 0.0304 u more than the nucleus did.

Share it out: $28.3 \div 4 = 7.1$ MeV for each proton or neutron (each <b>nucleon</b>). This <b>binding energy per nucleon</b> says how tightly each particle is held.

**Callout (warn):** Binding energy is not energy stored in the nucleus, waiting to come out. The nucleus gave it away when it formed. More binding energy means a lighter, more tightly held nucleus.

**Changes:** `+ the four particles pulled apart` · `+ energy you must put in` · `+ per-nucleon working`

**Metrics:** nuc = helium-4 · dm = 0.0304 u · be = 28.3 MeV · per = 7.1 MeV

### Step 6 · The curve · explore

**Title:** Which nucleus holds on tightest?

**Scene:** `axes` (x 70–510, y 60–360): nucleons in the nucleus 0–240 across (step 40), binding energy per nucleon 0–10 MeV up (step 2), "MeV per nucleon" above. A `plot` line through 28 measured nuclei from hydrogen-2 to uranium-238. A `point` (tone `result`) on the chosen nucleus, labelled with its name. Right: a `panel` "This nucleus" (x 545–775): name, nucleons, total binding energy, per nucleon.

**Body:**

Here is the binding energy per nucleon for nuclei of every size. Drag the slider from tiny hydrogen-2 to huge uranium-235.

It climbs steeply through the light nuclei, peaks near <b>iron</b> (iron-56: 8.8 MeV), then falls slowly. Nuclei near iron hold their particles the most tightly; very light and very heavy ones hold them less tightly.

**Callout (tip):** Helium-4 sits well above its neighbours: for its size it is unusually tightly bound. That is why alpha particles are helium nuclei.

**Changes:** `− the helium pictures` · `+ the binding-energy curve` · `+ slider: choose a nucleus`

**Metrics:** nuc = helium-4 · dm = 0.0304 u · be = 28.3 MeV · per = 7.1 MeV (live: hydrogen-2 → 0.0024 u, 2.2 MeV, 1.1 MeV; carbon-12 → 0.0989 u, 92 MeV, 7.7 MeV; oxygen-16 → 0.137 u, 128 MeV, 8.0 MeV; iron-56 → 0.528 u, 492 MeV, 8.8 MeV; barium-138 → 1.24 u, 1,158 MeV, 8.4 MeV; lead-208 → 1.76 u, 1,636 MeV, 7.9 MeV; uranium-235 → 1.92 u, 1,784 MeV, 7.6 MeV)

**Interaction:** `slider`: nucleons 2–235, snapping to 2, 4, 12, 16, 56, 138, 208 and 235 (starts at 4, helium). The point, its label, the panel and all four metrics update.

### Step 7 · Climb to iron · insight

**Title:** Two ways to get energy out

**Scene:** The curve stays, with no slider; points on hydrogen-2, iron-56 and uranium-235. A `segment` arrow (tone `accent`) from near uranium up towards the middle of the curve, labelled "fission: split"; another (tone `teal`) from near hydrogen up towards the peak, labelled "fusion: join". Right: a `panel` (x 525–775): "Heavy nucleus splits: fission", "Light nuclei join: fusion", "Both climb towards iron", "Tighter → less mass", "Lost mass → energy out".

**Body:**

Any change that moves nucleons <b>up the curve</b> makes them more tightly held. The new nuclei weigh less, and the lost mass comes out as energy.

Split a heavy nucleus like uranium into two middle-sized ones: <b>fission</b>. Join two light nuclei like hydrogen into a bigger one: <b>fusion</b>. Either way you climb towards iron.

**Callout (insight):** Fusion powers the Sun. It turns about $4 \times 10^9$ kg of mass into energy every second, and has done so for 4.6 billion years.

**Changes:** `− the slider` · `+ arrows: fission and fusion` · `+ summary panel`

**Metrics:** nuc = helium-4 · dm = 0.0304 u · be = 28.3 MeV · per = 7.1 MeV

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: "$E = mc^2$" large, "1 u ↔ 931.5 MeV" under it and the helium nucleus (2 × 2 block) below. Right: a `panel` "Rules" (x 330–775): "A nucleus is lighter than its parts", "Missing mass left as energy: $E = mc^2$", "1 u of mass = 931.5 MeV", "Binding energy: to pull it apart", "Nuclei near iron hold on tightest".

**Body:**

- A nucleus is <b>lighter than its separate parts</b>: the mass defect.
- The missing mass left as energy when the nucleus formed: <b>$E = mc^2$</b>.
- 1 u of mass is 931.5 MeV of energy. Helium-4: 0.0304 u → 28.3 MeV.
- <b>Binding energy</b> is what you must put in to pull a nucleus apart. Divided by the nucleons, it shows how tightly each one is held.
- Binding energy per nucleon peaks near <b>iron</b>: splitting heavy nuclei or joining light ones releases energy.

**Callout (next):** Next: fission and fusion. How a power station splits uranium, and how the Sun joins hydrogen.

**Changes:** `− the curve` · `+ E = mc² and the helium nucleus` · `+ recap card`

**Metrics:** nuc = helium-4 · dm = 0.0304 u · be = 28.3 MeV · per = 7.1 MeV

## Recap

- A nucleus weighs less than its separate protons and neutrons (the mass defect).
- $E = mc^2$: the missing mass left as energy when the nucleus formed.
- 1 u ↔ 931.5 MeV; helium-4 has a binding energy of 28.3 MeV, 7.1 MeV per nucleon.
- Binding energy is the energy needed to pull a nucleus apart.
- The curve peaks near iron (iron-56: 8.8 MeV per nucleon): fission and fusion both climb towards it.

## Practice

1. Carbon-12 has a binding energy of 92.2 MeV and 12 nucleons. What is its binding energy per nucleon? — **Answer:** 7.68 MeV — _Why:_ $92.2 \div 12 = 7.68$ MeV.
2. How much energy matches a mass of 2 g? — **Answer:** $1.8 \times 10^{14}$ J — _Why:_ $E = mc^2 = 0.002 \times (3.00 \times 10^8)^2 = 0.002 \times 9 \times 10^{16} = 1.8 \times 10^{14}$ J.
3. A proton (1.007276 u) and a neutron (1.008665 u) join to make a deuteron (2.013553 u), the nucleus of hydrogen-2. Find its binding energy. — **Answer:** 2.22 MeV — _Why:_ missing mass $= 2.015941 - 2.013553 = 0.002388$ u, and $0.002388 \times 931.5 = 2.22$ MeV.
4. The Sun gives out $3.8 \times 10^{26}$ J every second. How much mass does it lose each second? — **Answer:** about $4.2 \times 10^9$ kg (over 4 million tonnes) — _Why:_ $m = E/c^2 = 3.8 \times 10^{26} \div 9 \times 10^{16} = 4.2 \times 10^9$ kg.
5. Can you get energy out by splitting an iron-56 nucleus into two smaller ones? — **Answer:** no, you must put energy in — _Why:_ iron-56 is at the top of the curve (only nickel-62 is a hair higher); the smaller pieces hold their nucleons less tightly, so together they weigh more than the iron nucleus.

## Visuals needed

- `balance` (top-pan): a triangle stand, a tilted beam and two pans on posts (`polygon`, `segment`), with nucleon `counter`s on the pans. The kit's `balance` draws cubes, so this one is built from pieces.
- `nucleus`: protons (`counter`, tone `error`, "+") and neutrons (`counter`, tone `muted`) packed in a block.
- `grid` of dots for the energy of the mass (each dot 100 t of petrol).
- `axes` + `plot` + `point`: binding energy per nucleon against nucleon number, from 28 measured nuclei.
- `panel`: masses, $E = mc^2$, u-to-MeV working, the chosen nucleus, recap rules.

## Next up

`fission-and-fusion`: you know that climbing the curve releases energy; next you split uranium in a chain reaction and join hydrogen as the Sun does.
