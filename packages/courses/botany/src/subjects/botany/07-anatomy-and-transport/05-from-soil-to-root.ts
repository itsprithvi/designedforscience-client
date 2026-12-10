import type { Entity } from '@dfs/engine';
import { membrane, rootSection } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 07, from-soil-to-root.
 * Facts (NCERT Class 11 "Transport in Plants" 11.3 (rationalised; still ISC,
 * TN, A Level 9700) and "Anatomy" (endodermis); Campbell ch. 36): root hairs
 * are tubular outgrowths of single epidermal cells in the root-hair zone,
 * behind the zone of elongation; they hugely increase the absorbing surface
 * and are fragile, so transplanting tears them off ("transplant shock").
 * Water moves from soil (higher Ψ) into root hairs and across the root by
 * the apoplast (cell walls and spaces, no membrane crossed) and the symplast
 * (cytoplasm to cytoplasm through plasmodesmata, after crossing one
 * membrane). The Casparian strip, a band in the radial and transverse walls
 * of the endodermis, blocks the apoplast, so water and solutes must cross a
 * living membrane there: the root controls what reaches the xylem. NCERT
 * and Campbell call it suberin; studies since 2012 (Naseer et al., PNAS)
 * show it is mainly lignin. Mineral ions are mostly absorbed by active
 * transport (ATP from respiration), often against a concentration gradient;
 * uptake falls without oxygen (waterlogging). Ions loaded into the xylem lower
 * its Ψ, water follows: root pressure, seen as sap oozing from a cut stump
 * and as guttation (liquid drops at grass-blade tips and leaf margins in the
 * early morning, through hydathodes). Most land plants also have mycorrhizal
 * fungi that extend the absorbing surface.
 *
 * Seedlings, the root tip, the row of cells with both routes, the grass and
 * the stump are built from generic shapes.
 */

type Entities = Record<string, Entity>;

// ── Steps 1, 9: transplanted seedlings ─────────────────────────────────────
function seedling(id: string, cx: number, torn: boolean, droop: boolean): Entities {
	const out: Entities = {
		[`${id}St`]: droop
			? polygon([cx, 250, cx + 4, 190, cx + 22, 150, cx + 48, 140], {
					tone: 'result',
					width: 5,
					open: true
				})
			: segment(cx, 250, cx, 110, { tone: 'result', width: 5 }),
		[`${id}Soil`]: segment(cx - 120, 250, cx + 120, 250, { tone: 'accent', width: 2.5 })
	};
	const leaves: [number, number, number][] = droop
		? [
				[cx + 4, 200, -1],
				[cx + 30, 146, 1]
			]
		: [
				[cx, 170, -1],
				[cx, 130, 1]
			];
	leaves.forEach(([x, y, s], i) => {
		out[`${id}Lf${i}`] = droop
			? polygon([x, y, x + s * 24, y + 20, x + s * 30, y + 56, x + s * 8, y + 26], {
					tone: 'given',
					fill: 0.4,
					width: 1.5
				})
			: polygon([x, y, x + s * 36, y - 30, x + s * 70, y - 34, x + s * 40, y - 6], {
					tone: 'result',
					fill: 0.45,
					width: 1.5
				});
	});
	const roots: [number, number, number, number][] = [
		[cx, 250, cx, 380],
		[cx, 290, cx - 60, 350],
		[cx, 300, cx + 64, 360],
		[cx, 330, cx - 40, 400]
	];
	roots.forEach(([x1, y1, x2, y2], i) => {
		const k = torn ? 0.55 : 1;
		const ex = Math.round(x1 + (x2 - x1) * k);
		const ey = Math.round(y1 + (y2 - y1) * k);
		out[`${id}R${i}`] = segment(x1, y1, ex, ey, { tone: 'muted', width: 3 });
		if (!torn) {
			const len = Math.hypot(x2 - x1, y2 - y1);
			const nx = (-(y2 - y1) / len) * 9;
			const ny = ((x2 - x1) / len) * 9;
			for (let j = 0; j < 5; j++) {
				const t = 0.4 + j * 0.12;
				const px = x1 + (x2 - x1) * t;
				const py = y1 + (y2 - y1) * t;
				out[`${id}H${i}_${j}`] = segment(
					Math.round(px - nx),
					Math.round(py - ny),
					Math.round(px + nx),
					Math.round(py + ny),
					{
						tone: 'teal',
						width: 1.5
					}
				);
			}
		}
	});
	return out;
}

