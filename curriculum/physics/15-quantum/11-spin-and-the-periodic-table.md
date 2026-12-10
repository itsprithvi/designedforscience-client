---
id: spin-and-the-periodic-table
module: 15-quantum
title: Spin, Pauli and the periodic table
summary: Neon never reacts; sodium, with just one more electron, bursts into flame in water. Spin and one rule about electrons explain why, and build the periodic table.
level: advanced
minutes: 10
requires: [energy-levels-and-lasers, particle-in-a-box]
curricula: [University year 1]
---

# Spin, Pauli and the periodic table

## Why this matters

Neon glows in signs and never joins with anything. Sodium glows in orange street lamps and is so eager to react that it is kept under oil. One extra electron makes that difference. Two quantum facts, spin and Pauli's rule, explain it, and with it the rows of the periodic table and all of chemistry.

## Goals

1. Describe spin: each electron is a tiny magnet that is only ever up or down (ticks at step 3)
2. State Pauli's rule and use it to fill levels two electrons at a time (ticks at step 4)
3. Show that shell $n$ has $n^2$ wave patterns and holds $2n^2$ electrons (ticks at step 5)
4. Work out how an atom's electrons fill its shells, and explain why the rows hold 2, 8, 8 and 18 elements (ticks at step 7)

## Misconceptions this lesson fixes

- **Tiny magnets can point any way, so a beam of them spreads into a smear** → silver atoms land in exactly two spots (step 2).
- **Spin means the electron is turning like a top** → spin is a built-in property, like charge (step 3).
- **In its lowest energy state, every electron of an atom sits in the lowest level** → no two electrons can share a state, so they stack up two per level (step 4).
- **Each row of the periodic table is as long as a shell's room, 2, 8, 18** → the rows hold 2, 8, 8, 18 because 4s fills before 3d (step 7).

## Metrics (HUD)

| key | label           | meaning                                                         |
| --- | --------------- | --------------------------------------------------------------- |
| s   | Spin states     | how many ways an electron's spin can point when measured        |
| Z   | Electrons       | the number of electrons (in a neutral atom, the element number) |
| f   | Filling         | electrons in each shell (or level), lowest first                |
| out | Outer electrons | electrons in the outermost shell                                |

Checked values (python): shell $n$ has $n^2$ patterns: $1, 4, 9, 16$; $1 + 3 = 4$, $1 + 3 + 5 = 9$; it holds $2n^2 = 2, 8, 18, 32$ electrons. Filling order 1s 2s 2p 3s 3p 4s 3d 4p, holding 2, 2, 6, 2, 6, 2, 10, 6. Neon $2 + 8 = 10$; sodium $2 + 8 + 1 = 11$; argon $2 + 8 + 8 = 18$; potassium $2 + 8 + 8 + 1 = 19$; chlorine $17 - 2 - 8 = 7$ (2, 8, 7); magnesium 2, 8, 2; lithium 2, 1. Silver: $2 + 8 + 18 + 18 + 1 = 47$, one unpaired outer electron. Row lengths: row 1 (1s) 2; row 2 (2s 2p) $2 + 6 = 8$; row 3 (3s 3p) 8; row 4 (4s 3d 4p) $2 + 10 + 6 = 18$. Without spin (one electron per pattern): shells would hold 1, 4, 9; row 1 would have 1 element. Six electrons in a box, two per level: levels 1, 2, 3 at $E_1$, $4E_1$, $9E_1$.

## Storyboard

### Step 1 · Neon and sodium · problem

**Title:** Why does one more electron change everything?

**Scene:** Top: the first three rows of the periodic table as cells (`rect` 38 × 34, x 58–742, y 40–142, symbol `text` in each): H and He; Li to Ne; Na to Ar, with gaps in the middle. Ne is coloured teal, Na accent; the row lengths "2", "8", "8" at the right end. Below, two `panel`s: left "Neon: 10 electrons" with "glows in neon signs", "never reacts with anything", "a lone, lazy gas"; right "Sodium: 11 electrons" with "glows in orange street lamps", "fizzes and burns in water", "kept under oil". At the bottom: "One more electron. Why such a change?" in tone `unknown`.

