import type { Entity, Tone } from '@dfs/engine';
import { animal, microbe } from '@dfs/kit-bio-2d';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 02, fungi-and-lichens.
 * Uses the bio kit's microbe ('fungus' = bread mould, 'yeast') and animal
 * ('insect'); the mushroom, mycelium, hypha feeding, rusted wheat, a root
 * with mycorrhiza and lichen are drawn from generic shapes.
 * Colours: fungus `muted`/`given`, enzymes `accent`, food molecules
 * `given`, alga `result`, water `blue`.
 *
 * Facts (NCERT Class 11 ch. 2, “Kingdom Fungi” and “Lichens”): heterotrophs
 * that absorb soluble organic matter (saprophytes) or live on living hosts
 * (parasites); hyphae, mycelium; chitin walls; reproduce by spores; yeast
 * (bread, beer), Penicillium (antibiotics); Puccinia (wheat rust), Ustilago
 * (smut); mycorrhiza with roots of higher plants; lichens = alga (or
 * cyanobacterium) + fungus, the alga makes food, the fungus gives shelter and
 * absorbs water and minerals; lichens do not grow in polluted areas (they
 * are very sensitive to sulfur dioxide). Fleming found penicillin in 1928;
 * Chain and Florey made it a medicine (Nobel Prize 1945). Fungi store
 * glycogen and are more closely related to animals than to plants (Campbell
 * ch. 31).
 */

type Entities = Record<string, Entity>;
type Pt = [number, number];

const FUNGUS: Tone = 'muted';
const CAP: Tone = 'given';
const ENZ: Tone = 'accent';
const ALGA: Tone = 'result';

function ell(cx: number, cy: number, rx: number, ry: number, n = 22): number[] {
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
	for (let i = 0; i <= 8; i++) {
		const s = Math.sin((Math.PI * i) / 8);
		pts.push(b[0] + (dx * i) / 8 + nx * s, b[1] + (dy * i) / 8 + ny * s);
	}
	for (let i = 7; i >= 1; i--) {
		const s = Math.sin((Math.PI * i) / 8);
		pts.push(b[0] + (dx * i) / 8 - nx * s, b[1] + (dy * i) / 8 - ny * s);
	}
	return pts;
}

/** A mushroom standing on the ground at (x, g), scale k. */
function mushroom(id: string, x: number, g: number, k: number): Entities {
	const cap: number[] = [];
	for (let i = 0; i <= 16; i++) {
		const a = Math.PI + (i / 16) * Math.PI;
		cap.push(x + 70 * k * Math.cos(a), g - 110 * k + 55 * k * Math.sin(a));
	}
	const out: Entities = {
		[`${id}st`]: polygon(
			[x - 12 * k, g, x + 12 * k, g, x + 9 * k, g - 110 * k, x - 9 * k, g - 110 * k],
			{
				tone: FUNGUS,
				fill: 0.2,
				width: 1.6
			}
		),
		[`${id}cap`]: polygon(cap, { tone: CAP, fill: 0.45, width: 2 }),
		[`${id}gl`]: polygon(
			[
				x - 68 * k,
				g - 110 * k,
				x + 68 * k,
				g - 110 * k,
				x + 50 * k,
				g - 100 * k,
				x - 50 * k,
				g - 100 * k
			],
			{ tone: FUNGUS, fill: 0.5, width: 1.2 }
		)
	};
	for (let i = 0; i < 7; i++) {
		const gx = x + (-48 + i * 16) * k;
		out[`${id}g${i}`] = segment(gx, g - 109 * k, gx * 0.9 + x * 0.1, g - 101 * k, {
			tone: 'ink',
			width: 1
		});
	}
	return out;
}

/** Branching threads under the ground: a mycelium. Deterministic. */
function mycelium(id: string, x: number, y: number, w: number, h: number, n = 9): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const sx = x + (i / (n - 1)) * w;
		const pts: number[] = [x + w / 2, y];
		const segs = 5;
		for (let j = 1; j <= segs; j++) {
			const u = j / segs;
			pts.push(
				x + w / 2 + (sx - x - w / 2) * u + Math.sin(i * 3.1 + j * 1.7) * 14,
				y + h * u * (0.5 + 0.5 * Math.abs(Math.sin(i * 1.3)))
			);
		}
		out[`${id}h${i}`] = polygon(pts, { tone: FUNGUS, open: true, width: 1.6 });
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

