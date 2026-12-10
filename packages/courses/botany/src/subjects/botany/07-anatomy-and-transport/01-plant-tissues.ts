import type { Entity } from '@dfs/engine';
import { stemSection } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 07, plant-tissues.
 * Facts (NCERT Class 11 "Anatomy of Flowering Plants"; Raven; Campbell):
 * meristems are regions of actively dividing cells; apical meristems at shoot
 * and root tips add length (primary growth); intercalary meristems (grasses)
 * regenerate parts removed by grazing; lateral meristems (vascular cambium,
 * cork cambium) add girth (secondary growth). A trunk does not lengthen below
 * the tip, so a mark on it stays at the same height. Root elongation happens
 * just behind the tip (zone of elongation), shown by ink marks on a root.
 * Simple tissues: parenchyma (living, thin cellulose walls, often with
 * intercellular spaces; storage, photosynthesis), collenchyma (living, walls
 * thickened at the corners with cellulose, hemicellulose and pectin; flexible
 * support in young stems and leaf stalks), sclerenchyma (thick lignified walls,
 * usually dead at maturity; fibres and sclereids: the grit of pear, nut
 * shells). Xylem: tracheids, vessels, xylem fibres, xylem parenchyma (only
 * the parenchyma is living); vessels are typical of flowering plants, most
 * gymnosperms lack them. Phloem: sieve tube elements (living, no nucleus at
 * maturity, sieve plates), companion cells, phloem parenchyma, phloem fibres
 * (bast; usually dead; jute, flax and hemp fibres). Gymnosperm phloem has
 * sieve cells and albuminous cells instead (not mentioned in the text).
 * Three tissue systems: epidermal, ground, vascular.
 *
 * Trees, grass, root marks, the cell drawings and the xylem and phloem
 * elements are built from generic shapes.
 */

type Entities = Record<string, Entity>;

// ── Steps 1, 10, 11: a tree, then and now ───────────────────────────────────
const M = 40; // scene units per metre
const GROUND = 400;

function tree(id: string, x: number, h: number, trunkW: number, r: number): Entities {
	const top = GROUND - h * M;
	return {
		[`${id}Tr`]: rect(x - trunkW / 2, top + r * 0.7, trunkW, GROUND - top - r * 0.7, {
			tone: 'accent',
			fill: 0.25,
			width: 2
		}),
		[`${id}Cn`]: circle(x, top, r, { tone: 'result', filled: true }),
		[`${id}Cv`]: rect(x - 7, GROUND - 1.5 * M - 6, 14, 12, {
			tone: 'unknown',
			fill: 0.7,
			width: 1.5
		})
	};
}

function trees(answer: boolean): Entities {
	const out: Entities = {
		...tree('a', 160, 5, 22, 52),
		...tree('b', 390, 7.8, 40, 62),
		ground: segment(60, GROUND, 520, GROUND, { tone: 'muted', width: 2.5 }),
		mark: segment(60, GROUND - 1.5 * M, 520, GROUND - 1.5 * M, {
			tone: 'unknown',
			width: 1.5,
			dashed: true
		}),
		markT: text(70, GROUND - 1.5 * M - 16, 'initials at 1.5 m', {
			size: 14,
			tone: 'unknown',
			anchor: 'start'
		}),
		aT: text(160, 422, '20 years ago', { size: 16 }),
		bT: text(390, 422, 'today', { size: 16 })
	};
	if (!answer) {
		out.q = text(650, 170, '?', { size: 60, tone: 'unknown' });
		out.qT = text(650, 240, 'Where did the', { size: 20, tone: 'unknown' });
		out.qT2 = text(650, 268, 'tree grow?', { size: 20, tone: 'unknown' });
	} else {
		out.tipL = segment(446, 80, 560, 70, { tone: 'muted', width: 1.2 });
		out.tipT = text(568, 62, 'length added here,', { size: 16, tone: 'result', anchor: 'start' });
		out.tipT2 = text(568, 86, 'at the shoot tips', { size: 16, tone: 'result', anchor: 'start' });
		out.wideL = segment(412, 280, 560, 280, { tone: 'muted', width: 1.2 });
		out.wideT = text(568, 270, 'the trunk only gets', {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		});
		out.wideT2 = text(568, 294, 'thicker (cambium)', { size: 16, tone: 'accent', anchor: 'start' });
	}
	return out;
}

