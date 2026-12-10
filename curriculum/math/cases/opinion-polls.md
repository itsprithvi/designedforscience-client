---
id: opinion-polls
module: cases
category: world
uses: [probability-basics, normal-distribution, squares-cubes-and-roots]
title: How 1,000 people speak for a billion
summary: A poll asks fewer than one person in a million, yet it is usually within 3%. A square root explains why.
level: advanced
minutes: 7
requires: []
---

# How 1,000 people speak for a billion

## Why this matters

News reports quote polls all the time: "54% say yes". It seems impossible that asking 1,000 people tells you what 1.4 billion think. Probability shows when it works, how close it gets, and when a poll can be badly wrong however many people it asks.

## Metrics (HUD)

| key    | label     | meaning                                                 |
| ------ | --------- | ------------------------------------------------------- |
| n      | Asked     | how many people each poll asks                          |
| margin | Margin    | margin of error: how far most polls land from the truth |
| result | Poll says | what the poll (or polls) found                          |

## Storyboard

The crowd: 160 `counter`s (style `person`) in 8 rows of 20 (x 72–718, y 70–308), standing for the whole country. In steps 2 and 6 each person is coloured by their answer: yes (tone `result`) or no (tone `blue`). People in the left columns lean towards yes, the right towards no, as real neighbourhoods often do; overall about half say yes.

### Step 1 · 1,000 people · problem

**Title:** Can 1,000 people speak for a billion?

**Scene:** The crowd in grey (tone `muted`), labelled "about 1.4 billion people". 10 people scattered through it are picked out (tone `given`): "1,000 asked". Bottom: `text` "54% say yes, ± ?" (tone `unknown`).

**Body:**

A news report says: "54% of people want one car-free Sunday a month in their city." The polling company asked only <b>1,000</b> people, in a country of about 1.4 billion.

That is less than one person in a million. How close to the truth can 54% be?

**Changes:** `+ crowd` · `+ people asked` · `+ question`

**Metrics:** n = 1,000 · margin = ? · result = 54% yes

### Step 2 · Taste the soup · insight

**Title:** A random sample

**Scene:** The crowd coloured by answer. 20 people chosen at random stay bright; everyone else fades. `text` under the crowd: how many of the 20 say yes (here 10 of 20, 50%).

**Body:**

A cook tastes one spoonful to check a whole pot of soup. It works if the soup is well stirred, so the spoon gets a fair mix.

A poll works the same way. It must be a <b>random sample</b>: every person in the country has the same chance of being asked. Then the sample is a fair mix, like a stirred spoonful.

**Callout (concept):** Probability tells you what usually happens. A random sample will not match the country exactly, but it is usually close.

**Changes:** `~ crowd coloured by answer` · `+ random sample of 20`

**Metrics:** n = 20 · margin = ? · result = 50% yes

### Step 3 · Repeat the poll · explore

**Title:** Run the poll 40 times

**Scene:** − the crowd. A `dotPlot` (x 80–720, baseline y 320) of 40 polls, each a fresh random sample, from a country where 52% really say yes. A `numberLine` 25%–80% under it and a dashed line at 52% labelled "true: 52%". A shaded band (`polygon`, tone `result`, faint) shows where most polls land.

**Body:**

Imagine 52% of the whole country really says yes. Each dot is one poll of a fresh random sample. Change how many people each poll asks.

Small polls scatter widely. Big polls bunch up close to 52%. But look closely: going from 100 to 400 people does <b>not</b> make the spread 4 times narrower.

**Interaction:** `slider` people asked, values 25, 100, 400, 1,000, 1,600, start 100. The dots, the band and the metrics update.

**Changes:** `− crowd` · `+ 40 polls as dots` · `+ true value 52%`

**Metrics:** n = live · margin = live (±1 ÷ √n) · result = live (the lowest and highest of the 40 polls)

### Step 4 · One over root n · derive

**Title:** The margin of error

