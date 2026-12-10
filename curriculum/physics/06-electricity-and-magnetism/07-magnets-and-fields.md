---
id: magnets-and-fields
module: 06-electricity-and-magnetism
title: Magnets and magnetic fields
summary: Dip a magnet in paper clips and they cling only to its ends. Find the poles, the push-and-pull rule, and the invisible field a compass can map.
level: beginner
minutes: 9
requires: [what-is-a-force]
curricula: [CBSE 6, CBSE 10, ICSE 7, TN 7, IGCSE]
---

# Magnets and magnetic fields

## Why this matters

A fridge magnet holds up a shopping list, a compass guides a trekker in the Himalayas, and every motor and speaker hides a magnet inside. Magnets push and pull without touching. This lesson finds where that pull is strongest, the rule it follows, and how to draw the invisible field around a magnet.

## Goals

1. Say that every magnet has a north pole and a south pole, where its pull is strongest (ticks at step 2)
2. Use the rule: like poles repel, unlike poles attract, and either pole attracts iron (ticks at step 3)
3. Map a magnetic field with a compass and draw it as field lines (ticks at step 6)
4. Explain why a compass points north: Earth acts like a giant magnet (ticks at step 8)

## Misconceptions this lesson fixes

- **Magnets attract all metals** → only iron, most steels, nickel and cobalt; aluminium is not pulled at all (step 3).
- **Snapping a magnet in half separates N from S** → each piece is a whole magnet with both poles (step 4).
- **The pull is the same all over a magnet** → clips cling only at the ends, and the field lines crowd together at the poles (steps 1, 5 and 6).
- **Field lines are real strings, and there is no field between them** → they are a drawing of compass directions; the field is everywhere (step 6).
- **A compass's N end points to a magnetic north pole** → it is pulled towards a magnetic S pole that sits near the geographic North Pole (step 8).

## Metrics (HUD)

| key   | label | meaning                                                                       |
| ----- | ----- | ----------------------------------------------------------------------------- |
| poles | Poles | which poles (or materials) are facing each other                              |
| force | Force | attract, repel or none                                                        |
| field | Field | what the field is doing: how strong it is compared with a reference, or where |

Model for the compass and field-line pictures (steps 5–7): each pole is a point just inside the end of the magnet (magnet x 320–480, poles at x 330 and 470, y 225), and each pole's field falls off as 1/distance², pointing away from N and towards S. Checked values (python3), field compared with its strength at the start spot (400, 90): at (400, 170) 5.0 ×; at (520, 230), 40 units beyond the N end, 9.3 ×; at (540, 230) 4.5 ×; at (620, 230) 0.82 ×; at (400, 370) 0.84 ×; at (700, 110) 0.22 ×; at (60, 70) 0.13 ×. Close to an end the field is stronger than at the same gap beside the middle.

## Storyboard

### Step 1 · Clips at the ends · problem

**Title:** Why do clips cling only to the ends?

**Scene:** A bar magnet (`polygon` rects, x 250–550, y 170–230): left half blue "S", right half red "N". Paper clips (`polygon` rounded outlines) hang in chains under both ends and fan out from both end faces; one lone clip under the middle. Under it: "almost nothing sticks to the middle". At the top: "Why do clips cling only to the ends?" (tone `unknown`).

**Body:**

Dip a bar magnet into a box of paper clips and lift it out. Clips hang in bunches from <b>both ends</b>, but almost none stick to the middle.

A compass needle is a tiny magnet too, and it always swings to point north. Where is a magnet's pull strongest, and what is the compass feeling?

**Callout (concept):** A magnet's pull is a non-contact force: it reaches across a gap, like Earth's pull on a falling ball.

**Changes:** `+ a bar magnet with clips at both ends` · `+ the question`

**Metrics:** poles = ? · force = ? · field = ?

### Step 2 · Two poles · explore

**Title:** Every magnet has a north pole and a south pole

**Scene:** The clips go. The magnet turns 90° about its middle (a dot labelled "thread") until it stands north–south, red N at the top. Labels beside the ends: "north-seeking pole (N)" (red) and "south-seeking pole (S)" (blue). A `compassRose` in the bottom right. Bottom left: "settles pointing north–south".

