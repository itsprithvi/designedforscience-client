---
id: points-lines-and-angles
module: 06-geometry-and-measurement
title: Points, lines, rays and measuring angles
summary: An angle is an amount of turn, not a length. See why, then measure any angle with a protractor.
level: intermediate
minutes: 8
requires: [what-is-a-number]
curricula: [CBSE 6, ICSE 6, IGCSE, IB MYP 1, Common Core 4.G.A.1, Common Core 4.MD.C.5-7]
---

# Points, lines, rays and measuring angles

## Why this matters

A door opens, a clock hand moves, a cricket bat swings. Each one turns. Geometry needs a way to say exactly how much something has turned. That amount is an angle, and by the end you will measure one yourself.

## Goals

1. Tell a point, segment, line and ray apart (ticks at step 3)
2. Know that an angle measures turn, in degrees (ticks at step 5)
3. Measure an angle with a protractor (ticks at step 6)
4. Name acute, right, obtuse, straight and reflex angles (ticks at step 7)

## Misconceptions this lesson fixes

- **Longer arms make a bigger angle** → two angles with very different arm lengths are measured; the short-armed one is bigger (step 8).
- **Read whichever number on the protractor you see first** → the protractor has two scales; you must count from the 0 on your starting arm (step 6).

## Metrics (HUD)

| key  | label | meaning                                    |
| ---- | ----- | ------------------------------------------ |
| turn | Turn  | size of the current angle, in degrees      |
| kind | Kind  | acute / right / obtuse / straight / reflex |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. Angles are measured anticlockwise from the rightward direction.

### Step 1 · Two openings · problem

**Title:** Which opening is bigger?

**Scene:** Two angles side by side. Left: `angle` angL, vertex `point` V1 at (180, 330), both arms `ray` 220 px long, one arm pointing right (0°), the other at 40°, ending near (349, 189). Right: `angle` angR, vertex `point` V2 at (560, 330), both arms only 90 px long, one arm at 0°, the other at 60°, ending near (605, 252). Each arc labelled `?` in the unknown tone. `text` q at (400, 80): "Which angle is bigger?"

**Body:**

Here are two corners, drawn with straight lines. One has long sides. One has short sides.

Which one is the <b>bigger angle</b>? Make a guess and keep it in your head. By the end of this lesson you will be able to check it exactly.

**Changes:** `+ two angles with unknown size`

**Metrics:** turn = ? · kind = ?

### Step 2 · Point and segment · explore

**Title:** Start with a dot

**Scene:** The two angles fade out. `point` A at (250, 260) labelled A. `point` B at (550, 260) labelled B. `segment` AB joins them.

**Body:**

A <b>point</b> is an exact position. It has no size at all. We draw it as a small dot and give it a capital letter, like A.

Join two points with a straight path and stop at both ends. That piece is a <b>line segment</b>, written AB. You can measure its length.

**Callout (concept):** A point marks a place. A segment is the straight path between two places.

**Changes:** `− the two angles` · `+ points A and B` · `+ segment AB`

**Metrics:** turn = ? · kind = ?

### Step 3 · Line and ray · explore

**Title:** Lines go on forever

**Scene:** `toggle` with three cases. Case "segment": as in step 2. Case "ray": the path keeps going past B to the right edge with an arrowhead; it still stops at A. Case "line": arrowheads at both edges, passing through A and B.

**Body:**

Keep going past B and never stop, but keep the stop at A. That is a <b>ray</b>: it starts at one point and goes on forever in one direction, like a beam from a torch.

Keep going in <b>both</b> directions and you get a <b>line</b>. A line has no ends, so it has no length you can measure. The arrows mean "this keeps going".

**Changes:** `~ segment AB can extend into a ray or a line`

**Metrics:** turn = ? · kind = ?

**Interaction:** `toggle`: segment / ray / line. The arrowheads and the name under the drawing (`text`: "segment AB", "ray AB", "line AB") update.

### Step 4 · Two rays, one corner · explore

**Title:** An angle is an amount of turn

