# Curriculum: Designed for Physics

The full course map: every module and lesson, in order, with prerequisites. Each lesson has its own storyboard file at `curriculum/<module>/<NN-lesson-id>.md`, written to [\_TEMPLATE.md](_TEMPLATE.md) and the [style guide](STYLE.md).

**Who it is for:** anyone, mainly ages 10+, who never really understood physics in class. Nobody is assumed to remember anything. Every idea starts from something you can see or feel (a dropped ball, a stretched spring, a torch beam), is shown as a moving picture first, and is named and written as a formula only after it is understood.

**How the storyboards become lessons:** each storyboard step maps 1:1 to a step in `packages/content` (`short`, `chapter`, `title`, `body`, `callout`, `changes`, `metrics`, `scene`), exactly as in Designed for Math.

## Syllabuses covered

The course is one path from "what is a force?" to relativity and quantum mechanics. It covers the physics in these syllabuses, and goes beyond Class 12 in the Advanced layer.

| Layer        | Modules | CBSE / NCERT            | ICSE / ISC          | State boards (e.g. Tamil Nadu) | Cambridge                                |
| ------------ | ------- | ----------------------- | ------------------- | ------------------------------ | ---------------------------------------- |
| Beginner     | 00–06   | Classes 6–10 (Science)  | ICSE Classes 6–10   | Classes 6–10 (Science)         | IGCSE Physics (0625), core and extended  |
| Intermediate | 07–14   | Classes 11–12 (Physics) | ISC Classes 11–12   | Higher Secondary 1st–2nd year  | AS and A Level Physics (9702)            |
| Advanced     | 15–18   | Class 12 modern physics | ISC Class 12 modern | Higher Secondary 2nd year      | A Level (quantum, nuclear, astrophysics) |

The Advanced layer finishes the Class 12 modern-physics units (dual nature, atoms, nuclei, semiconductors) and then continues to first-year university ideas: the wavefunction, particle in a box, tunnelling, the Standard Model, special relativity and cosmology.

**Maths needed:** each module lists the Designed for Math lessons it leans on. Physics lessons re-explain any maths they use in a sentence or a picture, so a learner is never stuck, but the math lesson is the place to learn it properly.

**Three layers:** **Beginner** (00–06), **Intermediate** (07–14) and **Advanced** (15–18). Each layer opens with a **hook**, a 3-minute playable puzzle that shows what the layer teaches. Every lesson's `level` is its module's layer. See [hooks/README.md](hooks/README.md).

**Free lessons:** the three hooks, the first lesson of every module and every case study. Everything else needs the lifetime membership.

Module order is the suggested order. The real order is the prerequisite graph (`requires`), which can point across modules.

---

## 00 · Measuring the World (`00-measurement`)

Maths used: `scientific-notation`, `units-of-measurement`, `significant-figures-and-bounds`, `plotting-graphs`

| #   | id                       | Lesson                                      | Requires                         |
| --- | ------------------------ | ------------------------------------------- | -------------------------------- |
| 01  | `what-is-physics`        | Physics: noticing, measuring, predicting    | —                                |
| 02  | `si-units`               | Units: why the whole world uses the metre   | what-is-physics                  |
| 03  | `measuring-length`       | Rulers, vernier callipers and screw gauges  | si-units                         |
| 04  | `measuring-time`         | Clocks, pendulums and timing                | si-units                         |
| 05  | `mass-volume-density`    | Mass, volume and density: sink or float?    | si-units, measuring-length       |
| 06  | `powers-of-ten`          | Powers of ten: from atoms to galaxies       | si-units                         |
| 07  | `errors-and-uncertainty` | Every measurement is a range: errors        | measuring-length, measuring-time |
| 08  | `dimensional-analysis`   | Checking formulas with dimensions           | si-units, mass-volume-density    |
| 09  | `graphs-of-data`         | From a table of readings to a best-fit line | errors-and-uncertainty           |

## 01 · Motion (`01-motion`)

Maths used: `rates-and-speed`, `slope`, `distance-time-graphs`, `solving-linear-equations`, `rearranging-formulae`

