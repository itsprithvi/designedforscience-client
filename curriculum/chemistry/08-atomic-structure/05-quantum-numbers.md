---
id: quantum-numbers
module: 08-atomic-structure
title: "Quantum numbers: an electron's address"
summary: Every student in a hostel has a floor, a wing, a room and a bed. Every electron in an atom has an address of four quantum numbers, and no two electrons share one.
level: intermediate
minutes: 9
requires: [orbitals]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Quantum numbers: an electron's address

## Why this matters

Neon has 10 electrons in five orbitals. To tell them apart, chemists give each electron an address of four numbers, like a hostel address: floor, wing, room and bed. The rules for these quantum numbers explain why there are three p orbitals and five d orbitals, why each orbital holds just two electrons, and, in the next lesson, how electrons fill up the atoms of the periodic table.

## Goals

1. Use the principal quantum number $n$ for the shell (ticks at step 2)
2. Use $l$ (from 0 to $n - 1$) for the subshell's shape and $m_l$ (from $-l$ to $+l$) for the orbital (ticks at step 3)
3. Decide whether a set of quantum numbers is allowed (ticks at step 4)
4. Use the spin quantum number $m_s = \pm\tfrac{1}{2}$ and the Pauli exclusion principle (ticks at step 5)
5. Count how many electrons can share some of the quantum numbers (ticks at step 7)

## Misconceptions this lesson fixes

- **$l$ can be as big as $n$** → $l$ goes from 0 to $n - 1$, so shell 2 has no d subshell: $n = 2$, $l = 2$ is not allowed (step 4).
- **Quantum numbers can't be zero or negative** → $l = 0$ is an s orbital, and $m_l$ runs from $-l$ to $+l$ (steps 3 and 4).
- **Two electrons can share an orbital any way they like** → they must have opposite spins; with the same spin they would share all four numbers, which Pauli forbids (step 5).
- **Spin means the electron is a tiny ball spinning round** → spin is a property, like charge, that makes the electron act like a tiny magnet pointing up or down (step 5).

## Metrics (HUD)

| key | label | meaning                                              |
| --- | ----- | ---------------------------------------------------- |
| n   | n     | principal quantum number: the shell                  |
| l   | l     | subshell (shape): 0 s, 1 p, 2 d, 3 f                 |
| ml  | mₗ    | which orbital in the subshell (its direction)        |
| ms  | mₛ    | spin: $+\tfrac{1}{2}$ (up) or $-\tfrac{1}{2}$ (down) |

Checked: subshells in shell $n$: $l = 0$ to $n - 1$ ($n$ subshells). Orbitals in a subshell: $2l + 1$ = 1, 3, 5, 7. Orbitals in a shell: $n^2$ = 1, 4, 9, 16; electrons $2n^2$ = 2, 8, 18, 32. $n = 3$, $l = 1$: 3 orbitals, 6 electrons. $n = 4$, $l = 3$: 4f, 7 orbitals, 14 electrons. Neon $1s^2\,2s^2\,2p^6$: 10 electrons, 10 different sets of four numbers. Sodium (2, 8, 1): outer electron 3s, $n = 3$, $l = 0$, $m_l = 0$, $m_s = +\tfrac{1}{2}$ (or $-\tfrac{1}{2}$). Orbital boxes for $n = 4$: 16 boxes of 30 units + 3 gaps of 22 = 546 units.

## Storyboard

### Step 1 · An address · problem

**Title:** How do you tell neon's 10 electrons apart?

**Scene:** Top: "neon: 10 electrons in 5 orbitals" (y 70), and neon's orbital boxes (`orbitalBoxes`, size 44, 1s 2s 2p with 2, 2, 6 electrons, x 268–532, y 150). Below: a `table` (x 120–680, y 250): "hostel" · "floor" · "wing" · "room" · "bed"; "electron" · "?" · "?" · "?" · "?". Bottom: "Each orbital holds 2. How do we name each electron?" (y 395, tone `unknown`).

