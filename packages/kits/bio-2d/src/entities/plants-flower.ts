import { arrowHead, color } from '@dfs/kit-math-2d';
import { z } from 'zod';
import { base, defineBio, toneSchema, type Callout, type Draw, type Opts } from '../draw';
import { groupCallout, grow, leafPath, leafVeins, piece } from './plants-util';

/*
 * Flowers (half-section), whole plants with transport and gas arrows, and
 * seeds germinating (stage 0–3).
 */

// ── flower ────────────────────────────────────────────────────────────

export const FLOWER_PARTS = [
	'stalk',
	'receptacle',
	'sepal',
	'petal',
	'nectary',
	'stamen',
	'anther',
	'filament',
	'carpel',
	'stigma',
	'style',
	'ovary',
	'ovule',
	'pollen',
	'pollenTube'
] as const;

export const flowerSchema = z.object({
	type: z.literal('flower'),
	...base,
	/** Insect-pollinated (big petals, nectar, anthers inside) or wind-pollinated (feathery stigma, dangling anthers). */
	kind: z.enum(['insect', 'wind']).default('insect'),
	petalTone: toneSchema.default('error'),
	/** Pollen grains on the anthers (and a grain on the stigma). */
	pollen: z.boolean().default(false),
	/** 0–1: a pollen tube grows from the stigma down the style to an ovule. Tweens. */
	pollenTube: z.number().default(0)
});
export type FlowerEntity = z.output<typeof flowerSchema>;

/** Stigma tip, style and the ovule the pollen tube reaches (local). */
const TUBE = [-3, -78, -3, -40, -3, 0, -4, 30, -10, 40, -14, 44];

function polylinePart(pts: number[], f: number): number[] {
	const segs: number[] = [];
	let total = 0;
	for (let i = 2; i < pts.length; i += 2) {
		const l = Math.hypot(pts[i]! - pts[i - 2]!, pts[i + 1]! - pts[i - 1]!);
		segs.push(l);
		total += l;
	}
	let left = total * Math.max(0, Math.min(1, f));
	const out = [pts[0]!, pts[1]!];
	for (let k = 0; k < segs.length; k++) {
		const l = segs[k]!;
		const [ax, ay, bx, by] = [pts[2 * k]!, pts[2 * k + 1]!, pts[2 * k + 2]!, pts[2 * k + 3]!];
		if (left >= l) {
			out.push(bx, by);
			left -= l;
		} else {
			out.push(ax + ((bx - ax) * left) / l, ay + ((by - ay) * left) / l);
			break;
		}
	}
	return out;
}

