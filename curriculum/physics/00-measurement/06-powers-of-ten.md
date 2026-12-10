---
id: powers-of-ten
module: 00-measurement
title: 'Powers of ten: from atoms to galaxies'
summary: An atom and our galaxy are 31 steps of × 10 apart. Count in steps of ten to write, picture and compare any size in the universe.
level: beginner
minutes: 9
requires: [si-units]
curricula: [CBSE 8, CBSE 11, ICSE 9, TN 9, IGCSE]
---

# Powers of ten: from atoms to galaxies

## Why this matters

Physics deals with atoms far too small to see and galaxies far too big to picture. On an ordinary ruler they can't share a page, and their sizes have so many zeros that nobody can count them. Powers of ten fix both problems: one small number tells you how big something is, and comparing two sizes becomes counting steps.

## Goals

1. Read and write powers of ten, positive and negative (ticks at step 2)
2. Round a size to its nearest power of ten, its order of magnitude (ticks at step 4)
3. Compare two sizes by counting steps of × 10 (ticks at step 6)
4. Link the prefixes nano, micro, milli, kilo, mega and giga to powers of ten (ticks at step 8)

## Misconceptions this lesson fixes

- **$10^{-3}$ is a negative number** → it is 0.001, small but above zero; the minus sign means "divide by 10" (step 2).
- **You can compare 12,700 km with 6 mm by dividing 12,700 by 6** → the units must match first; the answer is a million times bigger than that (step 5).
- **9 steps on the ladder means 9 times bigger** → each step is × 10, so 9 steps is $10^9$ times, a billion (steps 5–6).
- **The halfway point between 0.001 and 0.01 is 0.005** → in steps of × 10, 0.006 is already much nearer 0.01 (step 4).
- **M and m are the same prefix** → mega and milli are $10^9$ times apart (step 8).

## Metrics (HUD)

| key   | label                | meaning                                  |
| ----- | -------------------- | ---------------------------------------- |
| thing | Looking at           | the object or comparison on the stage    |
| size  | Real value           | its real size (or how many times bigger) |
| power | Nearest power of ten | its order of magnitude                   |

Sizes used (rounded real values) and their nearest powers of ten, checked with $\log_{10}$: hydrogen atom 0.0000000001 m ($-10.0$ → $10^{-10}$); flu virus 100 nm $= 10^{-7}$ m; hair width 0.1 mm $= 10^{-4}$ m; ant 6 mm $= 0.006$ m ($-2.22$ → $10^{-2}$); you 1.5 m ($0.18$ → $10^0$); football pitch 105 m ($2.02$ → $10^2$); Mount Everest 8,849 m ($3.95$ → $10^4$); Earth 12,700 km $= 1.27 \times 10^7$ m ($7.10$ → $10^7$); Sun 1,390,000 km $= 1.39 \times 10^9$ m ($9.14$ → $10^9$); Earth to Sun 150 million km $= 1.5 \times 10^{11}$ m ($11.18$ → $10^{11}$); Neptune's orbit, across, 9 billion km $= 9 \times 10^{12}$ m ($12.95$ → $10^{13}$); distance to Sirius 8.6 light-years $= 8.1 \times 10^{16}$ m ($16.91$ → $10^{17}$); Milky Way 100,000 light-years $= 9.5 \times 10^{20}$ m ($20.98$ → $10^{21}$). None of these sits near a halfway point, so every rounding rule gives the same power. Comparisons: Earth ÷ ant $= 12{,}700{,}000 \div 0.006 = 2{,}116{,}666{,}667 \approx 2.1 \times 10^9$ (9 steps); you ÷ atom $= 1.5 \times 10^{10}$ (10 steps); Earth ÷ you $= 8.5 \times 10^6$ ($\log 6.93$, 7 steps); Milky Way ÷ Earth $= 7.5 \times 10^{13}$ ($\log 13.87$, 14 steps); atom to Milky Way: $21 - (-10) = 31$ steps.

## Storyboard

### Step 1 · Too big, too small · problem

**Title:** How do you compare an ant with the Earth?

