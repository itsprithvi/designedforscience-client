import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 03, other-ways-to-feed.
 * Facts (NCERT Class 7 "Nutrition in Plants", Class 11 "Morphology" and
 * "Mineral Nutrition"; Raven): insectivorous plants (pitcher plant
 * Nepenthes, with N. khasiana native to Meghalaya; sundew Drosera;
 * bladderwort Utricularia; Venus flytrap Dionaea, native to the Carolinas,
 * USA) are green and photosynthesise; they grow in nitrogen-poor soils and
 * digest animals mainly for nitrogen. The pitcher is a modified leaf.
 * Dodder (Cuscuta, amarbel): leafless twining stem with little or no
 * chlorophyll; haustoria tap the host's vascular tissue (food from
 * phloem): total parasite. Mistletoe (Loranthus on mango and other trees)
 * has green leaves: partial parasite taking water and minerals from the
 * host's xylem. Monotropa (Indian pipe) has no chlorophyll; older books
 * call it a saprophyte, but it gets its food from soil fungi that are
 * linked to the roots of nearby trees (mycoheterotroph). Rhizobium in legume
 * root nodules fixes nitrogen; mycorrhizal fungi help most land plants take
 * up phosphate and water, in exchange for sugar.
 *
 * Every plant drawing here is built from generic shapes (no bio-kit entity
 * for pitchers, parasites or nodules); insects use the kit's `animal`.
 */

type Entities = Record<string, Entity>;

/** Points of an ellipse. */
function ell(cx: number, cy: number, rx: number, ry: number, n = 22): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A leaf blade from (x0, y0) to (x1, y1). */
function blade(x0: number, y0: number, x1: number, y1: number, w: number): number[] {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	const nx = -dy / len;
	const ny = dx / len;
	const side: [number, number, number][] = [];
	for (let i = 0; i <= 8; i++) {
		const t = i / 8;
		side.push([x0 + dx * t, y0 + dy * t, w * Math.sin(Math.PI * t)]);
	}
	const pts: number[] = [];
	for (const [x, y, h] of side) pts.push(Math.round(x + nx * h), Math.round(y + ny * h));
	for (const [x, y, h] of [...side].reverse())
		pts.push(Math.round(x - nx * h), Math.round(y - ny * h));
	return pts;
}

// ── Steps 1–3: the pitcher plant ────────────────────────────────────────────
/** A pitcher (bottom at y), its lid, tendril and leaf. */
function pitcher(x: number, y: number, s = 1): Entities {
	const P = (pts: number[]) => pts.map((v, i) => Math.round(i % 2 ? y + v * s : x + v * s));
	return {
		leafB: polygon(P(blade(-200, -60, -60, -120, 26)), { tone: 'result', fill: 0.35, width: 2 }),
		tendril: polygon(P([-60, -120, -95, -95, -104, -45, -78, -8, -42, 0]), {
			tone: 'result',
			width: 2.5,
			open: true
		}),
		body: polygon(
			P([-40, -200, 40, -200, 48, -150, 62, -60, 50, -10, 0, 4, -50, -10, -62, -60, -48, -150]),
			{
				tone: 'result',
				fill: 0.3,
				width: 2.5
			}
		),
		fluid: polygon(P([-58, -80, 58, -80, 50, -10, 0, 2, -50, -10]), {
			tone: 'blue',
			fill: 0.4,
			width: 0
		}),
		rim: polygon(P(ell(0, -200, 44, 9)), { tone: 'error', fill: 0.5, width: 2 }),
		lid: polygon(P([-30, -212, 40, -212, 64, -250, 10, -262, -24, -246]), {
			tone: 'result',
			fill: 0.45,
			width: 2
		})
	};
}

function pitcherQuestion(): Entities {
	return {
		...pitcher(320, 400),
		fly: animal(470, 150, 'insect', { s: 0.5, facing: 'left' }),
		q: text(600, 280, 'Green, makes its own food.', { size: 19 }),
		q2: text(600, 312, 'So why trap insects?', { size: 22, tone: 'unknown' })
	};
}