**Body:**

In "Orbitals" you saw that each orbital holds up to 2 electrons. Neon has 10 electrons in five orbitals: 1s, 2s and three 2p. How can you name each one, so that no two get mixed up?

Think of a student in a hostel. Their address is a floor, a wing, a room, and a bed in that room, and each room has two beds. <b>Electrons get a four-part address too.</b>

**Callout (concept):** The four numbers in an electron's address are its <b>quantum numbers</b>.

**Changes:** `+ neon's orbital boxes` · `+ a hostel address, and an electron's unknown one`

**Metrics:** n = ? · l = ? · ml = ? · ms = ?

### Step 2 · Shell: n · explore

**Title:** The first number, $n$: the shell

**Scene:** The table goes. Top: "$n = 2$" (y 70, size 26) and "subshells: 2s, 2p" (y 120). Middle: the empty boxes of shell $n$ (`orbitalBoxes`, size 30, centred on x 400, y 200): 2s (1 box) and 2p (3 boxes); for $n = 4$: 4s, 4p, 4d, 4f (1, 3, 5, 7 boxes). Bottom: "orbitals: 4 = $2^2$" (y 300), "electrons: up to 8" (y 340). A slider picks $n$.

**Body:**

The first quantum number is the one Bohr used: the <b>principal quantum number</b> $n = 1, 2, 3, \ldots$ It names the shell. A bigger $n$ means a bigger orbital, further from the nucleus, with more energy. Drag the slider.

Shell $n$ has $n$ subshells: shell 1 has only s, shell 2 has s and p, shell 3 adds d, shell 4 adds f. That is $n^2$ orbitals in all.

**Callout (tip):** The floor of the hostel is $n$: higher floors are further from the ground and take more energy to reach.

**Changes:** `− neon and the hostel table` · `+ the boxes of one shell` · `+ slider: n`

**Metrics:** n = 2 · l = 0, 1 · ml = ? · ms = ? (live: n = 1 → l = 0; 3 → 0, 1, 2; 4 → 0, 1, 2, 3)

**Interaction:** `slider`: $n$, 1 to 4, step 1, starts at 2. The heading, the boxes, the subshell list, the orbital and electron counts and the metrics update.

### Step 3 · Shape and orbital · derive

**Title:** $l$ for the shape, $m_l$ for the orbital

**Scene:** The boxes go. Top: a `table` (x 155–645, y 40, rows 40 high): "$l$" · "name" · "$m_l$ can be" · "orbitals"; "0" · "s" · "0" · "1"; "1" · "p" · "−1, 0, +1" · "3"; "2" · "d" · "−2, −1, 0, +1, +2" · "5"; "3" · "f" · "−3 to +3" · "7". Below: a `panel` (x 120–680, y 265) "The rules": "$n = 1, 2, 3, \ldots$ shell: size and energy", "$l = 0$ to $n - 1$ subshell: shape", "$m_l = -l$ to $+l$ orbital: direction".

**Body:**

The second number, $l$, names the <b>shape</b>: $l = 0$ is s, 1 is p, 2 is d, 3 is f. It runs from 0 up to $n - 1$, which is why shell 2 has s and p only.

The third number, $m_l$, picks <b>one orbital</b> in that subshell, by its direction. It runs from $-l$ to $+l$ in whole steps. For p ($l = 1$) that gives $-1, 0, +1$: three p orbitals. For d ($l = 2$), five values: five d orbitals. A subshell always has $2l + 1$ orbitals.

**Callout (insight):** These rules come out of the mathematics of electron waves. They are the reason for 1 s, 3 p, 5 d and 7 f orbitals.

**Changes:** `− shell boxes and slider` · `+ table of l and mₗ` · `+ the three rules`

**Metrics:** n = 1, 2, 3, … · l = 0 to n − 1 · ml = −l to +l · ms = ?

### Step 4 · Which is wrong? · predict

**Title:** Which address can't exist?

