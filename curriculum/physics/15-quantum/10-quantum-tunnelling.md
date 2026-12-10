---
id: quantum-tunnelling
module: 15-quantum
title: Tunnelling through a wall
summary: A ball rolled too slowly at a hump always rolls back. An electron with too little energy sometimes turns up on the far side of the wall. Find out how, and how often.
level: advanced
minutes: 10
requires: [particle-in-a-box]
curricula: [University year 1]
---

# Tunnelling through a wall

## Why this matters

Roll a ball too slowly at a hump and it always rolls back. An electron that meets a wall it hasn't the energy to climb sometimes appears on the other side. This "tunnelling" lets the Sun shine, stores the photos on your phone's flash memory and lets a microscope see single atoms.

## Goals

1. Describe tunnelling: a particle sometimes crosses a wall higher than its energy, and comes out with the same energy (ticks at step 2)
2. Explain tunnelling with the wavefunction: $\psi$ fades inside a wall instead of stopping dead (ticks at step 3)
3. Estimate the chance of getting through with $T \approx e^{-2\kappa L}$, $\kappa = \sqrt{2m(U-E)}/\hbar$ (ticks at step 4)
4. Explain why the chance falls so fast with thickness, height and mass, and why balls never tunnel (ticks at step 7)

## Misconceptions this lesson fixes

- **A particle without enough energy can never cross a wall** → an electron sometimes does (step 2).
- **A particle that tunnels loses energy, or "borrows" it, on the way** → it comes out with the same 1.0 eV it went in with (steps 2–3).
- **A twice-as-thick wall halves the chance** → each extra 0.1 nm multiplies the chance by the same factor, so doubling 0.5 nm to 1.0 nm makes it about 170 times smaller (step 6).
- **Tunnelling is only on paper** → it powers the Sun, flash memory and the scanning tunnelling microscope (step 7).

## Metrics (HUD)

| key | label          | meaning                                                          |
| --- | -------------- | ---------------------------------------------------------------- |
| E   | Energy         | the electron's energy, eV                                        |
| U   | Wall height    | the energy needed to climb over the wall, eV                     |
| L   | Wall width     | the thickness of the wall, nm                                    |
| T   | Chance through | chance that one electron gets through: the transmission, T, in % |

Constants: $h = 6.63 \times 10^{-34}$ J s, $\hbar = h/2\pi = 1.055 \times 10^{-34}$ J s, $m_e = 9.11 \times 10^{-31}$ kg, $m_p = 1.67 \times 10^{-27}$ kg, 1 eV $= 1.60 \times 10^{-19}$ J. Checked values (python): for $U - E = 1.0$ eV, $2m(U-E) = 2.92 \times 10^{-49}$, $\sqrt{2m(U-E)} = 5.40 \times 10^{-25}$ kg m/s, $\kappa = 5.12 \times 10^{9}$ per m $= 5.12$ per nm. Per 0.1 nm: $\psi \times e^{-0.512} = 0.60$, chance $\times\, e^{-1.02} = 0.36$. $T \approx e^{-2\kappa L}$: 0.1 nm 36%; 0.2 nm 13%; 0.3 nm 4.6% ($e^{-3.07}$); 0.4 nm 1.7%; 0.5 nm 0.60% ($e^{-5.12}$, about 1 in 170); 1.0 nm 0.0036% ($3.6 \times 10^{-5}$); 0.5 → 1.0 nm is 167 times smaller. Other heights at 0.5 nm: $U - E = 0.5$ eV 2.7%; 2.0 eV ($\kappa = 7.24$ per nm) 0.072%; 3.0 eV 0.014%. Smallest in the explore range ($U - E = 3$ eV, 1.0 nm): $2.0 \times 10^{-8}$, 1 in 50 million. The 1 eV electron's wavelength $h/\sqrt{2mE} = 1.23$ nm, so its wavenumber $k = 2\pi/\lambda = 5.12$ per nm. Proton, same wall: $\kappa = 219$ per nm, $2\kappa L = 219$, $T = 10^{-95}$ ($\sqrt{1836} = 42.8$ times the electron's $\kappa$). Cricket ball, 0.16 kg, 1 J short, 10 cm wall: $\kappa = 5.4 \times 10^{33}$ per m, $2\kappa L = 1.07 \times 10^{33}$, $T = 10^{-4.7 \times 10^{32}}$. The full formula for a rectangular wall gives 2.4% for the 0.5 nm wall instead of 0.60%: the estimate misses a front factor of a few (here 4), but the exponential is what changes the answer by huge factors. STM gap, $U - E \approx 4.5$ eV: $\kappa = 10.9$ per nm, 0.1 nm wider gap → current $e^{2.17} = 8.8$ times smaller.

