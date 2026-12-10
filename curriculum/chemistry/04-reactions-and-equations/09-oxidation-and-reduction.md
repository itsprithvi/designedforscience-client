---
id: oxidation-and-reduction
module: 04-reactions-and-equations
title: 'Oxidation and reduction: gaining and losing'
summary: Heat shiny copper and it turns black and gets heavier. Discover oxidation and reduction, first as gaining and losing oxygen, then as losing and gaining electrons.
level: beginner
minutes: 9
requires: [displacement-reactions, ions]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Oxidation and reduction: gaining and losing

## Why this matters

Heat pink-brown copper powder and it turns black and gets heavier, though nothing was put in the dish. The answer, oxidation, is behind rust, stale chips, burning fuel and the iron nail that turned copper-coloured. Its partner, reduction, is how metals are won from their ores. They always come as a pair.

## Goals

1. Say that oxidation is gaining oxygen (ticks at step 2)
2. Say that reduction is losing oxygen (ticks at step 3)
3. Explain why oxidation and reduction always happen together (ticks at step 4)
4. Describe oxidation as losing electrons and reduction as gaining them (ticks at step 5)
5. Find what is oxidised and reduced in a displacement (ticks at step 6)

## Misconceptions this lesson fixes

- **Heated things get heavier because heat has weight, or atoms swell** → the copper gains 1.60 g of oxygen from the air (step 2).
- **Oxidation can happen on its own** → the oxygen (or the electrons) must come from or go to something else, so reduction happens at the same time (step 4).
- **Oxidation always needs oxygen** → in $\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$ there is no oxygen, but iron loses electrons: it is oxidised (steps 5 and 6).

## Metrics (HUD)

| key  | label    | meaning                              |
| ---- | -------- | ------------------------------------ |
| ox   | Oxidised | what gains oxygen or loses electrons |
| red  | Reduced  | what loses oxygen or gains electrons |
| mass | Mass     | the mass of the powder in the dish   |

Checked (python3, kit masses Cu 63.5, O 16.0): $\ce{CuO}$ = 79.5. 6.35 g of copper is 6.35 ÷ 63.5 = 0.1 of the formula mass, so it makes 0.1 × 79.5 = 7.95 g of copper oxide: a gain of 1.60 g (0.1 × 16.0). Practice 5: 12.7 ÷ 63.5 = 0.2, × 79.5 = 15.9 g. Equations balance, atoms and charge: $\ce{2Cu + O2 -> 2CuO}$ (Cu 2, O 2); $\ce{CuO + H2 -> Cu + H2O}$ (Cu 1, O 1, H 2); $\ce{2Mg + O2 -> 2MgO}$; $\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$ (charge +2 = +2); $\ce{Fe -> Fe^2+ + 2e-}$ (0 = +2 − 2); $\ce{Cu^2+ + 2e- -> Cu}$ (+2 − 2 = 0); $\ce{ZnO + C -> Zn + CO}$; $\ce{Na -> Na+ + e-}$; $\ce{Cl2 + 2e- -> 2Cl-}$ (−2 = −2). Mg 2,8,2 → $\ce{Mg^2+}$ 2,8; O 2,6 → $\ce{O^2-}$ 2,8.

## Storyboard

### Step 1 · Copper turns black · problem

**Title:** Why does hot copper get heavier?

**Scene:** Left: a china dish (`polygon`, half-ellipse, centre x 220, top y 240) of powder that has turned black, on a gauze (`segment`, y 285) and tripod legs, over a Bunsen `burner` (x 220, base y 425). `text` "black powder" (y 175). Right: a `panel` (x 420, y 90, w 350) titled "On the balance": "Before heating: 6.35 g", "After heating: 7.95 g", "Gain: 1.60 g" (highlighted). Under it: "Why is it heavier?" (x 595, y 290, tone `unknown`).

**Body:**

Put 6.35 g of pink-brown copper powder in a china dish and heat it strongly. Slowly, the powder turns <b>black</b>.

Weigh it again when it is cool: 7.95 g. Nothing was added to the dish. So where did the extra 1.60 g come from?

**Callout (tip):** This is a safe school experiment with goggles, tongs and a heat-proof mat. Let the dish cool before you touch it.

