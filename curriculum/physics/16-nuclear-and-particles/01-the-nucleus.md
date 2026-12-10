---
id: the-nucleus
module: 16-nuclear-and-particles
title: "Rutherford's gold foil: finding the nucleus"
summary: Fire tiny charged bullets at gold leaf and a few bounce straight back. That surprise showed every atom has a tiny, heavy heart.
level: advanced
minutes: 9
requires: [coulombs-law, powers-of-ten]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Rutherford's gold foil: finding the nucleus

## Why this matters

You can't see an atom, so how could anyone know what is inside one? In 1909 two young scientists fired tiny charged particles at gold leaf and watched where they went. Almost all flew straight through. A very few bounced straight back. Rutherford said it was as unbelievable as a cannon shell bouncing off tissue paper. This lesson follows their clues to the nucleus.

## Goals

1. Describe the gold-foil experiment and what Geiger and Marsden saw (ticks at step 3)
2. Aim an alpha at a nucleus and see how its path depends on the aim (ticks at step 4)
3. Use Coulomb's law to explain why only a tiny, concentrated charge can turn an alpha back (ticks at step 5)
4. Use energy to show the nucleus's radius is less than $3 \times 10^{-14}$ m, and picture its size (ticks at step 7)

## Misconceptions this lesson fixes

- **Gold is solid, so the alphas should bounce off it** → almost all go straight through: atoms are mostly empty space (steps 3 and 7).
- **Spread-out positive charge could still turn an alpha back** → spread out, its biggest push is 24 million times too weak (step 5).
- **The alpha bounces back by hitting the nucleus, like a ball hitting a wall** → it never touches: an electric push turns it from about $3 \times 10^{-14}$ m away (steps 4 and 6).
- **Your desk is solid all the way through** → it is almost all empty space; electric pushes make it feel solid (step 7).

## Metrics (HUD)

| key      | label       | meaning                                                  |
| -------- | ----------- | -------------------------------------------------------- |
| straight | Straight on | share of alphas that go through the foil almost unturned |
| back     | Bounce back | share of alphas turned back by more than a right angle   |
| turn     | Turned by   | how far one alpha's path is turned (step 4 slider)       |
| size     | Nucleus     | the largest the gold nucleus can be (its radius)         |

Constants and checks (python): $k = 8.99 \times 10^9\ \text{N m}^2/\text{C}^2$, $e = 1.602 \times 10^{-19}$ C, 1 MeV $= 1.602 \times 10^{-13}$ J. Alpha charge $2e$, gold nucleus charge $79e$, alpha energy 7.7 MeV (the alphas Geiger and Marsden used; also the NCERT worked example) $= 1.234 \times 10^{-12}$ J. $kq_1q_2 = 3.645 \times 10^{-26}$ J m. Closest head-on distance $d = kq_1q_2/E = 2.955 \times 10^{-14}$ m $\approx 3.0 \times 10^{-14}$ m $= 29.5$ fm. Push at that distance $kq_1q_2/d^2 = 41.8$ N (the weight of about 4.3 kg). Biggest push from a "watermelon" gold atom of radius $1.44 \times 10^{-10}$ m (at its surface) $= 1.76 \times 10^{-6}$ N; ratio $(1.44 \times 10^{-10} / 2.955 \times 10^{-14})^2 = 2.38 \times 10^7$, "about 24 million". Alpha speed $\sqrt{2E/m}$ with $m = 6.645 \times 10^{-27}$ kg: $1.93 \times 10^7$ m/s (about 19,000 km/s). Alpha mass ÷ electron mass $= 7294$, "about 7,300". Turn angle for an aim $b$ off-centre: $\theta = 2\arctan(d/2b)$: 0 fm → 180°, 10 fm → 112°, 15 fm → 89°, 20 fm → 73°, 60 fm → 28°, 100 fm → 17°, 150 fm → 11°. Gold nucleus radius (later measurements, $1.2\ \text{fm} \times 197^{1/3}$) $= 6.98$ fm, diameter $1.4 \times 10^{-14}$ m; atom diameter $2.88 \times 10^{-10}$ m; ratio 20,600 ("about 20,000"); a 150 m cricket ground → 7.3 mm. Electrons' share of a gold atom's mass: $79 \times 9.109 \times 10^{-31} / (196.97 \times 1.661 \times 10^{-27}) = 0.022\%$, so the nucleus holds 99.98%. "About 1 in 8,000 bounced back" is Geiger and Marsden's 1909 count (turned by more than 90°). Foil about $2.1 \times 10^{-7}$ m thick (NCERT) $\div 2.88 \times 10^{-10}$ m $\approx 730$, "about 700 atoms".

