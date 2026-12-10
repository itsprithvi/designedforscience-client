---
id: making-salts
module: 05-acids-bases-salts
title: Making a salt you can hold
summary: Turn a black powder and a colourless acid into sparkling blue crystals, and learn the three ways chemists make any salt.
level: beginner
minutes: 9
requires: [neutralisation, separating-mixtures]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Making a salt you can hold

## Why this matters

Copper sulfate, the blue "neela thotha" sold to farmers, starts as a dull black powder and a colourless acid. Factories make salts like it, and Epsom salt and fertilisers, by the tonne. With three ideas you already know (neutralisation, filtering and evaporating) you can make a pure, dry salt yourself.

## Goals

1. React an acid with an insoluble base added in excess (ticks at step 2)
2. Remove the leftover solid by filtering (ticks at step 3)
3. Grow crystals without boiling the solution dry (ticks at step 4)
4. Explain why the extra solid guarantees no acid is left (ticks at step 5)
5. Choose the right method for any salt (ticks at step 6)

## Misconceptions this lesson fixes

- **Heat the leftover powder and it will dissolve too** → with no acid left, nothing can dissolve it; it has to be filtered off (step 3).
- **To get the salt, boil off all the water** → boiling dry spoils the crystals and makes the hot liquid spit; stop early and let them grow as it cools (step 4).
- **Any salt can be made the same way** → the method depends on what dissolves in water (step 6).

## Metrics (HUD)

| key   | label     | meaning                                  |
| ----- | --------- | ---------------------------------------- |
| acid  | Acid left | how much of the acid has not reacted yet |
| stage | Stage     | which part of the method you are doing   |
| salt  | Salt      | the salt made, and what form it is in    |

Checked (atoms and charge each side, python3): $\ce{CuO + H2SO4 -> CuSO4 + H2O}$ Cu 1/1, O 5/5, H 2/2, S 1/1. $\ce{CuO + 2H+ -> Cu^2+ + H2O}$ Cu 1/1, O 1/1, H 2/2, charge +2 = +2. $\ce{Zn + H2SO4 -> ZnSO4 + H2}$ Zn 1/1, H 2/2, S 1/1, O 4/4. $\ce{ZnO + H2SO4 -> ZnSO4 + H2O}$ Zn 1/1, O 5/5, H 2/2, S 1/1. $\ce{ZnCO3 + H2SO4 -> ZnSO4 + H2O + CO2}$ Zn 1/1, C 1/1, O 7/7, H 2/2, S 1/1. $\ce{NaOH + HCl -> NaCl + H2O}$ Na 1/1, O 1/1, H 2/2, Cl 1/1. $\ce{BaCl2 + Na2SO4 -> BaSO4 + 2NaCl}$ Ba 1/1, Cl 2/2, Na 2/2, S 1/1, O 4/4. Practice: $\ce{ZnO + 2HCl -> ZnCl2 + H2O}$ (Zn 1, O 1, H 2, Cl 2), $\ce{2NaOH + H2SO4 -> Na2SO4 + 2H2O}$ (Na 2, O 6, H 4, S 1), $\ce{MgO + H2SO4 -> MgSO4 + H2O}$ (Mg 1, O 5, H 2, S 1). Model in step 2: the acid is drawn as 8 $\ce{H+}$ and 4 $\ce{SO4^2-}$ (charge +8 − 8 = 0). Each spatula of copper oxide uses 2 $\ce{H+}$ and makes 1 $\ce{Cu^2+}$ and 1 $\ce{H2O}$, so the acid is used up after 4 spatulas: acid left 100%, 75%, 50%, 25%, 0%, 0%, 0% for 0–6 spatulas; spatulas 5 and 6 stay as black powder. Charge after 4: 4 $\ce{Cu^2+}$ (+8) and 4 $\ce{SO4^2-}$ (−8) = 0.

## Storyboard

### Step 1 · Blue from black · problem

**Title:** How do you turn a black powder into blue crystals?

