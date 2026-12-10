---
id: atoms
module: 01-atoms-and-elements
title: 'Atoms: how small is small?'
summary: Cut a piece of gold in half, and again, and again. After about 25 cuts you reach a piece that can't be cut and still be gold. Find out how unbelievably small it is.
level: beginner
minutes: 8
requires: [elements-and-symbols, particles-everywhere]
curricula: [CBSE 9, ICSE 8, TN 8, IGCSE]
---

# Atoms: how small is small?

## Why this matters

Every element is made of its own kind of tiny piece, the atom. Atoms are so small that a single hair is hundreds of thousands of them wide. Getting a feel for that size, and writing it in standard form, is the first step to thinking like a chemist.

## Goals

1. Describe an atom as the smallest piece of an element that is still that element (ticks at step 3)
2. Estimate how many atoms fit across a hair (ticks at step 4)
3. Write the size of an atom in standard form, $3 \times 10^{-10}$ m (ticks at step 5)
4. Explain that heating a solid moves its atoms apart a little but doesn't change the atoms (ticks at step 7)

## Misconceptions this lesson fixes

- **You can keep cutting stuff for ever** → after about 25 halvings, a piece of gold is one atom wide (step 2).
- **A hair is about as thin as things get** → hundreds of thousands of atoms fit across it (step 4).
- **Atoms get bigger when a solid is heated** → they stay the same size and jiggle further apart (step 7).
- **Atoms have the colour and feel of the lump** → a gold atom isn't gold-coloured or soft; those come from huge numbers of atoms together (step 7).

## Metrics (HUD)

| key    | label               | meaning                                 |
| ------ | ------------------- | --------------------------------------- |
| cuts   | Cuts                | how many times the gold has been halved |
| size   | Piece width         | width of the piece after those cuts     |
| across | Atoms across a hair | how many atoms fit across a hair        |

Checks (python3): $1\text{ cm} \div 2^n$: 3 cuts 1.25 mm; 7 cuts 0.0781 mm (thinner than a 0.1 mm hair); 13 cuts 1.22 µm (a bacterium is about 1 µm); 17 cuts 0.0763 µm (a virus is about 0.1 µm); 25 cuts 0.298 nm ≈ one gold atom (about 0.3 nm; $\log_2(10^{-2} / 0.29 \times 10^{-9}) = 25.0$). Hair: $10^{-4} \div (3 \times 10^{-10}) = 333{,}333$, "about 330,000"; 100 atoms make 30 nm; 3,000 atoms make 0.0009 mm. Scale: $0.072\text{ m} \div 3 \times 10^{-10}\text{ m} = 2.4 \times 10^8$ (240 million); a cricket ball blown up as much: $0.072 \times 2.4 \times 10^8 = 1.73 \times 10^7$ m ≈ 17,000 km, wider than Earth (12,742 km, "12,700 km"). Atoms along 1 cm: $10^{-2} \div 3 \times 10^{-10} = 3.3 \times 10^7$, "about 33 million".

## Storyboard

### Step 1 · Cut it again · problem

**Title:** Can you cut gold in half for ever?

**Scene:** A row of gold pieces (`rect`s, tone `accent`, height 60, y 150–210): 1 cm wide (drawn 240 wide, x 40), then a half (120), a quarter (60) and an eighth (30), with small arrows labelled "cut" between them. A big `text` "?" (size 64, tone `unknown`) at (748, 180). Under the row: `text` "every piece is still gold" (400, 290) and "can you go on for ever?" (400, 340, tone `unknown`).

**Body:**

Take a 1 cm piece of gold. Cut it in half. Cut one half in half again, and keep going. Every piece is still gold, only smaller.

Could you go on for ever? Or do you reach a piece so small that it <b>can't be cut and still be gold</b>?

**Callout (concept):** Over 2,400 years ago, the Greek thinker Democritus argued that there must be a smallest piece. He called it <i>atomos</i>, which means "uncuttable".

**Changes:** `+ a piece of gold, cut again and again` · `+ a question mark`