## Storyboard

### Step 1 · Bullets at gold · problem

**Title:** What happens when you fire alphas at gold?

**Scene:** Left: an alpha source (`polygon` box, x 30–100, y 200–250, label "alpha source" under it) firing a beam (`segment` with arrow, accent, y 225, x 100–350, label "alphas" above). A thin gold foil (`polygon`, x 355–365, y 120–330, tone `unknown`, label "gold foil" above). A dashed `circle` (centre (360, 225), r 160, muted) round the foil: the glowing screen, label "screen" under it. A big "?" (tone `unknown`) inside the circle to the right of the foil. Right column: `text` "Where do the" / "alphas go?" and a small note "foil: about 700 atoms thick".

**Body:**

Some atoms shoot out tiny particles called <b>alphas</b>. Each alpha has a positive charge of $2e$ and flies at about 19,000 km every second.

In 1909, Hans Geiger and Ernest Marsden fired alphas at gold leaf about 700 atoms thick. A screen around it gave a tiny flash wherever an alpha hit. <b>Where do the alphas go?</b>

**Callout (concept):** $e$ is the size of the charge on one electron, $1.6 \times 10^{-19}$ C. An alpha's charge is $+2e$.

**Changes:** `+ alpha source and beam` · `+ gold foil` · `+ screen`

**Metrics:** straight = ? · back = ? · turn = ? · size = ?

### Step 2 · The watermelon atom · explore

**Title:** The best guess in 1909

**Scene:** As step 1, with the "?" gone. Right: one gold atom, magnified: a big `circle` (centre (660, 220), r 90, tone `error`, filled, faint) with eight small electron `counter`s (r 7, ink, "−") dotted inside. Above it: "one gold atom, magnified". Under it: "positive charge, spread out" and "electrons dotted inside". A dashed `segment` from the foil to the magnified atom.

**Body:**

Scientists knew atoms contain tiny <b>electrons</b> with negative charge. The rest of the atom has to be positive, so that the whole atom has no charge.

J. J. Thomson guessed that the positive charge is <b>spread evenly</b> through the atom, with electrons dotted inside like seeds in a watermelon. (In England it was called the plum-pudding model.)

**Callout (insight):** Spread out like that, the charge would only nudge each alpha by a tiny fraction of a degree. Every alpha should go almost straight through.

**Changes:** `− "?"` · `+ a magnified "watermelon" atom`

**Metrics:** straight = ? · back = ? · turn = ? · size = ?

### Step 3 · What they saw · predict

**Title:** What did the flashes show?

**Scene:** The magnified atom goes. Right column: three `card`s (x 549–777): "Straight through?", "Turned a lot?", "Bounced back?". After the reveal: alpha paths (`segment`s with arrows) leave the foil: three almost straight (0°, +6°, −5°), one turned 25°, one bounced back at 150° to the left. A flash (`counter`, r 6, tone `result`) where each one meets the screen. The cards flip: "Straight: almost all" (result), "Turned a lot: a few" (accent), "Bounced back: 1 in 8,000" (result).

**Body:**

Gold is a dense, heavy metal. The watermelon model says every alpha goes almost straight through. What did Geiger and Marsden actually see?

After the reveal:

<b>Almost all</b> the alphas went straight through, as if the gold were not there. A few were turned through big angles.

And about <b>1 alpha in 8,000 bounced back</b>. Rutherford said it was like firing a cannon shell at tissue paper and having it come back at you.

