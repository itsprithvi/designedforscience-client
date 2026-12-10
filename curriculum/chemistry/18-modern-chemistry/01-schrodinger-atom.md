---
id: schrodinger-atom
module: 18-modern-chemistry
title: The Schrödinger atom: orbitals as waves
summary: Bohr drew the electron on a neat circle, but it turns up as a fuzzy cloud. Treat it as a trapped wave and the cloud, its shape and its nodes all follow.
level: advanced
minutes: 9
requires: [orbitals, quantum-numbers]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# The Schrödinger atom: orbitals as waves

## Why this matters

You have met s, p and d orbitals as shapes to learn. This lesson shows where those shapes come from: the electron behaves as a wave held in by the nucleus, and only certain wave patterns fit. The same idea explains why orbitals have nodes, why the 1s cloud has no edge, and why bigger orbitals have more energy.

## Goals

1. Explain why a trapped wave can only take certain patterns, with whole numbers of humps (ticks at step 2)
2. Say what $\psi$ and $\psi^2$ mean, and why an orbital is a cloud of chance, not a path (ticks at step 4)
3. Use "density × room" to find the most likely distance of hydrogen's 1s electron, 0.053 nm (ticks at step 5)
4. Count the nodes of any orbital: $n - 1$ in all, $l$ angular and $n - l - 1$ radial (ticks at step 7)

## Misconceptions this lesson fixes

- **The electron moves along the orbital, like a car on a track** → an orbital is a map of where the electron is likely to be found; each snapshot finds it somewhere different (steps 1 and 4).
- **The electron is most often found right at the nucleus, where the cloud is thickest** → a thin shell near the nucleus has almost no room; the most likely distance is 0.053 nm (steps 4 and 5).
- **The electron is always exactly 0.053 nm away, on Bohr's circle** → 0.053 nm is only the most likely distance; it is found nearer and further too (step 4).
- **The orbital has an edge** → the cloud fades out for ever; drawings show the surface holding 90% of the chance (step 5).

## Metrics (HUD)

| key   | label         | meaning                                                       |
| ----- | ------------- | ------------------------------------------------------------- |
| orb   | Orbital       | which orbital the step is about                               |
| r     | Distance      | the distance from the nucleus being looked at, nm             |
| P     | Chance inside | chance of finding the electron closer than that distance      |
| nodes | Nodes         | the orbital's nodes (places where $\psi = 0$), and their kind |