function drawFlower(d: Draw, e: FlowerEntity) {
	const insect = e.kind === 'insect';
	const pt = e.petalTone;
	const stalk = d.part('stalk');
	if (stalk) d.path(stalk, 'M 0 150 Q 3 125 0 104', { tone: 'result', fill: 0, sw: 9 });
	const sep = d.part('sepal');
	if (sep)
		for (const s of [-1, 1])
			d.path(
				sep,
				insect
					? `M ${s * 34} 102 Q ${s * 82} 108 ${s * 116} 72 Q ${s * 76} 80 ${s * 38} 92 Z`
					: `M ${s * 24} 100 Q ${s * 46} 96 ${s * 52} 78 Q ${s * 38} 86 ${s * 24} 92 Z`,
				{ tone: 'result', fill: 0.45, sw: 1.8 }
			);
	const pet = d.part('petal');
	if (pet)
		for (const s of [-1, 1])
			d.path(
				pet,
				insect
					? `M ${s * 32} 92 C ${s * 74} 76 ${s * 156} 6 ${s * 146} -70 Q ${s * 136} -92 ${s * 116} -80 C ${s * 84} -50 ${s * 56} 10 ${s * 26} 84 Z`
					: `M ${s * 26} 90 Q ${s * 46} 72 ${s * 42} 54 Q ${s * 32} 72 ${s * 22} 86 Z`,
				{ tone: insect ? pt : 'muted', fill: insect ? 0.3 : 0.2, sw: 2 }
			);
	const rec = d.part('receptacle');
	if (rec)
		d.path(rec, 'M -44 100 Q 0 84 44 100 Q 32 120 0 122 Q -32 120 -44 100 Z', {
			tone: 'result',
			fill: 0.3,
			sw: 2
		});
	if (insect) {
		const nec = d.part('nectary');
		if (nec)
			for (const s of [-1, 1])
				d.ellipse(nec, s * 30, 90, 7, 4.5, { tone: 'given', fill: 0.8, sw: 1.2 });
	}
	// Stamens: filament + anther, two each side.
	const stamens: [number, number, number, number][] = insect
		? [
				[26, 92, 66, -38],
				[16, 94, 42, -14]
			]
		: [
				[18, 94, 118, 112],
				[10, 96, 92, 124]
			];
	const fil = piece(d, e, 'filament', 'stamen');
	const ant = piece(d, e, 'anther', 'stamen');
	for (const [bx, by, ax, ay] of stamens)
		for (const s of [-1, 1]) {
			if (fil)
				d.path(
					fil,
					insect
						? `M ${s * bx} ${by} Q ${s * (ax - 4)} ${(by + ay) / 2 + 20} ${s * ax} ${ay + 16}`
						: `M ${s * bx} ${by} Q ${s * (ax - 30)} ${-20} ${s * ax} ${ay - 22}`,
					{ tone: 'given', fill: 0, sw: 2.2 }
				);
			if (ant) {
				d.ellipse(ant, s * ax, ay, 8.5, 16, { tone: 'given', fill: 0.6, sw: 1.8 });
				d.line(ant, s * ax, ay - 12, s * ax, ay + 12, { tone: 'given', sw: 1 });
			}
		}
	// Carpel: ovary with ovules, style and stigma.
	const ova = piece(d, e, 'ovary', 'carpel');
	if (ova) d.ellipse(ova, 0, 62, 30, 33, { tone: 'result', fill: 0.16, sw: 2.2 });
	const ovu = piece(d, e, 'ovule', 'carpel');
	if (ovu) {
		const spots = insect
			? [
					[-14, 46],
					[14, 46],
					[-14, 74],
					[14, 74]
				]
			: [[0, 62]];
		for (const [x, y] of spots) {
			d.ellipse(ovu, x!, y!, 6, 8.5, { tone: 'unknown', fill: 0.35, sw: 1.5 });
			d.line(ovu, x! + Math.sign(x!) * 6, y!, x! + Math.sign(x!) * 14, y!, {
				tone: 'unknown',
				sw: 1.2
			});
		}
	}
	const sty = piece(d, e, 'style', 'carpel');
	if (sty) d.path(sty, 'M -6 31 L -5 -72 L 5 -72 L 6 31', { tone: 'result', fill: 0.16, sw: 2 });
	const sti = piece(d, e, 'stigma', 'carpel');
	if (sti) {
		if (insect)
			d.path(sti, 'M -18 -72 Q -22 -94 0 -88 Q 22 -94 18 -72 Q 0 -66 -18 -72 Z', {
				tone: 'result',
				fill: 0.45,
				sw: 2
			});
		else
			for (const s of [-1, 1]) {
				d.path(sti, `M 0 -72 Q ${s * 24} -96 ${s * 52} -118`, { tone: 'result', fill: 0, sw: 2.4 });
				for (let k = 1; k <= 6; k++) {
					const t = k / 7;
					const x = s * (52 * t * t * 0.9 + 24 * 2 * t * (1 - t) * 0.5);
					const y = -72 + (-96 + 72) * 2 * t * (1 - t) + (-118 + 72) * t * t;
					d.line(sti, x, y, x - s * 10, y - 9, { tone: 'result', sw: 1.4 });
					d.line(sti, x, y, x + s * 8, y + 2, { tone: 'result', sw: 1.4 });
				}
			}
	}
	if (e.pollen) {
		const pol = d.part('pollen');
		if (pol) {
			for (const [, , ax, ay] of stamens)
				for (const s of [-1, 1])
					for (const [dx, dy] of [
						[-11, -8],
						[11, 2],
						[-10, 12],
						[9, -14]
					])
						d.circle(pol, s * ax + dx!, ay + dy!, 2.6, { tone: 'given', fill: 0.9, sw: 0.8 });
			d.circle(pol, -3, -82, 3.2, { tone: 'given', fill: 0.9, sw: 1 });
		}
	}
	const tube = Math.max(0, Math.min(1, e.pollenTube));
	if (tube > 0.01) {
		const pt2 = d.part('pollenTube');
		if (pt2) {
			const pts = polylinePart(TUBE, tube);
			d.circle(pt2, -3, -82, 3.4, { tone: 'given', fill: 0.9, sw: 1 });
			d.path(pt2, 'M ' + pts.join(' '), { tone: 'accent', fill: 0, sw: 2.4 });
		}
	}
}

