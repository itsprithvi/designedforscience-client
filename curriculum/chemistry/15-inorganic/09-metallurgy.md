---
id: metallurgy
module: 15-inorganic
title: 'Metallurgy: ores, Ellingham and refining'
summary: Carbon pulls iron out of its ore, but not aluminium. One graph of Gibbs energy against temperature predicts which reducing agent works, and above what temperature.
level: advanced
minutes: 10
requires: [extracting-metals, gibbs-free-energy]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Metallurgy: ores, Ellingham and refining

## Why this matters

A blast furnace makes iron with coke, but aluminium needs a river of electricity. Is that because furnaces aren't hot enough, or because carbon can never do it? An Ellingham diagram, a graph of Gibbs energy against temperature, answers that for every metal at once. This lesson follows a metal from ore to wire: concentrating, roasting, reducing with the help of the diagram, and refining copper pure enough for electric cables.

## Goals

1. Describe the four stages: concentrate, roast or calcine, reduce, refine (ticks at step 2)
2. Read an Ellingham diagram: a lower line holds its oxygen more firmly (ticks at step 3)
3. Explain the slopes from $\Delta G = \Delta H - T\Delta S$ and the gas count (ticks at step 4)
4. Use the diagram to decide whether carbon can reduce an oxide at a given temperature (ticks at step 5)
5. Calculate the temperature above which a reduction becomes feasible (ticks at step 6)
6. Describe electrolytic refining of copper and name other refining methods (ticks at step 7)

## Misconceptions this lesson fixes

- **Heating makes every oxide easier to break down by the same amount** → carbon's line falls while the metal oxide lines rise, so carbon gets better as it gets hotter (step 3).
- **A negative ΔG means the reaction is fast** → the diagram shows what is possible, not how fast it goes (step 4).
- **Carbon can never reduce aluminium oxide** → it can above about 2300 K, which is far too hot to be practical; electrolysis is used instead (step 5).
- **ΔH and ΔS can be divided straight away** → ΔH is in kJ and ΔS in J/K: 323 kJ ÷ 317 J/K is 1019 K, not 1.02 K (step 6).

## Metrics (HUD)

| key | label         | meaning                                   |
| --- | ------------- | ----------------------------------------- |
| T   | Temperature   | temperature of the furnace                |
| dg  | ΔG (C + FeO)  | ΔG° for $\ce{2FeO + 2C -> 2Fe + 2CO}$, kJ |
| ok  | Carbon works? | whether carbon can reduce iron(II) oxide  |
| met | Metal         | the metal being extracted                 |

Checks (python3; standard data, ΔH in kJ, S in J/(mol K)). Per mole of $\ce{O2}$, $\Delta G^\circ \approx \Delta H - T\Delta S$: $\ce{2C + O2 -> 2CO}$: ΔH = 2(−110.5) = −221, ΔS = 2(197.7) − 2(5.7) − 205.2 = +178.8 ≈ +179 J/K → $-221 - 0.179T$. $\ce{2Fe + O2 -> 2FeO}$: ΔH = 2(−272) = −544, ΔS = 2(60.75) − 2(27.3) − 205.2 = −138.3 J/K → $-544 + 0.138T$. $\ce{4/3Al + O2 -> 2/3Al2O3}$: ΔH = (2/3)(−1675.7) = −1117, ΔS = (2/3)(50.9) − (4/3)(28.3) − 205.2 = −209 → $-1117 + 0.209T$. $\ce{4Cu + O2 -> 2Cu2O}$: ΔH = 2(−168.6) = −337, ΔS = 2(93.1) − 4(33.2) − 205.2 = −151.8 → $-337 + 0.152T$. $\ce{2Zn + O2 -> 2ZnO}$: −701, −201 J/K. Couples (carbon line − metal line): FeO: ΔH = +323, ΔS = +317 J/K, ΔG = 323 − 0.317T, zero at 323 000 ÷ 317 = 1018.9 ≈ 1019 K (746 °C); at 900 K +37.7, 1000 K +6, 1200 K −57.4, 1500 K −152.5 (−153). Al₂O₃: 896 − 0.388T, zero at 2309 K (≈ 2300 K); at 1500 K +314, 2300 K +3.6, 2400 K −35. Cu₂O: zero at 350 K. ZnO: 480 − 0.380T, zero at 1263 K. Thermite (Al reducing FeO): ΔG = −573 + 0.071T = −502 kJ at 1000 K. Equations: $\ce{2ZnS + 3O2 -> 2ZnO + 2SO2}$ (Zn 2, S 2, O 6); $\ce{ZnCO3 -> ZnO + CO2}$; $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$ (Fe 2, O 6, C 3); $\ce{2FeO + 2C -> 2Fe + 2CO}$; anode $\ce{Cu -> Cu^2+ + 2e-}$, cathode $\ce{Cu^2+ + 2e- -> Cu}$ (charge 0 = 0). These lines treat ΔH and ΔS as constant; real Ellingham lines bend where a substance melts or boils.

