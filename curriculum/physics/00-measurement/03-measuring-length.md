---
id: measuring-length
module: 00-measurement
title: Rulers, vernier callipers and screw gauges
summary: A ruler says a marble is "between 15 and 16 mm". Two clever scales read it to 0.1 mm, and a wire to 0.01 mm.
level: beginner
minutes: 9
requires: [si-units]
curricula: [CBSE 6, ICSE 9, TN 9, CBSE 11, ISC 11, IGCSE]
---

# Rulers, vernier callipers and screw gauges

## Why this matters

A ruler is fine for a book, but try measuring a marble or a wire with it: the answer falls between two millimetre marks. Engineers, doctors and jewellers need far finer readings. In this lesson you learn to read a ruler properly, and then two tools that read a tenth and a hundredth of a millimetre.

## Goals

1. Read a ruler correctly, with your eye straight above the mark (ticks at step 2)
2. Read a vernier calliper to 0.1 mm (ticks at step 4)
3. Read a screw gauge to 0.01 mm (ticks at step 6)
4. Choose the right tool for the job (ticks at step 7)

## Misconceptions this lesson fixes

- **It doesn't matter where you look from** → from the side the same pencil reads 8.2 cm or 8.6 cm instead of 8.4 cm (step 2).
- **Read the main scale where the vernier line lines up** → that gives 22 mm; the main scale is read at the vernier's zero, 15 mm (step 4).
- **Vernier line 7 means 0.07 mm** → each vernier line is worth 0.1 mm, so line 7 is 0.7 mm (step 4).
- **The half-millimetre mark on a screw gauge can be ignored** → missing it reads 0.23 mm instead of 0.73 mm (step 6).

## Metrics (HUD)

| key     | label         | meaning                                        |
| ------- | ------------- | ---------------------------------------------- |
| tool    | Tool          | the measuring tool in use                      |
| step    | Smallest step | its least count: the smallest step it can read |
| reading | Reading       | what it reads                                  |

Checked numbers: vernier 10 divisions = 9 mm, so 1 division = 0.9 mm and the least count is 1 − 0.9 = 0.1 mm. Marble: zero at 15.7 mm, line 7 is at 15.7 + 7 × 0.9 = 22.0 mm, on the 22 mm mark; reading 15 + 7 × 0.1 = 15.7 mm. On the ruler the marble's faces are at 10 mm and 25.7 mm, so it reads "between 15 and 16 mm". Screw gauge: pitch 0.5 mm, 50 thimble marks, least count 0.5 ÷ 50 = 0.01 mm; wire 0.5 + 23 × 0.01 = 0.73 mm. Parallax: the pencil ends at 8.4 cm; the sight lines from the left and right reach the scale 2 mm away, at 8.6 cm and 8.2 cm.

## Storyboard

### Step 1 · Between two marks · problem

**Title:** How wide is the marble?

**Scene:** A centimetre `ruler` along the bottom (x 80–720, y 300, 0–4 cm, 10 mm ticks per cm; 16 units per mm). A big marble (`counter`, marble style, r 125.6 = 7.85 mm) sits on it, held between two blocks (`polygon` rectangles, y 90–290): the left block's face at the 1.0 cm mark, the right block's face at 2.57 cm. Thin dashed guides (`segment`) run from each face down to the ruler. "block" labels above the blocks. On the right: `text` "How wide?" and a big "? mm" (tone `unknown`).

**Body:**

A ruler is marked in millimetres (mm): 10 of them make a centimetre. To measure a marble, hold it between two blocks and read where the blocks' faces meet the ruler.

The left face is at 1.0 cm. The right face is between 2.5 cm and 2.6 cm. So the marble is between 15 mm and 16 mm wide. How can you read it more finely than the smallest mark?

**Callout (concept):** The smallest step a tool can read is called its least count. A ruler's least count is 1 mm.

**Changes:** `+ ruler` · `+ marble between two blocks` · `+ the question`

**Metrics:** tool = Ruler · step = 1 mm · reading = ?

### Step 2 · Where you look · explore

**Title:** Read a ruler the right way

