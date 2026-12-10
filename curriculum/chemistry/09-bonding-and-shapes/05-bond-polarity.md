---
id: bond-polarity
module: 09-bonding-and-shapes
title: Polar bonds and polar molecules
summary: A charged balloon bends a stream of water but hardly touches a stream of hexane. Lopsided bonds and molecular shape explain why.
level: intermediate
minutes: 10
requires: [electronegativity, vsepr-shapes]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Polar bonds and polar molecules

## Why this matters

A balloon rubbed on your hair bends a thin stream of tap water, but a stream of hexane hardly moves. The difference comes from two ideas you already have: electronegativity (who pulls the shared pair harder) and molecular shape (VSEPR). Together they decide whether a molecule has a positive end and a negative end, which controls boiling points, what dissolves in what, and how molecules stick together in the next lessons.

## Goals

1. Use electronegativity difference to decide if a bond is non-polar, polar or ionic (ticks at step 2)
2. Mark a polar bond with δ+, δ− and a dipole arrow (ticks at step 3)
3. Add bond dipoles using the shape to decide if a molecule is polar (ticks at step 5)
4. Explain why water is polar but carbon dioxide and tetrachloromethane are not (ticks at step 6)

## Misconceptions this lesson fixes

- **A molecule with polar bonds must be polar** → CO₂'s two polar bonds cancel (step 4); so do BF₃'s and CCl₄'s (step 6).
- **Bonds are either covalent or ionic, nothing between** → the slider moves the shared pair gradually from H–H to Na–Cl (step 2).
- **A polar molecule is charged** → its partial charges add up to zero; it is lopsided, not charged (step 7).
- **Water would be polar whatever its shape** → at 180° the two O–H dipoles cancel; the bend makes it polar (step 5).

## Metrics (HUD)

| key | label                        | meaning                                 |
| --- | ---------------------------- | --------------------------------------- |
| dx  | Electronegativity difference | difference between the two bonded atoms |
| bt  | Bond                         | the bond and its kind                   |
| mol | Molecule                     | overall dipole, or polar / non-polar    |

Checks (python3): electronegativity on the Pauling scale, same values as the other chemistry lessons: H 2.1, B 2.0, C 2.5, N 3.0, O 3.5, F 4.0, Na 0.9, Cl 3.0. Differences: H–H 0.0, C–H 0.4, H–Cl 0.9, O–H 1.4, H–F 1.9, Na–Cl 2.1, C=O 1.0, B–F 2.0, C–Cl 0.5, N–H 0.9. Pointer on the scale at $120 + 400 \times \Delta / 2.4$ (0 → 120, 1 → 287, 2 → 453). Shielding picture: Cl $17 - 10 = +7$; H +1. Vector sum of two unit dipoles at angle θ: $2\cos(\theta/2)$: 90° 1.41, 104.5° 1.22, 120° 1.00, 150° 0.52, 180° 0.00. Practice: H–Br difference $2.8 - 2.1 = 0.7$ (Br 2.8 on the same scale); CH₂Cl₂ polar; SO₂ bent so polar; CS₂ (S 2.5, C 2.5) difference 0, non-polar.

## Storyboard

### Step 1 · A bending stream · problem

**Title:** Why does a balloon bend water but not hexane?

**Scene:** Left: a tap (`rect`, (175, 60), 50 × 30) with a stream of water (open `polygon`, tone `teal`) curving right towards a charged balloon (`circle`, (330, 270), r 42, filled blue, three "−"), labelled "water" and "charged balloon". Right: a second tap at (535, 60) with a stream of hexane (tone `accent`) falling almost straight past an identical balloon at (660, 270), labelled "hexane (lab only)".

**Body:**

Rub a balloon on dry hair and hold it near a thin stream of water from a tap. The stream <b>bends towards the balloon</b>.

In a lab, a thin stream of hexane, a liquid like petrol, bends <b>far less</b>. Both are liquids made of neutral molecules. What makes water different?

**Callout (tip):** The water half is safe to try at home. Hexane catches fire easily, so that half is only done in a lab, by a teacher, far from flames.

**Changes:** `+ a stream of water bending towards a balloon` · `+ a stream of hexane, nearly straight`

**Metrics:** dx = ? · bt = ? · mol = ?

### Step 2 · Who pulls harder · explore

**Title:** Unequal sharing: polar bonds