// ── Step 2: apical meristems and the marked root ───────────────────────────
function leafPair(x: number, y: number, id: string): Entities {
	return {
		[`${id}L`]: polygon([x, y, x - 30, y - 18, x - 52, y - 8, x - 30, y + 2], {
			tone: 'result',
			fill: 0.4,
			width: 1.5
		}),
		[`${id}R`]: polygon([x, y, x + 30, y - 18, x + 52, y - 8, x + 30, y + 2], {
			tone: 'result',
			fill: 0.4,
			width: 1.5
		})
	};
}

function rootMarks(id: string, x: number, marks: number[], tip: number): Entities {
	const out: Entities = {
		[`${id}Body`]: polygon([x - 10, 90, x + 10, 90, x + 10, tip - 12, x, tip, x - 10, tip - 12], {
			tone: 'muted',
			fill: 0.12,
			width: 2
		})
	};
	marks.forEach((y, i) => {
		out[`${id}m${i}`] = segment(x - 10, y, x + 10, y, { tone: 'unknown', width: 2.5 });
	});
	return out;
}

function apical(): Entities {
	const before = [100, 125, 150, 175, 200, 225, 250, 275];
	const after = [100, 125, 150, 175, 200, 225, 262, 310, 362];
	return {
		soil: segment(60, 250, 300, 250, { tone: 'accent', width: 2.5 }),
		shoot: segment(150, 250, 150, 80, { tone: 'result', width: 5 }),
		...leafPair(150, 160, 'lf'),
		root: segment(150, 250, 150, 400, { tone: 'muted', width: 4 }),
		sTip: circle(150, 76, 13, { tone: 'result', filled: true }),
		rTip: circle(150, 402, 11, { tone: 'result', filled: true }),
		sTipT: text(176, 48, 'shoot tip', { size: 16, tone: 'result', anchor: 'start' }),
		rTipT: text(176, 404, 'root tip', { size: 16, tone: 'result', anchor: 'start' }),
		soilT: text(70, 272, 'soil', { size: 14, tone: 'accent', anchor: 'start' }),
		...rootMarks('d1', 500, before, 300),
		...rootMarks('d2', 680, after, 400),
		d1T: text(500, 60, 'marked', { size: 16 }),
		d2T: text(680, 60, 'a day later', { size: 16 }),
		zoneL: segment(626, 300, 666, 300, { tone: 'muted', width: 1.2 }),
		zoneT: text(590, 290, 'only these', { size: 14, bold: false }),
		zoneT2: text(590, 310, 'spread apart', { size: 14, bold: false }),
		cap: text(590, 425, 'Ink marks on a young bean root, equally spaced', { size: 15, bold: false })
	};
}

// ── Step 3: the cambium ring ────────────────────────────────────────────────
function lateral(): Entities {
	return {
		s: stemSection(300, 225, 'dicot', {
			labels: ['cambium'],
			highlight: ['cambium'],
			highlightTone: 'result',
			label: 'young dicot stem, cut across'
		}),
		info: panel(
			490,
			110,
			280,
			['Vascular cambium: in the stem', 'Cork cambium: under bark', 'Both add girth'],
			{ title: 'Lateral meristems', size: 16, lineH: 40 }
		)
	};
}

// ── Step 4: grass after mowing ──────────────────────────────────────────────
function grass(): Entities {
	const out: Entities = {
		ground: segment(40, 380, 760, 380, { tone: 'accent', width: 2.5 }),
		mow: segment(40, 270, 340, 270, { tone: 'muted', width: 1.5, dashed: true }),
		mowT: text(50, 252, 'mowed here', { size: 14, tone: 'muted', anchor: 'start' }),
		cutT: text(190, 60, 'just mown', { size: 17 }),
		laterT: text(590, 60, 'a week later', { size: 17 })
	};
	const xs = [100, 145, 190, 235, 280];
	const tall = [150, 120, 170, 135, 160];
	xs.forEach((x, i) => {
		out[`c${i}`] = polygon([x - 9, 380, x + 9, 380, x + 7, 270, x - 7, 270], {
			tone: 'result',
			fill: 0.35,
			width: 1.5
		});
		out[`cb${i}`] = rect(x - 9, 352, 18, 28, { tone: 'result', fill: 0.85, width: 1 });
		const X = x + 400;
		out[`g${i}`] = polygon(
			[X - 9, 380, X + 9, 380, X + 5, tall[i]! + 30, X, tall[i]!, X - 5, tall[i]! + 30],
			{
				tone: 'result',
				fill: 0.35,
				width: 1.5
			}
		);
		out[`gb${i}`] = rect(X - 9, 352, 18, 28, { tone: 'result', fill: 0.85, width: 1 });
	});
	out.up = segment(400, 330, 400, 200, { tone: 'result', width: 3, arrow: 'end' });
	out.baseL = segment(290, 366, 360, 410, { tone: 'muted', width: 1.2 });
	out.baseT = text(368, 416, 'dividing cells at the base of each leaf', {
		size: 15,
		tone: 'result',
		anchor: 'start'
	});
	return out;
}

