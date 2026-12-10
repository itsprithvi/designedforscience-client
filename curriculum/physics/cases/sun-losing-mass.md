---
id: sun-losing-mass
module: cases
category: space
uses: [mass-energy, fission-and-fusion]
title: The Sun gets lighter every second
summary: The Sun pours out light, and energy has mass. Work out how many tonnes it loses every second, and why it will never notice.
level: advanced
minutes: 6
requires: []
---

# The Sun gets lighter every second

## Why this matters

$E = mc^2$ (from the mass-energy lesson) says energy has mass. The Sun gives out a staggering amount of energy every second, so it must be losing mass every second. This case turns the Sun's power into tonnes, finds where the mass comes from (fusion, from the fission-and-fusion lesson), and checks whether the Sun will ever run short.

## Metrics (HUD)

| key  | label          | meaning                                         |
| ---- | -------------- | ----------------------------------------------- |
| P    | Sun's power    | energy the Sun gives out each second            |
| dm   | Mass lost      | mass that leaves as energy each second          |
| H    | Hydrogen fused | hydrogen turned into helium each second         |
| lost | Lost so far    | share of the Sun's mass lost in the chosen time |

Checked with python3, with the values of the mass-energy lesson. $c = 3.00 \times 10^8$ m/s, $c^2 = 9.0 \times 10^{16}$. Sun's power $3.8 \times 10^{26}$ W (measured $3.83 \times 10^{26}$). $m = 3.8 \times 10^{26} \div 9.0 \times 10^{16} = 4.22 \times 10^9$ kg every second (4.2 million tonnes; with $3.83 \times 10^{26}$ it is $4.26 \times 10^9$). Wrong answer $E \div c = 1.27 \times 10^{18}$ kg. Fusion: 4 hydrogen-1 atoms $4 \times 1.007825 = 4.0313$ u, helium-4 atom 4.002603 u, missing 0.028697 u $= 0.712\%$, $\times 931.5 = 26.7$ MeV. Hydrogen fused $4.22 \times 10^9 \div 0.00712 = 5.9 \times 10^{11}$ kg/s (about 600 million tonnes); 99.29% of it stays as helium. One year $3.156 \times 10^7$ s: $1.33 \times 10^{17}$ kg. Earth $5.97 \times 10^{24}$ kg, Sun $1.99 \times 10^{30}$ kg. In $g$ billion years: $1.33 \times 10^{26} g$ kg $= 22.3 g$ Earths $= 0.0067 g$ % of the Sun. 1 → 22 Earths, 0.0067%; 4.6 → 103, 0.031%; 10 → 223, 0.067%.

## Storyboard

Model: the Sun's power stays at today's value (it changes slowly over billions of years).

### Step 1 · A lighter Sun · problem

**Title:** Does the Sun get lighter as it shines?

**Scene:** Left: the Sun, a filled `circle` (tone `accent`) with 12 ray `segment`s, labelled "the Sun" and "power: $3.8 \times 10^{26}$ W". Right: a `panel` "What we know": "Sun's power: $3.8 \times 10^{26}$ W", "$c = 3.00 \times 10^8$ m/s", "$E = mc^2$", "mass lost each second: ?" (highlighted).

**Body:**

Every second, the Sun sends out $3.8 \times 10^{26}$ J of light and heat in all directions. Its <b>power</b>, the energy it gives out each second, is $3.8 \times 10^{26}$ W.

In the mass-energy lesson you saw that energy has mass. So does the shining Sun get lighter? <b>How much mass does it lose every second?</b>

**Callout (concept):** $3.8 \times 10^{26}$ is 38 followed by 25 zeros. Numbers this big are written in standard form (scientific notation).

**Changes:** `+ the Sun and its light` · `+ what we know`

**Metrics:** P = 3.8 × 10²⁶ W · dm = ? · H = ? · lost = ?

### Step 2 · Your guess · predict

**Title:** How much lighter each second?

**Scene:** As step 1. After the reveal the last panel line becomes "mass lost each second: $4.2 \times 10^9$ kg".

**Body:**

Each second the Sun gives out $3.8 \times 10^{26}$ J. Energy has mass, by $E = mc^2$.

**Interaction:** `predict`

- Question: "How much mass does the Sun lose every second?"
- "None: light has no mass, so nothing is lost" — hint: "The energy that leaves carries mass with it: $m = E \div c^2$. Lose energy, lose mass, as with the helium nucleus."
- "About $1.3 \times 10^{18}$ kg" — hint: "That is $E \div c$. $E = mc^2$ has $c$ squared, so divide by $c^2 = 9.0 \times 10^{16}$."
- "About 600 million tonnes: all the hydrogen it fuses" — hint: "The hydrogen it fuses isn't lost: it becomes helium, which stays in the Sun. Only the mass that leaves as energy is lost."
- "About 4 million tonnes" ✓

**After the reveal:** "<b>About $4.2 \times 10^9$ kg, over 4 million tonnes, every second.</b> The next step works it out."

**Changes:** `~ (after you answer) the mass lost each second`

**Metrics:** P = 3.8 × 10²⁶ W · dm = ? · H = ? · lost = ? (after the answer: dm = 4.2 × 10⁹ kg/s)

### Step 3 · m = E ÷ c² · derive

**Title:** Turning energy back into mass

**Scene:** The Sun stays. Right: a `panel` "Each second": "$m = E \div c^2$", "$c^2 = (3.00 \times 10^8)^2 = 9.0 \times 10^{16}$", "$m = 3.8 \times 10^{26} \div 9.0 \times 10^{16}$", "$m = 4.2 \times 10^9$ kg" (highlighted), "= 4.2 million tonnes".

**Body:**

