---
id: lenses
module: 05-waves-sound-light
title: 'Lenses: how a magnifying glass makes an image'
summary: The same magnifying glass makes a stamp look bigger, turns a far tree upside down and burns a spot of sunlight on paper. Follow two rays and see how.
level: beginner
minutes: 10
requires: [refraction]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Lenses: how a magnifying glass makes an image

## Why this matters

Hold a magnifying glass close to a stamp and the stamp looks bigger. Hold it at arm's length and the tree outside looks small and upside down. Hold it in the sunshine and it makes a tiny bright spot that can scorch paper. One piece of curved glass does all three. Cameras, projectors and your own eyes work the same way.

## Goals

1. Say what the focus and focal length of a converging lens are, and how a diverging lens differs (ticks at step 2)
2. Explain why a lens brings light to a point: each part bends light like a glass wedge (ticks at step 3)
3. Find an image with two rays: parallel then through F, and straight through the centre (ticks at step 4)
4. Tell real images from virtual ones, and know which object distances give which (ticks at step 7)

## Misconceptions this lesson fixes

- **A lens image is always the same size, or always bigger** → a far object gives a small image; the size depends on the distance (steps 4–5).
- **The image is always at the focus** → only light from very far away meets at F; a candle 15 cm away makes its image 30 cm away (step 5).
- **An object closer than F makes an upside-down image on the far side** → the rays spread and never meet there; you see an upright virtual image (step 6).
- **A virtual image is imaginary** → you can see it, but you can't catch it on a screen (step 7).
- **A magnifying glass always magnifies the right way up** → farther than F from the page, the letters turn upside down (step 7).

## Metrics (HUD)

| key  | label      | meaning                                                               |
| ---- | ---------- | --------------------------------------------------------------------- |
| obj  | Object     | distance from the lens to the object                                  |
| img  | Image      | distance from the lens to the image (which side, if not the far side) |
| size | Image size | image height ÷ object height                                          |
| kind | Image is   | real or virtual, upright or upside down                               |

Drawing scale: 8 scene units per cm along the axis, 20 scene units per cm up and down (heights are stretched so the object is visible; straight lines stay straight, so the rays still meet in the right place). Focal length 10 cm; the fatter lens in step 3 has 5 cm. Checked with python3, image distance $= \frac{u f}{u - f}$ for object distance $u$ (used only to place the image; the rays decide it in the lesson), size $= \frac{\text{image distance}}{u}$: $u = 15 \to 30$ cm, ×2; $u = 20 \to 20$ cm, ×1; $u = 25 \to 16.7$ cm, ×0.67; $u = 30 \to 15$ cm, ×0.5; $u = 40 \to 13.3$ cm, ×0.33. Magnifier $u = 5$ cm: $\frac{5 \times 10}{5 - 10} = -10$, so the image is 10 cm from the lens on the object's side, ×2 (stamp 2 cm → image 4 cm). Phone camera (practice 5), in mm: $\frac{3000 \times 5}{3000 - 5} = 5.008$ mm.

## Storyboard

### Step 1 · One lens, three jobs · problem

**Title:** One lens, three different pictures

**Scene:** A `table` on the left (x 30, header row): "Hold the lens… | You see…"; rows "close to a stamp | the stamp, bigger and upright", "at arm's length, facing a tree | the tree, small and upside down", "in sunshine, over paper | a tiny, bright, hot spot". On the right, a magnifying glass: a lens (`polygon`, blue, fill 0.25, x 680) with a handle (`segment`, thick) and the label "magnifying glass". Across the bottom: "How can one lens do all three?" (tone `unknown`).

**Body:**

Pick up a magnifying glass. Close to a stamp, the stamp looks bigger and the right way up. At arm's length, the tree outside the window looks small and <b>upside down</b>. In sunshine it makes a tiny, bright spot that can scorch paper.

The glass is the same every time. Only the distances change. <b>How can one lens do all three?</b>

**Changes:** `+ three things a magnifying glass does` · `+ magnifying glass`

**Metrics:** obj = ? · img = ? · size = ? · kind = ?

### Step 2 · Parallel light · explore

**Title:** Light meets at the focus