**Scene:** The streams go. Two atoms as big `counter`s (r 42, tone `teal`) at (220, 180) and (420, 180), the more electronegative one always on the right; between them the shared pair (two small blue `counter`s) slides towards the right atom by $55 \times \Delta / 2.1$ (for Na–Cl it moves into the Cl, the atoms become "Na⁺" and "Cl⁻"). "δ+" (tone `error`) and "δ−" (tone `blue`) above the atoms; "shared pair" under the pair. Below: an electronegativity-difference scale (`segment` 120–520 at y 320, ticks 0, 1, 2, words "non-polar", "polar", "ionic") with an `accent` pointer. Right: `panel` "Electronegativity" (x 570, y 110, w 205): e.g. "H: 2.1", "Cl: 3.0", "difference: 0.9", "polar covalent" (highlighted).

**Body:**

In a bond between two different atoms, the more <b>electronegative</b> atom pulls the shared pair closer to itself. That end gets a small negative charge, $\delta-$, and the other end a small positive charge, $\delta+$ (δ is the Greek letter delta, meaning “a little”).

Drag the slider through six bonds. The bigger the difference in electronegativity, the further the pair moves. When the difference gets very large, the pair moves over completely: ions.

**Callout (concept):** There is no sharp line: bonds slide from non-polar (equal sharing) through polar covalent to ionic as the difference grows.

**Changes:** `− the streams` · `+ two atoms and their shared pair` · `+ an electronegativity scale`

**Metrics:** dx = 0.9 · bt = H–Cl: polar covalent · mol = – (live: H–H 0.0 non-polar; C–H 0.4; O–H 1.4; H–F 1.9; Na–Cl 2.1 ionic)

**Interaction:** `slider` "Bond (H–H to Na–Cl)", 0 to 5, step 1 (start 2 = H–Cl): H–H, C–H, H–Cl, O–H, H–F, Na–Cl. The pair, labels, pointer, panel and metrics update.

### Step 3 · δ+ and δ− · derive

**Title:** Why chlorine wins, and how to mark it

**Scene:** The slider and scale go. Left: hydrogen chloride (`molecule` ball preset, spread 1.8) at (260, 200) with "δ+" over H and "δ−" over Cl. Under it a dipole arrow (`segment` with arrow head and a cross-bar at the H end) and "dipole: points to the δ− end". Right: `panel` "Hydrogen chloride" (x 470, y 110, w 305): "Cl: 17 protons − 10 inner = +7", "H: +1, nothing shielding", "H 2.1, Cl 3.0: difference 0.9", "H is δ+, Cl is δ−" (highlighted).

**Body:**

Chlorine’s nucleus has 17 protons; its outer electrons are shielded by 10 inner ones, so the shared pair feels a pull of about +7. Hydrogen’s single proton gives only +1. So the pair sits <b>nearer chlorine</b>: chlorine is $\delta-$, hydrogen $\delta+$.

A polar bond is a <b>dipole</b>: two equal and opposite charges a small distance apart. Chemists draw it as an arrow pointing to the negative end, with a cross-bar at the positive end.

**Callout (tip):** The bigger the electronegativity difference, the bigger the δ charges and the stronger the dipole.

**Changes:** `− the slider and scale` · `+ hydrogen chloride with δ+ and δ−` · `+ its dipole arrow`

**Metrics:** dx = 0.9 · bt = H–Cl: polar · mol = polar

### Step 4 · Carbon dioxide · predict

**Title:** Two polar bonds: is carbon dioxide polar?

**Scene:** HCl goes. Left: O=C=O (`molecule` letters, spread 1.4, at (260, 210)) with "δ+" above C and "δ−" beside each O; "carbon dioxide: linear, 180°" above. Under it two dipole arrows from C outwards to each O. Below: "overall: ?" (tone `unknown`). Right: `panel` "Carbon dioxide" (x 500, y 120, w 275): "C: 2.5, O: 3.5", "each C=O: difference 1.0", "polar bonds ✓", "polar molecule?" (highlighted). After the reveal: "the two pulls cancel: no overall dipole" (tone `result`) and "polar molecule ✗".

**Body:**

Each C=O bond in carbon dioxide is polar: oxygen (3.5) pulls harder than carbon (2.5), so each oxygen is $\delta-$ and carbon is $\delta+$. Carbon dioxide is linear.

Is the carbon dioxide molecule polar overall, with a positive end and a negative end?

After the reveal:

<b>No.</b> The two bond dipoles are equal and point in exactly opposite directions, so they cancel, like two equal teams in a tug of war. The molecule has no positive end and no negative end.

**Callout (warn):** Polar bonds do not always make a polar molecule. The shape decides: if the bond dipoles point evenly in opposite directions, they cancel.

**Changes:** `− hydrogen chloride` · `+ carbon dioxide with δ charges` · `+ two bond dipoles` · `~ (after you answer) the verdict`