Turn $E = mc^2$ around to find the mass: $m = E \div c^2$. Here $c^2 = (3.00 \times 10^8)^2 = 9.0 \times 10^{16}\ \text{m}^2/\text{s}^2$.

$m = 3.8 \times 10^{26} \div 9.0 \times 10^{16} =$ <b>$4.2 \times 10^9$ kg every second</b>. That is 4.2 million tonnes of the Sun leaving as light and heat, every second.

**Callout (concept):** Units check: $\text{J} \div (\text{m/s})^2 = \text{kg m}^2/\text{s}^2 \div \text{m}^2/\text{s}^2 = \text{kg}$.

**Changes:** `− what we know` · `+ the mass worked out`

**Metrics:** P = 3.8 × 10²⁶ W · dm = 4.2 × 10⁹ kg/s · H = ? · lost = ?

### Step 4 · Fusion · derive

**Title:** Where does the mass come from?

**Scene:** − the Sun. Left: "in the Sun's core"; four proton `counter`s (tone `error`, "+") labelled "4 hydrogen nuclei", an arrow, a helium-4 nucleus (2 protons, 2 neutrons, tone `muted`) labelled "helium-4", and "+ 26.7 MeV of energy" (tone `result`). Right: a `panel` "Mass before and after": "4 hydrogen: $4 \times 1.0078 = 4.0313$ u", "helium-4: 4.0026 u", "missing: 0.0287 u = 0.71%", "$0.0287 \times 931.5 = 26.7$ MeV", "hydrogen: $5.9 \times 10^{11}$ kg each second" (highlighted).

**Body:**

Deep in its core the Sun fuses hydrogen into helium, in several steps. Overall, <b>4 hydrogen nuclei become 1 helium-4 nucleus</b>. Weigh before and after: 0.0287 u of every 4.0313 u is missing, 0.71%. That gives 26.7 MeV.

So to lose $4.2 \times 10^9$ kg, the Sun must fuse $4.2 \times 10^9 \div 0.0071 = 5.9 \times 10^{11}$ kg of hydrogen every second: <b>about 600 million tonnes</b>.

**Callout (warn):** The Sun does not lose the 600 million tonnes of hydrogen it fuses. Over 99% of it stays, as helium. Only the 0.71% that leaves as energy, 4.2 million tonnes, is lost.

**Changes:** `− the Sun` · `+ fusion in the core` · `+ mass before and after`

**Metrics:** P = 3.8 × 10²⁶ W · dm = 4.2 × 10⁹ kg/s · H = 5.9 × 10¹¹ kg/s · lost = ?

### Step 5 · Billions of years · explore

**Title:** Will the Sun run out of mass?

**Scene:** − fusion. Left: a smaller Sun, labelled "the Sun" and "$2.0 \times 10^{30}$ kg". Right: "lost in 4.6 billion years:", the mass in kg (tone `accent`), a 9 × 25 dot `grid` with one dot shaded per Earth mass, "each dot: the mass of the Earth (103 dots)", and "share of the Sun's mass: 0.031%" (tone `result`).

**Body:**

The Sun is 4.6 billion years old. Drag the slider to see how much mass it loses at today's rate, compared with the Earth (each dot) and with the Sun itself, $2.0 \times 10^{30}$ kg.

In 4.6 billion years that is about 100 Earths of mass, yet only <b>0.03% of the Sun</b>. Even after 10 billion years it is under 0.07%.

**Interaction:** `slider`: time, 1 to 10 billion years, snapping to 1, 2, 3, 4.6, 6, 8, 10 (starts at 4.6). The mass, dots and share update (values in the checked numbers above).

**Callout (insight):** The Sun won't fade by losing mass. In about 5 billion years its core runs short of hydrogen to fuse, and it swells into a red giant.

**Changes:** `− fusion in the core` · `+ the Sun, small` · `+ time you choose` · `+ Earths lost`

**Metrics:** P = 3.8 × 10²⁶ W · dm = 4.2 × 10⁹ kg/s · H = 5.9 × 10¹¹ kg/s · lost = live

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** The big Sun again. Right: a `panel` "The shrinking Sun": "mass lost $= E \div c^2$ each second", "Sun: $4.2 \times 10^9$ kg every second", "it comes from fusing hydrogen", "0.71% of the hydrogen's mass leaves", "in 4.6 billion years: 0.03% of the Sun".

**Body:**

- Energy has mass: the Sun's $3.8 \times 10^{26}$ W of light carries away $m = E \div c^2 = 4.2 \times 10^9$ kg every second.
- Divide by $c^2$, not $c$: $c^2 = 9.0 \times 10^{16}\ \text{m}^2/\text{s}^2$.
- The mass comes from fusion: 4 hydrogen nuclei make 1 helium-4, and 0.71% of the mass leaves as energy.
- So the Sun fuses about 600 million tonnes of hydrogen a second, but loses only 4.2 million tonnes.
- In 4.6 billion years it has lost about 100 Earths of mass: only 0.03% of the Sun.
- Physics used: $E = mc^2$ and binding energy; fission and fusion.

**Callout (insight):** Every star shines this way. The brighter a star, the faster it turns its mass into light.

**Changes:** `− the Earths` · `+ the rules`

**Metrics:** P = 3.8 × 10²⁶ W · dm = 4.2 × 10⁹ kg/s · H = 5.9 × 10¹¹ kg/s · lost = 0.031%

## Visuals needed

- Sun: a filled `circle` with 12 ray `segment`s.
- Nuclei: `counter`s (protons tone `error` with "+", neutrons tone `muted`), as in the mass-energy and fission-and-fusion lessons.
- Earths lost: a dot `grid`, one shaded dot per Earth mass.
