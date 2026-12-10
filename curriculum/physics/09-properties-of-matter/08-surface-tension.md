---
id: surface-tension
module: 09-properties-of-matter
title: 'Surface tension: why drops are round'
summary: Steel is nearly 8 times as dense as water, yet a steel needle can lie on water without sinking. One drop of soap and it sinks. Find the stretched skin on every liquid.
level: intermediate
minutes: 10
requires: [fluid-pressure, particle-model]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Surface tension: why drops are round

## Why this matters

Pond skaters walk on water, small drops roll up into balls, and water climbs up a paper towel all by itself. A steel needle laid gently on water floats, even though steel is far denser than water. All of these come from one thing: the surface of a liquid pulls on itself like a stretched skin. This lesson shows where that pull comes from and how strong it is.

## Goals

1. Explain surface tension with the particle model (ticks at step 2)
2. Explain why small drops are spheres (ticks at step 3)
3. Find surface tension as force per metre of edge, $\gamma = F \div L$ (ticks at step 5)
4. Work out whether the surface can hold up a needle (ticks at step 6)
5. See how detergent lowers surface tension (ticks at step 7)
6. Find how high water climbs in a thin tube (ticks at step 8)

## Misconceptions this lesson fixes

- **Raindrops are teardrop-shaped** → small drops are spheres; big ones are flattened underneath, never pointed (step 3).
- **The surface is like a rubber sheet: stretch it more and it pulls harder** → a soap film pulls with the same force however far you pull it out (step 4).
- **Anything denser than water must sink** → a steel needle is held up by the surface, which can pull with up to 5.84 mN on a 2.4 mN needle (step 6).
- **Soap makes water "wetter" by adding something sticky** → it lowers the surface tension, from 0.073 to about 0.025 N/m, so water spreads and the needle sinks (step 7).

## Metrics (HUD)

| key   | label           | meaning                                           |
| ----- | --------------- | ------------------------------------------------- |
| gamma | Surface tension | pull of the surface on each metre of edge, in N/m |
| F     | Surface pull    | the total pull of the surface                     |
| W     | Weight          | the weight the surface must hold up               |
| h     | Capillary rise  | how high water climbs in a thin glass tube        |

Checked numbers (python3), $g = 9.8$ m/s², water 1000 kg/m³, steel 7800 kg/m³ (7.8 times water). Surface tension: clean water 0.073 N/m (at 20 °C), soapy water about 0.025 N/m. Cube of 1 cm³: area 6 cm²; sphere of 1 cm³: $r = 0.620$ cm, area $4\pi r^2 = 4.84$ cm². Film on a wire $L$ cm long: $F = 2 \times 0.025 \times L$: 2 cm → 1 mN, 5 cm → 2.5 mN, 10 cm → 5 mN; $\gamma = 0.0025 \div (2 \times 0.05) = 0.025$ N/m. Needle 4 cm long, 1 mm thick: volume $\pi \times 0.0005^2 \times 0.04 = 3.14 \times 10^{-8}$ m³; mass 0.245 g; weight 2.40 mN; edge $2 \times 0.04 = 0.08$ m; most lift $0.073 \times 0.08 = 5.84$ mN (2.4 times the weight); soapy $0.025 \times 0.08 = 2.0$ mN < 2.4 mN. (Upthrust on the whole needle would be only 0.31 mN; we ignore it.) Capillary rise $h = 2\gamma \div \rho g r$: radius 0.25, 0.5, 0.75, 1 mm → 5.96, 2.98, 1.99, 1.49 cm; rim pull $\gamma \times 2\pi r$ = 0.115, 0.229, 0.344, 0.459 mN, equal to the column's weight. Scene scales: needle 50 units per cm; film 25 units per cm, force arrows 20 units per mN; capillary 30 units per cm of rise, tube 20 units per mm of radius.

## Storyboard

### Step 1 · A floating needle · problem

