import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 04, seed-dispersal.
 * Facts (NCERT Class 7 and Class 12; Raven): seeds that land under the
 * parent compete with it and with each other for light, water and minerals;
 * seed-eaters and diseases also gather near the parent. Wind: silky hairs on
 * Calotropis (aak, madar) seeds; papery wings on drumstick (moringa) seeds.
 * Water: the coconut's fibrous, air-filled husk (mesocarp) floats and its
 * skin keeps sea water out. Animals: fleshy fruits eaten, seeds passed out
 * in droppings (fig, peepal and banyan seeds dropped by birds sprout on walls
 * and trees); hooked or sticky fruits ride on fur and clothes (Xanthium,
 * chirchita / Achyranthes). Velcro: George de Mestral, burdock burrs, 1940s.
 * Bursting fruits: balsam, castor. Coconuts: spread both by ocean drift and
 * by people carrying them on voyages (genetic studies, e.g. Gunn et al.
 * 2011).
 * Distances in step 8 are rough orders of magnitude for each method, said
 * as such in the text; single seeds can go further.
 *
 * Built from generic shapes: islands and palms, trees, the wind-borne seeds,
 * the floating coconut, the burr, the bursting pod and the distance scale.
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

function blade(x0: number, y0: number, x1: number, y1: number, w: number): number[] {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	const nx = -dy / len;
	const ny = dx / len;
	const side: number[][] = [];
	for (let i = 0; i <= 8; i++) {
		const t = i / 8;
		side.push([x0 + dx * t, y0 + dy * t, w * Math.sin(Math.PI * t) * (1 - 0.3 * t)]);
	}
	const pts: number[] = [];
	for (const [x, y, h] of side) pts.push(Math.round(x! + nx * h!), Math.round(y! + ny * h!));
	for (const [x, y, h] of [...side].reverse())
		pts.push(Math.round(x! - nx * h!), Math.round(y! - ny * h!));
	return pts;
}

/** A coconut palm with its trunk base at (x, y), `h` tall. */
function palm(id: string, x: number, y: number, h: number): Entities {
	const out: Entities = {
		[`${id}T`]: segment(x, y, x + 10, y - h, { tone: 'accent', width: 6 })
	};
	const tx = x + 10;
	const ty = y - h;
	[
		[-60, 20],
		[-45, -25],
		[0, -40],
		[45, -25],
		[60, 20]
	].forEach(([dx, dy], i) => {
		out[`${id}F${i}`] = polygon(blade(tx, ty, tx + dx!, ty + dy!, 9), {
			tone: 'result',
			fill: 0.4,
			width: 1.5
		});
	});
	out[`${id}N`] = circle(tx - 6, ty + 8, 6, { tone: 'given', filled: true });
	return out;
}

/** A broad tree: trunk from (x, ground) and a round crown. */
function tree(id: string, x: number, ground: number, r: number): Entities {
	return {
		[`${id}T`]: rect(x - 9, ground - r - 40, 18, r + 40, { tone: 'accent', fill: 0.4, width: 2 }),
		[`${id}C`]: polygon(ell(x, ground - r - 60, r, r * 0.75, 24), {
			tone: 'result',
			fill: 0.3,
			width: 2
		})
	};
}

/** A seedling at (x, ground) of height h. */
function sprout(
	id: string,
	x: number,
	ground: number,
	h: number,
	tone: 'result' | 'muted' = 'result'
): Entities {
	return {
		[`${id}S`]: segment(x, ground, x, ground - h, { tone, width: 2.5 }),
		[`${id}L`]: polygon(blade(x, ground - h, x - h * 0.5, ground - h * 1.2, h * 0.15), {
			tone,
			fill: 0.4,
			width: 1.2
		}),
		[`${id}R`]: polygon(blade(x, ground - h, x + h * 0.5, ground - h * 1.2, h * 0.15), {
			tone,
			fill: 0.4,
			width: 1.2
		})
	};
}

