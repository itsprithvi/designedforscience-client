import type { Entity } from '@dfs/engine';
import { animal, cell } from '@dfs/kit-bio-2d';
import { molecule } from '@dfs/kit-chem-2d';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 06, water-and-life.
 * Facts: water's bond angle about 104.5°; specific heat capacity of water
 * 4.18 J per g per °C, ethanol about 2.4, iron about 0.45; ice about
 * 0.92 g/cm³ against about 1.00 g/cm³ for liquid water, so water expands by
 * about 9 % on freezing; liquid water is densest at about 4 °C; water is
 * 70–90 % of the mass of most cells (NCERT Class 11, Biomolecules, table of
 * the average composition of cells). Pond, drop, tube, ice lattice and bar
 * chart are built from generic shapes.
 */

type Entities = Record<string, Entity>;

// ── a water molecule drawn by hand, so H-bond lines can meet its atoms ──────
const HALF = (104.5 / 2) * (Math.PI / 180);

/** A water molecule: O at local (0, 0), both H below it. */
function waterSpec(L: number) {
	const hx = L * Math.sin(HALF);
	const hy = L * Math.cos(HALF);
	return { els: ['O', 'H', 'H'], xy: [0, 0, -hx, hy, hx, hy], bonds: [0, 1, 1, 0, 2, 1] };
}

// ── Step 1 and 8: a pond in winter ──────────────────────────────────────────
function pond(temps: boolean): Entities {
	const out: Entities = {
		water: polygon([115, 172, 685, 172, 630, 395, 170, 395], { tone: 'blue', fill: 0.15 }),
		ice: polygon([110, 140, 690, 140, 685, 172, 115, 172], { tone: 'teal', fill: 0.4 }),
		iceL: text(400, 115, 'a layer of ice on top', { size: 17, tone: 'teal' }),
		fish: animal(400, 300, 'fish', { s: 0.45 })
	};
	if (temps) {
		out.t0 = text(400, 195, 'about 0 °C just under the ice', { size: 15, tone: 'blue' });
		out.t4 = text(400, 375, 'about 4 °C at the bottom: the densest water', {
			size: 15,
			tone: 'blue'
		});
		out.ask = text(400, 60, 'the ice is a lid that keeps the water below liquid', {
			size: 16
		});
	} else {
		out.ask = text(400, 60, 'what if ice sank instead?', { size: 20, tone: 'unknown' });
		out.q = text(560, 300, '?', { size: 40, tone: 'unknown' });
	}
	return out;
}

// ── Step 2: one polar molecule ──────────────────────────────────────────────
function oneMolecule(): Entities {
	return {
		w0: molecule(400, 190, waterSpec(80), {
			mode: 'ball',
			r: 30,
			charges: ['δ−', 'δ+', 'δ+'],
			chargeAngles: [90, 225, 315]
		}),
		oL: text(400, 110, 'oxygen: slightly negative (δ−)', { size: 16, tone: 'error' }),
		hL: text(400, 330, 'each hydrogen: slightly positive (δ+)', { size: 16, tone: 'blue' }),
		angleL: text(400, 375, 'bent shape, angle about 104.5°', { size: 15, bold: false })
	};
}

