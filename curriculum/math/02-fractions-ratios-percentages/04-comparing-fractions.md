---
id: comparing-fractions
module: 02-fractions-ratios-percentages
title: Which fraction is bigger?
summary: Compare any two fractions by making their pieces the same size, then counting.
level: beginner
minutes: 8
requires: [equivalent-fractions]
curricula: [CBSE 5–6, ICSE 6, IGCSE, IB MYP 1, Common Core 3.NF.3d, 4.NF.2]
---

# Which fraction is bigger?

## Why this matters

Team A won 3 of its 5 games. Team B won 4 of its 7 games. Which team did better? Team B won more games, but it also played more. To answer fairly, you need to compare $\frac{3}{5}$ and $\frac{4}{7}$. This lesson gives you a method that always works.

## Goals

1. Same denominator: compare the numerators (ticks at step 2)
2. Same numerator: the smaller denominator wins (ticks at step 3)
3. Different both: rename with a common denominator, then compare (ticks at step 5)
4. Put several fractions in order on a number line (ticks at step 8)

## Misconceptions this lesson fixes

- **"$\frac{3}{8}$ is bigger than $\frac{3}{4}$ because 8 is bigger than 4"** → equal numbers of parts, but eighths are smaller pieces (step 3).
- **"You can compare fractions by comparing the top numbers only"** → $\frac{4}{7}$ has the bigger top but is smaller than $\frac{3}{5}$ (step 5).

## Metrics (HUD)

| key    | label  | meaning                       |
| ------ | ------ | ----------------------------- |
| first  | First  | the first fraction (renamed)  |
| second | Second | the second fraction (renamed) |
| bigger | Bigger | which one is bigger           |

## Storyboard

### Step 1 · The question · problem

**Title:** Which team did better?

**Scene:** `table` id `scores` with two rows: "Team A · won 3 · played 5" and "Team B · won 4 · played 7". `text` id `q`: "$\frac{3}{5}$ ? $\frac{4}{7}$" (tone unknown).

**Body:**

Team A won 3 of its 5 games, so it won $\frac{3}{5}$ of its games. Team B won 4 of its 7 games: $\frac{4}{7}$.

Team B won more games. But did it win a bigger <b>fraction</b> of its games? Which is bigger, $\frac{3}{5}$ or $\frac{4}{7}$?

**Changes:** `+ score table` · `+ question`

**Metrics:** first = 3/5 · second = 4/7 · bigger = ?

### Step 2 · Same bottom · explore

**Title:** Same-size pieces: count them

**Scene:** Table shrinks to the corner. Two `bar`s of equal length stacked: $\frac{2}{5}$ and $\frac{4}{5}$. Shaded parts outlined.

**Body:**

Start with a friendlier pair: $\frac{2}{5}$ and $\frac{4}{5}$. Both bars are cut into fifths, so every piece is the <b>same size</b>.

Then the one with more pieces is bigger: $\frac{4}{5} > \frac{2}{5}$. With the same denominator, compare the numerators.

**Changes:** `+ bars 2/5 and 4/5`

**Metrics:** first = 2/5 · second = 4/5 · bigger = 4/5

### Step 3 · Same top · predict

**Title:** Three quarters or three eighths?

**Scene:** Two `bar`s of equal length: $\frac{3}{4}$ (4 parts, 3 shaded) and $\frac{3}{8}$ (8 parts, 3 shaded). Labels show "?" until reveal.

**Body:**

Now both fractions have the same top number: 3 pieces each. But the pieces are cut differently.

Which is bigger, $\frac{3}{4}$ or $\frac{3}{8}$?

**Callout (warn):** A bigger denominator means smaller pieces. With the same numerator, the fraction with the **smaller** denominator is bigger.

**Changes:** `~ bars → 3/4 and 3/8`

**Metrics:** first = 3/4 · second = 3/8 · bigger = ?