// ── Step 1: the puzzle ──────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		dark: rect(30, 40, 420, 380, { tone: 'ink', fill: 0.12, width: 1.2 }),
		log: polygon(ell(240, 385, 190, 28), { tone: 'accent', fill: 0.35, width: 1.6 }),
		...mushroom('m', 200, 365, 1.15),
		...mushroom('m2', 330, 368, 0.6),
		darkL: text(240, 70, 'a damp, dark corner', { size: 16, tone: 'muted' }),
		bug: animal(615, 200, 'insect', { s: 1.1 }),
		bugL: text(615, 290, 'a beetle’s shell', { size: 16 }),
		both: text(615, 330, 'both made of chitin', { size: 17, tone: ENZ }),
		q: text(615, 90, '?', { size: 40, tone: 'unknown' })
	};
}

// ── Step 2: underground ─────────────────────────────────────────────────────
function underground(): Entities {
	return {
		soil: rect(30, 260, 740, 160, { tone: 'accent', fill: 0.15, width: 1.2 }),
		...mushroom('m', 250, 262, 1),
		...mycelium('my', 50, 262, 400, 150),
		...callout('hy', [380, 330], [520, 330], 'hyphae: fine threads'),
		...callout('mc', [300, 380], [520, 390], 'mycelium: the whole network'),
		...callout('fb', [310, 130], [520, 120], 'mushroom: the fruiting body'),
		small: text(600, 200, 'only a small part of the fungus', { size: 15, tone: 'muted' })
	};
}

// ── Step 3: feeding ─────────────────────────────────────────────────────────
function feeding(): Entities {
	const out: Entities = {
		bread: rect(40, 250, 720, 150, { tone: 'given', fill: 0.22, width: 1.5 }),
		breadL: text(400, 420, 'food: bread, a dead leaf, a log', { size: 15, tone: 'muted' }),
		hy: polygon([60, 230, 300, 230, 560, 230, 560, 254, 300, 254, 60, 254], {
			tone: FUNGUS,
			fill: 0.2,
			width: 1.8
		}),
		tip: polygon(ell(560, 242, 14, 12, 14), { tone: FUNGUS, fill: 0.2, width: 1.8 }),
		hyL: text(200, 205, 'a hypha growing into the food', { size: 16 }),
		big: text(640, 300, 'big food molecules', { size: 15, tone: 'given' }),
		enzL: text(470, 180, 'enzymes out', { size: 16, tone: ENZ }),
		smallL: text(270, 330, 'small pieces soaked up', { size: 16, tone: 'given' })
	};
	[400, 460, 520].forEach((x, i) => {
		out[`e${i}`] = segment(x, 256, x + 18, 300, { arrow: 'end', width: 2.2, tone: ENZ });
	});
	[
		[640, 340],
		[700, 360],
		[600, 370]
	].forEach(([x, y], i) => {
		out[`bg${i}`] = polygon(ell(x!, y!, 26, 10, 14), { tone: 'given', fill: 0.6, width: 1.2 });
	});
	[
		[180, 290],
		[230, 300],
		[290, 285],
		[340, 296]
	].forEach(([x, y], i) => {
		out[`sm${i}`] = counter(x!, y!, { r: 5, tone: 'given' });
		out[`up${i}`] = segment(x!, y! - 8, x!, 262, { arrow: 'end', width: 1.8, tone: 'given' });
	});
	return out;
}

// ── Step 4: spores ──────────────────────────────────────────────────────────
function spores(): Entities {
	const out: Entities = {
		...mushroom('m', 170, 380, 1.3),
		mL: text(170, 415, 'mushroom gills', { size: 15 }),
		mould: microbe(560, 215, 'fungus', { s: 0.9, labels: ['hyphae', 'sporangium', 'spores'] }),
		mouldL: text(560, 410, 'bread mould (Rhizopus)', { size: 15 })
	};
	for (let i = 0; i < 10; i++) {
		out[`sp${i}`] = counter(
			110 + (i % 5) * 28 + (i > 4 ? 14 : 0),
			270 + Math.floor(i / 5) * 30 + (i % 2) * 8,
			{
				r: 3.5,
				tone: 'ink'
			}
		);
	}
	return out;
}

