---
id: buoyancy
module: 09-properties-of-matter
title: "Archimedes' principle: why ships float"
summary: A lump of steel sinks, yet a 50,000-tonne steel ship floats. Find the push that holds it up, and the one rule that says how big it is.
level: intermediate
minutes: 9
requires: [fluid-pressure]
curricula: [CBSE 9, CBSE 11, ISC 11, TN 11, A-level]
---

# Archimedes' principle: why ships float

## Why this matters

Drop a 1 kg lump of steel into a bucket and it sinks at once. Yet ships made of thousands of tonnes of steel float in every port, from Mumbai to Rotterdam. Lifting a stone is easier under water, too. All of this comes from one push that water gives everything in it, and one rule, found by Archimedes over 2000 years ago, that tells you exactly how big that push is.

## Goals

1. Measure upthrust as the weight lost in water (ticks at step 2)
2. Explain upthrust as the difference between the pushes on the bottom and the top (ticks at step 3)
3. Use Archimedes' principle: upthrust = weight of liquid pushed aside (ticks at step 4)
4. Predict whether something floats, and how deep it sits (ticks at step 5)
5. Explain why a steel ship floats and why it rises in sea water (ticks at step 7)

## Misconceptions this lesson fixes

- **Water presses things down, so they get heavier** → the balance reading drops from 12.7 N to 7.8 N (step 2).
- **Things weigh nothing under water** → the stone still pulls 7.8 N on the balance; the water only takes 4.9 N (step 2).
- **The deeper it goes, the bigger the upthrust** → once it is fully under, the upthrust stays 4.9 N at every depth (step 3).
- **Heavy things get a bigger upthrust** → blocks of cork, ice and stone of the same size all get 4.9 N when fully under (steps 4–5).
- **Steel can't float** → shaped as a bowl, the same 1 kg of steel pushes aside 1 kg of water and floats (step 6).

## Metrics (HUD)

| key  | label              | meaning                                      |
| ---- | ------------------ | -------------------------------------------- |
| W    | Weight             | the object's weight, in newtons              |
| U    | Upthrust           | the water's upward push on it                |
| disp | Water pushed aside | the volume of water it pushes out of the way |

