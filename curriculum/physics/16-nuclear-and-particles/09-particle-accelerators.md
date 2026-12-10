---
id: particle-accelerators
module: 16-nuclear-and-particles
title: Accelerators and detectors
summary: Why does the Large Hadron Collider need a tunnel 27 km round? Speed protons up, bend them round, smash them together and read the tracks of what comes out.
level: advanced
minutes: 10
requires: [the-standard-model, charges-in-magnetic-fields]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Accelerators and detectors

## Why this matters

Under the border of France and Switzerland, a tunnel 27 km round holds the Large Hadron Collider, the biggest machine ever built. It found the Higgs boson in 2012. Why does it have to be so huge, and how can anyone see particles far too small for any microscope? This lesson speeds a proton up, bends it round the ring, smashes it, and reads the tracks of what comes out.

## Goals

1. Find the energy a voltage gives a charged particle, in eV and in joules (ticks at step 2)
2. Explain why more energy hardly raises a fast proton's speed (ticks at step 4)
3. Use $r = \dfrac{p}{qB}$ to explain the size of the LHC ring (ticks at step 5)
4. Explain how a collision turns energy into new, heavier particles (ticks at step 6)
5. Read a detector track: the sign of the charge from the bend, the momentum from the radius (ticks at step 7)

## Misconceptions this lesson fixes

- **15 times the energy means a lot more speed** → near light speed it adds only about 650 m/s (steps 3 and 4).
- **With enough energy a proton could go faster than light** → the speed creeps towards $c$ but never reaches it (step 4).
- **The magnets speed the protons up** → voltages speed them up; the magnets only steer (steps 2 and 5).
- **Smashing protons only breaks them into the bits that were inside** → the energy of the crash makes new particles, like the Higgs, 133 times heavier than a proton (step 6).
- **No track means nothing was there** → neutral particles leave no track; a photon shows up only in the calorimeter (step 7).

## Metrics (HUD)

| key | label  | meaning                                                  |
| --- | ------ | -------------------------------------------------------- |
| E   | Energy | the energy given to one particle                         |
| v   | Speed  | its speed, as a share of the speed of light $c$          |
| r   | Radius | the radius of the circle a magnetic field bends it round |
| B   | Field  | the magnetic field strength, tesla (T)                   |

Constants and checks (python3): $e = 1.6 \times 10^{-19}$ C, $c = 3.00 \times 10^8$ m/s, proton rest energy 938.3 MeV (as in `the-standard-model`). 1 MV gap: $qV = 1.6 \times 10^{-19} \times 10^6 = 1.6 \times 10^{-13}$ J $= 1$ MeV. 1 GeV $= 1000$ MeV, 1 TeV $= 1000$ GeV. Speeds from $\gamma = 1 + E/938.3$ MeV, $v/c = \sqrt{1 - 1/\gamma^2}$; "short of light by" $= (1 - v/c) \times 3.00 \times 10^8$ m/s: 1 MeV 4.6%, 286,000 km/s; 10 MeV 14% (14.48%), 257,000 km/s (speed $4.3 \times 10^7$ m/s); 100 MeV 43%, 172,000 km/s; 1 GeV 88% (87.50%), 37,000 km/s; 10 GeV 99.6%, 1,100 km/s; 450 GeV 99.99978%, 649 m/s ("650 m/s"); 3.4 TeV 99.9999962%, 11 m/s; 6.8 TeV 99.999999% (99.99999905%), 2.9 m/s. $6.8 \text{ TeV} \div 450 \text{ GeV} = 15.1$ ("about 15 times"); $\sqrt{15.1} = 3.9$ (the ½mv² guess, "about 4 times faster"). Speed gain $649 - 2.9 = 646$ m/s ("about 650 m/s"), $646 \div 3.00 \times 10^8 = 0.0002\%$. LHC: circumference 26.7 km (26,659 m); laps per second $299{,}792{,}458 \div 26{,}659 = 11{,}245$ (with $c = 3.00 \times 10^8$ and 26,700 m: 11,236, "about 11,200"). Bending: $p = E/c = 6.8 \times 10^{12} \times 1.6 \times 10^{-19} \div 3.00 \times 10^8 = 3.63 \times 10^{-15}$ kg m/s; $r = p/(qB)$ at 8.1 T $= 2.80$ km (with the rounded $3.6 \times 10^{-15}$: 2.78 km, still 2.8); real LHC bending radius 2,804 m. Bending arcs $2\pi \times 2.8 = 17.6$ km. Magnets at 1.9 K; $8.1 \div 5 \times 10^{-5}$ T (Earth) $= 162{,}000$, "over 100,000 times Earth's field". Collision $6.8 + 6.8 = 13.6$ TeV; Higgs 125 GeV $= 133$ proton masses ($125 \div 0.9383$). About $10^9$ collisions a second; Higgs in roughly 1 in $10^9$. Detector (CMS, 3.8 T), $r = p/(qB)$ with $p = E/c$: 1 GeV → 0.877 m ("0.88 m"); 2 GeV → 1.75 m; 5 GeV → 4.39 m ("4.4 m"). Scene: tracker radius 1.1 m drawn as 130 units (118 units per metre); 1 GeV track radius 104 units turns 78° before leaving the tracker; 5 GeV, 518 units, turns 14°. With the field out of the screen, $\vec F = q\vec v \times \vec B$ turns a positive particle clockwise and a negative one anticlockwise. Practice: 2 MV → 2 MeV $= 3.2 \times 10^{-13}$ J; 4 T ring $2.8 \times 8.1 / 4 = 5.7$ km.

