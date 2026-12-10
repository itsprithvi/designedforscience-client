import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 02, gymnosperms.
 * Pine cones (scales that open with `open` 0 → 1, same ids so they tween),
 * a cone scale with two winged seeds, a pine branch, a pollen grain with two
 * air sacs, an ovule with its pollen tube, a needle section and four tree
 * silhouettes are drawn from polygons, segments and counters.
 * Colours: green tissue `result`, cone and wood `accent`, pollen `given`,
 * ovule and egg `unknown`.
 *
 * Facts (NCERT Class 11 ch. 3, “Gymnosperms”): ovules not enclosed by an
 * ovary wall, seeds naked; tap roots, coralloid roots of Cycas with
 * cyanobacteria, mycorrhiza in Pinus; needle leaves, thick cuticle and
 * sunken stomata; male and female cones (strobili) on the same tree in
 * Pinus, on different trees in Cycas; pollen carried by air currents to the
 * ovule; a pollen tube carries the male gametes to the archegonia; the
 * gametophytes are not free-living. Cycas and Ginkgo sperm swim only inside
 * the ovule. Pine pollen has two air sacs. Cone scales open on drying and
 * close when wet because their dead tissue bends (Dawson et al., Nature
 * 1997). Records: Hyperion, a coast redwood (Sequoia sempervirens), about
 * 116 m; Methuselah, a Great Basin bristlecone pine (Pinus longaeva), more
 * than 4,800 years old. Qutub Minar about 73 m (72.5 m).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const GREEN: Tone = 'result';
const WOOD: Tone = 'accent';
const POLLEN: Tone = 'given';
const OVULE: Tone = 'unknown';

// ── Drawing helpers ─────────────────────────────────────────────────────────
function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

function lens(b: Pt, t: Pt, w: number): number[] {
	const dx = t[0] - b[0];
	const dy = t[1] - b[1];
	const len = Math.hypot(dx, dy) || 1;
	const nx = (-dy / len) * (w / 2);
	const ny = (dx / len) * (w / 2);
	const pts: number[] = [];
	for (let i = 0; i <= 6; i++) {
		const s = Math.sin((Math.PI * i) / 6);
		pts.push(b[0] + (dx * i) / 6 + nx * s, b[1] + (dy * i) / 6 + ny * s);
	}
	for (let i = 5; i >= 1; i--) {
		const s = Math.sin((Math.PI * i) / 6);
		pts.push(b[0] + (dx * i) / 6 - nx * s, b[1] + (dy * i) / 6 - ny * s);
	}
	return pts;
}

/** A pine cone hanging from a stalk; `open` 0 (shut, wet) → 1 (open, dry). */
function cone(id: string, cx: number, cy: number, open: number, k = 1): Entities {
	const h = 200 * k;
	const w = 70 * k;
	const rows = 7;
	const out: Entities = {
		[`${id}stalk`]: segment(cx, cy - h / 2 - 30 * k, cx, cy - h / 2 + 6 * k, {
			tone: WOOD,
			width: 4
		})
	};
	for (let j = 0; j < rows; j++) {
		const y = cy - h / 2 + ((j + 0.5) * h) / rows;
		const wj = w * (0.55 + 0.45 * Math.sin((Math.PI * (j + 0.6)) / (rows + 0.4)));
		[-1, 0, 1].forEach((side) => {
			const b: Pt = [cx + side * wj * 0.25, y - 8 * k];
			const t: Pt =
				side === 0
					? [cx, y + (14 + 10 * open) * k]
					: [cx + side * wj * (0.5 + 0.95 * open), y + (14 - 26 * open) * k];
			out[`${id}s${j}${side + 1}`] = polygon(lens(b, t, (side === 0 ? 30 : 24) * k), {
				tone: WOOD,
				fill: 0.45,
				width: 1.3
			});
		});
	}
	return out;
}

