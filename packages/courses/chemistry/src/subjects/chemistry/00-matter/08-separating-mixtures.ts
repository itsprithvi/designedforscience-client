import type { Entity } from '@dfs/engine';
import { burner, glass } from '@dfs/kit-chem-2d';
import { card, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/08-separating-mixtures.md
 * Drawing style from the earlier 00-matter lessons: water particles blue,
 * dissolved salt orange (accent), sand in the `given` tone (SAND colour in
 * glassware, as in solids-liquids-gases). No kit entity draws a funnel,
 * evaporating basin or condenser: they are built from polygons and segments.
 *
 * Values: water boils at 100 °C, salt at 1465 °C (melts at 801 °C), ethanol
 * at 78 °C. Filter-paper holes ≈ 10 μm vs ≈ 0.3 nm particles (≈ 33 000 ×).
 * Sea water ≈ 3.5 g salt per 100 g; 2000 g → 70 g.
 */

type Entities = Record<string, Entity>;

const SAND = '#d9b36a';

// ── Step 1 ──────────────────────────────────────────────────────────────────
function bucket(): Entities {
	const out: Entities = {
		top: text(400, 60, 'One bucket from the beach', { size: 20 }),
		sea: glass('beaker', 170, 330, {
			w: 150,
			h: 170,
			fill: 0.75,
			liquid: 'teal',
			liquidAlpha: 0.3,
			solid: 0.12,
			solidColor: SAND,
			label: 'sea water + sand'
		})
	};
	const goals: [string, string, number][] = [
		['gSand', 'sand: ?', 130],
		['gSalt', 'salt: ?', 230],
		['gWater', 'pure water: ?', 330]
	];
	for (const [id, label, y] of goals) {
		out[`${id}A`] = segment(270, 240, 440, y, { arrow: 'end', width: 2.5, tone: 'muted' });
		out[id] = card(560, y, label, { w: 220, h: 60, size: 18 });
	}
	return out;
}

// ── Steps 2–3: filtering ────────────────────────────────────────────────────
function funnel(after: boolean, question = false): Entities {
	const out: Entities = {
		cone: polygon([130, 150, 270, 150, 212, 232, 188, 232], { tone: 'ink', fill: 0, width: 2.5 }),
		stem: polygon([193, 232, 207, 232, 205, 292, 195, 292], { tone: 'ink', fill: 0, width: 2.5 }),
		paper: polygon([142, 156, 258, 156, 200, 228], {
			tone: 'muted',
			fill: 0.08,
			width: 1.5,
			dashed: true
		}),
		flask: glass('conical', 200, 400, { fill: after ? 0.3 : 0, liquid: 'teal', liquidAlpha: 0.3 }),
		paperL: text(285, 150, 'filter paper', { size: 16, anchor: 'start' })
	};
	if (after) {
		out.residue = polygon([170, 204, 230, 204, 200, 226], { tone: 'given', fill: 0.85, width: 0 });
		out.resL = text(285, 205, 'residue: sand', { size: 16, anchor: 'start' });
		out.filL = text(285, 345, 'filtrate:', { size: 16, anchor: 'start' });
		out.filL2 = text(285, 370, 'clear liquid', { size: 16, anchor: 'start' });
	}
	if (question) out.q = text(420, 358, '?', { size: 44, tone: 'unknown' });
	return out;
}

function filtering(after: boolean) {
	return {
		scene: {
			entities: {
				...funnel(after),
				src: glass('beaker', 560, 330, {
					w: 130,
					h: 150,
					fill: after ? 0 : 0.7,
					liquid: 'teal',
					liquidAlpha: 0.3,
					solid: after ? 0 : 0.12,
					solidColor: SAND,
					label: 'sandy sea water'
				})
			}
		},
		metrics: { sand: after ? 'filter' : '?', salt: '?', water: '?' }
	};
}

const ZC = { x: 600, y: 235, r: 130 };
/** Small particles: most have slipped through the gaps, a few are on their way. */
const SMALL: [number, number, 'blue' | 'accent'][] = [
	[520, 268, 'blue'],
	[560, 300, 'accent'],
	[598, 262, 'blue'],
	[636, 296, 'blue'],
	[672, 270, 'accent'],
	[700, 300, 'blue'],
	[545, 335, 'blue'],
	[600, 330, 'accent'],
	[640, 340, 'blue'],
	[520, 315, 'blue'],
	[565, 160, 'blue'],
	[632, 150, 'accent'],
	[690, 175, 'blue']
];

function zoomPaper(): Entities {
	const out: Entities = {
		zoom: circle(ZC.x, ZC.y, ZC.r, { tone: 'muted' }),
		zoomL: text(ZC.x, ZC.y + ZC.r + 28, 'filter paper, zoomed in', { size: 16 })
	};
	for (let k = 0; k < 6; k++)
		out[`f${k}`] = rect(490 + k * 38, 230, 26, 12, { tone: 'muted', fill: 0.7, width: 1 });
	[
		[530, 213],
		[598, 213],
		[667, 213]
	].forEach(([x, y], i) => {
		out[`sand${i}`] = counter(x!, y!, { r: 16, tone: 'given' });
	});
	SMALL.forEach(([x, y, tone], i) => {
		out[`m${i}`] = counter(x, y, { r: 6, tone });
	});
	return out;
}

// ── Step 4: evaporating ─────────────────────────────────────────────────────
const B = { x: 230, y: 250, rx: 90, ry: 45 };

function bowl(): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 18; i++) {
		const a = (i / 18) * Math.PI;
		pts.push(B.x + B.rx * Math.cos(a), B.y + B.ry * Math.sin(a));
	}
	return pts;
}