**Scene:** Top left: a `numberLine` (x 60–500, y 130) from 0 to 14,000 km, ticks every 2,000 km, labelled only "0", "6,000 km" and "12,000 km". A `dot` at 12,700 km labelled "Earth" above it. At 0, a small accent `dot` and `text` "ant and you: squashed at 0" above-left. Top right: `text` "Earth is how many times" / "longer than an ant?" and a big "? times" (tone `unknown`). Below, a `table` (x 70–730, y 220) "Thing | Size": "an ant | 6 mm = 0.006 m", "the Earth (across) | 12,700 km = 12,700,000 m", "a hydrogen atom | 0.0000000001 m", "our galaxy, the Milky Way | 950,000,000,000,000,000,000 m".

**Body:**

An ant is about 6 mm long. The Earth is about 12,700 km across. On a ruler long enough for the Earth, the ant and you are both squashed into the 0 mark.

It gets worse. An atom is 0.0000000001 m across, and our galaxy is a number with 21 digits. <b>How can you write, picture and compare sizes this different?</b>

**Callout (concept):** Physics needs all of these sizes: atoms for chemistry and electricity, the Earth for gravity, galaxies for the story of the universe.

**Changes:** `+ a ruler from 0 to 14,000 km` · `+ table of four sizes` · `+ the question`

**Metrics:** thing = Earth · size = 12,700,000 m · power = ?

### Step 2 · Steps of × 10 · derive

**Title:** A power of ten counts steps of × 10

**Scene:** The ruler, table and question go. Seven `card`s in a row (y 190, x 100–700): "0.001", "0.01", "0.1", "1" (accent), "10", "100", "1000". Curved arrows (`jump`) above, each from one card to the next, labelled "× 10". Under each card its power: $10^{-3}$, $10^{-2}$, $10^{-1}$, $10^{0}$, $10^{1}$, $10^{2}$, $10^{3}$. Below: `text` "$10^3 = 10 \times 10 \times 10 = 1000$" and "$10^{-3} = 1 \div 10 \div 10 \div 10 = 0.001$".

**Body:**

Start at 1 and multiply by 10 three times: 10, 100, 1000. We write 1000 as $10^3$, "ten to the power 3". The small 3 counts the <b>steps of × 10</b>. For big numbers it is also the number of zeros.

Now go the other way: divide 1 by 10 three times to reach 0.001. That is $10^{-3}$. The minus sign means the steps go down, dividing by 10. And $10^0$ is 1 itself: zero steps.

**Callout (warn):** $10^{-3}$ is not a negative number. It is 0.001: tiny, but still bigger than zero. The minus sign means "divide by 10", not "below zero".

**Changes:** `− ruler, table and question` · `+ cards from 0.001 to 1000, joined by × 10 arrows` · `+ the power under each card`

**Metrics:** thing = Earth · size = 12,700,000 m · power = ?

### Step 3 · The ladder of sizes · explore

**Title:** Zoom out in steps of ten

**Scene:** The cards go. Across the bottom, a ladder of sizes: a long `segment` (x 60–740, y 350) with one tick for every power of ten from $10^{-10}$ m to $10^{21}$ m (32 ticks, 21.9 units apart), labelled $10^{-10}$, $10^{-5}$, $10^{0}$, $10^{5}$, $10^{10}$, $10^{15}$, $10^{20}$ underneath, and `text` "each tick is one step of × 10 (sizes in metres)" below. Small grey `counter`s on the ladder mark 13 things; the chosen one is bigger and in tone `result`. A `jump` arrow runs along the ladder from $10^0$ (1 m) to the chosen thing. Above: the thing's name (big), "Real size: …", "Nearest power of ten: $10^{k}$ m = … m" and "From 1 m: k steps of × 10 up (or down)".

| slider | thing                    | real size            | nearest power |
| ------ | ------------------------ | -------------------- | ------------- |
| −10    | a hydrogen atom          | 0.0000000001 m       | $10^{-10}$ m  |
| −7     | a flu virus              | 100 nm (0.0000001 m) | $10^{-7}$ m   |
| −4     | the width of a hair      | 0.1 mm (0.0001 m)    | $10^{-4}$ m   |
| −2     | an ant                   | 6 mm (0.006 m)       | $10^{-2}$ m   |
| 0      | you                      | 1.5 m                | $10^{0}$ m    |
| 2      | a football pitch         | 105 m                | $10^{2}$ m    |
| 4      | Mount Everest (height)   | 8,849 m              | $10^{4}$ m    |
| 7      | the Earth (across)       | 12,700 km            | $10^{7}$ m    |
| 9      | the Sun (across)         | 1,390,000 km         | $10^{9}$ m    |
| 11     | the Earth to the Sun     | 150 million km       | $10^{11}$ m   |
| 13     | Neptune's orbit (across) | 9 billion km         | $10^{13}$ m   |
| 17     | the distance to Sirius   | 8.6 light-years      | $10^{17}$ m   |
| 21     | the Milky Way (across)   | 100,000 light-years  | $10^{21}$ m   |