/** A pollen grain of pine: a body with two air sacs. */
function pollenGrain(id: string, cx: number, cy: number, r: number): Entities {
	return {
		[`${id}sa`]: polygon(ell(cx - r * 0.9, cy + r * 0.15, r * 0.7, r * 0.6, 16), {
			tone: POLLEN,
			fill: 0.15,
			width: 1.3
		}),
		[`${id}sb`]: polygon(ell(cx + r * 0.9, cy + r * 0.15, r * 0.7, r * 0.6, 16), {
			tone: POLLEN,
			fill: 0.15,
			width: 1.3
		}),
		[`${id}b`]: polygon(ell(cx, cy, r * 0.75, r * 0.6, 16), {
			tone: POLLEN,
			fill: 0.55,
			width: 1.4
		})
	};
}

/** A pine twig with bundles of needles. */
function twig(id: string, x0: number, y0: number, x1: number, y1: number): Entities {
	const out: Entities = { [`${id}w`]: segment(x0, y0, x1, y1, { tone: WOOD, width: 5 }) };
	for (let i = 1; i <= 6; i++) {
		const u = i / 7;
		const x = x0 + (x1 - x0) * u;
		const y = y0 + (y1 - y0) * u;
		out[`${id}n${i}a`] = segment(x, y, x - 22, y - 50, { tone: GREEN, width: 2 });
		out[`${id}n${i}b`] = segment(x, y, x + 18, y - 52, { tone: GREEN, width: 2 });
	}
	return out;
}

const callout = (
	id: string,
	from: Pt,
	to: Pt,
	s: string,
	anchor: 'start' | 'end' = 'start',
	tone?: Tone
): Entities => ({
	[`${id}Ln`]: segment(from[0], from[1], to[0], to[1], { width: 1.3, tone: 'muted' }),
	[`${id}L`]: text(to[0] + (anchor === 'start' ? 6 : -6), to[1], s, {
		size: 16,
		anchor,
		...(tone ? { tone } : {})
	})
});

// ── Step 1: open and shut ───────────────────────────────────────────────────
function weather(answer: boolean): Entities {
	const out: Entities = {
		...cone('dry', 220, 250, 1),
		...cone('wet', 580, 250, 0),
		sun: polygon(ell(90, 80, 28, 28), { tone: 'given', fill: 0.6, width: 1.5 }),
		dryL: text(220, 400, 'dry day: open', { size: 17 }),
		wetL: text(580, 400, 'wet day: shut', { size: 17 })
	};
	[
		[680, 70],
		[710, 120],
		[660, 150],
		[730, 190]
	].forEach(([x, y], i) => {
		out[`rain${i}`] = segment(x!, y!, x! - 6, y! + 22, { tone: 'blue', width: 2.2 });
	});
	if (!answer) out.q = text(400, 250, '?', { size: 40, tone: 'unknown' });
	else {
		// Winged seeds drifting out of the open cone.
		[
			[330, 160],
			[370, 230],
			[345, 300]
		].forEach(([x, y], i) => Object.assign(out, seedWing(`fly${i}`, x!, y!, 0.7)));
		out.flyL = text(400, 120, 'winged seeds blow away', { size: 16, tone: WOOD });
		out.keep = text(580, 80, 'seeds kept in', { size: 16, tone: 'blue' });
	}
	return out;
}

/** One winged pine seed. */
function seedWing(id: string, x: number, y: number, k: number): Entities {
	return {
		[`${id}s`]: polygon(ell(x, y, 9 * k, 6 * k, 12), { tone: WOOD, fill: 0.7, width: 1.2 }),
		[`${id}w`]: polygon(lens([x + 6 * k, y], [x + 46 * k, y - 10 * k], 18 * k), {
			tone: WOOD,
			fill: 0.15,
			width: 1.2
		})
	};
}

// ── Step 2: a naked seed ────────────────────────────────────────────────────
function scale(): Entities {
	return {
		...cone('dry', 110, 230, 1, 0.7),
		zoom: segment(160, 215, 270, 215, { tone: 'muted', width: 1.4, dashed: true }),
		sc: polygon([290, 300, 330, 160, 400, 110, 480, 110, 550, 160, 590, 300, 440, 330], {
			tone: WOOD,
			fill: 0.3,
			width: 2
		}),
		...seedWing('sd0', 390, 270, 1.5),
		...seedWing('sd1', 470, 270, 1.5),
		...callout('se', [390, 270], [600, 330], 'seed on the scale'),
		...callout('wi', [520, 250], [610, 230], 'wing'),
		...callout('scl', [450, 140], [610, 130], 'cone scale'),
		no: text(440, 395, 'no fruit around it: a “naked” seed', { size: 17, tone: 'accent' })
	};
}

