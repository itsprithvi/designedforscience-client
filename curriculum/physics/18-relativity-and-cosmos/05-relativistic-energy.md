---
id: relativistic-energy
module: 18-relativity-and-cosmos
title: 'Energy, momentum and E = mc²'
summary: Give an electron enough energy and Newton says it should fly at 1.4 times the speed of light. It doesn't. Where does the energy go?
level: advanced
minutes: 9
requires: [length-contraction, mass-energy]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Energy, momentum and E = mc²

## Why this matters

In 1964 William Bertozzi fired electrons down an 8.4 m track and timed them. Newton's $\tfrac12 mv^2$ said the fastest ones should beat light by a long way. They never did: more energy made them only a little faster. The answer is Einstein's energy rule, the same one that gives $E = mc^2$, and it explains why nothing with mass can ever reach the speed of light.

## Goals

1. Predict the speed of an electron given energy $mc^2$, and see Newton fail (ticks at step 2)
2. Use $E = \gamma mc^2$ and kinetic energy $(\gamma - 1)mc^2$, and see they match $\tfrac12 mv^2$ at low speed (ticks at step 4)
3. Link energy and momentum: $E^2 = (pc)^2 + (mc^2)^2$, a right-angled triangle (ticks at step 5)
4. Explain why nothing with mass reaches $c$, and why light, with no mass, still has energy and momentum (ticks at step 7)

## Misconceptions this lesson fixes

- **More energy always means proportionally more speed, so enough energy beats light** → speed creeps up towards $c$ but never reaches it (steps 2–3).
- **A particle speeds up to exactly $c$ and then stops speeding up** → it gets ever closer, but would need endless energy to arrive (steps 2 and 7).
- **Mass grows with speed** → the mass $m$ is the same in every frame; it is the energy $\gamma mc^2$ and momentum $\gamma mv$ that grow (step 6).
- **Light has no mass, so it can't push anything** → light has momentum $p = E/c$ and pushes on what it hits (step 6).

## Metrics (HUD)

| key    | label          | meaning                                                         |
| ------ | -------------- | --------------------------------------------------------------- |
| ke     | Kinetic energy | energy given to the electron, in units of its $mc^2$ (0.51 MeV) |
| newton | Newton says    | speed from $\tfrac12 mv^2$, as a fraction of $c$                |
| speed  | Measured speed | real speed, from $(\gamma - 1)mc^2$, as a fraction of $c$       |
| gamma  | $\gamma$       | $1/\sqrt{1 - v^2/c^2}$                                          |

Constants and checks (python3): $c = 3.00 \times 10^8$ m/s, electron $m = 9.11 \times 10^{-31}$ kg, 1 MeV $= 1.6 \times 10^{-13}$ J. Electron $mc^2 = 9.11 \times 10^{-31} \times 9 \times 10^{16} = 8.2 \times 10^{-14}$ J $= 0.51$ MeV. Kinetic energy $K = mc^2$: Newton $v = \sqrt{2K/m} = \sqrt2\,c = 1.41c$; relativity $\gamma = 1 + K/mc^2 = 2$, $v = \sqrt{1 - 1/4}\,c = 0.866c$ ("0.87c"). Time over 8.4 m: $8.4 / (1.414 \times 3.00 \times 10^8) = 19.8$ ns (Newton) and $8.4 / (0.866 \times 3.00 \times 10^8) = 32.3$ ns (measured, Bertozzi found about 0.87c at 0.5 MeV). Slider table, $K$ in units of $mc^2$ → $\gamma$, real $v$, Newton $v$, MeV: 0.25 → 1.25, 0.600c, 0.707c, 0.13; 0.5 → 1.5, 0.745c, 1.00c, 0.26; 1 → 2, 0.866c, 1.41c, 0.51; 2 → 3, 0.943c, 2.00c, 1.0; 4 → 5, 0.980c, 2.83c, 2.0; 9 → 10, 0.995c, 4.24c, 4.6. Low speed: at $0.1c$, $\gamma - 1 = 0.00504$, $\tfrac12 (0.1)^2 = 0.00500$. Triangle ($pc = \gamma (v/c) mc^2$): 0 → $\gamma$ 1, $pc$ 0; 0.6c → 1.25, 0.75; 0.8c → 1.67, 1.33; 0.866c → 2, 1.73; 0.943c → 3, 2.83; checks $1.25^2 = 0.75^2 + 1$, $(5/3)^2 = (4/3)^2 + 1$, $4 = 3 + 1$, $9 = 8 + 1$. Algebra: $\gamma^2 m^2c^4 - \gamma^2 m^2 v^2 c^2 = \gamma^2 m^2 c^4 (1 - v^2/c^2) = m^2c^4$. Sunlight 1361 W/m² on a 1 m² mirror sail: $2 \times 1361 / 3.00 \times 10^8 = 9.1 \times 10^{-6}$ N. LHC proton: $mc^2 = 938$ MeV, energy 6.8 TeV $= 6\,800\,000$ MeV, $\gamma = 6800 / 0.938 = 7250$, $1 - v/c = 1/(2\gamma^2) = 9.5 \times 10^{-9}$, so $v = 0.99999999c$, $c - v = 2.9$ m/s ("about 3 m/s slower than light"). Scene scales: speed graph $K$ 0–10 across 420 units, speed 0–2c up 320 units; triangle 120 units per $mc^2$.

