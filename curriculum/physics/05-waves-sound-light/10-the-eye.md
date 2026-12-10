---
id: the-eye
module: 05-waves-sound-light
title: The eye, and how glasses fix it
summary: Riya can read her book but not the board, and her new glasses say −2.0. Look inside the eye to see what goes wrong, and how a thin piece of curved glass puts it right.
level: beginner
minutes: 9
requires: [lenses]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# The eye, and how glasses fix it

## Why this matters

Millions of children in India wear glasses, and nearly every grandparent owns a pair of reading glasses. A prescription says something like −2.0 or +2.5. Your eye is a converging lens that makes a picture on a screen at the back, and glasses help it put that picture in the right place.

## Goals

1. Name the parts of the eye that focus light and say what image forms on the retina (ticks at step 2)
2. Explain accommodation: the lens gets fatter to focus on near things (ticks at step 3)
3. Explain short sight and how a diverging lens corrects it (ticks at step 5)
4. Work out a lens's power in dioptres from its focal length, $P = \frac{1}{f}$ (ticks at step 6)
5. Explain long sight and how a converging lens corrects it (ticks at step 7)

## Misconceptions this lesson fixes

- **The picture on the retina is the right way up** → it is upside down, like any real image made by a converging lens; the brain turns it round (step 2).
- **Short-sighted people have weak eyes** → a short-sighted eye bends light too much, not too little (step 4).
- **Glasses for short sight make things bigger** → they are diverging lenses that spread the light a little so it meets on the retina (step 5).
- **Long-sighted means you see far better than other people** → it means far things are fine but near things blur (step 7).
- **The minus on a prescription means the eye is getting worse** → minus means a diverging lens, plus a converging one (step 6).

## Metrics (HUD)

| key     | label      | meaning                                       |
| ------- | ---------- | --------------------------------------------- |
| look    | Looking at | what the eye is looking at, and how far away  |
| meet    | Rays meet  | where the light from one point comes together |
| glasses | Glasses    | the lens in front of the eye, and its power   |

Pictures are not to scale. Model: the cornea and lens are drawn as one bend 200 scene units in front of the retina; rays obey the thin-lens rule. Checked with python3: $P = \frac{1}{f}$ with $f$ in metres. Riya: far point 50 cm, so $f = -0.50$ m and $P = \frac{1}{-0.50} = -2.0$ D. $f = 25$ cm gives 4 D; $-4.0$ D gives $f = -0.25$ m; $+2.5$ D gives $f = 0.40$ m; a far point of 80 cm needs $\frac{1}{-0.80} = -1.25$ D; 2.0 m needs $-0.5$ D. The small gap between glasses and eye is ignored.

## Storyboard

### Step 1 · Blurry board · problem

**Title:** Why can't Riya read the board?

**Scene:** A side view of an eye on the right: the eyeball (`circle`, r 125, centre (520, 225)), the clear cornea bulging at the front (`arc`, blue), the iris (two thick `segment`s with the pupil gap between), the lens (`polygon`, blue), the retina lining the back (thick `arc`, teal) and the optic nerve (two `segment`s) leaving the back. On the left, a blackboard (`rect`, dark) labelled "board, 6 m away" with "blurry!" under it (tone `error`), and a small open book beside the eye labelled "book: sharp". Across the top: "Riya's glasses: −2.0. What does that mean?" (tone `unknown`). A note "not to scale" at the bottom right.

**Body:**

Riya sits at the back of the class. The writing on the board is blurry, but she reads her book perfectly well. The optician gives her glasses marked <b>−2.0</b>.

What is going wrong inside her eye? How does a thin piece of curved glass in front of it fix the problem, and what does −2.0 mean?

**Changes:** `+ side view of an eye` · `+ blurry board, sharp book` · `+ "−2.0"`

**Metrics:** look = ? · meet = ? · glasses = ?

### Step 2 · Inside the eye · insight

**Title:** The eye makes a picture at the back

