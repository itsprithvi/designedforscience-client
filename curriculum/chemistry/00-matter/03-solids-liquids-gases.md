---
id: solids-liquids-gases
module: 00-matter
title: Solids, liquids and gases
summary: A steel block keeps its shape, water takes the shape of its glass, and air fills any room. Same kind of particles, three ways to behave.
level: beginner
minutes: 8
requires: [particles-everywhere]
curricula: [CBSE 9, ICSE 6, TN 6, IGCSE]
---

# Solids, liquids and gases

## Why this matters

Tip a steel block, a glass of water and a jar of air into bigger containers. The block stays a block, the water spreads over the floor of the container, and the air fills every corner. Why do they behave so differently, when all of them are made of particles?

## Goals

1. Describe how particles are arranged and move in a solid, a liquid and a gas (ticks at step 2)
2. Explain shape, volume and squashing from the particle arrangement (ticks at step 3)
3. Work out how much of the air is empty space (ticks at step 5)
4. Show that a gas has mass (ticks at step 6)

## Misconceptions this lesson fixes

- **Sand is a liquid because it pours** → every grain is a tiny solid with its own shape; a heap of sand stands up in a cone (step 4).
- **Particles in a solid are perfectly still** → they vibrate on the spot all the time (step 2).
- **A gas weighs nothing** → pumping air into a football makes it heavier: about 0.5 g for each stroke (step 6).

## Metrics (HUD)

| key    | label         | meaning                                        |
| ------ | ------------- | ---------------------------------------------- |
| shape  | Own shape?    | does it keep its shape in any container?       |
| volume | Fixed volume? | does it keep the same volume in any container? |
| squash | Squashes?     | can you squash it into a smaller space?        |
| air    | Air pumped in | mass of air pumped into the football           |

Checked values (python3): liquid nitrogen, 0.807 g/cm³, turns into gas that takes up about 692 times the space at room temperature (24 000 cm³ ÷ (28 ÷ 0.807) cm³); the usual figure is "about 700 times". A 28 × 25 grid has 700 squares. 1 L of air at room temperature has a mass of about 1.2 g; one pump stroke pushes in about 0.4 L, so 0.4 × 1.2 = 0.48 ≈ 0.5 g; 10 strokes ≈ 5 g. A classroom 8 m × 6 m × 3 m holds 144 m³ of air: 144 × 1.2 kg = 173 kg ≈ 170 kg. Practice 5: 20 × 0.5 g = 10 g; 10 ÷ 1.2 = 8.3 L.

## Storyboard

### Step 1 · Tip them out · problem

**Title:** What happens in a bigger container?

**Scene:** Three gas `glass` jars in a row (bases at x 160, 400, 640; y 200): a steel block (`rect`, grey) in the first, water (blue, half full) in the second, air (very faint grey, full, with a lid) in the third, labelled "Steel block", "Water" and "Air" beside them. Under each, a down arrow `segment` to a wide empty `glass` beaker (bases y 390, 160 × 110) with a big "?" (tone `unknown`) inside.

**Body:**

Move a steel block, some water and some air into wide, empty containers. Picture what each one does.

The block, the water and the air are all made of tiny moving particles. Yet you already know they won't behave the same. <b>What is different about their particles?</b>

**Callout (concept):** Solid, liquid and gas are the three states of matter. Matter means any stuff that has mass and takes up space.

**Changes:** `+ three jars: steel, water, air` · `+ three empty containers with a "?"`

**Metrics:** shape = ? · volume = ? · squash = ? · air = ?

### Step 2 · Three states · explore

**Title:** Same idea, three arrangements

**Scene:** The jars go. Left: one `glass` beaker (base (170, 360), 160 × 200). Middle: a `particleBox` (x 300–520, y 100–340, 24 particles, r 11) with the state name above it and a lid for the gas. Right: a `panel` (x 550, w 220) with four short facts. A toggle picks the state:

- **Solid:** a grey block (`rect`) stands in the beaker; the particles sit in a neat block (heat 0). Panel "Solid": "Fixed places", "Vibrate on the spot", "Own shape", "Own volume".
- **Liquid:** the beaker is 40 % full of blue water; the particles touch but are jumbled across the floor (heat 1). Panel "Liquid": "Touching", "Slide past each other", "Shape of container", "Own volume".
- **Gas:** the beaker is filled with faint grey; the particles are spread through the whole box with motion lines (heat 2). Panel "Gas": "Far apart", "Fly about and bounce", "Fills its container", "Squashes easily".

**Body:**

Switch between solid, liquid and gas. In a <b>solid</b>, particles are packed in fixed places. In a <b>liquid</b>, they still touch but slide past each other. In a <b>gas</b>, they are far apart and fly about in every direction.