**Scene:** The rules table goes; the panel stays, moved to the right (x 405–780, y 60). Left: a `table` (x 40–380, y 60): "" · "$n$" · "$l$" · "$m_l$"; "A" · "1" · "0" · "0"; "B" · "2" · "1" · "−1"; "C" · "2" · "2" · "0"; "D" · "3" · "2" · "−2". After the answer row C is highlighted and "C: for $n = 2$, $l$ can only be 0 or 1" (y 330, tone `error`) and "there is no 2d subshell" (y 365) appear under the table.

**Body:**

Here are four sets of the first three quantum numbers. Three of them are real orbitals. Use the rules on the right: which one can't exist?

After the reveal:

<b>C.</b> For $n = 2$, $l$ can only be 0 or 1, so $l = 2$ (a d orbital) is impossible: there is no 2d subshell. A is the 1s orbital, B one of the 2p orbitals and D one of the 3d orbitals.

**Callout (warn):** $l$ is always <b>less than</b> $n$, never equal to it. Zero is allowed for $l$ and $m_l$, and $m_l$ can be negative.

**Changes:** `− table of l and mₗ` · `~ rules move right` · `+ four addresses to check` · `~ (after you answer) the impossible one`

**Metrics:** n = ? · l = ? · ml = ? · ms = ? (after the answer: n = 2 · l = 2 ✗ · ml = 0 · ms = —)

**Interaction:** `predict`: "Which set can't exist?" Choices: (a) "A: $n = 1$, $l = 0$, $m_l = 0$" (b) "B: $n = 2$, $l = 1$, $m_l = -1$" (c) "C: $n = 2$, $l = 2$, $m_l = 0$" ✔ (d) "D: $n = 3$, $l = 2$, $m_l = -2$". Hint for (a): "Zeros are fine. $l = 0$ is an s orbital, and $m_l = 0$ is its only value: this is 1s." Hint for (b): "For $l = 1$, $m_l$ can be $-1$, 0 or $+1$. Negative values are fine: this is a 2p orbital." Hint for (d): "For $n = 3$, $l$ can be 0, 1 or 2, and for $l = 2$, $m_l$ runs from $-2$ to $+2$: this is a 3d orbital."

### Step 5 · Spin · explore

**Title:** The fourth number: spin, and Pauli's rule

**Scene:** The tables and panel go. Left: one orbital box (`rect`, x 100–260, y 120–280) labelled "1s orbital" (y 310), with electron 1 as an up arrow (`segment`, x 150, tone `blue`) and electron 2 as an up or down arrow (x 210). Right: "electron 1: $n = 1, l = 0, m_l = 0, m_s = +\tfrac{1}{2}$" (y 120), "electron 2: $n = 1, l = 0, m_l = 0, m_s = -\tfrac{1}{2}$" (y 165), the verdict "allowed: opposite spins" (y 240, tone `result`) or "not allowed: same four numbers" (tone `error`). Bottom: "Pauli: no two electrons in an atom have the same four quantum numbers" (y 390). A toggle sets electron 2's spin.

**Body:**

Each electron also behaves like a tiny magnet that points either up or down. This property is called <b>spin</b>, and the fourth quantum number, $m_s$, is $+\tfrac{1}{2}$ (up) or $-\tfrac{1}{2}$ (down). Switch electron 2's spin.

In 1925 Wolfgang Pauli found the rule: <b>no two electrons in an atom have all four quantum numbers the same</b>. Two electrons in one orbital already share $n$, $l$ and $m_l$, so they must have opposite spins. That is why an orbital holds <b>at most 2 electrons</b>.

**Callout (warn):** Spin is not the electron turning like a top. It is a built-in property, like charge, that makes it act like a magnet pointing up or down. The two beds in each hostel room are up and down.

**Changes:** `− tables and rules` · `+ one orbital with two electrons` · `+ toggle: electron 2's spin`