| #   | id                      | Lesson                                        | Requires                           |
| --- | ----------------------- | --------------------------------------------- | ---------------------------------- |
| 01  | `position-and-distance` | Where is it? Position, distance, displacement | si-units                           |
| 02  | `speed`                 | Speed: distance per second                    | position-and-distance              |
| 03  | `velocity`              | Velocity: speed with a direction              | speed                              |
| 04  | `distance-time-graphs`  | Reading motion from a distance-time graph     | velocity, graphs-of-data           |
| 05  | `acceleration`          | Acceleration: how fast velocity changes       | velocity                           |
| 06  | `velocity-time-graphs`  | Velocity-time graphs: slope and area          | acceleration, distance-time-graphs |
| 07  | `equations-of-motion`   | The three equations of motion                 | velocity-time-graphs               |
| 08  | `free-fall`             | Free fall: everything drops at 9.8 m/s²       | equations-of-motion                |
| 09  | `relative-velocity`     | Relative velocity: trains, boats and rain     | velocity                           |

## 02 · Forces & Newton's Laws (`02-forces`)

Maths used: `ratios`, `rearranging-formulae`, `vectors`

| #   | id                         | Lesson                                      | Requires                              |
| --- | -------------------------- | ------------------------------------------- | ------------------------------------- |
| 01  | `what-is-a-force`          | Pushes and pulls: drawing forces as arrows  | what-is-physics                       |
| 02  | `balanced-forces`          | Balanced and unbalanced forces              | what-is-a-force                       |
| 03  | `newtons-first-law`        | Inertia: things keep doing what they do     | balanced-forces, velocity             |
| 04  | `newtons-second-law`       | F = ma: push harder, speed up faster        | newtons-first-law, acceleration       |
| 05  | `newtons-third-law`        | Every push pushes back                      | what-is-a-force                       |
| 06  | `mass-and-weight`          | Mass and weight are not the same            | newtons-second-law, free-fall         |
| 07  | `friction`                 | Friction: the force that grips and slows    | balanced-forces, mass-and-weight      |
| 08  | `free-body-diagrams`       | Free-body diagrams: one object, every force | newtons-second-law, newtons-third-law |
| 09  | `momentum`                 | Momentum and impulse                        | newtons-second-law                    |
| 10  | `conservation-of-momentum` | Collisions: momentum is never lost          | momentum, newtons-third-law           |
| 11  | `pressure`                 | Pressure: force spread over an area         | what-is-a-force, measuring-length     |

## 03 · Energy, Work & Power (`03-energy`)

Maths used: `squares-cubes-and-roots`, `percentages`, `substitution`

| #   | id                       | Lesson                                        | Requires                         |
| --- | ------------------------ | --------------------------------------------- | -------------------------------- |
| 01  | `what-is-energy`         | Energy: stores and transfers                  | what-is-physics                  |
| 02  | `work`                   | Work: force times distance                    | what-is-energy, what-is-a-force  |
| 03  | `kinetic-energy`         | Kinetic energy: why speed costs so much       | work, equations-of-motion        |
| 04  | `potential-energy`       | Gravitational potential energy: lifting up    | work, mass-and-weight            |
| 05  | `conservation-of-energy` | Energy is never made or destroyed             | kinetic-energy, potential-energy |
| 06  | `power`                  | Power: how fast energy moves                  | work                             |
| 07  | `efficiency`             | Efficiency: where the wasted energy goes      | conservation-of-energy, power    |
| 08  | `simple-machines`        | Levers, pulleys and mechanical advantage      | work, efficiency                 |
| 09  | `energy-resources`       | Energy resources: from the Sun to your socket | efficiency                       |

## 04 · Heat & Matter (`04-heat-and-matter`)

Maths used: `direct-and-inverse-variation`, `proportion-and-unitary-method`

