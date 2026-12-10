---
id: tests-for-ions
module: 05-acids-bases-salts
title: Testing for gases and ions
summary: Three jars of white powder have lost their labels. Flames, sodium hydroxide, silver nitrate and barium chloride name every one, without a single taste.
level: beginner
minutes: 10
requires: [acids-and-metals, state-symbols]
curricula: [ICSE 10, IGCSE]
---

# Testing for gases and ions

## Why this matters

Labs check drinking water for iron and sulfate, food factories check salt, and doctors' labs check what is in a sample. Each check is a simple test: a colour in a flame, a solid that appears in a test tube, a gas that pops or turns limewater milky. Put a few tests together and you can name an unknown salt.

## Goals

1. Name the test for each common gas (ticks at step 2)
2. Use flame tests to find the metal ion in a salt (ticks at step 3)
3. Use sodium hydroxide to find a metal ion by the colour of its precipitate (ticks at step 5)
4. Write an ionic equation with state symbols and explain spectator ions (ticks at step 6)
5. Test for carbonate, chloride and sulfate ions (ticks at step 7)

## Misconceptions this lesson fixes

- **One test names the whole salt** → each test finds one ion; a salt needs a test for its metal ion and one for its other ion (step 4).
- **A precipitate means the whole salt has turned solid** → only the ions that make an insoluble compound come out; the others stay dissolved (step 6).
- **Add the silver nitrate or barium chloride straight away** → add acid first, or a carbonate also gives a white precipitate (step 7).

## Metrics (HUD)

| key    | label     | meaning                           |
| ------ | --------- | --------------------------------- |
| test   | Test      | what you do to the sample         |
| result | Result    | what you see                      |
| ion    | Ion found | the ion (or gas) the result shows |

Checked (atoms and charge each side, python3): $\ce{Cu^2+ + 2OH- -> Cu(OH)2}$ Cu 1/1, O 2/2, H 2/2, charge 0 = 0. $\ce{Fe^3+ + 3OH- -> Fe(OH)3}$ charge 0 = 0. $\ce{Ca^2+ + 2OH- -> Ca(OH)2}$, $\ce{Zn^2+ + 2OH- -> Zn(OH)2}$ charge 0. $\ce{CuSO4 + 2NaOH -> Cu(OH)2 + Na2SO4}$ Cu 1/1, S 1/1, O 6/6, Na 2/2, H 2/2. $\ce{CO3^2- + 2H+ -> H2O + CO2}$ C 1/1, O 3/3, H 2/2, charge 0 = 0. $\ce{Ag+ + Cl- -> AgCl}$, $\ce{Ba^2+ + SO4^2- -> BaSO4}$ charge 0 = 0. $\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$ Ca 1/1, O 4/4, H 2/2, C 1/1. Practice 5: $\ce{K2SO4 + BaCl2 -> BaSO4 + 2KCl}$ K 2/2, S 1/1, O 4/4, Ba 1/1, Cl 2/2. Colours (IGCSE 0620 values): flames lithium red, sodium yellow, potassium lilac, calcium orange-red, copper blue-green; hydroxide precipitates copper(II) light blue, iron(II) green, iron(III) red-brown, calcium white (stays in excess), zinc white (dissolves in excess). Model in step 6: 2 $\ce{Cu^2+}$ + 2 $\ce{SO4^2-}$ + 4 $\ce{Na+}$ + 4 $\ce{OH-}$ (charge +4 − 4 + 4 − 4 = 0) give 2 $\ce{Cu(OH)2}$ with 4 $\ce{Na+}$ and 2 $\ce{SO4^2-}$ left (+4 − 4 = 0).

## Storyboard

### Step 1 · Lost labels · problem

**Title:** Which jar is which?

**Scene:** Three jars (`glass` jar, base y 300, x 150, 400, 650, 110 × 130) of white powder (`solid` 0.5, light grey), labelled "jar A", "jar B", "jar C", each with a "?" (tone `unknown`) under it (y 345). Top: `text` "sodium chloride · calcium carbonate · zinc sulfate" (size 18, y 60). Bottom: `text` "Name each one without tasting it" (tone `unknown`, y 400).

**Body:**

Three jars in a school store have lost their labels. The list says they hold sodium chloride, calcium carbonate and zinc sulfate, but all three are white powders. Which is which?

Tasting is never allowed in a lab. Instead, chemists use <b>tests</b>: quick reactions that give a colour, a solid or a gas for one particular ion.