**Body:**

The ends, where the pull is strongest, are the magnet's <b>poles</b>. Hang the magnet from a thread at its middle so it can turn freely. It swings, then settles pointing north–south.

The end that points north is the <b>north-seeking pole</b>, or N pole. The other end is the <b>south-seeking pole</b>, or S pole. Every magnet has both.

**Callout (tip):** Turn it and let go: the same end always swings back to the north. A compass is just this: a light magnet balanced on a pin.

**Changes:** `− the clips` · `~ the magnet hangs from a thread and turns north–south` · `+ compass directions`

**Metrics:** poles = N and S · force = ? · field = ?

### Step 3 · The rule · explore

**Title:** Like poles repel, unlike poles attract

**Scene:** The thread and compass rose go. A magnet on the left (x 90–330, S then N) with its N pole facing right. On the right (x 470–710) the object chosen with the `toggle`, and a force arrow (`segment`, tone `accent`, 70 units) on each object. Under them a rule line and a smaller explanation:

- **N pole:** a magnet with its N facing left; arrows point outward. "Like poles repel" / "two N poles push each other apart".
- **S pole:** a magnet with its S facing left; arrows point inward. "Unlike poles attract" / "an N and an S pull each other together".
- **iron:** a grey bar "iron"; arrows inward. "Magnets attract iron" / "either pole pulls on iron, which is not a magnet".
- **aluminium:** a pale bar "aluminium"; no arrows. "No force on aluminium" / "aluminium is not a magnetic material".

**Body:**

Bring something near the N pole of a magnet, and try each choice. Two N poles <b>repel</b>: they push each other apart, and so do two S poles. An N and an S <b>attract</b>: they pull each other together.

Iron is pulled by either pole, even though it isn't a magnet itself. Aluminium isn't pulled at all.

**Callout (warn):** Magnets don't attract all metals. Only iron, most steels, nickel and cobalt are pulled. Aluminium, copper and gold feel nothing, just like plastic and paper.

**Changes:** `− thread and compass directions` · `+ a magnet and a second object` · `+ switch between four objects`

**Metrics:** poles = N + N · force = repel · field = ? (S pole: N + S · attract; iron: N + iron · attract; aluminium: N + aluminium · none)

**Interaction:** `toggle` "Near the N pole": "N pole", "S pole", "iron", "aluminium". The object, the arrows, the rule and the metrics update.

### Step 4 · Snap it in half · predict

**Title:** What happens if you snap a magnet in half?

**Scene:** One magnet (x 200–600, y 170–230, S blue left, N red right) with a dashed cut line at x 400, "snap here", and a "?" under each half. After the reveal: the halves slide apart to x 120–360 and x 440–680; each now shows S then N (new N and S appear at the break). Arrows on the two halves point towards the gap, "pull together at the break". Under them: "new poles appear at the break" and "two whole magnets, each with N and S" (tone `result`).

**Body:**

You snap a bar magnet in the middle. Now the N pole is on one piece and the S pole is on the other. What do you get?

After the reveal:

You get <b>two smaller magnets</b>, each with its own N and S. New poles appear at the break, so the pieces still pull together there.

Break them again and again: every piece, however small, has both poles. You can never get an N pole on its own.

**Callout (warn):** N and S always come in pairs. A magnet isn't an N lump glued to an S lump: it is made of tiny magnets all lined up the same way.

**Changes:** `− the second object` · `~ one magnet, marked where it snaps` · `~ (after you answer) two magnets, each with N and S`

**Metrics:** poles = ? · force = ? · field = ? (after the reveal: 2 N, 2 S · attract at the break · ?)

**Interaction:** `predict`: "Snapping the magnet in half gives…" Choices: (a) "an N piece and an S piece" (b) "two smaller magnets, each with N and S" ✔ (c) "two pieces that are no longer magnets". Hint for (a): "Each half is made of the same stuff as the whole magnet. Why would one half have only one pole?" Hint for (c): "Breaking doesn't undo the magnetism of the material inside. Each piece still picks up clips."

### Step 5 · Map the field · explore

**Title:** A compass maps the field

