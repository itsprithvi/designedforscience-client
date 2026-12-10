import type { Entity } from '@dfs/engine';
import { lifeCycle } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: why a banana ripens faster in a paper bag (curriculum/botany/cases/README.md, row 1).
 * Uses ethylene-and-aba (ethylene, climacteric, ethylene triggers more
 * ethylene) and plant-respiration (every living cell respires, needs oxygen).
 *
 * Facts checked: ethylene is active in trace amounts; about 0.1–1 µL/L
 * (ppm) is the usual threshold quoted for starting ripening in climacteric
 * fruit (Saltveit 1999, Postharvest Biol. Technol. 15: 279; Kader,
 * Postharvest Technology of Horticultural Crops). Commercial banana ripening
 * rooms use about 100–150 ppm ethylene for 24–48 h (UC Davis Postharvest
 * Center banana recommendations). Banana, mango, tomato, apple and avocado
 * are climacteric (NCERT; Campbell). Paper is porous: it slows the exchange
 * of all gases, so ethylene the fruit keeps making builds up, while oxygen
 * still seeps in and water vapour still escapes. A sealed plastic bag lets
 * oxygen fall and carbon dioxide rise (both slow ripening) and holds
 * condensation, which favours moulds (Kader).
 *
 * Built from generic shapes: bananas (crescent polygons), fruit bowl, paper
 * and plastic bags, apple, gas dots, paper fibres, climacteric sketch. The
 * feedback loop is the bio-kit lifeCycle.
 */

type Entities = Record<string, Entity>;

const rad = (d: number) => (d * Math.PI) / 180;

/** A banana as a crescent: centre, length, bow, thickness, turn in degrees. */
function bananaPts(cx: number, cy: number, len: number, rot: number, th = 26, bow = 22): number[] {
	const top: number[] = [];
	const bot: number[] = [];
	const c = Math.cos(rad(rot));
	const s = Math.sin(rad(rot));
	const put = (arr: number[], x: number, y: number) =>
		arr.push(Math.round(cx + x * c - y * s), Math.round(cy + x * s + y * c));
	const N = 12;
	for (let i = 0; i <= N; i++) {
		const t = -1 + (2 * i) / N;
		const mid = -bow * (1 - t * t);
		const h = (th / 2) * Math.sqrt(Math.max(0, 1 - t * t)) + 2;
		put(top, (t * len) / 2, mid - h);
		put(bot, (t * len) / 2, mid + h);
	}
	const back: number[] = [];
	for (let i = bot.length - 2; i >= 0; i -= 2) back.push(bot[i]!, bot[i + 1]!);
	return [...top, ...back];
}

/** A hand of three bananas, ripe (yellow) or green. */
function hand(id: string, cx: number, cy: number, ripe: boolean, sc = 1): Entities {
	const tone = ripe ? 'given' : 'result';
	const fill = ripe ? 0.7 : 0.45;
	const e: Entities = {};
	[0, 1, 2].forEach((i) => {
		e[`${id}${i}`] = polygon(
			bananaPts(cx, cy - 18 * sc + i * 18 * sc, 150 * sc, -8, 26 * sc, 22 * sc),
			{
				tone,
				fill,
				width: 2
			}
		);
	});
	e[`${id}St`] = segment(cx - 72 * sc, cy + 10 * sc, cx - 96 * sc, cy + 7 * sc, {
		tone: 'muted',
		width: 6
	});
	return e;
}

function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A bowl: the lower half of an ellipse. */
function bowl(cx: number, cy: number): Entity {
	const pts: number[] = [];
	for (let i = 0; i <= 12; i++) {
		const a = (i / 12) * Math.PI;
		pts.push(Math.round(cx + Math.cos(a) * 130), Math.round(cy + Math.sin(a) * 60));
	}
	return polygon(pts, { tone: 'muted', fill: 0.15, width: 3 });
}

/** A paper bag with a folded top, or a knotted plastic bag. */
function bag(kind: 'paper' | 'plastic', cx: number, top: number, bottom: number): Entities {
	const l = cx - 150;
	const r = cx + 150;
	if (kind === 'paper')
		return {
			bag: polygon(
				[
					l,
					top,
					l + 50,
					top - 14,
					l + 100,
					top,
					l + 150,
					top - 14,
					l + 200,
					top,
					l + 250,
					top - 14,
					r,
					top,
					r,
					bottom,
					l,
					bottom
				],
				{
					tone: 'accent',
					fill: 0.12,
					width: 3
				}
			)
		};
	return {
		bag: polygon(
			[cx - 20, top - 20, l, top + 40, l, bottom, r, bottom, r, top + 40, cx + 20, top - 20],
			{
				tone: 'blue',
				fill: 0.06,
				width: 2
			}
		),
		knot: circle(cx, top - 26, 9, { tone: 'blue', filled: true })
	};
}