// ── Step 1: coconuts on every tropical shore ────────────────────────────────
function islands(withBoat: boolean): Entities {
	const out: Entities = {
		sea: rect(20, 250, 760, 170, { tone: 'blue', fill: 0.12, width: 0 }),
		wave: segment(20, 250, 780, 250, { tone: 'blue', width: 2 }),
		isl1: polygon([40, 252, 70, 225, 170, 215, 230, 252], { tone: 'given', fill: 0.5, width: 2 }),
		isl2: polygon([560, 252, 600, 222, 700, 218, 760, 252], { tone: 'given', fill: 0.5, width: 2 }),
		...palm('p1', 120, 220, 110),
		...palm('p2', 650, 220, 110),
		nut: circle(400, 262, 12, { tone: 'accent', filled: true }),
		path: segment(230, 270, 380, 266, { tone: 'muted', width: 2, dashed: true }),
		path2: segment(420, 266, 555, 270, { tone: 'muted', width: 2, dashed: true, arrow: 'end' })
	};
	if (withBoat) {
		out.boat = polygon([330, 330, 470, 330, 450, 360, 350, 360], {
			tone: 'accent',
			fill: 0.4,
			width: 2
		});
		out.mast = segment(400, 330, 400, 280, { tone: 'accent', width: 3 });
		out.sail = polygon([403, 284, 403, 325, 445, 325], { tone: 'muted', fill: 0.3, width: 1.5 });
		out.c1 = circle(360, 322, 7, { tone: 'accent', filled: true });
		out.c2 = circle(376, 322, 7, { tone: 'accent', filled: true });
		out.boatT = text(400, 395, 'and people carried them on voyages', { size: 16 });
		out.driftT = text(400, 225, 'coconuts can drift and sprout on new shores', { size: 15 });
	} else out.q = text(400, 180, '?', { size: 48, tone: 'unknown' });
	return out;
}

// ── Step 2: why leave home ──────────────────────────────────────────────────
function whyLeave(): Entities {
	const g = 370;
	const out: Entities = {
		ground: segment(20, g, 780, g, { tone: 'accent', width: 2.5 }),
		shade: polygon([90, g, 330, g, 290, g - 8, 130, g - 8], {
			tone: 'muted',
			fill: 0.35,
			width: 0
		}),
		...tree('t', 210, g, 110),
		sun: circle(720, 60, 26, { tone: 'given', filled: true }),
		t1: text(210, 405, 'under the parent: shade, crowding', { size: 15 }),
		t2: text(600, 405, 'further away: light and room', { size: 15 })
	};
	[140, 160, 180, 240, 260, 280].forEach((x, i) =>
		Object.assign(out, sprout(`u${i}`, x, g, 18, 'muted'))
	);
	[520, 600, 690].forEach((x, i) => Object.assign(out, sprout(`f${i}`, x, g, 60)));
	return out;
}

// ── Step 3: wind ────────────────────────────────────────────────────────────
function windSeeds(): Entities {
	const out: Entities = {
		cSeed: polygon(ell(220, 300, 14, 9), { tone: 'accent', fill: 0.6, width: 1.5 }),
		cT: text(220, 345, 'Calotropis (aak): silky hairs', { size: 15 }),
		mSeed: circle(580, 250, 14, { tone: 'accent', filled: true }),
		mT: text(580, 345, 'drumstick (moringa): papery wings', { size: 15 })
	};
	for (let k = 0; k < 11; k++) {
		const a = ((-160 + 14 * k) * Math.PI) / 180;
		out[`h${k}`] = segment(220, 290, 220 + 130 * Math.cos(a), 290 + 130 * Math.sin(a) * 0.9, {
			tone: 'muted',
			width: 1
		});
	}
	for (let k = 0; k < 3; k++) {
		const a = ((-90 + 120 * k) * Math.PI) / 180;
		out[`w${k}`] = polygon(
			blade(
				580 + 14 * Math.cos(a),
				250 + 14 * Math.sin(a),
				580 + 70 * Math.cos(a),
				250 + 70 * Math.sin(a),
				22
			),
			{
				tone: 'given',
				fill: 0.2,
				width: 1.5
			}
		);
	}
	[60, 95].forEach((y, i) => {
		out[`wind${i}`] = segment(400, y, 720, y, { tone: 'muted', width: 2, arrow: 'end' });
	});
	out.windT = text(390, 78, 'wind', { size: 16, anchor: 'end', tone: 'muted' });
	out.note = text(
		400,
		400,
		'Light seeds with a large surface fall slowly, so the wind carries them further',
		{ size: 15, tone: 'accent' }
	);
	return out;
}

