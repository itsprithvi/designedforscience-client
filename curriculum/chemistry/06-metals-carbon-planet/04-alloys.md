---
id: alloys
module: 06-metals-carbon-planet
title: 'Alloys: why steel beats iron'
summary: A ring of pure 24 carat gold bends out of shape, so jewellers use 22 carat. Mixing in a little of another metal makes a metal stronger, and the reason is in its layers of atoms.
level: beginner
minutes: 8
requires: [metallic-bonding]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Alloys: why steel beats iron

## Why this matters

Pure gold is so soft that a ring made of it slowly bends out of shape, so most jewellery in India is 22 carat, stamped 916. Pure iron bends easily too, but add a tiny bit of carbon and you get steel, strong enough for bridges. Mixing metals into alloys is one of the oldest and most useful tricks in chemistry, and the reason it works is in the layers of atoms inside a metal.

## Goals

1. Explain why a pure metal bends: its layers of atoms slide over each other (ticks at step 2)
2. Explain why an alloy is harder: different-sized atoms stop the layers sliding (ticks at step 3)
3. Turn carats into a percentage and a hallmark number (ticks at step 4)
4. Describe steel and stainless steel, and name common alloys and their uses (ticks at step 7)

## Misconceptions this lesson fixes

- **Mixing in a cheaper metal must make a weaker metal** → the different-sized atoms jam the layers, so the alloy is harder (step 3).
- **An alloy is a compound with a fixed formula** → it is a mixture: gold can be 22, 18 or 14 carat (steps 4 and 7).
- **Adding something that isn't a metal (carbon) must spoil iron** → a quarter of a percent of carbon turns soft iron into strong steel (step 6).

## Metrics (HUD)

| key    | label      | meaning                                  |
| ------ | ---------- | ---------------------------------------- |
| made   | Made of    | what the metal is made of                |
| layers | Layers     | whether the layers of atoms slide easily |
| gold   | Gold in it | the share of gold (carat steps)          |

Checked values (python3): carats are parts of gold out of 24: 24 → 100 %, 22 → 22 ÷ 24 = 91.67 % (91.7 %, hallmark 916), 18 → 75.0 % (750), 14 → 58.33 % (58.3 %, 585). Gold in a 10 g piece: 10.00, 9.17, 7.50, 5.83 g; other metals 0, 0.83, 2.50, 4.17 g. Atomic radii: gold 144 pm, copper 128 pm, so copper atoms are smaller. Mild steel is about 0.25 % carbon; stainless steel about 18 % chromium and 8 % nickel; brass about 70 % copper and 30 % zinc; bronze about 88 % copper and 12 % tin.

## Storyboard

### Step 1 · 22 carat · problem

**Title:** Why mix a cheaper metal into gold?

**Scene:** Left: a ring of pure gold (`polygon`, tone given) squashed out of shape, labelled "24 carat: pure gold" and "bends out of shape". Right: a round ring (`circle`, tone given, thick) labelled "22 carat: gold + a little copper" and "keeps its shape", with a small hallmark `text` "916" beside it. Bottom: `text` "Less gold, yet stronger. Why?" (tone unknown).

**Body:**

Pure gold is beautiful but very soft. A ring of pure 24 carat gold slowly bends and scratches as you wear it.

So jewellers mix in a little copper or silver to make <b>22 carat gold</b>, stamped with the number 916. It has less gold in it, yet it is <b>harder</b>. How can adding a cheaper metal make gold stronger?

**Callout (concept):** An alloy is a metal mixed with small amounts of other elements, usually other metals.

**Changes:** `+ a bent ring of pure gold` · `+ a round ring of 22 carat gold` · `+ the question`

**Metrics:** made = ? · layers = ? · gold = ?

### Step 2 · Push the layers · explore

**Title:** In a pure metal, layers of atoms slide

**Scene:** The rings go. A block of metal as 4 rows of 9 identical gold ions (`circle`s, r 22, tone given, each with "+"), 48 apart, in a faint blue rectangle labelled "sea of electrons" (from the metallic bonding lesson). A push arrow (`segment`) at the left of the top two rows. A slider moves the top two rows right by up to one atom (48 units). Under the block: `text` "The layers slide: the metal bends instead of breaking".

**Body:**

Zoom in on pure gold. Its atoms are all the same size, packed in neat <b>layers</b>, held together by a sea of shared electrons.

Push on the metal. The top layers <b>slide</b> over the ones below, and the electrons keep holding them together. That is why a pure metal bends and can be hammered into shape without breaking.

**Callout (insight):** This is why metals are malleable (can be hammered flat) and ductile (can be drawn into wire). It also means a pure metal is soft.

**Changes:** `− rings` · `+ layers of identical gold ions in a sea of electrons` · `+ slider: push`

**Metrics:** made = pure gold · layers = slide easily · gold = 24 carat

**Interaction:** `slider`: push, 0 to 1 in steps of 0.25 (starts at 0). The top two rows slide right by 0, 12, 24, 36 or 48 units.

### Step 3 · Mix in copper · predict

