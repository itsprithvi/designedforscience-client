---
id: dispersion-and-colour
module: 05-waves-sound-light
title: 'Prisms, rainbows and colour'
summary: Clear glass and white sunlight, yet the wall fills with colours. Find out where they were hiding, how raindrops paint a rainbow and why a leaf looks green.
level: beginner
minutes: 9
requires: [refraction]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Prisms, rainbows and colour

## Why this matters

Sunlight passes through a clear glass prism, or a crystal hanging in a window, and a band of colours appears on the wall. The glass has no colour and the sunlight looked white. So where did red, green and violet come from? The same answer explains rainbows, and why a leaf looks green.

## Goals

1. See that a prism spreads white light into a band of colours (ticks at step 2)
2. Find that violet bends most and red least (ticks at step 3)
3. Explain dispersion: each colour slows down by a different amount in glass (ticks at step 4)
4. Show that the colours join back into white, so white light is a mix (ticks at step 5)
5. Explain how raindrops make a rainbow (ticks at step 6)
6. Explain why things look coloured, and why colour changes under coloured light (ticks at step 7)

## Misconceptions this lesson fixes

- **The prism adds the colours, like a coloured filter** → a second, upside-down prism turns the colours back into white light (steps 2 and 5).
- **All colours bend by the same amount** → one colour at a time, violet turns 39.8° and red only 38.1° (step 3).
- **You see a rainbow by looking towards the Sun** → the light comes back out of the drops towards the Sun's side, so the Sun must be behind you (step 6).
- **A leaf makes its own green light, so it is green under any lamp** → under red light it has no green to throw back and looks black (step 7).

## Metrics (HUD)

| key   | label     | meaning                                                        |
| ----- | --------- | -------------------------------------------------------------- |
| light | Light in  | the light that goes in (sunlight, one colour, a coloured lamp) |
| see   | You see   | what comes out, or what colour things look                     |
| turn  | Turned by | how far the light's direction turns                            |

Checked with python3. Crown glass prism, 60° corner, light enters at 50° to the normal (the line at right angles to the face). Refractive index $n$ and speed in glass $300\,000 \div n$ km/s: red 1.510 → 198 700 km/s, orange 1.513 → 198 300, yellow 1.515 → 198 000, green 1.519 → 197 500, blue 1.523 → 197 000, violet 1.530 → 196 100. Angle turned (deviation $= 50° + e - 60°$, with $e$ the exit angle): red 38.06° (38.1°), orange 38.32° (38.3°), yellow 38.50° (38.5°), green 38.85° (38.9°), blue 39.20° (39.2°), violet 39.81° (39.8°); red to violet spread 1.75°. The picture draws the colours spread about 8 times wider than real (drawn indices $1.517 + 8(n - 1.517)$; the raindrop 3 times), and says so. Raindrop (water, red $n = 1.331$, violet $n = 1.343$): light turned by a least of 137.6° for red and 139.4° for violet, so it comes back at 180° − 137.6° = 42.4° (about 42°) and 40.6° (about 41°) to the line from the Sun through your head. Water speeds: 300 000 ÷ 1.331 = 225 400 km/s, 300 000 ÷ 1.343 = 223 400 km/s.

## Storyboard

### Step 1 · Colours from clear glass · problem

**Title:** Where do the colours come from?

**Scene:** Side view. A white light beam (`segment`, tone `ink`, width 4) comes in from the left (from x 40), rising at 20°, and hits the left face of a glass prism (`polygon`, equilateral, side 230, apex up at (330, 100), tone `blue`, fill 0.18), labelled "glass prism" under its base. Label "white sunlight" above the beam. On the right a white screen (`polygon`, thin rectangle, x 690–702, y 110–410) with a big "?" (tone `unknown`) beside it. Nothing is drawn coming out of the prism yet. Top text: "Clear glass, white light… colours?"

**Body:**

Sunlight shines through a clear glass prism, a triangle of glass. On the wall behind it appears a band of colours: red, orange, yellow, green, blue and violet.

The glass has no colour, and sunlight looks white. <b>So where do the colours come from?</b>

**Changes:** `+ beam of white sunlight` · `+ glass prism` · `+ screen`

