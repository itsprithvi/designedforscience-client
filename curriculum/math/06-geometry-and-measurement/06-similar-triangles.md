---
id: similar-triangles
module: 06-geometry-and-measurement
title: Similarity and Thales' theorem
summary: Measure a tree you can't climb, using only its shadow and a stick. Similar triangles do the work.
level: intermediate
minutes: 10
requires: [triangles, ratios, congruent-triangles]
curricula: [CBSE 10, ICSE 10, IGCSE, IB MYP 4, Common Core 8.G.A.5, Common Core HSG-SRT.A-B]
---

# Similarity and Thales' theorem

## Why this matters

Over 2500 years ago, people measured tall things they could never climb, using only shadows. The trick is that a small triangle and a big triangle can have exactly the same shape. Then one measurement on the small one tells you the matching one on the big one.

## Goals

1. Know what similar means and what a scale factor is (ticks at step 2)
2. See that similar shapes multiply lengths, they do not add (ticks at step 3)
3. Prove that two equal angles are enough (AA), using the Basic Proportionality Theorem (ticks at step 6)
4. Use similar triangles to find an unknown length (ticks at step 7)

## Misconceptions this lesson fixes

- **Adding the same amount to every side keeps the shape** → 3-4-5 with 2 added to each side gives 5-6-7, which is a different shape (step 3).
- **Matching sides are the ones in the same position on the page** → corresponding sides are matched by their angles, not by where they are drawn (step 4).

## Metrics (HUD)

| key  | label        | meaning                            |
| ---- | ------------ | ---------------------------------- |
| k    | Scale factor | big length ÷ matching small length |
| tree | Tree height  | the unknown we want                |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. In the shadow scenes, 1 m = 30 px.

### Step 1 · Shadow and a stick · problem

**Title:** How tall is the tree?

**Scene:** Ground `line` at y = 440. A pole: vertical `segment` 45 px tall at x = 120, labelled 1.5 m, with its shadow `segment` along the ground 60 px long, labelled 2 m. A tree: vertical `segment` 270 px tall at x = 400, labelled `?`, with its shadow 360 px long along the ground, labelled 12 m. Faint parallel sun rays (`ray`s) run from top-left down to each shadow tip.

**Body:**

A pole 1.5 m tall casts a shadow 2 m long. At the same moment, a tree casts a shadow 12 m long.

You can't climb the tree. Can the shadows tell you how tall it is?

**Changes:** `+ pole, tree and their shadows`

**Metrics:** k = ? · tree = ?

### Step 2 · Same shape, any size · explore

**Title:** What "similar" means

**Scene:** Clear. A small `polygon` triangle with sides 3, 4, 5 units (1 unit = 30 px) at the left. A `slider` enlarges a copy of it from the bottom-left corner, from ×1 to ×3. All three side labels update. The three angle arcs keep the same labels throughout.

**Body:**

Zoom in on a photo. Everything gets bigger, but nothing changes shape. Two shapes are <b>similar</b> if one is a zoomed copy of the other. We write $\triangle ABC \sim \triangle PQR$.

When you zoom, <b>every length is multiplied by the same number</b>. That number is the <b>scale factor</b>. The angles do not change at all.

**Changes:** `− shadow scene` · `+ 3-4-5 triangle with a zoomed copy`

**Metrics:** k = live slider value · tree = ?

**Interaction:** `slider`: scale factor 1 to 3. At ×2 the copy's sides read 6, 8, 10.

### Step 3 · Add or multiply? · predict

**Title:** Which one is the same shape?

**Scene:** The 3-4-5 triangle at left. Two candidates at right: triangle X with sides 5, 6, 7 (each side + 2) and triangle Y with sides 6, 8, 10 (each side × 2). Both drawn to scale.

**Body:**

Here are two bigger triangles. In X, we <b>added</b> 2 to every side. In Y, we <b>multiplied</b> every side by 2.

Which one is similar to the original?

**Callout (warn):** Adding the same amount to every side changes the shape. 3-4-5 has a right angle; 5-6-7 does not. Similar means every side is multiplied by the same scale factor.

**Changes:** `+ two candidate triangles`

**Metrics:** k = 2 (for Y) · tree = ?

**Interaction:** `predict`: "Which triangle is similar to 3-4-5?" Choices: X (5, 6, 7); Y (6, 8, 10); both. Correct: Y. Hint for X or both: "Check the corner. Lay the small triangle in the corner of X: does the square corner still fit?" After answering, the small triangle is laid into each corner; it fits Y's right angle and misses X's.

