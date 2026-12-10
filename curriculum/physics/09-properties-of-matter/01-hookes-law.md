---
id: hookes-law
module: 09-properties-of-matter
title: "Springs: Hooke's law"
summary: One weight stretches a 10 cm spring to 12 cm. How long is it with four weights? Most people say 48 cm. It's 18 cm.
level: intermediate
minutes: 9
requires: [what-is-a-force, graphs-of-data]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Springs: Hooke's law

## Why this matters

Kitchen scales, luggage scales, car suspensions, trampolines and the newton meters in a school lab all rely on springs that stretch in a very regular way. One simple rule, found by Robert Hooke around 1660, tells you exactly how far a spring stretches for any force, and where that rule stops working. It is the first step to understanding how every solid, from rubber to steel, behaves when you pull it.

## Goals

1. Tell length from extension (ticks at step 3)
2. See from a graph that extension is proportional to force (ticks at step 4)
3. Use Hooke's law $F = kx$ and find a spring constant (ticks at step 4)
4. Compare stiff and soft springs by their spring constant (ticks at step 5)
5. Know that Hooke's law stops at the limit of proportionality (ticks at step 6)

## Misconceptions this lesson fixes

- **Four times the weight makes the spring four times as long** → the spring's own 10 cm doesn't grow; only the stretch does: 18 cm, not 48 cm (steps 2 and 4).
- **Each extra weight stretches a spring less than the one before** → each newton adds the same 2 cm, until the limit (steps 2–3).
- **A spring follows Hooke's law however hard you pull** → past the limit of proportionality the graph bends, and past the elastic limit the spring stays stretched (step 6).

## Metrics (HUD)

| key    | label           | meaning                                       |
| ------ | --------------- | --------------------------------------------- |
| force  | Force           | the total weight hanging on the spring        |
| length | Length          | the spring's length, in centimetres           |
| ext    | Extension       | how much longer than its natural 10 cm        |
| k      | Spring constant | newtons needed per metre of extension, in N/m |

The spring has natural length 10 cm and $k = 50$ N/m, so each 1 N adds 2 cm. Each weight pulls down with 1 N (a mass of 1 ÷ 9.8 = 0.102 kg, about 100 g). Scene scale: 10 units per cm, spring top at y 60, so a spring $L$ cm long ends at $y = 60 + 10L$. Checked values: 0–6 N → 10, 12, 14, 16, 18, 20, 22 cm; 4 N ÷ 0.08 m = 50 N/m; 6 N ÷ 0.12 m = 50 N/m. Toggle at 4 N: $x = F/k$: 25 N/m → 0.16 m (26 cm long), 50 N/m → 0.08 m (18 cm), 100 N/m → 0.04 m (14 cm). Limit at 7 N: extension 14 cm, length 24 cm. Luggage scale: 2000 N/m × 0.049 m = 98 N; 98 ÷ 9.8 = 10 kg.

## Storyboard

### Step 1 · A spring and a weight · problem

**Title:** How long will the spring be with four weights?

**Scene:** A stand (`segment`s: base, post at x 50, arm at y 46) with a ruler (a `segment` with cm ticks, 0 at y 60, "0" to "30" every 5 cm, labelled "cm"). Two springs (`polygon`, open zigzag) hang from the arm: A at x 190 with nothing on it, 10 cm (bottom at y 160); B at x 290 with one 1 N weight (`polygon` disc on a hook), 12 cm (bottom at y 180). Dashed pointers (`segment`) from each spring's bottom to the ruler. Above them: "no weight", "1 N", "4 N"; under "4 N" a big "?" in tone `unknown`. On the right a `table`: "Weights | Length", "0 N | 10 cm", "1 N | 12 cm", "4 N | ?".

**Body:**

Hang a spring from a stand. With nothing on it, it is 10 cm long. Hang one weight that pulls down with 1 N, and the spring becomes 12 cm long.

Now hang four of these weights on it, one under another. <b>How long will the spring be?</b>

