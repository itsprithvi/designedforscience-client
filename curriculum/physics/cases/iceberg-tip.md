---
id: iceberg-tip
module: cases
category: nature
uses: [buoyancy, mass-volume-density]
title: How much of an iceberg is hidden?
summary: “Only the tip of the iceberg” is real physics. Use density and Archimedes’ principle to find exactly how much ice hides under the sea.
level: intermediate
minutes: 6
requires: []
---

# How much of an iceberg is hidden?

## Why this matters

The Titanic sank after hitting an iceberg, and “the tip of the iceberg” is a saying in many languages. Two course ideas give the exact number: density (mass ÷ volume) and Archimedes’ principle (a floating object pushes aside its own weight of water).

## Metrics (HUD)

| key   | label         | meaning                                        |
| ----- | ------------- | ---------------------------------------------- |
| rhoI  | Ice density   | density of the ice                             |
| rhoW  | Water density | density of the water it floats in              |
| under | Under water   | fraction of the ice's volume below the surface |
| above | Above water   | fraction above the surface                     |

## Storyboard

Values: ice 917 kg/m³; sea water 1030 kg/m³; fresh water 1000 kg/m³; Dead Sea about 1240 kg/m³ (a typical figure). Fraction under = 917 ÷ ρ water: sea 0.890 (89.0%), fresh 0.917 (91.7%), Dead Sea 0.740 (74.0%) (python3). Water is a `rect` (tone `blue`); icebergs are two `polygon`s, the tip above the waterline and the rest below, with areas in the real ratio (rounded berg 11.0% above, spire berg 11.2%, by the shoelace formula).

### Step 1 · The tip · problem

**Title:** How much of an iceberg is hidden?

**Scene:** The sea; a rounded iceberg whose tip is drawn solid, "what you see", and whose underwater part is a dashed outline, "hidden: ?" (tone `unknown`); "sea level".

**Body:**

An iceberg is a huge piece of frozen fresh water that has broken off a glacier and floats in the sea. From a ship you see a white hill of ice above the waves.

People say “that’s only the tip of the iceberg”. <b>How much of the ice is really under the water?</b>

**Changes:** `+ an iceberg at sea` · `+ ? the hidden part`

**Metrics:** rhoI = 917 kg/m³ · rhoW = 1030 kg/m³ · under = ? · above = ?

### Step 2 · Your guess · predict

**Title:** Ice floats, so how much sinks below?

**Scene:** As step 1. After the reveal: the underwater part fills in, "under water: 89.0%" (tone `result`), and the tip reads "above: 11.0%".

**Body:**

Ice is a little less dense than sea water: 917 kg/m³ against 1030 kg/m³. That is why it floats at all.

**Interaction:** `predict`

- Question: "What fraction of a floating iceberg is under the water?"
- "About half: floating things sit half in" — hint: "Only things half as dense as water float half in, like pine wood. Ice is much closer to the density of sea water."
- "About a third: most of it floats above" — hint: "Floating does not mean riding high. Something only slightly less dense than water floats almost completely under."
- "About nine tenths" ✓
- "All of it, just under the surface" — hint: "Then it would push aside more water than its own weight, and the extra upthrust would lift it until some of it pokes out."

**After the reveal:** "<b>About 9/10</b> of it: 89.0% under the sea, only 11.0% above. Ice is only slightly less dense than sea water, so it floats very low. The next step shows why."

**Changes:** `~ (after you answer) the hidden part`

**Metrics:** rhoI = 917 kg/m³ · rhoW = 1030 kg/m³ · under = ? · above = ? (after the reveal: under = 89.0% · above = 11.0%)

### Step 3 · A cube of ice · derive

**Title:** It sinks until it pushes aside its own weight of water

**Scene:** − iceberg. Left: sea water ("sea water: 1030 kg/m³") with a 1 m³ cube "1 m³ of ice: 917 kg" floating in it; two-headed `segment`s "0.110 m³" (above, tone `given`) and "0.890 m³" (under, tone `result`). Right: `panel` (title "Fraction under water"): "$917 \div 1030 = 0.890$", "under: 89.0%", "above: 11.0%".

**Body:**

Take 1 m³ of ice. Its mass is <b>917 kg</b>, because density = mass ÷ volume. By Archimedes’ principle it floats when the water it pushes aside weighs as much as the ice.