## Storyboard

### Step 1 · Bertozzi's racetrack · problem

**Title:** How fast does the electron go?

**Scene:** An electron gun (`rect`, x 30–100, y 95–145, "electron gun" under it) at the left end of an 8.4 m track (`segment`, x 100–700, y 120). Two timing detectors (`rect`s, thin, at x 130 and x 690). An electron (`counter`, r 8, accent) at x 130. A dimension arrow under the track (x 130–690, y 170) "8.4 m". Below: a `panel` "Newton's prediction" (x 40–480, y 210): "kinetic energy: $mc^2$ = 0.51 MeV", "$\tfrac12 mv^2 = mc^2$, so $v = \sqrt2\,c = 1.41c$", "time over 8.4 m: 19.8 ns". Right of the panel, a big "measured: ?" (tone `unknown`).

**Body:**

An electron gun gives each electron <b>0.51 MeV</b> of kinetic energy. That is exactly its own $mc^2$, the energy locked in its mass ($E = mc^2$, from the nuclear lessons).

Newton's $\tfrac12 mv^2 = mc^2$ gives $v = \sqrt2\,c = 1.41c$: faster than light. A timer at each end of an 8.4 m track measures the real speed. <b>What does it find?</b>

**Callout (concept):** 1 MeV (a million electronvolts) is $1.6 \times 10^{-13}$ J. An electron's $mc^2$ is $9.11 \times 10^{-31} \times (3.00 \times 10^8)^2 = 8.2 \times 10^{-14}$ J, which is 0.51 MeV.

**Changes:** `+ an electron gun and an 8.4 m track` · `+ timers at both ends` · `+ Newton's prediction`

**Metrics:** ke = 1 mc² · newton = 1.41c · speed = ? · gamma = ?

### Step 2 · Faster than light? · predict

**Title:** What speed does the timer measure?

**Scene:** As step 1. After the reveal: the electron moves to the far timer, a `text` "32.3 ns" over it, and "measured: ?" becomes "measured: 0.87c" (tone `result`); the panel gains a line "measured: 32.3 ns, so $v = 0.87c$".

**Body:**

Newton says 1.41c. What does the timer really show?

After the reveal:

The electron takes <b>32.3 ns</b>, so its speed is $8.4 \div (32.3 \times 10^{-9}) = 2.6 \times 10^8$ m/s $= 0.87c$. Slower than light, and far slower than Newton said.

Bertozzi kept adding energy: 1 MeV, 4.5 MeV, 15 MeV. The electrons got closer and closer to $c$, but <b>never reached it</b>.

**Callout (warn):** Energy does not turn into speed the way $\tfrac12 mv^2$ says. Near $c$, extra energy buys almost no extra speed.

**Changes:** `~ (after you answer) the electron reaches the far timer` · `+ the measured time and speed`

**Metrics:** ke = 1 mc² · newton = 1.41c · speed = ? · gamma = ? (after the answer: speed = 0.87c · gamma = 2)

