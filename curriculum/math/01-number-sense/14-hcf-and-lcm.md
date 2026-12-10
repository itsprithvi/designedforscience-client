---
id: hcf-and-lcm
module: 01-number-sense
title: HCF and LCM: Venn diagrams and gears
summary: Put two prime recipes in a Venn diagram: the overlap gives the biggest shared factor, the whole picture gives the first shared multiple.
level: beginner
minutes: 9
requires: [prime-factorisation]
curricula: [CBSE 6, CBSE 10, ICSE 6, ICSE 7, Cambridge Lower Secondary 8, IGCSE, IB MYP 2, Common Core 6.NS.4]
---

# HCF and LCM: Venn diagrams and gears

## Why this matters

A floor is 12 units long and 18 units wide, and you want the biggest square tiles that fit with no cutting. Two meshing gears have 12 and 18 teeth: after how many clicks do their marked teeth meet again? One puzzle asks for the biggest shared factor, the other for the smallest shared multiple. In this lesson one picture answers both.

## Goals

1. Find the HCF of two numbers from their common factors (ticks at step 2)
2. Read the HCF from the overlap of a prime-factor Venn diagram, and explain why (ticks at step 4)
3. Read the LCM from the whole Venn diagram, and explain why (ticks at step 6)
4. Know when a problem needs the HCF and when it needs the LCM (ticks at step 9)

## Misconceptions this lesson fixes

- **"The LCM is the two numbers multiplied"** → $12 \times 18 = 216$, but the gears line up after 36; multiplying counts the shared primes twice (step 8).
- **Mixing up HCF and LCM** → the HCF is never bigger than the smaller number; the LCM is never smaller than the bigger number (step 9).
- **Overlap means "primes that appear in both, every copy"** → the overlap holds only as many copies as both numbers have (step 3).

## Metrics (HUD)

| key | label  | meaning                |
| --- | ------ | ---------------------- |
| a   | First  | the first number       |
| b   | Second | the second number      |
| hcf | HCF    | highest common factor  |
| lcm | LCM    | lowest common multiple |

## Storyboard

### Step 1 · The question · problem

**Title:** Biggest square tile? First time the gears line up?

**Scene:** Left: `grid` floor 12 × 18 (unit squares faint), label "biggest square tile = ?". Right: two meshing gears (new `gear` entity): small gear 12 teeth, large gear 18 teeth, each with one red marked tooth, the two marks touching. Label "clicks until the marks meet again = ?". Both labels tone unknown.

**Body:**

Puzzle 1: a floor is 12 units by 18 units. What is the <b>biggest square tile</b> that covers it exactly, with no cutting?

Puzzle 2: two gears with 12 and 18 teeth turn together. Their red teeth touch now. After how many clicks (teeth passing) do they touch again?

**Changes:** `+ 12 × 18 floor` · `+ two gears with marked teeth` · `+ two questions`

**Metrics:** a = 12 · b = 18 · hcf = ? · lcm = ?

### Step 2 · Shared factors · explore

**Title:** The tile side must divide both 12 and 18

**Scene:** Gears dimmed. Two rows of factor chips: "12: 1, 2, 3, 4, 6, 12" and "18: 1, 2, 3, 6, 9, 18". Shared chips 1, 2, 3, 6 glow; 6 glows brightest. The floor fills with 6 × 6 tiles: 2 rows of 3 tiles.

**Body:**

A square tile of side 4 fits along 12, but not along 18. The side must be a factor of 12 <b>and</b> of 18: a <b>common factor</b>. Those are 1, 2, 3 and 6.

The biggest is 6. Six-unit tiles cover the floor in 2 rows of 3. The biggest common factor is called the <b>HCF</b>, the highest common factor (also called GCD or GCF: greatest common divisor or factor).

**Changes:** `+ factor chips of 12 and 18` · `~ shared chips glow` · `+ 6 × 6 tiles on the floor`

**Metrics:** a = 12 · b = 18 · hcf = 6 · lcm = ?

### Step 3 · Venn diagram · explore

**Title:** Put both prime recipes in one picture

**Scene:** Factor chips removed. `venn` with two circles: left "12", right "18". Prime chips: 12 = 2 × 2 × 3, 18 = 2 × 3 × 3. A shared 2 and a shared 3 slide into the overlap. Left-only region: one 2. Right-only region: one 3.

**Body:**

From factor trees: $12 = 2 \times 2 \times 3$ and $18 = 2 \times 3 \times 3$.

