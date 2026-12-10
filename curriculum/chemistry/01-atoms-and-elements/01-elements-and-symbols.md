---
id: elements-and-symbols
module: 01-atoms-and-elements
title: 'Elements: the 118 ingredients of everything'
summary: Water, salt, sugar, gold and air look nothing alike, yet everything around you is built from a short list of basic ingredients. Meet them and learn their one- and two-letter names.
level: beginner
minutes: 8
requires: [pure-substances-and-mixtures]
curricula: [CBSE 9, ICSE 8, TN 8, IGCSE]
---

# Elements: the 118 ingredients of everything

## Why this matters

Chemists know of millions of different substances, from water and sugar to steel and plastic. Yet they are all built from a short list of basic ingredients that can't be broken down any further: the elements. Every formula and equation in chemistry is written with their symbols, so this is where reading chemistry begins.

## Goals

1. Say what an element is: a pure substance that can't be broken down into simpler substances (ticks at step 2)
2. Tell elements apart from substances made of two or more elements (ticks at step 4)
3. Read and write element symbols, with a capital first letter and a small second letter (ticks at step 6)
4. Know that there are 118 elements, arranged in the periodic table, and that a few of them make up most of everything (ticks at step 7)

## Misconceptions this lesson fixes

- **Anything pure and shiny, or anything natural, is an element** → water and salt are pure but can be split; air is natural but is a mixture (step 3).
- **Melting or dissolving breaks a substance down** → melted gold is still gold; only a chemical change splits a substance (step 3).
- **Capital letters in symbols don't matter** → Co is the metal cobalt, CO is carbon and oxygen joined into a poisonous gas (step 6).
- **Every symbol is the first letter of its English name** → Na (sodium) and Fe (iron) come from old Latin names (step 5).

## Metrics (HUD)

| key    | label           | meaning                                   |
| ------ | --------------- | ----------------------------------------- |
| known  | Elements known  | how many elements have been found or made |
| nature | Found in nature | how many of them occur naturally          |
| sym    | Symbols         | the symbols on screen                     |

Checks (python3): body by mass O 65% + C 18% + H 10% + N 3% = 96%. Crust by mass O 46%, Si 28%, Al 8%, Fe 5% (together 87%). Air by volume N 78%, O 21%, Ar 0.9% (together 99.9%). 118 elements known; 94 occur in nature (some only in traces). Tap step: 4 of the 8 substances are elements (iron, oxygen, copper, carbon).

## Storyboard

### Step 1 · Millions of things · problem

**Title:** How many ingredients make everything?

**Scene:** Six `card`s (150 × 70) in two rows, centres x 120, 290, 460 and y 140, 250: "water", "salt", "sugar", "a gold ring", "air", "a copper pot". Right: a big `text` "?" (size 72, tone `unknown`) at (660, 170) and `text` "basic ingredients?" under it (660, 260). Bottom: `text` "millions of different substances" (400, 370, size 18, muted).

**Body:**

Look around a kitchen: water, salt, sugar, a gold ring, a copper pot, the air you breathe. Chemists know of <b>millions</b> of different substances.

A few dozen ingredients make every dish in a cookbook. Is stuff the same? <b>Is everything built from a short list of basic ingredients, and how many are there?</b>

**Callout (concept):** In the last module you met pure substances: stuff with only one kind of particle in it. Some pure substances can be broken down into others. This lesson is about the ones that can't.

**Changes:** `+ six everyday substances` · `+ a question mark`

**Metrics:** known = ? · nature = ? · sym = ?

### Step 2 · Breaking things down · explore

**Title:** Break a substance into simpler ones

**Scene:** The kitchen cards and "?" go. A chain of `card`s with arrows (`segment`, arrow end): "sugar" (130, 210) → "carbon" (380, 120) and "water" (380, 300), the arrows labelled "heat". "water" → "hydrogen" (640, 250) and "oxygen" (640, 350), labelled "electricity". Carbon, hydrogen and oxygen are tone `result`. `text` "can't be split" (640, 120, tone `result`) next to carbon.

**Body:**

Heat sugar in a pan for long enough and it turns black. The black stuff is <b>carbon</b>, and steam (water) escapes. Pass electricity through water and it splits into two gases, <b>hydrogen</b> and <b>oxygen</b>.

But nothing chemists do can split carbon, hydrogen or oxygen into anything simpler. A substance like this is an <b>element</b>: a pure substance that can't be broken down into simpler substances.

**Callout (tip):** Splitting water uses a small battery, so it is safe to watch. Heating sugar until it turns black is a job for an adult: the pan gets very hot.

**Changes:** `− kitchen cards and ?` · `+ sugar breaks into carbon and water` · `+ water splits into hydrogen and oxygen`

**Metrics:** known = ? · nature = ? · sym = ?

### Step 3 · Element or not? · predict

**Title:** Which one is an element?