function opening(answer = false): Entities {
	const out: Entities = {
		...seedling('a', 170, false, false),
		...seedling('b', 470, true, true),
		aT: text(170, 425, 'in the nursery tray', { size: 16 }),
		bT: text(470, 425, 'two days after moving it', { size: 16 })
	};
	if (!answer) {
		out.q = text(690, 170, '?', { size: 56, tone: 'unknown' });
		out.qT = text(690, 236, 'Wet soil,', { size: 18, tone: 'unknown' });
		out.qT2 = text(690, 262, 'wilting plant', { size: 18, tone: 'unknown' });
	} else {
		out.aL = segment(260, 330, 220, 340, { tone: 'muted', width: 1.2 });
		out.aA = text(266, 326, 'root hairs', { size: 15, tone: 'teal', anchor: 'start' });
		out.bL = segment(540, 330, 512, 334, { tone: 'muted', width: 1.2 });
		out.bA = text(546, 326, 'fine roots and hairs', { size: 15, tone: 'error', anchor: 'start' });
		out.bA2 = text(546, 348, 'torn off', { size: 15, tone: 'error', anchor: 'start' });
	}
	return out;
}

// ── Step 2: the root tip ───────────────────────────────────────────────────
function rootTip(): Entities {
	const out: Entities = {
		body: polygon([170, 40, 230, 40, 230, 360, 222, 384, 200, 396, 178, 384, 170, 360], {
			tone: 'muted',
			fill: 0.1,
			width: 2
		}),
		cap: polygon([170, 372, 186, 398, 200, 406, 214, 398, 230, 372, 214, 386, 200, 392, 186, 386], {
			tone: 'accent',
			fill: 0.45,
			width: 1.5
		}),
		mer: rect(176, 330, 48, 40, { tone: 'result', fill: 0.5, width: 1 })
	};
	for (let y = 60; y <= 230; y += 22) {
		out[`hl${y}`] = segment(170, y, 120 - ((y * 7) % 23), y + 6, { tone: 'teal', width: 2 });
		out[`hr${y}`] = segment(230, y + 10, 280 + ((y * 5) % 19), y + 16, { tone: 'teal', width: 2 });
	}
	const zone = (
		id: string,
		y0: number,
		y1: number,
		t: string,
		tone: 'teal' | 'blue' | 'result' | 'accent'
	) => {
		out[`${id}B`] = segment(316, y0, 316, y1, { tone, width: 3 });
		out[`${id}T`] = text(330, (y0 + y1) / 2 + 5, t, { size: 16, tone, anchor: 'start' });
	};
	zone('h', 50, 250, 'root-hair zone: water and ions enter', 'teal');
	zone('e', 258, 324, 'elongation: cells stretch', 'blue');
	zone('m', 330, 370, 'meristem: cells divide', 'result');
	zone('c', 376, 406, 'root cap: protects the tip', 'accent');
	out.note = text(330, 110, 'each hair is one epidermal cell', {
		size: 15,
		anchor: 'start',
		bold: false
	});
	return out;
}

// ── Step 3: across the root ────────────────────────────────────────────────
function across(): Entities {
	return {
		r: rootSection(300, 225, 'dicot', {
			water: true,
			labels: ['rootHairs', 'cortex', 'endodermis', 'xylem'],
			highlight: ['rootHairs', 'xylem'],
			highlightTone: 'blue'
		}),
		info: panel(
			560,
			110,
			215,
			['soil water: −0.1', 'root hair: −0.3', 'cortex: −0.4', 'xylem: −0.6'],
			{ title: 'Ψ falls inwards (MPa, example)', size: 16, lineH: 36 }
		)
	};
}