**Interaction:** `predict`: "The timer shows…" Choices: (a) "1.41c: Newton is right" (b) "exactly c: it speeds up to light speed and stops there" (c) "0.87c" ✔ (d) "0.5c: the energy turns into extra mass instead". Hint for (a): "Nothing has ever been timed going faster than light. Could Bertozzi's electrons be the first?" Hint for (b): "Reaching exactly $c$ would need endless energy. The gun gave only 0.51 MeV." Hint for (d): "The electron's mass stays the same. All 0.51 MeV is kinetic energy: the question is how fast that is."

### Step 3 · Energy and speed · explore

**Title:** More energy, but hardly more speed

**Scene:** The track goes. `axes` (x 70–490, y 60–380): kinetic energy 0–10 ($\times mc^2$) across, speed 0–2 ($\times c$) up. A dashed line at speed 1, "speed of light" (tone `error`). Newton's curve $v = \sqrt{2K}$ (dashed, `muted`), leaving the top at $K = 2$. The real curve $v = c\sqrt{1 - 1/\gamma^2}$ with $\gamma = 1 + K$ (`blue`), bending under the speed of light. A `point` on each curve at the chosen energy (Newton's hidden when it is off the top). Right: a `panel` "This electron" (x 520–775): energy in $mc^2$ and MeV, Newton's speed, real speed, $\gamma$.

**Body:**

Drag the slider to give the electron more energy. Newton's speed (dashed) climbs past the speed of light at $1.41c$ and keeps going.

The real speed (blue) bends over and <b>creeps towards $c$</b>. Nine times $mc^2$ gets the electron only to $0.995c$. At low energy the two curves start together.

**Callout (insight):** The slow-down is not friction or any force. Each extra joule still goes into the electron. It is the link between energy and speed that changes near $c$.

**Changes:** `− the track` · `+ energy–speed graph: Newton and real` · `+ energy slider`

**Metrics:** ke = 1 mc² · newton = 1.41c · speed = 0.866c · gamma = 2 (live: 0.25 → 0.707c, 0.600c, 1.25; 0.5 → 1.00c, 0.745c, 1.5; 2 → 2.00c, 0.943c, 3; 4 → 2.83c, 0.980c, 5; 9 → 4.24c, 0.995c, 10)

**Interaction:** `slider`: kinetic energy, 0.25 to 9 $mc^2$, snapping to 0.25, 0.5, 1, 2, 4, 9 (starts at 1). Both points, the panel and the metrics update.

### Step 4 · Total energy · derive

**Title:** Energy is γmc²

**Scene:** The graph goes. Left: a stacked bar (x 80–160) for the electron at $\gamma = 2$: bottom block "rest energy $mc^2$" (`rect`, `blue`, y 230–380), top block "kinetic energy" (`rect`, `accent`, y 80–230), a brace-like `segment` at x 180 (y 80–380) "total $E = \gamma mc^2$". Right: a `panel` (x 330–775): "total: $E = \gamma mc^2$", "at rest, $\gamma = 1$: $E = mc^2$", "kinetic: $K = (\gamma - 1)mc^2$", "at $0.1c$: $\gamma - 1 = 0.00504 \approx \tfrac12 (0.1)^2$", "electron: $K = mc^2$ → $\gamma = 2$ → $v = 0.866c$".

**Body:**

Einstein found that a moving body's total energy is <b>$E = \gamma mc^2$</b>. At rest $\gamma = 1$, and this is $E = mc^2$: the rest energy. The rest is kinetic energy: $K = (\gamma - 1)mc^2$.

At everyday speeds $(\gamma - 1)mc^2$ is almost exactly $\tfrac12 mv^2$, so Newton works there. For the electron, $K = mc^2$ means $\gamma = 2$, and $\sqrt{1 - \tfrac14} = 0.866$: <b>the measured $0.87c$</b>.

**Callout (concept):** Units check: $\gamma$ has no unit, so $\gamma mc^2$ is $\text{kg} \times (\text{m/s})^2 = \text{J}$, an energy.

**Changes:** `− the graph` · `+ stacked energy bar: rest + kinetic` · `+ working: E = γmc²`

**Metrics:** ke = 1 mc² · newton = 1.41c · speed = 0.866c · gamma = 2

### Step 5 · The energy triangle · explore

**Title:** Energy and momentum make a right angle

**Scene:** The bar goes. A right-angled triangle (`polygon`), right angle at (220, 400): bottom side from (100, 400) to (220, 400), "$mc^2$" under it (120 units, fixed); upright side from (220, 400) up by $120\,pc/mc^2$ units, "$pc$" beside it (tone `accent`); the long side "$E$" (tone `result`). Right: a `panel` (x 400–775): "$p = \gamma mv$", the speed and $\gamma$, "$pc$ = … $mc^2$, $E$ = … $mc^2$", the Pythagoras check.