**Scene:** The chain goes. Four `card`s (150 × 80) in a row, centres x 130, 310, 490, 670, y 170: "water", "air", "gold", "salt". After the reveal, gold turns tone `result` and a caption appears under each card (y 250, size 15): "hydrogen + oxygen", "a mixture of gases", "can't be split", "sodium + chlorine".

**Body:**

Here are four everyday substances. Only one of them is an element. Which one can't be broken down into anything simpler?

After the reveal:

<b>Gold.</b> However you heat it, melt it or dissolve it, you only ever get gold back.

Water splits into hydrogen and oxygen, and salt into sodium and chlorine. Air is not one substance at all: it is a mixture of gases, mostly nitrogen and oxygen.

**Callout (concept):** Melting doesn't break a substance down. Melted gold is still gold, and melted ice is still water. Splitting a substance takes a chemical change.

**Changes:** `− the chain` · `+ water, air, gold and salt` · `~ (after you answer) gold is marked as the element`

**Metrics:** known = ? · nature = ? · sym = ?

**Interaction:** `predict`: "Which one is an element?" Choices: (a) "water" (b) "air" (c) "gold" ✔ (d) "salt". Hint for (a): "Electricity splits water into hydrogen and oxygen, so water is made of two elements." Hint for (b): "Air is a mixture of several gases, mostly nitrogen and oxygen. Each of those is an element, but air is not one substance." Hint for (d): "Salt can be split, using electricity, into sodium (a metal) and chlorine (a gas)."

### Step 4 · Spot the elements · explore

**Title:** Tap the elements

**Scene:** The four cards go. Eight `card`s (150 × 70) in two rows of four, centres x 130, 310, 490, 670 and y 150, 270: "iron", "sugar", "oxygen", "water", "copper", "salt", "carbon", "chalk". Tapped elements turn tone `result`. After all four are found, `text` "4 of these 8 are elements" (400, 375, tone `result`).

**Body:**

Some of these are elements. The others are made of two or more elements joined together. <b>Tap all the elements.</b>

**Callout (insight):** Most things around you are not elements: they are elements joined together. That is how a short list of elements can make millions of substances.

**Changes:** `− four cards` · `+ eight substances to sort`

**Metrics:** known = ? · nature = ? · sym = ?

**Interaction:** `tap` (many), answer iron, oxygen, copper, carbon. Hint for sugar: "Heating sugar leaves black carbon and gives off water, so sugar is not an element." Water: "Electricity splits water into hydrogen and oxygen." Salt: "Salt is made of sodium and chlorine." Chalk: "Chalk is made of calcium, carbon and oxygen. Heating it strongly gives off a gas."

### Step 5 · Symbols · insight

**Title:** Every element has a symbol

**Scene:** The cards go. Eight element tiles (`rect` 150 × 120 with a big symbol, size 40, and the name under it, size 16) in two rows, centres x 130, 310, 490, 670 and y 160, 300. English: H hydrogen, C carbon, O oxygen, N nitrogen, Ca calcium, Cl chlorine, Mg magnesium, S sulfur. Latin: Na sodium, K potassium, Fe iron, Cu copper, Ag silver, Au gold, Pb lead, Sn tin, each with its Latin name under (size 14, muted): natrium, kalium, ferrum, cuprum, argentum, aurum, plumbum, stannum. `text` "first letter capital, second letter small" (400, 400).

**Body:**

Writing "oxygen" again and again is slow, and every language spells it differently. So every element has a <b>symbol</b> of one or two letters, used by chemists all over the world.

Most symbols come from the English name: C for carbon, Ca for calcium, Cl for chlorine. A few come from old Latin names: sodium is Na from <i>natrium</i>, and iron is Fe from <i>ferrum</i>. Switch between them.

**Callout (tip):** The first letter is always a capital. The second letter, if there is one, is always small: Mg, never MG or mg.

**Changes:** `− the eight substances` · `+ eight element tiles` · `+ switch: English or Latin names`

**Metrics:** known = ? · nature = ? · sym = H, C, O, N, Ca, Cl, Mg, S (Latin: Na, K, Fe, Cu, Ag, Au, Pb, Sn)

**Interaction:** `toggle`: "From English names" / "From Latin names". The tiles change symbol and name.

### Step 6 · Why case matters · prove

**Title:** Why the small letter matters

**Scene:** The tiles go. Left: `text` "Co" (size 72) at (200, 140), one bracket under both letters (`segment`) and the text "1 symbol" (200, 215); under it "cobalt" (size 22) and "1 element: a metal" (size 16). Right: `text` "CO" (size 72) at (600, 140), two short brackets, one under each letter, labelled "C" and "O"; under it "carbon + oxygen" and "2 elements: a poisonous gas". Bottom: a `panel` (x 150, y 340, w 500): "Every capital letter starts a new symbol."

**Body:**

