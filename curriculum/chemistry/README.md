# Curriculum: Designed for Chemistry

The full course map: every module and lesson, in order, with prerequisites. Each lesson has its own storyboard file at `curriculum/<module>/<NN-lesson-id>.md`, written to [\_TEMPLATE.md](_TEMPLATE.md) and the [style guide](STYLE.md).

**Who it is for:** anyone, mainly ages 10+, who never really understood chemistry in class. Nobody is assumed to remember anything. Every idea starts from something you can see, smell or touch (salt dissolving, a rusty nail, a fizzing tablet, a candle burning), is shown as moving particles first, and is named and written as a formula or equation only after it is understood.

**How the storyboards become lessons:** each storyboard step maps 1:1 to a step in `packages/content` (`short`, `chapter`, `title`, `body`, `callout`, `changes`, `metrics`, `scene`), exactly as in Designed for Math and Designed for Physics.

## Syllabuses covered

The course is one path from "what is everything made of?" to molecular orbitals and spectroscopy. It covers the chemistry in these syllabuses, and goes beyond Class 12 in the Advanced layer.

| Layer        | Modules | CBSE / NCERT               | ICSE / ISC        | State boards (e.g. Tamil Nadu) | Cambridge                                   |
| ------------ | ------- | -------------------------- | ----------------- | ------------------------------ | ------------------------------------------- |
| Beginner     | 00–06   | Classes 6–10 (Science)     | ICSE Classes 6–10 | Classes 6–10 (Science)         | IGCSE Chemistry (0620), core and extended   |
| Intermediate | 07–14   | Classes 11–12 (Chemistry)  | ISC Classes 11–12 | Higher Secondary 1st–2nd year  | AS and A Level Chemistry (9701)             |
| Advanced     | 15–18   | Class 12 (blocks, organic) | ISC Class 12      | Higher Secondary 2nd year      | A Level (transition metals, NMR, synthesis) |

The Advanced layer finishes the Class 12 units (d- and f-block, coordination compounds, aldehydes to amines, biomolecules, polymers) and then continues to first-year university ideas: aromaticity, reaction mechanisms, spectroscopy, molecular orbital theory and nuclear chemistry.

**Maths needed:** each module lists the Designed for Math lessons it leans on. Chemistry lessons re-explain any maths they use in a sentence or a picture, so a learner is never stuck, but the math lesson is the place to learn it properly.

**Three layers:** **Beginner** (00–06), **Intermediate** (07–14) and **Advanced** (15–18). Each layer opens with a **hook**, a 3-minute playable puzzle that shows what the layer teaches. Every lesson's `level` is its module's layer. See [hooks/README.md](hooks/README.md).

**Free lessons:** the three hooks, the first lesson of every module and every case study. Everything else needs the lifetime membership.

Module order is the suggested order. The real order is the prerequisite graph (`requires`), which can point across modules.

---

## 00 · What Things Are Made Of (`00-matter`)

Maths used: `scientific-notation`, `units-of-measurement`, `ratios`

| #   | id                             | Lesson                                       | Requires                                       |
| --- | ------------------------------ | -------------------------------------------- | ---------------------------------------------- |
| 01  | `what-is-chemistry`            | Chemistry: what stuff is and how it changes  | —                                              |
| 02  | `particles-everywhere`         | Everything is made of tiny moving particles  | what-is-chemistry                              |
| 03  | `solids-liquids-gases`         | Solids, liquids and gases                    | particles-everywhere                           |
| 04  | `changes-of-state`             | Melting, boiling, condensing, freezing       | solids-liquids-gases                           |
| 05  | `diffusion`                    | Diffusion: why smells spread                 | particles-everywhere                           |
| 06  | `pure-substances-and-mixtures` | Pure substances and mixtures                 | solids-liquids-gases                           |
| 07  | `solutions-and-solubility`     | Dissolving: solute, solvent, solution        | pure-substances-and-mixtures, diffusion        |
| 08  | `separating-mixtures`          | Filtering, evaporating and distilling        | solutions-and-solubility, changes-of-state     |
| 09  | `chromatography`               | Chromatography: splitting the colours in ink | separating-mixtures                            |
| 10  | `physical-and-chemical-change` | Physical and chemical changes                | changes-of-state, pure-substances-and-mixtures |