**Metrics:** cuts = 3 · size = 1.25 mm · across = ?

### Step 2 · Keep cutting · explore

**Title:** Keep cutting

**Scene:** The pieces go. Top: `text` "After 0 cuts" (400, 70, size 26) and "the piece is 1 cm wide" (400, 115). Middle: a size ruler (`segment` x 70–726, y 260) with a tick every factor of 10: "1 cm", "1 mm", "0.1 mm", "0.01 mm", "1 µm", "0.1 µm", "10 nm", "1 nm", "0.1 nm" (y 285, size 14). Landmarks under it (y 330, size 14, muted): "sand grain" at 1 mm, "hair" at 0.1 mm, "bacterium" at 1 µm, "virus" at 0.1 µm, "gold atom" at 0.3 nm. A down-arrow (`segment`, tone `accent`) points at the current size. At 25 cuts: `text` "one gold atom!" (400, 395, tone `result`).

**Body:**

Drag the slider to keep cutting. Every cut <b>halves</b> the piece, so each step on the ruler (ten times smaller) takes about 3 cuts.

After 7 cuts the piece is thinner than a hair. After 13 it is the size of a bacterium. After about <b>25 cuts</b> it is 0.3 nm wide: a single gold atom.

**Callout (concept):** 1 µm (a micrometre) is a thousandth of a millimetre. 1 nm (a nanometre) is a millionth of a millimetre.

**Changes:** `− the gold pieces` · `+ a size ruler with landmarks` · `+ slider: number of cuts`

**Metrics:** cuts = 0 · size = 1 cm · across = ? (live: cuts and size follow the slider)

**Interaction:** `slider`: cuts, 0 to 25 (start 0). The heading, the piece's width and the arrow update; size $= 1\text{ cm} \div 2^{\text{cuts}}$.

### Step 3 · The atom · insight

**Title:** The smallest piece: an atom

**Scene:** The ruler goes. Left: 16 gold atoms (`counter`s, r 22, tone `accent`, text "Au") packed in a 4 × 4 square (x 90–270, y 130–310), labelled "gold atoms: all alike" (180, 360). Right: 16 copper atoms (tone `teal`, text "Cu") in the same square (x 530–710), labelled "copper atoms: a different kind" (620, 360).

**Body:**

The last piece is an <b>atom</b>: the smallest piece of an element that is still that element. Split a gold atom and the bits are no longer gold.

Every element has its own kind of atom. All gold atoms are alike, and they are different from copper atoms. So 118 elements means <b>118 kinds of atom</b>.

**Callout (concept):** We draw atoms as balls. Real atoms have no hard edge and no colour: the colours in these pictures are labels.

**Changes:** `− ruler and slider` · `+ gold atoms` · `+ copper atoms`

**Metrics:** cuts = 25 · size = 0.3 nm · across = ?

### Step 4 · Across a hair · predict

**Title:** How many atoms fit across a hair?

**Scene:** The atoms go. Left: a hair seen end-on, a big `circle` (r 90, tone `accent`, filled) at (190, 210), labelled "a hair, 0.1 mm across" (190, 340). Right: a row of 10 atoms (`counter`s, r 14) from x 400 to 670 at y 210, then `text` "… ? atoms" (600, 270, tone `unknown`). After the reveal: "about 330,000 atoms" (600, 270, tone `result`).

**Body:**

A human hair is about 0.1 mm thick, about as thin as anything you can see. An atom is about 0.3 nm across. How many atoms would fit side by side across a hair?

After the reveal:

<b>About 330,000.</b> 0.1 mm is 100,000 nm, and $100{,}000 \div 0.3 \approx 330{,}000$.

Lined up, a third of a million atoms reach across one hair.

**Callout (insight):** Line up about 33 million atoms and they would stretch across your fingernail, about 1 cm.

**Changes:** `− gold and copper atoms` · `+ a hair, end-on` · `+ a row of atoms` · `~ (after you answer) the count appears`