// ── Step 5: friends in the kitchen ──────────────────────────────────────────
function kitchen(): Entities {
	const out: Entities = {
		y: microbe(170, 190, 'yeast', { s: 1, labels: ['bud'] }),
		yL: text(170, 330, 'yeast cells budding', { size: 16 }),
		dough: polygon([360, 380, 380, 300, 440, 270, 500, 270, 560, 300, 580, 380], {
			tone: 'given',
			fill: 0.35,
			width: 2
		}),
		doughL: text(470, 410, 'dough rises with CO₂ bubbles', { size: 15 }),
		dish: polygon(ell(670, 170, 90, 90, 30), { tone: 'muted', fill: 0.06, width: 2.2 }),
		pen: polygon(ell(670, 170, 32, 32, 18), { tone: 'teal', fill: 0.45, width: 1.4 }),
		ring: polygon(ell(670, 170, 62, 62, 26), { tone: 'teal', fill: 0, width: 1.2 }),
		penL: text(670, 290, 'Penicillium: bacteria', { size: 15 }),
		penL2: text(670, 314, 'cannot grow near it', { size: 15 })
	};
	[
		[430, 330],
		[480, 310],
		[520, 345],
		[455, 360]
	].forEach(([x, y], i) => {
		out[`b${i}`] = polygon(ell(x!, y!, 8, 8, 12), { tone: 'muted', fill: 0, width: 1.4 });
	});
	[
		[610, 110],
		[620, 240],
		[730, 120],
		[735, 225]
	].forEach(([x, y], i) => {
		out[`bac${i}`] = counter(x!, y!, { r: 4, tone: 'ink' });
	});
	return out;
}

// ── Step 6: crop enemies ────────────────────────────────────────────────────
function enemies(): Entities {
	const out: Entities = {
		leaf: polygon(lens([60, 300], [420, 160], 60), { tone: ALGA, fill: 0.35, width: 1.6 }),
		leafL: text(240, 330, 'wheat rust (Puccinia)', { size: 16 }),
		leafS: text(240, 354, 'rust-coloured spots of spores', { size: 15, bold: false }),
		stalk: segment(600, 400, 600, 250, { tone: ALGA, width: 3 }),
		earL: text(600, 96, 'smut (Ustilago)', { size: 16 }),
		earS: text(600, 120, 'grains turned to black spores', { size: 15, bold: false })
	};
	for (let i = 0; i < 9; i++) {
		const u = 0.15 + i * 0.085;
		out[`rp${i}`] = polygon(ell(60 + 360 * u, 300 - 140 * u + (i % 2 ? 6 : -6), 7, 4, 10), {
			tone: ENZ,
			fill: 0.8,
			width: 1
		});
	}
	for (let i = 0; i < 6; i++) {
		[-1, 1].forEach((side) => {
			out[`gr${i}${side}`] = polygon(ell(600 + side * 11, 240 - i * 16, 9, 7, 12), {
				tone: 'ink',
				fill: 0.75,
				width: 1
			});
		});
	}
	return out;
}

// ── Step 7: mycorrhiza ──────────────────────────────────────────────────────
function mycorrhiza(): Entities {
	const out: Entities = {
		soil: rect(30, 60, 740, 360, { tone: 'accent', fill: 0.1, width: 1 }),
		root: polygon([140, 60, 180, 60, 190, 230, 200, 400, 170, 400, 150, 230], {
			tone: 'muted',
			fill: 0.25,
			width: 1.8
		}),
		rootL: text(160, 40, 'a plant root', { size: 15, tone: 'muted' }),
		fL: text(600, 100, 'fungus threads', { size: 16, tone: FUNGUS }),
		wa: segment(470, 330, 230, 290, { arrow: 'end', width: 2.6, tone: 'blue' }),
		waL: text(360, 360, 'water, phosphorus', { size: 15, tone: 'blue' }),
		su: segment(230, 230, 430, 230, { arrow: 'end', width: 2.6, tone: 'given' }),
		suL: text(330, 205, 'sugar', { size: 15, tone: 'given' })
	};
	// Threads leave the root surface and spread through the soil.
	for (let i = 0; i < 8; i++) {
		const y0 = 110 + i * 38;
		const x0 = 172 + ((y0 - 60) / 340) * 12;
		const pts: number[] = [x0, y0];
		for (let k = 1; k <= 6; k++)
			pts.push(x0 + k * (70 + (i % 3) * 12), y0 + Math.sin(k * 1.4 + i) * 16 + (i - 3.5) * k * 2);
		out[`th${i}`] = polygon(pts, { tone: FUNGUS, open: true, width: 1.6 });
	}
	return out;
}

