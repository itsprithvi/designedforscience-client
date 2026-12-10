---
id: magnetic-materials
module: 13-magnetism-and-induction
title: Dia-, para- and ferromagnetism
summary: An MRI magnet can yank a steel trolley across the room, yet you lie inside it and feel nothing. Find out how every material answers a magnetic field, and why iron shouts while water whispers.
level: intermediate
minutes: 9
requires: [magnets-and-fields, field-of-a-current]
curricula: [CBSE 12, ISC 12, TN 12]
---

# Dia-, para- and ferromagnetism

## Why this matters

An MRI scanner in a hospital uses a 1.5 T magnet, about 30 000 times stronger than Earth's field. A steel trolley left near it can fly across the room, so steel is banned from the room. Yet a patient lies inside the magnet and feels nothing. In this lesson you find out why the same field grabs steel, gently pushes water away, and barely tugs on aluminium.

## Goals

1. Say that every material responds to a magnetic field: diamagnets are weakly pushed away, paramagnets weakly pulled, ferromagnets strongly pulled (ticks at step 3)
2. Use $\mu_r = 1 + \chi$ and $B = \mu_r B_0$ to find the field inside a material (ticks at step 7)
3. Explain domains, the Curie temperature, and the difference between soft iron and steel (ticks at step 6)

## Misconceptions this lesson fixes

- **"Non-magnetic" materials feel nothing at all in a magnetic field** → every material responds; water is pushed away, but it changes the field inside it by only about one part in 100 000 (steps 2 and 3).
- **Magnets only ever attract** → diamagnets such as water and copper are repelled (step 2).
- **Iron is always magnetic** → above 770 °C (its Curie temperature) iron's domains fall apart and a magnet barely pulls it (step 5).
- **A piece of iron is a magnet already, because its atoms are tiny magnets** → its domains point every which way and cancel until a field lines them up (step 3).

## Metrics (HUD)

| key  | label    | meaning                                                         |
| ---- | -------- | --------------------------------------------------------------- |
| mat  | Material | the material being tested                                       |
| kind | Type     | diamagnetic, paramagnetic or ferromagnetic                      |
| chi  | χ        | magnetic susceptibility: extra field added per unit field given |
| pull | Pull     | how a magnet acts on it                                         |

Values (room temperature, SI volume susceptibility): water $\chi = -9.0 \times 10^{-6}$, copper $-9.7 \times 10^{-6}$, aluminium $+2.2 \times 10^{-5}$; the soft iron in this lesson has $\mu_r = 2000$ ($\chi = 1999$). Iron's Curie temperature 770 °C (1043 K); nickel 358 °C. MRI field 1.5 T; Earth's field about $5 \times 10^{-5}$ T, ratio $1.5 / (5 \times 10^{-5}) = 30\,000$. Checked values (python3), empty coil $B_0 = 0.50$ mT: water $0.50 \times 0.999991 = 0.4999955$ mT; aluminium $0.50 \times 1.000022 = 0.500011$ mT; soft iron $0.50 \times 2000 = 1000$ mT $= 1.0$ T. Step 7: $1500 \times 0.40$ mT $= 600$ mT $= 0.60$ T. Practice: $1 + 2.2 \times 10^{-5} = 1.000022$; $800 \times 2.0$ mT $= 1.6$ T; $0.75 / 0.25 \times 10^{-3} = 3000$, $\chi = 2999$.

## Storyboard

### Step 1 · Inside an MRI · problem

**Title:** Why does the magnet grab steel but not you?

**Scene:** Right: an MRI magnet drawn as a thick ring (`circle`s r 140 and r 70) centred at (600, 225), "1.5 T" in the bore and "MRI magnet" under it. Left, three rows: a steel cylinder (`polygon` rect, grey) labelled "steel trolley" with a long red arrow towards the magnet, "pulled hard"; an aluminium block (`polygon` rect, pale blue) labelled "aluminium chair" with "?" (tone `unknown`); a person (`counter` person) labelled "you (mostly water)" with "?".

**Body:**

An MRI scanner holds a 1.5 T magnet, about 30 000 times stronger than Earth's field. A steel trolley left near it is <b>dragged in hard</b>, so steel is kept out of the room.

Yet a patient lies right inside the magnet and feels nothing. You are mostly water. <b>Does the field do anything at all to water, or to aluminium?</b>

**Callout (concept):** The field from a coil is made by moving charges. Inside every atom, electrons move too. That is where the answer starts.

**Changes:** `+ MRI magnet` · `+ steel, aluminium and a person`

**Metrics:** mat = water (you) · kind = ? · chi = ? · pull = ?

### Step 2 · A grape and a magnet · predict

**Title:** What does a magnet do to a grape?