function pitcherParts(): Entities {
	const lead = (
		x0: number,
		y0: number,
		y: number,
		label: string,
		id: string,
		tone: 'ink' | 'blue' | 'error' = 'ink'
	): Entities => ({
		[`${id}L`]: segment(x0, y0, 480, y, { tone: 'muted', width: 1.2 }),
		[`${id}T`]: text(490, y, label, { size: 16, anchor: 'start', tone })
	});
	return {
		...pitcher(320, 400),
		...lead(372, 150, 120, 'lid: helps keep rain out', 'lid'),
		...lead(362, 200, 190, 'slippery rim: insects slip in', 'rim', 'error'),
		...lead(372, 280, 260, 'waxy walls: no way back up', 'wall'),
		...lead(370, 360, 340, 'fluid with digestive enzymes', 'fl', 'blue'),
		...lead(170, 330, 410, 'the pitcher is part of a leaf', 'lf')
	};
}

function whyInsects(): Entities {
	return {
		...pitcher(170, 400, 0.8),
		sun: segment(80, 40, 120, 110, { tone: 'given', width: 3, arrow: 'end' }),
		sunT: text(70, 34, 'light', { size: 15, tone: 'given', anchor: 'end' }),
		t: table(
			330,
			90,
			[
				['From', 'The plant gets'],
				['light, air, water', 'sugar: energy and carbon'],
				['boggy soil', 'very little nitrogen'],
				['insects', 'nitrogen and other minerals']
			],
			{ colW: [160, 270], rowH: 50, header: true, size: 16 }
		),
		note: text(545, 370, 'It catches insects for minerals, not for energy', {
			size: 17,
			tone: 'result'
		})
	};
}

// ── Step 4: other traps ─────────────────────────────────────────────────────
function otherTraps(): Entities {
	const out: Entities = {
		// Sundew: a round leaf with sticky-tipped hairs.
		sdLeaf: polygon(ell(130, 200, 46, 46), { tone: 'error', fill: 0.2, width: 2 }),
		sdStalk: segment(130, 246, 130, 330, { tone: 'result', width: 3 }),
		sdName: text(130, 360, 'sundew', { size: 18 }),
		sdT: text(130, 386, 'sticky hairs', { size: 15, bold: false }),
		// Bladderwort: a submerged stem with small bladders.
		water: rect(300, 120, 200, 230, { tone: 'blue', fill: 0.15, width: 0 }),
		bwStem: polygon([310, 240, 360, 220, 400, 250, 450, 225, 490, 245], {
			tone: 'result',
			width: 3,
			open: true
		}),
		bwB1: polygon(ell(360, 270, 12, 10), { tone: 'result', fill: 0.3, width: 2 }),
		bwB2: polygon(ell(420, 200, 12, 10), { tone: 'result', fill: 0.3, width: 2 }),
		bwB3: polygon(ell(470, 275, 12, 10), { tone: 'result', fill: 0.3, width: 2 }),
		bwName: text(400, 380, 'bladderwort', { size: 18 }),
		bwT: text(400, 406, 'underwater bladders suck in prey', { size: 15, bold: false }),
		// Venus flytrap: two hinged lobes.
		vfL: polygon(blade(670, 250, 610, 160, 26), { tone: 'result', fill: 0.35, width: 2 }),
		vfR: polygon(blade(670, 250, 730, 160, 26), { tone: 'result', fill: 0.35, width: 2 }),
		vfStalk: segment(670, 250, 670, 330, { tone: 'result', width: 3 }),
		vfName: text(670, 360, 'Venus flytrap', { size: 18 }),
		vfT: text(670, 386, 'a leaf that snaps shut', { size: 15, bold: false })
	};
	for (let i = 0; i < 12; i++) {
		const a = (i / 12) * Math.PI * 2;
		const x1 = 130 + Math.cos(a) * 66;
		const y1 = 200 + Math.sin(a) * 66;
		out[`sdH${i}`] = segment(
			130 + Math.cos(a) * 44,
			200 + Math.sin(a) * 44,
			Math.round(x1),
			Math.round(y1),
			{
				tone: 'error',
				width: 1.5
			}
		);
		out[`sdD${i}`] = circle(Math.round(x1), Math.round(y1), 4, { tone: 'given', filled: true });
	}
	return out;
}