**Metrics:** n = 1 · l = 0 · ml = 0 · ms = +½ and −½ (live: same spin → +½ and +½, not allowed)

**Interaction:** `toggle`: "opposite spins", "same spin" (starts at opposite spins). Electron 2's arrow, its $m_s$, the verdict and the metrics update.

### Step 6 · Neon's addresses · derive

**Title:** Neon: ten electrons, ten addresses

**Scene:** The single box goes. Left: a `table` (x 40–390, y 40, rows 32 high, text 15): "orbital" · "$n$" · "$l$" · "$m_l$" · "$m_s$", then one row per electron: 1s ($1, 0, 0, +\tfrac{1}{2}$), 1s ($1, 0, 0, -\tfrac{1}{2}$), 2s ($2, 0, 0, \pm\tfrac{1}{2}$), 2p ($2, 1, -1$), 2p ($2, 1, 0$), 2p ($2, 1, +1$), each with $+\tfrac{1}{2}$ and $-\tfrac{1}{2}$ (10 rows). Right: neon's orbital boxes (`orbitalBoxes`, size 40, x 470–714, y 120), "10 electrons, 10 different addresses" (y 230), "at most 2 per orbital" (y 270), "so shell $n$ holds $2n^2$" (y 310).

**Body:**

Here is every electron in neon with its four quantum numbers. Look down the list: <b>no two rows are the same</b>. The two electrons in each orbital differ only in spin.

Pauli's rule gives the capacities you found in "Orbitals": 2 electrons per orbital, $2(2l + 1)$ per subshell (2 for s, 6 for p, 10 for d, 14 for f), and $2n^2$ per shell.

**Callout (concept):** Neon's 10 electrons fill shells 1 and 2 exactly: $2 + 8$. That full set makes neon a noble gas.

**Changes:** `− single orbital` · `+ table of neon's ten addresses` · `+ neon's orbital boxes`

**Metrics:** n = 1, 2 · l = 0, 1 · ml = −1, 0, +1 · ms = ±½

### Step 7 · Your turn · technique

**Title:** How many electrons share $n = 3$ and $l = 1$?

**Scene:** The table goes. Centre: shell 3's empty boxes (`orbitalBoxes`, size 40, 3s 3p 3d, x 198–602, y 180) with 3p highlighted. Top: "$n = 3$, $l = 1$: how many electrons?" (y 70). Bottom: "rules: $l$ → $2l + 1$ orbitals, 2 electrons in each" (y 330, tone `muted`). After the answer, 3p fills with 6 arrows and the bottom line reads "3 orbitals × 2 = 6 electrons" (tone `result`).

**Body:**

In an atom, how many electrons can have $n = 3$ and $l = 1$? Use the rules: which subshell is it, how many orbitals does it have, and how many electrons fit in each?

After the reveal:

$n = 3$, $l = 1$ is the <b>3p</b> subshell. $m_l$ can be $-1$, 0 or $+1$: three orbitals, each with two electrons of opposite spin. So <b>6 electrons</b>.

**Callout (tip):** Count the free numbers: $m_l$ has $2l + 1$ choices, $m_s$ has 2. Multiply them.

**Changes:** `− neon's table` · `+ shell 3's boxes with 3p highlighted` · `~ (after you answer) 3p fills with 6 electrons`

**Metrics:** n = 3 · l = 1 · ml = ? · ms = ? (after the answer: ml = −1, 0, +1 · ms = ±½)

