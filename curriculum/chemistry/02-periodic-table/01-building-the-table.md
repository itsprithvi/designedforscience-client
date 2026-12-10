---
id: building-the-table
module: 02-periodic-table
title: "Mendeleev's gaps: building the periodic table"
summary: In 1869 a chemistry teacher sorted 63 elements on cards, left empty spaces in his table, and described elements nobody had ever seen. Then they were found.
level: beginner
minutes: 9
requires: [elements-and-symbols, relative-atomic-mass]
curricula: [CBSE 10, ICSE 9, TN 9, IGCSE]
---

# Mendeleev's gaps: building the periodic table

## Why this matters

In 1869 chemists knew 63 elements, and each one seemed to behave in its own way. Dmitri Mendeleev, a Russian chemistry teacher, wrote them on cards and looked for an order. His table did something no list had done before: it predicted elements that had not been discovered yet. Every chemistry classroom in the world still has his idea on the wall.

## Goals

1. Line up elements in order of relative atomic mass and see their properties repeat (ticks at step 2)
2. Show with numbers that a family's masses follow a pattern (ticks at step 3)
3. Explain why Mendeleev left gaps, and how his predictions were tested (ticks at step 5)
4. Explain why the modern table is in order of atomic number, not mass (ticks at step 6)

## Misconceptions this lesson fixes

- **The periodic table is in order of mass** → tellurium (127.6) comes before iodine (126.9); only atomic number puts both in the right family (step 6).
- **A table must fill every space in order** → arsenic goes under phosphorus, leaving two gaps, because it behaves like phosphorus (step 4).
- **The table was finished when it was made** → in 1869 it had 63 elements and no noble gases; today it has 118 (step 7).

## Metrics (HUD)

| key   | label          | meaning                                        |
| ----- | -------------- | ---------------------------------------------- |
| known | Elements known | how many elements were known at that time      |
| len   | Row length     | how many elements in each row before a new row |
| gaps  | Gaps left      | empty spaces left for undiscovered elements    |
| order | Ordered by     | what decides the order: mass or atomic number  |

Numbers and checks (python3), relative atomic masses from the kit: Li 6.9, Be 9.0, B 10.8, C 12.0, N 14.0, O 16.0, F 19.0, Na 23.0, Mg 24.3, Al 27.0, Si 28.1, P 31.0, S 32.1, Cl 35.5, K 39.1, Ca 40.1 (increasing, so the order by mass is this list). Row length 7 puts Li, Na, K in column 1; Be, Mg, Ca in column 2; F, Cl in column 7. Na − Li = 23.0 − 6.9 = 16.1; K − Na = 39.1 − 23.0 = 16.1; Cl − F = 35.5 − 19.0 = 16.5; Mg − Be = 15.3; Ca − Mg = 15.8 ("about 16"). Triad: (6.9 + 39.1) ÷ 2 = 46.0 ÷ 2 = 23.0 = Na. Arsenic 74.9, selenium 79.0, bromine 79.9. Eka-silicon predicted (1871): mass 72, density 5.5 g/cm³, oxide XO₂, grey; germanium (found 1886): 72.6, 5.3 g/cm³ (5.32), GeO₂, grey-white. Eka-aluminium predicted mass 68; gallium (found 1875) 69.7. Out of mass order: Te 127.6 > I 126.9 (Z 52, 53); Ar 39.9 > K 39.1 (Z 18, 19); Co 58.9 > Ni 58.7 (Z 27, 28). Noble gases found 1894 (argon) to 1898. Moseley measured atomic numbers in 1913. Practice: (40.1 + 137.3) ÷ 2 = 88.7 (Sr 87.6); (35.5 + 126.9) ÷ 2 = 81.2 (Br 79.9); 69.7 − 68 = 1.7.

## Storyboard

### Step 1 · 63 cards · problem

**Title:** How would you put 63 elements in order?

**Scene:** Sixteen element tiles scattered across the left of the stage (x 40–530, y 60–340), each a `rect` 50 × 50 with the symbol (`text`, size 20, bold) and the relative atomic mass under it (`text`, size 14, muted): Li 6.9, Be 9.0, B 10.8, C 12.0, N 14.0, O 16.0, F 19.0, Na 23.0, Mg 24.3, Al 27.0, Si 28.1, P 31.0, S 32.1, Cl 35.5, K 39.1, Ca 40.1, in a jumbled order. Right: `text` "63 elements known" and "in 1869", and a big "?" (tone `unknown`).