**Scene:** A smaller magnet (x 320–480, y 205–245, S left, N right) in the middle. A compass (faint `polygon` disc, r 28, with a diamond needle: red N half, dark S half) starts at (400, 90); its needle points along the model field. Readout at the bottom: "field here: 1 × as strong as at the start". The compass is dragged on a 20-unit grid (x 60–740, y 70–370); if it would sit on the magnet it moves just above or below it.

**Body:**

The space around a magnet where it pushes or pulls is its <b>magnetic field</b>. You can't see it, but a small compass can. Its N end points the way the field points at that spot.

Drag the compass round the magnet. The needle points <b>away from N and round towards S</b>, and the field is strongest near the poles.

**Callout (concept):** Our model treats each pole as a point just inside the end of the magnet. The readout compares the field with its strength where the compass started.

**Changes:** `− the two halves` · `+ one magnet and a compass you can drag` · `+ field readout`

**Metrics:** poles = N and S · force = — · field = 1 × (live, e.g. 9.3 × just beyond the N end at (520, 230), 0.82 × at (620, 230), 0.13 × in the top-left corner)

**Interaction:** `drag`: the compass, anywhere on the stage around the magnet. The needle, the readout and the field metric update live.

### Step 6 · Field lines · derive

**Title:** Join the needles to get field lines

**Scene:** The draggable compass goes. Twelve small ghost needles (no discs) round the magnet, each pointing along the field. Eleven field lines (`polygon` open, tone `blue`, an arrow head half-way) leave the N pole and curve round into the S pole (lines that run off the picture are cut at its edge). Top: "Lines leave N and curve round into S". Bottom: "crowded near the poles: strong field" (tone `result`).

**Body:**

Put compasses all round the magnet and join their needles, head to tail. You get smooth curves called <b>field lines</b>. The arrow on each line shows which way a compass would point.

Lines leave the N pole and curve round into the S pole. Where they <b>crowd together</b>, near the poles, the field is strongest. That is why the clips clung to the ends.

**Callout (warn):** Field lines are a drawing, not strings. The field is everywhere between them too. Two lines never cross, because a compass can point only one way at each spot.

**Changes:** `− the compass you dragged` · `+ compass needles all round` · `+ field lines from N to S`

**Metrics:** poles = N and S · force = — · field = strongest at the poles

### Step 7 · Two magnets · insight

**Title:** Field lines show the push and the pull

**Scene:** The needles go. Two magnets end to end (x 100–260 and 540–700, y 205–245) with their field lines, and a force arrow above each. A `toggle` picks the facing poles:

- **N facing S:** lines run straight across the gap from the left magnet's N to the right magnet's S; arrows point inward. Bottom: "lines run straight across the gap: they pull together".
- **N facing N:** lines from both N poles swerve away from each other; arrows point outward; a small dot (tone `accent`) at (400, 225) marks the neutral point. Bottom: "lines swerve apart: they push; the dot is the neutral point".

**Body:**

Put two magnets end to end. With N facing S, the lines run <b>straight across the gap</b> from one magnet to the other, and the magnets pull together.

With N facing N, the lines <b>swerve away</b> from each other, and the magnets push apart. Halfway between, the two fields cancel at a <b>neutral point</b>, where the field is zero.

**Callout (tip):** Sprinkle iron filings on paper over the magnets and tap it. The filings line up along the field and draw this pattern for you.

**Changes:** `− the needles` · `+ a second magnet` · `+ switch: N facing S or N facing N`

**Metrics:** poles = N + S · force = attract · field = lines join across (N facing N: N + N · repel · neutral point between)

**Interaction:** `toggle` "Facing poles": "N facing S", "N facing N". The right magnet flips, and the lines, arrows and metrics update.

### Step 8 · Earth is a magnet · insight

**Title:** Why a compass points north

**Scene:** The magnets go. Earth (`polygon` circle, tone `teal`, centre (400, 235), r 140) with a short bar magnet inside it standing upright: blue S at the top, red N at the bottom. Field lines leave the bottom (N) and curve round outside Earth into the top (S). A compass just outside the surface at latitude 20° N on the left, labelled "compass in India" (with a leader line), its red N end pointing up along the field. Above Earth: "geographic North Pole"; below: "geographic South Pole". Right, in two lines: "Earth's magnet:" / "S end in the north" (tone `blue`). Lines are cut at the edge of the picture (x 180–620, y 44–404).