| #   | id                                | Lesson                                         | Requires                              |
| --- | --------------------------------- | ---------------------------------------------- | ------------------------------------- |
| 01  | `particle-model`                  | Solids, liquids and gases: the particle model  | mass-volume-density                   |
| 02  | `temperature`                     | Temperature and thermometers                   | particle-model                        |
| 03  | `thermal-expansion`               | Thermal expansion: why bridges have gaps       | temperature                           |
| 04  | `internal-energy-and-heat`        | Heat is energy on the move                     | temperature, what-is-energy           |
| 05  | `specific-heat`                   | Specific heat capacity: why sand heats fast    | internal-energy-and-heat              |
| 06  | `latent-heat`                     | Melting and boiling: latent heat               | specific-heat                         |
| 07  | `calorimetry`                     | Mixing hot and cold: calorimetry               | specific-heat, latent-heat            |
| 08  | `conduction-convection-radiation` | Conduction, convection and radiation           | internal-energy-and-heat              |
| 09  | `gas-pressure-and-volume`         | Squeezing a gas: pressure, volume, temperature | particle-model, pressure, temperature |

## 05 · Waves, Sound & Light (`05-waves-sound-light`)

Maths used: `angle-relationships`, `rates-and-speed`, `trig-ratios`

| #   | id                          | Lesson                                        | Requires                          |
| --- | --------------------------- | --------------------------------------------- | --------------------------------- |
| 01  | `what-is-a-wave`            | Waves carry energy, not stuff                 | what-is-energy                    |
| 02  | `wave-speed`                | Wavelength, frequency and v = fλ              | what-is-a-wave, speed             |
| 03  | `sound`                     | Sound: a pressure wave in the air             | wave-speed, particle-model        |
| 04  | `pitch-loudness-echo`       | Pitch, loudness and echoes                    | sound                             |
| 05  | `reflection`                | Reflection and plane mirrors                  | what-is-a-wave                    |
| 06  | `curved-mirrors`            | Curved mirrors: spoons and shaving mirrors    | reflection                        |
| 07  | `refraction`                | Refraction: why a straw looks bent            | reflection, wave-speed            |
| 08  | `total-internal-reflection` | Total internal reflection and optical fibres  | refraction                        |
| 09  | `lenses`                    | Lenses: how a magnifying glass makes an image | refraction                        |
| 10  | `the-eye`                   | The eye, and how glasses fix it               | lenses                            |
| 11  | `dispersion-and-colour`     | Prisms, rainbows and colour                   | refraction                        |
| 12  | `electromagnetic-spectrum`  | The electromagnetic spectrum: radio to gamma  | wave-speed, dispersion-and-colour |

## 06 · Electricity & Magnetism (`06-electricity-and-magnetism`)

Maths used: `direct-and-inverse-variation`, `rearranging-formulae`, `fractions-as-parts`

| #   | id                        | Lesson                                    | Requires                       |
| --- | ------------------------- | ----------------------------------------- | ------------------------------ |
| 01  | `electric-charge`         | Charge: why a rubbed balloon sticks       | what-is-a-force                |
| 02  | `current`                 | Current: charge on the move               | electric-charge                |
| 03  | `voltage`                 | Voltage: energy for each charge           | current, what-is-energy        |
| 04  | `resistance-and-ohms-law` | Resistance and Ohm's law                  | voltage                        |
| 05  | `series-and-parallel`     | Series and parallel circuits              | resistance-and-ohms-law        |
| 06  | `electrical-power`        | Electrical power, units and your bill     | resistance-and-ohms-law, power |
| 07  | `magnets-and-fields`      | Magnets and magnetic fields               | what-is-a-force                |
| 08  | `electromagnets`          | A current makes a magnet                  | magnets-and-fields, current    |
| 09  | `motor-effect`            | The motor effect: current + magnet = push | electromagnets                 |
| 10  | `generators`              | Generators: moving a magnet makes current | motor-effect                   |
| 11  | `transformers-and-mains`  | Transformers and the mains supply         | generators, electrical-power   |

## 07 · Vectors & Motion in Two Dimensions (`07-vectors-and-2d-motion`)

Maths used: `vectors`, `trig-ratios`, `the-unit-circle`, `linear-and-quadratic-graphs`, `derivative-as-slope`