**Scene:** Clear. Vertex `point` O at (300, 360). `ray` arm1 from O pointing right (0°), 300 px. `ray` arm2 from O, starting on top of arm1, then rotating anticlockwise. `angle` a between them with an arc. A `slider` controls arm2 from 0° to 180°.

**Body:**

Put two rays at the same starting point. That point is the <b>vertex</b>. The rays are the <b>arms</b>.

Now turn one arm away from the other, like opening a door. The amount you turned is the <b>angle</b>. Turn a little: small angle. Turn a lot: big angle.

**Callout (concept):** An angle measures how far one arm has turned from the other. It is not a distance.

**Changes:** `+ vertex O with two arms and an arc`

**Metrics:** turn = ? · kind = ?

**Interaction:** `slider`: drag arm2 from 0° to 180°. The arc grows and shrinks. The `turn` metric stays `?`, because we have no unit yet.

### Step 5 · Cutting a full turn · derive

**Title:** Where does "degree" come from?

**Scene:** `circle` c at (400, 260), radius 150, with arm2 sweeping one full turn around it. Then 360 tiny tick marks appear on the circle. `panel` on the right with three lines revealed one by one: "full turn = 360°", "half turn = 360° ÷ 2 = 180°", "quarter turn = 360° ÷ 4 = 90°". A small square marks the 90° corner.

**Body:**

We need a unit for turn. People long ago agreed to cut <b>one full turn into 360 equal steps</b>. Each step is called one <b>degree</b>, written 1°.

So a full turn is 360°. Half of it is 180°. A quarter of it is 90°. A 90° angle is the corner of a square page. It is called a <b>right angle</b>, and we mark it with a little square.

**Callout (tip):** 360 splits evenly into 2, 3, 4, 5, 6, 8, 9, 10 and 12 equal parts. That makes it handy.

**Changes:** `+ 360 equal steps around a full turn`

**Metrics:** turn = 360° → 180° → 90° (as each panel line appears) · kind = ?

### Step 6 · The protractor · technique

**Title:** Measure an angle with a protractor

**Scene:** `angle` m with vertex O at (400, 380): arm1 pointing right, arm2 at 50°. `protractor` p placed with its centre on O and its baseline on arm1. The protractor shows two scales: the inner one reads 0 on the right, the outer one reads 0 on the left. At arm2, the inner scale reads 50 and the outer scale reads 130. Highlight the inner scale's 0 on arm1, then count along it to 50.

**Body:**

A <b>protractor</b> is a half circle marked from 0° to 180°. Put its centre on the vertex. Line up its straight edge with one arm.

It has two rows of numbers. Use the row that shows <b>0 on the arm you started from</b>, and count up to the other arm. Here that gives 50°.

**Callout (warn):** The other row shows 130 at the same place. Before you read, ask: "Is this angle smaller or bigger than a square corner?" This one is smaller, so it must be 50°, not 130°.

**Changes:** `+ protractor on the angle`

**Metrics:** turn = 50° · kind = ?

**Interaction:** `predict`: "What does this angle measure?" Choices: 50°, 130°. Correct: 50°. Hint for 130°: "Which row reads 0 on the bottom arm? Count from there. Also, is this corner smaller than a square corner?"

### Step 7 · Names for angles · explore

**Title:** Five kinds of angle

**Scene:** The protractor stays. A `slider` turns arm2 all the way from 0° to 360°. A `text` label under the vertex shows the kind. A square marker appears at exactly 90°. Beyond 180°, the arc goes the long way round.

**Body:**

Angles get names by size. Smaller than a right angle (less than 90°) is <b>acute</b>. Exactly 90° is a <b>right angle</b>. Between 90° and 180° is <b>obtuse</b>.

Exactly 180° is a <b>straight angle</b>: the arms make one straight line. Between 180° and 360° is a <b>reflex</b> angle: the turn goes more than halfway round.

**Changes:** `~ arm2 can now turn the whole way round`

**Metrics:** turn = live slider value · kind = live name

