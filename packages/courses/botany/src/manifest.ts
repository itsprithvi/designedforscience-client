// Generated from the lessons by manifest.test.ts; do not edit by hand.
// Regenerate: pnpm --filter @dfs/course-botany generate
import type { Manifest } from '@dfs/content';

export const manifest: Manifest = {
	"subjects": [
		{
			"id": "botany",
			"title": "Botany",
			"summary": "How plants live, grow, reproduce and feed the world, from cells to forests.",
			"layers": [
				{
					"id": "beginner",
					"title": "Beginner",
					"summary": "Find out what makes something alive, how a plant builds itself out of air and water using light, and why flowers, seeds and food webs work the way they do.",
					"hook": {
						"id": "hook-beginner",
						"title": "The tree made of air",
						"summary": "A seed that fits in your hand becomes a tree of several tonnes, and the soil hardly goes down. Where did the tonnes come from?",
						"minutes": 3,
						"level": "beginner",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 6
					}
				},
				{
					"id": "intermediate",
					"title": "Intermediate",
					"summary": "Go inside the plant, from the molecules and pipes that keep it running to the chromosomes, hormones and genes that decide how it grows and breeds.",
					"hook": {
						"id": "hook-intermediate",
						"title": "The banana that can’t have seeds",
						"summary": "Shop bananas have no seeds, only tiny black specks. So how is a new banana plant made, and why could one disease wipe them all out?",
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
					"summary": "See how people read, copy and change plant DNA, and how plants feed us, give us medicines and shape the climate we all live in.",
					"hook": {
						"id": "hook-advanced",
						"title": "Is this basmati real?",
						"summary": "Two bags of long-grain rice look, smell and cook almost the same, but one has cheaper rice mixed in. How can a lab tell from a handful of grains?",
						"minutes": 3,
						"level": "advanced",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 7
					}
				}
			],
			"modules": [
				{
					"id": "living-world",
					"num": "00",
					"title": "The Living World",
					"color": "sand",
					"layer": "beginner",
					"lessons": [
						{
							"id": "is-it-alive",
							"title": "Is it alive? What living things do",
							"summary": "A flame grows, feeds and breathes oxygen. A dry seed sits still for years. So why is the seed alive and the fire not?",
							"minutes": 8,
							"level": "beginner",
							"open": true,
							"version": 1,
							"requires": [],
							"stepCount": 10
						},
						{
							"id": "naming-living-things",
							"title": "One plant, many names: scientific names",
							"summary": "Tulsi, holy basil, thulasi, tulasi: one plant, many names. How a two-word Latin name lets a botanist anywhere know exactly which plant you mean.",
							"minutes": 7,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"is-it-alive"
							],
							"stepCount": 9
						},
						{
							"id": "sorting-life",
							"title": "Sorting life: from kingdom to species",
							"summary": "How would you sort a supermarket so anyone could find anything? Biologists sort every living thing the same way: groups inside groups, from kingdom down to species.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"naming-living-things"
							],
							"stepCount": 10
						},
						{
							"id": "five-kingdoms",
							"title": "Five kingdoms and three domains",
							"summary": "A mushroom sits with the vegetables, yet botanists say it is not a plant. How living things are sorted into five kingdoms, and why modern biology uses three domains.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"sorting-life"
							],
							"stepCount": 9
						},
						{
							"id": "bacteria-everywhere",
							"title": "Bacteria: the tiny cells that run the world",
							"summary": "A spoon of curd turns a bowl of warm milk into curd overnight. Meet bacteria: single cells with no nucleus that can double in number every 20 minutes and keep the planet running.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"five-kingdoms"
							],
							"stepCount": 9
						},
						{
							"id": "viruses-on-the-edge",
							"title": "Viruses: alive or not?",
							"summary": "Sap from a diseased tobacco leaf still infects after passing through a filter that stops every bacterium. What got through? Viruses, and the even smaller viroids.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"bacteria-everywhere"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "the-cell",
					"num": "01",
					"title": "The Cell",
					"color": "green",
					"layer": "beginner",
					"lessons": [
						{
							"id": "seeing-cells",
							"title": "Microscopes: seeing what eyes cannot",
							"summary": "The thin skin inside an onion looks like clear plastic. Under a microscope it turns into a brick wall. Learn what microscopes do, how small things are measured, and why a bigger picture is not always a sharper one.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"is-it-alive"
							],
							"stepCount": 9
						},
						{
							"id": "cell-theory",
							"title": "Cork, cells and the cell theory",
							"summary": "In 1665 Robert Hooke looked at cork and saw rows of empty boxes. It took almost two hundred years, and many people, to turn that glimpse into one of biology’s great ideas: all life is made of cells.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"seeing-cells"
							],
							"stepCount": 8
						},
						{
							"id": "plant-and-animal-cells",
							"title": "Plant cells and animal cells",
							"summary": "A soft green stem stands up with no bones and no wood. Compare plant and animal cells, find the three things only plant cells have, and see how water inside them holds a plant up.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"cell-theory"
							],
							"stepCount": 9
						},
						{
							"id": "organelles",
							"title": "A tour of the organelles",
							"summary": "If a cell were a factory, where would the head office be, the power plant, the packing room? Tour the parts inside a plant cell and see how they work together as one system.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"plant-and-animal-cells"
							],
							"stepCount": 10
						},
						{
							"id": "prokaryotes-and-eukaryotes",
							"title": "Two kinds of cell",
							"summary": "A bacterium is about 2 µm long; a leaf cell is 10 to 100 µm across. Size is not the real difference: one kind of cell has a nucleus and organelles, the other has none. And the mitochondria in your cells may once have been bacteria.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"organelles",
								"bacteria-everywhere"
							],
							"stepCount": 9
						},
						{
							"id": "diffusion-and-osmosis",
							"title": "Diffusion and osmosis: why salted cucumber weeps",
							"summary": "Sprinkle salt on cucumber slices and in ten minutes they sit in a puddle of water. Follow particles spreading out, water crossing a membrane, and plant cells swelling, going soft or shrinking from their walls.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"plant-and-animal-cells"
							],
							"stepCount": 9
						},
						{
							"id": "why-cells-are-small",
							"title": "Why cells are small",
							"summary": "Why is a single-celled creature almost never the size of a football? Compare surface with volume, see how slowly diffusion works over long distances, and find out how big living things get around the problem.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"diffusion-and-osmosis"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "plant-kingdom",
					"num": "02",
					"title": "The Plant Kingdom",
					"color": "violet",
					"layer": "beginner",
					"lessons": [
						{
							"id": "what-makes-a-plant",
							"title": "What makes a plant a plant?",
							"summary": "Seaweed, a mushroom, moss on a wall and a mango tree: which are plants? Four tests decide it, and the plant groups turn out to be one long story of leaving the water.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"five-kingdoms",
								"plant-and-animal-cells"
							],
							"stepCount": 10
						},
						{
							"id": "algae",
							"title": "Algae: from pond scum to giant kelp",
							"summary": "The agar that sets a lab dish and some desserts comes from a seaweed. Meet the algae: single cells, green threads and kelps tens of metres long, in three colours.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-makes-a-plant"
							],
							"stepCount": 9
						},
						{
							"id": "mosses",
							"title": "Mosses: the amphibians of the plant world",
							"summary": "Why does moss grow mostly on the damp, shady side of a wall? Because a moss has no pipes and its sperm must swim. Meet some of the earliest kinds of land plant and their two generations.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"algae"
							],
							"stepCount": 11
						},
						{
							"id": "ferns",
							"title": "Ferns: the first plants with plumbing",
							"summary": "Brown dots line the underside of a fern leaf, but ferns have no flowers or seeds. Follow a spore to a tiny heart-shaped plant and back, and see what pipes did for plants.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"mosses"
							],
							"stepCount": 11
						},
						{
							"id": "gymnosperms",
							"title": "Pines and cycads: seeds without fruit",
							"summary": "A pine cone opens on a dry day and shuts on a wet one. Inside are naked seeds, and behind them the trick that freed plants from water: pollen carried by the wind.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"ferns"
							],
							"stepCount": 10
						},
						{
							"id": "flowering-plants",
							"title": "Flowering plants: monocots and dicots",
							"summary": "About nine in ten plant species alive today have flowers. See what a flower and a fruit do that a pine cone cannot, and learn to tell the two big groups apart.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"gymnosperms"
							],
							"stepCount": 10
						},
						{
							"id": "fungi-and-lichens",
							"title": "Fungi and lichens: not plants at all",
							"summary": "A mushroom has no green, grows in the dark and has walls of chitin, like an insect’s shell. Meet the fungi: decomposers, bread makers, crop killers, root partners, and the main partner in every lichen.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-makes-a-plant"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "how-plants-live",
					"num": "03",
					"title": "How a Plant Lives",
					"color": "orange",
					"layer": "beginner",
					"lessons": [
						{
							"id": "roots-stems-leaves",
							"title": "Roots, stems and leaves: a plant’s body plan",
							"summary": "A carrot, a potato, an onion, a sweet potato and ginger all grow underground. Only two of them are roots. Learn the three parts every flowering plant is built from, and how to tell them apart.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"flowering-plants"
							],
							"stepCount": 9
						},
						{
							"id": "photosynthesis-basics",
							"title": "Photosynthesis: food from air and light",
							"summary": "A mango stone fits in your hand; the tree it becomes weighs tonnes. The mass did not come from the soil. It came out of the air, built into sugar by light.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"roots-stems-leaves",
								"organelles"
							],
							"stepCount": 10
						},
						{
							"id": "testing-for-starch",
							"title": "Proving it: leaves, iodine and starch",
							"summary": "You cannot see sugar being made inside a leaf, but you can see the starch it is stored as. With iodine, foil, a white-edged leaf and a sealed bag, prove what photosynthesis needs.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"photosynthesis-basics"
							],
							"stepCount": 9
						},
						{
							"id": "leaves-and-stomata",
							"title": "Leaves and stomata: the gas doors",
							"summary": "A mango leaf has its breathing pores underneath; a lotus leaf has them on top. Look inside a leaf, layer by layer, and meet the guard cells that open and close its doors.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"testing-for-starch"
							],
							"stepCount": 9
						},
						{
							"id": "transpiration",
							"title": "Transpiration: why plants lose so much water",
							"summary": "A grown maize plant takes in almost three litres of water a day and keeps less than one per cent of it. Follow the water out through the leaves, and find out why the loss is worth it.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"leaves-and-stomata",
								"diffusion-and-osmosis"
							],
							"stepCount": 9
						},
						{
							"id": "water-and-minerals",
							"title": "Xylem and phloem: a plant’s two pipelines",
							"summary": "Stand a white flower in ink and by evening its petals are blue. Follow water and minerals up the xylem, sugar both ways in the phloem, and read the numbers on a bag of fertiliser.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"transpiration"
							],
							"stepCount": 10
						},
						{
							"id": "plant-respiration",
							"title": "Do plants breathe?",
							"summary": "Plants give out oxygen by day, so what do they do at night? Every living plant cell respires all the time. See why that is no reason to banish plants from the bedroom.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"photosynthesis-basics"
							],
							"stepCount": 9
						},
						{
							"id": "other-ways-to-feed",
							"title": "Plants that trap, steal and share",
							"summary": "A pitcher plant is green and makes its own food, yet it drowns insects. Meet plants that trap animals, plants that steal from other plants, and plants that trade with fungi and bacteria.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"photosynthesis-basics",
								"fungi-and-lichens"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "flowers-seeds-fruits",
					"num": "04",
					"title": "Flowers, Seeds & Fruits",
					"color": "blue",
					"layer": "beginner",
					"lessons": [
						{
							"id": "parts-of-a-flower",
							"title": "Taking a flower apart",
							"summary": "Pull a hibiscus apart and you get a small pile of pieces. Find out what each one does, which parts are male and female, and why a botanist calls a flower a very short shoot.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"flowering-plants"
							],
							"stepCount": 11
						},
						{
							"id": "pollination",
							"title": "Pollination: bees, wind and trickery",
							"summary": "Grass flowers are dull and scentless; parijat is white and smells strongest after dark. Find out how pollen travels from flower to flower, and how each kind of flower fits its carrier.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"parts-of-a-flower"
							],
							"stepCount": 11
						},
						{
							"id": "fertilisation-in-flowers",
							"title": "From pollen to seed",
							"summary": "A pollen grain lands on a stigma, but the egg is hidden deep inside the ovary. Follow the pollen tube down to it, and see how a fertilised flower turns into a fruit full of seeds.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"pollination"
							],
							"stepCount": 10
						},
						{
							"id": "seeds-and-germination",
							"title": "Inside a seed, and how it wakes up",
							"summary": "Soaked chana sprout in a day, yet dry chana can sit in a jar for years. Open a seed to see the baby plant and its packed lunch, and find out exactly what switches it on.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"fertilisation-in-flowers"
							],
							"stepCount": 11
						},
						{
							"id": "fruits",
							"title": "What is a fruit? Tomato yes, strawberry not quite",
							"summary": "To a botanist, tomato, okra and cucumber are fruits, a banana is a berry and a strawberry is not a berry at all. Learn what makes a fruit a fruit, and the kinds of fruit hiding in your kitchen.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"fertilisation-in-flowers"
							],
							"stepCount": 10
						},
						{
							"id": "seed-dispersal",
							"title": "Seed dispersal: how a rooted plant travels",
							"summary": "A plant cannot walk, yet coconut palms grow on beaches all round the tropics. See why seeds need to leave home, and how wind, water, animals and bursting pods carry them away.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"fruits"
							],
							"stepCount": 10
						},
						{
							"id": "vegetative-propagation",
							"title": "New plants without seeds",
							"summary": "Every Alphonso mango tree is almost exactly the same, yet farmers never plant Alphonso stones to get them. Find out how plants grow from roots, stems and leaves, why that makes copies, and why copies can be risky.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"seeds-and-germination"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "plants-in-ecosystems",
					"num": "05",
					"title": "Plants in Ecosystems",
					"color": "teal",
					"layer": "beginner",
					"lessons": [
						{
							"id": "food-chains-and-webs",
							"title": "Who eats whom: food chains and food webs",
							"summary": "Kill every rat snake around a paddy field and the rice suffers. Follow food from producers through consumers to decomposers, then see why a web of many links holds up better than a single chain.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"photosynthesis-basics"
							],
							"stepCount": 9
						},
						{
							"id": "energy-pyramid",
							"title": "Why there are so few tigers",
							"summary": "A forest can feed hundreds of deer but only a few tigers. Follow sunlight into plants and up the food chain, lose about nine tenths at every step, and draw the pyramids of energy, numbers and biomass.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"food-chains-and-webs"
							],
							"stepCount": 11
						},
						{
							"id": "decomposers-and-soil",
							"title": "Rot: the planet’s recyclers",
							"summary": "A forest drops a new layer of leaves every year, yet the floor never fills up. Follow a leaf as earthworms, rain, fungi and bacteria turn it into humus and minerals, and see what soil is really made of.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"food-chains-and-webs",
								"fungi-and-lichens"
							],
							"stepCount": 11
						},
						{
							"id": "carbon-cycle",
							"title": "The carbon cycle: the planet breathing",
							"summary": "Carbon dioxide measured on a mountain in Hawaii rises and falls every year, like the planet breathing. Follow carbon from the air into plants and animals, through decomposers, fossil fuels and the oceans, and back.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"decomposers-and-soil",
								"plant-respiration"
							],
							"stepCount": 9
						},
						{
							"id": "nitrogen-cycle",
							"title": "Nitrogen: surrounded by it, starved of it",
							"summary": "Air is 78 % nitrogen, yet nitrogen is the nutrient farms run short of first. Meet the bacteria that crack the triple bond, the pink nodules on a pea root, the factory that feeds half the world, and the loop that sends nitrogen back to the air.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"decomposers-and-soil",
								"other-ways-to-feed"
							],
							"stepCount": 11
						},
						{
							"id": "forests-and-biodiversity",
							"title": "Biodiversity: genes, species and ecosystems",
							"summary": "The Western Ghats hold more than a thousand kinds of flowering plants found nowhere else, in hills older than the Himalayas. See the three levels of biodiversity, what forests do for people, and how sacred groves have protected them for generations.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"food-chains-and-webs"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "biomolecules-and-membranes",
					"num": "06",
					"title": "Biomolecules, Enzymes & Membranes",
					"color": "pink",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "water-and-life",
							"title": "Water: the molecule life is built around",
							"summary": "Ice floats, and that one odd fact keeps ponds alive through winter. See why a bent, slightly charged molecule sticks to itself, dissolves salt, soaks up heat and climbs thin tubes.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"diffusion-and-osmosis"
							],
							"stepCount": 10
						},
						{
							"id": "sugars-and-starch",
							"title": "Sugars, starch and cellulose",
							"summary": "Rice and cotton are both built from glucose, yet one is dinner and the other is a T-shirt. Join sugars into chains, see the one small flip that separates starch from cellulose, and find out why only a cow can live on grass.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"water-and-life"
							],
							"stepCount": 10
						},
						{
							"id": "lipids",
							"title": "Fats, oils and waxes",
							"summary": "On a cold morning coconut oil sets white in the bottle while groundnut oil stays runny. Build a fat from glycerol and fatty acids, see how one double bond bends a chain, and watch phospholipids line up into a membrane on their own.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"sugars-and-starch"
							],
							"stepCount": 10
						},
						{
							"id": "proteins",
							"title": "Proteins: chains that fold into machines",
							"summary": "Clear, runny egg white turns solid and white in the pan, and stays that way. Join amino acids into a chain, fold it into helices, sheets and a working 3D shape, then heat it and watch the shape fall apart.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"lipids"
							],
							"stepCount": 10
						},
						{
							"id": "enzymes",
							"title": "Enzymes: why a cut apple turns brown",
							"summary": "Cut an apple and its face browns within minutes, unless you squeeze lemon on it. Meet the proteins that make cell chemistry fast: how they lower the energy hill, grip one substance in their active site, and why cutting a cell sets one loose.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"proteins"
							],
							"stepCount": 10
						},
						{
							"id": "what-affects-enzymes",
							"title": "Heat, acid and enzyme blockers",
							"summary": "Fresh pineapple stops jelly setting; tinned pineapple doesn’t. Follow how temperature, pH, the amount of substrate and inhibitor molecules speed an enzyme up, slow it down, or stop it for good.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"enzymes"
							],
							"stepCount": 11
						},
						{
							"id": "membrane-transport",
							"title": "The cell membrane: a gate that chooses",
							"summary": "Raw beetroot keeps its colour in cold water but bleeds red in hot water. Build the fluid mosaic membrane, follow molecules across it by diffusion, through channels and carriers, by osmosis and by pumps, and find out what heat breaks.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"lipids",
								"proteins",
								"diffusion-and-osmosis"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "anatomy-and-transport",
					"num": "07",
					"title": "Plant Anatomy & Transport",
					"color": "sand",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "plant-tissues",
							"title": "Meristems and tissues: where a plant grows",
							"summary": "Initials carved in a tree trunk stay at the same height for decades. Find where a plant really grows, and meet the tissues its new cells become.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"water-and-minerals",
								"organelles"
							],
							"stepCount": 11
						},
						{
							"id": "inside-roots-stems-leaves",
							"title": "Cut across: inside roots, stems and leaves",
							"summary": "Slice a sunflower stem and a maize stem and the pipes are laid out in completely different ways. Compare dicot and monocot stems, roots and leaves, and see how a grass leaf rolls up in a drought.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"plant-tissues"
							],
							"stepCount": 11
						},
						{
							"id": "secondary-growth",
							"title": "Tree rings: how trunks get thick",
							"summary": "Count the rings on a stump and you know the tree’s age. Follow the cambium as it lays down wood year after year, and see why the rings, the heartwood and the bark form.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"inside-roots-stems-leaves"
							],
							"stepCount": 11
						},
						{
							"id": "water-potential",
							"title": "Water potential: which way will water flow?",
							"summary": "Water a plant and it perks up; water it with salty water and it wilts. One number, water potential, predicts which way water moves between soil, cells and air.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"membrane-transport"
							],
							"stepCount": 9
						},
						{
							"id": "from-soil-to-root",
							"title": "From soil into the root",
							"summary": "A transplanted seedling wilts for days though its soil is wet. Follow water and minerals from the soil, through the root hairs and across the root, past the gatekeeper ring that decides what gets in.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"water-potential",
								"inside-roots-stems-leaves"
							],
							"stepCount": 10
						},
						{
							"id": "cohesion-tension",
							"title": "How a 100-metre tree lifts water with no pump",
							"summary": "A coast redwood lifts water over 110 m, while the best suction pump manages about 10 m. See how evaporation pulls an unbroken thread of water up the xylem, and what can snap it.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"from-soil-to-root",
								"transpiration",
								"water-and-life"
							],
							"stepCount": 10
						},
						{
							"id": "stomatal-control",
							"title": "Guard cells: opening and closing the doors",
							"summary": "Stomata open at dawn and can snap shut within minutes in a drought. Follow the potassium, the water and the odd walls that make two guard cells bow apart, and the hormone that closes them.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"leaves-and-stomata",
								"water-potential"
							],
							"stepCount": 10
						},
						{
							"id": "phloem-transport",
							"title": "Moving sugar: the pressure-flow model",
							"summary": "Cut an aphid off its mouthparts and sweet sap keeps oozing out by itself. See how loading sugar at a leaf builds pressure that pushes phloem sap to roots, fruits and buds.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"water-potential",
								"plant-tissues"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "photosynthesis-and-respiration",
					"num": "08",
					"title": "Photosynthesis & Respiration",
					"color": "green",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "pigments-and-light",
							"title": "Why leaves are green",
							"summary": "A leaf looks green because green is the light it sends back. Split sunlight into colours and you can find which ones a leaf really uses, and which pigments catch them.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"photosynthesis-basics",
								"organelles"
							],
							"stepCount": 10
						},
						{
							"id": "light-reactions",
							"title": "The light reactions: splitting water",
							"summary": "The oxygen you breathe was torn out of water by sunlight. Follow how two photosystems use light to split water and power a stream of electrons.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"pigments-and-light"
							],
							"stepCount": 10
						},
						{
							"id": "chemiosmosis",
							"title": "Making ATP: a membrane like a dam",
							"summary": "A dam makes electricity by letting held-back water run through a turbine. A chloroplast makes ATP the same way, with hydrogen ions instead of water.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"light-reactions",
								"membrane-transport"
							],
							"stepCount": 9
						},
						{
							"id": "calvin-cycle",
							"title": "The Calvin cycle: building sugar from air",
							"summary": "Melvin Calvin fed algae radioactive carbon dioxide and killed them seconds later to see where the carbon had gone. What he caught was a cycle that builds sugar from air.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"chemiosmosis",
								"enzymes"
							],
							"stepCount": 10
						},
						{
							"id": "c4-and-cam",
							"title": "C4 and CAM: photosynthesis in the heat",
							"summary": "In an Indian summer, maize and sugarcane race ahead of wheat, while a pineapple keeps its pores shut all day. Both have found ways round a flaw in the enzyme that fixes carbon.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"calvin-cycle",
								"stomatal-control"
							],
							"stepCount": 10
						},
						{
							"id": "limiting-factors",
							"title": "What slows photosynthesis down?",
							"summary": "Dutch greenhouse growers pump carbon dioxide into their glasshouses and pay for it. Find out why, and what decides how fast a leaf can photosynthesise.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"calvin-cycle",
								"testing-for-starch"
							],
							"stepCount": 9
						},
						{
							"id": "glycolysis-and-fermentation",
							"title": "Glycolysis and fermentation: energy without oxygen",
							"summary": "Idli batter doubles overnight and the roots of a flooded plant make alcohol. Both are cells getting energy from sugar with no oxygen, and both are solving the same problem.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"chemiosmosis",
								"sugars-and-starch",
								"plant-respiration"
							],
							"stepCount": 10
						},
						{
							"id": "aerobic-respiration",
							"title": "The Krebs cycle and the electron transport chain",
							"summary": "A cell gets as much energy from a spoonful of sugar as a flame does, yet it never catches fire. Follow pyruvic acid into the mitochondrion and count the ATP, the NCERT way and the modern way.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"glycolysis-and-fermentation"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "cell-division-and-inheritance",
					"num": "09",
					"title": "Cell Division & Inheritance",
					"color": "violet",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "cell-cycle-and-mitosis",
							"title": "Mitosis: one cell becomes two",
							"summary": "Biology classes look at onion root tips to see chromosomes. Follow one cell through its cycle, watch it copy its chromosomes and share them out exactly, and find out why root tips are the place to look.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"organelles"
							],
							"stepCount": 10
						},
						{
							"id": "meiosis",
							"title": "Meiosis: halving the chromosomes",
							"summary": "If pollen and egg each carried a full set of chromosomes, the number would double every generation. Watch the special division that halves it, and see why no two pollen grains are quite the same.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"cell-cycle-and-mitosis"
							],
							"stepCount": 10
						},
						{
							"id": "mendels-peas",
							"title": "Mendel’s peas: the monk who counted",
							"summary": "Cross a tall pea with a dwarf one and every child is tall, not medium. Yet in the next generation dwarf plants come back. Follow Gregor Mendel’s experiments and the counts that showed how traits are passed on.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"fertilisation-in-flowers"
							],
							"stepCount": 10
						},
						{
							"id": "monohybrid-cross",
							"title": "One gene, two versions: dominant and recessive",
							"summary": "How can a trait vanish for a generation and come back unchanged? Name Mendel’s factors as genes and alleles, fill a Punnett square, and see where 3 : 1 comes from.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"mendels-peas"
							],
							"stepCount": 10
						},
						{
							"id": "dihybrid-cross",
							"title": "Two genes at once: 9 : 3 : 3 : 1",
							"summary": "Mendel crossed round yellow peas with wrinkled green ones and counted 315 : 108 : 101 : 32 in the F2. Find the ratio hiding in those numbers, and the rule it reveals about how genes are passed on.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"monohybrid-cross"
							],
							"stepCount": 11
						},
						{
							"id": "beyond-dominance",
							"title": "When Mendel’s rules bend",
							"summary": "A red snapdragon crossed with a white one gives pink flowers. Was Mendel wrong? Meet incomplete dominance, codominance, genes with many alleles, one gene with many effects, many genes with one effect, and the part the soil plays.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"dihybrid-cross"
							],
							"stepCount": 9
						},
						{
							"id": "chromosomes-carry-genes",
							"title": "Genes live on chromosomes",
							"summary": "Mendel never saw a chromosome. Soon after his rules were rediscovered, two biologists noticed that chromosomes in meiosis behave exactly like his factors. See how meiosis explains each of his laws.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"beyond-dominance",
								"meiosis"
							],
							"stepCount": 9
						},
						{
							"id": "linkage-and-maps",
							"title": "Linked genes and gene maps",
							"summary": "Two genes in sweet peas refused to give 9 : 3 : 3 : 1. Find out why genes on the same chromosome travel together, how crossing over splits them, and how counting those splits gave the first map of genes.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"chromosomes-carry-genes"
							],
							"stepCount": 9
						},
						{
							"id": "mutation-and-polyploidy",
							"title": "Mutations and extra sets of chromosomes",
							"summary": "Bread wheat has six sets of chromosomes, a banana three, a cultivated strawberry eight. See how genes and chromosomes change, why a banana has no hard seeds, and how two crosses between wild grasses made the wheat in your bread.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"linkage-and-maps"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "growth-and-reproduction",
					"num": "10",
					"title": "Growth, Hormones & Plant Reproduction",
					"color": "orange",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "auxin-and-tropisms",
							"title": "How a shoot finds the light",
							"summary": "A plant on a windowsill bends to the light in a day, with no eyes and no muscles. Follow the experiments that tracked the cause to a chemical, auxin, and see how it also steers roots, tendrils and side buds.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"plant-tissues",
								"seeds-and-germination"
							],
							"stepCount": 10
						},
						{
							"id": "gibberellins-and-cytokinins",
							"title": "Gibberellins and cytokinins: grow tall, stay young",
							"summary": "A rice disease that made seedlings shoot up and topple led to a growth hormone, gibberellin. A strange experiment with fish sperm led to another, cytokinin. Together with auxin they decide how tall a plant grows and whether a lump of cells makes roots or shoots.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"auxin-and-tropisms"
							],
							"stepCount": 10
						},
						{
							"id": "ethylene-and-aba",
							"title": "Ethylene and ABA: ripen, drop, wait",
							"summary": "Shut one ripe mango in a box with green ones and soon they all ripen. The messenger is a gas, ethylene. Meet it, and abscisic acid, the hormone that closes stomata in a drought and keeps seeds waiting.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"gibberellins-and-cytokinins"
							],
							"stepCount": 10
						},
						{
							"id": "photoperiodism",
							"title": "How a plant knows the season",
							"summary": "Chrysanthemums flower in autumn, yet growers make them flower in May with a sheet of black cloth. Find out how plants time their flowering by measuring the night, with a light-switch pigment in their leaves and a signal that travels to the shoot tip.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ethylene-and-aba"
							],
							"stepCount": 9
						},
						{
							"id": "alternation-of-generations",
							"title": "Two generations in one life",
							"summary": "The fern on a wall and the tiny green hearts on the soil below are the same species in two different generations, one with one set of chromosomes and one with two. See how every plant alternates them, and how the one-set generation shrank to a few cells inside a pollen grain.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ferns",
								"meiosis"
							],
							"stepCount": 9
						},
						{
							"id": "double-fertilisation",
							"title": "Double fertilisation: one for the embryo, one for its food",
							"summary": "Coconut water and the white flesh around it are endosperm, a tissue with three sets of chromosomes. Build a pollen grain and an embryo sac, then watch two male gametes make two fusions: one makes the embryo, the other its food.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"alternation-of-generations",
								"fertilisation-in-flowers"
							],
							"stepCount": 10
						},
						{
							"id": "outbreeding-and-apomixis",
							"title": "Avoiding self, and seeds without sex",
							"summary": "Many flowers could pollinate themselves, yet they go to great lengths not to. See why inbreeding is risky, the tricks flowers use to avoid it, how breeders make hybrid seed by hand, and why seed companies dream of plants that make seed with no sex at all.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"double-fertilisation",
								"monohybrid-cross"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "molecular-genetics",
					"num": "11",
					"title": "Molecular Genetics",
					"color": "blue",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "search-for-genetic-material",
							"title": "Is it protein or DNA?",
							"summary": "In 1940 most scientists bet that genes were made of protein. Follow three experiments, with pneumonia bacteria, enzymes and viruses, that proved them wrong.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"chromosomes-carry-genes",
								"proteins",
								"viruses-on-the-edge"
							],
							"stepCount": 11
						},
						{
							"id": "double-helix",
							"title": "The double helix",
							"summary": "How can one molecule hold a whole plant’s instructions and also copy itself? Build DNA from its parts, follow the clues of Chargaff and Rosalind Franklin, and see the answer in its shape.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"search-for-genetic-material",
								"water-and-life"
							],
							"stepCount": 11
						},
						{
							"id": "dna-replication",
							"title": "Copying DNA",
							"summary": "Before an onion root cell divides it copies billions of base pairs with almost no mistakes. See the experiment that showed how, and the enzymes that do it.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"double-helix"
							],
							"stepCount": 10
						},
						{
							"id": "transcription",
							"title": "Transcription: DNA to RNA",
							"summary": "A library won’t lend its only recipe book, so you photocopy the page you need. Cells do the same with genes. See how RNA polymerase copies one gene, and how the copy is edited.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"dna-replication"
							],
							"stepCount": 10
						},
						{
							"id": "genetic-code",
							"title": "The genetic code: three letters per word",
							"summary": "Four bases must spell twenty amino acids. Work out why the words are three letters long, see how the code was cracked, and what a one-letter change can do.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"transcription"
							],
							"stepCount": 9
						},
						{
							"id": "translation",
							"title": "Translation: building a protein",
							"summary": "A ribosome reads an mRNA codon by codon and strings amino acids into a protein, many each second. Meet the adapter molecule, the machine and the three stages of the build.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"genetic-code"
							],
							"stepCount": 11
						},
						{
							"id": "gene-regulation",
							"title": "Switching genes on and off",
							"summary": "Every cell in a mango tree has the same DNA, yet a leaf cell is not a root cell. See how a bacterium switches genes on only when it needs them, and how plants do it too.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"translation"
							],
							"stepCount": 11
						},
						{
							"id": "genomes-and-fingerprinting",
							"title": "Reading whole genomes",
							"summary": "The rice genome was read in full in 2005 by an international team that included India. Find out what a genome is, why size is not complexity, and how repeats give every plant a DNA fingerprint.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"gene-regulation"
							],
							"stepCount": 11
						}
					]
				},
				{
					"id": "plant-biotechnology",
					"num": "12",
					"title": "Plant Biotechnology",
					"color": "teal",
					"layer": "advanced",
					"lessons": [
						{
							"id": "tissue-culture",
							"title": "A whole plant from a speck of leaf",
							"summary": "How a lab turns one banana plant into thousands of identical plantlets: totipotency, sterile culture, the auxin : cytokinin switch, virus-free meristems and hybrid cells.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"gene-regulation",
								"gibberellins-and-cytokinins"
							],
							"stepCount": 11
						},
						{
							"id": "recombinant-dna",
							"title": "Cut, paste, copy: recombinant DNA",
							"summary": "How biologists cut DNA at exact sequences with restriction enzymes, join pieces with ligase, carry them into bacteria on plasmids and pick out the cells that took them.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"genomes-and-fingerprinting",
								"bacteria-everywhere"
							],
							"stepCount": 10
						},
						{
							"id": "pcr-and-gels",
							"title": "PCR and gel electrophoresis",
							"summary": "From one DNA molecule to about a billion copies in an afternoon: the three temperatures of PCR, the hot-spring enzyme that made it practical, and the gel that sorts DNA by size.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"recombinant-dna",
								"dna-replication"
							],
							"stepCount": 11
						},
						{
							"id": "gm-crops",
							"title": "GM crops: Bt cotton, Golden Rice and the debate",
							"summary": "How a gene is put into a crop, how the Bt toxin kills some insects and not others, why the pink bollworm came back, and what the evidence says on safety, ecology and farmers.",
							"minutes": 11,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"pcr-and-gels",
								"tissue-culture"
							],
							"stepCount": 11
						},
						{
							"id": "biosafety-and-biopiracy",
							"title": "Who owns a plant? Safety, patents and biopiracy",
							"summary": "Patents abroad on turmeric, neem and basmati, and how India overturned them; traditional knowledge, GEAC, the Cartagena and Nagoya protocols, and the open questions of owning life.",
							"minutes": 8,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"gm-crops"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "plants-people-planet",
					"num": "13",
					"title": "Plants, People & the Planet",
					"color": "pink",
					"layer": "advanced",
					"lessons": [
						{
							"id": "crop-domestication",
							"title": "How a wild grass became wheat",
							"summary": "Wild wheat drops its grain the moment it ripens; farm wheat waits for the harvest. See how early farmers, without meaning to, picked out rare mutant plants, and how wheat, maize and rice became crops.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"mutation-and-polyploidy"
							],
							"stepCount": 10
						},
						{
							"id": "green-revolution",
							"title": "The Green Revolution: dwarf wheat and a hungry nation",
							"summary": "In the mid-1960s India depended on wheat shipped from abroad. Find out why tall wheat falls over when it is fed, how dwarfing genes and new rice changed the harvest, and what it cost.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"crop-domestication",
								"gibberellins-and-cytokinins",
								"nitrogen-cycle"
							],
							"stepCount": 10
						},
						{
							"id": "medicines-from-plants",
							"title": "From cinchona to sadabahar: medicines from plants",
							"summary": "Quinine came from a tree bark, aspirin’s ancestor from willow, and two cancer drugs from a flower that grows in Indian gardens. Why do plants make such strong chemicals, and how does a remedy become a tested medicine?",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"forests-and-biodiversity",
								"enzymes"
							],
							"stepCount": 10
						},
						{
							"id": "succession-and-productivity",
							"title": "From bare rock to forest",
							"summary": "In 1883 the Krakatoa eruption left islands of bare ash. Within decades a forest was returning. Follow ecological succession from lichens to forest, then measure how much new plant matter different ecosystems make.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"forests-and-biodiversity",
								"energy-pyramid",
								"limiting-factors"
							],
							"stepCount": 11
						},
						{
							"id": "plants-and-climate",
							"title": "Can trees save the climate?",
							"summary": "Campaigns promise to fix the climate by planting a trillion trees. Work out how much carbon wood holds, where forests keep it, how heat and extra CO₂ change photosynthesis, and why trees help but cannot do it alone.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"succession-and-productivity",
								"carbon-cycle",
								"c4-and-cam"
							],
							"stepCount": 10
						},
						{
							"id": "testing-a-plant-hypothesis",
							"title": "How we know: testing a claim about plants",
							"summary": "Mendel counted 5,474 round and 1,850 wrinkled peas. Is that 3 : 1, or did he get lucky? Learn how a fair experiment is designed, and work through the chi-squared test on Mendel’s own counts.",
							"minutes": 11,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"dihybrid-cross",
								"limiting-factors"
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
			"id": "kitchen",
			"title": "In the kitchen",
			"summary": "Ripening bananas, black tea, onion tears and pickles."
		},
		{
			"id": "farm",
			"title": "On the farm",
			"summary": "Flooded paddy, pulses that feed the soil, clean seed potatoes and Bt cotton."
		},
		{
			"id": "garden",
			"title": "In the garden",
			"summary": "How a seed knows which way is up, and why Alphonso is grafted."
		},
		{
			"id": "forest",
			"title": "Forests and coasts",
			"summary": "Tree rings that tell the time and mangroves that drink the sea."
		},
		{
			"id": "ideas",
			"title": "Big ideas",
			"summary": "Big ideas about plants that most people have backwards."
		}
	],
	"cases": [
		{
			"category": "kitchen",
			"uses": [
				"ethylene-and-aba",
				"plant-respiration"
			],
			"lesson": {
				"id": "banana-paper-bag",
				"title": "Why a banana ripens faster in a paper bag",
				"summary": "Green bananas folded into a paper bag turn yellow sooner than the ones in the fruit bowl. Follow the gas that ripens them, and see why a plastic bag is a bad swap.",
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
				"enzymes",
				"what-affects-enzymes"
			],
			"lesson": {
				"id": "black-tea",
				"title": "How green tea leaves become black tea",
				"summary": "Green tea and black tea come from the same leaves. Follow one enzyme set loose by rolling and stopped by heat, and see what decides the colour in your cup.",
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
				"enzymes",
				"what-affects-enzymes"
			],
			"lesson": {
				"id": "onion-tears",
				"title": "Why cutting onions makes you cry",
				"summary": "A whole onion sits quietly in the basket, yet one cut and your eyes stream. Follow two enzymes that meet only when a knife breaks the cells, and see why a cold onion and a sharp knife help.",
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
				"diffusion-and-osmosis",
				"bacteria-everywhere"
			],
			"lesson": {
				"id": "salted-pickle",
				"title": "Why salt and oil keep mango pickle from rotting",
				"summary": "Cut mango on a plate goes mouldy in days, yet the same mango in a jar of pickle keeps for months. See how salt pulls water out of every cell, the mango’s and the microbes’, and what the oil on top is for.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "farm",
			"uses": [
				"plant-respiration",
				"inside-roots-stems-leaves",
				"food-chains-and-webs"
			],
			"lesson": {
				"id": "monsoon-paddy",
				"title": "Why paddy is grown in flooded fields",
				"summary": "In the monsoon, rice seedlings stand for weeks in flooded fields that would kill a wheat crop. Find the air pipes inside a rice plant, why farmers flood at all, and how they now save water.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "farm",
			"uses": [
				"nitrogen-cycle",
				"other-ways-to-feed"
			],
			"lesson": {
				"id": "pulses-and-soil",
				"title": "Why farmers sow pulses between cereal crops",
				"summary": "A two-month crop of moong between wheat and rice leaves the soil richer in nitrogen. Follow the nitrogen from the air into pink root nodules, and count the urea it can save.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "farm",
			"uses": [
				"tissue-culture",
				"viruses-on-the-edge"
			],
			"lesson": {
				"id": "virus-free-plantlets",
				"title": "How labs grow virus-free potato and banana plants",
				"summary": "A potato carries its viruses into every tuber it makes. Yet labs can raise clean plants from an infected one. See why the very tip of a shoot escapes the virus, and how one speck becomes thousands of plants.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "farm",
			"uses": [
				"gm-crops",
				"mutation-and-polyploidy"
			],
			"lesson": {
				"id": "bt-cotton-resistance",
				"title": "Why Bt cotton stopped stopping the pink bollworm",
				"summary": "A cotton plant that makes its own insecticide worked for years, then pink bollworms were found feeding in it again. Follow a rare mutation through a field of Bt cotton and see how a refuge slows natural selection.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "garden",
			"uses": [
				"auxin-and-tropisms",
				"seeds-and-germination"
			],
			"lesson": {
				"id": "seed-knows-up",
				"title": "How a seed knows which way is up",
				"summary": "Plant a bean upside down and its root still turns to grow down, its shoot up, in the dark of the soil. Find the tiny weights in the root tip that sense gravity, and the hormone that does the steering.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "garden",
			"uses": [
				"vegetative-propagation",
				"monohybrid-cross"
			],
			"lesson": {
				"id": "alphonso-clones",
				"title": "Why every Alphonso tree is a copy",
				"summary": "Plant the stone of a perfect Alphonso and you almost never get Alphonso mangoes. See why seeds reshuffle genes, why a graft does not, and what an orchard of copies risks.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "forest",
			"uses": [
				"secondary-growth"
			],
			"lesson": {
				"id": "tree-ring-clock",
				"title": "How tree rings tell the age of wood and past monsoons",
				"summary": "An old teak beam has no date stamped on it, yet its rings can say the year its tree was felled, and teak rings across central India hold a record of past monsoons.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "forest",
			"uses": [
				"water-potential",
				"from-soil-to-root",
				"plant-respiration"
			],
			"lesson": {
				"id": "mangrove-roots",
				"title": "How mangroves live in salt water in the Sundarbans",
				"summary": "Sea water wilts a rice plant, yet a whole forest stands in it twice a day. Use water potential to see how mangroves still draw water in, keep out the salt, and breathe in airless mud.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "ideas",
			"uses": [
				"photosynthesis-basics",
				"water-and-minerals",
				"carbon-cycle"
			],
			"lesson": {
				"id": "tree-mass-from-air",
				"title": "A tree is made mostly of air",
				"summary": "A big neem tree can weigh tonnes, yet it never leaves a hole in the ground. Most of that wood was pulled out of thin air, as carbon dioxide.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "ideas",
			"uses": [
				"photosynthesis-basics",
				"light-reactions",
				"aerobic-respiration"
			],
			"lesson": {
				"id": "oxygen-from-water",
				"title": "The oxygen from plants comes from water",
				"summary": "Plants take in carbon dioxide and give out oxygen, so surely the oxygen comes from the CO₂? It does not. Every O₂ a leaf gives off was torn out of water by light.",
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
				"pigments-and-light",
				"photoperiodism",
				"ethylene-and-aba"
			],
			"lesson": {
				"id": "autumn-colours",
				"title": "Autumn colours: the yellow was there all along",
				"summary": "Cold nights do not paint leaves gold. The yellow was hiding under the green all summer, and the tree takes back its green before it lets the leaf go.",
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
				"mendels-peas",
				"monohybrid-cross",
				"beyond-dominance"
			],
			"lesson": {
				"id": "mendels-laws",
				"title": "Mendel’s laws: dominant doesn’t mean common",
				"summary": "Dominant doesn’t mean stronger, better or more common, and children are not a blend of their parents. Cross some peas and see what Mendel really found.",
				"minutes": 7,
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
				"transcription",
				"translation",
				"genetic-code"
			],
			"lesson": {
				"id": "central-dogma",
				"title": "The central dogma: a gene is a recipe, not a trait",
				"summary": "There is no gene that is “tallness”. Follow Mendel’s tall pea gene from DNA to RNA to protein to stem, and see why genes and traits are not the same thing.",
				"minutes": 7,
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
				"auxin-and-tropisms",
				"seeds-and-germination"
			],
			"lesson": {
				"id": "phototropism",
				"title": "Phototropism: the shady side does the bending",
				"summary": "A seedling leans towards the window, but no side pulls it over and it isn’t reaching for anything. Move the light and watch the shaded side do the work.",
				"minutes": 6,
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
	"aerobic-respiration": () => import("./subjects/botany/08-photosynthesis-and-respiration/08-aerobic-respiration"),
	"algae": () => import("./subjects/botany/02-plant-kingdom/02-algae"),
	"alphonso-clones": () => import("./cases/alphonso-clones"),
	"alternation-of-generations": () => import("./subjects/botany/10-growth-and-reproduction/05-alternation-of-generations"),
	"autumn-colours": () => import("./ideas/autumn-colours"),
	"auxin-and-tropisms": () => import("./subjects/botany/10-growth-and-reproduction/01-auxin-and-tropisms"),
	"bacteria-everywhere": () => import("./subjects/botany/00-living-world/05-bacteria-everywhere"),
	"banana-paper-bag": () => import("./cases/banana-paper-bag"),
	"beyond-dominance": () => import("./subjects/botany/09-cell-division-and-inheritance/06-beyond-dominance"),
	"biosafety-and-biopiracy": () => import("./subjects/botany/12-plant-biotechnology/06-biosafety-and-biopiracy"),
	"black-tea": () => import("./cases/black-tea"),
	"bt-cotton-resistance": () => import("./cases/bt-cotton-resistance"),
	"c4-and-cam": () => import("./subjects/botany/08-photosynthesis-and-respiration/05-c4-and-cam"),
	"calvin-cycle": () => import("./subjects/botany/08-photosynthesis-and-respiration/04-calvin-cycle"),
	"carbon-cycle": () => import("./subjects/botany/05-plants-in-ecosystems/04-carbon-cycle"),
	"cell-cycle-and-mitosis": () => import("./subjects/botany/09-cell-division-and-inheritance/01-cell-cycle-and-mitosis"),
	"cell-theory": () => import("./subjects/botany/01-the-cell/02-cell-theory"),
	"central-dogma": () => import("./ideas/central-dogma"),
	"chemiosmosis": () => import("./subjects/botany/08-photosynthesis-and-respiration/03-chemiosmosis"),
	"chromosomes-carry-genes": () => import("./subjects/botany/09-cell-division-and-inheritance/07-chromosomes-carry-genes"),
	"cohesion-tension": () => import("./subjects/botany/07-anatomy-and-transport/06-cohesion-tension"),
	"crop-domestication": () => import("./subjects/botany/13-plants-people-planet/01-crop-domestication"),
	"decomposers-and-soil": () => import("./subjects/botany/05-plants-in-ecosystems/03-decomposers-and-soil"),
	"diffusion-and-osmosis": () => import("./subjects/botany/01-the-cell/06-diffusion-and-osmosis"),
	"dihybrid-cross": () => import("./subjects/botany/09-cell-division-and-inheritance/05-dihybrid-cross"),
	"dna-replication": () => import("./subjects/botany/11-molecular-genetics/03-dna-replication"),
	"double-fertilisation": () => import("./subjects/botany/10-growth-and-reproduction/06-double-fertilisation"),
	"double-helix": () => import("./subjects/botany/11-molecular-genetics/02-double-helix"),
	"energy-pyramid": () => import("./subjects/botany/05-plants-in-ecosystems/02-energy-pyramid"),
	"enzymes": () => import("./subjects/botany/06-biomolecules-and-membranes/05-enzymes"),
	"ethylene-and-aba": () => import("./subjects/botany/10-growth-and-reproduction/03-ethylene-and-aba"),
	"ferns": () => import("./subjects/botany/02-plant-kingdom/04-ferns"),
	"fertilisation-in-flowers": () => import("./subjects/botany/04-flowers-seeds-fruits/03-fertilisation-in-flowers"),
	"five-kingdoms": () => import("./subjects/botany/00-living-world/04-five-kingdoms"),
	"flowering-plants": () => import("./subjects/botany/02-plant-kingdom/06-flowering-plants"),
	"food-chains-and-webs": () => import("./subjects/botany/05-plants-in-ecosystems/01-food-chains-and-webs"),
	"forests-and-biodiversity": () => import("./subjects/botany/05-plants-in-ecosystems/06-forests-and-biodiversity"),
	"from-soil-to-root": () => import("./subjects/botany/07-anatomy-and-transport/05-from-soil-to-root"),
	"fruits": () => import("./subjects/botany/04-flowers-seeds-fruits/05-fruits"),
	"fungi-and-lichens": () => import("./subjects/botany/02-plant-kingdom/07-fungi-and-lichens"),
	"gene-regulation": () => import("./subjects/botany/11-molecular-genetics/07-gene-regulation"),
	"genetic-code": () => import("./subjects/botany/11-molecular-genetics/05-genetic-code"),
	"genomes-and-fingerprinting": () => import("./subjects/botany/11-molecular-genetics/08-genomes-and-fingerprinting"),
	"gibberellins-and-cytokinins": () => import("./subjects/botany/10-growth-and-reproduction/02-gibberellins-and-cytokinins"),
	"glycolysis-and-fermentation": () => import("./subjects/botany/08-photosynthesis-and-respiration/07-glycolysis-and-fermentation"),
	"gm-crops": () => import("./subjects/botany/12-plant-biotechnology/04-gm-crops"),
	"green-revolution": () => import("./subjects/botany/13-plants-people-planet/02-green-revolution"),
	"gymnosperms": () => import("./subjects/botany/02-plant-kingdom/05-gymnosperms"),
	"hook-advanced": () => import("./subjects/botany/hooks/hook-advanced"),
	"hook-beginner": () => import("./subjects/botany/hooks/hook-beginner"),
	"hook-intermediate": () => import("./subjects/botany/hooks/hook-intermediate"),
	"inside-roots-stems-leaves": () => import("./subjects/botany/07-anatomy-and-transport/02-inside-roots-stems-leaves"),
	"is-it-alive": () => import("./subjects/botany/00-living-world/01-is-it-alive"),
	"leaves-and-stomata": () => import("./subjects/botany/03-how-plants-live/04-leaves-and-stomata"),
	"light-reactions": () => import("./subjects/botany/08-photosynthesis-and-respiration/02-light-reactions"),
	"limiting-factors": () => import("./subjects/botany/08-photosynthesis-and-respiration/06-limiting-factors"),
	"linkage-and-maps": () => import("./subjects/botany/09-cell-division-and-inheritance/08-linkage-and-maps"),
	"lipids": () => import("./subjects/botany/06-biomolecules-and-membranes/03-lipids"),
	"mangrove-roots": () => import("./cases/mangrove-roots"),
	"medicines-from-plants": () => import("./subjects/botany/13-plants-people-planet/03-medicines-from-plants"),
	"meiosis": () => import("./subjects/botany/09-cell-division-and-inheritance/02-meiosis"),
	"membrane-transport": () => import("./subjects/botany/06-biomolecules-and-membranes/07-membrane-transport"),
	"mendels-laws": () => import("./ideas/mendels-laws"),
	"mendels-peas": () => import("./subjects/botany/09-cell-division-and-inheritance/03-mendels-peas"),
	"monohybrid-cross": () => import("./subjects/botany/09-cell-division-and-inheritance/04-monohybrid-cross"),
	"monsoon-paddy": () => import("./cases/monsoon-paddy"),
	"mosses": () => import("./subjects/botany/02-plant-kingdom/03-mosses"),
	"mutation-and-polyploidy": () => import("./subjects/botany/09-cell-division-and-inheritance/09-mutation-and-polyploidy"),
	"naming-living-things": () => import("./subjects/botany/00-living-world/02-naming-living-things"),
	"nitrogen-cycle": () => import("./subjects/botany/05-plants-in-ecosystems/05-nitrogen-cycle"),
	"onion-tears": () => import("./cases/onion-tears"),
	"organelles": () => import("./subjects/botany/01-the-cell/04-organelles"),
	"other-ways-to-feed": () => import("./subjects/botany/03-how-plants-live/08-other-ways-to-feed"),
	"outbreeding-and-apomixis": () => import("./subjects/botany/10-growth-and-reproduction/07-outbreeding-and-apomixis"),
	"oxygen-from-water": () => import("./ideas/oxygen-from-water"),
	"parts-of-a-flower": () => import("./subjects/botany/04-flowers-seeds-fruits/01-parts-of-a-flower"),
	"pcr-and-gels": () => import("./subjects/botany/12-plant-biotechnology/03-pcr-and-gels"),
	"phloem-transport": () => import("./subjects/botany/07-anatomy-and-transport/08-phloem-transport"),
	"photoperiodism": () => import("./subjects/botany/10-growth-and-reproduction/04-photoperiodism"),
	"photosynthesis-basics": () => import("./subjects/botany/03-how-plants-live/02-photosynthesis-basics"),
	"phototropism": () => import("./ideas/phototropism"),
	"pigments-and-light": () => import("./subjects/botany/08-photosynthesis-and-respiration/01-pigments-and-light"),
	"plant-and-animal-cells": () => import("./subjects/botany/01-the-cell/03-plant-and-animal-cells"),
	"plant-respiration": () => import("./subjects/botany/03-how-plants-live/07-plant-respiration"),
	"plant-tissues": () => import("./subjects/botany/07-anatomy-and-transport/01-plant-tissues"),
	"plants-and-climate": () => import("./subjects/botany/13-plants-people-planet/05-plants-and-climate"),
	"pollination": () => import("./subjects/botany/04-flowers-seeds-fruits/02-pollination"),
	"prokaryotes-and-eukaryotes": () => import("./subjects/botany/01-the-cell/05-prokaryotes-and-eukaryotes"),
	"proteins": () => import("./subjects/botany/06-biomolecules-and-membranes/04-proteins"),
	"pulses-and-soil": () => import("./cases/pulses-and-soil"),
	"recombinant-dna": () => import("./subjects/botany/12-plant-biotechnology/02-recombinant-dna"),
	"roots-stems-leaves": () => import("./subjects/botany/03-how-plants-live/01-roots-stems-leaves"),
	"salted-pickle": () => import("./cases/salted-pickle"),
	"search-for-genetic-material": () => import("./subjects/botany/11-molecular-genetics/01-search-for-genetic-material"),
	"secondary-growth": () => import("./subjects/botany/07-anatomy-and-transport/03-secondary-growth"),
	"seed-dispersal": () => import("./subjects/botany/04-flowers-seeds-fruits/06-seed-dispersal"),
	"seed-knows-up": () => import("./cases/seed-knows-up"),
	"seeds-and-germination": () => import("./subjects/botany/04-flowers-seeds-fruits/04-seeds-and-germination"),
	"seeing-cells": () => import("./subjects/botany/01-the-cell/01-seeing-cells"),
	"sorting-life": () => import("./subjects/botany/00-living-world/03-sorting-life"),
	"stomatal-control": () => import("./subjects/botany/07-anatomy-and-transport/07-stomatal-control"),
	"succession-and-productivity": () => import("./subjects/botany/13-plants-people-planet/04-succession-and-productivity"),
	"sugars-and-starch": () => import("./subjects/botany/06-biomolecules-and-membranes/02-sugars-and-starch"),
	"testing-a-plant-hypothesis": () => import("./subjects/botany/13-plants-people-planet/06-testing-a-plant-hypothesis"),
	"testing-for-starch": () => import("./subjects/botany/03-how-plants-live/03-testing-for-starch"),
	"tissue-culture": () => import("./subjects/botany/12-plant-biotechnology/01-tissue-culture"),
	"transcription": () => import("./subjects/botany/11-molecular-genetics/04-transcription"),
	"translation": () => import("./subjects/botany/11-molecular-genetics/06-translation"),
	"transpiration": () => import("./subjects/botany/03-how-plants-live/05-transpiration"),
	"tree-mass-from-air": () => import("./ideas/tree-mass-from-air"),
	"tree-ring-clock": () => import("./cases/tree-ring-clock"),
	"vegetative-propagation": () => import("./subjects/botany/04-flowers-seeds-fruits/07-vegetative-propagation"),
	"virus-free-plantlets": () => import("./cases/virus-free-plantlets"),
	"viruses-on-the-edge": () => import("./subjects/botany/00-living-world/06-viruses-on-the-edge"),
	"water-and-life": () => import("./subjects/botany/06-biomolecules-and-membranes/01-water-and-life"),
	"water-and-minerals": () => import("./subjects/botany/03-how-plants-live/06-water-and-minerals"),
	"water-potential": () => import("./subjects/botany/07-anatomy-and-transport/04-water-potential"),
	"what-affects-enzymes": () => import("./subjects/botany/06-biomolecules-and-membranes/06-what-affects-enzymes"),
	"what-makes-a-plant": () => import("./subjects/botany/02-plant-kingdom/01-what-makes-a-plant"),
	"why-cells-are-small": () => import("./subjects/botany/01-the-cell/07-why-cells-are-small"),
};