**Callout (concept):** N is the newton, the unit of force. A mass of about 100 g weighs 1 N on Earth.

**Changes:** `+ stand and ruler` · `+ spring with no weight: 10 cm` · `+ spring with 1 N: 12 cm` · `+ the question`

**Metrics:** force = 1 N · length = 12 cm · ext = ? · k = ?

### Step 2 · Your guess · predict

**Title:** Four weights: how long?

**Scene:** As step 1. After the reveal: the "?" goes and spring C appears at x 390 with four weights, 18 cm long (bottom at y 240), with its pointer to the ruler; the table's "?" becomes "18 cm" (tone `result`).

**Body:**

One 1 N weight makes the spring 12 cm long. What will four weights do?

After the reveal:

With four weights the spring is <b>18 cm</b> long. Each 1 N adds the same 2 cm: 10 + 4 × 2 = 18.

Many people say 48 cm, four times 12 cm. But the spring's own 10 cm doesn't grow: only the <b>stretch</b> does.

**Changes:** `~ (after you answer) spring with four weights appears: 18 cm`

**Metrics:** force = 1 N · length = 12 cm · ext = ? · k = ? (after the answer: force = 4 N · length = 18 cm)

**Interaction:** `predict`: "With four 1 N weights, the spring will be…" Choices: (a) "48 cm long (4 × 12 cm)" (b) "18 cm long" ✔ (c) "about 15 cm long: each weight stretches it less". Hint for (a): "Only the stretch grows with the weight. The spring's own 10 cm stays the same." Hint for (c): "Measure it: each weight adds the same 2 cm, as long as the spring isn't overloaded."

### Step 3 · Add weights · explore

**Title:** Length and extension

**Scene:** Springs A and C and the table go; spring B moves to x 200 and its weights change with the slider. A dashed `segment` marks the natural bottom (y 160). A bracket (`segment`, arrows at both ends) at x 260 from y 160 to the spring's bottom, labelled "x = 2 cm". On the right, `axes` (x 450–750, y 70–350): extension 0–20 cm across, force 0–10 N up, with a `point` for every load from 0 N up to the current one. A readout under the graph: "1 N: length 12 cm, extension 2 cm".

**Body:**

How much longer the spring gets is called its <b>extension</b>: extension = stretched length − natural length. The natural length is its length with nothing on it, here 10 cm.

Add weights one at a time and watch the graph of force against extension. Each newton adds the same 2 cm of extension.

**Changes:** `− springs A and C, and the table` · `+ extension bracket` · `+ graph of force against extension` · `+ weights slider`

**Metrics:** force = 1 N · length = 12 cm · ext = 2 cm · k = ? (live: 0 N → 10 cm, 0 cm; 4 N → 18 cm, 8 cm; 6 N → 22 cm, 12 cm)

**Interaction:** `slider`: weights, 0–6 N in steps of 1 N (starts at 1 N). The spring, the weights, the pointer, the bracket, the graph's points, the readout and the metrics update live.

### Step 4 · A straight line · derive

**Title:** Hooke's law: $F = kx$

**Scene:** The spring stays at 4 N (18 cm, bracket "x = 8 cm"). On the graph all seven points, and a straight `plot` line through them and the origin. In the upper left of the graph a big `text` "$F = kx$". Lower right inside the graph, a `panel`: "$k = \dfrac{F}{x} = \dfrac{4}{0.08}$", "$k = 50\ \text{N/m}$".

**Body:**

All the points lie on a <b>straight line through the origin</b>. Double the force and the extension doubles: force and extension are proportional.

Divide force by extension, in metres, at any point: $4\ \text{N} \div 0.08\ \text{m} = 50$ N/m, and $6\ \text{N} \div 0.12\ \text{m} = 50$ N/m too. This number is the <b>spring constant</b> $k$. So $F = kx$: this is <b>Hooke's law</b>.