// ── Steps 4–6: two routes through a row of cells ───────────────────────────
const TOPW = 160;
const BOTW = 290;
const CELLS: [string, number, number][] = [
	['hair', 110, 190],
	['c1', 190, 280],
	['c2', 280, 370],
	['c3', 370, 460],
	['en', 460, 530],
	['pe', 530, 590]
];

function row(stage: 'apo' | 'sym' | 'strip'): Entities {
	const out: Entities = {
		soil: rect(20, 120, 90, 210, { tone: 'accent', fill: 0.12, width: 0 }),
		hairTube: rect(30, 214, 82, 22, { tone: 'result', fill: 0.04, width: 3 }),
		xy: rect(590, TOPW, 100, BOTW - TOPW, { tone: 'blue', fill: 0.12, width: 4 })
	};
	CELLS.forEach(([id, x0, x1]) => {
		out[`${id}W`] = rect(x0, TOPW, x1 - x0, BOTW - TOPW, { tone: 'result', fill: 0.04, width: 4 });
		out[`${id}P`] = rect(x0 + 7, TOPW + 7, x1 - x0 - 14, BOTW - TOPW - 14, {
			tone: 'teal',
			fill: 0.14,
			width: 1.5
		});
	});
	// Plasmodesmata: small channels through each shared wall.
	[190, 280, 370, 460, 530].forEach((x, i) => {
		for (const y of [215, 245])
			out[`pd${i}_${y}`] = segment(x - 8, y, x + 8, y, { tone: 'teal', width: 3 });
	});
	const name = (
		id: string,
		x: number,
		y: number,
		t: string,
		tone: 'result' | 'accent' | 'blue' | 'muted' = 'muted'
	) => {
		out[id] = text(x, y, t, { size: 15, tone, anchor: 'middle' });
	};
	name('nSoil', 65, 350, 'soil', 'accent');
	name('nHair', 150, 315, 'root hair');
	name('nCor', 325, 315, 'cortex');
	name('nEn', 495, 345, 'endodermis', stage === 'strip' ? 'accent' : 'muted');
	name('nPe', 560, 315, 'pericycle');
	name('nXy', 640, 345, 'xylem', 'blue');
	// Apoplast: along the walls.
	const apoEnd = stage === 'strip' ? 470 : stage === 'apo' ? 455 : 455;
	out.apo = polygon([40, 214, 110, 214, 110, TOPW, apoEnd, TOPW], {
		tone: 'blue',
		width: 5,
		open: true,
		dashed: true,
		alpha: stage === 'sym' ? 0.35 : 1
	});
	out.apoT = text(110, 60, '- - -  apoplast: through the walls', {
		size: 16,
		tone: 'blue',
		anchor: 'start',
		alpha: stage === 'sym' ? 0.35 : 1
	});
	if (stage === 'apo')
		out.apoA = segment(430, TOPW, 456, TOPW, { tone: 'blue', width: 3.5, arrow: 'end' });
	if (stage !== 'apo') {
		out.sym = segment(70, 230, 580, 230, { tone: 'teal', width: 4, arrow: 'end' });
		out.symT = text(110, 88, '——  symplast: cytoplasm to cytoplasm', {
			size: 16,
			tone: 'teal',
			anchor: 'start'
		});
	}
	if (stage === 'strip') {
		out.cs1 = segment(474, TOPW, 516, TOPW, { tone: 'accent', width: 10 });
		out.cs2 = segment(474, BOTW, 516, BOTW, { tone: 'accent', width: 10 });
		out.into = segment(470, TOPW + 4, 490, 205, { tone: 'blue', width: 3.5, arrow: 'end' });
		out.csL = segment(516, TOPW - 4, 560, 118, { tone: 'muted', width: 1.2 });
		out.csT = text(566, 112, 'Casparian strip', { size: 16, tone: 'accent', anchor: 'start' });
		out.on = segment(585, 230, 640, 230, { tone: 'blue', width: 4, arrow: 'end' });
	}
	return out;
}

// ── Step 7: minerals pumped in ─────────────────────────────────────────────
function pumps(): Entities {
	return {
		m: membrane(330, 215, 'active', {
			proteins: ['pump'],
			phase: 1,
			labels: ['pump', 'particles'],
			names: {
				outside: 'soil water',
				inside: 'inside a root hair',
				particles: 'mineral ion',
				pump: 'pump protein'
			}
		}),
		info: panel(570, 305, 200, ['few ions outside', 'many inside', 'ATP from respiration'], {
			size: 15,
			lineH: 32
		})
	};
}

