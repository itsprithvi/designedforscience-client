# Layer hooks

The Botany course is split into three **layers**. Each layer opens with a **hook**: a short, free, playable puzzle with a surprising answer. It gives a newcomer, whether a student or an adult, a reason to start, and shows what the layer will teach them to work out for themselves.

| Layer        | Modules                                                          | Hook                                                                          |
| ------------ | ---------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| beginner     | 00, 01, 02, 03, 04, 05 (the living world → plants in ecosystems) | [`hook-beginner`](hook-beginner.md): the tree made of air                     |
| intermediate | 06, 07, 08, 09, 10, 11 (biomolecules → molecular genetics)       | [`hook-intermediate`](hook-intermediate.md): the banana that can't have seeds |
| advanced     | 12, 13 (plant biotechnology; plants, people and the planet)      | [`hook-advanced`](hook-advanced.md): is this basmati real?                    |

Every lesson's `level` is the layer of its module. `scripts/check-curriculum.mjs` reads the table above.

## The three hooks

### `hook-beginner` · The tree made of air

- **Puzzle:** a mango seed of a few grams grows into a tree of several tonnes. The soil around it has hardly gone down. Where did the tonnes come from?
- **Predict:** soil / water / air / sunlight. Most people pick soil; many adults pick water or sunlight. Hints: Van Helmont's willow gained about 74 kg in five years while its soil lost only about 57 g (verify); sunlight is energy, not matter.
- **Explore:** a slider runs the tree's growth year by year; arrows show CO₂ coming in through the leaves, water up from the roots, oxygen going out. The HUD fills "carbon from the air: ? %".
- **Why:** about half of a tree's dry mass is carbon (verify), and all of that carbon came from carbon dioxide in the air. `warn`: "plants eat soil" is the most common wrong answer in the world, even among university graduates.
- **Recap:** the Beginner layer by module: what living means, the cell, the plant groups, how a plant feeds, drinks and breathes, flowers and seeds, plants in food webs and cycles. `next` → `is-it-alive`.

### `hook-intermediate` · The banana that can't have seeds

- **Puzzle:** the bananas in every shop have no seeds, only tiny black specks. So how is a new banana plant ever made, and why are banana growers worried that one disease could wipe them all out?
- **Predict:** they were bred to remove seeds / farmers pick out the seeds / they can't make seeds / seeds are too small to see. Hints per wrong answer.
- **Explore:** a toggle switches between a wild banana (two sets of chromosomes, 2n = 22) and a Cavendish banana (three sets, 3n = 33). Meiosis plays out: with two sets every chromosome finds a partner; with three, the odd sets can't pair evenly and almost every gamete is unbalanced.
- **Why:** triploid bananas are almost sterile, the fruit develops without fertilisation, and every plant is a clone grown from suckers or tissue culture. Clones share every weakness (Panama disease, TR4). `warn`: the black specks are unfertilised ovules, not seeds.
- **Recap:** the Intermediate layer by module: molecules and membranes, the inside of a plant and its plumbing, photosynthesis and respiration in depth, meiosis and Mendel, hormones and plant sex, DNA to protein. `next` → `water-and-life`.

### `hook-advanced` · Is this basmati real?

- **Puzzle:** two bags of long-grain rice look, smell and cook almost the same. One is pure basmati, the other has cheaper rice mixed in. Basmati sells for more, so mixing pays. How can a lab tell, from a handful of grains?
- **Predict:** grain length / smell / cooking test / DNA. Hints for each: length and aroma overlap between varieties; cooking is subjective.
- **Explore:** a slider sets the share of non-basmati grains; a gel shows DNA bands from PCR copies of repeat regions (microsatellites), and an extra band appears and grows as the mixture rises.
- **Why:** varieties differ in the length of short repeated DNA sequences; PCR copies them; a gel sorts them by size; each variety leaves its own pattern. India and importers test basmati this way (verify the agencies and the allowed limit before naming them). `warn`: "you can't test something as ordinary as rice for DNA". Any living thing's DNA can be read.
- **Recap:** the Advanced layer: tissue culture, cutting and copying DNA, GM and edited crops, who owns plant knowledge, crops and the Green Revolution, medicines from plants, succession and climate, and how to test a claim. `next` → `tissue-culture`.

## Hook shape

Hooks follow [STYLE.md](../STYLE.md) for voice, accuracy and visuals, with a lighter shape than a lesson:

- **4–6 steps, about 3 minutes.** Front matter as a lesson, with `module: hooks`, `level` = the layer, `requires: []`.
- **Step 1 (`problem`):** the puzzle, told as a real situation, with the unknown as `?`.
- **A `predict` step** before anything gives the answer away, with a hint per wrong choice. The wrong choices are the answers most people really give.
- **An `explore` step** with one slider or toggle so the learner feels the answer instead of being told it.
- **A short "why" step** (`derive` or `insight`) using only ideas the layer teaches, plus a `warn` callout for the trap that made the answer surprising.
- **Last step (`recap`):** what this layer will teach, by module, and a `next` callout pointing to its first lesson. The player adds the "next lesson" button.
- No Practice section, no Goals needed.