// ── Steps 3–4: two kinds of cone, wind ──────────────────────────────────────
const CLOUD: Pt[] = [
	[0, 0],
	[18, -12],
	[30, 10],
	[50, -4],
	[12, 22],
	[42, 24]
];

function cones(blown: boolean): Entities {
	const out: Entities = {
		...twig('t', 60, 330, 360, 250),
		...twig('u', 440, 250, 740, 330),
		...cone('fem', 560, 240, 0.2, 0.55),
		femL: text(560, 395, 'female cone: ovules', { size: 16, tone: OVULE })
	};
	// A cluster of small male cones at the end of the first twig.
	for (let i = 0; i < 4; i++)
		out[`mc${i}`] = polygon(ell(300 + i * 16, 205 - (i % 2) * 10, 7, 18, 14), {
			tone: POLLEN,
			fill: 0.55,
			width: 1.2
		});
	out.malL = text(170, 395, 'male cones: pollen', { size: 16, tone: POLLEN });
	CLOUD.forEach(([dx, dy], i) => {
		const x = blown ? 480 + dx * 1.2 : 330 + dx;
		const y = blown ? 160 + dy : 160 + dy;
		out[`pl${i}`] = counter(x, y, { r: 5, tone: POLLEN });
	});
	if (blown) {
		out.wind = segment(330, 110, 470, 110, { arrow: 'end', width: 2.5, tone: 'muted' });
		out.windL = text(400, 86, 'wind', { size: 16, tone: 'muted' });
	}
	return out;
}

// ── Step 5: the pollen tube ─────────────────────────────────────────────────
function tube(grow: number): Entities {
	const out: Entities = {
		ov: polygon(
			[
				400, 90, 370, 120, 330, 180, 320, 260, 340, 340, 400, 380, 460, 340, 480, 260, 470, 180,
				430, 120
			],
			{ tone: OVULE, fill: 0.12, width: 2.2 }
		),
		food: polygon(ell(400, 270, 62, 80, 24), { tone: GREEN, fill: 0.15, width: 1.5 }),
		ar: polygon(ell(400, 215, 14, 20, 14), { tone: OVULE, fill: 0.3, width: 1.4 }),
		egg: counter(400, 218, { r: 8, tone: OVULE }),
		...pollenGrain('pg', 400, 82, 26),
		tb: polygon([400, 100, 398, 100 + 95 * grow, 401, 100 + 100 * grow], {
			tone: POLLEN,
			open: true,
			width: 4
		}),
		...callout('ovL', [470, 180], [560, 130], 'ovule', 'start', OVULE),
		...callout('egL', [410, 218], [560, 230], 'egg', 'start', OVULE),
		...callout('fdL', [440, 320], [560, 330], 'food store for the seed', 'start', GREEN),
		...callout('pgL', [370, 80], [330, 40], 'pollen grain: two air sacs', 'end', POLLEN)
	};
	if (grow > 0)
		Object.assign(out, callout('tbL', [398, 150], [250, 170], 'pollen tube', 'end', POLLEN));
	return out;
}

// ── Step 6: the seed ────────────────────────────────────────────────────────
function seedVsSpore(): Entities {
	return {
		coat: polygon(ell(250, 230, 130, 90, 30), { tone: WOOD, fill: 0.15, width: 3 }),
		food: polygon(ell(250, 230, 112, 74, 30), { tone: GREEN, fill: 0.18, width: 1.4 }),
		emb: polygon(lens([170, 230], [330, 230], 34), { tone: 'result', fill: 0.6, width: 1.5 }),
		...callout('cL', [250, 140], [250, 70], 'seed coat', 'start', WOOD),
		...callout('fL', [200, 290], [130, 380], 'food store', 'end', GREEN),
		...callout('eL', [300, 230], [420, 380], 'embryo: a tiny plant', 'start', 'result'),
		spore: counter(620, 230, { r: 10, tone: 'ink' }),
		sporeL: text(620, 270, 'a spore: one cell', { size: 16 }),
		sporeS: text(620, 294, 'little food, no embryo', { size: 15, bold: false }),
		vs: text(470, 230, 'vs', { size: 18, tone: 'muted' })
	};
}