function liquidIn(f: number): number[] {
	// Surface at a share f of 85 % of the bowl's depth, measured from the bottom.
	const s = Math.max(0.02, 1 - 0.85 * f);
	const a0 = Math.asin(s);
	const pts: number[] = [];
	for (let i = 0; i <= 12; i++) {
		const a = a0 + (i / 12) * (Math.PI - 2 * a0);
		pts.push(B.x + B.rx * Math.cos(a), B.y + B.ry * Math.sin(a));
	}
	return pts;
}

const SEEN = [
	'salt water',
	'salt water, getting saltier',
	'crystals starting to form',
	'crystals and a little water',
	'dry salt left'
];

function evaporating(pct: number) {
	const p = Math.max(0, Math.min(100, Math.round(pct / 25) * 25));
	const left = 1 - p / 100;
	const out: Entities = {
		gauze: segment(120, 300, 340, 300, { width: 3 }),
		legL: segment(140, 300, 125, 420, { width: 3 }),
		legR: segment(320, 300, 335, 420, { width: 3 }),
		flame: burner('bunsen', 230, 420, { flame: p < 100 ? 0.5 : 0, air: true }),
		basin: polygon(bowl(), { open: true, tone: 'ink', fill: 0, width: 2.5 })
	};
	if (left > 0) out.liquid = polygon(liquidIn(left), { tone: 'teal', fill: 0.35, width: 1.5 });
	const crystals = Math.round((p / 100) * 12);
	for (let i = 0; i < 12; i++) {
		const x = 175 + (i % 6) * 22 + (i >= 6 ? 11 : 0);
		const y = i >= 6 ? 280 : 288;
		out[`c${i}`] = counter(x, y, { r: 4, tone: 'muted', opacity: i < crystals ? 1 : 0 });
	}
	if (p > 0 && p < 100)
		for (let i = 0; i < 3; i++)
			out[`steam${i}`] = segment(195 + i * 35, 230, 205 + i * 35, 175, {
				width: 2,
				tone: 'muted',
				dashed: true
			});
	out.r1 = text(560, 200, `water boiled off: ${p}%`, { size: 20 });
	out.r2 = text(560, 245, SEEN[p / 25]!, { size: 18, tone: p === 100 ? 'result' : 'ink' });
	return {
		scene: { entities: out },
		metrics: { sand: 'filter', salt: p === 100 ? 'evaporate' : '?', water: '?' }
	};
}

// ── Step 5: distilling ──────────────────────────────────────────────────────
const C0: [number, number] = [280, 200];
const C1: [number, number] = [560, 290];

function jacket(): number[] {
	const dx = C1[0] - C0[0];
	const dy = C1[1] - C0[1];
	const L = Math.hypot(dx, dy);
	const nx = (-dy / L) * 16;
	const ny = (dx / L) * 16;
	const a = 0.1;
	const b = 0.9;
	const p = (t: number): [number, number] => [C0[0] + dx * t, C0[1] + dy * t];
	const [ax, ay] = p(a);
	const [bx, by] = p(b);
	return [ax + nx, ay + ny, bx + nx, by + ny, bx - nx, by - ny, ax - nx, ay - ny];
}