**Metrics:** dx = 1.0 · bt = C=O: polar · mol = ? (after the answer: non-polar)

**Interaction:** `predict`: "The carbon dioxide molecule is…" Choices: (a) "very polar: it has two polar bonds" (b) "not polar: the two pulls cancel" ✔ (c) "polar, with the δ+ carbon as the positive end". Hint for (a): "Look at the arrows. They are equal and point in opposite directions. What happens when two equal pulls are opposite?" Hint for (c): "The carbon is in the middle, between two δ− oxygens. For a positive end, the positive charge would have to be at one end."

### Step 5 · Add the arrows · derive

**Title:** Adding bond dipoles like forces

**Scene:** CO₂ goes. Left: an O atom at (250, 250) ("δ−" below it) with two H atoms below it at the slider's angle (bonds 110 long, "δ+" on each H). From O, two `accent` arrows (90 long) point away from the H atoms (each bond dipole points from H to O); dashed lines complete the parallelogram; the `result` arrow, their sum, points straight up with length $90 \times 2\cos(\theta/2)$ (gone at 180°). Right: `panel` "Two equal polar bonds" (x 480, y 120, w 295): "angle: 104.5°", "each bond pull: 1 unit", "overall: $2\cos(52.25°) = 1.22$" (highlighted), "water’s angle: polar" (at 180°: "straight: cancels (like CO₂)"; at 150°: "small overall pull"; otherwise "polar").

**Body:**

Bond dipoles are <b>vectors</b>: they have a size and a direction, like forces. To find the molecule’s overall dipole, add them nose to tail.

Drag the slider to bend two equal polar bonds. At 180° they cancel. As the angle closes, the overall arrow grows: two pulls of 1 unit at angle $\theta$ add to $2\cos(\theta/2)$. At water’s 104.5°, that is 1.22 units.

**Callout (insight):** Water’s bent shape is what makes it polar. If water were straight, like carbon dioxide, its two O–H dipoles would cancel too.

**Changes:** `− carbon dioxide` · `+ two equal bond dipoles from one atom` · `+ their sum`

**Metrics:** dx = 1.4 · bt = O–H: polar · mol = 1.22 (live: 90° 1.41; 120° 1.00; 150° 0.52; 180° 0.00)

**Interaction:** `slider` "Angle between the bonds", 90 to 180, snaps 90, 104.5, 120, 150, 180 (start 104.5). The H atoms, arrows, sum, panel and metric update.

### Step 6 · Polar or not? · technique

**Title:** Shape decides: polar or non-polar?

**Scene:** Left: one molecule at a time (`molecule` letters at (240, 215)) with δ charges, its name and shape under it. BF₃: flat triangle. NH₃: pyramid drawn with N above three H and its lone pair. CCl₄ and CHCl₃: the flat cross (H at the top for CHCl₃). For the polar ones a `result` dipole arrow beside the molecule shows the overall dipole (up towards N for NH₃, down towards the Cl side for CHCl₃); for the non-polar ones it fades out. Right: `panel` "Does it add up?" (x 470, y 110, w 305), e.g. BF₃: "B–F bonds: polar (2.0)", "flat triangle, 120°", "three pulls cancel", "non-polar molecule" (highlighted); NH₃: "N–H bonds: polar (0.9)", "pyramid, 107°", "pulls add up: towards N", "polar molecule ✓"; CCl₄: "C–Cl bonds: polar (0.5)", "tetrahedral, all four the same", "four pulls cancel", "non-polar molecule"; CHCl₃: "one C–H instead of C–Cl", "tetrahedral, but lopsided", "pulls add up: towards the Cl side", "polar molecule ✓".

**Body:**

Switch between four molecules. Each has polar bonds. Look at the shape and ask: do the bond dipoles <b>cancel</b>, or add up to a positive end and a negative end?

In $\ce{BF3}$ and $\ce{CCl4}$ the same bonds point evenly all round, so they cancel. In $\ce{NH3}$ the lone pair makes a pyramid, and in $\ce{CHCl3}$ one bond is different, so the pulls add up.

**Callout (tip):** Quick test: if all the outer atoms are the same and the middle atom has no lone pairs, the molecule is non-polar.

**Changes:** `− the two arrows` · `+ one molecule at a time with δ charges` · `+ the overall dipole, if any`

**Metrics:** dx = – · bt = polar · mol = non-polar (live: NH₃ polar; CCl₄ non-polar; CHCl₃ polar)

**Interaction:** `toggle` Molecule: BF₃ (start) · NH₃ · CCl₄ · CHCl₃. Molecule, arrow, panel and metric change.

### Step 7 · The stream explained · insight

