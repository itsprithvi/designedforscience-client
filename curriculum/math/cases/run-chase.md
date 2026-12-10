---
id: run-chase
module: cases
category: sport
uses: [rates-and-speed, fractions-as-parts, decimal-operations]
title: The required run rate
summary: 116 runs to win from "14.3 overs". Find the runs needed per over, and the trap hiding in that dot.
level: beginner
minutes: 6
requires: []
---

# The required run rate

## Why this matters

During a cricket run chase, the TV shows the "required run rate": how many runs the team must score in each over to win. It is a rate, like speed, and it hides a trap: "14.3 overs" is not 14.3 in the usual decimal sense.

## Metrics (HUD)

| key   | label         | meaning                               |
| ----- | ------------- | ------------------------------------- |
| need  | Runs needed   | runs still needed to win              |
| balls | Balls left    | balls still to be bowled              |
| overs | Overs left    | the same, as the scoreboard writes it |
| rate  | Required rate | runs needed per over                  |

## Storyboard

Scoreboard: a `table` at the top left (x 30, y 30). Ground: a green oval (`circle`, squashed with `scaleY`) at the top right with the pitch, stumps and fielders (`counter` dots). Ball chart: a `grid` of dots, 6 rows × 20 columns (cell 28) at x 120, y 250: each column is one over, each dot one ball. Bowled balls are grey (`regions`, muted); balls still to come are yellow.

### Step 1 · The chase · problem

**Title:** How many runs each over?

**Scene:** Scoreboard rows: "TARGET | 160", "SCORE | 44 for 1", "OVERS | 5.3 of 20". The ground at the top right. Big text below: "required rate = ? runs per over" (unknown tone).

**Body:**

In a T20 match, each team bats for at most 20 overs. An <b>over</b> is 6 balls bowled by one bowler. The team batting second needs 160 runs to win.

The scoreboard says they have 44 runs after 5.3 overs. How many runs must they score in each over from now on? This is the <b>required run rate</b>.

**Changes:** `+ scoreboard` · `+ ground` · `+ "required rate = ?"`

**Metrics:** need = ? · balls = ? · overs = ? · rate = ?

### Step 2 · 5.3 overs · explore

**Title:** What "5.3 overs" means

**Scene:** The big question text moves up, under the scoreboard. The ball chart appears: the first 5 columns and the top 3 dots of column 6 are grey (bowled). Column 6 is highlighted. Labels under the chart: "over 1" under column 1, "over 6" under column 6, "over 20" under column 20.

**Body:**

Each column here is one over of 6 balls. The grey balls have been bowled.

"5.3 overs" means <b>5 overs and 3 balls</b>: $5 \times 6 + 3 = 33$ balls. It does not mean 5 and three tenths.

**Callout (concept):** On a cricket scoreboard, the number after the dot counts balls, from 0 to 5. After 5.5 overs comes 6 overs.

**Changes:** `+ ball chart` · `+ 33 balls in grey`

**Metrics:** need = ? · balls = ? · overs = ? · rate = ?

### Step 3 · What is left · derive

**Title:** Runs and balls still to come

**Scene:** The ground fades. A `panel` at the top right: "160 − 44 = 116 runs", "20 × 6 = 120 balls", "120 − 33 = 87 balls", "87 = 14 × 6 + 3", "→ "14.3" overs". The yellow balls in the chart are the 87 still to come.

**Body:**

Runs needed: $160 - 44 = 116$. A full innings has $20 \times 6 = 120$ balls, so $120 - 33 = 87$ balls are left.

87 balls is 14 full overs (84 balls) and 3 more. The scoreboard writes this as <b>"14.3 overs"</b>.

**Changes:** `− ground` · `+ panel`

**Metrics:** need = 116 · balls = 87 · overs = 14.3 · rate = ?

### Step 4 · Divide by what? · predict

**Title:** Which division gives the rate?

**Scene:** The panel is replaced by big text "$116 \div$ ? = ? runs per over". The chart stays, with column 6 (the over in progress) highlighted. After the reveal: "$116 \div 14.5 = 8$ runs per over" (result tone).

**Body:**

The required rate is runs needed ÷ overs left. The team needs 116 runs from "14.3 overs".

After the reveal: 3 balls is half of an over, so 14.3 overs is really <b>14.5 overs</b>. $116 \div 14.5 = 8$ runs per over.

