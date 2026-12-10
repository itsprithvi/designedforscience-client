---
id: electron-shells
module: 01-atoms-and-elements
title: 'Electrons in shells: 2, 8, 8'
summary: Neon glows quietly in shop signs and never reacts; sodium, with only one more electron, fizzes fiercely in water. Fill an atom's shells yourself and see why one electron changes everything.
level: beginner
minutes: 8
requires: [atomic-and-mass-number]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Electrons in shells: 2, 8, 8

## Why this matters

An atom's electrons are not scattered at random: they sit in layers called shells, which fill in a fixed order. The electrons in the outer shell decide how an atom reacts, which elements are calm and which are fierce, and why the periodic table has the shape it has. Every lesson on bonding and reactions builds on this picture.

## Goals

1. Describe electrons as arranged in shells around the nucleus, holding up to 2, 8 and 8 (ticks at step 2)
2. Write the electron arrangement of any of the first 20 elements, e.g. sodium 2, 8, 1 (ticks at step 4)
3. Explain why electrons fill the inner shells first (ticks at step 4)
4. Say that the outer-shell electrons decide how an atom reacts (ticks at step 6)

## Misconceptions this lesson fixes

- **Electrons can go into any shell** → they fill the shell nearest the nucleus first, because it holds them most tightly (step 4).
- **Potassium is 2, 8, 9** → for the first 20 elements, the fourth shell starts after 8 in the third: potassium is 2, 8, 8, 1 (step 5).
- **The outer shell of sulfur holds 8 because the shell can hold 8** → a shell holds _up to_ 8; sulfur has only 6 left for it (step 7).
- **Shells are solid tracks that electrons run along** → shells are a model of how far from the nucleus, and how tightly held, an electron is (step 2).

## Metrics (HUD)

| key | label           | meaning                          |
| --- | --------------- | -------------------------------- |
| Z   | Atomic number   | protons in the nucleus           |
| e   | Electrons       | in a neutral atom, the same as Z |
| sh  | Shells          | how many shells hold electrons   |
| out | Outer electrons | electrons in the outer shell     |

Checks (python3, kit `shellsOf`): H 1; He 2; Li 2, 1; C 2, 4; Ne 2, 8; Na 2, 8, 1 ($2 + 8 + 1 = 11$); S 2, 8, 6 ($16 - 2 - 8 = 6$); Ar 2, 8, 8; K 2, 8, 8, 1 ($2 + 8 + 8 + 1 = 19$); Ca 2, 8, 8, 2. Predict wrong answers: 2, 8, 9 (third shell over 8), 2, 9, 8 (second shell over 8), 8, 8, 2, 1 (first shell over 2). Input wrong answers: 8, 16, 2. Practice: O 2, 6; Mg 2, 8, 2; Cl 2, 8, 7 (7 outer); Al 2, 8, 3 = 13; F 2, 7 and Cl 2, 8, 7 both have 7 outer electrons.

## Storyboard

### Step 1 · One electron more · problem

**Title:** Why is neon calm and sodium fierce?

**Scene:** Left: a glowing shop sign (`rect` x 80–320, y 110–230, tone `error`, light fill) with `text` "OPEN" (200, 170, size 48, tone `error`), labelled "neon: 10 electrons" (200, 280) and "never reacts" (200, 315). Right: a lump of sodium (`rect` x 500–640, y 130–210, tone `muted`, filled) labelled "sodium: 11 electrons" (570, 280) and "reacts fiercely with water" (570, 315). Middle: a big "?" (410, 170, tone `unknown`).

**Body:**

The glowing gas in many shop signs is <b>neon</b>. It never reacts with anything. <b>Sodium</b> is a soft metal that fizzes and darts about on water, so it is kept under oil and handled only by chemists, in tiny pieces, behind a safety screen.

Neon atoms have 10 electrons. Sodium atoms have 11. <b>How can one more electron make such a difference?</b>

**Callout (concept):** The answer is in how an atom's electrons are arranged around its nucleus.

**Changes:** `+ a neon sign` · `+ a lump of sodium` · `+ a question mark`

**Metrics:** Z = ? · e = ? · sh = ? · out = ?

### Step 2 · Shells · insight

**Title:** Electrons live in shells

**Scene:** The sign and sodium go. Left: an atom's empty shells (`atom`, shells [0, 0, 0], radii 30, 52, 74) at (220, 225), labelled "shells around a nucleus". Right: a `panel` (x 400, y 110, w 375): "shell 1 (nearest): up to 2", "shell 2: up to 8", "shell 3: up to 8", "then shell 4 starts".

**Body:**

Electrons move around the nucleus in layers called <b>shells</b>. Each shell is a certain distance from the nucleus and can hold only so many electrons.

The first shell holds <b>up to 2</b>. The second holds <b>up to 8</b>. In the first 20 elements, the third shell takes 8 too, and then a fourth shell starts.

**Callout (concept):** Shells are a model, not solid tracks. A circle shows how far out an electron is and how tightly it is held. A later lesson refines shells into orbitals.