// ── Step 5: dodder ──────────────────────────────────────────────────────────
function dodder(): Entities {
	const out: Entities = {
		host: rect(160, 40, 26, 380, { tone: 'result', fill: 0.4, width: 2 }),
		hostLf: polygon(blade(186, 120, 290, 80, 18), { tone: 'result', fill: 0.35, width: 2 }),
		hostLf2: polygon(blade(160, 250, 60, 210, 18), { tone: 'result', fill: 0.35, width: 2 }),
		hostT: text(173, 30, 'host plant', { size: 15, anchor: 'middle' }),
		zoomL: segment(196, 300, 460, 260, { tone: 'muted', width: 1, dashed: true }),
		xs: circle(560, 230, 110, { tone: 'result', filled: true }),
		phl: circle(560, 230, 72, { tone: 'given', dashed: true }),
		xyl: circle(560, 230, 52, { tone: 'blue', dashed: true }),
		peg: polygon([450, 222, 520, 226, 520, 234, 450, 238], {
			tone: 'given',
			fill: 0.8,
			width: 1.5
		}),
		pegT: text(470, 380, 'haustorium taps the phloem', {
			size: 15,
			anchor: 'start',
			tone: 'given'
		}),
		pegL: segment(505, 238, 500, 366, { tone: 'muted', width: 1 }),
		phlT: text(690, 90, 'host phloem: sugar', { size: 15, tone: 'given' }),
		phlL: segment(610, 176, 680, 104, { tone: 'muted', width: 1 }),
		name: text(480, 420, 'dodder (amarbel): yellow threads, almost no chlorophyll', { size: 16 })
	};
	for (let i = 0; i < 7; i++) {
		const y = 90 + i * 45;
		out[`coil${i}`] = polygon([150, y, 196, y + 14, 150, y + 30], {
			tone: 'given',
			width: 3,
			open: true
		});
	}
	return out;
}

// ── Step 6: mistletoe ───────────────────────────────────────────────────────
function mistletoe(): Entities {
	return {
		branch: polygon([60, 260, 400, 200, 740, 230, 740, 250, 400, 222, 60, 284], {
			tone: 'accent',
			fill: 0.45,
			width: 2
		}),
		mangoLf: polygon(blade(650, 236, 740, 320, 20), { tone: 'result', fill: 0.3, width: 2 }),
		mangoT: text(700, 360, 'host: mango', { size: 15 }),
		joint: polygon(ell(380, 210, 26, 14), { tone: 'result', fill: 0.6, width: 2 }),
		m1: segment(380, 200, 330, 110, { tone: 'result', width: 4 }),
		m2: segment(380, 200, 430, 100, { tone: 'result', width: 4 }),
		mL1: polygon(blade(330, 110, 270, 70, 14), { tone: 'result', fill: 0.55, width: 2 }),
		mL2: polygon(blade(330, 110, 340, 40, 14), { tone: 'result', fill: 0.55, width: 2 }),
		mL3: polygon(blade(430, 100, 500, 70, 14), { tone: 'result', fill: 0.55, width: 2 }),
		mL4: polygon(blade(430, 100, 410, 34, 14), { tone: 'result', fill: 0.55, width: 2 }),
		fl: circle(380, 150, 8, { tone: 'error', filled: true }),
		root: segment(380, 216, 380, 240, { tone: 'blue', width: 4 }),
		rootT: text(380, 300, 'haustorium into the host’s xylem:', { size: 15, tone: 'blue' }),
		rootT2: text(380, 324, 'takes water and minerals', { size: 15, bold: false }),
		leafT: text(140, 80, 'green leaves:', { size: 15, tone: 'result' }),
		leafT2: text(140, 104, 'makes its own sugar', { size: 15, bold: false }),
		name: text(400, 410, 'mistletoe (Loranthus): a partial parasite', { size: 17 })
	};
}