// ── Step 4: water ───────────────────────────────────────────────────────────
function floating(): Entities {
	return {
		sea: rect(20, 230, 760, 190, { tone: 'blue', fill: 0.12, width: 0 }),
		surface: segment(20, 230, 780, 230, { tone: 'blue', width: 2 }),
		husk: polygon(ell(250, 225, 110, 80, 32), { tone: 'given', fill: 0.3, width: 3 }),
		shell: polygon(ell(255, 228, 55, 45, 24), { tone: 'accent', fill: 0.4, width: 3 }),
		kernel: polygon(ell(255, 228, 46, 36, 24), { tone: 'muted', fill: 0.05, width: 2 }),
		a1: circle(180, 205, 4, { tone: 'muted' }),
		a2: circle(195, 255, 4, { tone: 'muted' }),
		a3: circle(310, 178, 4, { tone: 'muted' }),
		a4: circle(330, 255, 4, { tone: 'muted' }),
		lSkin: segment(338, 173, 442, 110, { tone: 'muted', width: 1.2 }),
		tSkin: text(450, 110, 'smooth skin keeps sea water out', { size: 15, anchor: 'start' }),
		lHusk: segment(330, 200, 442, 170, { tone: 'muted', width: 1.2 }),
		tHusk: text(450, 170, 'husk: fibres full of air, so it floats', {
			size: 15,
			anchor: 'start',
			tone: 'given'
		}),
		lSeed: segment(290, 240, 442, 300, { tone: 'muted', width: 1.2 }),
		tSeed: text(450, 300, 'seed inside the shell, with its', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		}),
		tSeed2: text(450, 322, 'own food and water', { size: 15, anchor: 'start', bold: false }),
		cap: text(250, 400, 'a coconut afloat, cut open (simplified)', { size: 15, bold: false })
	};
}

// ── Step 5: eaten and dropped ───────────────────────────────────────────────
function eaten(): Entities {
	const g = 380;
	const out: Entities = {
		ground: segment(20, g, 780, g, { tone: 'accent', width: 2.5 }),
		...tree('t', 140, g, 90),
		bird: animal(400, 120, 'bird', { s: 0.6 }),
		path: segment(470, 150, 600, 230, { tone: 'muted', width: 2, dashed: true, arrow: 'end' }),
		wall: rect(600, 250, 150, 130, { tone: 'error', fill: 0.15, width: 2 }),
		...sprout('p', 660, 250, 34),
		wallT: text(650, 410, 'a peepal sprouting on a wall', { size: 15 }),
		treeT: text(140, 410, 'a fig tree in fruit', { size: 15 }),
		note: text(400, 60, 'Fruit eaten here, seed dropped far away', { size: 17, tone: 'accent' })
	};
	[
		[110, 180],
		[150, 160],
		[180, 200],
		[120, 220],
		[165, 235]
	].forEach(([x, y], i) => {
		out[`fr${i}`] = circle(x!, y!, 7, { tone: 'unknown', filled: true });
	});
	return out;
}

// ── Step 6: hitch-hikers ────────────────────────────────────────────────────
function burrs(): Entities {
	const out: Entities = {
		cow: animal(200, 230, 'cow', { s: 1.1 }),
		b1: circle(150, 250, 6, { tone: 'given', filled: true }),
		b2: circle(250, 270, 6, { tone: 'given', filled: true }),
		b3: circle(120, 290, 6, { tone: 'given', filled: true }),
		zoom: circle(580, 210, 110, { tone: 'ink' }),
		burr: polygon(ell(580, 210, 45, 32, 24), { tone: 'given', fill: 0.4, width: 2.5 }),
		cap: text(580, 360, 'a burr, magnified: hooked spines', { size: 15, bold: false }),
		velcro: text(400, 410, 'Burrs stuck to a dog’s fur gave an engineer the idea for Velcro', {
			size: 15,
			tone: 'accent'
		})
	};
	for (let k = 0; k < 12; k++) {
		const a = (k / 12) * Math.PI * 2;
		const x0 = 580 + 45 * Math.cos(a);
		const y0 = 210 + 32 * Math.sin(a);
		const x1 = 580 + 70 * Math.cos(a);
		const y1 = 210 + 55 * Math.sin(a);
		out[`sp${k}`] = segment(x0, y0, x1, y1, { tone: 'given', width: 2 });
		out[`hk${k}`] = segment(x1, y1, x1 - 8 * Math.sin(a), y1 + 8 * Math.cos(a), {
			tone: 'given',
			width: 2
		});
	}
	return out;
}

