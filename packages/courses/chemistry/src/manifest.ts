// Generated from the lessons by manifest.test.ts; do not edit by hand.
// Regenerate: pnpm --filter @dfs/course-chemistry generate
import type { Manifest } from '@dfs/content';

export const manifest: Manifest = {
	"subjects": [
		{
			"id": "chemistry",
			"title": "Chemistry",
			"summary": "What everything is made of and how it changes, built up from atoms.",
			"layers": [
				{
					"id": "beginner",
					"title": "Beginner",
					"summary": "Particles, atoms, the periodic table, bonding, reactions, acids and metals: the chemistry of everyday things.",
					"hook": {
						"id": "hook-beginner",
						"title": "The steel wool that gets heavier",
						"summary": "Steel wool on a balance is set alight. Does the reading go up, down or stay the same?",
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
					"summary": "Moles, orbitals, molecular shapes, gases, energy, rates, equilibrium, electrochemistry and organic chemistry: the tools of Classes 11–12 and A Level.",
					"hook": {
						"id": "hook-intermediate",
						"title": "A sip of water",
						"summary": "How many molecules are in one sip of water, and how long would it take to count them?",
						"minutes": 3,
						"level": "intermediate",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 5
					}
				},
				{
					"id": "advanced",
					"title": "Advanced",
					"summary": "Transition metals, organic synthesis, the molecules of life, spectroscopy and quantum chemistry.",
					"hook": {
						"id": "hook-advanced",
						"title": "Blue copper, colourless zinc",
						"summary": "Copper sulfate solution is bright blue; zinc sulfate, from the very next element, is colourless. Why?",
						"minutes": 3,
						"level": "advanced",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 5
					}
				}
			],
			"modules": [
				{
					"id": "matter",
					"num": "00",
					"title": "What Things Are Made Of",
					"color": "sand",
					"layer": "beginner",
					"lessons": [
						{
							"id": "what-is-chemistry",
							"title": "Chemistry: what stuff is and how it changes",
							"summary": "Melted ice turns back into ice, but burnt gas never comes back. Meet the science of what stuff is made of and how it changes.",
							"minutes": 8,
							"level": "beginner",
							"open": true,
							"version": 1,
							"requires": [],
							"stepCount": 8
						},
						{
							"id": "particles-everywhere",
							"title": "Everything is made of tiny moving particles",
							"summary": "Where does sugar go when it vanishes into water? Three simple experiments prove that everything is made of tiny particles that never stop moving.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-chemistry"
							],
							"stepCount": 7
						},
						{
							"id": "solids-liquids-gases",
							"title": "Solids, liquids and gases",
							"summary": "A steel block keeps its shape, water takes the shape of its glass, and air fills any room. Same kind of particles, three ways to behave.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"particles-everywhere"
							],
							"stepCount": 7
						},
						{
							"id": "changes-of-state",
							"title": "Melting, boiling, condensing, freezing",
							"summary": "Keep a flame under melting ice and the thermometer sits stuck at 0 °C. Where is all that heat going?",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"solids-liquids-gases"
							],
							"stepCount": 7
						},
						{
							"id": "diffusion",
							"title": "Diffusion: why smells spread",
							"summary": "Peel an orange and soon the whole room smells of it, with no fan and no wind. Moving particles carry the smell all by themselves.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"particles-everywhere"
							],
							"stepCount": 7
						},
						{
							"id": "pure-substances-and-mixtures",
							"title": "Pure substances and mixtures",
							"summary": "The bottle says “100% pure mineral water”, but a chemist says it isn’t pure at all. Zoom in on the particles to see who is right.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"solids-liquids-gases"
							],
							"stepCount": 8
						},
						{
							"id": "solutions-and-solubility",
							"title": "Dissolving: solute, solvent, solution",
							"summary": "Stir salt into a glass of water and it vanishes, until about the twelfth teaspoon sits stubbornly at the bottom. What is dissolving, and why does it stop?",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"pure-substances-and-mixtures",
								"diffusion"
							],
							"stepCount": 8
						},
						{
							"id": "separating-mixtures",
							"title": "Filtering, evaporating and distilling",
							"summary": "A bucket of sandy sea water. Can you get back the sand, the salt, and water clean enough to drink? Each method uses one difference between the particles.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"solutions-and-solubility",
								"changes-of-state"
							],
							"stepCount": 7
						},
						{
							"id": "chromatography",
							"title": "Chromatography: splitting the colours in ink",
							"summary": "Black ink looks like one colour. Dip a strip of paper in water and watch it split into yellow, red and blue, then use the pattern to find which pen signed a card.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"separating-mixtures"
							],
							"stepCount": 8
						},
						{
							"id": "physical-and-chemical-change",
							"title": "Physical and chemical changes",
							"summary": "A burning candle melts, turns to vapour and burns, all at once. Only one of those makes a new substance. Learn the one test that always tells them apart.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"changes-of-state",
								"pure-substances-and-mixtures"
							],
							"stepCount": 7
						}
					]
				},
				{
					"id": "atoms-and-elements",
					"num": "01",
					"title": "Atoms & Elements",
					"color": "green",
					"layer": "beginner",
					"lessons": [
						{
							"id": "elements-and-symbols",
							"title": "Elements: the 118 ingredients of everything",
							"summary": "Water, salt, sugar, gold and air look nothing alike, yet everything around you is built from a short list of basic ingredients. Meet them and learn their one- and two-letter names.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"pure-substances-and-mixtures"
							],
							"stepCount": 8
						},
						{
							"id": "atoms",
							"title": "Atoms: how small is small?",
							"summary": "Cut a piece of gold in half, and again, and again. After about 25 cuts you reach a piece that can’t be cut and still be gold. Find out how unbelievably small it is.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"elements-and-symbols",
								"particles-everywhere"
							],
							"stepCount": 8
						},
						{
							"id": "compounds-and-molecules",
							"title": "Atoms join up: molecules and compounds",
							"summary": "Hydrogen burns and oxygen makes things burn, yet together they make water, which puts fires out. See atoms swap partners, and learn to read a formula like H₂O.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"atoms"
							],
							"stepCount": 8
						},
						{
							"id": "history-of-the-atom",
							"title": "From Dalton’s balls to Rutherford’s nucleus",
							"summary": "Nobody can see inside an atom, yet a century ago scientists worked out what is in there by firing tiny particles at gold foil. Follow the evidence from solid balls to a tiny nucleus.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"atoms"
							],
							"stepCount": 8
						},
						{
							"id": "protons-neutrons-electrons",
							"title": "Inside the atom: protons, neutrons, electrons",
							"summary": "A helium balloon and a gold ring are built from exactly the same three particles. Build atoms yourself and find the one number that makes helium helium and gold gold.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"history-of-the-atom"
							],
							"stepCount": 8
						},
						{
							"id": "atomic-and-mass-number",
							"title": "Atomic number and mass number",
							"summary": "Every box of the periodic table carries two numbers. Learn what each one counts, and read off the protons, neutrons and electrons of any atom from a tiny symbol.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"protons-neutrons-electrons"
							],
							"stepCount": 9
						},
						{
							"id": "isotopes",
							"title": "Isotopes: same element, different mass",
							"summary": "A scrap of charcoal from an ancient fire can tell its age, because not every carbon atom is the same. Meet isotopes, atoms of one element with different numbers of neutrons.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"atomic-and-mass-number"
							],
							"stepCount": 8
						},
						{
							"id": "relative-atomic-mass",
							"title": "Relative atomic mass: why chlorine is 35.5",
							"summary": "No atom can hold half a neutron, yet the periodic table says chlorine’s mass is 35.5. Mix chlorine’s two isotopes yourself and watch the average land on it.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"isotopes"
							],
							"stepCount": 8
						},
						{
							"id": "electron-shells",
							"title": "Electrons in shells: 2, 8, 8",
							"summary": "Neon glows quietly in shop signs and never reacts; sodium, with only one more electron, fizzes fiercely in water. Fill an atom’s shells yourself and see why one electron changes everything.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"atomic-and-mass-number"
							],
							"stepCount": 8
						},
						{
							"id": "ions",
							"title": "Ions: atoms that gain or lose electrons",
							"summary": "An ORS packet lists sodium as Na⁺ and chloride as Cl⁻. Take electrons away from atoms and add them on, and find out what those little charges mean.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"electron-shells"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "periodic-table",
					"num": "02",
					"title": "The Periodic Table",
					"color": "violet",
					"layer": "beginner",
					"lessons": [
						{
							"id": "building-the-table",
							"title": "Mendeleev’s gaps: building the periodic table",
							"summary": "In 1869 a chemistry teacher sorted 63 elements on cards, left empty spaces in his table, and described elements nobody had ever seen. Then they were found.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"elements-and-symbols",
								"relative-atomic-mass"
							],
							"stepCount": 8
						},
						{
							"id": "groups-and-periods",
							"title": "Groups and periods: reading the table",
							"summary": "Every element has an address, a row and a column. Read it right and it tells you how the atom’s electrons are arranged, without counting a single one.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"building-the-table",
								"electron-shells"
							],
							"stepCount": 8
						},
						{
							"id": "metals-and-non-metals",
							"title": "Metals and non-metals",
							"summary": "A pencil lead lights a bulb, but it is not a metal. Find out how chemists really tell metals from non-metals, and why most of the table is metal.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"groups-and-periods"
							],
							"stepCount": 8
						},
						{
							"id": "alkali-metals",
							"title": "Group 1: metals that explode in water",
							"summary": "Sodium is a metal you can cut with a butter knife, it floats on water, and it is kept under oil. Find out why group 1 metals are so wild, and why they get wilder down the group.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"groups-and-periods",
								"ions"
							],
							"stepCount": 8
						},
						{
							"id": "halogens",
							"title": "Group 17: the halogens",
							"summary": "A green gas, a red-brown liquid and a black solid all belong to one family. Find out what they share, and why the smallest one is the fiercest.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"groups-and-periods",
								"ions"
							],
							"stepCount": 8
						},
						{
							"id": "noble-gases",
							"title": "Group 18: the noble gases that won’t react",
							"summary": "Hydrogen is lighter than helium, so why are party balloons filled with helium? Meet the family of elements that almost never react, and find out why.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"groups-and-periods"
							],
							"stepCount": 8
						},
						{
							"id": "transition-metals",
							"title": "Transition metals: strong, coloured, useful",
							"summary": "Copper sulfate is bright blue, but table salt is white. Meet the big middle block of the periodic table, whose metals are hard, dense, colourful and great at speeding up reactions.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"metals-and-non-metals"
							],
							"stepCount": 8
						},
						{
							"id": "periodic-trends",
							"title": "Trends: size and reactivity across the table",
							"summary": "The most reactive metals sit in the bottom-left corner of the periodic table and the most reactive non-metal in the top-right. One idea, the size of the atom, explains both.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"alkali-metals",
								"halogens"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "bonding",
					"num": "03",
					"title": "Chemical Bonding",
					"color": "orange",
					"layer": "beginner",
					"lessons": [
						{
							"id": "why-atoms-bond",
							"title": "Why atoms bond: the full outer shell",
							"summary": "Almost every atom around you is joined to others, but the helium in a balloon never is. The outer shell explains both.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"noble-gases",
								"electron-shells"
							],
							"stepCount": 8
						},
						{
							"id": "ionic-bonding",
							"title": "Ionic bonding: giving and taking electrons",
							"summary": "A soft metal that fizzes in water and a poisonous green gas make the salt on your plate. Follow one electron to see how.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"why-atoms-bond",
								"ions"
							],
							"stepCount": 8
						},
						{
							"id": "ionic-formulas",
							"title": "Writing ionic formulas: balancing charges",
							"summary": "Salt is NaCl, but magnesium chloride is MgCl₂ and the coat on an aluminium pan is Al₂O₃. Balance the charges and every formula writes itself.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"ionic-bonding"
							],
							"stepCount": 7
						},
						{
							"id": "ionic-lattices",
							"title": "Giant ionic lattices: why salt is a cube",
							"summary": "Look at salt through a magnifier and every grain is a tiny cube. Stack the ions and you’ll see why, and why salt shatters instead of bending.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"ionic-bonding"
							],
							"stepCount": 8
						},
						{
							"id": "covalent-bonding",
							"title": "Covalent bonding: sharing electrons",
							"summary": "The air you breathe is mostly pairs of identical atoms. Neither can give an electron to the other, so how do they hold on? They share.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"why-atoms-bond"
							],
							"stepCount": 8
						},
						{
							"id": "dot-and-cross",
							"title": "Dot-and-cross diagrams",
							"summary": "A chlorine molecule has 34 electrons, but only 2 hold it together. Learn the quick drawing chemists use to show only the electrons that matter.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"covalent-bonding",
								"ionic-bonding"
							],
							"stepCount": 8
						},
						{
							"id": "simple-molecules",
							"title": "Simple molecules: why water boils at 100 °C",
							"summary": "Water’s bonds need over 2000 °C to break, yet a kettle boils it at 100 °C. Find out what boiling really pulls apart, and why LPG is a gas.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"covalent-bonding",
								"changes-of-state"
							],
							"stepCount": 8
						},
						{
							"id": "giant-covalent",
							"title": "Diamond, graphite and sand",
							"summary": "Pencil lead and a diamond are both pure carbon. One is soft enough to write with, the other cuts glass. The difference is how the atoms are joined.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"covalent-bonding"
							],
							"stepCount": 8
						},
						{
							"id": "metallic-bonding",
							"title": "Metallic bonding: a sea of electrons",
							"summary": "Silver can be beaten into varak thinner than paper, while a salt crystal shatters. One picture, ions in a sea of electrons, explains why metals bend, shine and conduct.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"why-atoms-bond",
								"metals-and-non-metals"
							],
							"stepCount": 8
						},
						{
							"id": "structure-and-properties",
							"title": "Structure decides properties",
							"summary": "Salt, sugar, sand and a steel spoon are each held together a different way. Learn to read a substance’s structure from how it melts and conducts.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"ionic-lattices",
								"simple-molecules",
								"giant-covalent",
								"metallic-bonding"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "reactions-and-equations",
					"num": "04",
					"title": "Reactions & Equations",
					"color": "blue",
					"layer": "beginner",
					"lessons": [
						{
							"id": "signs-of-a-reaction",
							"title": "Fizz, colour, heat: signs of a reaction",
							"summary": "You can’t see particles rearrange, so how do you know a reaction happened? Learn the five clues, and the test that turns a clue into proof.",
							"minutes": 7,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"physical-and-chemical-change"
							],
							"stepCount": 7
						},
						{
							"id": "word-equations",
							"title": "Word equations: reactants to products",
							"summary": "A gas flame uses something up and makes something new. Watch the atoms swap partners, then write the whole reaction in one line of words.",
							"minutes": 7,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"signs-of-a-reaction"
							],
							"stepCount": 7
						},
						{
							"id": "chemical-formulas",
							"title": "Formulas: what H₂O really says",
							"summary": "H₂O, CO₂, NaCl. Learn to read every letter, small number, big number and bracket in a formula, and count the atoms it describes.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"compounds-and-molecules",
								"ionic-formulas"
							],
							"stepCount": 8
						},
						{
							"id": "conservation-of-mass",
							"title": "Nothing is lost: conservation of mass",
							"summary": "A fizzing bottle seems to lose mass and burning magnesium gains it. Catch every atom and the scale tells the truth.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"word-equations",
								"atoms"
							],
							"stepCount": 8
						},
						{
							"id": "balancing-equations",
							"title": "Balancing equations",
							"summary": "Hydrogen burns to make water, but H₂ + O₂ → H₂O seems to lose an oxygen atom. Learn to fix it with whole molecules, and balance any equation step by step.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"chemical-formulas",
								"conservation-of-mass"
							],
							"stepCount": 8
						},
						{
							"id": "state-symbols",
							"title": "State symbols and ionic equations",
							"summary": "Pour one clear liquid into another and a white solid appears. Add (s), (l), (g) and (aq) to say which substance is which, then find the only ions that really reacted.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"balancing-equations",
								"ions"
							],
							"stepCount": 8
						},
						{
							"id": "combination-and-decomposition",
							"title": "Combination and decomposition",
							"summary": "Chuna for whitewash is made in two steps: heat breaks limestone apart, and water joins up with what is left. Learn to spot reactions that join and reactions that split.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"balancing-equations"
							],
							"stepCount": 8
						},
						{
							"id": "displacement-reactions",
							"title": "Displacement: the stronger metal wins",
							"summary": "Farmers never mix blue copper sulfate spray in an iron bucket. Find out why: a more reactive metal pushes a less reactive one out of its compound and takes its place.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"balancing-equations",
								"metals-and-non-metals"
							],
							"stepCount": 8
						},
						{
							"id": "oxidation-and-reduction",
							"title": "Oxidation and reduction: gaining and losing",
							"summary": "Heat shiny copper and it turns black and gets heavier. Discover oxidation and reduction, first as gaining and losing oxygen, then as losing and gaining electrons.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"displacement-reactions",
								"ions"
							],
							"stepCount": 8
						},
						{
							"id": "exothermic-and-endothermic",
							"title": "Reactions that heat up and cool down",
							"summary": "Quicklime and water get hot enough to burn you; citric acid and baking soda get cold. Find out where the heat goes, and why making bonds is what gives energy out.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"signs-of-a-reaction"
							],
							"stepCount": 7
						}
					]
				},
				{
					"id": "acids-bases-salts",
					"num": "05",
					"title": "Acids, Bases & Salts",
					"color": "teal",
					"layer": "beginner",
					"lessons": [
						{
							"id": "acids-and-bases-around-us",
							"title": "Lemons, soap and antacids: acids and bases",
							"summary": "Why is lemon juice sour, why does soap feel slippery, and how does an antacid stop that burning feeling after a spicy meal?",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"signs-of-a-reaction"
							],
							"stepCount": 7
						},
						{
							"id": "indicators",
							"title": "Indicators: litmus, turmeric and red cabbage",
							"summary": "A yellow haldi stain turns red when you scrub it with soap. Find out how a colour change tells an acid from a base.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"acids-and-bases-around-us"
							],
							"stepCount": 7
						},
						{
							"id": "ph-scale",
							"title": "The pH scale from 0 to 14",
							"summary": "Lemon juice is pH 2 and black coffee is pH 5. Is the lemon juice a little more acidic, or a thousand times more?",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"indicators",
								"ions"
							],
							"stepCount": 7
						},
						{
							"id": "neutralisation",
							"title": "Neutralisation: acid + base → salt + water",
							"summary": "Mix a burning acid with a burning alkali in the right amounts and you get salty water. Watch the ions that make it happen.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"ph-scale",
								"balancing-equations"
							],
							"stepCount": 7
						},
						{
							"id": "acids-and-metals",
							"title": "Acids with metals and carbonates",
							"summary": "Why does lemon pickle spoil in an iron kadai but keep for a year in a glass jar? Find the gas that fizzes when acids attack metals and marble.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"neutralisation",
								"displacement-reactions"
							],
							"stepCount": 8
						},
						{
							"id": "making-salts",
							"title": "Making a salt you can hold",
							"summary": "Turn a black powder and a colourless acid into sparkling blue crystals, and learn the three ways chemists make any salt.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"neutralisation",
								"separating-mixtures"
							],
							"stepCount": 7
						},
						{
							"id": "everyday-salts",
							"title": "Baking soda, washing soda and plaster of Paris",
							"summary": "Three white powders from the kitchen, the laundry and the hospital. Why does one make dhokla rise, one clean clothes and one set as hard as stone?",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"making-salts"
							],
							"stepCount": 8
						},
						{
							"id": "titration",
							"title": "Titration: finding exactly how much acid",
							"summary": "One drop too many and the answer is wrong. Use a burette and an indicator to find exactly how much alkali an acid needs.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"neutralisation"
							],
							"stepCount": 7
						},
						{
							"id": "tests-for-ions",
							"title": "Testing for gases and ions",
							"summary": "Three jars of white powder have lost their labels. Flames, sodium hydroxide, silver nitrate and barium chloride name every one, without a single taste.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"acids-and-metals",
								"state-symbols"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "metals-carbon-planet",
					"num": "06",
					"title": "Metals, Carbon & the Planet",
					"color": "pink",
					"layer": "beginner",
					"lessons": [
						{
							"id": "reactivity-series",
							"title": "The reactivity series",
							"summary": "Magnesium fizzes in acid, copper does nothing, and an iron nail turns copper-coloured in a blue solution. One ladder of metals explains all three.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"displacement-reactions",
								"acids-and-metals"
							],
							"stepCount": 8
						},
						{
							"id": "extracting-metals",
							"title": "Getting metals out of rock",
							"summary": "Aluminium is the most common metal in the ground, yet people were making iron 3000 years before they could make aluminium. The reactivity series explains why.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"reactivity-series",
								"oxidation-and-reduction"
							],
							"stepCount": 8
						},
						{
							"id": "rusting-and-corrosion",
							"title": "Rusting and how to stop it",
							"summary": "A new bicycle left out in the monsoon rusts in weeks, but Delhi’s iron pillar has stood for about 1600 years. Find out what iron needs to rust, and how paint, oil and zinc stop it.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"reactivity-series"
							],
							"stepCount": 8
						},
						{
							"id": "alloys",
							"title": "Alloys: why steel beats iron",
							"summary": "A ring of pure 24 carat gold bends out of shape, so jewellers use 22 carat. Mixing in a little of another metal makes a metal stronger, and the reason is in its layers of atoms.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"metallic-bonding"
							],
							"stepCount": 8
						},
						{
							"id": "carbon-compounds",
							"title": "Carbon: the element of life",
							"summary": "Carbon is only 0.02 % of the Earth’s crust, yet about 18 % of your body. Find out what lets one element build chains, rings and millions of compounds.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"covalent-bonding"
							],
							"stepCount": 8
						},
						{
							"id": "hydrocarbons",
							"title": "Hydrocarbons: alkanes and alkenes",
							"summary": "Ethane and ethene both have two carbons, yet one ripens mangoes and the other hardly reacts. One double bond makes the difference.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"carbon-compounds"
							],
							"stepCount": 8
						},
						{
							"id": "crude-oil-and-fuels",
							"title": "Crude oil, fractions and fuels",
							"summary": "LPG, petrol, diesel and road tar all come out of the same black, sticky liquid. See how one tall tower sorts it by boiling point.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"hydrocarbons",
								"separating-mixtures"
							],
							"stepCount": 8
						},
						{
							"id": "combustion",
							"title": "Burning: complete and incomplete combustion",
							"summary": "A blue gas flame cooks clean; a yellow one blackens the pan and can make a poison you can’t smell. Follow the atoms to see why.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"hydrocarbons",
								"exothermic-and-endothermic"
							],
							"stepCount": 8
						},
						{
							"id": "air-and-the-atmosphere",
							"title": "Air, the greenhouse effect and pollution",
							"summary": "Carbon dioxide is only 4 parts in every 10,000 of the air, yet it is warming the whole planet. Find out how, and what else burning puts into the air.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"combustion"
							],
							"stepCount": 7
						},
						{
							"id": "water-treatment",
							"title": "From river to tap: cleaning water",
							"summary": "River water is brown and full of germs, yet tap water is clear and safe. Follow it through four stages, and find out why clear water isn’t always clean.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"separating-mixtures",
								"tests-for-ions"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "mole-and-stoichiometry",
					"num": "07",
					"title": "The Mole & Stoichiometry",
					"color": "sand",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "counting-by-weighing",
							"title": "Counting atoms by weighing them",
							"summary": "Banks count coins without touching them, by weighing. Chemists count atoms the same way, using the relative atomic masses in the periodic table.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"relative-atomic-mass",
								"chemical-formulas"
							],
							"stepCount": 8
						},
						{
							"id": "the-mole",
							"title": "The mole: chemistry’s dozen",
							"summary": "Eggs come by the dozen and paper by the ream. Atoms come by the mole, a counting word for 602,000 billion billion things.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"counting-by-weighing"
							],
							"stepCount": 8
						},
						{
							"id": "molar-mass",
							"title": "Molar mass: grams per mole",
							"summary": "A gulp of water, 18 g, holds exactly one mole of molecules. Molar mass turns any mass on a scale into a count of particles.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-mole"
							],
							"stepCount": 8
						},
						{
							"id": "empirical-and-molecular-formulas",
							"title": "Empirical and molecular formulas",
							"summary": "A lab can tell you that glucose is 40% carbon by mass. Moles turn those percentages back into the formula C₆H₁₂O₆.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"molar-mass"
							],
							"stepCount": 8
						},
						{
							"id": "reacting-masses",
							"title": "Reacting masses from an equation",
							"summary": "Burn 1 kg of cooking gas and you make 2.75 kg of carbon dioxide. A balanced equation and molar masses tell you exactly how much.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"molar-mass",
								"balancing-equations"
							],
							"stepCount": 8
						},
						{
							"id": "limiting-reagent",
							"title": "The limiting reagent: running out first",
							"summary": "Mix equal masses of iron and sulfur and some sulfur is always left over. The reactant that runs out first decides how much you make.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"reacting-masses"
							],
							"stepCount": 8
						},
						{
							"id": "percentage-yield",
							"title": "Percentage yield and atom economy",
							"summary": "A lime kiln should make 560 kg of quicklime from a tonne of limestone, but it never quite does. Two percentages tell a chemist how well a reaction really works.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"reacting-masses"
							],
							"stepCount": 8
						},
						{
							"id": "molar-gas-volume",
							"title": "24 litres a mole: gas volumes",
							"summary": "A balloon of helium is far too light to weigh, but its size tells you how many atoms are inside. One mole of any gas fills 24 litres at room temperature.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-mole",
								"solids-liquids-gases"
							],
							"stepCount": 8
						},
						{
							"id": "concentration",
							"title": "Concentration and molarity",
							"summary": "Less sugar can taste sweeter. Concentration says how much is dissolved in each litre, and chemists count it in moles.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"molar-mass",
								"solutions-and-solubility"
							],
							"stepCount": 8
						},
						{
							"id": "titration-calculations",
							"title": "Titration calculations",
							"summary": "A vinegar bottle says 5% acid. One titration and three lines of working tell you whether the label is true.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"concentration",
								"titration"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "atomic-structure",
					"num": "08",
					"title": "Atomic Structure & Periodicity",
					"color": "green",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "line-spectra",
							"title": "Fingerprints of light: line spectra",
							"summary": "Every firework colour comes from one element, and every element glows in its own set of sharp lines. Those lines are the first clue to how electrons sit inside atoms.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electron-shells"
							],
							"stepCount": 8
						},
						{
							"id": "bohr-model",
							"title": "Bohr’s atom: energy levels",
							"summary": "Hydrogen’s four lines crowd closer and closer together, and a planet-like atom should collapse. Bohr’s energy levels explain both, and predict every line.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"line-spectra"
							],
							"stepCount": 8
						},
						{
							"id": "wave-particle-electron",
							"title": "Electrons as waves",
							"summary": "An electron microscope sees viruses that light can’t, because electrons travel as waves. Those waves explain Bohr’s orbits, and why nobody can follow an electron’s path.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"bohr-model"
							],
							"stepCount": 8
						},
						{
							"id": "orbitals",
							"title": "Orbitals: s, p and d clouds",
							"summary": "An electron has no path, but it does have favourite places. Take thousands of snapshots and they build a cloud with a shape, a sphere, a dumbbell or a clover, called an orbital.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"wave-particle-electron"
							],
							"stepCount": 8
						},
						{
							"id": "quantum-numbers",
							"title": "Quantum numbers: an electron’s address",
							"summary": "Every student in a hostel has a floor, a wing, a room and a bed. Every electron in an atom has an address of four quantum numbers, and no two electrons share one.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"orbitals"
							],
							"stepCount": 8
						},
						{
							"id": "electron-configuration",
							"title": "Filling orbitals: 1s² 2s² 2p⁶",
							"summary": "Shell 3 can hold 18 electrons, yet potassium’s 19th electron starts shell 4. Fill an atom’s orbitals one electron at a time and the whole periodic table falls out.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"quantum-numbers"
							],
							"stepCount": 8
						},
						{
							"id": "ionisation-energy",
							"title": "Ionisation energy: what it takes to pull one off",
							"summary": "Sodium gives up one electron for 496 kJ/mol, but the next costs 4562. Measure what it takes to pull electrons off atoms, and the shells and subshells show up as jumps and dips.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electron-configuration"
							],
							"stepCount": 8
						},
						{
							"id": "atomic-radius",
							"title": "Atomic and ionic radius",
							"summary": "A sodium atom is almost twice the size of a chlorine atom, yet in salt the chloride ion is the bigger one. The same tug of the nucleus explains both.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electron-configuration",
								"periodic-trends"
							],
							"stepCount": 8
						},
						{
							"id": "electronegativity",
							"title": "Electronegativity: who pulls harder",
							"summary": "In a covalent bond two atoms share a pair of electrons, like two teams on one rope. Electronegativity tells you which atom pulls harder, and by how much.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ionisation-energy",
								"atomic-radius"
							],
							"stepCount": 8
						},
						{
							"id": "period-3-trends",
							"title": "Period 3 from sodium to argon",
							"summary": "Eight neighbours in one row of the table run from a soft metal to a green gas. Follow the electrons from sodium to argon and every change, from melting point to the pH of the oxides, makes sense.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electronegativity"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "bonding-and-shapes",
					"num": "09",
					"title": "Bonding & Molecular Shape",
					"color": "violet",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "lewis-structures",
							"title": "Lewis structures and lone pairs",
							"summary": "A quick drawing that shows every outer electron in a molecule: which ones hold atoms together, and which sit alone as lone pairs.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"dot-and-cross",
								"electron-configuration"
							],
							"stepCount": 8
						},
						{
							"id": "dative-and-multiple-bonds",
							"title": "Double, triple and dative bonds",
							"summary": "Why carbon dioxide needs double bonds, why the nitrogen in air hardly reacts, and how one atom can give both electrons of a bond.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"lewis-structures"
							],
							"stepCount": 8
						},
						{
							"id": "resonance",
							"title": "Resonance: when one drawing isn’t enough",
							"summary": "Ozone’s two bonds are exactly the same length, yet no single Lewis structure can show that. The real molecule is a blend of drawings.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"dative-and-multiple-bonds"
							],
							"stepCount": 8
						},
						{
							"id": "vsepr-shapes",
							"title": "VSEPR: why water is bent",
							"summary": "Carbon dioxide is a straight line but water is bent. Count the electron pairs round the middle atom and you can predict any molecule’s shape.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"lewis-structures"
							],
							"stepCount": 8
						},
						{
							"id": "bond-polarity",
							"title": "Polar bonds and polar molecules",
							"summary": "A charged balloon bends a stream of water but hardly touches a stream of hexane. Lopsided bonds and molecular shape explain why.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electronegativity",
								"vsepr-shapes"
							],
							"stepCount": 8
						},
						{
							"id": "hybridisation",
							"title": "Hybrid orbitals: sp, sp², sp³",
							"summary": "Carbon has only two unpaired electrons and its p orbitals are at 90°, yet methane has four identical bonds at 109.5°. Mixing orbitals explains it.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"vsepr-shapes",
								"orbitals"
							],
							"stepCount": 8
						},
						{
							"id": "sigma-and-pi",
							"title": "Sigma and pi bonds",
							"summary": "A double bond is not two single bonds: a C=C is weaker than two C–C bonds. Head-on and sideways overlap of orbitals explain why.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"hybridisation"
							],
							"stepCount": 8
						},
						{
							"id": "intermolecular-forces",
							"title": "Forces between molecules",
							"summary": "Fluorine is a gas and iodine is a solid, yet neither molecule is polar. Weak, flickering pulls between molecules decide what boils, and when.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"bond-polarity"
							],
							"stepCount": 8
						},
						{
							"id": "hydrogen-bonding",
							"title": "Hydrogen bonds: why ice floats",
							"summary": "Most solids sink in their own liquid, and water should boil far below zero. Hydrogen bonds explain both, and keep lakes alive in winter.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"intermolecular-forces"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "states-and-solutions",
					"num": "10",
					"title": "States of Matter & Solutions",
					"color": "orange",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "gas-laws",
							"title": "Boyle, Charles and the gas laws",
							"summary": "A mole of gas fills 24 dm³ at RTP but only 22.4 dm³ at STP. Squeeze a syringe and warm a piston to find the rules behind both numbers.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"molar-gas-volume"
							],
							"stepCount": 10
						},
						{
							"id": "ideal-gas-equation",
							"title": "pV = nRT",
							"summary": "A lighter loses 0.24 g of gas that fills a 100 cm³ syringe. One equation tells you how many moles that is, and which gas was inside.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"gas-laws"
							],
							"stepCount": 9
						},
						{
							"id": "kinetic-theory",
							"title": "Kinetic theory: speed and temperature",
							"summary": "Ammonia and hydrogen chloride race down a glass tube and meet in a white ring. Where they meet tells you how temperature sets the speed of molecules.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ideal-gas-equation"
							],
							"stepCount": 8
						},
						{
							"id": "real-gases",
							"title": "Real gases: when the ideal breaks",
							"summary": "A CNG cylinder squeezed to 200 bar holds about 20 % more gas than pV = nRT allows. Find out why real molecules break the ideal gas rules, and when.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"kinetic-theory",
								"intermolecular-forces"
							],
							"stepCount": 9
						},
						{
							"id": "partial-pressures",
							"title": "Dalton’s law of partial pressures",
							"summary": "The air on top of Mount Everest is still 21 % oxygen, yet climbers gasp for breath. Each gas in a mixture pushes on its own, and the pushes add up.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ideal-gas-equation"
							],
							"stepCount": 8
						},
						{
							"id": "crystal-lattices",
							"title": "Crystals and unit cells",
							"summary": "X-rays show that copper’s atoms repeat in cubes 361 pm wide. Count the atoms that really belong to one cube, and you can work out how heavy a lump of copper is.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ionic-lattices",
								"metallic-bonding"
							],
							"stepCount": 8
						},
						{
							"id": "solubility-and-temperature",
							"title": "Solubility curves",
							"summary": "Dissolve 110 g of potassium nitrate in 100 g of hot water, let it cool, and crystals grow. One graph tells you exactly how many grams will appear.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"solutions-and-solubility",
								"intermolecular-forces"
							],
							"stepCount": 8
						},
						{
							"id": "vapour-pressure",
							"title": "Vapour pressure and Raoult’s law",
							"summary": "Put a glass of water and a glass of sugar water under one sealed dome, and the water slowly moves from one glass into the other. The push of escaping molecules explains why.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"kinetic-theory",
								"concentration"
							],
							"stepCount": 8
						},
						{
							"id": "colligative-properties",
							"title": "Salt on roads, sugar in syrup: colligative properties",
							"summary": "Salt melts ice on a road at −5 °C, and sugar syrup boils hotter than 100 °C. Both come from one idea, and it depends only on how many particles you dissolve.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"vapour-pressure"
							],
							"stepCount": 8
						},
						{
							"id": "osmosis",
							"title": "Osmotic pressure",
							"summary": "Raisins swell overnight in water, and salted cucumber slices sit in a puddle. Water moves through thin skins towards more dissolved particles, and it pushes surprisingly hard.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"colligative-properties"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "thermodynamics",
					"num": "11",
					"title": "Energetics & Thermodynamics",
					"color": "blue",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "enthalpy-change",
							"title": "Enthalpy change: ΔH",
							"summary": "A gas stove’s data book says −890 kJ/mol. Find out why heat coming out gets a minus sign, and what one number tells you about any amount of fuel.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"exothermic-and-endothermic",
								"the-mole"
							],
							"stepCount": 8
						},
						{
							"id": "calorimetry",
							"title": "Measuring ΔH with a coffee cup",
							"summary": "A polystyrene cup, a thermometer and two clear liquids. Turn a 6.8 °C rise into kJ per mole, and find out why your answer always comes out a little small.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"enthalpy-change"
							],
							"stepCount": 9
						},
						{
							"id": "hess-law",
							"title": "Hess’s law: the route doesn’t matter",
							"summary": "Nobody can burn carbon to pure carbon monoxide, yet its ΔH is in every data book. Walk two routes down an energy hill and find a ΔH you can never measure.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"enthalpy-change"
							],
							"stepCount": 9
						},
						{
							"id": "bond-enthalpy",
							"title": "Bond enthalpies: breaking costs, making pays",
							"summary": "Bonds don’t store energy that bursts out when they break. Pull molecules apart atom by atom, build new ones, and estimate the heat of a flame from a table of bonds.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"hess-law",
								"covalent-bonding"
							],
							"stepCount": 7
						},
						{
							"id": "formation-and-combustion",
							"title": "Enthalpies of formation and combustion",
							"summary": "India’s E20 petrol is one-fifth ethanol. With one short table of formation enthalpies you can work out the heat of burning ethanol, or of almost any reaction you like.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"hess-law"
							],
							"stepCount": 7
						},
						{
							"id": "lattice-energy",
							"title": "Lattice energy and the Born–Haber cycle",
							"summary": "Turning sodium into an ion costs energy, yet sodium and chlorine make salt with a burst of heat. Climb a Hess’s law cycle and find the hidden payment that holds every salt crystal together.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"hess-law",
								"ionic-lattices",
								"ionisation-energy"
							],
							"stepCount": 8
						},
						{
							"id": "entropy",
							"title": "Entropy: why things spread out",
							"summary": "An instant cold pack takes in heat, yet it works all by itself. Count the ways particles can be arranged and find the second thing, besides energy, that decides what happens.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"enthalpy-change"
							],
							"stepCount": 8
						},
						{
							"id": "gibbs-free-energy",
							"title": "Gibbs free energy: will it go?",
							"summary": "Limestone sits on a shelf for ever, yet in a kiln it turns into chuna. One number, ΔG = ΔH − TΔS, tells you whether a reaction will go, and at what temperature it starts.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"entropy"
							],
							"stepCount": 8
						},
						{
							"id": "first-law",
							"title": "Internal energy and the first law",
							"summary": "Burn methane in open air and in a sealed steel bomb and you get slightly different amounts of heat. Follow heat and work in and out of a gas, and find out what ΔH really measures.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"calorimetry"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "kinetics-and-equilibrium",
					"num": "12",
					"title": "Kinetics & Equilibrium",
					"color": "teal",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "rate-of-reaction",
							"title": "How fast? Measuring the rate",
							"summary": "Drop marble chips into acid and it fizzes, fast at first and then slower and slower. Learn to measure how fast a reaction goes, at any moment.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"signs-of-a-reaction",
								"concentration"
							],
							"stepCount": 9
						},
						{
							"id": "collision-theory",
							"title": "Collision theory: hit hard, hit right",
							"summary": "Air hits a match head billions of times a second, yet nothing happens until you strike it. Find out the two hurdles every collision must clear before particles react.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"rate-of-reaction",
								"kinetic-theory"
							],
							"stepCount": 8
						},
						{
							"id": "factors-affecting-rate",
							"title": "Heat, crush, concentrate: speeding reactions up",
							"summary": "Powder the marble, strengthen the acid or warm it up, and the fizzing speeds up. Use collision theory to see exactly why each one works, and why heat works best.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"collision-theory"
							],
							"stepCount": 8
						},
						{
							"id": "catalysts",
							"title": "Catalysts: a shortcut over the hill",
							"summary": "A pinch of black powder makes hydrogen peroxide froth with oxygen, and is all still there afterwards. See how a catalyst opens a lower road over the energy hill.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"collision-theory"
							],
							"stepCount": 8
						},
						{
							"id": "rate-equations",
							"title": "Rate equations and order",
							"summary": "Double the iodide and the iodine clock runs twice as fast; double the acid and nothing changes, even though both are in the equation. Find out how chemists measure what really controls a rate.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"rate-of-reaction"
							],
							"stepCount": 8
						},
						{
							"id": "half-life-kinetics",
							"title": "First-order reactions and half-life",
							"summary": "Hydrogen peroxide breaking down on a catalyst halves every 10 minutes, whether you start with a lot or a little. See why first-order reactions have a half-life that never changes.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"rate-equations"
							],
							"stepCount": 8
						},
						{
							"id": "arrhenius-equation",
							"title": "The Arrhenius equation",
							"summary": "A pressure cooker cooks dal in less than half the time, but not in a quarter of it. One equation says exactly how a rate constant grows with temperature, and lets you find the height of the energy hill from two measurements.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"factors-affecting-rate",
								"rate-equations"
							],
							"stepCount": 8
						},
						{
							"id": "reaction-mechanisms",
							"title": "Mechanisms and the slow step",
							"summary": "Carbon monoxide is in the equation, yet adding more of it does nothing to the rate. The reason is that the reaction happens in two steps, and only the slow one counts.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"rate-equations"
							],
							"stepCount": 8
						},
						{
							"id": "dynamic-equilibrium",
							"title": "Dynamic equilibrium: both ways at once",
							"summary": "In a sealed bottle the water level stops falling, yet water never stops evaporating. Discover the busy balance hiding behind “nothing is happening”.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"rate-of-reaction"
							],
							"stepCount": 8
						},
						{
							"id": "equilibrium-constant",
							"title": "The equilibrium constant K",
							"summary": "Three flasks of hydrogen and iodine settle into three different mixtures, yet one number comes out the same every time. Find that number, Kc, and use it to tell which way a reaction will go.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"dynamic-equilibrium",
								"concentration"
							],
							"stepCount": 8
						},
						{
							"id": "le-chatelier",
							"title": "Le Chatelier: push and it pushes back",
							"summary": "The same sealed tube of brown gas turns pale in ice and dark brown in hot water. Learn the one principle that predicts how any equilibrium responds when you change it.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"equilibrium-constant"
							],
							"stepCount": 8
						},
						{
							"id": "haber-process",
							"title": "Making ammonia: the Haber process",
							"summary": "Air is mostly nitrogen, yet crops starve for it. See how one reaction at 450 °C and 200 atm feeds half the world, and why those are not the conditions that give the most ammonia.",
							"minutes": 11,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"le-chatelier",
								"catalysts"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "ionic-and-electrochemistry",
					"num": "13",
					"title": "Ionic Equilibria & Electrochemistry",
					"color": "pink",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "bronsted-lowry",
							"title": "Acids give protons: Brønsted–Lowry",
							"summary": "Two gases meet in a dry glass tube and make a white ring of smoke. There is no water, yet it is an acid–base reaction, once you follow the proton.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ph-scale",
								"dynamic-equilibrium"
							],
							"stepCount": 8
						},
						{
							"id": "strong-and-weak-acids",
							"title": "Strong and weak acids: Ka",
							"summary": "Two acids at the same concentration fizz at very different speeds. Count how many molecules actually give their proton away, and one number, Ka, tells you which acid is strong.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"bronsted-lowry",
								"equilibrium-constant"
							],
							"stepCount": 8
						},
						{
							"id": "ph-calculations",
							"title": "Calculating pH",
							"summary": "Lemon juice is pH 2 and tomato juice is pH 4, but lemon juice is not twice as acidic. It has a hundred times more H⁺, and a logarithm explains why.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"strong-and-weak-acids"
							],
							"stepCount": 8
						},
						{
							"id": "buffers",
							"title": "Buffers: how blood holds pH 7.4",
							"summary": "A drop of acid crashes the pH of water from 7 to 3, but the same drop in a buffer moves it by 0.01. Two stores of particles, and one log equation, explain how your blood stays at 7.4.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"ph-calculations"
							],
							"stepCount": 8
						},
						{
							"id": "solubility-product",
							"title": "Solubility product Ksp",
							"summary": "Two clear liquids make a white cloud the moment they mix. An equilibrium constant, Ksp, says how much of an “insoluble” salt really dissolves and exactly when a precipitate must appear.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"equilibrium-constant",
								"solubility-and-temperature"
							],
							"stepCount": 8
						},
						{
							"id": "oxidation-numbers",
							"title": "Oxidation numbers",
							"summary": "When methane burns on a gas stove, no ions form, yet carbon is oxidised. Oxidation numbers keep track of electrons even when atoms only share them.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"oxidation-and-reduction"
							],
							"stepCount": 9
						},
						{
							"id": "balancing-redox",
							"title": "Balancing redox with half-equations",
							"summary": "Copper wire in silver nitrate grows silver crystals. Splitting the reaction into an electron-losing half and an electron-gaining half balances even the hardest redox equations.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"oxidation-numbers"
							],
							"stepCount": 8
						},
						{
							"id": "galvanic-cells",
							"title": "Galvanic cells: electricity from a reaction",
							"summary": "Zinc in copper sulfate only gets warm. Put the two halves in separate beakers, join them with a wire, and the same reaction pushes a current.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"balancing-redox",
								"reactivity-series"
							],
							"stepCount": 8
						},
						{
							"id": "electrode-potentials",
							"title": "Electrode potentials and E°cell",
							"summary": "A voltmeter always needs two connections, so how can one half-cell have a voltage? Measure every half-cell against one reference and predict any cell’s voltage before you build it.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"galvanic-cells"
							],
							"stepCount": 8
						},
						{
							"id": "electrolysis",
							"title": "Electrolysis: splitting with electricity",
							"summary": "A galvanic cell turns a reaction into electricity. Electrolysis runs the other way, electricity forcing a reaction that plates spoons with silver and makes chlorine from salt water, and Faraday’s constant says exactly how much.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"galvanic-cells",
								"ions"
							],
							"stepCount": 8
						},
						{
							"id": "batteries-and-fuel-cells",
							"title": "Batteries and fuel cells",
							"summary": "An AA cell gives 1.5 V, a phone battery 3.7 V and a car battery 12 V. Electrode potentials explain each one, why some recharge, and how a fuel cell runs on hydrogen.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"electrode-potentials"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "organic-foundations",
					"num": "14",
					"title": "Organic Chemistry Foundations",
					"color": "sand",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "drawing-organic-molecules",
							"title": "Drawing organic molecules: skeletal formulas",
							"summary": "Chemists draw the gas in an LPG cylinder as three lines in a zigzag. Learn to see every carbon and hydrogen atom hiding in that drawing.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"hydrocarbons",
								"lewis-structures"
							],
							"stepCount": 8
						},
						{
							"id": "naming-organic-compounds",
							"title": "IUPAC names: but-2-ene and friends",
							"summary": "A name like but-2-ene is a set of drawing instructions. Learn to read each piece and draw exactly one molecule from it.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"drawing-organic-molecules"
							],
							"stepCount": 8
						},
						{
							"id": "functional-groups",
							"title": "Functional groups: the part that reacts",
							"summary": "Ethane is a gas, ethanol cleans your hands and ethanoic acid makes vinegar sour, all with the same two carbons. The difference is one small group of atoms.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"naming-organic-compounds"
							],
							"stepCount": 8
						},
						{
							"id": "structural-isomers",
							"title": "Same formula, different molecule",
							"summary": "Butane and isobutane are both C4H10, yet one boils at −0.5 °C and the other at −12 °C. Meet isomers, and learn to find every one without counting any twice.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"naming-organic-compounds"
							],
							"stepCount": 8
						},
						{
							"id": "stereoisomers",
							"title": "Cis–trans and mirror-image molecules",
							"summary": "Pudina and shahi jeera owe their smells to the same molecule, carvone, with the same bonds in the same order. The difference is which way it faces in space.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"structural-isomers",
								"sigma-and-pi"
							],
							"stepCount": 8
						},
						{
							"id": "curly-arrows",
							"title": "Curly arrows: drawing how bonds break",
							"summary": "Sunlight splits chlorine one way and water splits hydrogen chloride another. One small arrow shows exactly where the electrons go.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"functional-groups",
								"bond-polarity"
							],
							"stepCount": 8
						},
						{
							"id": "alkanes-and-radicals",
							"title": "Alkanes and free-radical substitution",
							"summary": "Methane and chlorine can sit together in the dark for days, yet react within minutes in sunlight. Follow the radicals that light sets loose.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"curly-arrows"
							],
							"stepCount": 9
						},
						{
							"id": "alkenes-and-addition",
							"title": "Alkenes and addition reactions",
							"summary": "Orange bromine water turns colourless the moment it meets an alkene. Follow two curly arrows to see the double bond open up and grab both bromine atoms.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"curly-arrows",
								"sigma-and-pi"
							],
							"stepCount": 8
						},
						{
							"id": "haloalkanes",
							"title": "Haloalkanes: SN1 and SN2",
							"summary": "Three almost identical liquids drop their silver precipitates at very different speeds. The answer is the weakest bond, and the way the molecule lets it go.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"curly-arrows",
								"reaction-mechanisms"
							],
							"stepCount": 8
						},
						{
							"id": "alcohols",
							"title": "Alcohols: from ethanol to oxidation",
							"summary": "An orange crystal turns green when a driver who has been drinking breathes on it. Count oxidation numbers to see what happens to the ethanol, and why some alcohols refuse to change.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"functional-groups",
								"oxidation-numbers"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "inorganic",
					"num": "15",
					"title": "Inorganic Chemistry",
					"color": "green",
					"layer": "advanced",
					"lessons": [
						{
							"id": "s-block",
							"title": "The s-block: groups 1 and 2",
							"summary": "Sodium has to be kept under oil, but the magnesium next door sits in a drawer in open air. Two columns of the table, and one idea about outer electrons, explain the difference.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"alkali-metals",
								"ionisation-energy"
							],
							"stepCount": 8
						},
						{
							"id": "p-block",
							"title": "The p-block: boron to the noble gases",
							"summary": "One column of the table runs from diamond to the soft lead in solder. The p-block shows how filling p orbitals turns non-metals into metals, and why lead prefers 2+ to 4+.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"period-3-trends"
							],
							"stepCount": 8
						},
						{
							"id": "nitrogen-and-sulfur",
							"title": "Nitrogen, sulfur and their acids",
							"summary": "The air is 78% nitrogen, yet farmers buy nitrogen in sacks. Follow nitrogen and sulfur up a ladder of oxidation numbers to the two acids industry makes most.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"p-block",
								"haber-process"
							],
							"stepCount": 8
						},
						{
							"id": "d-block",
							"title": "The d-block: why transition metals are special",
							"summary": "Iron makes two different chlorides, vanadium shows four colours in one test tube, and zinc stays stubbornly colourless. The 3d and 4s electrons explain all three.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"transition-metals",
								"electron-configuration"
							],
							"stepCount": 8
						},
						{
							"id": "coordination-compounds",
							"title": "Coordination compounds and ligands",
							"summary": "Pour ammonia into pale blue copper sulfate and it turns a deep, inky blue. Inside is a copper ion holding four ammonia molecules by their lone pairs: a coordination compound.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"d-block",
								"dative-and-multiple-bonds"
							],
							"stepCount": 8
						},
						{
							"id": "naming-complexes",
							"title": "Naming complexes and their isomers",
							"summary": "Two cobalt compounds share one formula, yet one is green and the other violet. Learn to name complexes so nobody mixes them up, and find every way the same ligands can be arranged.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"coordination-compounds"
							],
							"stepCount": 8
						},
						{
							"id": "crystal-field-theory",
							"title": "Crystal field theory: why complexes are coloured",
							"summary": "The same copper ion is pale blue in water, deep blue in ammonia and yellow-green in chloride. See how ligands split the d orbitals, and how that gap picks the colour and the magnetism.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"coordination-compounds",
								"orbitals"
							],
							"stepCount": 8
						},
						{
							"id": "f-block",
							"title": "Lanthanides and actinides",
							"summary": "The black sand on some Kerala beaches holds a dozen metals so alike that chemists took a century to separate them. Meet the f-block, where electrons fill orbitals buried deep inside the atom.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"d-block"
							],
							"stepCount": 9
						},
						{
							"id": "metallurgy",
							"title": "Metallurgy: ores, Ellingham and refining",
							"summary": "Carbon pulls iron out of its ore, but not aluminium. One graph of Gibbs energy against temperature predicts which reducing agent works, and above what temperature.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"extracting-metals",
								"gibbs-free-energy"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "organic-reactions",
					"num": "16",
					"title": "Organic Reactions & Synthesis",
					"color": "violet",
					"layer": "advanced",
					"lessons": [
						{
							"id": "aldehydes-and-ketones",
							"title": "Aldehydes and ketones",
							"summary": "Two colourless liquids share the formula C₃H₆O, yet only one turns a test tube into a silver mirror. The difference is where one C=O sits.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"alcohols"
							],
							"stepCount": 8
						},
						{
							"id": "nucleophilic-addition",
							"title": "Nucleophilic addition to C=O",
							"summary": "Ethene grabs bromine but ignores cyanide; ethanal does the opposite. One polar double bond explains why, in two curly arrows.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"aldehydes-and-ketones",
								"curly-arrows"
							],
							"stepCount": 8
						},
						{
							"id": "carboxylic-acids",
							"title": "Carboxylic acids",
							"summary": "Ethanol and vinegar both carry an O–H, yet only vinegar is sour. Put a C=O next to the O–H and the hydrogen lets go about a hundred billion times more easily.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"aldehydes-and-ketones",
								"strong-and-weak-acids"
							],
							"stepCount": 8
						},
						{
							"id": "esters",
							"title": "Esters: the smell of fruit",
							"summary": "Warm the acid that makes rancid butter smell with a little alcohol, and the tube smells of pineapple. Two molecules join, a water molecule leaves, and a heavy-oxygen experiment shows exactly which one.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"carboxylic-acids"
							],
							"stepCount": 8
						},
						{
							"id": "amines-and-amides",
							"title": "Amines and amides",
							"summary": "Old fish smells because of an amine, and a squeeze of lemon makes the smell vanish. Amines are bases; join one to an acid and you get the amide link that holds proteins together.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"carboxylic-acids"
							],
							"stepCount": 8
						},
						{
							"id": "benzene",
							"title": "Benzene and aromaticity",
							"summary": "Cyclohexene wipes out the orange of bromine water in seconds. Benzene, drawn with three double bonds, doesn’t react at all. A ring of shared electrons explains why.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"resonance",
								"alkenes-and-addition"
							],
							"stepCount": 8
						},
						{
							"id": "electrophilic-substitution",
							"title": "Electrophilic substitution on benzene",
							"summary": "Benzene ignores bromine until a pinch of iron goes in. Then a hydrogen on the ring is swapped for bromine in two steps, and the same two steps make dyes, medicines and plastics.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"benzene"
							],
							"stepCount": 8
						},
						{
							"id": "polymers",
							"title": "Polymers: addition and condensation",
							"summary": "A carry bag is made from nothing but ethene, a gas. Polyester shirts and nylon ropes are made a different way. Two ways of joining small molecules into giant chains.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"alkenes-and-addition",
								"esters",
								"amines-and-amides"
							],
							"stepCount": 8
						},
						{
							"id": "synthesis-routes",
							"title": "Planning a synthesis",
							"summary": "Curd is sour because of lactic acid. Can you make it from ethanol, which is one carbon short? Plan the route backwards, then see how yields shrink with every step.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"electrophilic-substitution",
								"nucleophilic-addition",
								"haloalkanes"
							],
							"stepCount": 8
						}
					]
				},
				{
					"id": "biomolecules-and-analysis",
					"num": "17",
					"title": "Biomolecules & Analysis",
					"color": "orange",
					"layer": "advanced",
					"lessons": [
						{
							"id": "carbohydrates",
							"title": "Carbohydrates: sugars and starch",
							"summary": "Chew plain rice for a minute and it turns sweet. Rice, sugar and cotton are all built from one small sugar, glucose, joined in different ways.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"functional-groups",
								"stereoisomers"
							],
							"stepCount": 9
						},
						{
							"id": "amino-acids-and-proteins",
							"title": "Amino acids and proteins",
							"summary": "Boil an egg and the runny white sets solid for ever. Twenty small molecules, chained and folded, explain why.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"amines-and-amides",
								"hydrogen-bonding"
							],
							"stepCount": 9
						},
						{
							"id": "enzymes",
							"title": "Enzymes: nature’s catalysts",
							"summary": "Raw potato makes hydrogen peroxide froth; boiled potato does nothing. Meet the folded proteins that speed up reactions, and the heat that ruins them.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"amino-acids-and-proteins",
								"catalysts"
							],
							"stepCount": 9
						},
						{
							"id": "nucleic-acids",
							"title": "DNA: the chemistry of the double helix",
							"summary": "A DNA sample is 30% adenine. Without measuring anything else you can say how much guanine it holds, because of how the two strands hold hands.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"hydrogen-bonding",
								"amino-acids-and-proteins"
							],
							"stepCount": 9
						},
						{
							"id": "fats-and-soaps",
							"title": "Fats, soaps and detergents",
							"summary": "Water alone slides off an oily plate, yet a drop of soap lifts the oil away. Fats are esters, soap is what you get when you split them, and its two-faced molecules do the cleaning.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"esters",
								"intermolecular-forces"
							],
							"stepCount": 9
						},
						{
							"id": "mass-spectrometry",
							"title": "Mass spectrometry: weighing molecules",
							"summary": "A drop too small to see is enough to name a chemical. Turn its molecules into ions, bend them with a magnet, and the heavier ones turn less: the pattern of peaks is a fingerprint.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"isotopes",
								"molar-mass"
							],
							"stepCount": 8
						},
						{
							"id": "infrared-spectroscopy",
							"title": "Infrared: bonds that wobble",
							"summary": "Every bond in a molecule wobbles like a spring and soaks up infrared light at its own rate. Read the dips and you can tell an alcohol from an acid from nail-polish remover.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"functional-groups"
							],
							"stepCount": 8
						},
						{
							"id": "nmr-spectroscopy",
							"title": "NMR: listening to hydrogen atoms",
							"summary": "Two bottles hold molecules with the same atoms and the same bonds. Put them in a strong magnet, tune in with radio waves, and every hydrogen atom tells you who its neighbours are.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"infrared-spectroscopy"
							],
							"stepCount": 9
						},
						{
							"id": "chemistry-in-medicine",
							"title": "Drugs: from willow bark to aspirin",
							"summary": "People chewed willow bark for pain for thousands of years. Chemists found the molecule that works, changed one group to make it gentler, and gave the world aspirin.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"esters",
								"synthesis-routes"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "modern-chemistry",
					"num": "18",
					"title": "Quantum, Nuclear & Modern Chemistry",
					"color": "blue",
					"layer": "advanced",
					"lessons": [
						{
							"id": "schrodinger-atom",
							"title": "The Schrödinger atom: orbitals as waves",
							"summary": "Bohr drew the electron on a neat circle, but it turns up as a fuzzy cloud. Treat it as a trapped wave and the cloud, its shape and its nodes all follow.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"orbitals",
								"quantum-numbers"
							],
							"stepCount": 8
						},
						{
							"id": "molecular-orbitals",
							"title": "Molecular orbitals: why O₂ is magnetic",
							"summary": "Pour liquid oxygen past a magnet and it sticks; liquid nitrogen falls straight through. Let the atoms’ electron waves add and cancel, and the reason appears.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"schrodinger-atom",
								"sigma-and-pi"
							],
							"stepCount": 8
						},
						{
							"id": "band-theory",
							"title": "Bands: metals, insulators and semiconductors",
							"summary": "Copper carries a current, glass carries none, and silicon carries a little that grows as it warms. Join billions of atoms’ orbitals into bands and all three make sense.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"molecular-orbitals",
								"metallic-bonding"
							],
							"stepCount": 8
						},
						{
							"id": "colour-and-light",
							"title": "Why things have colour",
							"summary": "White light goes into copper sulfate solution and blue-green light comes out. Find out where the other colours went, and why some ions are coloured and others not.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"crystal-field-theory",
								"line-spectra"
							],
							"stepCount": 8
						},
						{
							"id": "radioactivity",
							"title": "Radioactive decay: alpha, beta, gamma",
							"summary": "A smoke alarm holds a speck of americium that is slowly turning into neptunium. See how a nucleus can change element, and balance the nuclear equations that track it.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"isotopes"
							],
							"stepCount": 8
						},
						{
							"id": "nuclear-half-life",
							"title": "Half-life and carbon dating",
							"summary": "Charcoal from a Harappan hearth still gives a few carbon-14 clicks a minute. Count them, and you can tell how many thousand years ago the fire burned.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"radioactivity",
								"half-life-kinetics"
							],
							"stepCount": 9
						},
						{
							"id": "fission-and-fusion",
							"title": "Fission and fusion",
							"summary": "Split every uranium-235 nucleus in one gram and you get as much heat as burning 2.5 tonnes of coal. Weigh the products and find where that energy comes from.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"radioactivity"
							],
							"stepCount": 9
						},
						{
							"id": "nanomaterials",
							"title": "Nanomaterials, graphene and buckyballs",
							"summary": "Gold is yellow, yet gold particles 20 nanometres across are ruby red. Shrink a material far enough and its surface takes over, and carbon turns into sheets, tubes and footballs.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"giant-covalent",
								"band-theory"
							],
							"stepCount": 8
						},
						{
							"id": "green-chemistry",
							"title": "Green chemistry: less waste by design",
							"summary": "Making 1 kg of a medicine can leave 100 kg of waste. Learn to measure waste with atom economy and the E-factor, and see how catalysts and better routes design it away.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"percentage-yield",
								"catalysts"
							],
							"stepCount": 8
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
			"summary": "Rising cakes, sour curd and salty ice."
		},
		{
			"id": "home",
			"title": "At home",
			"summary": "Rusty gates, hard water, soap and bleach."
		},
		{
			"id": "body",
			"title": "Your body",
			"summary": "Antacids, blood pH and strong teeth."
		},
		{
			"id": "planet",
			"title": "The planet",
			"summary": "Acid rain, the ozone hole and a souring sea."
		},
		{
			"id": "industry",
			"title": "Industry",
			"summary": "Fertiliser, cement and steel."
		},
		{
			"id": "tech",
			"title": "Tech",
			"summary": "Airbags, batteries and fireworks."
		},
		{
			"id": "ideas",
			"title": "Big ideas",
			"summary": "The laws behind every reaction, cleared of common mix-ups."
		}
	],
	"cases": [
		{
			"category": "kitchen",
			"uses": [
				"molar-gas-volume",
				"reacting-masses"
			],
			"lesson": {
				"id": "baking-soda-cake",
				"title": "Why a cake rises",
				"summary": "One teaspoon of baking soda puffs up a whole cake. Count the carbon dioxide it makes, and see why buttermilk doubles it.",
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
				"ph-scale",
				"acids-and-bases-around-us"
			],
			"lesson": {
				"id": "curd-setting",
				"title": "How milk turns into curd",
				"summary": "Stir a spoon of curd into warm milk and by morning the whole pot has set. Bacteria make an acid, the pH falls, and the milk protein clumps.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "kitchen",
			"uses": [
				"indicators",
				"ph-scale"
			],
			"lesson": {
				"id": "turmeric-stain",
				"title": "The haldi stain that turns red with soap",
				"summary": "A yellow turmeric stain turns red-brown the moment soap touches it. Turmeric is a pH indicator with a switch at about pH 8.6, and soap is past it.",
				"minutes": 5,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "kitchen",
			"uses": [
				"colligative-properties",
				"changes-of-state"
			],
			"lesson": {
				"id": "salt-and-ice-kulfi",
				"title": "Making kulfi colder with salt",
				"summary": "Ice on its own can’t freeze kulfi, but ice with a few handfuls of salt can. The salt makes the ice melt, and melting pulls heat out of everything around it.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "home",
			"uses": [
				"rusting-and-corrosion",
				"conservation-of-mass"
			],
			"lesson": {
				"id": "rusty-gate",
				"title": "Why an iron gate rusts (and gets heavier)",
				"summary": "After a few monsoons an iron gate is crusted with orange rust. It looks as if the iron is being eaten away, yet the rust weighs more than the iron it came from.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 6
			}
		},
		{
			"category": "home",
			"uses": [
				"neutralisation",
				"acids-and-metals"
			],
			"lesson": {
				"id": "tamarind-brass",
				"title": "How tamarind cleans a brass lamp",
				"summary": "Rub a dull brown brass lamp with tamarind and it shines gold again. The acid in tamarind neutralises the copper oxide on the surface and leaves the brass alone.",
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
				"fats-and-soaps",
				"tests-for-ions"
			],
			"lesson": {
				"id": "hard-water-soap",
				"title": "Why soap won’t lather in hard water",
				"summary": "In borewell water, soap turns into grey scum before it makes any foam. Find the calcium ions to blame, and work out how many grams of soap each litre wastes.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "home",
			"uses": [
				"exothermic-and-endothermic",
				"enthalpy-change"
			],
			"lesson": {
				"id": "hand-warmer",
				"title": "A hand warmer that runs on rust",
				"summary": "Tear open a hand warmer and it stays warm for hours, with no battery and no flame. Inside, 20 g of iron is rusting on purpose. Work out how much heat it gives.",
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
				"neutralisation",
				"reacting-masses"
			],
			"lesson": {
				"id": "antacid-tablet",
				"title": "How an antacid settles your stomach",
				"summary": "One 500 mg chalky tablet eases heartburn. A balanced equation and a few molar masses tell you how much stomach acid it can cancel: more than a cupful.",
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
				"buffers",
				"ph-calculations"
			],
			"lesson": {
				"id": "blood-buffer",
				"title": "Why your blood stays at pH 7.4",
				"summary": "A blood test gives two numbers: hydrogencarbonate and carbon dioxide. Put them in the buffer equation and out comes 7.40, and the reason you pant after a sprint.",
				"minutes": 7,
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
				"ions",
				"ph-scale"
			],
			"lesson": {
				"id": "fluoride-toothpaste",
				"title": "What fluoride does for your teeth",
				"summary": "After every sweet, acid eats at your teeth. A few fluoride ions from toothpaste swap into the enamel and make it hold out against ten times more acid.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "body",
			"uses": [
				"partial-pressures",
				"ideal-gas-equation"
			],
			"lesson": {
				"id": "mountain-air",
				"title": "Why it is hard to breathe in Leh",
				"summary": "Fly from Mumbai to Leh and climbing a flight of stairs leaves you gasping. The air is still 21 % oxygen, but each breath holds about a third less of it.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "planet",
			"uses": [
				"ph-scale",
				"acids-and-bases-around-us"
			],
			"lesson": {
				"id": "ocean-acidification",
				"title": "A sea that is turning sour",
				"summary": "The sea’s pH has slipped from about 8.2 to about 8.1. That sounds tiny. Work out how many more hydrogen ions it means, and why shellfish care.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "planet",
			"uses": [
				"reacting-masses",
				"balancing-equations"
			],
			"lesson": {
				"id": "acid-rain",
				"title": "Where acid rain comes from",
				"summary": "Coal holds a little sulfur. Follow it from 1 tonne of coal up a power-station chimney and down as sulfuric acid in the rain, and see how much a scrubber can stop.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "planet",
			"uses": [
				"alkanes-and-radicals",
				"catalysts"
			],
			"lesson": {
				"id": "ozone-hole",
				"title": "How one chlorine atom wrecks the ozone",
				"summary": "High above Antarctica, a few chlorine atoms tear a hole in the ozone layer every spring. Follow one chlorine radical round its loop and count how much ozone it destroys.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "planet",
			"uses": [
				"reacting-masses",
				"combustion"
			],
			"lesson": {
				"id": "petrol-co2",
				"title": "A litre of petrol makes 2.3 kg of CO₂",
				"summary": "A litre of petrol weighs 0.74 kg, yet burning it puts about 2.3 kg of carbon dioxide into the air. Work it out from the equation, and find where the extra mass comes from.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "planet",
			"uses": [
				"nuclear-half-life",
				"radioactivity"
			],
			"lesson": {
				"id": "carbon-dating",
				"title": "How old is this bone?",
				"summary": "An animal bone lies in a cave beside stone tools. Its carbon gives only 1.75 carbon-14 clicks a minute. Count the halvings to find when the animal died, and see why one speck of modern carbon spoils the answer.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "industry",
			"uses": [
				"haber-process",
				"le-chatelier"
			],
			"lesson": {
				"id": "haber-fertiliser",
				"title": "Bread from air: making fertiliser",
				"summary": "About half the food on Earth grows with nitrogen pulled from the air. Follow one 45 kg bag of urea back to the hydrogen it needs, and the carbon dioxide that hydrogen costs.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "industry",
			"uses": [
				"combination-and-decomposition",
				"reacting-masses"
			],
			"lesson": {
				"id": "cement-co2",
				"title": "Why cement is a big CO₂ source",
				"summary": "Making cement gives off carbon dioxide even before any fuel is burned. One balanced equation shows that 44 % of every tonne of limestone leaves the kiln as gas.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "industry",
			"uses": [
				"extracting-metals",
				"reacting-masses"
			],
			"lesson": {
				"id": "blast-furnace",
				"title": "Making iron in a blast furnace",
				"summary": "A blast furnace turns rusty-red rock into molten iron. Work out how much iron oxide and carbon monoxide one tonne of iron needs, and what happens to the rock.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "industry",
			"uses": [
				"percentage-yield",
				"esters"
			],
			"lesson": {
				"id": "aspirin-yield",
				"title": "Making aspirin: how much do you really get?",
				"summary": "A student turns 2.0 g of salicylic acid into aspirin and collects 1.9 g of crystals. Work out the most they could have made, their percentage yield, and where the rest went.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "tech",
			"uses": [
				"molar-gas-volume",
				"reacting-masses"
			],
			"lesson": {
				"id": "airbag-gas",
				"title": "How an airbag fills in 30 milliseconds",
				"summary": "A few grams of solid become a bag full of gas faster than you can blink. Count the moles and see how much nitrogen one reaction makes.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "tech",
			"uses": [
				"electrode-potentials",
				"batteries-and-fuel-cells"
			],
			"lesson": {
				"id": "lithium-battery",
				"title": "Why phone batteries use lithium",
				"summary": "Lithium is the lightest metal and the most eager to give away electrons. Count the charge in one gram and see why your phone runs on it.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "tech",
			"uses": [
				"line-spectra",
				"bohr-model"
			],
			"lesson": {
				"id": "firework-colours",
				"title": "Where firework colours come from",
				"summary": "Red, green, yellow and the rare blue: each firework colour is the fingerprint of one metal. See how falling electrons paint the sky.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "tech",
			"uses": [
				"band-theory",
				"colour-and-light"
			],
			"lesson": {
				"id": "led-colours",
				"title": "Why LEDs come in exact colours",
				"summary": "A red LED glows one pure red, never a rainbow. The colour is written into the material itself: its band gap.",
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
				"conservation-of-mass",
				"combustion"
			],
			"lesson": {
				"id": "conservation-of-mass-simplified",
				"title": "Conservation of mass: fire destroys nothing",
				"summary": "A log burns down to a handful of ash, so where did the rest go? Nowhere: not one atom is lost, and you can even watch something get heavier as it burns.",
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
				"history-of-the-atom",
				"protons-neutrons-electrons",
				"orbitals"
			],
			"lesson": {
				"id": "atom-model",
				"title": "The atom: not a tiny solar system",
				"summary": "Forget the logo with electrons circling like planets. A real atom is almost entirely empty space around a tiny, heavy nucleus, wrapped in a cloud of likely places.",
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
				"building-the-table",
				"groups-and-periods",
				"electron-shells",
				"alkali-metals"
			],
			"lesson": {
				"id": "periodic-law",
				"title": "The periodic table: a pattern, not a list",
				"summary": "It looks like 118 boxes to memorise. It is really a repeating pattern, so reliable that Mendeleev used it to predict elements no one had found yet.",
				"minutes": 7,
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
				"what-is-chemistry",
				"compounds-and-molecules"
			],
			"lesson": {
				"id": "dose-makes-the-poison",
				"title": "“Chemical-free”? The dose makes the poison",
				"summary": "“Natural” sounds safe and “chemicals” sound scary. But everything, you included, is made of chemicals, and water can kill while one of nature’s own toxins is the deadliest known.",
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
				"the-mole",
				"molar-gas-volume",
				"kinetic-theory"
			],
			"lesson": {
				"id": "avogadros-law",
				"title": "Avogadro’s law: a heavy gas doesn’t pack in more",
				"summary": "Fill one balloon with helium and an identical one with carbon dioxide. The carbon dioxide is 11 times heavier, yet both balloons hold the same number of molecules.",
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
				"kinetic-theory",
				"gas-laws"
			],
			"lesson": {
				"id": "gas-laws-simplified",
				"title": "The gas laws: hot gas doesn’t swell, it speeds up",
				"summary": "Leave a balloon in the sun and it grows. The particles inside stay exactly the same size: they move faster and hit the walls harder.",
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
				"exothermic-and-endothermic",
				"combustion",
				"bond-enthalpy"
			],
			"lesson": {
				"id": "bond-energy",
				"title": "Bond energy: breaking bonds never releases energy",
				"summary": "Fuel and food are said to have energy “stored in their bonds” that comes out when the bonds break. It is the other way round: breaking a bond always costs energy.",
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
				"ph-scale",
				"ph-calculations"
			],
			"lesson": {
				"id": "ph-scale-simplified",
				"title": "The pH scale: one step is ten times",
				"summary": "pH 4 sounds a little more acidic than pH 5. It has ten times as many hydrogen ions, and lemon juice has a hundred thousand times more than pure water.",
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
				"dynamic-equilibrium",
				"le-chatelier",
				"haber-process"
			],
			"lesson": {
				"id": "le-chateliers-principle",
				"title": "Le Chatelier: equilibrium never stops",
				"summary": "“At equilibrium the reaction stops, half and half.” Neither is true. See the two-way traffic underneath, and how a mixture pushes back when you push it.",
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
				"collision-theory",
				"catalysts",
				"dynamic-equilibrium"
			],
			"lesson": {
				"id": "catalysts-simplified",
				"title": "Catalysts: a shortcut, not an ingredient",
				"summary": "A catalyst does not make more product, and it is not used up. It finds a lower hill, so the same reaction gets to the same place much faster.",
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
				"isotopes",
				"radioactivity",
				"nuclear-half-life"
			],
			"lesson": {
				"id": "half-life",
				"title": "Half-life: never all gone in two",
				"summary": "After two half-lives, a radioactive sample is not gone: a quarter is still there. Watch 100 atoms decay at random and see where the rule comes from.",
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
				"exothermic-and-endothermic",
				"entropy",
				"gibbs-free-energy"
			],
			"lesson": {
				"id": "why-reactions-happen",
				"title": "Why reactions happen: it isn’t the heat",
				"summary": "Ice melts and cold packs get cold, all by themselves, while taking heat in. What really decides whether a change can happen is entropy, not heat.",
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
	"acid-rain": () => import("./cases/acid-rain"),
	"acids-and-bases-around-us": () => import("./subjects/chemistry/05-acids-bases-salts/01-acids-and-bases-around-us"),
	"acids-and-metals": () => import("./subjects/chemistry/05-acids-bases-salts/05-acids-and-metals"),
	"air-and-the-atmosphere": () => import("./subjects/chemistry/06-metals-carbon-planet/09-air-and-the-atmosphere"),
	"airbag-gas": () => import("./cases/airbag-gas"),
	"alcohols": () => import("./subjects/chemistry/14-organic-foundations/10-alcohols"),
	"aldehydes-and-ketones": () => import("./subjects/chemistry/16-organic-reactions/01-aldehydes-and-ketones"),
	"alkali-metals": () => import("./subjects/chemistry/02-periodic-table/04-alkali-metals"),
	"alkanes-and-radicals": () => import("./subjects/chemistry/14-organic-foundations/07-alkanes-and-radicals"),
	"alkenes-and-addition": () => import("./subjects/chemistry/14-organic-foundations/08-alkenes-and-addition"),
	"alloys": () => import("./subjects/chemistry/06-metals-carbon-planet/04-alloys"),
	"amines-and-amides": () => import("./subjects/chemistry/16-organic-reactions/05-amines-and-amides"),
	"amino-acids-and-proteins": () => import("./subjects/chemistry/17-biomolecules-and-analysis/02-amino-acids-and-proteins"),
	"antacid-tablet": () => import("./cases/antacid-tablet"),
	"arrhenius-equation": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/07-arrhenius-equation"),
	"aspirin-yield": () => import("./cases/aspirin-yield"),
	"atom-model": () => import("./ideas/atom-model"),
	"atomic-and-mass-number": () => import("./subjects/chemistry/01-atoms-and-elements/06-atomic-and-mass-number"),
	"atomic-radius": () => import("./subjects/chemistry/08-atomic-structure/08-atomic-radius"),
	"atoms": () => import("./subjects/chemistry/01-atoms-and-elements/02-atoms"),
	"avogadros-law": () => import("./ideas/avogadros-law"),
	"baking-soda-cake": () => import("./cases/baking-soda-cake"),
	"balancing-equations": () => import("./subjects/chemistry/04-reactions-and-equations/05-balancing-equations"),
	"balancing-redox": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/07-balancing-redox"),
	"band-theory": () => import("./subjects/chemistry/18-modern-chemistry/03-band-theory"),
	"batteries-and-fuel-cells": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/11-batteries-and-fuel-cells"),
	"benzene": () => import("./subjects/chemistry/16-organic-reactions/06-benzene"),
	"blast-furnace": () => import("./cases/blast-furnace"),
	"blood-buffer": () => import("./cases/blood-buffer"),
	"bohr-model": () => import("./subjects/chemistry/08-atomic-structure/02-bohr-model"),
	"bond-energy": () => import("./ideas/bond-energy"),
	"bond-enthalpy": () => import("./subjects/chemistry/11-thermodynamics/04-bond-enthalpy"),
	"bond-polarity": () => import("./subjects/chemistry/09-bonding-and-shapes/05-bond-polarity"),
	"bronsted-lowry": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/01-bronsted-lowry"),
	"buffers": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/04-buffers"),
	"building-the-table": () => import("./subjects/chemistry/02-periodic-table/01-building-the-table"),
	"calorimetry": () => import("./subjects/chemistry/11-thermodynamics/02-calorimetry"),
	"carbohydrates": () => import("./subjects/chemistry/17-biomolecules-and-analysis/01-carbohydrates"),
	"carbon-compounds": () => import("./subjects/chemistry/06-metals-carbon-planet/05-carbon-compounds"),
	"carbon-dating": () => import("./cases/carbon-dating"),
	"carboxylic-acids": () => import("./subjects/chemistry/16-organic-reactions/03-carboxylic-acids"),
	"catalysts": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/04-catalysts"),
	"catalysts-simplified": () => import("./ideas/catalysts-simplified"),
	"cement-co2": () => import("./cases/cement-co2"),
	"changes-of-state": () => import("./subjects/chemistry/00-matter/04-changes-of-state"),
	"chemical-formulas": () => import("./subjects/chemistry/04-reactions-and-equations/03-chemical-formulas"),
	"chemistry-in-medicine": () => import("./subjects/chemistry/17-biomolecules-and-analysis/09-chemistry-in-medicine"),
	"chromatography": () => import("./subjects/chemistry/00-matter/09-chromatography"),
	"colligative-properties": () => import("./subjects/chemistry/10-states-and-solutions/09-colligative-properties"),
	"collision-theory": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/02-collision-theory"),
	"colour-and-light": () => import("./subjects/chemistry/18-modern-chemistry/04-colour-and-light"),
	"combination-and-decomposition": () => import("./subjects/chemistry/04-reactions-and-equations/07-combination-and-decomposition"),
	"combustion": () => import("./subjects/chemistry/06-metals-carbon-planet/08-combustion"),
	"compounds-and-molecules": () => import("./subjects/chemistry/01-atoms-and-elements/03-compounds-and-molecules"),
	"concentration": () => import("./subjects/chemistry/07-mole-and-stoichiometry/09-concentration"),
	"conservation-of-mass": () => import("./subjects/chemistry/04-reactions-and-equations/04-conservation-of-mass"),
	"conservation-of-mass-simplified": () => import("./ideas/conservation-of-mass-simplified"),
	"coordination-compounds": () => import("./subjects/chemistry/15-inorganic/05-coordination-compounds"),
	"counting-by-weighing": () => import("./subjects/chemistry/07-mole-and-stoichiometry/01-counting-by-weighing"),
	"covalent-bonding": () => import("./subjects/chemistry/03-bonding/05-covalent-bonding"),
	"crude-oil-and-fuels": () => import("./subjects/chemistry/06-metals-carbon-planet/07-crude-oil-and-fuels"),
	"crystal-field-theory": () => import("./subjects/chemistry/15-inorganic/07-crystal-field-theory"),
	"crystal-lattices": () => import("./subjects/chemistry/10-states-and-solutions/06-crystal-lattices"),
	"curd-setting": () => import("./cases/curd-setting"),
	"curly-arrows": () => import("./subjects/chemistry/14-organic-foundations/06-curly-arrows"),
	"d-block": () => import("./subjects/chemistry/15-inorganic/04-d-block"),
	"dative-and-multiple-bonds": () => import("./subjects/chemistry/09-bonding-and-shapes/02-dative-and-multiple-bonds"),
	"diffusion": () => import("./subjects/chemistry/00-matter/05-diffusion"),
	"displacement-reactions": () => import("./subjects/chemistry/04-reactions-and-equations/08-displacement-reactions"),
	"dose-makes-the-poison": () => import("./ideas/dose-makes-the-poison"),
	"dot-and-cross": () => import("./subjects/chemistry/03-bonding/06-dot-and-cross"),
	"drawing-organic-molecules": () => import("./subjects/chemistry/14-organic-foundations/01-drawing-organic-molecules"),
	"dynamic-equilibrium": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/09-dynamic-equilibrium"),
	"electrode-potentials": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/09-electrode-potentials"),
	"electrolysis": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/10-electrolysis"),
	"electron-configuration": () => import("./subjects/chemistry/08-atomic-structure/06-electron-configuration"),
	"electron-shells": () => import("./subjects/chemistry/01-atoms-and-elements/09-electron-shells"),
	"electronegativity": () => import("./subjects/chemistry/08-atomic-structure/09-electronegativity"),
	"electrophilic-substitution": () => import("./subjects/chemistry/16-organic-reactions/07-electrophilic-substitution"),
	"elements-and-symbols": () => import("./subjects/chemistry/01-atoms-and-elements/01-elements-and-symbols"),
	"empirical-and-molecular-formulas": () => import("./subjects/chemistry/07-mole-and-stoichiometry/04-empirical-and-molecular-formulas"),
	"enthalpy-change": () => import("./subjects/chemistry/11-thermodynamics/01-enthalpy-change"),
	"entropy": () => import("./subjects/chemistry/11-thermodynamics/07-entropy"),
	"enzymes": () => import("./subjects/chemistry/17-biomolecules-and-analysis/03-enzymes"),
	"equilibrium-constant": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/10-equilibrium-constant"),
	"esters": () => import("./subjects/chemistry/16-organic-reactions/04-esters"),
	"everyday-salts": () => import("./subjects/chemistry/05-acids-bases-salts/07-everyday-salts"),
	"exothermic-and-endothermic": () => import("./subjects/chemistry/04-reactions-and-equations/10-exothermic-and-endothermic"),
	"extracting-metals": () => import("./subjects/chemistry/06-metals-carbon-planet/02-extracting-metals"),
	"f-block": () => import("./subjects/chemistry/15-inorganic/08-f-block"),
	"factors-affecting-rate": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/03-factors-affecting-rate"),
	"fats-and-soaps": () => import("./subjects/chemistry/17-biomolecules-and-analysis/05-fats-and-soaps"),
	"firework-colours": () => import("./cases/firework-colours"),
	"first-law": () => import("./subjects/chemistry/11-thermodynamics/09-first-law"),
	"fission-and-fusion": () => import("./subjects/chemistry/18-modern-chemistry/07-fission-and-fusion"),
	"fluoride-toothpaste": () => import("./cases/fluoride-toothpaste"),
	"formation-and-combustion": () => import("./subjects/chemistry/11-thermodynamics/05-formation-and-combustion"),
	"functional-groups": () => import("./subjects/chemistry/14-organic-foundations/03-functional-groups"),
	"galvanic-cells": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/08-galvanic-cells"),
	"gas-laws": () => import("./subjects/chemistry/10-states-and-solutions/01-gas-laws"),
	"gas-laws-simplified": () => import("./ideas/gas-laws-simplified"),
	"giant-covalent": () => import("./subjects/chemistry/03-bonding/08-giant-covalent"),
	"gibbs-free-energy": () => import("./subjects/chemistry/11-thermodynamics/08-gibbs-free-energy"),
	"green-chemistry": () => import("./subjects/chemistry/18-modern-chemistry/09-green-chemistry"),
	"groups-and-periods": () => import("./subjects/chemistry/02-periodic-table/02-groups-and-periods"),
	"haber-fertiliser": () => import("./cases/haber-fertiliser"),
	"haber-process": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/12-haber-process"),
	"half-life": () => import("./ideas/half-life"),
	"half-life-kinetics": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/06-half-life-kinetics"),
	"haloalkanes": () => import("./subjects/chemistry/14-organic-foundations/09-haloalkanes"),
	"halogens": () => import("./subjects/chemistry/02-periodic-table/05-halogens"),
	"hand-warmer": () => import("./cases/hand-warmer"),
	"hard-water-soap": () => import("./cases/hard-water-soap"),
	"hess-law": () => import("./subjects/chemistry/11-thermodynamics/03-hess-law"),
	"history-of-the-atom": () => import("./subjects/chemistry/01-atoms-and-elements/04-history-of-the-atom"),
	"hook-advanced": () => import("./subjects/chemistry/hooks/hook-advanced"),
	"hook-beginner": () => import("./subjects/chemistry/hooks/hook-beginner"),
	"hook-intermediate": () => import("./subjects/chemistry/hooks/hook-intermediate"),
	"hybridisation": () => import("./subjects/chemistry/09-bonding-and-shapes/06-hybridisation"),
	"hydrocarbons": () => import("./subjects/chemistry/06-metals-carbon-planet/06-hydrocarbons"),
	"hydrogen-bonding": () => import("./subjects/chemistry/09-bonding-and-shapes/09-hydrogen-bonding"),
	"ideal-gas-equation": () => import("./subjects/chemistry/10-states-and-solutions/02-ideal-gas-equation"),
	"indicators": () => import("./subjects/chemistry/05-acids-bases-salts/02-indicators"),
	"infrared-spectroscopy": () => import("./subjects/chemistry/17-biomolecules-and-analysis/07-infrared-spectroscopy"),
	"intermolecular-forces": () => import("./subjects/chemistry/09-bonding-and-shapes/08-intermolecular-forces"),
	"ionic-bonding": () => import("./subjects/chemistry/03-bonding/02-ionic-bonding"),
	"ionic-formulas": () => import("./subjects/chemistry/03-bonding/03-ionic-formulas"),
	"ionic-lattices": () => import("./subjects/chemistry/03-bonding/04-ionic-lattices"),
	"ionisation-energy": () => import("./subjects/chemistry/08-atomic-structure/07-ionisation-energy"),
	"ions": () => import("./subjects/chemistry/01-atoms-and-elements/10-ions"),
	"isotopes": () => import("./subjects/chemistry/01-atoms-and-elements/07-isotopes"),
	"kinetic-theory": () => import("./subjects/chemistry/10-states-and-solutions/03-kinetic-theory"),
	"lattice-energy": () => import("./subjects/chemistry/11-thermodynamics/06-lattice-energy"),
	"le-chatelier": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/11-le-chatelier"),
	"le-chateliers-principle": () => import("./ideas/le-chateliers-principle"),
	"led-colours": () => import("./cases/led-colours"),
	"lewis-structures": () => import("./subjects/chemistry/09-bonding-and-shapes/01-lewis-structures"),
	"limiting-reagent": () => import("./subjects/chemistry/07-mole-and-stoichiometry/06-limiting-reagent"),
	"line-spectra": () => import("./subjects/chemistry/08-atomic-structure/01-line-spectra"),
	"lithium-battery": () => import("./cases/lithium-battery"),
	"making-salts": () => import("./subjects/chemistry/05-acids-bases-salts/06-making-salts"),
	"mass-spectrometry": () => import("./subjects/chemistry/17-biomolecules-and-analysis/06-mass-spectrometry"),
	"metallic-bonding": () => import("./subjects/chemistry/03-bonding/09-metallic-bonding"),
	"metallurgy": () => import("./subjects/chemistry/15-inorganic/09-metallurgy"),
	"metals-and-non-metals": () => import("./subjects/chemistry/02-periodic-table/03-metals-and-non-metals"),
	"molar-gas-volume": () => import("./subjects/chemistry/07-mole-and-stoichiometry/08-molar-gas-volume"),
	"molar-mass": () => import("./subjects/chemistry/07-mole-and-stoichiometry/03-molar-mass"),
	"molecular-orbitals": () => import("./subjects/chemistry/18-modern-chemistry/02-molecular-orbitals"),
	"mountain-air": () => import("./cases/mountain-air"),
	"naming-complexes": () => import("./subjects/chemistry/15-inorganic/06-naming-complexes"),
	"naming-organic-compounds": () => import("./subjects/chemistry/14-organic-foundations/02-naming-organic-compounds"),
	"nanomaterials": () => import("./subjects/chemistry/18-modern-chemistry/08-nanomaterials"),
	"neutralisation": () => import("./subjects/chemistry/05-acids-bases-salts/04-neutralisation"),
	"nitrogen-and-sulfur": () => import("./subjects/chemistry/15-inorganic/03-nitrogen-and-sulfur"),
	"nmr-spectroscopy": () => import("./subjects/chemistry/17-biomolecules-and-analysis/08-nmr-spectroscopy"),
	"noble-gases": () => import("./subjects/chemistry/02-periodic-table/06-noble-gases"),
	"nuclear-half-life": () => import("./subjects/chemistry/18-modern-chemistry/06-nuclear-half-life"),
	"nucleic-acids": () => import("./subjects/chemistry/17-biomolecules-and-analysis/04-nucleic-acids"),
	"nucleophilic-addition": () => import("./subjects/chemistry/16-organic-reactions/02-nucleophilic-addition"),
	"ocean-acidification": () => import("./cases/ocean-acidification"),
	"orbitals": () => import("./subjects/chemistry/08-atomic-structure/04-orbitals"),
	"osmosis": () => import("./subjects/chemistry/10-states-and-solutions/10-osmosis"),
	"oxidation-and-reduction": () => import("./subjects/chemistry/04-reactions-and-equations/09-oxidation-and-reduction"),
	"oxidation-numbers": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/06-oxidation-numbers"),
	"ozone-hole": () => import("./cases/ozone-hole"),
	"p-block": () => import("./subjects/chemistry/15-inorganic/02-p-block"),
	"partial-pressures": () => import("./subjects/chemistry/10-states-and-solutions/05-partial-pressures"),
	"particles-everywhere": () => import("./subjects/chemistry/00-matter/02-particles-everywhere"),
	"percentage-yield": () => import("./subjects/chemistry/07-mole-and-stoichiometry/07-percentage-yield"),
	"period-3-trends": () => import("./subjects/chemistry/08-atomic-structure/10-period-3-trends"),
	"periodic-law": () => import("./ideas/periodic-law"),
	"periodic-trends": () => import("./subjects/chemistry/02-periodic-table/08-periodic-trends"),
	"petrol-co2": () => import("./cases/petrol-co2"),
	"ph-calculations": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/03-ph-calculations"),
	"ph-scale": () => import("./subjects/chemistry/05-acids-bases-salts/03-ph-scale"),
	"ph-scale-simplified": () => import("./ideas/ph-scale-simplified"),
	"physical-and-chemical-change": () => import("./subjects/chemistry/00-matter/10-physical-and-chemical-change"),
	"polymers": () => import("./subjects/chemistry/16-organic-reactions/08-polymers"),
	"protons-neutrons-electrons": () => import("./subjects/chemistry/01-atoms-and-elements/05-protons-neutrons-electrons"),
	"pure-substances-and-mixtures": () => import("./subjects/chemistry/00-matter/06-pure-substances-and-mixtures"),
	"quantum-numbers": () => import("./subjects/chemistry/08-atomic-structure/05-quantum-numbers"),
	"radioactivity": () => import("./subjects/chemistry/18-modern-chemistry/05-radioactivity"),
	"rate-equations": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/05-rate-equations"),
	"rate-of-reaction": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/01-rate-of-reaction"),
	"reacting-masses": () => import("./subjects/chemistry/07-mole-and-stoichiometry/05-reacting-masses"),
	"reaction-mechanisms": () => import("./subjects/chemistry/12-kinetics-and-equilibrium/08-reaction-mechanisms"),
	"reactivity-series": () => import("./subjects/chemistry/06-metals-carbon-planet/01-reactivity-series"),
	"real-gases": () => import("./subjects/chemistry/10-states-and-solutions/04-real-gases"),
	"relative-atomic-mass": () => import("./subjects/chemistry/01-atoms-and-elements/08-relative-atomic-mass"),
	"resonance": () => import("./subjects/chemistry/09-bonding-and-shapes/03-resonance"),
	"rusting-and-corrosion": () => import("./subjects/chemistry/06-metals-carbon-planet/03-rusting-and-corrosion"),
	"rusty-gate": () => import("./cases/rusty-gate"),
	"s-block": () => import("./subjects/chemistry/15-inorganic/01-s-block"),
	"salt-and-ice-kulfi": () => import("./cases/salt-and-ice-kulfi"),
	"schrodinger-atom": () => import("./subjects/chemistry/18-modern-chemistry/01-schrodinger-atom"),
	"separating-mixtures": () => import("./subjects/chemistry/00-matter/08-separating-mixtures"),
	"sigma-and-pi": () => import("./subjects/chemistry/09-bonding-and-shapes/07-sigma-and-pi"),
	"signs-of-a-reaction": () => import("./subjects/chemistry/04-reactions-and-equations/01-signs-of-a-reaction"),
	"simple-molecules": () => import("./subjects/chemistry/03-bonding/07-simple-molecules"),
	"solids-liquids-gases": () => import("./subjects/chemistry/00-matter/03-solids-liquids-gases"),
	"solubility-and-temperature": () => import("./subjects/chemistry/10-states-and-solutions/07-solubility-and-temperature"),
	"solubility-product": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/05-solubility-product"),
	"solutions-and-solubility": () => import("./subjects/chemistry/00-matter/07-solutions-and-solubility"),
	"state-symbols": () => import("./subjects/chemistry/04-reactions-and-equations/06-state-symbols"),
	"stereoisomers": () => import("./subjects/chemistry/14-organic-foundations/05-stereoisomers"),
	"strong-and-weak-acids": () => import("./subjects/chemistry/13-ionic-and-electrochemistry/02-strong-and-weak-acids"),
	"structural-isomers": () => import("./subjects/chemistry/14-organic-foundations/04-structural-isomers"),
	"structure-and-properties": () => import("./subjects/chemistry/03-bonding/10-structure-and-properties"),
	"synthesis-routes": () => import("./subjects/chemistry/16-organic-reactions/09-synthesis-routes"),
	"tamarind-brass": () => import("./cases/tamarind-brass"),
	"tests-for-ions": () => import("./subjects/chemistry/05-acids-bases-salts/09-tests-for-ions"),
	"the-mole": () => import("./subjects/chemistry/07-mole-and-stoichiometry/02-the-mole"),
	"titration": () => import("./subjects/chemistry/05-acids-bases-salts/08-titration"),
	"titration-calculations": () => import("./subjects/chemistry/07-mole-and-stoichiometry/10-titration-calculations"),
	"transition-metals": () => import("./subjects/chemistry/02-periodic-table/07-transition-metals"),
	"turmeric-stain": () => import("./cases/turmeric-stain"),
	"vapour-pressure": () => import("./subjects/chemistry/10-states-and-solutions/08-vapour-pressure"),
	"vsepr-shapes": () => import("./subjects/chemistry/09-bonding-and-shapes/04-vsepr-shapes"),
	"water-treatment": () => import("./subjects/chemistry/06-metals-carbon-planet/10-water-treatment"),
	"wave-particle-electron": () => import("./subjects/chemistry/08-atomic-structure/03-wave-particle-electron"),
	"what-is-chemistry": () => import("./subjects/chemistry/00-matter/01-what-is-chemistry"),
	"why-atoms-bond": () => import("./subjects/chemistry/03-bonding/01-why-atoms-bond"),
	"why-reactions-happen": () => import("./ideas/why-reactions-happen"),
	"word-equations": () => import("./subjects/chemistry/04-reactions-and-equations/02-word-equations"),
};