## Storyboard

### Step 1 · Coke or electricity? · problem

**Title:** Carbon for iron, but not for aluminium?

**Scene:** Left: a blast furnace (`polygon`, tone `given`, x 90–230, y 80–360) with "coke + ore" inside, labelled "blast furnace: iron" (160, 395). Middle: an electrolysis cell (`rect` x 300–480, y 230–360, tone `blue`) with two dark rods dipping in, labelled "electric cell: aluminium" (390, 395). Right: a big "?" (tone `unknown`, (650, 200)), "Could carbon win aluminium" (650, 290) / "if the furnace were hotter?" (650, 320).

**Body:**

In a blast furnace, coke (carbon) takes the oxygen out of iron ore at well over 1000 °C. For aluminium, carbon is useless at furnace temperatures: aluminium oxide is split with huge amounts of electricity instead.

Would carbon work for aluminium if the furnace were hotter still? <b>Can you predict which reducing agent works, and above what temperature?</b>

**Callout (concept):** <b>Metallurgy</b> is the science of getting metals out of ores and purifying them. Real furnaces and cells run only in industrial plants, with heavy safety equipment.

**Changes:** `+ blast furnace` · `+ aluminium cell`

**Metrics:** T = ? · dg = ? · ok = ? · met = iron and aluminium

### Step 2 · Ore to metal · technique

**Title:** Four stages from rock to metal

**Scene:** The furnace and cell go. Four boxes in a row (`rect`, w 170, h 80, y 110, at x 22, 217, 412, 607) with arrows between them: "1 concentrate", "2 roast or calcine", "3 reduce", "4 refine". Under each, two lines (y 240 and 270, muted): "froth flotation" / "magnetic separation"; "sulfide → oxide" / "carbonate → oxide"; "carbon, CO or a metal" / "or electrolysis"; "electrolysis" / "zone refining". Bottom: "$\ce{2ZnS + 3O2 -> 2ZnO + 2SO2}$ (roasting)" (400, 345) and "$\ce{ZnCO3 -> ZnO + CO2}$ (calcining)" (400, 390).

**Body:**

An <b>ore</b> is rock with enough metal to be worth mining. First it is <b>concentrated</b>: in froth flotation, powdered sulfide ore is stirred with water, pine oil and air; the ore sticks to the froth and the sand sinks.

Sulfide ores are <b>roasted</b> in air and carbonates are <b>calcined</b> (heated), both giving an oxide. The oxide is then <b>reduced</b> to the metal, and finally the metal is <b>refined</b>.

**Callout (tip):** Roasting releases sulfur dioxide. Modern smelters capture it and turn it into sulfuric acid instead of letting it escape.

**Changes:** `− furnace and cell` · `+ four stages` · `+ roasting and calcining equations`

**Metrics:** T = ? · dg = ? · ok = ? · met = zinc

### Step 3 · Hotter carbon? · predict

**Title:** Which way does carbon's line go?

**Scene:** The stages go. Left: `axes` (x 80–500, y 50–380; temperature 400 to 2400 K, step 400; ΔG° −1200 to 0 kJ per mol O₂, step 200; "ΔG° (kJ/mol O₂)" on the y axis and "temperature (K) →" above the top edge, where ΔG° = 0) with the iron oxide line ($-544 + 0.138T$, tone `blue`) labelled "$\ce{FeO}$", and a "?" (tone `unknown`) at the start of the carbon line (400 K, −293 kJ). Right: `panel` (x 530, y 60, w 250): "$\ce{FeO}$ line: rises", "C → CO line: ?". After the reveal: the carbon line ($-221 - 0.179T$, tone `result`) labelled "C → CO", crossing iron's near 1000 K; the panel reads "$\ce{FeO}$ line: rises", "C → CO line: falls", "cross near 1000 K".