**Scene:** Left: a low beaker (`glass` beaker, base (130, 270), 120 × 70) holding black powder (`solid`, dark grey), labels "copper oxide" and "(black powder)". Middle: a beaker (`glass` beaker, base (330, 300)) of colourless liquid, label "dilute sulfuric acid". An arrow (`segment`, x 420 → 520, y 240) labelled "?" leads to a heap of blue crystals (`polygon` crystals, tone `blue`, around x 640, y 260), label "copper sulfate crystals". Bottom: `text` "Black + colourless → blue. How?" (tone `unknown`).

**Body:**

Copper sulfate forms beautiful blue crystals. Farmers spray it on vines to kill moulds, and you may know it as neela thotha. Chemists make it from a <b>black powder</b>, copper oxide, and a <b>colourless acid</b>, dilute sulfuric acid.

Neither starting material is blue, and the crystals hold no acid at all. How do you get from one to the other, and end up with only pure, dry salt?

**Callout (concept):** Two lessons ago: acid + base → salt + water. Copper oxide is a base, so this is neutralisation.

**Changes:** `+ black copper oxide` · `+ colourless sulfuric acid` · `+ blue crystals, with a ?`

**Metrics:** acid = ? · stage = ? · salt = ?

### Step 2 · Add the powder · explore

**Title:** Add copper oxide until some is left over

**Scene:** The powder, beaker and crystals go. Left: a big beaker (`glass` beaker, base (210, 400), 300 × 280) of warm dilute sulfuric acid. Inside, a model of the ions: 8 $\ce{H+}$ (`counter`, r 20, tone `error`) in two rows of four, and 4 $\ce{SO4^2-}$ (rounded `polygon` pills with a label, tone `muted`) below them. A slider adds copper oxide, 0–6 spatulas. Each spatula turns one $\ce{H+}$ into $\ce{H2O}$ (tone `teal`), removes the $\ce{H+}$ below it and adds one $\ce{Cu^2+}$ (tone `accent`) in the bottom row. The liquid turns bluer with each $\ce{Cu^2+}$. After 4 spatulas no $\ce{H+}$ is left, and spatulas 5 and 6 lie on the bottom as black powder (`glass` solid, black). Right: a `panel` (x 400, w 370) titled "In the beaker": "Copper oxide added: n spatulas", "H⁺ left: m", "Black powder on the bottom: no / yes" (highlighted). Below it, $\ce{CuO + H2SO4 -> CuSO4 + H2O}$ and $\ce{CuO + 2H+ -> Cu^2+ + H2O}$ (`text`, size 22).

**Body:**

Drag the slider to add copper oxide to warm dilute sulfuric acid, one spatula at a time. Each spatula <b>disappears</b>: its oxide takes two $\ce{H+}$ from the acid to make water, and copper ions, $\ce{Cu^2+}$, turn the liquid blue.

After the fourth spatula every $\ce{H+}$ is gone. The fifth spatula has nothing to react with, so it lies on the bottom as black powder. That leftover solid is the sign: <b>the acid is used up</b>. Chemists call this adding the base <b>in excess</b>.

**Callout (concept):** Warm the acid gently over a small flame, wear goggles, and add the powder slowly with a spatula, stirring.

**Changes:** `− powder, beaker and crystals` · `+ big beaker of acid with its ions` · `+ slider: copper oxide added` · `+ the equations`

**Metrics:** acid = 100% · stage = react · salt = ? (live: 1 → 75%; 2 → 50%; 3 → 25%; 4, 5, 6 → 0%; salt = copper sulfate, dissolved, once a spatula is added)

**Interaction:** `slider`: copper oxide added, 0–6 spatulas (starts at 0). The ions, the liquid colour, the black powder, the panel and the metrics update.

### Step 3 · The leftover powder · predict

**Title:** How do you get rid of the leftover black powder?