**Title:** Why doesn't the steel needle sink?

**Scene:** Left: a dish of water seen from the side (`rect`, pale blue, x 40–460, y 240–410) with its surface (`polygon`, open) dipping slightly under a steel needle (`rect`, x 150–350, about y 238–246, tone `ink`) lying on it. Above: "steel needle, 4 cm long". Right: a `table` "| density", "steel | 7800 kg/m³", "water | 1000 kg/m³", and under it "Why doesn't it sink?" in tone `unknown`.

**Body:**

Lay a steel sewing needle very gently on still water. It stays on top, resting in a tiny dip in the surface.

Steel is 7.8 times as dense as water, so a needle should sink, and it does if you push it under. <b>What holds it up on the surface?</b>

**Changes:** `+ dish of water with a needle on it` · `+ densities` · `+ the question`

**Metrics:** gamma = ? · F = ? · W = 2.4 mN · h = —

### Step 2 · Pulled inwards · explore

**Title:** The particles at the surface are pulled inwards

**Scene:** The dish and table go. Left: water seen through a magnifier: a pale blue `rect` (x 80–440, y 150–380) packed with water particles (`counter`s, radius 13, 32 units apart), "air" above it. One particle is picked out (tone `accent`) with short pull arrows (`segment`s) towards its neighbours. Right: two lines of text and, for the surface particle, a net-pull arrow pointing down (tone `result`).

- **Inside:** the particle at (260, 294) has eight arrows, all the same length, in every direction; text "inside: pulled equally every way", "net pull: none".
- **At the surface:** the particle at (260, 166) has arrows sideways and downwards only; text "at the surface: nothing pulls it up", "net pull: inwards".

**Body:**

The particles of a liquid pull on their neighbours; that is what holds a liquid together. A particle deep inside is pulled <b>equally in every direction</b>, so the pulls cancel.

Switch to a particle at the surface. There is almost nothing above it, so it is pulled only sideways and down: <b>inwards</b>. The surface particles pull tight on each other, and the surface behaves like a stretched skin. This is <b>surface tension</b>.

**Changes:** `− dish and table` · `+ magnified water particles` · `+ inside / surface chooser`

**Metrics:** gamma = ? · F = ? · W = 2.4 mN · h = —

**Interaction:** `toggle`: "Inside" (starts here), "At the surface". The picked-out particle, its arrows, the text and the net arrow update.

### Step 3 · The shape of a drop · predict

**Title:** What shape is a falling raindrop?

**Scene:** The particles go. A small raindrop, falling, shown as a big "?" (tone `unknown`) at (250, 230), with the caption "a small raindrop, falling" above it. After the reveal: the "?" becomes a sphere (`circle`, pale blue, radius 50) labelled "sphere: 4.84 cm²"; beside it a cube's side view (`rect`, 80 × 80, tone `muted`) labelled "cube: 6 cm²"; above both "same volume: 1 cm³".

**Body:**

Drawings and emoji often show raindrops with a point on top. What shape is a small raindrop really, as it falls?

After the reveal:

A small raindrop is a <b>sphere</b>. Its surface pulls inwards everywhere and squeezes the water into the shape with the <b>smallest surface</b> for its volume.

Compare shapes of the same volume, 1 cm³: a cube has 6 cm² of surface, a sphere only 4.84 cm².

**Callout (warn):** Real raindrops are never teardrops. Small ones are spheres; big ones get flattened underneath by the air, like a bun.

**Changes:** `− particles` · `+ a falling raindrop: shape unknown` · `~ (after you answer) sphere and cube compared`

**Metrics:** gamma = ? · F = ? · W = 2.4 mN · h = —

**Interaction:** `predict`: "A small raindrop, as it falls, is shaped like…" Choices: (a) "a teardrop, pointed at the top" (b) "a sphere" ✔ (c) "a flat disc, squashed by the air". Hint for (a): "That's how drops are drawn, but photos of falling drops show no point. Which shape has the least surface?" Hint for (c): "Only big drops get flattened a little by the air. In a small drop the surface pull wins."