## 01 · Atoms & Elements (`01-atoms-and-elements`)

Maths used: `scientific-notation`, `negative-numbers`, `mean-median-mode`

| #   | id                           | Lesson                                        | Requires                                   |
| --- | ---------------------------- | --------------------------------------------- | ------------------------------------------ |
| 01  | `elements-and-symbols`       | Elements: the 118 ingredients of everything   | pure-substances-and-mixtures               |
| 02  | `atoms`                      | Atoms: how small is small?                    | elements-and-symbols, particles-everywhere |
| 03  | `compounds-and-molecules`    | Atoms join up: molecules and compounds        | atoms                                      |
| 04  | `history-of-the-atom`        | From Dalton's balls to Rutherford's nucleus   | atoms                                      |
| 05  | `protons-neutrons-electrons` | Inside the atom: protons, neutrons, electrons | history-of-the-atom                        |
| 06  | `atomic-and-mass-number`     | Atomic number and mass number                 | protons-neutrons-electrons                 |
| 07  | `isotopes`                   | Isotopes: same element, different mass        | atomic-and-mass-number                     |
| 08  | `relative-atomic-mass`       | Relative atomic mass: why chlorine is 35.5    | isotopes                                   |
| 09  | `electron-shells`            | Electrons in shells: 2, 8, 8                  | atomic-and-mass-number                     |
| 10  | `ions`                       | Ions: atoms that gain or lose electrons       | electron-shells                            |

## 02 · The Periodic Table (`02-periodic-table`)

Maths used: `data-and-charts`, `sequences-and-patterns`

| #   | id                      | Lesson                                        | Requires                                   |
| --- | ----------------------- | --------------------------------------------- | ------------------------------------------ |
| 01  | `building-the-table`    | Mendeleev's gaps: building the periodic table | elements-and-symbols, relative-atomic-mass |
| 02  | `groups-and-periods`    | Groups and periods: reading the table         | building-the-table, electron-shells        |
| 03  | `metals-and-non-metals` | Metals and non-metals                         | groups-and-periods                         |
| 04  | `alkali-metals`         | Group 1: metals that explode in water         | groups-and-periods, ions                   |
| 05  | `halogens`              | Group 17: the halogens                        | groups-and-periods, ions                   |
| 06  | `noble-gases`           | Group 18: the noble gases that won't react    | groups-and-periods                         |
| 07  | `transition-metals`     | Transition metals: strong, coloured, useful   | metals-and-non-metals                      |
| 08  | `periodic-trends`       | Trends: size and reactivity across the table  | alkali-metals, halogens                    |

## 03 · Chemical Bonding (`03-bonding`)

Maths used: `ratios`, `hcf-and-lcm`, `3d-shapes-and-nets`

| #   | id                         | Lesson                                      | Requires                                                           |
| --- | -------------------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| 01  | `why-atoms-bond`           | Why atoms bond: the full outer shell        | noble-gases, electron-shells                                       |
| 02  | `ionic-bonding`            | Ionic bonding: giving and taking electrons  | why-atoms-bond, ions                                               |
| 03  | `ionic-formulas`           | Writing ionic formulas: balancing charges   | ionic-bonding                                                      |
| 04  | `ionic-lattices`           | Giant ionic lattices: why salt is a cube    | ionic-bonding                                                      |
| 05  | `covalent-bonding`         | Covalent bonding: sharing electrons         | why-atoms-bond                                                     |
| 06  | `dot-and-cross`            | Dot-and-cross diagrams                      | covalent-bonding, ionic-bonding                                    |
| 07  | `simple-molecules`         | Simple molecules: why water boils at 100 °C | covalent-bonding, changes-of-state                                 |
| 08  | `giant-covalent`           | Diamond, graphite and sand                  | covalent-bonding                                                   |
| 09  | `metallic-bonding`         | Metallic bonding: a sea of electrons        | why-atoms-bond, metals-and-non-metals                              |
| 10  | `structure-and-properties` | Structure decides properties                | ionic-lattices, simple-molecules, giant-covalent, metallic-bonding |

## 04 · Reactions & Equations (`04-reactions-and-equations`)

