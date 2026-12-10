import type { Entity, Tone } from '@dfs/engine';
import { leafSection, membrane } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 06, lipids.
 * Triglyceride = glycerol + 3 fatty acids, joined by condensation (ester
 * bonds), releasing 3 water. Food fatty acids are mostly 12–22 carbons long,
 * most often 16 or 18. Natural unsaturated fatty acids mostly have cis double
 * bonds, which bend the chain. Coconut oil: roughly 90 % of its fatty acids
 * saturated; groundnut (peanut) oil: roughly 80 % unsaturated (USDA food
 * composition data, rounded). Fat about 37 kJ/g against about 17 kJ/g for
 * starch. Phospholipid: glycerol + 2 fatty acids + a phosphate group.
 * Bottles, chains, the phospholipid and the sterol rings are generic shapes.
 */

type Entities = Record<string, Entity>;

/** A zigzag carbon chain from (x0, y0) along `deg` (screen degrees), `n` bonds. */
function chain(
	x0: number,
	y0: number,
	n: number,
	deg: number,
	o: { kinkAt?: number; kinkDeg?: number; step?: number } = {}
): number[] {
	const step = o.step ?? 21;
	const pts = [x0, y0];
	let a = (deg * Math.PI) / 180;
	let x = x0;
	let y = y0;
	for (let i = 0; i < n; i++) {
		if (o.kinkAt !== undefined && i === o.kinkAt) a += ((o.kinkDeg ?? 35) * Math.PI) / 180;
		const side = i % 2 ? -1 : 1;
		// Each bond goes 30° off the chain direction, alternating sides.
		const b = a + (side * 30 * Math.PI) / 180;
		x += step * Math.cos(b);
		y += step * Math.sin(b);
		pts.push(x, y);
	}
	return pts;
}

const zz = (pts: number[], tone: Tone = 'given', width = 3) =>
	polygon(pts, { tone, open: true, width });

// ── Step 1: two bottles ─────────────────────────────────────────────────────
function bottle(id: string, x: number, solid: boolean): Entities {
	return {
		[`${id}glass`]: polygon(
			[
				x - 20,
				90,
				x + 20,
				90,
				x + 20,
				130,
				x + 60,
				165,
				x + 60,
				340,
				x - 60,
				340,
				x - 60,
				165,
				x - 20,
				130
			],
			{ tone: 'muted', fill: 0.03 }
		),
		[`${id}oil`]: polygon([x - 57, 190, x + 57, 190, x + 57, 337, x - 57, 337], {
			tone: solid ? 'muted' : 'given',
			fill: solid ? 0.45 : 0.35,
			width: 1
		}),
		[`${id}state`]: text(x, 265, solid ? 'solid' : 'liquid', { size: 17 })
	};
}

function bottles(): Entities {
	return {
		...bottle('a', 220, true),
		aL: text(220, 380, 'coconut oil', { size: 18 }),
		...bottle('b', 580, false),
		bL: text(580, 380, 'groundnut oil', { size: 18, tone: 'given' }),
		cold: text(400, 50, 'the same cold winter morning', { size: 18 }),
		q: text(400, 230, '?', { size: 40, tone: 'unknown' })
	};
}

// ── Step 2: a triglyceride ──────────────────────────────────────────────────
function triglyceride(): Entities {
	const out: Entities = {
		gly: rect(150, 120, 70, 200, { tone: 'muted', fill: 0.2 }),
		glyL: text(185, 350, 'glycerol', { size: 17 }),
		water: text(185, 85, '3 $\\ce{H2O}$ released', { size: 16, tone: 'blue' })
	};
	[160, 220, 280].forEach((y, i) => {
		out[`e${i}`] = segment(220, y, 250, y, { width: 3, tone: 'error' });
		out[`f${i}`] = zz(chain(250, y, 16, 0));
	});
	out.eL = text(235, 380, 'ester bonds (red)', { size: 15, tone: 'error' });
	out.fL = text(590, 350, 'three fatty acids', { size: 17, tone: 'given' });
	out.top = text(470, 85, 'one triglyceride: a fat or oil molecule', { size: 16, bold: false });
	return out;
}

