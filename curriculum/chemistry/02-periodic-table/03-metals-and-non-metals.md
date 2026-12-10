---
id: metals-and-non-metals
module: 02-periodic-table
title: Metals and non-metals
summary: A pencil lead lights a bulb, but it is not a metal. Find out how chemists really tell metals from non-metals, and why most of the table is metal.
level: beginner
minutes: 8
requires: [groups-and-periods]
curricula: [CBSE 8, CBSE 10, ICSE 9, TN 9, IGCSE]
---

# Metals and non-metals

## Why this matters

Your kitchen is full of metals: a steel tiffin box, aluminium foil, a copper-bottomed pan, even the silver foil (varak) on sweets. It also holds non-metals, like the sulfur in a matchstick head and the carbon in charcoal. Knowing which is which tells you what will conduct electricity, what will bend or snap, and what a substance will do in a reaction. The periodic table sorts them for you, once you know where to look.

## Goals

1. Test materials for conducting electricity, and see that one test is not enough (ticks at step 3)
2. List the physical properties that tell metals from non-metals (ticks at step 4)
3. Find metals, non-metals and metalloids on the periodic table (ticks at step 5)
4. Explain the split using outer electrons (ticks at step 6)
5. Use the oxide test: metal oxides are alkaline, non-metal oxides are acidic (ticks at step 7)

## Misconceptions this lesson fixes

- **Anything that conducts electricity is a metal** → graphite (pencil lead) lights the bulb, but carbon is a non-metal: dull and brittle, and diamond, also carbon, does not conduct (step 3).
- **All metals are hard, heavy solids** → mercury is a liquid and sodium is soft enough to cut with a knife (step 4).
- **There are about as many non-metals as metals** → 94 of the 118 elements are metals (step 5).

## Metrics (HUD)

| key      | label       | meaning                                        |
| -------- | ----------- | ---------------------------------------------- |
| mat      | Material    | the material or element being tested           |
| conducts | Conducts?   | does it let electricity through (bulb lights)? |
| kind     | Kind        | metal, non-metal or metalloid                  |
| outer    | Outer shell | electrons in the outer shell                   |