**Body:**

Here is a ruler that works for everything. Each tick is <b>ten times</b> the one before it, so the whole universe fits on one line.

Drag the slider from the atom to the Milky Way. Watch the power: it counts the steps of × 10 from 1 m.

**Callout (tip):** A light-year is the distance light travels in one year: about 9,500,000,000,000 km. Astronomers use it because kilometres get too long.

**Changes:** `− cards` · `+ the ladder of sizes, from atom to galaxy` · `+ slider to pick a thing`

**Metrics:** thing = you · size = 1.5 m · power = 10⁰ m (live: atom → 0.0000000001 m · 10⁻¹⁰ m; Earth → 12,700,000 m · 10⁷ m; Milky Way → 950,000,000,000,000,000,000 m · 10²¹ m)

**Interaction:** `slider`: power of ten, −10 to 21, snapping to the 13 things in the table (starts at 0, you). The name, size lines, highlighted counter, jump arrow and metrics update live.

### Step 4 · Nearest power · technique

**Title:** Round to the nearest power of ten

**Scene:** The ladder goes. Two zoomed pieces of the ladder, each one step long (`segment`, x 200–600), with small ticks inside at 2, 3, … 9 times the left end, spaced as they really sit in steps of × 10, and a dashed "halfway" tick in the middle. Top piece (y 120): ends $10^{-3}$ m and $10^{-2}$ m; the ant (`counter`, tone `result`) at 0.006 m, labelled "ant, 0.006 m", near the right end. `text` under it: "nearer $10^{-2}$ m". Bottom piece (y 280): ends $10^{7}$ m and $10^{8}$ m; the Earth at 12,700,000 m, labelled "Earth, 12,700,000 m", near the left end. `text` under it: "nearer $10^{7}$ m".

**Body:**

Most sizes fall between two powers of ten. The ant, 0.006 m, sits between $10^{-3}$ m (0.001 m) and $10^{-2}$ m (0.01 m). From 0.001 you multiply by 6 to reach 0.006, but from 0.006 you multiply by less than 2 to reach 0.01. So it is <b>nearer $10^{-2}$ m</b>.

The size rounded to the nearest power of ten is called its <b>order of magnitude</b>. The Earth, 12,700,000 m, has order of magnitude $10^7$ m.

**Callout (concept):** You may also see 12,700,000 m written as $1.27 \times 10^7$ m. This is called standard form, or scientific notation.

**Changes:** `− the full ladder` · `+ two zoomed steps: ant near 10⁻² m, Earth near 10⁷ m`

**Metrics:** thing = Earth · size = 12,700,000 m · power = 10⁷ m

### Step 5 · Earth vs ant · predict

**Title:** How many times longer is the Earth?

**Scene:** The zoomed pieces go and the ladder returns, labelled only at $10^{-2}$, $10^{0}$ and $10^{7}$, with "ant" and "Earth" under their powers. The ant and Earth counters are highlighted. Top: `text` "The Earth is about how many" / "times longer than an ant?" and a big "? times" (tone `unknown`). After the reveal: a `jump` from the ant to the Earth labelled "9 steps of × 10", the big text becomes "about 2,100,000,000 times" (tone `result`), and a check line "12,700,000 m ÷ 0.006 m ≈ 2,100,000,000" appears.

**Body:**

The ant is about $10^{-2}$ m long and the Earth is about $10^{7}$ m across. Roughly how many times longer is the Earth?

After the reveal:

From $10^{-2}$ to $10^{7}$ is <b>9 steps of × 10</b>, so the Earth is about $10^9$ times longer: a billion (1,000,000,000).

Check with the real numbers, both in metres: 12,700,000 m ÷ 0.006 m ≈ 2,100,000,000. About 2 billion, the same size of answer.

**Changes:** `− zoomed steps` · `+ the ladder, with the ant and the Earth` · `~ (after you answer) a 9-step arrow and the answer`

**Metrics:** thing = Earth ÷ ant · size = ? · power = ? (after the answer: 2,100,000,000 · 10⁹)

