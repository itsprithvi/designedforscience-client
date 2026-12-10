// Generated from the lessons by manifest.test.ts; do not edit by hand.
// Regenerate: pnpm --filter @dfs/course-zoology generate
import type { Manifest } from '@dfs/content';

export const manifest: Manifest = {
	"subjects": [
		{
			"id": "zoology",
			"title": "Zoology",
			"summary": "How animals and the human body work, from cells to ecosystems.",
			"layers": [
				{
					"id": "beginner",
					"title": "Beginner",
					"summary": "How animals are built and sorted, and how your own body eats, breathes, moves, senses and grows: the everyday workings of a living body.",
					"hook": {
						"id": "hook-beginner",
						"title": "What is inside a camel's hump?",
						"summary": "A camel crosses the Thar for days without a drink. Is its hump a water tank, or something else?",
						"minutes": 3,
						"level": "beginner",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 7
					}
				},
				{
					"id": "intermediate",
					"title": "Intermediate",
					"summary": "Go deeper inside the body: animal diversity and tissues, the gut, lungs, blood and kidneys in depth, nerves and muscles, hormones, reproduction and immunity.",
					"hook": {
						"id": "hook-intermediate",
						"title": "What makes you gasp?",
						"summary": "Hold your breath and the urge to breathe soon becomes overwhelming. Is your body running out of oxygen?",
						"minutes": 3,
						"level": "intermediate",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 6
					}
				},
				{
					"id": "advanced",
					"title": "Advanced",
					"summary": "How traits pass through families, how evolution shapes every species, and how animals behave, live together and can be saved in the wild.",
					"hook": {
						"id": "hook-advanced",
						"title": "The gene that harms and protects",
						"summary": "A gene variant that causes a serious blood disease is common in parts of Africa and India. Why has evolution not removed it?",
						"minutes": 3,
						"level": "advanced",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 6
					}
				}
			],
			"modules": [
				{
					"id": "animal-kingdom",
					"num": "00",
					"title": "The Animal Kingdom",
					"color": "sand",
					"layer": "beginner",
					"lessons": [
						{
							"id": "what-makes-an-animal",
							"title": "What makes an animal an animal?",
							"summary": "A sponge never walks and coral looks like rock, yet both are animals. A Venus flytrap eats insects and is a plant. Four features decide it.",
							"minutes": 8,
							"level": "beginner",
							"open": true,
							"version": 1,
							"requires": [],
							"stepCount": 9
						},
						{
							"id": "sorting-animals",
							"title": "Sorting animals: why a whale is not a fish",
							"summary": "A whale, a shark and a dolphin all swim, yet the whale and dolphin are grouped with you. Biologists sort animals by body features and ancestry, not by where they live.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-makes-an-animal"
							],
							"stepCount": 9
						},
						{
							"id": "body-plans-and-symmetry",
							"title": "Body plans: round, two-sided or shapeless",
							"summary": "Which end of a starfish is its front? Cut animals in half, in your head, and they fall into three body plans that match how they live.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"sorting-animals"
							],
							"stepCount": 9
						},
						{
							"id": "animals-without-backbones",
							"title": "Invertebrates: most animals have no backbone",
							"summary": "An earthworm, a snail, an ant, a spider and a millipede: not one has a backbone. Nor do roughly 95 out of every 100 kinds of animal. Meet the main groups.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"body-plans-and-symmetry"
							],
							"stepCount": 9
						},
						{
							"id": "insects-and-their-cousins",
							"title": "Arthropods: is a spider an insect?",
							"summary": "Spiders, insects, crabs and millipedes all have jointed legs and a hard outer skeleton. Count legs and body parts to tell them apart, and see why insects never grow as big as a dog.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"animals-without-backbones"
							],
							"stepCount": 9
						},
						{
							"id": "animals-with-backbones",
							"title": "Vertebrates: fish, frogs, snakes, birds and you",
							"summary": "A bat flies but is a mammal; a penguin cannot fly but is a bird. Each vertebrate class has one feature that settles it, and “cold-blooded” turns out to be the wrong word.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"sorting-animals"
							],
							"stepCount": 9
						},
						{
							"id": "adaptations",
							"title": "Adaptation: the camel, the mudskipper, the snow leopard",
							"summary": "A camel crosses the Thar for days without drinking, a fish lives on mud and a cat hunts on frozen cliffs. Each carries inherited features that fit its home.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"animals-with-backbones",
								"insects-and-their-cousins"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "food-and-digestion",
					"num": "01",
					"title": "Food & Digestion",
					"color": "green",
					"layer": "beginner",
					"lessons": [
						{
							"id": "what-food-is-for",
							"title": "What food is for: fuel, building, repair",
							"summary": "A thali holds rice, dal, sabzi, curd and a little ghee. Each does a different job: fuel, building and repair, or keeping the body working. Plus how food energy is measured.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-makes-an-animal"
							],
							"stepCount": 9
						},
						{
							"id": "vitamins-and-deficiency",
							"title": "Scurvy, rickets and goitre: vitamins and minerals",
							"summary": "Sailors on long voyages bled from the gums until citrus fruit cured them. How tiny amounts of vitamins and minerals keep the body working, and what happens without them.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-food-is-for"
							],
							"stepCount": 8
						},
						{
							"id": "teeth-and-mouth",
							"title": "Why chewed rice turns sweet: the mouth",
							"summary": "Chew plain rice for a minute and it starts to taste sweet. Your teeth cut food up, and an enzyme in saliva has already begun to digest it.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-food-is-for"
							],
							"stepCount": 9
						},
						{
							"id": "food-pipe-and-stomach",
							"title": "Swallowing upside down, and the acid stomach",
							"summary": "You can swallow while hanging upside down, so gravity is not what moves food. How the oesophagus pushes it, and how the stomach holds strong acid without digesting itself.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"teeth-and-mouth"
							],
							"stepCount": 9
						},
						{
							"id": "small-intestine",
							"title": "The small intestine: where food really gets in",
							"summary": "Food in your gut is still outside your body, like a string through a bead. In the small intestine it is finally digested into small molecules and absorbed through millions of villi.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"food-pipe-and-stomach"
							],
							"stepCount": 9
						},
						{
							"id": "large-intestine-and-gut-microbes",
							"title": "Fibre and your gut bacteria",
							"summary": "You cannot digest fibre, so why is it good for you? The large intestine takes back water, and trillions of bacteria living there feed on what you could not digest.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"small-intestine"
							],
							"stepCount": 9
						},
						{
							"id": "how-animals-eat",
							"title": "How a cow lives on grass: other animals’ guts",
							"summary": "A cow grows big on grass you could not digest at all. How cows, rabbits, tigers, snakes and flamingos are built for what they eat, from teeth to stomachs.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"small-intestine"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "breath-blood-and-kidneys",
					"num": "02",
					"title": "Breath, Blood & Kidneys",
					"color": "violet",
					"layer": "beginner",
					"lessons": [
						{
							"id": "why-we-breathe",
							"title": "Where does the CO₂ you breathe out come from?",
							"summary": "You breathe in almost no carbon dioxide, yet you breathe out plenty. The carbon was in your lunch: every cell releases energy from food and makes CO₂ as waste.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-food-is-for"
							],
							"stepCount": 8
						},
						{
							"id": "lungs-and-breathing",
							"title": "Lungs have no muscles: how breathing works",
							"summary": "Your lungs cannot pull in air by themselves. The diaphragm and rib muscles make your chest bigger, the pressure inside drops, and air rushes in to the alveoli.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"why-we-breathe"
							],
							"stepCount": 9
						},
						{
							"id": "breathing-in-other-animals",
							"title": "Gills, air tubes and skin: how other animals breathe",
							"summary": "A fish suffocates in air even though air is full of oxygen. Gills, insect air tubes, frog skin and bird air sacs are different answers to one problem: getting oxygen across a thin, moist surface.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"lungs-and-breathing",
								"animals-without-backbones"
							],
							"stepCount": 9
						},
						{
							"id": "blood",
							"title": "What blood is made of (and why it is never blue)",
							"summary": "The veins on your wrist look blue, but the blood inside is dark red. Spin blood in a tube and it splits into plasma, red cells, white cells and platelets, each with its own job.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"lungs-and-breathing"
							],
							"stepCount": 9
						},
						{
							"id": "heart",
							"title": "The heart: two pumps side by side",
							"summary": "Your heart is two pumps joined together. The right side sends blood to the lungs, the left side sends it round the body, and four valves keep it all moving one way: lub-dub.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"blood"
							],
							"stepCount": 8
						},
						{
							"id": "blood-vessels",
							"title": "Arteries, veins and capillaries",
							"summary": "Why does a nurse take blood from a vein and not an artery? Arteries carry blood away from the heart at high pressure, veins bring it back gently, and capillaries do the real work in between.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"heart"
							],
							"stepCount": 8
						},
						{
							"id": "kidneys-and-urine",
							"title": "The kidneys: why urine is darker when you’re thirsty",
							"summary": "Your kidneys filter about 180 litres of fluid a day and take almost all of it back. How much water they return decides whether your urine is pale or dark.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"blood-vessels"
							],
							"stepCount": 9
						},
						{
							"id": "keeping-warm-and-cool",
							"title": "Sweating and shivering: holding 37 °C",
							"summary": "You go red in the heat and pale in the cold. Both are your body holding its core near 37 °C, using sweat, skin blood vessels, shivering and a thermostat in the brain.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"blood-vessels"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "movement-and-control",
					"num": "03",
					"title": "Movement, Nerves & Senses",
					"color": "orange",
					"layer": "beginner",
					"lessons": [
						{
							"id": "skeleton",
							"title": "The skeleton: where did a baby’s extra bones go?",
							"summary": "A newborn has around 270–300 bones; an adult has 206. None are lost: pieces join as you grow. Along the way, find out why bone is living tissue and what your skeleton does all day.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-makes-an-animal"
							],
							"stepCount": 10
						},
						{
							"id": "muscles-and-joints",
							"title": "Muscles pull, never push",
							"summary": "A muscle can only shorten and pull. So how do you straighten your arm? Meet muscles that work in pairs, the cords that tie them on, and the joints that let bones swing.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"skeleton"
							],
							"stepCount": 9
						},
						{
							"id": "nerves-and-signals",
							"title": "Nerves: how fast is a message from toe to brain?",
							"summary": "You stub your toe. How long before your brain knows? Follow the signal along a nerve cell, work out its speed, and find out why the ache arrives a second after the “ow”.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-makes-an-animal"
							],
							"stepCount": 10
						},
						{
							"id": "reflexes",
							"title": "Reflexes: why your hand moves before you feel the pain",
							"summary": "Touch a hot pan and your hand jerks back before you feel “ouch”. Trace the shortcut through the spinal cord that makes this possible, then try the doctor’s knee-jerk test.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"nerves-and-signals"
							],
							"stepCount": 9
						},
						{
							"id": "the-brain",
							"title": "The brain: why can’t you tickle yourself?",
							"summary": "A friend can tickle you; you can’t. Tour the cerebrum, cerebellum and brainstem to find the part that predicts your own touch, and bust the “10 % of your brain” myth on the way.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"nerves-and-signals"
							],
							"stepCount": 10
						},
						{
							"id": "the-eye",
							"title": "The eye: how you see",
							"summary": "Switch off the light and the room is black; minutes later you can see shapes. Build the eye part by part to find out what changed, why the picture on your retina is upside down, and how glasses fix blurry sight.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"the-brain"
							],
							"stepCount": 10
						},
						{
							"id": "ear-and-balance",
							"title": "Ears: hearing, balance and dizziness",
							"summary": "Why does the room keep spinning after you stop? Follow sound from the eardrum to the cochlea, find the fluid-filled loops that sense your turning, and learn why ears pop on a plane.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"the-brain"
							],
							"stepCount": 10
						},
						{
							"id": "taste-smell-touch",
							"title": "Taste, smell and touch: why food is bland with a cold",
							"summary": "With a blocked nose, your favourite food tastes of almost nothing, though your tongue works fine. Find out how taste, smell and touch work, why the tongue map is a myth, and why chilli feels hot.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"the-brain"
							],
							"stepCount": 10
						},
						{
							"id": "hormones-intro",
							"title": "Hormones: why your heart pounds before an exam",
							"summary": "You sit perfectly still before an exam, yet your heart races and your palms sweat. Meet hormones, the body’s chemical messages: adrenaline for emergencies, insulin for blood sugar, and how they differ from nerves.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"nerves-and-signals"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "growing-up-and-health",
					"num": "04",
					"title": "Growing Up & Staying Well",
					"color": "blue",
					"layer": "beginner",
					"lessons": [
						{
							"id": "how-animals-reproduce",
							"title": "Do animals need two parents?",
							"summary": "A hydra buds off a new hydra and a flatworm cut in two becomes two worms. See how animals make copies of themselves with one parent, why most use two, and where the egg is fertilised.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-makes-an-animal"
							],
							"stepCount": 9
						},
						{
							"id": "human-reproduction-basics",
							"title": "How a human life begins",
							"summary": "A single cell, smaller than the dot of a full stop, becomes a baby in about nine months. Meet the egg and the sperm, the organs that make and carry them, and the placenta that feeds the growing baby.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"how-animals-reproduce"
							],
							"stepCount": 10
						},
						{
							"id": "puberty",
							"title": "Puberty: what changes and why",
							"summary": "Why does a teenager’s voice crack? Follow the hormone signals that start puberty, the changes every body goes through, how the monthly cycle works, and why there is no single “right” age.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"human-reproduction-basics",
								"hormones-intro"
							],
							"stepCount": 10
						},
						{
							"id": "inheritance-basics",
							"title": "Why you look like your family (and not exactly)",
							"summary": "Two brown-eyed parents have a blue-eyed child. Find where the instructions for your body are kept, why you get one copy from each parent, how one version can hide another, and which parent decides boy or girl.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"human-reproduction-basics"
							],
							"stepCount": 11
						},
						{
							"id": "germs",
							"title": "Germs: bacteria, viruses, fungi and protozoa",
							"summary": "There are bacteria all over your skin right now, yet a cut only sometimes gets infected. Meet the microbes, the few that cause disease, how they travel, and why soap works.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-makes-an-animal"
							],
							"stepCount": 10
						},
						{
							"id": "bodys-defences",
							"title": "Why a cut swells and goes red: your defences",
							"summary": "A day after a small cut the skin around it is red, swollen, warm and sore. That is not the germs winning: it is your body fighting back. Follow the walls, the swallowing cells, the antibodies and the memory that make you rarely catch chickenpox twice.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"germs",
								"blood"
							],
							"stepCount": 10
						},
						{
							"id": "vaccines",
							"title": "How a vaccine teaches your body",
							"summary": "How can an injection today protect you from a virus you meet ten years from now? See how a vaccine gives the immune system its memory without the illness, how it ended smallpox and polio in India, and why it protects people who cannot be vaccinated.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"bodys-defences"
							],
							"stepCount": 9
						},
						{
							"id": "antibiotics",
							"title": "Antibiotics, and why they can’t cure a cold",
							"summary": "Why won’t a good doctor give antibiotics for the flu? Find out what antibiotics attack in a bacterium, why a virus has none of it, how Fleming found penicillin, and how misuse breeds resistant bacteria.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"germs"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "diversity-and-tissues",
					"num": "05",
					"title": "Animal Diversity & Tissues",
					"color": "teal",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "basis-of-classification",
							"title": "How zoologists sort phyla: layers, cavities, segments",
							"summary": "An earthworm and a roundworm look alike, yet they sit in different phyla. Four questions about the inside of an animal (how its cells are organised, how many germ layers, what body cavity, is there a notochord) sort the whole animal kingdom.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"body-plans-and-symmetry"
							],
							"stepCount": 10
						},
						{
							"id": "porifera-to-flatworms",
							"title": "Sponges, jellyfish, comb jellies and flatworms",
							"summary": "A jellyfish has no brain, yet it stings with precision. Meet the four simplest animal phyla: sponges that filter the sea, stinging cnidarians, glowing comb jellies and flatworms, some of which live inside us.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"basis-of-classification"
							],
							"stepCount": 11
						},
						{
							"id": "worms-and-arthropods",
							"title": "Roundworms, earthworms and arthropods",
							"summary": "An earthworm has no legs, yet it crawls through soil. Roundworms, segmented worms and the huge phylum of jointed-legged animals show how a body cavity, segments and a hard outer skeleton change how an animal moves and lives.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"porifera-to-flatworms"
							],
							"stepCount": 10
						},
						{
							"id": "molluscs-to-hemichordates",
							"title": "Molluscs, echinoderms and hemichordates",
							"summary": "An octopus and a garden snail are in the same phylum. Molluscs share one body plan bent into many shapes; echinoderms move on water-powered tube feet; hemichordates are worms with gill slits that once counted as chordates.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"worms-and-arthropods"
							],
							"stepCount": 10
						},
						{
							"id": "chordates",
							"title": "Chordates: from sea squirts to you",
							"summary": "A sea squirt larva swims with a stiff rod down its back, then settles and loses it. Four features make an animal a chordate, three subphyla share them, and seven classes of vertebrates build on them, from lampreys to mammals.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"molluscs-to-hemichordates",
								"animals-with-backbones"
							],
							"stepCount": 12
						},
						{
							"id": "epithelial-and-connective-tissue",
							"title": "Tissues I: linings and connectors",
							"summary": "Your skin, the lining of your gut and your blood are all tissues. Epithelia are tightly packed sheets that cover and line; connective tissues are cells spread through a matrix of fibres, from fat and tendon to cartilage, bone and blood.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"basis-of-classification"
							],
							"stepCount": 11
						},
						{
							"id": "muscle-and-nervous-tissue",
							"title": "Tissues II: muscle and nerve",
							"summary": "You can move your finger at will but cannot will your heart to stop. Three kinds of muscle tissue, built differently and controlled differently, and the nerve tissue that signals to them.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"epithelial-and-connective-tissue"
							],
							"stepCount": 11
						},
						{
							"id": "cockroach-and-frog",
							"title": "Inside a cockroach and a frog",
							"summary": "A headless cockroach can live for about a week. Looking inside a cockroach and a frog shows two complete body plans: air tubes, open blood and a nerve cord along the belly, against skin breathing, a three-chambered heart and a spinal cord.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"muscle-and-nervous-tissue",
								"chordates"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "body-systems-in-depth",
					"num": "06",
					"title": "Body Systems in Depth: Gut, Lungs, Blood, Kidneys",
					"color": "pink",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "digestive-enzymes",
							"title": "Enzymes along the gut, and why tablets are coated",
							"summary": "Each part of the gut has its own enzymes and its own acidity. Follow starch, protein and fat from mouth to small intestine, see why protein-cutting enzymes are made switched off, and why some tablets are coated.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"small-intestine"
							],
							"stepCount": 9
						},
						{
							"id": "absorption-and-the-liver",
							"title": "Absorption, the liver and gut hormones",
							"summary": "How digested food crosses the gut wall, why fat takes a different road, why everything else visits the liver first, how gut hormones coordinate the juices, and why a drink hits faster on an empty stomach.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"digestive-enzymes"
							],
							"stepCount": 10
						},
						{
							"id": "respiratory-system",
							"title": "Breathing mechanics and lung volumes",
							"summary": "Start from a hiccup. Follow the airway, see how the pleura and the breathing muscles make the lungs fill, and learn to read a spirometer trace: tidal volume, reserves, residual volume and vital capacity.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"lungs-and-breathing"
							],
							"stepCount": 10
						},
						{
							"id": "gas-exchange-and-transport",
							"title": "How oxygen gets from air to cell (and why CO kills)",
							"summary": "Gases move down partial-pressure gradients from air to blood to cells. Haemoglobin’s S-shaped curve loads oxygen in the lungs and unloads it where it is needed; carbon dioxide rides mostly as bicarbonate. Carbon monoxide jams the system.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"respiratory-system",
								"blood"
							],
							"stepCount": 11
						},
						{
							"id": "blood-in-detail",
							"title": "Blood counts, lymph and clotting",
							"summary": "What a blood report counts and why: plasma proteins, red cells, the five kinds of white cell and platelets. Then the chain of reactions that turns liquid blood into a clot, and the fluid that leaks out of capillaries and returns as lymph.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"blood",
								"epithelial-and-connective-tissue"
							],
							"stepCount": 9
						},
						{
							"id": "heart-in-detail",
							"title": "The cardiac cycle and the ECG",
							"summary": "The heart starts its own beat. Follow the signal from the SA node through the AV node, bundle of His and Purkinje fibres, time one 0.8-second cardiac cycle, and learn to read the P, QRS and T waves of an ECG.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"heart",
								"muscle-and-nervous-tissue"
							],
							"stepCount": 11
						},
						{
							"id": "circulation-disorders",
							"title": "Blood pressure, heart attacks and cardiac arrest",
							"summary": "Why high blood pressure is called a silent killer, how fatty plaques narrow arteries and cause angina and heart attacks, why a cardiac arrest is a different emergency, and what heart failure really means.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"heart-in-detail"
							],
							"stepCount": 11
						},
						{
							"id": "nephron",
							"title": "Inside the nephron",
							"summary": "Your kidneys filter about 180 litres a day, yet you pass about 1.5. Follow the fluid through one nephron: filtration in the glomerulus, bulk recovery in the proximal tubule, the loop of Henle that builds a salt gradient, and the fine-tuning at the end.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"kidneys-and-urine",
								"epithelial-and-connective-tissue"
							],
							"stepCount": 10
						},
						{
							"id": "regulating-the-kidney",
							"title": "ADH, thirst and why alcohol makes you pee",
							"summary": "How the brain tells the kidneys to save water, why alcohol switches that off, how the renin–angiotensin–aldosterone system and ANF hold blood pressure in range, what happens when kidneys fail, and the other organs that excrete.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"nephron",
								"hormones-intro"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "muscles-nerves-and-senses",
					"num": "07",
					"title": "Muscles, Nerves & Senses in Depth",
					"color": "sand",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "how-muscles-contract",
							"title": "Sliding filaments: how a muscle shortens",
							"summary": "A muscle gets shorter, yet none of the protein strands inside it shrink. Zoom down to the sarcomere and watch actin and myosin slide, driven by calcium and ATP.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"muscles-and-joints",
								"muscle-and-nervous-tissue"
							],
							"stepCount": 11
						},
						{
							"id": "the-nerve-impulse",
							"title": "The nerve impulse: a travelling wave of charge",
							"summary": "How does a dentist’s injection stop you feeling pain? Follow the ions across a nerve membrane: a charged resting state, a rush of sodium, and a wave that runs along the axon.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"nerves-and-signals",
								"muscle-and-nervous-tissue"
							],
							"stepCount": 10
						},
						{
							"id": "synapses",
							"title": "Synapses: how caffeine keeps you awake",
							"summary": "Why does coffee keep you awake? Look inside the gap between two neurons, where a chemical carries the message, and where caffeine, nicotine and many medicines do their work.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-nerve-impulse"
							],
							"stepCount": 11
						},
						{
							"id": "brain-in-detail",
							"title": "Mapping the brain: how we know what does what",
							"summary": "In 1848 an iron rod went through a railway worker’s head. He lived, but people said he was no longer the same man. Follow the injuries, recordings and scans that mapped the brain.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"synapses",
								"the-brain"
							],
							"stepCount": 10
						},
						{
							"id": "eye-in-detail",
							"title": "Rods, cones and why moonlight has no colour",
							"summary": "Under a full moon a garden looks silver and grey. Go into the retina to find out why: two kinds of light detector, three kinds of cone, a blind spot and a pit of sharp vision.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-eye",
								"the-nerve-impulse"
							],
							"stepCount": 10
						},
						{
							"id": "ear-in-detail",
							"title": "The cochlea: why high notes go first with age",
							"summary": "Why do older people lose the high notes first? Unroll the cochlea and watch each pitch peak in its own place, then see why the cells that hear the highest notes wear out first.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ear-and-balance",
								"the-nerve-impulse"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "hormones-and-reproduction",
					"num": "08",
					"title": "Hormones & Reproduction",
					"color": "green",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "endocrine-glands",
							"title": "The endocrine map: who controls the master gland?",
							"summary": "The pituitary is called the master gland, yet it takes orders from the brain just above it. Map the hormone glands of the body, find out who controls whom, and what happens when growth hormone goes wrong.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"hormones-intro",
								"synapses"
							],
							"stepCount": 9
						},
						{
							"id": "hormone-action-and-feedback",
							"title": "Receptors and feedback: why iodine shortage swells the thyroid",
							"summary": "A hormone reaches every cell, yet only some respond. Find out how cells “hear” hormones, how a chain of glands keeps itself steady by negative feedback, and why a lack of iodine makes the thyroid swell into a goitre.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"endocrine-glands"
							],
							"stepCount": 9
						},
						{
							"id": "blood-sugar-and-diabetes",
							"title": "Insulin, glucagon and the two diabetes types",
							"summary": "Physicians once diagnosed diabetes by the sweetness of urine. See how two hormones from the pancreas hold blood glucose steady, why the kidneys let sugar through when it runs too high, and how type 1 and type 2 diabetes differ.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"hormone-action-and-feedback",
								"absorption-and-the-liver"
							],
							"stepCount": 10
						},
						{
							"id": "stress-hormones",
							"title": "Adrenaline, cortisol and goosebumps",
							"summary": "Why do you get goosebumps when you are scared, not just when you are cold? Open the adrenal gland, follow adrenaline and cortisol through a fright, and see what stress hormones do in a moment and over months.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"endocrine-glands"
							],
							"stepCount": 9
						},
						{
							"id": "reproductive-systems-and-gametes",
							"title": "The reproductive systems, and making sperm and eggs",
							"summary": "Why are the testes outside the body? Build the male and female reproductive systems part by part, then follow how sperm and eggs are made: millions a day from puberty, or a stock laid down before birth.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"human-reproduction-basics",
								"endocrine-glands"
							],
							"stepCount": 10
						},
						{
							"id": "menstrual-cycle",
							"title": "The menstrual cycle, hormone by hormone",
							"summary": "Why is a cycle “about 28 days”, and why is it normal for it to vary? Build the cycle in layers, the ovary, the uterus lining and four hormones, then scrub through it day by day.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"reproductive-systems-and-gametes",
								"hormone-action-and-feedback"
							],
							"stepCount": 10
						},
						{
							"id": "fertilisation-to-birth",
							"title": "From one cell to a baby: twins, placenta, birth",
							"summary": "How do identical twins differ from fraternal twins? Follow a fertilised egg down the oviduct, into the uterus wall and through nine months, and see how hormones run implantation, birth and milk.",
							"minutes": 12,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"menstrual-cycle"
							],
							"stepCount": 11
						},
						{
							"id": "reproductive-health",
							"title": "Contraception, IVF and reproductive health",
							"summary": "In 1978 the world’s first IVF baby was born in England, and India’s only about two months later. See how IVF and other assisted methods work, how each kind of contraception acts, and what India’s laws and sexual-health facts every adult should know.",
							"minutes": 12,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"fertilisation-to-birth"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "immunity-and-disease",
					"num": "09",
					"title": "Immunity & Disease",
					"color": "violet",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "pathogens-and-diseases",
							"title": "Why malaria fever comes in waves",
							"summary": "Malaria fever rises and falls on a timetable. Follow the malaria parasite from mosquito to liver to blood and back, see why the fever comes in waves, and meet the other common diseases by how they spread.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"germs"
							],
							"stepCount": 11
						},
						{
							"id": "innate-immunity",
							"title": "Innate immunity: the first responders",
							"summary": "Does a fever help you or hurt you? Meet the defences you were born with: skin and mucus, acid and tears, white cells that swallow germs, killer cells, warning chemicals, inflammation and fever.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"bodys-defences",
								"blood-in-detail"
							],
							"stepCount": 11
						},
						{
							"id": "adaptive-immunity",
							"title": "Antibodies and T cells: an army that learns",
							"summary": "Your body makes antibodies against viruses that did not exist when you were born. See how B and T cells, a library of millions of antibody shapes, and memory cells let your defences learn.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"innate-immunity"
							],
							"stepCount": 10
						},
						{
							"id": "vaccines-in-detail",
							"title": "How vaccines are made (live, killed, mRNA)",
							"summary": "How was a COVID-19 vaccine ready in under a year? Meet the six ways to show the immune system a germ safely, from weakened viruses to mRNA, why the speed did not mean skipped checks, and why vaccines travel in a cold chain.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"adaptive-immunity",
								"vaccines"
							],
							"stepCount": 10
						},
						{
							"id": "allergy-and-autoimmunity",
							"title": "When immunity misfires: allergy and autoimmunity",
							"summary": "Pollen is harmless, so why do some people sneeze for weeks every spring? See how IgE and mast cells cause allergy, how the body can attack itself, why transplants need matching, and where immune cells live.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"adaptive-immunity"
							],
							"stepCount": 9
						},
						{
							"id": "hiv-and-cancer",
							"title": "HIV and cancer",
							"summary": "HIV itself rarely kills anyone directly. See how it destroys helper T cells and leaves the body open to other infections, how treatment changed that, and how cancer cells ignore the signals to stop dividing.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"adaptive-immunity"
							],
							"stepCount": 11
						},
						{
							"id": "drugs-and-alcohol",
							"title": "Drugs, alcohol and the brain",
							"summary": "Why does a person need more and more of a drug to feel the same effect? See how drugs act at synapses, how the brain adapts with tolerance, dependence and withdrawal, and what alcohol and tobacco do to the body.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"synapses"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "human-genetics",
					"num": "10",
					"title": "Human Genetics & Health",
					"color": "orange",
					"layer": "advanced",
					"lessons": [
						{
							"id": "chromosomes-and-karyotype",
							"title": "46 chromosomes: reading a karyotype",
							"summary": "From a few cells a lab can count and sort your chromosomes. What a karyotype shows, and the one-page version of Mendel in human terms.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"inheritance-basics"
							],
							"stepCount": 9
						},
						{
							"id": "sex-determination",
							"title": "Boy or girl: who decides? (and why turtles differ)",
							"summary": "In humans the sperm carries the deciding chromosome; in birds the egg does, in bees fertilisation does, and in many turtles the warmth of the nest.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"chromosomes-and-karyotype"
							],
							"stepCount": 9
						},
						{
							"id": "blood-group-genetics",
							"title": "ABO and Rh: three alleles and safe transfusions",
							"summary": "Why a wrong blood bag can kill, how one gene with three alleles gives four blood groups, and how a simple injection protects Rh-positive babies.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"chromosomes-and-karyotype",
								"blood-in-detail"
							],
							"stepCount": 9
						},
						{
							"id": "sex-linked-traits",
							"title": "Why colour blindness is far commoner in men",
							"summary": "Genes on the X chromosome follow their own rules: one copy is enough in men, two are needed in women. Colour blindness, haemophilia and a royal family tree.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"sex-determination",
								"eye-in-detail"
							],
							"stepCount": 8
						},
						{
							"id": "pedigrees",
							"title": "Reading a family tree like a geneticist",
							"summary": "Squares, circles and shading turn a family’s history into evidence: dominant, recessive or X-linked, and what a counsellor can tell a couple.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"sex-linked-traits",
								"blood-group-genetics"
							],
							"stepCount": 10
						},
						{
							"id": "genetic-disorders",
							"title": "Sickle cell, thalassaemia, Down syndrome",
							"summary": "How one changed letter in DNA bends a red cell, why that allele protects against malaria, and what happens when a whole chromosome is gained or lost.",
							"minutes": 11,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"pedigrees"
							],
							"stepCount": 11
						},
						{
							"id": "polygenic-traits-and-environment",
							"title": "Height, skin colour, and nature with nurture",
							"summary": "Traits like height come from many genes each adding a little, giving a bell curve; food and health then shift the whole curve. What heritability does and does not mean.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"genetic-disorders"
							],
							"stepCount": 8
						},
						{
							"id": "genetic-testing-and-genomes",
							"title": "DNA fingerprints, genetic tests and the human genome",
							"summary": "How repeated stretches of DNA identify one person, what the Human Genome Project found, the genetic tests families meet, the first gene therapy, and the questions worth asking.",
							"minutes": 11,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"genetic-disorders"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "evolution",
					"num": "11",
					"title": "Evolution",
					"color": "blue",
					"layer": "advanced",
					"lessons": [
						{
							"id": "origin-of-life",
							"title": "How did life begin?",
							"summary": "People once thought maggots grew from rotting meat. Pasteur showed that life comes from life, which leaves a harder question: where did the first life come from?",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"sorting-animals"
							],
							"stepCount": 9
						},
						{
							"id": "darwin-and-natural-selection",
							"title": "Darwin, Wallace and the peppered moth",
							"summary": "In industrial England dark moths took over within decades, then pale ones came back. Natural selection explains both: inherited variation plus unequal survival and breeding.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"adaptations",
								"inheritance-basics"
							],
							"stepCount": 10
						},
						{
							"id": "evidence-for-evolution",
							"title": "How we know: fossils, bones and DNA",
							"summary": "Why would a whale carry hip bones it cannot use? Fossils, matching bones, embryos and DNA all point the same way: living things share ancestors.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"darwin-and-natural-selection",
								"chordates"
							],
							"stepCount": 10
						},
						{
							"id": "evolution-in-action",
							"title": "Evolution you can watch: superbugs and resistant mosquitoes",
							"summary": "An antibiotic that once cured an infection may fail today. Resistance is natural selection happening fast enough to watch, in bacteria and in mosquitoes.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"darwin-and-natural-selection",
								"antibiotics"
							],
							"stepCount": 10
						},
						{
							"id": "how-species-form",
							"title": "Drift, Hardy–Weinberg and new species",
							"summary": "Darwin’s finches on neighbouring islands have very different beaks. Gene pools, chance, selection and isolation explain how one kind became many.",
							"minutes": 11,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"evidence-for-evolution",
								"chromosomes-and-karyotype"
							],
							"stepCount": 11
						},
						{
							"id": "history-of-animal-life",
							"title": "Half a billion years of animals in one year",
							"summary": "Squeeze the Earth’s 4.5 billion years into one calendar year and animals turn up only in mid-November. Follow them onto land, through five mass extinctions, to the last minutes of the year.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"evidence-for-evolution"
							],
							"stepCount": 11
						},
						{
							"id": "human-evolution",
							"title": "Where humans came from",
							"summary": "Humans did not evolve from chimpanzees: we share an ancestor that lived roughly 6–7 million years ago. Walking upright came first, big brains much later, and Homo sapiens arose in Africa.",
							"minutes": 11,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"history-of-animal-life",
								"how-species-form"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "behaviour-and-conservation",
					"num": "12",
					"title": "Animals in the Wild: Behaviour, Populations, Conservation",
					"color": "teal",
					"layer": "advanced",
					"lessons": [
						{
							"id": "animal-behaviour",
							"title": "Instinct and learning: how a hatchling finds the sea",
							"summary": "A turtle hatchling has never seen the sea, yet it crawls straight to it at night. Behaviour can be built in, learned, or both, and biologists ask four kinds of “why”.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"adaptations",
								"the-brain"
							],
							"stepCount": 10
						},
						{
							"id": "animal-communication",
							"title": "Bee dances, alarm calls and the peacock’s tail",
							"summary": "A honeybee dances a map, a langur warns the deer below, a peacock shows off a costly tail and a worker bee dies for her sisters. How animals pass on information, and why.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"animal-behaviour",
								"sex-determination"
							],
							"stepCount": 9
						},
						{
							"id": "migration-and-navigation",
							"title": "Migration: the Amur falcon and the olive ridley",
							"summary": "A falcon weighing about as much as a cup of tea flies from East Asia through Nagaland and across the Arabian Sea to Africa. Why animals migrate, and how they find their way.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"animal-behaviour"
							],
							"stepCount": 9
						},
						{
							"id": "populations",
							"title": "Populations: growth, limits and counting tigers",
							"summary": "How do you count tigers you almost never see? Populations grow by births and arrivals, shrink by deaths and departures, and level off at what the land can support.",
							"minutes": 11,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"animal-behaviour"
							],
							"stepCount": 10
						},
						{
							"id": "species-interactions",
							"title": "Predators, parasites and partners",
							"summary": "A house crow raises a koel’s chick as its own. Species gain, lose or stay unaffected when they meet: NCERT’s +, − and 0 table, from tigers and deer to figs and their wasps.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"populations"
							],
							"stepCount": 10
						},
						{
							"id": "animals-and-ecosystems",
							"title": "Keystone species: what one animal holds up",
							"summary": "India’s vultures almost vanished, and carcasses, stray dogs and disease risk rose. Some species hold up far more of an ecosystem than their numbers suggest.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"species-interactions"
							],
							"stepCount": 10
						},
						{
							"id": "biodiversity-loss",
							"title": "The sixth extinction? Why species disappear",
							"summary": "The cheetah was declared extinct in India in 1952. Habitat loss, over-hunting, invaders and broken partnerships drive species out, and the IUCN Red List tracks how close each one is.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"animals-and-ecosystems"
							],
							"stepCount": 10
						},
						{
							"id": "conservation-in-india",
							"title": "Saving tigers, rhinos and turtles",
							"summary": "India’s tiger estimate rose from 1,411 in 2006 to about 3,682 in 2022. Laws, reserves, communities and captive breeding all played a part; corridors, conflict and the cheetah return are the hard parts.",
							"minutes": 11,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"biodiversity-loss",
								"populations"
							],
							"stepCount": 11
						}
					]
				}
			]
		}
	],
	"categories": [
		{
			"id": "health",
			"title": "Your health",
			"summary": "Antivenom, fever and what CPR really does."
		},
		{
			"id": "body",
			"title": "Your body",
			"summary": "Donating blood and how a pregnancy test works."
		},
		{
			"id": "kitchen",
			"title": "In the kitchen",
			"summary": "Why milk upsets some adults but curd does not."
		},
		{
			"id": "home",
			"title": "At home",
			"summary": "Humid heatwaves and the mosquito that finds you in the dark."
		},
		{
			"id": "travel",
			"title": "Travel",
			"summary": "Thin air in Leh and why flying east is harder."
		},
		{
			"id": "wild",
			"title": "In the wild",
			"summary": "Counting tigers and the vultures that nearly vanished."
		},
		{
			"id": "ideas",
			"title": "Big ideas",
			"summary": "Evolution, size and inheritance, without the myths."
		}
	],
	"cases": [
		{
			"category": "health",
			"uses": [
				"adaptive-immunity",
				"vaccines-in-detail"
			],
			"lesson": {
				"id": "snakebite-antivenom",
				"title": "How a snakebite antivenom is made",
				"summary": "A farmer bitten in a paddy field is saved by a vial made in a horse. See how the horse’s immune system makes the antibodies, and why they work at once but leave no memory.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "health",
			"uses": [
				"innate-immunity",
				"keeping-warm-and-cool"
			],
			"lesson": {
				"id": "why-fever-helps",
				"title": "Why a fever can help you",
				"summary": "A child with 38.4 °C shivers under a blanket, saying she is cold. The brain’s thermostat explains the puzzle, and why a fever is usually a defence, not the disease.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "health",
			"uses": [
				"heart-in-detail",
				"circulation-disorders"
			],
			"lesson": {
				"id": "what-cpr-does",
				"title": "What CPR really does",
				"summary": "On television, a few pushes on the chest bring someone back to life. In reality CPR does something more modest and just as vital: your hands become the heart’s pump until a shock can reset its rhythm.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "body",
			"uses": [
				"blood-group-genetics",
				"blood-in-detail"
			],
			"lesson": {
				"id": "blood-donation",
				"title": "What happens to the blood you donate",
				"summary": "One bag of donated blood can help three patients. Follow it through the centrifuge, the matching rules that flip for plasma, and the weeks your body takes to make it back.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "body",
			"uses": [
				"fertilisation-to-birth",
				"adaptive-immunity"
			],
			"lesson": {
				"id": "pregnancy-test",
				"title": "How a pregnancy test strip works",
				"summary": "A strip of paper and a few drops of urine answer one of life’s biggest questions in minutes. Inside it, antibodies borrowed from the immune system catch a hormone the embryo makes.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "kitchen",
			"uses": [
				"digestive-enzymes",
				"large-intestine-and-gut-microbes"
			],
			"lesson": {
				"id": "lactose-intolerance",
				"title": "Why milk upsets some adults but curd does not",
				"summary": "A glass of milk leaves some adults bloated, yet curd rice sits fine. Follow milk sugar past a missing enzyme to the bacteria in the colon.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "home",
			"uses": [
				"keeping-warm-and-cool",
				"blood-vessels"
			],
			"lesson": {
				"id": "heatwave-humidity",
				"title": "Why humid heat is more dangerous than dry heat",
				"summary": "Two cities at 38 °C: one dry, one sticky. Sweat explains why the humid one can overwhelm a healthy body, and what the wet-bulb temperature tells you.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "home",
			"uses": [
				"animal-behaviour",
				"pathogens-and-diseases"
			],
			"lesson": {
				"id": "mosquito-finds-you",
				"title": "How a mosquito finds you in the dark",
				"summary": "You switch off the light, and minutes later a whine circles your ear. A mosquito cannot see you in the dark, yet she flies straight to you: she follows your breath, then your warmth and smell.",
				"minutes": 6,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "travel",
			"uses": [
				"gas-exchange-and-transport",
				"blood-in-detail"
			],
			"lesson": {
				"id": "altitude-sickness",
				"title": "Why altitude sickness happens in Leh",
				"summary": "Fly from Delhi to Leh and a flight of stairs leaves you gasping. Follow the oxygen from thin air to haemoglobin, and see why the body needs days to catch up.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "travel",
			"uses": [
				"endocrine-glands",
				"the-eye"
			],
			"lesson": {
				"id": "jet-lag",
				"title": "Why flying east is harder than flying west",
				"summary": "Fly from Delhi to London and you are fine in a few days; fly back and you lie awake for nearly a week. A clock in your brain, set by light through your eyes, explains why the direction matters.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "wild",
			"uses": [
				"populations",
				"conservation-in-india"
			],
			"lesson": {
				"id": "tiger-census",
				"title": "How India counts its tigers",
				"summary": "Nobody can line up India’s tigers and count them. Instead, cameras photograph them twice, and the share of familiar faces in the second round tells you how many you never saw.",
				"minutes": 6,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "wild",
			"uses": [
				"animals-and-ecosystems",
				"biodiversity-loss"
			],
			"lesson": {
				"id": "vulture-crash",
				"title": "How a cattle painkiller nearly wiped out India’s vultures",
				"summary": "In about fifteen years, more than 95 of every 100 of India’s commonest vultures died. The cause was a cheap painkiller for cows, and a single contaminated meal was enough.",
				"minutes": 6,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "ideas",
			"uses": [
				"darwin-and-natural-selection",
				"evolution-in-action"
			],
			"lesson": {
				"id": "natural-selection",
				"title": "Natural selection: “fittest” doesn’t mean strongest",
				"summary": "“Survival of the fittest” is one of the most famous phrases in science, and one of the most misread. Fit does not mean strong, and no animal evolves because it needs to.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"evidence-for-evolution",
				"human-evolution"
			],
			"lesson": {
				"id": "common-ancestor",
				"title": "We didn’t evolve from chimps: cousins, not grandparents",
				"summary": "“If we came from chimpanzees, why are there still chimpanzees?” The question rests on a mix-up. We are their cousins, not their grandchildren, and both branches have been evolving for the same 6 or 7 million years.",
				"minutes": 6,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"inheritance-basics",
				"how-species-form",
				"genetic-disorders"
			],
			"lesson": {
				"id": "hardy-weinberg",
				"title": "Hardy–Weinberg: dominant doesn’t mean winning",
				"summary": "Surely dominant genes take over and recessive ones die out? In 1908 a mathematician showed why they don’t, and why a rare recessive allele can hide in 1 person in 25.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"skeleton",
				"breathing-in-other-animals",
				"insects-and-their-cousins"
			],
			"lesson": {
				"id": "square-cube-law",
				"title": "The square–cube law: why giant ants can’t exist",
				"summary": "Monster films scale an ant up to the size of a truck. Make anything ten times bigger and its weight grows a thousand times, but its strength only a hundred. See why elephants need column legs and why insects stay small.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 9
			}
		},
		{
			"category": "ideas",
			"uses": [
				"the-brain",
				"brain-in-detail"
			],
			"lesson": {
				"id": "ten-percent-brain",
				"title": "The 10 % brain myth: you use all of it",
				"summary": "Films say we use only a tenth of our brains, and a pill could unlock the rest. Brain scans, strokes and the brain’s huge energy bill all say otherwise.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"vaccines",
				"vaccines-in-detail",
				"pathogens-and-diseases"
			],
			"lesson": {
				"id": "herd-immunity",
				"title": "Herd immunity: why your vaccine protects others",
				"summary": "A baby too young for the measles vaccine can still be safe, if enough people around her are immune. Not everyone has to be. Slide the share of immune people and watch outbreaks grow or fizzle.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		}
	]
};

/** Every lesson and case study: one loader per file, each its own small download. */
export const loaders: Record<string, () => Promise<{ default: unknown }>> = {
	"absorption-and-the-liver": () => import("./subjects/zoology/06-body-systems-in-depth/02-absorption-and-the-liver"),
	"adaptations": () => import("./subjects/zoology/00-animal-kingdom/07-adaptations"),
	"adaptive-immunity": () => import("./subjects/zoology/09-immunity-and-disease/03-adaptive-immunity"),
	"allergy-and-autoimmunity": () => import("./subjects/zoology/09-immunity-and-disease/05-allergy-and-autoimmunity"),
	"altitude-sickness": () => import("./cases/altitude-sickness"),
	"animal-behaviour": () => import("./subjects/zoology/12-behaviour-and-conservation/01-animal-behaviour"),
	"animal-communication": () => import("./subjects/zoology/12-behaviour-and-conservation/02-animal-communication"),
	"animals-and-ecosystems": () => import("./subjects/zoology/12-behaviour-and-conservation/06-animals-and-ecosystems"),
	"animals-with-backbones": () => import("./subjects/zoology/00-animal-kingdom/06-animals-with-backbones"),
	"animals-without-backbones": () => import("./subjects/zoology/00-animal-kingdom/04-animals-without-backbones"),
	"antibiotics": () => import("./subjects/zoology/04-growing-up-and-health/08-antibiotics"),
	"basis-of-classification": () => import("./subjects/zoology/05-diversity-and-tissues/01-basis-of-classification"),
	"biodiversity-loss": () => import("./subjects/zoology/12-behaviour-and-conservation/07-biodiversity-loss"),
	"blood": () => import("./subjects/zoology/02-breath-blood-and-kidneys/04-blood"),
	"blood-donation": () => import("./cases/blood-donation"),
	"blood-group-genetics": () => import("./subjects/zoology/10-human-genetics/03-blood-group-genetics"),
	"blood-in-detail": () => import("./subjects/zoology/06-body-systems-in-depth/05-blood-in-detail"),
	"blood-sugar-and-diabetes": () => import("./subjects/zoology/08-hormones-and-reproduction/03-blood-sugar-and-diabetes"),
	"blood-vessels": () => import("./subjects/zoology/02-breath-blood-and-kidneys/06-blood-vessels"),
	"body-plans-and-symmetry": () => import("./subjects/zoology/00-animal-kingdom/03-body-plans-and-symmetry"),
	"bodys-defences": () => import("./subjects/zoology/04-growing-up-and-health/06-bodys-defences"),
	"brain-in-detail": () => import("./subjects/zoology/07-muscles-nerves-and-senses/04-brain-in-detail"),
	"breathing-in-other-animals": () => import("./subjects/zoology/02-breath-blood-and-kidneys/03-breathing-in-other-animals"),
	"chordates": () => import("./subjects/zoology/05-diversity-and-tissues/05-chordates"),
	"chromosomes-and-karyotype": () => import("./subjects/zoology/10-human-genetics/01-chromosomes-and-karyotype"),
	"circulation-disorders": () => import("./subjects/zoology/06-body-systems-in-depth/07-circulation-disorders"),
	"cockroach-and-frog": () => import("./subjects/zoology/05-diversity-and-tissues/08-cockroach-and-frog"),
	"common-ancestor": () => import("./ideas/common-ancestor"),
	"conservation-in-india": () => import("./subjects/zoology/12-behaviour-and-conservation/08-conservation-in-india"),
	"darwin-and-natural-selection": () => import("./subjects/zoology/11-evolution/02-darwin-and-natural-selection"),
	"digestive-enzymes": () => import("./subjects/zoology/06-body-systems-in-depth/01-digestive-enzymes"),
	"drugs-and-alcohol": () => import("./subjects/zoology/09-immunity-and-disease/07-drugs-and-alcohol"),
	"ear-and-balance": () => import("./subjects/zoology/03-movement-and-control/07-ear-and-balance"),
	"ear-in-detail": () => import("./subjects/zoology/07-muscles-nerves-and-senses/06-ear-in-detail"),
	"endocrine-glands": () => import("./subjects/zoology/08-hormones-and-reproduction/01-endocrine-glands"),
	"epithelial-and-connective-tissue": () => import("./subjects/zoology/05-diversity-and-tissues/06-epithelial-and-connective-tissue"),
	"evidence-for-evolution": () => import("./subjects/zoology/11-evolution/03-evidence-for-evolution"),
	"evolution-in-action": () => import("./subjects/zoology/11-evolution/04-evolution-in-action"),
	"eye-in-detail": () => import("./subjects/zoology/07-muscles-nerves-and-senses/05-eye-in-detail"),
	"fertilisation-to-birth": () => import("./subjects/zoology/08-hormones-and-reproduction/07-fertilisation-to-birth"),
	"food-pipe-and-stomach": () => import("./subjects/zoology/01-food-and-digestion/04-food-pipe-and-stomach"),
	"gas-exchange-and-transport": () => import("./subjects/zoology/06-body-systems-in-depth/04-gas-exchange-and-transport"),
	"genetic-disorders": () => import("./subjects/zoology/10-human-genetics/06-genetic-disorders"),
	"genetic-testing-and-genomes": () => import("./subjects/zoology/10-human-genetics/08-genetic-testing-and-genomes"),
	"germs": () => import("./subjects/zoology/04-growing-up-and-health/05-germs"),
	"hardy-weinberg": () => import("./ideas/hardy-weinberg"),
	"heart": () => import("./subjects/zoology/02-breath-blood-and-kidneys/05-heart"),
	"heart-in-detail": () => import("./subjects/zoology/06-body-systems-in-depth/06-heart-in-detail"),
	"heatwave-humidity": () => import("./cases/heatwave-humidity"),
	"herd-immunity": () => import("./ideas/herd-immunity"),
	"history-of-animal-life": () => import("./subjects/zoology/11-evolution/06-history-of-animal-life"),
	"hiv-and-cancer": () => import("./subjects/zoology/09-immunity-and-disease/06-hiv-and-cancer"),
	"hook-advanced": () => import("./subjects/zoology/hooks/hook-advanced"),
	"hook-beginner": () => import("./subjects/zoology/hooks/hook-beginner"),
	"hook-intermediate": () => import("./subjects/zoology/hooks/hook-intermediate"),
	"hormone-action-and-feedback": () => import("./subjects/zoology/08-hormones-and-reproduction/02-hormone-action-and-feedback"),
	"hormones-intro": () => import("./subjects/zoology/03-movement-and-control/09-hormones-intro"),
	"how-animals-eat": () => import("./subjects/zoology/01-food-and-digestion/07-how-animals-eat"),
	"how-animals-reproduce": () => import("./subjects/zoology/04-growing-up-and-health/01-how-animals-reproduce"),
	"how-muscles-contract": () => import("./subjects/zoology/07-muscles-nerves-and-senses/01-how-muscles-contract"),
	"how-species-form": () => import("./subjects/zoology/11-evolution/05-how-species-form"),
	"human-evolution": () => import("./subjects/zoology/11-evolution/07-human-evolution"),
	"human-reproduction-basics": () => import("./subjects/zoology/04-growing-up-and-health/02-human-reproduction-basics"),
	"inheritance-basics": () => import("./subjects/zoology/04-growing-up-and-health/04-inheritance-basics"),
	"innate-immunity": () => import("./subjects/zoology/09-immunity-and-disease/02-innate-immunity"),
	"insects-and-their-cousins": () => import("./subjects/zoology/00-animal-kingdom/05-insects-and-their-cousins"),
	"jet-lag": () => import("./cases/jet-lag"),
	"keeping-warm-and-cool": () => import("./subjects/zoology/02-breath-blood-and-kidneys/08-keeping-warm-and-cool"),
	"kidneys-and-urine": () => import("./subjects/zoology/02-breath-blood-and-kidneys/07-kidneys-and-urine"),
	"lactose-intolerance": () => import("./cases/lactose-intolerance"),
	"large-intestine-and-gut-microbes": () => import("./subjects/zoology/01-food-and-digestion/06-large-intestine-and-gut-microbes"),
	"lungs-and-breathing": () => import("./subjects/zoology/02-breath-blood-and-kidneys/02-lungs-and-breathing"),
	"menstrual-cycle": () => import("./subjects/zoology/08-hormones-and-reproduction/06-menstrual-cycle"),
	"migration-and-navigation": () => import("./subjects/zoology/12-behaviour-and-conservation/03-migration-and-navigation"),
	"molluscs-to-hemichordates": () => import("./subjects/zoology/05-diversity-and-tissues/04-molluscs-to-hemichordates"),
	"mosquito-finds-you": () => import("./cases/mosquito-finds-you"),
	"muscle-and-nervous-tissue": () => import("./subjects/zoology/05-diversity-and-tissues/07-muscle-and-nervous-tissue"),
	"muscles-and-joints": () => import("./subjects/zoology/03-movement-and-control/02-muscles-and-joints"),
	"natural-selection": () => import("./ideas/natural-selection"),
	"nephron": () => import("./subjects/zoology/06-body-systems-in-depth/08-nephron"),
	"nerves-and-signals": () => import("./subjects/zoology/03-movement-and-control/03-nerves-and-signals"),
	"origin-of-life": () => import("./subjects/zoology/11-evolution/01-origin-of-life"),
	"pathogens-and-diseases": () => import("./subjects/zoology/09-immunity-and-disease/01-pathogens-and-diseases"),
	"pedigrees": () => import("./subjects/zoology/10-human-genetics/05-pedigrees"),
	"polygenic-traits-and-environment": () => import("./subjects/zoology/10-human-genetics/07-polygenic-traits-and-environment"),
	"populations": () => import("./subjects/zoology/12-behaviour-and-conservation/04-populations"),
	"porifera-to-flatworms": () => import("./subjects/zoology/05-diversity-and-tissues/02-porifera-to-flatworms"),
	"pregnancy-test": () => import("./cases/pregnancy-test"),
	"puberty": () => import("./subjects/zoology/04-growing-up-and-health/03-puberty"),
	"reflexes": () => import("./subjects/zoology/03-movement-and-control/04-reflexes"),
	"regulating-the-kidney": () => import("./subjects/zoology/06-body-systems-in-depth/09-regulating-the-kidney"),
	"reproductive-health": () => import("./subjects/zoology/08-hormones-and-reproduction/08-reproductive-health"),
	"reproductive-systems-and-gametes": () => import("./subjects/zoology/08-hormones-and-reproduction/05-reproductive-systems-and-gametes"),
	"respiratory-system": () => import("./subjects/zoology/06-body-systems-in-depth/03-respiratory-system"),
	"sex-determination": () => import("./subjects/zoology/10-human-genetics/02-sex-determination"),
	"sex-linked-traits": () => import("./subjects/zoology/10-human-genetics/04-sex-linked-traits"),
	"skeleton": () => import("./subjects/zoology/03-movement-and-control/01-skeleton"),
	"small-intestine": () => import("./subjects/zoology/01-food-and-digestion/05-small-intestine"),
	"snakebite-antivenom": () => import("./cases/snakebite-antivenom"),
	"sorting-animals": () => import("./subjects/zoology/00-animal-kingdom/02-sorting-animals"),
	"species-interactions": () => import("./subjects/zoology/12-behaviour-and-conservation/05-species-interactions"),
	"square-cube-law": () => import("./ideas/square-cube-law"),
	"stress-hormones": () => import("./subjects/zoology/08-hormones-and-reproduction/04-stress-hormones"),
	"synapses": () => import("./subjects/zoology/07-muscles-nerves-and-senses/03-synapses"),
	"taste-smell-touch": () => import("./subjects/zoology/03-movement-and-control/08-taste-smell-touch"),
	"teeth-and-mouth": () => import("./subjects/zoology/01-food-and-digestion/03-teeth-and-mouth"),
	"ten-percent-brain": () => import("./ideas/ten-percent-brain"),
	"the-brain": () => import("./subjects/zoology/03-movement-and-control/05-the-brain"),
	"the-eye": () => import("./subjects/zoology/03-movement-and-control/06-the-eye"),
	"the-nerve-impulse": () => import("./subjects/zoology/07-muscles-nerves-and-senses/02-the-nerve-impulse"),
	"tiger-census": () => import("./cases/tiger-census"),
	"vaccines": () => import("./subjects/zoology/04-growing-up-and-health/07-vaccines"),
	"vaccines-in-detail": () => import("./subjects/zoology/09-immunity-and-disease/04-vaccines-in-detail"),
	"vitamins-and-deficiency": () => import("./subjects/zoology/01-food-and-digestion/02-vitamins-and-deficiency"),
	"vulture-crash": () => import("./cases/vulture-crash"),
	"what-cpr-does": () => import("./cases/what-cpr-does"),
	"what-food-is-for": () => import("./subjects/zoology/01-food-and-digestion/01-what-food-is-for"),
	"what-makes-an-animal": () => import("./subjects/zoology/00-animal-kingdom/01-what-makes-an-animal"),
	"why-fever-helps": () => import("./cases/why-fever-helps"),
	"why-we-breathe": () => import("./subjects/zoology/02-breath-blood-and-kidneys/01-why-we-breathe"),
	"worms-and-arthropods": () => import("./subjects/zoology/05-diversity-and-tissues/03-worms-and-arthropods"),
};