const flowerCallouts = (e: FlowerEntity): Callout[] => {
	const insect = e.kind === 'insect';
	const list: Callout[] = [
		{ id: 'stigma', text: 'stigma', to: insect ? [-12, -82] : [-36, -106], at: [-190, -112] },
		{ id: 'style', text: 'style', to: [-4, -30], at: [-190, -40] },
		{ id: 'ovary', text: 'ovary', to: [-26, 50], at: [-190, 20] },
		{ id: 'ovule', text: 'ovule', to: insect ? [-14, 74] : [-4, 64], at: [-190, 64] },
		{ id: 'receptacle', text: 'receptacle', to: [-30, 108], at: [-190, 108] },
		{ id: 'stalk', text: 'flower stalk', to: [0, 140], at: [-190, 146] },
		{
			id: 'petal',
			text: 'petal',
			to: insect ? [118, -40] : [40, 62],
			at: [190, insect ? -100 : 30]
		},
		{
			id: 'anther',
			text: 'anther',
			to: insect ? [74, -40] : [126, 112],
			at: [190, insect ? -56 : 110]
		},
		{
			id: 'filament',
			text: 'filament',
			to: insect ? [62, 16] : [82, 36],
			at: [190, insect ? -14 : -10]
		},
		{ id: 'sepal', text: 'sepal', to: insect ? [92, 86] : [48, 82], at: [190, insect ? 84 : 70] },
		{ id: 'pollenTube', text: 'pollen tube', to: [-3, -20], at: [-190, -76] },
		{ id: 'pollen', text: 'pollen grains', to: [-14, -82], at: [-30, -140] }
	];
	if (insect) list.push({ id: 'nectary', text: 'nectary', to: [30, 92], at: [190, 120] });
	return [
		...list.filter(
			(c) =>
				(c.id !== 'pollenTube' || e.pollenTube > 0.01) &&
				(c.id !== 'pollen' || e.pollen) &&
				!(c.id === 'nectary' && e.pollenTube > 0.01)
		),
		...groupCallout(e, { id: 'carpel', text: 'carpel', to: [12, 0], at: [190, 176] }),
		...groupCallout(e, { id: 'stamen', text: 'stamen', to: [-50, 20], at: [-190, 176] })
	];
};

export const flowerDef = defineBio(flowerSchema, {
	extent: (e) =>
		e.kind === 'insect'
			? { x0: -146, y0: -100, x1: 146, y1: 152 }
			: { x0: -130, y0: -124, x1: 130, y1: 152 },
	draw: drawFlower,
	callouts: flowerCallouts,
	captionY: () => 172
});

/** A flower cut in half lengthways, centred on (x, y); about 290 × 250 at s = 1. */
export const flower = (
	x: number,
	y: number,
	kind: FlowerEntity['kind'] = 'insect',
	o: Opts<typeof flowerSchema> = {}
): FlowerEntity => flowerDef.make({ x, y, kind, ...o });

// ── plant ─────────────────────────────────────────────────────────────

export const PLANT_ARROWS = ['water', 'sugar', 'light', 'co2', 'o2'] as const;
export const PLANT_PARTS = [
	'flower',
	'leaves',
	'stem',
	'roots',
	'rootHairs',
	'soil',
	...PLANT_ARROWS
] as const;

export const plantSchema = z.object({
	type: z.literal('plant'),
	...base,
	/** Dicot (net-veined leaves, taproot) or monocot (strap leaves, fibrous roots). */
	kind: z.enum(['dicot', 'monocot']).default('dicot'),
	/** Draw the flower at the top of the stem. */
	flower: z.boolean().default(true),
	soil: z.boolean().default(true),
	petalTone: toneSchema.default('error'),
	/** Arrows: water up the xylem, sugar down the phloem, light, CO₂ in, O₂ out. */
	arrows: z.array(z.enum(PLANT_ARROWS)).default([]),
	/** Tween 0 → 1 to make the water and sugar arrows flow. */
	phase: z.number().default(0)
});
export type PlantEntity = z.output<typeof plantSchema>;

const SOIL = 70;
/** Dicot leaves: [node y, angle]. */
const DICOT_LEAVES: [number, number][] = [
	[22, -160],
	[-18, -22],
	[-60, -155],
	[-100, -26]
];

function flow(d: Draw, p: SVGElement, pts: number[], tone: 'blue' | 'given', phase: number) {
	const el = d.path(p, 'M ' + pts.join(' '), { tone, fill: 0, sw: 4, dash: '10 8', cap: 'butt' });
	el.setAttribute('stroke-dashoffset', String(-phase * 36));
	const n = pts.length;
	const ang = Math.atan2(pts[n - 1]! - pts[n - 3]!, pts[n - 2]! - pts[n - 4]!);
	p.append(
		arrowHead(
			pts[n - 2]! + Math.cos(ang) * 4,
			pts[n - 1]! + Math.sin(ang) * 4,
			ang,
			15,
			color(tone)
		)
	);
}