## Storyboard

### Step 1 · The 27 km ring · problem

**Title:** Why build a ring 27 km round?

**Scene:** Left: the LHC ring from above (`circle`, centre (230, 225), r 150, tone `teal`). Two beam arrows (`arc`s with arrowheads): one inside (r 132, tone `accent`) going anticlockwise, one outside (r 168, tone `blue`) going clockwise. Two detectors on the ring (`rect`s, tone `ink`), top and bottom, labelled "CMS" and "ATLAS" just inside the ring. "27 km round" in the middle. Right column: `text` "100 m underground", "two beams, opposite ways", "11,245 laps a second", a big "?" (tone `unknown`) and "Why so big?".

**Body:**

At CERN, on the border of France and Switzerland, a tunnel <b>27 km round</b> lies about 100 m underground. It holds the Large Hadron Collider, the LHC. Two beams of protons race round it in opposite directions, 11,245 laps every second, and smash into each other.

<b>Why does the ring have to be so huge?</b> And how do physicists see what comes out of the crash?

**Callout (concept):** India became an associate member of CERN in 2017. Indian physicists and engineers helped build CMS, one of the LHC's two giant detectors.

**Changes:** `+ the LHC ring and two beams` · `+ two detectors` · `+ the question`

**Metrics:** E = ? · v = ? · r = ? · B = ?

### Step 2 · Push with a voltage · derive

**Title:** Speeding up with a voltage

**Scene:** The ring goes. A straight accelerator, a "linac", along y 150: five metal tubes (`rect`s, tone `muted`, faint, x 40–740 with four gaps). A proton (`counter`, r 12, tone `error`, "+") in the third gap with an arrow pointing right. Over each gap "+1 MeV" (tone `result`) and under each "1 MV". Below: a `panel` (x 120–680): "energy gained $= qV$", "$= (1.6 \times 10^{-19}\ \text{C})(1 \times 10^{6}\ \text{V})$", "$= 1.6 \times 10^{-13}$ J $= 1$ MeV per gap", "10 gaps of 1 MV: 10 MeV" (highlighted).

**Body:**

From the electric potential lesson: a charge $q$ that crosses a voltage $V$ gains energy $qV$. A proton crossing 1 million volts gains <b>1 MeV</b>, which is $1.6 \times 10^{-13}$ J.

A <b>linear accelerator</b> lines up gap after gap. The voltages flip at just the right moments, so every gap pushes the proton forwards. Ten gaps of 1 MV give it 10 MeV, and it is already moving at $4.3 \times 10^7$ m/s, 14% of the speed of light.

**Callout (tip):** Bigger units for bigger machines: 1 GeV = 1,000 MeV and 1 TeV = 1,000 GeV. Indus-2, at Indore, speeds electrons up to 2.5 GeV to make bright X-rays for research.

**Changes:** `− the ring` · `+ a linac with a proton` · `+ energy working`

**Metrics:** E = 10 MeV · v = ? · r = ? · B = ?

### Step 3 · Faster and faster? · predict

**Title:** 15 times the energy: how much faster?

**Scene:** The linac goes. Left: two energy bars on one base (y 380): "450 GeV" (`rect`, x 80–170, 20 units tall, tone `blue`) with "going in" under it, and "6.8 TeV" (`rect`, x 220–310, 300 units tall, tone `accent`) with "at the top" under it. Right: a `panel` "Speed" (x 400–775): "at 450 GeV: 99.99978% of $c$", "at 6.8 TeV: ?". After the answer the panel adds "at 6.8 TeV: 99.999999% of $c$" and "gain: about 650 m/s" (highlighted).