Match up the primes they share. Both have <b>one 2</b> and <b>one 3</b> in common, so those go in the overlap. 12 has an extra 2 left over. 18 has an extra 3 left over.

**Callout (tip):** 12 has two 2s but 18 has only one, so only one 2 is shared. The overlap never holds more copies than either number has.

**Changes:** `− factor chips` · `+ Venn of prime factors`

**Metrics:** a = 12 · b = 18 · hcf = 6 · lcm = ?

### Step 4 · HCF from the overlap · derive

**Title:** Why the overlap multiplies to the HCF

**Scene:** The overlap region glows; its chips multiply: "2 × 3 = 6" (tone result). The floor's 6 × 6 tile pulses in sync.

**Body:**

A common factor is built only from bricks that <b>both</b> numbers have, so it uses bricks from the overlap. The biggest one uses <b>all</b> of them.

The overlap holds 2 and 3, so the HCF is $2 \times 3 = 6$. That matches the tiles.

**Changes:** `~ overlap glows and multiplies to 6`

**Metrics:** a = 12 · b = 18 · hcf = 6 · lcm = ?

### Step 5 · The gears · explore

**Title:** The marks meet at a common multiple

**Scene:** Gears brighten and turn click by click. A counter of clicks runs. Two `numberLine`s 0–36: jumps of 12 (small gear's mark comes back at 12, 24, 36) and jumps of 18 (18, 36). At 36 both marks touch again; the gears freeze. Labels: "small gear: 3 turns", "large gear: 2 turns".

**Body:**

The small gear's mark comes back every 12 clicks: 12, 24, 36… The large gear's mark comes back every 18 clicks: 18, 36…

Both are back together at <b>36</b>, the first <b>common multiple</b>. This is the <b>LCM</b>, the lowest common multiple. The small gear has turned 3 times, the large one twice.

**Changes:** `~ gears turn 36 clicks` · `+ two number lines of multiples`

**Metrics:** a = 12 · b = 18 · hcf = 6 · lcm = 36

### Step 6 · LCM from the whole Venn · derive

**Title:** Why the whole picture multiplies to the LCM

**Scene:** Back to the `venn`. All three regions glow: "2 (only 12) × 2 × 3 (shared) × 3 (only 18) = 36" (tone result). Then the left circle's chips glow alone: "contains 2 × 2 × 3 = 12 ✓", then the right: "contains 2 × 3 × 3 = 18 ✓".

**Body:**

A common multiple must contain all the bricks of 12 <b>and</b> all the bricks of 18. The shared bricks can do both jobs, so you need them only once.

So the smallest common multiple uses everything in the diagram, once each: $2 \times 2 \times 3 \times 3 = 36$. It contains 12 ($36 = 12 \times 3$) and 18 ($36 = 18 \times 2$).

**Changes:** `~ all Venn regions multiply to 36`

**Metrics:** a = 12 · b = 18 · hcf = 6 · lcm = 36

### Step 7 · Try 8 and 12 · predict

**Title:** What is the LCM of 8 and 12?

**Scene:** New `venn`: 8 = 2 × 2 × 2 and 12 = 2 × 2 × 3. Overlap: 2, 2. 8-only: 2. 12-only: 3. On reveal: "HCF = 2 × 2 = 4", "LCM = 2 × 2 × 2 × 3 = 24".

**Body:**

$8 = 2 \times 2 \times 2$ and $12 = 2 \times 2 \times 3$. They share two 2s. 8 has one more 2; 12 has a 3.

HCF: the overlap, $2 \times 2 = 4$. LCM: everything, $2 \times 2 \times 2 \times 3 = 24$. Check: 24 is $8 \times 3$ and $12 \times 2$.

**Changes:** `~ Venn for 8 and 12`

**Metrics:** a = 8 · b = 12 · hcf = 4 · lcm = 24

**Interaction:** `predict`: "What is the LCM of 8 and 12?" Choices: 96 · 48 · 24. Correct: 24. Hints: 96 → "That is 8 × 12, which counts the shared 2 × 2 twice." · 48 → "48 is a common multiple, but is there a smaller one? Try 24."

### Step 8 · Not the product · insight

**Title:** Multiplying the two numbers counts the overlap twice

**Scene:** Back to 12 and 18. `text`: "12 × 18 = 216" with the overlap chips shown doubled (two copies of 2 × 3). Then the split: "216 = 36 × 6 = LCM × HCF". The gears show the marks also meet at 216 clicks, but long after 36.

**Body:**

It is tempting to say the LCM of 12 and 18 is $12 \times 18 = 216$. That is a common multiple, but not the lowest. The gears line up at 36, long before 216.

Multiplying uses the left circle and the right circle, so the overlap gets counted <b>twice</b>. That is why $12 \times 18 = 216 = 36 \times 6$: LCM × HCF.

**Callout (warn):** The LCM is the product only when the two numbers share no prime at all (HCF = 1), like 4 and 9 (LCM 36).

**Changes:** `~ back to 12 and 18` · `+ product with doubled overlap`

**Metrics:** a = 12 · b = 18 · hcf = 6 · lcm = 36

### Step 9 · Which one? · technique

**Title:** Splitting up or lining up?

**Scene:** Two cards. "HCF: cut or share into the biggest equal pieces" with the floor tiles, ribbons cut into equal lengths, sweets packed into identical bags. "LCM: wait for things to line up again" with the gears, two buses leaving a stop, two flashing lights. Under each: "HCF ≤ smaller number", "LCM ≥ bigger number".

**Body:**

Ask what the problem is doing. If it <b>splits things into the biggest equal parts</b>, you want the HCF. It can't be bigger than the smaller number.

If it waits for <b>repeating things to line up again</b>, you want the LCM. It can't be smaller than the bigger number.

**Changes:** `− Venn` · `+ HCF and LCM situation cards`

**Metrics:** a = 12 · b = 18 · hcf = 6 · lcm = 36

**Interaction:** `toggle`: four short word problems (tiles, buses, ribbons, lights); the learner flips each to HCF or LCM and gets a ✓ or a one-line hint.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The Venn of 12 and 18 with "HCF = overlap = 6" and "LCM = everything = 36", the tiled floor and the stopped gears beside it.

**Body:**

- HCF (or GCD/GCF): the biggest number that divides both.
- LCM: the smallest number that both divide into.
- Put the prime factors in a Venn diagram. HCF = multiply the overlap. LCM = multiply everything, once each.
- HCF × LCM = the two numbers multiplied.
- Splitting into equal parts → HCF. Lining up again → LCM.

**Callout (next):** Next: rounding and estimating, for when an exact answer is more than you need.

**Changes:** `~ summary view`

**Metrics:** a = 12 · b = 18 · hcf = 6 · lcm = 36

## Recap

- HCF = product of the primes in the overlap.
- LCM = product of every prime in the diagram, shared ones counted once.
- HCF × LCM = first number × second number.
- HCF for "biggest equal parts", LCM for "line up again".

## Practice

1. Find the HCF of 15 and 20. — **Answer:** 5 — _Why:_ $15 = 3 \times 5$, $20 = 2 \times 2 \times 5$; the overlap is 5.
2. Find the LCM of 4 and 6. — **Answer:** 12 — _Why:_ $4 = 2 \times 2$, $6 = 2 \times 3$; everything once: $2 \times 2 \times 3 = 12$.
3. Find the HCF and LCM of 24 and 36. — **Answer:** HCF 12, LCM 72 — _Why:_ $24 = 2 \times 2 \times 2 \times 3$, $36 = 2 \times 2 \times 3 \times 3$; overlap $2 \times 2 \times 3 = 12$; everything $2 \times 2 \times 2 \times 3 \times 3 = 72$.
4. The HCF of 36 and 60 is 12. Use this to find their LCM. — **Answer:** 180 — _Why:_ HCF × LCM = $36 \times 60 = 2160$, so LCM $= 2160 \div 12 = 180$.
5. One bus leaves a stop every 15 minutes, another every 20 minutes. Both leave at 8:00 am. When do they next leave together, and how many times has each bus left after 8:00, counting that one? — **Answer:** 9:00 am; the 15-minute bus 4 times, the 20-minute bus 3 times — _Why:_ LCM of 15 and 20 is $2 \times 2 \times 3 \times 5 = 60$ minutes; $60 \div 15 = 4$ and $60 \div 20 = 3$.

## Visuals needed

- `venn`: two circles holding prime chips; chips slide into left-only / overlap / right-only regions; a region can glow and show its product.
- `grid`: 12 × 18 floor that fills with square tiles of a chosen side.
- `numberLine`, `jump`: multiples of each number with the first shared landing highlighted.
- **New** `gear`: a gear with N teeth and one marked tooth; two gears mesh and turn by a given number of clicks (teeth), with a click counter and turn counts.
- `toggle` cards for HCF / LCM word problems.

## Next up

`rounding-and-estimation`: rounding to the nearest ten, hundred or thousand on the number line, and quick estimates to check any calculation.