// ── Step 3 and recap: hydrogen bonds between neighbours ─────────────────────
function cluster(cx: number, cy: number): Entities {
	const L = 57;
	const D = 70;
	const hx = L * Math.sin(HALF);
	const hy = L * Math.cos(HALF);
	const ux = hx / L;
	const uy = hy / L;
	const spec = waterSpec(L);
	const mol = (x: number, y: number) => molecule(x, y, spec, { mode: 'ball', r: 20 });
	const centre: [number, number] = [cx, cy];
	const br: [number, number] = [cx + hx + D * ux, cy + hy + D * uy];
	const bl: [number, number] = [cx - hx - D * ux, cy + hy + D * uy];
	const tl: [number, number] = [cx - (D + L) * ux, cy - (D + L) * uy];
	const tr: [number, number] = [cx + (D + L) * ux, cy - (D + L) * uy];
	// H-bonds: from a hydrogen to the oxygen of the neighbour (trimmed to the balls).
	const hb = (hX: number, hY: number, oX: number, oY: number) => {
		const len = Math.hypot(oX - hX, oY - hY);
		const dx = (oX - hX) / len;
		const dy = (oY - hY) / len;
		return segment(hX + dx * 14, hY + dy * 14, oX - dx * 20, oY - dy * 20, {
			tone: 'blue',
			width: 3,
			dashed: true
		});
	};
	return {
		c0: mol(...centre),
		c1: mol(...br),
		c2: mol(...bl),
		c3: mol(...tl),
		c4: mol(...tr),
		h1: hb(cx + hx, cy + hy, br[0], br[1]),
		h2: hb(cx - hx, cy + hy, bl[0], bl[1]),
		h3: hb(tl[0] + hx, tl[1] + hy, cx, cy),
		h4: hb(tr[0] - hx, tr[1] + hy, cx, cy)
	};
}

