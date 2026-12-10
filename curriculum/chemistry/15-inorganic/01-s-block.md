---
id: s-block
module: 15-inorganic
title: 'The s-block: groups 1 and 2'
summary: Sodium has to be kept under oil, but the magnesium next door sits in a drawer in open air. Two columns of the table, and one idea about outer electrons, explain the difference.
level: advanced
minutes: 9
requires: [alkali-metals, ionisation-energy]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# The s-block: groups 1 and 2

## Why this matters

In a school lab, sodium lives in a jar of oil, because air and damp would eat it away. Magnesium ribbon, its next-door neighbour in the periodic table, sits in an open drawer for years. Both are shiny, reactive metals. This lesson uses ionisation energies to explain why group 1 is so much fiercer than group 2, why both get fiercer down the group, and what that means for the chuna painted on Indian walls.

## Goals

1. Place the s-block in the table and write its outer configurations, $ns^1$ and $ns^2$ (ticks at step 2)
2. Explain, with ionisation energies, why reactivity rises down groups 1 and 2 (ticks at step 5)
3. Explain why group 2 metals form 2+ ions and react less fiercely than group 1 (ticks at step 4)
4. Write balanced equations for s-block metals with water (ticks at step 6)
5. Follow the lime cycle behind whitewash: $\ce{CaCO3}$, $\ce{CaO}$, $\ce{Ca(OH)2}$ (ticks at step 7)

## Misconceptions this lesson fixes

- **The second electron is easier to remove than the first** → magnesium's second ionisation energy is 1451 kJ/mol, about twice its first, because the ion left behind is positive (step 4).
- **Sodium reacts because it "wants" a full shell** → removing an electron always costs energy; the reaction goes because more energy is given out when the ions form and bond (step 5).
- **Bigger atoms hold their electrons more tightly because they have more protons** → inner shells shield the pull, and the outer electron is further away, so ionisation energy falls down the group (step 5).
- **Group 2 is less reactive because its atoms are bigger** → magnesium's atom (160 pm) is smaller than sodium's (186 pm); group 2 must also pay for a second electron (steps 3 and 4).

## Metrics (HUD)

| key | label      | meaning                                  |
| --- | ---------- | ---------------------------------------- |
| el  | Element    | the s-block element on the stage         |
| ie1 | 1st IE     | first ionisation energy, kJ/mol          |
| ie2 | 2nd IE     | second ionisation energy, kJ/mol         |
| ion | Ion formed | the ion the metal forms in its compounds |

Checks (python3; ionisation energies from NIST, rounded to whole kJ/mol). First ionisation energies: Li 520, Na 496, K 419, Rb 403, Cs 376; Be 899, Mg 738, Ca 590, Sr 549, Ba 503. Second: Mg 1451, Ca 1145; Na 4562 (from the inner shell). Totals: Mg $738 + 1451 = 2189$; Ca $590 + 1145 = 1735$. Metallic radii (pm): Li 152, Na 186, K 227, Rb 248, Cs 265; Be 112, Mg 160, Ca 197, Sr 215, Ba 222. Equations balanced atom by atom: $\ce{2M + 2H2O -> 2MOH + H2}$; $\ce{Ca + 2H2O -> Ca(OH)2 + H2}$; $\ce{Mg + H2O -> MgO + H2}$; $\ce{CaCO3 -> CaO + CO2}$; $\ce{CaO + H2O -> Ca(OH)2}$; $\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$. Practice: $0.23 / 23.0 = 0.010$ mol Na → 0.005 mol $\ce{H2}$ → $0.005 \times 24 = 0.12$ dm³ = 120 cm³ at RTP; $\ce{CaCO3}$ = 40.1 + 12.0 + 3 × 16.0 = 100.1, $\ce{CaO}$ = 56.1, $50 / 100.1 \times 56.1 = 28.0$ g.

## Storyboard

### Step 1 · Oil versus air · problem

**Title:** Why does sodium need a jar of oil?

**Scene:** Left: a gas jar (`glass` jar, base (110, 360), w 110, h 170) of pale yellow oil (fill 0.75) with a grey lump of sodium (`rect`) resting in it; label under "sodium: kept under oil". Middle: a coil of grey magnesium ribbon (open `polygon` zigzag, x 290–410, y 260–320); label under "magnesium: kept in air". Right: a small main-group periodic table (`periodicTable` main layout, 3 periods, cell 34, at (490, 90)) with Na and Mg highlighted, others faded; under it `text` "next-door neighbours" and a big "?" (tone `unknown`).