Checks (python3), with $a_0 = 0.053$ nm (Bohr's radius, as in the physics lesson `bohr-model`). Hydrogen 1s: $\psi \propto e^{-r/a_0}$, density $\psi^2 \propto e^{-2r/a_0}$, chance per shell $P(r) \propto r^2 e^{-2r/a_0}$; $dP/dr = 0$ at $r = a_0$, so the peak is at 0.053 nm exactly. Chance inside radius $R$ (with $x = R/a_0$): $1 - e^{-2x}(1 + 2x + 2x^2)$: $x = 0.5$ → 8%; $x = 1$ → 32.3%; $x = 2$ → 76.2%; $x = 3$ → 93.8%; 90% at $x = 2.66$, $R = 0.141$ nm. Density relative to the centre: $e^{-2x}$: at $x = 1$ 0.135 (14%), at $x = 2$ 0.018. Room relative to the shell at $a_0$: $x^2$. Chance relative to the peak $x^2e^{-2x}/e^{-2}$: $x = 0.5$ 0.68, $x = 2$ 0.54, $x = 3$ 0.16. $P(a_0)/P(2a_0) = e^2/4 = 1.85$; density ratio $e^2 = 7.39$. 2s: $P \propto r^2(2 - r/a_0)^2 e^{-r/a_0}$: node at $2a_0 = 0.106$ nm, peaks at $0.76a_0$ and $5.24a_0 = 0.277$ nm (main). 2p: $P \propto r^4 e^{-r/a_0}$, peak at $4a_0 = 0.212$ nm. 3s: nodes at $1.90a_0 = 0.101$ nm and $7.10a_0 = 0.376$ nm, main peak at $13.07a_0 = 0.693$ nm. Nodes: 4p: $n - l - 1 = 2$ radial, $l = 1$ angular, total 3; 3p: 1 + 1; 5d: 2 radial + 2 angular.

## Storyboard

### Step 1 · Where is it? · problem

**Title:** Where exactly is hydrogen's electron?

**Scene:** Left: Bohr's picture: a small nucleus (`counter`, tone `error`) at (190, 200) on a dashed blue `circle` of radius 40 (0.053 nm at 40 scene units per 0.053 nm), with the electron (`counter`, blue) on the circle; "Bohr's picture" and "a circle of radius 0.053 nm" under it. Right: a cloud of 400 dots (`plot` of tiny dashes, blue) centred at (560, 200), thick in the middle and fading out, drawn at the same scale; "400 snapshots, overlaid" under it and "Why a cloud?" (tone `unknown`).

**Body:**

Bohr drew hydrogen's electron on a neat circle 0.053 nm from the nucleus (1 nm is a millionth of a millimetre). Now imagine you could snap the electron's position 400 times and lay all the snaps on top of each other.

You would not see a circle. You would see a <b>fuzzy cloud</b>, thickest in the middle and fading out with no edge. Why a cloud, and why this shape?

**Callout (concept):** Each dot is one imagined snapshot. A measurement really does find the electron at one spot, but a different spot each time.

**Changes:** `+ Bohr's circle` · `+ cloud of 400 snapshots`

**Metrics:** orb = ? · r = ? · P = ? · nodes = ?

### Step 2 · Waves that fit · explore

**Title:** A trapped wave can only make certain patterns

**Scene:** The atom pictures go. A string tied between two posts (`rect`s at x 100 and 500, y 160–240), vibrating: a standing wave (`plot`, tone `blue`, amplitude 60) and its mirror image half a vibration later (dashed, faint). Nodes are small red `counter`s on the rest line. Right: "3 humps", "2 nodes" and "it fits: allowed" (tone `result`). A slider sets the number of humps from 1 to 4 in halves. When it is not whole, the wave's far end is off the post (a red mark), and the verdict reads "the end can't move: not allowed" (tone `error`).

**Body:**

Pluck a veena or guitar string. Both ends are tied down, so it can only vibrate in patterns that fit: 1 hump, 2 humps, 3 humps… never 2½.

Points on the string that never move are called <b>nodes</b>. More humps means more nodes, and more energy in the vibration. Drag the slider.

**Callout (concept):** A wave that is trapped can only take certain shapes. That is where "only certain energies" comes from.

**Changes:** `− Bohr's circle and cloud` · `+ string with a standing wave` · `+ slider: humps`

**Metrics:** orb = ? · r = ? · P = ? · nodes = 0 (live: 1 hump → 0, 2 → 1, 3 → 2, 4 → 3; halves → "not allowed")

**Interaction:** `slider`: humps, 1 to 4, step 0.5, starts at 1. The wave, the node dots, the verdict and the nodes metric update.

### Step 3 · The electron wave · insight

**Title:** Schrödinger: the electron is a wave trapped by the nucleus

**Scene:** The string goes. Left: `axes` (x 70–390, y 80–340), distance from the nucleus 0–0.2 nm across, "height" up. Two curves: $\psi$ (blue, $e^{-r/a_0}$) and $\psi^2$ (dashed, tone `accent`, $e^{-2r/a_0}$), labelled "$\psi$" and "$\psi^2$". Right: the 1s cloud again at (600, 200), with "$\psi^2$ big → thick cloud" under it.

**Body:**

In 1926 Erwin Schrödinger treated the electron as a wave held in by the pull of the nucleus, like the string held at its ends. His equation gives the wave patterns that fit, and the energy of each. Each pattern is an <b>orbital</b>.

The height of the wave is written $\psi$ (psi). Max Born found what it means: $\psi^2$ at a point tells you how likely the electron is to be found there. Where $\psi^2$ is big, the cloud is thick.

**Callout (insight):** For hydrogen, Schrödinger's energies come out the same as Bohr's: $-13.6\ \text{eV}/n^2$. What is new is the shape of each level.

**Changes:** `− string and slider` · `+ graph of ψ and ψ² for 1s` · `+ the 1s cloud`

**Metrics:** orb = 1s · r = ? · P = ? · nodes = 0

### Step 4 · Most likely place · predict

**Title:** At what distance is the electron found most often?

**Scene:** As step 3, with "?" at the top of the graph (tone `unknown`). After the answer: a third curve, "chance at distance $r$" (tone `result`), rises from zero to a peak at 0.053 nm and falls; a dashed line marks 0.053 nm with "most likely: 0.053 nm".

**Body:**

The cloud is thickest right at the nucleus: $\psi^2$ is biggest at $r = 0$. So at what distance from the nucleus will your snapshots find the electron most often?

After the reveal:

The answer is <b>about 0.053 nm</b>, Bohr's radius. Snapshots very close to the nucleus are rare, even though the cloud is thickest there.

But the electron is not stuck at 0.053 nm. It turns up nearer and further too; 0.053 nm is only the single most likely distance. The next step shows why.

**Callout (warn):** An orbital is not a path that the electron travels along. It is a map of where the electron is likely to be found.

**Changes:** `+ "?" over the graph` · `~ (after you answer) the chance-at-distance curve and its peak`

**Metrics:** orb = 1s · r = ? (after the answer: 0.053 nm) · P = ? · nodes = 0

**Interaction:** `predict`: "The electron is found most often…" Choices: (a) "exactly 0.053 nm away every time, on Bohr's circle" (b) "right at the nucleus, where the cloud is thickest" (c) "around 0.053 nm, but also nearer and further" ✔ (d) "at every distance equally often". Hint for (a): "Each snapshot finds it somewhere different: nearer, further, in any direction. There is no circle." Hint for (b): "The cloud is densest there, but there is very little room close to the nucleus. Count snapshots at each distance, not per bit of space." Hint for (d): "Look at the cloud: the dots thin out far away."

### Step 5 · Density × room · derive

**Title:** Why the most likely distance isn't zero

**Scene:** The graph and big cloud go. Left: the 1s cloud at (200, 225) with a thin shell (`circle`, tone `result`, width 2) at the chosen distance. Right top: `axes` (x 430–760, y 50–200), distance 0 to 3 × 0.053 nm, with the curve of "chance at distance $r$" (tone `result`) and a dot riding it. Right bottom: `panel` (x 420–780) "One thin shell": "density $\psi^2$: 14% of the centre", "room in the shell: 1 × (at 0.053 nm)", "chance $\propto 4\pi r^2 \psi^2$: the most", with the last line highlighted. A slider moves the shell from 0.25 to 3 times 0.053 nm.

**Body:**

Picture the cloud as thin shells, like the layers of an onion. The chance of finding the electron in one shell is (how dense the cloud is there) × (how much room the shell has).

Near the nucleus the cloud is dense but a shell is tiny. Far out a shell is huge but the cloud is thin. The product, $P(r) \propto 4\pi r^2 \psi^2$, peaks in between: at <b>exactly 0.053 nm</b> for hydrogen's 1s. Slide the shell out and watch.

**Callout (tip):** Add up all the shells out to 0.141 nm and you have 90% of the chance. Textbook orbital drawings show this 90% surface; the cloud itself has no edge.

**Changes:** `− graph of ψ and ψ²` · `+ a thin shell in the cloud` · `+ graph of chance at each distance` · `+ working: density × room` · `+ slider: shell distance`

**Metrics:** orb = 1s · r = 0.053 nm · P = 32% · nodes = 0 (live: 0.25 × → 0.013 nm, 1%; 0.5 × → 0.027 nm, 8%; 2 × → 0.106 nm, 76%; 3 × → 0.159 nm, 94%)

**Interaction:** `slider`: shell distance, 0.25 to 3 (× 0.053 nm), step 0.25, starts at 1. The shell, the dot on the curve, the panel numbers and the metrics update.

### Step 6 · Nodes appear · explore

**Title:** Bigger orbitals: more wiggles, more nodes

**Scene:** Left: the cloud of the chosen orbital at (210, 225), each scaled to fit (caption "2s (scaled to fit)"); the graph shows the true distances. Its nodes are drawn on it: ball-shaped (radial) nodes as dashed red `circle`s, a flat (angular) node as a dashed red line through the nucleus. Right: `axes` (x 440–750, y 60–280), distance 0–1.2 nm, with the chosen orbital's chance-at-distance curve (tone `result`) and red dots where it touches zero. Under it: "1 ball-shaped node at 0.106 nm" and "most likely: 0.277 nm". A toggle picks 1s, 2s, 2p or 3s.

**Body:**

Like the string, the electron wave can wiggle more. Each extra wiggle adds a <b>node</b>: a place where $\psi = 0$, so the electron is never found there. A 2s orbital has a node shaped like a ball; a 2p has a flat one through the nucleus.

The rule: an orbital with principal quantum number $n$ has $n - 1$ nodes. $l$ of them are flat or cone-shaped (angular nodes); the other $n - l - 1$ are balls (radial nodes). Pick an orbital.

**Callout (insight):** More nodes means more wiggles and more energy, the same way more humps on a string do. Bigger $n$ also means a bigger cloud: compare the graphs for 1s and 3s.

**Changes:** `− shell, panel and slider` · `+ cloud of the chosen orbital, with its nodes` · `+ its chance-at-distance graph` · `+ toggle: 1s, 2s, 2p, 3s`

**Metrics:** orb = 2s · r = 0.277 nm · P = — · nodes = 1 radial (live: 1s 0.053 nm, 0; 2p 0.212 nm, 1 angular; 3s 0.693 nm, 2 radial)

**Interaction:** `toggle`: 1s / 2s / 2p / 3s, starts at 2s. The cloud, its nodes, the graph, the captions and the metrics update.

### Step 7 · Count the nodes · technique

**Title:** How many ball-shaped nodes does a 4p orbital have?

**Scene:** Left: `panel` (x 30–400) "Counting nodes": "all nodes $= n - 1$", "angular (flat) $= l$: s 0, p 1, d 2", "radial (ball) $= n - l - 1$", "3s: 2 radial, 0 angular", "3d: 0 radial, 2 angular". Right: a 2p orbital (`orbital` pz, at (510, 190)) labelled "2p: 1 flat node", and a 3d orbital (`orbital` dxy, at (690, 190)) labelled "3d: 2 flat nodes". Under them: "4p: radial nodes = ?" (tone `unknown`). After the answer: "4p: $4 - 1 - 1 = 2$ radial", "+ 1 angular = 3 nodes" (tone `result`).

**Body:**

Use the rule. A 4p orbital has $n = 4$, and every p orbital has $l = 1$. How many radial (ball-shaped) nodes does it have?

After the reveal:

Radial nodes $= n - l - 1 = 4 - 1 - 1 = 2$. Add the one flat node ($l = 1$) and the total is 3, which is $n - 1$, as it must be.

**Callout (concept):** Chemists care about nodes because they decide how orbitals overlap when atoms bond. That is the next lesson.

**Changes:** `− cloud, graph and toggle` · `+ node-counting rules` · `+ 2p and 3d shapes` · `~ (after you answer) the 4p count`

**Metrics:** orb = 4p · r = — · P = — · nodes = ? (after the answer: 2 radial + 1 angular)

**Interaction:** `input`: "A 4p orbital has … radial nodes." Answer 2, tolerance 0. Hint for 3: "3 is the total, $n - 1$. One of those is the flat (angular) node; take it away." Hint for 4: "The total number of nodes is one less than $n$: a 1s has none." Hint for 1: "That is the number of flat (angular) nodes, $l = 1$. Count the ball-shaped ones: $n - l - 1$." Any other answer: "Radial nodes $= n - l - 1$, with $n = 4$ and $l = 1$ for a p orbital."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The 1s cloud on the left at (190, 225); a `panel` of rules on the right (x 370–780).

**Body:**

- An electron in an atom is a <b>wave trapped by the nucleus</b>. Only certain patterns fit: these are the orbitals, each with its own energy.
- $\psi^2$ tells you how likely the electron is to be found at a point. An orbital is a cloud of chance, not a path.
- The chance at distance $r$ is $\propto 4\pi r^2\psi^2$. For hydrogen's 1s it peaks at 0.053 nm, and 90% of it lies within 0.141 nm.
- An orbital has $n - 1$ nodes: $l$ angular (flat) and $n - l - 1$ radial (ball-shaped).
- More nodes means more energy and a bigger cloud.

**Callout (next):** Next: when two atoms meet, their electron waves add up or cancel. That builds molecular orbitals, and it explains why oxygen is magnetic.

**Changes:** `− rules, shapes and input` · `+ 1s cloud` · `+ rules`

**Metrics:** orb = 1s · r = 0.053 nm · P = 90% within 0.141 nm · nodes = $n - 1$

## Recap

- The electron is a wave trapped by the nucleus; the patterns that fit are orbitals.
- $\psi^2$ = how likely the electron is to be found at a point.
- Chance at distance $r \propto 4\pi r^2\psi^2$; 1s peaks at 0.053 nm.
- Nodes: $n - 1$ in all, $l$ angular, $n - l - 1$ radial.

## Practice

1. How many nodes does a 3p orbital have, and of which kinds? — **Answer:** 2: one radial and one angular — _Why:_ total $n - 1 = 2$; angular $= l = 1$; radial $= 3 - 1 - 1 = 1$.
2. At point A, $\psi^2$ is twice as big as at point B (same-sized boxes). Where is the electron more likely to be found? — **Answer:** in the box at A, twice as likely — _Why:_ $\psi^2$ measures the chance per bit of space.
3. For hydrogen's 1s, the cloud is 7.4 times as dense at 0.053 nm as at 0.106 nm, but a thin shell at 0.106 nm has 4 times as much room. Which distance is more likely, and by how much? — **Answer:** 0.053 nm, about 1.85 times as likely — _Why:_ chance = density × room, so the ratio is $7.39 \div 4 = 1.85$.
4. Which has a flat node through the nucleus, a 2s or a 2p orbital? — **Answer:** 2p — _Why:_ a 2p has $l = 1$ angular node (a plane); a 2s has $l = 0$ and its one node is a ball.
5. A 5d orbital: how many radial and how many angular nodes? — **Answer:** 2 radial and 2 angular — _Why:_ total $5 - 1 = 4$; angular $= l = 2$; radial $= 5 - 2 - 1 = 2$.

## Visuals needed

- `cloud` (built from math-2d `plot`): hundreds of tiny dashes sampled from an orbital's chance-at-distance (and, for 2p, a $\cos^2\theta$ direction rule), drawn to scale. Seeded so it is the same every time.
- `plot` on `axes` for $\psi$, $\psi^2$ and the chance-at-distance curves; `point`-like dot on the curve.
- Standing wave on a string: `plot` with `rect` posts and `counter` nodes.
- `orbital` (chem-2d) for 2p and 3d; `panel` for the working and rules.

## Next up

`molecular-orbitals`: two atoms' orbital waves add (bonding) or cancel (antibonding), and filling those molecular orbitals explains why liquid oxygen sticks to a magnet.