**Callout (concept):** A salt is made of two kinds of ion: a metal ion, like $\ce{Na+}$, and another ion, like $\ce{Cl-}$. To name it, find both.

**Changes:** `+ three unlabelled jars` · `+ the three possible salts`

**Metrics:** test = ? · result = ? · ion = ?

### Step 2 · Five gases · insight

**Title:** Every common gas has its own test

**Scene:** The jars go. A `table` (x 20, y 50, columns 230, 250, 280, row height 52): "Gas" / "Test" / "Result": "hydrogen, $\ce{H2}$" / "lit splint" / "squeaky pop"; "oxygen, $\ce{O2}$" / "glowing splint" / "relights"; "carbon dioxide, $\ce{CO2}$" / "bubble through limewater" / "limewater turns milky"; "chlorine, $\ce{Cl2}$" / "damp blue litmus paper" / "turns red, then bleached white"; "ammonia, $\ce{NH3}$" / "damp red litmus paper" / "turns blue". Below: $\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$ (`text`, size 20, y 400).

**Body:**

You met two gas tests in an earlier lesson: hydrogen pops with a lit splint, and carbon dioxide turns limewater milky. Limewater goes milky because tiny grains of solid calcium carbonate form in it.

Three more complete the set. Oxygen <b>relights a glowing splint</b>. Chlorine bleaches damp litmus paper. Ammonia, the only common alkaline gas, turns damp red litmus <b>blue</b>.

**Callout (concept):** Chlorine and ammonia are toxic and choking. They are tested in tiny amounts, in a fume cupboard, by a teacher.

**Changes:** `− jars` · `+ table of gas tests` · `+ why limewater turns milky`

**Metrics:** test = ? · result = ? · ion = ? (gases first)

### Step 3 · Flame tests · explore

**Title:** Each metal ion colours a flame

**Scene:** The table goes. Left: a Bunsen burner (`burner` bunsen, base (220, 420), no kit flame) with a coloured flame (`polygon` teardrop, from y 330 up to y 215, tone for the metal) and a wire loop (`segment` and `circle`, tone `muted`) held in it. Right: a `panel` (x 430, y 90, w 340) titled "Flame test": "Metal ion: …", "Flame colour: …", "Seen in: …" (highlighted). A `toggle` picks the salt:

- **Lithium:** $\ce{Li+}$; red (tone `error`); "red fireworks".
- **Sodium:** $\ce{Na+}$; yellow (tone `given`); "yellow street lamps".
- **Calcium:** $\ce{Ca^2+}$; orange-red (tone `accent`); "orange fireworks".
- **Copper:** $\ce{Cu^2+}$; blue-green (tone `teal`); "green fireworks".

**Body:**

Dip a clean wire loop in a little of the solid and hold it in a hot, blue Bunsen flame. Switch between the salts. Each metal ion gives the flame its <b>own colour</b>, whatever the other ion in the salt is.

Potassium, $\ce{K+}$, gives a faint <b>lilac</b> (pale purple). This is where the colours of Diwali fireworks come from: each one holds a different metal compound.

**Callout (concept):** Goggles on, a tiny amount of solid on a clean wire, and the flame lit and watched by a teacher. Why each metal has its own colour is explained in a later lesson.

**Changes:** `− gas table` · `+ Bunsen with a coloured flame` · `+ switch: lithium, sodium, calcium, copper`

**Metrics:** test = flame test · result = red flame · ion = lithium, Li⁺ (sodium: yellow flame · sodium, Na⁺; calcium: orange-red flame · calcium, Ca²⁺; copper: blue-green flame · copper, Cu²⁺)

**Interaction:** `toggle`: "Lithium", "Sodium", "Calcium", "Copper". The flame colour, the panel and the metrics change.

### Step 4 · A yellow flame · predict

**Title:** Jar A gives a yellow flame. Is it sodium chloride?

**Scene:** The burner with a yellow flame (tone `given`) and the wire loop, labelled "jar A" (`text`, y 120, x 220). Right: `text` "Is it sodium chloride?" (tone `unknown`, size 22, x 580, y 150). After the reveal: `text` lines (x 580) "sodium chloride", "sodium carbonate", "sodium sulfate" (y 130, 170, 210) and "all give a yellow flame" (tone `result`, y 260).

**Body:**

The powder from jar A turns the flame bright yellow. The list holds only one sodium salt, sodium chloride. Does the flame test prove that jar A is sodium chloride?