function bonds(): Entities {
	return {
		...cluster(400, 205),
		hbL: text(640, 120, 'hydrogen bond', { size: 16, tone: 'blue' }),
		hbL2: text(640, 145, '(dashed): weak, short-lived', { size: 15, tone: 'blue', bold: false }),
		pull: text(400, 405, 'δ+ hydrogen of one molecule pulled to δ− oxygen of the next', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 4: water surrounds charged particles ───────────────────────────────
function dissolve(): Entities {
	const out: Entities = {
		na: circle(230, 215, 22, { tone: 'accent', filled: true }),
		naL: text(230, 215, 'Na⁺', { size: 16 }),
		cl: circle(570, 215, 28, { tone: 'given', filled: true }),
		clL: text(570, 215, 'Cl⁻', { size: 16 }),
		naC: text(230, 380, 'oxygen ends face the + ion', { size: 15 }),
		clC: text(570, 380, 'hydrogen ends face the − ion', { size: 15 }),
		top: text(400, 45, 'salt dissolving: each ion wrapped in water', { size: 17 })
	};
	const spec = waterSpec(38);
	const hy = 38 * Math.cos(HALF);
	[0, 72, 144, 216, 288].forEach((deg, i) => {
		const phi = ((deg - 90) * Math.PI) / 180;
		const dx = Math.cos(phi);
		const dy = Math.sin(phi);
		// Around Na+: oxygen towards the ion, hydrogens pointing away.
		out[`a${i}`] = molecule(230 + 62 * dx, 215 + 62 * dy, spec, {
			mode: 'ball',
			r: 14,
			angle: 90 - (deg - 90)
		});
		// Around Cl−: hydrogens towards the ion, oxygen further out.
		out[`b${i}`] = molecule(570 + (60 + hy) * dx, 215 + (60 + hy) * dy, spec, {
			mode: 'ball',
			r: 14,
			angle: 270 - (deg - 90)
		});
	});
	return out;
}

// ── Step 5: heat capacity bars ──────────────────────────────────────────────
function heat(): Entities {
	const base = 370;
	const k = 60;
	const bar = (
		x: number,
		v: number,
		tone: 'blue' | 'given' | 'muted',
		name: string,
		val: string
	) => ({
		[`bar${name}`]: rect(x - 50, base - v * k, 100, v * k, { tone, fill: 0.35 }),
		[`v${name}`]: text(x, base - v * k - 20, val, { size: 16, tone }),
		[`n${name}`]: text(x, base + 22, name, { size: 16 })
	});
	return {
		title: text(400, 45, 'energy needed to warm 1 g by 1 °C', { size: 18 }),
		axis: segment(150, base, 650, base, { width: 2 }),
		...bar(240, 4.18, 'blue', 'water', '4.18 J'),
		...bar(400, 2.4, 'given', 'ethanol', 'about 2.4 J'),
		...bar(560, 0.45, 'muted', 'iron', 'about 0.45 J')
	};
}

// ── Step 6: cohesion and adhesion ───────────────────────────────────────────
function stickiness(): Entities {
	const drop: number[] = [];
	for (let k = 0; k <= 16; k++) {
		const a = Math.PI - (k / 16) * Math.PI;
		drop.push(200 + 70 * Math.cos(a), 290 - 48 * Math.sin(a));
	}
	return {
		leafTop: polygon([50, 290, 350, 290, 350, 310, 50, 310], { tone: 'result', fill: 0.3 }),
		bead: polygon(drop, { tone: 'blue', fill: 0.35 }),
		beadL: text(200, 345, 'cohesion: a bead on a leaf', { size: 16, tone: 'blue' }),
		beadL2: text(200, 372, 'water molecules hold each other', { size: 15, bold: false }),
		dish: polygon([470, 300, 730, 300, 720, 350, 480, 350], { tone: 'muted', fill: 0.05 }),
		dishW: polygon([474, 318, 726, 318, 720, 350, 480, 350], { tone: 'blue', fill: 0.3, width: 1 }),
		tube: polygon([588, 110, 612, 110, 612, 340, 588, 340], { tone: 'muted', fill: 0.05 }),
		tubeW: polygon([590, 190, 600, 196, 610, 190, 610, 338, 590, 338], {
			tone: 'blue',
			fill: 0.45,
			width: 1
		}),
		tubeL: text(600, 80, 'adhesion: water climbs a glass tube', { size: 16, tone: 'blue' }),
		tubeL2: text(600, 380, 'water molecules cling to the glass', { size: 15, bold: false })
	};
}

// ── Step 7: liquid water against ice ────────────────────────────────────────
function lattice(): Entities {
	const out: Entities = {};
	// Liquid: molecules close together, jumbled.
	const liquid = [
		[110, 150],
		[150, 138],
		[190, 152],
		[232, 140],
		[268, 158],
		[300, 145],
		[122, 190],
		[165, 180],
		[205, 195],
		[245, 182],
		[285, 196],
		[105, 230],
		[145, 222],
		[188, 236],
		[228, 224],
		[268, 238],
		[305, 228],
		[128, 268],
		[170, 262],
		[210, 275],
		[250, 264],
		[292, 272],
		[112, 308],
		[152, 300],
		[195, 314],
		[236, 302],
		[278, 312]
	];
	liquid.forEach(([x, y], i) => {
		out[`l${i}`] = circle(x!, y!, 10, { tone: 'blue', filled: true });
	});
	out.lBox = rect(85, 115, 245, 225, { tone: 'muted', fill: 0, dashed: true });
	out.lL = text(207, 370, 'liquid: about 1.00 g per cm³', { size: 16 });
	// Ice: an open honeycomb, each molecule hydrogen-bonded to four others (drawn flat).
	const r = 34;
	const pts = new Map<string, [number, number]>();
	const edges = new Set<string>();
	for (let row = 0; row < 3; row++)
		for (let col = 0; col < 3; col++) {
			const cx = 500 + col * r * Math.sqrt(3) + (row % 2) * ((r * Math.sqrt(3)) / 2);
			const cy = 155 + row * r * 1.5;
			const ring: string[] = [];
			for (let k = 0; k < 6; k++) {
				const a = ((60 * k + 30) * Math.PI) / 180;
				const x = Math.round(cx + r * Math.cos(a));
				const y = Math.round(cy + r * Math.sin(a));
				const key = `${x},${y}`;
				pts.set(key, [x, y]);
				ring.push(key);
			}
			ring.forEach((a, k) => {
				const b = ring[(k + 1) % 6]!;
				edges.add(a < b ? `${a}|${b}` : `${b}|${a}`);
			});
		}
	let i = 0;
	for (const e of edges) {
		const [a, b] = e.split('|').map((s) => s.split(',').map(Number));
		out[`ie${i++}`] = segment(a![0]!, a![1]!, b![0]!, b![1]!, {
			tone: 'blue',
			width: 2,
			dashed: true
		});
	}
	i = 0;
	for (const [x, y] of pts.values())
		out[`i${i++}`] = circle(x, y, 10, { tone: 'teal', filled: true });
	out.iL = text(590, 370, 'ice: about 0.92 g per cm³', { size: 16, tone: 'teal' });
	out.top = text(400, 50, 'same molecules, different spacing', { size: 18 });
	out.note = text(590, 400, 'held apart in an open lattice', { size: 15, bold: false });
	return out;
}

// ── Step 9: cells are mostly water ──────────────────────────────────────────
function cellsAreWater(): Entities {
	return {
		c: cell(260, 215, 'plant', {
			s: 0.8,
			detail: 'simple',
			highlight: 'vacuole',
			labels: ['vacuole']
		}),
		barAll: rect(520, 90, 70, 260, { tone: 'muted', fill: 0.05 }),
		barW: rect(520, 129, 70, 221, { tone: 'blue', fill: 0.4 }),
		pct: text(555, 70, '70–90 %', { size: 18, tone: 'blue' }),
		pctL: text(650, 240, 'water', { size: 16, tone: 'blue' }),
		under: text(555, 380, 'share of a cell’s mass', { size: 15 })
	};
}

const DONE = { bond: 'hydrogen bonds', ice: 'less dense: floats' };

const lesson: LessonInput = {
	id: 'water-and-life',
	title: 'Water: the molecule life is built around',
	summary:
		'Ice floats, and that one odd fact keeps ponds alive through winter. See why a bent, slightly charged molecule sticks to itself, dissolves salt, soaks up heat and climbs thin tubes.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['diffusion-and-osmosis'],
	metrics: [
		{ key: 'bond', label: 'Holds water together' },
		{ key: 'ice', label: 'Ice' }
	],
	goals: [
		{ text: 'Explain why a water molecule is polar', step: 2 },
		{ text: 'Describe hydrogen bonds between water molecules', step: 3 },
		{ text: 'Explain why water dissolves salts and sugars', step: 4 },
		{ text: 'Relate water’s high heat capacity to steady temperatures', step: 5 },
		{ text: 'Tell cohesion from adhesion', step: 6 },
		{ text: 'Explain why ice floats and why that matters for life', step: 7 }
	],
	steps: [
		{
			short: 'Ice floats',
			chapter: 'problem',
			title: 'Why doesn’t a pond freeze solid?',
			body: [
				'In a cold winter a pond grows a lid of ice, yet fish and water plants live on underneath. Most substances are denser as a solid than as a liquid, so the solid sinks in its own liquid.',
				'If ice sank, ponds and lakes would freeze from the bottom up, and much of the life in them would die. <b>What makes water different?</b>'
			],
			changes: ['+ a pond with a layer of ice', '+ a fish in the water below'],
			metrics: { bond: '?', ice: '?' },
			scene: { entities: pond(false) }
		},
		{
			short: 'A bent molecule',
			chapter: 'explore',
			title: 'One oxygen, two hydrogens, unevenly shared',
			body: [
				'A water molecule is one oxygen atom joined to two hydrogen atoms. Oxygen pulls the shared electrons towards itself more strongly than hydrogen does.',
				'So the oxygen end is slightly negative (δ−) and the hydrogen ends are slightly positive (δ+). The molecule is also bent, not straight. A molecule with charged ends like this is called <b>polar</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'δ (delta) means “a little”: these are partial charges, much smaller than the full charge on an ion.'
			},
			changes: ['− the pond', '+ one water molecule with its partial charges'],
			metrics: { bond: '?', ice: '?' },
			scene: { entities: oneMolecule() }
		},
		{
			short: 'Hydrogen bonds',
			chapter: 'explore',
			title: 'Water molecules hold on to each other',
			body: [
				'The δ+ hydrogen of one molecule is attracted to the δ− oxygen of a neighbour. This attraction is a <b>hydrogen bond</b>.',
				'Each one is weak and lasts only a tiny fraction of a second before breaking and re-forming. But there are enormous numbers of them, so together they hold water together strongly.'
			],
			callout: {
				kind: 'warn',
				text: 'A hydrogen bond is not the bond inside a water molecule. It is a weaker attraction between molecules, drawn here as a dashed line.'
			},
			changes: ['~ one molecule becomes five', '+ dashed hydrogen bonds between them'],
			metrics: { bond: 'hydrogen bonds', ice: '?' },
			scene: { entities: bonds() }
		},
		{
			short: 'A good solvent',
			chapter: 'explore',
			title: 'Water pulls charged particles apart',
			body: [
				'Put salt in water and it vanishes. The δ− oxygen ends of water molecules cluster round each positive sodium ion; the δ+ hydrogen ends cluster round each negative chloride ion. The ions are pulled out of the crystal and spread through the water.',
				'Sugars, amino acids and many other polar molecules dissolve the same way. That is why water is the medium cells do their chemistry in, and how xylem sap carries minerals.'
			],
			callout: {
				kind: 'warn',
				text: 'Water dissolves many things, not everything. Oils and fats have no charged ends, so water does not pull them apart; that matters for the cell membrane later in this module.'
			},
			changes: ['− the cluster', '+ a sodium ion and a chloride ion, each wrapped in water'],
			metrics: { bond: 'hydrogen bonds', ice: '?' },
			scene: { entities: dissolve() }
		},
		{
			short: 'Slow to warm',
			chapter: 'explore',
			title: 'Water soaks up a lot of heat',
			body: [
				'To warm 1 g of water by 1 °C takes 4.18 joules of energy, more than most common liquids and far more than metals. Much of the energy goes into breaking hydrogen bonds before the molecules move faster.',
				'This is water’s high <b>specific heat capacity</b>. Cells, ponds and seas full of water change temperature slowly. Evaporating water also carries a lot of heat away, which is how transpiration cools a leaf in the sun.'
			],
			changes: ['− the ions', '+ bars: energy to warm water, ethanol and iron'],
			metrics: { bond: 'hydrogen bonds', ice: '?' },
			scene: { entities: heat() }
		},
		{
			short: 'Sticky water',
			chapter: 'explore',
			title: 'Cohesion and adhesion',
			body: [
				'Water molecules hold on to each other, so a drop on a waxy leaf pulls itself into a bead. Sticking to the same substance is <b>cohesion</b>; it also gives water its surface tension.',
				'Water also sticks to other surfaces it can attract, such as glass or a plant cell wall. This is <b>adhesion</b>. In a thin glass tube, adhesion pulls water up the walls and cohesion drags the rest along.'
			],
			callout: {
				kind: 'next',
				text: 'Cohesion and adhesion come back in the lesson on how a 100-metre tree lifts water with no pump.'
			},
			changes: ['− the bars', '+ a water bead on a leaf', '+ water climbing a thin glass tube'],
			metrics: { bond: 'hydrogen bonds', ice: '?' },
			scene: { entities: stickiness() }
		},
		{
			short: 'Why ice floats',
			chapter: 'derive',
			title: 'Ice is an open lattice',
			body: [
				'In liquid water, hydrogen bonds keep breaking and re-forming, so molecules can crowd close together. As water freezes, each molecule locks into hydrogen bonds with four neighbours, holding them a fixed distance apart.',
				'The result is an open lattice with more space in it. Water expands by about 9 % when it freezes, so ice (about 0.92 g per cm³) is <b>less dense</b> than liquid water (about 1.00 g per cm³), and it floats.'
			],
			callout: {
				kind: 'insight',
				text: 'You can see the numbers in a glass: floating ice sits with roughly nine-tenths of it below the surface, because it is roughly nine-tenths as dense as the water.'
			},
			changes: ['− the leaf and tube', '+ liquid water, packed closely', '+ ice, an open lattice'],
			metrics: { bond: 'hydrogen bonds', ice: 'less dense: floats' },
			scene: { entities: lattice() }
		},
		{
			short: 'The pond again',
			chapter: 'insight',
			title: 'Ice is a lid, not a weight',
			body: [
				'Liquid water is densest at about 4 °C. As a pond cools in winter, the 4 °C water sinks to the bottom and colder water stays on top, where it freezes.',
				'The floating ice then shields the water below from the cold air, so the bottom stays liquid and fish, insect larvae and water plants survive until spring.'
			],
			changes: ['− the lattice', '+ the pond, with the temperatures under the ice'],
			metrics: DONE,
			scene: { entities: pond(true) }
		},
		{
			short: 'Cells are wet',
			chapter: 'insight',
			title: 'Life runs in water',
			body: [
				'In most cells, water makes up about <b>70–90 %</b> of the mass. In a plant cell much of it sits in the large central vacuole, and it is the pressure of this water that keeps the cell firm.',
				'Some tissues hold far less: a dry seed holds only a small fraction of the water a growing leaf does, which is one reason a seed can wait for years before it germinates.'
			],
			changes: ['− the pond', '+ a plant cell with its vacuole', '+ a bar: the share of water'],
			metrics: DONE,
			scene: { entities: cellsAreWater() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Water is <b>polar</b>: a δ− oxygen and two δ+ hydrogens, in a bent molecule.</li><li><b>Hydrogen bonds</b> between molecules are weak one by one but strong in total.</li><li>Water dissolves ions and polar molecules, so it is the medium of the cell.</li><li>High <b>specific heat capacity</b>: water warms and cools slowly.</li><li><b>Cohesion</b> (water to water) and <b>adhesion</b> (water to other surfaces).</li><li>Ice is <b>less dense</b> than liquid water, so ponds freeze from the top down.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: sugars, starch and cellulose, the molecules plants build from the sugar they make.'
			},
			changes: ['− the cell', '+ the hydrogen-bonded cluster'],
			metrics: DONE,
			scene: { entities: cluster(400, 205) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why does an ice cube float in a glass of water?',
			choices: [
				{ text: 'Air bubbles trapped in the ice hold it up' },
				{ text: 'Ice is colder, and cold things always rise' },
				{
					text: 'Hydrogen bonds hold the molecules apart in an open lattice, so ice is less dense',
					correct: true
				},
				{ text: 'Ice has fewer molecules of water in it than the same mass of liquid' }
			],
			explain:
				'Clear ice with no bubbles still floats: the open hydrogen-bonded lattice takes up more space than the liquid.'
		},
		{
			kind: 'choice',
			question:
				'A coastal city has milder winters and summers than an inland city at the same latitude. Which property of water explains this best?',
			choices: [
				{ text: 'Its high specific heat capacity', correct: true },
				{ text: 'Its adhesion to rock' },
				{ text: 'Its low density as ice' }
			],
			explain:
				'The sea takes a great deal of energy to warm or cool, so it changes temperature slowly and steadies the air nearby.'
		},
		{
			kind: 'choice',
			question: 'Which pair is correct?',
			choices: [
				{ text: 'Cohesion: water sticks to glass. Adhesion: water sticks to water.' },
				{ text: 'Cohesion and adhesion are two names for surface tension.' },
				{
					text: 'Cohesion: water sticks to water. Adhesion: water sticks to other surfaces.',
					correct: true
				}
			],
			explain:
				'Cohesion is attraction between water molecules; adhesion is attraction between water and another substance.'
		},
		{
			kind: 'choice',
			question: 'Why does table salt dissolve in water while cooking oil does not?',
			choices: [
				{ text: 'Oil molecules are too heavy to dissolve' },
				{
					text: 'Water’s charged ends pull ions apart, but oil has no charged ends to attract',
					correct: true
				},
				{ text: 'Salt reacts with water to make a new substance' },
				{ text: 'Oil is less dense than water' }
			],
			explain:
				'Polar water surrounds charged or polar particles; non-polar oil is not attracted, so it stays separate.'
		}
	]
};

export default lesson;