// ── Steps 3–5: saturated and unsaturated chains ─────────────────────────────
function oneChain(kinked: boolean): Entities {
	const pts = chain(240, 170, 17, 0, kinked ? { kinkAt: 9, kinkDeg: 35 } : {});
	return {
		c: zz(pts, kinked ? 'result' : 'given', 4),
		cL: text(
			400,
			75,
			kinked
				? 'unsaturated: a C=C double bond bends the chain'
				: 'saturated: single bonds only, a straight chain',
			{ size: 17, tone: kinked ? 'result' : 'given' }
		),
		formula: text(400, 345, kinked ? '–CH₂–CH=CH–CH₂–' : '–CH₂–CH₂–CH₂–CH₂–', { size: 22 }),
		formulaL: text(
			400,
			395,
			kinked
				? 'the two carbons in C=C each hold only one hydrogen'
				: 'each carbon holds as many hydrogens as it can',
			{ size: 15, bold: false }
		),
		...(kinked
			? {
					dbl: circle(pts[18]!, pts[19]!, 16, { tone: 'error', dashed: true }),
					dblL: text(pts[18]!, pts[19]! - 40, 'C=C', { size: 16, tone: 'error' })
				}
			: {})
	};
}

function packing(): Entities {
	const out: Entities = {
		boxA: rect(40, 90, 340, 250, { tone: 'given', fill: 0.04, dashed: true }),
		boxB: rect(420, 90, 340, 250, { tone: 'result', fill: 0.04, dashed: true }),
		aL: text(210, 370, 'straight chains pack tightly: solid', { size: 16, tone: 'given' }),
		bL: text(590, 370, 'bent chains cannot pack: liquid', { size: 16, tone: 'result' })
	};
	for (let i = 0; i < 7; i++)
		out[`s${i}`] = zz(chain(60, 120 + i * 32, 14, 0, { step: 21 }), 'given', 2.5);
	// Bent chains: [start x, start y, bend (degrees), bond where it bends].
	const bent: [number, number, number, number][] = [
		[440, 110, 35, 5],
		[605, 150, -35, 4],
		[445, 230, -35, 4],
		[600, 250, 35, 5],
		[470, 300, 25, 4]
	];
	bent.forEach(([x, y, k, at], i) => {
		out[`u${i}`] = zz(chain(x, y, 9, 0, { kinkAt: at, kinkDeg: k, step: 19 }), 'result', 2.5);
	});
	return out;
}

// ── Step 6: the two oils ────────────────────────────────────────────────────
function oils(): Entities {
	const row = (id: string, y: number, sat: number, name: string): Entities => ({
		[`${id}sat`]: rect(250, y, 4.6 * sat, 50, { tone: 'given', fill: 0.45 }),
		[`${id}uns`]: rect(250 + 4.6 * sat, y, 4.6 * (100 - sat), 50, { tone: 'result', fill: 0.35 }),
		[`${id}name`]: text(235, y + 25, name, { size: 17, anchor: 'end' })
	});
	return {
		...row('c', 140, 90, 'coconut oil'),
		...row('g', 260, 20, 'groundnut oil'),
		cNote: text(480, 215, 'roughly 90 % saturated: solid when cold', { size: 15 }),
		gNote: text(480, 335, 'roughly 80 % unsaturated: stays liquid', { size: 15 }),
		k1: rect(250, 50, 24, 20, { tone: 'given', fill: 0.45 }),
		k1L: text(282, 60, 'saturated', { size: 15, anchor: 'start' }),
		k2: rect(450, 50, 24, 20, { tone: 'result', fill: 0.35 }),
		k2L: text(482, 60, 'unsaturated', { size: 15, anchor: 'start' }),
		src: text(480, 395, 'share of the fatty acids, rounded', { size: 15, bold: false })
	};
}

// ── Step 7: one phospholipid ────────────────────────────────────────────────
function phospholipid(): Entities {
	return {
		head: circle(400, 120, 34, { tone: 'given', filled: true }),
		headIn: text(400, 120, 'P', { size: 18 }),
		gly: rect(375, 160, 50, 34, { tone: 'muted', fill: 0.2 }),
		t1: zz(chain(388, 194, 10, 90, { step: 20 }), 'given', 3.5),
		t2: zz(chain(412, 194, 10, 90, { step: 20, kinkAt: 5, kinkDeg: -30 }), 'result', 3.5),
		headL: text(450, 100, 'phosphate-containing head:', { size: 16, anchor: 'start' }),
		headL2: text(450, 125, 'water-loving (hydrophilic)', {
			size: 16,
			anchor: 'start',
			tone: 'blue'
		}),
		tailL: text(470, 280, 'two fatty acid tails:', { size: 16, anchor: 'start' }),
		tailL2: text(470, 305, 'water-fearing (hydrophobic)', {
			size: 16,
			anchor: 'start',
			tone: 'given'
		}),
		glyL: text(360, 177, 'glycerol', { size: 15, anchor: 'end', bold: false })
	};
}