**Scene:** The ions, panel and equations go. Left: a beaker (`glass` beaker, base (150, 400), 150 × 170) of blue solution with black powder on the bottom, label "blue solution + black powder". An arrow (`segment`) from it to a filter funnel (`polygon` cone with stem, top x 450–590 at y 150, tip (520, 240)) sitting in an empty conical flask (`glass` conical, base (520, 420)). A "?" (tone `unknown`) beside the funnel. After the reveal: the powder (`polygon`, tone `muted`) in the filter paper, labelled "residue: copper oxide"; blue liquid in the flask, labelled "filtrate: copper sulfate solution".

**Body:**

The beaker now holds blue copper sulfate solution with some black copper oxide on the bottom. You want only the salt. What is the best way to get rid of the black powder?

After the reveal:

<b>Filter it.</b> Filter paper has tiny holes. Water and the dissolved salt pass through, but the grains of solid are too big and stay behind.

The clear blue liquid that comes through is called the <b>filtrate</b>; the solid left on the paper is the <b>residue</b>. Now the solution holds copper sulfate and water, and nothing else.

**Changes:** `− ions and panel` · `~ smaller beaker of blue solution` · `+ filter funnel over a flask` · `~ (after you answer) the residue and the filtrate`

**Metrics:** acid = 0% · stage = filter · salt = copper sulfate, dissolved

**Interaction:** `predict`: "To remove the leftover black powder, you…" Choices: (a) "boil the mixture until the powder dissolves" (b) "pour it through filter paper" ✔ (c) "leave it in: it will turn into salt when dried". Hint for (a): "Powder dissolves only by reacting with acid, and all the acid has gone. Heat won't help." Hint for (c): "It is still copper oxide. Left in, it would spoil your salt with black specks."

### Step 4 · Grow the crystals · technique

**Title:** Heat a little, then let it cool

**Scene:** The beaker and funnel go. Left: an evaporating dish (`polygon` bowl, centre x 220, rim y 230) on a tripod (`segment`s) over a Bunsen burner (`burner` bunsen, base (220, 420)). Right: a `panel` (x 420, w 350) titled "Crystallising": "1 Heat to drive off some water", "2 Stop: crystals on a cold rod", "3 Leave to cool: crystals grow", "4 Filter, dry on filter paper". A `toggle` picks what you do:

- **Heat, then cool:** the flame is off; the dish holds blue solution with large blue crystals (`polygon` crystals, tone `blue`); label "cooled slowly: big blue crystals". Panel line 3 highlighted.
- **Boil it dry:** the flame is high; the dish holds a pale crust (`polygon`, tone `muted`) with drops spitting out (`counter`s, tone `blue`); label "boiled dry: pale powder, spitting". Panel line 2 highlighted.

**Body:**

Switch between the two ways of finishing. Heat the filtrate gently to drive off <b>some</b> of the water. When a drop on a cold glass rod forms tiny crystals, turn off the flame and leave the dish to cool. As it cools, less salt can stay dissolved, and <b>crystals grow</b>.

Boil it all away instead and the hot liquid spits out of the dish. What is left is a pale crust, not blue crystals: the crystals need some water to hold their shape, as the next lesson shows.

**Callout (warn):** Don't boil a salt solution dry. It spits hot liquid, and many salt crystals are spoiled by too much heat. Stop early and let cooling do the work.

**Changes:** `− beaker and funnel` · `+ evaporating dish over a burner` · `+ the crystallising steps` · `+ switch: heat then cool, or boil dry`

**Metrics:** acid = 0% · stage = crystallise · salt = copper sulfate crystals (boil dry: spoiled pale powder)

**Interaction:** `toggle`: "Heat, then cool", "Boil it dry". The flame, the dish, the label, the highlighted panel line and the `salt` metric change.

### Step 5 · Why excess? · derive

**Title:** Leftover solid means no acid is left