**Body:**

In 1869 chemists knew <b>63 elements</b>. Some were soft metals, some were poisonous gases, some were powders. Each seemed to follow its own rules.

Dmitri Mendeleev, a chemistry teacher in Russia, was writing a textbook. He wrote each element on a card with its relative atomic mass, the average mass of its atoms. <b>Is there an order that makes sense of them all?</b>

**Callout (concept):** Here are 16 of his cards. Hydrogen is left out for now: it does not fit any family well.

**Changes:** `+ 16 element cards, jumbled`

**Metrics:** known = 63 · len = ? · gaps = ? · order = ?

### Step 2 · Rows that repeat · explore

**Title:** Line them up by mass, then wrap the line

**Scene:** The tiles slide into order of mass, wrapped into rows of the chosen length (tiles 50 × 50, 58 apart; first tile centred at (70, 100), rows 64 apart). Three families are coloured: Li, Na, K (tone `blue`), Be, Mg, Ca (tone `teal`), F, Cl (tone `accent`); the rest plain. Under the grid, a legend at the bottom left (x 40, y 352–408, one line each): blue "soft metals, fizz in water", teal "light metals, burn brightly", accent "poisonous, reactive gases". Right (x 670): `text` "Families line up!" (tone `result`) when the row length is 7, otherwise "Families scattered" (muted).

**Body:**

Put the cards in order of mass, lightest first. Now wrap the line into rows, like words on a page. Drag the slider to change how long each row is.

At one length the coloured families <b>line up in columns</b>: lithium, sodium and potassium fall under each other. Their properties come back after every 7 cards, like the days of the week.

**Callout (tip):** The noble gases, like neon and argon, had not been discovered in 1869. That is why rows of 7 work here; today's rows have one more column.

**Changes:** `~ cards slide into order of mass` · `+ row-length slider` · `+ family colours and legend`

**Metrics:** known = 63 · len = 5 (live: follows the slider) · gaps = 0 · order = mass

**Interaction:** `slider`: row length, 5 to 9 (start 5). The tiles re-flow into rows of that length; the right-hand text says "Families line up!" only at 7.

### Step 3 · Count the steps · derive

**Title:** A family's masses go up in steps

**Scene:** Grid fixed at rows of 7. The Li, Na, K tiles get a thick outline. Right: `panel` "Going down a column" (x 470, y 80, w 300): "Li 6.9 → Na 23.0: +16.1", "Na 23.0 → K 39.1: +16.1", "F 19.0 → Cl 35.5: +16.5", "$(6.9 + 39.1) \div 2 = 23.0$" (highlighted). Legend stays.

**Body:**

The pattern is in the numbers too. Going down from lithium to sodium adds 16.1 to the mass. Sodium to potassium adds 16.1 again. Fluorine to chlorine adds 16.5. Each new row adds <b>about 16</b>.

So sodium sits halfway between lithium and potassium: $(6.9 + 39.1) \div 2 = 23.0$, exactly sodium's mass. A pattern that repeats like this is called <b>periodic</b>, which is where the table gets its name.

**Callout (insight):** In 1829 Johann Döbereiner noticed this "middle member" rule for groups of three, which he called triads. Mendeleev made it work for every element he knew.

**Changes:** `~ grid fixed at rows of 7` · `+ outline on Li, Na, K` · `+ mass-step working`

**Metrics:** known = 63 · len = 7 · gaps = 0 · order = mass

### Step 4 · Leave a gap? · predict

**Title:** Where does arsenic go?

**Scene:** The panel goes. Row 3 now holds only K and Ca (x 70, 128; y 228). A new tile "As 74.9" waits at the right (x 620, y 228) under the label "next: arsenic". After the reveal: As slides under P (x 302, y 228); two dashed tiles with "?" (tone `unknown`) appear under Al and Si (x 186 and 244); Se 79.0 and Br 79.9 appear under S and Cl.

**Body:**

Mendeleev's table also had rows for metals like iron, copper and zinc; we skip those here. The next element on his list for these columns was <b>arsenic</b>, 74.9. Arsenic forms compounds very like phosphorus does. The next free space is under aluminium. Where should it go?

After the reveal:

<b>Under phosphorus, leaving two gaps.</b> Mendeleev trusted the families more than the strict order. He said the gaps belonged to elements nobody had found yet.

Then selenium and bromine slot in under sulfur and chlorine, exactly where their properties say they belong.

**Callout (concept):** He called the missing elements eka-aluminium and eka-silicon: "eka" means "one more", the next one down.

**Changes:** `− mass-step working` · `+ arsenic card` · `~ (after you answer) arsenic moves under phosphorus` · `+ (after you answer) two gaps, selenium and bromine`

**Metrics:** known = 63 · len = 7 · gaps = ? (after the answer: 2) · order = mass

**Interaction:** `predict`: "Where should arsenic go?" Choices: (a) "In the next empty space, under aluminium" (b) "Under phosphorus, leaving two empty spaces" ✔ (c) "At the start of a new row" (d) "Leave arsenic out of the table". Hint for (a): "Arsenic behaves like phosphorus, not aluminium. Under aluminium it would break the family pattern." Hint for (c): "Each row starts with a soft metal like potassium. Arsenic is nothing like lithium or sodium." Hint for (d): "Every element needs a place. There is one that matches how arsenic behaves."

### Step 5 · Predictions · insight

**Title:** Describing an element nobody had seen

**Scene:** The grid stays. Right: `text` "Eka-silicon → germanium" (x 620, y 100, size 16) and a `table` (x 462, y 125, columns 130, 90, 90): " | Predicted | Found"; "Mass | 72 | 72.6"; "Density, g/cm³ | 5.5 | 5.3"; "Oxide | $\ce{XO2}$ | $\ce{GeO2}$"; "Colour | grey | grey-white". The two "?" tiles turn into Ga 69.7 and Ge 72.6 (still tone `unknown`, the colour of the gaps).

**Body:**

Mendeleev used the neighbours of each gap to describe the missing element. Eka-silicon should have a mass near 72, be a grey solid with density about 5.5 g/cm³, and form an oxide $\ce{XO2}$, like silicon's $\ce{SiO2}$.

In 1886 germanium was found. Its mass is 72.6, its density 5.3 g/cm³, and its oxide is $\ce{GeO2}$. Gallium, found in 1875, filled the other gap. <b>The table had made a prediction, and it came true.</b>

**Callout (insight):** A good scientific idea does more than sort what we know. It makes predictions that could turn out wrong. Mendeleev's could have failed, and didn't.

**Changes:** `+ predicted-versus-found table` · `~ the gaps become gallium and germanium`

**Metrics:** known = 63 · len = 7 · gaps = 2 · order = mass

### Step 6 · Mass or number? · derive

**Title:** The one place mass order goes wrong

**Scene:** The other tiles go; the O, S, Se and F, Cl, Br tiles slide into two columns (x 150 and 260; y 100, 164, 228), labelled above "oxygen family" and "fluorine family". Below them, two slots at y 292 hold Te and I. Right: `table` (x 420, y 110, columns 120, 110, 100): "Element | Atomic number | Mass"; "Te | 52 | 127.6"; "I | 53 | 126.9". Under it a verdict `text`.

**Body:**

Mendeleev found a problem near the bottom. Iodine (126.9) is lighter than tellurium (127.6), so in mass order iodine comes first. That puts iodine in the oxygen family. But iodine behaves like chlorine and bromine. Switch the order and watch.

In 1913 Henry Moseley found the true order: the <b>atomic number</b>, the number of protons. Tellurium has 52 and iodine 53. In number order, every element lands in its family.

**Callout (warn):** The modern periodic table is in order of atomic number, not mass. Mass order goes wrong in a few places, such as tellurium and iodine, argon and potassium, cobalt and nickel.

**Changes:** `− other tiles` · `~ two families slide into columns` · `+ tellurium and iodine` · `+ order toggle`

**Metrics:** known = 63 · len = 7 · gaps = 2 · order = mass (live: "mass" or "atomic number")

**Interaction:** `toggle`: order by "mass" / "atomic number" (start "mass"). With mass, I sits under Se and Te under Br (both tone `error`), verdict "Iodine in the oxygen family: wrong" (tone `error`). With atomic number, Te sits under Se and I under Br (tone `result`), verdict "Every element in its family" (tone `result`).

### Step 7 · The table today · insight

**Title:** The modern periodic table