**Changes:** `+ copper powder heated in a dish` · `+ the masses` · `+ the question`

**Metrics:** ox = ? · red = ? · mass = 6.35 g → 7.95 g

### Step 2 · Where is the mass from? · predict

**Title:** What made the copper heavier?

**Scene:** The same. The question line reads "Where did 1.60 g come from?". After the reveal it becomes $\ce{2Cu + O2 -> 2CuO}$ (tone `result`) with "copper gains oxygen: oxidised" under it (y 345).

**Body:**

The black powder weighs 1.60 g more than the copper did. What is the best explanation?

After the reveal:

The copper joined with <b>oxygen from the air</b> to make black copper oxide: $\ce{2Cu + O2 -> 2CuO}$. The extra 1.60 g is the oxygen.

Gaining oxygen is called <b>oxidation</b>. The copper has been oxidised.

**Callout (concept):** The air is about one fifth oxygen. It was always there around the dish; heating only made the copper react faster.

**Changes:** `~ the question` · `~ (after you answer) the equation: copper is oxidised`

**Metrics:** ox = ? (after the reveal: copper) · red = ? · mass = 6.35 g → 7.95 g

**Interaction:** `predict`: "Heated copper ends up 1.60 g heavier. Why?" Choices: (a) "Soot from the flame stuck to it" (b) "It joined with oxygen from the air" ✔ (c) "Heat has weight, and some of it stayed in the copper" (d) "The copper atoms swelled up when heated". Hint for (a): "A clean blue flame makes no soot, and soot would rub off. The black stuff is a new substance." Hint for (c): "Heat is energy, not matter. A hot object weighs the same as when it is cold." Hint for (d): "Atoms don’t grow when heated, and bigger atoms wouldn’t weigh more anyway."

### Step 3 · Take the oxygen back · explore

**Title:** Gain oxygen, lose oxygen

**Scene:** The dish and panel go. One ball-and-stick `molecule` (x 360, y 190) holding Cu, O, H, H, whose atoms slide with a `toggle`; a note (y 270), the equation (y 330) and a tag (y 385, tone `accent`):

- **Copper:** a copper atom, a faint oxygen atom above right; "oxygen in the air"; "pink-brown copper metal".
- **Heated in air:** the oxygen slides onto the copper; "black copper oxide"; $\ce{2Cu + O2 -> 2CuO}$; "oxidation: copper gains oxygen".
- **Heated in hydrogen:** two hydrogen atoms appear and the oxygen slides away to them, bonded as water; "copper again, and water"; $\ce{CuO + H2 -> Cu + H2O}$; "reduction: copper oxide loses oxygen".

**Body:**

Switch through the three stages. Heated in air, copper <b>gains oxygen</b>. Heated in a stream of hydrogen, the black copper oxide turns pink-brown again.

Hydrogen pulls the oxygen away to make water. Losing oxygen is called <b>reduction</b>: the copper oxide has been reduced back to copper.

**Callout (tip):** Hydrogen burns easily, so heating copper oxide in hydrogen is shown only by a teacher, with the gas and flames carefully controlled.

**Changes:** `− dish and burner` · `+ copper, oxygen and hydrogen atoms` · `+ toggle: copper | heated in air | heated in hydrogen`

**Metrics:** ox = ? (live: copper in air; hydrogen in hydrogen) · red = ? (live: copper oxide in hydrogen) · mass = 6.35 g (live: 6.35 g → 7.95 g in air; 7.95 g → 6.35 g in hydrogen)

**Interaction:** `toggle`: copper | heated in air | heated in hydrogen (starts at copper). Atoms slide; note, equation, tag and metrics update.

### Step 4 · Both at once · insight

**Title:** Oxidation and reduction come in pairs

**Scene:** The atoms go. Top: $\ce{CuO + H2 -> Cu + H2O}$ (y 80, size 30). Two `panel`s: left (x 60, y 130, w 320) "copper oxide → copper": "loses oxygen", "is reduced" (highlighted), "it is the oxidising agent"; right (x 420, w 320) "hydrogen → water": "gains oxygen", "is oxidised" (highlighted), "it is the reducing agent". Under them: "reduction + oxidation together = redox" (y 360, tone `result`).