**Title:** What happens when some atoms are a different size?

**Scene:** The same block, but four of the gold ions are replaced by smaller copper ions (`circle`s, r 15, tone accent, "+"), and the gold ions next to them sit slightly out of line, so the layers are bumpy. Label "gold + copper (an alloy)". After the reveal: the push is applied, but the top layers move only a few units and the copper ions are ringed in red where the layers catch; `text` "The bumps jam the layers".

**Body:**

Now mix in some copper. Copper atoms are a little <b>smaller</b> than gold atoms, so the neat layers get bumpy. What happens when you push?

After the reveal:

The layers <b>can't slide</b> as easily. The different-sized atoms act like bumps that catch the layer above, so it takes a much bigger push to bend the metal.

That is why 22 carat gold is harder than 24 carat gold, and why almost every metal we use is an alloy.

**Changes:** `~ four gold ions become smaller copper ions` · `~ the layers are bumpy` · `~ (after you answer) a push barely moves them`

**Metrics:** made = gold + copper · layers = ? · gold = 22 carat (after the reveal: layers = jammed)

**Interaction:** `predict`: "You push the gold-copper alloy just as hard. What happens?" Choices: (a) "The layers slide even more easily" (b) "The layers can't slide as easily" ✔ (c) "It stops conducting electricity" (d) "The atoms join into a new compound with its own formula". Hint for (a): "The small atoms don't leave useful gaps; they make the layers bumpy, so they catch on each other." Hint for (c): "The sea of electrons is still there, so the alloy still conducts." Hint for (d): "Nothing reacts. Gold and copper are just mixed, and you can mix them in any amount."

### Step 4 · Carats · derive

**Title:** A carat is one part in 24

**Scene:** The block goes. A `table` (x 100, y 60): carat · fraction of gold · percentage · hallmark. Rows: 24 · 24 ÷ 24 · 100 % · 999; 22 · 22 ÷ 24 · 91.7 % · 916; 18 · 18 ÷ 24 · 75.0 % · 750; 14 · 14 ÷ 24 · 58.3 % · 585. The 22 row is highlighted. Under it: `text` "22 ÷ 24 = 0.9167 → 91.7 % → 916 parts in 1000".

**Body:**

Carats count gold in <b>parts out of 24</b>. 22 carat gold is 22 parts gold and 2 parts other metals. To make it a percentage, divide by 24 and multiply by 100: 22 ÷ 24 = 0.9167 = <b>91.7 %</b>.

The hallmark stamped on Indian jewellery gives the same thing in parts per thousand: 916 means 916 parts of gold in every 1000. The purest gold sold, marked 999, is 99.9 % gold.

**Callout (tip):** Any number of carats works the same way: 18 carat is 18 ÷ 24 = 0.75, so 75 % gold, hallmark 750.

**Changes:** `− the block of atoms` · `+ table of carats, percentages and hallmarks`

**Metrics:** made = gold + copper and silver · layers = jammed · gold = 22 carat = 91.7 %

### Step 5 · Pick a carat · explore

**Title:** How much gold is in a 10 g chain?

**Scene:** The table goes. A bar for a 10 g gold chain (`rect`s, x 80–720, 64 units per gram): a gold part (tone given) and an "other metals" part (tone accent), labelled with their masses above and below. Above the bar: `text` "22 carat = 22 ÷ 24 = 91.7 % gold" and "hallmark 916". Under the bar: how hard it is ("very soft", "good for jewellery", "harder", "harder still"). A slider picks the carat: 14, 18, 22 or 24 (starts at 22).

**Body:**

Slide through the carats for a 10 g gold chain. The gold part of the bar shrinks as the carat number falls, and the metal gets <b>harder</b> as more copper and silver go in.

At 22 carat, 9.17 g of the 10 g is gold. At 18 carat it is 7.50 g, which is why 18 carat jewellery costs less and is tougher, though not as yellow.

**Callout (insight):** The alloy can be any mix you like. That is the sign of a mixture, not a compound.

**Changes:** `− table` · `+ bar for a 10 g chain: gold and other metals` · `+ slider: carat`

**Metrics:** made = gold + copper and silver · layers = jammed · gold = 91.7 % (live: 14 → 58.3 %, 18 → 75.0 %, 22 → 91.7 %, 24 → 100 %)

**Interaction:** `slider`: carat, snaps 14, 18, 22, 24 (starts at 22). The bar, its labels (gold 5.83 / 7.50 / 9.17 / 10.00 g; other metals 4.17 / 2.50 / 0.83 / 0 g), the percentage, the hallmark (585 / 750 / 916 / 999) and the hardness word update.

### Step 6 · Iron into steel · insight

**Title:** A pinch of carbon turns iron into steel

**Scene:** The bar goes. Left: "pure iron": 4 rows of 5 iron ions (`circle`s, r 20, tone muted). Right: "steel": the same rows with tiny carbon atoms (`circle`s, r 7, tone ink) sitting in some of the gaps. Under each: "soft, bends easily" and "strong and hard", with a key "• carbon atoms in the gaps". Bottom: `text` "mild steel: about 0.25 % carbon · stainless steel: iron + chromium + nickel".

