---
id: kinetic-theory
module: 10-states-and-solutions
title: 'Kinetic theory: speed and temperature'
summary: Ammonia and hydrogen chloride race down a glass tube and meet in a white ring. Where they meet tells you how temperature sets the speed of molecules.
level: intermediate
minutes: 9
requires: [ideal-gas-equation]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Kinetic theory: speed and temperature

## Why this matters

Gas molecules fly at hundreds of metres per second, yet a smell takes seconds or minutes to cross a room. The kinetic theory of gases, a picture of tiny bouncing particles, explains both, and shows what temperature really is: the average energy of moving molecules. It also tells you why light gases spread faster than heavy ones.

## Goals

1. State the ideas of the kinetic model of a gas and explain why gases spread slowly (ticks at step 2)
2. Describe how the spread of molecular speeds changes with temperature (ticks at step 3)
3. Show that the average kinetic energy is $\tfrac32 RT$ per mole, and find the rms speed $\sqrt{3RT \div M}$ (ticks at step 5)
4. Use Graham's law to compare how fast two gases spread (ticks at step 7)

## Misconceptions this lesson fixes

- **All the molecules in a gas move at the same speed** → their speeds spread out over a wide range (step 3).
- **Twice the temperature, twice the speed** → twice the kelvin temperature means twice the kinetic energy, so the speed grows only $\sqrt2 = 1.41$ times (step 4).
- **Same temperature means same speed** → it means the same average kinetic energy; light molecules move faster (step 6).
- **Molecules at 500 m/s should cross a room in a hundredth of a second** → they collide billions of times a second and zigzag (step 2).

## Metrics (HUD)

| key | label       | meaning                                       |
| --- | ----------- | --------------------------------------------- |
| T   | Temperature | temperature of the gas, in kelvin             |
| M   | Molar mass  | mass of one mole of the gas                   |
| u   | Speed       | rms speed of the molecules                    |
| ke  | Energy      | average kinetic energy of one mole of the gas |

Checked values (python3). rms speed $u = \sqrt{3RT \div M}$ with M in kg/mol, at 293 K: $\ce{H2}$ 1911, $\ce{NH3}$ 655, $\ce{N2}$ 511, $\ce{O2}$ 478, $\ce{HCl}$ 447, $\ce{CO2}$ 407 m/s. $\ce{N2}$: most likely speed $\sqrt{2RT \div M}$ and rms speed at 100, 200, 300, 400, 600, 800, 1000 K: 244/298, 345/422, 422/517, 487/597, 597/731, 689/844, 770/944 m/s; peak heights 34.1, 24.1, 19.7, 17.0, 13.9, 12.0, 10.8 % per 100 m/s. Faster than 1000 m/s: 1.1 % at 300 K, 13 % at 600 K. 731 ÷ 517 = 1.41 = $\sqrt2$. Average KE per mole $\tfrac32 RT$ at 293 K = 3652 J, about 3.65 kJ/mol. Graham: $\sqrt{36.5 \div 17} = 1.465$; ring at $100 \times 1.465 \div 2.465 = 59.4$ cm from the ammonia end (41 cm from the HCl end); $655 \div 447 = 1.47$. Practice: 478 m/s; ×2; $1.5 \times 8.31 \times 400 = 4986$ J; $\sqrt{64.1 \div 16} = 2.00$; $32 \times 2^2 = 128$ g/mol.

## Storyboard

### Step 1 · A ring in a tube · problem

**Title:** Where will the white ring form?

**Scene:** A long glass tube (`rect`, x 60–740, y 190–230) with a cotton-wool plug at each end (a cluster of `circle`s, tone `muted`), labelled under the ends "ammonia, $\ce{NH3}$" (left) and "hydrogen chloride, $\ce{HCl}$" (right). A ruler under the tube: ticks every 10 cm from 0 to 100 cm (6.8 units per cm). A big "?" (tone `unknown`) over the middle of the tube. Above: `text` "$\ce{NH3(g) + HCl(g) -> NH4Cl(s)}$". At the bottom: `text` "Molecules fly at about 500 m/s. Why does it take minutes?" (tone `unknown`).

**Body:**

A teacher pushes cotton wool soaked in ammonia solution into one end of a 100 cm glass tube, and cotton wool soaked in concentrated hydrochloric acid into the other. Gases leave both plugs and spread along the tube.

Where they meet, they react to make a white ring of solid ammonium chloride. Where along the tube does the ring form? And why does it take several minutes, when the molecules move at hundreds of metres per second?

**Callout (warn):** Both liquids give off choking fumes. This is a teacher demonstration in a fume cupboard, with goggles and gloves; the plugs keep the gases inside the tube.