**Body:**

In a school lab, a lump of <b>sodium</b> lives in a jar of oil. Left in air, it turns dull in seconds, and a drop of water makes it fizz and skate around.

<b>Magnesium</b> ribbon, the very next element in the table, sits in an open drawer for years. It only burns when you hold it in a hot flame. <b>Why are two neighbours so different?</b>

**Callout (concept):** Both are metals of the <b>s-block</b>, the first two columns of the periodic table. This lesson explains their personalities with one number: ionisation energy.

**Changes:** `+ sodium in oil` · `+ magnesium ribbon` · `+ the two in the periodic table`

**Metrics:** el = ? · ie1 = ? · ie2 = ? · ion = ?

### Step 2 · Groups 1 and 2 · explore

**Title:** The s-block: one or two outer electrons

**Scene:** The jar and ribbon go; the small table grows into the full table (`periodicTable` full, cell 32, cellH 28, at (40, 50), coloured by block, group labels), with groups 1 and 2 (lithium down to radium) highlighted and the rest faded. Below left: a `panel` (x 40, y 290, w 400): "group 1: outer $ns^1$, e.g. Na $[\ce{Ne}]\,3s^1$", "group 2: outer $ns^2$, e.g. Mg $[\ce{Ne}]\,3s^2$", "the last electron goes into an s orbital". Below right: `text` "s-block = groups 1 and 2" and "group 1: alkali metals" / "group 2: alkaline earth metals".

**Body:**

Groups 1 and 2 make up the <b>s-block</b>: in each of these atoms, the last electron goes into an <b>s orbital</b> of the outer shell. Group 1 atoms have one outer electron, $ns^1$. Group 2 atoms have two, $ns^2$.

Here $n$ is the shell number, which is also the period. Sodium, in period 3, is $[\ce{Ne}]\,3s^1$: the electrons of neon, plus one in the 3s orbital.

**Callout (tip):** Hydrogen ($1s^1$) and helium ($1s^2$) fill an s orbital too, but they behave so differently that hydrogen gets a place of its own and helium sits with the noble gases.

**Changes:** `− jar and ribbon` · `~ the table grows to the full table` · `+ outer-electron panel`

**Metrics:** el = ? · ie1 = ? · ie2 = ? · ion = ?

### Step 3 · Down the group · explore

**Title:** Bigger atoms, looser electrons

**Scene:** The table and panel go. Left: two atoms drawn as their outer shell only (`atom`, outerOnly), group 1 at (130, 190) with 1 electron and group 2 at (330, 190) with 2, each nucleus showing its symbol; shell radius = 0.3 × the metallic radius in pm. Under each (y 300, 326): the name and "radius 186 pm". Right: a bar `chart` (x 480, y 110, w 280, h 220) of first ionisation energies, categories "Li Be", "Na Mg", "K Ca", "Rb Sr", "Cs Ba", two series (group 1, group 2), max 1000, ticks 200, legend; the chosen period's pair is highlighted. Title `text` above it: "First ionisation energy (kJ/mol)". Bottom left `text` (y 380): "Na: 496 kJ/mol · Mg: 738 kJ/mol".

**Body:**

Drag the slider down the s-block. Each step down adds a shell, so the atoms grow. The outer electron sits further from the nucleus, and the full inner shells <b>shield</b> it from the nucleus's pull.

So the first <b>ionisation energy</b>, the energy to pull one electron off each atom in a mole of gas atoms, falls down both groups. Notice too: each group 2 atom is smaller than its group 1 neighbour and holds its electrons more tightly.

**Callout (insight):** The lower the ionisation energy, the more easily the metal gives up electrons, and the more fiercely it reacts. Caesium (376 kJ/mol) is the fiercest metal you can keep in a jar.

**Changes:** `− the table and panel` · `+ two atoms that grow` · `+ ionisation-energy chart` · `+ period slider`

**Metrics:** el = Na and Mg · ie1 = 496 and 738 · ie2 = ? · ion = ? (live: el and ie1 follow the slider, e.g. "Cs and Ba", "376 and 503")