**Scene:** The table goes. A horizontal axis (`segment`, muted) through the middle of the stage at y 220. The lens moves to x 380 on the axis (height 220). Five parallel red rays of sunlight (`segment`s, given tone) come from the left at heights −80 to +80 and bend at the lens to meet at the focus F (`counter` dot) 10 cm behind it (x 460), labelled "F". A dimension line under the axis: "focal length $f$ = 10 cm". A `toggle` switches the lens:

- **Converging (thick middle):** as above.
- **Diverging (thin middle):** a lens that is thin in the middle and thick at the edges (`polygon`). The rays spread out after it; dashed lines carry them back to a focus F 10 cm in front of the lens (x 300): "they seem to come from F".

**Body:**

Sunlight arrives as parallel rays. A lens that is <b>thicker in the middle</b> bends them all towards one point, the <b>focus</b> F. That is the tiny bright spot that scorches paper. Its distance from the lens is the <b>focal length</b>, $f$: here 10 cm.

A lens that is <b>thinner in the middle</b> spreads parallel rays out, as if they came from a focus in front of it. Thick-middle lenses are <b>converging</b>; thin-middle lenses are <b>diverging</b>.

**Callout (tip):** Never look at the Sun through a lens. It focuses sunlight onto your eye in the same way as onto paper.

**Changes:** `− table` · `+ axis and lens` · `+ parallel rays meeting at F` · `+ switch: converging or diverging`

**Metrics:** obj = very far (the Sun) · img = 10 cm, at F · size = a tiny spot · kind = ? (diverging: img = none: rays spread from F · size = none)

**Interaction:** `toggle`: "Converging", "Diverging". The lens shape, the rays, the focus and the metrics switch.

### Step 3 · A stack of wedges · derive

**Title:** Why a lens brings light to a point

**Scene:** The converging lens with the five parallel rays meeting at F. At the bottom left, a small glass wedge (`polygon`, triangle, blue) with a red ray bending towards its thick end, labelled "a wedge bends light towards its thick end". A label across the top: "steep wedges at the edges, nearly flat in the middle". A `toggle`: **This lens** ($f$ = 10 cm) and **A fatter lens** (thickness doubled; the rays meet at F 5 cm behind it, x 420).

**Body:**

Look at a lens edge-on. Near the middle its two faces are almost parallel, like a window, so light goes nearly straight through. Near the top and bottom, the faces slope steeply, like a wedge.

A glass wedge bends light towards its thick end, and a steeper wedge bends it more. So the farther a ray is from the middle, the more it bends, and all the rays <b>meet at one point</b>.

Switch to a fatter lens. Its faces slope more steeply everywhere, so it bends light more and the focus moves closer: $f = 5$ cm. <b>Fatter lens, shorter focal length.</b>

**Changes:** `− diverging lens` · `+ glass wedge` · `+ switch: this lens or a fatter lens`

**Metrics:** obj = very far (the Sun) · img = 10 cm, at F · size = a tiny spot · kind = ? (fatter lens: img = 5 cm, at F)

**Interaction:** `toggle`: "This lens", "A fatter lens". The lens thickness, the rays, F and the metrics switch.

### Step 4 · Two rays · technique

**Title:** Find the image with two rays

**Scene:** The wedge goes; back to the $f$ = 10 cm lens. F marked on both sides (x 300 and 460) and 2F (twice the focal length) on both sides (x 220 and 540). A candle flame drawn as an upright arrow (`segment`, accent) 2 cm tall at 30 cm from the lens (x 140), labelled "candle". **Ray 1** (given tone, labelled "ray 1") goes parallel to the axis to the lens, then through F. **Ray 2** (accent, labelled "ray 2") goes straight through the centre of the lens. They cross 15 cm behind the lens (x 500), 1 cm below the axis: the upside-down image arrow (`segment`, result) is there, labelled "image". A dashed screen (`segment`, dashed) stands at the image. Dimension lines above: "30 cm" and "15 cm".

**Body:**

To find where a lens makes a picture of an object, follow two rays from the top of the object. <b>Ray 1</b> starts parallel to the axis, so the lens sends it through F. <b>Ray 2</b> goes through the centre, where the faces are parallel, so it carries on straight.

Where they cross is the top of the <b>image</b>. A candle 30 cm away makes an image 15 cm behind the lens: upside down and half the size. Hold paper there and the picture appears on it. Light really arrives there, so it is a <b>real image</b>.

