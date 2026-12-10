---
id: displacement-reactions
module: 04-reactions-and-equations
title: 'Displacement: the stronger metal wins'
summary: Farmers never mix blue copper sulfate spray in an iron bucket. Find out why: a more reactive metal pushes a less reactive one out of its compound and takes its place.
level: beginner
minutes: 9
requires: [balancing-equations, metals-and-non-metals]
curricula: [CBSE 10, ICSE 9, TN 10, IGCSE]
---

# Displacement: the stronger metal wins

## Why this matters

Farmers spray grapes and potatoes with a blue copper sulfate mixture, and the instructions always warn: never mix it in an iron bucket. The reason is a displacement reaction: iron is more reactive than copper, so it pushes copper out of its compound. The same contest decides which metals corrode, and how metals are got out of their ores.

## Goals

1. Describe what happens to an iron nail in copper sulfate solution (ticks at step 2)
2. Write a displacement as A + BC → AC + B (ticks at step 3)
3. Explain why displacement only goes one way (ticks at step 4)
4. Balance a displacement using the charges of the ions (ticks at step 5)
5. Tell single displacement from double displacement (ticks at step 6)
6. Predict whether a displacement will happen (ticks at step 7)

## Misconceptions this lesson fixes

- **A solid metal can't react with a solution; a bucket is only a container** → an iron nail turns copper-coloured in 20 minutes (step 2).
- **Displacement can go either way, or slowly backwards** → copper does nothing in iron sulfate, however long you wait (step 4).
- **One metal atom always swaps for one metal atom** → one $\ce{Cu^2+}$ carries the charge of two $\ce{Ag+}$, so one copper replaces two silvers (step 5).

## Metrics (HUD)

| key    | label         | meaning                                |
| ------ | ------------- | -------------------------------------- |
| pair   | Metals        | the metals in the contest              |
| winner | More reactive | the metal that ends up in the compound |
| result | Reaction?     | whether a displacement happens         |

Checked (python3 atom counts): $\ce{Fe + CuSO4 -> FeSO4 + Cu}$ (Fe 1, Cu 1, S 1, O 4 each side); $\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag}$ (Cu 1, Ag 2, N 2, O 6); $\ce{AgNO3 + NaCl -> AgCl + NaNO3}$ (Ag 1, N 1, O 3, Na 1, Cl 1). Practice: $\ce{Zn + CuSO4 -> ZnSO4 + Cu}$; $\ce{Mg + 2AgNO3 -> Mg(NO3)2 + 2Ag}$ (Mg 1, Ag 2, N 2, O 6); $\ce{BaCl2 + Na2SO4 -> BaSO4 + 2NaCl}$ (Ba 1, Cl 2, Na 2, S 1, O 4). Order used: Fe > Cu (step 2), Cu > Ag (step 5), so Fe > Ag ($\ce{Fe + 2AgNO3 -> Fe(NO3)2 + 2Ag}$ balances: Fe 1, Ag 2, N 2, O 6).

## Storyboard

### Step 1 · The blue spray bucket · problem

**Title:** Why not an iron bucket?

**Scene:** A bucket drawn as a `polygon` (x 250–550, y 150–360, tone `muted`) filled with blue spray (a blue `polygon` inside). Under it: `text` "iron bucket of copper sulfate spray" (y 378) and "Why do farmers never do this?" (y 408, tone `unknown`).

**Body:**

Grape and potato farmers spray their plants with a blue mixture made from copper sulfate (neela thotha) to stop fungus. The instructions always say: <b>never mix it in an iron bucket</b>.

A bucket is only a container. What could the iron possibly do to a blue solution?

**Callout (tip):** Copper sulfate is harmful if swallowed and stings the eyes. In a lab, wear goggles and wash your hands afterwards.

**Changes:** `+ iron bucket of blue spray` · `+ the question`

**Metrics:** pair = ? · winner = ? · result = ?

### Step 2 · Nail in blue · explore

**Title:** Leave an iron nail in copper sulfate