| #   | id                   | Lesson                                            | Requires                                                    |
| --- | -------------------- | ------------------------------------------------- | ----------------------------------------------------------- |
| 01  | `vectors-in-physics` | Vectors: adding forces and velocities tip to tail | what-is-a-force, velocity                                   |
| 02  | `resolving-vectors`  | Splitting a vector into components                | vectors-in-physics                                          |
| 03  | `calculus-of-motion` | Velocity as a slope, distance as an area          | velocity-time-graphs                                        |
| 04  | `projectile-motion`  | Projectiles: two motions at once                  | resolving-vectors, free-fall                                |
| 05  | `circular-motion`    | Moving in a circle: angular speed                 | resolving-vectors, velocity                                 |
| 06  | `centripetal-force`  | Centripetal force: what keeps it turning          | circular-motion, newtons-second-law                         |
| 07  | `inclined-planes`    | Forces on a slope                                 | resolving-vectors, friction, free-body-diagrams             |
| 08  | `connected-bodies`   | Pulleys, strings and connected bodies             | free-body-diagrams, inclined-planes                         |
| 09  | `collisions-in-2d`   | Elastic and inelastic collisions                  | conservation-of-momentum, kinetic-energy, resolving-vectors |

## 08 · Rotation & Gravitation (`08-rotation-and-gravitation`)

Maths used: `radians`, `squares-cubes-and-roots`, `cross-product-and-3d-vectors`

| #   | id                                  | Lesson                                                | Requires                                             |
| --- | ----------------------------------- | ----------------------------------------------------- | ---------------------------------------------------- |
| 01  | `torque`                            | Torque: the turning effect of a force                 | what-is-a-force, simple-machines                     |
| 02  | `equilibrium-and-centre-of-mass`    | Balancing: equilibrium and the centre of mass         | torque, balanced-forces                              |
| 03  | `rotational-motion`                 | Angular velocity and angular acceleration             | circular-motion, equations-of-motion                 |
| 04  | `moment-of-inertia`                 | Moment of inertia: why mass far out is harder to spin | rotational-motion, torque                            |
| 05  | `angular-momentum`                  | Angular momentum: the spinning skater                 | moment-of-inertia, momentum                          |
| 06  | `rolling-motion`                    | Rolling: which reaches the bottom first?              | moment-of-inertia, conservation-of-energy            |
| 07  | `universal-gravitation`             | Newton's law of gravitation                           | newtons-second-law, mass-and-weight                  |
| 08  | `gravitational-field-and-potential` | Gravitational field and potential                     | universal-gravitation, potential-energy              |
| 09  | `orbits-and-escape-velocity`        | Orbits, satellites and escape velocity                | gravitational-field-and-potential, centripetal-force |
| 10  | `keplers-laws`                      | Kepler's laws of planetary motion                     | orbits-and-escape-velocity, angular-momentum         |

## 09 · Properties of Matter (`09-properties-of-matter`)

Maths used: `ratios`, `area-of-a-circle`, `volume`

| #   | id                | Lesson                                 | Requires                               |
| --- | ----------------- | -------------------------------------- | -------------------------------------- |
| 01  | `hookes-law`      | Springs: Hooke's law                   | what-is-a-force, graphs-of-data        |
| 02  | `elasticity`      | Stress, strain and Young's modulus     | hookes-law, pressure                   |
| 03  | `fluid-pressure`  | Pressure in liquids grows with depth   | pressure, mass-volume-density          |
| 04  | `buoyancy`        | Archimedes' principle: why ships float | fluid-pressure                         |
| 05  | `pascals-law`     | Pascal's law and hydraulic lifts       | fluid-pressure                         |
| 06  | `fluid-flow`      | Fluid flow: continuity and Bernoulli   | fluid-pressure, conservation-of-energy |
| 07  | `viscosity`       | Viscosity and terminal velocity        | fluid-flow, friction                   |
| 08  | `surface-tension` | Surface tension: why drops are round   | fluid-pressure, particle-model         |

## 10 · Thermodynamics (`10-thermodynamics`)

Maths used: `exponential-and-log-graphs`, `integrals-and-riemann-sums`