// ── Step 8–9: lichens ───────────────────────────────────────────────────────
function lichen(): Entities {
	const out: Entities = {
		bark: rect(30, 60, 220, 360, { tone: 'accent', fill: 0.25, width: 1.4 }),
		crust: polygon(ell(140, 220, 70, 50, 24), { tone: 'teal', fill: 0.5, width: 1.5 }),
		barkL: text(140, 300, 'lichen on bark', { size: 15 }),
		zoom: polygon(ell(520, 230, 210, 170, 36), { tone: 'muted', fill: 0.04, width: 1.8 }),
		zLn: segment(210, 220, 312, 230, { tone: 'muted', dashed: true, width: 1.3 }),
		fL: text(520, 40, 'fungus threads hold the alga', { size: 16, tone: FUNGUS }),
		aL: text(520, 420, 'alga or cyanobacterium makes food', { size: 16, tone: ALGA })
	};
	for (let i = 0; i < 7; i++) {
		const y = 120 + i * 32;
		const pts: number[] = [];
		for (let k = 0; k <= 8; k++) pts.push(360 + k * 40, y + Math.sin(k * 1.3 + i) * 10);
		out[`hy${i}`] = polygon(pts, { tone: FUNGUS, open: true, width: 2 });
	}
	[
		[420, 165],
		[480, 200],
		[560, 150],
		[610, 230],
		[450, 270],
		[540, 300],
		[640, 300],
		[500, 240],
		[590, 190]
	].forEach(([x, y], i) => {
		out[`al${i}`] = counter(x!, y!, { r: 11, tone: ALGA });
	});
	return out;
}

function pollution(): Entities {
	const tree = (id: string, x: number, lichens: boolean): Entities => {
		const t: Entities = {
			[`${id}t`]: polygon([x - 14, 390, x + 14, 390, x + 10, 200, x - 10, 200], {
				tone: 'accent',
				fill: 0.35,
				width: 1.4
			}),
			[`${id}c`]: polygon(ell(x, 170, 60, 50), { tone: ALGA, fill: 0.3, width: 1.4 })
		};
		if (lichens)
			[260, 300, 340].forEach((y, i) => {
				t[`${id}l${i}`] = polygon(ell(x + (i % 2 ? 5 : -5), y, 8, 6, 10), {
					tone: 'teal',
					fill: 0.8,
					width: 1
				});
			});
		return t;
	};
	return {
		ground: segment(30, 390, 770, 390, { tone: 'accent', width: 2 }),
		...tree('a', 140, false),
		...tree('b', 260, false),
		fac: rect(320, 250, 60, 140, { tone: 'muted', fill: 0.35, width: 1.4 }),
		smoke: polygon(ell(380, 140, 70, 34), { tone: 'muted', fill: 0.3, width: 1 }),
		so2: text(380, 140, 'SO₂', { size: 18 }),
		cityL: text(220, 420, 'city air with sulfur dioxide: no lichens', { size: 15, tone: 'error' }),
		...tree('c', 560, true),
		...tree('d', 680, true),
		cleanL: text(620, 420, 'clean air: lichens', { size: 15, tone: ALGA })
	};
}