// ── Step 8: root pressure and guttation ────────────────────────────────────
function guttation(): Entities {
	const out: Entities = {
		ground: segment(40, 380, 760, 380, { tone: 'accent', width: 2.5 }),
		dawn: text(210, 50, 'grass at dawn', { size: 17 }),
		stumpT: text(600, 50, 'a stem cut near the ground', { size: 17 })
	};
	[90, 140, 190, 240, 290].forEach((x, i) => {
		const top = 120 + (i % 3) * 25;
		out[`g${i}`] = polygon([x - 8, 380, x + 8, 380, x + 3, top + 20, x, top, x - 3, top + 20], {
			tone: 'result',
			fill: 0.35,
			width: 1.5
		});
		out[`d${i}`] = circle(x, top - 9, 7, { tone: 'blue', filled: true });
	});
	out.dL = segment(296, 128, 340, 100, { tone: 'muted', width: 1.2 });
	out.dT = text(344, 96, 'drops at the tips', { size: 15, tone: 'blue', anchor: 'start' });
	out.st = rect(570, 240, 60, 140, { tone: 'result', fill: 0.3, width: 2 });
	out.stTop = polygon([570, 240, 630, 240, 624, 232, 576, 232], {
		tone: 'given',
		fill: 0.4,
		width: 1.5
	});
	out.sap1 = circle(588, 222, 6, { tone: 'blue', filled: true });
	out.sap2 = circle(612, 218, 7, { tone: 'blue', filled: true });
	out.sap3 = circle(636, 250, 6, { tone: 'blue', filled: true });
	out.up = segment(600, 360, 600, 260, { tone: 'blue', width: 4, arrow: 'end' });
	out.upT = text(650, 320, 'root pressure', { size: 16, tone: 'blue', anchor: 'start' });
	out.rootL = segment(600, 380, 560, 420, { tone: 'muted', width: 2.5 });
	out.rootR = segment(600, 380, 650, 418, { tone: 'muted', width: 2.5 });
	return out;
}

const M0 = { surface: '?', gate: '?', minerals: '?' };
const M1 = { surface: 'root hairs', gate: '?', minerals: '?' };
const M2 = { surface: 'root hairs', gate: 'endodermis', minerals: '?' };
const M3 = { surface: 'root hairs', gate: 'endodermis', minerals: 'pumped in, using ATP' };