**Scene:** The columns and table go. The full 18-column `periodicTable` (x 58, y 40, cell 38, cellH 36, f-block rows underneath, group and period numbers); noble gases tone `teal`; Ga and Ge highlighted. Under it: `text` "118 elements, in order of atomic number" (y 408).

**Body:**

Today's table has <b>118 elements</b> in order of atomic number. When the noble gases were found, from 1894 onwards, they did not break anything: they formed a whole new column at the right-hand edge.

The middle block holds the metals Mendeleev kept in separate rows, like iron and copper. Look for gallium and germanium, the gaps he left, under aluminium and silicon.

**Callout (concept):** Element 101 is named mendelevium, after him.

**Changes:** `− the two families and Te, I` · `+ the full modern periodic table` · `+ Ga and Ge highlighted`

**Metrics:** known = 118 · len = 18 · gaps = 0 · order = atomic number

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The big table shrinks to a small blank one at the left (x 30, y 90, cell 20) with Ga and Ge (tone `unknown`) and the noble gases (tone `teal`) coloured; under it `text` "Ga and Ge: the gaps, filled". Right: `panel` "Rules" (x 410, y 70, w 365): "Order the elements, wrap into rows", "Families fall into columns", "Leave gaps for missing elements", "Gaps predict new elements", "Order by atomic number, not mass".

**Body:**

<ul class="takeaways"><li>In order of mass, elements' properties <b>repeat</b>: wrap the list into rows and families fall into columns.</li><li>Down a family, masses go up in steps of about 16 near the top of the table: sodium (23.0) is halfway between lithium and potassium.</li><li>Mendeleev put each element in its family even if it meant <b>leaving a gap</b>.</li><li>His gaps predicted new elements; gallium and germanium were found with the properties he described.</li><li>The modern table is in order of <b>atomic number</b> (protons), which puts tellurium before iodine.</li></ul>

**Callout (next):** Next: how to read the table's rows and columns, and what they tell you about an atom's electrons.

**Changes:** `~ table shrinks` · `+ recap card`

**Metrics:** known = 118 · len = 18 · gaps = 0 · order = atomic number

## Recap

- In order of mass, properties repeat; wrapped into rows, families fall into columns.
- Down a family near the top, mass goes up in steps of about 16.
- Mendeleev left gaps rather than break a family.
- The gaps predicted gallium and germanium, which were found later.
- The modern table is in order of atomic number, not mass.

## Practice

1. Calcium is 40.1 and barium is 137.3. Strontium is in the same family, between them. Use the middle-member rule to estimate its mass. — **Answer:** 88.7 (the real value is 87.6) — _Why:_ $(40.1 + 137.3) \div 2 = 177.4 \div 2 = 88.7$.
2. Why did Mendeleev put arsenic under phosphorus and not under aluminium? — **Answer:** Because arsenic behaves like phosphorus — _Why:_ he grouped elements by how they behave, even if it meant leaving gaps.
3. Mendeleev predicted eka-aluminium would have a mass of about 68. Gallium's is 69.7. How far off was he? — **Answer:** 1.7 — _Why:_ $69.7 - 68 = 1.7$, close enough to recognise it.
4. Argon's mass is 39.9 and potassium's is 39.1. Which comes first in the modern table, and why? — **Answer:** Argon — _Why:_ argon has atomic number 18 and potassium 19; the table is in order of atomic number, not mass.
5. Chlorine is 35.5 and iodine is 126.9. Bromine is the family member between them. Estimate bromine's mass, and say whether the real value (79.9) fits the pattern. — **Answer:** 81.2; yes, close — _Why:_ $(35.5 + 126.9) \div 2 = 162.4 \div 2 = 81.2$, about 1 away from 79.9.

## Visuals needed

- `elementTile` (built from math-2d): a `rect` 50 × 50 with the symbol (`text`, size 20, bold) and the mass (`text`, size 14, muted); stable ids so tiles slide between layouts; dashed tile with "?" for a gap.
- `periodicTable`: full layout with f-block, `tones` for noble gases, `highlight` Ga and Ge; small blank version for the recap.
- `table`: predicted versus found; tellurium and iodine. `panel`: mass steps, recap.

## Next up

`groups-and-periods`: the table's columns (groups) and rows (periods) turn out to count an atom's outer electrons and its shells.
