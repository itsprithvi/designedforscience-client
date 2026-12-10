---
id: thermal-expansion
module: 04-heat-and-matter
title: 'Thermal expansion: why bridges have gaps'
summary: Steel rails grow on a hot afternoon, and a track with no gaps can bend. Work out by how much, with one short rule.
level: beginner
minutes: 10
requires: [temperature]
curricula: [CBSE 7, ICSE 8, TN 8, CBSE 11, IGCSE]
---

# Thermal expansion: why bridges have gaps

## Why this matters

Look closely at an older railway line and you will see small gaps between the steel rails. Builders leave them on purpose. On a sunny afternoon each rail grows by several millimetres, and with nowhere to go it would push the track out of shape. The same idea explains bridge joints, stuck jar lids and the switch in an electric iron.

## Goals

1. Explain with particles why things expand when they warm up (ticks at step 2)
2. Use $\Delta L = \alpha L \Delta T$ to work out how much a steel rail grows (ticks at step 4)
3. Explain why railway tracks and bridges need gaps (ticks at step 6)
4. Use different expansions to explain a loosening jar lid and a bending bimetallic strip (ticks at step 8)
5. Describe how water behaves oddly below 4 °C (ticks at step 9)

## Misconceptions this lesson fixes

- **Particles get bigger when a solid is heated** → the same particles jiggle harder and push farther apart (step 2).
- **Steel is too strong to expand** or **every steel bar grows by the same amount** → the growth adds up metre by metre: a 13 m rail grows 13 times as much as a 1 m rod (step 3).
- **Hot water loosens a jar lid by making it slippery** → the metal lid grows more than the glass neck (step 7).
- **Everything shrinks as it cools** → water below 4 °C expands as it cools, so ice floats (step 9).

## Metrics (HUD)

| key | label            | meaning                                  |
| --- | ---------------- | ---------------------------------------- |
| dT  | Temperature rise | how much warmer the object gets, in °C   |
| dL  | Extra length     | how much longer it becomes               |
| gap | Gap at the joint | the space left between rails or sections |

Checked values (python3), steel $\alpha = 1.2 \times 10^{-5}$ per °C: 1 m warmed 1 °C → 0.012 mm; 1 m warmed 50 °C → 0.6 mm; 1 m warmed 100 °C → 1.2 mm. 13 m rail: 0.156 mm per °C; warmed 50 °C (10 → 60 °C) → 7.8 mm ($13 \times 0.6 = 7.8$). Each joint closes by one rail's growth (half from each neighbour): gap 10 mm at 10 °C → 8.44, 6.88, 5.32, 3.76, 2.2, 0.64 mm at 20 … 70 °C. Blocked rail: stress $E\alpha\Delta T$ = 200 GPa × 1.2 × 10⁻⁵ × 50 = 120 MPa; a 60 kg/m rail has area 60 ÷ 7850 = 0.00764 m², so force ≈ 917 000 N, the weight of about 94 tonnes. Bridge: $1.2 \times 10^{-5} \times 100 \times 40 = 0.048$ m = 48 mm; joint 60 mm in winter → 12 mm in summer. Jar lid 70 mm across, warmed 50 °C: $1.2 \times 10^{-5} \times 70 \times 50 = 0.042$ mm. Bimetallic strip 10 cm (100 mm): brass ($1.9 \times 10^{-5}$) warmed 100 °C → 0.19 mm, steel → 0.12 mm; cooled 40 °C → −0.076 mm and −0.048 mm. Water: volume of 1 kg from densities 0.999840 (0 °C), 0.999972 (4 °C), 0.999700 g/cm³ (10 °C) → 1000.160, 1000.028, 1000.300 mL; 0 → 4 °C difference 0.13 mL. Ice 0.917 g/cm³ → 1 ÷ 0.917 = 1.09, about 9% more volume. Practice: $1.2 \times 10^{-5} \times 2 \times 10$ = 0.00024 m = 0.24 mm; $2.3 \times 10^{-5} \times 1 \times 100$ = 0.0023 m = 2.3 mm; $1.2 \times 10^{-5} \times 1000 \times 50$ = 0.6 m.

