---
id: sets-and-venn-diagrams
module: 11-statistics-and-probability
title: Sets and Venn diagrams
summary: Two overlapping circles solve puzzles about "and", "or" and "neither", and fix a classic probability mistake.
level: advanced
minutes: 9
requires: [probability-basics]
curricula:
  [
    CBSE 11 Sets,
    ICSE 8–9 Sets,
    IGCSE 0580 (sets,
    Venn diagrams),
    GCSE Higher (Venn probability),
    IB MYP 3–4,
    Common Core HSS-CP.A.1,
    HSS-CP.B.7
  ]
---

# Sets and Venn diagrams

## Why this matters

In a class of 30, 18 play cricket, 15 play football and 5 play neither. But $18 + 15 = 33$, more than the whole class! Something is being counted twice. Two overlapping circles show you exactly what, and the same picture fixes a common probability mistake.

## Goals

1. Know what a set and its elements are (ticks at step 2)
2. Draw two overlapping sets inside a universal set (ticks at step 3)
3. Use the overlap to find how many are in both (ticks at step 5)
4. Name the regions: intersection, union, complement (ticks at step 6)
5. Use the addition rule: P(A or B) = P(A) + P(B) − P(A and B) (ticks at step 7)

## Misconceptions this lesson fixes

- **P(A or B) = P(A) + P(B) always** → $\frac{18}{30} + \frac{15}{30} = \frac{33}{30}$, which is more than 1 and impossible; the 8 who play both were counted twice (step 7).
- **P(A and B) = P(A) + P(B)** → "and" is only the overlap, 8 people, so it can be no bigger than either set (step 8).
- **"Or" means one or the other but not both** → in maths, "A or B" includes people in both (step 6).

## Metrics (HUD)

| key     | label     | meaning                                   |
| ------- | --------- | ----------------------------------------- |
| both    | Both      | number in cricket and football            |
| either  | C or F    | number in cricket or football (or both)   |
| pEither | P(C or F) | probability a random student plays either |

## Storyboard

### Step 1 · The puzzle · problem

**Title:** How many play both?

**Scene:** 30 `counter`s (student icons) in a 5 × 6 block. `text` facts on the right: "Class: 30" · "Cricket: 18" · "Football: 15" · "Neither: 5" · "Both: ?" (tone `unknown`).

**Body:**

A class has 30 students. 18 play cricket. 15 play football. 5 play neither sport.

But $18 + 15 = 33$, which is more than 30. How can that be? And how many students play <b>both</b>?

**Changes:** `+ 30 student icons` · `+ facts list with "Both: ?"`

**Metrics:** both = ? · either = ? · pEither = ?

### Step 2 · Sets · explore

**Title:** A set is a collection

**Scene:** Students fade to faint. A small `group` ring with three items written inside: 2, 4, 6, labelled "A = {2, 4, 6}". Next to it, `text`: "4 ∈ A" (read "4 is in A").

**Body:**

A <b>set</b> is a collection of things, called its <b>elements</b>. You write a set with curly brackets: $A = \{2, 4, 6\}$ is the set of even numbers on a die.

The symbol $∈$ means "is an element of". So $4 ∈ A$ says "4 is in set A".

**Callout (concept):** The set of everything you are talking about is the <b>universal set</b>, written $ξ$ (or $U$ in many books). Here, the universal set is the whole class.

**Changes:** `+ example set A = {2, 4, 6}` · `~ students faded`

**Metrics:** both = ? · either = ? · pEither = ?

### Step 3 · Two circles · technique

**Title:** Draw the class as a Venn diagram

**Scene:** Example set fades. A `venn` diagram: a rectangle labelled "ξ: class (30)" containing two overlapping circles, "C: cricket" (left) and "F: football" (right). The overlap is shaded lightly with a "?" in it. The area outside both circles is labelled "neither".

**Body:**

A <b>Venn diagram</b> draws each set as a circle inside a rectangle that stands for the universal set.

The circles <b>overlap</b> because some students could be in both. Anyone outside both circles plays neither sport. Every student sits in exactly one region.

**Changes:** `− example set` · `+ Venn diagram with C and F overlapping inside the class rectangle`

**Metrics:** both = ? · either = ? · pEither = ?

### Step 4 · Count twice · predict