**Scene:** The dish and burner go. Top: `text` "Three ways to make zinc sulfate". A `table` (x 20, y 80, columns 150, 370, 240): "Add to the acid" / "Equation" / "Acid is used up when…": "zinc metal" / $\ce{Zn + H2SO4 -> ZnSO4 + H2}$ / "fizzing stops, zinc left"; "zinc oxide" / $\ce{ZnO + H2SO4 -> ZnSO4 + H2O}$ / "powder stops dissolving"; "zinc carbonate" / $\ce{ZnCO3 + H2SO4 -> ZnSO4 + H2O + CO2}$ / "fizzing stops, solid left". Below: a `panel` (x 20, w 760) titled "Why it works": "The solid reacts only while there is acid to react with", "It doesn't dissolve in water, so the extra stays solid", "Filtering removes the extra: only salt and water get through" (highlighted).

**Body:**

The same trick works with a metal, an oxide or a carbonate, as long as it <b>doesn't dissolve in water</b> on its own. Each one dissolves only by reacting with the acid's $\ce{H+}$. Once the acid is used up, extra solid just sits there.

So you can't add too much. The extra solid tells you the acid has gone, and the filter takes it out. That leaves a solution of <b>pure salt</b>, with no acid left to spoil it.

**Callout (tip):** Each equation balances. With zinc carbonate, count the oxygens: 3 + 4 on the left, 4 + 1 + 2 on the right.

**Changes:** `− dish and burner` · `+ three ways to zinc sulfate` · `+ why it works`

**Metrics:** acid = 0% · stage = react · salt = zinc sulfate

### Step 6 · Choose a method · technique

**Title:** The method depends on what dissolves

**Scene:** Top: the equation for the chosen salt (`text`, size 22, y 50). Left: a `panel` (x 20, y 85, w 480) titled "Ask two questions": "Salt: …", "Does the salt dissolve in water? …", "Does the base dissolve? …". Right: the matching glassware (`glass`, base (640, 230)). Bottom: three method cards (`panel`, y 262, w 240, at x 20, 280 and 540): "Excess solid + filter": "base: insoluble", "add in excess, filter", "salt: soluble"; "Titration": "base: soluble (alkali)", "find the exact amounts", "salt: soluble"; "Precipitation": "salt: insoluble", "mix two solutions", "filter off the solid". The chosen method's middle line is highlighted. A `toggle` picks the salt:

- **Copper sulfate:** $\ce{CuO + H2SO4 -> CuSO4 + H2O}$; dissolves: yes; base dissolves: no (copper oxide). Beaker of blue solution with black powder. Excess solid + filter.
- **Sodium chloride:** $\ce{NaOH + HCl -> NaCl + H2O}$; dissolves: yes; base dissolves: yes (sodium hydroxide). Conical flask, pale pink (indicator). Titration.
- **Barium sulfate:** $\ce{BaCl2 + Na2SO4 -> BaSO4 + 2NaCl}$; dissolves: no; last line "No base: made from two solutions". Test tube with white solid at the bottom. Precipitation.

**Body:**

Switch between the salts. If the base is an <b>alkali</b>, like sodium hydroxide, extra would dissolve and hide in your salt. Instead you measure exactly how much alkali the acid needs, using an indicator, and then mix those amounts again without it. That is <b>titration</b>.

If the salt itself doesn't dissolve, like barium sulfate, mix two solutions that hold its ions. The salt forms at once as a solid, a <b>precipitate</b>, which you filter off, rinse with water and dry.

**Callout (concept):** Barium sulfate is the white "barium meal" a patient drinks before some X-rays. It is safe because it doesn't dissolve.

**Changes:** `− table and panel` · `+ two questions` · `+ three method cards` · `+ switch: copper sulfate, sodium chloride, barium sulfate`

**Metrics:** acid = – · stage = excess solid + filter · salt = copper sulfate (sodium chloride: titration; barium sulfate: precipitation)