## Storyboard

### Step 1 · Gaps in the track · problem

**Title:** Why do railway tracks have gaps?

**Scene:** Side view of a track: grey ballast (`polygon`, y 300–350), sleepers (`rect`, every 70 units), two steel rails (`rect`, y 250–284), the left one x 30–393 and the right one x 407–770, with a small gap between them (drawn wider than real). Double-headed arrows (`segment`) above each rail labelled "13 m". `text` "gap: 10 mm at 10 °C" at (400, 150) with an arrow down to the gap. Top: "Morning: 10 °C → afternoon in the sun: 60 °C". Muted "not to scale" bottom right. Bottom: "How much longer does each rail get?" (tone `unknown`).

**Body:**

Look closely at an older railway line and you will see small gaps between the steel rails. The builders left them on purpose: here about 10 mm, on a cool 10 °C morning.

By a sunny afternoon the rails can reach 60 °C. Each rail is 13 m long. How much longer does it get, and what would happen with no gap?

**Callout (concept):** Thermal expansion means things getting bigger when they warm up. They shrink again, or contract, when they cool.

**Changes:** `+ two rails with a gap` · `+ morning and afternoon temperatures` · `+ the question`

**Metrics:** dT = ? · dL = ? · gap = 10 mm

### Step 2 · Warm particles · explore

**Title:** Warmer particles need more room

**Scene:** The track goes. Left: a steel rod drawn as 2 rows of 10 grey particles (`counter`, r 12) inside an outline (`rect`), left end fixed at x 52. A dashed `segment` marks where the right end started ("start"). Flames (`polygon`, tone `error`) under the rod fade in as it warms. An arrow from the start line to the new end shows the growth. Muted `text` "Gaps hugely exaggerated". Right: a `panel` (x 480, w 290) "1 m steel rod": "Warmer by 0 °C", "Grows 0 mm", "0.012 mm for each °C". A slider sets the temperature rise.

**Body:**

Heat a steel rod and its particles jiggle harder. Each one shoves its neighbours a little farther away, so the whole rod gets <b>longer</b>. Drag the slider to heat it.

The particles don't grow; only the gaps between them do. The change is small: a 1 m steel rod grows 0.012 mm for each degree warmer, so 100 °C warmer makes it 1.2 mm longer.

**Callout (concept):** The gaps in this picture are stretched hugely so you can see them. Liquids and gases expand the same way, as you saw in a thermometer.

**Changes:** `− track` · `+ steel rod of particles` · `+ slider for the temperature rise`

**Metrics:** dT = 0 °C · dL = 0 mm · gap = ? (live: 10 °C → 0.12 mm; 50 °C → 0.6 mm; 100 °C → 1.2 mm)

**Interaction:** `slider`: temperature rise, 0–100 °C in steps of 10 (starts at 0). The particle spacing, the rod outline, the growth arrow, the flames, the panel and the metrics update live.

### Step 3 · A whole rail · predict

**Title:** How much does a 13 m rail grow?

**Scene:** The rod goes. Top: a 1 m bar (`rect`, 50 units long, at (75, 110)) with `text` "1 m, 50 °C warmer: grows 0.6 mm". Middle: a 13 m rail drawn as 13 one-metre bars side by side (x 75–725, y 220, alternating shades), with `text` above "13 m rail, 50 °C warmer: grows ? mm". Below: a big "?" (tone `unknown`). After the reveal: "+0.6" under each metre, the label says "grows 7.8 mm", and the "?" becomes "$13 \times 0.6$ mm $= 7.8$ mm" (tone `result`).

**Body:**

A 1 m steel rod grows 0.6 mm when it warms by 50 °C. The rail is 13 m of the same steel and warms by the same 50 °C. How much does it grow?

After the reveal:

Every metre of the rail grows 0.6 mm, and the rail has 13 of them: $13 \times 0.6 = 7.8$ mm.

A longer rail grows more because it has more particles in a row, each pushing its neighbour a little farther away.