**Changes:** `− magnified atom` · `+ three possible results` · `~ (after you answer) the paths and the flashes appear`

**Metrics:** straight = ? · back = ? · turn = ? · size = ? (after the answer: straight = almost all · back = 1 in 8,000)

**Interaction:** `predict`: "Firing alphas at the gold foil, they found that…" Choices: (a) "every alpha bounced off: gold is solid metal" (b) "every alpha went almost straight through, as the watermelon model said" (c) "almost all went straight through, but a few bounced back" ✔ (d) "the alphas stopped inside the foil". Hint for (a): "The foil is about 700 atoms thick, yet the screen behind it flashed almost as if the foil weren't there." Hint for (b): "That was the expected result. The surprise was that some alphas came back towards the source." Hint for (d): "The foil is very thin, so alphas reach the screen. Think about where on the screen the flashes appeared."

### Step 4 · Aim at a nucleus · explore

**Title:** Aim one alpha

**Scene:** The foil picture goes. Rutherford's idea, zoomed in about $10^{14}$ times: a graph `Frame` in femtometres (x 30–490, y 30–420; −200 to 200 fm across, 1.15 scene units per fm), invisible. A gold nucleus (`counter`, r 9, tone `error`, "+") at the origin (scene (260, 328)), labelled "gold nucleus". Five faint ghost paths (`plot`, muted, alpha 0.3) for aims 10, 30, 60, 100 and 150 fm. The live path (`plot`, accent) of an alpha coming in from the left, aimed $b$ fm above the centre, with an arrowhead where it leaves, and the alpha (`counter`, r 7, accent, "α") at its start. Right: a `panel` "This alpha" (x 520–775): "aimed 60 fm off-centre", "turned by 28°". Notes below: "1 fm = 10⁻¹⁵ m", "the atom's edge is 144,000 fm away:", "far off this picture".

**Body:**

Rutherford guessed that all the positive charge sits in a <b>tiny centre</b>, which he called the <b>nucleus</b>. Here one alpha flies past a gold nucleus. Drag the slider to change how far off-centre it is aimed.

Aimed far off-centre, the alpha is turned a little. Aimed close, it swings round. Aimed dead centre, it <b>comes straight back</b>.

**Callout (warn):** The alpha never touches the nucleus. Both are positive, so they repel: the electric push turns the alpha round from a distance, like a magnet pushing another magnet away.

**Changes:** `− foil, source and screen` · `+ one gold nucleus, zoomed in` · `+ an alpha's path, with an aim slider`

**Metrics:** straight = almost all · back = 1 in 8,000 · turn = 28° (live: 0 fm → 180°, 15 fm → 89°, 100 fm → 17°, 150 fm → 11°) · size = ?

**Interaction:** `slider`: aim, 0–150 fm off-centre in steps of 5 fm (starts at 60 fm). The path, the arrowhead, the panel and the "turned by" metric update live. Turn angle $= 2\arctan(29.5\ \text{fm} / 2b)$; the path is computed step by step from Coulomb's law.

### Step 5 · Squeeze the charge · derive

**Title:** Why only a tiny nucleus can turn an alpha back

**Scene:** Two pictures side by side. Left (x 35–345): the watermelon atom (`circle`, r 95, faint `error`, with its electrons) with an alpha path that bends by a hair and a short force arrow; under it "spread out" and "biggest push: $1.8 \times 10^{-6}$ N". Right (x 400–780, femtometre frame): a tiny nucleus (`counter`, r 9, "+") with an alpha aimed 10 fm off-centre that turns right back (computed as in step 4), and a long force arrow at its closest point, "push: 42 N"; under it "squeezed" and "alpha gets 5,000 times closer". Underneath: a `panel` (x 120–680): "$F = kq_1q_2/r^2$: halve $r$ and the push is 4 times bigger", "$(1.44 \times 10^{-10} \div 3.0 \times 10^{-14})^2 \approx$ 24 million times bigger".

**Body:**

Coulomb's law says the push between two charges is $F = kq_1q_2/r^2$. Halve the distance and the push is 4 times bigger.