**Interaction:** `slider`: "Period", 2 to 6 (start 3). The atoms' symbols, sizes and radii, the highlighted pair in the chart, the bottom line and the metrics update. Pairs: Li/Be, Na/Mg, K/Ca, Rb/Sr, Cs/Ba.

### Step 4 · The second electron · predict

**Title:** What does magnesium's second electron cost?

**Scene:** The slider scene goes. Left: a magnesium atom (`atom` [2, 8, 2], nucleus "Mg", outer shell outlined, at (170, 215)), label "magnesium 2, 8, 2". Right: a `panel` "Making $\ce{Mg^2+}$" (x 340, y 110, w 430): "1st: $\ce{Mg -> Mg+ + e-}$ 738 kJ/mol", "2nd: $\ce{Mg+ -> Mg^2+ + e-}$ ? kJ/mol", "total: ? kJ/mol". After the reveal the two ? become 1451 and 2189 (total highlighted), and the atom's outer shell empties to [2, 8], drawn with brackets and charge "2+".

**Body:**

To react, magnesium loses both outer electrons and becomes $\ce{Mg^2+}$. The first electron costs 738 kJ/mol. Then the second must be pulled away from an ion that is already positive.

What does the second one cost?

After the reveal:

<b>1451 kJ/mol, about twice the first.</b> The second electron is pulled off a $\ce{Mg+}$ ion, so the leftover positive charge holds it harder. Making $\ce{Mg^2+}$ costs $738 + 1451 = 2189$ kJ/mol in all, against 496 kJ/mol to make $\ce{Na+}$.

That is the big reason group 2 reacts less fiercely than group 1. Group 2 never goes further than 2+: the third electron would come from a full inner shell, and costs far more.

**Callout (concept):** Why not $\ce{Na^2+}$? Sodium's second electron would come from the full inner shell: 4562 kJ/mol. So group 1 always forms 1+ ions, and group 2 forms 2+ ions.

**Changes:** `− atoms and chart` · `+ a magnesium atom` · `+ "Making Mg²⁺" panel` · `~ (after you answer) the costs fill in and the atom becomes Mg²⁺`

**Metrics:** el = Mg · ie1 = 738 · ie2 = ? · ion = ? (after the answer: ie2 = 1451, ion = Mg²⁺)

**Interaction:** `predict`: "Removing magnesium's second electron costs…" Choices: (a) "less than 738 kJ/mol: the atom is already broken open" (b) "exactly 738 kJ/mol: both electrons sit in the same 3s orbital" (c) "about twice as much, 1451 kJ/mol" ✔ (d) "nothing: the atom wants to lose it". Hint for (a): "After the first electron goes, what is left is a positive ion. Does a positive ion hold its electrons more weakly, or more tightly?" Hint for (b): "They share an orbital, but the second one leaves a 1+ ion, not a neutral atom. The extra positive charge pulls harder." Hint for (d): "Pulling an electron away from a positive nucleus always costs energy. Every ionisation energy is positive."

### Step 5 · Why down means easier · derive

**Title:** Why reactivity rises down the group

**Scene:** The panel goes; the magnesium ion shrinks away. Left: lithium (`atom` [2, 1], nucleus "Li", at (110, 200), outer shell outlined) and potassium (`atom` [2, 8, 8, 1], nucleus "K", at (330, 200), outer shell outlined); labels under them (y 345): "lithium 2, 1" and "potassium 2, 8, 8, 1". Right: a `panel` "Two effects" (x 470, y 80, w 300): "more shells: outer e⁻ further out", "inner shells shield the nucleus", "pull felt: about the same", "further away = easier to remove", "Li 520 → K 419 → Cs 376 kJ/mol". The last line is highlighted.

**Body:**

Potassium has 19 protons to lithium's 3, so you might expect it to grip its outer electron harder. But 18 of its electrons sit in full inner shells between the nucleus and the outer electron. They <b>shield</b> most of the extra charge.

What is left is <b>distance</b>. Potassium's outer electron is two shells further out, so the pull on it is weaker, and less energy removes it. The same reasoning works down group 2: Be 899, Mg 738, Ca 590 kJ/mol.

**Callout (warn):** An atom does not "want" to lose its electron. Removing it always costs energy: 496 kJ/mol for sodium. The reaction happens because even more energy is given out when the new ions bond to water or to other ions.

