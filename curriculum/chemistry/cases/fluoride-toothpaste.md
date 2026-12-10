---
id: fluoride-toothpaste
module: cases
category: body
uses: [ions, ph-scale]
title: What fluoride does for your teeth
summary: After every sweet, acid eats at your teeth. A few fluoride ions from toothpaste swap into the enamel and make it hold out against ten times more acid.
level: beginner
minutes: 6
requires: []
---

# What fluoride does for your teeth

## Why this matters

Every toothpaste tube in India and around the world says how much fluoride it holds, usually about 1000 ppm. Two ideas from the course explain why: enamel is built from ions, and the pH scale counts hydrogen ions, ten times more for every step. Fluoride ions swap into the enamel and make it survive one more pH step of acid.

## Metrics (HUD)

| key  | label               | meaning                                    |
| ---- | ------------------- | ------------------------------------------ |
| ph   | Plaque pH           | the pH of the plaque on the tooth          |
| safe | Enamel safe down to | the lowest pH each kind of enamel survives |
| F    | Fluoride in paste   | fluoride in each gram of toothpaste        |

## Storyboard

Pictures: no tooth entity, so a tooth is a `polygon` (tone `muted`) with an enamel cap `polygon` (tone `blue`); dissolving enamel gets small `counter` pits. The enamel close-up is a model lattice of 3 × 7 `counter`s that keep their ids: $\ce{Ca^2+}$ (tone `given`), $\ce{PO4^3-}$ (tone `accent`) and $\ce{OH-}$ (tone `blue`, labelled), which turn into $\ce{F-}$ (tone `teal`) in place; a small legend sits under the lattice. The pH scale is the kit's `phScale` (x 40, w 720). Values are typical: plaque falls to about pH 5 after sugar; enamel (hydroxyapatite) starts to dissolve below about pH 5.5, fluorapatite below about pH 4.5.

### Step 1 · After a sweet · problem

**Title:** Why does toothpaste have fluoride in it?

**Scene:** Left: the tooth, "enamel" (tone `blue`) above it. Right: `panel` (title "After a sweet"): "plaque pH: about 7 → about 5", "toothpaste: 1000 ppm fluoride", "fluoride does: ?" (highlighted). Bottom: `phScale` with its pointer at 5, "plaque after a sweet".

**Body:**

Your teeth are covered in <b>enamel</b>, the hardest stuff in your body. Eat a sweet, and bacteria in the sticky film on your teeth, called plaque, turn the sugar into acid.

Within minutes the plaque falls from about pH 7 to about pH 5 (typical values). Your toothpaste tube says “1000 ppm fluoride”. What does the fluoride do?

**Changes:** `+ a tooth with its enamel` · `+ plaque pH after a sweet` · `+ the question`

**Metrics:** ph = about 5 · safe = ? · F = ?

### Step 2 · Acid meets enamel · insight

**Title:** Acid pulls ions out of the enamel

**Scene:** Left: the tooth with a dashed `circle` on its enamel and a dashed line to the close-up. Right: the lattice in a light `rect`, legend "enamel, a model:" with Ca²⁺, PO₄³⁻, OH⁻. Two red $\ce{H+}$ `counter`s above the top-row OH⁻ with arrows down; above them "acid in the plaque" and "$\ce{H+ + OH- -> H2O}$". Under the tooth: "dissolves below pH 5.5" (tone `error`).

**Body:**

Enamel is a solid made of ions packed together: calcium ions, $\ce{Ca^2+}$, phosphate ions, $\ce{PO4^3-}$, and hydroxide ions, $\ce{OH-}$. Its chemical name is hydroxyapatite.

Acid brings hydrogen ions, $\ce{H+}$. They grab the hydroxide ions to make water, $\ce{H+ + OH- -> H2O}$, and the enamel starts to fall apart. This happens <b>below about pH 5.5</b>.

**Callout (concept):** Saliva slowly brings the pH back up and puts some ions back. Trouble starts when acid comes again and again, all day.

**Changes:** `− the panel and scale` · `+ close-up of the enamel` · `+ hydrogen ions from acid`

**Metrics:** ph = about 5 · safe = pH 5.5 · F = ?