### Step 4 · A soap film · explore

**Title:** A soap film pulls on a wire

**Scene:** The drop and cube go. Left: a U-shaped wire frame (`polygon`, open) with its closed end at x 60, rails along y 140 and $140 + 25L$, and a sliding wire (`segment`, tone `ink`, thick) across it at $x = 60 + 25 \times$ (film length). The soap film between them is a pale `rect` (tone `teal`). A pull arrow (`segment`, tone `accent`, 20 units per mN) holds the sliding wire. Labels: "$L$ = 5 cm" beside the sliding wire; the force on the arrow. Right: `axes` (x 500–760, y 70–330): wire length 0–10 cm across, force 0–5 mN up, with a straight line through the origin and a `point` for the current wire. A readout under it: "L = 5 cm: F = 2.5 mN".

**Body:**

Dip a wire frame in soapy water to make a film, and hold the sliding wire with a force meter. The film pulls the wire in, like a stretched skin.

Change the wire's length $L$: the force grows in proportion, <b>0.5 mN for every 1 cm</b> of wire. Now change how far the film is pulled out. The force <b>doesn't change</b> at all.

**Callout (warn):** A liquid surface is not a rubber sheet. Pull a film out further and new particles move up into the surface, so its pull stays the same. A rubber sheet would pull harder.

**Changes:** `− raindrop and cube` · `+ wire frame with a soap film` · `+ graph of force against wire length` · `+ two sliders`

**Metrics:** gamma = ? · F = 2.5 mN · W = — · h = — (live: L = 2 cm → 1 mN; L = 10 cm → 5 mN; film length changes nothing)

**Interaction:** `slider` (two controls): wire length $L$, 2–10 cm in steps of 1 cm (starts at 5 cm); film length, 4–12 cm in steps of 2 cm (starts at 8 cm). The frame, film, sliding wire, arrow, graph point, readout and the "F" metric update; the force depends only on $L$.

### Step 5 · Force per metre · derive

**Title:** Surface tension: $\gamma = F \div 2L$

**Scene:** The sliders go; the frame stays at $L$ = 5 cm, film 8 cm long. The graph goes. On the right a `panel` "Surface tension $\gamma$": "a film has 2 surfaces", "$F = 2\gamma L$", "$\gamma = \dfrac{F}{2L} = \dfrac{0.0025}{2 \times 0.05}$", "$\gamma = 0.025$ N/m (soapy water)", "clean water: $\gamma = 0.073$ N/m".

**Body:**

<b>Surface tension</b> $\gamma$ (gamma) is the pull of a surface on each metre of its edge: $\gamma = F \div \text{length}$, in N/m.

A film is thin, but it has <b>two surfaces</b>, front and back, so $2L$ of surface edge pulls on the wire: $F = 2\gamma L$. Here $\gamma = 0.0025 \div 0.10 = 0.025$ N/m for soapy water. Clean water is stronger: 0.073 N/m at 20 °C.

**Callout (concept):** N/m is the same as J/m²: surface tension is also the energy needed to make each square metre of new surface.

**Changes:** `− sliders and graph` · `+ surface tension working`

**Metrics:** gamma = 0.025 N/m · F = 2.5 mN · W = — · h = —

### Step 6 · Can it hold the needle? · technique

**Title:** The needle, by numbers

**Scene:** The frame goes. Left: the needle seen end-on: a small `circle` (radius 10, tone `ink`) at (250, 250) in a dip of the water surface (`polygon`, open) that curves down to it from both sides. On each side a surface-pull arrow (tone `teal`) slants up along the surface from the needle; a weight arrow (tone `accent`) points down. Labels "surface pull", "weight 2.4 mN". On the right a `panel` "Can the surface hold it?": "needle: 0.245 g, weight 2.4 mN", "edge: $2 \times 4\ \text{cm} = 0.08$ m", "most lift: $0.073 \times 0.08 = 5.84$ mN", "5.84 mN > 2.4 mN: it floats".