In the watermelon atom, the alpha can never get closer to all the charge than the atom's edge. The biggest push is $1.8 \times 10^{-6}$ N, far too weak to turn a fast alpha. Squeeze the same charge into a tiny nucleus and the alpha can get <b>5,000 times closer</b>. The push grows about <b>24 million times</b>, to 42 N.

**Callout (insight):** And the electrons? An alpha is about 7,300 times heavier than an electron. Electrons can't turn it, any more than dust can turn a cricket ball.

**Changes:** `− the aim slider` · `+ watermelon atom and nucleus, side by side` · `+ Coulomb's-law working`

**Metrics:** straight = almost all · back = 1 in 8,000 · turn = 180° · size = ?

### Step 6 · How small? · derive

**Title:** How close can an alpha get?

**Scene:** Back to the zoomed nucleus of step 4, with only the head-on path ($b = 0$): it comes in, stops, and goes back. A dashed `circle` round the nucleus at 29.5 fm (34 scene units), labelled "alpha stops here". Right: a `panel` "Energy" (x 470–775), lines revealed together: "$E$ = 7.7 MeV $= 1.23 \times 10^{-12}$ J", "stored: $U = kq_1q_2/r$", "stops when $U = E$", "$r = \dfrac{(8.99 \times 10^9)(2e)(79e)}{1.23 \times 10^{-12}}$", "$r = 3.0 \times 10^{-14}$ m".

**Body:**

Fired head-on, the alpha slows down as it pushes against the repulsion, like a ball rolling up a hill. Its <b>motion energy</b> turns into stored electric energy, $U = kq_1q_2/r$. It stops when all of it has turned.

With 7.7 MeV of motion energy, that happens at $r = 3.0 \times 10^{-14}$ m. The alpha turned back without touching, so the nucleus must end closer in than this: <b>its radius is less than $3 \times 10^{-14}$ m</b>.

**Callout (concept):** An MeV (mega-electronvolt) is a tiny unit of energy used for particles: $1\ \text{MeV} = 1.6 \times 10^{-13}$ J. Units check: $\text{N m}^2/\text{C}^2 \times \text{C} \times \text{C} \div \text{J} = \text{N m}^2 \div \text{N m} = \text{m}$.

**Changes:** `− side-by-side pictures` · `+ head-on path and stopping circle` · `+ energy working`

**Metrics:** straight = almost all · back = 1 in 8,000 · turn = 180° · size = < 3 × 10⁻¹⁴ m

### Step 7 · A pea in a stadium · insight

**Title:** Almost all empty space

**Scene:** A cricket ground seen from above (`circle`, centre (250, 225), r 180, tone `teal`, filled, faint) with a pitch (`polygon`, small rectangle) and a dot at the centre (`counter`, r 4, tone `error`) labelled "the nucleus: a 7 mm pea" / "(drawn far too big)". Title above: "a gold atom as wide as a cricket ground: 150 m". Right: a `panel` "Gold atom" (x 450–770): "atom: $2.9 \times 10^{-10}$ m across", "nucleus: $1.4 \times 10^{-14}$ m across", "about 20,000 times smaller", "99.98% of the mass".

**Body:**

Later measurements show a gold nucleus is about $1.4 \times 10^{-14}$ m across, and the whole atom is about 20,000 times wider. If an atom were as wide as a cricket ground, its nucleus would be a <b>7 mm pea</b> on the centre spot.

Yet the nucleus holds <b>99.98%</b> of the atom's mass. The electrons fill the rest of the space, and they weigh almost nothing.

**Callout (warn):** Matter is not solid all the way through. Your desk is almost all empty space. It feels solid because the electrons in your hand and in the desk push each other away.

**Changes:** `− zoomed nucleus` · `+ the atom as a cricket ground` · `+ sizes panel`

**Metrics:** straight = almost all · back = 1 in 8,000 · turn = 180° · size = < 3 × 10⁻¹⁴ m

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: Rutherford's atom: a small nucleus (`counter`, r 10, "+") with faint electron `counter`s scattered far around it inside a dashed `circle` (r 140), "mostly empty space" under it. Right: a `panel` "Rules": "Almost all alphas go straight through", "About 1 in 8,000 bounces back", "An atom is mostly empty space", "Nucleus: all the + charge, 99.98% of the mass", "Nucleus radius $< 3 \times 10^{-14}$ m".