Read symbols letter by letter. <b>A capital letter always starts a new element</b>, and a small letter belongs to the capital in front of it.

So Co is one symbol: cobalt, a hard grey metal. CO is two symbols, C and O: carbon and oxygen joined together into a poisonous gas called carbon monoxide.

**Callout (warn):** Writing CO when you mean Co turns a metal into a poisonous gas. Always check that the second letter of a symbol is small.

**Changes:** `− element tiles` · `+ Co beside CO` · `+ the capital-letter rule`

**Metrics:** known = ? · nature = ? · sym = Co ≠ CO

### Step 7 · All 118 · explore

**Title:** All the elements in one table

**Scene:** Co and CO go. A full `periodicTable` (18 columns, f-block below; top-left (58, 40), cell 38, cellH 36, symbols). The chosen elements are highlighted with a `heat` shading by share, others faded. A caption `text` under it (400, 405, size 16) gives the shares. Body: O, C, H, N. Crust: O, Si, Al, Fe. Air: N, O, Ar.

**Body:**

Chemists have found or made <b>118 elements</b>, and they fit in one chart, the <b>periodic table</b>, one box each. 94 of them are found in nature, some only in tiny traces. Scientists have made the rest, often only a speck at a time.

A handful of elements make up most of everything. Switch between your body, the Earth's crust (its rocky outer layer) and the air.

**Callout (insight):** Four elements, oxygen, carbon, hydrogen and nitrogen, make up 96% of your body's mass. Most of that oxygen and hydrogen is in water.

**Changes:** `− Co and CO` · `+ the periodic table` · `+ switch: body, crust or air`

**Metrics:** known = 118 · nature = 94 · sym = O, C, H, N (crust: O, Si, Al, Fe; air: N, O, Ar)

**Interaction:** `toggle`: "Your body" / "Earth's crust" / "The air". Captions: "Your body by mass: oxygen 65%, carbon 18%, hydrogen 10%, nitrogen 3%"; "Earth's crust by mass: oxygen 46%, silicon 28%, aluminium 8%, iron 5%"; "Air by volume: nitrogen 78%, oxygen 21%, argon 0.9%".

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Left: six element tiles in two rows (H, C, O / Na, Fe, Au), centres x 90, 210, 330 and y 150, 290. Right: `panel` "Rules" (x 420, y 70, w 350): "Element: can't be split", "118 elements, 94 in nature", "Symbol: 1 or 2 letters", "Capital first, small second", "Some symbols come from Latin".

**Body:**

<ul class="takeaways"><li>An <b>element</b> is a pure substance that can't be broken down into simpler substances.</li><li>Most substances are elements joined together: water is hydrogen and oxygen, salt is sodium and chlorine.</li><li>There are <b>118 elements</b>, one box each in the periodic table; 94 are found in nature.</li><li>Every element has a <b>symbol</b> of one or two letters: a capital, then a small letter.</li><li>Some symbols come from Latin names: Na (sodium), Fe (iron), Au (gold).</li></ul>

**Callout (next):** Next: what is the smallest possible piece of gold? Cut it in half again and again to find out.

**Changes:** `− periodic table` · `+ six tiles` · `+ rules`

**Metrics:** known = 118 · nature = 94 · sym = H, C, O, Na, Fe, Au

## Recap

- An element is a pure substance that can't be broken down into simpler substances.
- Most substances are two or more elements joined together.
- There are 118 elements in the periodic table; 94 are found in nature.
- Symbols have one or two letters: a capital, then a small letter.
- Some symbols come from Latin: Na, K, Fe, Cu, Ag, Au, Pb, Sn.

## Practice

1. What is the symbol for oxygen? For calcium? — **Answer:** O; Ca — _Why:_ both come from the English names; the second letter of Ca is small.
2. Which element has the symbol Fe? — **Answer:** iron — _Why:_ Fe comes from its Latin name, ferrum.
3. Heating a white powder gives off a gas and leaves a different solid. Is the powder an element? — **Answer:** no — _Why:_ it broke down into simpler substances, and an element can't.
4. How many elements are shown in NaCl? In CO? In Co? — **Answer:** 2; 2; 1 — _Why:_ count the capital letters: Na and Cl; C and O; Co is one symbol.
5. Your body has a mass of 40 kg. About how much of it is oxygen, if oxygen is 65% of your mass? — **Answer:** 26 kg — _Why:_ $0.65 \times 40 = 26$ kg.

## Visuals needed

- `card`: substances to sort and tap (tone `result` when tapped).
- Element tile (no kit entity): built from `rect` + two or three `text`s (symbol size 40, name size 16, Latin name size 14).
- `periodicTable`: full layout with f-block, `highlight` + `fadeOthers` + `heat` per toggle.
- `segment` with arrow heads for the breaking-down chain and brackets under Co / CO.

## Next up

`atoms`: cut a piece of gold in half again and again, and you reach the smallest piece that is still gold: an atom.