**Body:**

The needle is 4 cm long and 1 mm thick, with a mass of 0.245 g, so it weighs 2.4 mN. The water surface touches it along both sides: $2 \times 4 = 8$ cm of edge.

Each metre of edge can pull with up to 0.073 N, so the surface can lift up to $0.073 \times 0.08 = 0.00584$ N = <b>5.84 mN</b>, more than twice the needle's weight. The surface dips under the needle until its slanting pull holds it up.

**Changes:** `− frame and film` · `+ needle end-on in its dip, with forces` · `+ working`

**Metrics:** gamma = 0.073 N/m · F = 5.84 mN · W = 2.4 mN · h = —

### Step 7 · Add a drop of soap · explore

**Title:** Detergent weakens the skin

**Scene:** As step 6, but the panel goes; a `toggle` picks the water. Right: text "most lift: 5.84 mN", "weight: 2.4 mN", "it floats" (tone `result`).

- **Clean water:** as step 6.
- **With detergent:** the surface is flat; the needle has sunk to the bottom of the dish (at y 400), with "it sinks" (tone `error`); text "most lift: 2.0 mN".

**Body:**

Add one drop of washing-up liquid to the water. Detergent lowers the surface tension to about 0.025 N/m.

Now the most the surface can lift is $0.025 \times 0.08 = 0.002$ N = <b>2.0 mN</b>, less than the needle's 2.4 mN. The needle breaks through and sinks.

**Callout (tip):** This is why detergent helps wash clothes: with a weaker surface, water doesn't sit in drops on the cloth but spreads and soaks in.

**Changes:** `− the working` · `+ clean water or detergent chooser`

**Metrics:** gamma = 0.073 N/m · F = 5.84 mN · W = 2.4 mN · h = — (live, detergent: 0.025 N/m · 2.0 mN)

**Interaction:** `toggle`: "Clean water" (starts here), "With detergent". The needle, the surface, the text and the metrics update.

### Step 8 · Water climbs a tube · derive

**Title:** Capillary rise: $h = 2\gamma \div \rho g r$

**Scene:** The dish goes. Left: a beaker of water (`rect`, pale blue, x 60–440, y 330–410) with a thin glass tube (two `segment`s, 20 units per mm of radius) standing in it at x 250, from y 110 down into the water. Water stands in the tube to $h$ above the beaker's surface (30 units per cm), with a bracket and the label "h = 2.98 cm". On the right a `panel` "Why it climbs": "pull up: $\gamma \times 2\pi r$", "weight: $\rho \times \pi r^2 h \times g$", "$h = \dfrac{2\gamma}{\rho g r}$", "r = 0.5 mm: h = 2.98 cm".

**Body:**

Stand a thin glass tube in water: the water <b>climbs up inside it</b>. Water sticks to clean glass, and the surface pulls up all the way round the rim, with $\gamma$ on each metre: a pull of $\gamma \times 2\pi r$.

The column rises until its weight, $\rho \times \pi r^2 h \times g$, equals that pull. So $h = \dfrac{2\gamma}{\rho g r}$. Change the tube: <b>half the radius, twice the height</b>. This is <b>capillary rise</b>.

**Callout (concept):** Paper towels and the cotton wick in a diya lift liquid this way, and it helps water up the thin tubes in plant stems (tall plants also need other effects). Mercury does the opposite: it doesn't stick to glass, so it sinks in a thin tube.

**Changes:** `− dish and needle` · `+ beaker with a thin glass tube` · `+ working` · `+ tube radius slider`

**Metrics:** gamma = 0.073 N/m · F = 0.23 mN · W = 0.23 mN · h = 2.98 cm (live: 0.25 mm → 0.11 mN, 5.96 cm; 1 mm → 0.46 mN, 1.49 cm)