**Body:**

- Alphas fired at gold foil: <b>almost all go straight through</b>, about 1 in 8,000 bounces back.
- So an atom is <b>mostly empty space</b>, with its positive charge and almost all its mass in a tiny <b>nucleus</b>.
- Coulomb's law: squeezing the charge lets the alpha get very close, so the push becomes huge.
- The alpha never touches the nucleus: the repulsion turns it from a distance.
- Energy shows the gold nucleus's radius is less than $3 \times 10^{-14}$ m; the atom is about 20,000 times wider.

**Callout (next):** Next: what is the nucleus made of? Protons, neutrons and isotopes.

**Changes:** `− cricket ground` · `+ Rutherford's atom` · `+ recap card`

**Metrics:** straight = almost all · back = 1 in 8,000 · turn = 180° · size = < 3 × 10⁻¹⁴ m

## Recap

- Gold foil: almost all alphas pass straight through; about 1 in 8,000 bounces back.
- The atom is mostly empty space with a tiny, positive, heavy nucleus.
- A concentrated charge gives a huge Coulomb push close up; spread out, it can't turn an alpha back.
- Closest head-on approach: $r = kq_1q_2/E$; for 7.7 MeV alphas on gold, $3.0 \times 10^{-14}$ m.
- Atom : nucleus ≈ 20,000 : 1 for gold; the nucleus has 99.98% of the mass.

## Practice

1. Most alphas went straight through the gold foil. What does that tell you about atoms? — **Answer:** they are mostly empty space — _Why:_ an alpha only turns if it passes very close to a nucleus, and almost all of them never do.
2. One alpha is aimed 20 fm off-centre, another 100 fm off-centre. Which is turned more? — **Answer:** the one aimed 20 fm off-centre (about 73°, against about 17°) — _Why:_ it passes closer to the nucleus, where the push is much stronger.
3. A head-on 7.7 MeV alpha stops $3.0 \times 10^{-14}$ m from a gold nucleus. Where would an alpha with twice the energy (15.4 MeV) stop? — **Answer:** $1.5 \times 10^{-14}$ m — _Why:_ $r = kq_1q_2/E$, so doubling $E$ halves $r$.
4. The push on the alpha is 42 N when it is $3 \times 10^{-14}$ m from the nucleus. What is the push at $6 \times 10^{-14}$ m? — **Answer:** about 10 N (10.4 N) — _Why:_ twice the distance gives $1/2^2 = 1/4$ of the push: 42 N ÷ 4 = 10.5 N, or 41.8 N ÷ 4 = 10.4 N.
5. A model of a gold atom is built 3 km across, the size of a small town. About how wide is its nucleus? — **Answer:** about 15 cm, smaller than a football — _Why:_ the atom is about 20,000 times wider than the nucleus: 3,000 m ÷ 20,000 = 0.15 m.

## Visuals needed

- `alphaSource` / `foil` / `screen`: a box, a thin tall rectangle and a dashed circle (`polygon`, `circle`); flashes are small `counter`s where paths meet the screen.
- `card`: three result cards that flip (`flip` 0 → 1) to show "almost all", "a few", "1 in 8,000".
- `trajectory` (new, for kit `physics-2d`): the path of a charged particle past a fixed charge, from Coulomb's law, given the aim and the closest head-on distance. Until it exists: computed in the lesson (step-by-step integration) and drawn with `plot` on a femtometre `Frame`, with a `segment` arrowhead at the end.
- `atom`: nucleus `counter` and electron `counter`s, a big faint `circle` for the watermelon atom and a dashed one for the atom's edge.
- `panel`: Coulomb's-law working, energy working, sizes, recap rules.

## Next up

`isotopes`: you found the nucleus; next you see what it is made of (protons and neutrons) and why two atoms of the same element can have different masses.