**Interaction:** `input`: "Electrons with n = 3 and l = 1: …" Answer 6, tolerance 0. Hint for 3: "That is the number of orbitals. Each one holds two electrons, one of each spin." Hint for 2: "That is one orbital. With $l = 1$, $m_l$ can be −1, 0 or +1." Hint for 18: "That is the whole of shell 3. Count only the $l = 1$ (p) electrons." Hint for 9: "That is the number of orbitals in shell 3. Count only the p orbitals, then double." Any other answer: "$l = 1$ is a p subshell: $m_l = -1, 0, +1$, and each orbital holds 2 electrons."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Top: the hostel `table` from step 1, now filled (x 70–730, y 50): "electron" · "$n$" · "$l$" · "$m_l$" · "$m_s$"; "meaning" · "shell" · "shape" · "orbital" · "spin"; "values" · "1, 2, 3, …" · "0 to $n - 1$" · "$-l$ to $+l$" · "$\pm\tfrac{1}{2}$". Below: a `panel` "Pauli" (x 120–680, y 240): "No two electrons share all four numbers", "→ at most 2 electrons per orbital", "→ $2n^2$ electrons per shell".

**Body:**

- $n$ (1, 2, 3, …) gives the <b>shell</b>: size and energy.
- $l$ (0 to $n - 1$) gives the <b>shape</b>: 0 s, 1 p, 2 d, 3 f.
- $m_l$ ($-l$ to $+l$) picks the <b>orbital</b>: $2l + 1$ of them in a subshell.
- $m_s$ ($+\tfrac{1}{2}$ or $-\tfrac{1}{2}$) is the <b>spin</b>: up or down.
- <b>Pauli exclusion principle:</b> no two electrons in an atom share all four, so each orbital holds at most 2.

**Callout (next):** Next: electrons fill the orbitals from the lowest energy upwards, giving every element its configuration, like $1s^2\,2s^2\,2p^6$ for neon.

**Changes:** `− shell 3's boxes` · `+ the full address table` · `+ Pauli's rule`

**Metrics:** n = shell · l = shape · ml = orbital · ms = spin

## Recap

- $n = 1, 2, 3, \ldots$ (shell); $l = 0$ to $n - 1$ (shape); $m_l = -l$ to $+l$ (orbital); $m_s = \pm\tfrac{1}{2}$ (spin).
- A subshell has $2l + 1$ orbitals; a shell has $n^2$.
- Pauli: no two electrons in an atom share all four quantum numbers.
- So: 2 electrons per orbital, $2(2l + 1)$ per subshell, $2n^2$ per shell.

## Practice

1. Which values can $l$ take when $n = 3$, and which subshells are they? — **Answer:** 0, 1, 2: 3s, 3p, 3d — _Why:_ $l$ runs from 0 to $n - 1 = 2$.
2. List the values of $m_l$ for $l = 2$. How many orbitals is that? — **Answer:** −2, −1, 0, +1, +2; 5 orbitals — _Why:_ $m_l$ runs from $-l$ to $+l$; $2l + 1 = 5$.
3. Which subshell has $n = 4$ and $l = 3$, and how many electrons can it hold? — **Answer:** 4f, 14 electrons — _Why:_ $l = 3$ is f; $2l + 1 = 7$ orbitals × 2 = 14.
4. Is $n = 3$, $l = 1$, $m_l = -2$ allowed? — **Answer:** no — _Why:_ for $l = 1$, $m_l$ can only be −1, 0 or +1.
5. Sodium's electrons are arranged 2, 8, 1. Give a set of four quantum numbers for its outer electron. — **Answer:** $n = 3$, $l = 0$, $m_l = 0$, $m_s = +\tfrac{1}{2}$ (or $-\tfrac{1}{2}$) — _Why:_ the 11th electron starts shell 3 in its s orbital, the 3s.

## Visuals needed

- `orbitalBoxes`: neon (1s 2s 2p, 2, 2, 6), the empty boxes of shells 1 to 4, and shell 3 with 3p highlighted then filled.
- `table`: the hostel address (empty, then filled), the $l$ and $m_l$ rules, four addresses to check, and neon's ten addresses.
- One orbital box with two spin arrows: a `rect` and two `segment` arrows (the kit's `orbitalBoxes` always pairs opposite spins, so it can't show the forbidden case).
- `panel` for the rules.

## Next up

`electron-configuration`: electrons fill orbitals from the lowest energy up, following Pauli's rule and Hund's rule, which gives every element its configuration.
