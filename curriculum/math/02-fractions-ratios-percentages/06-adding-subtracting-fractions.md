---
id: adding-subtracting-fractions
module: 02-fractions-ratios-percentages
title: Adding and subtracting fractions
summary: Why one half plus one third is not two fifths, and the method that always works.
level: beginner
minutes: 9
requires: [equivalent-fractions, hcf-and-lcm]
curricula: [CBSE 6–7, ICSE 6, IGCSE, IB MYP 1, Common Core 4.NF.3, 5.NF.1, 5.NF.2]
---

# Adding and subtracting fractions

## Why this matters

You walk $\frac{1}{2}$ km to the bus stop, then $\frac{1}{3}$ km more to school. How far did you walk? Many people answer $\frac{2}{5}$ km. That is wrong, and this lesson shows you why, using pictures, and gives a method that always works.

## Goals

1. Add and subtract fractions with the same denominator by counting pieces (ticks at step 2)
2. Explain why denominators are never added (ticks at step 4)
3. Rename to a common denominator, then add or subtract (ticks at step 5)
4. Use the LCM to keep numbers small, and simplify the answer (ticks at step 8)

## Misconceptions this lesson fixes

- **"$\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$"** (adding tops and bottoms) → $\frac{2}{5}$ is less than $\frac{1}{2}$ alone, so it cannot be the total (step 3).
- **"When the pieces are the same, add the bottoms too": $\frac{2}{7} + \frac{3}{7} = \frac{5}{14}$** → the pieces are still sevenths (step 2).

## Metrics (HUD)

| key    | label      | meaning                     |
| ------ | ---------- | --------------------------- |
| first  | First      | the first fraction          |
| second | Second     | the second fraction         |
| piece  | Piece size | the common denominator used |
| result | Result     | the answer                  |

## Storyboard

### Step 1 · The question · problem

**Title:** Half a km plus a third of a km

**Scene:** `numberLine` id `km` from 0 to 1 labelled "km". A `jump` from 0 to $\frac{1}{2}$ labelled "$\frac{1}{2}$ km" (bus stop icon), then a second `jump` of length $\frac{1}{3}$ ending at a `dot` labelled "?" (school icon). `text` id `q`: "$\frac{1}{2} + \frac{1}{3} = ?$".

**Body:**

You walk $\frac{1}{2}$ km to the bus stop. Then you walk $\frac{1}{3}$ km more to school.

How far did you walk altogether? The picture shows the answer is somewhere between $\frac{1}{2}$ and 1. But which number?

**Changes:** `+ number line in km` · `+ two jumps` · `+ question`

**Metrics:** first = 1/2 · second = 1/3 · piece = ? · result = ?

### Step 2 · Same pieces · explore

**Title:** Same-size pieces: count them

**Scene:** Number line fades back. Two `bar`s in sevenths: $\frac{2}{7}$ (blue) and $\frac{3}{7}$ (orange). The orange pieces slide into the first bar next to the blue ones: one bar with 5 of 7 pieces shaded. `panel`: "2 sevenths + 3 sevenths = 5 sevenths", "$\frac{2}{7} + \frac{3}{7} = \frac{5}{7}$".

**Body:**

First, a friendlier sum: $\frac{2}{7} + \frac{3}{7}$. Both are counted in sevenths, so it is like 2 apples + 3 apples. You get 5 sevenths.

The bottom number stays 7, because the <b>size of each piece doesn't change</b> when you put them together.

**Callout (tip):** Say it in words: "2 sevenths plus 3 sevenths is 5 sevenths". The denominator is the name of the piece, like "apples".

**Changes:** `+ two bars in sevenths merging into one`

**Metrics:** first = 2/7 · second = 3/7 · piece = 7ths · result = 5/7

### Step 3 · The trap · predict

**Title:** Is it two fifths?

**Scene:** Back to the walk. Beside it, a `bar` of length 1 showing $\frac{1}{2}$ and a `bar` showing $\frac{2}{5}$, aligned with the number line. Labels hidden until reveal.

**Body:**

For $\frac{1}{2} + \frac{1}{3}$, a tempting answer is to add the tops and add the bottoms: $\frac{1+1}{2+3} = \frac{2}{5}$.