**Body:**

Pure iron is quite soft. Add a tiny amount of <b>carbon</b>, about 0.25 %, and you get mild steel. The small carbon atoms sit in the gaps between the iron atoms and pin the layers in place, so steel is much <b>stronger</b>.

Add chromium and nickel and you get <b>stainless steel</b>. The chromium forms a thin, tight oxide skin, so it hardly rusts: perfect for pressure cookers, sinks and spoons.

**Callout (insight):** Carbon isn't a metal, but a pinch of it makes the biggest difference of all. That is why steel, not iron, holds up bridges and buildings.

**Changes:** `− bar` · `+ pure iron and steel side by side` · `+ carbon atoms in the gaps`

**Metrics:** made = iron + 0.25 % carbon · layers = pinned · gold = ?

### Step 7 · Alloys everywhere · insight

**Title:** Alloys you use every day

**Scene:** The atoms go. A `table` (x 50, y 50): alloy · made of · used for. Rows: steel · iron + a little carbon · bridges, cars, rods; stainless steel · iron, chromium, nickel · cookers, sinks, spoons; brass · copper + zinc · taps, diyas, keys; bronze · copper + tin · statues, bells, medals; solder · tin + other metals · joining wires; 22 carat gold · gold + copper, silver · jewellery.

**Body:**

Almost every metal object around you is an alloy. Brass taps and diyas are copper with zinc. Bronze statues and bells are copper with tin. Solder, which joins wires in electronics, melts at a low temperature.

Each alloy is mixed to get the right properties: harder, tougher, more resistant to rust, or easier to melt.

**Callout (warn):** An alloy is a mixture, not a compound. Its metals are not chemically joined, it has no fixed formula, and you can change the amounts: brass can be 60 % or 70 % copper.

**Changes:** `− the atoms` · `+ table of six alloys`

**Metrics:** made = metal + other elements · layers = jammed · gold = ?

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Left: the pure-metal block (small, layers in line) labelled "pure: layers slide". Right: the alloy block (small, bumpy) labelled "alloy: layers jam". Below: `text` "22 carat = 22 ÷ 24 = 91.7 % gold".

**Body:**

- In a pure metal, the atoms are all the same size, so the <b>layers slide</b>: pure metals are soft.
- In an <b>alloy</b>, atoms of a different size make the layers bumpy, so they can't slide as easily: alloys are harder.
- An alloy is a mixture, not a compound: its make-up can vary.
- Carats are parts of gold out of 24: 22 carat = 91.7 % gold, hallmark 916.
- Steel is iron with a little carbon; stainless steel adds chromium and nickel and hardly rusts.

**Callout (next):** Next: carbon itself. Why can this one element build millions of compounds, including every living thing?

**Changes:** `− table` · `+ pure metal and alloy side by side`

**Metrics:** made = metals mixed · layers = slide (pure) or jam (alloy) · gold = 22 carat = 91.7 %

## Recap

- Pure metals are soft because their identical atoms sit in layers that slide over each other.
- In an alloy, atoms of different sizes disrupt the layers, so the alloy is harder and stronger.
- An alloy is a mixture: no fixed formula, and the amounts can vary.
- Carat = parts of gold in 24 parts: percentage = carat ÷ 24 × 100 %.
- Steel (iron + carbon), stainless steel (+ chromium, nickel), brass (copper + zinc), bronze (copper + tin) and solder are common alloys.

## Practice

1. Why is pure gold soft? — **Answer:** its atoms are all the same size, so the layers slide over each other easily — _Why:_ nothing stops one layer moving over the next.
2. Why is brass harder than pure copper? — **Answer:** the zinc atoms are a different size and stop the layers of copper atoms sliding — _Why:_ a bumpy layer catches on the one above it.
3. What percentage of an 18 carat ring is gold? — **Answer:** 75 % — _Why:_ 18 ÷ 24 = 0.75 = 75 %.
4. A bangle is stamped 916 and has a mass of 20 g. How much gold is in it? — **Answer:** about 18.3 g — _Why:_ 916 means 91.6 % gold (22 carat): 20 × 0.916 = 18.32 g, or 20 × 22 ÷ 24 = 18.33 g.
5. A student says, "Steel is a compound of iron and carbon." Explain what is wrong. — **Answer:** steel is an alloy, a mixture, not a compound — _Why:_ the carbon atoms just sit in gaps between the iron atoms, and the amount of carbon can vary; a compound has fixed proportions.

## Visuals needed

- `circle`: gold ions with "+", smaller copper ions, iron ions, tiny carbon atoms; the round ring.
- `polygon`: the bent ring.
- `rect`: the sea of electrons behind the layers; the 10 g bar.
- `segment`: the push arrow.
- `table`: carats and hallmarks; six alloys.

## Next up

`carbon-compounds`: carbon, the pinch that makes steel, can also form chains, rings and millions of compounds, including all the molecules of life.
