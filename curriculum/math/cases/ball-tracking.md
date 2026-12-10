---
id: ball-tracking
module: cases
category: sport
uses: [equation-of-a-line, linear-and-quadratic-graphs]
title: How ball tracking predicts an LBW
summary: The ball hit the pad, not the stumps. A straight line from above and a parabola from the side tell you where it was going.
level: intermediate
minutes: 7
requires: []
---

# How ball tracking predicts an LBW

## Why this matters

In cricket, a batter can be out "LBW" (leg before wicket) if the ball hits their leg pad but would have gone on to hit the stumps. Nobody can see a path that never happened. Ball tracking finds it with two graphs you know: a straight line seen from above, and a parabola seen from the side.

## Metrics (HUD)

| key    | label        | meaning                                    |
| ------ | ------------ | ------------------------------------------ |
| side   | Sideways     | where the ball is, sideways, at the stumps |
| height | Height       | how high the ball is at the stumps         |
| hit    | Hits stumps? | whether the path hits the stumps           |

## Storyboard

Story scene (side view, not to scale): ground `rect` at y 360; stumps (`segment`s with a bail) at x 690; batter (`counter` person) at x 600 with a pad (`rect`) on the front leg; the ball's path is a dashed `polygon` from the bowler's side, bouncing at x 330, to the pad.

Graph frame for both views: x 70–510, y 50–350. Across: metres past the bounce, 0 to 4.5. The stumps are 4 m past the bounce. The five tracked points (`point`s p0–p4) keep their ids, so they slide from the top view to the side view.

- Top view: up = sideways in cm, −20 to 20. Stumps: a thin `polygon` at x = 4 from −11.4 to 11.4 cm (about 23 cm wide).
- Side view: up = height in cm, 0 to 120. Stumps: a thin `polygon` at x = 4 from 0 to 71 cm.

### Step 1 · Hit the pad · problem

**Title:** Would it have hit the stumps?

**Scene:** Story scene. Ball on the pad, a red "?" on the dashed line between the pad and the stumps. Three small cameras (`rect` + `circle`) high at the top of the stage.

**Body:**

The ball bounces and hits the batter's pad, just in front of the stumps. The bowler appeals: "<b>LBW</b>!" That is out if the ball would have gone on to hit the stumps.

But the pad stopped it. How can anyone know where the ball was going?

**Changes:** `+ pitch, batter and stumps` · `+ ball path to the pad` · `+ "?" to the stumps`

**Metrics:** side = ? · height = ? · hit = ?

### Step 2 · From above · explore

**Title:** The tracked points, seen from above

**Scene:** The story scene fades. Top-view `axes` (across: "metres past the bounce", up: "sideways (cm)"). A pale pitch strip. Five `point`s at (0.5, −9.5), (1, −7), (1.5, −4.5), (2, −2), (2.5, 0.5); the last one labelled "pad". The stumps at x = 4, labelled "stumps".

**Body:**

Several cameras around the ground film the ball. A computer matches their pictures and works out where the ball was, many times each second.

Seen from above, here are five of those spots after the bounce. The last one is where the ball hit the pad, 2.5 m past the bounce. The stumps are 4 m past the bounce.

**Callout (concept):** Sideways is measured from the middle stump: below the centre line is to one side, above it is to the other side.

**Changes:** `− story scene` · `+ top-view graph` · `+ 5 tracked points` · `+ stumps`

**Metrics:** side = ? · height = ? · hit = ?

### Step 3 · A straight line · derive

**Title:** The points lie on a line

**Scene:** A solid `plot` line through the five points, from x 0 to 2.5. Small step marks: "+0.5 m" across and "+2.5 cm" up between two points. A `panel` at the right: "each 0.5 m: +2.5 cm", "slope m = 2.5 ÷ 0.5 = 5", "at x = 1: −7 = 5 + c", "c = −12", "y = 5x − 12".

**Body:**

From above, the ball travels in a straight line. Each 0.5 m along, it moves 2.5 cm sideways. So the <b>slope</b> (sideways cm per metre) is $m = 2.5 \div 0.5 = 5$.

Put one point into $y = mx + c$: at $x = 1$, $y = -7$, so $-7 = 5 + c$ and $c = -12$. The line is <b>$y = 5x - 12$</b>.

**Callout (tip):** Real points wobble a little. The computer picks the line that passes closest to all of them.

**Changes:** `+ line through the points` · `+ panel`

**Metrics:** side = ? · height = ? · hit = ?

### Step 4 · At the stumps · predict

**Title:** Where would it be at the stumps?

**Scene:** As step 3. After the reveal: a dashed extension of the line from x 2.5 to 4, a `point` at (4, 8) labelled "8 cm", inside the stumps.