## Storyboard

### Step 1 · A ball and a wall · problem

**Title:** Can an electron get through a wall it can't climb?

**Scene:** An energy picture: `axes` (x 80–560, y 80–380), position 0–4.5 nm across, energy 0–4.5 eV up. A wall (`polygon` rect, tone `muted`) from 2.0 to 2.5 nm, 2.0 eV high, labelled "wall: U = 2.0 eV" above it. A dashed `segment` across at 1.0 eV; a legend at the top: "dashed line: electron energy E = 1.0 eV". An electron (`counter`, blue) at 0.7 nm on the dashed line, with an arrow pointing at the wall. On the right: a small hump (`plot`) with a ball (`counter`) and an arrow back down, "ball, too slow:", "always rolls back"; then "electron with", "too little energy:", "through the wall?" in tone `unknown`.

**Body:**

Roll a ball too slowly at a hump and it rolls back, every time. It hasn't the energy to get over the top.

Now an electron with 1.0 eV of energy meets a thin wall: a region 0.5 nm thick where it would need 2.0 eV. Here the "wall" is an <b>energy hill</b>, like a thin layer of insulator between two wires. Can the electron ever turn up on the far side?

**Callout (concept):** The picture is an energy diagram: across is position, up is energy. A wall higher than the dashed line is one the electron can't climb over.

**Changes:** `+ energy picture with a wall` · `+ electron with 1.0 eV` · `+ ball and hump`

**Metrics:** E = 1.0 eV · U = 2.0 eV · L = 0.5 nm · T = ?

### Step 2 · Your guess · predict

**Title:** What does the electron do?

**Scene:** As step 1, with the ball and hump gone; on the right "Through the wall?" in tone `unknown`. After the answer: the electron on the left has an arrow pointing back, labelled "usually: bounces back"; a faint electron on the right of the wall with an arrow onwards, labelled "sometimes: comes through"; on the right "same energy, 1.0 eV" and "nothing used up".

**Body:**

The electron has 1.0 eV. Climbing the wall needs 2.0 eV. What happens when it arrives?

After the reveal:

It <b>usually bounces back, but now and then it turns up on the far side</b>, with the same 1.0 eV it started with. This is <b>quantum tunnelling</b>.

It never climbs over the top, and it doesn't borrow energy. To see how it happens, look at its wave.

**Changes:** `− ball and hump` · `~ (after you answer) bounces back, or sometimes comes through`

**Metrics:** E = 1.0 eV · U = 2.0 eV · L = 0.5 nm · T = ? (after the answer: not zero)

**Interaction:** `predict`: "An electron with 1.0 eV meets a 2.0 eV wall, 0.5 nm thick…" Choices: (a) "it always bounces back, like the ball" (b) "it always gets through, because it is a wave" (c) "it usually bounces back, but sometimes turns up on the far side" ✔ (d) "it gets through, but comes out with less energy". Hint for (a): "That is what everyday physics says. But an electron is also a wave, and its wave doesn't stop dead at the wall." Hint for (b): "Most of the wave is reflected; only a little gets through." Hint for (d): "When it gets through, it has the same 1.0 eV it started with. Nothing is used up in the wall."

### Step 3 · The wave leaks in · insight

**Title:** The wave fades inside the wall

**Scene:** The electron goes. Its wavefunction $\psi$ (`plot`, tone `blue`) is drawn around the dashed energy line: a wave on the left, a smooth fade (no wiggles) inside the wall, and a much smaller wave of the same wavelength on the right. Labels "$\psi$" on the left wave; on the right "$\psi$ fades in the wall", "a small wave comes out".

**Body:**

In a box with infinitely high walls, $\psi$ had to be zero at the walls. A real wall has a <b>finite</b> height, and then $\psi$ doesn't stop at the wall: it <b>fades away inside it</b>, smoothly, without wiggling.

If the wall is thin, some of $\psi$ is still left at the far side, and it carries on as a wave. The chance of finding the electron there is $\psi^2$: small, but <b>not zero</b>.

**Callout (tip):** The wave that comes out has the same wavelength as the one that went in, so the electron has the same energy, 1.0 eV. Only the size of the wave is smaller.

