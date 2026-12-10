import type { Entity } from '@dfs/engine';
import { leafSection, rootSection, stemSection } from '@dfs/kit-bio-2d';
import { circle, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 07, inside-roots-stems-leaves.
 * Facts (NCERT Class 11 "Anatomy of Flowering Plants", 6.3; Raven):
 * dicot stem (sunflower): epidermis, cortex, vascular bundles in a ring,
 * conjoint, collateral, open (cambium between phloem and xylem), endarch
 * (protoxylem towards the centre), pith. Monocot stem (maize): sclerenchymatous
 * hypodermis, many scattered bundles each with a sclerenchymatous bundle
 * sheath, conjoint, closed (no cambium), peripheral bundles smaller, phloem
 * parenchyma absent, water-containing cavities, large ground tissue.
 * Roots: xylem and phloem on alternate radii (radial); protoxylem towards the
 * outside (exarch); endodermis with Casparian strips; pericycle gives rise to
 * lateral roots (and part of the cambium in dicots); dicot root usually 2–4
 * xylem patches, small or no pith; monocot root usually more than six
 * (polyarch), large pith. Dicot leaf dorsiventral: palisade towards the upper
 * side, spongy below, more stomata on the lower surface. Monocot (grass) leaf
 * isobilateral: mesophyll not differentiated, stomata on both surfaces,
 * parallel bundles of similar size, bulliform cells in the upper epidermis
 * that lose turgor in water stress so the leaf rolls inward.
 *
 * The enlarged dicot and monocot bundles and the grass leaf section (with its
 * rolling) are built from generic shapes.
 */

type Entities = Record<string, Entity>;

// ── Step 1: sunflower and maize ─────────────────────────────────────────────
function twoStems(): Entities {
	return {
		d: stemSection(210, 200, 'dicot', { s: 0.75, label: 'sunflower stem' }),
		m: stemSection(590, 200, 'monocot', { s: 0.75, label: 'maize stem' }),
		q: text(400, 405, 'Why a ring in one, and scattered in the other?', {
			size: 19,
			tone: 'unknown'
		})
	};
}

// ── Steps 3, 5: one vascular bundle, enlarged ──────────────────────────────
/** A dicot bundle, outside upwards, centred on x with its top at `top`; k scales it. */
function dicotBundle(x: number, top: number, k: number, labels: boolean): Entities {
	const P = (dx: number, dy: number): [number, number] => [
		Math.round(x + dx * k),
		Math.round(top + dy * k)
	];
	const hw = (dy: number) => 100 - dy * (55 / 240);
	const poly = (pts: [number, number][]) => pts.flatMap(([a, b]) => P(a, b));
	const out: Entities = {
		dPh: polygon(
			poly([
				[-100, 0],
				[100, 0],
				[hw(70), 70],
				[-hw(70), 70]
			]),
			{ tone: 'given', fill: 0.35, width: 2 }
		),
		dCa: polygon(
			poly([
				[-hw(75), 75],
				[hw(75), 75],
				[hw(90), 90],
				[-hw(90), 90]
			]),
			{ tone: 'result', fill: 0.55, width: 1.5 }
		),
		dXy: polygon(
			poly([
				[-hw(95), 95],
				[hw(95), 95],
				[hw(240), 240],
				[-hw(240), 240]
			]),
			{ tone: 'blue', fill: 0.06, width: 2 }
		)
	};
	(
		[
			[-40, 125, 15],
			[0, 132, 17],
			[40, 125, 15],
			[-20, 175, 11],
			[20, 175, 11],
			[-10, 215, 6],
			[10, 215, 6]
		] as const
	).forEach(([dx, dy, r], i) => {
		const [cx, cy] = P(dx, dy);
		out[`dV${i}`] = circle(cx, cy, Math.round(r * k), { tone: 'blue' });
	});
	(
		[
			[-60, 25, 10],
			[-25, 35, 9],
			[15, 28, 10],
			[55, 35, 9],
			[-10, 55, 8],
			[30, 58, 8]
		] as const
	).forEach(([dx, dy, r], i) => {
		const [cx, cy] = P(dx, dy);
		out[`dS${i}`] = circle(cx, cy, Math.round(r * k), { tone: 'given' });
	});
	if (labels) {
		const lab = (
			id: string,
			from: [number, number],
			y: number,
			t: string,
			tone: 'given' | 'result' | 'blue'
		) => {
			const [fx, fy] = P(...from);
			out[`${id}L`] = segment(fx, fy, 512, y, { tone: 'muted', width: 1.2 });
			out[`${id}T`] = text(520, y, t, { size: 15, tone, anchor: 'start' });
		};
		lab('ph', [90, 35], 125, 'phloem', 'given');
		lab('ca', [hw(82), 82], 172, 'cambium', 'result');
		lab('mx', [57, 125], 218, 'metaxylem: wide, made later', 'blue');
		lab('px', [16, 215], 305, 'protoxylem: narrow, made first', 'blue');
	}
	return out;
}

function bundleZoom(): Entities {
	return {
		...dicotBundle(380, 90, 1, true),
		outA: segment(220, 250, 220, 100, { tone: 'muted', width: 2.5, arrow: 'end' }),
		outT: text(220, 76, 'outer side', { size: 15, tone: 'muted' }),
		inA: segment(220, 280, 220, 330, { tone: 'muted', width: 2.5, arrow: 'end' }),
		inT: text(220, 352, 'stem centre', { size: 15, tone: 'muted' }),
		cap: text(400, 405, 'One dicot bundle: phloem outside, xylem inside, cambium between', {
			size: 16
		})
	};
}

function monocotBundle(x: number, y: number): Entities {
	const ell = (rx: number, ry: number, cy = y) => {
		const pts: number[] = [];
		for (let i = 0; i < 24; i++) {
			const a = (i / 24) * Math.PI * 2;
			pts.push(Math.round(x + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
		}
		return pts;
	};
	return {
		mSh: polygon(ell(100, 125), { tone: 'muted', fill: 0.06, width: 6 }),
		mPh: polygon(ell(48, 32, y - 62), { tone: 'given', fill: 0.35, width: 2 }),
		mV1: circle(x - 42, y + 2, 21, { tone: 'blue' }),
		mV2: circle(x + 42, y + 2, 21, { tone: 'blue' }),
		mP1: circle(x, y + 38, 8, { tone: 'blue' }),
		mCav: circle(x, y + 78, 17, { tone: 'muted', dashed: true })
	};
}

function openClosed(): Entities {
	return {
		...dicotBundle(190, 100, 0.8, false),
		...monocotBundle(590, 210),
		dT: text(190, 330, 'dicot bundle', { size: 18 }),
		dT2: text(190, 356, 'cambium: open', { size: 16, tone: 'result' }),
		mT: text(590, 358, 'monocot bundle', { size: 18 }),
		mT2: text(590, 384, 'no cambium: closed', { size: 16, tone: 'error' }),
		shL: segment(680, 120, 712, 74, { tone: 'muted', width: 1.2 }),
		shT: text(716, 64, 'sheath', { size: 15, tone: 'muted', anchor: 'start' }),
		cvL: segment(608, 290, 700, 312, { tone: 'muted', width: 1.2 }),
		cvT: text(704, 318, 'cavity', { size: 15, tone: 'muted', anchor: 'start' })
	};
}

// ── Step 6: roots ──────────────────────────────────────────────────────────
function roots(kind: 'dicot' | 'monocot') {
	return {
		scene: {
			entities: {
				r: rootSection(400, 210, kind, {
					labels: true,
					label:
						kind === 'dicot'
							? 'dicot root (bean): 4 xylem arms'
							: 'monocot root (maize): many xylem patches, pith'
				})
			} as Entities
		},
		metrics: { stem: 'ring vs scattered', root: 'xylem, phloem alternate' }
	};
}

// ── Steps 8, 9: a grass leaf cut across, flat or rolled ────────────────────
const HALF = 44;

/** Point on the leaf at distance s along it, offset u towards the upper side. */
function leafPt(s: number, u: number, k: number): [number, number] {
	const th = k * s;
	const cx = k === 0 ? s : Math.sin(th) / k;
	const cy = k === 0 ? 0 : -(1 - Math.cos(th)) / k;
	const nx = -Math.sin(th);
	const ny = -Math.cos(th);
	return [Math.round(400 + cx + nx * u), Math.round(245 + cy + ny * u)];
}

function grassLeaf(water: number, labels: boolean): Entities {
	const k = ((1 - water) * 2.0) / 300;
	const ss: number[] = [];
	for (let s = -300; s <= 300; s += 25) ss.push(s);
	const band = [
		...ss.flatMap((s) => leafPt(s, HALF, k)),
		...[...ss].reverse().flatMap((s) => leafPt(s, -HALF, k))
	];
	const out: Entities = {
		band: polygon(band, { tone: 'teal', fill: 0.06, width: 2.5 })
	};
	[-240, -160, -80, 0, 80, 160, 240].forEach((s, i) => {
		const [bx, by] = leafPt(s, 0, k);
		const [xx, xy] = leafPt(s, 6, k);
		const [px, py] = leafPt(s, -7, k);
		out[`b${i}`] = circle(bx, by, 17, { tone: 'muted' });
		out[`bx${i}`] = circle(xx, xy, 5, { tone: 'blue', filled: true });
		out[`bp${i}`] = circle(px, py, 5, { tone: 'given', filled: true });
	});
	[-280, -200, -120, -40, 40, 120, 200, 280].forEach((s, i) => {
		for (const [j, u] of [
			[0, 16],
			[1, -22]
		] as const) {
			const [mx, my] = leafPt(s + (j ? 12 : -12), u, k);
			out[`me${i}_${j}`] = circle(mx, my, 9, { tone: 'result', filled: true });
		}
	});
	const r = Math.round(5 + 4 * water);
	[-200, -40, 40, 200].forEach((s, i) => {
		[-19, 0, 19].forEach((d, j) => {
			const [x, y] = leafPt(s + d, HALF - r, k);
			out[`bu${i}_${j}`] = circle(x, y, r, { tone: 'blue', filled: water > 0.4 });
		});
	});
	const stomaAt = (id: string, s: number, u: number) => {
		const [x1, y1] = leafPt(s - 6, u, k);
		const [x2, y2] = leafPt(s + 6, u, k);
		out[`${id}a`] = circle(x1, y1, 5, { tone: 'result' });
		out[`${id}b`] = circle(x2, y2, 5, { tone: 'result' });
	};
	stomaAt('su1', -120, HALF);
	stomaAt('su2', 120, HALF);
	stomaAt('sl1', -200, -HALF);
	stomaAt('sl2', 200, -HALF);
	stomaAt('sl3', -40, -HALF);
	stomaAt('sl4', 40, -HALF);
	if (labels) {
		const lab = (
			id: string,
			to: [number, number],
			at: [number, number],
			t: string,
			tone: 'blue' | 'muted' | 'result'
		) => {
			out[`${id}L`] = segment(to[0], to[1], at[0], at[1] + (at[1] < 245 ? 8 : -16), {
				tone: 'muted',
				width: 1.2
			});
			out[`${id}T`] = text(at[0], at[1], t, { size: 16, tone });
		};
		lab('bu', leafPt(40, HALF, 0), [470, 120], 'bulliform cells', 'blue');
		lab('st', leafPt(120, HALF + 4, 0), [640, 150], 'stoma (upper side)', 'result');
		lab('sl', leafPt(200, -HALF - 4, 0), [640, 350], 'stoma (lower side)', 'result');
		lab('vb', leafPt(-80, -18, 0), [260, 360], 'vascular bundle', 'muted');
		lab('me', leafPt(-200, 20, 0), [180, 140], 'mesophyll: no layers', 'result');
	}
	return out;
}

function rolling(water: number) {
	return {
		scene: {
			entities: {
				...grassLeaf(water, false),
				cap: text(
					400,
					410,
					water > 0.6
						? 'plenty of water: bulliform cells turgid, leaf flat'
						: water > 0.2
							? 'drying: bulliform cells lose water, leaf curls'
							: 'drought: leaf rolled, upper surface tucked inside',
					{
						size: 16
					}
				)
			} as Entities
		},
		metrics: {
			stem: 'ring vs scattered',
			root: 'xylem, phloem alternate',
			leaf: water > 0.6 ? 'flat' : 'rolling up'
		}
	};
}

// ── Step 10: the table ─────────────────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			60,
			30,
			[
				['', 'Dicot (sunflower, bean)', 'Monocot (maize, grass)'],
				['Stem bundles', 'in a ring', 'scattered'],
				['Cambium in bundle', 'present: open', 'absent: closed'],
				['Root xylem patches', 'usually 2 to 4', 'usually more than 6'],
				['Root pith', 'small or absent', 'large'],
				['Leaf mesophyll', 'palisade + spongy', 'not in layers'],
				['Stomata', 'mostly on the lower side', 'on both sides'],
				['Bulliform cells', 'absent', 'present (grasses)']
			],
			{ colW: [200, 240, 240], rowH: 44, size: 16 }
		)
	};
}