| #   | id                        | Lesson                                        | Requires                                                  |
| --- | ------------------------- | --------------------------------------------- | --------------------------------------------------------- |
| 01  | `thermal-equilibrium`     | Thermal equilibrium and the zeroth law        | temperature, internal-energy-and-heat                     |
| 02  | `ideal-gas-equation`      | The ideal gas equation: PV = nRT              | gas-pressure-and-volume                                   |
| 03  | `kinetic-theory`          | Kinetic theory: pressure from molecules       | ideal-gas-equation, momentum                              |
| 04  | `first-law`               | The first law: heat, work and internal energy | thermal-equilibrium, work                                 |
| 05  | `thermodynamic-processes` | PV diagrams: isothermal and adiabatic         | first-law, ideal-gas-equation                             |
| 06  | `heat-engines`            | Heat engines and efficiency                   | thermodynamic-processes, efficiency                       |
| 07  | `second-law`              | The second law, refrigerators and heat pumps  | heat-engines                                              |
| 08  | `entropy`                 | Entropy: why heat flows only one way          | second-law, kinetic-theory                                |
| 09  | `thermal-radiation`       | Thermal radiation: Stefan's and Wien's laws   | conduction-convection-radiation, electromagnetic-spectrum |

## 11 · Oscillations & Waves (`11-oscillations-and-waves`)

Maths used: `trig-graphs`, `the-unit-circle`, `trig-identities`

| #   | id                       | Lesson                                         | Requires                                       |
| --- | ------------------------ | ---------------------------------------------- | ---------------------------------------------- |
| 01  | `simple-harmonic-motion` | Simple harmonic motion: the shadow of a circle | circular-motion, hookes-law                    |
| 02  | `pendulums-and-springs`  | Pendulums and springs: what sets the period    | simple-harmonic-motion                         |
| 03  | `energy-in-shm`          | Energy in an oscillator                        | simple-harmonic-motion, conservation-of-energy |
| 04  | `damping-and-resonance`  | Damping, forced oscillations and resonance     | energy-in-shm                                  |
| 05  | `travelling-waves`       | The wave equation: y = A sin(kx − ωt)          | simple-harmonic-motion, wave-speed             |
| 06  | `superposition`          | Superposition and interference                 | travelling-waves                               |
| 07  | `standing-waves`         | Standing waves: strings and pipes              | superposition, pitch-loudness-echo             |
| 08  | `beats`                  | Beats: two close notes                         | superposition                                  |
| 09  | `doppler-effect`         | The Doppler effect: the passing siren          | travelling-waves, relative-velocity            |

## 12 · Electric Fields & Circuits (`12-electrostatics-and-circuits`)

Maths used: `vectors`, `exponential-and-log-graphs`, `simultaneous-equations`

| #   | id                             | Lesson                                    | Requires                                          |
| --- | ------------------------------ | ----------------------------------------- | ------------------------------------------------- |
| 01  | `coulombs-law`                 | Coulomb's law                             | electric-charge, universal-gravitation            |
| 02  | `electric-field`               | Electric fields and field lines           | coulombs-law, vectors-in-physics                  |
| 03  | `gauss-law`                    | Gauss's law: counting field lines         | electric-field                                    |
| 04  | `electric-potential`           | Electric potential and equipotentials     | electric-field, gravitational-field-and-potential |
| 05  | `capacitors`                   | Capacitors: storing charge                | electric-potential                                |
| 06  | `dielectrics-and-energy`       | Dielectrics and the energy in a capacitor | capacitors                                        |
| 07  | `resistivity-and-drift`        | Drift velocity and resistivity            | resistance-and-ohms-law, electric-field           |
| 08  | `emf-and-internal-resistance`  | EMF and internal resistance               | series-and-parallel, voltage                      |
| 09  | `kirchhoffs-laws`              | Kirchhoff's laws                          | emf-and-internal-resistance                       |
| 10  | `wheatstone-and-potentiometer` | The Wheatstone bridge and potentiometer   | kirchhoffs-laws                                   |
| 11  | `rc-circuits`                  | Charging and discharging a capacitor      | capacitors, kirchhoffs-laws                       |