Could the total walk be $\frac{2}{5}$ km?

**Callout (warn):** Never add the denominators. $\frac{2}{5}$ is less than $\frac{1}{2}$, but the walk was more than $\frac{1}{2}$ km.

**Changes:** `− sevenths bars` · `+ comparison bars 1/2 and 2/5`

**Metrics:** first = 1/2 · second = 1/3 · piece = ? · result = ?

**Interaction:** `predict`: "Is $\frac{1}{2} + \frac{1}{3} = \frac{2}{5}$?" Choices: **No** (correct) · Yes — hint: "Compare the bars. You walked half a km first, and then even more. Is $\frac{2}{5}$ more than $\frac{1}{2}$?" Reveal: the $\frac{2}{5}$ bar is shorter than the $\frac{1}{2}$ bar; a red cross on $\frac{2}{5}$.

### Step 4 · Why it fails · derive

**Title:** Halves and thirds are different-size pieces

**Scene:** Two `bar`s: $\frac{1}{2}$ (one big piece shaded) and $\frac{1}{3}$ (one smaller piece shaded). Then both re-cut into sixths: the half becomes 3 sixths, the third becomes 2 sixths. Small tag "6 is a multiple of 2 and of 3".

**Body:**

You can only count pieces together when they are the <b>same size</b>. A half and a third are different sizes, so "1 piece + 1 piece = 2 pieces" means nothing. Two of what?

Cut both into sixths, because 6 is a multiple of both 2 and 3. A half becomes 3 sixths, and a third becomes 2 sixths. Now every piece is a sixth.

**Changes:** `~ comparison bars → 1/2 and 1/3, re-cut into sixths`

**Metrics:** first = 3/6 · second = 2/6 · piece = 6ths · result = ?

### Step 5 · Add · technique

**Title:** Now count the sixths

**Scene:** The 2 sixths slide next to the 3 sixths in one bar: 5 of 6 pieces shaded. The number line returns with sixth ticks; the school `dot` lands at $\frac{5}{6}$. `panel`: "$\frac{1}{2} = \frac{3}{6}$", "$\frac{1}{3} = \frac{2}{6}$", "$\frac{3}{6} + \frac{2}{6} = \frac{5}{6}$".

**Body:**

3 sixths + 2 sixths = 5 sixths. So you walked <b>$\frac{5}{6}$ km</b>.

On the number line, the school is at $\frac{5}{6}$: more than a half, less than 1, as the picture promised.

**Callout (concept):** To add fractions: rename them with a common denominator, add the numerators, keep the denominator.

**Changes:** `~ pieces combined` · `~ dot ? → 5/6` · `+ panel`

**Metrics:** first = 3/6 · second = 2/6 · piece = 6ths · result = 5/6

### Step 6 · Use the LCM · technique

**Title:** Pick the smallest common denominator

**Scene:** New sum. Bars $\frac{1}{6}$ and $\frac{3}{4}$. `panel`: "multiples of 6: 6, 12, 18, 24", "multiples of 4: 4, 8, 12", "LCM = 12", "$\frac{1}{6} = \frac{2}{12}$, $\frac{3}{4} = \frac{9}{12}$", "$\frac{2}{12} + \frac{9}{12} = \frac{11}{12}$". Both bars re-cut into twelfths, then combine.

**Body:**

For $\frac{1}{6} + \frac{3}{4}$, you could use $6 \times 4 = 24$ as the denominator. It works, but the numbers get big.

The <b>LCM</b> of 6 and 4 is 12, the smallest number both go into. $\frac{2}{12} + \frac{9}{12} = \frac{11}{12}$.

**Changes:** `~ new sum 1/6 + 3/4` · `~ panel`

**Metrics:** first = 2/12 · second = 9/12 · piece = 12ths · result = 11/12

### Step 7 · Take away · explore

**Title:** Subtracting works the same way

**Scene:** `bar` $\frac{3}{4}$ re-cut into twelfths (9 shaded). 4 of the shaded twelfths (= $\frac{1}{3}$) lift off and fade. `numberLine` below: `jump` leftward from $\frac{9}{12}$ to $\frac{5}{12}$ labelled "−$\frac{4}{12}$". `panel`: "$\frac{3}{4} - \frac{1}{3} = \frac{9}{12} - \frac{4}{12} = \frac{5}{12}$".