**Metrics:** cuts = 25 · size = 0.3 nm · across = ? (after the answer: about 330,000)

**Interaction:** `predict`: "Across one hair fit about…" Choices: (a) "100 atoms" (b) "3,000 atoms" (c) "330,000 atoms" ✔ (d) "infinitely many: you could never count them". Hint for (a): "100 atoms of 0.3 nm reach only 30 nm, thousands of times thinner than a hair." Hint for (b): "3,000 atoms reach 0.0009 mm, about a hundredth of a hair." Hint for (d): "Atoms have a size, so a hair holds a definite number of them: a huge number, but not endless."

### Step 5 · Tiny numbers · derive

**Title:** Writing tiny numbers: standard form

**Scene:** The hair goes. Left: `text` "0.0000000003 m" (210, 130, size 30), an arrow down (`segment`) labelled "the 3 is 10 places after the point" and `text` "$3 \times 10^{-10}$ m" (210, 280, size 36, tone `result`). Right: a `panel` (x 430, y 70, w 340): "1 mm = $10^{-3}$ m", "1 nm = $10^{-9}$ m", "atom: $3 \times 10^{-10}$ m", "hair: $1 \times 10^{-4}$ m", "$10^{-4} \div (3 \times 10^{-10}) \approx 330{,}000$".

**Body:**

Numbers this small are hard to read with all their zeros. So scientists write them in <b>standard form</b> (also called scientific notation): a number from 1 to 10, times a power of 10.

The width of an atom, 0.0000000003 m, becomes <b>$3 \times 10^{-10}$ m</b>. The minus sign means "divide by 10 that many times". Dividing 3 by 10 ten times moves it 10 places after the point.

**Callout (tip):** Count the places: in 0.0000000003 the 3 is in the 10th place after the point, so the power is $-10$. Each step down in the power is ten times smaller.

**Changes:** `− hair and atoms` · `+ the atom's width in standard form` · `+ working panel`

**Metrics:** cuts = 25 · size = $3 \times 10^{-10}$ m · across = about 330,000

### Step 6 · Blow it up · insight

**Title:** If an atom were a cricket ball

**Scene:** The working goes. Left: an atom (`counter`, r 6) at (90, 220), "atom" (90, 260). Arrow (`segment`, x 110–200) labelled "× 240 million". Middle: a cricket ball (`circle`, r 36, tone `error`, filled) at (260, 220), "cricket ball" (260, 290). Arrow (x 310–420) labelled "× 240 million". Right: a huge circle (`circle` r 150, tone `blue`, centre (615, 220)), labelled inside "17,000 km across" and "wider than Earth (12,700 km)".

**Body:**

Blow an atom up 240 million times and it would be the size of a cricket ball. Blow a cricket ball up by the same amount and it would be about <b>17,000 km across</b>: wider than the whole Earth.

So an atom is to a cricket ball roughly as a cricket ball is to the Earth.

**Callout (insight):** A 1 cm cube of gold holds about $6 \times 10^{22}$ atoms: 60 thousand million million million.

**Changes:** `− standard-form working` · `+ atom, cricket ball and a ball wider than Earth`

**Metrics:** cuts = 25 · size = $3 \times 10^{-10}$ m · across = about 330,000

### Step 7 · Heat the metal · predict

**Title:** What happens to the atoms when metal is heated?

**Scene:** The balls go. Middle: a metal rod as 3 rows of 9 atoms (`counter`s, r 18, tone `muted`), centred at (400, 160), spacing 40. Under it: a spirit lamp (`burner` 'lamp') at (400, 410), flame 1. After the reveal: the spacing grows to 44 (atoms the same size) and a `text` "same atoms, a little further apart" (400, 260, tone `result`).

**Body:**

Heat a metal rod and it gets a tiny bit longer. Railway tracks have small gaps for this reason. What happens to the atoms inside it?

After the reveal:

The atoms <b>jiggle more and push a little further apart</b>. They stay the same size, and no new atoms appear. The rod grows because the gaps between atoms grow.