**Title:** Where did the extra 3 come from?

**Scene:** The 30 students animate into the Venn diagram: 5 stand outside both circles. The remaining 25 go inside the circles. The 18 cricket players get a red badge, the 15 football players a blue badge. A tally next to it: "Red badges 18 + blue badges 15 = 33 badges" · "Students inside circles: 25".

**Body:**

5 students play neither, so $30 − 5 = 25$ students play at least one sport. Give each cricket player a red badge and each football player a blue badge.

There are 33 badges but only 25 students wearing them. Some students must wear <b>two</b> badges.

**Changes:** `~ students move into the regions` · `+ badges and badge count`

**Metrics:** both = ? · either = 25 · pEither = ?

**Interaction:** `predict`: "How many students play both sports?" Choices: 8 (correct) · 3 · 13. Hints: 3 → "33 − 30 uses the whole class, but 5 play neither. Only 25 wear badges." · 13 → "Try 33 badges minus 25 students: each extra badge is one student with two."

### Step 5 · Fill the regions · derive

**Title:** Fill every region

**Scene:** `venn` regions fill with numbers one at a time: overlap "8", cricket only "10", football only "7", outside "5". `panel`: "Both: $33 − 25 = 8$" · "Cricket only: $18 − 8 = 10$" · "Football only: $15 − 8 = 7$" · "Check: $10 + 8 + 7 + 5 = 30$ ✓".

**Body:**

The 33 badges are on 25 students, so $33 − 25 = 8$ students have two badges: they play <b>both</b>.

Fill the middle first. Then cricket only is $18 − 8 = 10$ and football only is $15 − 8 = 7$. Check that every student is counted once: $10 + 8 + 7 + 5 = 30$.

**Callout (tip):** In Venn problems, always fill the overlap first, then work outwards.

**Changes:** `+ region counts 10, 8, 7, 5` · `+ panel`

**Metrics:** both = 8 · either = 25 · pEither = ?

### Step 6 · Name the regions · explore

**Title:** "And", "or" and "not"

**Scene:** The `venn` stays with counts. A `toggle` above it highlights one region set at a time, with its symbol and count:

- "C ∩ F" (overlap only): 8
- "C ∪ F" (both circles entirely): 25
- "C′" (everything outside the cricket circle): 12

**Body:**

The overlap is the <b>intersection</b>, $C ∩ F$, read "C and F": students in <b>both</b> sets. That is 8.

Everything inside either circle is the <b>union</b>, $C ∪ F$, read "C or F": students in at least one set, including those in both. That is 25. Everything outside C is the <b>complement</b>, $C′$, read "not C": $30 − 18 = 12$.

**Callout (warn):** In maths, "or" includes "both". "C or F" counts the 8 who play both sports too.

**Changes:** `+ toggle highlighting intersection, union and complement`

**Metrics:** both = 8 · either = 25 · pEither = ?

**Interaction:** `toggle`: C ∩ F / C ∪ F / C′; the matching region glows and its count shows.

### Step 7 · The addition rule · derive

**Title:** Probability of cricket OR football

**Scene:** One student is picked at random (a spotlight sweeps over the 30 icons). `panel`: "P(C) $= \frac{18}{30}$, P(F) $= \frac{15}{30}$, P(C ∩ F) $= \frac{8}{30}$" · "Adding P(C) + P(F) counts the overlap twice" · "P(C ∪ F) $= \frac{18}{30} + \frac{15}{30} − \frac{8}{30} = \frac{25}{30} = \frac{5}{6}$". On the `venn`, the C circle flashes, then the F circle, and the overlap shows "×2" before one copy is removed.

**Body:**

Pick a student at random. What is the chance they play cricket or football?

Adding $\frac{18}{30} + \frac{15}{30}$ gives $\frac{33}{30}$, more than 1, which is impossible. The overlap was counted twice, once in each circle. Take it away once: $\frac{18}{30} + \frac{15}{30} − \frac{8}{30} = \frac{25}{30} = \frac{5}{6}$.

**Callout (concept):** <b>Addition rule:</b> P(A ∪ B) = P(A) + P(B) − P(A ∩ B). If A and B cannot both happen, the overlap is empty, and P(A ∪ B) = P(A) + P(B). Such events are called <b>mutually exclusive</b>.

