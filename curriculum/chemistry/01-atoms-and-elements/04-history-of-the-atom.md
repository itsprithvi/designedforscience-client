---
id: history-of-the-atom
module: 01-atoms-and-elements
title: "From Dalton's balls to Rutherford's nucleus"
summary: Nobody can see inside an atom, yet a century ago scientists worked out what is in there by firing tiny particles at gold foil. Follow the evidence from solid balls to a tiny nucleus.
level: beginner
minutes: 9
requires: [atoms]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# From Dalton's balls to Rutherford's nucleus

## Why this matters

An atom is far too small to see, so every picture of one is a model built from evidence. Following how the model changed, from Dalton's solid balls to Rutherford's nucleus, shows what is inside an atom and why we believe it. It is also the clearest example of how science corrects itself.

## Goals

1. Describe Dalton's and Thomson's models and the evidence behind them (ticks at step 3)
2. Explain what the gold-foil experiment showed (ticks at step 4)
3. Explain why the bounces mean a tiny, heavy, positive nucleus (ticks at step 6)
4. Put the models in order: Dalton, Thomson, Rutherford, Bohr, Chadwick (ticks at step 7)

## Misconceptions this lesson fixes

- **An atom is a solid little ball** → most alpha particles fly straight through gold foil: an atom is mostly empty space (steps 4 and 6).
- **The nucleus fills most of the atom** → it is about 100,000 times smaller across: a mustard seed in a cricket ground (step 6).
- **Old models were wrong and got thrown away** → each model kept what fitted the evidence and changed what didn't (step 7).
- **Alphas bounce because they hit something solid** → they are pushed away by the nucleus's positive charge, harder the closer they pass (step 5).

## Metrics (HUD)

| key   | label     | meaning                                   |
| ----- | --------- | ----------------------------------------- |
| model | Model     | the model of the atom on screen           |
| year  | Year      | when it was proposed or tested            |
| defl  | Turned by | how far an alpha particle is turned aside |

Checks (python3): the slider's alpha path is worked out step by step with a push of $k/r^2$ from the nucleus; a head-on alpha stops 40 scene units away. Its turn matches $\tan(\theta/2) = 40 / (2b)$: aim 0 → 180°, 10 → 127°, 20 → 90°, 40 → 53°, 80 → 28°, 150 → 15°. Geiger and Marsden: about 1 in 8,000 alphas turned by more than 90°. Nucleus about 100,000 times smaller than the atom: a 150 m cricket ground ÷ 100,000 = 1.5 mm, the size of a mustard seed. Electron: about 1/1,800 of the mass of a hydrogen atom (measured 1/1,837).

## Storyboard

### Step 1 · A box you can't open · problem

**Title:** How do you see inside something too small to see?

**Scene:** A closed box (`rect`, 300 × 200, x 250–550, y 110–310, tone `muted`, filled) with a big "?" in it (tone `unknown`). From the left, three arrows (`segment`, arrow end) fly at the box at y 150, 210, 270 (x 60–235); one arrow comes back out (from (235, 220) to (80, 330), tone `accent`). `text` "an atom: 0.3 nm, far too small to see" (400, 380).

**Body:**

An atom is about 0.3 nm across, far too small to see, even with the best light microscope. Yet by 1911 scientists knew it had a tiny centre with even tinier particles around it.

<b>How can you find out what is inside something you can't see or open?</b>

**Callout (tip):** One way: throw things at it and watch how they bounce. If some come straight back, something hard is hidden inside.

**Changes:** `+ a closed box with a question mark` · `+ things thrown at it`

**Metrics:** model = ? · year = ? · defl = ?

### Step 2 · Dalton's atoms · insight

**Title:** Dalton: atoms are solid balls

**Scene:** The box and arrows go. Left: a solid ball (`circle`, r 90, tone `blue`, filled) at (210, 200), labelled "Dalton, 1803: a solid ball" (210, 330). Right: `panel` "Dalton's ideas" (x 400, y 80, w 370): "Everything is made of atoms", "Atoms can't be split", "Each element: its own kind of atom", "Compounds: atoms in fixed numbers".

**Body:**

In 1803 John Dalton, a school teacher in England, brought back the old idea of atoms with real evidence. Elements always join in fixed ratios by mass: water always has 8 g of oxygen for every 1 g of hydrogen. That makes sense if each element is made of its own kind of atom, and compounds are atoms joined in fixed numbers.

Dalton pictured atoms as <b>tiny solid balls</b> that can't be split.

**Callout (concept):** Dalton's ideas explain why every compound has a fixed formula, as you saw with $\ce{H2O}$. His "can't be split" turned out to need changing.

**Changes:** `− the box` · `+ Dalton's solid ball` · `+ Dalton's ideas`

**Metrics:** model = Dalton · year = 1803 · defl = ?

### Step 3 · Thomson's electrons · insight

**Title:** Thomson: electrons inside a positive ball

**Scene:** The panel goes. Dalton's ball shrinks and moves left (r 45, at (110, 200), faded, label "1803"). Right: Thomson's model at (480, 210): a ball of positive charge (`circle`, r 110, tone `error`, filled, "+" signs) with 8 electrons (`counter`, r 10, tone `blue`) dotted through it; label "Thomson, 1904: electrons in a ball of positive charge" (480, 360).