// ── Steps 5, 6: simple tissues ──────────────────────────────────────────────
function paren(cx: number, a = 1): Entities {
	const out: Entities = {};
	[
		[-36, -36],
		[36, -36],
		[-36, 36],
		[36, 36]
	].forEach(([dx, dy], i) => {
		out[`pa${i}`] = circle(cx + dx!, 200 + dy!, 33, { tone: 'result', alpha: a });
		out[`pn${i}`] = circle(cx + dx! - 12, 200 + dy! - 10, 5, {
			tone: 'unknown',
			filled: true,
			alpha: a
		});
	});
	out.paT = text(cx, 300, 'parenchyma', { size: 18, alpha: a });
	out.paT2 = text(cx, 326, 'living, thin walls', { size: 15, bold: false, alpha: a });
	out.paT3 = text(cx, 348, 'stores food, makes food', { size: 15, bold: false, alpha: a });
	return out;
}

function collen(cx: number, a = 1): Entities {
	const out: Entities = {};
	[
		[-36, -36],
		[36, -36],
		[-36, 36],
		[36, 36]
	].forEach(([dx, dy], i) => {
		const x = cx + dx!;
		const y = 200 + dy!;
		out[`co${i}`] = rect(x - 34, y - 34, 68, 68, { tone: 'result', width: 1.5, alpha: a });
		[
			[-1, -1],
			[1, -1],
			[-1, 1],
			[1, 1]
		].forEach(([sx, sy], k) => {
			const px = x + sx! * 34;
			const py = y + sy! * 34;
			out[`cc${i}_${k}`] = polygon([px, py, px - sx! * 16, py, px, py - sy! * 16], {
				tone: 'result',
				fill: 0.75,
				width: 1,
				alpha: a
			});
		});
		out[`cn${i}`] = circle(x + 8, y + 6, 5, { tone: 'unknown', filled: true, alpha: a });
	});
	out.coT = text(cx, 300, 'collenchyma', { size: 18, alpha: a });
	out.coT2 = text(cx, 326, 'living, corners thickened', { size: 15, bold: false, alpha: a });
	out.coT3 = text(cx, 348, 'bends without breaking', { size: 15, bold: false, alpha: a });
	return out;
}

function scleren(cx: number): Entities {
	const fibre = [
		cx - 70,
		100,
		cx - 58,
		130,
		cx - 58,
		270,
		cx - 70,
		300,
		cx - 82,
		270,
		cx - 82,
		130
	];
	const out: Entities = {
		fib: polygon(fibre, { tone: 'accent', fill: 0.15, width: 7 }),
		fibLumen: segment(cx - 70, 140, cx - 70, 260, { tone: 'accent', width: 1.5 }),
		fibT: text(cx - 70, 80, 'fibre', { size: 15 }),
		scl: circle(cx + 40, 200, 40, { tone: 'accent', filled: true }),
		sclLumen: circle(cx + 40, 200, 9, { tone: 'accent' }),
		sclT: text(cx + 40, 130, 'sclereid', { size: 15 }),
		scT: text(cx, 330, 'sclerenchyma', { size: 18 }),
		scT2: text(cx, 356, 'thick walls with lignin', { size: 15, bold: false }),
		scT3: text(cx, 378, 'usually dead when mature', { size: 15, bold: false })
	};
	[0, 60, 120, 180, 240, 300].forEach((deg, i) => {
		const r = (deg * Math.PI) / 180;
		out[`pit${i}`] = segment(
			Math.round(cx + 40 + Math.cos(r) * 11),
			Math.round(200 + Math.sin(r) * 11),
			Math.round(cx + 40 + Math.cos(r) * 36),
			Math.round(200 + Math.sin(r) * 36),
			{ tone: 'accent', width: 1.2 }
		);
	});
	return out;
}