**Scene:** The bucket goes. A `glass` beaker (x 300, base y 360, w 200, h 220) of copper sulfate solution, label "copper sulfate solution". A grey iron nail (two `rect`s: head and shank) stands in it; a third `rect` over the part under the liquid is the copper coat. Right: a `panel` (x 470, y 110, w 300) titled "What you see": "Time: 0 minutes" (highlighted), "Nail: grey iron", "Solution: blue". A `slider` sets the time, 0–20 minutes in steps of 5: the coat grows red-brown, the liquid fades from blue to pale green, and the panel says "Nail: turning brown" / "Solution: fading blue", then at 20 "Nail: red-brown coat" / "Solution: pale green".

**Body:**

Stand a clean iron nail in blue copper sulfate solution. Drag the slider to let time pass.

After 20 minutes the nail has a <b>red-brown coat</b>, and the blue colour has faded to <b>pale green</b>. Both are new substances, so a reaction has happened.

**Callout (insight):** This is the answer to the bucket: the iron of the bucket reacts with the spray. The bucket is eaten away, and the spray loses its copper.

**Changes:** `− the bucket` · `+ nail in a beaker of copper sulfate` · `+ panel of what you see` · `+ slider: time`

**Metrics:** pair = Fe vs Cu · winner = ? (live: iron at 20 minutes) · result = ? (live: yes once time passes)

**Interaction:** `slider`: minutes 0–20, step 5 (starts at 0). The coat, the liquid colour, the panel and the metrics update.

### Step 3 · Who took whose place · insight

**Title:** Iron pushes copper out

**Scene:** The beaker goes. Partner `card`s (w 70, y 190): "Fe" (orange) next to "$\ce{SO4}$", then "+", then "Cu" (green) alone. Under them: $\ce{Fe + CuSO4 -> FeSO4 + Cu}$ (y 300, tone `result`) and "single displacement: $\ce{A + BC -> AC + B}$" (y 360).

**Body:**

The red-brown coat is <b>copper</b>. The pale green solution is iron sulfate. Iron has taken copper’s place next to the sulfate, and the copper is left on its own.

This is a <b>displacement</b> reaction: a more reactive metal displaces, or pushes out, a less reactive one from its compound. Iron wins, so iron is more reactive than copper.

**Callout (concept):** Reactive means eager to form compounds. The more reactive metal ends up in the compound; the less reactive one is left as the plain metal.

**Changes:** `− beaker and slider` · `+ partner-swap cards` · `+ the equation and its pattern`

**Metrics:** pair = Fe vs Cu · winner = iron · result = yes

### Step 4 · Swap it back? · predict

**Title:** Copper wire in iron sulfate

**Scene:** The cards go. A `glass` beaker (x 300, base y 360) of pale green iron sulfate solution with a copper wire (`rect`, tone `accent`) standing in it, `text` "copper wire" above. Right: a big "?" (x 600, y 200, tone `unknown`). After the reveal: "no change, even after a day" and "Cu + FeSO₄ → no reaction" (tone `error`).

**Body:**

Now turn it round. Put a clean copper wire into pale green iron sulfate solution and wait. What happens?

After the reveal:

<b>Nothing.</b> Copper is less reactive than iron, so it can’t push iron out of its compound.

Displacement only goes one way: the stronger metal wins every time, whichever one starts in the solution.

**Callout (warn):** A metal can displace only a less reactive metal, never a more reactive one. Copper in iron sulfate, or silver in copper sulfate: no reaction.

**Changes:** `− swap cards` · `+ copper wire in iron sulfate` · `~ (after you answer) no change`

**Metrics:** pair = Cu vs Fe · winner = iron · result = ? (after the reveal: no)

**Interaction:** `predict`: "A copper wire sits in iron sulfate solution. What happens?" Choices: (a) "Copper pushes iron out: the wire gets a grey coat" (b) "Nothing happens" ✔ (c) "The wire slowly dissolves away completely" (d) "It works, but more slowly than iron in copper sulfate". Hint for (a): "Iron beat copper in the last experiment. A weaker metal can’t push out a stronger one." Hint for (c): "Copper would have to form copper sulfate for that, and iron is holding on to the sulfate." Hint for (d): "It is not a matter of speed. Wait a day or a year: copper never takes iron’s place."