## 13 · Magnetism & Electromagnetic Induction (`13-magnetism-and-induction`)

Maths used: `cross-product-and-3d-vectors`, `trig-graphs`, `derivative-as-slope`

| #   | id                           | Lesson                                        | Requires                                            |
| --- | ---------------------------- | --------------------------------------------- | --------------------------------------------------- |
| 01  | `magnetic-force-on-charges`  | The force on a moving charge                  | motor-effect, electric-field                        |
| 02  | `charges-in-magnetic-fields` | Circling charges: the cyclotron               | magnetic-force-on-charges, centripetal-force        |
| 03  | `field-of-a-current`         | The magnetic field of a current: Biot–Savart  | electromagnets, magnetic-force-on-charges           |
| 04  | `amperes-law`                | Ampère's law and the solenoid                 | field-of-a-current                                  |
| 05  | `force-between-currents`     | Why two wires attract                         | field-of-a-current                                  |
| 06  | `magnetic-materials`         | Dia-, para- and ferromagnetism                | magnets-and-fields, field-of-a-current              |
| 07  | `faradays-law`               | Faraday's law: changing flux makes voltage    | generators, field-of-a-current                      |
| 08  | `lenzs-law`                  | Lenz's law and eddy currents                  | faradays-law, conservation-of-energy                |
| 09  | `inductance`                 | Self- and mutual inductance                   | faradays-law                                        |
| 10  | `alternating-current`        | Alternating current: rms values and phasors   | generators, simple-harmonic-motion                  |
| 11  | `lcr-circuits`               | LCR circuits and resonance                    | alternating-current, inductance, capacitors         |
| 12  | `electromagnetic-waves`      | Maxwell's equations and electromagnetic waves | faradays-law, amperes-law, electromagnetic-spectrum |

## 14 · Optics (`14-optics`)

Maths used: `fractions-as-parts`, `similar-triangles`, `trig-ratios`

| #   | id                            | Lesson                                      | Requires                             |
| --- | ----------------------------- | ------------------------------------------- | ------------------------------------ |
| 01  | `mirror-and-lens-formulas`    | The mirror and lens formulas                | curved-mirrors, lenses               |
| 02  | `lens-power-and-combinations` | Lens maker's formula and power              | mirror-and-lens-formulas, refraction |
| 03  | `optical-instruments`         | Microscopes and telescopes                  | lens-power-and-combinations, the-eye |
| 04  | `huygens-principle`           | Huygens' principle: every point is a source | refraction, travelling-waves         |
| 05  | `youngs-double-slit`          | Young's double slit                         | huygens-principle, superposition     |
| 06  | `diffraction`                 | Diffraction and the limit of resolution     | youngs-double-slit                   |
| 07  | `diffraction-grating`         | Diffraction gratings and spectra            | diffraction                          |
| 08  | `polarisation`                | Polarisation: sunglasses and screens        | electromagnetic-waves                |

## 15 · Quantum Physics (`15-quantum`)

Maths used: `complex-numbers`, `normal-distribution`, `probability-basics`

| #   | id                            | Lesson                                       | Requires                                     |
| --- | ----------------------------- | -------------------------------------------- | -------------------------------------------- |
| 01  | `photoelectric-effect`        | The photoelectric effect                     | electromagnetic-spectrum, electric-potential |
| 02  | `photons`                     | Photons: light comes in lumps, E = hf        | photoelectric-effect                         |
| 03  | `matter-waves`                | Matter waves: de Broglie                     | photons, momentum                            |
| 04  | `electron-diffraction`        | Electrons diffract too                       | matter-waves, diffraction                    |
| 05  | `bohr-model`                  | Bohr's atom and line spectra                 | photons, centripetal-force, coulombs-law     |
| 06  | `energy-levels-and-lasers`    | Energy levels, spectra and lasers            | bohr-model                                   |
| 07  | `uncertainty-principle`       | The uncertainty principle                    | matter-waves, diffraction                    |
| 08  | `wavefunction`                | The wavefunction and probability             | uncertainty-principle, standing-waves        |
| 09  | `particle-in-a-box`           | A particle in a box: why energy is quantised | wavefunction                                 |
| 10  | `quantum-tunnelling`          | Tunnelling through a wall                    | particle-in-a-box                            |
| 11  | `spin-and-the-periodic-table` | Spin, Pauli and the periodic table           | energy-levels-and-lasers, particle-in-a-box  |