**Metrics:** light = white sunlight · see = ? · turn = ?

### Step 2 · Clear glass, colours · predict

**Title:** Does the glass make the colours?

**Scene:** As step 1; the top text becomes "Where do the colours come from?". After the reveal: inside the prism the beam splits into six coloured rays (`segment`s; red `error`, orange `accent`, yellow `given`, green `result`, blue `blue`, violet `unknown`), which fan out from the right face and land on the screen as a band, red highest and violet lowest, each labelled to the right of the screen. The "?" goes. A small note under the screen: "spread drawn wider than real".

**Body:**

The light goes into the glass white and comes out as colours. Which is it: does the glass make them, or were they there all along?

After the reveal:

The colours were <b>already in the sunlight</b>. White light is a mix of colours. The prism doesn't add them; it spreads them out, because each colour bends by a slightly different amount.

**Callout (concept):** This band of colours is called a spectrum. Newton named seven: violet, indigo, blue, green, yellow, orange, red (VIBGYOR). Indigo is hard to pick out, so many books list six.

**Changes:** `~ the question` · `~ (after you answer) six colours fan out onto the screen`

**Metrics:** light = white sunlight · see = ? · turn = ? (after the reveal: see = six colours, red to violet · turn = violet most, red least)

**Interaction:** `predict`: "The colours come from…" Choices: (a) "the glass, which colours the light like a filter" (b) "the sunlight: white light is a mix of colours, and the prism spreads them out" ✔ (c) "the sharp corners of the prism, which scratch the light" (d) "the light getting tired in the glass and changing colour". Hint for (a): "A coloured filter takes colours away and leaves one. Here every colour comes out, and the glass is clear." Hint for (c): "The colours appear even where the light passes far from the corners, through the middle of the faces." Hint for (d): "Light comes out of the glass as fast as it went in. Nothing is used up; the colours only go different ways."

### Step 3 · One colour at a time · explore

**Title:** Which colour bends the most?

**Scene:** The fan goes. One coloured ray goes through the prism (colour from the slider), with a dashed line continuing the incoming beam straight on, labelled "straight on". Small tick marks on the screen show where each of the six colours lands; the current one is bold. Under the picture a readout: "green: turned by 38.9°".

**Body:**

Send in one colour at a time and measure how far the prism turns it. Drag the slider from red to violet.

Every colour bends, but not equally. Red turns by 38.1°, green by 38.9° and <b>violet by 39.8°: violet bends most, red least</b>. The difference is under 2°, so the picture spreads the colours wider than they really are.

**Changes:** `− the white fan` · `+ one colour at a time` · `+ "straight on" line` · `+ colour slider`

**Metrics:** light = green light · see = green light · turn = 38.9° (live: red 38.1° · orange 38.3° · yellow 38.5° · green 38.9° · blue 39.2° · violet 39.8°)

**Interaction:** `slider`: colour, 0 (red) to 5 (violet) in steps of 1, starting at 3 (green). The ray's colour and path, the screen tick, the readout and the metrics update.

### Step 4 · Why colours split · derive

**Title:** Each colour slows down by a different amount

**Scene:** The prism picture shrinks to the left half (same pieces, 0.55 times the size), showing the full fan of six colours again. On the right a `panel` "Speed of light": "any colour in air: 300 000 km/s", "red in glass: 198 700 km/s", "green in glass: 197 500 km/s", "violet in glass: 196 100 km/s", "slower in glass → bends more".

**Body:**

You met the reason in refraction: light bends at the glass because it <b>slows down</b> there. In air every colour travels at the same speed, 300 000 km/s.

In glass the colours slow by different amounts. Violet slows the most, to 196 100 km/s, and red the least, to 198 700 km/s. The more a colour slows, the more it bends. Splitting white light into colours like this is called <b>dispersion</b>.

**Callout (tip):** Refractive index = speed in air ÷ speed in glass. For this glass it is 1.51 for red and 1.53 for violet: the bigger the number, the more that colour bends.

**Changes:** `~ prism picture moves to the left` · `+ the six colours again` · `+ panel of speeds`