**Body:**

Momentum grows the same way as energy: <b>$p = \gamma mv$</b>. Drag the slider. The energy $E$, the momentum $pc$ and the rest energy $mc^2$ always fit a right-angled triangle: $E^2 = (pc)^2 + (mc^2)^2$.

Why? $E^2 - (pc)^2 = \gamma^2 m^2c^4(1 - v^2/c^2)$, and $\gamma^2(1 - v^2/c^2) = 1$. So the difference is always $(mc^2)^2$: the bottom side never changes.

**Callout (tip):** This is Pythagoras: the longest side squared equals the other two squared and added. At $0.8c$, in units of $mc^2$: $\gamma = \tfrac53 = 1.67$, $pc = \tfrac43 = 1.33$, and $(\tfrac53)^2 = (\tfrac43)^2 + 1^2$.

**Changes:** `− the energy bar` · `+ the energy–momentum triangle` · `+ speed slider`

**Metrics:** ke = 0.67 mc² · newton = — · speed = 0.8c · gamma = 1.67 (live: 0 → 0, 0, 1; 0.6c → 0.25 mc², 1.25; 0.866c → 1 mc², 2; 0.943c → 2 mc², 3)

**Interaction:** `slider`: speed, 0 to $0.943c$, snapping to 0, 0.6, 0.8, 0.866, 0.943 (starts at 0.8). The upright side, the long side, the panel and the metrics update.

### Step 6 · Light has no mass · insight

**Title:** What if the mass is zero?

**Scene:** The triangle at $0.943c$ stays, faint (alpha 0.3). Beside it a single upright arrow (`segment`, x 330, y 400 up to 61, tone `accent`) labelled "light:" / "$E = pc$". Right: a `panel` (x 470–775): "light: $m = 0$", "so $E = pc$, or $p = E/c$", "sunlight on a 1 m² mirror:", "a push of 9 μN".

**Body:**

Light has <b>no mass</b>. Then the bottom side of the triangle vanishes and $E = pc$: light carries momentum $p = E/c$. Sunlight really pushes. On a 1 m² mirror in space near Earth it pushes with about 9 millionths of a newton.

That is enough to steer a solar sail. Japan's IKAROS sailed past Venus in 2010 pushed by sunlight alone.

**Callout (warn):** Old books say a body's mass grows with speed. Physicists now keep the mass $m$ the same in every frame. What grows without limit is the energy $\gamma mc^2$ and the momentum $\gamma mv$.

**Changes:** `~ the electron's triangle fades` · `+ light: a triangle with no bottom side` · `+ panel: light's momentum`

**Metrics:** ke = — · newton = — · speed = 1c (light) · gamma = —

### Step 7 · The speed limit · insight

**Title:** Why nothing with mass reaches c

**Scene:** The triangles go. `axes` (x 70–470, y 60–380): speed 0–1 ($\times c$) across, $\gamma$ 0–12 up. The curve $\gamma = 1/\sqrt{1 - v^2/c^2}$ (`blue`), rising steeply near the right edge; a dashed upright line at speed 1 ("$c$", tone `error`). Right: a `panel` "Fastest protons (LHC)" (x 500–775): "rest energy: 938 MeV", "energy: 6.8 TeV", "$\gamma$ = 7,250", "$v$ = 0.99999999$c$", "only about 3 m/s slower than light".

**Body:**

As $v$ gets close to $c$, $\gamma$ shoots up without limit, and so does the energy $\gamma mc^2$. Reaching $c$ would take <b>infinite energy</b>. Nothing with mass can get there.

The Large Hadron Collider near Geneva gives protons 7,250 times their rest energy. They reach 0.99999999$c$: about 3 m/s slower than light, and <b>never faster</b>.

**Callout (insight):** Light, with no mass, has no choice: it always moves at exactly $c$. Anything with mass always moves slower.

**Changes:** `− the triangles` · `+ graph of γ against speed` · `+ panel: LHC protons`