**Changes:** `− magnesium and its panel` · `+ lithium and potassium atoms` · `+ "Two effects" panel`

**Metrics:** el = Li and K · ie1 = 520 and 419 · ie2 = ? · ion = Li⁺ and K⁺

### Step 6 · Metals in water · technique

**Title:** s-block metals in water

**Scene:** The atoms and panel go. Left: a beaker of water (`glass` beaker, base (200, 390), w 220, h 200, fill 0.7) with a small metal lump (`counter`, r 12, tone `muted`) floating at the surface, or resting on the bottom for calcium; bubbles rise (more for fiercer metals). Right: a `panel` "Metal + water" (x 350, y 90, w 425) with the balanced equation, what you see, and "the solution left is alkaline". Labels change with the toggle.

**Body:**

Choose a metal to drop into water. Every s-block metal pushes hydrogen out of water and leaves a <b>hydroxide</b>, an alkali. Group 1 metals do it as $\ce{2M + 2H2O -> 2MOH + H2}$; group 2 metals as $\ce{M + 2H2O -> M(OH)2 + H2}$.

The fizz gets fiercer down each group, as the ionisation energies predicted. Magnesium barely reacts with cold water, but burns in steam: $\ce{Mg + H2O -> MgO + H2}$.

**Callout (tip):** Teachers show this with a piece of sodium the size of a rice grain, in a big trough of water, behind a safety screen, with everyone wearing goggles. Never try it at home.

**Changes:** `− the atoms and panel` · `+ a beaker of water` · `+ a metal lump` · `+ equation panel` · `+ metal toggle`

**Metrics:** el = sodium · ie1 = 496 · ie2 = ? · ion = Na⁺ (live: follow the toggle; lithium 520, Li⁺; potassium 419, K⁺; calcium 590, 1145, Ca²⁺)

**Interaction:** `toggle` "Metal": lithium · sodium (start) · potassium · calcium. Updates the bubbles (4, 8, 12, 6), where the lump sits (floats for the group 1 metals, sinks for calcium), the equation ($\ce{2Li + 2H2O -> 2LiOH + H2}$, $\ce{2Na + 2H2O -> 2NaOH + H2}$, $\ce{2K + 2H2O -> 2KOH + H2}$, $\ce{Ca + 2H2O -> Ca(OH)2 + H2}$) and what you see ("floats and fizzes steadily"; "melts into a ball, skates about"; "bursts into a lilac flame"; "sinks, fizzes, water goes cloudy").

### Step 7 · Chuna on the wall · insight

**Title:** The lime cycle behind whitewash

**Scene:** The beaker and panel go. Left: a triangle cycle of three labelled nodes (`text`): top (210, 85) "$\ce{CaCO3}$" with "limestone, shells" under it; bottom right (350, 320) "$\ce{CaO}$" with "quicklime"; bottom left (90, 320) "$\ce{Ca(OH)2}$" with "chuna, slaked lime". Arrows (`segment`, arrow end) top → right labelled "heat", right → left "+ water", left → top "+ $\ce{CO2}$ from air". Right: a `panel` "The lime cycle" (x 420, y 90, w 355): "$\ce{CaCO3 -> CaO + CO2}$", "$\ce{CaO + H2O -> Ca(OH)2}$", "$\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$".

**Body:**

Calcium, in group 2, is behind a very Indian material. Heating limestone gives <b>quicklime</b>, $\ce{CaO}$. Adding water gives <b>slaked lime</b>, $\ce{Ca(OH)2}$: the chuna used for whitewash and in paan.

Painted on a wall, the chuna slowly takes in carbon dioxide from the air and turns back into hard, white <b>calcium carbonate</b>. The cycle has come back to limestone.

**Callout (insight):** Down group 2, the hydroxides get more soluble and the sulfates less soluble. That is why $\ce{Mg(OH)2}$, which barely dissolves, is a gentle antacid ("milk of magnesia"), and why $\ce{BaSO4}$ is safe to swallow for X-ray photos of the gut: it does not dissolve.

**Changes:** `− beaker and panel` · `+ lime cycle` · `+ equations panel`