// ── Step 7: bursting pods ───────────────────────────────────────────────────
function bursting(): Entities {
	const out: Entities = {
		closed: polygon(ell(170, 230, 28, 70, 24), { tone: 'result', fill: 0.35, width: 2.5 }),
		cT: text(170, 345, 'ripe balsam pod', { size: 15 }),
		arrow: segment(240, 230, 320, 230, { tone: 'muted', width: 2.5, arrow: 'end' }),
		v1: polygon([470, 300, 440, 250, 420, 210, 430, 180, 455, 190, 450, 230, 478, 290], {
			tone: 'result',
			fill: 0.35,
			width: 2
		}),
		v2: polygon([490, 300, 520, 250, 545, 220, 540, 190, 515, 195, 515, 235, 482, 290], {
			tone: 'result',
			fill: 0.35,
			width: 2
		}),
		v3: polygon([480, 300, 470, 240, 480, 175, 492, 240], { tone: 'result', fill: 0.35, width: 2 }),
		bT: text(480, 345, 'touched: the walls coil and fling seeds', { size: 15 }),
		note: text(400, 405, 'Balsam and castor fruits burst open and throw their seeds', {
			size: 16,
			tone: 'accent'
		})
	};
	[
		[380, 150, 340, 110],
		[440, 130, 420, 80],
		[540, 130, 580, 90],
		[600, 190, 660, 170],
		[610, 260, 680, 270]
	].forEach(([x, y, x2, y2], i) => {
		out[`sd${i}`] = circle(x!, y!, 6, { tone: 'accent', filled: true });
		out[`fl${i}`] = segment(x!, y!, x2!, y2!, { tone: 'muted', width: 1.5, arrow: 'end' });
	});
	return out;
}

// ── Step 8: how far? ────────────────────────────────────────────────────────
type Way = 'burst' | 'wind' | 'animal' | 'water';
const WAYS: Record<
	Way,
	{
		lo: number;
		hi: number;
		tone: 'result' | 'muted' | 'unknown' | 'blue';
		reach: string;
		text: string;
	}
> = {
	burst: { lo: 0, hi: 0.7, tone: 'result', reach: 'metres', text: 'bursting pods: about 1 to 5 m' },
	wind: {
		lo: 0.5,
		hi: 2.7,
		tone: 'muted',
		reach: 'up to hundreds of m',
		text: 'wind: a few metres to hundreds of metres'
	},
	animal: {
		lo: 1,
		hi: 3.7,
		tone: 'unknown',
		reach: 'up to kilometres',
		text: 'animals: tens of metres to several km'
	},
	water: {
		lo: 4,
		hi: 6.7,
		tone: 'blue',
		reach: 'across oceans',
		text: 'ocean drift: tens to thousands of km'
	}
};
const X0 = 110;
const DEC = 88;
const TICKS = ['1 m', '10 m', '100 m', '1 km', '10 km', '100 km', '1000 km', '10 000 km'];

function howFar(way: Way) {
	const w = WAYS[way];
	const out: Entities = {
		axis: segment(X0, 300, X0 + DEC * 7, 300, { tone: 'ink', width: 2 }),
		plant: segment(60, 300, 60, 240, { tone: 'result', width: 4 }),
		plantL: polygon(ell(60, 228, 22, 16), { tone: 'result', fill: 0.4, width: 2 }),
		band: rect(X0 + DEC * w.lo, 250, DEC * (w.hi - w.lo), 34, {
			tone: w.tone,
			fill: 0.35,
			width: 2
		}),
		bandT: text(400, 190, w.text, { size: 18, tone: w.tone }),
		note: text(400, 400, 'Rough, typical ranges; each step on the scale is 10 times further', {
			size: 15,
			bold: false
		})
	};
	TICKS.forEach((t, i) => {
		const x = X0 + DEC * i;
		out[`tk${i}`] = segment(x, 300, x, 310, { tone: 'ink', width: 2 });
		out[`tl${i}`] = text(x, 332, t, { size: 14, bold: false });
	});
	return { scene: { entities: out }, metrics: { reach: w.reach } };
}

