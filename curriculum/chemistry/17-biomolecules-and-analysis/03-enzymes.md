---
id: enzymes
module: 17-biomolecules-and-analysis
title: "Enzymes: nature's catalysts"
summary: Raw potato makes hydrogen peroxide froth; boiled potato does nothing. Meet the folded proteins that speed up reactions, and the heat that ruins them.
level: advanced
minutes: 9
requires: [amino-acids-and-proteins, catalysts]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Enzymes: nature's catalysts

## Why this matters

Drop a slice of raw potato into hydrogen peroxide and it froths. Drop in a slice of boiled potato and almost nothing happens. The difference is an enzyme: a protein catalyst whose folded shape makes one reaction run millions of times faster. Enzymes digest your food, copy your DNA and ripen fruit, and they all share the same weak spots: heat and the wrong pH.

## Goals

1. Explain that an enzyme is a protein catalyst that lowers the activation energy (ticks at step 2)
2. Describe the active site and the enzyme–substrate complex (ticks at step 3)
3. Explain why rate rises then falls with temperature: collisions against denaturation (ticks at step 6)
4. Explain why each enzyme has an optimum pH (ticks at step 7)
5. Use the ideas to explain everyday uses of enzymes (ticks at step 8)

## Misconceptions this lesson fixes

- **Heating always speeds up a reaction** → above about 40 °C an enzyme-catalysed rate drops to almost zero (steps 4 and 5).
- **Enzymes are alive and are killed by heat** → an enzyme is a molecule; heat denatures it by breaking the weak bonds that hold its shape (step 6).
- **A catalyst is used up in the reaction** → the enzyme leaves unchanged and is used again (steps 2 and 3).
- **A denatured enzyme recovers when it cools** → the boiled potato stays inactive; the shape does not come back (step 8).

## Metrics (HUD)

| key    | label       | meaning                                                |
| ------ | ----------- | ------------------------------------------------------ |
| temp   | Temperature | temperature of the mixture, °C                         |
| rate   | Rate        | rate as a percentage of the fastest rate               |
| folded | Folded      | share of enzyme molecules still in their working shape |
| ph     | Best pH     | the optimum pH of the enzyme on the stage              |

Model and checks (python3): rate ∝ (collision factor) × (fraction folded), collision factor $2^{(T - 37)/10}$ (doubles every 10 °C), fraction folded $1/(1 + e^{(T - 42)/2.5})$. Folded: 30 °C 99%, 37 °C 88%, 45 °C 23%, 50 °C 4%, 60 °C 0.1%. Rate as % of the peak (peak at 38 °C): 0 °C 9, 10 °C 17, 20 °C 35, 30 °C 68, 37 °C 99, 40 °C 95, 45 °C 45, 50 °C 11, 55 °C 2, 60 °C 0. 20 → 30 °C: ×1.9 ("roughly doubles"); collision factor at 60 °C: $2^{2.3} = 4.9$. $\ce{2H2O2 -> 2H2O + O2}$ balances (H 4 = 4, O 4 = 2 + 2); ΔH = 2(−285.8) − 2(−187.8) = −196 kJ. Optimum pH: pepsin about 2, salivary amylase about 7, trypsin about 8. Practice: $M_r(\ce{H2O2}) = 2 + 32 = 34$; 0.68 g = 0.020 mol → 0.010 mol $\ce{O2}$ × 24 dm³/mol (RTP) = 0.24 dm³ = 240 cm³.

## Storyboard

### Step 1 · Froth or nothing · problem

**Title:** Why does only the raw potato froth?

**Scene:** Two test tubes (`glass` tube, 50 × 190, bases at (250, 340) and (550, 340)) of colourless hydrogen peroxide. Left: a raw potato slice (`rect`, tone `given`) and lots of bubbles, froth at the top; label "raw potato". Right: a boiled slice, no bubbles; label "boiled potato". Under each: "froths" / "almost nothing". Right edge: a big "?" (tone `unknown`).

**Body:**

Pour a little hydrogen peroxide into two test tubes. Drop a slice of <b>raw</b> potato into one: it froths at once. Drop a slice of <b>boiled</b> potato into the other: almost nothing happens.

Both slices are potato. Both tubes hold the same liquid. <b>What is in raw potato that boiling destroyed?</b>

**Callout (tip):** Use the 3% hydrogen peroxide sold for cleaning cuts, wear goggles and gloves, and keep the tubes small: peroxide stings eyes and skin.

**Changes:** `+ two tubes of hydrogen peroxide` · `+ raw and boiled potato slices` · `+ question`

**Metrics:** temp = ? · rate = ? · folded = ? · ph = ?

### Step 2 · A protein catalyst · explore

**Title:** An enzyme lowers the hill