**Callout (warn):** Hooke's law uses the extension, not the length. With 4 N this spring is 18 cm long, but its extension is 18 − 10 = 8 cm.

**Changes:** `− slider` · `+ straight line through the points` · `+ $F = kx$ and $k = 50$ N/m`

**Metrics:** force = 4 N · length = 18 cm · ext = 8 cm · k = 50 N/m

### Step 5 · Stiff and soft · explore

**Title:** A bigger k means a stiffer spring

**Scene:** The points, line and panel go. On the graph, three straight lines from the origin, labelled "25 N/m", "50 N/m" and "100 N/m"; the chosen spring's line is in tone `result`, the others faint. The spring on the stand changes to the chosen one, holding four weights (4 N), with its bracket. The readout: "k = 50 N/m: 4 N stretches it 8 cm". A `toggle` chooses the spring.

- **Soft, 25 N/m:** extension 16 cm, length 26 cm.
- **Ours, 50 N/m:** extension 8 cm, length 18 cm.
- **Stiff, 100 N/m:** extension 4 cm, length 14 cm.

**Body:**

Springs aren't all the same. Switch between three springs, each holding 4 N. A <b>stiff</b> spring has a big $k$; a <b>soft</b> spring has a small $k$.

Turn Hooke's law round: extension $= F \div k$. The 25 N/m spring stretches $4 \div 25 = 0.16$ m, which is 16 cm. The 100 N/m spring stretches only 4 cm. On the graph, <b>steeper means stiffer</b>.

**Changes:** `− points and panel` · `+ three springs' lines` · `+ spring chooser`

**Metrics:** force = 4 N · length = 18 cm · ext = 8 cm · k = 50 N/m (soft: 26 cm, 16 cm, 25 N/m; stiff: 14 cm, 4 cm, 100 N/m)

**Interaction:** `toggle`: "Soft: 25 N/m", "Ours: 50 N/m", "Stiff: 100 N/m" (starts on ours). The spring, its bracket, the highlighted line, the readout and the metrics update.

### Step 6 · Too far · insight

**Title:** Where Hooke's law stops

**Scene:** Back to our 50 N/m spring, now with seven weights (7 N): 24 cm long, bracket "x = 14 cm". On the graph: the straight line from the origin to a `point` at (14 cm, 7 N), labelled "limit of proportionality"; beyond it a dashed curve (`plot`, tone `error`) that bends over, labelled "past the limit".

**Body:**

Hooke's law only works up to a point. Load this spring past 7 N and the graph stops being straight. That point is called the <b>limit of proportionality</b>.

Pull much further and the spring is damaged: take the weights off and it stays longer than 10 cm. It has gone past its <b>elastic limit</b>. Before that limit, the spring is <b>elastic</b>: it goes back to its natural length.

**Callout (concept):** Hooke's law is a model. Springs and metal wires follow it for small stretches, but not everything does: a rubber band's graph is never a straight line.

**Changes:** `− toggle and the other springs' lines` · `+ seven weights` · `+ the limit, and the bent curve beyond it`

**Metrics:** force = 7 N · length = 24 cm · ext = 14 cm · k = 50 N/m

### Step 7 · A luggage scale · technique

**Title:** Weighing a bag with a spring

**Scene:** The stand and graph go. A luggage scale on the left: a handle (`polygon`), a body (`polygon`) with a spring inside, a red pointer at the "10" mark of an evenly spaced scale ("0", "5", "10", "15", "20 kg"), a rod and hook, and a suitcase (`counter`, suitcase) hanging below. On the right a `panel` "Luggage scale": "spring: $k = 2000$ N/m", "stretch: $x = 4.9$ cm $= 0.049$ m", "$F = kx = 2000 \times 0.049 = 98$ N", "mass $= 98 \div 9.8 = 10$ kg". Under it: "Equal steps of force, equal steps on the scale".

**Body:**

A luggage scale is a stiff spring with a scale beside it. Its spring has $k = 2000$ N/m. Hang a bag on it and the spring stretches 4.9 cm.