**Body:**

Look again at $\ce{CuO + H2 -> Cu + H2O}$. Copper oxide loses its oxygen: it is reduced. But that oxygen goes to the hydrogen, which <b>gains oxygen</b>: it is oxidised.

The oxygen has to go somewhere, so one substance can only lose it if another gains it. A reaction with both is called a <b>redox</b> reaction: reduction plus oxidation.

**Callout (warn):** Oxidation never happens on its own. Whenever something is oxidised, something else in the same reaction is reduced.

**Changes:** `− toggle and atoms` · `+ the equation with two panels` · `+ the word redox`

**Metrics:** ox = hydrogen · red = copper oxide · mass = —

### Step 5 · Follow the electrons · derive

**Title:** Gaining oxygen means losing electrons

**Scene:** The panels go. Bohr `atom`s (r0 22, gap 15): top row a magnesium atom 2,8,2 (x 140, y 140) and an oxygen atom 2,6 (x 370, y 140), with an arrow `segment` "2 e⁻" from magnesium to oxygen; a small down arrow; bottom row the ions they become: $\ce{Mg^2+}$ 2,8 in brackets (x 140, y 330) and $\ce{O^2-}$ 2,8 in brackets with its 2 new electrons as crosses (x 370, y 330). Right: a `panel` (x 480, y 90, w 300) titled "Follow the electrons": "Mg loses 2 electrons", "→ Mg is oxidised", "O gains 2 electrons", "→ O is reduced", "OIL RIG" (highlighted).

**Body:**

Magnesium burns in oxygen: $\ce{2Mg + O2 -> 2MgO}$. Magnesium oxide is made of ions. Each magnesium atom <b>gives 2 electrons</b> to an oxygen atom, and both end up with full outer shells.

So the magnesium, which gains oxygen, is really <b>losing electrons</b>. The oxygen gains them. This works even when no oxygen is involved: oxidation is loss of electrons, reduction is gain.

**Callout (tip):** Remember it as OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons).

**Changes:** `− the panels` · `+ magnesium and oxygen atoms` · `+ the two ions they become` · `+ OIL RIG`

**Metrics:** ox = magnesium (loses 2 e⁻) · red = oxygen (gains 2 e⁻) · mass = —

### Step 6 · The nail again · technique

**Title:** Which one is oxidised?

**Scene:** The atoms go. Top: $\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$ (y 60). Four `card`s (y 150, w 140): "Fe atom" (x 120), "+", "Cu²⁺ ion" (x 300), an arrow, "Fe²⁺ ion" (x 520), "+", "Cu atom" (x 700). After the answer: "Fe atom" turns green and "Cu²⁺ ion" blue, and a `panel` (x 120, y 220, w 560) titled "Half-equations" appears: "$\ce{Fe -> Fe^2+ + 2e-}$ loses electrons: oxidised", "$\ce{Cu^2+ + 2e- -> Cu}$ gains electrons: reduced".

**Body:**

Back to the iron nail in copper sulfate. Without the spectator sulfate ions it is $\ce{Fe + Cu^2+ -> Fe^2+ + Cu}$. No oxygen anywhere.

Follow the electrons. Tap the particle that is <b>oxidised</b>.

After the reveal:

The iron atom loses 2 electrons and becomes $\ce{Fe^2+}$: it is oxidised. The copper ion gains those 2 electrons and becomes a copper atom: it is reduced. Every displacement is a redox reaction.

**Callout (insight):** A half-equation shows one half of a redox reaction, with the electrons written in. The electrons lost must equal the electrons gained.

**Changes:** `− atoms and panel` · `+ the nail reaction as four particles` · `~ (after you answer) the two half-equations`

**Metrics:** ox = ? (after: iron) · red = ? (after: copper ions) · mass = —

**Interaction:** `tap` (one), answer: "Fe atom". Hint for "Cu²⁺ ion": "The copper ion turns into an atom by gaining 2 electrons. Gaining electrons is reduction." Hint for the products: "These are the products. Which reactant lost electrons to make them?"

### Step 7 · All around you · insight

