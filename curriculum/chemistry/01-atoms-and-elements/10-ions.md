---
id: ions
module: 01-atoms-and-elements
title: 'Ions: atoms that gain or lose electrons'
summary: An ORS packet lists sodium as Na⁺ and chloride as Cl⁻. Take electrons away from atoms and add them on, and find out what those little charges mean.
level: beginner
minutes: 8
requires: [electron-shells]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Ions: atoms that gain or lose electrons

## Why this matters

Salt, the minerals in your blood and the rehydration drink a doctor gives you are all made of ions: atoms that have lost or gained electrons and so carry a charge. Ions explain how salt holds together, how your nerves send signals and how electricity flows through solutions. This lesson shows how an ion forms and how to write one.

## Goals

1. Say that an ion is an atom (or group of atoms) with a charge, made by losing or gaining electrons (ticks at step 2)
2. Work out an ion's charge as protons − electrons (ticks at step 3)
3. Explain that atoms lose or gain electrons to reach a full outer shell: metals form positive ions, non-metals negative ions (ticks at step 4)
4. Write ions such as $\ce{Na+}$, $\ce{Mg^2+}$, $\ce{Cl-}$ and $\ce{O^2-}$ (ticks at step 6)

## Misconceptions this lesson fixes

- **Losing an electron makes an atom negative** → losing a negative leaves more positive than negative, so $\ce{Na+}$ is positive (step 2).
- **An ion changes into a different element** → the protons don't change, so a sodium ion is still sodium, even with neon's arrangement (step 2).
- **Ions form by gaining or losing protons** → protons stay in the nucleus; only electrons move (step 3).
- **A positive ion has gained positive charges** → it has lost electrons (steps 3 and 7).

## Metrics (HUD)

| key | label     | meaning                               |
| --- | --------- | ------------------------------------- |
| p   | Protons   | protons in the nucleus (never change) |
| e   | Electrons | electrons around the nucleus          |
| ch  | Charge    | protons − electrons                   |
| sp  | Particle  | atom or ion, and which element        |

Checks (python3): $\ce{Na+}$: $11 - 10 = +1$, arrangement 2, 8 (like neon). $\ce{Cl-}$: $17 - 18 = -1$, 2, 8, 8 (like argon). $\ce{Mg^2+}$: $12 - 10 = +2$; $\ce{Al^3+}$: $13 - 10 = +3$; $\ce{O^2-}$: $8 - 10 = -2$; all 2, 8. $\ce{Ca^2+}$: $20 - 2 = 18$ electrons, 2, 8, 8 (wrong answers $20 + 2 = 22$, 20, 2). $\ce{K+}$: 19 − 18 = +1. Charges in each ion balance as written. Practice: $\ce{K+}$ 18 electrons; F gains 1 → $\ce{F-}$, 10 electrons; $\ce{S^2-}$: $16 + 2 = 18$; Li loses 1 → $\ce{Li+}$, 2; $\ce{N^3-}$: 7 + 3 = 10.

## Storyboard

### Step 1 · The ORS packet · problem

**Title:** What do the + and − on an ORS packet mean?

**Scene:** Left: an ORS packet (`rect` x 80–340, y 80–370, tone `teal`, light fill) with `text` "ORS" (210, 125, size 40) and lines "sodium $\ce{Na+}$" (210, 195), "potassium $\ce{K+}$" (210, 240), "chloride $\ce{Cl-}$" (210, 285), "glucose" (210, 330). Right: `text` "what do + and − mean?" (570, 180) and a big "?" (570, 265, tone `unknown`).

**Body:**

After a bad stomach upset or a long, sweaty day in the sun, a doctor may tell you to drink ORS, oral rehydration solution. The packet lists what is inside: sodium as $\ce{Na+}$, potassium as $\ce{K+}$ and chloride as $\ce{Cl-}$.

A sodium atom is neutral. <b>So what do the little + and − mean?</b>

**Callout (concept):** ORS puts back the water and salts your body loses. The charged particles in it are the same ones your blood and nerves use.

**Changes:** `+ an ORS packet` · `+ a question mark`

**Metrics:** p = ? · e = ? · ch = ? · sp = ?

### Step 2 · Lose an electron · predict

**Title:** Sodium loses its outer electron