### Step 3 · Your guess · predict

**Title:** So what does fluoride do?

**Scene:** As step 2, but the $\ce{H+}$ are replaced by two teal $\ce{F-}$ counters, "fluoride ions from toothpaste"; under the tooth "fluoride does: ?" (tone `unknown`).

**Body:**

Toothpaste leaves a few fluoride ions, $\ce{F-}$, on your teeth each time you brush. Make a guess before you see.

**Interaction:** `predict`

- Question: "Fluoride protects your teeth mainly because…"
- "It kills all the germs in your mouth" — hint: "Fluoride slows bacteria down a little, but plaque grows back within hours. Its big effect is on the enamel itself."
- "It coats each tooth like a layer of paint" — hint: "There is no separate layer. The fluoride becomes part of the enamel’s own ions."
- "Fluoride ions swap into the enamel and make it harder for acid to dissolve" ✓
- "It keeps your mouth alkaline all day" — hint: "Toothpaste is about pH 9, but saliva brings your mouth back to about pH 7 within minutes. Acid still comes after every snack."

**After the reveal:** "<b>Fluoride ions swap into the enamel.</b> Each $\ce{F-}$ takes the place of an $\ce{OH-}$. The new solid, called fluorapatite, holds together until about pH 4.5 instead of 5.5." Every $\ce{OH-}$ in the lattice turns into a teal $\ce{F-}$ (same ids), the free fluoride ions go, the legend reads "fluorapatite, a model:", the top line reads "$\ce{F-}$ takes the place of $\ce{OH-}$" and under the tooth "holds out to pH 4.5" (tone `result`).

**Changes:** `− the hydrogen ions` · `+ fluoride ions` · `~ (after you answer) F⁻ takes OH⁻’s place`

**Metrics:** ph = about 5 · safe = pH 5.5 · F = ?

### Step 4 · The swap · derive

**Title:** Why fluoride fits where hydroxide was

**Scene:** Top: "$\ce{Ca10(PO4)6(OH)2 + 2F- -> Ca10(PO4)6F2 + 2OH-}$". Left: the fluorapatite lattice, smaller. Right: `panel` (title "Fluoride swaps in"): "fluorine atom: 9 p, 9 e", "fluoride ion: 9 p, 10 e", "charge: $9 - 10 = -1$", "safe down to pH 4.5, not 5.5", "$10^{5.5 - 4.5} = 10$ times the $\ce{H+}$" (highlighted).

**Body:**

A fluorine atom has 9 protons and 9 electrons. It gains one electron to become a <b>fluoride ion</b>: 9 protons and 10 electrons, so its charge is $9 - 10 = -1$. That is the same charge as $\ce{OH-}$, and the two are almost the same size.

So $\ce{F-}$ slots into the hydroxide places. Fluorapatite is safe down to pH 4.5. One pH step down is 10 times as many $\ce{H+}$, so it takes acid with <b>10 times as many $\ce{H+}$</b> to start dissolving it.

**Callout (tip):** The equation balances: 10 Ca, 6 $\ce{PO4}$, 2 F and 2 OH on each side, and a charge of −2 on each side.

**Changes:** `− the tooth` · `+ the balanced equation` · `+ the working`

**Metrics:** ph = about 5 · safe = pH 5.5 · pH 4.5 · F = ?

### Step 5 · Change the pH · explore

**Title:** How sour can it get before enamel dissolves?

**Scene:** Two teeth: "no fluoride" (left) and "with fluoride" (middle), each with its state underneath ("safe" tone `result`, "on the edge" tone `accent`, "dissolving" tone `error`) and pits that grow as the pH falls below its limit. Right: `panel` (title "In your mouth"): "plaque pH: …", "$\ce{H+}$: … × pure water", "no fluoride: …", "with fluoride: …". Bottom: `phScale` with its pointer at the slider's pH.

**Body:**

Drag the slider to change the pH of the plaque. Watch both teeth: one with plain enamel and one where fluoride has swapped in.

Between pH 5.5 and 4.5, plain enamel dissolves but the fluoride enamel holds. Below 4.5, <b>both dissolve</b>, the fluoride one more slowly.