**Body:**

A neon sign glows red-orange. An orange street lamp glows with sodium. Neon atoms never join with anything. Sodium is so eager to react that it fizzes and burns in water, and it is stored under oil.

Neon has 10 electrons; sodium has 11. <b>Why does one extra electron change an atom so much?</b> The answer also explains the rows of the periodic table.

**Callout (concept):** The periodic table lists the elements in order of their number of protons, which in a neutral atom is also the number of electrons. Its rows hold 2, 8, 8, then 18 elements, and elements in the same column behave alike.

**Changes:** `+ first three rows of the periodic table` · `+ neon and sodium cards`

**Metrics:** s = ? · Z = 11 · f = ? · out = ?

### Step 2 · Two spots · predict

**Title:** A beam of tiny magnets

**Scene:** The table and cards go. Left: an oven (`rect`, "oven: silver atoms") sends a beam (`segment`) right through a magnet: a pointed top pole (`polygon`, "N") above a flat bottom pole (`rect`, "S"). On the right a screen (`rect`, "screen") with "What lands here?" in tone `unknown`. After the answer: the beam splits after the magnet into two paths (`plot`), ending in two spots (`counter`) on the screen; a dashed line beside the screen labelled "expected: a smear" and, on the right, "seen: exactly two spots".

**Body:**

In 1922 Otto Stern and Walther Gerlach fired silver atoms from a hot oven through a magnet with one pointed pole. Each silver atom is a tiny magnet. The uneven field pushes it up or down, by an amount that depends on how it is tilted.

The atoms leave the oven pointing every which way. What pattern do they make on the screen?

After the reveal:

The atoms land in <b>exactly two spots</b>: one group pushed up, one pushed down, none in between.

An ordinary magnet can point any way at all. These tiny magnets can only be measured pointing one of two ways.

**Changes:** `− table and cards` · `+ oven, magnet and screen` · `~ (after you answer) the beam splits into two spots`

**Metrics:** s = ? (after the answer: 2) · Z = 47 · f = ? · out = ?

**Interaction:** `predict`: "Silver atoms, tilted every which way, fly through the magnet. On the screen you see…" Choices: (a) "a smear from top to bottom, one mark for every tilt" (b) "one spot in the middle: the pushes cancel out" (c) "exactly two spots, one above and one below" ✔ (d) "nothing: the magnet stops the atoms". Hint for (a): "That is what Stern and Gerlach expected, since ordinary magnets can point any way. It isn't what they saw." Hint for (b): "Each atom is pushed up or down; the pushes don't cancel. The beam does split." Hint for (d): "The magnet only pushes the atoms a little up or down; they all reach the screen."

### Step 3 · Up or down · insight

**Title:** Spin: up or down

**Scene:** The oven, magnet and screen go. Two large electrons (`counter`, blue, "−") at (250, 210) and (550, 210), each with a long arrow through it: up for the left, labelled "spin up", down for the right, labelled "spin down". Under them: "each electron: a tiny magnet" and "only two settings, nothing in between" in tone `result`.

**Body:**

Every electron is a tiny magnet. This property is called <b>spin</b>. Measured along any direction, an electron's spin is only ever <b>up or down</b>.

A silver atom has 47 electrons. All but one pair up, so their magnets cancel. The last one decides: spin up, the atom goes up; spin down, it goes down. That makes two spots.

**Callout (concept):** The name "spin" comes from picturing the electron turning like a top. That picture doesn't really work: spin is a built-in property of every electron, like its charge.

**Changes:** `− oven, magnet and screen` · `+ spin-up and spin-down electrons`

**Metrics:** s = 2 · Z = 47 · f = ? · out = ?

### Step 4 · Pauli's rule · derive

**Title:** No two electrons in the same state