// ── Step 8 and recap: the bilayer ───────────────────────────────────────────
function bilayer(): Entities {
	return {
		m: membrane(300, 225, 'none', {
			labels: ['heads', 'tails', 'bilayer'],
			names: { outside: 'water', inside: 'water' }
		})
	};
}

// ── Step 9: waxes and sterols ───────────────────────────────────────────────
function sterolRings(): Entities {
	const a = 26;
	const hexPts = (cx: number, cy: number) => {
		const p: number[] = [];
		for (let k = 0; k < 6; k++) {
			const ang = ((60 * k - 90) * Math.PI) / 180;
			p.push(cx + a * Math.cos(ang), cy + a * Math.sin(ang));
		}
		return p;
	};
	const w = a * Math.sqrt(3);
	const A: [number, number] = [575, 260];
	const B: [number, number] = [A[0] + w, A[1]];
	const C: [number, number] = [B[0] + w / 2, B[1] - 1.5 * a];
	// Ring D: a pentagon on ring C's right-hand edge.
	const e1: [number, number] = [C[0] + w / 2, C[1] - a / 2];
	const R = a / (2 * Math.sin(Math.PI / 5));
	const apothem = a / (2 * Math.tan(Math.PI / 5));
	const pc: [number, number] = [e1[0] + apothem, C[1]];
	const start = Math.atan2(e1[1] - pc[1], e1[0] - pc[0]);
	const D: number[] = [];
	for (let k = 0; k < 5; k++) {
		const ang = start + (k * 2 * Math.PI) / 5;
		D.push(pc[0] + R * Math.cos(ang), pc[1] + R * Math.sin(ang));
	}
	return {
		rA: polygon(hexPts(...A), { tone: 'accent', fill: 0.15, width: 2.5 }),
		rB: polygon(hexPts(...B), { tone: 'accent', fill: 0.15, width: 2.5 }),
		rC: polygon(hexPts(...C), { tone: 'accent', fill: 0.15, width: 2.5 }),
		rD: polygon(D, { tone: 'accent', fill: 0.15, width: 2.5 }),
		sterolL: text(630, 330, 'sterol: four joined rings', { size: 16, tone: 'accent' }),
		sterolL2: text(630, 358, 'plants: mostly phytosterols', { size: 15, bold: false }),
		sterolL3: text(630, 383, 'animals: cholesterol', { size: 15, bold: false })
	};
}

function waxAndSterol(): Entities {
	return {
		leaf: leafSection(272, 215, {
			s: 0.7,
			show: ['cuticle', 'upperEpidermis', 'palisade', 'spongy', 'lowerEpidermis'],
			highlight: 'cuticle',
			labels: ['cuticle'],
			names: { cuticle: 'waxy cuticle' }
		}),
		waxL: text(272, 370, 'wax: waterproof coat on leaves and fruit', { size: 15 }),
		...sterolRings()
	};
}

const DONE = { chain: 'straight or bent', water: 'heads out, tails in' };

