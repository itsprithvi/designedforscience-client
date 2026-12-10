import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the second law of thermodynamics.
 * No physics kit: gas boxes are `rect`s with `counter` molecules (ids m0–m7
 * keep their identity), the arrangement bars are `rect`s on a base line,
 * the fridge is `rect`s, the Sun and Earth are `circle`s and photons are
 * `counter`s. The "common idea" tag is a dashed `rect` with text.
 *
 * Numbers (checked with python3):
 * C(20, 10) = 184 756; 2^20 = 1 048 576; C(10, 5) = 252; 2^10 = 1024.
 * A litre of air at 1 atm, 25 °C: PV/RT = 0.0409 mol → 2.46 × 10^22
 * molecules; log10((1/2)^N) = −0.301 N ≈ −7.4 × 10^21 (about 7 × 10^21 zeros).
 * Freezing 100 g of water: 100 × 334 J = 33 400 J at 273 K → −122 J/K.
 * Fridge uses 10 000 J (an example) → 43 400 J into a 300 K kitchen →
 * +145 J/K; total +22 J/K. Minimum heat out: 33 400 × 300/273 = 36 700 J.
 * Sun's surface about 5800 K, Earth radiates to space at about 255 K:
 * photon number per joule ∝ 1/T, 5800/255 ≈ 23, "roughly 20".
 * Shuffled deck: k ln 52! = 1.38e-23 × 156 ≈ 2 × 10^-21 J/K.
 */

type Entities = Record<string, Entity>;

// ── Small pieces ────────────────────────────────────────────────────────────
function tag(id: string, x: number, y: number, w: number, label = 'common idea'): Entities {
	return {
		[id]: rect(x, y, w, 30, { tone: 'error', fill: 0.1, dashed: true, width: 2 }),
		[`${id}T`]: text(x + w / 2, y + 15, label, { size: 15, tone: 'error' })
	};
}

const LEFT: [number, number][] = [
	[0.1, 0.2],
	[0.32, 0.14],
	[0.2, 0.45],
	[0.4, 0.36],
	[0.12, 0.78],
	[0.33, 0.62],
	[0.42, 0.86],
	[0.24, 0.9]
];
const SPREAD: [number, number][] = [
	[0.1, 0.25],
	[0.55, 0.15],
	[0.3, 0.55],
	[0.85, 0.3],
	[0.15, 0.85],
	[0.65, 0.62],
	[0.9, 0.85],
	[0.45, 0.88]
];

/** A box of 8 gas molecules (ids m0–m7), bunched on the left or spread out. */
function gas(x: number, y: number, w: number, h: number, spread: boolean, wall = false): Entities {
	const out: Entities = { box: rect(x, y, w, h, { width: 3, fill: 0 }) };
	if (wall)
		out.div = segment(x + w / 2, y + 4, x + w / 2, y + h - 4, {
			width: 2,
			dashed: true,
			tone: 'muted'
		});
	(spread ? SPREAD : LEFT).forEach(([fx, fy], i) => {
		out[`m${i}`] = counter(x + 12 + fx * (w - 24), y + 12 + fy * (h - 24), { r: 9, tone: 'blue' });
	});
	return out;
}

function choose(n: number, k: number): number {
	let r = 1;
	for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
	return Math.round(r);
}
/** 1048576 → "1 048 576" */
const grp = (n: number) => n.toLocaleString('en-US').replace(/,/g, ' ');

