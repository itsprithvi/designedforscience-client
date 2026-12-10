import type { Entity, Tone } from '@dfs/engine';
import { animal, chromosome, punnett } from '@dfs/kit-bio-2d';
import { axes, panel, plot, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 10, `sex-determination`.
 * Facts (NCERT Class 12 ch. 4/5, Campbell): humans XX female, XY male;
 * every egg carries an X, sperm carry X or Y in equal numbers, so the
 * sperm decides; the SRY gene on the short arm of the Y starts testis
 * development (Sinclair et al. 1990); rare XX males carry SRY on an X,
 * rare XY females have a non-working SRY. Grasshopper XO (female XX, male
 * X only), birds ZW (female ZW, male ZZ), honeybee haplodiploidy
 * (fertilised eggs → females, 2n = 32; unfertilised → males, n = 16).
 * Temperature-dependent sex determination in many turtles (warm → mostly
 * female; pivotal temperature about 29 °C in many sea turtles) and in all
 * crocodilians studied (pattern differs). Jensen et al. 2018: over 99 %
 * of young green turtles from the warm northern Great Barrier Reef
 * beaches were female. Sex ratio at birth worldwide about 105 boys per
 * 100 girls (WHO). The turtle-response curve is a schematic, not data.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function oval(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}

/** An egg cell: a big circle with a letter. */
function egg(p: string, x: number, y: number, letter: string): Entities {
	return {
		[`${p}c`]: polygon(oval(x, y, 30, 30), { tone: 'error', fill: 0.15, width: 2 }),
		[`${p}t`]: T(x, y, letter, 18, { tone: 'error' })
	};
}

/** A sperm cell pointing right, head at (x, y), with a letter on the head. */
function sperm(p: string, x: number, y: number, letter: string): Entities {
	const tail: number[] = [];
	for (let i = 0; i <= 14; i++) tail.push(x - 16 - i * 5, y + Math.sin(i * 0.9) * 4);
	return {
		[`${p}h`]: polygon(oval(x, y, 16, 12), { tone: 'blue', fill: 0.15, width: 2 }),
		[`${p}l`]: polygon(tail, { open: true, tone: 'blue', width: 2 }),
		[`${p}t`]: T(x, y, letter, 16, { tone: 'blue' })
	};
}

// X: long, centromere about 0.39; Y: short, centromere near the top.
const xChr = (x: number, y: number, tone: Tone, o: Record<string, unknown> = {}) =>
	chromosome(x, y, 'single', { h: 110, centromere: 0.39, tone, ...o });
const yChr = (x: number, y: number, o: Record<string, unknown> = {}) =>
	chromosome(x, y, 'single', { h: 40, centromere: 0.2, tone: 'blue', ...o });

// ── Scenes ──────────────────────────────────────────────────────────────────
function nest(): Entities {
	const out: Entities = {
		sand: polygon([60, 330, 120, 270, 200, 250, 280, 270, 340, 330], {
			tone: 'given',
			fill: 0.35,
			width: 2
		}),
		ground: segment(40, 330, 360, 330, { width: 2, tone: 'muted' }),
		therm: rect(300, 140, 14, 120, { tone: 'muted', fill: 0.05, width: 2 }),
		thermR: rect(302, 190, 10, 70, { tone: 'error', fill: 0.7, width: 0 }),
		thermB: polygon(oval(307, 268, 13, 13), { tone: 'error', fill: 0.7, width: 2 }),
		nestL: T(200, 370, 'turtle nest: warmer sand → mostly females', 15),
		nestL2: T(200, 395, '(in many turtle species)', 14, { bold: false }),
		human: animal(600, 240, 'human', { s: 0.9 }),
		q: T(600, 110, 'In humans: what decides?', 17),
		qm: T(700, 220, '?', 48, { tone: 'unknown' })
	};
	[
		[150, 300],
		[180, 288],
		[210, 300],
		[240, 290],
		[195, 315]
	].forEach(([x, y], i) => {
		out[`e${i}`] = polygon(oval(x!, y!, 13, 10), { tone: 'ink', fill: 0.1, width: 1.8 });
	});
	return out;
}

function parents(gametes: boolean): Entities {
	const out: Entities = {
		mumBox: rect(70, 60, 260, 170, { tone: 'error', fill: 0.04, width: 1.5 }),
		mumL: T(200, 82, 'mother: XX', 17, { tone: 'error' }),
		mx1: xChr(160, 160, 'error'),
		mx2: xChr(240, 160, 'error'),
		dadBox: rect(470, 60, 260, 170, { tone: 'blue', fill: 0.04, width: 1.5 }),
		dadL: T(600, 82, 'father: XY', 17, { tone: 'blue' }),
		dx: xChr(560, 160, 'blue'),
		dy: yChr(640, 160)
	};
	if (gametes) {
		Object.assign(
			out,
			{ ma: arrow(200, 240, 200, 290, 'muted'), da: arrow(600, 240, 600, 290, 'muted') },
			egg('g1', 150, 340, 'X'),
			egg('g2', 250, 340, 'X'),
			sperm('s1', 580, 320, 'X'),
			sperm('s2', 700, 365, 'Y'),
			{
				eggL: T(200, 400, 'every egg: one X', 15, { tone: 'error' }),
				spL: T(620, 410, 'sperm: half X, half Y', 15, { tone: 'blue' })
			}
		);
	}
	return out;
}

function square(): Entities {
	return {
		p: punnett(260, 245, ['Aa', 'Aa'], {
			gametesTop: ['X', 'X'],
			gametesSide: ['X', 'Y'],
			titles: ['eggs', 'sperm'],
			shade: ['XY'],
			shadeTone: 'blue'
		}),
		res: panel(
			470,
			120,
			300,
			['XX: girl, 2 squares of 4', 'XY: boy, 2 squares of 4', 'Each child: about 1 in 2'],
			{
				title: 'Result',
				size: 16,
				highlight: 2
			}
		)
	};
}

function whoDecides(): Entities {
	return {
		...egg('a', 130, 130, 'X'),
		...sperm('b', 310, 130, 'X'),
		pa: T(192, 130, '+', 22),
		ra: arrow(345, 130, 420, 130, 'muted'),
		girl: T(520, 130, 'XX: girl', 20, { tone: 'error' }),
		...egg('c', 130, 280, 'X'),
		...sperm('d', 310, 280, 'Y'),
		pc: T(192, 280, '+', 22),
		rc: arrow(345, 280, 420, 280, 'muted'),
		boy: T(520, 280, 'XY: boy', 20, { tone: 'blue' }),
		note: T(400, 380, 'The egg is the same both times. Only the sperm differs.', 17)
	};
}

function sry(): Entities {
	return {
		y: yChr(150, 200, {
			h: 150,
			genes: [{ at: 0.08, text: 'SRY', tone: 'accent' }]
		}),
		yL: T(150, 330, 'Y chromosome', 16, { tone: 'blue' }),
		a1: arrow(260, 165, 400, 120, 'accent'),
		yes: panel(
			410,
			80,
			360,
			['SRY switched on', 'Early gonads become testes', 'Testes make testosterone'],
			{
				title: 'With a working SRY',
				size: 16
			}
		),
		a2: arrow(260, 250, 400, 300, 'muted'),
		no: panel(410, 260, 360, ['No SRY signal', 'Early gonads become ovaries'], {
			title: 'Without one',
			size: 16
		})
	};
}

function otherAnimals(bees: boolean): Entities {
	const rows = [
		['Animal', 'Female', 'Male', 'Who decides'],
		['Humans, fruit fly', 'XX', 'XY', 'sperm'],
		['Grasshopper', 'XX', 'X only (XO)', 'sperm'],
		['Birds', 'ZW', 'ZZ', 'egg']
	];
	if (bees)
		rows.push([
			'Honeybee',
			'from a fertilised egg',
			'from an unfertilised egg',
			'fertilised or not'
		]);
	return {
		t: table(40, 70, rows, {
			colW: bees ? [170, 190, 210, 170] : [190, 150, 170, 170],
			rowH: 44,
			header: true,
			size: 16,
			highlightRow: bees ? 4 : 3
		}),
		ins: animal(140, 360, 'insect', { s: 0.5 }),
		brd: animal(400, 360, 'bird', { s: 0.5 }),
		...(bees
			? {
					bee: T(640, 340, 'queen and workers: 32 chromosomes', 15),
					bee2: T(640, 368, 'drones: 16 chromosomes', 15)
				}
			: {})
	};
}

const F = { x: 90, y: 80, w: 420, h: 280, xmin: 24, xmax: 34, ymin: 0, ymax: 100 };
function tempCurve(): Entities {
	const pts: number[] = [];
	for (let t = 24; t <= 34.001; t += 0.25) pts.push(t, 100 / (1 + Math.exp(-(t - 29) * 1.6)));
	return {
		ax: axes(F, { xstep: 2, ystep: 25, xlabel: 'nest temperature (°C)', ylabel: '% female' }),
		c: plot(F, pts, { tone: 'accent', width: 3 }),
		pivot: segment(300, 80, 300, 360, { width: 1.5, tone: 'muted', dashed: true }),
		pivL: T(300, 60, 'about 29 °C: half and half', 15),
		note: panel(
			560,
			100,
			215,
			['Cooler: more males', 'Warmer: more females', 'Shape only, not data'],
			{
				title: 'Many sea turtles',
				size: 15
			}
		)
	};
}

function recapScene(): Entities {
	return {
		t: table(
			60,
			70,
			[
				['System', 'Female', 'Male', 'Decided by'],
				['XY (humans)', 'XX', 'XY', 'the sperm'],
				['XO (grasshopper)', 'XX', 'XO', 'the sperm'],
				['ZW (birds)', 'ZW', 'ZZ', 'the egg'],
				['Haplodiploid (bees)', '2n', 'n', 'fertilised or not'],
				['Temperature (turtles)', 'warm', 'cool', 'the nest']
			],
			{ colW: [210, 120, 120, 230], rowH: 44, header: true, size: 16, highlightRow: 1 }
		),
		note: T(400, 375, 'In humans the father’s sperm decides, by chance.', 18, { tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'sex-determination',
	title: 'Boy or girl: who decides? (and why turtles differ)',
	summary:
		'In humans the sperm carries the deciding chromosome; in birds the egg does, in bees fertilisation does, and in many turtles the warmth of the nest.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['chromosomes-and-karyotype'],
	metrics: [
		{ key: 'girl', label: 'Chance of a girl' },
		{ key: 'boy', label: 'Chance of a boy' },
		{ key: 'decider', label: 'Decided by' }
	],
	goals: [
		{ text: 'Explain why every egg carries X but sperm carry X or Y', step: 2 },
		{ text: 'Show with a Punnett square why boys and girls are about equally likely', step: 3 },
		{ text: 'Explain why the father’s sperm, not the mother, determines a baby’s sex', step: 4 },
		{ text: 'Compare XO, ZW, haplodiploid and temperature-dependent systems', step: 6 }
	],
	steps: [
		{
			short: 'Warm nest, cool nest',
			chapter: 'problem',
			title: 'A turtle’s sex depends on the weather',
			body: [
				'In many turtles, the eggs have no sex chromosomes to settle the matter. The temperature of the sand during incubation decides: in many species, <b>warm nests hatch mostly females</b> and cool nests mostly males.',
				'Human babies all develop at about the same temperature, yet roughly half are boys. So what decides in us?'
			],
			changes: ['+ a turtle nest with a thermometer', '+ a person and a question'],
			metrics: { girl: '?', boy: '?', decider: '?' },
			scene: { entities: nest() }
		},
		{
			short: 'X and Y',
			chapter: 'explore',
			title: 'Two X’s, or an X and a Y',
			body: [
				'Recall the 23rd pair: two X chromosomes in most females, an X and a much smaller Y in most males.',
				'When eggs and sperm form, each takes one chromosome of every pair. A mother has only X’s to give, so <b>every egg carries an X</b>. A father gives his X to half his sperm and his Y to the other half.'
			],
			changes: [
				'− the nest',
				'+ the mother’s XX and the father’s XY',
				'+ eggs (all X) and sperm (X or Y)'
			],
			metrics: { girl: '?', boy: '?', decider: '?' },
			scene: { entities: parents(true) }
		},
		{
			short: 'Half and half',
			chapter: 'derive',
			title: 'Why it comes out about even',
			body: [
				'Put the eggs along the top of a Punnett square and the sperm down the side. Two squares of four are XX, two are XY.',
				'So each pregnancy has <b>about a 1 in 2 chance</b> of a girl and of a boy, whatever happened before. Worldwide slightly more boys are born, about 105 for every 100 girls, but the basic rule is a coin toss.'
			],
			changes: ['− the parents', '+ Punnett square: eggs X, X; sperm X, Y', '~ XY squares shaded'],
			metrics: { girl: '1 in 2', boy: '1 in 2', decider: '?' },
			scene: { entities: square() }
		},
		{
			short: 'The sperm decides',
			chapter: 'insight',
			title: 'Which parent’s cell makes the difference?',
			body: [
				'Every egg brings an X. Whether the baby is XX or XY depends only on <b>which sperm fertilises the egg</b>: one carrying X or one carrying Y.',
				'So in humans the father’s sperm determines the sex of a child, and nobody chooses it. Blaming a mother for "not giving a son" is wrong biologically, and it has caused real harm in families.'
			],
			callout: {
				kind: 'warn',
				text: 'A woman cannot determine her baby’s sex. Her egg carries an X every time.'
			},
			changes: ['− the Punnett square', '+ egg X + sperm X → girl', '+ egg X + sperm Y → boy'],
			metrics: { girl: '1 in 2', boy: '1 in 2', decider: 'the sperm' },
			scene: { entities: whoDecides() }
		},
		{
			short: 'The SRY switch',
			chapter: 'prove',
			title: 'One gene on the Y flips the switch',
			body: [
				'Early embryos all start with the same unformed gonads. A gene on the Y chromosome called <b>SRY</b> (sex-determining region of Y) turns them into testes, and the testes’ hormones then shape a male body. With no SRY signal, the gonads become ovaries.',
				'How we know: in 1990 researchers found SRY by studying rare people whose chromosomes and bodies did not match. Some XX men carry a tiny piece of Y with SRY on one X; some XY women have an SRY that does not work.'
			],
			changes: [
				'− egg and sperm',
				'+ the Y chromosome with SRY marked',
				'+ what happens with and without it'
			],
			metrics: { girl: '1 in 2', boy: '1 in 2', decider: 'the sperm' },
			scene: { entities: sry() }
		},
		{
			short: 'Other animals',
			chapter: 'explore',
			title: 'Not every animal does it like us',
			body: [
				'Fruit flies are XX (female) and XY (male) like us, though in flies the number of X’s, not the Y, sets the sex. In <b>grasshoppers</b> there is no Y: females are XX and males have a single X (written XO), so again the sperm decides.',
				'In <b>birds</b> it is the other way round. Males are ZZ and females ZW, so the egg decides. In a peacock’s family, it is the peahen’s egg that settles whether a chick is male.'
			],
			changes: ['− the Y chromosome', '+ table: XY, XO and ZW', '+ an insect and a bird'],
			metrics: { girl: '?', boy: '?', decider: 'depends on the animal' },
			scene: { entities: otherAnimals(false) }
		},
		{
			short: 'Honeybees',
			chapter: 'explore',
			title: 'Bees: fertilised or not',
			body: [
				'A honeybee queen stores sperm and chooses, egg by egg, whether to fertilise it. Fertilised eggs have two sets of chromosomes (32) and become <b>females</b>: workers or new queens. Unfertilised eggs have one set (16) and become <b>males</b>, the drones.',
				'This is <b>haplodiploidy</b>: haploid males, diploid females. A drone has a mother but no father.'
			],
			changes: ['+ a honeybee row in the table', '+ chromosome numbers'],
			metrics: { girl: '?', boy: '?', decider: 'depends on the animal' },
			scene: { entities: otherAnimals(true) }
		},
		{
			short: 'Back to turtles',
			chapter: 'insight',
			title: 'When the nest decides',
			body: [
				'In many turtles, some lizards and all crocodilians studied, sex is set by <b>temperature during incubation</b>, not by chromosomes. In many sea turtles the switch-over is near 29 °C. Crocodiles follow a different pattern, but temperature decides there too.',
				'Warming beaches matter. A 2018 study of green turtles hatched on the warmest beaches of the northern Great Barrier Reef found <b>more than 99 % of young turtles were female</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Some conservation projects now shade nests or move eggs to cooler sand to keep both sexes hatching.'
			},
			changes: ['− the table', '+ % female against nest temperature (schematic)'],
			metrics: { girl: '?', boy: '?', decider: 'the nest' },
			scene: { entities: tempCurve() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Humans: females XX, males XY. Every egg carries X; half the sperm carry X and half Y, so <b>the sperm decides</b>, by chance.</li><li>The <b>SRY</b> gene on the Y switches early gonads into testes.</li><li>Grasshoppers are XO (male has one X); birds are ZW (the female decides); honeybees are <b>haplodiploid</b>; many turtles and crocodiles use nest <b>temperature</b>.</li><li>Exam terms: heterogametic sex (makes two kinds of gamete: XY males, ZW females), homogametic sex, haplodiploidy, temperature-dependent sex determination.</li></ul>',
				'So what: a family never needs to blame a mother for a daughter, and a warming beach can tip a whole turtle population towards females.'
			],
			callout: {
				kind: 'next',
				text: 'Next: why can’t anyone give blood to anyone, and what do your parents’ blood groups say about yours?'
			},
			changes: ['− the curve', '+ every system in one table'],
			metrics: { girl: '1 in 2', boy: '1 in 2', decider: 'the sperm' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A couple already has three daughters. What is the chance their next baby is a boy?',
			choices: [
				{ text: 'Higher than 1 in 2: a boy is "due"' },
				{ text: 'Lower than 1 in 2: they "make girls"' },
				{ text: 'About 1 in 2, as for every pregnancy', correct: true }
			],
			explain:
				'Each sperm carries X or Y by chance, so earlier children do not change the odds for the next one.'
		},
		{
			kind: 'choice',
			question: 'In chickens, which parent’s gamete determines whether a chick is male or female?',
			choices: [
				{ text: 'The hen’s egg, because hens are ZW', correct: true },
				{ text: 'The rooster’s sperm, as in humans' },
				{ text: 'Neither: the temperature of the nest' },
				{ text: 'Both equally' }
			],
			explain:
				'In birds females are ZW and males ZZ, so the egg carries Z or W and settles the chick’s sex.'
		},
		{
			kind: 'number',
			question: 'A worker honeybee has 32 chromosomes. How many does a drone (male) have?',
			answer: 16,
			explain: 'Drones grow from unfertilised eggs, so they have one set: half of 32, which is 16.'
		},
		{
			kind: 'choice',
			question:
				'A person has XX chromosomes but one X carries a small piece of Y that includes SRY. What would you expect?',
			choices: [
				{ text: 'Female development, because the person is XX' },
				{ text: 'Male development, because SRY starts testis formation', correct: true },
				{ text: 'No gonads at all' }
			],
			explain:
				'SRY, not the whole Y, is the switch; such rare XX individuals develop testes and a male body.'
		}
	]
};

export default lesson;