**Scene:** The MRI goes. A bar magnet (`polygon` rects: blue "S" x 120–240, red "N" x 240–360, y 205–245). A grape (`counter` grapes) hangs on a thread (`segment`) from a support bar at y 60, at (460, 225). Before the answer: "?" beside the grape. After the reveal: the grape swings a little to the right, and a red arrow points away from the magnet, labelled "pushed away", with "(very gently)" under it.

**Body:**

A grape is mostly water. Hang one on a thread and bring the N pole of a strong magnet close. What happens?

After the reveal:

The grape is <b>pushed away</b>, very gently. Water is <b>diamagnetic</b>: it is weakly repelled by either pole.

Copper, gold and carbon do the same. Aluminium does the opposite: it is pulled, just as weakly. That makes it <b>paramagnetic</b>.

**Changes:** `− MRI` · `+ magnet and hanging grape` · `~ (after you answer) the grape is pushed away`

**Metrics:** mat = water (grape) · kind = ? · chi = ? · pull = ? (after the reveal: diamagnetic · pushed away, weakly)

**Interaction:** `predict`: "Bring the N pole of a strong magnet close to a hanging grape. The grape…" Choices: (a) "is pulled in hard, like iron" (b) "feels nothing: grapes aren't magnetic" (c) "is pushed away, very gently" ✔ (d) "is pulled very gently". Hint for (a): "Iron is special. A grape is mostly water, and water is not grabbed like iron." Hint for (b): "Every material answers a magnetic field a little. A strong magnet makes it show." Hint for (d): "That is what aluminium does. Water does the opposite."

### Step 3 · Tiny magnets inside · explore

**Title:** What the atoms do in a field

**Scene:** The grape goes. Three boxes (`polygon` rects, each 220 wide, y 100–340): "water (dia-)", "aluminium (para-)", "iron (ferro-)". Each holds a 4 × 4 grid of atoms. A toggle switches the field off or on; when on, a blue arrow labelled $B$ runs across the top.

- **Field off:** water: plain dots (its tiny magnets cancel in pairs). Aluminium: arrows (`segment` with arrow) pointing every which way. Iron: four patches (domains) split by dashed walls, the arrows inside each patch all pointing the same way, but up, right, left and down in the four patches. Labels under the boxes: "pairs cancel", "tiny magnets, jumbled", "domains cancel out".
- **Field on:** water: short arrows pointing against $B$. Aluminium: arrows tilt partly towards $B$. Iron: every arrow points along $B$ and the walls go. Labels: "weak magnets against B", "a few line up with B", "domains line up with B"; under them "pushed away, weakly", "pulled, weakly", "pulled, strongly".

**Body:**

An electron going round an atom is a tiny current loop, and a current loop is a tiny magnet. Electrons also spin, which makes each one a tiny magnet too. Switch the field on and off.

In water, the tiny magnets cancel in pairs. The field nudges the electrons' motion so they make a weak field <b>against</b> it: pushed away. In aluminium, each atom is a tiny magnet; the field lines a few of them up, but heat keeps jumbling them: weakly pulled.

In iron, neighbouring atoms lock together in patches called <b>domains</b>. A field swings whole domains into line, so the pull is huge.

**Callout (warn):** Every material answers a magnetic field. "Non-magnetic" only means the answer is tiny: water changes the field inside it by about one part in 100 000.

**Changes:** `− magnet and grape` · `+ three samples, atom by atom` · `+ field on / off switch`

**Metrics:** mat = water, aluminium, iron · kind = dia-, para-, ferro- · chi = ? · pull = none (field on: push, weak pull, strong pull)

**Interaction:** `toggle`: "Field off", "Field on" (starts on "Field off"). The atom arrows, the domain walls, the $B$ arrow and the labels update.

### Step 4 · How much extra field · derive

**Title:** Measuring the answer: χ and μr

**Scene:** Left: a coil (`polygon` ellipses, eight loops, x 80–340, centred at y 225) with a core (`polygon` rect, x 70–350, y 195–255) whose colour depends on the material; field lines inside (`segment`s with arrows): three for most cores, seven for soft iron. Above: "coil alone: $B_0 = 0.50$ mT"; below: "core: …". Right: a `panel` "Field inside the core": "Coil alone: $B_0 = 0.50$ mT", "Core: …", "$\mu_r = 1 + \chi = …$", "$B = \mu_r B_0 = …$" (highlighted). A toggle picks the core: empty, water, aluminium, soft iron.

**Body:**

Put a core inside a coil whose own field is $B_0$. The core's tiny magnets add a field of their own, in proportion to $B_0$: call it $\chi B_0$. The number <b>$\chi$</b> (chi) is the <b>susceptibility</b>.