**Changes:** `+ glass tube with two plugs` · `+ the reaction` · `+ the question`

**Metrics:** T = 293 K · M = 17 and 36.5 g/mol · u = ? · ke = ?

### Step 2 · The kinetic model · explore

**Title:** Five ideas behind every gas law

**Scene:** The tube goes. Left: a gas box (`particleBox`, x 60–360, y 90–390, heat 2, 14 particles, motion lines, lid). Over it, one particle's zigzag path: 7 straight `segment`s (tone `accent`) bouncing from collision to collision. Right: a `panel` (x 400, y 90, w 370) titled "Kinetic model": "tiny particles, mostly empty space", "fast, straight lines, every direction", "bounces lose no energy", "no pulls between particles", "average energy ∝ T in kelvin".

**Body:**

Chemists explain gases with a simple picture, the <b>kinetic model</b>. A gas is tiny particles in mostly empty space, flying in straight lines in every direction. They bounce off each other and the walls without losing energy, and don't pull on each other. Their average energy depends only on the kelvin temperature.

That explains the slow ring. In air, a molecule hits another one billions of times every second, travelling less than a ten-thousandth of a millimetre between hits. Its path is a <b>zigzag</b>, so it makes slow progress along the tube.

**Callout (concept):** A gas that follows this model exactly is called an ideal gas. Real gases come close at room temperature and pressure.

**Changes:** `− the tube` · `+ a gas box with one zigzag path` · `+ the five ideas`

**Metrics:** T = 293 K · M = ? · u = hundreds of m/s · ke = ?

### Step 3 · Speeds spread out · explore

**Title:** Not every molecule moves at the same speed

**Scene:** The box and panel go. Left: `axes` (x 90–560, y 60–360) with speed from 0 to 2000 m/s across and "% of molecules per 100 m/s" from 0 to 40 up. The `plot` of the speed spread (Maxwell–Boltzmann curve) for nitrogen, $\ce{N2}$, at the chosen temperature (tone `accent`), and a dashed vertical `segment` at the rms speed. Right: a `panel` (x 590, y 90, w 180) titled "$\ce{N2}$ at T": "T = 300 K", "peak: 422 m/s", "rms: 517 m/s" (highlighted). A slider sets the temperature: 100, 200, 300, 400, 600, 800 or 1000 K.

**Body:**

Collisions keep changing each molecule's speed, so at any moment the speeds are spread out: a few slow, most middling, a few very fast. The graph shows the spread for nitrogen. Its middle is described by the <b>rms speed</b>, a kind of average.

Slide the temperature. Hotter gas has a lower, wider hump that shifts to faster speeds. At 300 K about 1 % of molecules move faster than 1000 m/s; at 600 K, about 13 %.

**Callout (concept):** rms means "root mean square": square every molecule's speed, take the mean, then the square root. It is the speed that gives the average kinetic energy.

**Changes:** `− the gas box and model` · `+ graph of the spread of speeds` · `+ slider for the temperature`

**Metrics:** T = 300 K · M = 28 g/mol · u = 517 m/s · ke = ? (live: 100 K → 298 m/s; 200 → 422; 400 → 597; 600 → 731; 800 → 844; 1000 → 944)

**Interaction:** `slider`: temperature, snaps to 100, 200, 300, 400, 600, 800, 1000 K (starts at 300 K). The curve, rms line, card and metrics update live.

### Step 4 · Twice as hot · predict

**Title:** Double the kelvin temperature: how much faster?

**Scene:** The same axes with the 300 K curve (tone `accent`) and its rms line labelled "517 m/s". The panel (x 590, w 180) titled "$\ce{N2}$": "300 K: 517 m/s", "600 K: ? m/s". After the reveal: the 600 K curve appears (tone `result`, dashed) with its rms line labelled "731 m/s", and the panel shows "600 K: 731 m/s", "× 1.41 = × $\sqrt2$" (highlighted).

**Body:**

Nitrogen at 300 K has an rms speed of 517 m/s. You heat it to 600 K, twice the kelvin temperature. What happens to the rms speed?

After the reveal:

The kelvin temperature measures the average <b>kinetic energy</b>, $\tfrac12 mu^2$, not the speed. Twice the temperature means twice the energy. Since energy grows with speed squared, the speed grows only $\sqrt2 = 1.41$ times: 517 m/s becomes 731 m/s.

**Changes:** `~ the slider goes; the 300 K curve stays` · `~ (after you answer) + the 600 K curve`

**Metrics:** T = 300 K → 600 K · M = 28 g/mol · u = ? · ke = doubles (after the reveal: u = 517 → 731 m/s)

