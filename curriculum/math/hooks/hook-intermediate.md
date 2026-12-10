---
id: hook-intermediate
module: hooks
title: A rope around the Earth
summary: Add 1 metre to a rope wrapped around the whole Earth. Could a cat crawl under it?
level: intermediate
minutes: 3
requires: []
curricula: [Hook for the Intermediate layer (Modules 04–08)]
---

# A rope around the Earth

## Why this matters

Our feeling for size says the answer must be tiny. Two lines of algebra say otherwise, and they say it for a football and for the Earth at once. The Intermediate layer is where letters, formulas and shapes start working for you.

## Metrics (HUD)

| key  | label  | meaning                                    |
| ---- | ------ | ------------------------------------------ |
| r    | Radius | the radius of the ball the rope goes round |
| rope | Rope   | the rope's length after adding 1 m         |
| gap  | Gap    | how high the rope stands off the surface   |

## Storyboard

### Step 1 · The puzzle · problem

**Title:** One extra metre

**Scene:** Centre: a large `circle` (the Earth, r 150, tone `blue`) at (400, 230), labelled "Earth: 40,000 km round". A snug rope `circle` on it (tone `given`, width 3). A small tag "+ 1 m" (tone `result`) on the rope. `text` "gap = ?" (tone `unknown`) to the right.

**Body:**

Wrap a rope tightly around the Earth's equator. It is about <b>40,000 km</b> long.

Now add <b>just 1 metre</b> to the rope and lift it so it stands the same height off the ground all the way round. How big is the gap under it?

**Changes:** `+ Earth` · `+ rope` · `+ gap question`

**Metrics:** radius = ? · rope = ? · gap = ?

### Step 2 · Your guess · predict

**Title:** What fits under the rope?

**Scene:** As step 1, with the rope drawn a little away from the Earth (exaggerated) and "?" in the gap.

**Body:**

1 metre spread over 40,000 km. Make a guess.

**Interaction:** `predict`

- Question: "What could fit under the rope?"
- "Nothing: the gap is thinner than a hair" — hint: "That is what most people feel. Let the algebra decide in a moment."
- "An ant, at most (about 1 mm)" — hint: "Bigger than that. The gap doesn't depend on how big the Earth is."
- "A cat could crawl under (about 16 cm)" ✓
- "A person could walk under (about 2 m)" — hint: "Too big: 1 m of extra rope can't lift it that high."

**After the reveal:** "A cat fits: the gap is about <b>16 cm</b>. And here is the strange part: it is 16 cm for a football too."

**Changes:** `~ rope lifted (exaggerated)` · `+ "?" in the gap`

**Metrics:** radius = ? · rope = ? · gap = ?

### Step 3 · Try other balls · explore

**Title:** Football, wheel, Earth

**Scene:** The ball is redrawn so the lifted rope always has screen radius 180 at (330, 230); the ball's screen radius is 180 × r ÷ (r + 0.159). Right: an inset (x 560–760, y 120–330) zoomed to real size near the ground: a ground line, the rope line 15.9 cm above it, a double arrow "15.9 cm" and a small cat-sized box labelled "cat, about 15 cm tall".

**Body:**

Pick a ball. The rope is always 1 m longer than the ball's circumference.

<b>The gap never changes.</b> For a football the 16 cm is easy to see. For the Earth it is still 16 cm, just too small to see next to the planet.

**Interaction:** `toggle` ball: "Football (r = 11 cm)", "Bicycle wheel (r = 35 cm)", "Giant wheel (r = 60 m)", "Earth (r = 6371 km)". Start: Football.

**Changes:** `~ ball resized` · `+ real-size inset` · `+ toggle`

**Metrics:** radius = 11 cm / 35 cm / 60 m / 6371 km · rope = 1.69 m / 3.20 m / 378.0 m / 40,030 km + 1 m · gap = 15.9 cm (always)

Check values (circumference $2\pi r$, then + 1 m): football 0.691 m → 1.691 m · wheel 2.199 m → 3.199 m · giant wheel 376.99 m → 377.99 m · Earth 40,030 km → 40,030 km + 1 m.

### Step 4 · Why size doesn't matter · derive

**Title:** The radius cancels

**Scene:** A `panel`, lines revealed together: "old rope: $C = 2\pi r$" · "new rope: $C + 1 = 2\pi (r + g)$" · "expand: $C + 1 = 2\pi r + 2\pi g$" · "take away $C = 2\pi r$: $1 = 2\pi g$" · "$g = \dfrac{1}{2\pi} \approx 0.159$ m". The letter $r$ fades out of the last line (tone `muted` strike).

**Body:**

Call the radius $r$ and the gap $g$. The new rope goes round a circle of radius $r + g$, so its length is $2\pi(r + g)$.

Take the old length away from both sides and <b>$r$ disappears</b>. The gap is $1 \div 2\pi$, about 16 cm, whatever the size of the ball.

**Callout (warn):** Our sense of size says "1 m is nothing next to 40,000 km". But the gap doesn't depend on the 40,000 km at all, only on the extra metre.

**Changes:** `− inset` · `+ algebra panel`

**Metrics:** radius = r · rope = 2πr + 1 m · gap = 15.9 cm

### Step 5 · Your Intermediate path · recap

**Title:** What you'll learn next

**Scene:** Five module cards: "04 Algebra: letters that cancel" · "05 Functions & graphs" · "06 Geometry & measurement: circles and π" · "07 Coordinate geometry" · "08 Trigonometry: heights you can't climb".

**Body:**

You just used a formula with letters, expanded a bracket and took the same thing from both sides. The Intermediate layer builds all of it: algebra, graphs, shapes, circles and triangles.

<b>Letters let you solve a whole family of problems at once</b>, the football and the Earth in one line.

**Callout (next):** Start with algebra lesson 1: letters for numbers you don't know yet.

**Changes:** `− panel` · `+ module cards`

**Metrics:** radius = r · rope = 2πr + 1 m · gap = 15.9 cm

## Visuals needed

- Circles at changing screen scale with a fixed outer rope; real-size inset from `segment`, `polygon` and `text`.
- Module cards.