**Title:** Oxidation in everyday life

**Scene:** The cards go. Three `card`s (y 140, w 200): "Rusting" (x 140), "Stale chips" (x 400), "Burning" (x 660), each with two lines of `text` under it: "iron + oxygen" / "+ water → rust"; "oils + oxygen" / "→ bad smell, taste"; "fuel + oxygen" / "→ heat and light". Bottom (tone `accent`): "Chip packets are filled with nitrogen to keep oxygen out." (y 330) and "Paint and oil keep oxygen and water away from iron." (y 375).

**Body:**

Iron left in damp air is slowly oxidised to rust. Oil in fried chips is oxidised by air and goes stale, which is called <b>rancidity</b>. Burning any fuel is fast oxidation.

To slow oxidation down, <b>keep oxygen away</b>: paint the iron, or fill the chip packet with nitrogen, an unreactive gas.

**Callout (insight):** Antioxidants added to food are substances that react with oxygen first, so the food itself stays fresh for longer.

**Changes:** `− the nail particles` · `+ rusting, stale chips and burning` · `+ ways to keep oxygen out`

**Metrics:** ox = iron, oils, fuels · red = oxygen · mass = —

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Two `panel`s: "Oxidation" (x 60, y 90, w 320): "gains oxygen", "loses electrons", $\ce{Fe -> Fe^2+ + 2e-}$; "Reduction" (x 420): "loses oxygen", "gains electrons", $\ce{Cu^2+ + 2e- -> Cu}$. Under them: "OIL RIG" (y 320, size 40, tone `accent`) and "Always together: redox" (y 385, tone `result`).

**Body:**

- <b>Oxidation</b>: gaining oxygen, or losing electrons.
- <b>Reduction</b>: losing oxygen, or gaining electrons.
- They always happen together: a <b>redox</b> reaction.
- OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons).
- In displacement, the more reactive metal is oxidised and the other metal’s ions are reduced.

**Callout (next):** Next: reactions that warm their surroundings, and reactions that cool them down.

**Changes:** `− everyday examples` · `+ both definitions side by side`

**Metrics:** ox = loses e⁻ / gains O · red = gains e⁻ / loses O · mass = —

## Recap

- Oxidation: gain of oxygen, or loss of electrons.
- Reduction: loss of oxygen, or gain of electrons.
- Both happen together in a redox reaction.
- OIL RIG.

## Practice

1. In $\ce{2Mg + O2 -> 2MgO}$, which substance is oxidised? — **Answer:** magnesium — _Why:_ it gains oxygen (and loses 2 electrons per atom).
2. Zinc oxide is heated with carbon: $\ce{ZnO + C -> Zn + CO}$. What is reduced, and what is oxidised? — **Answer:** zinc oxide is reduced; carbon is oxidised — _Why:_ zinc oxide loses oxygen to the carbon.
3. Is $\ce{Na -> Na+ + e-}$ oxidation or reduction? — **Answer:** oxidation — _Why:_ sodium loses an electron (OIL).
4. Is $\ce{Cl2 + 2e- -> 2Cl-}$ oxidation or reduction? — **Answer:** reduction — _Why:_ chlorine gains electrons (RIG).
5. 12.7 g of copper is heated in air until it is all black copper oxide. What does the black powder weigh? — **Answer:** 15.9 g — _Why:_ 12.7 g is twice the 6.35 g in the lesson, so it makes 2 × 7.95 = 15.9 g (Cu 63.5 → CuO 79.5).

## Visuals needed

- Built from math-2d: the china dish and powder (half-ellipse `polygon`s), gauze and tripod (`segment`s), over a `burner`.
- `molecule`: one entity with Cu, O, H, H whose atoms slide between copper, copper oxide and copper + water (`atomAlpha` hides the hydrogen at first).
- `atom`: magnesium and oxygen atoms and their ions (`charge`, `crosses` for the gained electrons).
- `card`: the four particles of the nail reaction to tap; everyday examples.
- `panel`: masses, redox panels, electrons, half-equations, the two definitions.

## Next up

`exothermic-and-endothermic`: reactions also move energy. Some, like burning, warm their surroundings; others cool them down.