// ── Step 10: not plants ─────────────────────────────────────────────────────
function notPlants(): Entities {
	return {
		t: table(
			60,
			90,
			[
				['', 'Plants', 'Fungi', 'Animals'],
				['Food', 'make their own', 'absorb it', 'eat it'],
				['Cell wall', 'cellulose', 'chitin', 'none'],
				['Store food as', 'starch', 'glycogen', 'glycogen'],
				['Chlorophyll', 'yes', 'no', 'no']
			],
			{ colW: [160, 180, 160, 180], rowH: 48, size: 16, highlightCol: 2 }
		),
		kin: panel(160, 340, 480, ['DNA: fungi are closer relatives of animals than of plants'], {
			size: 16
		})
	};
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		soil: rect(30, 280, 360, 140, { tone: 'accent', fill: 0.15, width: 1.2 }),
		...mushroom('m', 210, 282, 1.1),
		...mycelium('my', 40, 282, 340, 120),
		y: microbe(590, 150, 'yeast', { s: 0.7 }),
		crust: polygon(ell(590, 320, 80, 50, 24), { tone: 'teal', fill: 0.5, width: 1.5 }),
		crustL: text(590, 395, 'lichen', { size: 15 }),
		yL: text(590, 240, 'yeast', { size: 15 })
	};
}

const DONE = { feeds: 'absorbing', wall: 'chitin', kin: 'animals' };

