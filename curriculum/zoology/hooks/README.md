# Layer hooks

The course is split into three **layers**. Each layer opens with a **hook**: a short, free, playable puzzle with a surprising answer. It gives a newcomer (a student or a curious adult) a reason to start, and shows what the layer will teach them to work out for themselves.

| Layer        | Modules                                                           | Hook                                                                  |
| ------------ | ----------------------------------------------------------------- | --------------------------------------------------------------------- |
| beginner     | 00, 01, 02, 03, 04 (animal kingdom → growing up and health)       | [`hook-beginner`](hook-beginner.md): what is inside a camel's hump?   |
| intermediate | 05, 06, 07, 08, 09 (diversity and tissues → immunity and disease) | [`hook-intermediate`](hook-intermediate.md): what makes you gasp?     |
| advanced     | 10, 11, 12 (human genetics, evolution, animals in the wild)       | [`hook-advanced`](hook-advanced.md): the gene that harms and protects |

Every lesson's `level` is the layer of its module. `scripts/check-curriculum.mjs` reads the table above.

## Hook shape

Hooks follow [STYLE.md](../STYLE.md) for voice, accuracy and visuals, with a lighter shape than a lesson:

- **4–6 steps, about 3 minutes.** Front matter as a lesson, with `module: hooks`, `level` = the layer, `requires: []`.
- **Step 1 (`problem`):** the puzzle, told as a real situation, with the unknown as `?`.
- **A `predict` step** before anything gives the answer away, with a hint per wrong choice. The wrong choices are the answers most people really give.
- **An `explore` step** with one slider or toggle so the learner feels the answer instead of being told it.
- **A short "why" step** (`derive` or `insight`) using only ideas the layer teaches, plus a `warn` callout for the trap that made the answer surprising.
- **Last step (`recap`):** what this layer will teach, by module, and a `next` callout pointing to its first lesson. The player adds the "next lesson" button.
- No Practice section, no Goals needed.

## The three hooks

### `hook-beginner`: what is inside a camel's hump?

A camel walks across the Thar for days without drinking. **Predict:** what is in the hump? (water / fat / extra stomach / muscle.) Most people say water; it is fat, a food store kept in one place so the rest of the body loses heat more easily. **Explore:** a slider for days without water shows the camel's body-water loss and body temperature against a human's; the camel tolerates far more water loss and lets its temperature drift up by day (verify figures). **Why:** burning fat does release water, but the extra breathing needed for the oxygen loses water too, so the hump is not a water tank (verify). **Warn:** the hump-as-water-tank myth. **Recap:** this layer explains how animals are built and sorted (00), how food becomes you (01), how blood, lungs and kidneys keep you running (02), how nerves and hormones control you (03), and how bodies grow and defend themselves (04). Next: `what-makes-an-animal`.

### `hook-intermediate`: what makes you gasp?

Hold your breath. After a minute or so the urge to breathe becomes overwhelming. **Predict:** what triggers it? (running out of oxygen / carbon dioxide building up / lungs aching from being stretched / the heart slowing.) Most people say oxygen; the main trigger is rising CO₂ (and acidity) sensed by the brainstem. **Explore:** a breath-hold timer shows blood O₂ and CO₂ levels; a toggle for "fast breathing first" shows CO₂ starting lower, so the urge comes later while oxygen keeps falling. **Why:** this is why hyperventilating before a swim or dive is dangerous: a swimmer can black out from low oxygen before feeling any urge to surface (shallow-water blackout). **Warn:** "the urge to breathe means you are out of oxygen". **Recap:** this layer goes inside the body: tissues and animal diversity (05), the gut, lungs, blood and kidneys in depth (06), muscles, nerves and senses (07), hormones and reproduction (08), and the immune system (09). Next: `basis-of-classification`.

### `hook-advanced`: the gene that harms and protects

A gene variant that causes sickle-cell anaemia when a person has two copies is common in parts of Africa and central India, but rare in Europe. If it causes disease, why hasn't natural selection removed it? **Predict:** (it is new / it spreads by chance / it protects against something / doctors keep it alive.) Answer: one copy gives some protection against severe malaria, so where malaria is common, carriers survive better. **Explore:** a slider for malaria intensity moves the allele frequency where it settles: zero where there is no malaria, higher where malaria is intense (an illustrative model; real frequencies to be checked, verify). **Why:** heterozygote advantage; selection acts on survival and reproduction in a particular environment, not on "good" or "bad" genes. **Warn:** "evolution always removes harmful genes". **Recap:** this layer teaches how traits pass through human families (10), how evolution works and how we know (11), and how animals behave, live in populations and can be saved (12). Next: `chromosomes-and-karyotype`.