**Scene:** The packet goes. Left: a sodium atom (`atom`, shells [2, 8, 1], nucleus "Na", outer shell outlined) at (250, 215). Right: `text` "sodium loses its 1 outer electron" (570, 120) and "charge = ?" (570, 225, tone `unknown`). After the reveal the atom shows [2, 8] in square brackets with charge "+", a lone electron (`counter`, tone `blue`) sits at (430, 330) labelled "lost electron", and the text reads "$\ce{Na+}$: charge +1" (tone `result`).

**Body:**

Sodium is 2, 8, 1: one lonely electron in its outer shell. When sodium reacts, it loses that electron. What charge is left on the sodium?

After the reveal:

<b>+1.</b> Sodium still has 11 protons (+11) but now only 10 electrons (−10). One positive charge is left over. A charged atom is called an <b>ion</b>: this one is a sodium ion, $\ce{Na+}$.

It is still sodium: it has 11 protons. It has neon's arrangement, 2, 8, but it is not neon.

**Callout (concept):** The square brackets and the + show the whole particle carries the charge.

**Changes:** `− the ORS packet` · `+ a sodium atom` · `~ (after you answer) it loses an electron and becomes Na⁺`

**Metrics:** p = 11 · e = 11 · ch = ? · sp = sodium atom (after the answer: e = 10 · ch = +1 · sp = sodium ion)

**Interaction:** `predict`: "After losing one electron, sodium's charge is…" Choices: (a) "−1" (b) "+1" ✔ (c) "0, still neutral" (d) "none: it has turned into neon". Hint for (a): "It lost a negative electron, so the negatives are now fewer than the positives." Hint for (c): "11 protons and 10 electrons no longer cancel." Hint for (d): "The element is decided by protons. Sodium still has 11, so it's still sodium."

### Step 3 · Count the charges · derive

**Title:** Charge = protons − electrons

**Scene:** Left: the sodium ion (`atom`, [2, 8], nucleus "Na", charge "+") at (200, 150). Right: a chloride ion (`atom`, [2, 8, 8], nucleus "Cl", charge "−") at (590, 150). Under each a `panel`: sodium (x 40, y 270, w 330): "11 protons: +11", "10 electrons: −10", "charge: +1 → $\ce{Na+}$" (highlighted); chlorine (x 430, y 270, w 340): "17 protons: +17", "18 electrons: −18", "charge: −1 → $\ce{Cl-}$" (highlighted).

**Body:**

Each proton is +1 and each electron −1, so an ion's <b>charge = protons − electrons</b>. Sodium: $11 - 10 = +1$.

Chlorine, 2, 8, 7, does the opposite: it <b>gains</b> one electron. Then it has 17 protons and 18 electrons: $17 - 18 = -1$. This negative ion is called a <b>chloride</b> ion, $\ce{Cl-}$.

**Callout (warn):** Ions form by moving electrons, never protons. The protons are locked in the nucleus; change them and you would have a different element.

**Changes:** `~ the sodium ion moves left` · `+ a chloride ion` · `+ charge sums`

**Metrics:** p = 11, 17 · e = 10, 18 · ch = +1, −1 · sp = Na⁺, Cl⁻

### Step 4 · Full shells · insight

**Title:** Why sodium loses and chlorine gains

**Scene:** Two rows. Top (y 120): sodium atom [2, 8, 1] at (120, 120), an arrow (`segment`) to the sodium ion [2, 8] "+" at (350, 120), and `text` "loses 1: $\ce{Na+}$ is 2, 8" (610, 120). Bottom (y 320): chlorine atom [2, 8, 7] at (120, 320), an arrow to the chloride ion [2, 8, 8] "−" at (350, 320), and `text` "gains 1: $\ce{Cl-}$ is 2, 8, 8" (610, 320). Middle right: `text` "both now have a full outer shell" (605, 220, tone `result`).

**Body:**

Remember: a full outer shell is very stable. Sodium can reach one by losing 1 electron; chlorine by gaining 1. Each takes the shortest route.

Metals, on the left of the periodic table, have few outer electrons, so they <b>lose</b> them and form <b>positive ions</b>. Non-metals, on the right, have nearly full outer shells, so they <b>gain</b> electrons and form <b>negative ions</b>.

