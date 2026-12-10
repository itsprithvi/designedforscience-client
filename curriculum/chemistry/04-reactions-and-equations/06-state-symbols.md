---
id: state-symbols
module: 04-reactions-and-equations
title: State symbols and ionic equations
summary: Pour one clear liquid into another and a white solid appears. Add (s), (l), (g) and (aq) to say which substance is which, then find the only ions that really reacted.
level: beginner
minutes: 9
requires: [balancing-equations, ions]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# State symbols and ionic equations

## Why this matters

Pour clear silver nitrate solution into clear salt water and a white cloud appears at once. The balanced equation lists four substances, but it doesn't say which one is the white solid. State symbols fix that, and ionic equations go one step further: they show the only particles that actually changed. Chemists use this exact reaction to test water for chloride.

## Goals

1. Read and write the state symbols (s), (l), (g) and (aq) (ticks at step 2)
2. Tell (l) and (aq) apart (ticks at step 3)
3. Add state symbols to a balanced equation and spot the precipitate (ticks at step 4)
4. Find the spectator ions and write an ionic equation (ticks at step 6)
5. Use charges to balance an ionic equation (ticks at step 7)

## Misconceptions this lesson fixes

- **Salt water is a liquid, so salt in it is (l)** → (l) means a pure liquid, like water or salt melted at 801 °C; dissolved salt is (aq) (step 3).
- **Every ion in the beaker takes part in the reaction** → sodium and nitrate ions float about unchanged before and after (steps 5 and 6).
- **An ionic equation only needs atoms to balance** → the charges must balance too: one $\ce{Cu^2+}$ needs two $\ce{OH-}$ (step 7).

## Metrics (HUD)

| key    | label          | meaning                                 |
| ------ | -------------- | --------------------------------------- |
| symbol | State symbol   | the state symbol you are looking at     |
| solid  | Solid formed   | the precipitate                         |
| spect  | Spectator ions | ions that are the same before and after |

Checked (python3 atom and charge counts): $\ce{AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)}$ Ag 1, N 1, O 3, Na 1, Cl 1 each side. Full ionic form: charge (+1) + (−1) + (+1) + (−1) = 0 on the left, 0 + (+1) + (−1) = 0 on the right. $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$ charge 0 = 0. $\ce{CuSO4(aq) + 2NaOH(aq) -> Cu(OH)2(s) + Na2SO4(aq)}$ Cu 1, S 1, O 6, Na 2, H 2 each side; $\ce{Cu^2+(aq) + 2OH-(aq) -> Cu(OH)2(s)}$ charge +2 − 2 = 0. Sodium chloride melts at 801 °C. Practice: $\ce{Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)}$; $\ce{H+(aq) + OH-(aq) -> H2O(l)}$; $\ce{Ba^2+(aq) + SO4^2-(aq) -> BaSO4(s)}$; $\ce{FeCl3(aq) + 3NaOH(aq) -> Fe(OH)3(s) + 3NaCl(aq)}$ (Fe 1, Cl 3, Na 3, O 3, H 3), $\ce{Fe^3+(aq) + 3OH-(aq) -> Fe(OH)3(s)}$ (charge +3 − 3 = 0).

## Storyboard

### Step 1 · Two clear liquids · problem

**Title:** Which one is the white solid?

**Scene:** Three test tubes (`glass` tube, h 170, bases at y 300): x 140, clear, label "silver nitrate"; `text` "+" (x 220, y 220); x 300, clear, label "salt water"; an arrow `segment` (x 370–480, y 220); x 580, milky white with a white layer at the bottom, label "mixed". Under them: `text` $\ce{AgNO3 + NaCl -> AgCl + NaNO3}$ (y 358, size 26) and "Which product is the white solid?" (y 408, tone `unknown`).

**Body:**

Pour a few drops of clear silver nitrate solution into clear salt water. At once, a <b>white solid</b> clouds the water.

The balanced equation is $\ce{AgNO3 + NaCl -> AgCl + NaNO3}$. Both products are new, but which one is the white solid? The equation doesn't say.

**Callout (tip):** This is safe in a school lab with goggles and gloves, a few drops at a time. Silver nitrate stains skin black and harms eyes.

**Changes:** `+ two tubes of clear liquid` · `+ the milky mixture` · `+ the balanced equation and the question`

**Metrics:** symbol = ? · solid = ? · spect = ?

### Step 2 · Four symbols · explore

**Title:** (s), (l), (g) and (aq)

**Scene:** The tubes go. Left: a `particleBox` (x 70, y 100, w 300, h 220, r 16) that changes with the toggle: a packed lattice of 35 for (s), 35 touching but jumbled particles for (l), 12 spread-out particles with motion lines for (g), and for (aq) the liquid again with 6 of its particles orange (`counter`s on top): dissolved particles sitting among the water. Right: the symbol as big `text` (x 600, y 110, size 44) and a `panel` (x 420, y 160, w 360) with what it means (highlighted), an example, and how the particles sit.