Maths used: `forming-equations`, `hcf-and-lcm`, `ratios`

| #   | id                              | Lesson                                      | Requires                                   |
| --- | ------------------------------- | ------------------------------------------- | ------------------------------------------ |
| 01  | `signs-of-a-reaction`           | Fizz, colour, heat: signs of a reaction     | physical-and-chemical-change               |
| 02  | `word-equations`                | Word equations: reactants to products       | signs-of-a-reaction                        |
| 03  | `chemical-formulas`             | Formulas: what H₂O really says              | compounds-and-molecules, ionic-formulas    |
| 04  | `conservation-of-mass`          | Nothing is lost: conservation of mass       | word-equations, atoms                      |
| 05  | `balancing-equations`           | Balancing equations                         | chemical-formulas, conservation-of-mass    |
| 06  | `state-symbols`                 | State symbols and ionic equations           | balancing-equations, ions                  |
| 07  | `combination-and-decomposition` | Combination and decomposition               | balancing-equations                        |
| 08  | `displacement-reactions`        | Displacement: the stronger metal wins       | balancing-equations, metals-and-non-metals |
| 09  | `oxidation-and-reduction`       | Oxidation and reduction: gaining and losing | displacement-reactions, ions               |
| 10  | `exothermic-and-endothermic`    | Reactions that heat up and cool down        | signs-of-a-reaction                        |

## 05 · Acids, Bases & Salts (`05-acids-bases-salts`)

Maths used: `negative-numbers`, `scientific-notation`, `logarithms`

| #   | id                          | Lesson                                         | Requires                               |
| --- | --------------------------- | ---------------------------------------------- | -------------------------------------- |
| 01  | `acids-and-bases-around-us` | Lemons, soap and antacids: acids and bases     | signs-of-a-reaction                    |
| 02  | `indicators`                | Indicators: litmus, turmeric and red cabbage   | acids-and-bases-around-us              |
| 03  | `ph-scale`                  | The pH scale from 0 to 14                      | indicators, ions                       |
| 04  | `neutralisation`            | Neutralisation: acid + base → salt + water     | ph-scale, balancing-equations          |
| 05  | `acids-and-metals`          | Acids with metals and carbonates               | neutralisation, displacement-reactions |
| 06  | `making-salts`              | Making a salt you can hold                     | neutralisation, separating-mixtures    |
| 07  | `everyday-salts`            | Baking soda, washing soda and plaster of Paris | making-salts                           |
| 08  | `titration`                 | Titration: finding exactly how much acid       | neutralisation                         |
| 09  | `tests-for-ions`            | Testing for gases and ions                     | acids-and-metals, state-symbols        |

## 06 · Metals, Carbon & the Planet (`06-metals-carbon-planet`)

Maths used: `percentages`, `data-and-charts`

| #   | id                       | Lesson                                      | Requires                                   |
| --- | ------------------------ | ------------------------------------------- | ------------------------------------------ |
| 01  | `reactivity-series`      | The reactivity series                       | displacement-reactions, acids-and-metals   |
| 02  | `extracting-metals`      | Getting metals out of rock                  | reactivity-series, oxidation-and-reduction |
| 03  | `rusting-and-corrosion`  | Rusting and how to stop it                  | reactivity-series                          |
| 04  | `alloys`                 | Alloys: why steel beats iron                | metallic-bonding                           |
| 05  | `carbon-compounds`       | Carbon: the element of life                 | covalent-bonding                           |
| 06  | `hydrocarbons`           | Hydrocarbons: alkanes and alkenes           | carbon-compounds                           |
| 07  | `crude-oil-and-fuels`    | Crude oil, fractions and fuels              | hydrocarbons, separating-mixtures          |
| 08  | `combustion`             | Burning: complete and incomplete combustion | hydrocarbons, exothermic-and-endothermic   |
| 09  | `air-and-the-atmosphere` | Air, the greenhouse effect and pollution    | combustion                                 |
| 10  | `water-treatment`        | From river to tap: cleaning water           | separating-mixtures, tests-for-ions        |

## 07 · The Mole & Stoichiometry (`07-mole-and-stoichiometry`)

