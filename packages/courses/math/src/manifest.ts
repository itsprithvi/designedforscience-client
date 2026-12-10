// Generated from the lessons by manifest.test.ts; do not edit by hand.
// Regenerate: pnpm --filter @dfs/course-math generate
import type { Manifest } from '@dfs/content';

export const manifest: Manifest = {
	"subjects": [
		{
			"id": "math",
			"title": "Math",
			"summary": "Numbers, shapes and change, built up from first principles.",
			"layers": [
				{
					"id": "beginner",
					"title": "Beginner",
					"summary": "From counting to powers and logs: the number sense everything else stands on.",
					"hook": {
						"id": "hook-beginner",
						"title": "Can folding paper reach the Moon?",
						"summary": "Fold one sheet of paper 42 times. Guess how thick it gets, then find out.",
						"minutes": 3,
						"level": "beginner",
						"open": true,
						"version": 1,
						"requires": [],
						"stepCount": 5
					}
				},
				{
					"id": "intermediate",
					"title": "Intermediate",
					"summary": "Algebra, graphs, shapes and triangles: letters and pictures that solve whole families of problems.",
					"hook": {
						"id": "hook-intermediate",
						"title": "A rope around the Earth",
						"summary": "Add 1 metre to a rope wrapped around the whole Earth. Could a cat crawl under it?",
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
					"summary": "Counting, vectors, calculus and probability: the maths of change and chance.",
					"hook": {
						"id": "hook-advanced",
						"title": "The birthday puzzle",
						"summary": "In a class of 23, what are the chances two people share a birthday? Much higher than it feels.",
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
					"id": "counting-and-operations",
					"num": "00",
					"title": "Counting & the Four Operations",
					"color": "sand",
					"layer": "beginner",
					"lessons": [
						{
							"id": "what-is-a-number",
							"title": "What is a number? Counting and zero",
							"summary": "Find out what a number really is, why counting always works, and why “nothing” gets its own number.",
							"minutes": 7,
							"level": "beginner",
							"open": true,
							"version": 1,
							"requires": [],
							"stepCount": 9
						},
						{
							"id": "comparing-numbers",
							"title": "Bigger, smaller, equal: <, >, =",
							"summary": "Use matching to see which of two numbers is bigger, and learn the three symbols that say it.",
							"minutes": 7,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-number"
							],
							"stepCount": 9
						},
						{
							"id": "addition-as-combining",
							"title": "Addition: putting together",
							"summary": "See addition as putting collections together, find a faster way than counting everything, and discover why adding zero changes nothing.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-number"
							],
							"stepCount": 8
						},
						{
							"id": "subtraction-as-taking-away",
							"title": "Subtraction: taking away and difference",
							"summary": "Subtraction answers two questions, “how many are left?” and “how many more?”, and it always undoes addition.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"addition-as-combining"
							],
							"stepCount": 8
						},
						{
							"id": "the-equals-sign",
							"title": "What “=” really means (a balance)",
							"summary": "The equals sign does not mean “the answer comes next”. It means both sides weigh the same, and that one idea unlocks all of algebra.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"addition-as-combining",
								"subtraction-as-taking-away"
							],
							"stepCount": 8
						},
						{
							"id": "multiplication-as-repeated-addition",
							"title": "Multiplication: equal groups and arrays",
							"summary": "Multiplication is a shortcut for adding equal groups. Arrange the groups in rows and you will see why 4 × 3 = 3 × 4.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"addition-as-combining"
							],
							"stepCount": 9
						},
						{
							"id": "division-as-sharing",
							"title": "Division: sharing, grouping, remainders",
							"summary": "Division shares things out fairly, or packs them into equal groups. See why it undoes multiplication, what a remainder is, and why you can’t divide by zero.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"multiplication-as-repeated-addition",
								"subtraction-as-taking-away"
							],
							"stepCount": 9
						},
						{
							"id": "properties-of-operations",
							"title": "Order, grouping and splitting rules",
							"summary": "Three rules let you rearrange any sum or product into a friendlier one, and pictures show why each one must be true.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"multiplication-as-repeated-addition",
								"subtraction-as-taking-away",
								"division-as-sharing"
							],
							"stepCount": 9
						},
						{
							"id": "even-and-odd",
							"title": "Even and odd numbers",
							"summary": "Pair things up and see what’s left over. That one test sorts every whole number, explains why zero is even, and predicts what happens when you add.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"division-as-sharing"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "number-sense",
					"num": "01",
					"title": "Number Sense & Arithmetic",
					"color": "green",
					"layer": "beginner",
					"lessons": [
						{
							"id": "place-value",
							"title": "Base-10 and place value (incl. lakh/crore)",
							"summary": "How only ten digits can write any number, from 7 to one crore, and why a digit’s position changes what it is worth.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-number",
								"addition-as-combining"
							],
							"stepCount": 9
						},
						{
							"id": "column-addition-and-subtraction",
							"title": "Carrying and borrowing with blocks",
							"summary": "Carrying and borrowing are not magic tricks with little numbers. They are trades, ten ones for a ten, and you can watch them happen with blocks.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"place-value",
								"subtraction-as-taking-away"
							],
							"stepCount": 9
						},
						{
							"id": "the-number-line",
							"title": "The number line",
							"summary": "Turn numbers into places on a line. Bigger means further right, adding means jumping, and any scale can be read once you find the size of one step.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"comparing-numbers",
								"addition-as-combining"
							],
							"stepCount": 10
						},
						{
							"id": "negative-numbers",
							"title": "Below zero: negative numbers",
							"summary": "Extend the number line past zero to the left, and meet the numbers that measure cold days, basements and money owed.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"the-number-line"
							],
							"stepCount": 9
						},
						{
							"id": "adding-and-subtracting-integers",
							"title": "Walking left and right with integers",
							"summary": "Adding and subtracting integers is walking on the number line. Find out, from patterns, why taking away a negative moves you right.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"negative-numbers"
							],
							"stepCount": 9
						},
						{
							"id": "multiplying-and-dividing-integers",
							"title": "Why − × − = +",
							"summary": "Don’t memorise the sign rules. Watch a pattern force a negative times a negative to be positive, then check it with debts.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"adding-and-subtracting-integers",
								"multiplication-as-repeated-addition",
								"division-as-sharing"
							],
							"stepCount": 9
						},
						{
							"id": "visual-multiplication",
							"title": "Multiplication with area grids",
							"summary": "Cut a big grid into four friendly pieces and multiply any two numbers without a times table past 9 × 9.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"place-value",
								"properties-of-operations"
							],
							"stepCount": 10
						},
						{
							"id": "visual-division",
							"title": "Long division as grouping",
							"summary": "Share base-10 blocks fairly, biggest first, and every line of long division suddenly makes sense.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"visual-multiplication",
								"division-as-sharing"
							],
							"stepCount": 10
						},
						{
							"id": "order-of-operations",
							"title": "BODMAS / PEMDAS as an expression tree",
							"summary": "Is 2 + 3 × 4 equal to 20 or 14? Build a tree, collapse it from the bottom, and never argue about it again.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"visual-multiplication",
								"adding-and-subtracting-integers",
								"division-as-sharing",
								"exponents"
							],
							"stepCount": 10
						},
						{
							"id": "divisibility-rules",
							"title": "Divisibility rules (2, 3, 4, 5, 6, 9, 10)",
							"summary": "Tell whether a huge number shares out evenly by looking only at its digits, and see why each test works.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"division-as-sharing",
								"place-value"
							],
							"stepCount": 9
						},
						{
							"id": "factors-and-multiples",
							"title": "Factors and multiples",
							"summary": "Factors split a number into equal groups, multiples come from counting in equal steps: two views of one multiplication.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"division-as-sharing"
							],
							"stepCount": 9
						},
						{
							"id": "prime-and-composite",
							"title": "Primes and the Sieve of Eratosthenes",
							"summary": "Some numbers can be arranged into many rectangles, some into only one. Find every prime up to 100 with a 2,000-year-old sieve.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"divisibility-rules",
								"factors-and-multiples"
							],
							"stepCount": 10
						},
						{
							"id": "prime-factorisation",
							"title": "Factor trees",
							"summary": "Split any number again and again until only primes are left. However you split, you always reach the same primes.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"prime-and-composite",
								"factors-and-multiples"
							],
							"stepCount": 10
						},
						{
							"id": "hcf-and-lcm",
							"title": "HCF and LCM: Venn diagrams and gears",
							"summary": "Put two prime recipes in a Venn diagram: the overlap gives the biggest shared factor, the whole picture gives the first shared multiple.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"prime-factorisation"
							],
							"stepCount": 10
						},
						{
							"id": "rounding-and-estimation",
							"title": "Rounding whole numbers and estimating",
							"summary": "Round by asking which landmark on the number line is closer, then use rounded numbers to catch mistakes in seconds.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"place-value",
								"the-number-line"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "fractions-ratios-percentages",
					"num": "02",
					"title": "Fractions, Decimals, Ratios & Percentages",
					"color": "violet",
					"layer": "beginner",
					"lessons": [
						{
							"id": "fractions-as-parts",
							"title": "Fractions as parts of a whole",
							"summary": "Cut one thing into equal parts and discover a new kind of number that lives between 0 and 1.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"division-as-sharing",
								"the-number-line"
							],
							"stepCount": 10
						},
						{
							"id": "fraction-of-a-quantity",
							"title": "Finding ¾ of 20",
							"summary": "When the whole is a group of things, a fraction tells you how to split it and how much to take.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"fractions-as-parts"
							],
							"stepCount": 10
						},
						{
							"id": "equivalent-fractions",
							"title": "Equivalent fractions and simplifying",
							"summary": "One amount can have many fraction names. Learn why, and how to find the simplest one.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"fractions-as-parts",
								"hcf-and-lcm"
							],
							"stepCount": 9
						},
						{
							"id": "comparing-fractions",
							"title": "Which fraction is bigger?",
							"summary": "Compare any two fractions by making their pieces the same size, then counting.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"equivalent-fractions"
							],
							"stepCount": 9
						},
						{
							"id": "mixed-numbers",
							"title": "Mixed numbers and improper fractions",
							"summary": "Eleven quarters of pizza is more than two whole pizzas. See how to write amounts bigger than one whole.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"fractions-as-parts"
							],
							"stepCount": 9
						},
						{
							"id": "adding-subtracting-fractions",
							"title": "Adding and subtracting fractions",
							"summary": "Why one half plus one third is not two fifths, and the method that always works.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"equivalent-fractions",
								"hcf-and-lcm"
							],
							"stepCount": 9
						},
						{
							"id": "multiplying-fractions",
							"title": "Multiplying fractions (area model)",
							"summary": "A fraction of a fraction, drawn as overlapping strips on a square, shows why we multiply tops and bottoms.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"fraction-of-a-quantity",
								"visual-multiplication",
								"equivalent-fractions",
								"mixed-numbers"
							],
							"stepCount": 10
						},
						{
							"id": "dividing-fractions",
							"title": "Dividing fractions: why we flip",
							"summary": "How many halves fit in 3? Answer that, and “flip and multiply” stops being magic.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"multiplying-fractions"
							],
							"stepCount": 10
						},
						{
							"id": "decimals-and-place-value",
							"title": "Decimals: zooming into place value",
							"summary": "Keep dividing by 10 past the ones place and you discover tenths, hundredths and the decimal point.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"place-value",
								"fractions-as-parts"
							],
							"stepCount": 10
						},
						{
							"id": "decimal-operations",
							"title": "Adding, multiplying and dividing decimals",
							"summary": "Line up the points to add, use the grid to see why decimal places add when you multiply, and turn any decimal division into a whole-number one.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"decimals-and-place-value"
							],
							"stepCount": 10
						},
						{
							"id": "fractions-decimals-percentages",
							"title": "Converting fractions, decimals, percentages",
							"summary": "Three ways to write the same amount, all on one 10 × 10 grid.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"decimals-and-place-value",
								"equivalent-fractions"
							],
							"stepCount": 10
						},
						{
							"id": "significant-figures-and-bounds",
							"title": "Decimal places, significant figures, bounds",
							"summary": "Round decimals sensibly, and work out the smallest and largest a rounded measurement could really be.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"decimal-operations",
								"rounding-and-estimation"
							],
							"stepCount": 10
						},
						{
							"id": "percentages",
							"title": "Percentages on a 10 × 10 grid",
							"summary": "Let a 10 × 10 grid stand for any whole, and percentages of money, people or marks become counting squares.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"fractions-decimals-percentages",
								"decimal-operations"
							],
							"stepCount": 10
						},
						{
							"id": "percentage-change",
							"title": "Discounts, profit & loss, % increase/decrease",
							"summary": "A price drops 25% and then rises 25%. Why isn’t it back where it started? The answer is always “a percentage of what?”",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"percentages"
							],
							"stepCount": 10
						},
						{
							"id": "ratios",
							"title": "Ratios: mixing paint",
							"summary": "Keep a colour exactly the same while making more of it, and learn to share money fairly in a ratio.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"equivalent-fractions"
							],
							"stepCount": 10
						},
						{
							"id": "proportion-and-unitary-method",
							"title": "Proportion and the unitary method",
							"summary": "Find the value of one, and you can find the value of any number. Plus how to spot when this does not work.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"ratios"
							],
							"stepCount": 10
						},
						{
							"id": "rates-and-speed",
							"title": "Rates: speed = distance ÷ time",
							"summary": "A rate is “how much for each one”. Speed is the most famous rate, and the unitary method explains every speed formula.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"proportion-and-unitary-method",
								"decimal-operations"
							],
							"stepCount": 10
						},
						{
							"id": "direct-and-inverse-variation",
							"title": "Direct and inverse variation",
							"summary": "Some quantities grow together and draw a straight line; others trade off and draw a curve that never touches the axes. See both on a graph.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"proportion-and-unitary-method",
								"the-cartesian-plane"
							],
							"stepCount": 10
						},
						{
							"id": "simple-and-compound-interest",
							"title": "Simple vs compound interest",
							"summary": "Two banks offer 10% a year. Build both year by year and watch “interest on interest” pull ahead.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"percentage-change",
								"exponents"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "powers-roots-logs",
					"num": "03",
					"title": "Powers, Roots & Logarithms",
					"color": "orange",
					"layer": "beginner",
					"lessons": [
						{
							"id": "exponents",
							"title": "Powers: repeated multiplication",
							"summary": "Fold a sheet of paper in half five times and count the layers. That count is a power, and powers grow astonishingly fast.",
							"minutes": 8,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"multiplication-as-repeated-addition"
							],
							"stepCount": 10
						},
						{
							"id": "laws-of-exponents",
							"title": "Laws of powers, zero and negative exponents",
							"summary": "Count factors to discover the laws of powers, then follow a halving pattern to find out what 2⁰ and 2⁻³ have to mean.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"exponents",
								"dividing-fractions",
								"adding-and-subtracting-integers"
							],
							"stepCount": 10
						},
						{
							"id": "squares-cubes-and-roots",
							"title": "Squares, cubes and roots",
							"summary": "Build squares and cubes from tiles and blocks, then run the question backwards: how long is the side?",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"exponents"
							],
							"stepCount": 10
						},
						{
							"id": "fractional-exponents",
							"title": "Roots as powers: a^(1/n)",
							"summary": "What could 9 to the power ½ mean? The laws of powers leave only one possible answer, and it is a square root.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"laws-of-exponents",
								"squares-cubes-and-roots"
							],
							"stepCount": 10
						},
						{
							"id": "scientific-notation",
							"title": "Standard form: from atoms to galaxies",
							"summary": "Write the distance to the Sun and the width of an atom in a few symbols, by counting how far the digits slide.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"laws-of-exponents",
								"decimals-and-place-value"
							],
							"stepCount": 10
						},
						{
							"id": "irrational-numbers-and-surds",
							"title": "√2 on the number line; surds",
							"summary": "The diagonal of a 1-by-1 square is a real length you can draw, yet no fraction can ever name it exactly. Here is the picture proof.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"squares-cubes-and-roots",
								"pythagoras-theorem",
								"decimals-and-place-value"
							],
							"stepCount": 10
						},
						{
							"id": "number-systems",
							"title": "Natural, integer, rational, irrational, real",
							"summary": "Each family of numbers was invented to answer a question the last one couldn’t. Together they fill the whole number line.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"irrational-numbers-and-surds",
								"negative-numbers",
								"visual-division"
							],
							"stepCount": 10
						},
						{
							"id": "logarithms",
							"title": "Logarithms: undoing powers",
							"summary": "A logarithm answers one question: how many times do I multiply by the base to get this number? Count the doublings and you have it.",
							"minutes": 9,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"laws-of-exponents"
							],
							"stepCount": 10
						},
						{
							"id": "laws-of-logarithms",
							"title": "Laws of logarithms",
							"summary": "Logs are exponents, so every law of powers becomes a law of logs, and multiplying big numbers turns into adding small ones.",
							"minutes": 10,
							"level": "beginner",
							"open": false,
							"version": 1,
							"requires": [
								"logarithms"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "algebra",
					"num": "04",
					"title": "Algebra & Equations",
					"color": "blue",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "variables-and-expressions",
							"title": "Mystery boxes: variables and expressions",
							"summary": "Learn to write down a number you cannot see yet, using a box with a name on it.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-equals-sign",
								"properties-of-operations"
							],
							"stepCount": 9
						},
						{
							"id": "substitution",
							"title": "Substituting values",
							"summary": "Put a real number into the box and watch a recipe turn into an answer.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"variables-and-expressions",
								"order-of-operations"
							],
							"stepCount": 8
						},
						{
							"id": "simplifying-expressions",
							"title": "Like terms",
							"summary": "Sort the boxes by name and a long expression shrinks to a short one.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"variables-and-expressions"
							],
							"stepCount": 9
						},
						{
							"id": "expanding-brackets",
							"title": "Expanding brackets with area",
							"summary": "Cut a rectangle into pieces and see why the number outside a bracket multiplies everything inside.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"simplifying-expressions",
								"multiplying-and-dividing-integers",
								"exponents"
							],
							"stepCount": 9
						},
						{
							"id": "forming-equations",
							"title": "Turning words into equations",
							"summary": "Translate a word puzzle, phrase by phrase, into a balance that maths can solve.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"variables-and-expressions"
							],
							"stepCount": 9
						},
						{
							"id": "solving-linear-equations",
							"title": "Balancing linear equations",
							"summary": "Find the number hidden in the box by keeping a balance level.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-equals-sign",
								"simplifying-expressions"
							],
							"stepCount": 9
						},
						{
							"id": "rearranging-formulae",
							"title": "Changing the subject of a formula",
							"summary": "Solve once with letters and answer every question of the same kind.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"solving-linear-equations"
							],
							"stepCount": 9
						},
						{
							"id": "algebraic-identities",
							"title": "$(a+b)^2$ and $a^2-b^2$ as areas",
							"summary": "Cut up a square and see why $(a + b)^2$ is not $a^2 + b^2$.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"expanding-brackets"
							],
							"stepCount": 9
						},
						{
							"id": "factorisation",
							"title": "Factorising with algebra tiles",
							"summary": "Arrange tiles into a rectangle and read the brackets off its sides.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"algebraic-identities"
							],
							"stepCount": 9
						},
						{
							"id": "linear-inequalities",
							"title": "Inequalities on a line and in the plane",
							"summary": "When the answer is a whole range of numbers, shade it, and learn why a negative flips the sign.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"solving-linear-equations",
								"equation-of-a-line"
							],
							"stepCount": 9
						},
						{
							"id": "simultaneous-equations",
							"title": "Two equations, two lines",
							"summary": "Two clues, two unknowns: find the one point that fits both.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"solving-linear-equations",
								"equation-of-a-line"
							],
							"stepCount": 10
						},
						{
							"id": "solving-quadratics-by-factoring",
							"title": "Quadratics: the zero-product idea",
							"summary": "If two numbers multiply to zero, one of them must be zero, and that one fact solves quadratic equations.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"factorisation"
							],
							"stepCount": 9
						},
						{
							"id": "completing-the-square",
							"title": "Completing a real square",
							"summary": "Fill the missing corner of a square made of tiles, and solve quadratics that will not factorise.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"solving-quadratics-by-factoring",
								"algebraic-identities",
								"squares-cubes-and-roots",
								"fractions-as-parts"
							],
							"stepCount": 9
						},
						{
							"id": "quadratic-formula",
							"title": "Quadratic formula and the discriminant",
							"summary": "Complete the square once with letters, and you get one formula that solves every quadratic.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"completing-the-square",
								"decimals-and-place-value"
							],
							"stepCount": 9
						},
						{
							"id": "polynomials",
							"title": "Polynomials; remainder and factor theorems",
							"summary": "Find the remainder of a polynomial division without dividing, and use it to hunt down factors.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"quadratic-formula"
							],
							"stepCount": 10
						},
						{
							"id": "linear-programming",
							"title": "Linear programming: best corner wins",
							"summary": "Shade every plan you can afford, then slide a profit line to see why the best plan sits at a corner.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"linear-inequalities",
								"simultaneous-equations"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "functions-and-graphs",
					"num": "05",
					"title": "Functions & Graphs",
					"color": "teal",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "what-is-a-function",
							"title": "Function machines",
							"summary": "A function is a machine with one dependable rule, and once you can name it, you can predict any output.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"substitution"
							],
							"stepCount": 8
						},
						{
							"id": "domain-and-range",
							"title": "Domain, codomain and range",
							"summary": "Every function has inputs it accepts, outputs it promises, and outputs it really makes, and a graph shows all three as shadows.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-function",
								"the-cartesian-plane"
							],
							"stepCount": 9
						},
						{
							"id": "plotting-graphs",
							"title": "From table to graph",
							"summary": "Turn a rule into a table, the table into points, and the points into a picture of every answer at once.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-function",
								"the-cartesian-plane",
								"multiplying-and-dividing-integers"
							],
							"stepCount": 9
						},
						{
							"id": "linear-and-quadratic-graphs",
							"title": "Straight lines and parabolas",
							"summary": "Steady steps make a straight line; growing steps make a U-shaped parabola. See why, and what each number in the rule controls.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"plotting-graphs",
								"slope"
							],
							"stepCount": 9
						},
						{
							"id": "other-graph-shapes",
							"title": "Cubic, reciprocal, modulus and step graphs",
							"summary": "An S-curve, a curve that never touches its axes, a V and a staircase, each explained by what its rule does to negative numbers, zero and big numbers.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"linear-and-quadratic-graphs"
							],
							"stepCount": 9
						},
						{
							"id": "graph-transformations",
							"title": "Shifting, stretching, reflecting",
							"summary": "Drag sliders to move, stretch and flip any graph, and discover why changes inside the brackets work “backwards”.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"other-graph-shapes"
							],
							"stepCount": 10
						},
						{
							"id": "composite-and-inverse-functions",
							"title": "Composite and inverse functions",
							"summary": "Chain machines to build new functions, then build the machine that undoes one, and see it as a mirror image of the graph.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-function",
								"graph-transformations"
							],
							"stepCount": 10
						},
						{
							"id": "distance-time-graphs",
							"title": "Distance-time and speed-time graphs",
							"summary": "Read a whole journey from one line, where slope means speed, and discover that the area under a speed graph is the distance travelled.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"rates-and-speed",
								"slope"
							],
							"stepCount": 10
						},
						{
							"id": "exponential-and-log-graphs",
							"title": "Exponential growth and log graphs",
							"summary": "Doubling starts slowly and then beats any steady climb; reflect its curve in y = x and you get the log graph.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"other-graph-shapes",
								"laws-of-logarithms",
								"composite-and-inverse-functions"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "geometry-and-measurement",
					"num": "06",
					"title": "Geometry & Measurement",
					"color": "green",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "points-lines-and-angles",
							"title": "Points, lines, rays and measuring angles",
							"summary": "An angle is an amount of turn, not a length. See why, then measure any angle with a protractor.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"what-is-a-number"
							],
							"stepCount": 9
						},
						{
							"id": "angle-relationships",
							"title": "Complementary, supplementary and vertically opposite angles",
							"summary": "Measure one angle of an open pair of scissors and you know all four. Here is why.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"points-lines-and-angles"
							],
							"stepCount": 9
						},
						{
							"id": "parallel-lines",
							"title": "Parallel lines and transversals",
							"summary": "A road crosses two railway tracks and makes eight angles. Measure one and you know them all.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"angle-relationships"
							],
							"stepCount": 9
						},
						{
							"id": "triangles",
							"title": "Triangles: types and the 180° rule",
							"summary": "Big or small, thin or fat, every triangle's angles add to exactly 180°. One parallel line shows why.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"parallel-lines"
							],
							"stepCount": 10
						},
						{
							"id": "congruent-triangles",
							"title": "Congruence: SSS, SAS, ASA, RHS",
							"summary": "What is the least you need to know to copy a triangle exactly? Build it from sticks and find out.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"triangles"
							],
							"stepCount": 10
						},
						{
							"id": "similar-triangles",
							"title": "Similarity and Thales' theorem",
							"summary": "Measure a tree you can't climb, using only its shadow and a stick. Similar triangles do the work.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"triangles",
								"ratios",
								"congruent-triangles"
							],
							"stepCount": 9
						},
						{
							"id": "pythagoras-theorem",
							"title": "Pythagoras: a rearrangement proof",
							"summary": "Move four triangles around inside a square and the most famous rule in geometry falls out.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"triangles",
								"squares-cubes-and-roots"
							],
							"stepCount": 10
						},
						{
							"id": "quadrilaterals-and-polygons",
							"title": "Quadrilateral family; polygon angle sums",
							"summary": "Why every honeycomb corner is 120°, and why a square really is a rectangle.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"triangles"
							],
							"stepCount": 10
						},
						{
							"id": "symmetry-and-transformations",
							"title": "Symmetry, translation, rotation, reflection, enlargement",
							"summary": "Slide it, turn it, flip it, zoom it. Four moves build every rangoli, logo and tiled floor.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"points-lines-and-angles"
							],
							"stepCount": 9
						},
						{
							"id": "units-of-measurement",
							"title": "Length, mass, capacity; converting units",
							"summary": "Is 2.5 kg more or less than 2300 g? Learn the three prefixes that make every metric conversion the same.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"decimals-and-place-value"
							],
							"stepCount": 9
						},
						{
							"id": "perimeter-and-area",
							"title": "Perimeter and area: cut and rearrange",
							"summary": "Same fence, different gardens. Measure around and inside shapes, then cut and slide them to find every area rule.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"units-of-measurement",
								"visual-multiplication",
								"points-lines-and-angles"
							],
							"stepCount": 10
						},
						{
							"id": "circles-and-pi",
							"title": "Radius, diameter, circumference and π",
							"summary": "Roll any wheel once and it travels a little more than three of its own widths. That “little more” is π.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"perimeter-and-area",
								"decimal-operations"
							],
							"stepCount": 9
						},
						{
							"id": "area-of-a-circle",
							"title": "Unrolling a circle; sectors",
							"summary": "Slice a pizza into thin wedges, line them up, and the circle turns into a rectangle. Its area is πr².",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"circles-and-pi",
								"exponents"
							],
							"stepCount": 9
						},
						{
							"id": "circle-theorems",
							"title": "Circle theorems: angles",
							"summary": "Stand anywhere on a circle and a goal on it looks exactly as wide. Two isosceles triangles explain why, and four rules follow.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"circles-and-pi",
								"triangles"
							],
							"stepCount": 9
						},
						{
							"id": "chords-and-tangents",
							"title": "Circle theorems: chords and tangents",
							"summary": "Find the centre of a broken plate with two lines, and see why a tangent always meets the radius at a right angle.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"circle-theorems",
								"congruent-triangles"
							],
							"stepCount": 9
						},
						{
							"id": "3d-shapes-and-nets",
							"title": "3D shapes and their nets",
							"summary": "Flatten a box and you get a net. Learn which flat patterns fold into solids, and a counting rule that never fails.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"perimeter-and-area"
							],
							"stepCount": 9
						},
						{
							"id": "surface-area",
							"title": "Surface area: unfold and add",
							"summary": "How much card makes a party hat? Unfold it flat, and Pythagoras finds the one length you are missing.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"3d-shapes-and-nets",
								"area-of-a-circle",
								"pythagoras-theorem"
							],
							"stepCount": 9
						},
						{
							"id": "volume",
							"title": "Volume: stacking layers; cones and spheres",
							"summary": "A tin, a cone and a ball of the same width hold amounts in the ratio 3 : 1 : 2. Pour water to see why.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"surface-area"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "coordinate-geometry",
					"num": "07",
					"title": "Coordinate Geometry & Conic Sections",
					"color": "pink",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "the-cartesian-plane",
							"title": "The Cartesian plane",
							"summary": "Two number lines, one crossing the other, and suddenly every spot on a page has its own address.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"negative-numbers"
							],
							"stepCount": 9
						},
						{
							"id": "midpoint",
							"title": "Midpoints",
							"summary": "Find the exact halfway spot between any two points by halving one line at a time.",
							"minutes": 7,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-cartesian-plane",
								"fractions-as-parts"
							],
							"stepCount": 9
						},
						{
							"id": "distance-formula",
							"title": "Distance between two points",
							"summary": "Every pair of points hides a right-angled triangle, and Pythagoras gives you the straight-line distance.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-cartesian-plane",
								"pythagoras-theorem"
							],
							"stepCount": 9
						},
						{
							"id": "section-formula",
							"title": "Dividing a segment in a ratio",
							"summary": "Cut a path into equal pieces and you can land a point anywhere along it, one-third, three-quarters, or any ratio you like.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"midpoint",
								"ratios",
								"simplifying-expressions"
							],
							"stepCount": 9
						},
						{
							"id": "slope",
							"title": "Slope: rise over run",
							"summary": "One number tells you how steep a line is, which way it tilts, and how fast it climbs.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-cartesian-plane",
								"rates-and-speed"
							],
							"stepCount": 9
						},
						{
							"id": "equation-of-a-line",
							"title": "The equation of a line, y = mx + c",
							"summary": "A starting height and a steady climb are all you need to write down every point on a line at once.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"slope",
								"substitution"
							],
							"stepCount": 10
						},
						{
							"id": "parallel-and-perpendicular-lines",
							"title": "Parallel and perpendicular lines",
							"summary": "Two slopes tell you whether lines will never meet or will cross at a perfect right angle, and a quarter turn shows why.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"equation-of-a-line"
							],
							"stepCount": 10
						},
						{
							"id": "equation-of-a-circle",
							"title": "The equation of a circle",
							"summary": "A circle is every point at one fixed distance from a centre, and the distance formula turns that sentence into an equation.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"distance-formula",
								"circles-and-pi"
							],
							"stepCount": 9
						},
						{
							"id": "conic-sections",
							"title": "Slicing a cone",
							"summary": "Tilt a flat cut through a cone and four famous curves appear, all decided by one comparison of angles.",
							"minutes": 8,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"equation-of-a-circle",
								"3d-shapes-and-nets"
							],
							"stepCount": 10
						},
						{
							"id": "parabola-focus-directrix",
							"title": "The parabola: focus and directrix",
							"summary": "One point, one line, and the rule “equally far from both” draw a perfect parabola, the shape of every satellite dish.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"conic-sections",
								"distance-formula",
								"algebraic-identities"
							],
							"stepCount": 10
						},
						{
							"id": "ellipse-and-hyperbola",
							"title": "Ellipse and hyperbola: pins and string",
							"summary": "Two pins and a loop of string draw an ellipse; change “sum” to “difference” and the same pins give a hyperbola.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"parabola-focus-directrix"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "trigonometry",
					"num": "08",
					"title": "Trigonometry",
					"color": "orange",
					"layer": "intermediate",
					"lessons": [
						{
							"id": "trig-ratios",
							"title": "sin, cos, tan: ratios that depend on angle",
							"summary": "Find the height of a kite you cannot reach, using one number that belongs to an angle.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"similar-triangles",
								"pythagoras-theorem"
							],
							"stepCount": 9
						},
						{
							"id": "special-angles",
							"title": "Exact values at 30°, 45°, 60°",
							"summary": "Cut a square and a triangle in half, and get exact trig values that a calculator can only round.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"trig-ratios",
								"irrational-numbers-and-surds"
							],
							"stepCount": 10
						},
						{
							"id": "heights-and-distances",
							"title": "Angles of elevation and depression",
							"summary": "Measure a tree you cannot climb and a boat you cannot reach, with one angle and one distance.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"trig-ratios"
							],
							"stepCount": 9
						},
						{
							"id": "bearings",
							"title": "Compass bearings",
							"summary": "Give any direction as one three-figure number, and find the way home by turning it around.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"heights-and-distances",
								"angle-relationships"
							],
							"stepCount": 9
						},
						{
							"id": "radians",
							"title": "Radian measure",
							"summary": "Wrap a circle's own radius around its edge, and you get a natural way to measure any angle.",
							"minutes": 9,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"circles-and-pi"
							],
							"stepCount": 9
						},
						{
							"id": "the-unit-circle",
							"title": "The unit circle",
							"summary": "Put a circle of radius 1 on a grid, and sin and cos work for every angle, even 150° or −30°.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"trig-ratios",
								"radians",
								"the-cartesian-plane"
							],
							"stepCount": 10
						},
						{
							"id": "trig-graphs",
							"title": "Unrolling the circle into waves",
							"summary": "Let a point go round the unit circle, plot its height, and watch the sine wave appear.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-unit-circle",
								"graph-transformations"
							],
							"stepCount": 10
						},
						{
							"id": "trig-identities",
							"title": "sin²θ + cos²θ = 1 and friends",
							"summary": "Pythagoras on the unit circle gives a rule that holds for every single angle.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"the-unit-circle",
								"expanding-brackets"
							],
							"stepCount": 10
						},
						{
							"id": "sine-and-cosine-rules",
							"title": "Sine rule, cosine rule, area ½ab sin C",
							"summary": "Measure across a lake you cannot cross, with a triangle that has no right angle at all.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"trig-ratios",
								"the-unit-circle"
							],
							"stepCount": 10
						},
						{
							"id": "inverse-trig-functions",
							"title": "Inverse trig functions",
							"summary": "Turn a ratio back into an angle, and find out why the calculator picks only one answer.",
							"minutes": 10,
							"level": "intermediate",
							"open": false,
							"version": 1,
							"requires": [
								"trig-graphs",
								"composite-and-inverse-functions"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "sequences-vectors-matrices",
					"num": "09",
					"title": "Sequences, Counting, Complex Numbers, Vectors & Matrices",
					"color": "violet",
					"layer": "advanced",
					"lessons": [
						{
							"id": "sequences-and-patterns",
							"title": "Sequences and the nth term",
							"summary": "Find the 50th shape in a matchstick pattern without building the first 49.",
							"minutes": 8,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"substitution"
							],
							"stepCount": 9
						},
						{
							"id": "arithmetic-progressions",
							"title": "Arithmetic progressions: staircases",
							"summary": "Add up 20 weeks of savings in one move by flipping a staircase.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"sequences-and-patterns",
								"solving-linear-equations"
							],
							"stepCount": 9
						},
						{
							"id": "geometric-progressions",
							"title": "Geometric progressions",
							"summary": "Double ₹1 every day for 10 days, then add it all up with one shift-and-subtract trick.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"sequences-and-patterns",
								"exponents",
								"solving-linear-equations"
							],
							"stepCount": 9
						},
						{
							"id": "infinite-geometric-series",
							"title": "Folding a square: ½ + ¼ + ⅛ + … = 1",
							"summary": "Add up infinitely many pieces and still get exactly 1, and see why.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"geometric-progressions"
							],
							"stepCount": 9
						},
						{
							"id": "counting-principle",
							"title": "The counting principle and factorials",
							"summary": "Count outfits, PINs and queues without listing a single one.",
							"minutes": 8,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"multiplication-as-repeated-addition"
							],
							"stepCount": 9
						},
						{
							"id": "permutations",
							"title": "Permutations: order matters",
							"summary": "Count every possible podium in a race of 8 runners, and see where the formula comes from.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"counting-principle"
							],
							"stepCount": 9
						},
						{
							"id": "combinations",
							"title": "Combinations: order doesn't matter",
							"summary": "Pick a team of 3 from 5 friends, and find the count by removing the orderings.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"permutations"
							],
							"stepCount": 9
						},
						{
							"id": "binomial-theorem",
							"title": "Pascal's triangle and the binomial theorem",
							"summary": "Expand (a + b) to any power by counting paths, not by multiplying brackets.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"combinations",
								"expanding-brackets",
								"exponents"
							],
							"stepCount": 9
						},
						{
							"id": "complex-numbers",
							"title": "Complex numbers and the Argand plane",
							"summary": "Find a number whose square is −1 by stepping off the number line with a quarter turn.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"number-systems",
								"the-cartesian-plane"
							],
							"stepCount": 9
						},
						{
							"id": "complex-multiplication",
							"title": "Multiplying by $i$ is a 90° turn",
							"summary": "Multiplying complex numbers turns and stretches the plane; see why the angles add.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"complex-numbers",
								"the-unit-circle",
								"expanding-brackets"
							],
							"stepCount": 10
						},
						{
							"id": "vectors",
							"title": "Vectors: tip to tail",
							"summary": "Add movements by chaining arrows, and find how far you really travelled.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"the-cartesian-plane",
								"pythagoras-theorem"
							],
							"stepCount": 9
						},
						{
							"id": "dot-product",
							"title": "The dot product as projection",
							"summary": "Measure how much one arrow points along another by looking at its shadow.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"vectors",
								"trig-ratios"
							],
							"stepCount": 9
						},
						{
							"id": "cross-product-and-3d-vectors",
							"title": "3D vectors and the cross product",
							"summary": "Step into 3D and build an arrow that stands at right angles to two others.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"dot-product"
							],
							"stepCount": 10
						},
						{
							"id": "matrices",
							"title": "Matrices: adding and multiplying",
							"summary": "Work out two friends' bills at two cafés in one go, and see why matrix order matters.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"vectors"
							],
							"stepCount": 9
						},
						{
							"id": "matrices-as-transformations",
							"title": "A 2×2 matrix moves the whole grid",
							"summary": "Read a matrix's columns to see exactly how it turns, flips, stretches or slants the plane.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"matrices",
								"symmetry-and-transformations"
							],
							"stepCount": 9
						},
						{
							"id": "determinants",
							"title": "The determinant is an area scale factor",
							"summary": "One number from a matrix says how much it stretches every area, and whether it flips the plane.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"matrices-as-transformations",
								"expanding-brackets"
							],
							"stepCount": 9
						},
						{
							"id": "lines-and-planes-in-3d",
							"title": "Lines and planes in 3D",
							"summary": "Follow a drone’s straight flight and find exactly where it meets a ceiling or a sloping wall.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"cross-product-and-3d-vectors",
								"solving-linear-equations"
							],
							"stepCount": 10
						}
					]
				},
				{
					"id": "calculus",
					"num": "10",
					"title": "Calculus",
					"color": "teal",
					"layer": "advanced",
					"lessons": [
						{
							"id": "limits-and-continuity",
							"title": "Limits: zooming in on a hole",
							"summary": "A formula breaks at one point, yet its graph still heads somewhere. That \"somewhere\" is a limit.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"other-graph-shapes",
								"factorisation"
							],
							"stepCount": 9
						},
						{
							"id": "derivative-as-slope",
							"title": "From secant to tangent",
							"summary": "Speed at one instant sounds impossible to measure. Shrink the gap, watch a table of slopes, and it appears.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"limits-and-continuity",
								"slope"
							],
							"stepCount": 9
						},
						{
							"id": "power-rule",
							"title": "The power rule and basic rules",
							"summary": "Grow a square and a cube by a sliver, and the slope of x² and x³ falls out of the picture.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"derivative-as-slope",
								"laws-of-exponents"
							],
							"stepCount": 9
						},
						{
							"id": "product-quotient-chain-rules",
							"title": "Product, quotient and chain rules",
							"summary": "Roll out a sheet of dough and turn some linked gears, and three big rules of calculus appear.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"power-rule",
								"composite-and-inverse-functions"
							],
							"stepCount": 10
						},
						{
							"id": "maxima-and-minima",
							"title": "Peaks, valleys and optimisation",
							"summary": "At the very top of a hill the ground is flat. Use that to find the biggest garden a fence can hold.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"power-rule"
							],
							"stepCount": 9
						},
						{
							"id": "integrals-and-riemann-sums",
							"title": "Area under a curve with rectangles",
							"summary": "No formula gives the area of a curved shape, so trap it between rectangles and squeeze.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"limits-and-continuity",
								"perimeter-and-area"
							],
							"stepCount": 9
						},
						{
							"id": "fundamental-theorem-of-calculus",
							"title": "Rate of change ↔ accumulated area",
							"summary": "Fill a tank and watch the water pile up. The rate at which area grows is the height of the curve.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"integrals-and-riemann-sums",
								"power-rule"
							],
							"stepCount": 9
						},
						{
							"id": "slope-fields",
							"title": "Differential equations as slope fields",
							"summary": "Know only the slope at every point? Drop a particle, let it follow the arrows, and the curve draws itself.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"fundamental-theorem-of-calculus"
							],
							"stepCount": 9
						}
					]
				},
				{
					"id": "statistics-and-probability",
					"num": "11",
					"title": "Statistics & Probability",
					"color": "pink",
					"layer": "advanced",
					"lessons": [
						{
							"id": "data-and-charts",
							"title": "Data, tally tables, bar and pie charts",
							"summary": "Turn a messy pile of answers into a picture anyone can read in two seconds.",
							"minutes": 8,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"fractions-decimals-percentages"
							],
							"stepCount": 8
						},
						{
							"id": "mean-median-mode",
							"title": "Averages: balance point, middle, most common",
							"summary": "Three different ways to find a \"typical\" number, and why they can disagree.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"data-and-charts"
							],
							"stepCount": 9
						},
						{
							"id": "spread-and-box-plots",
							"title": "Range, quartiles, IQR and box plots",
							"summary": "Two classes have the same median walk to school, yet one is far more predictable. Measure the difference.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"mean-median-mode"
							],
							"stepCount": 9
						},
						{
							"id": "standard-deviation",
							"title": "Standard deviation",
							"summary": "Build the standard deviation out of real squares, and see it as the side of the \"average square\".",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"spread-and-box-plots",
								"squares-cubes-and-roots"
							],
							"stepCount": 9
						},
						{
							"id": "histograms",
							"title": "Histograms and grouped data",
							"summary": "When groups have different widths, the honest picture uses area, not height.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"data-and-charts"
							],
							"stepCount": 9
						},
						{
							"id": "scatter-plots-and-correlation",
							"title": "Scatter plots, correlation, best-fit lines",
							"summary": "Plot two measurements at once, find the line that balances them, and learn why \"goes together\" is not \"causes\".",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"equation-of-a-line",
								"mean-median-mode"
							],
							"stepCount": 8
						},
						{
							"id": "probability-basics",
							"title": "Probability from 0 to 1",
							"summary": "Put a number on \"how likely\", then watch real experiments creep towards it.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"fractions-decimals-percentages"
							],
							"stepCount": 9
						},
						{
							"id": "sets-and-venn-diagrams",
							"title": "Sets and Venn diagrams",
							"summary": "Two overlapping circles solve puzzles about \"and\", \"or\" and \"neither\", and fix a classic probability mistake.",
							"minutes": 9,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"probability-basics"
							],
							"stepCount": 9
						},
						{
							"id": "probability-trees",
							"title": "Probability trees and sample spaces",
							"summary": "List every outcome, grow a tree, and see why you multiply along branches and add across them.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"sets-and-venn-diagrams",
								"multiplying-fractions"
							],
							"stepCount": 9
						},
						{
							"id": "conditional-probability-and-bayes",
							"title": "Conditional probability and Bayes' theorem",
							"summary": "A test is 90% accurate and you test positive. Count 1000 people and discover the real chance is about 8%.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"probability-trees"
							],
							"stepCount": 10
						},
						{
							"id": "binomial-distribution",
							"title": "The binomial distribution",
							"summary": "Guess every answer on a quiz. Count the paths on a tree to find the chance of each possible score.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"probability-trees",
								"combinations",
								"exponents"
							],
							"stepCount": 9
						},
						{
							"id": "normal-distribution",
							"title": "The Galton board and the bell curve",
							"summary": "Drop a thousand balls through a board of pegs and watch the most famous shape in statistics build itself.",
							"minutes": 10,
							"level": "advanced",
							"open": false,
							"version": 1,
							"requires": [
								"binomial-distribution",
								"standard-deviation",
								"histograms"
							],
							"stepCount": 9
						}
					]
				}
			]
		}
	],
	"categories": [
		{
			"id": "sport",
			"title": "Sport",
			"summary": "Speed guns, run chases and the best angle to shoot."
		},
		{
			"id": "space",
			"title": "Space",
			"summary": "Satellites, GPS and measuring the Earth with a stick."
		},
		{
			"id": "money",
			"title": "Money",
			"summary": "Loans, discounts and how savings grow."
		},
		{
			"id": "tech",
			"title": "Tech",
			"summary": "Screens, maps, check digits and secret messages."
		},
		{
			"id": "health",
			"title": "Health & science",
			"summary": "Medicine, outbreaks and thunderstorms."
		},
		{
			"id": "world",
			"title": "Everyday world",
			"summary": "Pizzas, ramps, earthquakes and opinion polls."
		},
		{
			"id": "ideas",
			"title": "Big ideas",
			"summary": "Famous ideas people often get wrong, from Monty Hall to infinity, made simple."
		}
	],
	"cases": [
		{
			"category": "sport",
			"uses": [
				"rates-and-speed",
				"units-of-measurement",
				"decimal-operations"
			],
			"lesson": {
				"id": "bowling-speed",
				"title": "How fast was that ball?",
				"summary": "A fast camera, two photos and one division turn a cricket ball's flight into \"150 km/h\" on the big screen.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "sport",
			"uses": [
				"rates-and-speed",
				"fractions-as-parts",
				"decimal-operations"
			],
			"lesson": {
				"id": "run-chase",
				"title": "The required run rate",
				"summary": "116 runs to win from \"14.3 overs\". Find the runs needed per over, and the trap hiding in that dot.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "sport",
			"uses": [
				"trig-ratios",
				"inverse-trig-functions",
				"maxima-and-minima"
			],
			"lesson": {
				"id": "best-kicking-angle",
				"title": "Where should the kicker stand?",
				"summary": "A rugby kicker may stand anywhere on one line. Use tan, inverse tan and the top of a curve to find the spot where the posts look widest.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "sport",
			"uses": [
				"equation-of-a-line",
				"linear-and-quadratic-graphs"
			],
			"lesson": {
				"id": "ball-tracking",
				"title": "How ball tracking predicts an LBW",
				"summary": "The ball hit the pad, not the stumps. A straight line from above and a parabola from the side tell you where it was going.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "space",
			"uses": [
				"exponents",
				"fractional-exponents",
				"circles-and-pi",
				"rates-and-speed"
			],
			"lesson": {
				"id": "geostationary-orbit",
				"title": "The satellite that never moves",
				"summary": "A TV dish points at one spot in the sky for years. Find out how high its satellite must fly, and how fast, with powers, roots and π.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "space",
			"uses": [
				"rates-and-speed",
				"equation-of-a-circle",
				"distance-formula"
			],
			"lesson": {
				"id": "gps-position",
				"title": "How your phone knows where you are",
				"summary": "Your phone times signals from satellites, turns each time into a distance, and finds the one spot where the circles meet.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "space",
			"uses": [
				"angle-relationships",
				"parallel-lines",
				"proportion-and-unitary-method",
				"circles-and-pi"
			],
			"lesson": {
				"id": "earth-size-eratosthenes",
				"title": "Measuring the Earth with a stick",
				"summary": "More than 2,000 years ago, a stick, a well and one shadow showed that the Earth is about 40,000 km round. Follow the reasoning yourself.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "space",
			"uses": [
				"pythagoras-theorem",
				"squares-cubes-and-roots",
				"expanding-brackets"
			],
			"lesson": {
				"id": "how-far-horizon",
				"title": "How far away is the horizon?",
				"summary": "Stand on a beach and the sea seems to end about 4.65 km away. Find out why, with one right triangle and the size of the Earth.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "money",
			"uses": [
				"simple-and-compound-interest",
				"geometric-progressions"
			],
			"lesson": {
				"id": "loan-emi",
				"title": "Where does a loan EMI come from?",
				"summary": "Borrow ₹5,00,000 at 9% a year for 5 years and you pay ₹10,379 a month. See exactly where that number comes from.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "money",
			"uses": [
				"percentages",
				"percentage-change"
			],
			"lesson": {
				"id": "stacked-discounts",
				"title": "20% off, then 10% more: is it 30%?",
				"summary": "A shop takes 20% off, then 10% more at the till. Find out why that is not 30% off, and what it really is.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "money",
			"uses": [
				"simple-and-compound-interest",
				"logarithms"
			],
			"lesson": {
				"id": "rule-of-72",
				"title": "When will my money double?",
				"summary": "Savings at 8% a year double in about 9 years. See why, and the quick \"rule of 72\" that tells you without a calculator.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "money",
			"uses": [
				"proportion-and-unitary-method",
				"rates-and-speed",
				"decimal-operations"
			],
			"lesson": {
				"id": "best-value-pack",
				"title": "Is the big pack really cheaper?",
				"summary": "500 g of rice for ₹45, or 1.2 kg for ₹99? Compare the price of the same amount, and see when bigger is not better.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "tech",
			"uses": [
				"ratios",
				"pythagoras-theorem",
				"similar-triangles"
			],
			"lesson": {
				"id": "screen-size",
				"title": "What \"55-inch TV\" really measures",
				"summary": "A TV's size is one slanted line. Find its width and height, and see why 65 inches is so much more than 55.",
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
				"divisibility-rules",
				"multiplication-as-repeated-addition",
				"column-addition-and-subtraction"
			],
			"lesson": {
				"id": "check-digits",
				"title": "The last digit that catches typos",
				"summary": "Type one digit of a card number wrong and the website knows at once. Here is the little sum that catches you.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "tech",
			"uses": [
				"rates-and-speed",
				"combinations"
			],
			"lesson": {
				"id": "shortest-route",
				"title": "How maps find the fastest route",
				"summary": "Even a small grid of streets hides thousands of routes. See the trick that lets a map app skip almost all of them.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "tech",
			"uses": [
				"division-as-sharing",
				"exponents",
				"laws-of-exponents"
			],
			"lesson": {
				"id": "secret-messages",
				"title": "Agreeing a secret in public",
				"summary": "Two people agree a secret number while a listener reads every message. A clock and the laws of powers make it work.",
				"minutes": 7,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 8
			}
		},
		{
			"category": "health",
			"uses": [
				"squares-cubes-and-roots",
				"substitution"
			],
			"lesson": {
				"id": "bmi",
				"title": "Why BMI divides by height squared",
				"summary": "BMI is weight divided by height times height. Work it out, see why the height is squared, and learn what the number can't tell you.",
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
				"exponents",
				"exponential-and-log-graphs"
			],
			"lesson": {
				"id": "medicine-half-life",
				"title": "How long does a dose last?",
				"summary": "Your body clears caffeine and medicines by halves, not in equal chunks. Follow a morning coffee through the day.",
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
				"geometric-progressions",
				"infinite-geometric-series"
			],
			"lesson": {
				"id": "outbreak-r-number",
				"title": "R: why 2 vs 0.9 changes everything",
				"summary": "One number decides whether an outbreak grows or fades away. A geometric series shows why.",
				"minutes": 6,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "health",
			"uses": [
				"rates-and-speed",
				"units-of-measurement"
			],
			"lesson": {
				"id": "thunder-distance",
				"title": "Count the seconds to the lightning",
				"summary": "See the flash, count to the boom, divide by 3. Why counting tells you how far away a storm is.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "world",
			"uses": [
				"area-of-a-circle",
				"squares-cubes-and-roots"
			],
			"lesson": {
				"id": "pizza-size",
				"title": "One big pizza or two small ones?",
				"summary": "Two 8-inch pizzas sound like more than one 12-inch. The area of a circle says otherwise.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "world",
			"uses": [
				"slope",
				"ratios",
				"trig-ratios"
			],
			"lesson": {
				"id": "ramp-slope",
				"title": "How steep can a wheelchair ramp be?",
				"summary": "A ramp rule of \"1 in 12\" turns four small steps into a 7.2 m ramp. Slope, ratio and tangent explain why.",
				"minutes": 6,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "world",
			"uses": [
				"logarithms",
				"laws-of-exponents",
				"fractional-exponents"
			],
			"lesson": {
				"id": "earthquake-scale",
				"title": "Why magnitude 7 is not \"a bit worse\" than 6",
				"summary": "Each step on the earthquake scale multiplies the shaking by 10. Powers of ten show how fast that adds up.",
				"minutes": 6,
				"level": "beginner",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 7
			}
		},
		{
			"category": "world",
			"uses": [
				"probability-basics",
				"normal-distribution",
				"squares-cubes-and-roots"
			],
			"lesson": {
				"id": "opinion-polls",
				"title": "How 1,000 people speak for a billion",
				"summary": "A poll asks fewer than one person in a million, yet it is usually within 3%. A square root explains why.",
				"minutes": 7,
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
				"pythagoras-theorem",
				"squares-cubes-and-roots",
				"perimeter-and-area"
			],
			"lesson": {
				"id": "pythagoras-theorem-simplified",
				"title": "Pythagoras' theorem: it's about squares",
				"summary": "Everyone remembers a² + b² = c². Fewer know it is a fact about the areas of three squares, and that it fails for every triangle without a right angle.",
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
				"circles-and-pi",
				"irrational-numbers-and-surds"
			],
			"lesson": {
				"id": "pi-is-not-22-7",
				"title": "π is not 22/7",
				"summary": "You were told π is 22/7, or 3.14. Both are handy, both are slightly wrong, and π itself never ends. Roll a wheel and see where it comes from.",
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
				"decimals-and-place-value",
				"fractions-decimals-percentages"
			],
			"lesson": {
				"id": "point-nine-recurring",
				"title": "0.999… is exactly 1",
				"summary": "Most people feel 0.999… must be a tiny bit less than 1. It is not: it is 1, written another way. Three short arguments show why.",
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
				"even-and-odd",
				"number-systems",
				"decimals-and-place-value"
			],
			"lesson": {
				"id": "infinity-sizes",
				"title": "Infinity comes in different sizes",
				"summary": "Infinity is not just a very big number, and not all infinities are equal. Pair things up, visit a hotel with endless rooms, and meet a bigger infinity.",
				"minutes": 8,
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
				"probability-basics",
				"probability-trees",
				"conditional-probability-and-bayes"
			],
			"lesson": {
				"id": "monty-hall",
				"title": "The Monty Hall problem: why you should switch",
				"summary": "Two doors left, one car: surely it is 50/50? No. Switching wins 2 times in 3, and you can count why.",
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
				"probability-basics",
				"probability-trees",
				"combinations"
			],
			"lesson": {
				"id": "birthday-paradox",
				"title": "The birthday paradox: 23 people is enough",
				"summary": "How many people do you need for a 50% chance that two share a birthday? Not 183. Just 23.",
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
				"probability-basics",
				"probability-trees"
			],
			"lesson": {
				"id": "gamblers-fallacy",
				"title": "The gambler's fallacy: tails is never \"due\"",
				"summary": "Five heads in a row, so tails must be next? A coin has no memory. Here is what the law of averages really says.",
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
				"conditional-probability-and-bayes",
				"probability-trees",
				"percentages"
			],
			"lesson": {
				"id": "bayes-theorem",
				"title": "Bayes' theorem: why a positive test can be a false alarm",
				"summary": "A 99% accurate test says you have a rare disease. The chance it is right can be about 9%. Count 100,000 people to see why.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 9
			}
		},
		{
			"category": "ideas",
			"uses": [
				"probability-basics",
				"mean-median-mode",
				"standard-deviation",
				"normal-distribution"
			],
			"lesson": {
				"id": "central-limit-theorem",
				"title": "The central limit theorem: why averages make bells",
				"summary": "Not everything in nature is bell-shaped. But average enough random things and a bell appears, whatever they looked like to begin with.",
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
				"scatter-plots-and-correlation",
				"probability-basics"
			],
			"lesson": {
				"id": "correlation-causation",
				"title": "Correlation is not causation: the ice-cream trap",
				"summary": "Ice-cream sales and drownings rise and fall together. Ice cream is not to blame. Here is how two things can move together without one causing the other.",
				"minutes": 7,
				"level": "advanced",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 9
			}
		},
		{
			"category": "ideas",
			"uses": [
				"exponents",
				"simple-and-compound-interest",
				"exponential-and-log-graphs"
			],
			"lesson": {
				"id": "exponential-growth",
				"title": "Exponential growth: why doubling beats everything",
				"summary": "A pond is full of lilies on day 30. When was it half full? Not day 15. Doubling outruns any steady adding, and our instincts keep missing it.",
				"minutes": 7,
				"level": "intermediate",
				"open": true,
				"version": 1,
				"requires": [],
				"stepCount": 9
			}
		},
		{
			"category": "ideas",
			"uses": [
				"irrational-numbers-and-surds",
				"pythagoras-theorem",
				"number-systems"
			],
			"lesson": {
				"id": "godel-incompleteness",
				"title": "Gödel's incompleteness: maths is not broken",
				"summary": "Gödel did not prove that maths is broken or that nothing can be known. He proved something stranger: no single consistent rulebook can prove every truth about whole numbers.",
				"minutes": 8,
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
	"3d-shapes-and-nets": () => import("./subjects/math/06-geometry-and-measurement/16-3d-shapes-and-nets"),
	"adding-and-subtracting-integers": () => import("./subjects/math/01-number-sense/05-adding-and-subtracting-integers"),
	"adding-subtracting-fractions": () => import("./subjects/math/02-fractions-ratios-percentages/06-adding-subtracting-fractions"),
	"addition-as-combining": () => import("./subjects/math/00-counting-and-operations/03-addition-as-combining"),
	"algebraic-identities": () => import("./subjects/math/04-algebra/08-algebraic-identities"),
	"angle-relationships": () => import("./subjects/math/06-geometry-and-measurement/02-angle-relationships"),
	"area-of-a-circle": () => import("./subjects/math/06-geometry-and-measurement/13-area-of-a-circle"),
	"arithmetic-progressions": () => import("./subjects/math/09-sequences-vectors-matrices/02-arithmetic-progressions"),
	"ball-tracking": () => import("./cases/ball-tracking"),
	"bayes-theorem": () => import("./ideas/bayes-theorem"),
	"bearings": () => import("./subjects/math/08-trigonometry/04-bearings"),
	"best-kicking-angle": () => import("./cases/best-kicking-angle"),
	"best-value-pack": () => import("./cases/best-value-pack"),
	"binomial-distribution": () => import("./subjects/math/11-statistics-and-probability/11-binomial-distribution"),
	"binomial-theorem": () => import("./subjects/math/09-sequences-vectors-matrices/08-binomial-theorem"),
	"birthday-paradox": () => import("./ideas/birthday-paradox"),
	"bmi": () => import("./cases/bmi"),
	"bowling-speed": () => import("./cases/bowling-speed"),
	"central-limit-theorem": () => import("./ideas/central-limit-theorem"),
	"check-digits": () => import("./cases/check-digits"),
	"chords-and-tangents": () => import("./subjects/math/06-geometry-and-measurement/15-chords-and-tangents"),
	"circle-theorems": () => import("./subjects/math/06-geometry-and-measurement/14-circle-theorems"),
	"circles-and-pi": () => import("./subjects/math/06-geometry-and-measurement/12-circles-and-pi"),
	"column-addition-and-subtraction": () => import("./subjects/math/01-number-sense/02-column-addition-and-subtraction"),
	"combinations": () => import("./subjects/math/09-sequences-vectors-matrices/07-combinations"),
	"comparing-fractions": () => import("./subjects/math/02-fractions-ratios-percentages/04-comparing-fractions"),
	"comparing-numbers": () => import("./subjects/math/00-counting-and-operations/02-comparing-numbers"),
	"completing-the-square": () => import("./subjects/math/04-algebra/13-completing-the-square"),
	"complex-multiplication": () => import("./subjects/math/09-sequences-vectors-matrices/10-complex-multiplication"),
	"complex-numbers": () => import("./subjects/math/09-sequences-vectors-matrices/09-complex-numbers"),
	"composite-and-inverse-functions": () => import("./subjects/math/05-functions-and-graphs/07-composite-and-inverse-functions"),
	"conditional-probability-and-bayes": () => import("./subjects/math/11-statistics-and-probability/10-conditional-probability-and-bayes"),
	"congruent-triangles": () => import("./subjects/math/06-geometry-and-measurement/05-congruent-triangles"),
	"conic-sections": () => import("./subjects/math/07-coordinate-geometry/09-conic-sections"),
	"correlation-causation": () => import("./ideas/correlation-causation"),
	"counting-principle": () => import("./subjects/math/09-sequences-vectors-matrices/05-counting-principle"),
	"cross-product-and-3d-vectors": () => import("./subjects/math/09-sequences-vectors-matrices/13-cross-product-and-3d-vectors"),
	"data-and-charts": () => import("./subjects/math/11-statistics-and-probability/01-data-and-charts"),
	"decimal-operations": () => import("./subjects/math/02-fractions-ratios-percentages/10-decimal-operations"),
	"decimals-and-place-value": () => import("./subjects/math/02-fractions-ratios-percentages/09-decimals-and-place-value"),
	"derivative-as-slope": () => import("./subjects/math/10-calculus/02-derivative-as-slope"),
	"determinants": () => import("./subjects/math/09-sequences-vectors-matrices/16-determinants"),
	"direct-and-inverse-variation": () => import("./subjects/math/02-fractions-ratios-percentages/18-direct-and-inverse-variation"),
	"distance-formula": () => import("./subjects/math/07-coordinate-geometry/03-distance-formula"),
	"distance-time-graphs": () => import("./subjects/math/05-functions-and-graphs/08-distance-time-graphs"),
	"dividing-fractions": () => import("./subjects/math/02-fractions-ratios-percentages/08-dividing-fractions"),
	"divisibility-rules": () => import("./subjects/math/01-number-sense/10-divisibility-rules"),
	"division-as-sharing": () => import("./subjects/math/00-counting-and-operations/07-division-as-sharing"),
	"domain-and-range": () => import("./subjects/math/05-functions-and-graphs/02-domain-and-range"),
	"dot-product": () => import("./subjects/math/09-sequences-vectors-matrices/12-dot-product"),
	"earth-size-eratosthenes": () => import("./cases/earth-size-eratosthenes"),
	"earthquake-scale": () => import("./cases/earthquake-scale"),
	"ellipse-and-hyperbola": () => import("./subjects/math/07-coordinate-geometry/11-ellipse-and-hyperbola"),
	"equation-of-a-circle": () => import("./subjects/math/07-coordinate-geometry/08-equation-of-a-circle"),
	"equation-of-a-line": () => import("./subjects/math/07-coordinate-geometry/06-equation-of-a-line"),
	"equivalent-fractions": () => import("./subjects/math/02-fractions-ratios-percentages/03-equivalent-fractions"),
	"even-and-odd": () => import("./subjects/math/00-counting-and-operations/09-even-and-odd"),
	"expanding-brackets": () => import("./subjects/math/04-algebra/04-expanding-brackets"),
	"exponential-and-log-graphs": () => import("./subjects/math/05-functions-and-graphs/09-exponential-and-log-graphs"),
	"exponential-growth": () => import("./ideas/exponential-growth"),
	"exponents": () => import("./subjects/math/03-powers-roots-logs/01-exponents"),
	"factorisation": () => import("./subjects/math/04-algebra/09-factorisation"),
	"factors-and-multiples": () => import("./subjects/math/01-number-sense/11-factors-and-multiples"),
	"forming-equations": () => import("./subjects/math/04-algebra/05-forming-equations"),
	"fraction-of-a-quantity": () => import("./subjects/math/02-fractions-ratios-percentages/02-fraction-of-a-quantity"),
	"fractional-exponents": () => import("./subjects/math/03-powers-roots-logs/04-fractional-exponents"),
	"fractions-as-parts": () => import("./subjects/math/02-fractions-ratios-percentages/01-fractions-as-parts"),
	"fractions-decimals-percentages": () => import("./subjects/math/02-fractions-ratios-percentages/11-fractions-decimals-percentages"),
	"fundamental-theorem-of-calculus": () => import("./subjects/math/10-calculus/07-fundamental-theorem-of-calculus"),
	"gamblers-fallacy": () => import("./ideas/gamblers-fallacy"),
	"geometric-progressions": () => import("./subjects/math/09-sequences-vectors-matrices/03-geometric-progressions"),
	"geostationary-orbit": () => import("./cases/geostationary-orbit"),
	"godel-incompleteness": () => import("./ideas/godel-incompleteness"),
	"gps-position": () => import("./cases/gps-position"),
	"graph-transformations": () => import("./subjects/math/05-functions-and-graphs/06-graph-transformations"),
	"hcf-and-lcm": () => import("./subjects/math/01-number-sense/14-hcf-and-lcm"),
	"heights-and-distances": () => import("./subjects/math/08-trigonometry/03-heights-and-distances"),
	"histograms": () => import("./subjects/math/11-statistics-and-probability/05-histograms"),
	"hook-advanced": () => import("./subjects/math/hooks/hook-advanced"),
	"hook-beginner": () => import("./subjects/math/hooks/hook-beginner"),
	"hook-intermediate": () => import("./subjects/math/hooks/hook-intermediate"),
	"how-far-horizon": () => import("./cases/how-far-horizon"),
	"infinite-geometric-series": () => import("./subjects/math/09-sequences-vectors-matrices/04-infinite-geometric-series"),
	"infinity-sizes": () => import("./ideas/infinity-sizes"),
	"integrals-and-riemann-sums": () => import("./subjects/math/10-calculus/06-integrals-and-riemann-sums"),
	"inverse-trig-functions": () => import("./subjects/math/08-trigonometry/10-inverse-trig-functions"),
	"irrational-numbers-and-surds": () => import("./subjects/math/03-powers-roots-logs/06-irrational-numbers-and-surds"),
	"laws-of-exponents": () => import("./subjects/math/03-powers-roots-logs/02-laws-of-exponents"),
	"laws-of-logarithms": () => import("./subjects/math/03-powers-roots-logs/09-laws-of-logarithms"),
	"limits-and-continuity": () => import("./subjects/math/10-calculus/01-limits-and-continuity"),
	"linear-and-quadratic-graphs": () => import("./subjects/math/05-functions-and-graphs/04-linear-and-quadratic-graphs"),
	"linear-inequalities": () => import("./subjects/math/04-algebra/10-linear-inequalities"),
	"linear-programming": () => import("./subjects/math/04-algebra/16-linear-programming"),
	"lines-and-planes-in-3d": () => import("./subjects/math/09-sequences-vectors-matrices/17-lines-and-planes-in-3d"),
	"loan-emi": () => import("./cases/loan-emi"),
	"logarithms": () => import("./subjects/math/03-powers-roots-logs/08-logarithms"),
	"matrices": () => import("./subjects/math/09-sequences-vectors-matrices/14-matrices"),
	"matrices-as-transformations": () => import("./subjects/math/09-sequences-vectors-matrices/15-matrices-as-transformations"),
	"maxima-and-minima": () => import("./subjects/math/10-calculus/05-maxima-and-minima"),
	"mean-median-mode": () => import("./subjects/math/11-statistics-and-probability/02-mean-median-mode"),
	"medicine-half-life": () => import("./cases/medicine-half-life"),
	"midpoint": () => import("./subjects/math/07-coordinate-geometry/02-midpoint"),
	"mixed-numbers": () => import("./subjects/math/02-fractions-ratios-percentages/05-mixed-numbers"),
	"monty-hall": () => import("./ideas/monty-hall"),
	"multiplication-as-repeated-addition": () => import("./subjects/math/00-counting-and-operations/06-multiplication-as-repeated-addition"),
	"multiplying-and-dividing-integers": () => import("./subjects/math/01-number-sense/06-multiplying-and-dividing-integers"),
	"multiplying-fractions": () => import("./subjects/math/02-fractions-ratios-percentages/07-multiplying-fractions"),
	"negative-numbers": () => import("./subjects/math/01-number-sense/04-negative-numbers"),
	"normal-distribution": () => import("./subjects/math/11-statistics-and-probability/12-normal-distribution"),
	"number-systems": () => import("./subjects/math/03-powers-roots-logs/07-number-systems"),
	"opinion-polls": () => import("./cases/opinion-polls"),
	"order-of-operations": () => import("./subjects/math/01-number-sense/09-order-of-operations"),
	"other-graph-shapes": () => import("./subjects/math/05-functions-and-graphs/05-other-graph-shapes"),
	"outbreak-r-number": () => import("./cases/outbreak-r-number"),
	"parabola-focus-directrix": () => import("./subjects/math/07-coordinate-geometry/10-parabola-focus-directrix"),
	"parallel-and-perpendicular-lines": () => import("./subjects/math/07-coordinate-geometry/07-parallel-and-perpendicular-lines"),
	"parallel-lines": () => import("./subjects/math/06-geometry-and-measurement/03-parallel-lines"),
	"percentage-change": () => import("./subjects/math/02-fractions-ratios-percentages/14-percentage-change"),
	"percentages": () => import("./subjects/math/02-fractions-ratios-percentages/13-percentages"),
	"perimeter-and-area": () => import("./subjects/math/06-geometry-and-measurement/11-perimeter-and-area"),
	"permutations": () => import("./subjects/math/09-sequences-vectors-matrices/06-permutations"),
	"pi-is-not-22-7": () => import("./ideas/pi-is-not-22-7"),
	"pizza-size": () => import("./cases/pizza-size"),
	"place-value": () => import("./subjects/math/01-number-sense/01-place-value"),
	"plotting-graphs": () => import("./subjects/math/05-functions-and-graphs/03-plotting-graphs"),
	"point-nine-recurring": () => import("./ideas/point-nine-recurring"),
	"points-lines-and-angles": () => import("./subjects/math/06-geometry-and-measurement/01-points-lines-and-angles"),
	"polynomials": () => import("./subjects/math/04-algebra/15-polynomials"),
	"power-rule": () => import("./subjects/math/10-calculus/03-power-rule"),
	"prime-and-composite": () => import("./subjects/math/01-number-sense/12-prime-and-composite"),
	"prime-factorisation": () => import("./subjects/math/01-number-sense/13-prime-factorisation"),
	"probability-basics": () => import("./subjects/math/11-statistics-and-probability/07-probability-basics"),
	"probability-trees": () => import("./subjects/math/11-statistics-and-probability/09-probability-trees"),
	"product-quotient-chain-rules": () => import("./subjects/math/10-calculus/04-product-quotient-chain-rules"),
	"properties-of-operations": () => import("./subjects/math/00-counting-and-operations/08-properties-of-operations"),
	"proportion-and-unitary-method": () => import("./subjects/math/02-fractions-ratios-percentages/16-proportion-and-unitary-method"),
	"pythagoras-theorem": () => import("./subjects/math/06-geometry-and-measurement/07-pythagoras-theorem"),
	"pythagoras-theorem-simplified": () => import("./ideas/pythagoras-theorem-simplified"),
	"quadratic-formula": () => import("./subjects/math/04-algebra/14-quadratic-formula"),
	"quadrilaterals-and-polygons": () => import("./subjects/math/06-geometry-and-measurement/08-quadrilaterals-and-polygons"),
	"radians": () => import("./subjects/math/08-trigonometry/05-radians"),
	"ramp-slope": () => import("./cases/ramp-slope"),
	"rates-and-speed": () => import("./subjects/math/02-fractions-ratios-percentages/17-rates-and-speed"),
	"ratios": () => import("./subjects/math/02-fractions-ratios-percentages/15-ratios"),
	"rearranging-formulae": () => import("./subjects/math/04-algebra/07-rearranging-formulae"),
	"rounding-and-estimation": () => import("./subjects/math/01-number-sense/15-rounding-and-estimation"),
	"rule-of-72": () => import("./cases/rule-of-72"),
	"run-chase": () => import("./cases/run-chase"),
	"scatter-plots-and-correlation": () => import("./subjects/math/11-statistics-and-probability/06-scatter-plots-and-correlation"),
	"scientific-notation": () => import("./subjects/math/03-powers-roots-logs/05-scientific-notation"),
	"screen-size": () => import("./cases/screen-size"),
	"secret-messages": () => import("./cases/secret-messages"),
	"section-formula": () => import("./subjects/math/07-coordinate-geometry/04-section-formula"),
	"sequences-and-patterns": () => import("./subjects/math/09-sequences-vectors-matrices/01-sequences-and-patterns"),
	"sets-and-venn-diagrams": () => import("./subjects/math/11-statistics-and-probability/08-sets-and-venn-diagrams"),
	"shortest-route": () => import("./cases/shortest-route"),
	"significant-figures-and-bounds": () => import("./subjects/math/02-fractions-ratios-percentages/12-significant-figures-and-bounds"),
	"similar-triangles": () => import("./subjects/math/06-geometry-and-measurement/06-similar-triangles"),
	"simple-and-compound-interest": () => import("./subjects/math/02-fractions-ratios-percentages/19-simple-and-compound-interest"),
	"simplifying-expressions": () => import("./subjects/math/04-algebra/03-simplifying-expressions"),
	"simultaneous-equations": () => import("./subjects/math/04-algebra/11-simultaneous-equations"),
	"sine-and-cosine-rules": () => import("./subjects/math/08-trigonometry/09-sine-and-cosine-rules"),
	"slope": () => import("./subjects/math/07-coordinate-geometry/05-slope"),
	"slope-fields": () => import("./subjects/math/10-calculus/08-slope-fields"),
	"solving-linear-equations": () => import("./subjects/math/04-algebra/06-solving-linear-equations"),
	"solving-quadratics-by-factoring": () => import("./subjects/math/04-algebra/12-solving-quadratics-by-factoring"),
	"special-angles": () => import("./subjects/math/08-trigonometry/02-special-angles"),
	"spread-and-box-plots": () => import("./subjects/math/11-statistics-and-probability/03-spread-and-box-plots"),
	"squares-cubes-and-roots": () => import("./subjects/math/03-powers-roots-logs/03-squares-cubes-and-roots"),
	"stacked-discounts": () => import("./cases/stacked-discounts"),
	"standard-deviation": () => import("./subjects/math/11-statistics-and-probability/04-standard-deviation"),
	"substitution": () => import("./subjects/math/04-algebra/02-substitution"),
	"subtraction-as-taking-away": () => import("./subjects/math/00-counting-and-operations/04-subtraction-as-taking-away"),
	"surface-area": () => import("./subjects/math/06-geometry-and-measurement/17-surface-area"),
	"symmetry-and-transformations": () => import("./subjects/math/06-geometry-and-measurement/09-symmetry-and-transformations"),
	"the-cartesian-plane": () => import("./subjects/math/07-coordinate-geometry/01-the-cartesian-plane"),
	"the-equals-sign": () => import("./subjects/math/00-counting-and-operations/05-the-equals-sign"),
	"the-number-line": () => import("./subjects/math/01-number-sense/03-the-number-line"),
	"the-unit-circle": () => import("./subjects/math/08-trigonometry/06-the-unit-circle"),
	"thunder-distance": () => import("./cases/thunder-distance"),
	"triangles": () => import("./subjects/math/06-geometry-and-measurement/04-triangles"),
	"trig-graphs": () => import("./subjects/math/08-trigonometry/07-trig-graphs"),
	"trig-identities": () => import("./subjects/math/08-trigonometry/08-trig-identities"),
	"trig-ratios": () => import("./subjects/math/08-trigonometry/01-trig-ratios"),
	"units-of-measurement": () => import("./subjects/math/06-geometry-and-measurement/10-units-of-measurement"),
	"variables-and-expressions": () => import("./subjects/math/04-algebra/01-variables-and-expressions"),
	"vectors": () => import("./subjects/math/09-sequences-vectors-matrices/11-vectors"),
	"visual-division": () => import("./subjects/math/01-number-sense/08-visual-division"),
	"visual-multiplication": () => import("./subjects/math/01-number-sense/07-visual-multiplication"),
	"volume": () => import("./subjects/math/06-geometry-and-measurement/18-volume"),
	"what-is-a-function": () => import("./subjects/math/05-functions-and-graphs/01-what-is-a-function"),
	"what-is-a-number": () => import("./subjects/math/00-counting-and-operations/01-what-is-a-number"),
};