**Changes:** `− panel` · `+ "116 ÷ ?"` · `~ after the reveal: 116 ÷ 14.5 = 8`

**Metrics:** need = 116 · balls = 87 · overs = 14.3 · rate = ? (after the reveal: 8)

**Interaction:** `predict`: "Which division gives the runs needed per over?" Choices: "116 ÷ 14.3 ≈ 8.11" (hint: "Here 14.3 means 14 overs and 3 balls. Is 3 balls really 0.3 of an over?") · "116 ÷ 87 ≈ 1.33" (hint: "That is runs per ball. An over is 6 balls.") · "116 ÷ 14.5 = 8" (correct)

### Step 5 · Half an over · derive

**Title:** 3 balls is half an over

**Scene:** The chart fades. A `bar` of 6 equal parts (one over), 3 shaded, labelled "1 over = 6 balls" above and "3 balls = $\frac{3}{6} = \frac{1}{2}$ over" below. A `panel` at the right: "3 balls = $\frac{3}{6}$ = 0.5 over", "14.3 overs = 14.5 overs", "$116 \div 14.5 = 8$", "check: $116 \div 87 \times 6 = 8$".

**Body:**

An over has 6 balls, so 3 balls is $\frac{3}{6} = \frac{1}{2}$ of an over, which is 0.5.

So the team has <b>14.5 overs</b> left, and $116 \div 14.5 = 8$ runs per over. Check with balls: 116 runs from 87 balls is $116 \div 87 \times 6 = 8$ runs per 6 balls.

**Callout (warn):** The dot in "14.3 overs" is not a decimal point. 14.3 overs is $14\frac{1}{2}$ overs, and dividing by 14.3 gives about 8.11, a wrong rate.

**Changes:** `− ball chart` · `+ one over as a bar, 3 of 6 parts shaded` · `+ panel`

**Metrics:** need = 116 · balls = 87 · overs = 14.3 · rate = 8

### Step 6 · Fewer balls · explore

**Title:** Watch the rate climb

**Scene:** The scoreboard fades (this is a "what if"). The ball chart returns. The yellow balls are the last "balls left" balls of the innings; the rest are grey. A `panel` at the top left: "scoreboard: … overs", "… balls ÷ 6 = … overs", "$116 \div$ … $=$ … runs per over".

**Body:**

Drag the slider to change how many balls are left. The team still needs 116 runs.

With fewer balls, the rate climbs fast. With 3 overs (18 balls) left, it would be about 38.7 runs an over: more than six sixes in every over!

**Callout (tip):** To turn balls into overs, divide by 6: 1 ball ≈ 0.17, 2 ≈ 0.33, 3 = 0.5, 4 ≈ 0.67 and 5 ≈ 0.83 of an over.

**Changes:** `− scoreboard` · `+ ball chart` · `+ slider for balls left` · `+ panel that updates`

**Metrics:** need = 116 · balls = (slider) · overs = scoreboard overs · rate = 116 ÷ (balls ÷ 6)

**Interaction:** `slider` "Balls left", 6 to 120, step 1, starts at 87. The chart, the panel and the metrics update. At 87: "14.3", 14.5 overs, 8 runs per over. At 18: "3", 3 overs, 38.67.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The scoreboard with a new row "NEED | 8 per over" (highlighted), the ground at the top right, and big text below: "$116 \div 14.5 = 8$ runs per over" (result tone).

**Body:**

<ul class="takeaways"><li>Required run rate = runs needed ÷ overs left, a rate just like speed.</li><li>An over is 6 balls, so "14.3 overs" means $14\frac{3}{6} = 14.5$ overs, not 14.3.</li><li>116 runs from 14.5 overs is 8 runs per over.</li></ul>

<b>Maths used:</b> rates (an amount per over, like distance per hour), fractions of a whole (3 balls is $\frac{3}{6}$ of an over) and dividing decimals.

**Changes:** `− ball chart` · `+ ground` · `+ scoreboard row "8 per over"`

**Metrics:** need = 116 · balls = 87 · overs = 14.3 · rate = 8

## Visuals needed

- Scoreboard: a `table` without a header row.
- Ground: a `circle` squashed with `scaleY` (an oval), a `rect` pitch, stumps as `segment`s and fielders as `counter` dots.
- Ball chart: `grid` with `dots`, grey `regions` for balls already bowled, `highlightCol` for the over in progress.
- One over as a `bar` with 6 parts, 3 shaded.