### Step 4 · Two angles are enough · derive

**Title:** The AA test

**Scene:** A small triangle with angles 40° and 60° marked, and a big triangle with angles 40° and 60° marked. The third angle of each fills in: 180° − 40° − 60° = 80°. Matching sides are coloured by the angle they face: the side opposite 40° red, opposite 60° blue, opposite 80° yellow.

**Body:**

If two triangles share two angles, say 40° and 60°, then the third angles also match, because every triangle adds to 180°. Both third angles are 80°.

So the triangles have the <b>same three angles</b>. Are they then always similar? The next step shows yes. This test is called <b>AA</b>.

**Callout (tip):** Match sides by the angle opposite them, not by where they sit on the page. The side opposite 40° in one triangle matches the side opposite 40° in the other.

**Changes:** `− the 3-4-5 triangles` · `+ two triangles with the same angles`

**Metrics:** k = ? · tree = ?

### Step 5 · Equal steps stay equal · prove

**Title:** Parallel lines cut both sides in equal steps

**Scene:** Big triangle A (300, 160), B (150.3, 420), C (667.3, 420). Side AB is split into 3 equal steps by points D₁, D₂. Through each, a `line` parallel to BC (parallel arrow marks) cuts AC at E₁, E₂. Then (a) the small top triangle A-D₁-E₁ is copied as a ghost and slid down along AB by one step: its top lands on D₁, its left side covers D₁D₂ exactly, and its bottom side lies on the parallel through D₂; its slanted right side (a copy of AE₁, call it D₁F) is highlighted. (b) That highlighted segment D₁F slides sideways along the parallel lines, keeping its direction, until its top end reaches E₁; its bottom end, sliding along the next parallel, arrives exactly at E₂. Repeat for the third strip. Labels show AE₁ = E₁E₂ = E₂C.

**Body:**

Split side AB into three equal steps. Through each step mark, draw a line parallel to BC.

Slide the little top triangle down AB by one step. It fits the next step exactly, and its slanted side is a copy of AE₁. Now slide that slanted side sideways along the parallel lines until its top reaches E₁. It still points the same way as AC, so it lies on AC. It becomes E₁E₂, so E₁E₂ = AE₁. AC is cut into <b>three equal steps too</b>. Lines parallel to one side cut the other two sides <b>in the same ratio</b>.

**Callout (tip):** This is the <b>Basic Proportionality Theorem</b> (BPT), also called Thales' theorem, especially in India. It works for any number of equal steps. In the UK and USA, "Thales' theorem" usually means a different fact, about circles: the angle in a semicircle is 90°.

**Changes:** `+ three equal steps on AB` · `+ parallel lines` · `+ sliding copies on AC`

**Metrics:** k = ? · tree = ?

### Step 6 · The theorem with numbers · prove

**Title:** Why same angles means same shape

**Scene:** Keep only one parallel: D (200.2, 333.3) on AB and E (544.9, 333.3) on AC, with `segment` DE parallel to BC. Labels: AD = 4, DB = 2, AE = 6, EC = 3. `panel`: "AD ÷ AB = 4 ÷ 6 = 2/3", "AE ÷ AC = 6 ÷ 9 = 2/3", "DE ÷ BC = 2/3". Faint ghost copies of the top triangle from step 5 line up along each strip: 2 of their bottom sides fill DE, 3 fill BC. The small triangle ADE is highlighted inside ABC.

**Body:**

DE is parallel to BC, so it splits AB and AC in the same ratio: 4 : 2 and 6 : 3. Measured from A, both are $\frac{2}{3}$ of the way down. Lay copies of the little top triangle from step 5 along the strips: 2 of their bottom sides fill DE, and 3 fill BC. So DE is also $\frac{2}{3}$ of BC.

Now look at triangle ADE. It shares angle A with ABC, and its other angles are corresponding angles on parallel lines, so they match too. <b>Every side is $\frac{2}{3}$ of the big one.</b> Same angles really do mean same shape: AA works.

**Callout (insight):** Any triangle with the same angles as ABC can be slid into corner A like this, with its third side parallel to BC. So any two triangles with the same angles are similar.

**Changes:** `− extra parallels and ghosts` · `+ one parallel DE with lengths`

**Metrics:** k = 3/2 · tree = ?

### Step 7 · Measure the tree · technique

**Title:** Solving with the shadows