**Changes:** `− electron` · `+ wavefunction ψ: waving, fading, waving`

**Metrics:** E = 1.0 eV · U = 2.0 eV · L = 0.5 nm · T = not zero

### Step 4 · How fast it fades · derive

**Title:** Work out the chance of getting through

**Scene:** As step 3, with dots (`plot` dots) on $\psi$ inside the wall every 0.1 nm, and a label "× 0.60 each 0.1 nm" under the wall. On the right a `panel` "How fast it fades": "$\kappa = \sqrt{2m(U-E)}\,/\,\hbar$", "$= 5.40 \times 10^{-25} / \hbar$", "$= 5.12$ per nm", "Chance $\propto \psi^2$:", "$T \approx e^{-2\kappa L} = e^{-5.12}$", "$= 0.0060$, or 0.60%".

**Body:**

Inside the wall, $\psi$ shrinks by the same fraction for every step you go in: here <b>× 0.60 for every 0.1 nm</b>. A quantity that shrinks like this is an exponential, $e^{-\kappa x}$. The fading rate is $\kappa = \sqrt{2m(U-E)}/\hbar$, with $\hbar = h/2\pi = 1.055 \times 10^{-34}$ J s.

For our electron, $U - E = 1.0$ eV $= 1.60 \times 10^{-19}$ J, so $\kappa = 5.12$ per nm. The chance is $\psi^2$, so it fades twice as fast: <b>$T \approx e^{-2\kappa L}$</b>. For $L = 0.5$ nm, $T \approx e^{-5.12} = 0.0060$: about 1 electron in 170.

**Callout (tip):** $T \approx e^{-2\kappa L}$ is an estimate. The full formula has a factor of a few in front (here it gives 2.4%), but the exponential is what changes the answer by huge amounts.

**Changes:** `+ dots every 0.1 nm inside the wall` · `+ the working for κ and T`

**Metrics:** E = 1.0 eV · U = 2.0 eV · L = 0.5 nm · T = 0.60%

### Step 5 · Width and height · explore

**Title:** Change the wall

**Scene:** The panel goes. Two sliders: wall width $L$ 0.1–1.0 nm (step 0.1, starts at 0.5) and wall height $U$ 1.5–4.0 eV (step 0.5, starts at 2.0). The wall and $\psi$ redraw live: thicker or higher walls make $\psi$ fade more and the wave on the right shrink. On the right: "chance through", the value of $T$ in large type, and "about 1 in N".

**Body:**

Make the wall thinner or thicker, lower or higher, and watch the wave that comes out.

A 0.1 nm wall lets through 36% of electrons. At 1.0 nm it is 0.0036%. Raise the wall and $\kappa$ grows, so $\psi$ fades faster: at 4.0 eV, a 0.5 nm wall lets through only 0.014%. <b>The chance is very sensitive to the wall.</b>

**Changes:** `− working` · `+ width and height sliders` · `+ chance readout`

**Metrics:** E = 1.0 eV · U = 2.0 eV · L = 0.5 nm · T = 0.60% (live: L 0.1 nm → 36%; 1.0 nm → 0.0036%; U 1.5 eV, 0.5 nm → 2.7%; U 4.0 eV, 0.5 nm → 0.014%; U 4.0 eV, 1.0 nm → $2.0 \times 10^{-6}$ %, 1 in 50 million)

**Interaction:** `slider`: wall width 0.1–1.0 nm (step 0.1, starts at 0.5) and wall height 1.5–4.0 eV (step 0.5, starts at 2.0). The wall, $\psi$, the readout and the metrics update live.

### Step 6 · Twice as thick · predict

**Title:** Double the wall's thickness

**Scene:** The 0.5 nm, 2.0 eV wall, with a dashed outline (`polygon`, dashed) showing the wall doubled to 1.0 nm. On the right: "0.5 nm: 0.60%" and "1.0 nm: ?" in tone `unknown`. After the answer: the wall is 1.0 nm thick, $\psi$ redraws (almost nothing comes out), the right reads "1.0 nm: 0.0036%" and "about 170 times less".

**Body:**

A 0.5 nm wall lets through 0.60% of the electrons. What if the wall is 1.0 nm thick?

After the reveal:

The extra 0.5 nm multiplies the chance by $e^{-5.12} = 0.0060$ <b>again</b>: $0.0060 \times 0.0060 = 0.000036$, or 0.0036%. Twice as thick makes tunnelling about <b>170 times</b> less likely.