**Body:**

Protons enter the LHC already carrying 450 GeV, moving at 99.99978% of the speed of light. The ring then raises their energy to 6.8 TeV, about <b>15 times as much</b>. How much faster do they go?

After the reveal:

<b>Hardly faster at all.</b> At 450 GeV a proton is 650 m/s slower than light. At 6.8 TeV it is only 2.9 m/s slower. Fifteen times the energy bought about <b>650 m/s</b>, a 0.0002% rise in speed.

**Callout (warn):** More energy does not always mean much more speed. $\tfrac12 mv^2$ works for slow things, but near light speed it fails. Nothing with mass reaches the speed of light, however much energy it is given.

**Changes:** `− the linac` · `+ energy bars` · `+ speed panel` · `~ (after you answer) the new speed fills in`

**Metrics:** E = 450 GeV → 6.8 TeV · v = 99.99978% of c → ? (after the answer: 99.999999% of c) · r = ? · B = ?

**Interaction:** `predict`: "With 15 times the energy, the protons go…" Choices: (a) "15 times faster" (b) "about 4 times faster, since energy is $\tfrac12 mv^2$" (c) "faster than light" (d) "only about 650 m/s faster" ✔. Hint for (a): "They already move at 99.99978% of light speed. 15 times faster would be far beyond it." Hint for (b): "That rule works for slow things. 4 times 99.99978% of $c$ would still be faster than light." Hint for (c): "No particle with mass has ever been measured going faster than light, however much energy it had."

### Step 4 · Chasing light · explore

**Title:** Push the energy up, watch the speed

**Scene:** The bars go. A speed track (`segment`, muted) from x 80 to x 680 at y 200, where x 680 is the speed of light: a dashed upright line (`segment`, tone `error`) there, labelled "$c$". The speed bar (`rect`, tone `accent`, from x 80, width $600 \times v/c$, y 180–220). Above: the energy (`text`, e.g. "6.8 TeV", size 30). Below: a `panel` (x 160–640): "energy: 6.8 TeV", "speed: 99.999999% of $c$", "short of light by: 2.9 m/s".

**Body:**

Drag the slider from 1 MeV up to the LHC's 6.8 TeV. Every step multiplies the energy by 10 or more.

At first the speed shoots up. Past about 1 GeV, the bar can hardly grow: the speed <b>creeps closer and closer to $c$</b> but never gets there. At 6.8 TeV a proton would lose a race against light by just 2.9 m every second.

**Callout (insight):** The extra energy is not wasted. It makes the proton harder to stop and harder to turn: its <b>momentum</b> keeps growing. That is what the magnets must fight. The relativity module explains why.

**Changes:** `− energy bars` · `+ speed bar against light speed` · `+ energy slider`

**Metrics:** E = 6.8 TeV · v = 99.999999% of c · r = ? · B = ? (live: 1 MeV → 4.6%; 10 MeV → 14%; 100 MeV → 43%; 1 GeV → 88%; 10 GeV → 99.6%; 450 GeV → 99.99978%; 6.8 TeV → 99.999999%)

**Interaction:** `slider`: energy, 7 settings (1 MeV, 10 MeV, 100 MeV, 1 GeV, 10 GeV, 450 GeV, 6.8 TeV; starts at 6.8 TeV). The bar, the energy label, the panel and the E and v metrics update live. "Short of light by": 286,000 km/s; 257,000 km/s; 172,000 km/s; 37,000 km/s; 1,100 km/s; 650 m/s; 2.9 m/s.

### Step 5 · Bending the beam · derive

**Title:** Why the ring is so big

**Scene:** Left: a quarter-circle-and-more of the ring (`arc`, centre (230, 330), r 200, from 20° to 160°, tone `teal`) with bending magnets drawn as short thick blue `arc`s along it. A proton (`counter`, r 10, tone `error`, "+") at the top (230, 130), a velocity arrow (`segment`, accent, arrow) along the ring, labelled "$v$", and a force arrow (`segment`, tone `error`, arrow) towards the centre, labelled "$F$". "$B$ = 8.1 T" under the arc. Right: a `panel` "Bending radius" (x 440–775): "$r = \dfrac{p}{qB}$, where $p = mv$", "near light speed: $p \approx \dfrac{E}{c}$", "$p = \dfrac{(6.8 \times 10^{12})(1.6 \times 10^{-19})\ \text{J}}{3.00 \times 10^{8}\ \text{m/s}}$", "$= 3.6 \times 10^{-15}$ kg m/s", "$r = \dfrac{3.6 \times 10^{-15}}{(1.6 \times 10^{-19})(8.1)} = 2.8$ km" (highlighted).