**Metrics:** ke = 7,249 mc² · newton = 120c · speed = 0.99999999c · gamma = 7,250

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the energy triangle at $0.8c$ ($mc^2$, $pc$, $E$), smaller. Right: a `panel` "Rules" (x 330–775).

**Body:**

- Energy is not $\tfrac12 mv^2$ near $c$: more energy brings the speed ever closer to $c$, never past it.
- Total energy <b>$E = \gamma mc^2$</b>: rest energy $mc^2$ plus kinetic energy $(\gamma - 1)mc^2$.
- At everyday speeds $(\gamma - 1)mc^2 \approx \tfrac12 mv^2$, so Newton still works there.
- Momentum $p = \gamma mv$, and <b>$E^2 = (pc)^2 + (mc^2)^2$</b>. Light ($m = 0$) has $E = pc$.
- The mass $m$ never changes. Reaching $c$ would take infinite energy.

**Callout (next):** Next: gravity. Einstein's other big idea: mass bends space and time, and clocks run slower near the Earth.

**Changes:** `− the γ graph` · `+ the triangle, smaller` · `+ recap card`

**Metrics:** ke = 1 mc² · newton = 1.41c · speed = 0.866c · gamma = 2

## Recap

- Kinetic energy $K = (\gamma - 1)mc^2$; at low speed it equals $\tfrac12 mv^2$.
- Total energy $E = \gamma mc^2$; at rest $E = mc^2$.
- An electron given $K = mc^2 = 0.51$ MeV moves at $0.866c$, not $1.41c$.
- $p = \gamma mv$ and $E^2 = (pc)^2 + (mc^2)^2$; for light, $E = pc$.
- $\gamma$ grows without limit as $v \to c$: nothing with mass reaches the speed of light.

## Practice

1. An electron ($mc^2 = 0.51$ MeV) moves at $0.6c$. What are its total energy and its kinetic energy? — **Answer:** 0.64 MeV; 0.13 MeV — _Why:_ $\gamma = 1.25$, $E = 1.25 \times 0.51 = 0.64$ MeV, $K = 0.25 \times 0.51 = 0.13$ MeV.
2. A proton ($mc^2 = 938$ MeV) is given 938 MeV of kinetic energy. How fast does it go? — **Answer:** $0.866c$ — _Why:_ $\gamma = 1 + 938/938 = 2$, $v = \sqrt{1 - \tfrac14}\,c = 0.866c$.
3. At $0.8c$, how does the real kinetic energy compare with Newton's $\tfrac12 mv^2$? — **Answer:** about twice as big — _Why:_ $(\gamma - 1) = 0.667$ against $\tfrac12 \times 0.8^2 = 0.32$, in units of $mc^2$; $0.667 / 0.32 = 2.1$.
4. A photon of light has energy $3.0 \times 10^{-19}$ J. What is its momentum? — **Answer:** $1.0 \times 10^{-27}$ kg m/s — _Why:_ $p = E/c = 3.0 \times 10^{-19} / 3.00 \times 10^8 = 1.0 \times 10^{-27}$ kg m/s.
5. An electron moves at $0.99c$. Find its total energy and $pc$ in MeV, and check that $E^2 = (pc)^2 + (mc^2)^2$. — **Answer:** $E = 3.6$ MeV, $pc = 3.6$ MeV — _Why:_ $\gamma = 7.09$, $E = 7.09 \times 0.51 = 3.62$ MeV, $pc = 7.09 \times 0.99 \times 0.51 = 3.58$ MeV; $3.58^2 + 0.51^2 = 12.8 + 0.26 = 13.1 = 3.62^2$.

## Visuals needed

- `racetrack` (new, for kit `physics-2d`): an electron gun, a straight track with a timer at each end and a moving electron. Until it exists: `rect`s (gun, timers), `segment`s (track, dimension), `counter` (electron).
- `axes` + `plot` + `point`: speed against energy (Newton and real), and $\gamma$ against speed.
- Stacked energy bar: two `rect`s (rest and kinetic energy) with a `segment` brace.
- `energy triangle` (new): a right-angled triangle with a fixed bottom side $mc^2$ and an upright side $pc$ that follows the speed. Until it exists: `polygon` plus `text` labels.
- `panel`: Newton's prediction, the chosen electron, working, light's momentum, LHC, recap rules.

## Next up

`general-relativity`: special relativity is about steady motion; next Einstein's idea that gravity is the bending of space and time.