**Callout (warn):** The chance doesn't fall in proportion to thickness. Each extra 0.1 nm multiplies it by the same 0.36, so a few tenths of a nanometre change it enormously.

**Changes:** `− sliders` · `+ dashed outline of a 1.0 nm wall` · `~ (after you answer) wall 1.0 nm thick`

**Metrics:** E = 1.0 eV · U = 2.0 eV · L = 1.0 nm · T = ? (after the answer: 0.0036%)

**Interaction:** `predict`: "With a 1.0 nm wall, the chance of getting through is…" Choices: (a) "half as much: about 0.3%" (b) "about 0.0036%: some 170 times less" ✔ (c) "the same: a wave goes through anything" (d) "zero: 1.0 nm is too thick to cross". Hint for (a): "That would be true if the chance fell in a straight line. Each extra 0.1 nm multiplies it by 0.36, so another 0.5 nm multiplies it by 0.006." Hint for (c): "$\psi$ keeps fading the whole way through, so a thicker wall leaves less of it at the far side." Hint for (d): "$\psi$ gets very small inside the wall, but never exactly zero."

### Step 7 · Heavy things · insight

**Title:** Why a cricket ball never tunnels

**Scene:** The energy picture goes. A `table`: "particle" · "mass" · "chance through"; "electron" · "$9.11 \times 10^{-31}$ kg" · "0.6%"; "proton" · "$1.67 \times 10^{-27}$ kg" · "$10^{-95}$"; "cricket ball" · "0.16 kg" · "$10^{-4.7 \times 10^{32}}$". Under it: "electron and proton: 1 eV short, wall 0.5 nm" and "ball: 1 J short, wall 10 cm"; then "$\kappa \propto \sqrt{m}$: heavier fades faster" in large type.

**Body:**

The mass $m$ sits inside $\kappa$. A proton is 1836 times heavier than an electron, so its $\psi$ fades $\sqrt{1836} = 43$ times faster. Through the same wall, its chance drops from 0.6% to about <b>$10^{-95}$</b>.

For a cricket ball at a hump, $2\kappa L$ is about $10^{33}$. The chance isn't zero, but you would never see it happen in the whole life of the universe. That's why <b>tunnelling only shows up for tiny, light particles</b>.

**Callout (insight):** Tunnelling is everywhere. In the Sun, protons tunnel through their electric push on each other to fuse. Alpha particles tunnel out of nuclei. Flash memory stores data by tunnelling electrons, and the scanning tunnelling microscope sees single atoms.

**Changes:** `− energy picture` · `+ table: electron, proton, cricket ball`

**Metrics:** E = 1.0 eV · U = 2.0 eV · L = 0.5 nm · T = 0.60%

### Step 8 · Your turn · technique

**Title:** A thinner wall

**Scene:** Two `panel`s. Left, "Worked: wall 0.5 nm": "$\kappa = 5.12$ per nm", "$2\kappa L = 2 \times 5.12 \times 0.5 = 5.12$", "$T \approx e^{-5.12} = 0.0060$", "$T = 0.60\%$". Right, "Your turn: wall 0.3 nm": "$2\kappa L = ?$", "$T \approx e^{-?}$", "$T = ?\%$". Under both: "electron: E = 1.0 eV · wall: U = 2.0 eV, so $\kappa = 5.12$ per nm". After the answer the right panel fills in: "$2\kappa L = 2 \times 5.12 \times 0.3 = 3.07$", "$T \approx e^{-3.07} = 0.046$", "$T = 4.6\%$".

**Body:**

The same electron meets the same 2.0 eV wall, but only 0.3 nm thick. What percentage of electrons get through?

After the reveal:

$2\kappa L = 2 \times 5.12 \times 0.3 = 3.07$, so $T \approx e^{-3.07} = 0.046$: about <b>4.6%</b>, or 1 electron in 22.

Taking 0.2 nm off the wall made tunnelling almost 8 times more likely.

**Changes:** `− table` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** E = 1.0 eV · U = 2.0 eV · L = 0.3 nm · T = ? (after the answer: 4.6%)