Numbers and checks (python3, from the kit's `kind` field): 94 metals, 6 metalloids (B, Si, Ge, As, Sb, Te), 11 non-metals (H, C, N, O, F, P, S, Cl, Se, Br, I) and 7 noble gases (also non-metals): 94 + 6 + 11 + 7 = 118; 94 ÷ 118 = 0.80, "about 4 in 5". Mercury melts at −39 °C (liquid at room temperature); sodium melts at 98 °C; tungsten at 3422 °C; sulfur at 115 °C. Magnesium 2, 8, 2 (2 outer electrons); sulfur 2, 8, 6 (6). Equations: $\ce{2Mg + O2 -> 2MgO}$ (Mg 2 = 2, O 2 = 2); $\ce{S + O2 -> SO2}$ (S 1 = 1, O 2 = 2); $\ce{MgO + H2O -> Mg(OH)2}$ (Mg 1, O 2, H 2 each side). Practice: aluminium 2, 8, 3 (3 outer, metal); chlorine 2, 8, 7 (non-metal); $\ce{C + O2 -> CO2}$ balances.

## Storyboard

### Step 1 · Five things · problem

**Title:** Which of these are metals?

**Scene:** Five objects in a row (centres x 90, 240, 400, 560, 710; y 190), each built from math-2d: a copper wire (thick orange `segment`, tone `accent`), an iron nail (grey `polygon`), a sheet of aluminium foil (`rect`, tone `muted`), a lump of sulfur (yellow `polygon`, tone `given`) and a pencil lead (thin dark `rect`). Labels under each (y 260): "copper wire", "iron nail", "aluminium foil", "sulfur", "pencil lead". Under each label a "?" (tone `unknown`, y 300). Bottom: `text` "metal or non-metal?" (y 380).

**Body:**

Here are five things you might find at home or school: a copper wire, an iron nail, aluminium foil, a lump of yellow sulfur and the lead from a pencil.

Some are made of <b>metals</b> and some of <b>non-metals</b>. How could you tell which is which, without being told?

**Callout (concept):** Pencil "lead" contains no lead at all. It is graphite, a form of carbon, mixed with clay.

**Changes:** `+ five objects` · `+ a "?" under each`

**Metrics:** mat = ? · conducts = ? · kind = ? · outer = ?

### Step 2 · Light the bulb · explore

**Title:** Test: does it conduct electricity?

**Scene:** The objects go. A circuit tester: a battery (two `segment` plates on the left wire, x 120, "+" marked), wires round a rectangle (x 120–560, y 100–320), a bulb (`counter`, r 28, at (400, 100), labelled "bulb" under it) and a gap in the bottom wire (x 300–460) with a clip (`counter`, r 6) at each end. The chosen sample bridges the gap (`rect` 160 × 20 at y 310, coloured like the object), labelled under it (y 360). When it conducts the bulb turns yellow (tone `given`, grey otherwise) with four short rays. Right (x 680): verdict `text` "Bulb lights!" or "Bulb stays dark", and "conductor" or "insulator" under it.

**Body:**

A battery, a bulb and some wire make a <b>circuit tester</b>. Put a material across the gap. If electricity can flow through it, the bulb lights.

Try each one. Copper and iron light the bulb, like the metal in every electric wire. Sulfur does not. Now try the pencil lead.

**Callout (tip):** A material that lets electricity flow is a <b>conductor</b>. One that doesn't is an <b>insulator</b>, like the plastic coat on a wire.

**Changes:** `− the five objects` · `+ circuit tester` · `+ material toggle`

**Metrics:** mat = copper · conducts = yes · kind = metal · outer = ? (live: copper yes/metal; iron yes/metal; sulfur no/non-metal; graphite yes/?)

**Interaction:** `toggle`: material "copper" / "iron" / "sulfur" / "pencil lead" (start "copper"). The sample, the bulb, the verdict and the metrics update.

### Step 3 · Is carbon a metal? · predict

**Title:** The pencil lead lights the bulb. So is carbon a metal?

**Scene:** The tester stays with the pencil lead in the gap and the bulb lit. Right: `text` "graphite conducts…" and "so carbon is a…?" (tone `unknown`). After the reveal the second line becomes "non-metal" (tone `result`), and a small diamond (`polygon`, tone `blue`) appears at (680, 300) labelled "diamond: also carbon, no current".

**Body:**

Graphite is a form of the element carbon, and it conducts electricity. Does that make carbon a metal?

After the reveal:

<b>No, carbon is a non-metal.</b> Graphite is dull black, and a pencil lead snaps instead of bending. Diamond is carbon too, and it does not conduct at all.

Conducting is one clue, not the whole answer. Chemists look at several properties together.

**Callout (insight):** Graphite conducts because of the way its carbon atoms are joined in flat layers. A later lesson on diamond and graphite shows how.

**Changes:** `~ pencil lead in the gap` · `+ question` · `+ (after you answer) diamond`

**Metrics:** mat = graphite · conducts = yes · kind = ? (after the answer: non-metal) · outer = ?

**Interaction:** `predict`: "Graphite conducts electricity. Carbon is…" Choices: (a) "a metal, because it conducts" (b) "a non-metal that happens to conduct" ✔ (c) "half metal, half non-metal" (d) "a metal in pencils, a non-metal in diamonds". Hint for (a): "Conducting is only one test. Graphite is dull and snaps when you bend it; metals shine and bend." Hint for (c): "Such elements exist (metalloids, like silicon), but carbon's other properties are all non-metal ones: dull and brittle." Hint for (d): "An element is the same element whatever shape its atoms take. Carbon is one kind of element."

### Step 4 · Many clues · insight

**Title:** The properties that tell them apart

**Scene:** The tester goes. A `table` (x 40, y 70, columns 220, 250, 250, rows 40): "Property | Metals | Non-metals"; "Look | shiny | dull"; "Electricity and heat | conduct | do not (mostly)"; "Hit with a hammer | flatten, bend | shatter"; "Tapped | ring | thud"; "At room temperature | solid (not mercury) | solid, liquid or gas"; "Melting point | mostly high | mostly low".

**Body:**

Metals are <b>shiny</b>, conduct electricity and heat, and can be hammered flat or pulled into wire. Silver can be beaten into varak so thin you can eat it on a sweet. A steel tiffin box or a temple bell rings when you tap it.

Non-metals are mostly <b>dull</b>, do not conduct, and shatter if they are solid. Many are gases, like oxygen and nitrogen.

**Callout (warn):** Not every metal is a hard solid. Mercury is a liquid at room temperature, and sodium is soft enough to cut with a knife. Decide using several properties together, never on one alone.

**Changes:** `− circuit tester` · `+ table of properties`

**Metrics:** mat = ? · conducts = ? · kind = ? · outer = ?

### Step 5 · On the table · explore

**Title:** Where the metals are

**Scene:** The table of properties goes. The full `periodicTable` (x 58, y 40, cell 38, cellH 36, f-block rows) coloured by kind: metals (tone `blue`), metalloids (`teal`), non-metals (`given`), noble gases (`unknown`). Legend under it (y 410), four items: "metals 94", "metalloids 6", "non-metals 11", "noble gases 7".

**Body:**

Colour the periodic table by kind and a clear pattern appears. <b>Metals fill the left and the middle</b>: 94 of the 118 elements, about 4 in every 5. The non-metals sit in the top right corner, with the noble gases in the last column.

Between them runs a staircase of <b>metalloids</b>, like silicon, with some properties of each. Silicon is a poor conductor that can be made to conduct, which is why computer chips are made of it.

**Callout (concept):** Hydrogen sits at the top left, but it is a non-metal gas.

**Changes:** `− property table` · `+ periodic table coloured by kind` · `+ legend with counts`

**Metrics:** mat = all elements · conducts = ? · kind = 94 metals · outer = ?

### Step 6 · Outer electrons · derive

**Title:** Why metals are on the left

**Scene:** The table goes. Left: magnesium atom, 2, 8, 2 (centre (200, 190), r0 30, gap 22, outer shell outlined, tone `blue`), labelled "magnesium: 2, 8, 2". Right: sulfur atom, 2, 8, 6 (centre (560, 190), same size, outlined tone `given`), labelled "sulfur: 2, 8, 6". Under them `text` "few outer electrons: loses them" (tone `blue`, x 200, y 340) and "nearly full: gains electrons" (tone `given`, x 560, y 340). Bottom: `text` "metal → positive ion · non-metal → negative ion" (y 395).

**Body:**

Atoms on the left of the table have <b>few outer electrons</b>, 1, 2 or 3. They lose them easily, becoming positive ions. That is what makes an element a metal. The loose electrons also carry electric current.

Atoms on the right have outer shells that are <b>nearly full</b>. They gain or share electrons instead of losing them. Magnesium, with 2 outer electrons, is a metal; sulfur, with 6, is a non-metal.

**Callout (concept):** An ion is an atom that has lost or gained electrons, so it has a charge. Magnesium forms $\ce{Mg^2+}$; sulfur forms $\ce{S^2-}$.

**Changes:** `− periodic table` · `+ magnesium and sulfur atoms` · `+ labels`

**Metrics:** mat = Mg and S · conducts = ? · kind = metal / non-metal · outer = 2 / 6

### Step 7 · The oxide test · technique

**Title:** Burn it, dissolve it, test it

**Scene:** The atoms go. Two beakers (`glass` beaker, x 200 and 560, base y 330, fill 0.55): left liquid blue ("#3a63d8"), labelled "magnesium oxide + water"; right liquid red ("#e0402f"), labelled "sulfur dioxide + water". Above each, the equation (`text`, size 20, y 90): $\ce{2Mg + O2 -> 2MgO}$ and $\ce{S + O2 -> SO2}$. Under each label (y 400): "litmus turns blue: alkaline" (tone `blue`) and "litmus turns red: acidic" (tone `error`).

**Body:**

A chemical test is the surest. Burn the element in oxygen to make its <b>oxide</b>, add water and dip in litmus, a dye that turns red in acids and blue in alkalis.

Metal oxides are <b>alkaline</b> (basic): magnesium oxide turns litmus blue. Non-metal oxides are <b>acidic</b>: sulfur dioxide turns it red. A teacher does this: burning magnesium is too bright to stare at, and sulfur dioxide is poisonous, so it is made in a fume cupboard.

**Callout (insight):** Chuna, the lime used with paan, is made from calcium oxide, a metal oxide. That is why it turns yellow haldi red: haldi changes colour in an alkali.

**Changes:** `− the atoms` · `+ two beakers with litmus` · `+ the two burning equations`

**Metrics:** mat = Mg and S · conducts = ? · kind = metal / non-metal · outer = 2 / 6

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The beakers go. Left: a small `periodicTable` (x 30, y 90, cell 20, no f-block, blank cells) coloured by kind; under it `text` "metals left, non-metals right" (y 270). Right: `panel` "Rules" (x 410, y 70, w 365): "Metals: shiny, conduct, bend", "Non-metals: dull, insulate, brittle", "Use several properties, not one", "Metals: 1–3 outer electrons, lose them", "Metal oxides alkaline, non-metal acidic".

**Body:**

<ul class="takeaways"><li><b>Metals</b> are shiny, conduct electricity and heat, can be hammered and drawn into wire, and ring when struck.</li><li><b>Non-metals</b> are mostly dull, do not conduct, and are brittle if solid; many are gases.</li><li>One property is not enough: graphite conducts but carbon is a non-metal; mercury is a liquid metal.</li><li>About 4 in 5 elements are metals, on the left and in the middle; non-metals are top right, with metalloids on the staircase between.</li><li>Metal atoms have few outer electrons and lose them; non-metal atoms gain or share electrons.</li><li>Metal oxides are alkaline; non-metal oxides are acidic.</li></ul>

**Callout (next):** Next: group 1, the metals so soft you can cut them and so reactive they are kept under oil.

**Changes:** `− beakers` · `+ small table by kind` · `+ recap card`

**Metrics:** mat = all elements · conducts = ? · kind = 94 metals · outer = ?

## Recap

- Metals: shiny, conductors, malleable (hammer flat) and ductile (draw into wire), sonorous, mostly high melting points.
- Non-metals: dull, insulators (graphite is an exception), brittle, mostly low melting points; many are gases.
- Decide with several properties; one can mislead.
- 94 of 118 elements are metals: left and middle of the table; non-metals top right; metalloids between.
- Few outer electrons → loses them → metal. Nearly full shell → gains or shares → non-metal.
- Metal oxides are alkaline (basic); non-metal oxides are acidic.

## Practice

1. A shiny solid conducts electricity and can be hammered into a thin sheet. Metal or non-metal? — **Answer:** Metal — _Why:_ shiny, conducts and malleable are all metal properties.
2. Aluminium's electrons are 2, 8, 3. Is it a metal or a non-metal, and why? — **Answer:** Metal — _Why:_ it has only 3 outer electrons, which it loses to form a positive ion.
3. A yellow powder does not conduct and its oxide turns litmus red. Metal or non-metal? — **Answer:** Non-metal — _Why:_ insulating, and an acidic oxide is the mark of a non-metal (this is sulfur).
4. Why is "it conducts electricity" not enough to call something a metal? — **Answer:** Because graphite conducts but carbon is a non-metal — _Why:_ graphite is dull and brittle, and its oxide is acidic; check several properties.
5. Carbon burns to make carbon dioxide. Write the balanced equation and say whether the oxide will turn litmus red or blue. — **Answer:** $\ce{C + O2 -> CO2}$; red — _Why:_ 1 C and 2 O on each side; carbon is a non-metal, so its oxide is acidic (that is why fizzy drinks, which hold dissolved carbon dioxide, are slightly acidic).

## Visuals needed

- Objects (built from math-2d): copper wire `segment`, iron nail `polygon`, foil `rect`, sulfur lump `polygon`, pencil lead `rect`, diamond `polygon`.
- `circuitTester` (built from math-2d): battery plates and wires as `segment`s, bulb `counter` that turns yellow when lit, with short rays, clips as small `counter`s, a sample `rect` across the gap.
- `periodicTable`: `colorBy: 'kind'`, full with f-block; small blank version.
- `atom`: magnesium and sulfur with outlined outer shells.
- `glass`: two beakers with blue and red liquid for litmus.
- `table`: properties of metals and non-metals. `panel`: recap.

## Next up

`alkali-metals`: group 1 metals have only one outer electron each, which makes them the most metal-like metals of all: soft, light and violently reactive with water.