**Interaction:** `predict`: "Which is bigger?" Choices: **$\frac{3}{4}$** (correct) · $\frac{3}{8}$ — hint: "8 is bigger than 4, so each eighth is a smaller piece. Three small pieces or three big ones?" · "Equal" — hint: "Both have 3 pieces, but compare the size of a piece." Reveal: shaded lengths outlined; $\frac{3}{4}$ is twice as long.

### Step 4 · The hard case · explore

**Title:** Different tops, different bottoms

**Scene:** Bars change to $\frac{3}{5}$ and $\frac{4}{7}$. A zoom lens over the right ends shows they finish close together, hard to judge by eye.

**Body:**

Back to the teams: $\frac{3}{5}$ and $\frac{4}{7}$. Fifths and sevenths are different sizes, so counting pieces does not help.

The bars end very close together. We need the pieces to be the <b>same size</b> before we can count.

**Changes:** `~ bars → 3/5 and 4/7` · `+ zoom lens`

**Metrics:** first = 3/5 · second = 4/7 · bigger = ?

### Step 5 · Same-size pieces · derive

**Title:** Re-cut both into 35ths

**Scene:** Zoom lens removed. Each fifth of the top bar is cut into 7; each seventh of the bottom bar is cut into 5. Both bars now have 35 equal pieces. `panel`: "$\frac{3}{5} = \frac{3 \times 7}{5 \times 7} = \frac{21}{35}$", "$\frac{4}{7} = \frac{4 \times 5}{7 \times 5} = \frac{20}{35}$", "$21 > 20$, so $\frac{3}{5} > \frac{4}{7}$".

**Body:**

Equivalent fractions let us rename both with the same denominator. 35 is a multiple of both 5 and 7, so cut each into 35ths. $\frac{3}{5} = \frac{21}{35}$ and $\frac{4}{7} = \frac{20}{35}$.

Now the pieces match, and 21 pieces beat 20 pieces. <b>Team A did slightly better</b>, even though it won fewer games.

**Callout (insight):** Renaming does not change either amount. It only makes the pieces the same size so you can count.

**Changes:** `~ both bars re-cut into 35 pieces` · `+ panel`

**Metrics:** first = 21/35 · second = 20/35 · bigger = 3/5

### Step 6 · Smaller numbers · technique

**Title:** Use the LCM for the smallest common denominator

**Scene:** Bars change to $\frac{5}{6}$ and $\frac{7}{9}$. `panel`: "multiples of 6: 6, 12, 18, 24…", "multiples of 9: 9, 18, 27…", "LCM = 18", "$\frac{5}{6} = \frac{15}{18}$, $\frac{7}{9} = \frac{14}{18}$", "$15 > 14$". Both bars re-cut into 18ths.

**Body:**

Any common multiple works as a denominator, but the smallest one keeps the numbers small. That is the <b>LCM</b> (lowest common multiple) of the two denominators.

For $\frac{5}{6}$ and $\frac{7}{9}$, the LCM of 6 and 9 is 18. So $\frac{15}{18}$ against $\frac{14}{18}$: $\frac{5}{6}$ is bigger.

**Changes:** `~ bars → 5/6 and 7/9, re-cut into 18ths` · `~ panel`

**Metrics:** first = 15/18 · second = 14/18 · bigger = 5/6

### Step 7 · A shortcut · insight

**Title:** Compare with one half

**Scene:** `numberLine` id `line` from 0 to 1 with a bold tick at $\frac{1}{2}$. `dot`s at $\frac{3}{8}$ (left of the half mark) and $\frac{5}{9}$ (right of it). Small labels under each dot: "3 taken, 5 not taken" and "5 taken, 4 not taken".

**Body:**

Sometimes you don't need to rename at all. Is each fraction less or more than one half?

$\frac{3}{8}$ takes 3 pieces and leaves 5. Fewer taken than left means <b>less than half</b>. $\frac{5}{9}$ takes 5 pieces and leaves 4. More taken than left means more than half. So $\frac{5}{9} > \frac{3}{8}$.

**Changes:** `− bars` · `+ number line with half mark and two dots`

**Metrics:** first = 3/8 · second = 5/9 · bigger = 5/9