- **(s):** "solid", "e.g. $\ce{AgCl(s)}$, the white cloud", "packed in fixed places".
- **(l):** "liquid", "e.g. $\ce{H2O(l)}$, pure water", "touching, sliding past".
- **(g):** "gas", "e.g. $\ce{CO2(g)}$, the fizz in soda", "far apart and fast".
- **(aq):** "aqueous: dissolved in water", "e.g. $\ce{NaCl(aq)}$, salt water", "spread among water".

**Body:**

A <b>state symbol</b> goes in brackets after each formula. It says what that substance is like in the reaction.

(s) means solid, (l) liquid and (g) gas. (aq) means <b>aqueous</b>: dissolved in water, from the Latin word for water, aqua. Switch between them and watch the particles.

**Callout (concept):** A solid that appears when two solutions are mixed is called a precipitate. It always gets (s).

**Changes:** `− tubes and equation` · `+ particle box` · `+ panel for the chosen symbol` · `+ toggle: (s), (l), (g), (aq)`

**Metrics:** symbol = (s) (live: the chosen symbol) · solid = ? · spect = ?

**Interaction:** `toggle`: (s) | (l) | (g) | (aq) (starts at (s)). The particle box, panel and metric update.

### Step 3 · Salt in water · predict

**Title:** Is salt water (l) or (aq)?

**Scene:** The toggle goes. Left: a `glass` beaker of salt water (x 200, base y 340, w 160, h 180), label "salt water". Right: `text` "$\ce{NaCl}$ ( ? )" (x 560, y 190, size 40, tone `unknown`). After the reveal: it becomes $\ce{NaCl(aq)}$ (tone `result`), with `text` "the water itself: $\ce{H2O(l)}$" (y 260) and "salt melted at 801 °C: $\ce{NaCl(l)}$" (y 310, tone `muted`).

**Body:**

Salt has dissolved in a beaker of water. Which state symbol goes after $\ce{NaCl}$?

After the reveal:

Dissolved salt is $\ce{NaCl(aq)}$. Its particles are spread out <b>among water particles</b>. The water itself is a pure liquid, $\ce{H2O(l)}$.

$\ce{NaCl(l)}$ would mean pure salt melted into a liquid. That takes a temperature of 801 °C.

**Callout (warn):** (l) and (aq) are not the same. (l) is a pure substance that is liquid; (aq) is a substance dissolved in water. Most chemicals in a beaker of solution are (aq).

**Changes:** `− particle box and panel` · `+ beaker of salt water` · `~ (after you answer) NaCl(aq), with H₂O(l) and NaCl(l) compared`

**Metrics:** symbol = ? (after the reveal: (aq)) · solid = ? · spect = ?

**Interaction:** `predict`: "Salt is dissolved in water. Which state symbol goes after $\ce{NaCl}$?" Choices: (a) "(l): salt water is a liquid" (b) "(aq): it is dissolved in water" ✔ (c) "(s): salt is a solid" (d) "(g): it has disappeared". Hint for (a): "(l) means the substance itself is liquid. Pure salt only melts at 801 °C." Hint for (c): "Salt was a solid in the packet. Once dissolved, its particles are spread through the water." Hint for (d): "The salt is still there: taste it, or dry the water off and the salt is left behind."

### Step 4 · Add the symbols · technique

**Title:** Which product is the solid?

**Scene:** The beaker and labels go. The three tubes from step 1 return (same places). `text` above the milky tube: "silver chloride: (s)" (x 580, y 100, tone `result`). Bottom: $\ce{AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)}$ (y 365, size 24).

**Body:**

Both starting liquids are solutions, so they get (aq). Of the products, sodium nitrate stays dissolved: (aq). <b>Silver chloride</b> doesn't dissolve in water, so it is the white solid: (s).

Now the equation tells the whole story: two clear solutions make a solid that settles out, while the other product stays in the water.

**Callout (tip):** Which products dissolve and which form solids is found by experiment. Chemists keep tables of it; you are not expected to guess.

**Changes:** `− beaker` · `+ the three tubes` · `+ label on the white solid` · `+ the equation with state symbols`

**Metrics:** symbol = (aq), (s) · solid = AgCl · spect = ?

### Step 5 · Zoom into the tube · explore

**Title:** Which ions actually change?

**Scene:** The tubes go. A big `glass` beaker (x 250, base y 380, w 380, h 300), faintly milky. Inside, 12 ions, each a coloured ring (`circle`, r 24) with its formula (`text`): 3 $\ce{Ag+}$, 3 $\ce{NO3-}$, 3 $\ce{Na+}$, 3 $\ce{Cl-}$. Right: a `panel` (x 450, y 110, w 330) titled "In the beaker". A `toggle` switches:

- **Freshly poured:** the 12 ions mixed evenly in a 4 × 3 grid; panel: "Silver nitrate: $\ce{Ag+}$ and $\ce{NO3-}$", "Salt water: $\ce{Na+}$ and $\ce{Cl-}$", "All 12 ions move freely".
- **A moment later:** each $\ce{Ag+}$ has slid down next to a $\ce{Cl-}$ at the bottom (three touching pairs, y 340: the solid) and the liquid turns milkier; the $\ce{Na+}$ and $\ce{NO3-}$ are spread across the top. Panel: "$\ce{Ag+}$ and $\ce{Cl-}$ → $\ce{AgCl(s)}$", "$\ce{Na+}$ and $\ce{NO3-}$: no change", "These are spectator ions" (highlighted).

**Body:**

Dissolved silver nitrate and salt are made of ions, charged particles, floating in the water. Switch between freshly poured and a moment later.

Silver ions and chloride ions <b>lock together</b> into solid silver chloride. Sodium ions and nitrate ions float about exactly as before. Ions that are the same before and after are called <b>spectator ions</b>: they watch, but take no part.

**Callout (insight):** In $\ce{NaNO3(aq)}$ nothing has really been made: its ions were already in the water before mixing, and they still are.

**Changes:** `− tubes and equation` · `+ beaker of ions` · `+ panel` · `+ toggle: freshly poured | a moment later`

**Metrics:** symbol = (aq) (live: (aq), (s) a moment later) · solid = AgCl · spect = ? (live: Na⁺, NO₃⁻ a moment later)

**Interaction:** `toggle`: freshly poured | a moment later (starts at freshly poured). The ions slide, and the panel and metrics update.

### Step 6 · Cross out spectators · derive

**Title:** The ionic equation: only what changes

**Scene:** The beaker and ions go. A `panel` (x 40, y 70, w 720) titled "Writing the ionic equation", five lines: "1. Write each dissolved substance as its ions:", "$\ce{Ag+ + NO3- + Na+ + Cl- -> AgCl(s) + Na+ + NO3-}$", "2. Cross out ions on both sides: $\ce{Na+}$ and $\ce{NO3-}$", "3. What is left: $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$" (highlighted), "4. Charge: (+1) + (−1) = 0 on the left, 0 on the right". Under it: `text` "Atoms balance. Charges balance." (y 380, tone `result`).

**Body:**

Write every dissolved substance as its separate ions. The solid stays together, because its ions are locked in place. Now $\ce{Na+(aq)}$ and $\ce{NO3-(aq)}$ appear <b>on both sides</b>, unchanged, so cross them out.

What is left is the <b>ionic equation</b>: $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$. Its atoms balance, and so does its charge: zero on each side.

**Callout (insight):** Any dissolved chloride gives this white solid with silver nitrate, whatever its other ion. That is why the ionic equation is the real reaction.

**Changes:** `− beaker and panel of ions` · `+ four-step working` · `+ the check line`

**Metrics:** symbol = (aq), (s) · solid = AgCl · spect = Na⁺, NO₃⁻

### Step 7 · Your turn · technique

**Title:** How many hydroxide ions?

**Scene:** The panel goes. Left: a `glass` tube (x 140, base y 330, h 190) of pale blue liquid with a blue solid at the bottom, label "blue solid forms". Top: `text` "copper sulfate + sodium hydroxide → copper hydroxide + sodium sulfate" (x 400, y 60, size 18). Middle: a $\ce{Cu^2+}$ ion ring (x 360, y 200, r 30) next to one $\ce{OH-}$ ring (x 455, y 160, r 24) and a faint second $\ce{OH-}$ (x 455, y 240). Bottom: `text` "$\ce{Cu^2+(aq)}$ + ? $\ce{OH-(aq)}$ → $\ce{Cu(OH)2(s)}$" (x 480, y 370, tone `unknown`). After the answer: the second $\ce{OH-}$ turns solid and the line becomes $\ce{Cu^2+(aq) + 2OH-(aq) -> Cu(OH)2(s)}$ (tone `result`).

**Body:**

Mix blue copper sulfate solution with sodium hydroxide solution and a blue solid forms: copper hydroxide. The sodium and sulfate ions are spectators.

A copper ion has a charge of 2+. A hydroxide ion has a charge of 1−. How many hydroxide ions does one copper ion need?

**Callout (tip):** In an ionic equation, check the atoms and then the total charge on each side.

**Changes:** `− panel` · `+ tube with a blue solid` · `+ one Cu²⁺ and its OH⁻ ions` · `~ (after you answer) the second OH⁻`