**Body:**

This graph shows ΔG°, the Gibbs energy change, for making an oxide from one mole of oxygen. The more negative ΔG°, the more firmly the element holds its oxygen. Iron's line <b>rises</b> as it gets hotter.

Now the line for carbon burning to carbon monoxide. As the temperature rises, which way does it go?

After the reveal:

<b>Down.</b> Making carbon monoxide gets more favourable as it gets hotter. Above about 1000 K the carbon line drops below iron's: carbon now holds oxygen more firmly than iron does, so it can pull oxygen out of iron oxide.

**Callout (insight):** A graph like this, with a line for each oxide, is an <b>Ellingham diagram</b>, after Harold Ellingham, who drew the first one in 1944. Lower on the diagram means a more stable oxide.

**Changes:** `− the stages` · `+ ΔG° axes with the iron oxide line` · `~ (after you answer) the carbon line`

**Metrics:** T = 400–2400 K · dg = ? · ok = ? · met = iron (after the answer: ok = above ~1000 K)

**Interaction:** `predict`: "As it gets hotter, the line for $\ce{2C + O2 -> 2CO}$…" Choices: (a) "goes up, like iron's: heat makes every oxide less stable" (b) "goes down" ✔ (c) "stays flat: ΔH hardly changes with temperature". Hint for (a): "Count the gas: $\ce{2C + O2 -> 2CO}$ turns one mole of gas into two. What does that do to the entropy?" Hint for (c): "ΔH barely changes, but $\Delta G = \Delta H - T\Delta S$ has a T in it, and here ΔS is large."

### Step 4 · Reading the slopes · derive

**Title:** The slope is set by the gas

**Scene:** The axes and both lines stay. The panel becomes (x 530, y 50, w 250): "$\Delta G = \Delta H - T\Delta S$", "slope $= -\Delta S$", "$\ce{2C + O2 -> 2CO}$", "gas 1 → 2: $\Delta S = +179$ J/K", "so the line falls", "$\ce{2Fe + O2 -> 2FeO}$", "gas 1 → 0: $\Delta S = -138$ J/K", "so the line rises".

**Body:**

Gibbs energy is $\Delta G = \Delta H - T\Delta S$. Plotted against temperature T, that is a straight line with slope $-\Delta S$. So the slope shows the entropy change, which is mostly about the gas.

Making a metal oxide uses up oxygen gas, so ΔS is negative and the line rises. Burning carbon to CO turns one mole of gas into two: ΔS is positive, so the line falls.

**Callout (warn):** An Ellingham diagram tells you whether a reduction is <b>possible</b>, not how fast it goes. A reaction with a negative ΔG can still be too slow without heat.

**Changes:** `~ the panel explains the slopes`

**Metrics:** T = 400–2400 K · dg = ? · ok = above ~1000 K · met = iron

### Step 5 · Turn up the heat · explore

**Title:** Slide the furnace temperature

**Scene:** The axes now hold four lines: $\ce{Cu2O}$ ($-337 + 0.152T$, muted), $\ce{FeO}$ (blue), $\ce{Al2O3}$ ($-1117 + 0.209T$, accent) and C → CO (result), each labelled. A dashed vertical line marks the chosen temperature. The panel (x 530, y 60, w 250): "at 1500 K:", "C + FeO: ΔG = −153 kJ", "carbon works", "C + Al₂O₃: ΔG = +314 kJ", "carbon fails".

**Body:**

Drag the temperature. Where the carbon line lies <b>below</b> a metal's line, carbon holds oxygen more tightly, so it can reduce that metal's oxide. The ΔG of the reduction is the gap between the two lines.

Copper oxide gives way at any furnace temperature, and iron oxide above about 1000 K. Aluminium oxide holds out until about 2300 K: far too hot to be practical.

**Callout (insight):** In a real blast furnace much of the reducing is done by carbon monoxide: $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$. Aluminium is made by electrolysis of alumina dissolved in molten cryolite, below 1000 °C.

**Changes:** `− the slope panel` · `+ copper and aluminium oxide lines` · `+ temperature line and readout` · `+ temperature slider`

