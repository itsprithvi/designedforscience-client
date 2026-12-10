---
id: mountain-air
module: cases
category: body
uses: [partial-pressures, ideal-gas-equation]
title: Why it is hard to breathe in Leh
summary: Fly from Mumbai to Leh and climbing a flight of stairs leaves you gasping. The air is still 21 % oxygen, but each breath holds about a third less of it.
level: intermediate
minutes: 6
requires: []
---

# Why it is hard to breathe in Leh

## Why this matters

Every visitor who flies into Leh is told to rest for a day or two. Two ideas from the course explain why: partial pressures (oxygen pushes 21 % of the total pressure, and the total is lower up high) and the ideal gas equation (that push sets how many moles fit in each breath). The partial-pressures lesson met Leh on its mountain; this case counts the oxygen in a breath and asks how fast you must breathe to make up for it.

## Metrics (HUD)

| key  | label             | meaning                                |
| ---- | ----------------- | -------------------------------------- |
| pO2  | Oxygen pressure   | oxygen's partial pressure              |
| n    | Oxygen per breath | moles of oxygen in one 0.5 dm³ breath  |
| less | Oxygen compared   | how the oxygen compares with sea level |

## Storyboard

Pictures: the mountain is a `polygon` with a snow cap, as in the partial-pressures lesson (here its top is 5000 m, so Leh, at 3500 m, is a `counter` 7/10 of the way up the right slope); Mumbai is a `counter` at its foot. A breath is a kit `particleBox`, a model: Mumbai 24 nitrogen (blue) + 6 oxygen (red), Leh 16 + 4 (66/101 of 30 particles is about 20). Breathing bars are `rect`s, 6 scene units per mmol. Values are typical, as in the partial-pressures lesson: 101 kPa at sea level, 66 kPa in Leh; a calm breath is about 0.5 dm³; we keep both at 20 °C (293 K) so that only the pressure changes.

### Step 1 · Landing in Leh · problem

**Title:** How much oxygen is in a breath in Leh?

**Scene:** Left: the mountain, "Leh, 3500 m: 66 kPa" (tone `accent`) on its slope and "Mumbai, sea level: 101 kPa" (tone `blue`) at its foot. Right: `panel` (title "A breath of air"): "one breath: 0.5 dm³", "air: 21 % oxygen", "oxygen per breath: ?" (highlighted).

**Body:**

Leh, in Ladakh, sits 3500 m above the sea. Visitors who fly in from Mumbai are told to rest for a day or two, and climbing one flight of stairs leaves them out of breath.

The air pressure in Leh is about 66 kPa, against 101 kPa at sea level (typical values). A calm breath is about 0.5 dm³. How much oxygen does each breath bring in, in Mumbai and in Leh?

**Changes:** `+ a mountain with Mumbai and Leh` · `+ the air pressure at each` · `+ the question`

**Metrics:** pO2 = ? · n = ? · less = ?

### Step 2 · Your guess · predict

**Title:** A breath in Leh against a breath in Mumbai

**Scene:** "one breath, 0.5 dm³ (a model)" above two boxes: Mumbai's full of particles, "Mumbai: 6 oxygen"; Leh's empty with a big "?" (tone `unknown`), "Leh: ?". Key: "blue: nitrogen · red: oxygen".

**Body:**

You breathe in the same 0.5 dm³ in both places. Make a guess before you work it out.

**Interaction:** `predict`

- Question: "Compared with a breath in Mumbai, each breath in Leh holds…"
- "The same oxygen: the air is still 21 % oxygen" — hint: "21 % of less air is less oxygen. The share stays the same, but the whole breath holds fewer molecules."
- "Less, because heavy oxygen sinks and high air is mostly nitrogen" — hint: "Winds keep the air well mixed. Up to far above Everest it is still 21 % oxygen."
- "About a third less oxygen" ✓
- "More, because cold mountain air is denser" — hint: "Cold does pack a gas a little tighter, but the pressure falls by a third, which matters much more. Step 6 checks it."