**Metrics:** symbol = (aq), (s) · solid = Cu(OH)₂ · spect = ? (after the answer: Na⁺, SO₄²⁻)

**Interaction:** `input`: "Number of OH⁻ ions" Answer 2. Hint for 1: "One OH⁻ cancels only half of the 2+ charge. The solid has no charge left over." Hint for 3: "Count the OH in $\ce{Cu(OH)2}$: the small 2 after the bracket means 2." Any other answer: "2+ needs exactly two 1− charges to make zero."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The tube and ions go. Big `text` $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$ (x 400, y 90, size 32, tone `result`). Under it, a `table` (x 230, y 140): "(s) | solid", "(l) | pure liquid", "(g) | gas", "(aq) | dissolved in water". At the bottom: "Cross out the spectators. Balance atoms and charge." (y 390).

**Body:**

- State symbols: <b>(s)</b> solid, <b>(l)</b> liquid, <b>(g)</b> gas, <b>(aq)</b> dissolved in water.
- (l) is a pure liquid; anything dissolved is (aq).
- A precipitate is a solid formed from two solutions: it gets (s).
- Spectator ions are the same before and after; leave them out to get the <b>ionic equation</b>.
- An ionic equation balances both atoms and charge.

**Callout (next):** Next: reactions where substances join up into one, and reactions where one substance breaks apart.

**Changes:** `− tube and ions` · `+ the ionic equation` · `+ table of state symbols`

**Metrics:** symbol = (s), (l), (g), (aq) · solid = AgCl · spect = Na⁺, NO₃⁻

## Recap

- (s) solid, (l) pure liquid, (g) gas, (aq) aqueous, meaning dissolved in water.
- A precipitate is a solid that forms when two solutions are mixed; it gets (s).
- Spectator ions appear unchanged on both sides and are left out of the ionic equation.
- Ionic equations balance atoms and charge.

## Practice

1. Sugar is stirred into tea until it disappears. Which state symbol does the sugar get? — **Answer:** (aq) — _Why:_ it is dissolved in water.
2. Magnesium ribbon fizzes in dilute hydrochloric acid, making magnesium chloride solution and hydrogen gas. Add state symbols to $\ce{Mg + 2HCl -> MgCl2 + H2}$. — **Answer:** $\ce{Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)}$ — _Why:_ solid metal, two solutions, and the fizz is a gas.
3. In $\ce{NaOH(aq) + HCl(aq) -> NaCl(aq) + H2O(l)}$, which ions are spectators, and what is the ionic equation? — **Answer:** $\ce{Na+}$ and $\ce{Cl-}$; $\ce{H+(aq) + OH-(aq) -> H2O(l)}$ — _Why:_ sodium and chloride ions are dissolved on both sides; the hydrogen and hydroxide ions become water.
4. Barium chloride solution and sodium sulfate solution give a white solid, barium sulfate. Write the ionic equation. — **Answer:** $\ce{Ba^2+(aq) + SO4^2-(aq) -> BaSO4(s)}$ — _Why:_ sodium and chloride ions are spectators; the charges 2+ and 2− add to zero.
5. Iron(III) chloride solution contains $\ce{Fe^3+}$ ions. With sodium hydroxide solution it gives a brown solid, $\ce{Fe(OH)3}$. Write the ionic equation, and say how many hydroxide ions each iron ion needs. — **Answer:** $\ce{Fe^3+(aq) + 3OH-(aq) -> Fe(OH)3(s)}$, 3 — _Why:_ a 3+ charge needs three 1− charges to make zero; the full equation is $\ce{FeCl3(aq) + 3NaOH(aq) -> Fe(OH)3(s) + 3NaCl(aq)}$.

## Visuals needed

- `glass`: test tubes of clear, milky and pale blue liquid with a white or blue `solid` layer; a beaker of salt water; a big faintly milky beaker for the ions.
- `particleBox`: solid, liquid and gas states, and a solution (`n2` dissolved particles spread among water, `diffuse` 1).
- ions: a `circle` ring plus a `text` formula ($\ce{Ag+}$, $\ce{NO3-}$, $\ce{Na+}$, $\ce{Cl-}$, $\ce{Cu^2+}$, $\ce{OH-}$), keeping ids so they slide into pairs (a `counter` is too small for $\ce{NO3-}$).
- `counter`: orange dissolved particles placed on the liquid positions of the particle box (from `particleLayout`).
- `panel`: the state symbol facts, what happens in the beaker, the four-step ionic equation.
- `table`: the four state symbols.

## Next up

`combination-and-decomposition`: with balanced equations and state symbols in hand, you can sort reactions by what they do, starting with joining up and breaking apart.