After the reveal:

<b>Not on its own.</b> The yellow shows that sodium ions are there. Sodium carbonate and sodium sulfate also give a yellow flame, because the colour comes from the sodium alone.

To be sure, you also need a test for the other ion. One test finds <b>one ion</b>.

**Changes:** `− switch and panel` · `~ the flame is yellow` · `+ the question` · `~ (after you answer) three salts with the same flame`

**Metrics:** test = flame test · result = yellow flame · ion = ? (after the reveal: ion = sodium, Na⁺)

**Interaction:** `predict`: "The yellow flame shows that jar A…" Choices: (a) "is sodium chloride: the flame proves it" (b) "contains sodium ions; the other ion needs its own test" ✔ (c) "contains chloride ions". Hint for (a): "Every sodium salt gives a yellow flame. Which part of the salt makes the colour?" Hint for (c): "Flame colours come from metal ions. Chloride ions give no colour."

### Step 5 · Add sodium hydroxide · explore

**Title:** Metal ions make coloured solids with sodium hydroxide

**Scene:** The burner goes. Two test tubes (`glass` tube, base y 380, x 170 and 330, 60 × 220) of the metal ion's solution, labelled "a few drops" and "excess", with the precipitate (`solid`) in its colour. Right: a `panel` (x 430, y 60, w 340) titled "Sodium hydroxide test": "Ion: …", "Precipitate: …", "In excess: …" (highlighted). Below it, the ionic equation (`text`, size 18, y 300). A `toggle` picks the ion:

- **Copper(II):** pale blue solution; light blue solid in both tubes. "In excess: stays". $\ce{Cu^2+(aq) + 2OH^-(aq) -> Cu(OH)2(s)}$.
- **Iron(III):** pale yellow solution; red-brown solid in both. "In excess: stays". $\ce{Fe^3+(aq) + 3OH^-(aq) -> Fe(OH)3(s)}$.
- **Calcium:** colourless; white solid in both. "In excess: stays". $\ce{Ca^2+(aq) + 2OH^-(aq) -> Ca(OH)2(s)}$.
- **Zinc:** colourless; white solid with a few drops; clear again in excess. "In excess: dissolves". $\ce{Zn^2+(aq) + 2OH^-(aq) -> Zn(OH)2(s)}$.

**Body:**

Dissolve a little of the salt in water and add sodium hydroxide solution drop by drop. Switch between the ions. Most metal ions make a solid that doesn't dissolve, called a <b>precipitate</b>, and its colour names the metal. Iron(II), $\ce{Fe^2+}$, gives a green one.

Calcium and zinc both give white. To tell them apart, keep adding sodium hydroxide: zinc's precipitate <b>dissolves in excess</b>, calcium's stays.

**Callout (tip):** The Roman numeral is the ion's charge: copper(II) is $\ce{Cu^2+}$, iron(III) is $\ce{Fe^3+}$.

**Changes:** `− burner` · `+ two test tubes` · `+ the precipitate's colour` · `+ switch: copper, iron(III), calcium, zinc`

**Metrics:** test = add sodium hydroxide · result = light blue solid · ion = copper(II), Cu²⁺ (iron(III): red-brown solid · iron(III), Fe³⁺; calcium: white, stays in excess · calcium, Ca²⁺; zinc: white, dissolves in excess · zinc, Zn²⁺)

**Interaction:** `toggle`: "Copper(II)", "Iron(III)", "Calcium", "Zinc". The solutions, the precipitates, the panel, the equation and the metrics change.

### Step 6 · Spectator ions · derive

**Title:** Only two ions take part

**Scene:** The tubes go. Top: $\ce{Cu^2+(aq) + 2OH^-(aq) -> Cu(OH)2(s)}$ (`text`, size 24, y 50). Left: a beaker (`glass` beaker, base (200, 400), 320 × 280) after copper sulfate meets sodium hydroxide: 4 $\ce{Na+}$ (`counter`, r 18, tone `given`) and 2 $\ce{SO4^2-}$ (pills, tone `muted`) still floating, and 2 $\ce{Cu(OH)2}$ (pills, tone `blue`) on the bottom. Right: a `panel` (x 400, y 110, w 370) titled "State symbols": "(aq): dissolved in water", "(s): a solid, the precipitate", "$\ce{Na+}$ and $\ce{SO4^2-}$ don't change", "They are spectator ions" (highlighted). Below: `text` "charge: +2 + 2 × (−1) = 0" (size 17, y 350).