**Metrics:** light = white sunlight · see = six colours, red to violet · turn = red 38.1° to violet 39.8°

### Step 5 · Back to white · prove

**Title:** Can the colours make white again?

**Scene:** The prism picture returns to full size with the fan. A `toggle`:

- **One prism:** as step 2: six colours on the screen.
- **Add an upside-down prism:** a second, identical prism (apex down) sits just after the first, with a 16-unit gap. Each colour bends back the other way inside it, and all six leave its right face rising at 20°, the direction they came in, side by side in one band (`polygon`, tone `muted`) labelled "white again". The screen shows one white patch, labelled "white". The colour labels on the screen go.

**Body:**

Here is a test. If the first prism had added the colours, a second prism should add even more. Newton tried it in 1666: he put a second prism, upside down, in the path of the colours.

Switch it on. The second prism bends each colour back by the same amount the first bent it. The colours overlap again and the patch on the screen is <b>white</b>. So white light really is a mix of all the colours.

**Changes:** `+ switch: one prism or two` · `+ (two prisms) upside-down second prism` · `~ (two prisms) a white patch on the screen`

**Metrics:** light = white sunlight · see = six colours, red to violet · turn = red 38.1° to violet 39.8° (two prisms: see = white light again · turn = 0° overall)

**Interaction:** `toggle`: "One prism", "Add an upside-down prism". The second prism, the rays and the screen swap.

### Step 6 · Rainbows · insight

**Title:** A rainbow is a sky full of tiny prisms

**Scene:** The prisms go. Sunlight (`segment`s, tone `ink`) comes from the left at the top, labelled "sunlight, from behind you". One large raindrop (`circle`, centre (600, 150), r 95, tone `blue`, light fill). One white ray enters its upper left, splits into a red and a violet ray inside, both bounce off the back of the drop and come out of its lower left heading down to the left. A person (`counter` style `person`, labelled "you") stands below the drop and to its left, with the rays going towards them. A dashed line from the exit point back towards the left (the direction the sunlight came from) and an arc between it and the red ray, labelled "42°". Step labels "1 bends in", "2 bounces" and "3 bends out" where the light meets the drop's surface. Small labels "red" and "violet" on the outgoing rays; note "spread drawn wider than real".

**Body:**

Each raindrop works like a tiny prism. Sunlight goes in and bends, <b>bounces off the back</b> of the drop, and bends again on the way out. The colours split, just as in the glass.

Red comes back out at about 42° to the sunlight's direction, violet at about 41°. So red reaches your eye from drops higher in the sky and violet from lower ones. That is why red is on the outside of the bow.

**Callout (warn):** You can't see a rainbow by looking towards the Sun. The light comes back out of the drops towards the Sun's side, so you need the Sun behind you and rain in front of you.

**Changes:** `− prisms` · `+ one big raindrop` · `+ sunlight from behind` · `+ red and violet coming back out`

**Metrics:** light = sunlight · see = red on the outside, violet inside · turn = red 138°, violet 139°

### Step 7 · The colour of things · explore

**Title:** Why is a leaf green?