**Scene:** The tubes go. Left: `energyProfile` (x 90, y 70, w 380, h 270): reactants $\ce{2H2O2}$ high, products $\ce{2H2O + O2}$ low, a tall hump (no enzyme) and a much lower dashed hump (with catalase), with $E_a$ and ΔH arrows. Right: `panel` (x 500, y 80, w 270): "$\ce{2H2O2 -> 2H2O + O2}$", "$\Delta H = -196$ kJ", "solid: no enzyme", "dashed: with catalase", "catalase is unchanged".

**Body:**

Hydrogen peroxide breaks down into water and oxygen by itself, but very slowly. Raw potato contains <b>catalase</b>, an <b>enzyme</b>: a protein that acts as a catalyst. The froth is oxygen gas.

Like any catalyst, catalase offers a route with a much lower <b>activation energy</b>, so far more collisions succeed. It comes out of the reaction unchanged, ready for the next molecule. One catalase molecule can split millions of peroxide molecules every second.

**Callout (concept):** Your cells make hydrogen peroxide as a waste product, and it would damage them. Catalase in almost every cell destroys it. Hold a glowing splint in the froth and it relights: the gas is oxygen.

**Changes:** `− tubes` · `+ energy profile with and without catalase` · `+ equation panel`

**Metrics:** temp = 25 °C · rate = ? · folded = 100% · ph = ?

### Step 3 · The active site · explore

**Title:** A pocket that fits one molecule

**Scene:** The profile and panel go. Centre: an enzyme (`polygon`, tone `teal`, centre (330, 260)) with a V-shaped pocket in its top, labelled "active site". A substrate (two `polygon` halves, tone `accent`, together a triangle that fits the pocket). A toggle moves it: "arrives" (substrate above, labelled "substrate"), "binds" (substrate in the pocket, label "enzyme–substrate complex"), "leaves" (the two halves fly apart, labelled "products"; the enzyme labelled "unchanged"). Right: `text` the stage in words, e.g. "enzyme + substrate" / "enzyme–substrate complex" / "enzyme + products" (x 640).

**Body:**

Switch through the stages. The enzyme's chain is folded so that a small pocket, the <b>active site</b>, has exactly the right shape and charges to grip one kind of molecule, its <b>substrate</b>.

The substrate binds to form an <b>enzyme–substrate complex</b>. Held in place, its bonds are strained and break more easily. The products leave, and the empty enzyme takes the next substrate.

**Callout (insight):** This is why enzymes are so choosy. Amylase grips the α links in starch but not the β links in cellulose, which is why you can digest rice but not cotton. The pocket even flexes a little to hug its substrate, an idea called induced fit.

**Changes:** `− energy profile and panel` · `+ enzyme with an active site` · `+ substrate that binds and splits (toggle)`

**Metrics:** temp = 25 °C · rate = ? · folded = 100% · ph = ?

**Interaction:** `toggle` "Stage": arrives (start) / binds / leaves. The substrate moves into the pocket, then splits into two products that move away; labels change.

### Step 4 · Turn up the heat · predict

**Title:** What happens at 60 °C?

**Scene:** The enzyme and substrate go. `axes` (frame x 90–520, y 70–350; temperature 0–70 °C, step 10; rate 0–100%, step 20), with the rate curve drawn from 0 to 37 °C only (`plot`, tone `result`) and a `point` at 37 °C. A dashed `segment` up at 60 °C with a "?" (tone `unknown`). Right: `text` "rate doubles about every 10 °C so far". After the reveal the whole curve draws, falling to zero by 60 °C.

**Body:**

Below body temperature, an enzyme behaves like any catalysed reaction: warm it by 10 °C and the rate roughly doubles. The graph shows the rate of a human enzyme up to 37 °C.

What happens to the rate if you heat the mixture to 60 °C?

After the reveal:

<b>It drops to almost zero.</b> The rate peaks near 38 °C, then falls steeply. By 60 °C the enzyme no longer works at all, and cooling it down again does not bring it back.

**Callout (concept):** The temperature at the top of the curve is the enzyme's <b>optimum temperature</b>. For most human enzymes it is close to body temperature, 37 °C.

**Changes:** `− enzyme and substrate` · `+ rate–temperature graph up to 37 °C` · `~ (after you answer) the curve continues and falls`

**Metrics:** temp = 60 °C · rate = ? · folded = ? · ph = ? (after the answer: rate = 0% · folded = 0%)

**Interaction:** `predict`: "The enzyme mixture is heated to 60 °C. The rate…" Choices: (a) is about 5 times faster, because heat always speeds reactions up (b) drops to almost zero ✔ (c) stays the same: temperature doesn't affect enzymes (d) is faster at first, then the enzyme gets used up. Hint for (a): "Heat does make collisions faster and more energetic. But the enzyme is a folded protein: what does heat do to its shape?" Hint for (c): "Enzyme reactions speed up with warmth like any reaction; the graph already shows that up to 37 °C." Hint for (d): "A catalyst is not used up. Something happens to its shape instead."