/** Grey dots for ethylene (index i shown when i < n), red for oxygen. */
const ETH: [number, number][] = [
	[110, 250],
	[300, 240],
	[150, 340],
	[260, 345],
	[205, 225],
	[95, 300],
	[320, 300],
	[180, 370],
	[240, 205],
	[130, 210],
	[290, 370],
	[350, 230],
	[80, 360],
	[220, 330],
	[340, 350],
	[170, 195]
];
function ethylene(n: number, escaped: number): Entities {
	const e: Entities = {};
	ETH.forEach(([x, y], i) => {
		const out = i >= n && i < n + escaped;
		e[`eth${i}`] = circle(out ? x + 10 : x, out ? 85 - (i % 3) * 12 : y, 5, {
			tone: 'muted',
			filled: true,
			alpha: i < n + escaped ? 1 : 0
		});
	});
	return e;
}
const OXY: [number, number][] = [
	[60, 160],
	[385, 170],
	[45, 260],
	[395, 280],
	[110, 130],
	[330, 125]
];
function oxygen(n: number): Entities {
	const e: Entities = {};
	OXY.forEach(([x, y], i) => {
		e[`o2${i}`] = circle(x, y, 6, { tone: 'error', filled: true, alpha: i < n ? 1 : 0 });
	});
	return e;
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		bowl: bowl(200, 320),
		...hand('a', 200, 300, false),
		bowlL: text(200, 410, 'in a fruit bowl', { size: 16 }),
		...bag('paper', 590, 190, 380),
		...hand('b', 590, 310, false),
		bagL: text(590, 410, 'in a paper bag, top folded', { size: 16 }),
		q: text(590, 130, 'ripe first? ?', { size: 20, tone: 'unknown' }),
		same: text(400, 60, 'Two hands of green bananas, same day, same shop', { size: 18 })
	};
}

// ── Step 2 ───────────────────────────────────────────────────────────────────
function gasStep(): Entities {
	return {
		...hand('a', 220, 280, true, 1.2),
		...ethylene(12, 0),
		gasL: text(220, 130, 'ethylene drifts off the fruit', { size: 16, tone: 'muted' }),
		info: panel(
			440,
			90,
			330,
			[
				'ethylene, $\\ce{C2H4}$: a gas',
				'a plant hormone',
				'about 0.1–1 ppm can start ripening',
				'1 ppm: one molecule per million'
			],
			{
				title: 'The ripening gas',
				size: 16,
				lineH: 34,
				highlight: 2
			}
		)
	};
}