**Scene:** The board, book and question go. The eye stays, now with labels "cornea", "iris", "lens", "retina" and "optic nerve". A tree (upright arrow, accent, labelled "tree") stands on the left. Three rays from the top of the tree pass through the pupil, bend at the front of the eye and meet on the retina, where a small upside-down image arrow (result) appears, labelled "image: upside down".

**Body:**

Light enters through the clear front window, the <b>cornea</b>, and the hole in the coloured iris, the <b>pupil</b>. The cornea and the <b>lens</b> behind it are both converging, so together they bring the light to a focus on the <b>retina</b>, the screen lining the back of the eye.

Like any far object in front of a converging lens, the tree makes a small, real, <b>upside-down</b> image there. The retina sends it along the optic nerve to your brain, which turns it the right way up.

**Callout (concept):** Most of the bending happens at the cornea; the lens does the fine adjustment. In these pictures both are drawn as one bend.

**Changes:** `− board, book and question` · `+ labels on the parts of the eye` · `+ tree and three rays` · `+ upside-down image on the retina`

**Metrics:** look = a tree, far away · meet = on the retina · glasses = none

### Step 3 · Near and far · explore

**Title:** The lens changes shape

**Scene:** The tree and labels go. A `toggle`: **Far away**: three parallel rays (from a far object, labelled "from far away") enter; the lens is thin; they meet on the retina at a dot labelled "sharp". **Near (25 cm)**: the rays spread from a point on a book on the left (`counter`, labelled "book, 25 cm"); the lens is fatter; they still meet on the retina, "sharp". Under the eye: "muscle relaxed: lens thin" or "muscle tightened: lens fat".

**Body:**

Rays from a far object arrive almost parallel. Rays from a near book spread out more, so they need <b>more bending</b> to meet on the retina.

Your eye manages this by changing the shape of its lens. For near things, a ring of muscle around the lens tightens and the lens bulges <b>fatter</b>: a fatter lens has a shorter focal length and bends light more. For far things the muscle relaxes and the lens is pulled thin. This is called <b>accommodation</b>.

**Callout (tip):** A young eye can focus from far away down to about 25 cm, its near point. Hold a book closer than that and the words blur, however hard you try.

**Changes:** `− tree and labels` · `+ switch: far or near` · `~ the lens gets fatter for the near book`

**Metrics:** look = far away · meet = on the retina · glasses = none (near: look = a book, 25 cm)

**Interaction:** `toggle`: "Far away", "Near (25 cm)". The rays, the lens shape, the muscle label and the metrics switch.

### Step 4 · Short sight · predict

**Title:** Where do Riya's rays meet?

**Scene:** The toggle goes. The eye, labelled "Riya's eye", with a thin lens. Three parallel rays arrive from the left, labelled "from the far board", drawn up to the front of the eye. Question at the top: "Where do the rays meet?" (tone `unknown`). After the reveal: the rays meet in front of the retina, cross and spread again; on the retina they cover a short red patch labelled "blur".

**Body:**

Riya's eyeball is a little too long from front to back, or it bends light a little too strongly. Light from the far board arrives as parallel rays. Where do they meet?

After the reveal:

They meet <b>in front of the retina</b>, then cross and spread out again. Each point of the board becomes a blurry patch on the retina. This is <b>short sight</b> (myopia): near things are clear, far things blur.

Near things still work. Their spreading rays need more bending, and Riya's eye has bending to spare.

**Callout (warn):** Short sight doesn't mean weak eyes. A short-sighted eye bends light too much for far things, not too little.

**Changes:** `− switch` · `+ Riya's eye and rays from the far board` · `~ (after you answer) the rays cross in front of the retina and blur`

**Metrics:** look = the board, far away · meet = ? · glasses = none (after the reveal: meet = in front of the retina)

**Interaction:** `predict`: "Light from the far board meets…" Choices: (a) "in front of the retina" ✔ (b) "behind the retina" (c) "on the retina, but the picture is too small" (d) "nowhere: her eye's lens is too weak to focus it". Hint for (b): "That is long sight: an eye that is too short or bends too weakly. Riya's eye is too long, so the light meets before it reaches the back." Hint for (c): "Size isn't the problem. Light from each point of the board must meet at one point on the retina, or the picture is blurred." Hint for (d): "Short sight is the opposite of a weak eye. Riya's eye bends light too much, not too little."