**Scene:** The marble and blocks go. A close-up seen from the side: the `ruler` (x 100–700, y 240) now shows 7–10 cm. A pencil (`polygon`, tip at (380, 185), the 8.4 cm point) lies on it, its tip a little above the marks. Three eyes (`circle` + `counter` pupil) at y 70: left, straight above the tip, and right; the chosen one is dark, the others faint. A dashed sight line (`segment`) runs from the chosen eye past the tip to the scale. A `text` under the ruler: "You read 8.6 cm: too big" (tone `error`), "You read 8.4 cm: correct" (tone `result`) or "You read 8.2 cm: too small" (tone `error`).

**Body:**

The pencil's tip lies a little above the ruler's marks. So where you put your eye changes the mark you see behind the tip.

Switch the eye. From the left you read 8.6 cm, and from the right 8.2 cm. Only from <b>straight above</b> do you read the true length, 8.4 cm.

**Callout (warn):** Looking at a scale from the side gives the wrong reading. This is called parallax error. Always put your eye straight above the mark (or level with it, for a scale on a wall).

**Changes:** `− marble and blocks` · `+ pencil on a ruler, seen from the side` · `+ three places for your eye`

**Metrics:** tool = Ruler · step = 1 mm · reading = 8.6 cm (above → 8.4 cm, right → 8.2 cm)

**Interaction:** `toggle`: "Eye to the left", "Eye straight above", "Eye to the right" (starts on the left). The eye, the sight line, the reading text and the metrics update.

### Step 3 · The vernier trick · derive

**Title:** How a sliding scale reads 0.1 mm

**Scene:** The pencil and eyes go. Top left: a small vernier calliper (`polygon`s: a beam, a fixed jaw and a sliding jaw with its housing; 6 units per mm) whose jaws open as the slider moves. Top right: a `panel` titled "Least count": "10 vernier steps = 9 mm", "1 vernier step = 0.9 mm", "$1\ \text{mm} - 0.9\ \text{mm} = 0.1\ \text{mm}$". Below, a zoomed view of the two scales (40 units per mm): the main scale (`polygon` bar, `segment` ticks every mm, labels "0", "5", "10", "15" mm) and under it the sliding vernier scale (blue bar, 10 steps of 36 units, labels "0", "5", "10"). The vernier line that lines up with a main-scale mark, and that mark, turn `result` and thicker. A `text` below: "Jaws open 0.3 mm: line 3 lines up".

**Body:**

A <b>vernier calliper</b> grips an object between two jaws. One jaw slides, and it carries a small second scale: the <b>vernier scale</b>.

The vernier fits 10 steps into 9 mm, so each step is 0.9 mm: <b>0.1 mm shorter</b> than a millimetre. Open the jaws 0.3 mm and line 3 lands on the 3 mm mark, because 0.3 mm + 3 × 0.9 mm = 3 mm. Drag the slider and watch which line lines up.

**Callout (insight):** The line that lines up tells you how many tenths of a millimetre to add. So a vernier calliper's least count is 0.1 mm.

**Changes:** `− pencil and eyes` · `+ vernier calliper` · `+ zoomed main and vernier scales` · `+ jaw slider`

**Metrics:** tool = Vernier calliper · step = 0.1 mm · reading = 0.3 mm (live: the jaw gap)

**Interaction:** `slider`: jaw gap, 0–2 mm in steps of 0.1 mm (starts at 0.3 mm). The jaws, the vernier scale, the lined-up line, the text and the metrics update.

### Step 4 · Read the marble · predict

**Title:** How wide is the marble?

**Scene:** The marble (`counter`, marble style, r 47.1 = 7.85 mm at 6 units per mm) is now held in the small calliper's jaws. The zoomed scales show 10–26 mm: the vernier's zero sits between the 15 and 16 mm marks, and line 7 lines up with the 22 mm mark (highlighted). The panel, titled "Reading", shows "Main scale: ?" and "Vernier line: ?". After the reveal it reads "Main scale: 15 mm", "Line 7: 7 × 0.1 mm = 0.7 mm", "Marble: 15.7 mm" (highlighted), and the text below becomes "Marble: 15.7 mm".

**Body:**

Now the marble sits between the jaws. Read two things. First, where is the vernier's <b>zero</b> on the main scale? Second, which vernier line lines up exactly with a main-scale mark?

After the reveal:

The zero is just past <b>15 mm</b>, and <b>line 7</b> lines up. Each line is worth 0.1 mm, so the marble is 15 mm + 7 × 0.1 mm = <b>15.7 mm</b>.

The ruler could only say "between 15 and 16 mm". The vernier says 15.7 mm.