Hooke's law gives the pull: $F = kx = 2000 \times 0.049 = 98$ N. On Earth a mass weighs 9.8 N per kilogram, so this bag is 98 ÷ 9.8 = <b>10 kg</b>.

Because the extension is proportional to the force, the marks on the scale are <b>evenly spaced</b>.

**Callout (tip):** Kitchen scales, bathroom scales and newton meters (spring balances) all work the same way.

**Changes:** `− stand, spring and graph` · `+ luggage scale and bag` · `+ working`

**Metrics:** force = 98 N · length = — · ext = 4.9 cm · k = 2000 N/m

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Our spring on the stand with four weights (18 cm, bracket "x = 8 cm"), beside a `panel` of rules.

**Body:**

- <b>Extension</b> = stretched length − natural length.
- <b>Hooke's law:</b> $F = kx$. Force and extension are proportional, so the graph is a straight line through the origin.
- The <b>spring constant</b> $k$ (N/m) is the force per metre of stretch. A bigger $k$ means a stiffer spring.
- Our spring: $k = 50$ N/m, so 4 N gives 8 cm of extension and a length of 18 cm, not 48 cm.
- The law holds only up to the <b>limit of proportionality</b>. Past the elastic limit, a spring stays stretched.

**Callout (next):** Next: the same idea for wires and rods, with stress, strain and Young's modulus.

**Changes:** `− luggage scale` · `+ recap card`

**Metrics:** force = 4 N · length = 18 cm · ext = 8 cm · k = 50 N/m

## Recap

- Extension = stretched length − natural length.
- $F = kx$: force is proportional to extension.
- $k$ in N/m measures stiffness; steeper graph, stiffer spring.
- Only up to the limit of proportionality; past the elastic limit the stretch is permanent.

## Practice

1. A spring is 15 cm long with nothing on it and 21 cm long with a load. What is its extension? — **Answer:** 6 cm — _Why:_ extension = 21 − 15 = 6 cm.
2. A spring has $k = 200$ N/m. How far does a 10 N pull stretch it? — **Answer:** 0.05 m (5 cm) — _Why:_ $x = F \div k = 10 \div 200 = 0.05$ m.
3. A 3 N weight stretches a spring by 6 cm. What is its spring constant? — **Answer:** 50 N/m — _Why:_ $k = F \div x = 3 \div 0.06 = 50$ N/m (the extension must be in metres).
4. Our spring (natural length 10 cm, $k = 50$ N/m) holds 2.5 N. How long is it? — **Answer:** 15 cm — _Why:_ extension $= 2.5 \div 50 = 0.05$ m = 5 cm, and 10 + 5 = 15 cm.
5. A 6 N load stretches a spring by 3 cm. A fish hung on the same spring stretches it by 7.5 cm. What does the fish weigh, and what is its mass? — **Answer:** 15 N, about 1.53 kg — _Why:_ $k = 6 \div 0.03 = 200$ N/m; $F = 200 \times 0.075 = 15$ N; mass $= 15 \div 9.8 = 1.53$ kg.

## Visuals needed

- `spring` (new, for kit `physics-2d`): a zigzag coil between a fixed top point and a free end, of any length, with a constant number of coils so it tweens as it stretches; weights hung below. Until it exists: an open `polygon` zigzag, `polygon` discs, `segment` hook.
- `ruler` (vertical): a cm scale beside the spring with a dashed pointer. The kit's `ruler` is horizontal only, so this is a `polygon` of ticks and `text` numbers.
- `axes`, `point`, `plot`: force against extension, points added live, a line through the origin, three lines of different slope, a curve bending past the limit.
- `table` and `panel`: lengths, $k$ working, luggage-scale working, recap.
- `counter` (suitcase): the bag on the luggage scale.

## Next up

`elasticity`: Hooke's law for wires and rods, using stress and strain so the answer doesn't depend on how thick or long the wire is.