**Changes:** `+ 1 m bar and a 13 m rail` · `~ (after you answer) each metre shows +0.6 mm` · `~ (after you answer) the total, 7.8 mm`

**Metrics:** dT = 50 °C · dL = ? · gap = ? (after the reveal: dL = 7.8 mm)

**Interaction:** `predict`: "How much longer does the 13 m rail get?" Choices: (a) "0.6 mm, the same as the 1 m rod: it's the same steel" (b) "7.8 mm" ✔ (c) "Nothing you could measure: steel is too strong to expand". Hint for (a): "Each metre of the rail grows 0.6 mm, and there are 13 metres in a row." Hint for (c): "Strength doesn't stop particles jiggling harder. Every metre of steel grows 0.6 mm when it warms by 50 °C."

### Step 4 · The rule · derive

**Title:** Extra length = α × length × temperature rise

**Scene:** The bars go. Left: a `panel` (x 60, w 440) "Extra length of steel, warmed": "1 m, 1 °C: 0.000012 m", "13 m, 1 °C: $13 \times 0.000012$ m", "13 m, 50 °C: $50 \times 13 \times 0.000012$ m", "$= 0.0078$ m $= 7.8$ mm", "$\Delta L = \alpha \times L \times \Delta T$" (highlighted). Right: a `panel` (x 530, w 240) "α (per °C)": "Steel: $1.2 \times 10^{-5}$", "Concrete: $1.2 \times 10^{-5}$", "Brass: $1.9 \times 10^{-5}$", "Aluminium: $2.3 \times 10^{-5}$", "Glass: $0.9 \times 10^{-5}$". Below: `text` "$\Delta L$: extra length · $L$: starting length · $\Delta T$: temperature rise".

**Body:**

The extra length grows with the <b>starting length</b> and with the <b>temperature rise</b>. Double either one and the rail grows twice as much.

Steel grows 0.000012 m for each metre and each degree. This number is steel's <b>linear expansivity</b> (also called the coefficient of linear expansion), written $\alpha$, the Greek letter alpha: $1.2 \times 10^{-5}$ per °C.

So the extra length is $\Delta L = \alpha L \Delta T$. ($\Delta$, delta, means "change in".) Units: per °C × m × °C leaves metres.

**Callout (insight):** Concrete and steel expand by almost the same amount. That is why steel rods can sit inside concrete in buildings and bridges without cracking it as the seasons change.

**Changes:** `− the bars` · `+ the working, step by step` · `+ α for five materials`

**Metrics:** dT = 50 °C · dL = 7.8 mm · gap = ?

### Step 5 · Closing the gap · explore

**Title:** As the rails warm, the gap closes

**Scene:** The panels go. A zoomed-in joint (1 mm = 14 units): the left rail (`rect`, y 200–244) ends at x 400 − 7 × gap and the right rail starts at x 400 + 7 × gap. Fixed sleepers (`rect`, y 248–262) and ballast (`polygon`) below. A double-headed `segment` across the gap (hidden when the gap is under 30 units), with `text` above it giving the gap in mm. Top: "Rail temperature: 10 °C" and muted "Joint between two rails, zoomed in". Bottom: "Each rail: 0 mm longer" and "Gap left: 10 mm". A slider sets the rail temperature.

**Body:**

Drag the slider to heat the rails. Each 13 m rail grows 0.156 mm for every degree. Half of that goes into the gap at each end, and its neighbour adds the other half, so each gap closes by one rail's growth.

At 60 °C the gap is down to 2.2 mm. With no gap at all, the rails would push on each other and the track would <b>buckle</b>: bend sideways out of line.

**Callout (warn):** The stretch is small, but the push is huge. A rail warmed by 50 °C with nowhere to go pushes with over 900 000 N, the weight of about 90 tonnes.

**Changes:** `− panels` · `+ zoomed-in rail joint` · `+ slider for the rail temperature`