## 16 · Nuclear & Particle Physics (`16-nuclear-and-particles`)

Maths used: `exponential-and-log-graphs`, `scientific-notation`, `logarithms`

| #   | id                          | Lesson                                      | Requires                                       |
| --- | --------------------------- | ------------------------------------------- | ---------------------------------------------- |
| 01  | `the-nucleus`               | Rutherford's gold foil: finding the nucleus | coulombs-law, powers-of-ten                    |
| 02  | `isotopes`                  | Protons, neutrons and isotopes              | the-nucleus                                    |
| 03  | `radioactivity`             | Alpha, beta and gamma                       | isotopes, electromagnetic-spectrum             |
| 04  | `half-life`                 | Half-life and the decay law                 | radioactivity                                  |
| 05  | `mass-energy`               | E = mc² and binding energy                  | isotopes, kinetic-energy                       |
| 06  | `fission-and-fusion`        | Fission and fusion                          | mass-energy                                    |
| 07  | `radiation-uses-and-safety` | Using radiation safely                      | half-life                                      |
| 08  | `the-standard-model`        | Quarks, leptons and the Standard Model      | isotopes, photons                              |
| 09  | `particle-accelerators`     | Accelerators and detectors                  | the-standard-model, charges-in-magnetic-fields |

## 17 · Electronics (`17-electronics`)

Maths used: `sets-and-venn-diagrams`, `place-value`

| #   | id                      | Lesson                                    | Requires                                        |
| --- | ----------------------- | ----------------------------------------- | ----------------------------------------------- |
| 01  | `semiconductors`        | Conductors, insulators and semiconductors | resistivity-and-drift, energy-levels-and-lasers |
| 02  | `doping`                | Doping: n-type and p-type                 | semiconductors                                  |
| 03  | `pn-junction`           | The p–n junction diode                    | doping, electric-potential                      |
| 04  | `rectifiers`            | Rectifiers: turning AC into DC            | pn-junction, alternating-current                |
| 05  | `special-diodes`        | LEDs, solar cells and Zener diodes        | pn-junction, photons                            |
| 06  | `transistors`           | Transistors: switches and amplifiers      | pn-junction                                     |
| 07  | `logic-gates`           | Logic gates: AND, OR, NOT                 | transistors                                     |
| 08  | `communication-systems` | Signals, modulation and communication     | electromagnetic-waves, logic-gates              |

## 18 · Relativity & the Universe (`18-relativity-and-cosmos`)

Maths used: `squares-cubes-and-roots`, `pythagoras-theorem`, `logarithms`

| #   | id                    | Lesson                                       | Requires                                         |
| --- | --------------------- | -------------------------------------------- | ------------------------------------------------ |
| 01  | `frames-of-reference` | Frames of reference: who is really moving?   | relative-velocity, newtons-first-law             |
| 02  | `speed-of-light`      | Light's speed is the same for everyone       | frames-of-reference, electromagnetic-waves       |
| 03  | `time-dilation`       | Moving clocks run slow: the light clock      | speed-of-light                                   |
| 04  | `length-contraction`  | Moving rulers shrink                         | time-dilation                                    |
| 05  | `relativistic-energy` | Energy, momentum and E = mc²                 | length-contraction, mass-energy                  |
| 06  | `general-relativity`  | Gravity as curved spacetime                  | time-dilation, gravitational-field-and-potential |
| 07  | `stars`               | Stars: brightness, colour and the HR diagram | thermal-radiation, fission-and-fusion            |
| 08  | `expanding-universe`  | Redshift and the expanding universe          | doppler-effect, stars                            |
| 09  | `big-bang`            | The Big Bang and the cosmic background       | expanding-universe, thermal-radiation            |

---

**Totals:** 19 modules, 183 lessons, plus 3 hooks and the case studies.