Maths used: `scientific-notation`, `proportion-and-unitary-method`, `rearranging-formulae`, `significant-figures-and-bounds`

| #   | id                                 | Lesson                                  | Requires                                |
| --- | ---------------------------------- | --------------------------------------- | --------------------------------------- |
| 01  | `counting-by-weighing`             | Counting atoms by weighing them         | relative-atomic-mass, chemical-formulas |
| 02  | `the-mole`                         | The mole: chemistry's dozen             | counting-by-weighing                    |
| 03  | `molar-mass`                       | Molar mass: grams per mole              | the-mole                                |
| 04  | `empirical-and-molecular-formulas` | Empirical and molecular formulas        | molar-mass                              |
| 05  | `reacting-masses`                  | Reacting masses from an equation        | molar-mass, balancing-equations         |
| 06  | `limiting-reagent`                 | The limiting reagent: running out first | reacting-masses                         |
| 07  | `percentage-yield`                 | Percentage yield and atom economy       | reacting-masses                         |
| 08  | `molar-gas-volume`                 | 24 litres a mole: gas volumes           | the-mole, solids-liquids-gases          |
| 09  | `concentration`                    | Concentration and molarity              | molar-mass, solutions-and-solubility    |
| 10  | `titration-calculations`           | Titration calculations                  | concentration, titration                |

## 08 · Atomic Structure & Periodicity (`08-atomic-structure`)

Maths used: `exponential-and-log-graphs`, `scientific-notation`, `data-and-charts`

| #   | id                       | Lesson                                           | Requires                                |
| --- | ------------------------ | ------------------------------------------------ | --------------------------------------- |
| 01  | `line-spectra`           | Fingerprints of light: line spectra              | electron-shells                         |
| 02  | `bohr-model`             | Bohr's atom: energy levels                       | line-spectra                            |
| 03  | `wave-particle-electron` | Electrons as waves                               | bohr-model                              |
| 04  | `orbitals`               | Orbitals: s, p and d clouds                      | wave-particle-electron                  |
| 05  | `quantum-numbers`        | Quantum numbers: an electron's address           | orbitals                                |
| 06  | `electron-configuration` | Filling orbitals: 1s² 2s² 2p⁶                    | quantum-numbers                         |
| 07  | `ionisation-energy`      | Ionisation energy: what it takes to pull one off | electron-configuration                  |
| 08  | `atomic-radius`          | Atomic and ionic radius                          | electron-configuration, periodic-trends |
| 09  | `electronegativity`      | Electronegativity: who pulls harder              | ionisation-energy, atomic-radius        |
| 10  | `period-3-trends`        | Period 3 from sodium to argon                    | electronegativity                       |

## 09 · Bonding & Molecular Shape (`09-bonding-and-shapes`)

Maths used: `angle-relationships`, `3d-shapes-and-nets`, `vectors`

| #   | id                          | Lesson                                   | Requires                              |
| --- | --------------------------- | ---------------------------------------- | ------------------------------------- |
| 01  | `lewis-structures`          | Lewis structures and lone pairs          | dot-and-cross, electron-configuration |
| 02  | `dative-and-multiple-bonds` | Double, triple and dative bonds          | lewis-structures                      |
| 03  | `resonance`                 | Resonance: when one drawing isn't enough | dative-and-multiple-bonds             |
| 04  | `vsepr-shapes`              | VSEPR: why water is bent                 | lewis-structures                      |
| 05  | `bond-polarity`             | Polar bonds and polar molecules          | electronegativity, vsepr-shapes       |
| 06  | `hybridisation`             | Hybrid orbitals: sp, sp², sp³            | vsepr-shapes, orbitals                |
| 07  | `sigma-and-pi`              | Sigma and pi bonds                       | hybridisation                         |
| 08  | `intermolecular-forces`     | Forces between molecules                 | bond-polarity                         |
| 09  | `hydrogen-bonding`          | Hydrogen bonds: why ice floats           | intermolecular-forces                 |

## 10 · States of Matter & Solutions (`10-states-and-solutions`)

Maths used: `direct-and-inverse-variation`, `rearranging-formulae`, `plotting-graphs`