**Metrics:** dT = 0 °C · dL = 0 mm · gap = 10 mm (live: 30 °C → 20 °C · 3.12 mm · 6.88 mm; 60 °C → 50 °C · 7.8 mm · 2.2 mm; 70 °C → 60 °C · 9.36 mm · 0.64 mm)

**Interaction:** `slider`: rail temperature, 10–70 °C in steps of 10 (starts at 10 °C). The rail ends, the gap label, the bottom lines and the metrics update live; at 70 °C the gap line turns red: "Gap left: 0.64 mm: nearly closed!".

### Step 6 · Bridges · insight

**Title:** Bridges grow too, so one end rolls

**Scene:** The joint goes. A bridge in side view: abutments (`polygon`) at both ends, a river (`polygon`, blue) below, a steel deck (`rect`, y 180–204) from x 70. The left end sits on a fixed pin (`polygon` triangle), labelled "fixed end"; the right end rests on two rollers (`counter`, r 7) on a ledge, labelled "rollers". A double-headed arrow above the deck labelled "100 m steel bridge". `text` above the joint "joint gap: 60 mm" with a pointer to it. Top: "Winter night: 5 °C". A `toggle` switches seasons; in summer the deck end slides 48 units right, the rollers move with it, and the joint narrows. Bottom `text` in summer: "$1.2 \times 10^{-5} \times 100 \times 40 = 0.048$ m = 48 mm longer".

**Body:**

A 100 m steel bridge warms from 5 °C on a winter night to 45 °C on a summer afternoon. Use the rule: $1.2 \times 10^{-5} \times 100 \times 40 = 0.048$ m, almost <b>5 cm</b>.

So engineers fix one end and rest the other on <b>rollers</b>. The gap at that end is an <b>expansion joint</b>, often covered by steel "fingers" that slide past each other, so cars and trains roll smoothly across.

**Callout (tip):** Next time you cross a flyover, feel for the bump as the wheels pass over a joint. That is the gap that lets the bridge grow.

**Changes:** `− rail joint` · `+ bridge with a fixed end and rollers` · `+ switch: winter, summer`

**Metrics:** dT = 0 °C · dL = 0 mm · gap = 60 mm (summer: 40 °C · 48 mm · 12 mm)

**Interaction:** `toggle`: "Winter, 5 °C", "Summer, 45 °C". The deck end, the rollers, the gap label, the bottom line and the metrics change.

### Step 7 · The stuck lid · predict

**Title:** Why does hot water loosen a jar lid?

**Scene:** The bridge goes. Left: a glass jar (`polygon`) of pickle (tint, tone `accent`) with a metal lid (`rect`, tone `muted`) and three hot-water lines (`segment`, tone `blue`) falling onto the lid, labelled "hot water". Right: "Seen from above": the glass neck (`circle`, r 80, tone `ink`) and the lid rim (`circle`, r 84, tone `muted`) at (580, 250), with `text` "tight fit" below. After the reveal: the lid rim grows to r 100 (dashed), `text` "lid grows more than the glass" and "gap exaggerated".

**Body:**

The metal lid of a pickle jar is stuck tight. Hold the lid under hot water for a minute and it often turns easily. Why?

After the reveal:

Metal expands more than glass for each degree, and the thin lid warms up long before the thick glass. So the lid grows a little <b>bigger than the neck</b> it grips.

A 7 cm steel lid warmed by 50 °C grows only about 0.04 mm across, but that is enough to loosen a tight fit.

**Callout (insight):** Blacksmiths use the same trick to fit an iron rim onto a wooden cart wheel: heat the rim, slip it on, and it grips tight as it cools and shrinks.

**Changes:** `+ jar with a stuck lid under hot water` · `+ view from above` · `~ (after you answer) the lid rim grows`

**Metrics:** dT = 50 °C · dL = ? · gap = ? (after the reveal: dL = 0.04 mm · gap = loose)

**Interaction:** `predict`: "Why does the lid loosen?" Choices: (a) "The hot water makes the lid slippery" (b) "The metal lid expands more than the glass" ✔ (c) "The glass jar shrinks when it is heated" (d) "The heat melts glue that holds the lid". Hint for (a): "Warm a dry lid with a hair dryer and it loosens too. It is the size that changes." Hint for (c): "Heating makes glass expand as well, just less than metal." Hint for (d): "Most jar lids have no glue. The lid loosens even when nothing melts."