**Changes:** `+ random pick` · `+ panel deriving the addition rule` · `~ overlap shown counted twice, then once`

**Metrics:** both = 8 · either = 25 · pEither = $\frac{5}{6}$

### Step 8 · And is not add · insight

**Title:** What about cricket AND football?

**Scene:** The overlap region glows alone. Beside it, a crossed-out line: "P(C and F) = $\frac{18}{30} + \frac{15}{30}$ ✗". Correct line: "P(C ∩ F) $= \frac{8}{30} = \frac{4}{15}$ ✓". A small bar comparison: P(C) $= 0.6$, P(F) $= 0.5$, P(C ∩ F) $≈ 0.27$.

**Body:**

Some people think "and" means "add". But "cricket <b>and</b> football" means the students in <b>both</b> circles: only the overlap, 8 students. So P(C ∩ F) $= \frac{8}{30} = \frac{4}{15}$.

"Both" is a stricter condition than either one alone, so its probability can be <b>no bigger</b> than either of them. Here it is much smaller.

**Callout (warn):** Never add to find P(A and B). "And" is the overlap; it can be at most as big as the smaller set.

**Changes:** `+ overlap highlighted with right and wrong calculations`

**Metrics:** both = 8 · either = 25 · pEither = $\frac{5}{6}$

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The filled `venn` (10, 8, 7, 5) with labels ∩, ∪ and ′. `text` tone `result`: "Both = 8 · P(C ∪ F) = 5/6".

**Body:**

- A <b>set</b> is a collection of elements; $ξ$ is the universal set.
- $A ∩ B$ (and) is the overlap; $A ∪ B$ (or) is everything in either; $A′$ (not) is everything outside A.
- Fill a Venn diagram from the overlap outwards, then check the total.
- P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- "And" is the overlap. It is never found by adding.

**Callout (next):** Next: what happens when one thing happens <b>after</b> another, like two coin flips? Probability trees.

**Changes:** `− panel and calculations`

**Metrics:** both = 8 · either = 25 · pEither = $\frac{5}{6}$

## Recap

- A set is a collection of elements, written in curly brackets; $∈$ means "is an element of".
- Intersection $A ∩ B$ = in both; union $A ∪ B$ = in at least one; complement $A′$ = not in A.
- Venn diagrams: fill the overlap first, then each "only" region, then "neither".
- Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B); for mutually exclusive events, the overlap is 0.
- P(A and B) is the overlap; never find it by adding P(A) + P(B).

## Practice

1. $A = \{1, 2, 3, 4\}$ and $B = \{3, 4, 5\}$. Find $A ∩ B$. — **Answer:** $\{3, 4\}$ — _Why:_ 3 and 4 are the only elements in both sets.
2. With the same sets, find $A ∪ B$. — **Answer:** $\{1, 2, 3, 4, 5\}$ — _Why:_ every element in either set, each listed once.
3. In a group of 40, 25 like tea, 20 like coffee and 10 like both. How many like neither? — **Answer:** 5 — _Why:_ tea or coffee $= 25 + 20 − 10 = 35$, and $40 − 35 = 5$.
4. P(A) = 0.5, P(B) = 0.4 and P(A ∩ B) = 0.2. Find P(A ∪ B). — **Answer:** 0.7 — _Why:_ $0.5 + 0.4 − 0.2 = 0.7$.
5. Roll a fair die. A = "even number", B = "greater than 3". Find P(A or B). — **Answer:** $\frac{2}{3}$ — _Why:_ A = {2, 4, 6}, B = {4, 5, 6}, A ∪ B = {2, 4, 5, 6}: 4 of 6 outcomes; check: $\frac{3}{6} + \frac{3}{6} − \frac{2}{6} = \frac{4}{6}$.

## Visuals needed

- `venn`: 2 overlapping circles inside a labelled rectangle; regions take numeric labels or icons; any region or combination can be highlighted (∩, ∪, complement); counters can animate into regions.
- `group`: ring around a small listed set.
- `counter`: student icons with up to two coloured badges.
- `toggle` over region highlights.
- `panel`: counting and addition-rule working, with a "counted twice" overlap animation.

## Next up

`probability-trees`: from one pick to two picks in a row, using branches and multiplication.