// ── Step 1: the popular picture ─────────────────────────────────────────────
function popular(): Entities {
	return {
		...tag('myth', 40, 28, 150),
		claim: text(470, 43, '“Entropy means disorder, and life breaks the law.”', { size: 18 }),
		...gas(40, 110, 230, 170, false),
		arr: segment(285, 195, 345, 195, { width: 3, arrow: 'end', tone: 'muted' }),
		...Object.fromEntries(
			SPREAD.map(([fx, fy], i) => [
				`n${i}`,
				counter(360 + 12 + fx * 206, 110 + 12 + fy * 146, { r: 9, tone: 'blue' })
			])
		),
		box2: rect(360, 110, 230, 170, { width: 3, fill: 0 }),
		tidyL: text(155, 305, '“tidy”', { size: 16, tone: 'muted' }),
		messL: text(475, 305, '“messy”', { size: 16, tone: 'muted' }),
		trunk: rect(670, 200, 22, 80, { tone: 'accent', fill: 0.6, width: 2 }),
		crown: circle(681, 165, 55, { tone: 'teal', filled: true }),
		lifeL: text(681, 305, 'a tree builds order', { size: 16, tone: 'muted' }),
		q1: text(400, 360, 'Everything gets messier… so how can a tree grow?', { size: 19 }),
		q2: text(400, 400, 'Is life an exception to the second law?', { size: 19, tone: 'unknown' })
	};
}

// ── Step 2: entropy counts arrangements ─────────────────────────────────────
const NAMES = ['a', 'b', 'c', 'd'];
const PT: Tone[] = ['error', 'blue', 'teal', 'accent'];

function miniBox(id: string, x: number, y: number, leftSet: number[], tone: Tone): Entities {
	const out: Entities = {
		[id]: rect(x, y, 140, 70, { width: 2, tone }),
		[`${id}D`]: segment(x + 70, y + 4, x + 70, y + 66, { width: 1.5, dashed: true, tone: 'muted' })
	};
	let l = 0;
	let r = 0;
	for (let j = 0; j < 4; j++) {
		const left = leftSet.includes(j);
		const slot = left ? l++ : r++;
		const cx = (left ? x : x + 70) + 19 + (slot % 2) * 32;
		const cy = y + 19 + Math.floor(slot / 2) * 32;
		out[`${id}p${j}`] = counter(cx, cy, { r: 14, tone: PT[j], text: NAMES[j] });
	}
	return out;
}

function arrangements(): Entities {
	const pairs = [
		[0, 1],
		[0, 2],
		[0, 3],
		[1, 2],
		[1, 3],
		[2, 3]
	];
	const out: Entities = {
		hA: text(150, 80, 'all 4 on the left', { size: 17 }),
		...miniBox('all', 80, 110, [0, 1, 2, 3], 'error'),
		cA: text(150, 210, '1 arrangement', { size: 17, tone: 'error' }),
		hB: text(545, 80, '2 on each side', { size: 17 }),
		cB: text(545, 292, '6 arrangements', { size: 17, tone: 'result' }),
		f1: text(400, 345, 'entropy $S = k_B \\ln W$', { size: 22 }),
		f2: text(400, 392, '$W$ = how many arrangements look the same to us', {
			size: 17,
			tone: 'muted'
		})
	};
	pairs.forEach((p, i) => {
		const col = i % 3;
		const row = Math.floor(i / 3);
		Object.assign(out, miniBox(`w${i}`, 320 + col * 154, 106 + row * 84, p, 'result'));
	});
	return out;
}

// ── Step 3: more molecules (slider) ─────────────────────────────────────────
const BASE = 340;
const MAXH = 220;

