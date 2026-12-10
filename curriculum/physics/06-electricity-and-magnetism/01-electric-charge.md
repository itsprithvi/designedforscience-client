---
id: electric-charge
module: 06-electricity-and-magnetism
title: 'Charge: why a rubbed balloon sticks'
summary: Rub a balloon on your hair and it pulls your hair up and sticks to the wall. Find the tiny charges behind the trick, and the rule they follow.
level: beginner
minutes: 8
requires: [what-is-a-force]
curricula: [CBSE 8, ICSE 8, TN 8, IGCSE]
---

# Charge: why a rubbed balloon sticks

## Why this matters

Rub a balloon on your hair. Your hair rises to meet it, and the balloon sticks to the wall as if glued. Nothing is touching your hair, yet something pulls it. That pull is the same force that lightning, phone screens and every electric circuit depend on. This lesson finds out what it is.

## Goals

1. Say that everything contains positive and negative charges, usually in equal numbers (ticks at step 2)
2. Explain charging by rubbing as electrons moving, with the total charge unchanged (ticks at step 3)
3. Use the rule: like charges repel, unlike charges attract (ticks at step 5)
4. See that the force gets stronger as charges get closer, and use that to explain why a balloon sticks to a neutral wall (ticks at step 7)

## Misconceptions this lesson fixes

- **Rubbing makes charge** → rubbing only moves electrons from hair to balloon; +2 and −2 still add up to 0 (step 3).
- **Positive charges move when things are rubbed** → only the light, negative electrons move; the positive charges stay in place (step 3).
- **Two rubbed balloons will attract** → both gained electrons, so both are negative and they push apart (step 4).
- **A charged object can only attract an oppositely charged object** → it also pulls on neutral things like walls and bits of paper (steps 5 and 7).

## Metrics (HUD)