**Callout (warn):** Fluoride does not make teeth acid-proof. Many fizzy drinks are about pH 3, sour enough to dissolve even fluorapatite. Brushing helps; sipping sweet or sour drinks all day still harms your teeth.

**Interaction:** `slider` plaque pH, 3 to 7, step 0.5, start 5. The teeth, states, panel and pointer update. Values ($\ce{H+}$ = $10^{7 - \mathrm{pH}}$ × pure water, 2 significant figures): 7 → 1 ×, both safe; 6 → 10 ×, both safe; 5.5 → 32 ×, plain enamel on the edge; 5 → 100 ×, plain dissolving, fluoride safe; 4.5 → 320 ×, plain dissolving, fluoride on the edge; 4 → 1000 ×; 3 → 10 000 ×, both dissolving.

**Changes:** `− the lattice and working` · `+ two teeth` · `+ slider: plaque pH`

**Metrics:** ph = 5 · safe = pH 5.5 · pH 4.5 · F = ?

### Step 6 · How much fluoride? · derive

**Title:** What “1000 ppm” means

**Scene:** Left: `panel` (title "Parts per million"): "1000 ppm: 1000 g in 1 000 000 g", "÷ 1000: 1 g in 1000 g", "= 1 mg in every 1 g" (highlighted), "pea-sized blob: about 0.25 g", "fluoride: $0.25 \times 1 = 0.25$ mg". Right: a toothbrush from `rect`s with a teal `counter` blob, "pea-sized: about 0.25 g" with an arrow, and "tube: 1000 ppm fluoride".

**Body:**

ppm means <b>parts per million</b>. 1000 ppm is 1000 g of fluoride in every 1 000 000 g of toothpaste. Divide both by 1000: 1 g in every 1000 g, which is <b>1 mg in every 1 g</b>.

A pea-sized blob is about 0.25 g (a typical amount). It holds $0.25 \times 1 = 0.25$ mg of fluoride: a tiny amount, but enough to swap into the surface of your teeth.

**Callout (tip):** After brushing, spit out the foam but don’t rinse with water, so the fluoride stays on your teeth. Young children need only a pea-sized blob, or a smear for under-threes, and should not swallow it.

**Changes:** `− the teeth and slider` · `+ a toothbrush with a pea-sized blob` · `+ ppm working`

**Metrics:** ph = about 5 · safe = pH 5.5 · pH 4.5 · F = 1 mg per g

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The tooth with "enamel" above it; `panel` (title "Rules"): "acid: $\ce{H+ + OH- -> H2O}$", "plain enamel: safe above pH 5.5", "$\ce{F-}$ swaps in for $\ce{OH-}$", "fluorapatite: safe above pH 4.5", "1000 ppm = 1 mg per g".

**Body:**

- Enamel is made of ions: $\ce{Ca^2+}$, $\ce{PO4^3-}$ and $\ce{OH-}$.
- Acid’s $\ce{H+}$ pulls out $\ce{OH-}$ as water, so enamel dissolves below about <b>pH 5.5</b>.
- Fluoride ions, $\ce{F-}$, have the same charge as $\ce{OH-}$ and swap into its place. Fluorapatite holds out to about <b>pH 4.5</b>: 10 times as many $\ce{H+}$.
- 1000 ppm fluoride is 1 mg in every gram of toothpaste.
- Chemistry used: ions; the pH scale.

**Callout (insight):** Many towns also add a little fluoride to drinking water, about 0.7 mg per litre, for the same reason.

**Changes:** `− the toothbrush` · `+ a tooth and the rules`

**Metrics:** ph = about 5 · safe = pH 5.5 · pH 4.5 · F = 1 mg per g

## Visuals needed

- Tooth: `polygon` body and enamel cap; `counter` pits for dissolving enamel.
- Enamel lattice: 3 × 7 `counter`s in a `rect`, ids `ion<r><c>`, OH⁻ → F⁻ by tone and text; legend `counter`s and `text`.
- Toothbrush: three `rect`s and a `counter` blob.
- Kit: `phScale` with `value` and `valueLabel`.