### Step 8 · Put in order · technique

**Title:** Order four fractions

**Scene:** `numberLine` 0 to 1 cut into 40ths (light ticks; bold at tenths). Four `dot`s appear one by one: $\frac{2}{5}$ at $\frac{16}{40}$, $\frac{1}{2}$ at $\frac{20}{40}$, $\frac{5}{8}$ at $\frac{25}{40}$, $\frac{3}{4}$ at $\frac{30}{40}$. `panel` shows each renamed over 40.

**Body:**

To order $\frac{1}{2}$, $\frac{2}{5}$, $\frac{3}{4}$ and $\frac{5}{8}$, give them all one denominator. The LCM of 2, 5, 4 and 8 is 40.

$\frac{16}{40} < \frac{20}{40} < \frac{25}{40} < \frac{30}{40}$, so the order is $\frac{2}{5}$, $\frac{1}{2}$, $\frac{5}{8}$, $\frac{3}{4}$. On the number line, smaller is always further left.

**Changes:** `~ line cut into 40ths` · `+ four dots` · `~ panel`

**Metrics:** first = 2/5 · second = 3/4 · bigger = 3/4

**Interaction:** `drag`: before the reveal, the learner drags four fraction cards onto the line in order; cards snap to their true points and wrong ones show the renamed value as a hint.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The 0 to 1 number line with the four ordered dots, and the `table` from step 1 with Team A marked "better".

**Body:**

- Same denominator: the bigger numerator is bigger.
- Same numerator: the smaller denominator is bigger (bigger pieces).
- Otherwise, rename both with a common denominator (the LCM is smallest), then compare numerators.
- Quick check: compare each fraction with one half.
- On the number line, the bigger fraction is further right.

**Callout (next):** Next: what about fractions bigger than 1, like $\frac{11}{4}$?

**Metrics:** first = 21/35 · second = 20/35 · bigger = 3/5

## Recap

- Same-size pieces can be counted; different-size pieces must be renamed first.
- Common denominator: rename with equivalent fractions, ideally using the LCM.
- With the same top number, the smaller bottom number gives the bigger fraction.
- One half is a handy benchmark.

## Practice

1. Which is bigger: $\frac{2}{9}$ or $\frac{5}{9}$? — **Answer:** $\frac{5}{9}$ — _Why:_ same-size pieces, and 5 > 2.
2. Which is bigger: $\frac{4}{7}$ or $\frac{4}{9}$? — **Answer:** $\frac{4}{7}$ — _Why:_ same number of pieces, and sevenths are bigger than ninths.
3. Which is bigger: $\frac{2}{3}$ or $\frac{3}{5}$? — **Answer:** $\frac{2}{3}$ — _Why:_ $\frac{2}{3} = \frac{10}{15}$ and $\frac{3}{5} = \frac{9}{15}$.
4. Put in order, smallest first: $\frac{1}{2}$, $\frac{3}{10}$, $\frac{2}{5}$, $\frac{3}{4}$. — **Answer:** $\frac{3}{10}$, $\frac{2}{5}$, $\frac{1}{2}$, $\frac{3}{4}$ — _Why:_ over 20 they are $\frac{10}{20}$, $\frac{6}{20}$, $\frac{8}{20}$, $\frac{15}{20}$.
5. Priya ate $\frac{5}{12}$ of a cake. Sam ate $\frac{3}{8}$ of an identical cake. Who ate more? — **Answer:** Priya — _Why:_ LCM of 12 and 8 is 24; $\frac{10}{24} > \frac{9}{24}$.

## Visuals needed

- `bar`: two stacked bars that can re-cut each part into n pieces; outline of the shaded length; zoom lens on the bar ends.
- `numberLine`: 0 to 1 with fine ticks (up to 40ths) and bold ticks at chosen fractions; benchmark tick at ½.
- `drag`: fraction cards that snap to their correct points on a number line.
- `table`, `panel`, `dot`, `text`: standard.

## Next up

`mixed-numbers`: fractions can be bigger than 1; you will write them as whole numbers plus a fraction.