**Scene:** Left: the box from the particle-in-a-box lesson: two walls and a floor (`segment`s, x 110–370, y 80–390), with levels 1, 2 and 3 (`segment`s) at heights in the ratio $1 : 4 : 9$ ("$n = 1$", "$n = 2$", "$n = 3$"). Six electrons as arrows (`segment`, blue): one up and one down on each level. Under it: "Pauli: two per level". Right: a faded box (tone `muted`) with all six arrows crowded on level 1, labelled "without Pauli: all in level 1" and "never happens".

**Body:**

In 1925 Wolfgang Pauli found the rule: <b>no two electrons can be in exactly the same state</b>. In the box, a state means one of the allowed waves (level $n$) together with a spin, up or down.

So each level holds just two electrons, one up and one down. Put 6 electrons in the box and they fill levels 1, 2 and 3. The third and fourth must go to level 2, even though level 1 is lower.

**Callout (insight):** Without Pauli's rule, every electron would drop into the lowest level, every atom would behave the same, and there would be no chemistry.

**Changes:** `− spin pictures` · `+ box with levels 1–3` · `+ six electrons, two per level` · `+ faded box: all in level 1`

**Metrics:** s = 2 · Z = 6 · f = 2, 2, 2 · out = ?

### Step 5 · Room in each shell · derive

**Title:** How many fit in each shell?

**Scene:** The boxes go. Left: an atom: a nucleus (`counter`, tone `error`, "+10") at (200, 225) with dashed rings (`circle`) of radius 40 and 80 for shells 1 and 2, and neon's electrons (`counter`, blue): 2 on ring 1, 8 on ring 2. Right: a `panel` "Room in each shell": "shell 1: 1s, 1 pattern $\to$ 2", "shell 2: 2s, 2p, $1 + 3 = 4$ $\to$ 8", "shell 3: $1 + 3 + 5 = 9$ $\to$ 18", "shell $n$: $n^2$ patterns", "holds $2n^2$ electrons". Under it: "neon: $2 + 8 = 10$, both shells full".

**Body:**

In an atom the electron's waves are 3D. Shell $n$ has $n^2$ wave patterns with about the same energy. Shell 1 has one round pattern, 1s. Shell 2 has a round one, 2s, and three dumbbell-shaped ones, 2p, pointing three different ways.

Each pattern takes 2 electrons, one up and one down. So shell $n$ holds <b>$2n^2$ electrons</b>: 2, 8, 18, 32. Neon's 10 electrons fill shells 1 and 2 exactly.

**Callout (tip):** Shell 3 has one round pattern (3s), three dumbbells (3p) and five more patterns (3d): $1 + 3 + 5 = 9 = 3^2$. The rings in the picture are only for counting; really each shell is a cloud of waves.

**Changes:** `− boxes` · `+ neon atom with shells 1 and 2` · `+ working: room in each shell`

**Metrics:** s = 2 · Z = 10 · f = 2, 8 · out = 8

### Step 6 · Build the atoms · explore

**Title:** Add electrons one at a time

**Scene:** The panel goes. The atom stays on the left with rings for shells 1–3. On the right an energy ladder: an "energy" arrow and rows of boxes (`rect`, 30 × 24) for 1s, 2s, 2p, 3s, 3p, 4s and 3d, from the bottom up, each row labelled. A slider sets the number of electrons, 1–18 (starts at 11). Each electron is a blue dot on its ring and an arrow in its box (up first, then down). On the far right the element's symbol in large type and its name.

**Body:**

Each new electron goes into the lowest empty place on the ladder: two per box, one up and one down.

Neon (10) fills shell 2 exactly, with nothing to share, so it never reacts. Sodium (11) has a <b>single electron alone in shell 3</b>, easy to give away. Lithium (3) is the same, which is why it sits in sodium's column. Argon (18) fills 3s and 3p, and is unreactive like neon.

**Callout (tip):** Boxes at the same height each get one electron before any of them takes a second: electrons push each other apart.

**Changes:** `− working` · `+ energy ladder` · `+ electron slider` · `+ element readout`

**Metrics:** s = 2 · Z = 11 · f = 2, 8, 1 · out = 1 (live: Z 1 → H, f = 1, out = 1; Z 2 → He, 2, 2; Z 3 → Li, 2, 1, 1; Z 10 → Ne, 2, 8, 8; Z 18 → Ar, 2, 8, 8, 8)