So the field inside is $B = B_0 + \chi B_0 = (1 + \chi) B_0$. Write $\mu_r = 1 + \chi$, the <b>relative permeability</b>: <b>$B = \mu_r B_0$</b>.

Water: $\chi$ is negative, $-9.0 \times 10^{-6}$. Aluminium: positive, $+2.2 \times 10^{-5}$. Soft iron: about 2000 times the field.

**Callout (tip):** Textbooks often write this with the magnetising field $H = B_0 / \mu_0$ and the magnetisation $M = \chi H$: $B = \mu_0 (H + M) = \mu_0 \mu_r H$. It is the same rule.

**Changes:** `− atom boxes` · `+ coil with a core` · `+ core switch`

**Metrics:** mat = none (empty coil) · kind = — · chi = 0 · pull = — (water: water · diamagnetic · −9.0 × 10⁻⁶ · pushed away, weakly; aluminium: aluminium · paramagnetic · +2.2 × 10⁻⁵ · pulled, weakly; soft iron: soft iron · ferromagnetic · 1999 · pulled, strongly)

**Interaction:** `toggle`: "Empty", "Water", "Aluminium", "Soft iron" (starts on "Empty"). The core, the field lines, the label, the panel and the metrics update. Panel values: empty $\mu_r = 1$, $B = 0.50$ mT; water $\mu_r = 0.999991$, $B = 0.4999955$ mT; aluminium $\mu_r = 1.000022$, $B = 0.500011$ mT; soft iron $\mu_r = 2000$, $B = 1000$ mT $= 1.0$ T.

### Step 5 · Heat the iron · explore

**Title:** A red-hot nail falls off