// ── Step 7: Monotropa ───────────────────────────────────────────────────────
function monotropa(): Entities {
	const out: Entities = {
		soil: rect(40, 230, 720, 190, { tone: 'accent', fill: 0.1, width: 0 }),
		ground: segment(40, 230, 760, 230, { tone: 'accent', width: 2 }),
		tree: rect(600, 60, 30, 170, { tone: 'accent', fill: 0.5, width: 2 }),
		crown: polygon(ell(615, 60, 110, 40), { tone: 'result', fill: 0.35, width: 2 }),
		tr1: segment(615, 230, 560, 330, { tone: 'muted', width: 4 }),
		tr2: segment(615, 230, 680, 340, { tone: 'muted', width: 4 }),
		mStem: segment(200, 230, 200, 120, { tone: 'muted', width: 6 }),
		mHead: polygon([200, 90, 220, 110, 210, 130, 190, 130, 180, 110], {
			tone: 'muted',
			fill: 0.15,
			width: 2
		}),
		mRoot: segment(200, 230, 210, 300, { tone: 'muted', width: 3 }),
		mT: text(200, 64, 'Monotropa: white, no chlorophyll', { size: 16 }),
		flow: segment(560, 340, 230, 310, { tone: 'given', width: 3, arrow: 'end' }),
		flowT: text(400, 360, 'sugar: tree → fungus → Monotropa', { size: 16, tone: 'given' }),
		fT: text(400, 400, 'fungal threads in the soil link the two', { size: 15, bold: false })
	};
	for (let i = 0; i < 9; i++) {
		const x = 230 + i * 38;
		out[`hy${i}`] = polygon([x, 290 + (i % 2) * 10, x + 20, 280 + (i % 3) * 8, x + 38, 292], {
			tone: 'unknown',
			width: 1.5,
			open: true
		});
	}
	return out;
}

// ── Step 8: partners ────────────────────────────────────────────────────────
function partners(): Entities {
	const out: Entities = {
		ground: segment(40, 90, 760, 90, { tone: 'accent', width: 2 }),
		soil: rect(40, 90, 720, 260, { tone: 'accent', fill: 0.08, width: 0 }),
		// Legume root with nodules.
		pea: segment(200, 40, 200, 90, { tone: 'result', width: 4 }),
		peaLf: polygon(blade(200, 60, 150, 34, 10), { tone: 'result', fill: 0.4, width: 1.5 }),
		r0: segment(200, 90, 200, 320, { tone: 'muted', width: 4 }),
		r1: segment(200, 150, 130, 220, { tone: 'muted', width: 2.5 }),
		r2: segment(200, 200, 270, 270, { tone: 'muted', width: 2.5 }),
		pT: text(200, 380, 'root nodules: Rhizobium', { size: 16, tone: 'error' }),
		pT2: text(200, 404, 'turns N₂ from the air into ammonia', { size: 14, bold: false }),
		// Mycorrhiza.
		mr0: segment(580, 90, 580, 320, { tone: 'muted', width: 4 }),
		mr1: segment(580, 160, 650, 230, { tone: 'muted', width: 2.5 }),
		mT: text(580, 380, 'mycorrhizal fungus', { size: 16, tone: 'unknown' }),
		mT2: text(580, 404, 'gathers phosphate and water', { size: 14, bold: false }),
		swap: text(500, 40, 'Both partners give the plant minerals and get sugar back', { size: 16 })
	};
	[
		[200, 130],
		[178, 175],
		[222, 165],
		[160, 205],
		[242, 236],
		[200, 260]
	].forEach(([x, y], i) => {
		out[`nod${i}`] = circle(x!, y!, 9, { tone: 'error', filled: true });
	});
	for (let i = 0; i < 10; i++) {
		const a = (i / 10) * Math.PI * 2;
		out[`hyp${i}`] = polygon(
			[
				580 + Math.cos(a) * 20,
				220 + Math.sin(a) * 60,
				580 + Math.cos(a) * 70,
				210 + Math.sin(a) * 90,
				580 + Math.cos(a + 0.3) * 120,
				220 + Math.sin(a + 0.3) * 110
			].map(Math.round),
			{ tone: 'unknown', width: 1.2, open: true }
		);
	}
	return out;
}

