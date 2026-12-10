# Layer hooks

The course is split into three **layers**. Each layer opens with a **hook**: a short, free, playable puzzle with a surprising answer. It gives a newcomer a reason to start, and shows what the layer will teach them to work out for themselves.

| Layer        | Modules                                                    | Hook                                                                   |
| ------------ | ---------------------------------------------------------- | ---------------------------------------------------------------------- |
| beginner     | 00, 01, 02, 03, 04, 05, 06 (measuring → electricity)       | [`hook-beginner`](hook-beginner.md): the hammer and the feather        |
| intermediate | 07, 08, 09, 10, 11, 12, 13, 14 (vectors → optics)          | [`hook-intermediate`](hook-intermediate.md): the monkey and the hunter |
| advanced     | 15, 16, 17, 18 (quantum, nuclear, electronics, relativity) | [`hook-advanced`](hook-advanced.md): the clocks in GPS satellites      |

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