### Step 5 · Heat the enzyme · explore

**Title:** Watch the active site melt

**Scene:** Left: the enzyme from step 3 (same id, centre (170, 250)) with the substrate above its pocket; as the temperature rises past about 40 °C the outline distorts and the pocket flattens. Under it: "folded: 88%". Right: the graph (frame x 380–760, y 70–350) with the full curve and a `point` riding it at the slider's temperature.

**Body:**

Drag the temperature. From 0 °C to about 38 °C, the rate climbs. A little higher, it collapses, and by 55 °C it is almost zero.

Watch the enzyme. As it warms, its chain shakes harder. Above about 40 °C the shaking breaks the hydrogen bonds and ionic attractions that hold the fold, and the active site loses its shape. The substrate no longer fits.

**Callout (tip):** This is the denaturation you met with boiled eggs. Here it switches off a catalyst, which is why a fever above about 41 °C is dangerous.

**Changes:** `~ graph moves right, full curve drawn` · `+ the enzyme returns, its shape following the temperature` · `+ temperature slider`

**Metrics:** temp = 37 °C · rate = 99% · folded = 88% · ph = ? (live)

**Interaction:** `slider` "Temperature (°C)", 0 to 70, step 1, start 37. The point on the curve, the enzyme's outline and pocket, the "folded" label and the metrics temp, rate and folded update.

### Step 6 · Two effects · derive

**Title:** Why the curve rises, then falls

**Scene:** The enzyme goes; the graph moves left (frame x 70–400, y 70–330). On it: the collision factor (`plot`, dashed, tone `accent`, rising, clipped at the top), the share of enzyme still folded (`plot`, dashed, tone `teal`, falling near 42 °C) and their product, the rate (`plot`, solid, tone `result`). Small labels "collisions", "folded", "rate". Right: `panel` (x 430, y 70, w 340): "rate ∝ collisions × fraction folded", "20 → 30 °C: ×2, 99% folded", "37 °C: 88% folded, near the top", "60 °C: ×4.9, but 0.1% folded", "so the rate is almost 0".

**Body:**

Two things change at once. Warming makes molecules collide more often and harder, so the <b>collision factor</b> roughly doubles every 10 °C. But the share of enzyme molecules still folded falls sharply above about 40 °C.

The rate depends on both: rate ∝ collisions × fraction folded. At 60 °C collisions are about 4.9 times more effective than at 37 °C, but only 1 enzyme in 1000 still has its shape. The product is almost zero.

**Callout (warn):** Enzymes are not alive, so they are not "killed". A hot enzyme is <b>denatured</b>: the same chain of amino acids, unfolded. The peptide bonds are fine, but the active site is gone, and it does not refold when it cools.

**Changes:** `− the enzyme` · `~ graph moves left` · `+ collision and folded curves` · `+ working panel`

**Metrics:** temp = 60 °C · rate = 0% · folded = 0.1% · ph = ?

### Step 7 · The right pH · explore

**Title:** Each enzyme has its own best pH

**Scene:** The graph and panel go. `axes` (frame x 90–710, y 70–310; pH 0–14, step 1; rate 0–100%, step 20) with three bell curves: pepsin (peak at pH 2), amylase (pH 7), trypsin (pH 8). The selected enzyme's curve is solid (tone `result`) with its name; the others are faint and dashed. Below: `text` where it works (y 380), e.g. "pepsin: stomach, pH about 2".

**Body:**

Switch between three digestive enzymes. Each works fastest at its own <b>optimum pH</b>: pepsin in the acid of your stomach, amylase in your mouth, trypsin in your small intestine.

Why? Many side chains carry charges that depend on pH, as you saw with zwitterions. Those charges help hold the fold and grip the substrate. Too much or too little $\ce{H+}$ changes them, and the active site loses its shape.

**Callout (tip):** Amylase from your saliva stops working when it reaches the acid of your stomach. That is why rice is no longer turned into sugar there; digestion of starch resumes in the small intestine.

**Changes:** `− temperature graph and panel` · `+ rate–pH graph` · `~ selected enzyme (toggle)`

**Metrics:** temp = 37 °C · rate = ? · folded = ? · ph = 7 (live: 2, 7 or 8)

**Interaction:** `toggle` "Enzyme": pepsin / amylase (start) / trypsin. The highlighted curve, its label, the text below and the ph metric change.

### Step 8 · Back to the potato · insight

**Title:** The boiled potato, explained

**Scene:** The pH graph goes. Left: the two test tubes from step 1 (same ids, bases at (130, 330) and (270, 330)), raw and boiled. Right: `panel` "Enzymes at home" (x 380, y 60, w 390): "boiled potato: catalase denatured", "fridge: cold slows the enzymes of decay", "blanching: hot water stops them", "raw papaya: papain softens meat", "enzyme washing powder: wash at 30–40 °C".