**Body:**

Copper sulfate solution holds $\ce{Cu^2+}$ and $\ce{SO4^2-}$ ions; sodium hydroxide holds $\ce{Na+}$ and $\ce{OH-}$. When they mix, each $\ce{Cu^2+}$ grabs two $\ce{OH-}$ and drops out as solid copper hydroxide. The $\ce{Na+}$ and $\ce{SO4^2-}$ stay dissolved, unchanged.

Ions that don't change are called <b>spectator ions</b>. Leave them out and you get the <b>ionic equation</b>. The state symbols show what happens: (aq) means dissolved, (s) means solid. Atoms and charges both balance.

**Callout (concept):** The full equation is $\ce{CuSO4 + 2NaOH -> Cu(OH)2 + Na2SO4}$. The ionic equation shows only the change you can see.

**Changes:** `− tubes and panel` · `+ beaker of ions after mixing` · `+ the ionic equation` · `+ state symbols`

**Metrics:** test = add sodium hydroxide · result = light blue solid · ion = copper(II), Cu²⁺

### Step 7 · The other ion · explore

**Title:** Tests for carbonate, chloride and sulfate

**Scene:** The beaker goes. Left: a test tube (`glass` tube, base (200, 380), 60 × 220) with the result. Right: a `panel` (x 430, y 60, w 340) titled "Test": the steps and result (last line highlighted). Below it, the ionic equation (`text`, size 18, y 300). A `toggle` picks the ion:

- **Carbonate:** bubbles, no solid. "Add dilute acid", "See: fizzing", "Gas turns limewater milky". $\ce{CO3^2- + 2H+ -> H2O + CO2}$.
- **Chloride:** a white solid. "Add dilute nitric acid", "Then silver nitrate", "See: white precipitate". $\ce{Ag+(aq) + Cl^-(aq) -> AgCl(s)}$.
- **Sulfate:** a white solid. "Add dilute hydrochloric acid", "Then barium chloride", "See: white precipitate". $\ce{Ba^2+(aq) + SO4^2-(aq) -> BaSO4(s)}$.

**Body:**

Switch between the three tests. A <b>carbonate</b> fizzes with any dilute acid, giving carbon dioxide. A <b>chloride</b> gives a white precipitate of silver chloride with silver nitrate. A <b>sulfate</b> gives a white precipitate of barium sulfate with barium chloride.

For the chloride test, use nitric acid, not hydrochloric acid: hydrochloric acid would add chloride ions of its own and always give a precipitate.

**Callout (warn):** Always add the dilute acid first. It destroys any carbonate ions, which would otherwise also give a white precipitate with silver nitrate or barium chloride.

**Changes:** `− beaker` · `+ test tube with the result` · `+ the steps` · `+ switch: carbonate, chloride, sulfate`

**Metrics:** test = dilute acid · result = fizzing, limewater milky · ion = carbonate, CO₃²⁻ (chloride: acid, then silver nitrate · white precipitate · chloride, Cl⁻; sulfate: acid, then barium chloride · white precipitate · sulfate, SO₄²⁻)

**Interaction:** `toggle`: "Carbonate", "Chloride", "Sulfate". The tube, the panel, the equation and the metrics change.

### Step 8 · Solve the jars · insight

**Title:** Two ions each: the jars are named

**Scene:** The tube goes. Left: the chosen jar (`glass` jar, base (190, 330), 110 × 130, same id as step 1), labelled "jar A", "jar B" or "jar C". Right: a `panel` (x 370, y 70, w 400) titled "Results" with four lines (last highlighted). A `toggle` picks the jar:

- **Jar A:** "Flame: yellow → sodium ion", "Dilute acid: no fizz → not a carbonate", "Silver nitrate: white solid → chloride", "So: sodium chloride".
- **Jar B:** "Flame: orange-red → calcium ion", "Dilute acid: fizzes → a carbonate", "Limewater turns milky: the gas is CO₂", "So: calcium carbonate".
- **Jar C:** "Flame: no colour", "NaOH: white, dissolves in excess → zinc", "Barium chloride: white solid → sulfate", "So: zinc sulfate".

**Body:**

Switch between the jars. For each one, a test for the metal ion and a test for the other ion together give the <b>name of the salt</b>. Jar C gives no flame colour, so its metal ion is found with sodium hydroxide instead.