**Interaction:** `predict`: "The Earth is about … times longer than an ant." Choices: (a) "about 2,000 times (12,700 ÷ 6)" (b) "about 2 million times" (c) "about 2 billion times" ✔ (d) "about 9 times: they are 9 steps apart". Hint for (a): "12,700 is in kilometres and 6 is in millimetres. Change both to metres before you divide." Hint for (b): "Close, but change the ant to metres too: 6 mm is 0.006 m." Hint for (d): "Each step multiplies by 10, so 9 steps is 10 × 10 × … nine times, not 9."

### Step 6 · Count the steps · derive

**Title:** To compare, subtract the powers

**Scene:** As the step 5 answer, but the single arrow splits into two `jump`s: ant to 1 m labelled "2 steps", and 1 m to the Earth labelled "7 steps". Top left: `text` "Up from the ant: 2 steps to 1 m," / "then 7 more steps to the Earth." Top right: a `panel` "Comparing": "$10^{7} \div 10^{-2}$", "$= 10^{\,7 - (-2)}$", "$= 10^{9}$".

**Body:**

Count the steps on the ladder. From the ant, 2 steps of × 10 take you up to 1 m. Then 7 more take you to the Earth. That is 2 + 7 = 9 steps.

In symbols: $10^{7} \div 10^{-2} = 10^{7 - (-2)} = 10^{9}$. To compare two powers of ten, <b>subtract the powers</b>: it counts the steps between them.

**Callout (insight):** Every step multiplies by 10, so adding steps multiplies the sizes. 9 steps is $10 \times 10 \times \dots$ (nine tens) $= 10^9$.

**Changes:** `~ one arrow → two arrows: 2 steps + 7 steps` · `+ "Comparing" working`

**Metrics:** thing = Earth ÷ ant · size = 2,100,000,000 · power = 10⁹

### Step 7 · Famous gaps · explore

**Title:** How far apart are they?

**Scene:** The panel and text go. The ladder stays, labelled only at the two ends of the chosen gap (and the names under them). A `jump` joins the two things, labelled with the number of steps. Above: the gap's name (big), "The bigger one is about $10^{n}$ times bigger", and a check line with the real numbers. A `toggle` picks the gap:

- **Atom → you:** −10 to 0, "10 steps". Check: "1.5 m ÷ 0.0000000001 m = 15,000,000,000".
- **You → Earth:** 0 to 7, "7 steps". Check: "12,700,000 m ÷ 1.5 m ≈ 8,500,000".
- **Earth → galaxy:** 7 to 21, "14 steps". Check: "950,000,000,000,000,000,000 m ÷ 12,700,000 m ≈ 75,000,000,000,000".

**Body:**

Switch between three famous gaps. In each, count the steps, then check with the real sizes.

You are about $10^{10}$ times bigger than an atom. The Earth is about $10^7$ times bigger than you. The Milky Way is about $10^{14}$ times bigger than the Earth.

**Callout (insight):** From an atom to the whole galaxy is 31 steps of × 10. Ten of those steps take you from an atom to yourself.

**Changes:** `− the working` · `+ three gaps to switch between`

**Metrics:** thing = atom → you · size = 15,000,000,000 · power = 10¹⁰ (you → Earth: 8,500,000 · 10⁷; Earth → galaxy: 75,000,000,000,000 · 10¹⁴)

**Interaction:** `toggle`: "Atom → you", "You → Earth", "Earth → galaxy". The jump, the labels, the text and the metrics update.

### Step 8 · Prefixes · insight

**Title:** Kilo, milli, nano: powers of ten with names

**Scene:** The toggle text goes. The ladder stays; above it, prefix names at every third tick: "nano" ($10^{-9}$), "micro" ($10^{-6}$), "milli" ($10^{-3}$), "metre" ($10^{0}$), "kilo" ($10^{3}$), "mega" ($10^{6}$), "giga" ($10^{9}$), with their powers underneath. Top: a `table` "Prefix | Symbol | Power | Example": "giga | G | 10⁹ | 1 Gm = 1,000,000,000 m", "mega | M | 10⁶ | 1 Mm = 1,000,000 m", "kilo | k | 10³ | 1 km = 1000 m", "milli | m | 10⁻³ | 1 mm = 0.001 m", "micro | µ | 10⁻⁶ | 1 µm = 0.000001 m", "nano | n | 10⁻⁹ | 1 nm = 0.000000001 m".

**Body:**