function drawPlant(d: Draw, e: PlantEntity) {
	const dicot = e.kind === 'dicot';
	if (e.soil) {
		const soil = d.part('soil');
		if (soil) {
			d.rect(soil, -170, SOIL, 340, 132, 6, { tone: 'accent', fill: 0.09, stroke: 'none' });
			d.line(soil, -170, SOIL, 170, SOIL, { tone: 'accent', sw: 2.4 });
			for (const [x, y] of [
				[-140, 100],
				[-96, 150],
				[120, 92],
				[140, 170],
				[-150, 186],
				[92, 186]
			])
				d.circle(soil, x!, y!, 3, { tone: 'accent', fill: 0.4, stroke: 'none' });
		}
	}
	const roots = d.part('roots');
	const hairs = d.part('rootHairs');
	const rootPaths: [number[], number][] = dicot
		? [
				[[0, SOIL, 2, 120, -2, 160, 0, 196], 5],
				[[0, 92, -30, 104, -56, 128], 2.6],
				[[0, 104, 34, 116, 62, 146], 2.6],
				[[0, 132, -26, 146, -40, 176], 2.2],
				[[0, 146, 28, 160, 38, 186], 2.2]
			]
		: [-70, -44, -20, 0, 20, 44, 70].map((dx, i) => [
				[0, SOIL - 4, dx * 0.4, SOIL + 40, dx, 150 + (i % 2) * 30],
				2.4
			]);
	for (const [pts, sw] of rootPaths) {
		if (roots)
			d.path(
				roots,
				`M ${pts[0]} ${pts[1]} ${pts.length === 8 ? 'C' : 'Q'} ${pts.slice(2).join(' ')}`,
				{
					tone: 'muted',
					fill: 0,
					sw
				}
			);
		if (hairs) {
			// Fine hairs near the tip of each root.
			const n = pts.length;
			const [tx, ty, px, py] = [pts[n - 2]!, pts[n - 1]!, pts[n - 4]!, pts[n - 3]!];
			const ang = Math.atan2(ty - py, tx - px);
			for (let k = 1; k <= 4; k++) {
				const f = 0.55 + k * 0.09;
				const x = px + (tx - px) * f;
				const y = py + (ty - py) * f;
				for (const s of [-1, 1])
					d.line(hairs, x, y, x + Math.cos(ang + s * 1.2) * 8, y + Math.sin(ang + s * 1.2) * 8, {
						tone: 'muted',
						sw: 1
					});
			}
		}
	}
	const stem = d.part('stem');
	const top = dicot ? -140 : -128;
	if (stem)
		d.path(stem, `M 0 ${SOIL} C 5 10 -5 -60 0 ${top}`, {
			tone: 'result',
			fill: 0,
			sw: dicot ? 7 : 5
		});
	const lv = d.part('leaves');
	if (lv) {
		if (dicot)
			for (const [y, rot] of DICOT_LEAVES) {
				const g = d.group(lv, { transform: `translate(0 ${y}) rotate(${rot})` });
				d.line(g, 0, 0, 12, 0, { tone: 'result', sw: 3 });
				const b = d.group(g, { transform: 'translate(12 0)' });
				d.path(b, leafPath(70, 22), { tone: 'result', fill: 0.3, sw: 2 });
				d.line(b, 0, 0, 66, 0, { tone: 'result', sw: 1.6 });
				leafVeins(d, b, 70, 22, 'reticulate', 1);
			}
		else
			for (const [s, reach, hgt] of [
				[-1, 130, -40],
				[1, 120, -70],
				[-1, 70, -110],
				[1, 150, 10]
			] as const) {
				const tip = [s * reach, hgt];
				const ctrl = [s * reach * 0.25, hgt - 70];
				d.path(
					lv,
					`M ${s * 3} ${SOIL - 6} Q ${ctrl[0]! - s * 12} ${ctrl[1]} ${tip[0]} ${tip[1]} Q ${ctrl[0]! + s * 12} ${ctrl[1]! + 14} ${s * 9} ${SOIL - 6} Z`,
					{ tone: 'result', fill: 0.3, sw: 2 }
				);
				d.path(lv, `M ${s * 6} ${SOIL - 6} Q ${ctrl[0]} ${ctrl[1]! + 7} ${tip[0]} ${tip[1]}`, {
					tone: 'result',
					fill: 0,
					sw: 1
				});
			}
	}
	if (e.flower) {
		const fl = d.part('flower');
		if (fl) {
			if (dicot) {
				for (let i = 0; i < 5; i++) {
					const a = (i / 5) * 360 - 90;
					const g = d.group(fl, { transform: `translate(0 ${top - 22}) rotate(${a})` });
					d.ellipse(g, 17, 0, 15, 8, { tone: e.petalTone, fill: 0.4, sw: 1.8 });
				}
				d.circle(fl, 0, top - 22, 8, { tone: 'given', fill: 0.8, sw: 1.6 });
				d.path(fl, `M -12 ${top + 2} Q 0 ${top - 6} 12 ${top + 2}`, {
					tone: 'result',
					fill: 0,
					sw: 3
				});
			} else
				for (let k = 0; k < 6; k++)
					for (const s of [-1, 1])
						d.ellipse(
							fl,
							s * 7,
							top - 8 - k * 9,
							5,
							7,
							{ tone: 'given', fill: 0.5, sw: 1.4 },
							s * 25
						);
		}
	}
	// Arrows.
	const on = new Set(e.arrows);
	if (on.has('water')) {
		const p = d.part('water');
		if (p)
			flow(d, p, dicot ? [18, 186, 18, 60, 16, -86] : [14, 180, 14, 60, 12, -80], 'blue', e.phase);
	}
	if (on.has('sugar')) {
		const p = d.part('sugar');
		if (p) flow(d, p, [-18, -86, -18, 60, -18, 176], 'given', e.phase);
	}
	if (on.has('light')) {
		const p = d.part('light');
		if (p)
			for (const [x0, y0, x1, y1] of [
				[-176, -196, -96, -112],
				[-130, -204, -52, -122]
			])
				d.arrow(p, [x0!, y0!, x1!, y1!], 'given', { sw: 3 });
	}
	if (on.has('co2')) {
		const p = d.part('co2');
		if (p) d.arrow(p, dicot ? [-200, -30, -66, -70] : [-200, -30, -84, -40], 'muted', { sw: 3 });
	}
	if (on.has('o2')) {
		const p = d.part('o2');
		if (p) d.arrow(p, dicot ? [62, -36, 196, -30] : [96, -20, 196, -30], 'teal', { sw: 3 });
	}
}