### Step 8 · Bimetallic strip · explore

**Title:** Two metals, one strip: it bends

**Scene:** The jar goes. A clamp (`rect`, x 40–70) holds a 400-unit strip made of two layers (`polygon`s, 12 units thick each): brass on top (tone `accent`), steel below (tone `muted`), labelled "brass" and "steel" near the clamp. Right: a `panel` (x 520, w 250) with four lines about the case. Muted `text` "Bending exaggerated". A `toggle` picks:

- **Room, 20 °C:** straight. Panel "Room temperature, 20 °C": "Brass and steel strips", "fixed together", "Same length at 20 °C", "Strip stays straight".
- **Heated, 120 °C:** curls down (brass on the outside), flames (`polygon`) underneath. Panel "Heated to 120 °C": "10 cm strip, 100 °C warmer", "Brass grows 0.19 mm", "Steel grows 0.12 mm", "Brass side longer: bends".
- **Cooled, −20 °C:** curls up (brass on the inside), `text` "in the freezer". Panel "Cooled to −20 °C": "10 cm strip, 40 °C cooler", "Brass shrinks 0.076 mm", "Steel shrinks 0.048 mm", "Brass side shorter: bends".

**Body:**

Fix a strip of brass to a strip of steel along their whole length. This is a <b>bimetallic strip</b> ("bi" means two). Switch between room temperature, hot and cold.

Brass expands more than steel. When hot, the brass side becomes longer, so the strip <b>curls with the brass on the outside</b>. When cold, the brass shrinks more and the strip curls the other way.

An electric iron uses one as a switch: when the iron is hot enough, the strip bends away from a contact and cuts the current.

**Changes:** `− jar` · `+ bimetallic strip in a clamp` · `+ switch: room, heated, cooled`

**Metrics:** dT = 0 °C · dL = brass = steel · gap = — (heated: +100 °C · brass 0.19, steel 0.12 mm; cooled: −40 °C · brass −0.076, steel −0.048 mm)

**Interaction:** `toggle`: "Room, 20 °C", "Heated, 120 °C", "Cooled, −20 °C". The strip bends, the flames or freezer label appear, and the panel and metrics change as above.

### Step 9 · Odd water · insight

**Title:** Water breaks the rule below 4 °C

**Scene:** The strip goes. Left: `axes` (x 120–460, y 70–330), temperature 0–10 °C across, "Volume of 1 kg of water (mL)" from 1000.0 to 1000.35 up; a `plot` through the measured volumes, lowest at 4 °C, with a `point` there and `text` "smallest at 4 °C". Right: "A pond in winter": a pond (`polygon`) with an ice layer on top labelled "ice, 0 °C", a middle band labelled "1–3 °C" and a bottom band (deeper blue) labelled "4 °C: densest, sinks". Muted "air: −5 °C" above it.

**Body:**

Most things shrink as they cool. So does water, but only down to 4 °C. Cool it from 4 °C to 0 °C and it <b>expands</b> again. When it freezes, ice takes up about 9% more room than the water did, so ice floats.

In winter a pond cools from the top. Water at 4 °C is densest, so it sinks to the bottom. The pond freezes from the top down, and fish survive in the 4 °C water underneath.

**Callout (warn):** Don't assume everything shrinks as it cools. Water between 4 °C and 0 °C grows, and freezing makes it grow even more, which is why a full glass bottle of water can crack in the freezer.

**Changes:** `− bimetallic strip` · `+ graph of water's volume from 0 to 10 °C` · `+ a pond in winter`