**Callout (concept):** The axis is the line through the middle of the lens, at right angles to it. 2F marks twice the focal length, 20 cm, on each side.

**Changes:** `− wedge and switch` · `+ candle 30 cm away` · `+ ray 1 and ray 2` · `+ upside-down image on a screen`

**Metrics:** obj = 30 cm · img = 15 cm · size = ×0.5 · kind = real, upside down

### Step 5 · Move the candle · explore

**Title:** Slide the candle closer

**Scene:** As step 4 (no screen), with a slider for the candle's distance (15–40 cm). The two rays, the image arrow and the dimension lines follow. A readout at the bottom: "candle 30 cm → image 15 cm, ×0.5".

**Body:**

Slide the candle towards the lens and watch the image. It moves <b>farther away and grows</b>. At 20 cm (2F) the image is also 20 cm away and the same size. At 15 cm it is 30 cm away and twice as big.

A far object makes a small image near F: that is how a camera, and your eye, work. An object between F and 2F makes a big image far away: that is how a projector works.

**Callout (warn):** The image is not always at the focus. Only light from very far away meets at F. From 15 cm away, the image is 30 cm behind the lens.

**Changes:** `− screen` · `+ distance slider` · `+ readout`

**Metrics:** obj = 30 cm · img = 15 cm · size = ×0.5 · kind = real, upside down (live: 15 cm → 30 cm, ×2; 20 cm → 20 cm, ×1; 40 cm → 13.3 cm, ×0.33)

**Interaction:** `slider`: candle distance, 15–40 cm in steps of 1 cm (starts at 30). The candle, rays, image, dimension lines, readout and metrics update live.

### Step 6 · Closer than F · predict

**Title:** What if the object is closer than F?

**Scene:** The slider goes. A stamp, drawn as an upright arrow (accent) 2 cm tall, sits 5 cm in front of the lens (x 340), between the lens and F, labelled "stamp". Question at the top: "Where is the image?" (tone `unknown`). After the reveal: ray 1 (parallel, then through F) and ray 2 (through the centre) spread apart on the far side. Dashed lines carry them back to meet 10 cm in front of the lens (x 300), 4 cm above the axis, where a dashed upright image arrow (result) appears, labelled "image: upright, ×2". A label at the top right: "← your eye looks back this way".

**Body:**

Now hold the lens close to a stamp, closer than the focus: 5 cm away. Where is the image?

After the reveal:

After the lens the two rays <b>spread apart</b>. They never meet, so no picture forms on a screen. But your eye traces them back, and they seem to come from one point, 10 cm in front of the lens.

That is where you see the stamp: <b>the right way up and twice as big</b>. This is how a magnifying glass works.

**Changes:** `− slider` · `+ stamp 5 cm from the lens` · `~ (after you answer) the rays spread; traced back, they meet in an upright image`