**After the reveal:** "<b>About a third less.</b> The air in Leh is still 21 % oxygen, but there is less air packed into every 0.5 dm³, so there is less oxygen too." The Leh box fills with 16 nitrogen and 4 oxygen; its label reads "Leh: 4 oxygen".

**Changes:** `− the mountain` · `+ a model breath from each place` · `~ (after you answer) the Leh breath fills in`

**Metrics:** pO2 = ? · n = ? · less = ?

### Step 3 · Oxygen’s push · derive

**Title:** Oxygen’s partial pressure falls with the air

**Scene:** Both model breaths (left). Right: `panel` (title "Oxygen’s push"): "$p(\ce{O2}) = 0.21 \times p_{total}$", "Mumbai: $0.21 \times 101 = 21.2$ kPa", "Leh: $0.21 \times 66 = 13.9$ kPa", "$66 \div 101 = 0.65$: 35 % less" (highlighted).

**Body:**

From the partial-pressures lesson: each gas pushes its <b>mole fraction × the total pressure</b>. Oxygen is 0.21 of the air, so in Mumbai it pushes $0.21 \times 101 = 21.2$ kPa.

In Leh it pushes $0.21 \times 66 = 13.9$ kPa. The 0.21 is the same in both places, so the push shrinks as the pressure does: $66 \div 101 = 0.65$ of the sea-level push, about <b>35 % less</b>.

**Callout (warn):** Mountain air is not “low in oxygen” as a share. It is still 21 % oxygen. What is lower is the pressure, so every breath holds less of everything.

**Changes:** `~ both breaths shown` · `+ the partial-pressure working`

**Metrics:** pO2 = 21.2 → 13.9 kPa · n = ? · less = about 35 % less

### Step 4 · Moles in a breath · derive

**Title:** Count the oxygen with pV = nRT

**Scene:** `panel` (title "Oxygen in one breath"): "$n = pV \div RT$, at 293 K, $V$ = 0.5 dm³", "Mumbai: $21.2 \times 0.5 \div (8.31 \times 293) = 0.00435$ mol", "Leh: $13.9 \times 0.5 \div (8.31 \times 293) = 0.00285$ mol" (highlighted), "molecules: $0.00435 \times 6.02 \times 10^{23} = 2.6 \times 10^{21}$", "Leh: $0.00285 \times 6.02 \times 10^{23} = 1.7 \times 10^{21}$". Below: "Mumbai: 4.35 mmol" (tone `blue`), "Leh: 2.85 mmol" (tone `accent`), "about 35 % less oxygen in every breath".

**Body:**

Use the ideal gas equation for the oxygen alone: $n = pV \div RT$, with its partial pressure. Keep both places at 20 °C (293 K), so only the pressure changes. In Mumbai: $21.2 \times 0.5 \div (8.31 \times 293) = 0.00435$ mol.

In Leh: $13.9 \times 0.5 \div (8.31 \times 293) = 0.00285$ mol. That is $2.6 \times 10^{21}$ oxygen molecules against $1.7 \times 10^{21}$: <b>about a third fewer</b> in every breath.

**Callout (concept):** With p in kPa and V in dm³, $n = pV \div RT$ gives moles directly, as in the ideal gas lesson.

**Changes:** `− the model breaths` · `+ the pV = nRT working`

**Metrics:** pO2 = 21.2 → 13.9 kPa · n = 4.35 → 2.85 mmol · less = about 35 % less

### Step 5 · Breathe faster · explore

**Title:** How fast must you breathe in Leh?

**Scene:** Top left: `panel` (title "Oxygen each minute"): "breaths a minute in Leh: …", "$\ce{O2}$: $… \times 2.85 = …$ mmol" (highlighted), "Mumbai, 15 breaths: $15 \times 4.35 = 65.3$ mmol". Top right: the state. Below: bar "Mumbai, 15 a minute: 65.3 mmol" (tone `blue`) and bar "Leh, … a minute: … mmol", with a dashed line at 65.3 mmol, "sea-level oxygen".