| key   | label         | meaning                                                                   |
| ----- | ------------- | ------------------------------------------------------------------------- |
| left  | Left: charge  | overall charge of the object on the left (counted in the picture's signs) |
| right | Right: charge | overall charge of the object on the right                                 |
| force | Force         | push apart, pull together, or how strong the push is                      |

Charges are counted in the picture's units: each + or − sign stands for billions of real charges. Checked values (python3): push at distance d compared with the push at 40 cm is $(40/d)^2$: 40 cm → 1, 35 cm → 1.31 (1.3), 30 cm → 1.78 (1.8), 25 cm → 2.56 (2.6), 20 cm → 4, 15 cm → 7.11 (7.1), 10 cm → 16. One electron has a charge of −1.6 × 10⁻¹⁹ C; 3.2 × 10⁻⁸ C ÷ 1.6 × 10⁻¹⁹ C = 2 × 10¹¹ electrons. Hanging balloons (step 4): threads 200 units long swing out 18°, so each balloon moves 200 × sin 18° = 62 units sideways.

## Storyboard

### Step 1 · The balloon trick · problem

**Title:** Why does a rubbed balloon pull your hair?

**Scene:** On the left, a head (`circle`, filled, with two eye dots) on shoulders (`polygon`). Nine strands of hair (`segment`s) rise from the top of the head and lean towards a red balloon (`polygon` ellipse, with a knot and string) at (430, 170), labelled "rubbed on hair". On the right, a wall (`polygon`, x 690–780) with a second red balloon stuck to it, labelled "stuck!". At the top: "Why does the balloon pull hair and stick to walls?" (tone `unknown`).

**Body:**

Rub a balloon on your hair for a few seconds, then lift it a little away. Your hair <b>rises towards the balloon</b>, even though nothing touches it.

Press the balloon against a wall and let go. It stays there. What is pulling on the hair and on the wall?

**Callout (concept):** A force is a push or a pull. Most forces need things to touch. This one works across a gap.

**Changes:** `+ head with hair rising to a rubbed balloon` · `+ a balloon stuck to the wall` · `+ the question`

**Metrics:** left = ? · right = ? · force = ?

### Step 2 · Plus and minus · explore

**Title:** Everything holds plus and minus charges

**Scene:** The head, balloons and wall go. Two zoomed-in boxes (`polygon`, x 50–350 and 450–750, y 110–340), titled "Hair (zoomed in)" and "Balloon (zoomed in)". In each, six pairs of charges: a red + (`counter`, r 14, text "+") beside a blue − (`counter`, r 14, text "−"), in 3 columns × 2 rows. Under each box: "6 plus, 6 minus: charge 0". At the bottom: "Equal + and −: no overall charge".

**Body:**

All matter holds two kinds of <b>electric charge</b>: positive (+) and negative (−). The negative charges are carried by <b>electrons</b>, tiny light particles in the outer parts of every atom. The positive charges sit deep inside the atoms and stay put.

Normally there are equal numbers of each. The + and − cancel out, so the hair and the balloon are <b>neutral</b>: no overall charge.

**Callout (concept):** Charge is measured in coulombs (C). One electron has a charge of $-1.6 \times 10^{-19}$ C, so each sign in these pictures stands for billions of real charges.

**Changes:** `− the balloon trick` · `+ zoomed-in hair and balloon` · `+ 6 plus and 6 minus in each`

**Metrics:** left = 0 · right = 0 · force = none

### Step 3 · Rubbing moves electrons · derive

**Title:** Rubbing moves charge; it doesn't make it

**Scene:** As step 2, but two blue electrons slide out of the hair box, along an arrow labelled "2 electrons", into the balloon box (they settle between its two rows). The captions change: hair "6 plus, 4 minus: charge +2", balloon "6 plus, 8 minus: charge −2". The bottom line becomes "Total charge: +2 and −2 make 0".

**Body:**

When you rub, the balloon's rubber grabs some electrons from your hair. Here 2 electrons move across.

Now count. The hair has 6 + and 4 −: overall <b>+2</b>, positive. The balloon has 6 + and 8 −: overall <b>−2</b>, negative. Add them: $(+2) + (-2) = 0$. The total is still 0, exactly as before you rubbed.

**Callout (warn):** Rubbing doesn't create charge. It only moves electrons from one thing to the other, so the total stays the same. And it is the negative electrons that move; the positive charges never leave their atoms.

**Changes:** `~ 2 electrons move from hair to balloon` · `~ captions: +2 and −2` · `~ total: still 0`

**Metrics:** left = +2 (hair) · right = −2 (balloon) · force = ?

### Step 4 · Two balloons · predict

**Title:** What do two rubbed balloons do?

**Scene:** The boxes go. A rod (`segment`, y 60) with two threads hanging from it (pivots at x 330 and 470). On each thread a red balloon (centre 200 units below its pivot), each with three small blue − signs on it. Under them: "both rubbed on hair". After the reveal: both threads swing out 18°, the balloons move 62 units apart each way, and a push arrow (`segment`, tone `accent`, label "push") points outward from each balloon.

**Body:**

Rub two balloons on your hair and hang them side by side on threads. Both have picked up electrons. What happens?

After the reveal:

They <b>push each other apart</b>. Both balloons gained electrons, so both are negative. Two charges of the same kind push away from each other.

**Changes:** `+ two balloons on threads, both rubbed` · `~ (after you answer) the threads swing apart`

**Metrics:** left = −2 · right = −2 · force = ? (after the reveal: push apart)

**Interaction:** `predict`: "The two rubbed balloons…" Choices: (a) "swing together and touch" (b) "swing apart" ✔ (c) "hang straight down: charges only pull on hair and walls". Hint for (a): "Both were rubbed on hair, so both picked up extra electrons. They have the same kind of charge." Hint for (c): "Charged things push or pull on each other too, even across a gap."

### Step 5 · The rule · explore

**Title:** Like charges repel, unlike charges attract

**Scene:** The balloons go. Two charged balls (`counter`, r 32) at (250, 200) and (550, 200), each with a force arrow (`segment`, length 80, tone `accent`) drawn on it. Under them a big rule line and a smaller explanation. A `toggle` picks the pair:

- **− and −:** both blue "−"; arrows point outward. "Like charges repel" / "both negative: they push each other apart".
- **+ and +:** both red "+"; arrows outward. "Like charges repel" / "both positive: they push each other apart".
- **+ and −:** red "+" and blue "−"; arrows point inward. "Unlike charges attract" / "one of each: they pull each other together".
- **− and neutral:** blue "−" and grey "0"; shorter inward arrows (40). "Charges pull on neutral things too" / "a weaker pull: you will see why in step 7".

**Body:**

Try each pair. Two charges of the same kind, both − or both +, <b>repel</b>: they push each other apart. A + and a − <b>attract</b>: they pull each other together.

The last pair is a surprise. A charged ball also pulls on a neutral one, though more weakly. That is your hair and the wall.

**Callout (tip):** Each object feels its own force: the arrows are drawn on the ball they act on, equal in size and opposite in direction.

**Changes:** `− balloons` · `+ two charged balls with force arrows` · `+ switch between four pairs`

**Metrics:** left = − · right = − · force = push apart (+ and +: + · + · push apart; + and −: + · − · pull together; − and neutral: − · 0 · weak pull)

**Interaction:** `toggle`: "− and −", "+ and +", "+ and −", "− and neutral". The signs, the arrows, the rule and the metrics update.

### Step 6 · Closer is stronger · explore

**Title:** Halve the gap, four times the push

**Scene:** Two small negative balls (`counter`, r 24, text "−") on a line at y 200, centred on x 400, 8 units per cm apart. A push arrow on each points outward; its length is 12 units × how many times stronger the push is than at 40 cm. A dimension `segment` under the balls shows the distance ("40 cm"). Readout `text`: "push: 1 × as strong as at 40 cm". The slider sets the distance.

**Body:**

Drag the balls closer. The closer they are, the <b>harder they push</b>. Halve the distance from 40 cm to 20 cm and the push becomes 4 times as strong. Halve it again to 10 cm: 16 times.

That is why the balloon lifts your hair from a few centimetres away, but not from across the room.

**Callout (concept):** Our model: each ball's charge sits at its centre, and distance is measured centre to centre. A later lesson shows why halving the distance gives exactly 4 times the force.

**Changes:** `− the pairs switch` · `+ two negative balls with push arrows` · `+ distance slider`

**Metrics:** left = − · right = − · force = 1 × (live: 30 cm → 1.8 ×, 20 cm → 4 ×, 15 cm → 7.1 ×, 10 cm → 16 ×)

**Interaction:** `slider`: distance, 10–40 cm in steps of 5 cm (starts at 40 cm). The balls, the arrows, the distance label, the readout and the metrics update live.

### Step 7 · The neutral wall · insight

**Title:** Why the balloon sticks to a wall

**Scene:** The balls go. Left: the red balloon (centre (300, 230)) with four blue − signs, labelled "balloon". Right: a wall (`polygon`, x 420–760, y 60–400, labelled "wall (neutral)") holding 12 atoms, each a red + with its blue − pushed slightly to the right, away from the balloon. On the balloon: a long arrow pointing right towards the wall (tone `result`) and a short arrow pointing left (tone `muted`). Under the balloon: "big pull: the + charges are closer" and "small push: the − charges are farther".

**Body:**

The balloon's extra electrons push the wall's electrons <b>a tiny bit away</b>. They can't leave their atoms, but each one shifts slightly. Now the wall's + charges are a little closer to the balloon than its − charges.

The near + charges pull on the balloon. The far − charges push it. Closer is stronger, so <b>the pull wins</b> and the balloon sticks. The hair is pulled up the same way.

**Callout (tip):** This is how a rubbed comb picks up bits of paper. So a pull doesn't prove the other thing is charged. Only a push does.

**Changes:** `− the two balls` · `+ balloon beside a neutral wall` · `+ shifted charges in the wall` · `+ big pull and small push`

**Metrics:** left = − (balloon) · right = 0 (wall) · force = pull: it sticks

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Three rows of small charged balls (`counter`, r 22) with force arrows: "− −" pushing apart, "+ −" pulling together, "− 0" pulling weakly. Beside each row: "Like charges repel", "Unlike charges attract", "Charges pull neutral things too".

**Body:**

- Everything holds <b>positive and negative charges</b>, usually equal, so it is neutral.
- Rubbing moves <b>electrons</b> (−) from one thing to another. The one that gains them turns negative, the other positive, and the total stays the same.
- <b>Like charges repel; unlike charges attract.</b>
- The force works across a gap, and gets stronger as the charges get closer: half the distance, 4 times the force.
- A charged object pulls on neutral things by shifting their charges a little.

**Callout (next):** Next: what happens when charges don't stay put, but flow? That flow is an electric current.

**Changes:** `− balloon and wall` · `+ the three rules`

**Metrics:** left = − or + · right = −, + or 0 · force = like repel, unlike attract

## Recap

- All matter contains positive and negative charges; equal numbers make it neutral.
- Rubbing transfers electrons; charge is never created or destroyed.
- Gaining electrons makes an object negative; losing them makes it positive.
- Like charges repel, unlike charges attract, and both work across a gap.
- The force grows as the distance shrinks: halve the distance, 4 times the force.

## Practice

1. A plastic ruler is rubbed with a cloth and gains electrons. Is the ruler now positive or negative? — **Answer:** negative — _Why:_ electrons carry negative charge, so extra electrons make it negative overall.
2. Two charged balloons push each other apart. What can you say about their charges? — **Answer:** they are the same kind (both − or both +) — _Why:_ only like charges repel; a pull could also mean one of them is neutral.
3. In a picture, a rod has 10 + and 13 − signs. What is its overall charge? It then loses 5 electrons. What is its charge now? — **Answer:** −3, then +2 — _Why:_ 10 − 13 = −3; after losing 5 electrons it has 8 −, and 10 − 8 = +2.
4. Two charged balls 30 cm apart push each other with some force. You move them to 15 cm apart. How many times stronger is the push? — **Answer:** 4 times — _Why:_ halving the distance makes the force 4 times as strong.
5. A rubbed balloon has an extra charge of $-3.2 \times 10^{-8}$ C. Each electron carries $-1.6 \times 10^{-19}$ C. How many extra electrons does it have? — **Answer:** $2 \times 10^{11}$ (200 billion) — _Why:_ number = total charge ÷ charge of one electron = $3.2 \times 10^{-8} \div 1.6 \times 10^{-19} = 2 \times 10^{11}$.

## Visuals needed

- `charge` (new, for kit `physics-2d`): a small + or − sign in a circle (red or blue), or a neutral "0". Until the kit exists: `counter` with `text` "+", "−" or "0".
- `balloon` (new): an ellipse with a knot and string, with optional − signs on it, hanging from a thread at an angle. Until the kit exists: `polygon` ellipse and knot, `segment` string and thread, `counter` signs.
- `force` (planned for `physics-2d`): force arrows drawn on the object they act on, length in proportion to the force. Until the kit exists: `segment` with `arrow`.
- Zoomed-in boxes: `polygon` rectangles with paired `counter` charges that keep their ids, so the moved electrons slide across.
- A head with hair: `circle`, `polygon` shoulders, `segment` strands.

## Next up

`current`: charges can do more than sit on a balloon; when they flow through a wire, that flow is an electric current.