**Interaction:** `slider`: arm2 from 0° to 360°. `turn` and `kind` update live: acute (0–89°), right (90°), obtuse (91–179°), straight (180°), reflex (181–359°).

### Step 8 · Back to the question · predict

**Title:** Do longer arms mean a bigger angle?

**Scene:** The two angles from step 1 return: angL (long arms) and angR (short arms). A `protractor` appears on angL and reads 40°. Then it moves to angR and reads 60°. Then arm lengths animate: angL's arms shrink to 90 px, angR's arms grow to 220 px; both arcs keep their size labels 40° and 60°.

**Body:**

Measure them. The long-armed angle is <b>40°</b>. The short-armed angle is <b>60°</b>. The short one is bigger!

Watch the arms grow and shrink. The turn between them never changes, so the angle never changes. <b>Arm length has nothing to do with angle size.</b>

**Callout (warn):** Long arms can make an angle look bigger, but an angle measures turn, not length. Stretching or shortening the arms changes nothing.

**Changes:** `~ angL = 40°, angR = 60°` · `~ arm lengths swap`

**Metrics:** turn = 40° and 60° · kind = acute

**Interaction:** `predict`: "Which angle is bigger?" Choices: the long-armed one; the short-armed one; they are equal. Correct: the short-armed one. Hint for "long-armed": "Measure the turn between the arms, not how long they are." Hint for "equal": "Put the protractor on each one. Do they read the same?"

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Small icons in a row: a point, a segment, a ray, a line, and an angle with a protractor on it reading 50°.

**Body:**

- A point is a position; a segment has two ends; a ray has one end; a line has none.
- An angle is the amount of turn between two arms that share a vertex.
- One full turn is 360°, a half turn is 180°, a right angle is 90°.
- Acute < 90° < obtuse < 180° < reflex < 360°.
- On a protractor, count from the 0 on your starting arm.
- Arm length never changes the size of an angle.

**Callout (next):** Next: when two angles sit side by side, their sizes are linked. You will find the missing one without a protractor.

**Changes:** `− the comparison angles` · `+ summary icons`

**Metrics:** turn = 50° · kind = acute

## Recap

- A point is a position; a segment has two ends, a ray one, a line none.
- An angle measures turn between two arms from one vertex.
- Full turn 360°, half turn 180°, right angle 90°.
- Acute < 90°, right = 90°, obtuse 90°–180°, straight = 180°, reflex 180°–360°.
- Read the protractor scale that starts at 0 on your arm.
- Arm length does not change angle size.

## Practice

1. How many degrees are in a quarter turn? — **Answer:** 90° — _Why:_ $360° \div 4 = 90°$.
2. Is an angle of 135° acute, right, obtuse or reflex? — **Answer:** obtuse — _Why:_ it is more than 90° and less than 180°.
3. What angle do the hands of a clock make at 3 o'clock? — **Answer:** 90° — _Why:_ the hands point at 12 and 3, a quarter of the way round.
4. The minute hand moves from 12 to 4. How many degrees has it turned? — **Answer:** 120° — _Why:_ 12 equal gaps share 360°, so each gap is $30°$, and $4 \times 30° = 120°$.
5. A door is open 70°. How big is the reflex angle on the other side of the hinge? — **Answer:** 290° — _Why:_ the two angles together make a full turn: $360° - 70° = 290°$.

## Visuals needed

- `point`, `segment`, `ray`, `line`: labelled primitives; `line` and `ray` draw arrowheads at the stage edge.
- `angle`: vertex + two arm directions + arm lengths; arc with label; square marker at exactly 90°; reflex arcs drawn the long way; arm length animatable independently of angle.
- `protractor`: half-circle 0–180° with inner and outer scales running in opposite directions; can be placed with centre and baseline on an angle; highlight one scale.
- `circle`: with optional 360 tick marks.
- `panel`: three revealed lines.

## Next up

`angle-relationships`: Angles that sit side by side or across from each other are linked, so you can find them without a protractor.
