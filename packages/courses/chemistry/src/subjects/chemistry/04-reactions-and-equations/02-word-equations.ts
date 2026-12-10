import type { Entity } from '@dfs/engine';
import { burner, glass, molecule } from '@dfs/kit-chem-2d';
import { card, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-reactions-and-equations/02-word-equations.md
 * Step 2 is one nine-atom molecule (C, 4 H, 4 O): the same atoms slide from
 * CH4 + 2 O2 to CO2 + 2 H2O, and bond orders fade 0 ↔ 1/2. The nail and its
 * rust are rects (the kit has no nail).
 */

type Entities = Record<string, Entity>;

// ── Step 2: methane burning, atom by atom ───────────────────────────────────
const ELS = ['C', 'H', 'H', 'H', 'H', 'O', 'O', 'O', 'O'];
// prettier-ignore
const BEFORE = [
	140, 220, 140, 168, 192, 220, 140, 272, 88, 220,
	290, 175, 345, 175, 290, 270, 345, 270
];
// prettier-ignore
const AFTER = [
	585, 180, 505, 302, 555, 302, 625, 302, 675, 302,
	530, 180, 530, 283, 640, 180, 650, 283
];
/** Bond pairs: C–H ×4, O=O ×2, C=O ×2, O–H ×4. */
// prettier-ignore
const PAIRS = [
	[0, 1], [0, 2], [0, 3], [0, 4], [5, 6], [7, 8],
	[0, 5], [0, 7], [6, 1], [6, 2], [8, 3], [8, 4]
];
const ORDERS_BEFORE = [1, 1, 1, 1, 2, 2, 0, 0, 0, 0, 0, 0];
const ORDERS_AFTER = [0, 0, 0, 0, 0, 0, 2, 2, 1, 1, 1, 1];

const bonds = (orders: number[]) => PAIRS.flatMap(([a, b], i) => [a!, b!, orders[i]!]);

function flame(after: boolean) {
	const entities: Entities = {
		hIn: text(220, 70, 'Reactants', { size: 20, tone: 'blue' }),
		hOut: text(590, 70, 'Products', { size: 20, tone: 'result' }),
		go: segment(405, 225, 475, 225, { arrow: 'end', width: 3, tone: 'accent' }),
		rx: molecule(
			0,
			0,
			{ els: ELS, xy: after ? AFTER : BEFORE, bonds: bonds(after ? ORDERS_AFTER : ORDERS_BEFORE) },
			{ r: 18 }
		)
	};
	if (after) {
		entities.lCO2 = text(585, 130, 'carbon dioxide', { size: 17 });
		entities.lH2O = text(590, 350, 'water', { size: 17 });
	} else {
		entities.lCH4 = text(140, 320, 'methane', { size: 17 });
		entities.lO2 = text(318, 320, 'oxygen', { size: 17 });
	}
	return { scene: { entities }, metrics: { in: 2, out: after ? 2 : '?' } };
}

// ── Step 3 and recap: the word equation as cards ────────────────────────────
function wordEquation(): Entities {
	const y = 130;
	return {
		eqA: card(110, y, 'methane', { w: 130, size: 17, tone: 'blue' }),
		eqP1: text(200, y, '+', { size: 26 }),
		eqB: card(285, y, 'oxygen', { w: 120, size: 17, tone: 'blue' }),
		eqArrow: segment(362, y, 432, y, { arrow: 'end', width: 3, tone: 'accent' }),
		eqC: card(530, y, 'carbon dioxide', { w: 170, size: 17, tone: 'result' }),
		eqP2: text(640, y, '+', { size: 26 }),
		eqD: card(715, y, 'water', { w: 110, size: 17, tone: 'result' }),
		brL: segment(45, 172, 345, 172, { width: 2, tone: 'blue' }),
		brLt: text(195, 195, 'reactants', { size: 16, tone: 'blue' }),
		brR: segment(445, 172, 770, 172, { width: 2, tone: 'result' }),
		brRt: text(608, 195, 'products', { size: 16, tone: 'result' })
	};
}

// ── Step 4: a rusting nail ──────────────────────────────────────────────────
function rusting(revealed: boolean): Entities {
	const out: Entities = {
		tube: glass('tube', 400, 350, { w: 50, h: 200, fill: 0.33 }),
		nail: rect(395, 185, 10, 150, { fill: 0.7, width: 1.5, tone: 'muted' }),
		head: rect(384, 179, 32, 7, { fill: 0.9, width: 1.5, tone: 'muted' }),
		r1: rect(394, 230, 12, 14, { fill: 0.9, width: 0, tone: 'accent' }),
		r2: rect(394, 272, 12, 22, { fill: 0.9, width: 0, tone: 'accent' }),
		r3: rect(394, 305, 12, 18, { fill: 0.9, width: 0, tone: 'accent' }),
		when: text(400, 115, 'a week later', { size: 17 }),
		air: text(480, 200, 'air', { size: 16, anchor: 'start', bold: false }),
		water: text(480, 320, 'water', { size: 16, anchor: 'start', bold: false })
	};
	if (revealed)
		out.eq = text(400, 405, 'iron + oxygen + water → rust', { size: 22, tone: 'result' });
	return out;
}

// ── Step 5: four everyday reactions ─────────────────────────────────────────
type Rx = 'gas' | 'mg' | 'breath' | 'soda';
const REACTIONS: Record<Rx, { ins: string[]; outs: string[]; where: string }> = {
	gas: {
		ins: ['methane', 'oxygen'],
		outs: ['carbon dioxide', 'water'],
		where: 'A gas stove flame'
	},
	mg: {
		ins: ['magnesium', 'oxygen'],
		outs: ['magnesium oxide'],
		where: 'Magnesium ribbon burns with a dazzling white light'
	},
	breath: {
		ins: ['glucose', 'oxygen'],
		outs: ['carbon dioxide', 'water'],
		where: 'Respiration, in every cell of your body'
	},
	soda: {
		ins: ['sodium hydrogencarbonate', 'ethanoic acid'],
		outs: ['sodium ethanoate', 'water', 'carbon dioxide'],
		where: 'Baking soda + vinegar'
	}
};

function stack(prefix: string, x: number, names: string[], tone: 'blue' | 'result'): Entities {
	const out: Entities = {};
	const gap = 84;
	const top = 250 - ((names.length - 1) * gap) / 2;
	names.forEach((n, i) => {
		out[`${prefix}${i}`] = card(x, top + i * gap, n, { w: 260, h: 52, size: 16, tone });
		if (i > 0) out[`${prefix}p${i}`] = text(x, top + i * gap - gap / 2, '+', { size: 22 });
	});
	return out;
}

function everyday(k: Rx) {
	const r = REACTIONS[k];
	return {
		scene: {
			entities: {
				hIn: text(200, 80, 'Reactants', { size: 20, tone: 'blue' }),
				hOut: text(600, 80, 'Products', { size: 20, tone: 'result' }),
				go: segment(355, 250, 445, 250, { arrow: 'end', width: 3, tone: 'accent' }),
				...stack('in', 200, r.ins, 'blue'),
				...stack('out', 600, r.outs, 'result'),
				where: text(400, 405, r.where, { size: 18, tone: 'muted' })
			}
		},
		metrics: { in: r.ins.length, out: r.outs.length }
	};
}

// ── Step 6: naming a metal + non-metal product ──────────────────────────────
const NAMES = [
	{ id: 'nm1', label: 'sodium chlorine' },
	{ id: 'nm2', label: 'sodium chloride' },
	{ id: 'nm3', label: 'chlorine sodium' },
	{ id: 'nm4', label: 'salt water' }
];

function naming(revealed: boolean, picked: string) {
	const out: Entities = {
		rule: panel(
			120,
			40,
			560,
			[
				'magnesium + oxygen → magnesium oxide',
				'iron + sulfur → iron sulfide',
				'oxygen → oxide · sulfur → sulfide · chlorine → chloride'
			],
			{ title: 'Two elements join', size: 16, lineH: 32 }
		),
		ask: text(400, 240, `sodium + chlorine → ${revealed ? 'sodium chloride' : '?'}`, {
			size: 24,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	NAMES.forEach((n, i) => {
		const tone = revealed && n.id === 'nm2' ? 'result' : picked === n.id ? 'given' : undefined;
		out[n.id] = card(115 + 190 * i, 330, n.label, {
			w: 170,
			h: 56,
			size: 16,
			...(tone ? { tone } : {})
		});
	});
	return { scene: { entities: out }, metrics: { in: 2, out: revealed ? 1 : '?' } };
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...wordEquation(),
		and: text(400, 265, '+ means “and”', { size: 20 }),
		make: text(400, 305, '→ means “react to make”', { size: 20 }),
		all: text(400, 380, 'Used up on the left. Made new on the right.', { size: 20, tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'word-equations',
	title: 'Word equations: reactants to products',
	summary:
		'A gas flame uses something up and makes something new. Watch the atoms swap partners, then write the whole reaction in one line of words.',
	level: 'beginner',
	minutes: 7,
	version: 1,
	requires: ['signs-of-a-reaction'],
	metrics: [
		{ key: 'in', label: 'Reactants' },
		{ key: 'out', label: 'Products' }
	],
	goals: [
		{ text: 'Say what reactants and products are', step: 2 },
		{ text: 'Read and write a word equation, with + and →', step: 3 },
		{ text: 'Find every reactant, including ones from the air', step: 4 },
		{ text: 'Name the product when a metal joins a non-metal', step: 6 }
	],
	steps: [
		{
			short: 'A gas flame',
			chapter: 'problem',
			title: 'What goes in, and what comes out?',
			body: [
				'Turn on a gas stove and it burns with a blue flame. Gas goes in. But a flame needs air, and the gas seems to vanish.',
				'Burning is a chemical reaction, so <b>new substances</b> are made. What does the flame use up, and what does it make?'
			],
			callout: {
				kind: 'concept',
				text: 'Piped gas for cooking (PNG) and the CNG in many buses are mostly a gas called methane.'
			},
			changes: ['+ burner with a blue flame', '+ in: gas + ?', '+ out: ?'],
			metrics: { in: '?', out: '?' },
			scene: {
				entities: {
					stove: burner('bunsen', 400, 340, { flame: 1, air: true }),
					inT: text(190, 300, 'gas + ?', { size: 22, tone: 'unknown' }),
					inA: segment(250, 300, 375, 300, { arrow: 'end', width: 3, tone: 'accent' }),
					outA: segment(430, 190, 590, 190, { arrow: 'end', width: 3, tone: 'accent' }),
					outT: text(640, 190, '?', { size: 40, tone: 'unknown' }),
					q: text(400, 405, 'What does the flame use up, and what does it make?', {
						size: 20,
						tone: 'unknown'
					})
				}
			}
		},
		{
			short: 'In and out',
			chapter: 'explore',
			title: 'The same atoms find new partners',
			body: [
				'Zoom in on the flame. A <b>methane</b> particle meets <b>oxygen</b> particles from the air. Their atoms let go of each other and join up in new ways.',
				'Switch to After: the same atoms now make <b>carbon dioxide</b> and <b>water</b>. The substances you start with are the <b>reactants</b>. The new substances made are the <b>products</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'No atom appears or disappears. Count them: 1 carbon, 4 hydrogen and 4 oxygen, before and after.'
			},
			changes: ['− burner', '+ atoms of methane and oxygen', '+ switch: before or after'],
			metrics: flame(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'when',
				label: 'Show',
				value: 'before',
				options: [
					{ value: 'before', label: 'Before' },
					{ value: 'after', label: 'After' }
				]
			},
			scene: flame(false).scene,
			live: (v) => flame(String(v.when) === 'after')
		},
		{
			short: 'Write it in words',
			chapter: 'derive',
			title: 'One line says it all',
			body: [
				'Write the picture as one line: the reactants on the left, an arrow, the products on the right. This is a <b>word equation</b>.',
				'methane + oxygen → carbon dioxide + water',
				'Read it out loud: “methane and oxygen react to make carbon dioxide and water.” Each word matches a group of atoms you watched in the flame.'
			],
			callout: {
				kind: 'warn',
				text: 'The arrow is not an equals sign. The left side is used up and the right side is new. Carbon dioxide and water are not methane and oxygen mixed together; they are different substances.'
			},
			changes: [
				'− atoms',
				'+ the word equation as cards',
				'+ reactants and products brackets',
				'+ how to read it'
			],
			metrics: { in: 2, out: 2 },
			scene: {
				entities: {
					...wordEquation(),
					read: panel(
						200,
						240,
						400,
						[
							'+ means “and”',
							'→ means “react to make”',
							'Left: reactants, used up',
							'Right: products, made new'
						],
						{ title: 'Reading it', size: 17 }
					)
				}
			}
		},
		{
			short: 'Rusting iron',
			chapter: 'predict',
			title: 'Which word equation is right for rust?',
			body: [
				'An iron nail stands in a tube with some water and air. A week later it is covered in flaky brown rust. Which word equation describes what happened?'
			],
			revealBody: [
				'Iron, oxygen (from the air) and water are all used up, so all three are <b>reactants</b>. Rust is the only product.',
				'A nail kept in dry air, or in water with no air, does not rust. Every reactant has to be there.'
			],
			callout: {
				kind: 'tip',
				text: 'Rust’s chemical name is hydrated iron(III) oxide: iron, oxygen and water joined together.'
			},
			changes: [
				'− word equation',
				'+ nail rusting in a tube',
				'~ (after you answer) the word equation for rusting'
			],
			metrics: { in: '?', out: 1 },
			predict: {
				question: 'Which word equation is right for rusting?',
				choices: [
					{
						text: 'iron → rust',
						hint: 'Rust is heavier than the iron it came from. Something from outside joined in.'
					},
					{ text: 'iron + oxygen + water → rust', correct: true },
					{
						text: 'rust → iron + oxygen + water',
						hint: 'That is backwards. The arrow points from what you start with to what is made.'
					},
					{
						text: 'iron + water → iron + rust',
						hint: 'Iron is used up as it rusts, so it is not a product. Oxygen from the air is needed too.'
					}
				]
			},
			scene: { entities: rusting(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: rusting(true) }, metrics: { in: 3, out: 1 } } : {}
		},
		{
			short: 'Four reactions',
			chapter: 'explore',
			title: 'Reactants and products everywhere',
			body: [
				'Switch between four everyday reactions. Each one has reactants on the left and products on the right.',
				'Your body burns glucose (a sugar) with oxygen, and you breathe out the carbon dioxide and water. The fizz from baking soda and vinegar is carbon dioxide too. Baking soda’s chemical name is <b>sodium hydrogencarbonate</b>; vinegar contains <b>ethanoic acid</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Burning magnesium is so bright that it can hurt your eyes. Never look straight at it; teachers show it with tongs and a safety screen.'
			},
			changes: ['− nail', '+ reactant and product cards', '+ switch: four reactions'],
			metrics: everyday('gas').metrics,
			interact: {
				kind: 'toggle',
				key: 'rx',
				label: 'Reaction',
				value: 'gas',
				options: [
					{ value: 'gas', label: 'Gas stove' },
					{ value: 'mg', label: 'Magnesium' },
					{ value: 'breath', label: 'Breathing' },
					{ value: 'soda', label: 'Baking soda' }
				]
			},
			scene: everyday('gas').scene,
			live: (v) => {
				const k = String(v.rx);
				return everyday(k === 'mg' || k === 'breath' || k === 'soda' ? k : 'gas');
			}
		},
		{
			short: 'Naming products',
			chapter: 'technique',
			title: 'Metal + non-metal → metal …ide',
			body: [
				'When a metal joins one non-metal, the product keeps the <b>metal’s name</b>, and the non-metal’s name ends in <b>-ide</b>. The “-ide” tells you the compound is made of just those two elements.',
				'Tap the product of sodium and chlorine.'
			],
			revealBody: [
				'Sodium + chlorine → sodium chloride: table salt. It is not sodium and chlorine mixed together. Sodium is a soft, shiny metal and chlorine is a poisonous green gas; sodium chloride is a white solid you can eat.'
			],
			callout: {
				kind: 'insight',
				text: 'A product is a new substance with new properties, which is why it gets a new name.'
			},
			changes: [
				'− the four reactions',
				'+ naming examples',
				'+ four possible names',
				'~ (after you answer) sodium chloride turns green'
			],
			metrics: naming(false, '').metrics,
			interact: {
				kind: 'tap',
				key: 'name',
				label: 'Tap the product',
				targets: NAMES.map((n) => n.id),
				mode: 'one',
				answer: ['nm2'],
				hints: [
					{
						targets: ['nm1'],
						text: 'Close! The non-metal’s name changes its ending to -ide.'
					},
					{ targets: ['nm3'], text: 'The metal’s name comes first.' },
					{
						targets: ['nm4'],
						text: 'No water is a reactant here, so water can’t be a product. The product is a dry white solid.'
					}
				]
			},
			scene: naming(false, '').scene,
			live: (v) => naming(Boolean(v.revealed), String(v.name ?? ''))
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Reactants</b> are the substances you start with; they are used up.</li><li><b>Products</b> are the new substances made.</li><li>A word equation: reactants → products, with + meaning “and”.</li><li>Count every reactant, including oxygen and water from the air.</li><li>Metal + one non-metal → metal …ide (sodium chloride, magnesium oxide).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the short way to write substances, with symbols and numbers like $\\ce{H2O}$.'
			},
			changes: ['− naming cards', '+ the methane equation and the rules'],
			metrics: { in: 2, out: 2 },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Iron and sulfur are heated together and join into one new substance. What is it called?',
			choices: [
				{ text: 'iron sulfur' },
				{ text: 'iron sulfide', correct: true },
				{ text: 'sulfur iron' },
				{ text: 'iron sulfate' }
			],
			explain:
				'A metal joined with one non-metal keeps the metal’s name, and the non-metal’s name ends in -ide.'
		},
		{
			kind: 'choice',
			question:
				'In “zinc + hydrochloric acid → zinc chloride + hydrogen”, which substances are the reactants?',
			choices: [
				{ text: 'Zinc chloride and hydrogen' },
				{ text: 'Zinc and hydrogen' },
				{ text: 'Zinc and hydrochloric acid', correct: true },
				{ text: 'Hydrochloric acid and zinc chloride' }
			],
			explain:
				'Reactants are on the left of the arrow: the substances you start with, which get used up.'
		}
	]
};

export default lesson;
