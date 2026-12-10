# Curriculum: Zoology (Designed for Science)

The full course map: every module and lesson, in order, with prerequisites, plus the opening question and key ideas for each lesson. Lessons are written to [\_TEMPLATE.md](../chemistry/_TEMPLATE.md) (the shared lesson template) and to this course's [style guide](STYLE.md).

**Who it is for:** two audiences at once.

1. **Students studying it now** (Class 6–12, NEET UG, ICSE/ISC, Tamil Nadu board, IGCSE, A Level), who need it to match their syllabus.
2. **Adults who studied it once and forgot**, and now want it back for curiosity, health, parenting, work, travel or a doctor's visit they want to understand.

So this must not feel like a school subject. Every lesson opens with a real question or an everyday observation (why can't you tickle yourself? why do you get goosebumps? how does a vaccine "teach" your body? how does a mosquito find you in the dark?), builds the idea from it in plain words and pictures, and names the exam terms only once the idea is understood.

**How the storyboards become lessons:** each storyboard step maps 1:1 to a step in `packages/content` (`short`, `chapter`, `title`, `body`, `callout`, `changes`, `metrics`, `scene`), exactly as in the math, physics and chemistry courses.

**Split with Botany.** Botany owns: what "living" means, microscopes and classification in general, the kingdoms, viruses as a boundary case, **the cell** (organelles, membranes, mitosis, meiosis), biomolecules and enzymes, **Mendel and inheritance** (taught with peas), molecular genetics (DNA, genes, protein synthesis), biotechnology, and ecosystems from the plant side (food chains, nutrient cycles, biodiversity, climate). Zoology owns animals and the human body, human genetics and health, evolution, animal behaviour, populations and conservation. Each course is self-contained: `requires` only names lessons in this course. Where an idea comes from Botany, the lesson re-explains it in a sentence and says where it is taught in full (for example: "Mendel's rules are taught in Botany; here is the one-line version").

**"(verify)"** marks every fact in this map that the checker must confirm against NCERT and a standard text (Campbell Biology; Guyton & Hall or Tortora for human physiology) before it goes into a lesson.

## Syllabuses covered

| Layer        | Modules | CBSE / NCERT                                                                                                                                                       | ICSE / ISC                | Tamil Nadu state board                     | NEET UG                                                                                     | Cambridge                                                                                           |
| ------------ | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Beginner     | 00–04   | Classes 6–10 Science (animal topics, life processes, control, reproduction, health)                                                                                | ICSE Classes 6–10 Biology | Classes 6–10 Science                       | Background only                                                                             | IGCSE Biology (0610), core and supplement                                                           |
| Intermediate | 05–09   | Class 11 Biology (animal kingdom, tissues, human physiology); Class 12 human reproduction, reproductive health, human health and disease                           | ISC Classes 11–12 Biology | HSC 1st and 2nd year Bio-Zoology / Zoology | Animal kingdom, structural organisation, human physiology, reproduction, health and disease | AS Level Biology (9700): transport in mammals, gas exchange, infectious disease, immunity           |
| Advanced     | 10–12   | Class 12 Biology (principles of inheritance as applied to humans, evolution, organisms and populations, biodiversity and conservation), then first-year university | ISC Class 12 Biology      | HSC 2nd year Zoology                       | Genetics (human examples), evolution, ecology, conservation                                 | A Level (9700): inheritance, selection and evolution, classification, biodiversity and conservation |

Where syllabuses disagree:

- **NCERT's 2023 rationalisation** (followed by the NEET UG syllabus from 2024) removed some animal-physiology content from Class 11, including the chapter _Digestion and Absorption_, and trimmed _Neural Control and Coordination_ (reflex arc, eye and ear) and _Structural Organisation in Animals_ (verify the exact list). Those lessons stay in this course because ICSE/ISC, Tamil Nadu, IGCSE, A Level and every adult learner need them; each such lesson's `curricula` must leave out NEET and CBSE 11 where they no longer apply.
- **Classification.** Indian syllabuses teach the five-kingdom system (Whittaker); modern biology uses three domains (Bacteria, Archaea, Eukarya). Lessons teach the five kingdoms and say in one sentence that the three-domain system is the current research view (Botany teaches both in full). NCERT lists Hemichordata as a separate phylum among the non-chordates; older books placed it inside Chordata. Say what NCERT teaches and why it moved.
- **Human evolution.** NCERT still names _Dryopithecus_ and _Ramapithecus_; current work treats _Ramapithecus_ as part of _Sivapithecus_, an ancestor of orangutans rather than humans (verify). Teach NCERT's names for the exam and say clearly what the current view is.
- **Blood pressure.** NCERT calls ≥ 140/90 mmHg hypertension; some newer guidelines (ACC/AHA 2017) use ≥ 130/80 (verify). Give both and say which is which.
- **Cambridge A Level 9700** does not examine human digestion or reproduction in depth, and IGCSE does not need the phylum-by-phylum animal kingdom (verify). Mark `curricula` per lesson.

**Maths needed:** each module lists the Designed for Math lessons it leans on. Lessons re-explain any maths in a sentence or a picture.

**Three layers:** **Beginner** (00–04), **Intermediate** (05–09) and **Advanced** (10–12). Each layer opens with a **hook**, a 3-minute playable puzzle. Every lesson's `level` is its module's layer. See [hooks/README.md](hooks/README.md). Real-life applications are in [cases/README.md](cases/README.md).

**Free lessons:** the three hooks, the first lesson of every module and every case study.

Module order is the suggested order. The real order is the prerequisite graph (`requires`), which can point across modules.

---

# Beginner layer

## 00 · The Animal Kingdom (`00-animal-kingdom`)

Maths used: `data-and-charts`, `percentages`, `sets-and-venn-diagrams`

| #   | id                          | Lesson                                                  | Requires                                          |
| --- | --------------------------- | ------------------------------------------------------- | ------------------------------------------------- |
| 01  | `what-makes-an-animal`      | What makes an animal an animal?                         | —                                                 |
| 02  | `sorting-animals`           | Sorting animals: why a whale is not a fish              | what-makes-an-animal                              |
| 03  | `body-plans-and-symmetry`   | Body plans: round, two-sided or shapeless               | sorting-animals                                   |
| 04  | `animals-without-backbones` | Invertebrates: most animals have no backbone            | body-plans-and-symmetry                           |
| 05  | `insects-and-their-cousins` | Arthropods: is a spider an insect?                      | animals-without-backbones                         |
| 06  | `animals-with-backbones`    | Vertebrates: fish, frogs, snakes, birds and you         | sorting-animals                                   |
| 07  | `adaptations`               | Adaptation: the camel, the mudskipper, the snow leopard | animals-with-backbones, insects-and-their-cousins |

- **`what-makes-an-animal`** — Opens: a sponge never moves and coral looks like rock, yet both are animals; a Venus flytrap "eats" insects and is not. Teaches: animals are many-celled, eat other living things (heterotrophs), have cells with no cell wall (one-sentence cell recap; the cell is taught in Botany), and grow from an embryo; most move at some stage of life.
- **`sorting-animals`** — Opens: a whale, a shark and a dolphin all swim, so why does a biologist group the whale with you? Teaches: classify by shared body features and ancestry, not by where an animal lives; the ranks kingdom → phylum → class → order → family → genus → species; two-part scientific names (_Panthera tigris_, _Pavo cristatus_); five kingdoms in Indian syllabuses, three domains in modern biology (one sentence).
- **`body-plans-and-symmetry`** — Opens: which end of a starfish is its front? Teaches: no symmetry (sponges), radial symmetry (jellyfish, adult starfish), bilateral symmetry (worms to humans); a bilateral body usually has a head end where senses cluster (cephalisation); the idea of a body cavity, named but not detailed.
- **`animals-without-backbones`** — Opens: count the animals in a garden bed: earthworm, snail, ant, spider, millipede. None has a backbone. Teaches: the main invertebrate groups by what you can see (sponges, jellyfish and corals, flatworms, roundworms, segmented worms, arthropods, molluscs, starfish and their relatives); about 95 % or more of known animal species are invertebrates (verify); insects are the largest group by far.
- **`insects-and-their-cousins`** — Opens: is a spider an insect? Teaches: arthropods have jointed legs and a hard outer skeleton (exoskeleton) that must be shed to grow (moulting); insects have 6 legs and 3 body parts, spiders 8 legs and 2 parts, crabs 10 legs; why the exoskeleton helps explain why there are no insects the size of a dog today (with a careful note that oxygen levels also mattered in the past, verify).
- **`animals-with-backbones`** — Opens: why is a bat a mammal and a penguin a bird? Teaches: the five vertebrate classes and the feature that defines each (fish: gills and fins; amphibians: moist skin, life in water then land; reptiles: dry scaly skin and shelled eggs; birds: feathers; mammals: hair and milk); "cold-blooded" and "warm-blooded" replaced by the accurate words ectotherm and endotherm (a lizard in the sun can be warmer than you).
- **`adaptations`** — Opens: how does a camel cross the Thar for days without drinking? Teaches: an adaptation is an inherited feature that helps an animal survive and reproduce where it lives; the camel's hump stores fat, not water; camels tolerate losing a large share of body water, make concentrated urine and let body temperature swing through the day (verify figures); the mudskipper of the Sundarbans mangroves breathes through moist skin and mouth lining out of water; the snow leopard's thick fur and long tail. Points ahead to evolution (lesson 11).

## 01 · Food & Digestion (`01-food-and-digestion`)

Maths used: `percentages`, `units-of-measurement`, `data-and-charts`

| #   | id                                 | Lesson                                            | Requires              |
| --- | ---------------------------------- | ------------------------------------------------- | --------------------- |
| 01  | `what-food-is-for`                 | What food is for: fuel, building, repair          | what-makes-an-animal  |
| 02  | `vitamins-and-deficiency`          | Scurvy, rickets and goitre: vitamins and minerals | what-food-is-for      |
| 03  | `teeth-and-mouth`                  | Why chewed rice turns sweet: the mouth            | what-food-is-for      |
| 04  | `food-pipe-and-stomach`            | Swallowing upside down, and the acid stomach      | teeth-and-mouth       |
| 05  | `small-intestine`                  | The small intestine: where food really gets in    | food-pipe-and-stomach |
| 06  | `large-intestine-and-gut-microbes` | Fibre and your gut bacteria                       | small-intestine       |
| 07  | `how-animals-eat`                  | How a cow lives on grass: other animals' guts     | small-intestine       |

- **`what-food-is-for`** — Opens: a thali has rice, dal, sabzi, curd and a little ghee: what is each one for? Teaches: the nutrient groups (carbohydrates, fats, proteins, vitamins, minerals, water, fibre) and their jobs; food energy in kilojoules and kilocalories, and that the "Calorie" on a label is a kilocalorie; a balanced diet as proportions, not forbidden foods.
- **`vitamins-and-deficiency`** — Opens: why did sailors on long voyages get bleeding gums, and how did citrus fruit fix it? Teaches: vitamins are needed in tiny amounts; vitamin C → scurvy, D → rickets, A → night blindness, iron → anaemia, iodine → goitre (why India iodises salt); too much of some vitamins (A, D) is also harmful.
- **`teeth-and-mouth`** — Opens: chew a mouthful of plain rice or roti for a minute and it starts to taste sweet. Why? Teaches: mechanical digestion (teeth: incisors, canines, premolars, molars) and chemical digestion (saliva's amylase turns starch into sugar); an enzyme as a protein that speeds one reaction (enzymes are taught in Botany; one-line recap); tooth decay is bacteria making acid from sugar.
- **`food-pipe-and-stomach`** — Opens: astronauts and gymnasts can swallow upside down. So gravity is not what moves food. Teaches: peristalsis (waves of muscle squeezing); the epiglottis stops food entering the windpipe; the stomach makes hydrochloric acid and pepsin, and mucus stops it digesting itself; most stomach ulcers are caused by the bacterium _Helicobacter pylori_ or by painkillers such as aspirin, not by spicy food alone (verify wording).
- **`small-intestine`** — Opens: food in your gut is still, strictly, outside your body, like a bead on a string. When does it get in? Teaches: bile from the liver breaks fat into droplets (it is not an enzyme); pancreatic juice finishes the job; villi and microvilli give an enormous surface; digested food is absorbed into the blood (and fats into lymph). Length about 6 m in a living adult (verify).
- **`large-intestine-and-gut-microbes`** — Opens: you cannot digest fibre, so why is it good for you? Teaches: the large intestine absorbs water and forms faeces; gut bacteria ferment fibre into useful substances; your body carries roughly as many bacterial cells as human cells (the old "10 to 1" figure is outdated, verify); diarrhoea and constipation explained by water absorption; the appendix and what we know about it.
- **`how-animals-eat`** — Opens: how does a cow get enough to live on from grass, which you could not digest at all? Teaches: ruminants have a four-chambered stomach where microbes break down cellulose, and chew the cud; herbivore and carnivore teeth and gut length compared; snakes swallow prey whole with a stretchy jaw joint; filter feeders (flamingos, whale sharks).

## 02 · Breath, Blood & Kidneys (`02-breath-blood-and-kidneys`)

Maths used: `units-of-measurement`, `rates-and-speed`, `percentages`, `ratios`

| #   | id                           | Lesson                                               | Requires                                       |
| --- | ---------------------------- | ---------------------------------------------------- | ---------------------------------------------- |
| 01  | `why-we-breathe`             | Where does the CO₂ you breathe out come from?        | what-food-is-for                               |
| 02  | `lungs-and-breathing`        | Lungs have no muscles: how breathing works           | why-we-breathe                                 |
| 03  | `breathing-in-other-animals` | Gills, air tubes and skin: how other animals breathe | lungs-and-breathing, animals-without-backbones |
| 04  | `blood`                      | What blood is made of (and why it is never blue)     | lungs-and-breathing                            |
| 05  | `heart`                      | The heart: two pumps side by side                    | blood                                          |
| 06  | `blood-vessels`              | Arteries, veins and capillaries                      | heart                                          |
| 07  | `kidneys-and-urine`          | The kidneys: why urine is darker when you're thirsty | blood-vessels                                  |
| 08  | `keeping-warm-and-cool`      | Sweating and shivering: holding 37 °C                | blood-vessels                                  |

- **`why-we-breathe`** — Opens: you breathe in oxygen and breathe out carbon dioxide. But you did not breathe the carbon in. Where did it come from? Teaches: every cell releases energy from food by cellular respiration (glucose + oxygen → carbon dioxide + water, releasing energy); breathing is only the moving of air; without enough oxygen, muscle switches to anaerobic respiration and makes lactic acid; lactic acid is not the cause of next-day muscle soreness (verify).
- **`lungs-and-breathing`** — Opens: lungs have no muscle to pull air in. So how do they fill? Teaches: the diaphragm and rib muscles make the chest bigger, the pressure inside drops, and air flows in; the airway tree from nose to alveoli; alveoli give a surface of very roughly 50–75 m² (verify); oxygen and CO₂ cross by diffusion. Smoking damages the alveoli.
- **`breathing-in-other-animals`** — Opens: a fish gets oxygen from water, so why does it suffocate in air, which has far more oxygen? Teaches: gills need water to hold their thin filaments apart; insects breathe through spiracles and air tubes (tracheae) straight to their cells; frogs breathe partly through moist skin; birds have air sacs that move air one way through the lungs.
- **`blood`** — Opens: veins on your wrist look blue. Is the blood inside blue? Teaches: blood is plasma plus red cells, white cells and platelets; haemoglobin carries oxygen and is red whether or not oxygen is bound (darker red without it); veins look blue because of how skin scatters light; an adult has about 5 litres of blood (verify range); mammal red cells have no nucleus.
- **`heart`** — Opens: why does your heart have a left and a right side that never mix? Teaches: four chambers; the right side pumps to the lungs, the left to the body (double circulation); valves make the "lub-dub"; pulse and resting heart rate (about 60–100 beats a minute in adults).
- **`blood-vessels`** — Opens: why does a nurse take blood from a vein and not an artery? Teaches: arteries have thick, stretchy walls and high pressure; veins have valves and low pressure; capillaries have walls one cell thick, where exchange happens; reading blood pressure as 120/80 mmHg (squeeze / rest).
- **`kidneys-and-urine`** — Opens: why is your urine pale after lots of water and dark on a hot day? Teaches: excretion is removing waste the body made (urea from protein), which is different from egestion (removing undigested food); the kidney filters a large volume and takes back almost all of it (about 180 L filtered a day, about 1.5 L of urine, verify); what dialysis does when kidneys fail.
- **`keeping-warm-and-cool`** — Opens: why do you go red in the heat and pale in the cold? Teaches: homeostasis, keeping the inside steady; sweating cools by evaporation; skin blood vessels widen or narrow; shivering makes heat; normal body temperature is a range around 36.5–37.5 °C, not exactly 37 °C (verify).

## 03 · Movement, Nerves & Senses (`03-movement-and-control`)

Maths used: `rates-and-speed`, `units-of-measurement`, `ratios`

| #   | id                   | Lesson                                                 | Requires             |
| --- | -------------------- | ------------------------------------------------------ | -------------------- |
| 01  | `skeleton`           | The skeleton: where did a baby's extra bones go?       | what-makes-an-animal |
| 02  | `muscles-and-joints` | Muscles pull, never push                               | skeleton             |
| 03  | `nerves-and-signals` | Nerves: how fast is a message from toe to brain?       | what-makes-an-animal |
| 04  | `reflexes`           | Reflexes: why your hand moves before you feel the pain | nerves-and-signals   |
| 05  | `the-brain`          | The brain: why can't you tickle yourself?              | nerves-and-signals   |
| 06  | `the-eye`            | The eye: how you see                                   | the-brain            |
| 07  | `ear-and-balance`    | Ears: hearing, balance and dizziness                   | the-brain            |
| 08  | `taste-smell-touch`  | Taste, smell and touch: why food is bland with a cold  | the-brain            |
| 09  | `hormones-intro`     | Hormones: why your heart pounds before an exam         | nerves-and-signals   |

- **`skeleton`** — Opens: a newborn has around 270–300 bones and an adult has 206 (verify). Where did the rest go? Teaches: bones fuse as you grow (skull, sacrum); bone is living tissue with blood vessels and cells, rebuilt all your life; jobs of the skeleton: support, protection, movement, making blood cells in marrow, storing calcium.
- **`muscles-and-joints`** — Opens: a muscle can only pull. So how do you straighten your arm? Teaches: muscles work in opposing pairs (biceps and triceps); tendons join muscle to bone, ligaments join bone to bone; hinge, ball-and-socket and pivot joints; cartilage and joint fluid cut friction.
- **`nerves-and-signals`** — Opens: you stub your toe. How long before your brain knows? Teaches: neurons carry electrical signals; the fastest nerves conduct at around 100 m/s (verify), so toe to brain takes a few hundredths of a second; sensory and motor neurons; a gap called a synapse is crossed by chemicals.
- **`reflexes`** — Opens: you touch a hot pan and your hand jerks back before you feel "ouch". Teaches: the reflex arc runs through the spinal cord and skips the thinking brain; the knee-jerk test a doctor does; reflexes are fast, automatic and protective; voluntary versus involuntary actions.
- **`the-brain`** — Opens: why can't you tickle yourself? Teaches: the cerebrum (thinking, senses, voluntary movement), the cerebellum (balance and coordination; it predicts the feel of your own movements, which is why self-tickling is muted, verify), and the brainstem (breathing, heartbeat); the brain is about 2 % of body mass but uses about 20 % of resting energy (verify); you use all of your brain, not 10 %.
- **`the-eye`** — Opens: switch off the light and the room is black; a few minutes later you can see shapes. What changed? Teaches: cornea and lens focus light on the retina; the iris changes the pupil; rods for dim light, cones for colour; the image on the retina is upside down and the brain makes sense of it; the blind spot; short and long sight corrected with lenses.
- **`ear-and-balance`** — Opens: why do you feel dizzy after spinning, even when you have stopped? Teaches: eardrum → three tiny bones → cochlea turns vibration into nerve signals; the semicircular canals hold fluid that keeps moving after you stop; ears "pop" in a plane because the Eustachian tube equalises pressure; loud noise damages hearing for good.
- **`taste-smell-touch`** — Opens: why does food taste of almost nothing when you have a blocked nose? Teaches: five basic tastes (sweet, salty, sour, bitter, umami), and every part of the tongue can sense all of them (the "tongue map" is a myth); most of "flavour" is smell; touch receptors are densest in fingertips and lips; chilli does not burn, it triggers the same receptor as heat.
- **`hormones-intro`** — Opens: you are sitting still before an exam, yet your heart pounds and your palms sweat. Teaches: hormones are chemical messages made by glands and carried in the blood; adrenaline prepares the body for "fight or flight"; insulin lowers blood sugar (what goes wrong in diabetes, in one line); nerves are fast and targeted, hormones slower and widespread.

## 04 · Growing Up & Staying Well (`04-growing-up-and-health`)

Maths used: `probability-basics`, `percentages`, `exponents`

| #   | id                          | Lesson                                          | Requires                                  |
| --- | --------------------------- | ----------------------------------------------- | ----------------------------------------- |
| 01  | `how-animals-reproduce`     | Do animals need two parents?                    | what-makes-an-animal                      |
| 02  | `human-reproduction-basics` | How a human life begins                         | how-animals-reproduce                     |
| 03  | `puberty`                   | Puberty: what changes and why                   | human-reproduction-basics, hormones-intro |
| 04  | `inheritance-basics`        | Why you look like your family (and not exactly) | human-reproduction-basics                 |
| 05  | `germs`                     | Germs: bacteria, viruses, fungi and protozoa    | what-makes-an-animal                      |
| 06  | `bodys-defences`            | Why a cut swells and goes red: your defences    | germs, blood                              |
| 07  | `vaccines`                  | How a vaccine teaches your body                 | bodys-defences                            |
| 08  | `antibiotics`               | Antibiotics, and why they can't cure a cold     | germs                                     |

- **`how-animals-reproduce`** — Opens: a hydra grows a bud that breaks off as a new hydra, and a planarian cut in two becomes two worms. Do animals need two parents? Teaches: asexual reproduction (budding, fragmentation, regeneration) makes copies; sexual reproduction joins two gametes and makes variety; external fertilisation (frogs, most fish) and internal (reptiles, birds, mammals); egg-laying and live birth.
- **`human-reproduction-basics`** — Opens: how does a single cell become a baby in about nine months? Teaches: sperm and egg (ovum), fertilisation in the oviduct (fallopian tube), the embryo implants in the uterus wall; the placenta passes food and oxygen but the blood of mother and baby does not mix; pregnancy is counted as about 40 weeks from the last period, about 38 weeks from fertilisation.
- **`puberty`** — Opens: why does a teenager's voice crack? Teaches: hormones (testosterone, oestrogen) start the changes; what changes in all bodies and what differs; the menstrual cycle in outline; the wide normal range of timing; common myths about periods corrected respectfully.
- **`inheritance-basics`** — Opens: two brown-eyed parents have a blue-eyed child. How? Teaches: genes are instructions carried on chromosomes in the nucleus; you get one set from each parent; some versions hide others (dominant and recessive); eye colour is really controlled by several genes, so this is a simplified model (say so); the sperm decides X or Y. "Mendel's rules are taught in Botany; this is the human version."
- **`germs`** — Opens: there are bacteria all over your skin right now, yet a cut only sometimes gets infected. Teaches: most microbes are harmless or helpful; pathogens are the few that cause disease (bacteria, viruses, fungi, protozoa, worms); how they spread (air, water, food, contact, vectors such as the female _Anopheles_ mosquito for malaria); why handwashing with soap works.
- **`bodys-defences`** — Opens: why does a cut swell, go red and feel warm? Teaches: barriers (skin, mucus, stomach acid, tears); inflammation brings more blood and white cells; some white cells swallow germs, others make antibodies that stick to one germ; memory explains why you rarely catch chickenpox twice.
- **`vaccines`** — Opens: how can an injection today protect you from a virus you meet ten years from now? Teaches: a vaccine shows the immune system a harmless form or part of a germ so memory cells form without the illness; Jenner and cowpox (1796); smallpox declared eradicated in 1980; India certified polio-free by WHO in 2014; herd immunity; vaccines do not cause autism.
- **`antibiotics`** — Opens: why won't a good doctor give antibiotics for the flu? Teaches: antibiotics attack bacteria (cell walls, ribosomes) and do nothing to viruses; Fleming noticed penicillin in 1928; misuse lets resistant bacteria take over (taken further in `evolution-in-action`); take antibiotics only as prescribed.

---

# Intermediate layer

## 05 · Animal Diversity & Tissues (`05-diversity-and-tissues`)

Maths used: `sets-and-venn-diagrams`, `symmetry-and-transformations`, `data-and-charts`

| #   | id                                 | Lesson                                                | Requires                                          |
| --- | ---------------------------------- | ----------------------------------------------------- | ------------------------------------------------- |
| 01  | `basis-of-classification`          | How zoologists sort phyla: layers, cavities, segments | body-plans-and-symmetry                           |
| 02  | `porifera-to-flatworms`            | Sponges, jellyfish, comb jellies and flatworms        | basis-of-classification                           |
| 03  | `worms-and-arthropods`             | Roundworms, earthworms and arthropods                 | porifera-to-flatworms                             |
| 04  | `molluscs-to-hemichordates`        | Molluscs, echinoderms and hemichordates               | worms-and-arthropods                              |
| 05  | `chordates`                        | Chordates: from sea squirts to you                    | molluscs-to-hemichordates, animals-with-backbones |
| 06  | `epithelial-and-connective-tissue` | Tissues I: linings and connectors                     | basis-of-classification                           |
| 07  | `muscle-and-nervous-tissue`        | Tissues II: muscle and nerve                          | epithelial-and-connective-tissue                  |
| 08  | `cockroach-and-frog`               | Inside a cockroach and a frog                         | muscle-and-nervous-tissue, chordates              |

- **`basis-of-classification`** — Opens: an earthworm and a roundworm look alike, yet they sit in different phyla. Why? Teaches: levels of organisation (cellular, tissue, organ, organ system); two or three germ layers (diploblastic, triploblastic); no body cavity, a false one, or a true coelom; segmentation; the notochord. One diagram: the NCERT classification flowchart, built step by step.
- **`porifera-to-flatworms`** — Opens: a jellyfish has no brain, yet it stings with precision. How? Teaches: Porifera (pores, canal system, collar cells); Cnidaria (stinging cells called cnidocytes or cnidoblasts, polyp and medusa forms, alternation in _Obelia_); Ctenophora (comb plates, bioluminescence); Platyhelminthes (flat, flame cells, tapeworm and liver fluke as parasites, planarian regeneration).
- **`worms-and-arthropods`** — Opens: an earthworm has no legs. How does it crawl? Teaches: Aschelminthes/Nematoda (_Ascaris_, pseudocoelom, separate sexes); Annelida (true segments, hydrostatic skeleton with circular and longitudinal muscle, nephridia; earthworm, leech); Arthropoda (the largest phylum; chitin exoskeleton, jointed legs, open circulation, Malpighian tubules; cockroach, honeybee, _Anopheles_, prawn, scorpion).
- **`molluscs-to-hemichordates`** — Opens: an octopus and a garden snail are in the same phylum. What do they share? Teaches: Mollusca (soft body, mantle, rasping radula; _Pila_, octopus, _Sepia_); Echinodermata (all marine, water vascular system with tube feet, radial adults with bilateral larvae, spiny skin); Hemichordata (_Balanoglossus_; listed by NCERT as a separate non-chordate phylum).
- **`chordates`** — Opens: a sea squirt larva swims with a stiff rod down its back, then settles and loses it. Is it our relative? Teaches: the four chordate features (notochord, dorsal hollow nerve cord, pharyngeal gill slits, post-anal tail) and which survive in us; Urochordata, Cephalochordata, Vertebrata; the vertebrate classes in NCERT detail (Cyclostomata, Chondrichthyes, Osteichthyes, Amphibia, Reptilia, Aves, Mammalia) with Indian examples (_Scoliodon_, _Labeo rohita_ (rohu), _Hyla_, _Naja_ (cobra), _Pavo_ (peacock), _Pteropus_ (flying fox)).
- **`epithelial-and-connective-tissue`** — Opens: your skin, the lining of your gut and your blood are all "tissues". What makes something a tissue? Teaches: a tissue is a group of similar cells doing one job; epithelia (squamous, cuboidal, columnar, ciliated, compound; glands) and cell junctions (tight, adhering, gap); connective tissues (loose, dense, cartilage, bone, blood, adipose) and the collagen that holds you together.
- **`muscle-and-nervous-tissue`** — Opens: you can move your finger at will but cannot will your heart to stop. Why? Teaches: skeletal muscle (striped, voluntary), smooth muscle (gut, blood vessels; involuntary), cardiac muscle (striped, involuntary, joined by intercalated discs so it beats as one); neurons and their supporting neuroglia.
- **`cockroach-and-frog`** — Opens: a headless cockroach can live for days (verify). How is that possible? Teaches: cockroach (_Periplaneta americana_): breathing through spiracles straight to tissues, open circulation, nerve ganglia along the body, Malpighian tubules; frog (_Rana_/_Hoplobatrachus tigerinus_, verify NCERT name): life in water and on land, breathing through skin, three-chambered heart. Check which parts NCERT's 2023 syllabus still includes (verify) and mark `curricula` accordingly.

## 06 · Body Systems in Depth: Gut, Lungs, Blood, Kidneys (`06-body-systems-in-depth`)

Maths used: `percentages`, `rates-and-speed`, `plotting-graphs`, `ratios`

| #   | id                           | Lesson                                              | Requires                                            |
| --- | ---------------------------- | --------------------------------------------------- | --------------------------------------------------- |
| 01  | `digestive-enzymes`          | Enzymes along the gut, and why tablets are coated   | small-intestine                                     |
| 02  | `absorption-and-the-liver`   | Absorption, the liver and gut hormones              | digestive-enzymes                                   |
| 03  | `respiratory-system`         | Breathing mechanics and lung volumes                | lungs-and-breathing                                 |
| 04  | `gas-exchange-and-transport` | How oxygen gets from air to cell (and why CO kills) | respiratory-system, blood                           |
| 05  | `blood-in-detail`            | Blood counts, lymph and clotting                    | blood, epithelial-and-connective-tissue             |
| 06  | `heart-in-detail`            | The cardiac cycle and the ECG                       | heart, muscle-and-nervous-tissue                    |
| 07  | `circulation-disorders`      | Blood pressure, heart attacks and cardiac arrest    | heart-in-detail                                     |
| 08  | `nephron`                    | Inside the nephron                                  | kidneys-and-urine, epithelial-and-connective-tissue |
| 09  | `regulating-the-kidney`      | ADH, thirst and why alcohol makes you pee           | nephron, hormones-intro                             |

- **`digestive-enzymes`** — Opens: why are some tablets coated so they survive the stomach and dissolve later? Teaches: each region has its own enzymes and pH: salivary amylase; pepsin (released as inactive pepsinogen, switched on by acid), rennin in infants (NCERT; verify its importance in humans); pancreatic trypsin (activated by enterokinase), chymotrypsin, amylase, lipase, nucleases; intestinal enzymes finish the job. Why enzymes are made inactive first. NCERT has removed this chapter for NEET (verify); keep for other boards and adults.
- **`absorption-and-the-liver`** — Opens: why does alcohol hit faster on an empty stomach? Teaches: absorption by diffusion, facilitated and active transport; fats travel as micelles, then chylomicrons into lacteals; the hepatic portal vein carries absorbed food to the liver first; the liver's jobs; gut hormones gastrin, secretin and CCK; jaundice, diarrhoea, vomiting, indigestion.
- **`respiratory-system`** — Opens: what is a hiccup? (A sudden involuntary contraction of the diaphragm with the glottis snapping shut.) Teaches: the airway from nostrils to alveoli; inspiration and expiration as pressure changes; tidal volume (about 500 mL), inspiratory and expiratory reserve, residual volume, vital capacity (use NCERT values, verify); reading a spirometer trace.
- **`gas-exchange-and-transport`** — Opens: carbon monoxide has no smell and no colour, yet a charcoal stove in a closed room can kill. Why? Teaches: gases move down partial-pressure gradients (NCERT values: alveolar pO₂ 104 and pCO₂ 40 mmHg; deoxygenated blood pO₂ 40 and pCO₂ 45, verify); about 97 % of O₂ travels bound to haemoglobin; CO₂ travels mostly as bicarbonate (about 70 %), some on haemoglobin (20–25 %) and a little dissolved (about 7 %); the S-shaped oxygen dissociation curve and what shifts it; carbon monoxide binds haemoglobin roughly 200–250 times more tightly than oxygen (verify); the medulla's breathing centre responds mainly to CO₂ and H⁺, not to low O₂; asthma, emphysema, occupational lung disease.
- **`blood-in-detail`** — Opens: a small cut stops bleeding within minutes. What builds the plug? Teaches: plasma proteins (albumin, globulins, fibrinogen); typical counts (RBC about 5–5.5 million per mm³, living about 120 days; WBC 6,000–8,000 per mm³; platelets 1.5–3.5 lakh per mm³, NCERT values, verify); the five kinds of white cell; clotting as a cascade ending in fibrinogen → fibrin, needing Ca²⁺; lymph and tissue fluid. (ABO and Rh blood groups are taught in `blood-group-genetics`.)
- **`heart-in-detail`** — Opens: what is a doctor reading on an ECG strip? Teaches: the heart starts its own beat at the SA node (pacemaker), then AV node, bundle of His, Purkinje fibres; the cardiac cycle lasts about 0.8 s at 72 beats per minute; stroke volume about 70 mL, cardiac output about 5 L per minute; "lub" is the AV valves closing, "dub" the semilunar valves; P wave, QRS complex, T wave; quick comparison of fish (2 chambers), amphibian (3), crocodile, bird and mammal (4) hearts.
- **`circulation-disorders`** — Opens: why is high blood pressure called a "silent killer"? Teaches: hypertension (NCERT ≥ 140/90 mmHg; some newer guidelines ≥ 130/80, verify); fatty plaques narrow arteries (atherosclerosis, coronary artery disease); angina; a heart attack is a blocked coronary artery, a cardiac arrest is the heart stopping its pumping rhythm: they are different; heart failure; what CPR does.
- **`nephron`** — Opens: your kidneys filter your whole blood plasma dozens of times a day, yet you don't pee it out. How? Teaches: animals excrete ammonia, urea or uric acid depending on water supply; about a million nephrons per kidney (verify); glomerular filtration about 125 mL per minute, 180 L per day, and about 99 % reabsorbed; PCT, loop of Henle, DCT, collecting duct; the counter-current arrangement concentrates urine.
- **`regulating-the-kidney`** — Opens: why does a beer make you pee more than a glass of water would? Teaches: ADH (made in the hypothalamus, released from the posterior pituitary) makes the kidney keep water; alcohol suppresses ADH; renin–angiotensin–aldosterone and ANF; diabetes insipidus; kidney stones, dialysis, transplant; lungs, liver and skin also excrete.

## 07 · Muscles, Nerves & Senses in Depth (`07-muscles-nerves-and-senses`)

Maths used: `negative-numbers`, `rates-and-speed`, `logarithms`

| #   | id                     | Lesson                                         | Requires                                      |
| --- | ---------------------- | ---------------------------------------------- | --------------------------------------------- |
| 01  | `how-muscles-contract` | Sliding filaments: how a muscle shortens       | muscles-and-joints, muscle-and-nervous-tissue |
| 02  | `the-nerve-impulse`    | The nerve impulse: a travelling wave of charge | nerves-and-signals, muscle-and-nervous-tissue |
| 03  | `synapses`             | Synapses: how caffeine keeps you awake         | the-nerve-impulse                             |
| 04  | `brain-in-detail`      | Mapping the brain: how we know what does what  | synapses, the-brain                           |
| 05  | `eye-in-detail`        | Rods, cones and why moonlight has no colour    | the-eye, the-nerve-impulse                    |
| 06  | `ear-in-detail`        | The cochlea: why high notes go first with age  | ear-and-balance, the-nerve-impulse            |

- **`how-muscles-contract`** — Opens: a muscle gets shorter, yet none of the protein strands inside it shrink. How? Teaches: the sarcomere, actin and myosin, Z line, A band (stays the same) and I band (shortens); Ca²⁺ and ATP drive the cross-bridge cycle; rigor mortis as cross-bridges stuck without ATP; red (myoglobin-rich) and white fibres; then the skeleton in NCERT detail: axial (80) and appendicular (126) bones, fibrous, cartilaginous and synovial joints; arthritis, osteoporosis, gout, myasthenia gravis, muscular dystrophy, tetany.
- **`the-nerve-impulse`** — Opens: how does a dentist's injection stop you feeling pain? Teaches: the resting membrane is charged (about −70 mV, verify), kept by the Na⁺/K⁺ pump; an impulse is Na⁺ rushing in (depolarisation) then K⁺ out; all-or-none; myelin makes the impulse jump between nodes (saltatory conduction); local anaesthetics block Na⁺ channels.
- **`synapses`** — Opens: why does coffee keep you awake? Teaches: electrical and chemical synapses; a neurotransmitter (acetylcholine) is released, crosses the cleft and binds receptors; excitatory and inhibitory signals; many drugs act here; caffeine blocks receptors for adenosine, a "sleep pressure" signal.
- **`brain-in-detail`** — Opens: in 1848 an iron rod went through a railway worker's head; he lived, but his personality changed (Phineas Gage, verify details). What does that tell us? Teaches: forebrain (cerebral lobes, corpus callosum, thalamus, hypothalamus, limbic system), midbrain, hindbrain (pons, cerebellum, medulla); how we know: injuries, EEG, brain scans (fMRI); the brain works as connected networks, not "left-brained" or "right-brained" people.
- **`eye-in-detail`** — Opens: why do colours disappear by moonlight? Teaches: light passes through the ganglion and bipolar layers to reach the rods and cones; rods (rhodopsin, very sensitive, no colour), three kinds of cone; the fovea and the blind spot; vitamin A and night blindness; colour blindness is followed up in `sex-linked-traits`. (Removed from NCERT for NEET, verify; kept for other boards and adults.)
- **`ear-in-detail`** — Opens: why do older people lose the high notes first? Teaches: the organ of Corti and its hair cells; the basilar membrane sorts pitch by place, with high frequencies near the base; human hearing about 20 Hz to 20 kHz; the vestibular apparatus (utricle, saccule, semicircular canals); noise-damaged hair cells do not grow back in humans.

## 08 · Hormones & Reproduction (`08-hormones-and-reproduction`)

Maths used: `data-and-charts`, `plotting-graphs`, `exponents`

| #   | id                                 | Lesson                                                         | Requires                                                      |
| --- | ---------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------- |
| 01  | `endocrine-glands`                 | The endocrine map: who controls the master gland?              | hormones-intro, synapses                                      |
| 02  | `hormone-action-and-feedback`      | Receptors and feedback: why iodine shortage swells the thyroid | endocrine-glands                                              |
| 03  | `blood-sugar-and-diabetes`         | Insulin, glucagon and the two diabetes types                   | hormone-action-and-feedback, absorption-and-the-liver         |
| 04  | `stress-hormones`                  | Adrenaline, cortisol and goosebumps                            | endocrine-glands                                              |
| 05  | `reproductive-systems-and-gametes` | The reproductive systems, and making sperm and eggs            | human-reproduction-basics, endocrine-glands                   |
| 06  | `menstrual-cycle`                  | The menstrual cycle, hormone by hormone                        | reproductive-systems-and-gametes, hormone-action-and-feedback |
| 07  | `fertilisation-to-birth`           | From one cell to a baby: twins, placenta, birth                | menstrual-cycle                                               |
| 08  | `reproductive-health`              | Contraception, IVF and reproductive health                     | fertilisation-to-birth                                        |

- **`endocrine-glands`** — Opens: the pituitary is called the "master gland", yet it takes orders from the hypothalamus above it. Teaches: hypothalamic releasing and inhibiting hormones; anterior pituitary (GH, TSH, ACTH, FSH, LH, prolactin) and posterior pituitary (stores ADH and oxytocin made in the hypothalamus); pineal (melatonin), thyroid, parathyroid, thymus, adrenals, pancreas, gonads; gigantism and dwarfism.
- **`hormone-action-and-feedback`** — Opens: why does a shortage of iodine make the thyroid swell into a goitre? Teaches: hormones act only on cells with matching receptors; water-soluble hormones bind surface receptors and use second messengers (cAMP); steroid and thyroid hormones act inside the cell; negative feedback (TRH → TSH → thyroxine); low thyroxine keeps TSH high, so the gland grows; hypo- and hyperthyroidism.
- **`blood-sugar-and-diabetes`** — Opens: in old medicine, diabetes was diagnosed by sweet-tasting urine. Why would urine contain sugar? Teaches: islets of Langerhans (α cells: glucagon; β cells: insulin); insulin lowers blood glucose, glucagon raises it; above a kidney threshold of about 180 mg/dL glucose spills into urine (verify); type 1 (the immune system destroys β cells) and type 2 (cells stop responding well to insulin); India has a very large diabetes burden (ICMR-INDIAB 2023 estimated about 101 million people, verify).
- **`stress-hormones`** — Opens: why do you get goosebumps when you are scared, not just cold? Teaches: the adrenal medulla releases adrenaline and noradrenaline with the sympathetic nerves (heart rate, glucose release, pupils, tiny arrector pili muscles that raise hairs); the adrenal cortex makes cortisol and aldosterone; long-term stress effects described carefully, without overclaiming.
- **`reproductive-systems-and-gametes`** — Opens: why are the testes outside the body? (Sperm develop best about 2–2.5 °C below body temperature, NCERT.) Teaches: male system (seminiferous tubules, Leydig and Sertoli cells, ducts, accessory glands); female system (ovaries, oviducts, uterus, cervix); spermatogenesis and oogenesis compared (meiosis in one sentence; taught fully in Botany); a girl is born with all her primary oocytes, around 1–2 million (verify), of which about 400–500 are ever released; one ovum plus polar bodies versus four sperm.
- **`menstrual-cycle`** — Opens: why is a cycle "about 28 days", and why is it normal for it to vary? Teaches: menstrual, follicular, ovulatory and luteal phases; FSH and LH from the pituitary, the LH surge triggers ovulation; oestrogen and progesterone from the follicle and corpus luteum; menarche and menopause. Plain anatomical words throughout.
- **`fertilisation-to-birth`** — Opens: how do identical twins differ from fraternal twins? Teaches: fertilisation in the ampulla; cleavage, morula, blastocyst, implantation; hCG from the embryo (what a pregnancy test detects); the placenta and its hormones; germ layers and organs forming (heart forms within about the first month, NCERT, verify); birth driven by oxytocin positive feedback; milk and colostrum.
- **`reproductive-health`** — Opens: the world's first IVF baby was born in 1978 in England, and India's (verify: Kolkata, 1978) only weeks later. How does it work? Teaches: contraception (natural, barrier, IUDs, oral pills, surgical) and how each works; the MTP Act and its 2021 amendment (verify limits); sexually transmitted infections and prevention; ART: IVF, ZIFT, GIFT, ICSI, artificial insemination; prenatal sex determination is illegal in India (PCPNDT Act).

## 09 · Immunity & Disease (`09-immunity-and-disease`)

Maths used: `exponents`, `percentages`, `probability-basics`

| #   | id                         | Lesson                                           | Requires                        |
| --- | -------------------------- | ------------------------------------------------ | ------------------------------- |
| 01  | `pathogens-and-diseases`   | Why malaria fever comes in waves                 | germs                           |
| 02  | `innate-immunity`          | Innate immunity: the first responders            | bodys-defences, blood-in-detail |
| 03  | `adaptive-immunity`        | Antibodies and T cells: an army that learns      | innate-immunity                 |
| 04  | `vaccines-in-detail`       | How vaccines are made (live, killed, mRNA)       | adaptive-immunity, vaccines     |
| 05  | `allergy-and-autoimmunity` | When immunity misfires: allergy and autoimmunity | adaptive-immunity               |
| 06  | `hiv-and-cancer`           | HIV and cancer                                   | adaptive-immunity               |
| 07  | `drugs-and-alcohol`        | Drugs, alcohol and the brain                     | synapses                        |

- **`pathogens-and-diseases`** — Opens: why does malaria bring fever and chills every few days, not all the time? Teaches: the _Plasmodium_ life cycle between mosquito and human; bursting red cells release a toxin (haemozoin, NCERT) on a cycle (about 48 h for _P. vivax_, verify); typhoid (_Salmonella typhi_, Widal test), pneumonia, common cold (rhinoviruses), amoebiasis, ascariasis, filariasis (elephantiasis), ringworm; how each spreads and is prevented; dengue and _Aedes_.
- **`innate-immunity`** — Opens: does a fever help you or hurt you? Teaches: four barriers (physical, physiological, cellular, cytokine) in NCERT's terms; neutrophils, monocytes/macrophages, natural killer cells; interferons; inflammation; fever as a raised thermostat that slows some pathogens and speeds some immune responses (evidence is real but limited; verify wording).
- **`adaptive-immunity`** — Opens: your body can make antibodies against a virus that did not exist when you were born. How? Teaches: B and T lymphocytes from bone marrow and thymus; the Y-shaped antibody (two heavy and two light chains, H₂L₂); humoral and cell-mediated responses; primary and faster, bigger secondary response; active and passive immunity (colostrum IgA, antivenom); diversity comes from shuffling gene pieces (one sentence).
- **`vaccines-in-detail`** — Opens: how was a COVID-19 vaccine developed in under a year when vaccines once took a decade? Teaches: live attenuated, inactivated, toxoid, subunit and recombinant (hepatitis B surface antigen made in yeast) vaccines; viral-vector and mRNA vaccines; India's Covaxin (inactivated virus) and Covishield (viral vector); the cold chain; much of the speed came from earlier research and running trial phases in parallel, not skipped safety checks.
- **`allergy-and-autoimmunity`** — Opens: pollen is harmless, so why do some people sneeze for weeks every spring? Teaches: IgE, mast cells, histamine; antihistamines and adrenaline for anaphylaxis; autoimmunity (rheumatoid arthritis, type 1 diabetes); transplant rejection and matching; lymphoid organs (primary: bone marrow, thymus; secondary: spleen, lymph nodes, tonsils, MALT).
- **`hiv-and-cancer`** — Opens: HIV itself rarely kills anyone directly. What does? Teaches: HIV is a retrovirus that destroys helper T cells, leaving the body open to other infections; ELISA testing; antiretroviral therapy turns it into a long-term condition; cancer as cells that ignore the signals to stop dividing; benign and malignant, metastasis; carcinogens (tobacco, UV, some viruses such as HPV); diagnosis and treatment (surgery, radiotherapy, chemotherapy, immunotherapy); the HPV vaccine.
- **`drugs-and-alcohol`** — Opens: why does a person need more and more of a drug to feel the same effect? Teaches: tolerance, dependence and withdrawal at the synapse; opioids, cannabinoids, cocaine; alcohol's effects on the brain and liver; nicotine; why adolescence is a vulnerable time; how to talk about it without preaching. Accurate, non-sensational, no dosages.

---

# Advanced layer

## 10 · Human Genetics & Health (`10-human-genetics`)

Maths used: `probability-basics`, `probability-trees`, `percentages`, `normal-distribution`

| #   | id                                 | Lesson                                               | Requires                                   |
| --- | ---------------------------------- | ---------------------------------------------------- | ------------------------------------------ |
| 01  | `chromosomes-and-karyotype`        | 46 chromosomes: reading a karyotype                  | inheritance-basics                         |
| 02  | `sex-determination`                | Boy or girl: who decides? (and why turtles differ)   | chromosomes-and-karyotype                  |
| 03  | `blood-group-genetics`             | ABO and Rh: three alleles and safe transfusions      | chromosomes-and-karyotype, blood-in-detail |
| 04  | `sex-linked-traits`                | Why colour blindness is far commoner in men          | sex-determination, eye-in-detail           |
| 05  | `pedigrees`                        | Reading a family tree like a geneticist              | sex-linked-traits, blood-group-genetics    |
| 06  | `genetic-disorders`                | Sickle cell, thalassaemia, Down syndrome             | pedigrees                                  |
| 07  | `polygenic-traits-and-environment` | Height, skin colour, and nature with nurture         | genetic-disorders                          |
| 08  | `genetic-testing-and-genomes`      | DNA fingerprints, genetic tests and the human genome | genetic-disorders                          |

- **`chromosomes-and-karyotype`** — Opens: how can a lab tell a baby's sex, or spot Down syndrome, from a few cells? Teaches: 23 pairs (22 autosome pairs and the sex chromosomes); a karyotype photo, sorted by size; Mendel's ideas recapped in human terms (genes, alleles, dominant and recessive, homozygous and heterozygous, Punnett squares); "Mendel's rules are taught in Botany with peas".
- **`sex-determination`** — Opens: in many turtles and in crocodiles, the nest temperature decides sex. In humans, what does? Teaches: XX/XY (the SRY gene on Y starts male development); the sperm carries X or Y, so the father's sperm determines sex, not the mother (a harmful myth in some families, addressed respectfully); XO in grasshoppers, ZW in birds, haplodiploidy in honeybees, temperature-dependent sex determination.
- **`blood-group-genetics`** — Opens: why can't anyone give blood to anyone, and can two O parents have an A child? Teaches: A and B antigens on red cells and the matching antibodies in plasma; transfusion rules (O as universal red-cell donor, AB as universal recipient, with cross-matching in real practice); alleles Iᴬ, Iᴮ and i: multiple alleles, codominance of Iᴬ and Iᴮ; Rh factor and haemolytic disease of the newborn (erythroblastosis fetalis), prevented with anti-D.
- **`sex-linked-traits`** — Opens: about 8 % of men of European descent are red-green colour blind but under 1 % of women (verify; rates differ by population, India figures lower, verify). Why? Teaches: X-linked recessive inheritance; carrier mothers; criss-cross inheritance; haemophilia and Queen Victoria's descendants.
- **`pedigrees`** — Opens: a condition skips a generation and then reappears. What does that tell you? Teaches: pedigree symbols; spotting autosomal dominant, autosomal recessive and X-linked patterns; why marriage between close relatives raises the chance of recessive disorders (relevant in some Indian communities, framed respectfully); genetic counselling.
- **`genetic-disorders`** — Opens: why is a gene that causes a serious blood disease common in malaria regions? Teaches: sickle-cell anaemia (one base change, GAG → GUG in mRNA, glutamic acid → valine at position 6 of the β chain, verify NCERT wording); carriers resist malaria (heterozygote advantage); thalassaemia, common in India; phenylketonuria, cystic fibrosis (Mendelian disorders); Down syndrome (trisomy 21), Turner (XO), Klinefelter (XXY) from non-disjunction; maternal age and risk.
- **`polygenic-traits-and-environment`** — Opens: if height is in your genes, why are people today taller than their great-grandparents? Teaches: many genes each add a little, giving a bell-shaped spread; environment (nutrition, illness) shifts the whole curve; heritability describes variation in a population, not how fixed a trait is in one person; there is no single "gene for" intelligence or height.
- **`genetic-testing-and-genomes`** — Opens: how can a drop of blood or a single hair identify one person out of a billion? Teaches: DNA fingerprinting with repeat sequences (VNTRs, STRs; Alec Jeffreys, 1984); the Human Genome Project (draft 2001, completed 2003, about 20,000 protein-coding genes, verify), a gapless genome only in 2022 (verify); newborn and prenatal screening; gene therapy (first in 1990 for ADA deficiency); ethics and privacy. DNA structure and protein synthesis are taught in Botany; one-sentence recap.

## 11 · Evolution (`11-evolution`)

Maths used: `probability-basics`, `exponential-and-log-graphs`, `scientific-notation`, `algebraic-identities`

| #   | id                             | Lesson                                                      | Requires                                          |
| --- | ------------------------------ | ----------------------------------------------------------- | ------------------------------------------------- |
| 01  | `origin-of-life`               | How did life begin?                                         | sorting-animals                                   |
| 02  | `darwin-and-natural-selection` | Darwin, Wallace and the peppered moth                       | adaptations, inheritance-basics                   |
| 03  | `evidence-for-evolution`       | How we know: fossils, bones and DNA                         | darwin-and-natural-selection, chordates           |
| 04  | `evolution-in-action`          | Evolution you can watch: superbugs and resistant mosquitoes | darwin-and-natural-selection, antibiotics         |
| 05  | `how-species-form`             | Drift, Hardy–Weinberg and new species                       | evidence-for-evolution, chromosomes-and-karyotype |
| 06  | `history-of-animal-life`       | Half a billion years of animals in one year                 | evidence-for-evolution                            |
| 07  | `human-evolution`              | Where humans came from                                      | history-of-animal-life, how-species-form          |

- **`origin-of-life`** — Opens: could a living thing ever come from non-living matter? Teaches: spontaneous generation and how Pasteur disproved it for everyday life; Earth is about 4.5 billion years old and the earliest good evidence of life is about 3.5 billion years old or more (verify); Oparin–Haldane and the Miller–Urey experiment (1953); the RNA-world idea as a hypothesis, labelled as such.
- **`darwin-and-natural-selection`** — Opens: in industrial England, dark peppered moths became common within decades, then pale ones came back when the air was cleaned. Why? Teaches: variation, inheritance, more offspring than can survive, and differential survival and reproduction; "survival of the fittest" is Herbert Spencer's phrase, and "fittest" means best at leaving offspring, not strongest; Wallace reached the same idea (joint papers, 1858); why Lamarck's inheritance of acquired characters fails.
- **`evidence-for-evolution`** — Opens: why does a whale have tiny hip bones? Teaches: fossils and how they are dated; homologous organs (forelimbs of human, whale, bat, cheetah) versus analogous organs (wings of bird and butterfly); vestigial structures; embryos (with the caution that Haeckel's famous drawings exaggerated the similarity); DNA and protein comparisons (human and chimpanzee DNA about 98–99 % alike, verify measure).
- **`evolution-in-action`** — Opens: why is an antibiotic that cured an infection in 1960 useless against the same infection today? Teaches: resistance appears by chance mutation and is selected by the drug; bacteria share resistance genes (horizontal gene transfer); DDT-resistant mosquitoes; overuse in people and in livestock; what slows it (correct use, vaccines, new drugs, hygiene).
- **`how-species-form`** — Opens: Darwin's finches on neighbouring islands have very different beaks. How did one kind become many? Teaches: Hardy–Weinberg equilibrium (p² + 2pq + q² = 1) as the "no evolution" baseline and the five things that disturb it (mutation, gene flow, drift, non-random mating, selection); founder effect; stabilising, directional and disruptive selection; adaptive radiation (finches, Australian marsupials); speciation when populations are isolated.
- **`history-of-animal-life`** — Opens: squeeze Earth's history into one calendar year. When do animals turn up? Teaches: the Cambrian explosion about 538 million years ago (verify); fish to four-limbed animals (_Tiktaalik_); reptiles, dinosaurs and the asteroid 66 million years ago; birds are living dinosaurs; mass extinctions; mammals spread after the dinosaurs.
- **`human-evolution`** — Opens: did humans evolve from chimpanzees? (No: we share an ancestor that lived roughly 6–7 million years ago, verify.) Teaches: walking upright first, big brains later; _Ardipithecus_, _Australopithecus_ ("Lucy", about 3.2 million years), _Homo habilis_, _Homo erectus_, Neanderthals; _Homo sapiens_ by about 300,000 years ago (Jebel Irhoud, verify); out of Africa; non-African people carry about 1–2 % Neanderthal DNA (verify); NCERT's _Dryopithecus_ and _Ramapithecus_ and the current view of each.

## 12 · Animals in the Wild: Behaviour, Populations, Conservation (`12-behaviour-and-conservation`)

Maths used: `exponential-and-log-graphs`, `proportion-and-unitary-method`, `data-and-charts`, `percentage-change`

| #   | id                         | Lesson                                               | Requires                            |
| --- | -------------------------- | ---------------------------------------------------- | ----------------------------------- |
| 01  | `animal-behaviour`         | Instinct and learning: how a hatchling finds the sea | adaptations, the-brain              |
| 02  | `animal-communication`     | Bee dances, alarm calls and the peacock's tail       | animal-behaviour, sex-determination |
| 03  | `migration-and-navigation` | Migration: the Amur falcon and the olive ridley      | animal-behaviour                    |
| 04  | `populations`              | Populations: growth, limits and counting tigers      | animal-behaviour                    |
| 05  | `species-interactions`     | Predators, parasites and partners                    | populations                         |
| 06  | `animals-and-ecosystems`   | Keystone species: what one animal holds up           | species-interactions                |
| 07  | `biodiversity-loss`        | The sixth extinction? Why species disappear          | animals-and-ecosystems              |
| 08  | `conservation-in-india`    | Saving tigers, rhinos and turtles                    | biodiversity-loss, populations      |

- **`animal-behaviour`** — Opens: a turtle hatchling has never seen the sea, yet it runs straight for it at night. How? Teaches: innate behaviour (fixed patterns triggered by a stimulus; hatchlings head for the brightest, lowest horizon, which is why beach lights kill them); learning: habituation, conditioning, imprinting (Lorenz's geese); Tinbergen's four questions as the way biologists ask "why".
- **`animal-communication`** — Opens: a honeybee returns from a flower patch 1 km away and the hive finds it. How did she tell them? Teaches: the waggle dance (angle to the sun gives direction, length of the waggle gives distance; von Frisch); alarm calls (langurs and chital warning each other of tigers); pheromones; the peacock's tail and sexual selection; why a worker bee dies to defend the hive (kin selection and haplodiploidy, linked to `sex-determination`).
- **`migration-and-navigation`** — Opens: a falcon weighing under 200 g flies from East Asia through Nagaland to southern Africa, crossing the Arabian Sea (verify route and mass). How does it find the way? Teaches: why animals migrate; navigation by sun, stars and Earth's magnetic field; the Amur falcon story in Nagaland, from mass hunting to community protection (verify details); olive ridley mass nesting (arribada) at Gahirmatha and Rushikulya in Odisha.
- **`populations`** — Opens: how do you count tigers you almost never see? Teaches: population density, birth and death rates, immigration and emigration; exponential growth (J curve) and logistic growth (S curve, dN/dt = rN(K − N)/K); carrying capacity; age pyramids; camera traps and mark–recapture; the 2022 All India Tiger Estimation (verify figures in `tiger-census`).
- **`species-interactions`** — Opens: why does a crow raise a koel's chick as its own? Teaches: competition (Gause's principle, resource partitioning), predation and predator–prey cycles, parasitism (including brood parasitism by the Asian koel and cuckoos), mutualism, commensalism (cattle egret and grazing cattle), amensalism; NCERT's +/−/0 table.
- **`animals-and-ecosystems`** — Opens: India's vultures almost vanished in the 1990s–2000s, and stray-dog numbers and rabies rose (verify link). How can losing one bird do that? Teaches: trophic levels recapped in one line (food chains and energy flow are taught in Botany) and the roughly 10 % energy transfer; keystone species and ecosystem engineers (elephants, beavers); trophic cascades (Yellowstone wolves, with the caveat that the size of the effect is debated).
- **`biodiversity-loss`** — Opens: the cheetah was declared extinct in India in 1952 (verify). What drives an animal to disappear? Teaches: NCERT's "evil quartet": habitat loss and fragmentation, over-exploitation, alien species, co-extinction; recent extinctions (dodo, Steller's sea cow, passenger pigeon); IUCN Red List categories; India's biodiversity hotspots (Western Ghats–Sri Lanka, Himalaya, Indo-Burma, Sundaland via the Nicobar Islands). Biodiversity levels and plant diversity are taught in Botany.
- **`conservation-in-india`** — Opens: India's tiger count roughly doubled between 2006 and 2022 (verify). What worked, and what is still hard? Teaches: in-situ protection (national parks, sanctuaries, biosphere reserves, sacred groves) and ex-situ (zoos, captive breeding, gene banks, cryopreservation); the Wildlife (Protection) Act 1972, Project Tiger 1973, Project Elephant 1992; the one-horned rhino in Kaziranga; corridors and human–wildlife conflict; community conservation (the Bishnoi); the cheetah reintroduction at Kuno (2022) and its open questions.

---

**Totals:** 13 modules, 100 lessons (Beginner 39, Intermediate 38, Advanced 23), plus 3 hooks and 12 case studies.

| Module                               | Lessons |
| ------------------------------------ | ------- |
| 00 The Animal Kingdom                | 7       |
| 01 Food & Digestion                  | 7       |
| 02 Breath, Blood & Kidneys           | 8       |
| 03 Movement, Nerves & Senses         | 9       |
| 04 Growing Up & Staying Well         | 8       |
| 05 Animal Diversity & Tissues        | 8       |
| 06 Body Systems in Depth             | 9       |
| 07 Muscles, Nerves & Senses in Depth | 6       |
| 08 Hormones & Reproduction           | 8       |
| 09 Immunity & Disease                | 7       |
| 10 Human Genetics & Health           | 8       |
| 11 Evolution                         | 7       |
| 12 Animals in the Wild               | 8       |