The particles themselves are the same size in every state. Only their <b>arrangement and movement</b> change.

**Callout (warn):** Particles in a solid are never still. They vibrate on the spot all the time. A solid keeps its shape because each particle stays in its own place.

**Changes:** `− jars` · `+ one container and one particle box` · `+ switch: solid, liquid, gas`

**Metrics:** shape = yes · volume = yes · squash = hardly (liquid: no · yes · hardly; gas: no · no · yes) · air = ?

**Interaction:** `toggle`: "Solid" / "Liquid" / "Gas". The particles slide to their new places; the container, the panel and the metrics change.

### Step 3 · Why they behave so · derive

**Title:** The arrangement explains everything

**Scene:** The container, box and panel go. A `table` (x 75, y 110, columns 110 / 250 / 290) with header "State", "Particles", "So it…" and rows: "Solid" / "packed in fixed places" / "keeps its shape and volume"; "Liquid" / "touching, free to slide" / "flows, keeps its volume"; "Gas" / "far apart, flying about" / "fills any space, squashes". Under it: `text` "Particles pull on their neighbours: strongly in a solid, weakly in a gas".

**Body:**

Each property follows from the picture. Particles that can't move past each other keep a <b>fixed shape</b>. Particles that already touch can't be pushed closer, so they keep a <b>fixed volume</b>.

Liquid particles touch but can slide, so a liquid flows into the shape of its container but keeps its volume. Gas particles have empty space between them and fly off in all directions, so a gas spreads out and can be squashed.

**Callout (insight):** Particles attract each other when they are close. In a solid the pull holds them in place; in a gas they move too fast and are too far apart for it to hold them.

**Changes:** `− container, box and panel` · `+ table: particles → properties` · `+ note on attraction`

**Metrics:** shape = solid only · volume = solid, liquid · squash = gas only · air = ?

### Step 4 · Is sand a liquid? · predict

**Title:** Sand pours. Is it a liquid?

**Scene:** The table goes. Left: a `glass` beaker (base (190, 340)) half full of sand (`solid`, sandy yellow), labelled "sand takes its jar's shape". Right: a heap of sand (`polygon` cone, base x 450–710 at y 340, top at y 210), labelled "poured on a table". After the reveal: a magnifier `circle` (centre (590, 120), r 66) above the heap with a dashed zoom line from the heap's tip, holding one grain drawn as a neat block of 12 `counter`s; to its left the label "one grain:" / "particles in fixed places".

**Body:**

Sand pours from a bag, and in a jar it takes the shape of the jar, a bit like water. So is sand a liquid?

After the reveal:

Sand is a <b>solid</b>. Each grain is a tiny solid with its own shape: its particles are held in fixed places. Only the grains slide past each other.

Pour water on a table and it spreads flat. Pour sand and it stands up in a heap. A liquid can't do that.

**Changes:** `− table` · `+ a jar of sand` · `+ a heap of sand` · `~ (after you answer) a close-up of one grain`

**Metrics:** shape = solid only · volume = solid, liquid · squash = gas only · air = ?

**Interaction:** `predict`: "Sand pours and takes the shape of its jar. Sand is…" Choices: (a) "a liquid, because it pours" (b) "a solid: each grain keeps its own shape" ✔ (c) "a gas, because it spreads out" (d) "a fourth state of matter". Hint for (a): "Look at the heap: water would spread flat. Think about one single grain." Hint for (c): "Sand doesn't fill the whole jar or float up into the air. It sits at the bottom." Hint for (d): "Zoom in on one grain: it is hard and keeps its shape. That is a state you already know."

### Step 5 · Room in a gas · derive

**Title:** Air is about 1/700 particles, the rest empty space

**Scene:** The sand goes. Left: a `grid` of 28 × 25 small squares (cell 11, top-left (50, 90)) with one square shaded (tone `given`); `text` "700 squares" above it. Under the grid: "One square: the space the particles really fill". Right: a `panel` (x 400, w 370) titled "Squash a gas": "Liquid nitrogen boils into a gas", "The gas takes about 700 × the space", "So particles fill about 1/700 of a gas", "The rest is empty space" (highlighted).

**Body:**

Air is mostly nitrogen. Cool nitrogen enough and it becomes a liquid, with its particles touching. Let that liquid boil at room temperature and the gas takes up <b>about 700 times</b> the space.

The particles are the same; only the gaps grew. So in a gas, the particles themselves fill about 1 square in 700. The rest is empty space, which is why a gas squashes so easily.

**Callout (warn):** Between gas particles there is nothing at all, not even air. Air is the particles.