const lesson: LessonInput = {
	id: 'seed-dispersal',
	title: 'Seed dispersal: how a rooted plant travels',
	summary:
		'A plant cannot walk, yet coconut palms grow on beaches all round the tropics. See why seeds need to leave home, and how wind, water, animals and bursting pods carry them away.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['fruits'],
	metrics: [{ key: 'reach', label: 'Typical reach' }],
	goals: [
		{ text: 'Explain why seeds are better off away from the parent', step: 2 },
		{ text: 'Match fruit and seed features to wind, water, animals or bursting', step: 7 },
		{ text: 'Compare how far each method usually carries seeds', step: 8 }
	],
	steps: [
		{
			short: 'Coconut islands',
			chapter: 'problem',
			title: 'How did coconuts get everywhere?',
			body: [
				'Coconut palms line beaches on tropical coasts and islands all round the world, including tiny islands far out at sea.',
				'A palm cannot walk, and its roots hold it in one place for life. <b>How did coconuts get to all those shores?</b>'
			],
			changes: ['+ two islands with palms', '+ a coconut out at sea, and a “?”'],
			metrics: { reach: '?' },
			scene: { entities: islands(false) }
		},
		{
			short: 'Why leave',
			chapter: 'explore',
			title: 'Why seeds should not stay home',
			body: [
				'Seeds that drop straight under their parent land in its shade. There they compete with the parent and with each other for light, water and minerals, and most die young.',
				'Seed-eating animals and plant diseases also gather where a parent stands. Seeds that travel can reach light, room and new places to live. Spreading seeds away from the parent is called <b>seed dispersal</b>.'
			],
			changes: [
				'− sea',
				'+ a parent tree with crowded, pale seedlings in its shade',
				'+ healthy seedlings further away'
			],
			scene: { entities: whyLeave() }
		},
		{
			short: 'Wind',
			chapter: 'explore',
			title: 'Carried by the wind',
			body: [
				'Wind-dispersed seeds are small and light, with something that slows their fall. The seeds of <i>Calotropis</i> (aak, madar), the roadside shrub, have a tuft of silky hairs. Drumstick (moringa) seeds have three papery wings.',
				'The slower a seed falls, the longer the wind has to push it sideways, so the further it lands from the parent.'
			],
			changes: [
				'− trees',
				'+ a Calotropis seed with silky hairs',
				'+ a winged drumstick seed',
				'+ wind arrows'
			],
			metrics: { reach: '?' },
			scene: { entities: windSeeds() }
		},
		{
			short: 'Water',
			chapter: 'explore',
			title: 'Carried by water',
			body: [
				'A coconut is built to float. Its thick husk is fibre full of air, and its smooth outer skin keeps sea water out. Inside the hard shell, the seed carries its own food and water.',
				'A coconut that falls into the sea can drift for weeks, even months, and still sprout when it washes up on a beach.'
			],
			changes: ['− wind seeds', '+ a coconut floating, cut open and labelled'],
			scene: { entities: floating() }
		},
		{
			short: 'Eaten',
			chapter: 'explore',
			title: 'Eaten and dropped',
			body: [
				'Many fruits are a meal with seeds inside. A bird eats figs, flies off, and some time later drops the seeds, often unharmed, in its droppings far from the tree.',
				'That is why you see peepal and banyan saplings growing out of walls, roofs and other trees. Guava and many berries are spread by animals in the same way.'
			],
			changes: [
				'− coconut',
				'+ a fig tree in fruit',
				'+ a bird flying off',
				'+ a peepal sprouting on a wall'
			],
			scene: { entities: eaten() }
		},
		{
			short: 'Hitch-hikers',
			chapter: 'explore',
			title: 'Hitch-hikers',
			body: [
				'Walk through a field and you may find small spiny fruits stuck to your clothes, such as chirchita (<i>Achyranthes</i>) or the burrs of <i>Xanthium</i>. They cling with hooks or bristles to fur, feathers and cloth.',
				'The animal carries them off and later rubs or scratches them loose somewhere else.'
			],
			callout: {
				kind: 'tip',
				text: 'In the 1940s, the Swiss engineer George de Mestral looked closely at burrs stuck to his dog. Their tiny hooks gave him the idea for Velcro.'
			},
			changes: [
				'− tree and bird',
				'+ a cow with burrs on its coat',
				'+ a burr magnified, showing its hooks'
			],
			scene: { entities: burrs() }
		},
		{
			short: 'Bursting pods',
			chapter: 'explore',
			title: 'Fruits that explode',
			body: [
				'Some plants throw their own seeds. As a balsam pod ripens, tension builds in its walls. Touch a ripe pod and the walls suddenly coil up, flinging the seeds out.',
				'Castor fruits burst open as they dry, with a crack, scattering seeds around the plant. This needs no helper, but it only reaches a few metres.'
			],
			changes: ['− cow', '+ a ripe balsam pod', '+ the pod bursting, seeds flying'],
			scene: { entities: bursting() }
		},
		{
			short: 'How far?',
			chapter: 'insight',
			title: 'How far does each method go?',
			body: [
				'Each method has its usual range, and switching between them shows how different they are. Bursting pods reach a few metres. Wind takes light seeds from a few metres to hundreds of metres. Animals can carry seeds for kilometres.',
				'Sea currents can carry floating fruits across oceans. These are rough, typical ranges; a lucky seed in a storm or a fast-flying bird can go much further.'
			],
			changes: [
				'− pod',
				'+ a distance scale, each step 10 times further',
				'+ switch: four ways to travel'
			],
			interact: {
				kind: 'toggle',
				key: 'way',
				label: 'Method',
				value: 'burst',
				options: [
					{ value: 'burst', label: 'Bursting' },
					{ value: 'wind', label: 'Wind' },
					{ value: 'animal', label: 'Animals' },
					{ value: 'water', label: 'Water' }
				]
			},
			metrics: howFar('burst').metrics,
			scene: howFar('burst').scene,
			live: (v) => {
				const w = String(v.way);
				return howFar(w === 'wind' || w === 'animal' || w === 'water' ? w : 'burst');
			}
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'How coconuts reached every shore',
			body: [
				'Part of the answer is the floating husk: coconuts can drift on ocean currents and take root on a new beach.',
				'The other part is people. Studies of coconut genes show that sailors and settlers carried coconuts on their voyages for thousands of years, as food and water for the trip and to plant, spreading them much further than drifting alone.'
			],
			callout: {
				kind: 'warn',
				text: 'Fruits are not designed for a purpose. Plants whose fruits happened to float, fly or get eaten left offspring in more places, so those features became common.'
			},
			changes: ['~ the sea again: a coconut drifting', '+ a boat carrying coconuts'],
			metrics: { reach: 'across oceans' },
			scene: { entities: islands(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Seed dispersal</b> carries seeds away from the parent, out of its shade and competition, to new places.</li><li><b>Wind</b>: light seeds with hairs or wings (<i>Calotropis</i>, drumstick).</li><li><b>Water</b>: floating fruits (coconut’s air-filled husk).</li><li><b>Animals</b>: fleshy fruits eaten and seeds dropped (fig, peepal); hooked fruits carried on fur and clothes.</li><li><b>Bursting</b>: pods that split and fling seeds (balsam, castor).</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: plants that make new plants without any seeds at all.'
			},
			changes: ['~ the distance scale, showing the ocean'],
			metrics: { reach: 'across oceans' },
			scene: howFar('water').scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A seed is small, very light and has a tuft of fine hairs. How is it most likely dispersed?',
			choices: [
				{ text: 'By the wind', correct: true },
				{ text: 'By bursting pods' },
				{ text: 'By floating on the sea' },
				{ text: 'By animals eating it' }
			],
			explain: 'Hairs slow the seed’s fall, so the wind can carry it further.'
		},
		{
			kind: 'choice',
			question: 'Why do seedlings growing right under their parent tree often do badly?',
			choices: [
				{ text: 'The parent tree releases the seeds too early' },
				{ text: 'They are shaded and compete with the parent and each other', correct: true },
				{ text: 'Seeds can only germinate far from where they were made' }
			],
			explain:
				'Under the parent there is little light and lots of competition for water and minerals.'
		},
		{
			kind: 'choice',
			question:
				'After a walk you find small spiny fruits stuck to your socks. This plant’s seeds are dispersed by…',
			choices: [
				{ text: 'water' },
				{ text: 'wind' },
				{ text: 'explosion' },
				{ text: 'animals, by clinging on', correct: true }
			],
			explain: 'Hooked or spiny fruits cling to fur, feathers or clothes and are carried away.'
		},
		{
			kind: 'choice',
			question: 'Which feature helps a coconut spread to new islands?',
			choices: [
				{ text: 'Its sweet flesh attracts birds' },
				{ text: 'Its air-filled, fibrous husk lets it float', correct: true },
				{ text: 'Its hard shell bursts and throws the seed' }
			],
			explain: 'The husk is full of air and the skin keeps water out, so the coconut floats.'
		}
	]
};

export default lesson;