function simple(withScl: boolean): Entities {
	if (!withScl) return { ...paren(220), ...collen(560) };
	return { ...paren(130, 0.35), ...collen(370, 0.35), ...scleren(620) };
}

// ── Steps 7, 8: xylem and phloem elements ──────────────────────────────────
type Tone = 'blue' | 'given';

function longCell(
	id: string,
	x: number,
	w: number,
	tone: Tone,
	thick: number,
	fill = 0.1
): Entities {
	return {
		[id]: polygon([x, 80, x + w / 2, 110, x + w / 2, 290, x, 320, x - w / 2, 290, x - w / 2, 110], {
			tone,
			fill,
			width: thick
		})
	};
}

function column(id: string, x: number, w: number, tone: Tone, plates: 'none' | 'sieve'): Entities {
	const out: Entities = {
		[`${id}L`]: segment(x - w / 2, 80, x - w / 2, 320, { tone, width: 3 }),
		[`${id}R`]: segment(x + w / 2, 80, x + w / 2, 320, { tone, width: 3 })
	};
	[140, 200, 260].forEach((y, i) => {
		if (plates === 'sieve')
			out[`${id}p${i}`] = segment(x - w / 2, y, x + w / 2, y, { tone, width: 3, dashed: true });
		else {
			// Remains of the old end walls: a small rim on each side.
			out[`${id}rl${i}`] = segment(x - w / 2, y, x - w / 2 + 7, y, { tone, width: 3 });
			out[`${id}rr${i}`] = segment(x + w / 2 - 7, y, x + w / 2, y, { tone, width: 3 });
		}
	});
	return out;
}

function boxes(id: string, x: number, tone: Tone): Entities {
	const out: Entities = {};
	[100, 160, 220, 280].forEach((y, i) => {
		out[`${id}${i}`] = rect(x - 24, y - 26, 48, 52, { tone, width: 1.5, fill: 0.08 });
		out[`${id}n${i}`] = circle(x - 6, y - 4, 5, { tone: 'unknown', filled: true });
	});
	return out;
}

function names(cols: [number, string, string][]): Entities {
	const out: Entities = {};
	cols.forEach(([x, name, note], i) => {
		out[`nm${i}`] = text(x, 352, name, { size: 16 });
		out[`nt${i}`] = text(x, 378, note, {
			size: 15,
			bold: false,
			tone: note === 'living' ? 'result' : 'muted'
		});
	});
	return out;
}

function xylemParts(): Entities {
	const out: Entities = {
		...longCell('tr', 110, 40, 'blue', 3),
		...column('ve', 290, 60, 'blue', 'none'),
		...longCell('fb', 470, 18, 'blue', 6, 0.3),
		...boxes('xp', 650, 'blue'),
		...names([
			[110, 'tracheid', 'dead'],
			[290, 'vessel', 'dead'],
			[470, 'xylem fibre', 'dead'],
			[650, 'xylem parenchyma', 'living']
		]),
		flow: segment(340, 300, 340, 100, { tone: 'blue', width: 3, arrow: 'end' }),
		title: text(400, 40, 'Xylem: four kinds of cell', { size: 20, tone: 'blue' })
	};
	[130, 170, 210, 250].forEach((y, i) => {
		out[`trp${i}`] = circle(110, y, 4, { tone: 'blue' });
	});
	return out;
}

function phloemParts(): Entities {
	const out: Entities = {
		...column('st', 110, 56, 'given', 'sieve'),
		cc: rect(150, 80, 22, 240, { tone: 'teal', fill: 0.12, width: 1.5 }),
		ccn: circle(161, 200, 6, { tone: 'unknown', filled: true }),
		ccL: segment(176, 160, 262, 120, { tone: 'muted', width: 1.2 }),
		ccT: text(268, 112, 'companion cell', { size: 15, tone: 'teal', anchor: 'start' }),
		...boxes('pp', 470, 'given'),
		...longCell('pf', 650, 18, 'given', 6, 0.3),
		...names([
			[110, 'sieve tube', 'living, no nucleus'],
			[470, 'phloem parenchyma', 'living'],
			[650, 'phloem fibre', 'usually dead']
		]),
		plateL: segment(140, 140, 262, 170, { tone: 'muted', width: 1.2 }),
		plateT: text(268, 178, 'sieve plate', { size: 15, tone: 'given', anchor: 'start' }),
		title: text(400, 40, 'Phloem: four kinds of cell', { size: 20, tone: 'given' })
	};
	return out;
}