**Changes:** `− sign and sodium` · `+ three empty shells` · `+ how many each holds`

**Metrics:** Z = ? · e = ? · sh = 3 · out = ?

### Step 3 · Fill the shells · explore

**Title:** Fill an atom's shells

**Scene:** Left: an atom (`atom`, shells from the 2, 8, 8 rule, nucleus symbol, outer shell outlined in `accent`) at (220, 225). Right: the element's name (`text`, 590, 95), its arrangement, big (`text`, size 40, 590, 160), and a `panel` (x 420, y 230, w 355): "11 protons → 11 electrons", "shells used: 3", "outer shell: 1 electron".

**Body:**

Drag the slider to add protons, one at a time from hydrogen (1) to calcium (20). Each new proton brings one more electron, and it goes into the <b>innermost shell that still has room</b>.

Watch the pattern: the second shell starts at lithium (3), the third at sodium (11), the fourth at potassium (19). We write the arrangement as numbers, innermost first: sodium is <b>2, 8, 1</b>.

**Callout (tip):** The numbers in an arrangement always add up to the atomic number: $2 + 8 + 1 = 11$.

**Changes:** `− the empty shells` · `+ an atom you fill` · `+ slider: atomic number`

**Metrics:** Z = 11 · e = 11 · sh = 3 · out = 1 (live: Z, e = Z, sh and out follow the slider, e.g. 6 → 6, 2, 4; 18 → 18, 3, 8; 20 → 20, 4, 2)

**Interaction:** `slider`: atomic number, 1 to 20 (start 11). The atom, name, arrangement and panel update.

### Step 4 · Inside first · derive

**Title:** Why the inner shells fill first

**Scene:** Left: a sodium atom (`atom`, shells [2, 8, 1], nucleus "Na") at (220, 225), labelled "sodium". Right: a `panel` "Placing 11 electrons" (x 400, y 90, w 375): "shell 1: 2 (full) → 9 left", "shell 2: 8 (full) → 1 left", "shell 3: 1", "sodium: 2, 8, 1" (highlighted).

**Body:**

Electrons are negative and the nucleus is positive, so every electron is pulled towards the nucleus. The nearer a shell is, the more tightly its electrons are held. So electrons <b>fill the nearest shell first</b>, like water filling a glass from the bottom.

For sodium: the first shell takes 2, leaving 9. The second takes 8, leaving 1. That last electron starts the third shell: <b>2, 8, 1</b>.

**Callout (concept):** Why 2 and 8? That comes from how many orbitals each shell has, which you will meet in the intermediate layer.

**Changes:** `− the atom you filled` · `+ sodium` · `+ placing its electrons`

**Metrics:** Z = 11 · e = 11 · sh = 3 · out = 1

### Step 5 · Potassium · predict

**Title:** Where does potassium's 19th electron go?

**Scene:** Left: a potassium nucleus (`atom`, no shells yet, nucleus "K") at (220, 225), labelled "potassium". Right: `text` "potassium: 19 electrons" (580, 140) and "?" (580, 225, size 40, tone `unknown`). After the reveal the atom fills to [2, 8, 8, 1] and the text reads "2, 8, 8, 1" (tone `result`).

**Body:**

Potassium has 19 electrons. Argon, the element before it, is 2, 8, 8. What is potassium's arrangement?

After the reveal:

<b>2, 8, 8, 1.</b> In the first 20 elements, a third shell of 8 is as full as it gets: the 19th electron starts the fourth shell. Calcium, with 20, is 2, 8, 8, 2.

**Callout (warn):** Potassium is not 2, 8, 9. After 8 electrons in the third shell, the next one goes into a new, fourth shell.

**Changes:** `− sodium` · `+ potassium` · `~ (after you answer) its shells fill`

**Metrics:** Z = 19 · e = 19 · sh = ? · out = ? (after the answer: sh = 4, out = 1)

**Interaction:** `predict`: "Potassium's arrangement is…" Choices: (a) "2, 8, 9" (b) "2, 8, 8, 1" ✔ (c) "2, 9, 8" (d) "8, 8, 2, 1". Hint for (a): "In the first 20 elements the third shell takes 8, then a fourth shell starts." Hint for (c): "The second shell holds at most 8." Hint for (d): "The innermost shell fills first, and it holds only 2."

### Step 6 · The outer shell · insight

**Title:** The outer shell decides

**Scene:** The potassium atom goes. Two atoms with their outer shells outlined: neon (`atom`, [2, 8], nucleus "Ne", outer tone `result`) at (220, 200), labelled "neon: 2, 8" and "full outer shell" (220, 345); sodium ([2, 8, 1], nucleus "Na", outer tone `accent`) at (580, 200), labelled "sodium: 2, 8, 1" and "1 outer electron" (580, 345).

**Body:**

When atoms meet, it is the <b>outer-shell electrons</b> that touch and react. Neon's outer shell is full, with 8. A full outer shell is very stable, so neon doesn't react.