**Title:** Why the water stream bends

**Scene:** The two streams and balloons from step 1 return. Between the water stream and its balloon, one water molecule (letters) with its δ− oxygen towards the stream and its two H atoms facing the balloon. Above: "δ+ (H) ends turn towards the − balloon" (tone `blue`).

**Body:**

Each water molecule has a $\delta-$ oxygen end and a $\delta+$ hydrogen end. Near the charged balloon, the molecules turn their opposite-charged end towards it and get <b>pulled in</b>. That is a big part of why the stream bends.

Hexane is made of carbon and hydrogen only. C–H bonds are almost non-polar (difference 0.4) and point evenly round each carbon, so hexane molecules have almost no dipole to grab.

**Callout (concept):** A polar molecule is still neutral overall: its charges are only partial, and they add up to zero. It is lopsided, not charged.

**Changes:** `− the four molecules` · `+ the two streams again` · `+ water molecules turned towards the balloon`

**Metrics:** dx = 1.4 · bt = O–H: polar · mol = water: polar

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the water picture from step 5 at 104.5° (two bond dipoles and their sum). Right: `panel` "Rules" (x 480, y 90, w 295): "polar bond: unequal sharing", "dipole arrow → δ− end", "add bond dipoles as vectors", "cancel: non-polar", "add up: polar".

**Body:**

<ul class="takeaways"><li>In a bond between different atoms, the more electronegative atom pulls the shared pair closer: it is $\delta-$, the other $\delta+$. That is a <b>polar bond</b>.</li><li>The bigger the electronegativity difference, the more polar the bond; very large differences give ions.</li><li>A dipole arrow points to the $\delta-$ end.</li><li>Bond dipoles add like vectors. If the shape makes them cancel ($\ce{CO2}$, $\ce{BF3}$, $\ce{CCl4}$), the molecule is <b>non-polar</b>.</li><li>Bent or lopsided molecules ($\ce{H2O}$, $\ce{NH3}$, $\ce{CHCl3}$) are <b>polar</b>: that is why a charged balloon bends water.</li></ul>

**Callout (next):** Next: polar molecules attract each other too. Forces between molecules decide boiling points.

**Changes:** `− the streams` · `+ water with its overall dipole` · `+ recap card`

**Metrics:** dx = 1.4 · bt = O–H: polar · mol = water: polar

## Recap

- More electronegative atom pulls the shared pair: δ− there, δ+ on the other atom.
- Bigger electronegativity difference, more polar bond; very large gives ions.
- Dipole arrow points to the δ− end.
- Bond dipoles add like vectors; if the shape cancels them, the molecule is non-polar.
- Bent or lopsided molecules are polar.

## Practice

1. Which bond is more polar, C–H or O–H? — **Answer:** O–H — _Why:_ differences: C–H $2.5 - 2.1 = 0.4$, O–H $3.5 - 2.1 = 1.4$.
2. In H–F, which atom is δ−, and which way does the dipole arrow point? — **Answer:** F is δ−; the arrow points from H to F — _Why:_ F (4.0) pulls the pair harder than H (2.1).
3. Tetrachloromethane, $\ce{CCl4}$, has four polar C–Cl bonds. Why is it non-polar? — **Answer:** the four dipoles cancel — _Why:_ they point to the corners of a regular tetrahedron, evenly all round.
4. Sulfur dioxide, $\ce{SO2}$, is bent (one lone pair on S). Carbon dioxide is linear. Which is polar? — **Answer:** $\ce{SO2}$ — _Why:_ its two S–O dipoles are at an angle, so they add up; CO₂'s point in opposite directions and cancel.
5. Two equal bond dipoles of 1 unit meet at 120°. What is the overall dipole, and what if the angle were 180°? — **Answer:** 1.00 unit; 0 at 180° — _Why:_ $2\cos(60°) = 2 \times 0.5 = 1.00$; $2\cos(90°) = 0$.

## Visuals needed

- `stream` (new; built here as an open `polygon`): a falling stream that bends by a set amount. Balloon: filled `circle` with "−" texts. Tap: `rect`.
- `sharedPair` (built here): two small `counter`s that slide between two atom `counter`s.
- `dipoleArrow` (new; built here): `segment` with an arrow head plus a short cross-bar `segment` at the positive end.
- `molecule` (ball and letters) with `charges` and `chargeAngles` for δ+/δ−.
- `segment`s for vector addition (bond dipoles, dashed parallelogram, sum). `panel`: values and rules.

## Next up

`intermolecular-forces`: polar molecules attract each other end to end, and even non-polar ones attract a little; these forces decide boiling points.
