import type { Entity, Tone } from '@dfs/engine';
import { cell } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: why cutting onions makes you cry (curriculum/botany/cases/README.md, row 3).
 * Uses enzymes (enzyme and substrate kept apart in the cell; cutting mixes
 * them; specificity) and what-affects-enzymes (temperature and rate; the
 * rough "doubles every 10 °C" rule that lesson gives).
 *
 * Facts checked: in onion (Allium cepa) cells the enzyme alliinase is in
 * the vacuole and its substrates, S-alk(en)yl cysteine sulfoxides (mainly
 * 1-propenyl cysteine sulfoxide, isoalliin), are in the cytoplasm. Cutting
 * mixes them: alliinase makes 1-propenyl sulfenic acid, and a second enzyme,
 * lachrymatory-factor synthase (LFS), turns it into the tear gas,
 * syn-propanethial-S-oxide (Imai et al. 2002, Nature 419: 685, "An onion
 * enzyme that makes the eyes water"). Without LFS the sulfenic acid forms
 * thiosulfinates instead, which give onion flavour. The gas is volatile and
 * stimulates sensory nerve endings in the cornea; reflex tears come from the
 * lacrimal gland, above the outer corner of the eye. In 2008 a New Zealand
 * and Japanese team silenced the LFS gene and made onions that gave off far
 * less tear gas (Eady et al. 2008, Plant Physiol. 147: 2096). Chilling
 * slows the enzymes and the gas's evaporation; a sharp knife breaks fewer
 * cells than a blunt one.
 *
 * Built from generic shapes: whole and cut onion, eye and tear gland, gas
 * dots, reaction chain, rate bar, cut-edge cell grids. The onion cell is the
 * bio-kit plant cell with its chloroplasts hidden (bulb cells have none).
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 22): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A whole onion bulb: round base, pointed neck, a few roots. */
function wholeOnion(cx: number, cy: number): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 16; i++) {
		// From the upper right, round the bottom, to the upper left.
		const a = ((-60 + (i / 16) * 300) * Math.PI) / 180;
		pts.push(Math.round(cx + Math.cos(a) * 70), Math.round(cy + Math.sin(a) * 70));
	}
	return {
		onion: polygon([...pts, cx, cy - 115], { tone: 'given', fill: 0.35, width: 3 }),
		neck: segment(cx, cy - 115, cx + 6, cy - 135, { tone: 'given', width: 3 }),
		root0: segment(cx - 10, cy + 70, cx - 18, cy + 92, { tone: 'muted', width: 2 }),
		root1: segment(cx, cy + 70, cx, cy + 95, { tone: 'muted', width: 2 }),
		root2: segment(cx + 10, cy + 70, cx + 18, cy + 92, { tone: 'muted', width: 2 })
	};
}

/** A cut half onion, seen from the cut face: rings. */
function cutOnion(cx: number, cy: number): Entities {
	const e: Entities = {};
	[70, 56, 42, 28, 14].forEach((r, i) => {
		e[`ring${i}`] = polygon(ell(cx, cy, r, r * 0.92), {
			tone: 'given',
			fill: i === 0 ? 0.25 : 0.05,
			width: 2
		});
	});
	return e;
}