Checked numbers (python3, $g = 9.8$ N/kg, water 1000 kg/m³). Stone block 10 cm × 10 cm × 5 cm = 500 cm³ = 0.0005 m³, weight 12.7 N (mass $12.7 \div 9.8 = 1.30$ kg, density 2590 kg/m³, about the pebble's 2.6 g/cm³). Upthrust fully under $1000 \times 9.8 \times 0.0005 = 4.9$ N; balance $12.7 - 4.9 = 7.8$ N. Face area $0.1 \times 0.1 = 0.01$ m². Bottom face $b$ cm deep: push up $= 1000 \times 9.8 \times (b/100) \times 0.01 = 0.98b$ N; top face $b - 5$ cm deep: $0.98(b - 5)$ N. $b$ = 0, 1, 2, 3, 4, 5 cm → upthrust 0, 0.98, 1.96, 2.94, 3.92, 4.9 N (balance 12.7, 11.72, 10.74, 9.76, 8.78, 7.8 N); $b$ = 10, 15, 20 cm → top 4.9, 9.8, 14.7 N, bottom 9.8, 14.7, 19.6 N, upthrust 4.9 N. Same-size blocks: cork 240 kg/m³ (0.12 kg, 1.18 N, floats 1.2 cm deep, 120 cm³), pine 500 (0.25 kg, 2.45 N, 2.5 cm, 250 cm³), ice 920 (0.46 kg, 4.51 N, 4.6 cm, 460 cm³), stone (12.7 N, sinks, upthrust 4.9 N, floor 7.8 N). Steel 7900 kg/m³: 1 kg is $1 \div 7900 = 0.000127$ m³ = 127 cm³, upthrust at most $0.000127 \times 1000 \times 9.8 = 1.24$ N. Bowl 2000 cm³ outside volume floats with 1000 cm³ under (9.8 N). Ship 50,000 t = $5.0 \times 10^7$ kg, weight $4.9 \times 10^8$ N; box hull 200 m × 30 m = 6000 m² at the waterline; river 1000 kg/m³: 50,000 m³, 8.33 m deep; sea 1030 kg/m³: 48,544 m³, 8.09 m deep; rises 0.24 m.

## Storyboard

### Step 1 · Same steel · problem

**Title:** Why does one sink and the other float?

**Scene:** A tank of water (`polygon` open outline x 60–380, y 150–420; water `rect` from y 180, tone `blue`). On the bottom, a small steel lump (`rect` 40 × 40, tone `ink`). Floating at the surface, a steel bowl (`polygon` trapezoid, tone `ink`, about half under). Labels above: "lump: sinks", "bowl: floats". Under the bowl an upward arrow in tone `unknown` with "?". On the right a `table`: " | lump | bowl", "mass | 1 kg | 1 kg", "weight | 9.8 N | 9.8 N", "in water | sinks | floats".

**Body:**

Take 1 kg of steel as a solid lump and drop it into water. It sinks. Hammer the same 1 kg into a bowl and it floats.

Same steel, same weight: 9.8 N. Something in the water holds the bowl up. <b>What is that push, and why isn't it enough for the lump?</b>

**Callout (concept):** In the density lesson you saw that a ship floats because it is mostly air inside. This lesson finds the force that actually holds it up.

**Changes:** `+ tank of water` · `+ a steel lump and a steel bowl` · `+ the question`

**Metrics:** W = 9.8 N · U = ? · disp = ?

### Step 2 · Weigh it in water · predict

**Title:** What does the balance read under water?

**Scene:** The lump and bowl go. A spring balance (`rect` body, scale 0–15 N, red pointer) hangs above the tank, x 220. On its hook a string holds a stone block (`rect` 80 × 40, 10 cm × 10 cm × 5 cm, tone `muted`) just above the water. Beside the balance: "12.7 N". A dashed down arrow "lower it in". After the reveal: the block is fully under water (top 10 cm deep), the pointer moves and the reading becomes "7.8 N".

**Body:**

A stone block hangs from a spring balance. In air the balance reads 12.7 N, the block's weight. Now you lower it until it is completely under water. What will the balance read?

After the reveal:

The balance reads <b>7.8 N</b>. The block's weight hasn't changed, but the water pushes it up with 12.7 − 7.8 = 4.9 N, so the balance only has to hold the rest.

This upward push from a liquid (or a gas) is called <b>upthrust</b>, or the <b>buoyant force</b>. It is why a friend feels light when you lift them in a swimming pool.

**Changes:** `− lump and bowl` · `+ spring balance and stone block` · `~ (after you answer) the block goes under; the reading drops to 7.8 N`

**Metrics:** W = 12.7 N · U = ? · disp = ? (after the answer: U = 4.9 N)

**Interaction:** `predict`: "Under water, the balance will read…" Choices: (a) "more than 12.7 N: the water presses down on it" (b) "still 12.7 N: its weight hasn't changed" (c) "less than 12.7 N" ✔ (d) "0 N: things weigh nothing under water". Hint for (a): "The water does press on the top, but it presses harder on the bottom. Which way does that leave the total?" Hint for (b): "Its weight is the same, but now something else helps the balance hold it up." Hint for (d): "Think of lifting a big stone in a river. Easier, yes, but not weightless."

### Step 3 · Push from below · explore

**Title:** The bottom is deeper, so it is pushed harder

**Scene:** As step 2, and a slider lowers the block: "Depth of the bottom face (cm)", 0–20. Water-push arrows (`segment`, arrow head touching the face, 2.5 units per newton, tone `blue`) on the top face (pointing down, only once the top is under) and on the bottom face (pointing up), each labelled with its size; two equal side arrows once it is fully under. A `panel` on the right "Pushes from the water": "bottom face: 15 cm deep", "push down on top: 9.8 N", "push up on bottom: 14.7 N", "upthrust = 14.7 − 9.8 = 4.9 N", "balance: 12.7 − 4.9 = 7.8 N". The pointer and reading follow.

**Body:**

From the last lesson, pressure in water grows with depth. The bottom of the block is always 5 cm deeper than the top, so the water <b>pushes up on the bottom harder than it pushes down on the top</b>. The pushes on the sides are equal and cancel.

Lower the block. While it goes in, the upthrust grows. Once it is fully under, both pushes grow together, and their difference stays <b>4.9 N</b> at any depth.

**Callout (tip):** We leave out the air's pressure. It adds the same amount to the top and the bottom, so it cancels in the difference.

**Changes:** `+ arrows for the water's pushes` · `+ working panel` · `+ depth slider`

**Metrics:** W = 12.7 N · U = 4.9 N · disp = 500 cm³ (live: 0 cm → 0 N, 0 cm³; 2 cm → 1.96 N, 200 cm³; 5 cm and deeper → 4.9 N, 500 cm³)

**Interaction:** `slider`: "Depth of the bottom face (cm)", 0–20 in steps of 1 (starts at 15). The block, the string, the arrows and their labels, the panel, the balance and the metrics update live.

### Step 4 · Weight of the water · derive

**Title:** Archimedes' principle

**Scene:** The slider goes; the block stays with its bottom 15 cm deep. Brackets beside it: "$d$" from the surface to the top face, "$h$" for the block's height. The `panel` becomes "Why the bottom wins": "$F_\text{top} = \rho g d A$", "$F_\text{bottom} = \rho g (d + h) A$", "$U = \rho g h A = \rho g V$", "$= 1000 \times 9.8 \times 0.0005 = 4.9$ N". Below it a dashed blue block the same size, labelled "the water it pushes aside: 500 cm³, 0.5 kg, 4.9 N".

**Body:**

Pressure at depth $d$ is $\rho g d$ (the last lesson’s $\rho g h$, with the depth called $d$ here), where $\rho$ (rho) is the liquid's density, and push = pressure × area $A$. Take the top push from the bottom push and the $d$ cancels: $U = \rho g h A$.

But $h \times A$ is the block's volume $V$, and $\rho V$ is the mass of water that would fill its space: 0.5 kg. So the upthrust is <b>the weight of the water the block pushes aside</b>. This is <b>Archimedes' principle</b>, and it works for any shape.

**Callout (warn):** Upthrust depends on the volume pushed aside and the liquid's density, not on what the object is made of. Blocks of cork, stone or gold of this size all get 4.9 N when fully under.

**Changes:** `− slider` · `+ $d$ and $h$ brackets` · `~ panel: the general working` · `+ the water it pushes aside`

**Metrics:** W = 12.7 N · U = 4.9 N · disp = 500 cm³

### Step 5 · Float or sink · explore

**Title:** It sinks until the upthrust matches its weight

**Scene:** The balance, string, arrows and panel go. A `toggle` swaps the block for one of the same size made of cork, pine wood, ice or stone. In the tank it floats at its depth (cork 1.2 cm under, pine 2.5 cm, ice 4.6 cm) or rests on the bottom (stone). On the right, "forces on the block": a small block with its weight arrow down (tone `accent`, 6 units per newton) and the upthrust arrow up (tone `result`); for the stone, also "floor 7.8 N" up. A readout under it, e.g. "pine: 2.45 N down, 2.45 N up. Floats, half under".

**Body:**

Fully under water, any block this size gets at most 4.9 N of upthrust. If it weighs less than that, it rises, and pokes out until the water it pushes aside <b>weighs the same as the block</b>. Then the forces balance and it floats.

The pine block weighs 2.45 N, so it floats with 250 cm³ under: half of it, because pine is half as dense as water. The stone weighs 12.7 N, more than 4.9 N, so it sinks and the floor holds up the other 7.8 N.

**Changes:** `− balance, string, arrows and panel` · `+ forces on the block` · `+ material toggle`

**Metrics:** W = 2.45 N · U = 2.45 N · disp = 250 cm³ (cork: 1.18 N, 1.18 N, 120 cm³; ice: 4.51 N, 4.51 N, 460 cm³; stone: 12.7 N, 4.9 N, 500 cm³)

**Interaction:** `toggle`: "Cork", "Pine" (starts here), "Ice", "Stone". The block in the tank, the force arrows, the readout and the metrics update.

### Step 6 · Back to the steel · insight

**Title:** A bowl can push aside far more water

**Scene:** The tank from step 1 again: the lump on the bottom, the bowl floating. Beside the lump: "127 cm³", "at most 1.24 N up" (tone `error`); above the bowl: "bowl: 1000 cm³ under", "9.8 N up" (tone `result`). The "?" arrow becomes an upthrust arrow "9.8 N" (tone `result`). A `panel` on the right "1 kg of steel": "weight: 9.8 N", "lump: 127 cm³ → 1.24 N up: sinks", "bowl: sinks until it pushes aside 1000 cm³ → 9.8 N up: floats".

**Body:**

Steel is 7.9 times as dense as water, so the 1 kg lump is only 127 cm³. Even fully under, it pushes aside 127 cm³ of water, which weighs only 1.24 N. Too little: it sinks.

The bowl weighs the same, but its shape takes up 2000 cm³. It settles until it has pushed aside 1000 cm³ of water, which weighs 9.8 N. That matches its weight, so it floats <b>half under</b>. A ship is a giant bowl: a 50,000-tonne ship floats once it has pushed aside 50,000 tonnes of water.

**Changes:** `− the block and its forces` · `+ the lump and the bowl` · `+ their upthrusts`

**Metrics:** W = 9.8 N · U = 9.8 N · disp = 1000 cm³

### Step 7 · River to sea · technique

**Title:** Why a ship rises when it reaches the sea

**Scene:** A ship seen end-on (box hull `rect`, 30 m wide, tone `muted`, with a cabin on top) floating in water. At the top left a `panel`: "must push aside 50,000 t of water", then "river: 50,000 m³ → 8.33 m deep" or "sea: 48,544 m³ → 8.09 m deep". On the right, a close-up of the depth marks on the hull side ("7.8 m" to "8.6 m", 250 units per metre) with the water line. A `toggle` chooses the water.

**Body:**

A cargo ship of 50,000 tonnes sails from Kolkata down the river into the Bay of Bengal. Its hull is about 200 m long and 30 m wide. In river water (1000 kg/m³) it must push aside 50,000 m³, so it sits $50{,}000 \div 6000 = 8.33$ m deep.

Sea water is denser, 1030 kg/m³. Now 50,000,000 ÷ 1030 = 48,544 m³ is enough, so the ship sits 8.09 m deep: it <b>rises by about 24 cm</b>. Same ship, same upthrust, less volume.

**Callout (tip):** Ships carry load-line marks (Plimsoll lines) showing how deep they may safely sit in fresh water and in sea water.

**Changes:** `− tank` · `+ cargo ship and its depth marks` · `+ river or sea toggle`

**Metrics:** W = 4.9 × 10⁸ N · U = 4.9 × 10⁸ N · disp = 50,000 m³ (sea: 48,544 m³)

**Interaction:** `toggle`: "River water" (starts here), "Sea water". The ship, the water line in the close-up and the panel update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The tank with the pine block floating half under, beside a `panel` of rules.

**Body:**

- <b>Upthrust</b> is the upward push of a liquid. It is the weight an object seems to lose: 12.7 − 7.8 = 4.9 N.
- It comes from pressure: the bottom is deeper than the top, so it is pushed harder.
- <b>Archimedes' principle:</b> upthrust = weight of the liquid pushed aside, $U = \rho g V$.
- Fully under, it doesn't depend on depth or on what the object is made of.
- A floating object sinks until the liquid it pushes aside weighs as much as it does. Ships are shaped to push aside a lot of water.

**Callout (next):** Next: Pascal's law. Squeeze a liquid in one place and the pressure spreads everywhere, which lets one hand lift a car.

**Changes:** `− ship` · `+ pine block in the tank` · `+ recap card`

**Metrics:** W = 2.45 N · U = 2.45 N · disp = 250 cm³

## Recap

- Upthrust = weight in air − weight in liquid.
- It comes from the pressure difference between bottom and top.
- Archimedes: upthrust = weight of liquid displaced, $U = \rho g V$.
- Floats when the displaced liquid can weigh as much as the object.
- Denser liquid, less volume needed: ships rise in sea water.

## Practice

1. A potato weighs 2.0 N in air and 0.4 N hanging in water. What is the upthrust on it? — **Answer:** 1.6 N — _Why:_ upthrust = 2.0 − 0.4 = 1.6 N.
2. A stone of volume 200 cm³ is completely under water. What is the upthrust? — **Answer:** 1.96 N — _Why:_ 200 cm³ = 0.0002 m³; $U = 1000 \times 9.8 \times 0.0002 = 1.96$ N.
3. A 3 kg wooden log floats in a pond. What is the upthrust on it, and how much water does it push aside? — **Answer:** 29.4 N; 3 kg of water, which is 3000 cm³ (0.003 m³) — _Why:_ floating, upthrust = weight $= 3 \times 9.8 = 29.4$ N, and that is the weight of 3 kg of water.
4. Why does a 1 kg steel ball sink while a 1 kg steel bowl floats? — **Answer:** the bowl can push aside more than 1 kg of water — _Why:_ the ball is only 127 cm³, so at most 1.24 N of upthrust; the bowl's shape takes up much more space and can push aside 1000 cm³, 9.8 N.
5. A river barge with a box-shaped hull 10 m long and 4 m wide has a mass of 20,000 kg. How deep does it sit in river water? How much deeper after 6000 kg of rice is loaded? — **Answer:** 0.5 m; 15 cm deeper (0.65 m) — _Why:_ it must push aside 20 m³ of water, and $20 \div 40 = 0.5$ m; loaded, 26 m³, and $26 \div 40 = 0.65$ m.

## Visuals needed

- Tank of water: open `polygon` outline and a pale blue `rect`, as in `mass-volume-density`.
- Spring balance: a `rect` body with a `polygon` scale of ticks, `text` numbers and a red pointer `segment`, hung on a string `segment` that changes length.
- `force` (future kit `physics-2d`): the water's pushes on each face (arrow heads on the face), weight, upthrust and the floor's push in a small free-body diagram. Until then: `segment` with an arrow head + `text`.
- Steel lump, bowl, blocks and ship: `rect` and `polygon`.
- Depth-mark close-up: a `rect` hull side, `segment` ticks, `text` numbers and a blue water `rect`.
- `panel` and `table`: the measurements, working and recap.

## Next up

`pascals-law`: here pressure came from the water's own weight; next you squeeze a liquid yourself and see the extra pressure reach every part of it.