Water-testing labs work the same way. A red-brown solid with sodium hydroxide means iron in the water; a white precipitate with barium chloride means sulfate.

**Callout (tip):** Do the tests on fresh small samples each time, so one test can't spoil the next.

**Changes:** `− tube` · `~ one jar at a time` · `+ the results` · `+ switch: jar A, B, C`

**Metrics:** test = flame + one more · result = see the panel · ion = sodium chloride (jar B: calcium carbonate; jar C: zinc sulfate)

**Interaction:** `toggle`: "Jar A", "Jar B", "Jar C". The jar, its label, the panel and the metrics change.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The three jars from step 1 (same ids), now labelled under them (`text`, y 348): "sodium chloride", "calcium carbonate", "zinc sulfate". Above them (`text`, y 130): "yellow + AgNO₃", "orange-red + fizz", "NaOH + BaCl₂".

**Body:**

- Gases: hydrogen pops, oxygen relights a glowing splint, carbon dioxide turns limewater milky, chlorine bleaches damp litmus, ammonia turns damp red litmus blue.
- <b>Flame tests</b> find metal ions: lithium red, sodium yellow, potassium lilac, calcium orange-red, copper blue-green.
- <b>Sodium hydroxide</b> gives coloured precipitates: copper(II) light blue, iron(II) green, iron(III) red-brown; zinc's white solid dissolves in excess.
- Carbonate fizzes with acid; chloride gives white with silver nitrate; sulfate gives white with barium chloride. Add acid first.
- An <b>ionic equation</b> leaves out spectator ions; (aq) is dissolved, (s) is solid.

**Callout (next):** Next module: metals. Why do some metals fizz in acid while gold stays shiny for thousands of years?

**Changes:** `− panel and toggle` · `+ the three named jars`

**Metrics:** test = done · result = all named · ion = two per salt

## Recap

- Each gas has its own test: pop, relight, milky limewater, bleached litmus, blue litmus.
- Flame colours and sodium hydroxide precipitates identify metal ions.
- Acid (carbonate), silver nitrate (chloride) and barium chloride (sulfate) identify the other ion; acidify first.
- Ionic equations show only the ions that change, with state symbols.
- Name a salt by finding both of its ions.

## Practice

1. A gas relights a glowing splint. Which gas is it? — **Answer:** oxygen — _Why:_ oxygen makes the splint burn brightly again.
2. Sodium hydroxide gives a red-brown precipitate with a solution. Which ion is present? — **Answer:** iron(III), $\ce{Fe^3+}$ — _Why:_ iron(III) hydroxide is red-brown: $\ce{Fe^3+(aq) + 3OH^-(aq) -> Fe(OH)3(s)}$.
3. Why is dilute nitric acid added before silver nitrate, and why not hydrochloric acid? — **Answer:** the acid removes carbonate ions, which would also give a precipitate; hydrochloric acid would add chloride ions itself — _Why:_ any chloride in the tube gives white silver chloride.
4. Write the ionic equation, with state symbols, for the sulfate test. — **Answer:** $\ce{Ba^2+(aq) + SO4^2-(aq) -> BaSO4(s)}$ — _Why:_ only barium and sulfate ions change; charge +2 − 2 = 0 on each side.
5. A white powder gives a lilac flame, and its solution gives a white precipitate with dilute hydrochloric acid and barium chloride. Name it and write the full equation for the second test. — **Answer:** potassium sulfate; $\ce{K2SO4 + BaCl2 -> BaSO4 + 2KCl}$ — _Why:_ lilac flame means potassium; white precipitate with barium chloride means sulfate; K 2, S 1, O 4, Ba 1, Cl 2 on each side.

## Visuals needed

- `glass`: jars of white powder; test tubes with coloured solutions and precipitates (`solid` + `solidColor`), bubbles for carbonate; a beaker of ions.
- `burner` (bunsen, flame off) with a coloured flame (new): a teardrop `polygon` in the metal's tone; a wire loop from a `segment` and a small `circle`.
- Ion pill (as in `making-salts`): labelled rounded `polygon`s for $\ce{SO4^2-}$ and $\ce{Cu(OH)2}$; `counter`s for $\ce{Na+}$.
- `table`: gas tests; `panel`: flame, sodium hydroxide, anion tests, jar results and state symbols.

## Next up

`reactivity-series`: metals ranked by how readily they react, from potassium to gold.