**Interaction:** `toggle`: "Copper sulfate", "Sodium chloride", "Barium sulfate". The equation, the answers, the glassware, the highlighted card and the metrics change.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Four `panel`s in a row (y 60, w 160, x 20, 220, 420, 620), joined by arrows (`segment`): "1 React" ("acid + solid", "add in excess"), "2 Filter" ("remove the", "extra solid"), "3 Crystallise" ("heat a little,", "then cool"), "4 Dry" ("pat dry on", "filter paper"). Below them, the heap of blue crystals (`polygon` crystals, tone `blue`, centre x 400, y 300) labelled "pure copper sulfate".

**Body:**

- Add an insoluble base, metal or carbonate to an acid <b>in excess</b>: leftover solid means no acid is left.
- <b>Filter</b> off the extra solid. The salt solution is the filtrate.
- <b>Crystallise:</b> heat to drive off some water, then let it cool. Never boil it dry.
- If the base is an alkali, use <b>titration</b>. If the salt is insoluble, make it as a <b>precipitate</b>.

**Callout (next):** Next: salts you use every day, from baking soda in dhokla to plaster of Paris on a broken arm.

**Changes:** `− cards and toggle` · `+ the four steps` · `+ the finished crystals`

**Metrics:** acid = 0% · stage = dry crystals · salt = copper sulfate

## Recap

- Acid + insoluble base (or metal, or carbonate) in excess → salt solution + leftover solid.
- Filter off the leftover solid; the filtrate is the salt solution.
- Heat to drive off some water, then cool to grow crystals; never boil dry.
- Soluble base (alkali): titration. Insoluble salt: precipitation.

## Practice

1. Which two substances could you react to make zinc chloride? — **Answer:** zinc oxide (or zinc, or zinc carbonate) and hydrochloric acid — _Why:_ hydrochloric acid makes chlorides and the zinc comes from the base: $\ce{ZnO + 2HCl -> ZnCl2 + H2O}$.
2. Why do you keep adding copper oxide until some is left over? — **Answer:** so that all the acid is used up — _Why:_ copper oxide dissolves only by reacting with acid; once powder stays, there is no acid left in the salt.
3. Put these in order: crystallise, filter, react with excess solid, dry. — **Answer:** react with excess solid, filter, crystallise, dry — _Why:_ make the salt, remove the extra solid, grow crystals from the filtrate, then dry them.
4. Which method would you use to make sodium sulfate from sodium hydroxide and sulfuric acid? — **Answer:** titration — _Why:_ sodium hydroxide dissolves, so any extra would stay in the salt; find the exact amounts first: $\ce{2NaOH + H2SO4 -> Na2SO4 + 2H2O}$.
5. Epsom salt is magnesium sulfate. Magnesium oxide is a white powder that doesn't dissolve in water. Describe how to make dry Epsom salt crystals. — **Answer:** add magnesium oxide to warm dilute sulfuric acid until some is left over, filter, heat the filtrate to drive off some water, cool, then dry the crystals on filter paper — _Why:_ an insoluble base in excess uses up all the acid: $\ce{MgO + H2SO4 -> MgSO4 + H2O}$.

## Visuals needed

- `glass`: a low beaker of black powder, beakers of acid and blue solution (black powder with `solid` + `solidColor`), a conical flask under the funnel, a test tube with a white precipitate.
- `counter`: ions $\ce{H+}$ (tone `error`), $\ce{Cu^2+}$ (tone `accent`) and $\ce{H2O}$ (tone `teal`), keeping ids so an $\ce{H+}$ turns into water in place.
- Ion pill (new): a rounded eight-sided `polygon` with a `label`, for the wide $\ce{SO4^2-}$ (tone `muted`).
- Evaporating dish and tripod (as in `neutralisation`): a half-ellipse `polygon` on `segment` legs over a `burner`.
- Filter funnel (new): a `polygon` cone with a stem; the residue a small dark `polygon` in its tip.
- Crystals (new): small six-sided `polygon`s, tone `blue`.
- `panel`: beaker readings, crystallising steps, the two questions and three method cards; `table`: three ways to zinc sulfate.

## Next up

`everyday-salts`: baking soda, washing soda and plaster of Paris, and the water hidden inside crystals.