Sodium has a full shell of 8 too, with <b>one lonely electron</b> outside it. That electron is easily lost, so sodium reacts fiercely. One electron, a completely different element.

**Callout (tip):** Lithium (2, 1), sodium (2, 8, 1) and potassium (2, 8, 8, 1) all have 1 outer electron, and all react in a similar way. The periodic table puts them in one column.

**Changes:** `− potassium` · `+ neon and sodium, outer shells outlined`

**Metrics:** Z = 10, 11 · e = 10, 11 · sh = 2, 3 · out = 8, 1

### Step 7 · Your turn · technique

**Title:** Sulfur's outer electrons

**Scene:** Left: a sulfur nucleus (`atom`, nucleus "S", no shells yet) at (220, 225), labelled "sulfur". Right: a `panel` "Placing 16 electrons" (x 400, y 110, w 375): "shell 1: 2 → 14 left", "shell 2: 8 → 6 left", "shell 3: ?" (highlighted). After the answer the atom fills to [2, 8, 6] and the last line reads "shell 3: 6".

**Body:**

Sulfur, the yellow element in matchsticks and volcano rocks, has atomic number 16. How many electrons are in its outer shell?

After the reveal:

<b>6.</b> The first shell takes 2 and the second 8, which uses 10. That leaves $16 - 10 = 6$ for the third shell: sulfur is 2, 8, 6.

**Callout (tip):** A shell holds up to 8, but it only gets the electrons that are left.

**Changes:** `− neon and sodium` · `+ sulfur` · `~ (after you answer) its shells fill`

**Metrics:** Z = 16 · e = 16 · sh = 3 · out = ? (after the answer: out = 6)

**Interaction:** `input`: "Sulfur's outer shell has … electrons." Answer 6, tolerance 0. Hint for 8: "The third shell can hold 8, but only 6 electrons are left for it." Hint for 16: "That is all of sulfur's electrons. Take away the 2 + 8 in the inner shells." Hint for 2: "2 is the first shell, the innermost. The outer shell is the last one." Other: "Place 2, then 8, then see how many are left."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: a sodium atom (`atom`, [2, 8, 1], nucleus "Na", outer tone `accent`) at (200, 215), labelled "sodium: 2, 8, 1". Right: `panel` "Rules" (x 390, y 80, w 385): "Shells hold up to 2, 8, 8", "Inner shells fill first", "Arrangement adds up to $Z$", "Outer electrons decide reactions", "Full outer shell: unreactive".

**Body:**

<ul class="takeaways"><li>Electrons sit in <b>shells</b> around the nucleus: up to 2 in the first, 8 in the second and, for the first 20 elements, 8 in the third.</li><li>Electrons fill the <b>innermost shell first</b>, because it holds them most tightly.</li><li>Write the arrangement innermost first: sodium 2, 8, 1. The numbers add up to the atomic number.</li><li>The <b>outer-shell electrons</b> decide how an atom reacts.</li><li>A full outer shell, like neon's, makes an atom very stable.</li></ul>

**Callout (next):** Next: sodium loses its lonely electron and chlorine grabs one. Atoms that gain or lose electrons are called ions.

**Changes:** `− sulfur` · `+ sodium` · `+ rules`

**Metrics:** Z = 11 · e = 11 · sh = 3 · out = 1

## Recap

- Shells hold up to 2, 8 and 8 electrons (for the first 20 elements).
- Electrons fill the innermost shell first.
- Write arrangements innermost first; they add up to $Z$.
- Outer-shell electrons decide how an atom reacts.
- A full outer shell makes an atom stable.

## Practice

1. How many electrons can the first shell hold? — **Answer:** 2 — _Why:_ it is the smallest shell, nearest the nucleus.
2. Write the electron arrangement of oxygen ($Z = 8$). — **Answer:** 2, 6 — _Why:_ 2 fill the first shell; $8 - 2 = 6$ go in the second.
3. Write the arrangement of magnesium ($Z = 12$). How many outer electrons does it have? — **Answer:** 2, 8, 2; 2 outer electrons — _Why:_ $12 - 2 - 8 = 2$.
4. An atom has the arrangement 2, 8, 3. What is its atomic number, and which element is it? — **Answer:** 13, aluminium — _Why:_ $2 + 8 + 3 = 13$ electrons, so 13 protons.
5. Fluorine ($Z = 9$) and chlorine ($Z = 17$) react in very similar ways. Use their arrangements to explain why. — **Answer:** both have 7 outer electrons — _Why:_ fluorine is 2, 7 and chlorine is 2, 8, 7; outer electrons decide how an atom reacts.

## Visuals needed

- `rect` + `text`: a neon "OPEN" sign and a lump of sodium.
- `atom`: shells at radii 30, 52, 74, 96 (as in module 03), nucleus symbol, `outerTone` for the outer shell; empty shells; shells filling with `shellsOf(z)`.
- `panel`: capacities and electron-placing working.

## Next up

`ions`: atoms gain or lose outer electrons to reach a full shell, and become charged ions such as $\ce{Na+}$ and $\ce{Cl-}$.