| #   | id                           | Lesson                                                | Requires                                        |
| --- | ---------------------------- | ----------------------------------------------------- | ----------------------------------------------- |
| 01  | `gas-laws`                   | Boyle, Charles and the gas laws                       | molar-gas-volume                                |
| 02  | `ideal-gas-equation`         | pV = nRT                                              | gas-laws                                        |
| 03  | `kinetic-theory`             | Kinetic theory: speed and temperature                 | ideal-gas-equation                              |
| 04  | `real-gases`                 | Real gases: when the ideal breaks                     | kinetic-theory, intermolecular-forces           |
| 05  | `partial-pressures`          | Dalton's law of partial pressures                     | ideal-gas-equation                              |
| 06  | `crystal-lattices`           | Crystals and unit cells                               | ionic-lattices, metallic-bonding                |
| 07  | `solubility-and-temperature` | Solubility curves                                     | solutions-and-solubility, intermolecular-forces |
| 08  | `vapour-pressure`            | Vapour pressure and Raoult's law                      | kinetic-theory, concentration                   |
| 09  | `colligative-properties`     | Salt on roads, sugar in syrup: colligative properties | vapour-pressure                                 |
| 10  | `osmosis`                    | Osmotic pressure                                      | colligative-properties                          |

## 11 · Energetics & Thermodynamics (`11-thermodynamics`)

Maths used: `negative-numbers`, `substitution`, `logarithms`

| #   | id                         | Lesson                                       | Requires                                    |
| --- | -------------------------- | -------------------------------------------- | ------------------------------------------- |
| 01  | `enthalpy-change`          | Enthalpy change: ΔH                          | exothermic-and-endothermic, the-mole        |
| 02  | `calorimetry`              | Measuring ΔH with a coffee cup               | enthalpy-change                             |
| 03  | `hess-law`                 | Hess's law: the route doesn't matter         | enthalpy-change                             |
| 04  | `bond-enthalpy`            | Bond enthalpies: breaking costs, making pays | hess-law, covalent-bonding                  |
| 05  | `formation-and-combustion` | Enthalpies of formation and combustion       | hess-law                                    |
| 06  | `lattice-energy`           | Lattice energy and the Born–Haber cycle      | hess-law, ionic-lattices, ionisation-energy |
| 07  | `entropy`                  | Entropy: why things spread out               | enthalpy-change                             |
| 08  | `gibbs-free-energy`        | Gibbs free energy: will it go?               | entropy                                     |
| 09  | `first-law`                | Internal energy and the first law            | calorimetry                                 |

## 12 · Kinetics & Equilibrium (`12-kinetics-and-equilibrium`)

Maths used: `slope`, `exponential-and-log-graphs`, `logarithms`, `derivative-as-slope`

| #   | id                       | Lesson                                          | Requires                               |
| --- | ------------------------ | ----------------------------------------------- | -------------------------------------- |
| 01  | `rate-of-reaction`       | How fast? Measuring the rate                    | signs-of-a-reaction, concentration     |
| 02  | `collision-theory`       | Collision theory: hit hard, hit right           | rate-of-reaction, kinetic-theory       |
| 03  | `factors-affecting-rate` | Heat, crush, concentrate: speeding reactions up | collision-theory                       |
| 04  | `catalysts`              | Catalysts: a shortcut over the hill             | collision-theory                       |
| 05  | `rate-equations`         | Rate equations and order                        | rate-of-reaction                       |
| 06  | `half-life-kinetics`     | First-order reactions and half-life             | rate-equations                         |
| 07  | `arrhenius-equation`     | The Arrhenius equation                          | factors-affecting-rate, rate-equations |
| 08  | `reaction-mechanisms`    | Mechanisms and the slow step                    | rate-equations                         |
| 09  | `dynamic-equilibrium`    | Dynamic equilibrium: both ways at once          | rate-of-reaction                       |
| 10  | `equilibrium-constant`   | The equilibrium constant K                      | dynamic-equilibrium, concentration     |
| 11  | `le-chatelier`           | Le Chatelier: push and it pushes back           | equilibrium-constant                   |
| 12  | `haber-process`          | Making ammonia: the Haber process               | le-chatelier, catalysts                |

## 13 · Ionic Equilibria & Electrochemistry (`13-ionic-and-electrochemistry`)