function plantText(d: Draw, e: PlantEntity) {
	const on = new Set(e.arrows);
	const t = (
		id: string,
		x: number,
		y: number,
		s: string,
		tone: 'blue' | 'given' | 'muted' | 'teal',
		anchor: 'start' | 'end' | 'middle'
	) => {
		if (on.has(id as (typeof PLANT_ARROWS)[number]) && d.visible(id))
			d.text(x, y, s, { tone, strong: true, anchor });
	};
	t('water', 30, 196, 'water', 'blue', 'start');
	t('sugar', -30, 186, 'sugar', 'given', 'end');
	t('light', -186, -210, 'light', 'given', 'middle');
	t('co2', -206, -30, 'CO₂', 'muted', 'end');
	t('o2', 204, -30, 'O₂', 'teal', 'start');
}

const plantCallouts = (e: PlantEntity): Callout[] => {
	const dicot = e.kind === 'dicot';
	const list: Callout[] = [
		{ id: 'flower', text: 'flower', to: dicot ? [14, -170] : [8, -170], at: [150, -186] },
		{
			id: 'leaves',
			text: 'leaf',
			to: dicot ? [40, -121] : [-80, -36],
			at: dicot ? [150, -130] : [-150, -110]
		},
		{ id: 'stem', text: 'stem', to: [2, 30], at: [150, 26] },
		{
			id: 'roots',
			text: dicot ? 'roots' : 'fibrous roots',
			to: dicot ? [30, 114] : [44, 150],
			at: [150, 120]
		},
		{ id: 'rootHairs', text: 'root hairs', to: dicot ? [-48, 120] : [-62, 150], at: [-150, 150] },
		{ id: 'soil', text: 'soil', to: [-130, 84], at: [-150, 50] }
	];
	return list.filter((c) => (c.id !== 'flower' || e.flower) && (c.id !== 'soil' || e.soil));
};

export const plantDef = defineBio(plantSchema, {
	extent: (e) => {
		const on = new Set(e.arrows);
		return {
			x0: on.has('co2') ? -240 : on.has('light') ? -200 : e.soil ? -170 : -140,
			y0: on.has('light') ? -218 : -186,
			x1: on.has('o2') ? 230 : e.soil ? 170 : 150,
			y1: on.has('water') || on.has('sugar') ? 204 : 202
		};
	},
	draw: (d, e) => {
		drawPlant(d, e);
		plantText(d, e);
	},
	callouts: plantCallouts,
	captionY: () => 220
});