### Step 5 · Diverging glasses · explore

**Title:** Spread the light a little first

**Scene:** As step 4 after the reveal. A `toggle` puts glasses on: a diverging lens (`polygon`, thin middle) in front of the eye at x 300, labelled "glasses: −2.0 D". **Without glasses**: as step 4, "blur". **With glasses**: the parallel rays spread a little at the glasses, enter the eye and meet on the retina at a dot labelled "sharp".

**Body:**

Put a <b>diverging</b> lens in front of Riya's eye. It spreads the parallel rays a little before they go in, so her strong eye brings them together a little later: <b>on the retina</b>.

Switch the glasses on and off. Without them, the rays cross too early. With them, the board is sharp.

**Changes:** `+ switch: glasses on or off` · `+ diverging glasses`

**Metrics:** look = the board, far away · meet = in front of the retina · glasses = none (with glasses: meet = on the retina · glasses = diverging, −2.0 D)

**Interaction:** `toggle`: "Without glasses", "With glasses". The glasses, the rays and the metrics switch.

### Step 6 · What −2.0 means · derive

**Title:** Power in dioptres

**Scene:** The eye goes. Riya's glasses lens alone: a diverging lens (x 580) on an axis (y 140). Three parallel rays from the left pass through it and spread out; dashed lines trace them back to its focus F, 50 cm in front (x 180), labelled "F" and "Riya's far point". A dimension line under the axis: "$f$ = 50 cm". A `panel` at the bottom left "Power of Riya's glasses": "$P = \dfrac{1}{f} = \dfrac{1}{-0.50\ \text{m}}$", "$P = -2.0$ D" (highlighted). Beside it: "shorter focal length → stronger lens".

**Body:**

Riya sees sharply only up to 50 cm away: her <b>far point</b>. Her glasses must make light from the far board look as if it comes from 50 cm away, where her eye can focus it.

A diverging lens spreads parallel light as if it came from its focus. So she needs a diverging lens with a focal length of 50 cm. Opticians describe a lens by its <b>power</b>, $P = \frac{1}{f}$, with $f$ in metres, in <b>dioptres</b> (D). Diverging lenses get a minus sign: $P = \frac{1}{-0.50\text{ m}} = -2.0$ D.

A shorter focal length means a stronger lens and a bigger power: a lens with $f = 25$ cm has a power of $\frac{1}{0.25} = 4$ D.

**Callout (insight):** On a prescription, minus means diverging (for short sight) and plus means converging (for long sight). The bigger the number, the stronger the lens.

**Changes:** `− eye and switch` · `+ the glasses lens on its own, traced back to F` · `+ the power, worked out`

**Metrics:** look = the board, far away · meet = on the retina · glasses = diverging, −2.0 D

### Step 7 · Long sight · explore

**Title:** Long sight: near things blur

**Scene:** The eye returns, labelled "Grandpa's eye". A newspaper point (`counter`) on the left, labelled "newspaper, 25 cm". A `toggle`: **Without glasses**: the rays from the newspaper reach the retina before they meet (red patch "blur"); dashed lines show they would meet behind it. **With glasses**: a converging lens (`polygon`, thick middle) at x 300, labelled "reading glasses: +2.5 D"; the rays now meet on the retina, "sharp".

**Body:**

Riya's grandfather has the opposite problem. His eyeball is a little too short, so his eye can't bend the light enough. Rays from a newspaper 25 cm away reach the retina <b>before they meet</b>, so the print blurs. Far things are fine. This is <b>long sight</b> (hypermetropia).

A <b>converging</b> lens adds the bending his eye lacks. Switch the reading glasses on: the rays now meet on the retina. Most people also need reading glasses after about 40 to 45, for a different reason: the eye's lens gets too stiff to bulge. That is called <b>presbyopia</b>, and a converging lens helps it too.