// ── Step 9: three tissue systems ───────────────────────────────────────────
function systems(): Entities {
	const one = (x: number, show: string[]) => stemSection(x, 190, 'dicot', { s: 0.52, show });
	return {
		e: one(140, ['epidermis']),
		g: one(400, ['cortex', 'pith']),
		v: one(660, ['bundle', 'phloem', 'xylem', 'cambium']),
		eT: text(140, 300, 'epidermal system', { size: 17, tone: 'teal' }),
		gT: text(400, 300, 'ground system', { size: 17, tone: 'result' }),
		vT: text(660, 300, 'vascular system', { size: 17, tone: 'blue' }),
		eT2: text(140, 328, 'epidermis, stomata, hairs', { size: 14, bold: false }),
		gT2: text(400, 328, 'cortex, pith, leaf mesophyll', { size: 14, bold: false }),
		vT2: text(660, 328, 'xylem and phloem', { size: 14, bold: false }),
		cap: text(400, 400, 'Every root, stem and leaf is built from these three systems', { size: 16 })
	};
}

const lesson: LessonInput = {
	id: 'plant-tissues',
	title: 'Meristems and tissues: where a plant grows',
	summary:
		'Initials carved in a tree trunk stay at the same height for decades. Find where a plant really grows, and meet the tissues its new cells become.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['water-and-minerals', 'organelles'],
	metrics: [
		{ key: 'length', label: 'Growth in length' },
		{ key: 'girth', label: 'Growth in girth' },
		{ key: 'tissues', label: 'Tissue systems' }
	],
	goals: [
		{ text: 'Say where apical, lateral and intercalary meristems are and what each adds', step: 4 },
		{ text: 'Tell parenchyma, collenchyma and sclerenchyma apart', step: 6 },
		{ text: 'Name the cells of xylem and phloem and which are alive', step: 8 },
		{ text: 'Name the three tissue systems', step: 9 }
	],
	steps: [
		{
			short: 'Carved initials',
			chapter: 'problem',
			title: 'Why don’t the initials rise?',
			body: [
				'Someone carves their initials into a young tree at shoulder height. Twenty years later the tree is far taller, but the initials are still at shoulder height, only stretched a little sideways.',
				'A child of that age would have grown taller from head to toe. <b>So where, exactly, does a tree grow?</b>'
			],
			changes: ['+ the same tree, 20 years apart', '+ the carving at 1.5 m in both'],
			metrics: { length: '?', girth: '?', tissues: '?' },
			scene: { entities: trees(false) }
		},
		{
			short: 'Tips',
			chapter: 'prove',
			title: 'Length is added only near the tips',
			body: [
				'Mark a young bean root with ink lines, equally spaced, and look again a day later. The lines far from the tip have not moved apart. Only the lines just behind the tip have spread.',
				'Near the very tip (in a root, just behind a protective root cap) is a small group of cells that keep dividing. Their daughters, just behind them, stretch and lengthen the root. Such a patch of dividing cells is a <b>meristem</b> (Greek <i>merizein</i>, to divide). The ones at the shoot tip and the root tip are <b>apical meristems</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Growth in length from apical meristems is called primary growth. The new cells soon stop dividing and become a fixed tissue.'
			},
			changes: [
				'− trees',
				'+ a seedling with its two tips marked',
				'+ a root marked with ink, before and after'
			],
			metrics: { length: 'at the tips', girth: '?', tissues: '?' },
			scene: { entities: apical() }
		},
		{
			short: 'The cambium',
			chapter: 'explore',
			title: 'A ring that adds width',
			body: [
				'A trunk still gets thicker year after year. Inside a young stem of a dicot, such as sunflower or mango, is a thin layer of dividing cells, first in each bundle and soon joined into a ring: the <b>vascular cambium</b>. Later, another ring forms near the surface, the <b>cork cambium</b>.',
				'They run along the sides of the stem and root, so they are called <b>lateral meristems</b>. They add girth, not height. This is <b>secondary growth</b>, the subject of a later lesson.'
			],
			changes: [
				'− seedling and root',
				'+ a young dicot stem cut across',
				'~ the cambium ring glows'
			],
			metrics: { length: 'at the tips', girth: 'cambium rings', tissues: '?' },
			scene: { entities: lateral() }
		},
		{
			short: 'Lawn after mowing',
			chapter: 'explore',
			title: 'Why a lawn grows back',
			body: [
				'Mow a lawn and its tips, with their apical meristems, are gone. Yet the grass is tall again within a week or two.',
				'Grasses keep a band of dividing cells at the <b>base</b> of each leaf, and in the stem just above each node. These are <b>intercalary meristems</b> (“inserted between”). They let grass regrow after a mower or a grazing cow has taken the top.'
			],
			changes: ['− stem section', '+ grass just mown, and a week later', '~ the leaf bases glow'],
			metrics: { length: 'tips (and leaf bases in grasses)', girth: 'cambium rings', tissues: '?' },
			scene: { entities: grass() }
		},
		{
			short: 'Living tissues',
			chapter: 'explore',
			title: 'From dividing cells to tissues',
			body: [
				'Cells left behind by a meristem stop dividing and take on a job. Groups of similar cells doing one job form a <b>permanent tissue</b>. Three simple ones are built from one kind of cell each.',
				'<b>Parenchyma</b>: living cells with thin walls, often with air spaces between them. They store food (potato flesh) and, with chloroplasts, make it (leaf mesophyll). <b>Collenchyma</b>: living cells with extra wall at the corners. It supports young stems and leaf stalks, and bends without snapping.'
			],
			changes: ['− grass', '+ parenchyma cells', '+ collenchyma cells with thick corners'],
			metrics: { length: 'tips (and leaf bases in grasses)', girth: 'cambium rings', tissues: '?' },
			scene: { entities: simple(false) }
		},
		{
			short: 'Hard tissue',
			chapter: 'explore',
			title: 'Sclerenchyma: grit in a pear',
			body: [
				'Bite into a pear and you feel tiny hard grains. Each is a cluster of <b>sclereids</b>, or stone cells. Their walls are so thick with <b>lignin</b>, the tough material of wood, that hardly any space is left inside. Nut shells and coconut shells are made of them too.',
				'Long, thin, thick-walled cells are <b>fibres</b>: jute and flax fibres are bundles of them. Both belong to <b>sclerenchyma</b>, a supporting tissue whose cells are usually dead when mature.'
			],
			callout: {
				kind: 'tip',
				text: 'Living or dead? Parenchyma and collenchyma: living. Sclerenchyma: usually dead. It is the wall, not the cell, that does the work.'
			},
			changes: ['~ parenchyma and collenchyma fade', '+ a fibre and a sclereid'],
			metrics: { length: 'tips (and leaf bases in grasses)', girth: 'cambium rings', tissues: '?' },
			scene: { entities: simple(true) }
		},
		{
			short: 'Xylem',
			chapter: 'explore',
			title: 'Xylem: a tissue of four kinds of cell',
			body: [
				'Some tissues mix several kinds of cell. These are <b>complex tissues</b>, and a plant has two. <b>Xylem</b>, the water pipes, has long tapered <b>tracheids</b>, wide <b>vessels</b> joined end to end, <b>xylem fibres</b> for strength and <b>xylem parenchyma</b> for storage.',
				'Only the parenchyma is alive. Tracheids, vessels and fibres are dead, empty, lignified walls. Vessels are typical of flowering plants: conifers, such as pines, have tracheids only.'
			],
			changes: ['− simple tissues', '+ tracheid, vessel, fibre and parenchyma'],
			metrics: { length: 'tips (and leaf bases in grasses)', girth: 'cambium rings', tissues: '?' },
			scene: { entities: xylemParts() }
		},
		{
			short: 'Phloem',
			chapter: 'explore',
			title: 'Phloem: living tubes and their helpers',
			body: [
				'<b>Phloem</b>, which carries sugar, has <b>sieve tube elements</b> joined end to end through <b>sieve plates</b>. They are alive, but lose their nucleus as they mature, so a <b>companion cell</b> beside each one keeps it running. Phloem also has <b>phloem parenchyma</b> and <b>phloem fibres</b>.',
				'Phloem fibres, also called bast, are sclerenchyma. The jute in a sack and the flax in linen are phloem fibres.'
			],
			changes: [
				'− xylem',
				'+ sieve tube with sieve plates',
				'+ companion cell, parenchyma and fibre'
			],
			metrics: { length: 'tips (and leaf bases in grasses)', girth: 'cambium rings', tissues: '?' },
			scene: { entities: phloemParts() }
		},
		{
			short: 'Three systems',
			chapter: 'insight',
			title: 'Three tissue systems',
			body: [
				'Botanists group all these tissues into three <b>tissue systems</b>. The <b>epidermal system</b> is the plant’s skin: epidermis, stomata, root hairs and leaf hairs.',
				'The <b>vascular system</b> is the xylem and phloem. The <b>ground system</b> is everything else: the cortex and pith of stems and roots and the mesophyll of leaves, mostly parenchyma.'
			],
			changes: ['− phloem', '+ one stem drawn three times, one system in each'],
			metrics: {
				length: 'tips (and leaf bases in grasses)',
				girth: 'cambium rings',
				tissues: 'epidermal, ground, vascular'
			},
			scene: { entities: systems() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'The trunk below the tip never lengthens',
			body: [
				'Back to the carved tree. Height is added only at the <b>shoot tips</b>, by apical meristems. The trunk at shoulder height finished lengthening in the tree’s first years.',
				'From then on, the cambium only makes it <b>thicker</b>. So the initials stay at the same height, and slowly stretch sideways as the trunk widens.'
			],
			callout: {
				kind: 'warn',
				text: 'A branch growing out at 2 m will still be at 2 m in 50 years. Trees do not lift their branches: a low branch stays where it grew, and many are shed as the crown rises.'
			},
			changes: ['− tissue systems', '~ the two trees again', '+ where length and width are added'],
			metrics: {
				length: 'tips (and leaf bases in grasses)',
				girth: 'cambium rings',
				tissues: 'epidermal, ground, vascular'
			},
			scene: { entities: trees(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Meristems</b> are patches of dividing cells. <b>Apical</b> (shoot and root tips) add length; <b>lateral</b> (vascular and cork cambium) add girth; <b>intercalary</b> (leaf bases of grasses) regrow mown or grazed leaves.</li><li>Simple tissues: <b>parenchyma</b> (living, thin walls), <b>collenchyma</b> (living, thick corners), <b>sclerenchyma</b> (lignified fibres and sclereids, usually dead).</li><li><b>Xylem</b>: tracheids, vessels, fibres (dead) and xylem parenchyma (living).</li><li><b>Phloem</b>: sieve tubes (living, no nucleus), companion cells, phloem parenchyma, phloem fibres.</li><li>Three tissue systems: <b>epidermal</b>, <b>ground</b>, <b>vascular</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: cut across a sunflower stem and a maize stem. Why are their pipes laid out so differently?'
			},
			changes: ['~ the three tissue systems again'],
			metrics: {
				length: 'tips (and leaf bases in grasses)',
				girth: 'cambium rings',
				tissues: 'epidermal, ground, vascular'
			},
			scene: { entities: systems() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A nail is hammered into a young tree 2 m above the ground. Ten years later the tree is 6 m taller. How high is the nail?',
			choices: [
				{ text: 'About 8 m' },
				{ text: 'About 2 m', correct: true },
				{ text: 'About 5 m, halfway up the new growth' },
				{ text: 'Below 2 m, as the trunk sinks' }
			],
			explain:
				'Trunks lengthen only at the shoot tips; lower down the cambium adds girth, not height.'
		},
		{
			kind: 'choice',
			question:
				'Cattle graze a pasture down to stubble, yet the grass recovers. Which tissue makes this possible?',
			choices: [
				{ text: 'Intercalary meristem at the base of the leaves', correct: true },
				{ text: 'Cork cambium under the bark' },
				{ text: 'Sclerenchyma fibres in the leaves' }
			],
			explain:
				'Grasses keep dividing cells at the base of each leaf, below the part that is eaten or mown.'
		},
		{
			kind: 'choice',
			question: 'Which of these cells is alive when it is doing its job?',
			choices: [
				{ text: 'A xylem vessel element' },
				{ text: 'A jute fibre' },
				{ text: 'A stone cell in a pear' },
				{ text: 'A sieve tube element', correct: true }
			],
			explain:
				'Sieve tube elements stay alive (helped by companion cells); vessels, fibres and sclereids are usually dead, lignified walls.'
		},
		{
			kind: 'choice',
			question:
				'Celery and young leaf stalks bend in the wind without snapping. Which tissue gives this flexible support?',
			choices: [
				{ text: 'Parenchyma' },
				{ text: 'Collenchyma', correct: true },
				{ text: 'Sclerenchyma' }
			],
			explain:
				'Collenchyma cells are living and thickened only at the corners, so they support while staying flexible.'
		}
	]
};

export default lesson;