function distilling(): Entities {
	return {
		flame: burner('bunsen', 180, 430, { flame: 0.6, air: true }),
		flask: glass('round', 180, 330, { fill: 0.4, liquid: 'teal', liquidAlpha: 0.3, bubbles: 5 }),
		flaskL: text(70, 290, 'salt water', { size: 16 }),
		arm: segment(180, 200, C0[0], C0[1], { width: 4 }),
		thermo: segment(180, 140, 180, 205, { width: 3, tone: 'error' }),
		thermoL: text(130, 140, '100 °C', { size: 16, tone: 'error' }),
		tube: segment(C0[0], C0[1], C1[0], C1[1], { width: 4 }),
		coat: polygon(jacket(), { tone: 'blue', fill: 0.18, width: 2 }),
		condL: text(400, 290, 'condenser', { size: 16 }),
		inA: segment(492, 318, 516, 292, { arrow: 'end', width: 2, tone: 'blue' }),
		inL: text(470, 335, 'cold water in', { size: 15, tone: 'blue' }),
		outA: segment(318, 196, 300, 168, { arrow: 'end', width: 2, tone: 'blue' }),
		outL: text(300, 150, 'water out', { size: 15, tone: 'blue' }),
		drip: segment(C1[0], C1[1], 600, 315, { width: 4 }),
		catch: glass('conical', 610, 410, {
			w: 100,
			h: 110,
			fill: 0.15,
			liquid: 'blue',
			label: ''
		}),
		catchL: text(700, 380, 'distilled', { size: 16, anchor: 'start' }),
		catchL2: text(700, 404, 'water', { size: 16, anchor: 'start' }),
		why: panel(
			450,
			40,
			320,
			[
				'water boils at 100 °C',
				'salt boils at 1465 °C',
				'so only water leaves as steam',
				'cold condenser: steam → water'
			],
			{ title: 'Why only water comes over', size: 16, highlight: 3 }
		)
	};
}

// ── Step 6: pick a method ───────────────────────────────────────────────────
type Pick = 'sand' | 'salt' | 'water' | 'iron';
const PICKS: Record<Pick, [string, string, string, string]> = {
	sand: [
		'Sand in water',
		'Filter',
		'Sand grains are too big to pass',
		'through the holes in filter paper.'
	],
	salt: [
		'Salt from salt water',
		'Evaporate',
		'Water escapes as steam;',
		'salt particles stay behind.'
	],
	water: [
		'Water from salt water',
		'Distil',
		'Water boils at 100 °C, salt at 1465 °C:',
		'catch the steam and cool it.'
	],
	iron: ['Iron filings in sand', 'Use a magnet', 'A magnet pulls iron,', 'but not sand.']
};

function pickMethod(p: Pick): Entities {
	const [mix, method, r1, r2] = PICKS[p];
	return {
		mix: card(220, 190, mix, { w: 300, h: 70, size: 18 }),
		arrow: segment(380, 190, 450, 190, { arrow: 'end', width: 3, tone: 'accent' }),
		method: card(590, 190, method, { w: 260, h: 70, size: 20, tone: 'result' }),
		r1: text(400, 300, r1, { size: 18, bold: false }),
		r2: text(400, 332, r2, { size: 18, bold: false })
	};
}

// ── Step 7: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	const cols: [string, string, string, string, number][] = [
		['m1', 'Filter', 'insoluble solid', 'from a liquid', 150],
		['m2', 'Evaporate', 'dissolved solid', 'from a solution', 400],
		['m3', 'Distil', 'pure liquid', 'from a solution', 650]
	];
	const out: Entities = {};
	for (const [id, name, a, b, x] of cols) {
		out[id] = card(x, 150, name, { w: 200, h: 60, size: 20 });
		out[`${id}a`] = text(x, 220, a, { size: 18, bold: false });
		out[`${id}b`] = text(x, 250, b, { size: 18, bold: false });
	}
	out.bottom = text(400, 350, 'Each one uses a difference: piece size or boiling point', {
		size: 18,
		tone: 'result'
	});
	return out;
}

const KNOWN = { sand: 'filter', salt: 'evaporate', water: 'distil' };