// ── Step 7: saving water ────────────────────────────────────────────────────
function needle(): Entities {
	// A needle cut across: a half-disc with thick cuticle and sunken stomata.
	const pts: number[] = [];
	const R = 150;
	const cx = 470;
	const cy = 330;
	for (let i = 0; i <= 30; i++) {
		const a = Math.PI + (i / 30) * Math.PI;
		const pit = [6, 15, 24].includes(i) ? 0.86 : 1;
		pts.push(cx + R * pit * Math.cos(a), cy + R * pit * Math.sin(a));
	}
	return {
		...twig('t', 40, 380, 230, 300),
		twL: text(135, 420, 'needles in bundles', { size: 15 }),
		half: polygon(pts, { tone: GREEN, fill: 0.25, width: 1.4 }),
		cut: polygon(pts, { tone: POLLEN, open: true, width: 5 }),
		vein: polygon(ell(470, 285, 34, 24, 18), { tone: 'blue', fill: 0.3, width: 1.4 }),
		...callout('cu', [560, 210], [610, 130], 'thick waxy cuticle', 'start', POLLEN),
		...callout(
			'st',
			[cx + R * 0.86 * Math.cos(Math.PI * 1.8), cy + R * 0.86 * Math.sin(Math.PI * 1.8)],
			[610, 210],
			'sunken stoma',
			'start'
		),
		small: text(470, 405, 'small surface: little water lost', { size: 16, tone: 'accent' }),
		cutL: text(330, 120, 'one needle, cut across', { size: 15, tone: 'muted' })
	};
}

// ── Step 8: four gymnosperms ────────────────────────────────────────────────
function family(): Entities {
	const G = 330;
	const out: Entities = {
		ground: segment(30, G, 770, G, { tone: WOOD, width: 2 }),
		// Cycas: thick trunk, crown of feather-like leaves.
		cyT: polygon([100, G, 130, G, 126, 200, 104, 200], { tone: WOOD, fill: 0.45, width: 1.4 }),
		cyL0: polygon(lens([115, 200], [40, 150], 30), { tone: GREEN, fill: 0.5, width: 1.2 }),
		cyL1: polygon(lens([115, 200], [190, 150], 30), { tone: GREEN, fill: 0.5, width: 1.2 }),
		cyL2: polygon(lens([115, 200], [100, 110], 30), { tone: GREEN, fill: 0.5, width: 1.2 }),
		cyL3: polygon(lens([115, 200], [150, 112], 28), { tone: GREEN, fill: 0.5, width: 1.2 }),
		// Pine: a cone-shaped tree.
		piT: rect(296, 280, 14, 50, { tone: WOOD, fill: 0.45, width: 1.2 }),
		piC: polygon([303, 110, 360, 290, 246, 290], { tone: GREEN, fill: 0.4, width: 1.4 }),
		// Deodar: tiers of drooping branches.
		deT: rect(482, 290, 14, 40, { tone: WOOD, fill: 0.45, width: 1.2 }),
		de0: polygon([489, 100, 530, 170, 448, 170], { tone: GREEN, fill: 0.4, width: 1.3 }),
		de1: polygon([489, 150, 550, 235, 428, 235], { tone: GREEN, fill: 0.4, width: 1.3 }),
		de2: polygon([489, 210, 570, 300, 408, 300], { tone: GREEN, fill: 0.4, width: 1.3 }),
		// Ginkgo: a fan-shaped leaf, enlarged.
		giS: segment(680, 300, 680, 220, { tone: GREEN, width: 2.5 }),
		giL: polygon([680, 222, 620, 150, 640, 120, 676, 112, 684, 112, 720, 120, 740, 150], {
			tone: GREEN,
			fill: 0.45,
			width: 1.5
		}),
		giN: segment(680, 222, 680, 112, { tone: 'muted', width: 1 })
	};
	const names: [number, string, string][] = [
		[115, 'Cycas', 'looks like a palm'],
		[303, 'Pinus (pine)', 'needles in bundles'],
		[489, 'deodar (Cedrus)', 'Himalayan cedar'],
		[680, 'Ginkgo', 'leaf shown enlarged']
	];
	names.forEach(([x, n, s], i) => {
		out[`n${i}`] = text(x, G + 32, n, { size: 16 });
		out[`d${i}`] = text(x, G + 56, s, { size: 15, bold: false, tone: 'muted' });
	});
	return out;
}