**Scene:** The drop goes. A lamp (`counter` style `lamp`) at the top centre shines beams (`segment`s, coloured by the lamp's light) down on three things in a row: a red apple (`counter` style `apple`), a green leaf (`polygon` with a midrib) and a sheet of white paper (`polygon`). Under each, a bold label saying how it looks, and a smaller line saying what it throws back. A `toggle` picks the lamp:

- **White light:** apple "looks red", "throws back red"; leaf "looks green", "throws back green"; paper "looks white", "throws back every colour".
- **Red light:** apple "looks red"; leaf "looks black", "throws back nothing"; paper "looks red", "throws back red".
- **Green light:** apple "looks black", "throws back nothing"; leaf "looks green"; paper "looks green", "throws back green".

Black is drawn as dark grey.

**Body:**

A leaf doesn't make light. White light falls on it, and the leaf soaks up (absorbs) most of the colours and throws back (reflects) the green. Green is the colour that reaches your eye. White paper throws back every colour, so it looks white.

Switch the lamp to red. The leaf <b>has no green to throw back</b>, so it sends almost nothing to your eye and looks black.

**Callout (warn):** A green leaf doesn't give out green light. It only throws back the green that is already in the light falling on it. In light with no green in it, the leaf looks black.

**Changes:** `− raindrop` · `+ lamp, apple, leaf and paper` · `+ switch: white, red or green light`

**Metrics:** light = white light · see = apple red, leaf green, paper white · turn = none: the light only bounces (red light: see = apple red, leaf black, paper red; green light: see = apple black, leaf green, paper green)

**Interaction:** `toggle`: "White light", "Red light", "Green light". The lamp, the beams, the colours of the three things, the labels and the metrics swap.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The prism from step 2 with the full fan of six colours on the screen. Under it: "White light is a mix of colours."

**Body:**

- <b>White light</b> is a mix of colours: red, orange, yellow, green, blue, violet.
- A prism spreads them out because each colour slows down by a different amount in glass: <b>dispersion</b>.
- Violet slows most and bends most; red bends least.
- A second, upside-down prism joins the colours back into white.
- Raindrops split sunlight too: with the Sun behind you, you see a rainbow, red on the outside.
- Things look coloured because they throw back some colours and soak up the rest.

**Callout (next):** Next: past red and past violet there is more light that your eyes can't see, from radio waves to gamma rays.

**Changes:** `− lamp and things` · `+ the prism and its spectrum`

**Metrics:** light = white sunlight · see = six colours, red to violet · turn = red 38.1° to violet 39.8°

## Recap

- White light is a mix of colours; a prism spreads them into a spectrum.
- Dispersion: each colour slows by a different amount in glass, so each bends by a different amount.
- Violet bends most, red least.
- A second, upside-down prism recombines the colours into white.
- A rainbow is sunlight bent, reflected and split by raindrops; the Sun must be behind you.
- An object's colour is the light it reflects; it absorbs the rest.

## Practice

1. List the six colours of the spectrum from the one that bends least to the one that bends most. — **Answer:** red, orange, yellow, green, blue, violet — _Why:_ red slows least in glass, so it bends least; violet slows most, so it bends most.
2. In this glass, red light travels at 198 700 km/s and violet at 196 100 km/s. Which is faster, and by how much? — **Answer:** red, by 2600 km/s — _Why:_ 198 700 − 196 100 = 2600 km/s.
3. At a party, a blue spotlight shines on a white shirt and a red shirt. What colour does each look? — **Answer:** the white shirt looks blue; the red shirt looks black — _Why:_ white throws back any colour, so it throws back the blue; red throws back only red, and there is no red in the light.
4. It is evening and the Sun is low in the west. It starts to rain. Which way should you face to see a rainbow? — **Answer:** east — _Why:_ the light comes back out of the drops towards the Sun's side, so the Sun must be behind you.
5. In water, red light travels at 225 400 km/s and violet at 223 400 km/s. Work out the refractive index of water for each colour (speed in air 300 000 km/s), and say which colour bends more in a raindrop. — **Answer:** red 1.331, violet 1.343; violet bends more — _Why:_ 300 000 ÷ 225 400 = 1.331 and 300 000 ÷ 223 400 = 1.343; the bigger index means more slowing and more bending.

## Visuals needed

- `ray` and `lens`-style glass (planned for `physics-2d`): a prism that refracts a ray at each face with a colour-dependent refractive index, and a second inverted prism. Until the kit exists: `polygon` for the prisms, `segment`s for rays traced with Snell's law in the lesson code (drawn indices spread 8 times wider, labelled).
- Raindrop: `circle` with rays traced in, reflected off the back and out; `arc` for the 42° angle; `counter` style `person` for the viewer.
- Coloured objects: `counter` styles `lamp` and `apple`, a leaf `polygon` with a midrib `segment`, a paper `polygon`. Black is shown as dark grey (tone `muted`), since there is no black tone that works in both themes.
- Tones as colours: red `error`, orange `accent`, yellow `given`, green `result`, blue `blue`, violet `unknown`.

## Next up

`electromagnetic-spectrum`: past red and past violet there is light your eyes can't see; the whole family, from radio to gamma, travels at the same speed and differs only in wavelength.