function counting(nRaw: number) {
	const n = Math.min(20, Math.max(2, Math.round(nRaw)));
	const mid = Math.floor(n / 2);
	const top = choose(n, mid);
	const slot = 460 / (n + 1);
	const out: Entities = {
		base: segment(50, BASE, 520, BASE, { width: 2 }),
		axL: text(285, 400, 'how many of the molecules are on the left', { size: 15, tone: 'muted' })
	};
	for (let k = 0; k <= 20; k++) {
		const shown = k <= n;
		const ways = shown ? choose(n, k) : 0;
		const h = shown ? Math.max(1.5, (ways / top) * MAXH) : 0;
		const x = 55 + Math.min(k, n) * slot;
		const tone: Tone = k === n ? 'error' : k === mid ? 'result' : 'blue';
		out[`b${k}`] = rect(x + 1, BASE - h, Math.max(2, slot - 3), h, {
			tone,
			fill: 0.55,
			width: 1.5,
			alpha: shown ? 1 : 0
		});
	}
	out.k0 = text(55 + slot / 2, BASE + 20, '0', { size: 15, tone: 'muted' });
	out.kMid = text(55 + (mid + 0.5) * slot, BASE + 20, `${mid}`, { size: 15, tone: 'result' });
	out.kN = text(55 + (n + 0.5) * slot, BASE + 20, `${n}`, { size: 15, tone: 'error' });
	out.allTag = text(Math.min(500, 55 + (n + 0.5) * slot), BASE - 22, '1 way', {
		size: 15,
		tone: 'error'
	});
	out.r1 = text(545, 90, `${n} molecules`, { size: 20, anchor: 'start' });
	out.r2 = text(545, 150, `all on the left: 1 way`, { size: 16, anchor: 'start', tone: 'error' });
	out.r3 = text(545, 190, `${mid} left: ${grp(top)} ways`, {
		size: 16,
		anchor: 'start',
		tone: 'result'
	});
	out.r4 = text(545, 250, 'chance of all on the left:', { size: 16, anchor: 'start' });
	out.r5 = text(545, 285, `1 in ${grp(2 ** n)}`, { size: 22, anchor: 'start', tone: 'error' });
	return {
		scene: { entities: out },
		metrics: { n: `${n}`, odds: `1 in ${grp(2 ** n)}` }
	};
}

// ── Step 4: a real litre of air ─────────────────────────────────────────────
function litre(): Entities {
	return {
		...gas(40, 110, 300, 200, true, true),
		boxL: text(190, 340, 'a litre of air, spread out', { size: 16, tone: 'muted' }),
		work: panel(
			375,
			70,
			400,
			[
				'molecules in a litre: about $2.5 \\times 10^{22}$',
				'chance all are in the left half:',
				'$\\left(\\tfrac12\\right)^{2.5 \\times 10^{22}} \\approx 10^{-7 \\times 10^{21}}$',
				'about $7 \\times 10^{21}$ zeros after the point',
				'not forbidden, just never going to happen'
			],
			{ title: 'Scaling up', size: 16, lineH: 44, highlight: 4 }
		)
	};
}

// ── Step 5: the fridge (toggle) ─────────────────────────────────────────────
const ZERO = 220;
const PER = 0.8; // scene units per J/K

function eBar(
	id: string,
	x: number,
	v: number,
	name: string,
	tone: Tone,
	shown: boolean
): Entities {
	const h = Math.abs(v) * PER;
	const up = v >= 0;
	const y = up ? ZERO - h : ZERO;
	return {
		[id]: rect(x, y, 70, h, { tone, fill: 0.55, width: 2, alpha: shown ? 1 : 0 }),
		[`${id}V`]: text(x + 35, up ? y - 16 : y + h + 16, `${v > 0 ? '+' : '−'}${Math.abs(v)} J/K`, {
			size: 16,
			tone,
			alpha: shown ? 1 : 0
		}),
		[`${id}N`]: text(x + 35, 400, name, { size: 15, tone, alpha: shown ? 1 : 0 })
	};
}

function fridge(view: string) {
	const all = view === 'all';
	const out: Entities = {
		body: rect(50, 70, 190, 310, { width: 3 }),
		door: segment(50, 180, 240, 180, { width: 2 }),
		ice: rect(85, 120, 120, 34, { tone: 'blue', fill: 0.35, width: 2 }),
		iceL: text(145, 101, 'freezer: 0 °C', { size: 15, tone: 'blue' }),
		inL: text(145, 225, '100 g of water', { size: 15 }),
		inL2: text(145, 250, 'freezes to ice', { size: 15 }),
		heat: segment(250, 150, 330, 110, {
			width: 4,
			arrow: 'end',
			tone: 'error',
			alpha: all ? 1 : 0.25
		}),
		heatL: text(258, 82, 'heat out the back', {
			size: 15,
			tone: 'error',
			anchor: 'start',
			alpha: all ? 1 : 0.25
		}),
		plug: segment(240, 340, 320, 340, { width: 3, tone: 'muted' }),
		plugL: text(250, 365, 'electricity in', { size: 15, tone: 'muted', anchor: 'start' }),
		zero: segment(385, ZERO, 770, ZERO, { width: 2, tone: 'muted' }),
		...eBar('bF', 400, -122, 'freezer', 'blue', true),
		...eBar('bK', 520, 145, 'kitchen', 'error', all),
		...eBar('bT', 650, all ? 22 : -122, 'total', all ? 'result' : 'unknown', true)
	};
	if (!all) {
		out.bTV = text(685, ZERO + 122 * PER + 16, 'law broken?', { size: 16, tone: 'unknown' });
	}
	return {
		scene: { entities: out },
		metrics: { n: '—', odds: all ? 'total +22 J/K' : 'freezer −122 J/K' }
	};
}