Maths used: `logarithms`, `laws-of-logarithms`, `scientific-notation`

| #   | id                         | Lesson                                      | Requires                                         |
| --- | -------------------------- | ------------------------------------------- | ------------------------------------------------ |
| 01  | `bronsted-lowry`           | Acids give protons: Brønsted–Lowry          | ph-scale, dynamic-equilibrium                    |
| 02  | `strong-and-weak-acids`    | Strong and weak acids: Ka                   | bronsted-lowry, equilibrium-constant             |
| 03  | `ph-calculations`          | Calculating pH                              | strong-and-weak-acids                            |
| 04  | `buffers`                  | Buffers: how blood holds pH 7.4             | ph-calculations                                  |
| 05  | `solubility-product`       | Solubility product Ksp                      | equilibrium-constant, solubility-and-temperature |
| 06  | `oxidation-numbers`        | Oxidation numbers                           | oxidation-and-reduction                          |
| 07  | `balancing-redox`          | Balancing redox with half-equations         | oxidation-numbers                                |
| 08  | `galvanic-cells`           | Galvanic cells: electricity from a reaction | balancing-redox, reactivity-series               |
| 09  | `electrode-potentials`     | Electrode potentials and E°cell             | galvanic-cells                                   |
| 10  | `electrolysis`             | Electrolysis: splitting with electricity    | galvanic-cells, ions                             |
| 11  | `batteries-and-fuel-cells` | Batteries and fuel cells                    | electrode-potentials                             |

## 14 · Organic Chemistry Foundations (`14-organic-foundations`)

Maths used: `counting-principle`, `symmetry-and-transformations`

| #   | id                          | Lesson                                       | Requires                             |
| --- | --------------------------- | -------------------------------------------- | ------------------------------------ |
| 01  | `drawing-organic-molecules` | Drawing organic molecules: skeletal formulas | hydrocarbons, lewis-structures       |
| 02  | `naming-organic-compounds`  | IUPAC names: but-2-ene and friends           | drawing-organic-molecules            |
| 03  | `functional-groups`         | Functional groups: the part that reacts      | naming-organic-compounds             |
| 04  | `structural-isomers`        | Same formula, different molecule             | naming-organic-compounds             |
| 05  | `stereoisomers`             | Cis–trans and mirror-image molecules         | structural-isomers, sigma-and-pi     |
| 06  | `curly-arrows`              | Curly arrows: drawing how bonds break        | functional-groups, bond-polarity     |
| 07  | `alkanes-and-radicals`      | Alkanes and free-radical substitution        | curly-arrows                         |
| 08  | `alkenes-and-addition`      | Alkenes and addition reactions               | curly-arrows, sigma-and-pi           |
| 09  | `haloalkanes`               | Haloalkanes: SN1 and SN2                     | curly-arrows, reaction-mechanisms    |
| 10  | `alcohols`                  | Alcohols: from ethanol to oxidation          | functional-groups, oxidation-numbers |

## 15 · Inorganic Chemistry (`15-inorganic`)

Maths used: `symmetry-and-transformations`, `data-and-charts`

| #   | id                       | Lesson                                           | Requires                                  |
| --- | ------------------------ | ------------------------------------------------ | ----------------------------------------- |
| 01  | `s-block`                | The s-block: groups 1 and 2                      | alkali-metals, ionisation-energy          |
| 02  | `p-block`                | The p-block: boron to the noble gases            | period-3-trends                           |
| 03  | `nitrogen-and-sulfur`    | Nitrogen, sulfur and their acids                 | p-block, haber-process                    |
| 04  | `d-block`                | The d-block: why transition metals are special   | transition-metals, electron-configuration |
| 05  | `coordination-compounds` | Coordination compounds and ligands               | d-block, dative-and-multiple-bonds        |
| 06  | `naming-complexes`       | Naming complexes and their isomers               | coordination-compounds                    |
| 07  | `crystal-field-theory`   | Crystal field theory: why complexes are coloured | coordination-compounds, orbitals          |
| 08  | `f-block`                | Lanthanides and actinides                        | d-block                                   |
| 09  | `metallurgy`             | Metallurgy: ores, Ellingham and refining         | extracting-metals, gibbs-free-energy      |