const GAS: [number, number][] = [
	[560, 230],
	[600, 200],
	[530, 180],
	[640, 160],
	[580, 140],
	[620, 110],
	[680, 125],
	[700, 90],
	[540, 120],
	[660, 70],
	[600, 80],
	[720, 150]
];
function gas(n: number): Entities {
	const e: Entities = {};
	GAS.forEach(([x, y], i) => {
		e[`gas${i}`] = circle(x, y, 6, { tone: 'given', filled: true, alpha: i < n ? 1 : 0 });
	});
	return e;
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...wholeOnion(180, 250),
		wL: text(180, 395, 'whole: no sting', { size: 16 }),
		...cutOnion(590, 300),
		knife: polygon([450, 400, 700, 400, 700, 388, 470, 386], {
			tone: 'muted',
			fill: 0.4,
			width: 2
		}),
		...gas(10),
		cL: text(590, 415, 'cut: eyes stream within a minute', { size: 16 }),
		q: text(380, 80, 'where does the sting come from? ?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: the onion cell ───────────────────────────────────────────────────
function cellStep(): Entities {
	return {
		c: cell(200, 225, 'plant', {
			s: 0.8,
			detail: 'simple',
			hide: ['chloroplasts'],
			labels: ['vacuole', 'cytoplasm'],
			names: { vacuole: 'vacuole: alliinase', cytoplasm: 'cytoplasm: substrate' }
		}),
		info: panel(
			565,
			110,
			210,
			['alliinase: the enzyme', 'substrate: sulfur', 'compounds', 'membrane keeps apart'],
			{
				title: 'One onion cell',
				size: 16,
				lineH: 34,
				highlight: 3
			}
		),
		note: text(400, 415, 'a diagram; bulb cells have no chloroplasts', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 3: two enzymes in a row ─────────────────────────────────────────────
function box(
	id: string,
	x: number,
	y: number,
	w: number,
	tone: Tone,
	l1: string,
	l2: string
): Entities {
	return {
		[id]: rect(x, y, w, 86, { tone, fill: 0.15, width: 2 }),
		[`${id}1`]: text(x + w / 2, y + 30, l1, { size: 16 }),
		[`${id}2`]: text(x + w / 2, y + 60, l2, { size: 14, bold: false })
	};
}
function chain(): Entities {
	return {
		top: text(400, 60, 'cutting breaks cells: the enzyme meets its substrate', { size: 17 }),
		...box('b1', 25, 170, 185, 'muted', 'sulfur compound', 'in the cytoplasm'),
		a1: segment(212, 213, 282, 213, { tone: 'ink', width: 3, arrow: 'end' }),
		a1L: text(247, 190, 'alliinase', { size: 15, tone: 'accent' }),
		...box('b2', 285, 170, 200, 'given', 'sulfenic acid', 'short-lived'),
		a2: segment(487, 213, 557, 213, { tone: 'ink', width: 3, arrow: 'end' }),
		a2L: text(522, 190, 'LFS', { size: 15, tone: 'accent' }),
		...box('b3', 560, 170, 215, 'error', 'the tear gas', 'propanethial S-oxide'),
		side: segment(385, 258, 385, 318, { tone: 'muted', width: 2, arrow: 'end', dashed: true }),
		sideL: text(385, 345, 'without LFS: onion flavour compounds', { size: 15, tone: 'muted' }),
		who: text(400, 400, 'second enzyme found by Imai and colleagues, 2002', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 4: the eye ──────────────────────────────────────────────────────────
function eyeStep(): Entities {
	const almond: number[] = [];
	for (let i = 0; i <= 16; i++) {
		const t = -1 + (2 * i) / 16;
		almond.push(Math.round(400 + t * 170), Math.round(250 - 80 * (1 - t * t)));
	}
	for (let i = 15; i >= 1; i--) {
		const t = -1 + (2 * i) / 16;
		almond.push(Math.round(400 + t * 170), Math.round(250 + 70 * (1 - t * t)));
	}
	return {
		eye: polygon(almond, { tone: 'ink', fill: 0.03, width: 3 }),
		iris: circle(400, 250, 58, { tone: 'blue', filled: true }),
		pupil: circle(400, 250, 22, { tone: 'ink', filled: true }),
		gland: polygon(ell(255, 140, 45, 22), { tone: 'blue', fill: 0.3, width: 2 }),
		glandL: text(150, 95, 'tear gland', { size: 16, tone: 'blue' }),
		tear: polygon([265, 300, 257, 318, 265, 328, 273, 318], { tone: 'blue', fill: 0.6, width: 2 }),
		tearL: text(220, 360, 'tears wash it away', { size: 16, tone: 'blue' }),
		...Object.fromEntries(
			[
				[560, 120],
				[610, 160],
				[650, 110],
				[590, 75],
				[680, 170],
				[540, 175]
			].map(([x, y], i) => [`gas${i}`, circle(x!, y!, 6, { tone: 'given', filled: true })])
		),
		gasL: text(680, 260, 'tear gas reaches', { size: 15, tone: 'given' }),
		gasL2: text(680, 282, 'the moist eye surface', { size: 15, tone: 'given' }),
		nerve: text(560, 380, 'nerve endings in the cornea sense it', { size: 16, tone: 'accent' }),
		nerveA: segment(520, 362, 445, 290, { tone: 'accent', width: 2, arrow: 'end' }),
		note: text(400, 420, 'a front view of one eye, simplified', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 5: temperature ──────────────────────────────────────────────────────
function temp(T: number) {
	const rel = Math.pow(2, (T - 25) / 10);
	const n = Math.max(1, Math.min(12, Math.round(rel * 8)));
	const e: Entities = {
		...cutOnion(560, 320),
		...gas(n),
		ax: segment(80, 370, 360, 370, { tone: 'ink', width: 2 }),
		barRoom: rect(110, 370 - 120, 90, 120, { tone: 'muted', fill: 0.1, width: 2, dashed: true }),
		barRoomL: text(155, 395, 'at 25 °C', { size: 15 }),
		bar: rect(240, 370 - Math.round(120 * rel), 90, Math.round(120 * rel), {
			tone: 'accent',
			fill: 0.5,
			width: 2
		}),
		barL: text(285, 395, `at ${T} °C`, { size: 15, tone: 'accent' }),
		barV: text(285, 370 - Math.round(120 * rel) - 18, `× ${rel.toFixed(2)}`, {
			size: 16,
			tone: 'accent'
		}),
		title: text(136, 70, 'enzyme speed, rough rule', { size: 16 }),
		rule: text(136, 95, 'about × 2 for every 10 °C', { size: 15, tone: 'muted', bold: false })
	};
	return {
		scene: { entities: e },
		metrics: { gas: rel < 0.5 ? 'much less' : rel < 0.9 ? 'less' : 'made fast', cells: 'broken' }
	};
}

// ── Step 6: sharp and blunt knives ───────────────────────────────────────────
function knives(): Entities {
	const e: Entities = {
		sL: text(200, 70, 'sharp knife', { size: 17 }),
		bL: text(600, 70, 'blunt knife', { size: 17 })
	};
	const grid = (id: string, x0: number, broken: (r: number) => boolean) => {
		for (let r = 0; r < 6; r++)
			for (let c = 0; c < 7; c++) {
				const b = broken(r);
				e[`${id}${r}${c}`] = rect(x0 + c * 40, 100 + r * 40, 36, 36, {
					tone: b ? 'error' : 'given',
					fill: b ? 0.35 : 0.12,
					width: b ? 2 : 1.5,
					dashed: b
				});
			}
	};
	grid('s', 60, (r) => r === 0);
	grid('b', 460, (r) => r <= 2);
	e.sCut = segment(50, 98, 350, 98, { tone: 'ink', width: 4 });
	e.bCut = segment(450, 98, 750, 98, { tone: 'ink', width: 4 });
	e.sT = text(200, 365, 'one layer of cells opened', { size: 15 });
	e.bT = text(600, 365, 'crushed several cells deep', { size: 15, tone: 'error' });
	e.key = text(400, 405, 'dashed red: broken cells (sketch, not to scale)', {
		size: 14,
		tone: 'muted',
		bold: false
	});
	return e;
}

const RULES = [
	'Enzyme in vacuole, substrate in cytoplasm',
	'Cutting breaks cells: they meet',
	'Alliinase, then LFS: the tear gas',
	'Gas meets eye nerves: tears',
	'Cold onion, sharp knife: less gas'
];

const study: CaseStudyInput = {
	category: 'kitchen',
	uses: ['enzymes', 'what-affects-enzymes'],
	lesson: {
		id: 'onion-tears',
		title: 'Why cutting onions makes you cry',
		summary:
			'A whole onion sits quietly in the basket, yet one cut and your eyes stream. Follow two enzymes that meet only when a knife breaks the cells, and see why a cold onion and a sharp knife help.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'cells', label: 'Onion cells' },
			{ key: 'gas', label: 'Tear gas' }
		],
		steps: [
			{
				short: 'Whole or cut',
				chapter: 'problem',
				title: 'Why does a cut onion sting, but not a whole one?',
				body: [
					'You can hold a whole onion to your face and nothing happens. Slice it on a board, and within a minute or so your eyes sting and fill with tears.',
					'The onion is the same onion. <b>What does the knife change?</b>'
				],
				changes: ['+ a whole onion', '+ a cut onion giving off something'],
				metrics: { cells: '?', gas: '?' },
				scene: { entities: opening() }
			},
			{
				short: 'Kept apart',
				chapter: 'derive',
				title: 'Enzyme and substrate live in different rooms',
				body: [
					'Each onion cell stores an enzyme, <b>alliinase</b>, in its vacuole. Its substrate, a group of sulfur-containing compounds, is kept in the cytoplasm outside.',
					'The vacuole’s membrane keeps them apart. In a whole onion they never meet, so nothing is made. It is the same set-up as the browning enzyme in an apple.'
				],
				changes: ['− the onions', '+ one onion cell', '+ where the enzyme and its substrate sit'],
				metrics: { cells: 'whole', gas: 'none' },
				scene: { entities: cellStep() }
			},
			{
				short: 'Two enzymes',
				chapter: 'derive',
				title: 'Cutting starts a two-enzyme chain',
				body: [
					'A knife breaks open thousands of cells. Alliinase meets the sulfur compounds and turns them into a short-lived <b>sulfenic acid</b>.',
					'A second enzyme, <b>lachrymatory-factor synthase</b> (LFS; <i>lacrima</i> is Latin for tear), turns that acid into a gas, syn-propanethial-S-oxide. This is the <b>tear gas</b>. Japanese scientists led by Shinsuke Imai reported this second enzyme in 2002.'
				],
				callout: {
					kind: 'warn',
					text: 'The tear gas is not stored in the onion, waiting to escape. It is made in the seconds after the cells break, which is why a whole onion is harmless.'
				},
				changes: ['− the cell', '+ the chain: substrate, alliinase, sulfenic acid, LFS, tear gas'],
				metrics: { cells: 'broken', gas: 'being made' },
				scene: { entities: chain() }
			},
			{
				short: 'At the eye',
				chapter: 'insight',
				title: 'The gas reaches your eyes',
				body: [
					'The gas drifts up from the board to your face. At the moist front of the eye it sets off <b>nerve endings</b> in the cornea, the clear window over the iris.',
					'The nerves signal the <b>tear glands</b>, which pour out tears to wash the irritant away. The tears are a reflex: you cannot stop them by trying.'
				],
				changes: ['− the chain', '+ an eye, its tear gland and the gas arriving'],
				metrics: { cells: 'broken', gas: 'at the eye' },
				scene: { entities: eyeStep() }
			},
			{
				short: 'A colder onion',
				chapter: 'explore',
				title: 'Chill the onion, slow the enzymes',
				body: [
					'Drag the slider to change the onion’s temperature. Enzymes work more slowly in the cold. For many enzymes the rate roughly halves for every 10 °C cooler, the rule from the enzymes course.',
					'A cold onion also lets less of the gas evaporate. Fewer molecules reach your eyes, so a fridge-cold onion stings less.'
				],
				changes: [
					'− the eye',
					'+ a cut onion at a temperature you choose',
					'+ enzyme speed compared with 25 °C'
				],
				metrics: temp(25).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'T', label: 'Onion temperature (°C)', min: 5, max: 35, step: 5, value: 25 }
					]
				},
				scene: temp(25).scene,
				live: (v) => temp(Number(v.T))
			},
			{
				short: 'A sharper knife',
				chapter: 'insight',
				title: 'A sharp knife breaks fewer cells',
				body: [
					'Back to the knife. A sharp blade slices cleanly through one layer of cells. A blunt one crushes cells several layers deep, so more alliinase meets its substrate and more tear gas is made.',
					'So the opening question has its answer: the knife breaks the walls between an enzyme and its substrate.'
				],
				callout: {
					kind: 'insight',
					text: 'In 2008 scientists in New Zealand and Japan switched off the gene for LFS in onions. Cut, those onions gave off far less tear gas, which confirmed that this one enzyme makes it.'
				},
				changes: ['− the slider', '+ the cut edge under a sharp and a blunt knife'],
				metrics: { cells: 'fewer broken', gas: 'less' },
				scene: { entities: knives() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>In an onion cell the <b>enzyme</b> alliinase (vacuole) and its <b>substrate</b>, sulfur compounds (cytoplasm), are kept apart by a membrane.</li><li>Cutting breaks cells: alliinase makes a sulfenic acid, and a second enzyme, <b>LFS</b>, turns it into the tear gas.</li><li>The gas sets off nerve endings in the cornea, and the tear glands respond.</li><li>Cold slows the enzymes and the gas; a sharp knife breaks fewer cells.</li><li>Botany used: enzymes; heat, acid and enzyme blockers.</li></ul>'
				],
				changes: ['− the knives', '+ the rules'],
				metrics: { cells: 'broken', gas: 'made' },
				scene: {
					entities: {
						...cutOnion(170, 220),
						rules: panel(320, 90, 455, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A cook microwaves a whole onion until it is hot right through, lets it cool, then chops it. What happens?',
				choices: [
					{ text: 'Her eyes water more, because heat sped up the enzymes' },
					{
						text: 'Her eyes water much less, because the heat denatured the enzymes',
						correct: true
					},
					{ text: 'The same as usual: the tear gas was already in the onion' }
				],
				explain:
					'Thorough heating denatures alliinase and LFS, so breaking the cells no longer makes tear gas; cooked onion does not sting.'
			},
			{
				kind: 'choice',
				question: 'Why does a whole onion not make your eyes water?',
				choices: [
					{ text: 'Its papery skin holds the tear gas in' },
					{ text: 'Its cells are alive, so the enzyme is switched off' },
					{ text: 'The tear gas only forms in the eye' },
					{
						text: 'The enzyme and its substrate are in different parts of each cell, so they never meet',
						correct: true
					}
				],
				explain:
					'Membranes keep alliinase in the vacuole and its substrate in the cytoplasm until cells are broken.'
			},
			{
				kind: 'choice',
				question:
					'Onions with the LFS gene switched off still taste of onion but hardly sting. What does that show?',
				choices: [
					{ text: 'LFS is the enzyme that makes the tear gas', correct: true },
					{ text: 'Alliinase is not needed for the tear gas' },
					{ text: 'The tear gas gives onion its flavour' }
				],
				explain: 'Remove LFS and the sulfenic acid forms flavour compounds instead of the tear gas.'
			}
		]
	}
};

export default study;