**Metrics:** obj = 5 cm · img = ? · size = ? · kind = ? (after the reveal: img = 10 cm, on the stamp's side · size = ×2 · kind = virtual, upright)

**Interaction:** `predict`: "With the stamp 5 cm from the lens (closer than F), the image is…" Choices: (a) "upside down, on the far side of the lens" (b) "upright and bigger, seen through the lens on the stamp's side" ✔ (c) "small, at the focus" (d) "nowhere: there is no image". Hint for (a): "That happens when the object is farther than F. Draw ray 1 through F and ray 2 through the centre: do they meet on the far side?" Hint for (c): "Only light from very far away meets at the focus. The stamp is very close." Hint for (d): "The rays don't meet on a screen, but your eye still sees them coming from somewhere. Trace them backwards."

### Step 7 · Real or virtual · insight

**Title:** Real and virtual images

**Scene:** The ray diagram goes. A `table` (x 30, header row): "Object | Image | Used in"; rows "far away (beyond 2F) | smaller, upside down, real | camera, eye", "between F and 2F | bigger, upside down, real | projector", "closer than F | bigger, upright, virtual | magnifying glass", "anywhere, diverging lens | smaller, upright, virtual | glasses for short sight". Under it: "Real: catch it on a screen. Virtual: see it through the lens."

**Body:**

A <b>real image</b> forms where rays really meet: you can catch it on a screen, and it is upside down. A <b>virtual image</b> is where rays only seem to come from: you see it by looking through the lens, but a screen placed there stays blank.

That answers the puzzle. The same lens gives a small upside-down tree, a big upright stamp or a bright spot of sunlight, depending only on <b>how far away the object is</b>.

**Callout (warn):** A magnifying glass doesn't always magnify the right way up. Hold it farther than its focal length from a page and the letters turn upside down.

**Changes:** `− ray diagram` · `+ table: object distance → image`

**Metrics:** obj = 5 cm · img = 10 cm, on the stamp's side · size = ×2 · kind = virtual, upright

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The magnifying-glass ray diagram from step 6 after the reveal, and under it "Beyond F: real and upside down. Closer than F: virtual and upright."

**Body:**

- A <b>converging</b> lens (thick middle) brings parallel light to a <b>focus</b> F, one <b>focal length</b> $f$ away.
- A <b>diverging</b> lens (thin middle) spreads light as if it came from a focus in front.
- Each part of a lens bends light like a wedge. A fatter lens has a shorter focal length.
- Find an image with two rays: parallel, then through F; and straight through the centre.
- Object beyond F: <b>real</b>, upside-down image. Closer than F: <b>virtual</b>, upright and bigger.

**Callout (next):** Next: the lens inside your eye, and how glasses fix blurry sight.

**Changes:** `− table` · `+ the magnifier and the rule`

**Metrics:** obj = 5 cm · img = 10 cm, on the stamp's side · size = ×2 · kind = virtual, upright

## Recap

- Converging lenses (thick middle) focus parallel light at F; diverging lenses (thin middle) spread it from F.
- The focal length $f$ is the distance from the lens to F; fatter lenses have shorter focal lengths.
- Ray 1: parallel → through F. Ray 2: through the centre → straight on.
- Beyond F: real, upside-down image (small if far, big if between F and 2F).
- Closer than F: virtual, upright, magnified image (a magnifying glass).

## Practice

1. A lens focuses sunlight to a bright spot 15 cm behind it. What kind of lens is it, and what is its focal length? — **Answer:** converging; 15 cm — _Why:_ sunlight is parallel light, and parallel light meets at the focus, one focal length from the lens.
2. A candle stands 40 cm from a converging lens with $f = 10$ cm. Describe the image. — **Answer:** real, upside down, about a third of the size, about 13 cm behind the lens — _Why:_ 40 cm is beyond 2F (20 cm), so the image is small and near F; the rays meet 13.3 cm behind the lens, and $\frac{13.3}{40} = 0.33$.
3. Which image can you catch on a screen: the one a projector makes, or the one you see through a magnifying glass? — **Answer:** the projector's — _Why:_ a projector's rays really meet on the screen (real image); a magnifier's rays only seem to come from the image (virtual), so a screen stays blank.
4. An object is 20 cm from a converging lens with $f = 10$ cm. Where is the image, and how big? — **Answer:** 20 cm behind the lens, the same size, upside down — _Why:_ 20 cm is 2F; ray 1 through F and ray 2 through the centre cross at 2F on the far side, as far below the axis as the object is above it.
5. A phone camera lens has $f = 5$ mm. You photograph a friend 3 m away. Roughly where does the image form, and what is it like? — **Answer:** very slightly more than 5 mm behind the lens; real, upside down and very much smaller — _Why:_ 3 m is far beyond 2F (10 mm), so the image is tiny and lands almost at F; the sensor sits there (exactly, $\frac{3000 \times 5}{3000 - 5} = 5.008$ mm).

## Visuals needed

- `lens` (planned for `physics-2d`): converging (thick middle) and diverging (thin middle) lenses with adjustable thickness, focal points F and 2F. Until the kit exists: `polygon` lens shapes and `counter` dots labelled F and 2F.
- `ray`: rays as `segment`s that bend at the lens plane (thin-lens drawing); dashed back-extensions for virtual images and diverging lenses.
- Object and image arrows (`segment` with arrow; dashed for a virtual image), dimension lines with labels, a dashed screen.
- A small glass wedge (`polygon` triangle) with a bent ray; `table`s for step 1 and step 7.

## Next up

`the-eye`: your eye is a converging lens that changes shape, and glasses add a converging or diverging lens when it can't focus on its own.