**Interaction:** `predict`: "Nitrogen goes from 300 K to 600 K. Its rms speed…" Choices: (a) "doubles, to 1034 m/s" (b) "goes up 1.41 times, to 731 m/s" ✔ (c) "goes up 4 times" (d) "stays the same". Hint for (a): "Temperature doubles the kinetic energy, $\tfrac12 mu^2$. Speed is squared in it, so doubling the energy doesn't double the speed." Hint for (c): "Four times the speed would need sixteen times the energy." Hint for (d): "Hotter gas means faster molecules on average: the hump shifts right."

### Step 5 · Energy and speed · derive

**Title:** Average energy = 3/2 RT per mole

**Scene:** The graph and panel go. Left: a box (`rect`, x 60–300, y 120–360) with one molecule (`counter`, tone `blue`) and its path bouncing between the left and right walls (`segment` arrows, tone `accent`), with burst marks where it hits; label "speed u" over the arrow and "mass m" under the molecule. Right: a `panel` (x 330, y 60, w 440) titled "From one molecule to $pV = nRT$": "faster → harder hits, more often", "$pV = \tfrac13 N m \overline{u^2}$", "$Nm$ = total mass $= nM$", "$\tfrac13 nM\overline{u^2} = nRT$", "$\tfrac12 M\overline{u^2} = \tfrac32 RT$" (highlighted), "$u_{rms} = \sqrt{3RT \div M}$".

**Body:**

A faster molecule hits the wall harder, and also gets back to it sooner, so its push grows with $mu^2$. Add up N molecules moving in three directions and you get $pV = \tfrac13 Nm\overline{u^2}$, where $\overline{u^2}$ is the mean of the squared speeds.

Set that equal to $pV = nRT$. For one mole, the kinetic energy is $\tfrac12 M\overline{u^2} = \tfrac32 RT$. It depends <b>only on the temperature</b>, not on the gas. Rearranged: $u_{rms} = \sqrt{3RT \div M}$.

**Callout (tip):** In $\sqrt{3RT \div M}$, put M in kg/mol (28 g/mol = 0.028 kg/mol) so the speed comes out in m/s.

**Changes:** `− the graph` · `+ one molecule bouncing in a box` · `+ the derivation`

**Metrics:** T = any · M = any · u = $\sqrt{3RT \div M}$ · ke = $\tfrac32 RT$ per mole

### Step 6 · Light and heavy · technique

**Title:** Same temperature, different speeds

**Scene:** The box and panel go. Four horizontal bars (`rect`, from x 160, 0.28 units per m/s) for $\ce{H2}$, $\ce{N2}$, $\ce{O2}$ and $\ce{CO2}$ at 293 K, rows at y 80, 125, 170 and 215, with the gas names on the left and the speeds at the bar ends; the chosen gas's bar is highlighted (tone `result`), the others `muted`. Below: a `panel` (x 160, y 260, w 460) titled with the chosen gas: "$u = \sqrt{3 \times 8.31 \times 293 \div M}$", "$u$ = … m/s" (highlighted), "average KE: 3.65 kJ/mol". A `toggle` picks the gas.

**Body:**

Pick a gas. At 293 K, hydrogen molecules average 1911 m/s, nitrogen 511 m/s and carbon dioxide 407 m/s. Every gas has the same average kinetic energy, 3.65 kJ/mol, so <b>lighter molecules must move faster</b>.

Hydrogen is 14 times lighter than nitrogen, so it moves $\sqrt{14} = 3.7$ times faster.

**Callout (warn):** The same temperature does not mean the same speed. It means the same average kinetic energy, so light molecules are fast and heavy ones slow.

**Changes:** `− the bouncing molecule and derivation` · `+ speed bars for four gases` · `+ switch: which gas`

**Metrics:** T = 293 K · M = 2 g/mol · u = 1911 m/s · ke = 3.65 kJ/mol ($\ce{N2}$: 28 g/mol, 511 m/s; $\ce{O2}$: 32 g/mol, 478 m/s; $\ce{CO2}$: 44 g/mol, 407 m/s)

**Interaction:** `toggle`: "H₂" (starts here), "N₂", "O₂", "CO₂". The highlighted bar, card and metrics change.

### Step 7 · Back to the tube · insight

**Title:** The ring forms nearer the HCl end

**Scene:** The bars and panel go. The tube from step 1 returns with a white ring (`rect`, tone `muted`, filled) at 59 cm from the ammonia end. Arrows above the tube (tone `blue` from the left, `error` from the right) meet at the ring, labelled "$\ce{NH3}$: 59 cm" and "$\ce{HCl}$: 41 cm"; the end labels under the tube go. Below: a `panel` (x 130, y 295, w 540) titled "Graham's law": "$\dfrac{\text{rate}(\ce{NH3})}{\text{rate}(\ce{HCl})} = \sqrt{\dfrac{36.5}{17}} = 1.47$", "ring: $100 \times 1.47 \div 2.47 = 59$ cm from the $\ce{NH3}$ end" (highlighted).