**Body:**

Subtracting needs the same-size pieces too. For $\frac{3}{4} - \frac{1}{3}$, the LCM of 4 and 3 is 12.

$\frac{3}{4} = \frac{9}{12}$ and $\frac{1}{3} = \frac{4}{12}$. Take 4 twelfths away from 9 twelfths: <b>$\frac{5}{12}$</b> is left.

**Changes:** `~ new example 3/4 − 1/3` · `+ leftward jump` · `~ panel`

**Metrics:** first = 9/12 · second = 4/12 · piece = 12ths · result = 5/12

### Step 8 · Tidy up · technique

**Title:** Simplify the answer

**Scene:** `bar` showing $\frac{1}{6} + \frac{2}{6}$ combining into $\frac{3}{6}$, then each group of 3 sixths merging into one half: $\frac{1}{2}$. `panel`: "$\frac{1}{6} + \frac{1}{3} = \frac{1}{6} + \frac{2}{6} = \frac{3}{6}$", "HCF of 3 and 6 is 3", "$\frac{3}{6} = \frac{1}{2}$".

**Body:**

After adding, check whether the answer can be simplified. $\frac{1}{6} + \frac{1}{3} = \frac{1}{6} + \frac{2}{6} = \frac{3}{6}$.

3 and 6 share the factor 3, so $\frac{3}{6} = \frac{1}{2}$. Both are correct, but <b>$\frac{1}{2}$ is the simplest form</b>.

**Changes:** `~ new example` · `+ merge animation` · `~ panel`

**Metrics:** first = 1/6 · second = 2/6 · piece = 6ths · result = 1/2

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The walk on the number line with the school `dot` at $\frac{5}{6}$, and `panel` "$\frac{1}{2} + \frac{1}{3} = \frac{3}{6} + \frac{2}{6} = \frac{5}{6}$".

**Body:**

- Only same-size pieces can be added or taken away.
- Rename both fractions with a common denominator (the LCM keeps it small).
- Add or subtract the numerators. Keep the denominator.
- Never add or subtract the denominators.
- Simplify the answer if you can.

**Callout (next):** Next: what does it mean to multiply two fractions?

**Metrics:** first = 1/2 · second = 1/3 · piece = 6ths · result = 5/6

## Recap

- $\frac{a}{n} + \frac{b}{n} = \frac{a + b}{n}$: the piece size $n$ stays the same.
- Different denominators: rename with the LCM first.
- Subtraction works the same way.
- Check the size: a sum must be bigger than each part.

## Practice

1. $\frac{2}{9} + \frac{5}{9}$ — **Answer:** $\frac{7}{9}$ — _Why:_ 2 ninths + 5 ninths = 7 ninths.
2. $\frac{5}{8} - \frac{1}{8}$ — **Answer:** $\frac{1}{2}$ — _Why:_ $\frac{4}{8}$, and HCF 4 gives $\frac{1}{2}$.
3. $\frac{1}{4} + \frac{2}{5}$ — **Answer:** $\frac{13}{20}$ — _Why:_ LCM 20: $\frac{5}{20} + \frac{8}{20} = \frac{13}{20}$.
4. $\frac{5}{6} - \frac{3}{4}$ — **Answer:** $\frac{1}{12}$ — _Why:_ LCM 12: $\frac{10}{12} - \frac{9}{12} = \frac{1}{12}$.
5. A water tank is $\frac{7}{8}$ full. You use $\frac{1}{3}$ of a full tank. What fraction of the tank is still full? — **Answer:** $\frac{13}{24}$ — _Why:_ LCM 24: $\frac{21}{24} - \frac{8}{24} = \frac{13}{24}$.

## Visuals needed

- `bar`: re-cut each part into n pieces; pieces that slide from one bar into another (addition) or lift off and fade (subtraction); merge animation for simplifying.
- `numberLine`: 0 to 1 with ticks that can change (halves → sixths → twelfths); unit label "km".
- `jump`: rightward and leftward with fractional labels; small icons (bus stop, school) on dots.
- `panel`, `text`, `dot`: standard.

## Next up

`multiplying-fractions`: "a fraction of a fraction" turns into multiplication, shown with an area model.