**Interaction:** `slider`: electrons 1–18 (step 1, starts at 11). The atom, the ladder, the readout and the metrics update live.

### Step 7 · Potassium · predict

**Title:** Where does the 19th electron go?

**Scene:** The slider goes. Potassium's nucleus ("+19") with its first 18 electrons placed as in argon (2, 8, 8) on the atom and the ladder, and an empty ring for shell 4. The 4s and 3d rows are empty, both labelled. Bottom: "Potassium has 19 electrons. Where does the 19th go?" in tone `unknown`; readout "?". After the answer: the 19th electron sits on ring 4 and as an up arrow in the 4s box; the readout shows K, potassium; the bottom reads "4s is lower than 3d. Row 4: 4s, 3d, 4p = 2 + 10 + 6 = 18".

**Body:**

Argon's 18 electrons fill 1s, 2s, 2p, 3s and 3p. Shell 3 still has 10 empty places, in its five 3d patterns. Potassium has 19 electrons. Where does the 19th one go?

After the reveal:

It goes into <b>4s</b>, the start of shell 4. In a big atom, an s wave reaches in close to the nucleus, inside the other electrons, and feels a stronger pull. That pulls 4s below 3d. So potassium starts row 4, under sodium, with 1 outer electron.

After 4s comes 3d (10 electrons, scandium to zinc), then 4p (6). So row 4 holds $2 + 10 + 6 = 18$ elements.

**Callout (warn):** A shell's room (2, 8, 18) isn't the length of a row (2, 8, 8, 18). The rows follow the order the boxes fill by energy, and 3d fills after 4s.

**Changes:** `− slider` · `+ empty ring for shell 4` · `~ (after you answer) electron 19 in 4s`

**Metrics:** s = 2 · Z = 19 · f = 2, 8, 8, ? (after the answer: 2, 8, 8, 1) · out = ? (after the answer: 1)

**Interaction:** `predict`: "Potassium's 19th electron goes…" Choices: (a) "into shell 3, which still has 10 empty places" (b) "into shell 4, in its 4s pattern" ✔ (c) "into shell 1, the lowest level" (d) "nowhere: argon is full, so potassium can't exist". Hint for (a): "Shell 3 does have room, in its 3d patterns. But in a big atom, 3d is higher in energy than 4s." Hint for (c): "Shell 1 already has two electrons, one up and one down. Pauli's rule allows no third." Hint for (d): "Potassium exists. A full set of boxes only means the next electron must go higher."

### Step 8 · Your turn · technique

**Title:** Chlorine's outer electrons

**Scene:** Two `panel`s. Left, "Worked: sodium, 11 electrons": "shell 1 takes 2: $11 - 2 = 9$ left", "shell 2 takes 8: $9 - 8 = 1$ left", "shell 3 gets 1", "Filling 2, 8, 1: 1 outer electron". Right, "Your turn: chlorine, 17 electrons": "shell 1 takes 2: ? left", "shell 2 takes 8: ? left", "shell 3 gets ?". Under both: "up to 18 electrons: fill 2, then 8, then 8". After the answer the right panel fills in: "shell 1 takes 2: $17 - 2 = 15$ left", "shell 2 takes 8: $15 - 8 = 7$ left", "shell 3 gets 7", "Filling 2, 8, 7: 7 outer electrons", and the line under both reads "sodium gives one, chlorine takes one: salt, NaCl".

**Body:**

Chlorine has 17 electrons. How many are in its outer shell?

After the reveal:

$17 - 2 - 8 = 7$. Chlorine is 2, 8, 7: <b>7 outer electrons</b>, one short of a full 8.

So chlorine grabs an electron, and sodium gives one away. Together they make table salt, sodium chloride.

**Changes:** `− atom and ladder` · `+ worked example` · `+ your turn` · `~ (after you answer) the working fills in`

**Metrics:** s = 2 · Z = 17 · f = 2, 8, ? (after the answer: 2, 8, 7) · out = ? (after the answer: 7)