const lesson: LessonInput = {
	id: 'separating-mixtures',
	title: 'Filtering, evaporating and distilling',
	summary:
		'A bucket of sandy sea water. Can you get back the sand, the salt, and water clean enough to drink? Each method uses one difference between the particles.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['solutions-and-solubility', 'changes-of-state'],
	metrics: [
		{ key: 'sand', label: 'Sand' },
		{ key: 'salt', label: 'Salt' },
		{ key: 'water', label: 'Pure water' }
	],
	goals: [
		{
			text: 'Separate an insoluble solid from a liquid by filtering, and name the residue and filtrate',
			step: 2
		},
		{ text: 'Explain why filtering can’t remove a dissolved solid', step: 3 },
		{ text: 'Get a dissolved solid back by evaporating', step: 4 },
		{ text: 'Explain how distillation gets pure water from salt water', step: 5 },
		{ text: 'Choose a method from the difference between the substances', step: 6 }
	],
	steps: [
		{
			short: 'Three things back',
			chapter: 'problem',
			title: 'Can you get the sand, the salt and the water back?',
			body: [
				'You scoop a bucket of sea water from the beach, with sand swirling in it. It holds three substances: sand, salt and water.',
				'Can you get each one back on its own: the sand, the salt, and water <b>pure enough to drink</b>?'
			],
			callout: {
				kind: 'concept',
				text: 'Separating always uses a difference between the substances, such as how big their pieces are or how hot they must get to boil.'
			},
			changes: ['+ a beaker of sandy sea water', '+ three things to get back'],
			metrics: { sand: '?', salt: '?', water: '?' },
			scene: { entities: bucket() }
		},
		{
			short: 'Filtering',
			chapter: 'explore',
			title: 'Filter paper catches the sand',
			body: [
				'Fold a filter paper into a cone, put it in a funnel, and pour the sandy water through. Switch to see what happens.',
				'The water runs through tiny holes in the paper. The sand grains are <b>too big to fit through</b>, so they stay on the paper. The solid caught in the paper is the <b>residue</b>; the liquid that comes through is the <b>filtrate</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'A tea strainer and a sieve are filters too: they keep back tea leaves and stones and let liquid or flour through.'
			},
			changes: [
				'− the three cards',
				'+ funnel, filter paper and flask',
				'+ switch: before or after pouring'
			],
			metrics: filtering(false).metrics,
			interact: {
				kind: 'toggle',
				key: 'pour',
				label: 'Filtering',
				value: 'before',
				options: [
					{ value: 'before', label: 'Before pouring' },
					{ value: 'after', label: 'After pouring' }
				]
			},
			scene: filtering(false).scene,
			live: (v) => filtering(String(v.pour) === 'after')
		},
		{
			short: 'Clear but salty',
			chapter: 'predict',
			title: 'The filtrate is clear. Is it pure water?',
			body: [
				'The liquid that came through the filter paper looks perfectly clear. Is it pure water now?'
			],
			revealBody: [
				'No: <b>it is still salt water</b>. Taste a drop (only ever in a kitchen, never in a lab) and it is salty. The holes in filter paper are tiny, but salt particles are tens of thousands of times smaller. Dissolved salt particles slip through with the water particles.'
			],
			callout: {
				kind: 'warn',
				text: 'Filtering only removes pieces you could see: sand, mud, tea leaves. Anything dissolved goes straight through the paper with the liquid.'
			},
			changes: [
				'− the beaker',
				'+ a question beside the filtrate',
				'~ (after you answer) the filter paper, zoomed in'
			],
			metrics: { sand: 'filter', salt: '?', water: '?' },
			predict: {
				question: 'The clear filtrate is…',
				choices: [
					{
						text: 'pure water: the paper caught the salt too',
						hint: 'Salt particles are spread out one by one between the water particles. How big are they compared with the holes?'
					},
					{ text: 'still salt water: salt particles pass through the paper', correct: true },
					{
						text: 'pure water, but only if you filter it twice',
						hint: 'Every filter has holes far bigger than one salt particle. Filtering again lets the salt through again.'
					},
					{
						text: 'sand water: only the salt was caught',
						hint: 'You saw the sand stay behind on the paper. Which particles are small enough to pass?'
					}
				]
			},
			scene: { entities: funnel(true, true) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: { ...funnel(true), ...zoomPaper() } } } : {}
		},
		{
			short: 'Evaporating',
			chapter: 'explore',
			title: 'Boil the water away and the salt stays behind',
			body: [
				'Pour the salty filtrate into an evaporating basin and heat it. Drag the slider. Water particles escape as steam; salt particles can’t, so they are left behind and get more and more crowded.',
				'Once the water can’t hold them all, <b>salt crystals</b> form. At the end, only dry salt is left in the basin. This is <b>evaporating</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Salt pans in Gujarat and Tamil Nadu do this with sunshine instead of a flame. In a lab, wear goggles and turn the flame down near the end, because the last bit of salt water spits.'
			},
			changes: [
				'− funnel, flask and zoom',
				'+ evaporating basin over a flame',
				'+ slider: water boiled off'
			],
			metrics: evaporating(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'off', label: 'Water boiled off (%)', min: 0, max: 100, step: 25, value: 0 }
				]
			},
			scene: evaporating(0).scene,
			live: (v) => evaporating(Number(v.off) || 0)
		},
		{
			short: 'Distilling',
			chapter: 'derive',
			title: 'Distilling: catch the steam and cool it',
			body: [
				'To keep the water, you must catch the steam. Heat the salt water in a flask. At 100 °C the water boils, but salt doesn’t boil until <b>1465 °C</b>, so only water particles leave, as steam.',
				'The steam passes down a <b>condenser</b>: a tube with cold water flowing around it. The cold makes the steam condense back into liquid water, which drips into the flask at the end. This is <b>distilling</b>, and the water you collect is <b>distilled water</b>: pure.'
			],
			callout: {
				kind: 'tip',
				text: 'A few chips of broken pot (anti-bumping granules) in the flask make it boil smoothly. A teacher sets this up: the flask, steam and glass get very hot.'
			},
			changes: [
				'− basin, tripod and gauze',
				'+ flask, condenser and collecting flask',
				'+ boiling-point panel'
			],
			metrics: KNOWN,
			scene: { entities: distilling() }
		},
		{
			short: 'Pick a method',
			chapter: 'explore',
			title: 'Find the difference, pick the method',
			body: [
				'Pick a mixture. To choose a method, ask <b>how the two substances differ</b>: Are the pieces big enough to see? Does one boil far more easily than the other? Is one of them magnetic?',
				'The same idea works for every mixture you will ever meet, from crude oil to the air.'
			],
			callout: {
				kind: 'insight',
				text: 'Water and alcohol can be separated too: alcohol boils at 78 °C and water at 100 °C, so careful distilling boils off the alcohol first.'
			},
			changes: ['− distillation set', '+ a mixture and its method', '+ switch: pick a mixture'],
			metrics: KNOWN,
			interact: {
				kind: 'toggle',
				key: 'mix',
				label: 'Mixture',
				value: 'sand',
				options: [
					{ value: 'sand', label: 'Sand in water' },
					{ value: 'salt', label: 'Salt from salt water' },
					{ value: 'water', label: 'Water from salt water' },
					{ value: 'iron', label: 'Iron filings in sand' }
				]
			},
			scene: { entities: pickMethod('sand') },
			live: (v) => {
				const k = String(v.mix);
				return {
					scene: {
						entities: pickMethod(k === 'salt' || k === 'water' || k === 'iron' ? k : 'sand')
					}
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Filtering</b> separates an insoluble solid (the residue) from a liquid (the filtrate). It can’t remove anything dissolved.</li><li><b>Evaporating</b> boils or dries off the solvent and leaves the dissolved solid behind, as crystals.</li><li><b>Distilling</b> boils the solvent, then cools the vapour in a condenser to collect the pure liquid.</li><li>Choose a method from how the substances differ: piece size, boiling point, or being magnetic.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: black ink looks like one colour. A strip of paper and some water split it into many.'
			},
			changes: ['− the mixture and method', '+ the three methods side by side'],
			metrics: KNOWN,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Iron filings got mixed into some sand. What is the easiest way to separate them?',
			choices: [
				{ text: 'Filter them' },
				{ text: 'Use a magnet', correct: true },
				{ text: 'Distil them' },
				{ text: 'Evaporate them' }
			],
			explain:
				'Iron is magnetic and sand is not, so a magnet pulls the iron out. Neither dissolves, so filtering and evaporating don’t help.'
		},
		{
			kind: 'choice',
			question: 'In distilling salt water, what does the condenser do?',
			choices: [
				{ text: 'It cools the steam back into liquid water', correct: true },
				{ text: 'It boils the salt water' },
				{ text: 'It filters the salt out of the water' },
				{ text: 'It heats the steam to make it pure' }
			],
			explain:
				'Cold water flowing round the condenser cools the steam, so it condenses into pure water that drips out at the end.'
		}
	]
};

export default lesson;