const M0 = { stem: '?', root: '?', leaf: '?' };
const M1 = { stem: 'ring vs scattered', root: '?', leaf: '?' };
const M2 = { stem: 'ring vs scattered', root: 'xylem, phloem alternate', leaf: '?' };
const M3 = { stem: 'ring vs scattered', root: 'xylem, phloem alternate', leaf: 'layered vs even' };

const lesson: LessonInput = {
	id: 'inside-roots-stems-leaves',
	title: 'Cut across: inside roots, stems and leaves',
	summary:
		'Slice a sunflower stem and a maize stem and the pipes are laid out in completely different ways. Compare dicot and monocot stems, roots and leaves, and see how a grass leaf rolls up in a drought.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['plant-tissues'],
	metrics: [
		{ key: 'stem', label: 'Stems' },
		{ key: 'root', label: 'Roots' },
		{ key: 'leaf', label: 'Leaves' }
	],
	goals: [
		{ text: 'Describe a dicot and a monocot stem in section', step: 4 },
		{ text: 'Explain open and closed vascular bundles', step: 5 },
		{ text: 'Describe a root section and its radial bundles', step: 6 },
		{ text: 'Compare dicot and monocot leaves, including bulliform cells', step: 9 },
		{ text: 'Build the dicot–monocot comparison table', step: 10 }
	],
	steps: [
		{
			short: 'Two stems',
			chapter: 'problem',
			title: 'A ring, or a scatter?',
			body: [
				'Cut a thin slice across a young sunflower stem and another across a maize stem, and hold them up to the light. In the sunflower the strands of pipes, the <b>vascular bundles</b>, form a neat ring. In the maize they are scattered all over.',
				'Both plants move water and sugar the same way. <b>So why are their pipes laid out so differently, and does it matter?</b>'
			],
			changes: ['+ a sunflower stem and a maize stem, cut across'],
			metrics: M0,
			scene: { entities: twoStems() }
		},
		{
			short: 'Dicot stem',
			chapter: 'explore',
			title: 'Inside a sunflower stem',
			body: [
				'Sunflower is a <b>dicot</b>, a plant with two seed leaves. From the outside in: the <b>epidermis</b> with its waxy cuticle, then the <b>cortex</b>, several layers of living cells. Then the bundles, arranged in a <b>ring</b>. The middle is <b>pith</b>, soft parenchyma that often stores food.',
				'In each bundle the <b>phloem</b> faces outwards and the <b>xylem</b> faces the centre, on the same radius.'
			],
			callout: {
				kind: 'tip',
				text: 'The drawing is simplified. A real sunflower stem also has a hypodermis of collenchyma under the epidermis and an endodermis around the ring of bundles.'
			},
			changes: ['− maize', '~ the sunflower stem enlarged and labelled'],
			metrics: M0,
			scene: { entities: { s: stemSection(400, 225, 'dicot', { labels: true }) } }
		},
		{
			short: 'One bundle',
			chapter: 'explore',
			title: 'One bundle, close up',
			body: [
				'Between the phloem and the xylem of each dicot bundle lies a thin strip of <b>cambium</b>, cells that can still divide. A bundle with cambium is called <b>open</b>: it can make more xylem and phloem later.',
				'The xylem itself is not uniform. Its first, narrow vessels, the <b>protoxylem</b>, sit towards the centre of the stem; the wider <b>metaxylem</b> forms later, further out. Protoxylem towards the centre is called <b>endarch</b>.'
			],
			changes: ['− whole stem', '+ one dicot bundle, enlarged', '+ protoxylem and metaxylem'],
			metrics: M0,
			scene: { entities: bundleZoom() }
		},
		{
			short: 'Monocot stem',
			chapter: 'explore',
			title: 'Inside a maize stem',
			body: [
				'Maize is a <b>monocot</b>, with one seed leaf. Its bundles are <b>scattered</b> through a large mass of <b>ground tissue</b>, smaller and more crowded near the edge. There is no clear cortex or pith.',
				'Each bundle is wrapped in a <b>bundle sheath</b> of thick-walled sclerenchyma. Under the epidermis lies a band of sclerenchyma too, which helps a tall, thin grass stem stand up.'
			],
			changes: ['− the bundle', '+ the maize stem enlarged and labelled'],
			metrics: M1,
			scene: { entities: { s: stemSection(400, 225, 'monocot', { labels: true }) } }
		},
		{
			short: 'Open or closed',
			chapter: 'insight',
			title: 'Open bundles and closed bundles',
			body: [
				'Put a maize bundle next to a sunflower bundle. The maize bundle has phloem on the outer side and xylem on the inner, often with two large metaxylem vessels and an air or water cavity below them. But it has <b>no cambium</b>.',
				'A bundle without cambium is <b>closed</b>: it can never add more xylem and phloem. This is why most monocot stems do not thicken year after year like a tree trunk.'
			],
			changes: ['− maize stem', '+ a dicot and a monocot bundle side by side'],
			metrics: M1,
			scene: { entities: openClosed() }
		},
		{
			short: 'Roots',
			chapter: 'explore',
			title: 'A root is built differently',
			body: [
				'In a root the xylem and phloem sit in the central core. In a dicot root the xylem fills the centre, often as a star, with <b>phloem between its arms</b>. Xylem and phloem lie on <b>alternate radii</b>, not on the same one as in a stem. A dicot root usually has 2 to 4 xylem arms and little or no pith; a monocot root usually has more than six, round a large pith. Switch between them.',
				'Around them lie two important rings. The <b>endodermis</b> has a waterproof band in its walls, the <b>Casparian strip</b>; a later lesson shows what it is for. Just inside it, the <b>pericycle</b> is where side roots begin.'
			],
			callout: {
				kind: 'concept',
				text: 'In roots the first-formed protoxylem is on the outside of each xylem arm (exarch); in stems it is towards the centre (endarch). Exams ask this often.'
			},
			changes: ['− bundles', '+ a root cut across', '+ switch: dicot or monocot root'],
			metrics: M2,
			interact: {
				kind: 'toggle',
				key: 'root',
				label: 'Root',
				value: 'dicot',
				options: [
					{ value: 'dicot', label: 'Dicot (bean)' },
					{ value: 'monocot', label: 'Monocot (maize)' }
				]
			},
			scene: roots('dicot').scene,
			live: (v) => roots(String(v.root) === 'monocot' ? 'monocot' : 'dicot')
		},
		{
			short: 'Dicot leaf',
			chapter: 'explore',
			title: 'A mango leaf has a top and a bottom',
			body: [
				'You met this section before. In a dicot leaf, such as mango, the <b>palisade</b> cells stand in a layer under the upper surface, where light is strongest. The <b>spongy</b> cells, with air spaces, lie below. Most stomata are on the lower side.',
				'Because the two faces differ, the leaf is called <b>dorsiventral</b>. It usually grows held out flat, with one face to the sky.'
			],
			changes: ['− root', '+ a dicot leaf section, labelled'],
			metrics: M2,
			scene: {
				entities: {
					l: leafSection(400, 215, {
						labels: ['palisade', 'spongy', 'vein', 'stoma', 'upperEpidermis', 'lowerEpidermis']
					})
				}
			}
		},
		{
			short: 'Grass leaf',
			chapter: 'explore',
			title: 'A grass leaf is the same on both faces',
			body: [
				'A grass leaf stands more upright, so light reaches both faces. Its mesophyll is <b>not split</b> into palisade and spongy layers, and it has <b>stomata on both surfaces</b>. Its parallel veins appear as a row of bundles of similar size. Such a leaf is <b>isobilateral</b>.',
				'In the upper epidermis there are groups of large, empty-looking, thin-walled cells: <b>bulliform cells</b> (Latin <i>bulla</i>, a bubble).'
			],
			changes: ['− mango leaf', '+ a grass leaf cut across, labelled'],
			metrics: M3,
			scene: { entities: grassLeaf(1, true) }
		},
		{
			short: 'Rolling up',
			chapter: 'explore',
			title: 'How a grass leaf rolls in a drought',
			body: [
				'Bulliform cells hold a lot of water. When the plant is short of water they lose it first and go limp. The upper side of the leaf shrinks, and the leaf <b>rolls inwards</b>, with the stomata of its upper face tucked inside. Drag the slider.',
				'A rolled leaf exposes less surface to sun and wind, so it loses less water. Farmers read rolled maize or rice leaves on a hot afternoon as a sign of water stress.'
			],
			changes: ['− labels', '+ slider: water in the bulliform cells'],
			metrics: rolling(1).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'water',
						label: 'Water in the bulliform cells',
						min: 0,
						max: 1,
						step: 0.1,
						value: 1
					}
				]
			},
			scene: rolling(1).scene,
			live: (v) => rolling(Number(v.water))
		},
		{
			short: 'Side by side',
			chapter: 'insight',
			title: 'The answer: two body plans',
			body: [
				'Back to the two slices. The sunflower’s ring of <b>open</b> bundles has cambium that can join up into a complete cylinder, so the stem can thicken. The maize stem’s scattered <b>closed</b> bundles have no cambium, so it cannot.',
				'Both layouts carry water and sugar well. They are two different body plans, and the same split runs through the roots and leaves too.'
			],
			changes: ['− leaf', '+ the dicot and monocot table'],
			metrics: M3,
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Dicot stem</b>: bundles in a ring, each <b>open</b> (with cambium), phloem outside, xylem inside; protoxylem towards the centre (<b>endarch</b>).</li><li><b>Monocot stem</b>: <b>scattered</b>, <b>closed</b> bundles (no cambium) with a sclerenchyma <b>bundle sheath</b>.</li><li><b>Roots</b>: xylem and phloem on <b>alternate radii</b>, protoxylem outside (<b>exarch</b>); <b>endodermis</b> with Casparian strip; <b>pericycle</b> makes side roots. Dicot 2–4 xylem arms, monocot more than 6 with a large pith.</li><li><b>Dicot leaf</b>: dorsiventral (palisade above, spongy below). <b>Grass leaf</b>: isobilateral, stomata on both faces, <b>bulliform cells</b> that let it roll.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: count the rings on a tree stump. How does the cambium make a trunk thick, and why does it leave rings?'
			},
			changes: ['~ the table stays'],
			metrics: M3,
			scene: { entities: compare() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A section shows a central star of xylem with four arms and phloem between them, inside an endodermis. What is it?',
			choices: [
				{ text: 'A monocot stem' },
				{ text: 'A dicot stem' },
				{ text: 'A dicot root', correct: true },
				{ text: 'A grass leaf' }
			],
			explain:
				'Xylem and phloem on alternate radii mean a root, and 2 to 4 xylem arms with little pith mean a dicot root.'
		},
		{
			kind: 'choice',
			question: 'Why can a mango trunk grow thicker every year while a maize stalk cannot?',
			choices: [
				{ text: 'Maize bundles are closed: they have no cambium', correct: true },
				{ text: 'Maize has no xylem in its stem' },
				{ text: 'Maize stems lose their epidermis every year' }
			],
			explain: 'Only bundles with cambium (open bundles) can add new xylem and phloem.'
		},
		{
			kind: 'choice',
			question:
				'On a hot afternoon a farmer sees the leaves of her rice crop rolled into tubes. What is the most likely cause?',
			choices: [
				{ text: 'The leaves are growing new palisade cells' },
				{ text: 'The bulliform cells have lost water', correct: true },
				{ text: 'The stomata on the lower side have burst' },
				{ text: 'The phloem is carrying too much sugar' }
			],
			explain:
				'Bulliform cells in the upper epidermis go limp when water is short, and the leaf rolls inwards.'
		},
		{
			kind: 'choice',
			question: 'Where does a new side root begin?',
			choices: [
				{ text: 'In the epidermis, from a root hair' },
				{ text: 'In the cortex' },
				{ text: 'In the pericycle, deep inside the root', correct: true }
			],
			explain:
				'Side roots start in the pericycle and push out through the endodermis, cortex and epidermis.'
		}
	]
};

export default lesson;
