import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import {
	axes,
	counter,
	panel,
	plot,
	rect,
	sample,
	segment,
	sx,
	sy,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/09-dynamic-equilibrium.md
 * Model bottle: 6 leave per second; returning c(t) = 0.35t − 0.005t² (t ≤ 30), then 6:
 * t 0, 10, 20, 30, 40 → returning 0, 3, 5, 6, 6; vapour = 2c = 0, 6, 10, 12, 12.
 * Tube: 12 N2O4 → 9 N2O4 + 6 NO2; 24 NO2 → 9 N2O4 + 6 NO2 (N atoms 24 both).
 * Curves τ = 8 s: N2O4 = 9 + 3e^(−t/8), NO2 = 6 − 6e^(−t/8); or N2O4 = 9 − 9e^(−t/8), NO2 = 6 + 18e^(−t/8).
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{N2O4 <=> 2NO2}$';
const ret = (t: number) => (t >= 30 ? 6 : 0.35 * t - 0.005 * t * t);

// ── step 1: two bottles ─────────────────────────────────────────────────────
function smallBottle(id: string, x: number, level: number): Entities {
	return {
		[`${id}B`]: rect(x - 60, 120, 120, 220, { tone: 'ink', fill: 0 }),
		[`${id}C`]: rect(x - 25, 100, 50, 20, { tone: 'ink', fill: 0.7 }),
		[`${id}W`]: rect(x - 58, level, 116, 338 - level, { tone: 'blue', fill: 0.35, width: 0 })
	};
}

function bottles(): Entities {
	return {
		...smallBottle('b1', 150, 200),
		l1: text(150, 365, 'just filled', { size: 16 }),
		arr: segment(240, 230, 320, 230, { width: 2.5, arrow: 'end' }),
		...smallBottle('b2', 410, 214),
		old: segment(345, 200, 475, 200, { width: 1.5, tone: 'muted', dashed: true }),
		l2: text(410, 365, 'a day later', { size: 16 }),
		note: text(280, 405, 'the level fell a little, then stopped', { size: 15, tone: 'muted' }),
		q: text(640, 230, 'Is anything still happening?', { size: 18, tone: 'unknown', w: 230 })
	};
}

// ── steps 2–3: model bottle ─────────────────────────────────────────────────
const VAP: [number, number][] = [
	[120, 110],
	[200, 95],
	[290, 120],
	[350, 90],
	[150, 170],
	[250, 160],
	[330, 190],
	[110, 235],
	[200, 220],
	[300, 245],
	[355, 250],
	[170, 260]
];

function bigBottle(n: number, arrows: boolean): Entities {
	const e: Entities = {
		bot: rect(80, 70, 300, 320, { tone: 'ink', fill: 0 }),
		cap: rect(180, 48, 100, 22, { tone: 'ink', fill: 0.7 }),
		water: rect(82, 280, 296, 108, { tone: 'blue', fill: 0.35, width: 0 })
	};
	VAP.forEach(([x, y], i) => {
		e[`v${i}`] = counter(x, y, { r: 9, tone: 'blue', alpha: i < n ? 1 : 0 });
	});
	if (arrows) {
		e.up = segment(130, 340, 130, 290, { width: 3, tone: 'accent', arrow: 'end' });
		e.upL = text(150, 320, 'evaporate', { size: 15, tone: 'accent', anchor: 'start' });
		e.dn = segment(330, 290, 330, 340, { width: 3, tone: 'blue', arrow: 'end' });
		e.dnL = text(310, 360, 'condense', { size: 15, tone: 'blue', anchor: 'end' });
	}
	return e;
}

function settle(tRaw: number) {
	const t = Math.min(40, Math.max(0, Math.round(tRaw / 10) * 10));
	const back = Math.round(ret(t));
	const vap = 2 * back;
	return {
		scene: {
			entities: {
				...bigBottle(vap, true),
				work: panel(
					430,
					70,
					340,
					[
						`time: ${t} s`,
						'leaving: 6 per second',
						`returning: ${back} per second`,
						`vapour: ${vap} molecules`
					],
					{ title: 'Model bottle', size: 17, lineH: 46, highlight: 3 }
				)
			}
		},
		metrics: { fwd: '6 per second', back: `${back} per second`, amt: `${vap} vapour molecules` }
	};
}

function still(revealed: boolean) {
	const e: Entities = {
		...bigBottle(12, revealed),
		work: panel(
			430,
			70,
			340,
			[
				'time: 40 s',
				'vapour: 12, not changing',
				revealed ? 'leaving: 6 per second' : 'leaving: ?',
				revealed ? 'returning: 6 per second' : 'returning: ?'
			],
			{ title: 'Model bottle', size: 17, lineH: 46, ...(revealed ? { highlight: 3 } : {}) }
		)
	};
	if (revealed) e.dyn = text(600, 330, 'dynamic equilibrium', { size: 20, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: {
			fwd: revealed ? '6 per second' : '?',
			back: revealed ? '6 per second' : '?',
			amt: '12 vapour molecules'
		}
	};
}

// ── step 4: rates meet ──────────────────────────────────────────────────────
const RF: Frame = { x: 80, y: 80, w: 340, h: 270, xmin: 0, xmax: 40, ymin: 0, ymax: 8 };

function ratesMeet(): Entities {
	return {
		ax: axes(RF, { xstep: 10, ystep: 2, xlabel: 'time (s)', ylabel: 'rate (per second)' }),
		out: plot(RF, [0, 6, 40, 6], { tone: 'accent', width: 3 }),
		inn: plot(RF, sample(RF, ret, 80), { tone: 'blue', width: 3 }),
		outL: text(sx(RF, 4), sy(RF, 6) - 18, 'leaving', { size: 15, tone: 'accent', anchor: 'start' }),
		innL: text(sx(RF, 13), sy(RF, ret(13)) + 30, 'returning', {
			size: 15,
			tone: 'blue',
			anchor: 'start'
		}),
		eqv: segment(sx(RF, 30), sy(RF, 0), sx(RF, 30), sy(RF, 6), {
			width: 1.5,
			tone: 'muted',
			dashed: true
		}),
		eqL: text(sx(RF, 30), sy(RF, 6) - 18, 'equal', { size: 15, tone: 'result' }),
		work: panel(
			460,
			70,
			320,
			[
				'leaving: steady, 6 per second',
				'returning: grows with the vapour',
				'more leave than return at first',
				'until returning = leaving',
				'then nothing changes overall'
			],
			{ size: 16, lineH: 44, highlight: 3 }
		)
	};
}

// ── step 5: the tube and its particles ──────────────────────────────────────
const PAIRS: [number, number][] = [
	[250, 120],
	[360, 105],
	[460, 130],
	[230, 200],
	[340, 180],
	[450, 215],
	[270, 280],
	[380, 260],
	[480, 295]
];
const SINGLES: [number, number][] = [
	[300, 150],
	[410, 155],
	[290, 235],
	[400, 215],
	[330, 305],
	[230, 310]
];

function particles(x0 = 0): Entities {
	const e: Entities = { box: rect(200 + x0, 80, 320, 250, { tone: 'muted', fill: 0 }) };
	PAIRS.forEach(([x, y], i) => {
		e[`pa${i}`] = counter(x + x0 - 9, y, { r: 9, tone: 'muted' });
		e[`pb${i}`] = counter(x + x0 + 9, y, { r: 9, tone: 'muted' });
	});
	SINGLES.forEach(([x, y], i) => {
		e[`s${i}`] = counter(x + x0, y, { r: 10, tone: 'accent' });
	});
	return e;
}

const tube = (x: number, base = 360, h = 280) =>
	glass('tube', x, base, {
		w: 60,
		h,
		fill: 0.97,
		liquid: 'accent',
		liquidAlpha: 0.25,
		stopper: true
	});

function reactionsToo(): Entities {
	return {
		tube: tube(100),
		tubeL: text(100, 390, 'sealed tube', { size: 15 }),
		...particles(),
		k1: text(360, 360, 'pair: $\\ce{N2O4}$, colourless', { size: 15 }),
		k2: text(360, 395, 'single: $\\ce{NO2}$, brown', { size: 15, tone: 'accent' }),
		eq: text(660, 170, EQ, { size: 22 }),
		cnt: text(660, 230, '9 $\\ce{N2O4}$, 6 $\\ce{NO2}$', { size: 17 })
	};
}

// ── step 6: from either side ────────────────────────────────────────────────
const AF: Frame = { x: 80, y: 80, w: 340, h: 270, xmin: 0, xmax: 40, ymin: 0, ymax: 24 };

function eitherWay(side: string) {
	const fromN = side !== 'no2';
	const ex = (t: number) => Math.exp(-t / 8);
	const n2o4 = fromN ? (t: number) => 9 + 3 * ex(t) : (t: number) => 9 - 9 * ex(t);
	const no2 = fromN ? (t: number) => 6 - 6 * ex(t) : (t: number) => 6 + 18 * ex(t);
	return {
		scene: {
			entities: {
				ax: axes(AF, { xstep: 10, ystep: 6, xlabel: 'time (s)', ylabel: 'number of molecules' }),
				cN: plot(AF, sample(AF, n2o4, 80), { tone: 'muted', width: 3 }),
				cO: plot(AF, sample(AF, no2, 80), { tone: 'accent', width: 3 }),
				lN: text(sx(AF, 40) + 8, sy(AF, 9) - 14, '$\\ce{N2O4}$: 9', { size: 15, anchor: 'start' }),
				lO: text(sx(AF, 40) + 8, sy(AF, 6) + 14, '$\\ce{NO2}$: 6', {
					size: 15,
					tone: 'accent',
					anchor: 'start'
				}),
				st: text(
					570,
					90,
					fromN
						? 'start: 12 $\\ce{N2O4}$, no $\\ce{NO2}$'
						: 'start: 24 $\\ce{NO2}$, no $\\ce{N2O4}$',
					{ size: 16 }
				),
				en: text(570, 130, 'end: 9 $\\ce{N2O4}$, 6 $\\ce{NO2}$', { size: 16, tone: 'result' }),
				tube: tube(720, 380, 210)
			}
		},
		metrics: {
			fwd: fromN ? 'faster at first' : 'slower at first',
			back: fromN ? 'slower at first' : 'faster at first',
			amt: fromN
				? '12 → 9 $\\ce{N2O4}$, 0 → 6 $\\ce{NO2}$'
				: '0 → 9 $\\ce{N2O4}$, 24 → 6 $\\ce{NO2}$'
		}
	};
}

// ── step 7: equal rates, not equal amounts ──────────────────────────────────
function equalRates(): Entities {
	const base = 360;
	return {
		base: segment(40, base, 400, base, { width: 2 }),
		barN: rect(60, base - 9 * 22, 80, 9 * 22, { tone: 'muted', fill: 0.5 }),
		barO: rect(310, base - 6 * 22, 80, 6 * 22, { tone: 'accent', fill: 0.5 }),
		vN: text(100, base - 9 * 22 - 18, '9', { size: 18 }),
		vO: text(350, base - 6 * 22 - 18, '6', { size: 18, tone: 'accent' }),
		nN: text(100, base + 22, '$\\ce{N2O4}$', { size: 16 }),
		nO: text(350, base + 22, '$\\ce{NO2}$', { size: 16 }),
		fw: segment(170, 210, 270, 210, { width: 3, arrow: 'end', tone: 'result' }),
		bk: segment(270, 290, 170, 290, { width: 3, arrow: 'end', tone: 'result' }),
		fwL: text(220, 185, 'splitting: 3/s', { size: 15 }),
		bkL: text(220, 315, 'joining: 3/s', { size: 15 }),
		work: panel(
			430,
			70,
			350,
			[
				'closed container',
				'both reactions keep going',
				'forward rate = backward rate',
				'amounts stay constant',
				'amounts need not be equal'
			],
			{ title: 'At equilibrium', size: 17, lineH: 44, highlight: 2 }
		)
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		eq: text(210, 110, EQ, { size: 24 }),
		fw: segment(160, 190, 260, 190, { width: 3, arrow: 'end', tone: 'result' }),
		bk: segment(260, 240, 160, 240, { width: 3, arrow: 'end', tone: 'result' }),
		same: text(210, 290, 'same rate both ways', { size: 16, tone: 'result' }),
		rules: panel(
			420,
			60,
			360,
			[
				'reversible: goes both ways, ⇌',
				'closed system needed',
				'rates become equal',
				'both changes keep going',
				'amounts constant, not equal'
			],
			{ title: 'Rules', size: 16, lineH: 44 }
		)
	};
}

const lesson: LessonInput = {
	id: 'dynamic-equilibrium',
	title: 'Dynamic equilibrium: both ways at once',
	summary:
		'In a sealed bottle the water level stops falling, yet water never stops evaporating. Discover the busy balance hiding behind “nothing is happening”.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['rate-of-reaction'],
	metrics: [
		{ key: 'fwd', label: 'Forward rate' },
		{ key: 'back', label: 'Backward rate' },
		{ key: 'amt', label: 'Amounts' }
	],
	goals: [
		{
			text: 'Explain why a closed system stops changing when the forward and backward rates become equal',
			step: 4
		},
		{ text: 'Say that at equilibrium both changes go on: the balance is dynamic', step: 3 },
		{ text: 'Write a reversible reaction with the ⇌ sign', step: 5 },
		{ text: 'Show that the same equilibrium is reached from either side', step: 6 }
	],
	steps: [
		{
			short: 'Sealed bottle',
			chapter: 'problem',
			title: 'Has the water stopped evaporating?',
			body: [
				'Fill a bottle three-quarters full of water, screw the cap on tightly and leave it on a sunny windowsill. Over the first few hours the level drops a tiny bit. Then it stays exactly where it is, for weeks.',
				'In an open glass the water would slowly vanish. In the sealed bottle the level stops falling. Has evaporation stopped?'
			],
			callout: {
				kind: 'concept',
				text: 'Evaporation: molecules at the surface escape into the air as vapour. Condensation: vapour molecules hit the water and stick.'
			},
			changes: ['+ a bottle just filled', '+ the same bottle a day later', '+ the question'],
			metrics: { fwd: '?', back: '?', amt: '?' },
			scene: { entities: bottles() }
		},
		{
			short: 'Watch it settle',
			chapter: 'explore',
			title: 'Molecules leave and come back',
			body: [
				'Here is the bottle as a model with a few molecules. Each second, 6 molecules escape from the water: that is the <b>forward</b> change. Drag the time on.',
				'The more vapour there is, the more often vapour molecules hit the water and stick: the <b>backward</b> change speeds up. After 30 s, 6 come back each second, as many as leave. From then on the vapour stays at 12.'
			],
			callout: {
				kind: 'tip',
				text: 'A real bottle has billions of billions of molecules, but the counting works the same way.'
			},
			changes: ['− two bottles', '+ one bottle with vapour molecules', '+ slider: time'],
			metrics: settle(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 't', label: 'Time (s)', min: 0, max: 40, step: 10, value: 0 }]
			},
			scene: settle(0).scene,
			live: (v) => settle(Number(v.t))
		},
		{
			short: 'Still happening?',
			chapter: 'predict',
			title: 'When the vapour stops changing…',
			body: [
				'After 40 seconds the vapour count stays at 12 and the water level stays put. What is happening at the surface now?'
			],
			revealBody: [
				'<b>Both changes go on.</b> Every second 6 molecules leave and 6 different ones come back, so the totals don’t change.',
				'This is a <b>dynamic equilibrium</b>: dynamic because particles keep moving both ways, equilibrium because the two rates balance.'
			],
			changes: [
				'− slider',
				'+ the bottle after 40 s',
				'~ (after you answer) arrows show molecules leaving and returning'
			],
			metrics: still(false).metrics,
			predict: {
				question: 'At 40 s, molecules at the surface are…',
				choices: [
					{
						text: 'doing nothing: evaporation has stopped',
						hint: 'The water is as warm as ever, so surface molecules still escape. What must be balancing them?'
					},
					{
						text: 'still leaving, but none coming back',
						hint: 'Then the vapour would keep growing. It stays at 12.'
					},
					{ text: 'leaving and returning at the same rate', correct: true }
				]
			},
			scene: still(false).scene,
			live: ({ revealed }) => still(revealed === true)
		},
		{
			short: 'Rates meet',
			chapter: 'derive',
			title: 'Why the two rates must meet',
			body: [
				'At the start the backward rate is zero, so vapour builds up. More vapour means more molecules returning, so the backward rate climbs.',
				'It climbs until it equals the forward rate. Then vapour arrives and leaves at the same rate, so the amount stops changing, and so does the backward rate. The two rates <b>must</b> meet, and once they meet they stay together.'
			],
			callout: {
				kind: 'insight',
				text: 'This only works in a closed system. In an open glass the vapour drifts away, the backward rate never catches up, and all the water evaporates.'
			},
			changes: ['− bottle', '+ graph of the two rates', '+ the reasoning'],
			metrics: { fwd: '6 per second', back: '0 → 6 per second', amt: '0 → 12' },
			scene: { entities: ratesMeet() }
		},
		{
			short: 'Reactions too',
			chapter: 'insight',
			title: 'A reaction that runs both ways',
			body: [
				'Chemical reactions can do the same. Dinitrogen tetroxide, $\\ce{N2O4}$, is colourless. Each molecule can split into two brown $\\ce{NO2}$ molecules, and two $\\ce{NO2}$ can join back into one $\\ce{N2O4}$.',
				'A reaction that goes both ways is <b>reversible</b>, written with the sign <b>⇌</b>: $\\ce{N2O4 <=> 2NO2}$. In a sealed tube it settles at a fixed pale brown, with splitting and joining going on at the same rate.'
			],
			callout: {
				kind: 'concept',
				text: 'Safe as a demonstration: the tubes are made and sealed by suppliers and never opened, because $\\ce{NO2}$ is a toxic gas.'
			},
			changes: [
				'− rate graph',
				'+ sealed tube of brown gas',
				'+ particle model of $\\ce{N2O4}$ and $\\ce{NO2}$',
				'+ the ⇌ sign'
			],
			metrics: { fwd: 'splitting', back: 'joining', amt: '9 $\\ce{N2O4}$, 6 $\\ce{NO2}$' },
			scene: { entities: reactionsToo() }
		},
		{
			short: 'Either way',
			chapter: 'explore',
			title: 'Start from either side, end at the same mix',
			body: [
				'Fill one tube with $\\ce{N2O4}$ alone, and another with the same atoms as $\\ce{NO2}$ alone: 24 molecules of $\\ce{NO2}$ instead of 12 of $\\ce{N2O4}$. Switch between the two starts.',
				'From the left side, some $\\ce{N2O4}$ splits. From the right side, many $\\ce{NO2}$ pair up. Both tubes end at <b>the same mixture</b>, 9 $\\ce{N2O4}$ and 6 $\\ce{NO2}$, and the same shade of brown.'
			],
			callout: {
				kind: 'tip',
				text: 'Check the atoms: 9 × 2 + 6 = 24 nitrogen atoms in both tubes, all the time.'
			},
			changes: [
				'− particle box',
				'+ graph of amounts over time',
				'+ switch: which side to start from'
			],
			metrics: eitherWay('n2o4').metrics,
			interact: {
				kind: 'toggle',
				key: 's',
				label: 'Start',
				value: 'n2o4',
				options: [
					{ value: 'n2o4', label: 'Start with N₂O₄' },
					{ value: 'no2', label: 'Start with NO₂' }
				]
			},
			scene: eitherWay('n2o4').scene,
			live: (v) => eitherWay(String(v.s))
		},
		{
			short: 'Equal rates',
			chapter: 'insight',
			title: 'Equal rates, not equal amounts',
			body: [
				'At equilibrium the two <b>rates</b> are equal. The two <b>amounts</b> usually are not: this tube holds 9 $\\ce{N2O4}$ but only 6 $\\ce{NO2}$.',
				'Some reactions settle with almost all products, others with almost all reactants. What all of them share is that the amounts stop changing, because each change is undone as fast as it happens.'
			],
			callout: {
				kind: 'warn',
				text: 'Equilibrium does not mean “half and half”, and it does not mean “stopped”. It means the forward and backward rates are equal, so the amounts stay constant.'
			},
			changes: ['− graph', '+ bars of each amount', '+ equal arrows both ways', '+ the conditions'],
			metrics: { fwd: 'equal', back: 'equal', amt: '9 $\\ce{N2O4}$, 6 $\\ce{NO2}$: not equal' },
			scene: { entities: equalRates() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>reversible</b> change goes both ways; write it with ⇌.</li><li>In a closed system the backward rate grows until it equals the forward rate.</li><li>At <b>dynamic equilibrium</b> both changes keep going, at the same rate.</li><li>So the amounts stay constant, but they are usually not equal.</li><li>The same equilibrium is reached from either side.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the equilibrium constant, one number that tells you where the balance settles.'
			},
			changes: ['− bars', '+ equation and arrows', '+ rules'],
			metrics: { fwd: '= backward', back: '= forward', amt: 'constant' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'At dynamic equilibrium, the concentrations of reactants and products are…',
			choices: [
				{ text: 'always equal' },
				{ text: 'constant, but usually not equal', correct: true },
				{ text: 'both falling slowly' }
			],
			explain:
				'The forward and backward rates are equal, so amounts stop changing; they settle wherever that balance falls.'
		},
		{
			kind: 'choice',
			question: 'In a sealed bottle of soda water, carbon dioxide…',
			choices: [
				{ text: 'has stopped leaving the water' },
				{ text: 'only escapes from the water' },
				{ text: 'escapes from and redissolves in the water at the same rate', correct: true }
			],
			explain: 'Both changes keep going at equal rates, so the amount dissolved stays constant.'
		},
		{
			kind: 'choice',
			question:
				'An equilibrium mixture is made starting only from the products. Compared with starting from the reactants, it ends up…',
			choices: [
				{ text: 'at the same equilibrium', correct: true },
				{ text: 'with more products' },
				{ text: 'with no reactants' }
			],
			explain:
				'The same equilibrium is reached from either side, at the same temperature and conditions.'
		}
	]
};

export default lesson;