**Changes:** `− sand` · `+ a grid of 700 squares, one shaded` · `+ panel: liquid to gas`

**Metrics:** shape = solid only · volume = solid, liquid · squash = gas: about 700 × · air = ?

### Step 6 · Air has mass · explore

**Title:** Pump up a football and weigh it

**Scene:** The grid and panel go. Left: a football (`circle`, r 80, centre (260, 222), with a pentagon patch) resting on a kitchen scale (`rect` body x 150–370, y 305–350) with a display `text` on the scale. Right: a hand pump (`rect` barrel and `segment` handle and hose) joined to the ball. Under the pump: `text` "Strokes: 0". A slider counts pump strokes 0–10; the display rises from 420.0 g by 0.5 g per stroke.

**Body:**

Weigh a soft football, then pump air into it. Drag the slider. Each stroke pushes in about 0.4 litres of air, and the scale goes up by about <b>0.5 g</b>.

Ten strokes add about 5 g. The ball hardly changes size, so the only new thing inside is air. <b>Gases have mass</b>, just like solids and liquids.

**Callout (insight):** 1 litre of air has a mass of about 1.2 g. The air in a classroom 8 m × 6 m × 3 m has a mass of about 170 kg, more than two adults.

**Changes:** `− grid and panel` · `+ a football on a scale` · `+ a pump and a strokes slider`

**Metrics:** shape = solid only · volume = solid, liquid · squash = gas only · air = 0 g (live: 0.5 g per stroke, up to 5.0 g)

**Interaction:** `slider`: "Pump strokes", 0–10 (starts at 0). The scale display, the strokes label and the `air` metric update.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The ball and scale go. Three small `particleBox`es side by side (x 50, 300, 550; y 110; 200 × 170): solid (heat 0), liquid (heat 1), gas (heat 2, lid, motion lines). Under each: the state name and "keeps shape and volume", "keeps volume, flows", "fills any space". Bottom: `text` "Same particles. Only the arrangement and movement change."

**Body:**

- <b>Solid:</b> particles packed in fixed places, vibrating. Keeps its shape and volume.
- <b>Liquid:</b> particles touching but free to slide. Flows, keeps its volume.
- <b>Gas:</b> particles far apart, flying about. Fills any container and squashes easily: about 700 times more room than in the liquid.
- Every state has mass, even a gas.

**Callout (next):** Next: what happens to the particles when ice melts, water boils and steam condenses?

**Changes:** `− football and scale` · `+ the three states side by side`

**Metrics:** shape = solid only · volume = solid, liquid · squash = gas only · air = 5.0 g

## Recap

- Solid: particles packed in fixed places and vibrating; it keeps its shape and volume.
- Liquid: particles touching but free to slide; it flows and keeps its volume.
- Gas: particles far apart and flying about; it fills its container and can be squashed.
- In a gas, particles fill only about 1/700 of the space.
- Gases have mass: 1 litre of air is about 1.2 g.

## Practice

1. Which state flows but keeps its volume? — **Answer:** a liquid — _Why:_ its particles touch, so it can't be squeezed, but they slide past each other, so it flows.
2. Why can you squash a gas but hardly squash a solid? — **Answer:** a gas has empty space between its particles; a solid's particles already touch — _Why:_ squashing only removes empty space.
3. Honey pours slowly and settles flat at the bottom of a jar. Is it a solid or a liquid? — **Answer:** a liquid — _Why:_ it flows and takes the shape of its container while keeping its volume; slow flowing is still flowing.
4. A 700 mL bottle of air is squashed until all its particles touch. About how much space would they fill? — **Answer:** about 1 mL — _Why:_ in a gas the particles fill about 1/700 of the space, and 700 ÷ 700 = 1.
5. Each pump stroke adds about 0.5 g of air. How much mass do 20 strokes add, and about how many litres of air is that, if 1 L of air is 1.2 g? — **Answer:** 10 g, about 8 L — _Why:_ 20 × 0.5 g = 10 g, and 10 ÷ 1.2 ≈ 8.3 L.

## Visuals needed

- `glass`: gas jars and beakers (steel block drawn as a `rect`, water fill, faint grey "air" fill), sand as the `solid` layer.
- `particleBox`: 24 particles tweening between heat 0, 1 and 2 (lid and motion lines for the gas); three small boxes for the recap.
- `table`: particles → properties.
- `grid`: 28 × 25 with one shaded square.
- `circle`, `rect`, `segment`, `counter`: the football, scale, pump, sand heap and the magnified grain.

## Next up

`changes-of-state`: heat the particles and they break free of their places: melting, boiling, condensing and freezing.