**Callout (tip):** Read the main scale at the vernier's zero. Then add the lined-up line × 0.1 mm.

**Changes:** `+ marble in the jaws` · `~ scales move to 10–26 mm` · `~ (after you answer) the reading fills in`

**Metrics:** tool = Vernier calliper · step = 0.1 mm · reading = ? (after the answer: 15.7 mm)

**Interaction:** `predict`: "How wide is the marble?" Choices: (a) "16 mm" (b) "22 mm" (c) "15.7 mm" ✔ (d) "15.07 mm". Hint for (a): "16 mm is the nearest main-scale mark. The vernier tells you how far past 15 mm the zero is." Hint for (b): "22 mm is the mark that line 7 meets. Read the main scale at the vernier's zero, not at the line that lines up." Hint for (d): "Each vernier line is worth 0.1 mm, so line 7 means 0.7 mm, not 0.07 mm."

### Step 5 · The screw gauge · explore

**Title:** A screw that reads 0.01 mm

**Scene:** The calliper and scales go. A screw gauge seen from the side, drawn large (70 units per mm): a C-shaped frame (`polygon`, open), the anvil on the left (face at x 110), the spindle (`polygon` bar) moving with the thimble, the sleeve (from x 350) with a reference line, millimetre marks above it ("0", "1", "2") and half-millimetre marks below it, and the thimble (`polygon`, x from 370 + 70 × gap) with its edge marks (one per 0.01 mm, numbered every 5) sliding past the line. Labels "anvil", "sleeve" and "thimble". Top right a `panel` titled "Least count": "1 turn = 0.5 mm", "50 marks: 1 mark = 0.01 mm". Bottom right a `panel` with the reading: "Sleeve 1 mm + thimble 25 × 0.01 mm", "Gap: 1.25 mm".

**Body:**

For something thinner, like a wire, use a <b>screw gauge</b> (also called a micrometer). Turning the <b>thimble</b> screws the spindle towards the anvil, or away from it.

One full turn moves it <b>0.5 mm</b>. The thimble has 50 marks round its edge, so one mark is 0.5 mm ÷ 50 = <b>0.01 mm</b>. Drag the slider to turn it.

**Callout (concept):** To read it, add two parts. The sleeve shows whole and half millimetres; the thimble mark on the line adds hundredths of a millimetre.

**Changes:** `− calliper and scales` · `+ screw gauge` · `+ thimble slider`

**Metrics:** tool = Screw gauge · step = 0.01 mm · reading = 1.25 mm (live: the gap)

**Interaction:** `slider`: gap, 0–2.5 mm in steps of 0.01 mm (starts at 1.25 mm). The spindle, the thimble, its marks, the reading panel and the metrics update.

### Step 6 · Read the wire · predict

**Title:** How thick is the wire?

**Scene:** As step 5, with the gap at 0.73 mm and a copper wire (`circle`, filled, tone `accent`) gripped between the anvil and the spindle. The sleeve shows the 0 mm mark above the line and the 0.5 mm mark below it; thimble mark 23 is on the line. The reading panel shows "Sleeve: ? mm" and "Thimble: ? × 0.01 mm". After the answer: "Sleeve 0.5 mm + thimble 23 × 0.01 mm", "Wire: 0.73 mm".

**Body:**

A copper wire is gripped between the anvil and the spindle. Read the sleeve first, then the thimble mark on the line. How thick is the wire?

After the reveal:

The sleeve shows the half-millimetre mark below the line: <b>0.5 mm</b>. Thimble mark 23 is on the line: 23 × 0.01 mm = 0.23 mm. So the wire is 0.5 mm + 0.23 mm = <b>0.73 mm</b>.

**Callout (tip):** Before you measure, close the gauge with nothing inside. If it doesn't read 0.00 mm, that "zero error" must be taken off every reading.

**Changes:** `+ wire in the gauge` · `~ gap → 0.73 mm` · `~ (after you answer) the reading fills in`

**Metrics:** tool = Screw gauge · step = 0.01 mm · reading = ? (after the answer: 0.73 mm)

**Interaction:** `input`: "The wire is … mm thick." Answer 0.73, tolerance 0.001. Hint for 0.23: "You missed the half-millimetre mark below the line. Add 0.5 mm." Hint for 23 or 23.5: "Thimble marks are hundredths of a millimetre: 23 marks = 0.23 mm." Any other answer: "Sleeve: 0.5 mm. Thimble: 23 × 0.01 mm = 0.23 mm. Add them."