**Body:**

Earth acts like a giant bar magnet, with field lines curving from the far south round to the far north. A compass needle lines up with Earth's field, so its N end points north, in Delhi or in London.

Unlike poles attract. So the magnetic pole near the geographic North Pole must be an <b>S pole</b>: it pulls the N end of every compass.

**Callout (warn):** The place called the North Magnetic Pole is, magnetically, a south pole. Its name comes from geography, not from the magnet.

**Changes:** `− the two magnets` · `+ Earth with a magnet inside` · `+ Earth's field lines` · `+ a compass in India`

**Metrics:** poles = S near the North Pole · force = pulls the N end north · field = Earth's field

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Earth goes. Three rows of small magnets with force arrows: N facing N pushing apart, "Like poles repel"; N facing S pulling together, "Unlike poles attract"; a magnet and an iron bar pulling together, "Either pole attracts iron".

**Body:**

- Every magnet has an <b>N pole and an S pole</b>, where its pull is strongest. They always come in pairs.
- <b>Like poles repel; unlike poles attract.</b> Either pole attracts iron, most steels, nickel and cobalt.
- The <b>magnetic field</b> is the space where a magnet pushes or pulls. A compass points along it.
- Field lines go from N round to S. Lines close together mean a strong field.
- Earth acts like a giant magnet, so a compass's N end points north.

**Callout (next):** Next: magnets aren't the only things with a field. An electric current makes one too, and you can switch it on and off.

**Changes:** `− Earth` · `+ the three rules`

**Metrics:** poles = N and S · force = like repel, unlike attract · field = N to S

## Recap

- Every magnet has a north pole and a south pole; they always come in pairs.
- Like poles repel, unlike poles attract; either pole attracts iron, most steels, nickel and cobalt.
- A magnetic field is the region where a magnet pushes or pulls; a compass needle points along it.
- Field lines run from N to S outside the magnet, never cross, and crowd together where the field is strong.
- Earth acts like a magnet whose S pole is near the geographic North Pole.

## Practice

1. The N pole of one magnet is brought near the S pole of another. Do they attract or repel? — **Answer:** attract — _Why:_ unlike poles attract.
2. Which of these does a magnet pick up: an iron nail, aluminium foil, a steel pin, copper wire, a plastic button? — **Answer:** the iron nail and the steel pin — _Why:_ only iron, most steels, nickel and cobalt are magnetic materials.
3. You snap a bar magnet into 3 pieces. How many N poles are there now? — **Answer:** 3 — _Why:_ every piece is a whole magnet with its own N and S.
4. In a field-line drawing, the lines are close together near the ends of a magnet and far apart beside its middle. Where is the field strongest? — **Answer:** near the ends (the poles) — _Why:_ lines close together mean a strong field.
5. One end of an unlabelled bar pushes away the N end of a compass needle. Is the bar a magnet? Which pole is that end? — **Answer:** yes; it is an N pole — _Why:_ iron would only attract, so a push proves the bar is a magnet; like poles repel, so that end is N.

## Visuals needed

- `barMagnet` (new, for kit `physics-2d`): a bar split into a red N half and a blue S half with letters, any length and angle. Until the kit exists: two `rect` polygons and two `text`s (turned with `turn`/`origin` in step 2).
- `compass` (new): a small disc with a two-colour needle pointing along a given direction; draggable. Until then: a faint `polygon` disc and two triangle `polygon`s.
- `fieldLines` (planned for `physics-2d`): field lines around a set of point poles, traced from N to S, with arrow heads. Until then: open `polygon`s traced in the lesson code from a point-pole model, with `arrows` on the middle side.
- `paperClip` (new): a small rounded outline that can hang at an angle. Until then: a stadium-shaped `polygon` with `turn`.
- Earth: a `polygon` circle with a small bar magnet inside, `compassRose` for directions.

## Next up

`electromagnets`: a current in a wire makes a magnetic field too, and coiling the wire round iron makes a magnet you can switch on and off.