/** A whole flowering plant standing on the soil line; about 340 × 390 at s = 1 (try s: 0.9). */
export const plant = (
	x: number,
	y: number,
	kind: PlantEntity['kind'] = 'dicot',
	o: Opts<typeof plantSchema> = {}
): PlantEntity => plantDef.make({ x, y, kind, ...o });

// ── seed ──────────────────────────────────────────────────────────────

export const SEED_PARTS = [
	'testa',
	'cotyledon',
	'endosperm',
	'plumule',
	'radicle',
	'hilum',
	'micropyle',
	'shoot',
	'leaves',
	'rootHairs',
	'soil'
] as const;

export const seedSchema = z.object({
	type: z.literal('seed'),
	...base,
	/** A bean/pea (two cotyledons, food in them) or a maize grain (endosperm, one cotyledon). */
	kind: z.enum(['dicot', 'monocot']).default('dicot'),
	/** 0 seed · 1 radicle out · 2 root with hairs, shoot hooked · 3 seedling with leaves. Tweens. */
	stage: z.number().default(0),
	/** Soil around the seed once it germinates (stage > 0). */
	soil: z.boolean().default(true)
});
export type SeedEntity = z.output<typeof seedSchema>;

const SURFACE = -40;

/** Lengths of the growing parts at a stage. */
const growth = (stage: number) => ({
	root: 110 * grow(stage, 0.3, 2.4),
	hairs: grow(stage, 1.3, 2),
	laterals: grow(stage, 2.2, 3),
	shoot: 175 * grow(stage, 1.1, 3),
	hook: 1 - grow(stage, 2, 2.6),
	leaves: grow(stage, 2.2, 3),
	used: grow(stage, 1, 3)
});

const DICOT_SEED = (k = 1) =>
	`M ${-70 * k} ${30} C ${-70 * k} ${30 - 40 * k} ${70 * k} ${30 - 40 * k} ${70 * k} 30 C ${70 * k} ${30 + 40 * k} ${40 * k} ${30 + 50 * k} ${18 * k} ${30 + 40 * k} Q 0 ${30 + 32 * k} ${-18 * k} ${30 + 40 * k} C ${-40 * k} ${30 + 50 * k} ${-70 * k} ${30 + 40 * k} ${-70 * k} 30 Z`;
const MAIZE = (k = 1) =>
	`M ${-55 * k} ${35 - 40 * k} Q 0 ${35 - 70 * k} ${55 * k} ${35 - 40 * k} Q ${60 * k} ${35 + 5 * k} ${20 * k} ${35 + 50 * k} Q 0 ${35 + 60 * k} ${-20 * k} ${35 + 50 * k} Q ${-60 * k} ${35 + 5 * k} ${-55 * k} ${35 - 40 * k} Z`;

/** Root start and shoot start for each kind (local). */
const SEED_AXIS = {
	dicot: { root: [-20, 62], shoot: [-6, 26] },
	monocot: { root: [-12, 84], shoot: [-30, 2] }
} as const;