// ── Step 9: record holders ──────────────────────────────────────────────────
function records(): Entities {
	const G = 395;
	const px = 2.6; // scene units per metre
	return {
		ground: segment(40, G, 560, G, { tone: WOOD, width: 2 }),
		rw: polygon([150, G, 170, G, 163, G - 116 * px, 157, G - 116 * px], {
			tone: WOOD,
			fill: 0.5,
			width: 1.4
		}),
		rwC: polygon(lens([160, G - 60], [160, G - 116 * px], 70), {
			tone: GREEN,
			fill: 0.4,
			width: 1.4
		}),
		rwL: text(160, G - 116 * px - 16, 'coast redwood: about 116 m', { size: 16 }),
		qm: polygon([330, G, 370, G, 358, G - 73 * px, 342, G - 73 * px], {
			tone: 'muted',
			fill: 0.3,
			width: 1.4
		}),
		qmL: text(350, G - 73 * px - 16, 'Qutub Minar: 73 m', { size: 16, tone: 'muted' }),
		ps: counter(470, G - 6, { r: 6, style: 'person' }),
		psL: text(470, G - 30, 'person', { size: 15, tone: 'muted' }),
		bc: panel(
			580,
			150,
			190,
			['Bristlecone pine', 'more than', '4,800 years old', 'California, USA'],
			{
				title: 'Oldest',
				size: 15,
				highlight: 2
			}
		)
	};
}

// ── Step 10: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...cone('dry', 140, 220, 1, 0.9),
		...scaleSmall(),
		...pollenGrain('pg', 640, 200, 30),
		pgL: text(640, 260, 'pollen by wind', { size: 16, tone: POLLEN }),
		cL: text(140, 370, 'cone', { size: 16, tone: WOOD })
	};
}

function scaleSmall(): Entities {
	return {
		sc: polygon([320, 290, 345, 200, 390, 170, 440, 170, 485, 200, 510, 290, 415, 310], {
			tone: WOOD,
			fill: 0.3,
			width: 2
		}),
		...seedWing('sd0', 380, 265, 1),
		...seedWing('sd1', 430, 265, 1),
		scL: text(415, 350, 'naked seeds on a scale', { size: 16 })
	};
}

const DONE = { seed: 'naked, on a scale', carrier: 'wind', water: 'not needed' };