**Callout (tip):** Sodium's lost electron has to go somewhere. In table salt, it went to chlorine: salt is made of $\ce{Na+}$ and $\ce{Cl-}$ ions.

**Changes:** `~ the ions shrink into a diagram` · `+ the atoms they came from` · `+ full outer shells`

**Metrics:** p = 11, 17 · e = 10, 18 · ch = +1, −1 · sp = Na⁺, Cl⁻

### Step 5 · Make an ion · explore

**Title:** Make your own ions

**Scene:** Left: an atom or ion (`atom`, shells from the 2, 8, 8 rule for the number of electrons, nucleus symbol, brackets and charge when charged) at (220, 225). Right: its name, e.g. "magnesium atom" (`text`, 590, 90), its formula (`text`, size 44, 590, 160), and a `panel` (x 420, y 230, w 355): "protons: +12", "electrons: −12", "charge: 0". A note (590, 400) says "full outer shell" (tone `result`) when a charged particle has 2, 10 or 18 electrons, or "real ions: charges up to about ±3" (tone `muted`) when the charge is bigger than 3.

**Body:**

Pick an element with the protons slider, then add or take away electrons. Start with magnesium, 2, 8, 2: take away 2 electrons and you get $\ce{Mg^2+}$, with a full outer shell.

Try oxygen (8 protons) with 10 electrons: $\ce{O^2-}$. Look for the ions that end up with 2, 10 or 18 electrons, like the noble gases.

**Callout (insight):** Hydrogen can lose its only electron. What is left is a bare proton, $\ce{H+}$, which is what makes acids acidic.

**Changes:** `− the two rows` · `+ a particle you build` · `+ sliders: protons and electrons`

**Metrics:** p = 12 · e = 12 · ch = 0 · sp = magnesium atom (live: ch = p − e; sp = "‹element› atom" or "‹element› ion")

**Interaction:** `slider` ×2: protons, 1 to 20 (start 12); electrons, 0 to 20 (start 12). The atom, its brackets and charge, the name, the formula, the panel and the note update.

### Step 6 · Writing ions · technique

**Title:** How to write an ion

**Scene:** The particle goes. A `table` (x 60, y 60, columns 170, 170, 150, 190, row height 48): "atom | arrangement | change | ion"; "sodium | 2, 8, 1 | lose 1 | $\ce{Na+}$"; "magnesium | 2, 8, 2 | lose 2 | $\ce{Mg^2+}$"; "aluminium | 2, 8, 3 | lose 3 | $\ce{Al^3+}$"; "oxygen | 2, 6 | gain 2 | $\ce{O^2-}$"; "chlorine | 2, 8, 7 | gain 1 | $\ce{Cl-}$". Under it: `text` "charge at the top right: number first, then the sign" (400, 395).

**Body:**

Write the charge at the top right of the symbol: the <b>number first, then the sign</b>. Magnesium loses 2 electrons, so it is $\ce{Mg^2+}$. For a charge of 1, leave out the 1: $\ce{Na+}$, $\ce{Cl-}$.

Positive ions keep the element's name: sodium ion, magnesium ion. Negative ions change their ending to <b>-ide</b>: chlorine becomes chloride, oxygen becomes oxide.

**Callout (tip):** The number of electrons lost or gained is the size of the charge: lose 3 → 3+, gain 2 → 2−.

**Changes:** `− the particle you built` · `+ a table of five ions` · `+ how to write the charge`

**Metrics:** p = − · e = − · ch = − · sp = −

### Step 7 · Your turn · technique

**Title:** Electrons in a calcium ion

**Scene:** Left: a calcium atom (`atom`, [2, 8, 8, 2], nucleus "Ca", outer shell outlined) at (220, 225). Right: a `panel` (x 420, y 120, w 355): "calcium: 20 protons", "loses 2 electrons", "$\ce{Ca^2+}$: ? electrons" (highlighted). After the answer the atom becomes [2, 8, 8] in brackets with charge "2+", and the last line reads "$\ce{Ca^2+}$: 18 electrons".

**Body:**

Calcium, in your bones and in chuna (slaked lime), has 20 protons and 20 electrons. It forms the ion $\ce{Ca^2+}$. How many electrons does a calcium ion have?

After the reveal:

<b>18.</b> To get a charge of 2+, calcium loses its 2 outer electrons: $20 - 2 = 18$. Check: $20 - 18 = +2$. Its arrangement is 2, 8, 8, like argon.

**Callout (tip):** Positive ion: fewer electrons than protons. Negative ion: more electrons than protons.

**Changes:** `− the table` · `+ a calcium atom` · `~ (after you answer) it becomes Ca²⁺`

**Metrics:** p = 20 · e = ? · ch = +2 · sp = calcium ion (after the answer: e = 18)

**Interaction:** `input`: "A calcium ion, Ca²⁺, has … electrons." Answer 18, tolerance 0. Hint for 22: "A positive ion has lost electrons, not gained them." Hint for 20: "That is the neutral atom. The ion has lost 2." Hint for 2: "2 is how many it lost. How many are left?" Other: "Charge = protons − electrons, so 20 − electrons = 2."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the sodium ion (`atom`, [2, 8], nucleus "Na", charge "+") at (200, 215), labelled "$\ce{Na+}$: 11 protons, 10 electrons". Right: `panel` "Rules" (x 385, y 80, w 390): "Ion: atom that lost or gained electrons", "Charge = protons − electrons", "Metals lose → positive ions", "Non-metals gain → negative ions", "Write it: $\ce{Mg^2+}$, $\ce{O^2-}$".

**Body:**

<ul class="takeaways"><li>An <b>ion</b> is a charged particle made when an atom loses or gains electrons. Protons never change.</li><li><b>Charge = protons − electrons</b>: $\ce{Na+}$ has 11 and 10.</li><li>Atoms lose or gain electrons to reach a <b>full outer shell</b>.</li><li>Metals lose electrons and form <b>positive</b> ions; non-metals gain them and form <b>negative</b> ions.</li><li>Write the charge top right, number then sign: $\ce{Mg^2+}$, $\ce{Cl-}$. Negative ions end in -ide.</li></ul>

**Callout (next):** Next module: the periodic table, where an element's place tells you its shells, and so which ions it forms.

**Changes:** `− calcium` · `+ a sodium ion` · `+ rules`

**Metrics:** p = 11 · e = 10 · ch = +1 · sp = sodium ion

## Recap

- An ion is an atom that has lost or gained electrons.
- Charge = protons − electrons; protons never change.
- Atoms form ions to get a full outer shell.
- Metals form positive ions; non-metals form negative ions.
- Write ions as $\ce{Na+}$, $\ce{Mg^2+}$, $\ce{Cl-}$, $\ce{O^2-}$; negative ions end in -ide.

## Practice

1. Does a positive ion have more protons or more electrons? — **Answer:** more protons — _Why:_ it has lost electrons, so the positives win.
2. How many electrons are in a potassium ion, $\ce{K+}$? Potassium has 19 protons. — **Answer:** 18 — _Why:_ charge +1 means one fewer electron than protons: $19 - 1 = 18$.
3. Fluorine is 2, 7. What ion does it form, and what is the ion called? — **Answer:** $\ce{F-}$, fluoride — _Why:_ gaining 1 electron fills the outer shell (2, 8); negative ions end in -ide.
4. Sulfur (16 protons) gains 2 electrons. Write the ion and give its number of electrons. — **Answer:** $\ce{S^2-}$, 18 electrons — _Why:_ $16 + 2 = 18$; charge $16 - 18 = -2$.
5. An ion has 13 protons and 10 electrons. Which element is it, what is its charge, and why does it form? — **Answer:** aluminium, $\ce{Al^3+}$ — _Why:_ 13 protons is aluminium; $13 - 10 = +3$; losing its 3 outer electrons (2, 8, 3 → 2, 8) leaves a full outer shell.

## Visuals needed

- `rect` + `text`: an ORS packet listing $\ce{Na+}$, $\ce{K+}$, $\ce{Cl-}$.
- `atom`: shell radii 30, 52, 74, 96 (as in module 03), nucleus symbol, `charge` brackets ("+", "−", "2+"), `outerTone`.
- `counter`: the lost electron.
- `table`: five ions with arrangements.
- `panel`: charge sums.

## Next up

`building-the-table`: Mendeleev lined up the elements by relative atomic mass and found their properties repeat, the first step to the periodic table.