**Body:**

Both gases are at the same temperature, so their molecules have the same average kinetic energy. Ammonia (17 g/mol) is lighter than hydrogen chloride (36.5 g/mol), so it moves faster: 655 m/s against 447 m/s, 1.47 times faster.

So the gases spread at rates in the ratio 1.47 : 1, and meet <b>59 cm from the ammonia end</b>, nearer the HCl. This is <b>Graham's law</b>: the rate a gas spreads is inversely proportional to the square root of its molar mass.

**Callout (insight):** That is why a hydrogen balloon goes flat faster than an air one: the light, fast $\ce{H2}$ molecules escape through tiny gaps in the rubber more quickly.

**Changes:** `− bars and card` · `+ the tube with its white ring` · `+ Graham's law working`

**Metrics:** T = 293 K · M = 17 and 36.5 g/mol · u = 655 and 447 m/s · ke = same for both

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The tube goes. Left: the gas box from step 2 (smaller, x 60–300, y 100–340). Right: a `panel` (x 340, y 90, w 430): "average KE per mole $= \tfrac32 RT$", "$u_{rms} = \sqrt{3RT \div M}$", "2 × T → 1.41 × speed", "rate of spreading $\propto 1 \div \sqrt{M}$".

**Body:**

- In the <b>kinetic model</b>, a gas is tiny particles flying and bouncing in mostly empty space, with no pulls between them.
- Molecular speeds are spread out; hotter gas has more fast molecules.
- The average kinetic energy is $\tfrac32 RT$ per mole: it depends only on the kelvin temperature.
- <b>rms speed</b> $= \sqrt{3RT \div M}$: lighter molecules are faster, and gases spread at rates $\propto 1 \div \sqrt{M}$ (Graham's law).

**Callout (next):** Next: real gases. Squeeze a gas hard or cool it down and the "tiny, no pulls" ideas start to fail.

**Changes:** `− the tube` · `+ the gas box and the rules`

**Metrics:** T = sets energy · M = sets speed · u = $\sqrt{3RT \div M}$ · ke = $\tfrac32 RT$

## Recap

- Kinetic model: tiny particles, mostly empty space, random straight-line motion, perfectly bouncy collisions, no forces between particles.
- Speeds are spread out (the Maxwell–Boltzmann distribution); higher temperature spreads them to faster values.
- Average kinetic energy per mole = $\tfrac32 RT$; $u_{rms} = \sqrt{3RT \div M}$ with M in kg/mol.
- Graham's law: rate of diffusion $\propto 1 \div \sqrt{M}$.

## Practice

1. Find the rms speed of oxygen molecules, $\ce{O2}$ (32 g/mol), at 293 K. — **Answer:** about 478 m/s — _Why:_ $\sqrt{3 \times 8.31 \times 293 \div 0.032} = 478$ m/s.
2. A gas is heated from 300 K to 1200 K. By what factor does its rms speed change? — **Answer:** it doubles — _Why:_ the temperature is 4 times bigger, so the energy is 4 times bigger and the speed $\sqrt4 = 2$ times bigger.
3. What is the average kinetic energy of one mole of any gas at 400 K? — **Answer:** about 4.99 kJ — _Why:_ $\tfrac32 RT = 1.5 \times 8.31 \times 400 = 4986$ J.
4. Which spreads faster, methane ($\ce{CH4}$, 16 g/mol) or sulfur dioxide ($\ce{SO2}$, 64.1 g/mol), and how many times faster? — **Answer:** methane, 2.0 times faster — _Why:_ $\sqrt{64.1 \div 16} = 2.00$.
5. A gas takes twice as long as oxygen to spread through the same tube. What is its molar mass? — **Answer:** 128 g/mol — _Why:_ it spreads at half the rate, so $\sqrt{M \div 32} = 2$ and $M = 32 \times 4 = 128$ g/mol.

## Visuals needed

- `tube` (built from `rect`, `circle`, `segment`, `text`): a long glass tube with cotton-wool plugs, a ruler and a white ring.
- `particleBox`: the gas box; one particle's zigzag path drawn over it with `segment`s.
- `axes` + `plot`: the Maxwell–Boltzmann speed spread for $\ce{N2}$ at a chosen temperature, with the rms speed as a dashed line.
- `rect` bars: rms speeds of four gases.
- `panel`: the model, the derivation and Graham's law.

## Next up

`real-gases`: when gas particles are squeezed close together or slowed down, their size and the pulls between them start to matter.