const lesson: LessonInput = {
	id: 'from-soil-to-root',
	title: 'From soil into the root',
	summary:
		'A transplanted seedling wilts for days though its soil is wet. Follow water and minerals from the soil, through the root hairs and across the root, past the gatekeeper ring that decides what gets in.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['water-potential', 'inside-roots-stems-leaves'],
	metrics: [
		{ key: 'surface', label: 'Absorbing surface' },
		{ key: 'gate', label: 'The checkpoint' },
		{ key: 'minerals', label: 'Minerals are' }
	],
	goals: [
		{ text: 'Explain why root hairs matter for uptake', step: 2 },
		{ text: 'Describe the apoplast and symplast routes', step: 5 },
		{ text: 'Explain what the Casparian strip does', step: 6 },
		{ text: 'Explain active uptake of minerals and root pressure', step: 8 }
	],
	steps: [
		{
			short: 'Transplant',
			chapter: 'problem',
			title: 'Wet soil, wilting plant',
			body: [
				'You lift a healthy tomato seedling from a nursery tray and plant it in your garden. You water it well. Still, for two or three days it droops, as if the soil were dry.',
				'The leaves were not touched, and the soil is wet. <b>What was damaged, and why does it matter so much?</b>'
			],
			changes: ['+ a seedling before and after transplanting'],
			metrics: M0,
			scene: { entities: opening() }
		},
		{
			short: 'Root hairs',
			chapter: 'explore',
			title: 'Where a root drinks',
			body: [
				'Behind a root’s tip, past the zones where cells divide and stretch, the surface is furred with <b>root hairs</b>. Each is a thin tube grown out from <b>one epidermal cell</b>. Together they multiply the surface touching the soil many times over.',
				'Most water and mineral uptake happens here, in the root-hair zone. Root hairs are delicate and live only days to weeks, so a root keeps making new ones as its tip grows on.'
			],
			callout: {
				kind: 'tip',
				text: 'Most land plants also team up with soil fungi, mycorrhizae, whose threads reach far beyond the root hairs and pass water and minerals, especially phosphate, to the root.'
			},
			changes: ['− seedlings', '+ a root tip with its zones'],
			metrics: M1,
			scene: { entities: rootTip() }
		},
		{
			short: 'Downhill',
			chapter: 'explore',
			title: 'Water runs down a potential slope',
			body: [
				'Moist soil water has a water potential close to zero. The sap in a root hair holds dissolved sugars and ions, so its Ψ is lower. Water flows <b>in by osmosis</b>.',
				'Each layer further in has a slightly lower Ψ, down to the xylem in the centre. So water keeps moving <b>across the root</b>: root hair, cortex, endodermis, pericycle, xylem.'
			],
			changes: [
				'− root tip',
				'+ a root cut across, with the water route',
				'+ water potentials, outside to inside'
			],
			metrics: M1,
			scene: { entities: across() }
		},
		{
			short: 'Apoplast',
			chapter: 'explore',
			title: 'Route 1: through the walls',
			body: [
				'Zoom in on one row of cells, from a root hair to the xylem. Cell walls are made of cellulose fibres with water-filled spaces between them, like a sponge. Water can seep along these walls and the gaps between cells without ever entering a cell.',
				'This route, through the non-living walls, is the <b>apoplast</b> (Greek <i>apo</i>, away from). It is fast, and nothing checks what travels along it.'
			],
			changes: [
				'− section',
				'+ one row of cells, root hair to xylem',
				'+ the apoplast route, dashed'
			],
			metrics: M1,
			scene: { entities: row('apo') }
		},
		{
			short: 'Symplast',
			chapter: 'explore',
			title: 'Route 2: cell to cell',
			body: [
				'Water can also cross the membrane of a root hair into its cytoplasm. From there it can pass from cell to cell without crossing another membrane, through <b>plasmodesmata</b>: fine channels of cytoplasm running through the walls.',
				'All the connected cytoplasm forms one continuous system, the <b>symplast</b> (Greek <i>sym</i>, together). Water travels both routes at once.'
			],
			changes: [
				'~ the apoplast route fades',
				'+ plasmodesmata in each wall',
				'+ the symplast route, solid'
			],
			metrics: M1,
			scene: { entities: row('sym') }
		},
		{
			short: 'The checkpoint',
			chapter: 'insight',
			title: 'A waterproof belt forces a check',
			body: [
				'At the <b>endodermis</b>, the innermost ring of the cortex, the apoplast is blocked. Each endodermal cell wears a belt of waterproof material in its walls, the <b>Casparian strip</b>, like a seal between bricks.',
				'Water and dissolved ions arriving through the walls must now cross the <b>membrane</b> of an endodermal cell to go on. The membrane decides what passes: the root, not the soil, controls what enters the xylem.'
			],
			callout: {
				kind: 'tip',
				text: 'NCERT and many textbooks say the strip is made of suberin. Research since 2012 has shown it is mainly lignin; suberin is laid down in endodermal walls later.'
			},
			changes: [
				'+ the Casparian strip in the endodermis walls',
				'~ the apoplast route turns into the cell'
			],
			metrics: M2,
			scene: { entities: row('strip') }
		},
		{
			short: 'Minerals',
			chapter: 'prove',
			title: 'Minerals are pumped in',
			body: [
				'Root cells usually hold far more mineral ions, such as nitrate and potassium, than the soil water around them. So ions cannot all simply diffuse in. <b>Pump proteins</b> in the membranes carry them in against the gradient, using energy from <b>ATP</b>: <b>active transport</b>.',
				'How do we know? Take away the roots’ oxygen, or poison their respiration, and ion uptake drops sharply. That is also why waterlogged fields, with air driven out of the soil, starve crops of minerals.'
			],
			changes: ['− the row of cells', '+ a stretch of root-hair membrane with a pump'],
			metrics: M3,
			scene: { entities: pumps() }
		},
		{
			short: 'Root pressure',
			chapter: 'explore',
			title: 'Drops at dawn',
			body: [
				'Ions pumped into the xylem lower its water potential, so water follows them in. At night, when little water evaporates from the leaves, this builds a small push from below: <b>root pressure</b>. Cut a plant’s stem near the ground and sap may ooze from the stump.',
				'On a still, humid morning, root pressure pushes liquid out through special pores near the tips of grass blades and leaf edges. This is <b>guttation</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Not all morning drops are guttation. Dew condenses from the air over the whole leaf; guttation drops form at the tips and edges and come from inside the plant.'
			},
			changes: ['− membrane', '+ grass with drops at the tips', '+ a cut stem oozing sap'],
			metrics: M3,
			scene: { entities: guttation() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The torn root hairs',
			body: [
				'Back to the seedling. Lifting it tore off most of its fine roots and their <b>root hairs</b>, the zone where most water enters. The leaves kept losing water as before, but the roots could take up only a little. So it wilted, in wet soil.',
				'Once new root tips grow and make fresh root hairs, it recovers. That is why gardeners move seedlings with a ball of soil, and plant them out in the cool of the evening.'
			],
			changes: ['− grass and stump', '~ the two seedlings again, roots compared'],
			metrics: M3,
			scene: { entities: opening(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Root hairs</b>, outgrowths of single epidermal cells, give the huge absorbing surface; water enters by <b>osmosis</b>, down the Ψ slope.</li><li><b>Apoplast</b>: through cell walls and spaces. <b>Symplast</b>: cytoplasm to cytoplasm through <b>plasmodesmata</b>.</li><li>The <b>Casparian strip</b> in the <b>endodermis</b> blocks the apoplast, so everything must cross a membrane: the root controls what enters.</li><li>Mineral ions are taken up mostly by <b>active transport</b>, using ATP from respiration.</li><li><b>Root pressure</b> pushes sap up at night; it shows as <b>guttation</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: root pressure is only a small push. So how does a 100-metre tree lift water to its top?'
			},
			changes: ['~ the row of cells and the Casparian strip again'],
			metrics: M3,
			scene: { entities: row('strip') }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A poison stops the cells of a root from respiring. Which will fall most quickly?',
			choices: [
				{ text: 'Uptake of mineral ions', correct: true },
				{ text: 'Movement of water along the cell walls' },
				{ text: 'Evaporation from the leaves' }
			],
			explain: 'Mineral ions are pumped in by active transport, which needs ATP from respiration.'
		},
		{
			kind: 'choice',
			question: 'Why does the Casparian strip matter to a plant?',
			choices: [
				{ text: 'It pumps water into the xylem' },
				{ text: 'It makes the root hairs grow' },
				{
					text: 'It forces water and ions to pass through a living membrane before reaching the xylem',
					correct: true
				},
				{ text: 'It stops water from entering the root at all' }
			],
			explain:
				'By blocking the walls, it makes everything cross an endodermal membrane, which selects what goes on.'
		},
		{
			kind: 'choice',
			question:
				'Early on a calm, humid morning you see drops of liquid only at the tips of grass blades. What are they most likely to be?',
			choices: [
				{ text: 'Dew from the air' },
				{ text: 'Guttation, pushed out by root pressure', correct: true },
				{ text: 'Sugar leaking from the phloem' }
			],
			explain:
				'Guttation drops form at the tips and edges, pushed out from inside by root pressure when transpiration is low.'
		},
		{
			kind: 'choice',
			question:
				'Water moving from a root hair to the xylem passes through plasmodesmata. Which route is it taking?',
			choices: [
				{ text: 'The apoplast' },
				{ text: 'The symplast', correct: true },
				{ text: 'The phloem' }
			],
			explain: 'Plasmodesmata join the cytoplasm of neighbouring cells, forming the symplast.'
		}
	]
};

export default lesson;