**Body:**

In 1897 J. J. Thomson found that atoms give out tiny particles with a <b>negative</b> charge, about 1,800 times lighter than a hydrogen atom. He had found the <b>electron</b>, so atoms can be split after all.

An atom has no overall charge, so Thomson pictured electrons dotted through a ball of positive charge, like seeds in a watermelon. People called it the "plum pudding" model.

**Callout (concept):** The positive charge of the ball and the negative charges of the electrons balance, so the whole atom is neutral.

**Changes:** `~ Dalton's ball shrinks to one side` · `+ Thomson's model`

**Metrics:** model = Thomson · year = 1904 · defl = ?

### Step 4 · Gold foil · predict

**Title:** What happens when you fire alphas at gold?

**Scene:** The models go. Left: an alpha source (`rect`, x 30–90, y 130–330, tone `accent`) labelled "alpha particles" (60, 110). Seven tracks (`segment`) from x 95 to the gold foil (`rect`, x 395–405, y 110–350, tone `accent`, labelled "gold foil" at (400, 380)) at y 140, 170 … 320. Right of the foil: a big "?" (600, 230, tone `unknown`). After the reveal: five tracks carry straight on to x 740, one turns a little (ends at (740, 400)), and one bounces back (to (130, 200), tone `error`); `text` "about 1 in 8,000 bounces back" (560, 60, tone `error`).

**Body:**

In 1909 Rutherford's team fired <b>alpha particles</b>, tiny fast particles with a positive charge, at gold foil only about a thousand atoms thick. If Thomson was right, the positive charge in each gold atom is spread thinly through it. What did they see?

After the reveal:

<b>Most went straight through, but about 1 in 8,000 bounced back.</b> Rutherford said it was as if you fired a shell at tissue paper and it came back and hit you.

A thin spread of positive charge could never push a fast alpha back. Something small, heavy and positive must be in there.

**Callout (tip):** The experiment used a weak radioactive source inside a sealed box with the air pumped out. School labs use computer simulations instead.

**Changes:** `− the models` · `+ alpha source, gold foil and tracks` · `~ (after you answer) the tracks continue`

**Metrics:** model = Thomson · year = 1909 · defl = ? (after the answer: most 0°, a few over 90°)

**Interaction:** `predict`: "When the alphas hit the foil…" Choices: (a) "all went straight through" (b) "most went straight through, but a few bounced back" ✔ (c) "all bounced back" (d) "they all got stuck in the foil". Hint for (a): "Most did, but not all: a few were turned through big angles, some almost straight back." Hint for (c): "Then the foil would be a solid wall. In fact almost all went straight through." Hint for (d): "Alphas are fast. Most shot straight through, as if the foil were nearly empty."

### Step 5 · Aim an alpha · explore

**Title:** Aim an alpha at a nucleus

**Scene:** The foil goes. A gold nucleus, enlarged a great deal (`counter`, r 10, tone `error`) at (420, 225), labelled "gold nucleus (+)" (420, 260). A dashed centre line (`segment`, x 40–780, y 225, muted). An alpha path (open `polygon`, tone `accent`) starting at x 40, the slider's distance above the centre line, curving away from the nucleus, with an arrowhead (`segment`) at its end. `text` "turned by 28°" (150, 400, tone `accent`) follows the slider.

**Body:**

Here is one gold nucleus, enlarged a great deal. Drag the slider to aim an alpha particle closer to the nucleus or further from it.

Aimed well off, the alpha hardly turns, and that is what happens to most of them, because the nucleus is a tiny target. Only an alpha aimed almost straight at it is <b>pushed right back</b>, because positive charges repel.

**Callout (concept):** Like charges push each other apart. The closer the alpha passes the nucleus, the harder the push and the more it turns.

**Changes:** `− source, foil and tracks` · `+ one nucleus, enlarged` · `+ slider: aim`

**Metrics:** model = Rutherford · year = 1911 · defl = 28° (live: 180° head-on, 90° at aim 20, 15° at aim 150)

**Interaction:** `slider`: aim (distance from the centre line), 0 to 150 (start 80, steps of 10). The path and the angle update.

### Step 6 · The nucleus · derive

**Title:** Working backwards: a tiny nucleus

**Scene:** The path goes. Left: an atom (dashed `circle`, r 170, at (250, 225)) with a nucleus dot (`counter`, r 6, tone `error`) at the centre and 6 electrons (`counter`, r 6, tone `blue`) far out; labels "nucleus" (under the dot) and "electrons, far out" (250, 40). Right: `panel` (x 450, y 70, w 320): "Most go straight: mostly empty", "A few bounce: tiny + centre", "Nucleus: nearly all the mass", "100,000 times smaller across". Under it: `text` "cricket ground → mustard seed" (610, 330).

**Body:**

Rutherford worked backwards from the bounces. Most alphas pass straight through, so an atom is mostly <b>empty space</b>. A few are thrown right back, so all the positive charge and nearly all the mass must be packed into a tiny centre: the <b>nucleus</b>.