**Body:**

The magnets don't speed the protons up; they steer them round. From the cyclotron lesson, a charge in a field $B$ circles with radius $r = \dfrac{mv}{qB}$, and $mv$ is its <b>momentum</b> $p$. Near light speed, momentum keeps growing with energy: $p \approx E/c$.

For 6.8 TeV protons and magnets of 8.1 T, $r$ = <b>2.8 km</b>. A circle that size is 17.6 km round. Add straight sections for speeding up and for the detectors, and you get the 27 km ring. More energy, or weaker magnets, would need an even bigger ring.

**Callout (tip):** The LHC's 1,232 bending magnets are superconducting, cooled to 1.9 K ($-271$ °C). Their field is over 100,000 times stronger than Earth's.

**Changes:** `− speed bar and slider` · `+ a stretch of the ring with magnets` · `+ bending-radius working`

**Metrics:** E = 6.8 TeV · v = 99.999999% of c · r = 2.8 km · B = 8.1 T

### Step 6 · Smash! · insight

**Title:** Energy into new particles

**Scene:** The ring goes. Two protons (`counter`, r 12, tone `error`, "+") come in from left (x 90) and right (x 710) along y 180 with arrows towards the centre, each labelled "6.8 TeV". At the centre (400, 180), a burst: eight tracks (`segment`s, different tones) fanning out to small `counter`s. Below: a `panel` (x 150–650): "crash energy: $6.8 + 6.8 = 13.6$ TeV", "Higgs boson: 125 GeV $= 0.125$ TeV", "$E = mc^2$: energy becomes new mass" (highlighted).

**Body:**

The two beams meet head-on, so the energy of both protons goes into the crash: <b>13.6 TeV</b>. By $E = mc^2$, energy can turn into mass. The crash makes <b>new particles</b> that were not inside the protons at all.

Some are far heavier than a proton. In 2012, the LHC made Higgs bosons this way: each has a mass-energy of 125 GeV, 133 times a proton's. They decay at once, and the detectors catch the pieces.

**Callout (insight):** The LHC makes about a billion collisions every second, and only about 1 in a billion makes a Higgs boson. Computers must pick out the rare ones.

**Changes:** `− the ring stretch` · `+ head-on collision and burst` · `+ collision energy panel`

**Metrics:** E = 6.8 TeV each, 13.6 TeV together · v = 99.999999% of c · r = 2.8 km · B = 8.1 T

### Step 7 · Reading the tracks · explore

**Title:** What the detector sees

**Scene:** A detector seen end-on, centred on the crash point (230, 235): the tracker (dashed `circle`, r 130, muted), "tracker" inside near the bottom; the calorimeter (two `circle`s, r 145 and 175, tone `accent`), "calorimeter" above it. The chosen particle's track (open `polygon`) leaves the centre heading up and to the right, curving as it goes, until it leaves the tracker, and a flash (`counter`, r 7, tone `result`) where it reaches the calorimeter. Right: a `panel` "This particle" (x 440–775) and a note "field 3.8 T, out of the screen" under it.

**Body:**

Round each crash point sits a detector as big as a building. Its inner part, the <b>tracker</b>, records the path of every charged particle, while a strong magnet (3.8 T in CMS) bends the paths. Switch between the particles.

The <b>direction</b> of the bend tells you the sign of the charge. The <b>radius</b> tells you the momentum: $r = p/(qB)$. A 1 GeV electron curls round on a 0.88 m circle; a 5 GeV one is bent far less.

**Callout (warn):** No track does not mean nothing was there. A photon has no charge, so it crosses the tracker unseen and shows up only when it dumps its energy in the calorimeter.

**Changes:** `− collision` · `+ detector, end-on` · `+ a track for the chosen particle` · `+ particle switch`

**Metrics:** E = 1 GeV · v = ≈ c · r = 0.88 m · B = 3.8 T (live: positron, 1 GeV → 0.88 m, bends clockwise; electron, 5 GeV → 4.4 m; photon → no track, r = —)

**Interaction:** `toggle`: particle: "electron, 1 GeV" (starts here) / "positron, 1 GeV" / "electron, 5 GeV" / "photon, 1 GeV". The track, the flash, the panel and the E and r metrics update live. Panel lines: charge ($-e$, $+e$, $-e$, 0), the bend (anticlockwise, clockwise, anticlockwise and gentle, none), and "$r = p/(qB) =$ 0.88 m / 0.88 m / 4.4 m" or "no track: seen only in the calorimeter".

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the LHC ring (`circle`, r 120, centre (190, 225), tone `teal`) with its two beam arrows and "27 km round". Right: a `panel` "Rules" (x 360–775): "Voltage: energy gained $= qV$", "Near $c$: more energy, hardly more speed", "Magnets bend: $r = p/(qB)$", "Crash energy → new particles", "Track: bend → charge, radius → momentum".