**Metrics:** el = calcium · ie1 = 590 · ie2 = 1145 · ion = Ca²⁺

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The cycle goes. Left: sodium (`atom` [2, 8, 1], nucleus "Na", at (110, 200), r0 26, gap 18) and magnesium (`atom` [2, 8, 2], nucleus "Mg", at (290, 200), same size), labelled "$ns^1$: 1+ ions" and "$ns^2$: 2+ ions". Right: `panel` "Rules" (x 380, y 70, w 395): "s-block: outer $ns^1$ or $ns^2$", "Down a group: lower IE, more reactive", "Group 2 pays for 2 electrons", "Metal + water → hydroxide + $\ce{H2}$", "$\ce{CaCO3 -> CaO -> Ca(OH)2 -> CaCO3}$".

**Body:**

<ul class="takeaways"><li>The <b>s-block</b> is groups 1 and 2: outer electrons $ns^1$ and $ns^2$.</li><li>Down a group the atoms grow, inner shells shield the outer electrons, and the <b>ionisation energy falls</b>, so reactivity rises.</li><li>Group 1 forms 1+ ions; group 2 forms 2+ ions, and pays for a second, harder electron, so it reacts less fiercely.</li><li>Every s-block metal reacts with water to give a hydroxide and hydrogen: $\ce{2Na + 2H2O -> 2NaOH + H2}$.</li><li>The lime cycle: $\ce{CaCO3}$ → $\ce{CaO}$ → $\ce{Ca(OH)2}$ (chuna) → back to $\ce{CaCO3}$ on the wall.</li></ul>

**Callout (next):** Next: the p-block, six groups that run from metals through metalloids to the noble gases.

**Changes:** `− the lime cycle` · `+ sodium and magnesium` · `+ rules card`

**Metrics:** el = Na and Mg · ie1 = 496 and 738 · ie2 = 4562 and 1451 · ion = Na⁺ and Mg²⁺

## Recap

- s-block = groups 1 and 2; outer configuration $ns^1$ or $ns^2$.
- Down a group: more shells, more shielding, lower ionisation energy, more reactive.
- Group 1 → 1+ ions; group 2 → 2+ ions (second ionisation energy about twice the first).
- $\ce{2M + 2H2O -> 2MOH + H2}$ (group 1); $\ce{M + 2H2O -> M(OH)2 + H2}$ (group 2).
- Lime cycle: $\ce{CaCO3 -> CaO + CO2}$, $\ce{CaO + H2O -> Ca(OH)2}$, $\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$.

## Practice

1. Write the balanced equation for potassium reacting with water. — **Answer:** $\ce{2K + 2H2O -> 2KOH + H2}$ — _Why:_ 2 K, 4 H and 2 O on each side.
2. Which has the lower first ionisation energy, potassium or calcium? — **Answer:** potassium (419 against 590 kJ/mol) — _Why:_ they are in the same period, but calcium has one more proton pulling on the same outer shell.
3. Write the outer configuration of calcium and the ion it forms. — **Answer:** $[\ce{Ar}]\,4s^2$; $\ce{Ca^2+}$ — _Why:_ calcium is in period 4, group 2, and loses both 4s electrons.
4. How much energy does it take to turn a mole of gaseous calcium atoms into $\ce{Ca^2+}$ ions? — **Answer:** 1735 kJ/mol — _Why:_ first plus second ionisation energy: $590 + 1145 = 1735$.
5. A teacher drops 0.23 g of sodium into water. What volume of hydrogen forms at RTP? — **Answer:** 0.12 dm³ (120 cm³) — _Why:_ $0.23 \div 23.0 = 0.010$ mol Na; $\ce{2Na + 2H2O -> 2NaOH + H2}$ gives half as much $\ce{H2}$, 0.005 mol; $0.005 \times 24 = 0.12$ dm³.

## Visuals needed

- `glass` jar of oil with a `rect` lump of sodium; magnesium ribbon as an open grey `polygon` zigzag.
- `periodicTable`: main layout (Na, Mg highlighted) growing into the full table coloured by block with the s-block highlighted.
- `atom` with `outerOnly` and `r0` set from the metallic radius, for the slider; full `atom`s for Mg, Li, K, Na; Mg²⁺ with brackets and charge.
- `chart`: first ionisation energies of groups 1 and 2, highlighted by period.
- `glass` beaker with bubbles and a `counter` lump; `text` and `segment` arrows for the lime cycle; `panel`s for working and rules.

## Next up

`p-block`: groups 13 to 18, where the outer electrons go into p orbitals and the elements run from metals to non-metals.