**Callout (warn):** Long-sighted doesn't mean you see far better than everyone else. It means far things are fine but near things are blurred.

**Changes:** `− glasses lens and panel` · `+ Grandpa's eye and a near newspaper` · `+ switch: reading glasses on or off`

**Metrics:** look = a newspaper, 25 cm · meet = behind the retina · glasses = none (with glasses: meet = on the retina · glasses = converging, +2.5 D)

**Interaction:** `toggle`: "Without glasses", "With glasses". The glasses, the rays and the metrics switch.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Riya's eye with her −2.0 D glasses and the rays meeting on the retina (step 5, with glasses), and across the top: "Minus lens for short sight. Plus lens for long sight."

**Body:**

- The cornea and lens focus light into a small, real, <b>upside-down</b> image on the <b>retina</b>.
- The lens changes shape to focus: fatter for near things. This is <b>accommodation</b>.
- <b>Short sight:</b> light from far things meets in front of the retina. A <b>diverging</b> (minus) lens fixes it.
- <b>Long sight:</b> light from near things meets behind the retina. A <b>converging</b> (plus) lens fixes it.
- Power $P = \frac{1}{f}$, $f$ in metres, in dioptres: −2.0 D is a diverging lens with $f = 50$ cm.

**Callout (next):** Next: why a glass prism splits white light into a rainbow.

**Changes:** `− Grandpa's eye` · `+ Riya's eye with glasses and the rule`

**Metrics:** look = the board, far away · meet = on the retina · glasses = diverging, −2.0 D

## Recap

- The eye focuses a real, upside-down image on the retina; the brain turns it round.
- Accommodation: the lens bulges for near things and thins for far things; the near point is about 25 cm.
- Short sight (myopia): far things blur; corrected with a diverging lens (negative power).
- Long sight (hypermetropia): near things blur; corrected with a converging lens (positive power).
- Power in dioptres: $P = \frac{1}{f}$ with $f$ in metres.

## Practice

1. Where is the image formed in a healthy eye, and what is it like? — **Answer:** on the retina; real, upside down and smaller than the object — _Why:_ the cornea and lens form a converging system, and a far object in front of a converging lens gives a small, real, upside-down image.
2. A lens has a power of −4.0 D. What kind of lens is it, and what is its focal length? — **Answer:** diverging; 25 cm — _Why:_ the minus sign means diverging, and $f = \frac{1}{P} = \frac{1}{4.0} = 0.25$ m.
3. Grandpa's reading glasses are +2.5 D. What is their focal length? — **Answer:** 40 cm, converging — _Why:_ $f = \frac{1}{2.5} = 0.40$ m, and plus means converging.
4. Why does a book held 10 cm from your eye look blurry, even if your eyes are healthy? — **Answer:** it is closer than the near point (about 25 cm) — _Why:_ the lens can't bulge enough to bend such widely spreading rays onto the retina, so they would meet behind it.
5. Riya's mother can see sharply only up to 80 cm away. What power of lens does she need? — **Answer:** −1.25 D — _Why:_ she needs a diverging lens whose focus is at her far point, so $f = -0.80$ m and $P = \frac{1}{-0.80} = -1.25$ D.

## Visuals needed

- `eye` (new, for kit `physics-2d`): side view of an eye with cornea, iris and pupil, a lens whose thickness can change, retina, optic nerve, and part labels. Until the kit exists: a `circle` eyeball, `arc` cornea and retina, `segment` iris and nerve, `polygon` lens.
- `lens`: diverging and converging glasses lenses (`polygon`).
- `ray`: rays as `segment`s that bend at the glasses and at the front of the eye (thin-lens rule), crossing in front of the retina or continuing as dashed lines to a point behind it; a short red `segment` on the retina for a blur patch, a `counter` dot for a sharp point.
- Object markers: a tree arrow, a book or newspaper point (`counter`), a blackboard (`rect`).
- `panel` for the power working.

## Next up

`dispersion-and-colour`: each colour of light bends by a slightly different amount in glass, so a prism, a raindrop, and even a lens's edge can split white light into a rainbow.