### Step 5 · Balance the swap · derive

**Title:** Why one copper replaces two silvers

**Scene:** Left: a `glass` beaker (x 200, base y 370) of solution turning blue, label "turns blue: copper ions", with a copper wire and 8 small grey `counter`s along it, labelled "silver". Right: a `panel` (x 360, y 90, w 410) titled "Balance the swap": "Copper ion: $\ce{Cu^2+}$, charge 2+", "Silver ion: $\ce{Ag+}$, charge 1+", "1 copper takes the place of 2 silver", "$\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag}$" (highlighted), "Check: Cu 1, Ag 2, N 2, O 6".

**Body:**

Copper wire in colourless silver nitrate grows shiny <b>silver crystals</b>, and the solution turns blue. Copper is more reactive than silver.

In the solution, metals are ions. A copper ion is $\ce{Cu^2+}$; a silver ion is $\ce{Ag+}$. Charges must stay balanced, so <b>one copper</b> takes the place of <b>two silver</b>: $\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag}$.

**Callout (tip):** Silver nitrate stains skin black. This is a lovely demonstration in a dish, with gloves and goggles, but never touch the solution.

**Changes:** `− iron sulfate beaker` · `+ copper wire growing silver` · `+ panel balancing the swap`

**Metrics:** pair = Cu vs Ag · winner = copper · result = yes

### Step 6 · Single or double · explore

**Title:** One swap or two?

**Scene:** The beaker and panel go. Partner `card`s (y 190) that slide to new partners, an equation (y 300) and the pattern (y 360). A `toggle` with four states:

- **Single: before:** "Fe" + "Cu"·"$\ce{SO4}$"; $\ce{Fe + CuSO4}$.
- **Single: after:** "Fe"·"$\ce{SO4}$" + "Cu"; $\ce{Fe + CuSO4 -> FeSO4 + Cu}$; "single displacement: $\ce{A + BC -> AC + B}$".
- **Double: before:** "Ag"·"$\ce{NO3}$" + "Na"·"Cl"; $\ce{AgNO3 + NaCl}$.
- **Double: after:** "Ag"·"Cl" + "Na"·"$\ce{NO3}$"; $\ce{AgNO3 + NaCl -> AgCl + NaNO3}$; "double displacement: $\ce{AB + CD -> AD + CB}$".

**Body:**

Switch between the cards. In <b>single displacement</b>, a metal on its own swaps into a compound: $\ce{A + BC -> AC + B}$.

In <b>double displacement</b>, two compounds swap partners: $\ce{AB + CD -> AD + CB}$. You met one in state symbols: silver nitrate and salt water swap to make white silver chloride.

**Callout (insight):** A double displacement between two solutions usually shows itself as a precipitate, a solid that forms in the mixture.

**Changes:** `− wire and panel` · `+ swap cards` · `+ toggle: single or double, before or after`

**Metrics:** pair = Fe vs Cu (double: Ag⁺ and Na⁺ swap partners) · winner = iron (double: —) · result = ? (after: yes / white solid, AgCl)

**Interaction:** `toggle`: single: before | single: after | double: before | double: after (starts at single: before). Cards slide; equation, pattern and metrics update.

### Step 7 · Will it react? · technique

**Title:** Predict from what you found

**Scene:** The swap cards go. Top: `text` "You found: Fe beats Cu, and Cu beats Ag" (y 70) and "more reactive Fe > Cu > Ag less reactive" (y 105, tone `accent`). Four `card`s (w 300) in a 2 × 2 grid (x 220, 580; y 180, 300): "iron in silver nitrate", "silver in copper sulfate", "copper in silver nitrate", "copper in iron sulfate". After the answer: the two that react turn green, and notes appear under every card: "Fe > Ag: silver forms", "Ag < Cu: no change", "Cu > Ag: silver forms", "Cu < Fe: no change".

**Body:**

You found that iron beats copper, and copper beats silver. So iron must beat silver too. Tap every pair where the metal will <b>displace</b> the one in the solution.

After the reveal:

Iron and copper are both above silver, so both push silver out. Silver can’t push out copper, and copper can’t push out iron.

**Callout (tip):** Ask one question: is the solid metal more reactive than the metal in the solution? Yes means a reaction; no means nothing happens.

**Changes:** `− swap cards` · `+ the order found so far` · `+ four pairs to judge`

**Metrics:** pair = Fe, Cu, Ag · winner = Fe > Cu > Ag · result = ? (after: 2 of 4)

**Interaction:** `tap` (many), answer: "iron in silver nitrate" and "copper in silver nitrate". Hint for silver in copper sulfate: "Silver is below copper. It can’t push copper out." Hint for copper in iron sulfate: "You tried this one: copper in iron sulfate does nothing."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The four pairs go. The single-swap cards return in their "after" places with $\ce{Fe + CuSO4 -> FeSO4 + Cu}$ and the pattern, plus `text` "The more reactive metal ends up in the compound." (y 405, tone `accent`).

**Body:**

- In <b>displacement</b>, a more reactive metal pushes a less reactive one out of its compound.
- Single displacement: $\ce{A + BC -> AC + B}$, like $\ce{Fe + CuSO4 -> FeSO4 + Cu}$.
- It only goes one way: copper does nothing in iron sulfate.
- Balance with the charges: one $\ce{Cu^2+}$ replaces two $\ce{Ag+}$.
- Double displacement: two compounds swap partners, often making a precipitate.

**Callout (next):** Next: what really passes from iron to copper in displacement, and the two words for it, oxidation and reduction.

**Changes:** `− the four pairs` · `+ the iron and copper swap` · `+ the rule`

**Metrics:** pair = Fe, Cu, Ag · winner = Fe > Cu > Ag · result = stronger metal wins

## Recap

- A more reactive metal displaces a less reactive one from its compound: $\ce{A + BC -> AC + B}$.
- The reverse never happens.
- Ion charges set the numbers: $\ce{Cu + 2AgNO3 -> Cu(NO3)2 + 2Ag}$.
- Double displacement: $\ce{AB + CD -> AD + CB}$, often with a precipitate.

## Practice

1. Zinc is more reactive than copper. A strip of zinc is put in copper sulfate solution. Write the equation. — **Answer:** $\ce{Zn + CuSO4 -> ZnSO4 + Cu}$ — _Why:_ zinc takes copper’s place; copper coats the zinc.
2. A silver spoon is left in copper sulfate solution. What happens? — **Answer:** nothing — _Why:_ silver is less reactive than copper.
3. Magnesium is more reactive than silver. Balance $\ce{Mg + AgNO3 -> Mg(NO3)2 + Ag}$. — **Answer:** $\ce{Mg + 2AgNO3 -> Mg(NO3)2 + 2Ag}$ — _Why:_ $\ce{Mg^2+}$ has the charge of two $\ce{Ag+}$, and $\ce{Mg(NO3)2}$ needs two nitrates.
4. Is $\ce{BaCl2 + Na2SO4 -> BaSO4 + 2NaCl}$ single or double displacement? — **Answer:** double — _Why:_ two compounds swap partners; barium sulfate forms as a white precipitate.
5. Zinc displaces iron from iron sulfate, and iron displaces copper from copper sulfate. Many buckets are galvanised: iron coated with zinc. Is a galvanised bucket safe for copper sulfate spray? — **Answer:** no — _Why:_ zinc > iron > copper, so the zinc coat also displaces copper and is eaten away.

## Visuals needed

- Built from math-2d: the bucket (`polygon`s), the iron nail (`rect` head and shank) with a copper coat (`rect` whose fill opacity follows the slider), copper wires (`rect`, tone `accent`), silver crystals (`counter`s).
- `glass`: beakers whose liquid colour is mixed from blue to pale green by the time slider.
- `card`: partner-swap cards that keep ids so they slide to new partners; four contests to tap.
- `panel`: what you see; balancing the silver swap.

## Next up

`oxidation-and-reduction`: in every displacement, the more reactive metal hands electrons to the other metal's ions. That transfer is oxidation and reduction.