**Body:**

The rule is $y = 5x - 12$, and the stumps are at $x = 4$. Where is the ball, sideways, when it reaches them?

After the reveal: $y = 5 \times 4 - 12 = 8$ cm. The stumps reach about 11.4 cm each side of the middle, so <b>8 cm is in line with the stumps</b>.

**Changes:** `+ dashed line to the stumps` · `+ point at 8 cm`

**Metrics:** side = ? (after the reveal: 8 cm) · height = ? · hit = ?

**Interaction:** `predict`: "At the stumps (x = 4), how far sideways is the ball?" Choices: "0.5 cm, where it hit the pad" (hint: "The ball was still moving sideways when it hit the pad. Would it suddenly go straight?") · "8 cm" (correct) · "20 cm" (hint: "From the pad to the stumps is 1.5 m more. At 5 cm per metre, how far is that?")

### Step 5 · From the side · derive

**Title:** Seen from the side: a parabola

**Scene:** The axes change to the side view (up: "height (cm)", 0 to 120). The points slide to (0.5, 13.75), (1, 25), (1.5, 33.75), (2, 40), (2.5, 43.75). A `plot` of $h = -5x^2 + 30x$ from 0 to 4 through them, dashed after 2.5. The stumps, 71 cm tall. A faint red dashed straight line from the last two points, reaching 55 cm at the stumps. A `point` at (4, 40). A `panel`: "$h = -5x^2 + 30x$", "x = 1: −5 + 30 = 25 ✓", "x = 2: −20 + 60 = 40 ✓", "x = 4: −80 + 120 = 40 cm", "stumps ≈ 71 cm → hits".

**Body:**

From the side, the points are not in a line. The ball rises after the bounce, then gravity pulls it down, so the path bends. The points fit a <b>parabola</b>: $h = -5x^2 + 30x$, with h in cm.

Check two points: at $x = 1$, $h = -5 + 30 = 25$; at $x = 2$, $h = -20 + 60 = 40$. At the stumps, $x = 4$: $h = -80 + 120 = 40$ cm. The stumps are about 71 cm tall, so <b>the ball hits them</b>: out!

**Callout (warn):** A straight line through the last two points would give 55 cm at the stumps. Gravity bends the path, so the side view needs a curve, not a line.

**Changes:** `~ top view → side view` · `~ points slide to their heights` · `+ parabola` · `+ wrong straight line (faint)` · `+ panel`

**Metrics:** side = 8 cm · height = 40 cm · hit = yes

### Step 6 · Bouncier balls · explore

**Title:** What if it bounced higher?

**Scene:** Side view with the parabola $h = -5x^2 + bx$ for the slider's b, its five tracked points, the point at the stumps and a label "hits" (result) or "goes over" (error). The `panel` shows the rule and the height at the stumps.

**Body:**

A ball that bounces more steeply has a bigger number b in $h = -5x^2 + bx$. Drag the slider and watch where the curve meets the stumps.

Up to $b = 37$ the ball still hits. At $b = 38$ the height at the stumps is $-80 + 152 = 72$ cm: it would <b>just clear the stumps</b>, so the batter is not out.

**Changes:** `− wrong straight line` · `+ slider for b` · `~ curve, points and verdict update`

**Metrics:** side = 8 cm · height = −80 + 4b cm · hit = yes / no

**Interaction:** `slider` "b (how steeply it rises)", 25 to 45, step 1, starts at 30. At 25: 20 cm, hits. At 37: 68 cm, hits. At 38: 72 cm, over. At 45: 100 cm, over.

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Two small graphs side by side: the top view with the line $y = 5x - 12$ reaching 8 cm, and the side view with the parabola reaching 40 cm, each with the stumps.

**Body:**

<ul class="takeaways"><li>Tracking turns the ball's flight into points on two graphs.</li><li>From above, the path is a straight line: $y = 5x - 12$ gives 8 cm sideways at the stumps.</li><li>From the side, gravity bends it into a parabola: $h = -5x^2 + 30x$ gives 40 cm high, below the 71 cm stumps.</li></ul>

<b>Maths used:</b> the equation of a line ($y = mx + c$ from slope and one point) and straight-line and parabola graphs.

**Changes:** `− panel` · `+ both views side by side`

**Metrics:** side = 8 cm · height = 40 cm · hit = yes

## Visuals needed

- Story scene: ground `rect`, stumps `segment`s, batter `counter` (person) with a pad `rect`, dashed `polygon` ball path, cameras (`rect` + `circle`).
- `axes` + `point`s that keep their ids while the frame changes from top view to side view.
- Stumps on each graph as a thin `polygon` in graph units.
- `plot` for the line and the parabola (solid where there are points, dashed beyond).