**Metrics:** T = 1500 K · dg = −153 kJ · ok = yes · met = iron (live: from 500 K, +165 kJ, no, to 2400 K, −438 kJ, yes; aluminium's ΔG turns negative only at 2400 K)

**Interaction:** `slider` "Temperature (K)", 500 to 2400 in steps of 100 (start 1500). The dashed line moves; the panel and metrics update with ΔG = 323 − 0.317T for FeO and 896 − 0.388T for Al₂O₃ (kJ, rounded).

### Step 6 · Find the crossover · technique

**Title:** Exactly where the lines cross

**Scene:** The copper and aluminium lines and the temperature line go. The axes keep the FeO and carbon lines, with a "?" (tone `unknown`) at their crossing. The panel (x 530, y 60, w 250): "$\ce{2FeO + 2C -> 2Fe + 2CO}$", "$\Delta H = +323$ kJ", "$\Delta S = +317$ J/K", "$\Delta G = 0$ at $T = \tfrac{\Delta H}{\Delta S}$", "$T = \ ?$ K". After the answer: a dot at the crossing labelled "1019 K", and the last line "$T = \tfrac{323\,000}{317} = 1019$ K" (highlighted).

**Body:**

Subtract iron's line from carbon's and you get the reduction itself: $\ce{2FeO + 2C -> 2Fe + 2CO}$, with $\Delta H = +323$ kJ and $\Delta S = +317$ J/K, per mole of oxygen moved.

It becomes possible when ΔG reaches zero: $0 = \Delta H - T\Delta S$, so $T = \Delta H / \Delta S$. Turn kJ into J first. Above what temperature, in K, can carbon reduce iron(II) oxide?

After the reveal:

$T = 323\,000 \div 317 =$ <b>1019 K</b>, about 746 °C. Real furnaces run far hotter, so the reaction is fast as well as possible.

**Callout (tip):** Where two lines cross, ΔG for the reduction is zero. Reading the crossing off the graph gives the same temperature without the sum.

**Changes:** `− copper and aluminium lines` · `+ reduction data` · `~ (after you answer) the crossing at 1019 K`

**Metrics:** T = ? · dg = 0 at the crossing · ok = ? · met = iron (after the answer: T = 1019 K, ok = above 1019 K)

**Interaction:** `input`: "Carbon reduces FeO above … K". Answer 1019, tolerance 10. Hint for 1.02 (or 1.019, 1): "That divides kJ by J/K. Turn 323 kJ into 323 000 J first." Hint for 746: "That is in °C. The formula gives kelvin directly: keep 1019." Other: "Use $T = \Delta H \div \Delta S = 323\,000 \div 317$."

### Step 7 · Refining copper · insight

**Title:** Copper pure enough for wires

**Scene:** The graph and panel go. Left: an electrolysis cell: a wide `glass` beaker (base (220, 400), w 300, h 240) of pale blue copper sulfate; a thick impure anode slab (`rect` x 110–144, y 140–380, tone `given`) and a thin pure cathode sheet (`rect` x 300–312, tone `accent`); wires (open `polygon`s) up to a "DC supply" box (195–245, y 98–122) with "+" and "−"; a "$\ce{Cu^2+}$" arrow from anode to cathode (y 270); grey anode mud under the anode; labels "anode: impure Cu" (130, 425) and "cathode: pure Cu" (320, 425). Right: `panel` (x 420, y 60, w 355): "anode: $\ce{Cu -> Cu^2+ + 2e-}$", "cathode: $\ce{Cu^2+ + 2e- -> Cu}$", "anode mud: Ag, Au (valuable)", "zone refining: Si, Ge for chips", "van Arkel: Zr, Ti via iodides", "Mond: Ni via $\ce{Ni(CO)4}$".

**Body:**

Copper for electric wires must be 99.99 % pure. In <b>electrolytic refining</b>, a slab of impure copper is the anode and a thin sheet of pure copper the cathode, in copper sulfate solution. Copper dissolves from the anode and plates onto the cathode.

Silver and gold in the slab don't dissolve; they fall as <b>anode mud</b>, which is worth recovering. Other metals need other tricks, listed on the card.

**Callout (concept):** In zone refining, a heater moves slowly along a rod of silicon. Impurities prefer to stay in the molten zone, so they are swept to one end, leaving silicon pure enough for computer chips.

**Changes:** `− the graph and panel` · `+ copper refining cell` · `+ refining methods`

**Metrics:** T = — · dg = — · ok = — · met = copper

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The cell goes. Left: a smaller Ellingham diagram (x 70–370, y 70–330) with the four lines. Right: `panel` "Rules" (x 420, y 60, w 355): "concentrate, roast, reduce, refine", "$\Delta G = \Delta H - T\Delta S$; slope $= -\Delta S$", "lower line holds oxygen more firmly", "C → CO falls: carbon improves when hot", "feasible above $T = \Delta H / \Delta S$", "refining: electrolysis, zone, Mond".

**Body:**

<ul class="takeaways"><li>From ore to metal: <b>concentrate</b> (froth flotation), <b>roast</b> or <b>calcine</b> to an oxide, <b>reduce</b>, <b>refine</b>.</li><li>An <b>Ellingham diagram</b> plots ΔG° for forming each oxide against T; a lower line holds oxygen more firmly.</li><li>Slope = −ΔS: oxide lines rise (gas used up); the C → CO line falls (gas made), so carbon improves as it gets hotter.</li><li>Carbon reduces FeO above $T = \Delta H/\Delta S = 1019$ K; $\ce{Al2O3}$ only above about 2300 K, so aluminium needs electrolysis.</li><li>Electrolytic refining moves copper from an impure anode to a pure cathode, leaving silver and gold in the anode mud.</li></ul>

**Callout (next):** Next: organic chemistry again, with the carbonyl group of aldehydes and ketones.

**Changes:** `− the cell` · `+ small Ellingham diagram` · `+ rules card`

**Metrics:** T = 1019 K · dg = 0 · ok = above 1019 K · met = iron

## Recap

- Stages: concentrate, roast/calcine, reduce, refine.
- Ellingham: ΔG° per mol $\ce{O2}$ against T; lower = more stable oxide.
- Slope = −ΔS; C → CO slopes down.
- Feasible above $T = \Delta H / \Delta S$ (kJ → J first).
- Refining: electrolytic (Cu), zone (Si), van Arkel (Zr, Ti), Mond (Ni).

## Practice

1. Why is froth flotation used for sulfide ores? — **Answer:** the sulfide particles stick to the oily froth while the sandy rock sinks — _Why:_ pine oil wets the ore but not the sand, so air bubbles carry the ore to the top.
2. Balance the roasting of zinc blende, ZnS, in air. — **Answer:** $\ce{2ZnS + 3O2 -> 2ZnO + 2SO2}$ — _Why:_ Zn 2, S 2, O 6 on each side.
3. Using ΔG = 323 − 0.317T kJ, can carbon reduce FeO at 900 K? At 1200 K? — **Answer:** no; yes — _Why:_ at 900 K, ΔG = 323 − 285 = +38 kJ; at 1200 K, 323 − 380 = −57 kJ.
4. The aluminium oxide line lies below the iron oxide line at every temperature. What does that tell you? — **Answer:** aluminium can reduce iron oxide — _Why:_ aluminium holds oxygen more firmly; per mole of $\ce{O2}$, ΔG = −573 + 0.071T, about −502 kJ at 1000 K. This is the thermite reaction used to weld railway tracks.
5. For $\ce{2ZnO + 2C -> 2Zn + 2CO}$, take ΔH = +480 kJ and ΔS = +380 J/K. Above what temperature is it feasible? — **Answer:** about 1263 K — _Why:_ $T = 480\,000 \div 380 = 1263$ K (these simple values ignore zinc boiling at 1180 K).

## Visuals needed

- Blast furnace and aluminium cell from `polygon` and `rect`.
- Flow of four stages: `rect` boxes, `text` and `segment` arrows.
- Ellingham diagram: `axes` + straight `plot` lines (FeO, C → CO, Cu₂O, Al₂O₃) with `text` labels, a dashed `segment` for the temperature, a dot at the crossing.
- Copper refining cell: `glass` beaker, `rect` plates, open-`polygon` wires, `segment` ion arrow.
- `panel`s for slopes, readouts, the crossover sum, refining methods and rules.

## Next up

`aldehydes-and-ketones`: the Advanced layer turns back to organic chemistry, starting with the carbonyl group.