**Interaction:** `slider`: tube radius, 0.25–1 mm in steps of 0.25 mm (starts at 0.5 mm). The tube, the water column, its bracket and label, the last panel line and the metrics update ("Surface pull" and "Weight" show the rim's pull and the column's weight, always equal).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The tube in the beaker (0.5 mm, 2.98 cm) on the left, beside a `panel` of rules.

**Body:**

- Particles at a surface are pulled <b>inwards</b>, so the surface acts like a stretched skin: <b>surface tension</b>.
- The surface pulls itself as small as it can, so small drops are <b>spheres</b>.
- $\gamma$ = pull per metre of edge, in N/m: 0.073 N/m for clean water. A film has two surfaces: $F = 2\gamma L$.
- The pull doesn't grow when a surface is stretched; detergent makes it weaker.
- Capillary rise: $h = \dfrac{2\gamma}{\rho g r}$. Thinner tube, higher water.

**Callout (next):** Next module: thermodynamics, starting with what "the same temperature" really means.

**Changes:** `− the working` · `+ recap card`

**Metrics:** gamma = 0.073 N/m · F = 0.23 mN · W = 0.23 mN · h = 2.98 cm

## Recap

- Surface particles are pulled inwards: the surface acts like a stretched skin.
- Small drops are spheres: the least surface for their volume.
- $\gamma = F \div L$ (N/m); a film has two surfaces, $F = 2\gamma L$.
- Detergent lowers $\gamma$; capillary rise $h = 2\gamma \div \rho g r$.

## Practice

1. A soap film ($\gamma = 0.025$ N/m) fills a frame with a sliding wire 10 cm long. What force does the film exert on the wire? — **Answer:** 5 mN — _Why:_ $F = 2\gamma L = 2 \times 0.025 \times 0.1 = 0.005$ N.
2. A film on a 4 cm wire pulls it with 3.2 mN. What is the liquid's surface tension? — **Answer:** 0.04 N/m — _Why:_ $\gamma = F \div 2L = 0.0032 \div 0.08 = 0.04$ N/m.
3. How high does water ($\gamma = 0.073$ N/m) climb in a clean glass tube of radius 0.2 mm? — **Answer:** about 7.4 cm — _Why:_ $h = 2 \times 0.073 \div (1000 \times 9.8 \times 0.0002) = 0.0745$ m.
4. A tube of radius 0.5 mm lifts water 2.98 cm. How high does a tube of radius 1 mm lift it? — **Answer:** 1.49 cm — _Why:_ $h$ goes as $1 \div r$, so twice the radius gives half the height.
5. A pond skater of mass 10 mg stands on six legs, each touching the water along 5 mm on both sides. What is the most the surface can lift, and how does it compare with its weight? — **Answer:** 4.38 mN, about 45 times its weight — _Why:_ edge $= 6 \times 2 \times 0.005 = 0.06$ m; $0.073 \times 0.06 = 0.00438$ N; weight $= 0.00001 \times 9.8 = 0.000098$ N.

## Visuals needed

- `particles` (magnified liquid): `counter`s in a packed grid with pull arrows from one particle to its neighbours.
- Water surface with a dip: an open `polygon`; the needle as a `rect` (side view) or `circle` (end-on), with slanting `segment` force arrows.
- Soap-film frame: an open `polygon` U-frame, a sliding wire `segment`, a pale `rect` film and a force arrow; `axes`, `plot`, `point` for force against wire length.
- Capillary tube: two `segment` walls in a beaker `rect`, a water column `rect` and a height bracket.
- `circle` and `rect` for the sphere and cube; `table` of densities; `panel`s for the working.

## Next up

`thermal-equilibrium`: the start of thermodynamics; what it means for two things to be at the same temperature, and why heat flows until they are.
