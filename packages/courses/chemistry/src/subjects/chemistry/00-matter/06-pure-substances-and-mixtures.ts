import type { Entity, Tone } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { card, circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import { tapped } from '../../../live';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-matter/06-pure-substances-and-mixtures.md
 * Drawing style from the earlier 00-matter lessons: water particles are blue,
 * a dissolved substance orange (accent), air grey (muted) with red oxygen.
 * The 30 particles p0…p29 keep their ids so they recolour and spread out.
 *
 * Numbers (python3): air 24 + 6 of 30 = 80 : 20 (real 78 % N2, 21 % O2).
 * Salt water, 10 g salt in 100 g water: boiling-point rise
 * 2 × 0.512 × (10 / 58.5) / 0.100 = 1.75 °C → about 102 °C; with half the
 * water boiled off the rise doubles to 3.5 °C (about 103.5 °C). The salt
 * curve below uses T = 100 + 1.75 / (1 − f), f = share of water boiled off.
 * Honey: 38 + 31 + 17 + 14 = 100 %.
 */

type Entities = Record<string, Entity>;
type Kind = 'distilled' | 'mineral' | 'air';

const MILK = '#efe9da';
const HONEY = '#e0a526';

// ── Step 1 ──────────────────────────────────────────────────────────────────
function threeGlasses(): Entities {
	return {
		g0: glass('beaker', 130, 330, { fill: 0.7, liquid: 'blue', label: 'mineral water' }),
		g1: glass('beaker', 320, 330, { fill: 0.7, liquid: 'blue', label: 'distilled water' }),
		g2: glass('beaker', 510, 330, {
			fill: 0.7,
			liquid: MILK,
			liquidAlpha: 0.9,
			label: 'fresh milk'
		}),
		tag0: card(130, 150, '“100% pure”', { w: 150, h: 44, size: 17 }),
		tag2: card(510, 150, '“pure cow’s milk”', { w: 180, h: 44, size: 16 }),
		q: text(690, 250, '?', { size: 72, tone: 'unknown' }),
		ask: text(400, 405, 'Which one would a chemist call pure?', { size: 20 })
	};
}

// ── Step 2: particles ───────────────────────────────────────────────────────
const jit = (i: number, k: number) => {
	const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
	return v - Math.floor(v) - 0.5;
};

/** Liquid places: three jumbled, touching rows on the floor of the box. */
function liquidAt(i: number, ox: number): [number, number] {
	const row = Math.floor(i / 10);
	const col = i % 10;
	return [ox + 88 + col * 31 + (row % 2) * 14 + jit(i, 1) * 4, 343 - row * 27 + jit(i, 2) * 4];
}

/** Gas places: spread through the whole box. */
function gasAt(i: number, ox: number): [number, number] {
	const row = Math.floor(i / 6);
	const col = i % 6;
	return [ox + 95 + col * 58 + jit(i, 3) * 22, 112 + row * 55 + jit(i, 4) * 18];
}

const MINERAL = new Set([3, 8, 14, 22, 27]);
const OXYGEN = new Set([2, 9, 13, 18, 24, 29]);

function crowd(kind: Kind, ox = 0, pre = 'p'): Entities {
	const out: Entities = {
		[`${pre}Box`]: polygon([ox + 60, 80, ox + 60, 360, ox + 420, 360, ox + 420, 80], {
			open: true,
			fill: 0,
			width: 2.5,
			tone: 'ink'
		})
	};
	for (let i = 0; i < 30; i++) {
		const [x, y] = kind === 'air' ? gasAt(i, ox) : liquidAt(i, ox);
		let tone: Tone = 'blue';
		if (kind === 'mineral' && MINERAL.has(i)) tone = 'accent';
		if (kind === 'air') tone = OXYGEN.has(i) ? 'error' : 'muted';
		out[`${pre}${i}`] = counter(x, y, { r: kind === 'air' ? 11 : 13, tone });
	}
	return out;
}

const KINDS: Record<Kind, { lines: [string, string, string]; kinds: string; verdict: string }> = {
	distilled: {
		lines: ['Distilled water', '1 kind: water particles', 'a pure substance'],
		kinds: '1',
		verdict: 'pure'
	},
	mineral: {
		lines: ['Mineral water', 'water + dissolved minerals', 'a mixture'],
		kinds: '2 or more',
		verdict: 'mixture'
	},
	air: {
		lines: ['Air', 'nitrogen, oxygen and more', 'a mixture'],
		kinds: '2 or more',
		verdict: 'mixture'
	}
};

function zoomIn(kind: Kind) {
	const k = KINDS[kind];
	return {
		scene: {
			entities: {
				...crowd(kind),
				n1: text(600, 170, k.lines[0], { size: 24 }),
				n2: text(600, 215, k.lines[1], { size: 17, bold: false }),
				n3: text(600, 265, k.lines[2], { size: 22, tone: 'result' as const })
			}
		},
		metrics: { kinds: k.kinds, verdict: k.verdict, test: '?' }
	};
}

// ── Step 3: dry a drop ──────────────────────────────────────────────────────
function slides(revealed: boolean): Entities {
	const out: Entities = {
		top: text(400, 120, 'Leave both drops in the sun to dry', { size: 20 }),
		sL: rect(80, 210, 260, 70, { tone: 'blue', fill: 0.08, width: 2 }),
		sR: rect(460, 210, 260, 70, { tone: 'blue', fill: 0.08, width: 2 }),
		lL: text(210, 310, 'mineral water', { size: 17 }),
		lR: text(590, 310, 'distilled water', { size: 17 })
	};
	if (!revealed) {
		out.dL = circle(210, 245, 24, { tone: 'blue', filled: true });
		out.dR = circle(590, 245, 24, { tone: 'blue', filled: true });
		return out;
	}
	out.ring = circle(210, 245, 22, { tone: 'muted' });
	for (let i = 0; i < 12; i++) {
		const a = (i / 12) * Math.PI * 2;
		out[`c${i}`] = counter(210 + Math.cos(a) * 22, 245 + Math.sin(a) * 22, {
			r: 4,
			tone: 'muted'
		});
	}
	out.rL = text(210, 360, 'a white ring of minerals', { size: 17, tone: 'result' });
	out.rR = text(590, 360, 'nothing left', { size: 17, tone: 'muted' });
	return out;
}

// ── Step 4: boiling graph ───────────────────────────────────────────────────
const G = { x: 80, y: 80, w: 360, h: 260, t0: 0, t1: 10, T0: 96, T1: 106 };
const gx = (t: number) => G.x + ((t - G.t0) / (G.t1 - G.t0)) * G.w;
const gy = (T: number) => G.y + G.h - ((T - G.T0) / (G.T1 - G.T0)) * G.h;

function saltCurve(): number[] {
	// Warms at 2 °C/min like the pure water, then boils with the water
	// leaving steadily until half of it has gone at 10 min.
	const start = 100 + 1.75;
	const tb = (start - 96) / 2;
	const pts: number[] = [gx(0), gy(96), gx(tb), gy(start)];
	for (let t = Math.ceil(tb); t <= 10; t++) {
		const f = (0.5 * (t - tb)) / (10 - tb);
		pts.push(gx(t), gy(100 + 1.75 / (1 - f)));
	}
	return pts;
}

function boiling(): Entities {
	const out: Entities = {
		yAxis: segment(G.x, G.y + G.h, G.x, G.y - 12, { width: 2, arrow: 'end' }),
		xAxis: segment(G.x, G.y + G.h, G.x + G.w + 12, G.y + G.h, { width: 2, arrow: 'end' }),
		yLab: text(G.x - 10, 48, 'temperature (°C), zoomed in', { size: 15, anchor: 'start' }),
		xLab: text(G.x + G.w, 372, 'heating time', { size: 15, anchor: 'end' }),
		pure: polygon([gx(0), gy(96), gx(2), gy(100), gx(10), gy(100)], {
			open: true,
			tone: 'blue',
			width: 3,
			fill: 0
		}),
		salt: polygon(saltCurve(), { open: true, tone: 'accent', width: 3, fill: 0 }),
		pureL: text(gx(6.5), gy(100) + 20, 'distilled water', { size: 16, tone: 'blue' }),
		saltL: text(gx(6), gy(103.4) - 18, 'salt water', { size: 16, tone: 'accent' }),
		work: panel(
			465,
			100,
			310,
			[
				'Distilled: 100 °C, steady',
				'Salt water: about 102 °C',
				'… and still rising',
				'Pure: one fixed temperature',
				'Mixture: a range'
			],
			{ title: 'Boiling', size: 16, highlight: 3 }
		)
	};
	for (const v of [96, 98, 100, 102, 104, 106])
		out[`ty${v}`] = text(G.x - 8, gy(v), String(v), { size: 14, anchor: 'end', bold: false });
	return out;
}

// ── Step 5: sort ────────────────────────────────────────────────────────────
const SIX: [string, string][] = [
	['m_distilled', 'distilled water'],
	['m_air', 'air'],
	['m_milk', 'milk'],
	['m_sugar', 'table sugar'],
	['m_sea', 'sea water'],
	['m_gold', '24-carat gold']
];
const MIXTURES = ['m_air', 'm_milk', 'm_sea'];

function sortCards(picked: Set<string>, revealed: boolean) {
	const e: Entities = { top: text(400, 70, 'Tap every mixture', { size: 20 }) };
	SIX.forEach(([id, name], i) => {
		const on = revealed ? MIXTURES.includes(id) : picked.has(id);
		e[id] = card([160, 400, 640][i % 3]!, i < 3 ? 150 : 270, name, {
			w: 200,
			h: 64,
			size: 18,
			...(on ? { tone: 'result' as const } : {})
		});
	});
	if (revealed)
		e.found = text(400, 370, 'Mixtures: two or more substances mingled together', {
			size: 19,
			tone: 'result'
		});
	return {
		scene: { entities: e },
		metrics: {
			kinds: '1 or more',
			verdict: revealed ? 'air, milk, sea water' : '?',
			test: 'dry a drop; boiling point'
		}
	};
}

// ── Step 6: two kinds of mixture ────────────────────────────────────────────
function windowOf(ox: number, pre: string, salt: boolean): Entities {
	const out: Entities = {
		[`${pre}W`]: rect(ox, 90, 320, 220, { tone: 'blue', fill: 0.06, width: 2.5 })
	};
	const sand: [number, number][] = [
		[120, 278],
		[154, 280],
		[188, 278],
		[137, 250],
		[171, 250],
		[205, 252],
		[154, 222]
	];
	const saltAt = new Set([5, 16, 21, 34, 41, 52]);
	let n = 0;
	for (let r = 0; r < 6; r++)
		for (let c = 0; c < 10; c++) {
			const i = r * 10 + c;
			const x = ox + 25 + c * 30 + (r % 2) * 12 + jit(i, 5) * 4;
			const y = 112 + r * 34 + jit(i, 6) * 4;
			if (!salt && sand.some(([sxp, syp]) => Math.hypot(sxp - (x - ox), syp - y) < 34)) continue;
			const isSalt = salt && saltAt.has(i);
			out[`${pre}${n++}`] = counter(x, y, { r: 11, tone: isSalt ? 'accent' : 'blue' });
		}
	if (!salt)
		sand.forEach(([x, y], i) => {
			out[`${pre}s${i}`] = counter(ox + x, y, { r: 16, tone: 'given' });
		});
	return out;
}

function twoMixtures(): Entities {
	return {
		...windowOf(50, 'u', true),
		...windowOf(430, 'h', false),
		uL: text(210, 345, 'salt water: the same all through', { size: 17 }),
		uL2: text(210, 375, 'also: air, sharbat', { size: 16, bold: false, tone: 'muted' }),
		hL: text(590, 345, 'sand in water: lumps you can see', { size: 17 }),
		hL2: text(590, 375, 'also: khichdi, muddy water', { size: 16, bold: false, tone: 'muted' })
	};
}

// ── Step 7: honey ───────────────────────────────────────────────────────────
function honey(): Entities {
	const out: Entities = {
		jar: glass('jar', 150, 380, { w: 120, h: 170, fill: 0.8, liquid: HONEY, liquidAlpha: 0.7 }),
		tag: card(150, 150, '“100% pure honey”', { w: 190, h: 44, size: 16 }),
		title: text(540, 70, 'What honey is made of', { size: 20 })
	};
	const bars: [string, string, number, Tone][] = [
		['fru', 'fructose (a sugar): 38%', 38, 'accent'],
		['glu', 'glucose (another sugar): 31%', 31, 'accent'],
		['wat', 'water: 17%', 17, 'blue'],
		['oth', 'other sugars and more: 14%', 14, 'muted']
	];
	bars.forEach(([id, label, pct, tone], i) => {
		const y = 140 + i * 72;
		out[id] = rect(330, y, pct * 10, 28, { tone, fill: 0.5, width: 2 });
		out[`${id}L`] = text(330, y - 16, label, { size: 16, anchor: 'start' });
	});
	return out;
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...crowd('distilled', -20, 'p'),
		...crowd('mineral', 360, 'r'),
		cL: text(220, 395, 'Pure: one kind of particle', { size: 18 }),
		cR: text(600, 395, 'Mixture: two or more kinds', { size: 18 })
	};
}