**Body:**

- A voltage speeds a charge up: energy gained $= qV$. A proton across 1 MV gains 1 MeV.
- Near the speed of light, more energy adds <b>hardly any speed</b>, but the momentum keeps growing.
- Magnets steer the beam round with $r = p/(qB)$: high-energy protons need strong magnets and a <b>huge ring</b>.
- In a head-on collision the energy turns into <b>new particles</b> ($E = mc^2$), like the Higgs boson.
- In a detector's magnetic field, the bend of a track gives the <b>sign of the charge</b> and its radius gives the <b>momentum</b>. Neutral particles leave no track.

**Callout (next):** Next module: from the nucleus to the electrons in solids. Conductors, insulators and semiconductors, the start of electronics.

**Changes:** `− detector` · `+ the LHC ring` · `+ recap card`

**Metrics:** E = 6.8 TeV · v = 99.999999% of c · r = 2.8 km · B = 8.1 T

## Recap

- Energy from a voltage: $qV$; 1 MV gives a proton 1 MeV $= 1.6 \times 10^{-13}$ J.
- Speed approaches $c$ but never reaches it; 450 GeV → 6.8 TeV adds only about 650 m/s.
- Bending radius $r = p/(qB)$ with $p \approx E/c$ near light speed: 6.8 TeV at 8.1 T → 2.8 km.
- Collisions turn energy into new particles; the LHC's 13.6 TeV crashes made the 125 GeV Higgs.
- Tracks: the bend gives the charge's sign, the radius gives the momentum; no charge, no track.

## Practice

1. A proton crosses a gap with 2 MV across it. How much energy does it gain? — **Answer:** 2 MeV, $3.2 \times 10^{-13}$ J — _Why:_ $qV = 1.6 \times 10^{-19} \times 2 \times 10^6 = 3.2 \times 10^{-13}$ J.
2. The LHC ring is 26.7 km round and the protons move at almost $3.00 \times 10^8$ m/s. About how many laps do they make each second? — **Answer:** about 11,200 — _Why:_ $3.00 \times 10^8 \div 26{,}700 = 11{,}236$.
3. If the LHC's magnets were only 4 T instead of 8.1 T, how big would the bending radius be for the same 6.8 TeV protons? — **Answer:** about 5.7 km — _Why:_ $r = p/(qB)$, so $r$ grows as $B$ shrinks: $2.8 \times 8.1 \div 4 = 5.7$ km.
4. Two tracks start at the same point and curve the opposite ways on circles of the same radius. What can you say about the two particles? — **Answer:** opposite charges, same size of momentum (for the same size of charge) — _Why:_ the bend direction gives the sign of $q$, and $r = p/(qB)$ gives $p$.
5. In the CMS detector ($B = 3.8$ T), what is the track radius of a 2 GeV electron? Use $p = E/c$. — **Answer:** about 1.75 m — _Why:_ $p = 2 \times 10^9 \times 1.6 \times 10^{-19} \div 3.00 \times 10^8 = 1.07 \times 10^{-18}$ kg m/s; $r = 1.07 \times 10^{-18} \div (1.6 \times 10^{-19} \times 3.8) = 1.75$ m.

## Visuals needed

- `ring`: the LHC from above, a `circle` with beam `arc`s (arrowheads) and detector `rect`s.
- `linac`: drift tubes as faint `rect`s in a row with gap labels; a proton `counter`.
- `speedBar` (new, for kit `physics-2d`): speed as a bar against a dashed light-speed line, with a log-spaced energy slider. Until it exists: a `rect` whose width is $600 \times v/c$.
- `magnetArc`: a stretch of the ring (`arc`) with short thick `arc`s for the bending magnets, velocity and force arrows (`segment`s).
- `collision`: two `counter`s meeting, with a burst of `segment` tracks.
- `detector` (new): tracker and calorimeter rings (`circle`s) with a curved track (open `polygon`, computed from $r = p/(qB)$) and a flash `counter`.
- `panel`: energy working, speeds, bending radius, collision energy, the chosen track, recap rules.

## Next up

`semiconductors`: the next module turns from the nucleus to the electrons in solids, and why some materials conduct, some don't, and some sit in between.