**Interaction:** `input`: "Chlorine has … outer electrons." Answer 7, tolerance 0. Hint for 17: "That's all of chlorine's electrons. Fill shells 1 and 2 first: how many are left for shell 3?" Hint for 15: "That's what is left after shell 1. Shell 2 takes 8 more." Hint for 9: "Shell 1 takes 2 as well: $17 - 2 - 8$." Any other answer: "Take away 2 for shell 1 and 8 for shell 2: $17 - 2 - 8$."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The first four rows of the periodic table (`rect` cells, y 40–176), row lengths "2", "8", "8", "18" on the right; column 1 (H, Li, Na, K) in accent and column 18 (He, Ne, Ar, Kr) in teal. Below, a `panel` of rules.

**Body:**

- Each electron has <b>spin</b>: measured, it is up or down, nothing in between.
- Pauli: <b>no two electrons in the same state</b>, so each wave pattern holds 2.
- Shell $n$ has $n^2$ patterns and holds $2n^2$ electrons: 2, 8, 18.
- Electrons fill by energy: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p. So the rows hold 2, 8, 8, 18.
- Atoms with the same number of outer electrons behave alike.

**Callout (next):** Next: the nucleus at the centre of every atom, and how Rutherford found it.

**Changes:** `− panels` · `+ periodic table, four rows` · `+ rules`

**Metrics:** s = 2 · Z = 11 · f = 2, 8, 1 · out = 1

## Recap

- Spin: each electron is a tiny magnet, up or down.
- Pauli: no two electrons share a state; 2 per wave pattern.
- Shell $n$ holds $2n^2$ electrons.
- Filling order 1s 2s 2p 3s 3p 4s 3d 4p gives rows of 2, 8, 8, 18.
- Outer electrons decide how an element behaves.

## Practice

1. How many electrons can shell 4 hold? — **Answer:** 32 — _Why:_ shell 4 has $4^2 = 16$ wave patterns, 2 electrons each: $2 \times 16 = 32$.
2. Magnesium has 12 electrons. Write its filling and its number of outer electrons. — **Answer:** 2, 8, 2; 2 outer electrons — _Why:_ $12 - 2 - 8 = 2$ left for shell 3.
3. Why are lithium (3), sodium (11) and potassium (19) in the same column? — **Answer:** each has 1 outer electron — _Why:_ lithium 2, 1; sodium 2, 8, 1; potassium 2, 8, 8, 1. The lone outer electron is easy to give away, so they react alike.
4. How many electrons do the five 3d patterns hold altogether, and how does that make row 4 hold 18 elements? — **Answer:** 10; $2 + 10 + 6 = 18$ — _Why:_ $5 \times 2 = 10$; row 4 fills 4s (2), then 3d (10), then 4p (6).
5. Imagine electrons had no spin, so each wave pattern could hold only one electron. How many electrons would shells 1 and 2 hold, and how many elements would the first row have? — **Answer:** 1 and 4; 1 element — _Why:_ shell $n$ would hold $n^2$: 1, 4. Helium's second electron would have to start shell 2, so helium would behave like lithium.

## Visuals needed

- Periodic table cells: `rect`s 38 × 34 with symbol `text`s, 18 columns, some cells toned.
- Stern–Gerlach apparatus: oven `rect`, magnet poles `polygon` (pointed) and `rect`, screen `rect`, beam `segment`, split paths `plot`, spots `counter`.
- `body` (electron): blue `counter` with a spin arrow (`segment`).
- Box with levels: `segment`s for walls and levels, spin arrows as short `segment`s with arrowheads.
- Atom: nucleus `counter`, shells as dashed `circle`s, electrons as small `counter`s spread evenly round each ring.
- Energy ladder: rows of `rect` boxes for 1s–3d with labels, up and down arrows (`segment`) inside.
- `panel`s for the working, the worked example and the rules.

## Next up

`the-nucleus`: inside every atom, at the centre of all these electron shells, sits a tiny, heavy nucleus; Rutherford found it by firing alpha particles at gold foil.