// ── Step 6: sunlight in, infrared out ───────────────────────────────────────
function sunAndEarth(): Entities {
	const out: Entities = {
		sun: circle(80, 210, 60, { tone: 'accent', filled: true }),
		sunL: text(30, 300, 'Sun’s surface, about 5800 K', { size: 15, anchor: 'start' }),
		earth: circle(400, 210, 55, { tone: 'blue', filled: true }),
		earthL: text(400, 300, 'Earth', { size: 16 }),
		inA: segment(150, 210, 335, 210, { width: 3, arrow: 'end', tone: 'accent' }),
		inP: counter(240, 210, { r: 16, tone: 'accent' }),
		inL: text(240, 170, '1 photon of sunlight', { size: 15, tone: 'accent' }),
		outL: text(590, 75, 'about 20 infrared photons', { size: 15, tone: 'error' }),
		outL2: text(590, 350, 'same energy, far more ways to spread it', { size: 15, tone: 'error' }),
		sum: text(400, 405, 'Earth sends out more entropy than it takes in.', { size: 18 })
	};
	for (let i = 0; i < 20; i++) {
		const a = ((-40 + (80 * i) / 19) * Math.PI) / 180;
		const r = 110 + (i % 3) * 45;
		out[`ph${i}`] = counter(400 + r * Math.cos(a), 210 + r * Math.sin(a) * 0.8, {
			r: 5,
			tone: 'error'
		});
	}
	return out;
}