// ── Step 9: summary ─────────────────────────────────────────────────────────
function summary(): Entities {
	return {
		t: table(
			25,
			60,
			[
				['Plant', 'Own food?', 'Gets from others', 'Called'],
				['pitcher plant', 'yes', 'nitrogen from insects', 'insectivorous'],
				['dodder', 'no', 'food from the host', 'total parasite'],
				['mistletoe', 'yes', 'water, minerals from host', 'partial parasite'],
				['Monotropa', 'no', 'food via fungi', 'feeds on fungi'],
				['pea', 'yes', 'nitrogen from bacteria', 'partner']
			],
			{ colW: [150, 110, 250, 240], rowH: 48, header: true, size: 16 }
		),
		note: text(
			400,
			390,
			'Green plants still make their own sugar; the extras are mostly minerals',
			{
				size: 16
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'other-ways-to-feed',
	title: 'Plants that trap, steal and share',
	summary:
		'A pitcher plant is green and makes its own food, yet it drowns insects. Meet plants that trap animals, plants that steal from other plants, and plants that trade with fungi and bacteria.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['photosynthesis-basics', 'fungi-and-lichens'],
	metrics: [{ key: 'feeding', label: 'This plant' }],
	goals: [
		{ text: 'Explain why insect-eating plants catch insects', step: 3 },
		{ text: 'Tell a total parasite from a partial parasite', step: 6 },
		{ text: 'Describe how Monotropa gets food without chlorophyll', step: 7 },
		{ text: 'Describe the partnerships with Rhizobium and mycorrhizal fungi', step: 8 }
	],
	steps: [
		{
			short: 'Pitcher plant',
			chapter: 'problem',
			title: 'Why would a green plant eat insects?',
			body: [
				'In the wet hills of Meghalaya grows a pitcher plant, <i>Nepenthes khasiana</i>, found wild almost nowhere else on Earth. Its leaves end in jug-shaped traps, and insects that land on them fall in and drown.',
				'But the plant is green: it makes its own food by photosynthesis. <b>So why does it need insects at all?</b>'
			],
			changes: ['+ a pitcher plant', '+ an insect flying near'],
			metrics: { feeding: '?' },
			scene: { entities: pitcherQuestion() }
		},
		{
			short: 'The trap',
			chapter: 'explore',
			title: 'A leaf turned into a jug',
			body: [
				'The pitcher is part of a <b>leaf</b>. A lid stands over the mouth. The rim is slippery, and the waxy inner walls give an insect’s feet nothing to grip.',
				'At the bottom is a pool of fluid containing <b>digestive enzymes</b>, made by the plant. A trapped insect is slowly broken down, and the plant absorbs what it needs from the soup.'
			],
			changes: ['− insect', '+ labels: lid, rim, walls, fluid, leaf'],
			metrics: { feeding: '?' },
			scene: { entities: pitcherParts() }
		},
		{
			short: 'Why insects',
			chapter: 'derive',
			title: 'Insects supply nitrogen, not energy',
			body: [
				'Pitcher plants, like most insect-eating plants, grow in wet, boggy or rocky places where the soil holds very little <b>nitrogen</b>. Without nitrogen a plant cannot make proteins.',
				'So the plant makes its sugar from light, air and water as usual, and uses insects as a source of <b>nitrogen</b> and other minerals. These are <b>insectivorous</b> (insect-eating) plants.'
			],
			changes: ['~ the pitcher shrinks to the side', '+ table: what comes from where'],
			metrics: { feeding: 'insectivorous' },
			scene: { entities: whyInsects() }
		},
		{
			short: 'Other traps',
			chapter: 'explore',
			title: 'Sticky hairs, water bladders, snapping leaves',
			body: [
				'<b>Sundews</b> (<i>Drosera</i>) have leaves covered in hairs tipped with sticky drops. Many <b>bladderworts</b> (<i>Utricularia</i>) float in ponds and have tiny bladders that suck in water fleas in a fraction of a second.',
				'The <b>Venus flytrap</b>, native to bogs in the Carolinas of the USA, has leaves in two halves that snap shut when an insect touches the trigger hairs inside twice within about 20 seconds.'
			],
			changes: ['− pitcher and table', '+ a sundew, a bladderwort and a Venus flytrap'],
			metrics: { feeding: 'insectivorous' },
			scene: { entities: otherTraps() }
		},
		{
			short: 'Dodder',
			chapter: 'explore',
			title: 'A plant that steals everything',
			body: [
				'Yellow threads winding over a hedge are often <b>dodder</b> (<i>Cuscuta</i>, amarbel). It has no proper leaves and almost no chlorophyll, so it cannot make enough food of its own.',
				'Wherever it touches a host plant it pushes in suckers called <b>haustoria</b>, which tap the host’s <b>phloem</b> for sugar and its xylem for water. Once attached, its own root dies. Dodder is a <b>total parasite</b>; the plant it feeds on is the <b>host</b>.'
			],
			changes: [
				'− the three traps',
				'+ a host stem with dodder coiled round it',
				'+ close-up: a haustorium'
			],
			metrics: { feeding: 'total parasite' },
			scene: { entities: dodder() }
		},
		{
			short: 'Mistletoe',
			chapter: 'explore',
			title: 'A green thief',
			body: [
				'High on the branches of mango and other trees you may see a different-looking bush with its own leaves and, often, red or orange flowers. This is a mistletoe, often <b><i>Loranthus</i></b>.',
				'Its leaves are green, so it makes its own sugar. But it has no roots in the soil: it taps the host’s <b>xylem</b> for water and minerals. It is a <b>partial parasite</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Total parasite: takes its food from the host. Partial parasite: makes its own food, takes water and minerals.'
			},
			changes: ['− dodder', '+ a mango branch with a mistletoe growing on it'],
			metrics: { feeding: 'partial parasite' },
			scene: { entities: mistletoe() }
		},
		{
			short: 'Monotropa',
			chapter: 'explore',
			title: 'A white plant in a dark forest',
			body: [
				'In shady hill forests you may find <b><i>Monotropa</i></b> (Indian pipe), a waxy white flowering plant with no chlorophyll at all. Older books call it a saprophyte, a plant feeding on dead matter.',
				'We now know it takes its food from soil <b>fungi</b>. The same fungal threads are joined to the roots of nearby trees, which supply them with sugar. So <i>Monotropa</i> gets tree sugar, second-hand, through the fungus.'
			],
			changes: ['− branch', '+ Monotropa, a tree and fungal threads in the soil'],
			metrics: { feeding: 'food from fungi' },
			scene: { entities: monotropa() }
		},
		{
			short: 'Partners',
			chapter: 'explore',
			title: 'Plants that trade',
			body: [
				'Dig up a pea, gram or groundnut plant and its roots carry pink lumps, <b>root nodules</b>. Inside live <b><i>Rhizobium</i></b> bacteria, which turn nitrogen gas from the air into a form the plant can use. The plant pays them in sugar.',
				'Most land plants also have fungi wrapped round or inside their roots: <b>mycorrhizae</b>. The fungal threads reach far into the soil, gathering phosphate and water for the plant, and get sugar back.'
			],
			callout: {
				kind: 'concept',
				text: 'When both partners gain, it is called mutualism; when one gains at the other’s cost, parasitism. These partnerships are taught as a system in Zoology.'
			},
			changes: ['− Monotropa', '+ a legume root with nodules', '+ a root with fungal threads'],
			metrics: { feeding: 'partner' },
			scene: { entities: partners() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Making food is only half the story',
			body: [
				'Back to the pitcher plant. Light, air and water give it sugar, but sugar has no nitrogen. In poor soil, trapped insects are where its nitrogen comes from.',
				'A green plant makes its own food: it is an <b>autotroph</b>. Dodder and <i>Monotropa</i> have given that up and take food from others, like animals do: they are <b>heterotrophs</b>.'
			],
			changes: ['− roots', '+ table: five plants and how they feed'],
			metrics: { feeding: 'compare' },
			scene: { entities: summary() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Insectivorous</b> plants (pitcher plant, sundew, bladderwort, Venus flytrap) photosynthesise, and digest insects for <b>nitrogen</b> missing from poor soil.</li><li><b>Dodder</b> (<i>Cuscuta</i>): a <b>total parasite</b>, almost no chlorophyll; <b>haustoria</b> tap the host’s phloem.</li><li><b>Mistletoe</b> (<i>Loranthus</i>): a <b>partial parasite</b>, green leaves, takes water and minerals from the host’s xylem.</li><li><b><i>Monotropa</i></b>: no chlorophyll; food from soil fungi linked to trees.</li><li><b><i>Rhizobium</i></b> in legume <b>root nodules</b> fixes nitrogen; <b>mycorrhizal</b> fungi bring phosphate and water. Both get sugar.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: flowers, seeds and fruits. How a plant that cannot move finds a partner.'
			},
			changes: ['~ the pitcher plant again, labelled'],
			metrics: { feeding: 'compare' },
			scene: { entities: pitcherParts() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why do pitcher plants trap insects?',
			choices: [
				{ text: 'They have no chlorophyll, so they need food from insects' },
				{ text: 'To get water in dry places' },
				{ text: 'To get nitrogen that their poor soil lacks', correct: true },
				{ text: 'To protect their flowers from being eaten' }
			],
			explain:
				'Pitcher plants are green and make their own sugar; insects supply the nitrogen missing from boggy soil.'
		},
		{
			kind: 'choice',
			question: 'Which of these is a partial parasite?',
			choices: [
				{ text: 'Mistletoe, with green leaves, growing on a mango branch', correct: true },
				{ text: 'Dodder, with yellow threads and almost no chlorophyll' },
				{ text: 'A pea plant with root nodules' }
			],
			explain: 'Mistletoe makes its own sugar but takes water and minerals from its host’s xylem.'
		},
		{
			kind: 'choice',
			question:
				'A farmer grows gram after wheat and finds the soil has more nitrogen afterwards. What added it?',
			choices: [
				{ text: 'Insects trapped by the gram plants' },
				{ text: 'Mycorrhizal fungi making nitrate from sugar' },
				{ text: 'Rain washing nitrogen out of the soil' },
				{ text: 'Rhizobium bacteria in the gram’s root nodules', correct: true }
			],
			explain:
				'Rhizobium in legume root nodules fixes nitrogen from the air; some is left in the soil.'
		},
		{
			kind: 'choice',
			question: 'Monotropa has no chlorophyll. Where does its food come from?',
			choices: [
				{ text: 'From sunlight absorbed by its white petals' },
				{ text: 'From soil fungi that are linked to the roots of nearby trees', correct: true },
				{ text: 'From insects it traps' }
			],
			explain:
				'Monotropa draws sugar from soil fungi, which get it from the trees they are joined to.'
		}
	]
};

export default lesson;