**Interaction:** `input`: "The chance of getting through is … %." Answer 4.6, tolerance 0.2. Hint for 21.5 or 22: "That is how much $\psi$ shrinks, $e^{-\kappa L}$. The chance is $\psi^2$, so use $e^{-2\kappa L}$." Hint for 0.046 or 0.05: "That's the chance as a decimal. Multiply by 100 to get a percentage." Hint for 0.6: "That's for the 0.5 nm wall. Use $L = 0.3$ nm." Any other answer: "Work out $2\kappa L = 2 \times 5.12 \times 0.3$, then $e^{-2\kappa L}$, and multiply by 100."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The energy picture again with the 0.5 nm wall and $\psi$; a `panel` of rules on the right.

**Body:**

- A particle can <b>tunnel</b> through a wall higher than its energy, and comes out with the same energy.
- Inside the wall $\psi$ doesn't stop: it <b>fades</b>, by the same fraction for each step in.
- Chance through: <b>$T \approx e^{-2\kappa L}$</b>, with $\kappa = \sqrt{2m(U-E)}/\hbar$.
- Thicker walls, higher walls and heavier particles make the chance far smaller.
- Electrons and protons tunnel all the time; cricket balls never do.

**Callout (next):** Next: electrons also behave like tiny magnets. That one fact, and a rule that no two electrons share a state, build the periodic table.

**Changes:** `− panels` · `+ recap card`

**Metrics:** E = 1.0 eV · U = 2.0 eV · L = 0.5 nm · T = 0.60%

## Recap

- Tunnelling: a particle sometimes crosses a wall it hasn't the energy to climb.
- $\psi$ fades exponentially inside a wall: $e^{-\kappa x}$.
- $T \approx e^{-2\kappa L}$, $\kappa = \sqrt{2m(U-E)}/\hbar$.
- The chance falls steeply with thickness, height above $E$, and mass.

## Practice

1. Inside a wall, $\psi$ shrinks by × 0.60 for every 0.1 nm. What fraction of $\psi$ is left after 0.4 nm, and what is the chance of getting through a 0.4 nm wall? — **Answer:** 0.13; about 1.7% — _Why:_ $0.60^4 = 0.13$; the chance is $\psi^2$: $0.13^2 = 0.017$, the same as $e^{-2 \times 5.12 \times 0.4} = e^{-4.09} = 0.017$.
2. A 1.0 eV electron meets a 2.0 eV wall 0.2 nm thick. Estimate the chance it gets through. — **Answer:** about 13% — _Why:_ $2\kappa L = 2 \times 5.12 \times 0.2 = 2.05$; $e^{-2.05} = 0.13$.
3. A proton and an electron with the same energy meet the same wall. Which is more likely to tunnel, and why? — **Answer:** the electron — _Why:_ $\kappa = \sqrt{2m(U-E)}/\hbar$ grows with mass, so the heavier proton's $\psi$ fades about 43 times faster.
4. The wall is raised so it is 2.0 eV above the electron's energy (instead of 1.0 eV). Find $\kappa$ and the chance through a 0.5 nm wall. — **Answer:** 7.24 per nm; about 0.072% — _Why:_ $\kappa$ grows with $\sqrt{U-E}$: $5.12 \times \sqrt{2} = 7.24$ per nm; $T \approx e^{-2 \times 7.24 \times 0.5} = e^{-7.24} = 7.2 \times 10^{-4}$.
5. In a scanning tunnelling microscope, electrons tunnel across the gap between a sharp tip and a surface, with $\kappa = 10.9$ per nm. If the gap grows by 0.1 nm, by what factor does the current change? — **Answer:** it falls about 9 times — _Why:_ the current is proportional to $T$; the extra 0.1 nm multiplies $T$ by $e^{-2 \times 10.9 \times 0.1} = e^{-2.18} = 0.11$, about $\tfrac{1}{9}$. This is why the microscope can feel single atoms.

## Visuals needed

- Energy diagram: `axes` (position in nm, energy in eV), the wall as a `polygon` rect, the electron's energy as a dashed `segment`.
- `wave` (wavefunction): $\psi$ drawn around the energy line as one `plot` in three pieces (wave, exponential fade, smaller wave) joined smoothly; dots every 0.1 nm inside the wall in step 4.
- `body` (electron): blue `counter` with `segment` arrows; a faint one on the far side.
- Ball and hump: `plot` for the hump, `counter` for the ball.
- `table` for the electron / proton / cricket ball comparison; `panel` for the working, the worked example and the rules.

## Next up

`spin-and-the-periodic-table`: electrons in atoms are waves too, but with one more property, spin; together with Pauli's rule it explains why the periodic table has rows of 2, 8, 8 and 18.