The electrons move around the nucleus, far out. The nucleus is about 100,000 times smaller across than the atom: if an atom were the size of a cricket ground, the nucleus would be a mustard seed in the middle.

**Callout (warn):** An atom is not a solid little ball. It is mostly empty space. Things feel solid because of the electric pushes between the electrons of neighbouring atoms.

**Changes:** `− the alpha path and slider` · `+ Rutherford's atom` · `+ the reasoning`

**Metrics:** model = Rutherford · year = 1911 · defl = most 0°, a few over 90°

### Step 7 · Bohr and Chadwick · insight

**Title:** Shells and neutrons complete the picture

**Scene:** The atom and panel go. A timeline of five small pictures (centres x 90, 245, 400, 555, 710; y 180): Dalton's solid ball, Thomson's pudding with electrons, Rutherford's dashed atom with a dot nucleus, Bohr's atom with two shells (`atom`, shells 2 and 8), and Chadwick's nucleus of protons (tone `error`) and neutrons (tone `muted`). Under each: the year (y 270, size 18), the name (y 296, size 16) and one word (y 320, size 14): "solid ball", "plum pudding", "nucleus", "shells", "neutrons". An arrow (`segment`) runs under the timeline (y 360).

**Body:**

Two more steps finished the picture. In 1913 Niels Bohr showed that electrons circle the nucleus only at certain distances, in <b>shells</b>. In 1932 James Chadwick found the <b>neutron</b>, a particle with no charge, which sits in the nucleus with the positive particles.

Each new model kept what fitted the evidence and changed what didn't. A model is the best picture so far, ready to improve when new evidence arrives.

**Callout (concept):** You will use Bohr's shells to explain how atoms join and react. A later module refines them again into orbitals.

**Changes:** `− Rutherford's atom and panel` · `+ a timeline of five models`

**Metrics:** model = Bohr, Chadwick · year = 1913, 1932 · defl = most 0°, a few over 90°

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The timeline moves up (pictures at y 110, years and names under them). Below: `panel` "Rules" (x 150, y 230, w 500): "Dalton: atoms are solid balls", "Thomson: electrons in a positive ball", "Rutherford: a tiny, heavy, positive nucleus", "Atoms are mostly empty space".

**Body:**

<ul class="takeaways"><li><b>Dalton</b> (1803): elements are made of atoms, which join in fixed numbers to make compounds.</li><li><b>Thomson</b> (1897–1904): atoms contain tiny negative <b>electrons</b>, in a ball of positive charge.</li><li>In the <b>gold-foil experiment</b>, most alphas went straight through and about 1 in 8,000 bounced back.</li><li><b>Rutherford</b> (1911): a tiny, heavy, positive <b>nucleus</b>, with electrons far out; the atom is mostly empty space.</li><li><b>Bohr</b> (1913) put electrons in shells; <b>Chadwick</b> (1932) found the neutron.</li></ul>

**Callout (next):** Next: meet the three particles, protons, neutrons and electrons, and see how they make every element different.

**Changes:** `~ timeline moves up` · `+ rules`

**Metrics:** model = Rutherford · year = 1911 · defl = most 0°, a few over 90°

## Recap

- Dalton: atoms are solid balls that join in fixed numbers.
- Thomson: atoms contain electrons, in a ball of positive charge.
- Gold foil: most alphas pass straight through, a few bounce back.
- Rutherford: a tiny, heavy, positive nucleus; the atom is mostly empty.
- Bohr added shells; Chadwick found the neutron.

## Practice

1. Which particle did Thomson discover, and what is its charge? — **Answer:** the electron; negative — _Why:_ in 1897 he found atoms give out light, negative particles.
2. Why did most alpha particles go straight through the gold foil? — **Answer:** an atom is mostly empty space — _Why:_ the nucleus is a tiny target, so most alphas miss it by a long way.
3. Why did a few alphas bounce back? — **Answer:** they came very close to a tiny, positive, heavy nucleus — _Why:_ positive charges repel, and only a heavy, concentrated charge can turn a fast alpha right round.
4. Put in order: Bohr, Dalton, Rutherford, Thomson. — **Answer:** Dalton, Thomson, Rutherford, Bohr — _Why:_ 1803, 1897–1904, 1911, 1913.
5. An atom is drawn 10 m across, as big as a room. Roughly how big would its nucleus be? — **Answer:** about 0.1 mm, a speck of dust — _Why:_ $10\text{ m} \div 100{,}000 = 0.0001$ m $= 0.1$ mm.

## Visuals needed

- `rect`, `segment`: the closed box, the alpha source, gold foil and alpha tracks.
- `circle` and `counter`: Dalton's ball, Thomson's pudding with electrons, Rutherford's atom, Chadwick's nucleus.
- Alpha path (no kit entity): an open `polygon` computed step by step with a $1/r^2$ push from the nucleus, plus an arrowhead `segment`.
- `atom`: Bohr's model with shells (small r0 and gap for the timeline).

## Next up

`protons-neutrons-electrons`: the nucleus holds protons and neutrons, and electrons surround it; their numbers make each element what it is.