const lesson: LessonInput = {
	id: 'fungi-and-lichens',
	title: 'Fungi and lichens: not plants at all',
	summary:
		'A mushroom has no green, grows in the dark and has walls of chitin, like an insect’s shell. Meet the fungi: decomposers, bread makers, crop killers, root partners, and the main partner in every lichen.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['what-makes-a-plant'],
	metrics: [
		{ key: 'feeds', label: 'Feeds by' },
		{ key: 'wall', label: 'Cell wall' },
		{ key: 'kin', label: 'Closer relatives of' }
	],
	goals: [
		{ text: 'Describe hyphae, mycelium and the fruiting body', step: 2 },
		{ text: 'Explain how fungi feed', step: 3 },
		{ text: 'Name fungi that help and harm us', step: 6 },
		{ text: 'Explain what a lichen is and why it signals clean air', step: 9 }
	],
	steps: [
		{
			short: 'No green at all',
			chapter: 'problem',
			title: 'A mushroom breaks the plant rules',
			body: [
				'Mushrooms pop up overnight on a damp log or a lawn after rain. They have no green colour, and they grow happily in the dark. Their cell walls are made of <b>chitin</b>, the same tough material as a beetle’s shell.',
				'Markets sell them with the vegetables, so many people call them plants. <b>Are they?</b>'
			],
			changes: ['+ mushrooms on a log in the dark', '+ a beetle', '+ a “?”'],
			metrics: { feeds: '?', wall: 'chitin', kin: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Underground',
			chapter: 'explore',
			title: 'The mushroom is only the fruit',
			body: [
				'Dig under a mushroom and you find a mass of fine white threads in the soil or wood. Each thread is a <b>hypha</b> (plural <b>hyphae</b>), and the whole network is the <b>mycelium</b>. This is the main body of the fungus.',
				'The mushroom is only its <b>fruiting body</b>, pushed up for a few days to release spores, a little like an apple on a tree.'
			],
			changes: ['− beetle and darkness', '+ soil with the mycelium under a mushroom', '+ labels'],
			metrics: { feeds: '?', wall: 'chitin', kin: '?' },
			scene: { entities: underground() }
		},
		{
			short: 'Digest outside',
			chapter: 'derive',
			title: 'Digesting food from the outside',
			body: [
				'A fungus cannot make food, and it cannot swallow. Its hyphae grow into the food and release <b>enzymes</b>, chemicals that break big food molecules into small ones outside the fungus. Then the hyphae soak up the small pieces.',
				'Most fungi feed this way on dead things: they are <b>saprophytes</b>, the great decomposers that turn fallen leaves and logs back into soil. Some feed on living plants or animals: they are <b>parasites</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Without fungi and bacteria, dead leaves and wood would pile up for ever, and the minerals locked in them would never return to the soil.'
			},
			changes: [
				'− the mushroom',
				'+ a hypha growing into food',
				'+ enzymes out, small food molecules in'
			],
			metrics: { feeds: 'absorbing', wall: 'chitin', kin: '?' },
			scene: { entities: feeding() }
		},
		{
			short: 'Spores everywhere',
			chapter: 'explore',
			title: 'Spores in every breath',
			body: [
				'Fungi spread by <b>spores</b>, tiny cells that drift in the air. A mushroom drops them from the thin plates, or gills, under its cap. Bread mould lifts them up on stalks in round black <b>sporangia</b>.',
				'Fungal spores are in almost every breath of air. Leave bread in a warm, damp place and spores that land on it grow into mould. In a fridge they grow far more slowly.'
			],
			changes: [
				'− the hypha',
				'+ spores falling from a mushroom’s gills',
				'+ bread mould with sporangia'
			],
			metrics: { feeds: 'absorbing', wall: 'chitin', kin: '?' },
			scene: { entities: spores() }
		},
		{
			short: 'Bread and penicillin',
			chapter: 'explore',
			title: 'Fungi in your kitchen and medicine box',
			body: [
				'<b>Yeast</b> is a fungus made of single cells that multiply by budding. In dough it feeds on sugar and gives off carbon dioxide, whose bubbles make bread rise. The same process makes alcohol in beer and wine.',
				'In 1928 Alexander Fleming saw that a mould, <i>Penicillium</i>, stopped bacteria growing around it. Its chemical became <b>penicillin</b>, the first widely used antibiotic, after Howard Florey and Ernst Chain turned it into a medicine.'
			],
			changes: [
				'− spores and mould',
				'+ yeast cells and rising dough',
				'+ a dish with Penicillium and a clear ring'
			],
			metrics: { feeds: 'absorbing', wall: 'chitin', kin: '?' },
			scene: { entities: kitchen() }
		},
		{
			short: 'Crop enemies',
			chapter: 'explore',
			title: 'Fungi that ruin wheat',
			body: [
				'Some fungi are parasites of crops. <b>Rusts</b>, such as <i>Puccinia</i> on wheat, cover leaves with rust-coloured spots made of spores and starve the plant of food.',
				'<b>Smuts</b>, such as <i>Ustilago</i>, turn the grains in an ear of wheat into masses of black, sooty spores. Both can destroy a large part of a harvest; farmers fight them with resistant varieties and fungicides.'
			],
			callout: {
				kind: 'warn',
				text: 'Some wild mushrooms are deadly and look very like edible ones. Natural does not mean safe.'
			},
			changes: ['− yeast and Penicillium', '+ a wheat leaf with rust', '+ a smutted wheat ear'],
			metrics: { feeds: 'absorbing', wall: 'chitin', kin: '?' },
			scene: { entities: enemies() }
		},
		{
			short: 'Root partners',
			chapter: 'explore',
			title: 'Fungi that help roots',
			body: [
				'Most land plants have fungi living on and in their roots. The fungal threads spread far through the soil, collect water and minerals such as phosphorus, and pass them to the root.',
				'In return the plant gives the fungus sugar from photosynthesis. This partnership between a fungus and a root is called <b>mycorrhiza</b> (“fungus-root”). Pines, for example, grow poorly without it.'
			],
			changes: ['− wheat', '+ a root with fungus threads', '+ arrows: water in, sugar out'],
			metrics: { feeds: 'absorbing', wall: 'chitin', kin: '?' },
			scene: { entities: mycorrhiza() }
		},
		{
			short: 'Lichens',
			chapter: 'explore',
			title: 'A lichen is two living things',
			body: [
				'The grey-green or orange crusts on rocks and tree bark are <b>lichens</b>. Each is a partnership: a fungus with an alga, or a cyanobacterium, living among its threads.',
				'The alga makes food by photosynthesis and shares it. The fungus holds water, takes in minerals and shelters the alga. Together they can live on bare rock, where neither could easily live alone.'
			],
			changes: [
				'− the root',
				'+ lichen on bark',
				'+ a close-up: fungus threads around green cells'
			],
			metrics: { feeds: 'absorbing', wall: 'chitin', kin: '?' },
			scene: { entities: lichen() }
		},
		{
			short: 'Clean-air signs',
			chapter: 'prove',
			title: 'Lichens measure the air',
			body: [
				'Lichens soak up whatever falls on them from the air, rain and dust included. They are especially harmed by <b>sulfur dioxide</b>, a gas from burning coal and oil.',
				'So in cities with sulfur dioxide in the air, few or no lichens grow, while trees in clean countryside are covered in them. Counting lichens on tree trunks is a cheap way to check air quality: they are <b>pollution indicators</b>.'
			],
			changes: [
				'− the close-up',
				'+ trees near a smoky chimney, bare',
				'+ trees in clean air, with lichens'
			],
			metrics: { feeds: 'absorbing', wall: 'chitin', kin: '?' },
			scene: { entities: pollution() }
		},
		{
			short: 'Not plants',
			chapter: 'insight',
			title: 'So, is a mushroom a plant?',
			body: [
				'No. A fungus makes no food, has walls of chitin instead of cellulose, and stores food as glycogen, as animals do. Whittaker gave fungi a kingdom of their own: <b>Kingdom Fungi</b>.',
				'DNA tells the same story from another angle: fungi are more closely related to animals than to plants. The mushroom in the vegetable basket is nearer to you than to the spinach beside it.'
			],
			callout: {
				kind: 'warn',
				text: 'Mushrooms are not plants. They are the fruiting bodies of fungi.'
			},
			changes: ['− the trees', '+ a table: plants, fungi, animals'],
			metrics: DONE,
			scene: { entities: notPlants() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Fungi</b> are not plants: no chlorophyll, walls of <b>chitin</b>, food stored as glycogen. They are closer relatives of animals.</li><li>The body is a <b>mycelium</b> of <b>hyphae</b>; a mushroom is a fruiting body. Fungi spread by <b>spores</b>.</li><li>They digest food outside and absorb it: <b>saprophytes</b> (decomposers) or <b>parasites</b>.</li><li>Useful: yeast (bread), <i>Penicillium</i> (penicillin), <b>mycorrhiza</b>. Harmful: rusts (<i>Puccinia</i>) and smuts (<i>Ustilago</i>).</li><li>A <b>lichen</b> is a fungus plus an alga or cyanobacterium; lichens vanish where air has sulfur dioxide.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'This finishes the tour of the plant kingdom. Next module: how a plant lives.'
			},
			changes: ['− the table', '+ a mushroom and its mycelium, yeast and a lichen'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A loaf of bread goes mouldy in a warm kitchen. Where did the mould come from?',
			choices: [
				{ text: 'It formed from the bread itself as it went stale' },
				{ text: 'Spores floating in the air landed on the bread and grew', correct: true },
				{ text: 'It was a plant seed in the flour' },
				{ text: 'Yeast in the bread turned into mould' }
			],
			explain:
				'Fungal spores are almost everywhere in the air; on warm, damp food they grow into a mycelium.'
		},
		{
			kind: 'choice',
			question: 'How does a fungus feed?',
			choices: [
				{ text: 'It makes sugar by photosynthesis' },
				{ text: 'It swallows food and digests it inside' },
				{ text: 'It releases enzymes onto its food and absorbs the digested pieces', correct: true }
			],
			explain:
				'Fungi digest food outside their bodies with enzymes, then soak up the small molecules.'
		},
		{
			kind: 'choice',
			question:
				'Trees along a busy, smoky road have no lichens, but trees in a village nearby are covered in them. The best explanation is…',
			choices: [
				{ text: 'Lichens need traffic noise to stay away' },
				{ text: 'The road trees have no bark' },
				{ text: 'Lichens grow only on very old trees' },
				{ text: 'Lichens are harmed by pollution such as sulfur dioxide', correct: true }
			],
			explain:
				'Lichens are very sensitive to sulfur dioxide, so they are used as indicators of clean air.'
		},
		{
			kind: 'choice',
			question: 'In a lichen, what does the fungus partner give the alga?',
			choices: [
				{ text: 'Shelter, water and minerals', correct: true },
				{ text: 'Sugar made by photosynthesis' },
				{ text: 'Chlorophyll' }
			],
			explain:
				'The alga makes the food; the fungus holds water, absorbs minerals and shelters the alga.'
		}
	]
};

export default lesson;