const KNOWN = { kinds: '1 or more', verdict: 'mixture', test: 'dry a drop; boiling point' };

const lesson: LessonInput = {
	id: 'pure-substances-and-mixtures',
	title: 'Pure substances and mixtures',
	summary:
		'The bottle says “100% pure mineral water”, but a chemist says it isn’t pure at all. Zoom in on the particles to see who is right.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['solids-liquids-gases'],
	metrics: [
		{ key: 'kinds', label: 'Kinds of particle' },
		{ key: 'verdict', label: 'Pure or mixture?' },
		{ key: 'test', label: 'Purity test' }
	],
	goals: [
		{ text: 'Tell a pure substance from a mixture by the kinds of particle in it', step: 2 },
		{ text: 'Test a liquid for dissolved substances by drying a drop', step: 3 },
		{
			text: 'Explain why a pure substance boils at one fixed temperature and a mixture doesn’t',
			step: 4
		},
		{ text: 'Sort everyday stuff into pure substances and mixtures', step: 5 },
		{ text: 'Tell mixtures that are the same all through from mixtures that are not', step: 6 }
	],
	steps: [
		{
			short: 'Pure?',
			chapter: 'problem',
			title: 'Which of these is pure?',
			body: [
				'A bottle of mineral water says “100% pure”. A milk packet says “pure cow’s milk”. A third glass holds <b>distilled water</b>: water that has been boiled into steam and cooled back into a liquid.',
				'All three look clean. Which of them would a chemist call <b>pure</b>?'
			],
			callout: {
				kind: 'concept',
				text: 'In this lesson “pure” has an exact meaning. By the end you will be able to test for it.'
			},
			changes: ['+ mineral water, distilled water and milk', '+ two shop labels', '+ the question'],
			metrics: { kinds: '?', verdict: '?', test: '?' },
			scene: { entities: threeGlasses() }
		},
		{
			short: 'One kind or more',
			chapter: 'explore',
			title: 'Pure means one kind of particle',
			body: [
				'Switch between the three. Distilled water contains only water particles, all exactly the same. Stuff made of <b>only one kind of particle</b> is a <b>pure substance</b>.',
				'Mineral water also has particles of minerals (such as calcium and magnesium salts) dissolved in it. Air has nitrogen, oxygen and a little of other gases. Two or more kinds of particle, mingled but not joined, make a <b>mixture</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'The minerals in mineral water are good for you. “Mixture” doesn’t mean bad or dirty; it only means more than one substance.'
			},
			changes: [
				'− beakers and labels',
				'+ a container of particles',
				'+ switch: distilled water, mineral water or air'
			],
			metrics: zoomIn('distilled').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Look inside',
				value: 'distilled',
				options: [
					{ value: 'distilled', label: 'Distilled water' },
					{ value: 'mineral', label: 'Mineral water' },
					{ value: 'air', label: 'Air' }
				]
			},
			scene: zoomIn('distilled').scene,
			live: (v) => {
				const k = String(v.kind);
				return zoomIn(k === 'mineral' || k === 'air' ? k : 'distilled');
			}
		},
		{
			short: 'Dry a drop',
			chapter: 'predict',
			title: 'What is left when a drop dries?',
			body: [
				'Put a drop of mineral water and a drop of distilled water on two clean glass slides. Leave them in the sun until the water has gone. What will you see?'
			],
			revealBody: [
				'The mineral water leaves a <b>faint white ring</b>; the distilled water leaves nothing. Only the water particles escape into the air. The mineral particles can’t, so they stay on the glass.',
				'That is a quick test for a pure liquid: <b>dry a drop and look for anything left behind</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Looking clear is not the same as being pure. Dissolved particles are far too small to see, so salty water, sugary water and mineral water all look exactly like pure water.'
			},
			changes: [
				'− the particles',
				'+ a drop of each water on a glass slide',
				'~ (after you answer) the drops dry: a white ring on one slide'
			],
			metrics: { kinds: '1 or more', verdict: '?', test: '?' },
			predict: {
				question: 'When the two drops dry…',
				choices: [
					{
						text: 'both slides are clean: water is water',
						hint: 'Mineral water has other particles in it besides water. Can they fly off into the air too?'
					},
					{
						text: 'mineral water leaves a white ring; distilled water leaves nothing',
						correct: true
					},
					{
						text: 'both leave a white ring',
						hint: 'Distilled water has only water particles, and every one of them escapes into the air.'
					},
					{
						text: 'distilled water leaves a ring, because it was boiled',
						hint: 'Boiling turned it to steam and back, and left its minerals behind in the pot. Nothing else is in it.'
					}
				]
			},
			scene: { entities: slides(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: slides(true) },
							metrics: { kinds: '1 or more', verdict: '?', test: 'dry a drop' }
						}
					: {}
		},
		{
			short: 'Boiling point',
			chapter: 'derive',
			title: 'A pure substance boils at one fixed temperature',
			body: [
				'Heat distilled water at sea level. It boils at 100 °C, and <b>stays at exactly 100 °C</b> until it has all boiled away. Every particle is the same, so as some leave, what is left is still the same pure water.',
				'Now boil salt water (10 g of salt in 100 g of water). It starts boiling at about 102 °C. As water particles leave, the salt particles stay behind and get more crowded, so the mixture keeps changing and its temperature <b>keeps creeping up</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'That is why chemists check purity with a thermometer. A pure substance melts and boils at one fixed temperature; a mixture melts and boils over a range of temperatures.'
			},
			changes: [
				'− slides',
				'+ boiling graph for distilled water and salt water',
				'+ boiling panel'
			],
			metrics: { kinds: '1 or more', verdict: '?', test: 'boils at one temperature' },
			scene: { entities: boiling() }
		},
		{
			short: 'Sort them',
			chapter: 'explore',
			title: 'Which of these are mixtures?',
			body: [
				'Tap every <b>mixture</b>. For each one, ask: if I could zoom in, would every particle be the same kind?'
			],
			revealBody: [
				'Milk is mostly water, with fat, sugar and proteins mixed in. Sea water is water with salt and other substances dissolved in it. Air is several gases. Sugar, distilled water and 24-carat gold each have one kind of particle.'
			],
			changes: [
				'− graph and panel',
				'+ six substances to sort',
				'~ cards light up as you tap them'
			],
			metrics: sortCards(new Set(), false).metrics,
			interact: {
				kind: 'tap',
				key: 'mix',
				label: 'substances',
				targets: SIX.map((s) => s[0]),
				mode: 'many',
				answer: MIXTURES,
				hints: [
					{ targets: ['m_distilled'], text: 'Distilled water is made of water particles only.' },
					{ targets: ['m_sugar'], text: 'Every grain is made of the same sugar particles.' },
					{
						targets: ['m_gold'],
						text: '24-carat gold is gold with nothing else in it: one kind of particle.'
					}
				]
			},
			scene: sortCards(new Set(), false).scene,
			live: (v) => sortCards(new Set(tapped(v.mix)), v.revealed === true)
		},
		{
			short: 'Two kinds of mixture',
			chapter: 'insight',
			title: 'Some mixtures are the same all through',
			body: [
				'In salt water, the salt particles spread out evenly. Every spoonful is <b>the same all through</b>, and you can’t see the salt. This kind of mixture is called <b>uniform</b>, or homogeneous.',
				'In sand and water, the sand stays in grains you can see, and the bottom is different from the top. This kind is <b>not uniform</b>, or heterogeneous.'
			],
			callout: {
				kind: 'concept',
				text: 'A uniform mixture of a solid in a liquid, like salt water, is called a solution. The next lesson is all about them.'
			},
			changes: ['− the cards', '+ salt water and sand in water, as particles', '+ captions'],
			metrics: { kinds: '2 or more', verdict: 'mixture', test: 'dry a drop; boiling point' },
			scene: { entities: twoMixtures() }
		},
		{
			short: '“Pure” on a label',
			chapter: 'insight',
			title: '“100% pure honey” is a mixture',
			body: [
				'To a shop, “pure honey” means <b>nothing has been added</b>: no syrup, no water. That is a useful promise.',
				'To a chemist, honey is still a <b>mixture</b>: mostly two different sugars and water, with small amounts of many other substances. The same goes for “pure” ghee and “pure” orange juice.'
			],
			callout: {
				kind: 'warn',
				text: '“Pure” on a label means nothing added. “Pure” in chemistry means only one substance. Something natural, straight from a cow or a hive, is almost always a mixture.'
			},
			changes: ['− the two windows', '+ a jar of “pure” honey', '+ what honey is made of'],
			metrics: { kinds: 'many', verdict: 'mixture', test: 'dry a drop; boiling point' },
			scene: { entities: honey() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>pure substance</b> has only one kind of particle: distilled water, sugar, gold.</li><li>A <b>mixture</b> has two or more substances mingled together: air, milk, sea water, honey.</li><li>Tests for purity: a dried drop leaves nothing behind, and a pure substance boils and melts at <b>one fixed temperature</b>.</li><li>Mixtures can be uniform (the same all through, like salt water) or not uniform (like sand in water).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what really happens when salt or sugar dissolves, and why does it stop?'
			},
			changes: ['− honey', '+ a pure substance and a mixture side by side'],
			metrics: { ...KNOWN, verdict: 'pure or mixture' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A clear liquid boils at exactly 78 °C and stays at 78 °C until it has all boiled away. It is most likely…',
			choices: [
				{ text: 'a mixture of two liquids' },
				{ text: 'a pure substance', correct: true },
				{ text: 'a solution of salt in water' },
				{ text: 'sand mixed with water' }
			],
			explain:
				'A pure substance boils at one fixed temperature. A mixture’s boiling temperature keeps creeping up as it boils.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a uniform (homogeneous) mixture?',
			choices: [
				{ text: 'Sand stirred into water' },
				{ text: 'Oil floating on water' },
				{ text: 'Sugar dissolved in water', correct: true },
				{ text: 'Distilled water' }
			],
			explain:
				'Dissolved sugar spreads out evenly, so every sip is the same. Sand and oil stay in parts you can see, and distilled water is not a mixture at all.'
		}
	]
};

export default lesson;