// ── Step 7: myth vs physics ─────────────────────────────────────────────────
function mythVsPhysics(): Entities {
	return {
		...tag('myth', 40, 40, 150),
		mythP: panel(
			40,
			85,
			340,
			['entropy = how messy it looks', 'everything must get messier', 'life breaks the law'],
			{ title: 'The myth', size: 16, lineH: 44 }
		),
		...tag('real', 420, 40, 190, 'what physics says'),
		realP: panel(
			420,
			85,
			355,
			[
				'entropy = number of arrangements',
				'total rises in an isolated system',
				'local order is fine if more',
				'entropy goes out as heat'
			],
			{ title: 'The second law', size: 16, lineH: 44, highlight: 2 }
		),
		cross1: segment(60, 141, 360, 141, { width: 2, tone: 'error', alpha: 0.6 }),
		cross2: segment(60, 185, 360, 185, { width: 2, tone: 'error', alpha: 0.6 }),
		cross3: segment(60, 229, 360, 229, { width: 2, tone: 'error', alpha: 0.6 }),
		snow: text(400, 360, 'snowflakes, fridges and trees: order here, more entropy out there', {
			size: 17
		})
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...gas(40, 110, 300, 200, true),
		rules: panel(
			380,
			90,
			395,
			[
				'entropy counts arrangements',
				'spread-out states vastly outnumber',
				'isolated system: total entropy rises',
				'order here, paid for by heat out there'
			],
			{ title: 'The second law', size: 16, lineH: 44, highlight: 2 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['kinetic-theory', 'second-law', 'entropy'],
	lesson: {
		id: 'second-law-of-thermodynamics',
		title: 'The second law: entropy isn’t mess',
		summary:
			'“Entropy is disorder, and life breaks the rule.” Not quite. Entropy counts hidden arrangements, and a growing tree obeys the second law perfectly.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say what entropy actually counts', step: 2 },
			{ text: 'Explain why a gas spreads out and practically never bunches back up', step: 4 },
			{ text: 'Explain how a fridge or a tree makes order without breaking the law', step: 6 },
			{ text: 'Spot the “entropy = mess” myth', step: 7 }
		],
		metrics: [
			{ key: 'n', label: 'Molecules' },
			{ key: 'odds', label: 'Readout' }
		],
		steps: [
			{
				short: 'Everything gets messy?',
				chapter: 'problem',
				title: 'Does a growing tree break the laws of physics?',
				body: [
					'You have probably heard of the <b>second law of thermodynamics</b> as “entropy, or disorder, always increases”. Rooms get messy, sandcastles crumble, the universe winds down.',
					'Then a seed grows into a tree, neatly built from air, water and sunlight. Is life an exception to the law?'
				],
				changes: ['+ the common idea', '+ a gas spreading out', '+ a tree'],
				metrics: { n: '?', odds: '?' },
				scene: { entities: popular() }
			},
			{
				short: 'What it says',
				chapter: 'insight',
				title: 'Entropy counts arrangements',
				body: [
					'Take 4 gas molecules in a box. “All 4 on the left” can happen in only <b>1</b> way. “2 on each side” can happen in <b>6</b> ways. From outside, the 6 look identical.',
					'Entropy measures how many hidden arrangements fit what you see. The law: <b>in an isolated system, total entropy rises (or at best stays the same), because spread-out states have vastly more arrangements than bunched-up ones.</b>'
				],
				callout: {
					kind: 'insight',
					text: '“Isolated” means no heat or matter gets in or out. That word matters later.'
				},
				changes: ['− the common idea', '+ the arrangements of 4 molecules', '+ $S = k_B \\ln W$'],
				metrics: { n: '4', odds: '1 in 16' },
				scene: { entities: arrangements() }
			},
			{
				short: 'More molecules',
				chapter: 'explore',
				title: 'Add molecules and watch the odds',
				body: [
					'Each bar shows how many arrangements put that many molecules in the left half. Drag the slider to add molecules.',
					'With 20 molecules, “all on the left” is still 1 way, but an even split is <b>184 756</b> ways. The middle bars tower; the edges vanish.'
				],
				changes: ['− the 4-molecule boxes', '+ bars of arrangements', '+ molecules slider'],
				metrics: counting(10).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'n', label: 'Molecules', min: 2, max: 20, step: 1, value: 10 }]
				},
				scene: counting(10).scene,
				live: (vars) => counting(Number(vars.n) || 10)
			},
			{
				short: 'A real litre',
				chapter: 'derive',
				title: 'Why the gas practically never bunches back up',
				body: [
					'A litre of air holds about $2.5 \\times 10^{22}$ molecules. The chance they all sit in one half at a given moment is $(\\tfrac12)$ multiplied by itself that many times.',
					'That is <b>not forbidden, only absurdly unlikely</b>. The second law is a law of overwhelming odds. Heat flowing from hot to cold works the same way: there are far more ways to share energy evenly.'
				],
				changes: ['− the bars', '+ a litre of air', '+ the odds'],
				metrics: { n: '$2.5 \\times 10^{22}$', odds: '$\\approx 10^{-7 \\times 10^{21}}$' },
				scene: { entities: litre() }
			},
			{
				short: 'The fridge',
				chapter: 'explore',
				title: 'A fridge makes order, and pays for it',
				body: [
					'Freezing 100 g of water removes 33 400 J at 0 °C (273 K). Ice has fewer arrangements than water: its entropy falls by $33\\,400 \\div 273 \\approx 122$ J/K. Switch between the views.',
					'Say the fridge uses 10 000 J of electricity. It dumps $33\\,400 + 10\\,000 = 43\\,400$ J into the kitchen at 300 K: <b>+145 J/K</b>. The total rises by about 22 J/K.'
				],
				callout: {
					kind: 'tip',
					text: 'Any fridge must dump at least about 36 700 J here to break even ($33\\,400 \\times 300/273$). Real ones dump more.'
				},
				changes: ['− the litre of air', '+ a fridge', '+ entropy bars', '+ view toggle'],
				metrics: fridge('inside').metrics,
				interact: {
					kind: 'toggle',
					key: 'view',
					label: 'Look at',
					value: 'inside',
					options: [
						{ value: 'inside', label: 'The freezer only' },
						{ value: 'all', label: 'Freezer and kitchen' }
					]
				},
				scene: fridge('inside').scene,
				live: (vars) => fridge(String(vars.view))
			},
			{
				short: 'Where you meet it',
				chapter: 'insight',
				title: 'Life runs on sunlight’s low entropy',
				body: [
					'Earth gets energy from the Sun as sunlight and sends about the same energy back to space as infrared. The Sun’s surface (about 5800 K) is over 20 times hotter than Earth’s glow to space (about 255 K), so <b>each photon of sunlight goes back out as roughly 20 infrared photons</b>.',
					'Far more photons means far more arrangements. Plants, and you, build order by riding that flow, the way the fridge rides its plug. A resting adult gives off about 100 W of heat.'
				],
				changes: ['− the fridge', '+ the Sun and Earth', '+ photons in and out'],
				metrics: { n: '—', odds: '1 in, ~20 out' },
				scene: { entities: sunAndEarth() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'Order is allowed; entropy isn’t mess',
				body: [
					'The law is about the <b>total</b> entropy of an isolated system. A tree, a fridge or a freezing pond is not isolated: each makes order here by sending more entropy out there.',
					'“Disorder” is only a loose nickname. What counts is the number of microscopic arrangements, not how tidy something looks.'
				],
				callout: {
					kind: 'warn',
					text: 'Entropy is not visible mess. Shuffling a deck of cards changes its entropy by about $2 \\times 10^{-21}$ J/K, nothing next to warming a cup of tea by one degree. And life is no exception: living things raise the entropy around them by more than they lower it inside.'
				},
				changes: ['− the Sun and Earth', '+ the myth', '+ what physics says'],
				metrics: { n: '—', odds: '—' },
				scene: { entities: mythVsPhysics() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Entropy counts how many microscopic arrangements fit what you see.</li><li>Spread-out states have vastly more arrangements, so in an isolated system total entropy rises: a law of overwhelming odds.</li><li>Local order (ice in a fridge, a growing tree) is fine when more entropy leaves as heat.</li><li>“Disorder” is a loose nickname, not the definition.</li></ul>'
				],
				changes: ['− the myth', '+ the rules'],
				metrics: { n: '—', odds: '—' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A seed grows into a tree, building a lot of order. What does the second law say?',
				choices: [
					{ text: 'It breaks the law: life is the one exception.' },
					{
						text: 'It is allowed: the tree is not isolated, and the heat it and the Sun send out raise entropy by more.',
						correct: true
					},
					{ text: 'It is allowed only because trees grow slowly.' },
					{ text: 'It breaks the law, but only during the day.' }
				],
				explain:
					'The law limits the total entropy of an isolated system; a tree lowers entropy locally while raising it more in its surroundings.'
			},
			{
				kind: 'choice',
				question: 'Why does a gas let into an empty box spread through all of it?',
				choices: [
					{ text: 'A force pulls the molecules towards empty space.' },
					{ text: 'The molecules repel each other until they are evenly spaced.' },
					{ text: 'Spread-out arrangements vastly outnumber bunched-up ones.', correct: true },
					{ text: 'Gases want to become disordered.' }
				],
				explain:
					'Molecules move at random; the gas ends up spread out because almost every possible arrangement looks spread out.'
			},
			{
				kind: 'choice',
				question:
					'10 molecules move at random in a box. What is the chance that, at one moment, all 10 are in the left half?',
				choices: [
					{ text: '1 in 1024', correct: true },
					{ text: '1 in 10' },
					{ text: '1 in 20' },
					{ text: 'Zero: the second law forbids it' }
				],
				explain:
					'Each molecule has a 1 in 2 chance, so $(\\tfrac12)^{10} = 1/1024$: unlikely but possible, which is why the law is about odds.'
			}
		]
	}
};

export default study;