**Metrics:** dT = 4 → 0 °C · dL = grows 0.13 mL per kg · gap = —

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The graph and pond go. Top: the rule "$\Delta L = \alpha \, L \, \Delta T$" in large `text`. Below: a `panel` (x 120, w 560) "Key numbers": "Steel: $\alpha = 1.2 \times 10^{-5}$ per °C", "13 m rail, 50 °C warmer: 7.8 mm", "100 m bridge, 40 °C warmer: 48 mm", "Brass grows more than steel: strips bend", "Water: smallest volume at 4 °C".

**Body:**

- Warming makes particles jiggle harder and push farther apart, so things <b>expand</b>. Cooling makes them contract.
- Extra length: $\Delta L = \alpha L \Delta T$. For steel, $\alpha = 1.2 \times 10^{-5}$ per °C.
- A 13 m rail warmed by 50 °C grows 7.8 mm, so tracks need gaps and bridges need rollers and expansion joints.
- Different materials expand by different amounts: that loosens jar lids and bends bimetallic strips.
- Water is odd: from 4 °C down to 0 °C it expands, so ice floats and ponds freeze from the top.

**Callout (next):** Next: what flows from a hot thing to a cold one? Heat is energy on the move.

**Changes:** `− graph and pond` · `+ the rule and key numbers`

**Metrics:** dT = 50 °C · dL = 7.8 mm · gap = 10 mm → 2.2 mm

## Recap

- Warming makes particles jiggle harder and push apart, so solids, liquids and gases expand; cooling makes them contract.
- Extra length $\Delta L = \alpha L \Delta T$; steel's linear expansivity is $1.2 \times 10^{-5}$ per °C.
- Long steel structures need room to grow: gaps in rails, rollers and expansion joints on bridges.
- Two materials with different $\alpha$ change size by different amounts: jar lids loosen, bimetallic strips bend.
- Water expands as it cools from 4 °C to 0 °C, and expands again when it freezes.

## Practice

1. Electricity wires are put up slightly slack on a hot day. Why? — **Answer:** so they don't snap in winter — _Why:_ they contract as they cool; a tight wire would be pulled harder and could break.
2. A 2 m steel rod warms by 10 °C. How much longer does it get? — **Answer:** 0.24 mm — _Why:_ $\Delta L = 1.2 \times 10^{-5} \times 2 \times 10 = 0.00024$ m = 0.24 mm.
3. An aluminium rod ($\alpha = 2.3 \times 10^{-5}$ per °C) 1 m long warms by 100 °C. How much does it grow, and how does that compare with steel? — **Answer:** 2.3 mm, nearly twice as much as steel's 1.2 mm — _Why:_ $2.3 \times 10^{-5} \times 1 \times 100 = 0.0023$ m.
4. A brass–steel bimetallic strip is heated. Which metal ends up on the outside of the curve? — **Answer:** brass — _Why:_ brass expands more, so its side becomes longer and bends around the steel.
5. A 1 km stretch of welded steel rail has no gaps. Between a 10 °C night and a 60 °C afternoon, how much would it grow if it were free to move? — **Answer:** 0.6 m — _Why:_ $1.2 \times 10^{-5} \times 1000 \times 50 = 0.6$ m. That is why long welded rails are clamped down very firmly to strong sleepers instead of being left free.

## Visuals needed

- `rail` / `track` (new, for kit `physics-2d`): side view of rails on sleepers and ballast, with a joint whose gap can be set. Until the kit exists: `rect` rails and sleepers, `polygon` ballast, double-headed `segment` for the gap.
- `particles` (planned): a rod of particles whose spacing grows with temperature. Until then: `counter`s in a `rect` outline.
- `bridge` (new): deck, abutments, fixed pin, rollers and expansion joint. Until then: `rect`, `polygon`, `counter`.
- `bimetallicStrip` (new): two bonded layers bending with a set curvature. Until then: two `polygon`s whose points follow an arc.
- Jar and lid, flames, pond bands: `polygon`, `rect`, `circle`, `segment`.
- `axes` + `plot` + `point`: volume of 1 kg of water from 0 to 10 °C.
- `panel`: the expansion working, α values, the strip facts, the recap card.

## Next up

`internal-energy-and-heat`: you have seen what warming does to particles; next you see what heat really is, energy moving from hot to cold.
