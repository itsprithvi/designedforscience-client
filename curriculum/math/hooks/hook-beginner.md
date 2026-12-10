---
id: hook-beginner
module: hooks
title: Can folding paper reach the Moon?
summary: Fold one sheet of paper 42 times. Guess how thick it gets, then find out.
level: beginner
minutes: 3
requires: []
curricula: [Hook for the Beginner layer (Modules 00–03)]
---

# Can folding paper reach the Moon?

## Why this matters

Most people guess wrong here, and that is the point. Doubling grows much faster than our sense of size expects. The Beginner layer gives you the tools (counting, place value, multiplying, powers) to see why in one line.

## Metrics (HUD)

| key   | label     | meaning                            |
| ----- | --------- | ---------------------------------- |
| folds | Folds     | how many times the paper is folded |
| thick | Thickness | how thick the folded stack is      |
| times | × paper   | how many sheets thick the stack is |

## Storyboard

### Step 1 · The puzzle · problem

**Title:** Fold it 42 times

**Scene:** Left: a sheet of paper drawn edge-on as a thin bar (x 120–420, y 300, tone `given`), labelled "0.1 mm thick". Right: `text` "fold 42 times → ?" (tone `unknown`, size 30) at (600, 200). A small Moon (`circle`, r 30, tone `muted`) top right at (700, 70).

**Body:**

A sheet of paper is about <b>0.1 mm</b> thick. Fold it in half and it is 2 sheets thick. Fold it again and it is 4 sheets thick.

Imagine you could keep folding the same sheet, <b>42 times</b>. How thick would it be?

**Changes:** `+ paper` · `+ question` · `+ Moon`

**Metrics:** folds = ? · thickness = ? · × paper = ?

### Step 2 · Your guess · predict

**Title:** How tall is the stack?

**Scene:** As step 1, with four answer cards along the bottom matching the choices.

**Body:**

Make a guess before you see it. There is no penalty for being wrong.

**Interaction:** `predict`

- Question: "After 42 folds, how tall is the stack?"
- "About as tall as you" — hint: "Adding 0.1 mm 42 times would give only 4.2 mm. But folding doesn't add, it doubles."
- "About as tall as a tall building" — hint: "A good guess, but the doubling keeps going long after that."
- "Higher than Mount Everest, but not much further" — hint: "Everest comes at about 27 folds. There are 15 more doublings after that."
- "Past the Moon" ✓

**After the reveal:** "Past the Moon: about <b>440,000 km</b>. The Moon is 384,400 km away. Let's fold it and watch."

**Changes:** `+ answer cards`

**Metrics:** folds = ? · thickness = ? · × paper = ?

### Step 3 · Fold it yourself · explore

**Title:** Fold, fold, fold

**Scene:** A vertical height ladder at x ≈ 260 on a power-of-ten scale: 0.1 mm at the bottom (y 410), 1,000,000 km at the top (y 40), equal spacing for each ×10. Landmark ticks on its right with labels: "0.1 mm · paper", "1 cm", "1.6 m · you", "830 m · tallest building", "8.8 km · Everest", "100 km · edge of space", "384,400 km · Moon". A bar (tone `result`) grows up the ladder to the stack's thickness; the landmark it has just passed is highlighted. Right: a `panel` "0.1 mm × 2 × 2 × … (n times)".

**Body:**

Drag the slider to fold. Each fold <b>doubles</b> the stack, so on this ladder every fold moves it up by the same amount.

Watch for the fold that passes you (14), Everest (27) and the edge of space (30).

**Interaction:** `slider` folds, 0–42, step 1, start 0.

**Changes:** `+ height ladder` · `+ stack bar` · `+ slider`

**Metrics:** folds = n · thickness = 0.1 × 2ⁿ mm, in mm / cm / m / km · × paper = 2ⁿ

Check values: 7 → 1.28 cm · 10 → 10.24 cm · 14 → 1.64 m · 23 → 839 m · 27 → 13.4 km · 30 → 107 km · 41 → 219,902 km · 42 → 439,805 km.

### Step 4 · Why it explodes · derive

**Title:** Ten folds make a thousand

**Scene:** A `panel` with four lines revealed together: "$2^{10} = 1024$, about $1000$" · "10 folds: $0.1\text{ mm} \times 1024 \approx 10$ cm" · "20 folds: $\times 1000$ again $\approx 100$ m" · "40 folds: $\times 1000$ twice more $\approx 110{,}000$ km". Below: "2 more folds: × 4 → about 440,000 km" (tone `result`).

**Body:**

Ten doublings multiply by $2^{10} = 1024$, which is about a thousand. So every 10 folds makes the stack about <b>1000 times</b> thicker.

40 folds is four lots of ×1000. Two more folds double it twice, ×4, and you pass the Moon.

**Callout (warn):** Folding is not adding. 42 folds is not $42 \times 0.1$ mm $= 4.2$ mm. Each fold doubles the <b>whole</b> stack, so the growth snowballs.

**Changes:** `− ladder` · `+ doubling panel`

**Metrics:** folds = 42 · thickness = 439,805 km · × paper = 4,398,046,511,104

### Step 5 · Your Beginner path · recap

**Title:** What you'll learn next

**Scene:** Four module cards in a row, each with its colour and a one-line hook: "00 Counting & operations: what × really means" · "01 Number sense: place value, big and small numbers" · "02 Fractions, ratios & percentages" · "03 Powers, roots & logs: $2^{42}$ in one line".

**Body:**

You just used doubling, place value and powers. The Beginner layer builds each one from scratch, from counting to logs, with no gaps.

By the end, a puzzle like this takes you one line: $0.1 \times 2^{42}$ mm.

**Callout (tip):** Real paper gets too thick to fold after about 7 folds (the record is 12, with a very long sheet). The doubling is real, though: it is how savings, bacteria and viral videos grow.

**Callout (next):** Start with lesson 1: what counting really is.

**Changes:** `− panel` · `+ module cards`

**Metrics:** folds = 42 · thickness = 439,805 km · × paper = 4,398,046,511,104

## Visuals needed

- Height ladder on a power-of-ten scale with landmark ticks (build from `segment` + `text`, or `logScale`).
- Module cards (`group` boxes or `card`s with module colours).