You already know two of these: 1 km = 1000 m and 1 mm = 0.001 m. So <b>kilo means $10^3$ and milli means $10^{-3}$</b>. Each prefix is a power of ten with a name.

The common prefixes sit three steps apart on the ladder. The flu virus, 100 nm, is $100 \times 10^{-9}$ m $= 10^{-7}$ m: exactly where it sits on the ladder.

**Callout (tip):** Write the capital and small letters carefully. M (mega) and m (milli) are $10^{9}$ times apart.

**Changes:** `− gap text` · `+ prefix names on the ladder` · `+ table of prefixes`

**Metrics:** thing = flu virus · size = 100 nm · power = 10⁻⁷ m

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The ladder with its $10^{-10}$ … $10^{20}$ labels, and a `panel` of rules above it.

**Body:**

- $10^{n}$ means <b>n steps of × 10</b> from 1. $10^{3} = 1000$.
- A <b>negative power</b> means steps of ÷ 10: $10^{-3} = 0.001$, still above zero.
- The <b>order of magnitude</b> is the size rounded to the nearest power of ten: Earth ≈ $10^7$ m.
- To compare two sizes, <b>subtract the powers</b>: ant to Earth is 9 steps, about $10^9$ times.
- Prefixes are powers of ten: kilo $10^3$, milli $10^{-3}$, micro $10^{-6}$, nano $10^{-9}$.

**Callout (next):** Next: no measurement is exact. How sure can you be about a reading, and how do you show it?

**Changes:** `− prefixes and table` · `+ recap card`

**Metrics:** thing = Earth · size = 12,700,000 m · power = 10⁷ m

## Recap

- $10^n$ = n steps of × 10 from 1; $10^{-n}$ = n steps of ÷ 10.
- A negative power of ten is a small positive number.
- Order of magnitude = the nearest power of ten.
- Comparing two sizes: subtract the powers to count the steps.
- Prefixes: giga $10^9$, mega $10^6$, kilo $10^3$, milli $10^{-3}$, micro $10^{-6}$, nano $10^{-9}$.

## Practice

1. Write 1,000,000 m as a power of ten. — **Answer:** $10^6$ m — _Why:_ 1,000,000 has six zeros: six steps of × 10 from 1.
2. Write $10^{-2}$ m as a decimal, then in centimetres. — **Answer:** 0.01 m = 1 cm — _Why:_ two steps of ÷ 10 from 1 m give 0.01 m, and 1 cm is one hundredth of a metre.
3. How many micrometres (µm) fit in one millimetre? — **Answer:** 1000 — _Why:_ milli is $10^{-3}$ and micro is $10^{-6}$; $10^{-3} \div 10^{-6} = 10^{-3-(-6)} = 10^{3} = 1000$.
4. A blue whale is about 25 m long and a bacterium about 0.000001 m. About how many times longer is the whale? — **Answer:** about $10^7$ (10 million) times — _Why:_ 25 m is nearest $10^1$ m and 0.000001 m is $10^{-6}$ m; $1 - (-6) = 7$ steps. Check: 25 ÷ 0.000001 = 25,000,000.
5. A sheet of paper is about 0.1 mm thick. About how many sheets would make a stack as tall as Mount Everest, 8,849 m? — **Answer:** about $10^8$ (100 million) sheets — _Why:_ 0.1 mm = 0.0001 m = $10^{-4}$ m, and 8,849 m is nearest $10^4$ m; $4 - (-4) = 8$ steps. Check: 8,849 ÷ 0.0001 = 88,490,000, about 90 million.

## Visuals needed

- `sizeLadder` (new, for kit `physics-2d`): a horizontal logarithmic ladder of powers of ten with ticks, optional power labels and prefix names, marker counters for things, and a `jump` between two of them. Until the kit exists: `segment` (line and ticks), `text` (labels), `counter` (things), `jump`.
- `logStep` (new): one step of the ladder (from $10^n$ to $10^{n+1}$) with inner ticks at 2…9 placed logarithmically and a marker. Until then: `segment`s and `counter`.
- `numberLine`: 0–14,000 km with custom labels and a squashed dot at 0.
- `card` + `jump`: the 0.001 … 1000 chain.
- `table`: sizes (step 1) and prefixes (step 8). `panel`: comparing working; recap rules.

## Next up

`errors-and-uncertainty`: now that you can write any size, you will see that no measured size is exact, and learn to show how sure you are with ±.