**Scene:** A bell curve (`plot`, x 60–460, y 100–320) centred at 52% for polls of 1,000 people, with the middle band from about 48.8% to 55.2% shaded (`polygon`, tone `result`) and labelled "95 in 100 polls". A `numberLine` 44%–60% under it. Right: `panel` (x 490, w 280): "spread ≤ $0.5 \div \sqrt{n}$", "margin ≈ $2 \times 0.5 \div \sqrt{n}$", "$= 1 \div \sqrt{n}$", "$n = 1000$: $1 \div \sqrt{1000} \approx 0.032$", "about ± 3%".

**Body:**

The polls pile up in a <b>bell curve</b>, a normal distribution. Its typical distance from the middle, the <b>standard deviation</b>, is at most $0.5 \div \sqrt{n}$ for a poll of n people. About 95 polls in every 100 land within 2 of these.

So the <b>margin of error</b> is about $2 \times 0.5 \div \sqrt{n} = 1 \div \sqrt{n}$. For 1,000 people: $1 \div \sqrt{1000} \approx 0.032$, about <b>± 3%</b>. The poll's 54% means "probably between 51% and 57%".

**Callout (warn):** 4 times the people does not make a poll 4 times as good. $\sqrt{4} = 2$, so the margin only halves: 4,000 people take it from about ± 3.2% to about ± 1.6%.

**Changes:** `~ dots become a bell curve` · `+ panel`

**Metrics:** n = 1,000 · margin = ± 3% · result = 54% yes

### Step 5 · Country size · predict

**Title:** Does a bigger country need a bigger poll?

**Scene:** Two crowds in `group` boxes. Left: a small box "a city: 1 million people". Right: a much bigger box "a country: 1.4 billion people". In each, a few people are picked out (tone `given`) with the label "1,000 asked".

**Body:**

One poll asks 1,000 people in a city of 1 million. Another asks 1,000 people in a country of 1.4 billion. Both samples are random.

**Interaction:** `predict`

- Question: "Which poll is more accurate?"
- "The city poll, by far" — hint: "Think of the soup: a well-stirred spoonful tells you as much about a big pot as a small one."
- "About the same" ✓
- "The country poll" — hint: "More people in the country does not help the poll: it still asks 1,000."

**After the reveal:** "<b>About the same.</b> The margin $1 \div \sqrt{n}$ uses only n, the number of people asked. The size of the country does not appear, as long as it is much bigger than the sample." Both boxes get "± 3%" (tone `result`).

**Changes:** `− bell curve` · `+ city and country`

**Metrics:** n = 1,000 each · margin = ? · result = — (after the reveal: margin = ± 3% each)

### Step 6 · Bad samples · insight

**Title:** When polls go wrong

**Scene:** The coloured crowd again. This time the 20 bright people all come from the left side, where most people say yes. `text`: "this sample: 85% yes · whole crowd: 48%" (counted from the drawn crowd).

**Body:**

The margin of error only covers the luck of the draw. It assumes a fair, random sample.

If a poll asks 10,000 people but only online, or only in one city, it can be far off, whatever its size. A <b>biased</b> sample, one that leans one way, is not fixed by asking more people.

**Callout (tip):** When you read a poll, ask two questions: how many people were asked, and how were they chosen?

**Changes:** `+ crowd` · `~ sample taken from one side only`

**Metrics:** n = 20 · margin = no help · result = 85% yes

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The 40 polls of 1,000 people bunched around 52%, with the ± 3% band.

**Body:**

- A random sample gives everyone the same chance of being asked.
- Margin of error ≈ $1 \div \sqrt{n}$: 1,000 people → about ± 3%.
- 4 times the people only halves the margin.
- The country's size hardly matters; a biased sample matters a lot.
- Maths used: probability basics; the normal distribution; squares and roots.

**Callout (insight):** Doctors testing a new medicine and factories checking their products use the same idea: a fair sample, and a margin that shrinks with $\sqrt{n}$.

**Changes:** `+ summary`

**Metrics:** n = 1,000 · margin = ± 3% · result = 54% yes

## Visuals needed

- The polls are simulated in the lesson file with a fixed seed, so the dots are the same every time.
- The crowd is 160 `counter`s (style `person`); faded people use `opacity`.