**Body:**

At rest you take about 15 breaths a minute (a typical value). In Mumbai that brings in $15 \times 4.35 = 65.3$ mmol of oxygen a minute.

Drag the slider to breathe faster in Leh. Each breath brings only 2.85 mmol, so you need <b>23 breaths a minute</b> to match. That is why you breathe faster even at rest, and pant on the stairs.

**Interaction:** `slider` breaths a minute in Leh, 10 to 30, step 1, start 15. The panel, the Leh bar, its label and the state update ("not enough" tone `error` until it reaches the dashed line, then "enough oxygen" tone `result`). Values: oxygen a minute = breaths × 2.85 mmol: 10 → 28.5, 15 → 42.8, 20 → 57.0, 22 → 62.7, 23 → 65.6 (first to reach 65.3), 30 → 85.5.

**Changes:** `− the working` · `+ slider: breaths a minute in Leh` · `+ oxygen bars`

**Metrics:** pO2 = 13.9 kPa · n = 2.85 mmol · less = 42.8 vs 65.3 mmol a minute

### Step 6 · Cold air · insight

**Title:** Does the cold air make up for it?

**Scene:** The mountain again. Right: `panel` (title "A cold breath"): "Leh in winter: −10 °C = 263 K", "$n = 13.9 \times 0.5 \div (8.31 \times 263)$", "$= 0.00318$ mol of $\ce{O2}$", "Mumbai: 0.00435 mol", "still 27 % less" (highlighted).

**Body:**

Leh is cold: about −10 °C on a winter morning, which is 263 K. Cold gas is packed a little tighter, so put 263 K into $n = pV \div RT$: $13.9 \times 0.5 \div (8.31 \times 263) = 0.00318$ mol.

That is more than 0.00285, but still <b>27 % less</b> than a breath in Mumbai. Your body adjusts over days: you breathe deeper and make more red blood cells to carry oxygen.

**Callout (warn):** Crisp, cold mountain air feels fresh and full, but it brings in less oxygen. Rest when you arrive, go up slowly, and see a doctor about headaches or breathlessness that won’t go away.

**Changes:** `− the slider and bars` · `+ the working at 263 K`

**Metrics:** pO2 = 13.9 kPa · n = 3.18 mmol at 263 K · less = about 27 % less

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The mountain; `panel` (title "Rules"): "oxygen: 21 % everywhere", "$p(\ce{O2}) = 0.21 \times p_{total}$", "$n = pV \div RT$", "Leh: about 35 % less $\ce{O2}$".

**Body:**

- High up, the air is still <b>21 % oxygen</b>, but the total pressure is lower.
- Oxygen’s partial pressure is $0.21 \times p_{total}$: 21.2 kPa in Mumbai, 13.9 kPa in Leh.
- $n = pV \div RT$: a 0.5 dm³ breath holds 0.00435 mol of oxygen in Mumbai but 0.00285 mol in Leh, about 35 % less.
- To make up for it you breathe faster, about 23 breaths a minute instead of 15.
- Chemistry used: partial pressures; the ideal gas equation.

**Callout (insight):** On the summit of Everest the pressure is about 34 kPa, so a breath holds only about a third of the oxygen it would at sea level.

**Changes:** `− the cold-air working` · `+ the rules`

**Metrics:** pO2 = 21.2 → 13.9 kPa · n = 4.35 → 2.85 mmol · less = about 35 % less

## Visuals needed

- Mountain: two `polygon`s, `counter` places, `text` labels.
- Kit: `particleBox` with two kinds (`n`, `n2`, `diffuse: 1`, `heat: 2`) as a model breath.
- Breathing bars: `rect`s, a dashed `segment` target line.