**Body:**

Boiling the potato heated its catalase far above 42 °C. Every molecule unfolded, and cooling did not refold them. The boiled slice has the same atoms, but <b>no working active sites</b>, so the peroxide hardly reacts.

The same ideas run your kitchen. Cold slows the enzymes that make fruit go brown and soft. Raw papaya contains papain, an enzyme that breaks peptide bonds in meat. Enzyme washing powders digest protein and fat stains, but only at warm, not hot, temperatures.

**Callout (insight):** Enzymes let your body run fast reactions at 37 °C and pH 7 that would otherwise need strong heat or strong acid. That is why the body works so hard to keep its temperature and pH steady.

**Changes:** `− pH graph` · `+ the two tubes return` · `+ panel of everyday enzymes`

**Metrics:** temp = 100 °C · rate = 0% · folded = 0% · ph = 7

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The tubes go. Left: the enzyme (same id, centre (170, 240)) with the substrate in its pocket, labelled "enzyme–substrate complex". Right: `panel` "Rules" (x 360, y 60, w 410): "Enzyme = protein catalyst, lower $E_a$", "Active site fits one substrate", "Rate doubles per 10 °C, up to about 40 °C", "Too hot: denatured, active site lost", "Each enzyme has an optimum pH".

**Body:**

<ul class="takeaways"><li>An <b>enzyme</b> is a protein catalyst: it gives a route with a lower activation energy and comes out unchanged.</li><li>Its folded chain makes an <b>active site</b> that fits one substrate, forming an <b>enzyme–substrate complex</b>.</li><li>Warming speeds collisions (roughly ×2 per 10 °C), so the rate rises up to an <b>optimum temperature</b>, near 37–40 °C for human enzymes.</li><li>Above that, heat breaks the weak bonds of the fold: the enzyme is <b>denatured</b>, the rate falls to almost zero, and it does not recover.</li><li>Each enzyme has an <b>optimum pH</b>; the wrong pH changes side-chain charges and spoils the active site.</li></ul>

**Callout (next):** Next: DNA, the molecule that stores the recipe for every enzyme your body makes.

**Changes:** `− tubes and panel` · `+ enzyme–substrate complex` · `+ recap card`

**Metrics:** temp = 37 °C · rate = 99% · folded = 88% · ph = 7

## Recap

- Enzyme: a protein catalyst; lower activation energy; unchanged at the end; very specific.
- Active site + substrate → enzyme–substrate complex → enzyme + products.
- Rate ∝ collision factor × fraction folded: rises (×2 per 10 °C), peaks near 38 °C, falls to 0 by about 55–60 °C.
- Denaturation breaks hydrogen bonds and ionic attractions, not peptide bonds; it is permanent.
- Optimum pH: pepsin about 2, amylase about 7, trypsin about 8.

## Practice

1. Write the balanced equation for the breakdown of hydrogen peroxide by catalase. — **Answer:** $\ce{2H2O2 -> 2H2O + O2}$ — _Why:_ 4 H and 4 O on each side.
2. Below its optimum, an enzyme reaction has a rate of 5 units at 20 °C. Estimate the rate at 30 °C. — **Answer:** about 10 units — _Why:_ the rate roughly doubles for every 10 °C rise while the enzyme stays folded.
3. Pepsin works in the stomach at pH 2. Why does it stop working when it passes into the small intestine at pH 8? — **Answer:** its active site changes shape — _Why:_ the new pH changes the charges on its side chains, which held the fold and gripped the substrate.
4. Catalase breaks down 0.68 g of hydrogen peroxide. What volume of oxygen forms at RTP? — **Answer:** 240 cm³ — _Why:_ $M_r = 34$, so 0.68 g is 0.020 mol; 2 mol of $\ce{H2O2}$ give 1 mol of $\ce{O2}$, so 0.010 mol × 24 dm³/mol = 0.24 dm³.
5. A student heats amylase to 80 °C, cools it to 37 °C and adds starch. Will the starch be broken down? Explain. — **Answer:** no — _Why:_ at 80 °C the amylase was denatured; its active site was lost and does not reform on cooling, even though its peptide bonds are intact.

## Visuals needed

- `polygon`: an enzyme outline with a V-shaped active site whose points move towards a flattened shape as it denatures (same point count, so it tweens); a substrate as two triangle halves that fit the pocket and fly apart.
- `energyProfile` with a catalysed hump; `axes` + `plot` + `point` for rate against temperature and pH; `glass` tubes with bubbles; `panel`.

## Next up

`nucleic-acids`: the recipe for every enzyme is written in DNA, a double helix held together by the same hydrogen bonds that fold proteins.
