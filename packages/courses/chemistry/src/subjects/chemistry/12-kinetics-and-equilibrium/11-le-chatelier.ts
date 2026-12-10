import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { card, counter, panel, rect, table, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/11-le-chatelier.md
 * Fe³⁺ + SCN⁻ ⇌ [Fe(SCN)]²⁺ (charge +2 both sides), Kc = 100 (illustrative).
 * 0.010 each → 100. [SCN⁻] → 0.020: Q = 50. New: 0.0127, 0.0073, 0.0173 (x = 0.0027).
 * N2O4 ⇌ 2NO2, ΔH = +57 kJ/mol. Model: ice 11 + 2, room 9 + 6, hot 6 + 12; squeezed 9 + 6 → 10 + 4.
 * 2SO2 + O2 ⇌ 2SO3, ΔH = −196 kJ/mol, 3 → 2 gas molecules.
 */

type Entities = Record<string, Entity>;

const EQN = '$\\ce{N2O4 <=> 2NO2}$';
const EQF = '$\\ce{Fe^3+ + SCN- <=> [Fe(SCN)]^2+}$';
const brown = (no2: number) => 0.06 + 0.04 * no2;

// ── particle model in any box ───────────────────────────────────────────────
const PAIR_SLOTS: [number, number][] = [];
const SINGLE_SLOTS: [number, number][] = [];
for (let r = 0; r < 3; r++)
	for (let c = 0; c < 4; c++) {
		PAIR_SLOTS.push([0.12 + c * 0.25, 0.14 + r * 0.32]);
		SINGLE_SLOTS.push([0.22 + c * 0.25, 0.3 + r * 0.32]);
	}

function particles(x: number, y: number, w: number, h: number, pairs: number, singles: number) {
	const e: Entities = {};
	PAIR_SLOTS.forEach(([u, v], i) => {
		const cx = x + u * w;
		const cy = y + v * h;
		const a = i < pairs ? 1 : 0;
		e[`pa${i}`] = counter(cx - 8, cy, { r: 8, tone: 'muted', alpha: a });
		e[`pb${i}`] = counter(cx + 8, cy, { r: 8, tone: 'muted', alpha: a });
	});
	SINGLE_SLOTS.forEach(([u, v], i) => {
		e[`s${i}`] = counter(x + u * w, y + v * h, {
			r: 9,
			tone: 'accent',
			alpha: i < singles ? 1 : 0
		});
	});
	return e;
}

const sealedTube = (x: number, base: number, no2: number, h = 200) =>
	glass('tube', x, base, {
		w: 40,
		h,
		fill: 0.95,
		liquid: 'accent',
		liquidAlpha: brown(no2),
		stopper: true
	});

// ── step 1 ──────────────────────────────────────────────────────────────────
function hotCold(): Entities {
	return {
		eq: text(300, 45, EQN, { size: 22 }),
		why: text(560, 45, 'Why?', { size: 22, tone: 'unknown' }),
		bc: glass('beaker', 200, 330, { w: 150, h: 140, fill: 0.7, liquid: 'blue', liquidAlpha: 0.2 }),
		tc: sealedTube(200, 320, 1),
		bh: glass('beaker', 560, 330, {
			w: 150,
			h: 140,
			fill: 0.7,
			liquid: 'error',
			liquidAlpha: 0.12
		}),
		th: sealedTube(560, 320, 12),
		lc: text(200, 360, 'ice water, 0 °C', { size: 16 }),
		lh: text(560, 360, 'hot water, 80 °C', { size: 16 }),
		cc: text(200, 395, 'almost colourless', { size: 15, tone: 'muted' }),
		ch: text(560, 395, 'dark brown', { size: 15, tone: 'accent' })
	};
}

// ── step 2: add a reactant ──────────────────────────────────────────────────
function addReactant(which: string) {
	const w = ['as', 'scn', 'fe'].includes(which) ? which : 'as';
	const deep = w !== 'as';
	const e: Entities = {
		eq: text(400, 45, EQF, { size: 20 }),
		cols: text(400, 88, 'pale yellow + colourless ⇌ blood red', { size: 16, tone: 'muted' }),
		bk: glass('beaker', 200, 360, {
			w: 160,
			h: 160,
			fill: 0.7,
			liquid: deep ? '#b03a2e' : '#e67e22',
			liquidAlpha: deep ? 0.75 : 0.5
		}),
		r1: text(
			580,
			170,
			deep ? (w === 'scn' ? 'added: more SCN⁻' : 'added: more Fe³⁺') : 'at equilibrium',
			{
				size: 18
			}
		),
		r2: text(580, 220, deep ? 'colour: deeper red' : 'colour: orange-red', { size: 18 })
	};
	if (deep) {
		e.r3 = text(580, 270, 'shifts right →', { size: 20, tone: 'result' });
		e.r4 = text(580, 320, w === 'scn' ? 'uses up some SCN⁻' : 'uses up some Fe³⁺', {
			size: 16,
			tone: 'muted'
		});
	}
	return {
		scene: { entities: e },
		metrics: {
			change: w === 'scn' ? 'add SCN⁻' : w === 'fe' ? 'add Fe³⁺' : 'none',
			shift: deep ? 'right' : '—',
			K: 'same'
		}
	};
}

// ── step 3: Q and K ─────────────────────────────────────────────────────────
function whyShift(): Entities {
	return {
		bk: glass('beaker', 160, 360, {
			w: 160,
			h: 160,
			fill: 0.7,
			liquid: '#b03a2e',
			liquidAlpha: 0.75
		}),
		eq: text(400, 30, EQF, { size: 17 }),
		work: panel(
			300,
			60,
			480,
			[
				'at equilibrium: $0.010 \\div (0.010 \\times 0.010) = 100$',
				'add $\\ce{SCN-}$: its concentration → 0.020',
				'$Q = 0.010 \\div (0.010 \\times 0.020) = 50$',
				'$Q < K_c$: forward reaction wins',
				'new: red ion 0.013, $\\ce{Fe^3+}$ 0.0073, $\\ce{SCN-}$ 0.017'
			],
			{ title: '$K_c$ = 100', size: 16, lineH: 46, highlight: 4 }
		)
	};
}

// ── step 4: squeeze ─────────────────────────────────────────────────────────
function squeeze(revealed: boolean) {
	const pairs = revealed ? 10 : 9;
	const singles = revealed ? 4 : 6;
	const e: Entities = {
		eq: text(250, 50, EQN, { size: 20 }),
		mols: text(560, 50, '1 molecule ⇌ 2 molecules', { size: 16, tone: 'muted' }),
		barrel: rect(60, 120, 640, 170, { tone: 'ink', fill: 0 }),
		plunger: rect(380, 125, 300, 160, { tone: 'muted', fill: 0.35 }),
		rod: rect(680, 195, 90, 20, { tone: 'muted', fill: 0.6 }),
		gas: rect(62, 122, 316, 166, {
			tone: 'accent',
			fill: brown(revealed ? 8 : 12) * 0.8,
			width: 0
		}),
		...particles(62, 122, 316, 166, pairs, singles),
		before: text(400, 330, 'just squeezed: 9 $\\ce{N2O4}$, 6 $\\ce{NO2}$', { size: 17 }),
		after: text(400, 370, revealed ? 'then: 10 $\\ce{N2O4}$, 4 $\\ce{NO2}$' : 'then: ?', {
			size: 17,
			tone: revealed ? 'result' : 'unknown'
		})
	};
	if (revealed)
		e.why = text(400, 410, 'fewer molecules, less pressure', { size: 16, tone: 'muted' });
	return {
		scene: { entities: e },
		metrics: {
			change: 'half the volume',
			shift: revealed ? 'left, fewer molecules' : '?',
			K: 'same'
		}
	};
}

// ── step 5: heat ────────────────────────────────────────────────────────────
const TEMPS: Record<string, { n: number; o: number; name: string; col: string; note: string }> = {
	ice: {
		n: 11,
		o: 2,
		name: 'ice water',
		col: 'almost colourless',
		note: 'shifts left: gives out heat'
	},
	room: { n: 9, o: 6, name: 'room temperature', col: 'pale brown', note: 'the starting mixture' },
	hot: { n: 6, o: 12, name: 'hot water', col: 'dark brown', note: 'shifts right: takes in heat' }
};

function heat(which: string) {
	const key = TEMPS[which] ? which : 'room';
	const t = TEMPS[key]!;
	return {
		scene: {
			entities: {
				eq: text(240, 45, EQN, { size: 20 }),
				dh: text(560, 45, 'ΔH = +57 kJ/mol', { size: 18 }),
				box: rect(60, 80, 360, 250, { tone: 'muted', fill: 0 }),
				...particles(60, 80, 360, 250, t.n, t.o),
				tube: sealedTube(700, 330, t.o, 220),
				n1: text(560, 140, t.name, { size: 18 }),
				n2: text(560, 190, `${t.n} $\\ce{N2O4}$, ${t.o} $\\ce{NO2}$`, { size: 17 }),
				n3: text(560, 240, t.col, { size: 17, tone: key === 'hot' ? 'accent' : 'ink' }),
				n4: text(400, 380, t.note, { size: 18, tone: key === 'room' ? 'muted' : 'result' })
			}
		},
		metrics: {
			change: key === 'ice' ? 'cool' : key === 'hot' ? 'heat' : 'room temperature',
			shift: key === 'ice' ? 'left' : key === 'hot' ? 'right' : '—',
			K: key === 'ice' ? 'smaller' : key === 'hot' ? 'bigger' : '4 in the model'
		}
	};
}

// ── step 6: what changes K ──────────────────────────────────────────────────
function changesTable(): Entities {
	return {
		tab: table(
			60,
			70,
			[
				['change', 'shift', 'K?'],
				['add a reactant', 'forward, uses some up', 'same'],
				['remove a product', 'forward, makes more', 'same'],
				['raise the pressure', 'to fewer gas molecules', 'same'],
				['heat it', 'the endothermic way', 'changes'],
				['add a catalyst', 'no shift, only faster', 'same']
			],
			{ colW: [230, 300, 150], rowH: 52, size: 17, highlightRow: 4 }
		)
	};
}

// ── step 7: tap the changes ─────────────────────────────────────────────────
const CHANGES = [
	{ id: 'pup', label: 'raise the pressure', ok: true, why: 'fewer molecules on the right' },
	{ id: 'pdown', label: 'lower the pressure', ok: false, why: '' },
	{ id: 'heat', label: 'heat it', ok: false, why: '' },
	{ id: 'cool', label: 'cool it', ok: true, why: 'forward gives out heat' },
	{ id: 'cat', label: 'add a catalyst', ok: false, why: '' },
	{ id: 'remove', label: 'remove SO₃', ok: true, why: 'it makes more to replace it' }
];

function sulfur(picked: string[], revealed: boolean) {
	const e: Entities = {
		eq: text(400, 45, '$\\ce{2SO2 + O2 <=> 2SO3}$', { size: 20 }),
		dh: text(260, 95, 'ΔH = −196 kJ/mol', { size: 17 }),
		mol: text(560, 95, '3 gas molecules → 2', { size: 17 })
	};
	CHANGES.forEach((c, i) => {
		const x = [160, 400, 640][i % 3]!;
		const y = i < 3 ? 190 : 300;
		const tone = revealed
			? c.ok
				? 'result'
				: undefined
			: picked.includes(c.id)
				? 'given'
				: undefined;
		e[`k_${c.id}`] = card(x, y, c.label, { w: 200, h: 60, size: 17, ...(tone ? { tone } : {}) });
		if (revealed && c.ok) e[`w_${c.id}`] = text(x, y + 52, c.why, { size: 15, tone: 'result' });
	});
	return {
		scene: { entities: e },
		metrics: {
			change: 'your choice',
			shift: revealed ? 'right for 3 of them' : '?',
			K: revealed ? 'only cooling changes it' : '?'
		}
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		big: text(210, 120, 'push → it pushes back', { size: 26 }),
		eq: text(210, 190, EQN, { size: 20 }),
		rules: panel(
			420,
			60,
			360,
			[
				'add: it uses some up',
				'remove: it makes more',
				'pressure up: fewer gas molecules',
				'heat: the endothermic way',
				'catalyst: no shift; only T changes K'
			],
			{ title: 'Rules', size: 16, lineH: 44 }
		)
	};
}

const lesson: LessonInput = {
	id: 'le-chatelier',
	title: 'Le Chatelier: push and it pushes back',
	summary:
		'The same sealed tube of brown gas turns pale in ice and dark brown in hot water. Learn the one principle that predicts how any equilibrium responds when you change it.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['equilibrium-constant'],
	metrics: [
		{ key: 'change', label: 'Change' },
		{ key: 'shift', label: 'Shift' },
		{ key: 'K', label: 'K' }
	],
	goals: [
		{
			text: 'State Le Chatelier’s principle and apply it to a change in concentration',
			step: 2
		},
		{ text: 'Explain a shift using Q and K', step: 3 },
		{
			text: 'Predict the effect of pressure from the number of gas molecules on each side',
			step: 4
		},
		{
			text: 'Predict the effect of temperature from the sign of ΔH, and say that only temperature changes K',
			step: 6
		}
	],
	steps: [
		{
			short: 'Hot and cold',
			chapter: 'problem',
			title: 'Why does the same gas change colour?',
			body: [
				'Take two sealed tubes of the brown gas from the last lessons, $\\ce{N2O4}$ and $\\ce{NO2}$ at equilibrium. Stand one in ice water and one in hot water.',
				'The cold tube turns almost colourless. The hot one turns <b>dark brown</b>. Move them back to room temperature and both return to the same pale brown. The equilibrium has moved, and moved back. Why?'
			],
			callout: {
				kind: 'concept',
				text: 'Recall: $\\ce{N2O4}$ is colourless, $\\ce{NO2}$ is brown. More brown means more $\\ce{NO2}$.'
			},
			changes: ['+ tube in ice water', '+ tube in hot water', '+ the question'],
			metrics: { change: 'cool / heat', shift: '?', K: '?' },
			scene: { entities: hotCold() }
		},
		{
			short: 'Add a reactant',
			chapter: 'explore',
			title: 'Add more, and it uses some up',
			body: [
				'Iron(III) ions and thiocyanate ions join into a blood-red ion. A few drops of each in water give an orange-red equilibrium mixture. Switch between adding more of one reactant or the other.',
				'Either way the solution turns <b>deeper red</b>: the equilibrium shifts right and uses up part of what you added. This is <b>Le Chatelier’s principle</b>: change an equilibrium, and it shifts to undo part of the change.'
			],
			callout: {
				kind: 'tip',
				text: 'Safe in class: dilute solutions, a few drops in a test tube, goggles on.'
			},
			changes: [
				'− hot and cold tubes',
				'+ the iron thiocyanate equilibrium',
				'+ switch: what to add'
			],
			metrics: addReactant('as').metrics,
			interact: {
				kind: 'toggle',
				key: 'a',
				label: 'Add',
				value: 'as',
				options: [
					{ value: 'as', label: 'As it is' },
					{ value: 'scn', label: 'Add SCN⁻' },
					{ value: 'fe', label: 'Add Fe³⁺' }
				]
			},
			scene: addReactant('as').scene,
			live: (v) => addReactant(String(v.a))
		},
		{
			short: 'Why it shifts',
			chapter: 'derive',
			title: 'Q drops below K, so it goes forward',
			body: [
				'Le Chatelier isn’t magic; it follows from $K_c$. Before, the ratio equals $K_c$ = 100. Doubling $[\\ce{SCN-}]$ doubles the bottom of the fraction, so $Q$ drops to 50.',
				'$Q < K_c$, so the forward reaction runs faster than the backward one until the ratio is back to 100. That makes more red ion and uses up some $\\ce{SCN-}$, but <b>not all</b> of the extra: it ends at 0.017, not 0.010.'
			],
			callout: {
				kind: 'insight',
				text: 'K is the same before and after. The concentrations rearrange themselves to fit it.'
			},
			changes: ['~ beaker stays deep red', '+ the Q and K working'],
			metrics: { change: 'add SCN⁻', shift: 'right, Q 50 → 100', K: '100, same' },
			scene: { entities: whyShift() }
		},
		{
			short: 'Squeeze it',
			chapter: 'predict',
			title: 'Squeeze the brown gas into half the space',
			body: [
				'Push the plunger of a sealed gas syringe so the mixture has half the space. At first the gas looks darker, because the same molecules are squashed together. Then the colour changes a little. Which way does the equilibrium shift?'
			],
			revealBody: [
				'<b>Towards $\\ce{N2O4}$</b>, the side with fewer molecules. One $\\ce{N2O4}$ fills the space of two $\\ce{NO2}$, so pairing up lowers the pressure, undoing part of the squeeze.',
				'The gas gets a little paler, but stays darker than before you pushed: the shift only undoes <b>part</b> of the change.'
			],
			changes: [
				'− beaker and working',
				'+ syringe of brown gas, squeezed',
				'~ (after you answer) some NO₂ pairs up'
			],
			metrics: squeeze(false).metrics,
			predict: {
				question: 'After the squeeze, the equilibrium shifts towards…',
				choices: [
					{
						text: '$\\ce{NO2}$, because squeezing pushes molecules apart',
						hint: 'Splitting makes more molecules, which would push the pressure up even more. Which side would ease it?'
					},
					{ text: '$\\ce{N2O4}$, the side with fewer molecules', correct: true },
					{
						text: 'neither: K stays the same, so nothing shifts',
						hint: 'K stays the same, but squeezing changes every concentration, so Q no longer equals K.'
					},
					{
						text: 'all the way to $\\ce{N2O4}$',
						hint: 'The shift undoes only part of the squeeze. Both gases are still there.'
					}
				]
			},
			scene: squeeze(false).scene,
			live: ({ revealed }) => squeeze(revealed === true)
		},
		{
			short: 'Heat it',
			chapter: 'explore',
			title: 'Heat favours the direction that takes heat in',
			body: [
				'Splitting $\\ce{N2O4}$ into $\\ce{NO2}$ breaks a bond, so it <b>takes in heat</b>: ΔH = +57 kJ/mol. Joining gives that heat out. Switch the temperature.',
				'Heat it and the equilibrium shifts the way that uses up heat: more $\\ce{NO2}$, darker brown. Cool it and it shifts the way that gives heat out: more $\\ce{N2O4}$, almost colourless. That explains the two tubes.'
			],
			callout: {
				kind: 'tip',
				text: 'For an exothermic forward reaction (ΔH negative) it is the other way round: heating shifts it backwards, to the reactants.'
			},
			changes: ['− syringe', '+ particle box and tube', '+ switch: temperature'],
			metrics: heat('room').metrics,
			interact: {
				kind: 'toggle',
				key: 't',
				label: 'Temperature',
				value: 'room',
				options: [
					{ value: 'ice', label: 'Ice water' },
					{ value: 'room', label: 'Room' },
					{ value: 'hot', label: 'Hot water' }
				]
			},
			scene: heat('room').scene,
			live: (v) => heat(String(v.t))
		},
		{
			short: 'What changes K',
			chapter: 'insight',
			title: 'Only temperature changes K',
			body: [
				'Concentration and pressure changes move the mixture away from K, and it shifts back to fit the <b>same</b> K. Temperature is different: it changes K itself, so the equilibrium settles somewhere new.',
				'A catalyst speeds up the forward and backward reactions by the same factor. The mixture reaches equilibrium sooner, but it is the <b>same</b> mixture.'
			],
			callout: {
				kind: 'warn',
				text: 'A catalyst never shifts an equilibrium or gives more product. And a shift only undoes part of a change: the new mixture is never exactly the old one.'
			},
			changes: ['− particle box', '+ table of changes'],
			metrics: { change: 'any', shift: 'to undo part of it', K: 'changes only with temperature' },
			scene: { entities: changesTable() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'More sulfur trioxide, please',
			body: [
				'Sulfuric acid is made from sulfur trioxide, which forms in this equilibrium. The forward reaction gives out heat, and turns 3 gas molecules into 2. Tap <b>every</b> change that gives more $\\ce{SO3}$ at equilibrium.'
			],
			revealBody: [
				'Raising the pressure favours the side with fewer molecules; cooling favours the exothermic direction; removing $\\ce{SO3}$ makes the reaction replace some. A catalyst only gets there faster.'
			],
			changes: ['− table', '+ the sulfur trioxide equilibrium', '+ six changes to tap'],
			metrics: sulfur([], false).metrics,
			interact: {
				kind: 'tap',
				key: 'picked',
				label: 'Tap every change that gives more SO₃',
				targets: CHANGES.map((c) => `k_${c.id}`),
				mode: 'many',
				answer: ['k_pup', 'k_cool', 'k_remove'],
				hints: [
					{
						targets: ['k_pdown'],
						text: 'Fewer molecules are on the right. Lower pressure favours the side with more.'
					},
					{
						targets: ['k_heat'],
						text: 'The forward reaction gives out heat. Heating favours the backward direction.'
					},
					{
						targets: ['k_cat'],
						text: 'A catalyst gets to the same mixture sooner. It doesn’t shift it.'
					}
				]
			},
			scene: sulfur([], false).scene,
			live: (v) =>
				sulfur(
					tapped(v.picked).map((t) => t.replace(/^k_/, '')),
					Boolean(v.revealed)
				)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Le Chatelier’s principle</b>: change an equilibrium and it shifts to undo part of the change.</li><li>Add a substance and the equilibrium uses some up; remove one and it makes more.</li><li>Raise the pressure and it shifts to the side with fewer gas molecules.</li><li>Heat it and it shifts in the endothermic direction; cool it, the exothermic direction.</li><li>Only temperature changes K. A catalyst changes no position, only the speed.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the Haber process, where all of this decides how the world makes ammonia.'
			},
			changes: ['− cards', '+ the principle', '+ rules'],
			metrics: { change: 'push', shift: 'pushes back', K: 'only T changes it' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'$\\ce{2SO2 + O2 <=> 2SO3}$ is exothermic. If the temperature is raised, the amount of $\\ce{SO3}$ at equilibrium…',
			choices: [{ text: 'rises' }, { text: 'falls', correct: true }, { text: 'stays the same' }],
			explain:
				'Heating shifts the equilibrium in the endothermic direction, which is backward here.'
		},
		{
			kind: 'choice',
			question:
				'For $\\ce{H2(g) + I2(g) <=> 2HI(g)}$, raising the pressure shifts the equilibrium…',
			choices: [
				{ text: 'towards HI' },
				{ text: 'towards $\\ce{H2}$ and $\\ce{I2}$' },
				{ text: 'nowhere: both sides have 2 gas molecules', correct: true }
			],
			explain: 'Pressure favours the side with fewer gas molecules; here the two sides are equal.'
		},
		{
			kind: 'choice',
			question: 'A catalyst is added to an equilibrium mixture. What happens?',
			choices: [
				{ text: 'More product forms' },
				{ text: 'K gets bigger' },
				{
					text: 'Nothing changes in the amounts; equilibrium is just reached faster',
					correct: true
				}
			],
			explain:
				'A catalyst speeds both directions equally, so it changes no position; only temperature changes K.'
		}
	]
};

export default lesson;