**Scene:** Left: a bar magnet (`polygon` rects, x 80–320, y 90–130, N on the right) labelled "magnet", and an iron nail (`polygon` rect, thin) hanging from its N end. A table line at y 396. Right: a box "iron's tiny magnets" (x 440–760, y 100–340) with a 4 × 4 grid of arrows, all pointing right (along the magnet's field) when cold; as the temperature rises, the arrows wobble further from the line, and at 770 °C and above they point every which way. Under the box: "locked in line", "wobbling", "wobbling hard", "no order left". A slider sets the temperature: 20, 300, 600, 770, 900 °C. The nail glows dull red at 600 °C and orange at 770 °C and above; at 770 °C and above it drops and lies on the table.

**Body:**

A blacksmith's iron, heated until it glows, no longer sticks to a magnet. Heat the nail with the slider.

As the iron warms, its atoms jiggle harder and the tiny magnets wobble out of line. At <b>770 °C</b>, iron's <b>Curie temperature</b>, the domains fall apart completely. Above it, iron is only paramagnetic, and the nail drops.

Cool it down again and the domains re-form: it is ferromagnetic once more.

**Callout (concept):** Paramagnets weaken as they warm too: $\chi$ is roughly proportional to $1/T$, with $T$ in kelvin (Curie's law). Heat jumbles their tiny magnets.

**Changes:** `− coil` · `+ magnet holding a nail` · `+ temperature slider`

**Metrics:** mat = iron at 20 °C · kind = ferromagnetic · chi = thousands · pull = strong (live: 600 °C → weaker; 770 °C and 900 °C → paramagnetic · small · very weak)

**Interaction:** `slider`: temperature, stops at 20, 300, 600, 770, 900 °C (starts at 20). The nail, its glow, the arrows, the label and the metrics update.

### Step 6 · Soft iron or steel · insight

**Title:** Why steel stays a magnet

**Scene:** The nail goes. Two boxes of domains, "soft iron" (x 60–360) and "steel" (x 440–740), y 110–330, under the heading "current switched off". Soft iron: four domains pointing up, right, left and down, with dashed walls. Steel: every arrow still pointing right. Under them: "domains jumble again", "not a magnet now" and "domains stay in line", "a permanent magnet".

**Body:**

You met this in electromagnets: soft iron stops being a magnet when the current stops, but steel keeps its magnetism. Now you can see why.

In soft iron, the domain walls slide easily, so the domains jumble again as soon as the field goes. In steel, the walls get stuck on tiny flaws in the metal, so the domains <b>stay lined up</b>: a <b>permanent magnet</b>.

**Callout (tip):** Soft iron goes in electromagnets and transformer cores, where the field must switch on and off. Hard materials such as steel and neodymium alloys make the permanent magnets in motors, speakers and earphones.

**Changes:** `− nail and slider` · `+ soft iron and steel after the current stops`

**Metrics:** mat = soft iron, steel · kind = ferromagnetic · chi = thousands · pull = strong

### Step 7 · Your turn · technique

**Title:** A coil with an iron core

**Scene:** The coil from step 4 with a soft iron core and seven field lines; above it "coil alone: $B_0 = 0.40$ mT", below it "core: $\mu_r = 1500$". On the right a `panel` "Find B": "$B = \mu_r B_0$", "$B = ?$". After the answer: "$B = 1500 \times 0.40$ mT", "$B = 600$ mT $= 0.60$ T" (highlighted).

**Body:**

An empty coil makes a field of 0.40 mT. You slide in a soft iron core with $\mu_r = 1500$. What is the field inside the core, in tesla?

After the reveal:

$B = \mu_r B_0 = 1500 \times 0.40$ mT $= 600$ mT $= 0.60$ T. The iron multiplies the coil's field 1500 times. That is why every electromagnet has an iron core.

**Changes:** `− domain boxes` · `+ coil with an iron core` · `~ (after you answer) the working fills in`

**Metrics:** mat = soft iron core · kind = ferromagnetic · chi = 1499 · pull = strong

**Interaction:** `input`: "B = … T". Answer 0.60, tolerance 0.01. Hint for 600: "That is in millitesla. Divide by 1000 to get tesla." Hint for 0.0004 or 0.0006: "Multiply the coil's field by $\mu_r = 1500$." Any other answer: "Work out $1500 \times 0.40$ mT, then change mT to T."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The step-4 coil with its soft iron core on the left; a `panel` of rules on the right.

**Body:**

- Electrons in atoms are tiny current loops, so every material answers a magnetic field.
- <b>Diamagnets</b> (water, copper): $\chi$ small and negative, weakly pushed away. <b>Paramagnets</b> (aluminium, oxygen): $\chi$ small and positive, weakly pulled.
- <b>Ferromagnets</b> (iron, nickel, cobalt): domains line up, $\chi$ in the thousands, strongly pulled.
- $\mu_r = 1 + \chi$ and <b>$B = \mu_r B_0$</b>.
- Above the Curie temperature (770 °C for iron), a ferromagnet becomes paramagnetic. Soft iron lets go of its magnetism; steel keeps it.

**Callout (next):** Next: so far fields have stayed steady. Faraday found that a field that changes makes a voltage, the idea behind every generator.

**Changes:** `− problem` · `+ recap card`

**Metrics:** mat = soft iron · kind = ferromagnetic · chi = 1999 · pull = strong

## Recap

- Every material responds to a magnetic field; most respond very weakly.
- Diamagnetic: $\chi < 0$, weakly repelled. Paramagnetic: $\chi > 0$ and small, weakly attracted.
- Ferromagnetic: domains, $\chi$ huge, strongly attracted.
- $\mu_r = 1 + \chi$; $B = \mu_r B_0$.
- Curie temperature: above it, ferromagnetism is lost (iron: 770 °C).
- Soft iron loses its magnetism easily; steel keeps it.

## Practice

1. Diamond has $\chi = -2.2 \times 10^{-5}$. Which type of material is it, and what does a strong magnet do to it? — **Answer:** diamagnetic; it is pushed away very weakly — _Why:_ $\chi$ is small and negative.
2. Aluminium has $\chi = 2.2 \times 10^{-5}$. What is its relative permeability? — **Answer:** 1.000022 — _Why:_ $\mu_r = 1 + \chi = 1 + 0.000022$.
3. An empty solenoid gives 2.0 mT. With a core of $\mu_r = 800$, what is the field inside? — **Answer:** 1.6 T — _Why:_ $800 \times 2.0$ mT $= 1600$ mT $= 1.6$ T.
4. Why doesn't a red-hot iron nail at 800 °C stick to a magnet? — **Answer:** it is above iron's Curie temperature — _Why:_ above 770 °C the domains fall apart and iron is only paramagnetic.
5. A coil gives 0.25 mT on its own and 0.75 T with a core inside. Find $\mu_r$ and $\chi$ for the core, and say what kind of material it is. — **Answer:** $\mu_r = 3000$, $\chi = 2999$, ferromagnetic — _Why:_ $\mu_r = 0.75 \div 0.00025 = 3000$; $\chi = \mu_r - 1$; only ferromagnets multiply the field thousands of times.

## Visuals needed

- Atom grids (new, for kit `physics-2d`): a box of tiny arrows (atomic magnets) with domains and dashed domain walls. Until the kit exists: `polygon` rects, `segment` arrows, `counter` dots.
- MRI ring: two `circle`s; steel and aluminium blocks: `polygon` rects; patient: `counter` person; grape: `counter` grapes on a `segment` thread.
- Coil and core: `polygon` ellipses and a rect, field lines as `segment` arrows, as in `generators`.
- Bar magnet and nail: `polygon` rects; the nail's glow as tone changes.

## Next up

`faradays-law`: a changing magnetic field through a coil makes a voltage; Faraday's law says exactly how much.