// ── Step 3: feedback and the climacteric ─────────────────────────────────────
function loopStep(): Entities {
	const X0 = 520;
	const Y0 = 330;
	const curve: number[] = [];
	for (let i = 0; i <= 20; i++) {
		const t = i / 20;
		const y = 30 + 110 * Math.exp(-((t - 0.55) ** 2) / 0.02) + 20 * t;
		curve.push(Math.round(X0 + t * 230), Math.round(Y0 - y));
	}
	return {
		loop: lifeCycle(245, 220, ['ethylene arrives', 'ripening starts', 'more ethylene made'], {
			rx: 125,
			ry: 120,
			title: 'feeds itself',
			active: 2
		}),
		ax: polygon([X0, 130, X0, Y0, X0 + 240, Y0], { tone: 'ink', width: 2, open: true }),
		resp: polygon(curve, { tone: 'accent', width: 3, open: true }),
		peak: text(X0 + 127, 160, 'the climacteric', { size: 15, tone: 'accent' }),
		yL: text(X0 + 120, 112, 'respiration rate', { size: 15 }),
		xL: text(X0 + 120, Y0 + 24, 'days of ripening →', { size: 15 }),
		note: text(X0 + 120, Y0 + 70, 'shape only, not to scale', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 4: the four set-ups ─────────────────────────────────────────────────
type Setup = 'bowl' | 'paper' | 'plastic' | 'apple';
const SETUP: Record<
	Setup,
	{ eth: string; o2: string; wet: string; verdict: string; tone: 'result' | 'error' | 'ink' }
> = {
	bowl: {
		eth: 'low: it drifts away',
		o2: 'plenty',
		wet: 'escapes',
		verdict: 'ripens at its own pace',
		tone: 'ink'
	},
	paper: {
		eth: 'builds up',
		o2: 'still seeps in',
		wet: 'mostly escapes',
		verdict: 'ripens sooner',
		tone: 'result'
	},
	plastic: {
		eth: 'builds up',
		o2: 'runs low',
		wet: 'trapped, drips',
		verdict: 'can stall, sweat and rot',
		tone: 'error'
	},
	apple: {
		eth: 'builds up faster',
		o2: 'still seeps in',
		wet: 'mostly escapes',
		verdict: 'ripens sooner still',
		tone: 'result'
	}
};

function setup(kind: Setup) {
	const s = SETUP[kind];
	const e: Entities = {};
	if (kind === 'bowl') {
		Object.assign(
			e,
			{ bag: bowl(220, 330) },
			hand('a', 220, 310, false),
			ethylene(3, 4),
			oxygen(6)
		);
	} else {
		Object.assign(
			e,
			bag(kind === 'plastic' ? 'plastic' : 'paper', 220, 190, 385),
			hand('a', 200, 320, false)
		);
		Object.assign(e, ethylene(kind === 'apple' ? 16 : 11, 0), oxygen(kind === 'plastic' ? 1 : 4));
		if (kind === 'plastic')
			[
				[85, 230],
				[360, 260],
				[95, 330],
				[350, 340],
				[200, 210]
			].forEach(([x, y], i) => {
				e[`drop${i}`] = polygon(ell(x!, y!, 5, 8, 10), { tone: 'blue', fill: 0.6, width: 1 });
			});
		if (kind === 'apple') {
			e.apple = polygon(ell(320, 330, 38, 34), { tone: 'error', fill: 0.55, width: 2 });
			e.appleL = text(320, 420, 'a ripe apple', { size: 15, tone: 'error' });
		}
	}
	e.key1 = circle(470, 380, 6, { tone: 'muted', filled: true });
	e.key1L = text(482, 380, 'ethylene', { size: 14, anchor: 'start', bold: false });
	e.key2 = circle(600, 380, 6, { tone: 'error', filled: true });
	e.key2L = text(612, 380, 'oxygen', { size: 14, anchor: 'start', bold: false });
	e.info = panel(
		450,
		80,
		320,
		[`ethylene: ${s.eth}`, `oxygen: ${s.o2}`, `moisture: ${s.wet}`, s.verdict],
		{
			title: 'Round the bananas',
			size: 16,
			lineH: 36,
			highlight: 3
		}
	);
	return {
		scene: { entities: e },
		metrics: { eth: s.eth.split(':')[0]!, o2: s.o2 }
	};
}

// ── Step 5: paper, magnified ─────────────────────────────────────────────────
function paperWall(): Entities {
	const e: Entities = {
		inL: text(190, 60, 'inside the bag', { size: 17 }),
		outL: text(620, 60, 'kitchen air', { size: 17 }),
		zoom: text(400, 415, 'the paper wall, much magnified (a sketch)', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
	// Paper fibres: a tangle of slanted strands with gaps between them.
	for (let i = 0; i < 9; i++) {
		const y = 95 + i * 34;
		e[`f${i}`] = segment(375 + (i % 2) * 20, y, 425 - (i % 2) * 20, y + 24, {
			tone: 'accent',
			width: 9
		});
	}
	const inside: [number, number][] = [
		[120, 130],
		[200, 170],
		[280, 120],
		[150, 230],
		[250, 250],
		[320, 200],
		[110, 320],
		[210, 340],
		[300, 310],
		[170, 380],
		[330, 370],
		[90, 190]
	];
	inside.forEach(([x, y], i) => {
		e[`ein${i}`] = circle(x, y, 6, { tone: 'muted', filled: true });
	});
	[
		[560, 160],
		[690, 290]
	].forEach(([x, y], i) => {
		e[`eout${i}`] = circle(x!, y!, 6, { tone: 'muted', filled: true });
	});
	[
		[620, 120],
		[700, 200],
		[560, 260],
		[660, 360],
		[740, 130],
		[600, 330]
	].forEach(([x, y], i) => {
		e[`oout${i}`] = circle(x!, y!, 6, { tone: 'error', filled: true });
	});
	e.oIn = segment(520, 225, 290, 290, { tone: 'error', width: 3, arrow: 'end' });
	e.oInL = text(560, 215, 'oxygen seeps in', { size: 15, tone: 'error' });
	e.eOut = segment(300, 160, 520, 130, { tone: 'muted', width: 2, arrow: 'end', dashed: true });
	e.eOutL = text(620, 90, 'a little ethylene leaks out', { size: 15, tone: 'muted' });
	e.make = text(190, 95, 'the bananas keep making more', { size: 15, tone: 'muted' });
	return e;
}

// ── Step 6: the answer ───────────────────────────────────────────────────────
function answer(): Entities {
	return {
		...bag('paper', 220, 190, 385),
		...hand('a', 200, 320, true),
		...ethylene(14, 0),
		...oxygen(4),
		info: panel(
			450,
			80,
			320,
			[
				'bananas give off ethylene',
				'the paper holds it near the fruit',
				'it sets off more ethylene',
				'oxygen still gets in to respire',
				'so they ripen sooner'
			],
			{
				title: 'Why the bag wins',
				size: 16,
				lineH: 34,
				highlight: 4
			}
		)
	};
}

const RULES = [
	'Ethylene, a gas, sets off ripening',
	'Ripening fruit makes more of it',
	'Climacteric: a burst of respiration',
	'Paper slows gas escape; oxygen gets in',
	'Sealed plastic: low oxygen, damp, rot'
];

const study: CaseStudyInput = {
	category: 'kitchen',
	uses: ['ethylene-and-aba', 'plant-respiration'],
	lesson: {
		id: 'banana-paper-bag',
		title: 'Why a banana ripens faster in a paper bag',
		summary:
			'Green bananas folded into a paper bag turn yellow sooner than the ones in the fruit bowl. Follow the gas that ripens them, and see why a plastic bag is a bad swap.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'eth', label: 'Ethylene' },
			{ key: 'o2', label: 'Oxygen' }
		],
		steps: [
			{
				short: 'Two hands of bananas',
				chapter: 'problem',
				title: 'Bowl or paper bag: which ripens first?',
				body: [
					'Buy two hands of green bananas. Leave one in a fruit bowl and fold the other into a paper bag. In a day or two, the bagged bananas are usually yellow first.',
					'The bag adds no heat and no food. <b>So what does a paper bag do to a banana?</b>'
				],
				changes: ['+ green bananas in a bowl', '+ green bananas in a paper bag'],
				metrics: { eth: '?', o2: '?' },
				scene: { entities: opening() }
			},
			{
				short: 'The ripening gas',
				chapter: 'derive',
				title: 'Ripening fruit gives off a gas',
				body: [
					'A banana that starts to ripen gives off <b>ethylene</b> ($\\ce{C2H4}$), the gas hormone that switches on ripening: starch turns to sugar, the flesh softens and the green skin turns yellow.',
					'Very little is needed. In many fruits about 0.1 to 1 part per million (ppm) of ethylene in the air is enough to start ripening.'
				],
				changes: ['− the bowl and the bag', '+ one ripening hand', '+ ethylene drifting off it'],
				metrics: { eth: 'given off', o2: '?' },
				scene: { entities: gasStep() }
			},
			{
				short: 'A gas that feeds itself',
				chapter: 'insight',
				title: 'Ethylene makes more ethylene',
				body: [
					'Banana is a <b>climacteric</b> fruit. Once ethylene reaches its cells, ripening switches on and the fruit starts making ethylene of its own. More ethylene switches on more ripening. It feeds itself.',
					'At the same time the fruit’s <b>respiration</b> rises steeply to a peak, the climacteric, then falls. Ripening is busy work for living cells, and respiration needs oxygen.'
				],
				changes: ['− the bananas', '+ the feedback loop', '+ a sketch of the respiration burst'],
				metrics: { eth: 'makes more', o2: 'needed' },
				scene: { entities: loopStep() }
			},
			{
				short: 'Bowl, bag or plastic',
				chapter: 'explore',
				title: 'Try four ways to store green bananas',
				body: [
					'Switch between the set-ups and watch the gases round the fruit.',
					'In the open bowl the ethylene drifts away. A paper bag keeps it near the fruit, and a ripe apple in the bag adds its own. A sealed plastic bag traps ethylene too, but oxygen runs low and water drips inside.'
				],
				changes: ['− the loop', '+ a set-up you choose', '+ what is round the fruit'],
				metrics: setup('bowl').metrics,
				interact: {
					kind: 'toggle',
					key: 'store',
					label: 'Store in',
					value: 'bowl',
					options: [
						{ value: 'bowl', label: 'Bowl' },
						{ value: 'paper', label: 'Paper bag' },
						{ value: 'plastic', label: 'Plastic bag' },
						{ value: 'apple', label: 'Paper + apple' }
					]
				},
				scene: setup('bowl').scene,
				live: (v) =>
					setup((String(v.store) as Setup) in SETUP ? (String(v.store) as Setup) : 'bowl')
			},
			{
				short: 'What paper does',
				chapter: 'derive',
				title: 'Paper slows the gas, but lets the fruit breathe',
				body: [
					'Paper is a mat of fibres with tiny gaps. Every gas passes through it, but slowly. The bananas make ethylene faster than it leaks out, so it <b>builds up</b> round them.',
					'The same gaps let oxygen seep in, so the fruit can keep respiring, and let water vapour out.'
				],
				callout: {
					kind: 'warn',
					text: 'A sealed plastic bag is not a stronger paper bag. Oxygen falls and carbon dioxide rises inside, which slows ripening, and the trapped damp lets moulds grow. The fruit can ripen unevenly or rot.'
				},
				changes: [
					'− the set-ups',
					'+ the paper wall, magnified',
					'+ ethylene inside, oxygen seeping in'
				],
				metrics: { eth: 'builds up', o2: 'seeps in' },
				scene: { entities: paperWall() }
			},
			{
				short: 'Back to the bag',
				chapter: 'insight',
				title: 'The answer: the bag keeps the gas close',
				body: [
					'The bagged bananas sit in their own ethylene. It sets off more ethylene, and the oxygen that seeps in keeps their respiration going. They ripen sooner than the bowl bananas, whose ethylene drifts off into the room.'
				],
				callout: {
					kind: 'insight',
					text: 'Fruit wholesalers do the same on a large scale. Banana ripening rooms commonly hold about 100–150 ppm of ethylene for a day or two, then air the room.'
				},
				changes: ['− the magnified wall', '+ the bag again, bananas yellow'],
				metrics: { eth: 'builds up', o2: 'enough' },
				scene: { entities: answer() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li><b>Ethylene</b> ($\\ce{C2H4}$) is a gas hormone that sets off ripening, in tiny amounts.</li><li>Banana is a <b>climacteric</b> fruit: ripening brings a burst of <b>respiration</b> and more ethylene, so the gas feeds itself.</li><li>A paper bag slows the gas escaping but lets oxygen in, so the fruit ripens sooner.</li><li>A sealed plastic bag runs short of oxygen and traps damp: uneven ripening and rot.</li><li>Botany used: ethylene and ABA; plant respiration.</li></ul>'
				],
				changes: ['− the answer panel', '+ the rules'],
				metrics: { eth: 'builds up', o2: 'enough' },
				scene: {
					entities: {
						...hand('a', 200, 240, true, 1.2),
						rules: panel(400, 90, 375, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A ripe banana is put in a paper bag with a hard green mango. What happens to the mango?',
				choices: [
					{ text: 'Nothing: fruits only affect fruits of the same kind' },
					{
						text: 'It ripens sooner, because the banana’s ethylene builds up in the bag',
						correct: true
					},
					{ text: 'It stays green longer, because the banana uses up the oxygen' }
				],
				explain:
					'Ethylene is the same gas in every fruit, and mango is climacteric, so the banana’s ethylene sets off its ripening.'
			},
			{
				kind: 'choice',
				question: 'Why does a sealed plastic bag work worse than a paper one?',
				choices: [
					{ text: 'Plastic destroys ethylene' },
					{ text: 'Plastic lets ethylene escape faster than paper' },
					{
						text: 'Oxygen runs low and damp is trapped, so ripening slows and moulds grow',
						correct: true
					},
					{ text: 'Plastic is too warm' }
				],
				explain:
					'Ripening fruit respires and needs oxygen; a sealed bag lets oxygen fall and holds condensation.'
			},
			{
				kind: 'choice',
				question: 'Grapes picked sour stay sour in a paper bag. Why does the bag trick fail?',
				choices: [
					{
						text: 'Grapes are non-climacteric: they show no ethylene-driven ripening burst after picking',
						correct: true
					},
					{ text: 'Grapes are too small to make any gas' },
					{ text: 'Grapes do not respire once picked' }
				],
				explain:
					'Non-climacteric fruits such as grapes and citrus do not get sweeter after picking, so trapped ethylene cannot ripen them.'
			}
		]
	}
};

export default study;