So it must push aside 917 kg of sea water. Sea water has 1030 kg in each m³, so that is $917 \div 1030 = 0.890$ m³. The cube sinks until <b>0.890 m³ is under</b> and 0.110 m³ is above.

**Callout (concept):** Fraction under water = density of the ice ÷ density of the water. Size and shape do not matter.

**Changes:** `− iceberg` · `+ 1 m³ of ice floating in sea water` · `+ the sum`

**Metrics:** rhoI = 917 kg/m³ · rhoW = 1030 kg/m³ · under = 89.0% · above = 11.0%

### Step 4 · Change the water · explore

**Title:** Fresh water, sea water, the Dead Sea

**Scene:** As step 3, for the chosen water: the cube rises or sinks (same ids), its labels and the panel update.

**Body:**

Switch the water. The ice stays the same, 917 kg/m³, but denser water needs less volume pushed aside to hold up the same 917 kg.

In fresh water 91.7% of the ice is under. In the very salty Dead Sea, about 1240 kg/m³, only 74.0% is.

**Interaction:** `toggle` Water: Fresh water (1000 kg/m³), Sea water (1030 kg/m³), Dead Sea (1240 kg/m³); start Sea water. Fraction under $= 917 \div \rho$.

**Changes:** `~ the water` · `~ how deep the cube floats`

**Metrics:** rhoI = 917 kg/m³ · rhoW = live · under = live · above = live

### Step 5 · How big is it? · derive

**Title:** From the tip to the whole iceberg

**Scene:** − cube. The iceberg of step 2 again, with a `panel` on the right: "seen: 1000 m³", "whole: 9100 m³", "hidden: 8100 m³".

**Body:**

A ship’s crew measures the ice above the sea: about <b>1000 m³</b>. That is 11.0% of the whole iceberg, or 0.110 as a decimal.

Whole iceberg: $1000 \div 0.110 \approx 9100$ m³, so about 8100 m³ is hidden. Its mass is about $9100 \times 917$ kg, roughly <b>8400 tonnes</b>.

**Callout (tip):** Quick estimate: multiply what you see by 9 to get the whole iceberg, and by 8 to get the hidden part.

**Changes:** `− cube` · `+ the iceberg again, worked out from its tip`

**Metrics:** rhoI = 917 kg/m³ · rhoW = 1030 kg/m³ · under = 89.0% · above = 11.0%

Check (python3): 1000 ÷ 0.1097 = 9115 m³ unrounded; 9115 × 917 = 8.36 million kg.

### Step 6 · Volume, not height · insight

**Title:** Nine tenths of the ice, not nine tenths of the height

**Scene:** − panel. An iceberg with a tall thin spire above the water and a wide flat body below; a two-headed `segment` beside the spire, "over half the height, / but only 11% of the ice" (tone `given`); one beside the body; "89% of the ice, spread out sideways" (tone `result`); "ships keep well clear" (tone `error`).

**Body:**

This iceberg has a tall thin spire. Above the water is <b>over half its height</b>, yet still only 11% of its ice. The rest spreads out wide under the surface.

Ships keep well away from icebergs, because the hidden part can reach far out to the side.

**Callout (warn):** The 89% is of the volume, not the height. You cannot tell how deep an iceberg goes from how tall it looks.

**Changes:** `− panel` · `+ an iceberg with a tall thin spire`

**Metrics:** rhoI = 917 kg/m³ · rhoW = 1030 kg/m³ · under = 89.0% · above = 11.0%

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The rounded iceberg of step 2, 89.0% under.

**Body:**

- A floating object pushes aside its own weight of water (Archimedes’ principle).
- Fraction under water = density of the object ÷ density of the water.
- Ice in sea water: $917 \div 1030 = 0.890$, so 89.0% is hidden; in fresh water 91.7%.
- It is a fraction of the volume, not the height.
- Physics used: Archimedes’ principle; mass, volume and density.

**Callout (insight):** When floating sea ice melts, the sea level hardly changes: the melted water fills almost exactly the space the ice was pushing aside.

**Changes:** `− spire` · `+ the iceberg, 89% hidden`

**Metrics:** rhoI = 917 kg/m³ · rhoW = 1030 kg/m³ · under = 89.0% · above = 11.0%

## Visuals needed

- Icebergs: pairs of `polygon`s with areas in the real ratio; cube: `rect`; water: `rect`; heights: two-headed `segment`s.