const lesson: LessonInput = {
	id: 'gymnosperms',
	title: 'Pines and cycads: seeds without fruit',
	summary:
		'A pine cone opens on a dry day and shuts on a wet one. Inside are naked seeds, and behind them the trick that freed plants from water: pollen carried by the wind.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['ferns'],
	metrics: [
		{ key: 'seed', label: 'Seeds sit' },
		{ key: 'carrier', label: 'Pollen carried by' },
		{ key: 'water', label: 'Water for fertilisation' }
	],
	goals: [
		{ text: 'Explain what “naked seed” means', step: 2 },
		{ text: 'Describe male and female cones and wind pollination', step: 4 },
		{ text: 'Explain why gymnosperms need no water for fertilisation', step: 5 },
		{ text: 'Name ways a pine saves water', step: 7 }
	],
	steps: [
		{
			short: 'Open and shut',
			chapter: 'problem',
			title: 'A cone that reads the weather',
			body: [
				'Pick up a pine cone on a dry, sunny day and its scales stand wide open. Leave it out in the rain and within hours it closes up tight. Dry it again and it opens.',
				'A cone is not a fruit and not a flower. <b>What is it protecting, and why does it open only when it is dry?</b>'
			],
			changes: ['+ an open cone in the sun', '+ a shut cone in the rain', '+ a “?”'],
			metrics: { seed: '?', carrier: '?', water: '?' },
			scene: { entities: weather(false) }
		},
		{
			short: 'Naked seeds',
			chapter: 'explore',
			title: 'Seeds lying on a scale',
			body: [
				'Pull one scale off a ripe cone. On its upper side lie two <b>seeds</b>, each with a thin papery wing. Nothing wraps them: there is no fruit around them.',
				'Plants whose seeds lie open like this are called <b>gymnosperms</b>, from Greek <i>gymnos</i>, naked, and <i>sperma</i>, seed.'
			],
			changes: ['~ the open cone shrinks to the left', '+ one cone scale with two winged seeds'],
			metrics: { seed: 'naked, on a scale', carrier: '?', water: '?' },
			scene: { entities: scale() }
		},
		{
			short: 'Two kinds of cone',
			chapter: 'explore',
			title: 'Male cones and female cones',
			body: [
				'A pine has two kinds of cone. Small, soft <b>male cones</b> grow in clusters and make huge amounts of yellow <b>pollen</b>. Each pollen grain will form the male sex cells.',
				'The bigger <b>female cones</b> carry the <b>ovules</b>, two on each scale. An ovule holds an egg, and after fertilisation it becomes a seed.'
			],
			callout: {
				kind: 'tip',
				text: 'In pine, male and female cones grow on the same tree. In <i>Cycas</i> they grow on separate male and female trees.'
			},
			changes: ['− the scale', '+ two pine twigs', '+ male cones with pollen, a young female cone'],
			metrics: { seed: 'naked, on a scale', carrier: '?', water: '?' },
			scene: { entities: cones(false) }
		},
		{
			short: 'Carried by wind',
			chapter: 'explore',
			title: 'Pollen rides the wind',
			body: [
				'In spring, the male cones release clouds of pollen. Each pine pollen grain has two tiny air sacs, so it floats easily. The wind carries it to a female cone, whose scales open slightly to catch it.',
				'Moving pollen to an ovule is called <b>pollination</b>. Here the wind does it.'
			],
			callout: {
				kind: 'insight',
				text: 'Wind is wasteful: almost all the pollen lands somewhere useless. That is why pines make so much of it; in spring it can dust cars and puddles yellow.'
			},
			changes: ['~ the pollen drifts to the female cone', '+ a wind arrow'],
			metrics: { seed: 'naked, on a scale', carrier: 'wind', water: '?' },
			scene: { entities: cones(true) }
		},
		{
			short: 'No swimming',
			chapter: 'derive',
			title: 'A tube instead of a swim',
			body: [
				'The pollen grain lands at the opening of the ovule. It grows a <b>pollen tube</b> that digs through the ovule tissue to the egg and delivers the male cells right beside it.',
				'No film of water is needed. This is the step that freed plants from damp places: sperm no longer have to swim across wet ground.'
			],
			callout: {
				kind: 'concept',
				text: 'In <i>Cycas</i> and <i>Ginkgo</i> the male cells still have flagella, but they swim only a tiny distance inside the ovule, never across the ground.'
			},
			changes: [
				'− twigs and cones',
				'+ an ovule with its egg',
				'+ a pollen grain growing a tube to the egg'
			],
			metrics: { seed: 'naked, on a scale', carrier: 'wind', water: 'not needed' },
			scene: { entities: tube(1) }
		},
		{
			short: 'Why a seed wins',
			chapter: 'insight',
			title: 'A seed is a packed lunch',
			body: [
				'After fertilisation the ovule becomes a <b>seed</b>: a tiny plant, the <b>embryo</b>, with a <b>food store</b> inside a tough <b>seed coat</b>. A fern spore is one cell with almost no food.',
				'So a seed can wait in dry or cold weather and then give its young plant a strong start. Back to the cone: its scales close in rain to keep the seeds in, and open when dry so the winged seeds can blow away.'
			],
			callout: {
				kind: 'insight',
				text: 'The cone’s scales are dead tissue. Their two layers swell differently when wet and bend the scale, so the cone opens and shuts with no living cell doing anything.'
			},
			changes: ['− the ovule', '+ a seed cut open: coat, food, embryo', '+ a spore for comparison'],
			metrics: { seed: 'naked, on a scale', carrier: 'wind', water: 'not needed' },
			scene: { entities: seedVsSpore() }
		},
		{
			short: 'Saving water',
			chapter: 'explore',
			title: 'Leaves built for cold and drought',
			body: [
				'Pine leaves are thin <b>needles</b>. A needle has a small surface, so little water evaporates from it. A <b>thick waxy cuticle</b> covers it like a raincoat.',
				'Its pores, the stomata, sit in pits below the surface (<b>sunken stomata</b>), where still air slows water loss. That is how pines survive cold, windy mountains and dry slopes.'
			],
			changes: ['− the seed', '+ a twig of needles', '+ one needle cut across'],
			metrics: DONE,
			scene: { entities: needle() }
		},
		{
			short: 'Meet the family',
			chapter: 'explore',
			title: 'Cycas, pine, deodar and Ginkgo',
			body: [
				'<i>Cycas</i> looks like a palm but is a gymnosperm. Some of its roots, called coralloid roots, house cyanobacteria that fix nitrogen. Pines (<i>Pinus</i>) and the deodar (<i>Cedrus deodara</i>) of the Himalayas are conifers, cone-bearing trees.',
				'<i>Ginkgo</i>, with fan-shaped leaves, is the only living species of a group that is otherwise known only as fossils. It is often called a living fossil.'
			],
			changes: ['− the needle', '+ Cycas, a pine, a deodar and a Ginkgo leaf'],
			metrics: DONE,
			scene: { entities: family() }
		},
		{
			short: 'Record holders',
			chapter: 'insight',
			title: 'The tallest and the oldest',
			body: [
				'The tallest known living tree is a coast redwood in California, about <b>116 m</b> tall, far taller than the 73 m Qutub Minar. Its water climbs all that way through xylem.',
				'A bristlecone pine in the mountains of California is more than <b>4,800 years</b> old. It was already growing when the Great Pyramid of Giza was built.'
			],
			changes: ['− the four trees', '+ a redwood next to the Qutub Minar', '+ the oldest tree'],
			metrics: DONE,
			scene: { entities: records() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Gymnosperms</b> have <b>naked seeds</b>: ovules and seeds lie on cone scales, with no ovary or fruit around them.</li><li><b>Male cones</b> make pollen; <b>female cones</b> carry ovules. In pines and most other gymnosperms, wind carries the pollen.</li><li>A <b>pollen tube</b> takes the male cells to the egg, so no water is needed for fertilisation.</li><li>A <b>seed</b> holds an embryo and a food store inside a coat.</li><li>Needles, a thick cuticle and <b>sunken stomata</b> save water. NEET examples: <i>Cycas</i>, <i>Pinus</i>, <i>Ginkgo</i>.</li></ul>'
			],
			callout: { kind: 'next', text: 'Next: flowering plants, and why flowers won.' },
			changes: ['− the records', '+ cone, naked seeds and pollen together'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What does the word “gymnosperm” mean?',
			choices: [
				{ text: 'Cone plant' },
				{ text: 'Naked seed', correct: true },
				{ text: 'Needle leaf' },
				{ text: 'Seed inside a fruit' }
			],
			explain: 'Gymnos means naked and sperma means seed: the seeds lie open on cone scales.'
		},
		{
			kind: 'choice',
			question: 'Why could gymnosperms spread into dry places where ferns struggled?',
			choices: [
				{ text: 'They make no spores at all' },
				{ text: 'Their leaves soak up rain' },
				{
					text: 'Pollen and a pollen tube deliver the male cells, so no water film is needed',
					correct: true
				}
			],
			explain:
				'In ferns the sperm must swim; in gymnosperms the pollen tube carries the male cells to the egg.'
		},
		{
			kind: 'choice',
			question: 'Why is it useful that a pine cone shuts in rain and opens when dry?',
			choices: [
				{
					text: 'Its winged seeds are released in dry weather, when they can blow far',
					correct: true
				},
				{ text: 'It keeps the cone warm' },
				{ text: 'It collects rainwater for the tree' },
				{ text: 'It stops the pollen from swimming away' }
			],
			explain: 'Wet wings fly badly; opening only when dry lets the wind carry the seeds away.'
		},
		{
			kind: 'number',
			question:
				'The tallest known tree, a coast redwood, is about 116 m tall. The Qutub Minar is about 73 m tall. About how many metres taller is the tree?',
			answer: 43,
			tolerance: 1,
			unit: 'm',
			explain: '$116 - 73 = 43$ m, roughly the height of a 14-storey building.'
		}
	]
};

export default lesson;