const lesson: LessonInput = {
	id: 'lipids',
	title: 'Fats, oils and waxes',
	summary:
		'On a cold morning coconut oil sets white in the bottle while groundnut oil stays runny. Build a fat from glycerol and fatty acids, see how one double bond bends a chain, and watch phospholipids line up into a membrane on their own.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['sugars-and-starch'],
	metrics: [
		{ key: 'chain', label: 'Fatty acid chains' },
		{ key: 'water', label: 'In water' }
	],
	goals: [
		{ text: 'Describe a triglyceride as glycerol plus three fatty acids', step: 2 },
		{ text: 'Tell saturated from unsaturated fatty acids', step: 4 },
		{ text: 'Explain why saturated fats are solid and unsaturated oils liquid', step: 5 },
		{ text: 'Describe a phospholipid’s hydrophilic head and hydrophobic tails', step: 7 },
		{ text: 'Explain why phospholipids form a bilayer in water', step: 8 },
		{ text: 'Give the roles of waxes and sterols in plants', step: 9 }
	],
	steps: [
		{
			short: 'Two oils',
			chapter: 'problem',
			title: 'One sets, one stays runny',
			body: [
				'On a cold winter morning in Delhi, a bottle of coconut oil turns into a white solid. A bottle of groundnut oil beside it stays clear and liquid.',
				'Both are plant oils, pressed from seeds. <b>Why does one set and the other not?</b>'
			],
			changes: ['+ a bottle of coconut oil, solid', '+ a bottle of groundnut oil, liquid'],
			metrics: { chain: '?', water: '?' },
			scene: { entities: bottles() }
		},
		{
			short: 'A fat molecule',
			chapter: 'explore',
			title: 'Glycerol plus three fatty acids',
			body: [
				'Most fats and oils are <b>triglycerides</b>. Each is one small molecule, <b>glycerol</b>, joined to three long <b>fatty acids</b>. Each join is a condensation reaction, so three water molecules are released; the links are called <b>ester bonds</b>.',
				'Fats and oils do not mix with water. Gram for gram they hold about twice as much energy as starch, so many seeds, such as groundnut, mustard and sunflower, store oil to feed the seedling.'
			],
			callout: {
				kind: 'concept',
				text: 'Lipids are a mixed family (fats, oils, phospholipids, waxes, sterols). What they share is that they do not dissolve in water. Unlike starch, they are not long chains of repeating units.'
			},
			changes: ['− the bottles', '+ glycerol', '+ three fatty acid chains joined to it'],
			metrics: { chain: '?', water: 'do not mix' },
			scene: { entities: triglyceride() }
		},
		{
			short: 'Saturated',
			chapter: 'explore',
			title: 'A straight chain full of hydrogen',
			body: [
				'A fatty acid is a chain of carbon atoms with hydrogens along it and an acid group at one end. In food fats, most chains have 12 to 22 carbons, most often 16 or 18.',
				'If every link between carbons is a single bond, each carbon holds as many hydrogens as it can. The chain is <b>saturated</b> with hydrogen, and it is straight: the zigzag is the true shape of the bonds.'
			],
			changes: ['− the triglyceride', '+ one saturated fatty acid chain'],
			metrics: { chain: 'straight', water: 'do not mix' },
			scene: { entities: oneChain(false) }
		},
		{
			short: 'Unsaturated',
			chapter: 'explore',
			title: 'A double bond puts in a bend',
			body: [
				'Some chains have one or more carbon–carbon <b>double bonds</b> (C=C). The two carbons in each double bond hold one hydrogen fewer each, so the chain is <b>unsaturated</b>. One double bond: monounsaturated; two or more: polyunsaturated.',
				'In most natural plant oils, each double bond puts a fixed <b>bend</b> in the chain.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every double bond bends a chain. In “trans” fats, made mostly when oils are partly hardened in factories, the double bonds leave the chain nearly straight, so they pack more like saturated fats.'
			},
			changes: ['~ the chain bends at a double bond'],
			metrics: { chain: 'bent', water: 'do not mix' },
			scene: { entities: oneChain(true) }
		},
		{
			short: 'Packing',
			chapter: 'derive',
			title: 'Straight chains stack, bent ones can’t',
			body: [
				'Straight saturated chains lie snugly side by side, like pencils in a box. The weak attractions between them add up, so it takes a fairly high temperature to shake them loose: the fat is solid at room temperature.',
				'Bent chains cannot pack closely. They hold each other weakly and slide past each other easily, so they stay liquid even when cool.'
			],
			changes: [
				'− the single chain',
				'+ straight chains packed tightly',
				'+ bent chains loosely jumbled'
			],
			metrics: { chain: 'straight packs, bent does not', water: 'do not mix' },
			scene: { entities: packing() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Coconut is mostly saturated',
			body: [
				'Roughly 90 % of the fatty acids in coconut oil are saturated, so it sets when the room drops below about 24 °C. Groundnut oil is roughly 80 % unsaturated, so it stays liquid on the same morning.',
				'This is why many animal fats (ghee, butter, lard) are solid at room temperature while most seed oils are liquid. Coconut and palm oils are the well-known plant exceptions.'
			],
			callout: {
				kind: 'warn',
				text: 'Solid or liquid is a matter of chain shape, not of how “heavy” or “pure” an oil is. This explains the physics; it is not advice about which oil to eat.'
			},
			changes: ['− the chains', '+ bars: saturated and unsaturated share in each oil'],
			metrics: { chain: 'coconut: mostly straight', water: 'do not mix' },
			scene: { entities: oils() }
		},
		{
			short: 'Phospholipids',
			chapter: 'explore',
			title: 'A lipid with a water-loving head',
			body: [
				'In a <b>phospholipid</b>, glycerol carries only two fatty acids. In place of the third is a group containing <b>phosphate</b>, which is charged.',
				'So one molecule has two personalities. The head is attracted to water: <b>hydrophilic</b>. The two fatty acid tails are not: <b>hydrophobic</b>.'
			],
			changes: ['− the bars', '+ one phospholipid: head, glycerol, two tails'],
			metrics: { chain: 'two tails', water: 'head yes, tails no' },
			scene: { entities: phospholipid() }
		},
		{
			short: 'A bilayer',
			chapter: 'derive',
			title: 'They build a membrane by themselves',
			body: [
				'Put phospholipids in water and they arrange themselves into two layers: heads facing the water on each side, tails hidden in the middle, away from water. No energy or machinery is needed.',
				'This <b>phospholipid bilayer</b> is the basic sheet of cell membranes, and of the membranes round the vacuole, chloroplasts and mitochondria.'
			],
			callout: {
				kind: 'insight',
				text: 'Because its middle is oily, the bilayer lets few charged or large molecules through on their own. That is what makes a membrane a barrier.'
			},
			changes: ['~ one phospholipid becomes a double sheet of them', '+ water on both sides'],
			metrics: DONE,
			scene: { entities: bilayer() }
		},
		{
			short: 'Waxes and sterols',
			chapter: 'insight',
			title: 'Two more lipids plants rely on',
			body: [
				'<b>Waxes</b> are long fatty acids joined to long alcohols. They are even more water-repellent than fats. The waxy <b>cuticle</b> on leaves and fruit cuts water loss; it is why rain beads up on a lotus or cabbage leaf.',
				'<b>Sterols</b> are built differently, around four joined rings. They sit among the phospholipids of membranes. Plants make mostly <b>phytosterols</b>, such as sitosterol; animal membranes contain cholesterol.'
			],
			changes: [
				'− the bilayer',
				'+ a leaf section with its waxy cuticle',
				'+ the four-ring shape of a sterol'
			],
			metrics: DONE,
			scene: { entities: waxAndSterol() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>triglyceride</b> is glycerol + three fatty acids, joined by <b>ester bonds</b> in condensation.</li><li><b>Saturated</b> chains have single bonds only and are straight; <b>unsaturated</b> chains have C=C double bonds, which usually bend them.</li><li>Straight chains pack into solid fats; bent chains stay liquid oils.</li><li>A <b>phospholipid</b> has a <b>hydrophilic</b> phosphate head and two <b>hydrophobic</b> tails, so in water it forms a <b>bilayer</b>.</li><li><b>Waxes</b> waterproof leaves; <b>sterols</b> sit in membranes.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: proteins, the chains that fold into the cell’s machines.'
			},
			changes: ['− the leaf and rings', '+ the bilayer again'],
			metrics: DONE,
			scene: { entities: bilayer() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Ghee is solid in a cool kitchen; sunflower oil is liquid. What is the main reason?',
			choices: [
				{ text: 'Ghee contains more water' },
				{ text: 'Ghee has more saturated, straight chains, which pack tightly', correct: true },
				{ text: 'Sunflower oil has fewer fatty acids in each molecule' },
				{ text: 'Sunflower oil contains no glycerol' }
			],
			explain:
				'Straight saturated chains pack together and set; the bent unsaturated chains of sunflower oil cannot pack.'
		},
		{
			kind: 'number',
			question:
				'How many molecules of water are released when glycerol joins to three fatty acids to make one triglyceride?',
			answer: 3,
			explain:
				'Each of the three ester bonds is made by condensation, releasing one water molecule.'
		},
		{
			kind: 'choice',
			question: 'Why do phospholipids in water form a double layer with their tails in the middle?',
			choices: [
				{
					text: 'The tails are hydrophobic, so they gather away from the water, while the heads face it',
					correct: true
				},
				{ text: 'The cell spends ATP to line them up' },
				{ text: 'The heads repel each other and push the tails together' }
			],
			explain:
				'Water-loving heads stay in contact with water and water-fearing tails hide between the two layers, with no energy needed.'
		},
		{
			kind: 'choice',
			question: 'Raindrops roll off a cabbage leaf in beads. Which lipid is mainly responsible?',
			choices: [
				{ text: 'Phospholipids in the cell membranes' },
				{ text: 'Sterols in the chloroplasts' },
				{ text: 'Stored triglycerides in the leaf cells' },
				{ text: 'Wax in the cuticle on the leaf surface', correct: true }
			],
			explain: 'The waxy cuticle is strongly water-repellent, so water beads up and runs off.'
		}
	]
};

export default lesson;