function drawSeed(d: Draw, e: SeedEntity) {
	const g = growth(e.stage);
	const dicot = e.kind === 'dicot';
	const ax = SEED_AXIS[e.kind];
	const sprouting = e.stage > 0.05;
	if (e.soil && sprouting) {
		const soil = d.part('soil');
		if (soil) {
			d.rect(soil, -170, SURFACE, 340, 240, 6, { tone: 'accent', fill: 0.09, stroke: 'none' });
			d.line(soil, -170, SURFACE, 170, SURFACE, { tone: 'accent', sw: 2.4 });
		}
	}
	// Root (the radicle growing out), with hairs and side roots.
	const rad = d.part('radicle');
	const [rx, ry] = ax.root;
	const rootEnd: [number, number] = [rx - 10 * (g.root / 110), ry + 16 + g.root];
	if (rad) {
		if (dicot) d.path(rad, `M -10 44 Q -18 52 ${rx} ${ry}`, { tone: 'muted', fill: 0, sw: 5 });
		else d.path(rad, `M -18 62 Q -14 76 ${rx} ${ry}`, { tone: 'muted', fill: 0, sw: 5 });
		if (g.root > 0.5)
			d.path(
				rad,
				`M ${rx} ${ry} Q ${rx - 3} ${ry + 16 + g.root * 0.5} ${rootEnd[0]} ${rootEnd[1]}`,
				{
					tone: 'muted',
					fill: 0,
					sw: 4.5
				}
			);
		if (g.laterals > 0)
			for (const [f, s] of [
				[0.35, -1],
				[0.5, 1],
				[0.65, -1]
			] as const) {
				const y = ry + 16 + g.root * f;
				const x = rx - 10 * f * (g.root / 110);
				d.path(
					rad,
					`M ${x} ${y} q ${s * 18 * g.laterals} ${6 * g.laterals} ${s * 34 * g.laterals} ${22 * g.laterals}`,
					{
						tone: 'muted',
						fill: 0,
						sw: 2.4
					}
				);
			}
		if (!dicot && g.laterals > 0)
			for (const s of [-1, 1])
				d.path(
					rad,
					`M -20 60 q ${s * 30 * g.laterals} ${40 * g.laterals} ${s * 46 * g.laterals} ${100 * g.laterals}`,
					{
						tone: 'muted',
						fill: 0,
						sw: 2.6
					}
				);
	}
	if (g.hairs > 0) {
		const rh = d.part('rootHairs');
		if (rh)
			for (let k = 0; k < 9; k++) {
				const f = 0.35 + k * 0.06;
				const y = ry + 16 + g.root * f;
				const x = rx - 10 * f * (g.root / 110);
				for (const s of [-1, 1])
					d.line(rh, x + s * 2.5, y, x + s * (2.5 + 10 * g.hairs), y + 4, { tone: 'muted', sw: 1 });
			}
	}
	// Shoot: grows up from the plumule, hooked until it straightens.
	const shootTop: [number, number] = [ax.shoot[0], ax.shoot[1] - g.shoot];
	if (g.shoot > 0.5) {
		const sh = d.part('shoot');
		if (sh) {
			const [sx, sy] = ax.shoot;
			let path = `M ${sx} ${sy} L ${shootTop[0]} ${shootTop[1]}`;
			if (dicot && g.hook > 0)
				path += ` q 0 ${-14 * g.hook} ${10 * g.hook} ${-12 * g.hook} q ${8 * g.hook} ${4 * g.hook} ${6 * g.hook} ${12 * g.hook}`;
			d.path(sh, path, { tone: 'result', fill: 0, sw: dicot ? 5 : 7 });
			if (!dicot)
				d.path(sh, `M ${sx} ${sy} L ${shootTop[0]} ${shootTop[1]} l 0 -6`, {
					tone: 'result',
					fill: 0,
					sw: 3
				});
		}
	}
	if (g.leaves > 0) {
		const lv = d.part('leaves');
		if (lv) {
			const [tx, ty] = shootTop;
			if (dicot)
				for (const rot of [-150, -30]) {
					const gg = d.group(lv, { transform: `translate(${tx} ${ty}) rotate(${rot})` });
					d.path(gg, leafPath(46 * g.leaves, 15 * g.leaves), {
						tone: 'result',
						fill: 0.35,
						sw: 1.8
					});
					d.line(gg, 0, 0, 42 * g.leaves, 0, { tone: 'result', sw: 1.2 });
				}
			else
				// The first leaf unrolls out of the coleoptile; a second follows.
				for (const [s, k] of [
					[-1, 1],
					[1, 0.6]
				] as const) {
					const L = g.leaves * k;
					d.path(
						lv,
						`M ${tx} ${ty + 10} Q ${tx + s * 8 * L} ${ty - 50 * L} ${tx + s * 56 * L} ${ty - 40 * L} Q ${tx + s * 14 * L} ${ty - 34 * L} ${tx} ${ty + 18}`,
						{ tone: 'result', fill: 0.35, sw: 1.8 }
					);
				}
		}
	}
	// The seed itself (a section).
	const k = 1 - 0.3 * g.used;
	const testa = d.part('testa');
	if (testa) d.path(testa, dicot ? DICOT_SEED() : MAIZE(), { tone: 'accent', fill: 0.06, sw: 3.5 });
	if (dicot) {
		const cot = d.part('cotyledon');
		if (cot) d.path(cot, DICOT_SEED(0.88 * k), { tone: 'given', fill: 0.32, sw: 1.8 });
		const hil = d.part('hilum');
		if (hil) d.ellipse(hil, 0, 64, 10, 3.6, { tone: 'accent', fill: 0.7, sw: 1.2 });
		const mic = d.part('micropyle');
		if (mic) d.circle(mic, -17, 68.5, 2.4, { tone: 'ink', fill: 1, stroke: 'none' });
	} else {
		const end = d.part('endosperm');
		if (end) {
			// The endosperm shrinks towards its far corner as the food is used.
			const gg = d.group(end, { transform: `translate(30 20) scale(${k}) translate(-30 -20)` });
			d.path(gg, 'M -34 3 Q 0 -27 49 -1 Q 54 39 18 80 Q 6 86 -2 84 Q -2 60 -8 32 Q -16 8 -34 3 Z', {
				tone: 'given',
				fill: 0.32,
				sw: 1.6
			});
		}
		const cot = d.part('cotyledon');
		if (cot)
			d.path(cot, 'M -40 -6 Q -50 46 -14 84 Q -2 60 -10 30 Q -14 6 -40 -6 Z', {
				tone: 'teal',
				fill: 0.22,
				sw: 1.6
			});
	}
	const plu = d.part('plumule');
	if (plu) {
		if (dicot)
			for (const s of [-1, 1])
				d.path(plu, `M -8 42 q ${s * 8} -6 ${s * 4} -16 q ${-s * 8} 4 ${-s * 4} 16 Z`, {
					tone: 'result',
					fill: 0.5,
					sw: 1.4
				});
		else
			d.path(plu, 'M -30 34 L -32 6 Q -30 -2 -27 6 L -26 34 Z', {
				tone: 'result',
				fill: 0.4,
				sw: 1.4
			});
	}
}