## 16 · Organic Reactions & Synthesis (`16-organic-reactions`)

Maths used: `counting-principle`, `percentages`

| #   | id                           | Lesson                                | Requires                                                       |
| --- | ---------------------------- | ------------------------------------- | -------------------------------------------------------------- |
| 01  | `aldehydes-and-ketones`      | Aldehydes and ketones                 | alcohols                                                       |
| 02  | `nucleophilic-addition`      | Nucleophilic addition to C=O          | aldehydes-and-ketones, curly-arrows                            |
| 03  | `carboxylic-acids`           | Carboxylic acids                      | aldehydes-and-ketones, strong-and-weak-acids                   |
| 04  | `esters`                     | Esters: the smell of fruit            | carboxylic-acids                                               |
| 05  | `amines-and-amides`          | Amines and amides                     | carboxylic-acids                                               |
| 06  | `benzene`                    | Benzene and aromaticity               | resonance, alkenes-and-addition                                |
| 07  | `electrophilic-substitution` | Electrophilic substitution on benzene | benzene                                                        |
| 08  | `polymers`                   | Polymers: addition and condensation   | alkenes-and-addition, esters, amines-and-amides                |
| 09  | `synthesis-routes`           | Planning a synthesis                  | electrophilic-substitution, nucleophilic-addition, haloalkanes |

## 17 · Biomolecules & Analysis (`17-biomolecules-and-analysis`)

Maths used: `data-and-charts`, `ratios`

| #   | id                         | Lesson                                 | Requires                                   |
| --- | -------------------------- | -------------------------------------- | ------------------------------------------ |
| 01  | `carbohydrates`            | Carbohydrates: sugars and starch       | functional-groups, stereoisomers           |
| 02  | `amino-acids-and-proteins` | Amino acids and proteins               | amines-and-amides, hydrogen-bonding        |
| 03  | `enzymes`                  | Enzymes: nature's catalysts            | amino-acids-and-proteins, catalysts        |
| 04  | `nucleic-acids`            | DNA: the chemistry of the double helix | hydrogen-bonding, amino-acids-and-proteins |
| 05  | `fats-and-soaps`           | Fats, soaps and detergents             | esters, intermolecular-forces              |
| 06  | `mass-spectrometry`        | Mass spectrometry: weighing molecules  | isotopes, molar-mass                       |
| 07  | `infrared-spectroscopy`    | Infrared: bonds that wobble            | functional-groups                          |
| 08  | `nmr-spectroscopy`         | NMR: listening to hydrogen atoms       | infrared-spectroscopy                      |
| 09  | `chemistry-in-medicine`    | Drugs: from willow bark to aspirin     | esters, synthesis-routes                   |

## 18 · Quantum, Nuclear & Modern Chemistry (`18-modern-chemistry`)

Maths used: `exponential-and-log-graphs`, `probability-basics`, `logarithms`

| #   | id                   | Lesson                                       | Requires                             |
| --- | -------------------- | -------------------------------------------- | ------------------------------------ |
| 01  | `schrodinger-atom`   | The Schrödinger atom: orbitals as waves      | orbitals, quantum-numbers            |
| 02  | `molecular-orbitals` | Molecular orbitals: why O₂ is magnetic       | schrodinger-atom, sigma-and-pi       |
| 03  | `band-theory`        | Bands: metals, insulators and semiconductors | molecular-orbitals, metallic-bonding |
| 04  | `colour-and-light`   | Why things have colour                       | crystal-field-theory, line-spectra   |
| 05  | `radioactivity`      | Radioactive decay: alpha, beta, gamma        | isotopes                             |
| 06  | `nuclear-half-life`  | Half-life and carbon dating                  | radioactivity, half-life-kinetics    |
| 07  | `fission-and-fusion` | Fission and fusion                           | radioactivity                        |
| 08  | `nanomaterials`      | Nanomaterials, graphene and buckyballs       | giant-covalent, band-theory          |
| 09  | `green-chemistry`    | Green chemistry: less waste by design        | percentage-yield, catalysts          |

---

**Totals:** 19 modules, 184 lessons, plus 3 hooks and the case studies.