**Callout (warn):** Atoms don't swell, melt or come alive. A single gold atom isn't gold-coloured or soft. The colour, softness and melting of a lump come from huge numbers of atoms together.

**Changes:** `− the balls` · `+ a metal rod made of atoms` · `+ a flame` · `~ (after you answer) the atoms spread a little`

**Metrics:** cuts = 25 · size = $3 \times 10^{-10}$ m · across = about 330,000

**Interaction:** `predict`: "When the rod is heated, its atoms…" Choices: (a) "get bigger" (b) "jiggle more and move a little further apart" ✔ (c) "melt into smaller atoms" (d) "multiply: new atoms are made". Hint for (a): "The atoms stay the same size. What changes is how hard they jiggle, and so the space between them." Hint for (c): "The rod is still solid, and atoms don't melt. Melting is something a lump does, when its atoms break out of their places." Hint for (d): "Heating can't create atoms. The rod has the same atoms; its mass doesn't change."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The rod and flame go. Left: the 4 × 4 square of gold atoms from step 3, smaller (r 16, x 80–200, y 150–270). Right: `panel` "Rules" (x 380, y 70, w 390): "Atom: smallest piece of an element", "Each element: its own kind of atom", "Atom ≈ 0.3 nm = $3 \times 10^{-10}$ m", "A hair is ≈ 330,000 atoms wide", "Heating moves atoms apart".

**Body:**

<ul class="takeaways"><li>An <b>atom</b> is the smallest piece of an element that is still that element.</li><li>Each element has its own kind of atom: 118 elements, 118 kinds.</li><li>Atoms are about <b>0.3 nm</b> across, $3 \times 10^{-10}$ m in standard form; about 330,000 fit across a hair.</li><li>A minus power of 10 means "divide by 10 that many times".</li><li>Heating makes atoms jiggle further apart; the atoms themselves don't change.</li></ul>

**Callout (next):** Next: atoms join up. Two hydrogen atoms and an oxygen atom make something new: water.

**Changes:** `− rod and flame` · `+ gold atoms` · `+ rules`

**Metrics:** cuts = 25 · size = $3 \times 10^{-10}$ m · across = about 330,000

## Recap

- An atom is the smallest piece of an element that is still that element.
- Each element has its own kind of atom.
- Atoms are about 0.3 nm, $3 \times 10^{-10}$ m, across.
- A negative power of 10 means dividing by 10 that many times.
- Heating moves atoms apart; it doesn't make them bigger.

## Practice

1. What is the smallest piece of copper that is still copper? — **Answer:** a copper atom — _Why:_ an atom is the smallest piece of an element that is still that element.
2. Write 0.001 m in standard form. — **Answer:** $1 \times 10^{-3}$ m — _Why:_ the 1 is in the 3rd place after the point.
3. Write $5 \times 10^{-9}$ m as a decimal. — **Answer:** 0.000000005 m — _Why:_ divide 5 by 10 nine times; the 5 lands in the 9th place.
4. A piece of gold 1 cm wide is cut in half 10 times. How wide is it? — **Answer:** about 0.0098 mm (9.8 µm) — _Why:_ $10\text{ mm} \div 2^{10} = 10 \div 1024 = 0.0098$ mm.
5. A sheet of paper is 0.1 mm thick. About how many atoms thick is it, if each atom is 0.3 nm? — **Answer:** about 330,000 — _Why:_ 0.1 mm = 100,000 nm, and $100{,}000 \div 0.3 \approx 330{,}000$.

## Visuals needed

- Size ruler (no kit entity): `segment` with tick `segment`s and `text` labels every factor of 10, landmarks under it, and an arrow `segment` that follows the slider.
- `counter`: atoms with symbols ("Au", "Cu"), a row across a hair, a rod of atoms.
- `circle`: hair end-on, cricket ball, a ball wider than Earth.
- `burner`: spirit lamp under the rod.

## Next up

`compounds-and-molecules`: atoms join together into molecules, and atoms of different elements joined make compounds like water.