const seedCallouts = (e: SeedEntity): Callout[] => {
	const g = growth(e.stage);
	const dicot = e.kind === 'dicot';
	const ax = SEED_AXIS[e.kind];
	const top: [number, number] = [ax.shoot[0], ax.shoot[1] - g.shoot];
	const rootMid: [number, number] = [ax.root[0] - 4, ax.root[1] + 16 + g.root * 0.25];
	const list: Callout[] = dicot
		? [
				{ id: 'testa', text: 'seed coat (testa)', to: [-56, 6], at: [-180, -10] },
				{ id: 'cotyledon', text: 'cotyledon (food store)', to: [-40, 26], at: [-180, 30] },
				{ id: 'micropyle', text: 'micropyle', to: [-17, 69], at: [-180, 72] },
				{ id: 'plumule', text: 'plumule', to: [-4, 30], at: [180, 20] },
				{ id: 'hilum', text: 'hilum', to: [8, 64], at: [180, 76] }
			]
		: [
				{ id: 'testa', text: 'fruit wall + seed coat', to: [-46, -6], at: [-180, -10] },
				{ id: 'cotyledon', text: 'cotyledon', to: [-38, 30], at: [-180, 40] },
				{ id: 'endosperm', text: 'endosperm (food store)', to: [24, 20], at: [180, 20] },
				{ id: 'plumule', text: 'plumule', to: [-28, 24], at: [180, 60] }
			];
	list.push({
		id: 'radicle',
		text: g.root > 20 ? 'root (radicle)' : 'radicle',
		to: g.root > 20 ? rootMid : [ax.root[0], ax.root[1] - 2],
		at: [-180, 130]
	});
	if (g.shoot > 30)
		list.push({
			id: 'shoot',
			text: dicot ? 'shoot' : 'shoot (coleoptile)',
			to: [top[0], top[1] + 30],
			at: [180, -90]
		});
	if (g.leaves > 0.3)
		list.push({
			id: 'leaves',
			text: dicot ? 'first leaves' : 'first leaf',
			to: dicot ? [top[0] + 30, top[1] - 12] : [top[0] - 30, top[1] - 30],
			at: [180, -170]
		});
	if (g.hairs > 0.3)
		list.push({
			id: 'rootHairs',
			text: 'root hairs',
			to: [ax.root[0] + 4, ax.root[1] + 16 + g.root * 0.6],
			at: [180, 150]
		});
	if (e.soil && e.stage > 0.05)
		list.push({ id: 'soil', text: 'soil surface', to: [-140, SURFACE], at: [-180, -70] });
	return list;
};

export const seedDef = defineBio(seedSchema, {
	extent: (e) => {
		const g = growth(e.stage);
		const sprout = e.stage > 0.05;
		const soil = e.soil && sprout;
		const ax = SEED_AXIS[e.kind];
		return {
			x0: soil ? -170 : -72,
			y0: Math.min(soil ? SURFACE : -12, ax.shoot[1] - g.shoot - 44 * g.leaves - 4),
			x1: soil ? 170 : e.kind === 'dicot' ? 72 : 62,
			y1: Math.max(soil ? 200 : 96, ax.root[1] + 16 + g.root + 2)
		};
	},
	draw: drawSeed,
	callouts: seedCallouts,
	captionY: (e) =>
		e.soil && e.stage > 0.05
			? 216
			: Math.max(112, SEED_AXIS[e.kind].root[1] + 16 + growth(e.stage).root + 22)
});

/** A seed in section, germinating as `stage` goes 0 → 3 (tweens). The seed sits at (x, y + 35). */
export const seed = (
	x: number,
	y: number,
	kind: SeedEntity['kind'] = 'dicot',
	o: Opts<typeof seedSchema> = {}
): SeedEntity => seedDef.make({ x, y, kind, ...o });