**Scene:** Back to the shadow scene. Two right triangles are shaded: pole-shadow-ray and tree-shadow-ray. The sun-ray angle at each shadow tip is marked equal (sun rays are parallel). Right angles at the base of the pole and tree. `panel`: "scale factor = 12 ÷ 2 = 6", "tree = 1.5 × 6 = 9 m".

**Body:**

The sun's rays are parallel, so they hit the ground at the same angle for the pole and the tree. Both stand at a right angle to the ground. Two equal angles: the triangles are <b>similar</b>.

The tree's shadow is 12 ÷ 2 = 6 times as long as the pole's. So the tree is 6 times as tall: 1.5 × 6 = <b>9 m</b>.

**Changes:** `+ two shaded triangles` · `~ tree = 9 m`

**Metrics:** k = 6 · tree = 9 m

### Step 8 · Other ways to check · insight

**Title:** Tests with sides: SSS and SAS similarity

**Scene:** Two `toggle` cases. Case "SSS": triangles 4-6-8 and 6-9-12 with ratio labels 6/4 = 9/6 = 12/8 = 1.5. Case "SAS": two sides 3 and 5 with a 50° angle between, and sides 6 and 10 with a 50° angle between; ratios 6/3 = 10/5 = 2.

**Body:**

You can also check sides. If all three pairs of sides have the <b>same ratio</b>, the triangles are similar (SSS similarity). If two pairs have the same ratio and the angle <b>between</b> them is equal, they are similar too (SAS similarity).

Why? Zoom the small one by that ratio. Now its sides match the big one exactly. SSS or SAS congruence says those facts fix the triangle, so the shapes are the same.

**Changes:** `− shadow scene` · `+ two side-ratio tests (toggle)`

**Metrics:** k = 1.5 or 2 · tree = 9 m

**Interaction:** `toggle`: SSS similarity / SAS similarity.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The shadow picture with tree = 9 m, and the triangle with parallel DE beside it.

**Body:**

- Similar shapes are zoomed copies: same angles, all lengths × the same scale factor.
- Multiply, don't add: adding the same amount to each side changes the shape.
- AA: two equal angles make triangles similar.
- Basic Proportionality Theorem (Thales' theorem): a line parallel to one side cuts the other two in the same ratio.
- Side tests: all three ratios equal (SSS), or two ratios with the angle between equal (SAS).

**Callout (next):** Later: all right triangles with the same angle are similar, so their side ratios are fixed. Those ratios are called sin, cos and tan.

**Changes:** `+ summary`

**Metrics:** k = 6 · tree = 9 m

## Recap

- Similar: same shape, lengths multiplied by one scale factor, angles unchanged.
- AA is enough, because the third angle follows from 180°.
- Basic Proportionality Theorem (Thales' theorem): a parallel to one side splits the other two sides in the same ratio.
- SSS and SAS similarity use equal ratios of sides.
- Unknown length = known matching length × scale factor.

## Practice

1. Are triangles with sides 4, 6, 8 and 6, 9, 12 similar? — **Answer:** Yes, scale factor 1.5 — _Why:_ $6 \div 4 = 9 \div 6 = 12 \div 8 = 1.5$.
2. Two triangles are similar with scale factor 3. A side of the small one is 5 cm. How long is the matching side? — **Answer:** 15 cm — _Why:_ $5 \times 3 = 15$.
3. One triangle has angles 40° and 60°. Another has angles 60° and 80°. Are they similar? — **Answer:** Yes — _Why:_ the third angles are 80° and 40°, so both have 40°, 60°, 80° (AA).
4. In triangle ABC, DE is parallel to BC with D on AB and E on AC. AD = 3 cm, DB = 6 cm, AE = 4 cm. Find EC. — **Answer:** 8 cm — _Why:_ $AD : DB = 3 : 6 = 1 : 2$, so $EC = 2 \times 4 = 8$.
5. A person 1.6 m tall casts a 2.4 m shadow. At the same time a building casts a 30 m shadow. How tall is the building? — **Answer:** 20 m — _Why:_ scale factor $30 \div 2.4 = 12.5$, and $1.6 \times 12.5 = 20$.

## Visuals needed

- `polygon`: uniform scaling about a vertex via slider, with live side labels; sides coloured by opposite angle; ghost copies that slide along a side.
- `line`: parallels through points on a side, with arrow marks.
- `segment`, `ray`: pole, tree, shadows, sun rays.
- `angle`: equal-angle marks (same number of arcs) and right-angle squares.
- `panel`.

## Next up

`trig-ratios`: Right triangles with the same angle are similar, so the ratio of their sides depends only on the angle. Those ratios are sin, cos and tan.