### Step 7 · Pick the tool · insight

**Title:** The right tool for the job

**Scene:** The screw gauge goes. A `table` in the middle: "Tool | Smallest step | Good for", rows "Ruler | 1 mm | books, pencils, rooms", "Vernier calliper | 0.1 mm | marbles, coins, pipes", "Screw gauge | 0.01 mm | wires, paper, hair". Under it a `text`: "A human hair: about 0.07 mm".

**Body:**

Each tool reads a step 10 times smaller than the one before: a ruler reads 1 mm, a vernier calliper 0.1 mm and a screw gauge 0.01 mm.

Choose the tool to suit the job. A screw gauge can't hold a book, and a ruler can't measure a hair: a human hair is only about 0.07 mm thick.

**Changes:** `− screw gauge` · `+ table of the three tools`

**Metrics:** tool = Screw gauge · step = 0.01 mm · reading = 0.73 mm

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. A `panel` of rules across the stage.

**Body:**

- Read a scale with your eye <b>straight above</b> the mark, or you get parallax error.
- The <b>least count</b> is the smallest step a tool can read: ruler 1 mm, vernier calliper 0.1 mm, screw gauge 0.01 mm.
- Vernier: main scale at the vernier's zero, plus <b>lined-up line × 0.1 mm</b>.
- Screw gauge: sleeve (whole and half mm), plus <b>thimble mark × 0.01 mm</b>.
- Check the zero first, and pick the tool that suits the size.

**Callout (next):** Next: measuring time. How do clocks, pendulums and stopwatches split a second?

**Changes:** `− table` · `+ recap card`

**Metrics:** tool = Screw gauge · step = 0.01 mm · reading = 0.73 mm

## Recap

- Eye straight above the mark: no parallax error.
- Least count: ruler 1 mm, vernier calliper 0.1 mm, screw gauge 0.01 mm.
- Vernier reading = main scale (at the vernier zero) + line × 0.1 mm.
- Screw-gauge reading = sleeve + thimble mark × 0.01 mm.
- Check for zero error; choose the tool to suit the size.

## Practice

1. A leaf's ends are at the 2.0 cm and 9.3 cm marks of a ruler. How long is it? — **Answer:** 7.3 cm (73 mm) — _Why:_ 9.3 cm − 2.0 cm = 7.3 cm.
2. On a vernier calliper the zero is just past 23 mm on the main scale, and line 4 lines up. What is the reading? — **Answer:** 23.4 mm — _Why:_ 23 mm + 4 × 0.1 mm = 23.4 mm.
3. A screw gauge's sleeve shows 3 mm with no half-millimetre mark past it, and thimble mark 41 is on the line. What is the reading? — **Answer:** 3.41 mm — _Why:_ 3 mm + 41 × 0.01 mm = 3.41 mm.
4. You wind a thin wire 20 times round a pencil, turns touching. The 20 turns cover 16 mm on a ruler. How thick is the wire? — **Answer:** 0.8 mm — _Why:_ 16 mm ÷ 20 = 0.8 mm; measuring many and dividing beats the ruler's 1 mm step.
5. A different vernier fits 20 steps into 19 mm. What is its least count? — **Answer:** 0.05 mm — _Why:_ one step is 19 mm ÷ 20 = 0.95 mm, and 1 mm − 0.95 mm = 0.05 mm.

## Visuals needed

- `ruler`: 0–4 cm (step 1) and 7–10 cm (step 2), 10 ticks per cm.
- `counter` (marble style): a marble at two scales.
- `vernier` (new, for kit `physics-2d`): a main scale and a sliding vernier scale with n divisions in n − 1 main divisions, a highlighted lined-up pair, plus a calliper outline with jaws. Until then: `polygon` bars and jaws, `segment` ticks, `text` labels.
- `screwGauge` (new, for kit `physics-2d`): frame, anvil, spindle, sleeve with mm and half-mm marks, and a thimble whose edge marks scroll with the reading. Until then: `polygon`, `segment`, `text`.
- Eyes and a sight line: `circle`, `counter`, dashed `segment`.
- `panel`: least counts and readings; `table`: the three tools.

## Next up

`measuring-time`: you can now measure length to a hundredth of a millimetre; next you see how clocks and stopwatches measure time, the other base unit you will use most.
