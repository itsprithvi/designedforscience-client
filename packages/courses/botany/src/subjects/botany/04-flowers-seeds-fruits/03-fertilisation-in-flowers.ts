import type { Entity } from '@dfs/engine';
import { flower } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 04, fertilisation-in-flowers.
 * Facts (NCERT Class 12 "Sexual Reproduction in Flowering Plants"; Raven;
 * Campbell): the pistil accepts compatible pollen and rejects the wrong kind
 * (other species, or own pollen in self-incompatible plants). A pollen grain
 * germinates into a pollen tube that grows through the stigma and style;
 * chemical signals from the ovule (its synergids) guide it; it usually
 * enters the ovule through the micropyle. The tube carries two male gametes
 * (in many species the second forms during tube growth from the generative
 * cell). One fuses with the egg: the zygote, which becomes the embryo; the
 * second fuses with another cell (left for double-fertilisation). After
 * fertilisation: ovule → seed, ovary → fruit, ovary wall → fruit wall
 * (pericarp); petals and stamens usually wither and fall; sepals stay on in
 * some (brinjal, tomato). NCERT activity: pollen in sugar solution grows
 * tubes in about 15–30 minutes. Maize: each silk is the style (and stigma)
 * of one female flower; each kernel forms from one fertilised ovule, so
 * unpollinated silks leave gaps on the cob.
 *
 * Built from generic shapes: the stigma close-up (step 2), the microscope
 * field (step 5), the ovule section (steps 6-7), the maize cob (step 8) and
 * the young fruit (step 9).
 */

type Entities = Record<string, Entity>;

function ell(cx: number, cy: number, rx: number, ry: number, n = 24, a0 = 0, a1 = 360): number[] {
	const out: number[] = [];
	const full = a1 - a0 >= 360;
	const steps = full ? n : n + 1;
	for (let i = 0; i < steps; i++) {
		const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A wavy tube from (x, y) of length `len` heading at `deg` degrees. */
function tube(x: number, y: number, len: number, deg: number): number[] {
	const a = (deg * Math.PI) / 180;
	const pts: number[] = [];
	for (let i = 0; i <= 8; i++) {
		const t = (len * i) / 8;
		const w = 4 * Math.sin(i * 1.1);
		pts.push(
			Math.round(x + Math.cos(a) * t - Math.sin(a) * w),
			Math.round(y + Math.sin(a) * t + Math.cos(a) * w)
		);
	}
	return pts;
}

// ── Steps 1-4: the flower and the growing tube ──────────────────────────────
function onFlower(tubeLen: number, labels: string[], highlight?: string[]): Entities {
	return {
		f: flower(290, 225, 'insect', { pollen: true, pollenTube: tubeLen, labels, highlight })
	};
}

function opening(): Entities {
	return {
		...onFlower(0, ['stigma', 'ovule', 'pollen'], ['stigma', 'ovule']),
		info: panel(
			540,
			130,
			230,
			[
				'Pollen: on the stigma',
				'Egg: inside an ovule,',
				'deep in the ovary',
				'How does it get there?'
			],
			{
				title: 'The gap',
				size: 15,
				lineH: 30,
				highlight: 3
			}
		)
	};
}

// ── Step 2: the stigma checks the pollen ────────────────────────────────────
function stigmaCheck(): Entities {
	const out: Entities = {
		...onFlower(0, ['stigma'], ['stigma']),
		zoom: circle(630, 215, 120, { tone: 'ink' }),
		zl: segment(310, 140, 510, 200, { tone: 'muted', width: 1.2, dashed: true }),
		surf: polygon(
			[550, 300, 575, 285, 600, 300, 625, 285, 650, 300, 675, 285, 700, 300, 712, 292],
			{ tone: 'result', width: 2.5, open: true }
		),
		good: circle(585, 255, 16, { tone: 'given', filled: true }),
		goodT: polygon(tube(585, 271, 40, 90), { tone: 'accent', width: 3, open: true }),
		bad: circle(675, 255, 16, { tone: 'muted', filled: true }),
		badX: text(708, 255, '×', { size: 26, tone: 'error' }),
		goodL: text(585, 145, 'right kind:', { size: 15 }),
		goodL2: text(585, 166, 'grows a tube', { size: 15, bold: false }),
		badL: text(680, 200, 'wrong kind', { size: 15, tone: 'error' }),
		zoomT: text(630, 362, 'the stigma surface, magnified', { size: 14, bold: false })
	};
	return out;
}

// ── Step 5: pollen grains growing tubes on a slide ──────────────────────────
function slide(): Entities {
	const out: Entities = {
		field: circle(330, 225, 175, { tone: 'ink' }),
		bar: segment(300, 368, 330, 368, { tone: 'ink', width: 3 }),
		barT: text(315, 386, '50 µm', { size: 14 }),
		cap: text(330, 422, 'pollen in sugar solution, light microscope', { size: 15, bold: false })
	};
	const grains: [number, number, number, number][] = [
		[230, 140, 90, 20],
		[330, 110, 0, 0],
		[400, 170, 70, 150],
		[260, 250, 60, 100],
		[350, 280, 85, 0],
		[200, 320, 40, 60],
		[450, 215, 0, 0],
		[300, 190, 50, 150]
	];
	grains.forEach(([x, y, len, deg], i) => {
		out[`g${i}`] = circle(x, y, 12, { tone: 'given', filled: true });
		if (len > 0)
			out[`t${i}`] = polygon(
				tube(
					x + 12 * Math.cos((deg * Math.PI) / 180),
					y + 12 * Math.sin((deg * Math.PI) / 180),
					len,
					deg
				),
				{ tone: 'accent', width: 2.5, open: true }
			);
	});
	out.info = panel(
		545,
		110,
		225,
		['A drop of sugar solution', 'Add fresh pollen', 'Wait about 30 minutes', 'Tubes grow out'],
		{
			title: 'Try it',
			size: 15,
			lineH: 30
		}
	);
	return out;
}

// ── Steps 6-7: inside the ovule ─────────────────────────────────────────────
function ovule(fused: boolean): Entities {
	const out: Entities = {
		outer: polygon(ell(400, 250, 130, 150, 30, -80, 260), {
			tone: 'unknown',
			width: 2.5,
			open: true
		}),
		inner: polygon(ell(400, 250, 112, 132, 30, -82, 262), {
			tone: 'unknown',
			width: 2,
			open: true
		}),
		sac: polygon(ell(400, 262, 55, 100), { tone: 'unknown', fill: 0.08, width: 1.8 }),
		syn1: circle(380, 176, 9, { tone: 'muted', filled: true }),
		syn2: circle(420, 176, 9, { tone: 'muted', filled: true }),
		egg: circle(400, 196, 15, { tone: fused ? 'unknown' : 'error', filled: true }),
		cen: circle(400, 280, 12, { tone: 'muted', filled: true }),
		ptube: polygon([400, 30, 396, 60, 402, 90, 398, 120, 400, 160], {
			tone: 'accent',
			width: 3.5,
			open: true
		}),
		m1: circle(fused ? 400 : 399, fused ? 196 : 118, 6, { tone: 'blue', filled: true }),
		m2: circle(fused ? 412 : 400, fused ? 280 : 140, 6, { tone: 'blue', filled: true }),
		// Labels (leaders end on the parts).
		lT: segment(402, 60, 560, 60, { tone: 'muted', width: 1.2 }),
		tT: text(568, 60, 'pollen tube', { size: 15, anchor: 'start', tone: 'accent' }),
		lM: segment(408, 104, 560, 104, { tone: 'muted', width: 1.2 }),
		tM: text(568, 104, 'micropyle: a gap', { size: 15, anchor: 'start' }),
		tM2: text(568, 126, 'in the coats', { size: 15, anchor: 'start' }),
		lE: segment(415, 196, 560, 196, { tone: 'muted', width: 1.2 }),
		tE: text(568, 196, fused ? 'zygote: egg + male cell' : 'egg cell', {
			size: 15,
			anchor: 'start',
			tone: fused ? 'unknown' : 'error'
		}),
		lO: segment(530, 260, 560, 300, { tone: 'muted', width: 1.2 }),
		tO: text(568, 300, 'ovule coats', { size: 15, anchor: 'start', tone: 'unknown' }),
		lS: segment(345, 280, 230, 330, { tone: 'muted', width: 1.2 }),
		tS: text(222, 330, 'embryo sac', { size: 15, anchor: 'end', tone: 'unknown' }),
		note: text(400, 425, 'An ovule cut open; simplified, not to scale', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
	// Pointer for the male cells: to the tube before, to the second cell after.
	out.lC = fused
		? segment(200, 150, 407, 276, { tone: 'muted', width: 1.2 })
		: segment(200, 140, 392, 128, { tone: 'muted', width: 1.2 });
	out.tC = text(192, 140, fused ? 'second male cell' : 'two male cells', {
		size: 15,
		anchor: 'end',
		tone: 'blue'
	});
	return out;
}

// ── Step 8: a maize cob with gaps ───────────────────────────────────────────
function cob(): Entities {
	const cx = 230;
	const cy = 235;
	const out: Entities = {
		cob: polygon(ell(cx, cy, 62, 160, 32), { tone: 'given', fill: 0.12, width: 2 })
	};
	const gaps = new Set(['2-1', '3-3', '5-4', '7-0', '8-2', '8-3', '11-1', '12-3']);
	for (let r = 0; r < 14; r++) {
		const y = 105 + 20 * r;
		const half = 62 * Math.sqrt(Math.max(0, 1 - ((y - cy) / 160) ** 2));
		for (let c = 0; c < 5; c++) {
			const x = cx - 40 + 20 * c;
			if (Math.abs(x - cx) + 9 > half) continue;
			if (gaps.has(`${r}-${c}`)) continue;
			out[`k${r}-${c}`] = circle(x, y, 8, { tone: 'given', filled: true });
		}
	}
	for (let i = 0; i < 7; i++)
		out[`silk${i}`] = segment(cx, 78, cx - 60 + 20 * i, 30, { tone: 'given', width: 1.5 });
	out.gapL = segment(cx + 40, 205, 330, 205, { tone: 'muted', width: 1.2 });
	out.gapT = text(338, 205, 'a gap: no kernel', { size: 15, anchor: 'start' });
	out.silkT = text(cx + 80, 40, 'silks', { size: 15, anchor: 'start' });
	out.info = panel(
		440,
		210,
		330,
		[
			'Each silk is the long style',
			'of one female flower',
			'One pollen grain, one tube,',
			'one ovule, one kernel'
		],
		{
			title: 'One tube per ovule',
			size: 15,
			lineH: 30
		}
	);
	return out;
}

// ── Step 9: from flower to fruit ────────────────────────────────────────────
function becomes(): Entities {
	const out: Entities = {
		f: flower(170, 140, 'insect', { s: 0.5, label: 'flower' }),
		arrow: segment(290, 150, 370, 150, { tone: 'muted', width: 2.5, arrow: 'end' }),
		fruit: polygon(ell(480, 150, 75, 58), { tone: 'result', fill: 0.25, width: 2.5 }),
		stalk: segment(480, 208, 480, 236, { tone: 'result', width: 5 }),
		sep1: polygon([480, 210, 440, 224, 452, 214], { tone: 'result', fill: 0.5, width: 1.5 }),
		sep2: polygon([480, 210, 520, 224, 508, 214], { tone: 'result', fill: 0.5, width: 1.5 }),
		fruitT: text(620, 150, 'young fruit', { size: 16, anchor: 'start' }),
		t: table(
			110,
			268,
			[
				['Before', 'After fertilisation'],
				['ovule', 'seed'],
				['ovary', 'fruit'],
				['ovary wall', 'fruit wall'],
				['petals, stamens', 'usually wither and fall']
			],
			{ colW: [250, 330], rowH: 30, header: true, size: 15 }
		)
	};
	[
		[452, 130],
		[488, 122],
		[470, 168],
		[508, 160]
	].forEach(([x, y], i) => {
		out[`sd${i}`] = polygon(ell(x!, y!, 11, 8, 12), { tone: 'accent', fill: 0.5, width: 1.5 });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'fertilisation-in-flowers',
	title: 'From pollen to seed',
	summary:
		'A pollen grain lands on a stigma, but the egg is hidden deep inside the ovary. Follow the pollen tube down to it, and see how a fertilised flower turns into a fruit full of seeds.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['pollination'],
	metrics: [{ key: 'tube', label: 'Pollen tube' }],
	goals: [
		{ text: 'Describe how the pollen tube reaches the ovule', step: 4 },
		{ text: 'Say what happens at fertilisation', step: 7 },
		{ text: 'Explain why each seed needs its own pollen grain', step: 8 },
		{ text: 'Name what the ovule and ovary become', step: 9 }
	],
	steps: [
		{
			short: 'Out of reach',
			chapter: 'problem',
			title: 'The egg is out of reach',
			body: [
				'A bee has left a grain of pollen on a stigma. Pollen carries the male cells. The female cell, the <b>egg</b>, sits inside an ovule, deep inside the ovary.',
				'In many flowers that is a centimetre or more away, through solid tissue. A pollen grain has no legs and cannot swim. <b>How does a male cell get to the egg?</b>'
			],
			changes: [
				'+ a flower with pollen on its stigma',
				'+ the stigma and an ovule highlighted',
				'+ panel: the gap'
			],
			metrics: { tube: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'The stigma checks',
			chapter: 'explore',
			title: 'First, the stigma checks the pollen',
			body: [
				'A stigma catches all sorts of pollen. It works like a gatekeeper: pollen of the right kind is accepted, and pollen from another kind of plant usually fails to grow.',
				'Many plants also reject their own pollen, which pushes them towards cross-pollination. Accepted pollen takes up water and sugar from the sticky stigma and starts to grow.'
			],
			changes: ['~ the stigma highlighted', '+ a close-up: one grain grows, one is rejected'],
			metrics: { tube: 'starting' },
			scene: { entities: stigmaCheck() }
		},
		{
			short: 'A tube grows',
			chapter: 'explore',
			title: 'The pollen grain grows a tube',
			body: [
				'The pollen grain grows a long, thin tube. It pushes into the stigma and down through the style, growing at its tip like a root hair.',
				'The male cells travel inside the tube, near its growing tip. By the time it arrives there are <b>two male cells</b> in it.'
			],
			changes: ['− close-up', '+ a pollen tube, halfway down the style'],
			metrics: { tube: 'halfway' },
			scene: { entities: onFlower(0.5, ['pollenTube', 'style'], ['pollenTube', 'style']) }
		},
		{
			short: 'Reaching an ovule',
			chapter: 'explore',
			title: 'Steered to an ovule',
			body: [
				'The tube does not wander at random. Chemical signals released from inside each ovule guide its tip, like a scent trail.',
				'It reaches an ovule and usually enters through a tiny gap in the ovule’s coats, the <b>micropyle</b>. This whole journey is the <b>pollen tube</b>’s job.'
			],
			changes: ['~ the pollen tube grows down to an ovule'],
			metrics: { tube: 'at an ovule' },
			scene: { entities: onFlower(1, ['pollenTube', 'ovule'], ['pollenTube', 'ovule']) }
		},
		{
			short: 'See it on a slide',
			chapter: 'prove',
			title: 'How do we know? Watch tubes grow',
			body: [
				'You can see this for yourself. Dust fresh pollen from a flower such as balsam, pea or periwinkle into a drop of sugar solution on a glass slide.',
				'Under a light microscope, within about half an hour many grains grow tubes. The sugar does the stigma’s job of feeding them.'
			],
			callout: {
				kind: 'tip',
				text: 'Some grains never grow, and different flowers work at different speeds. Fresh pollen from an open flower gives the best result.'
			},
			changes: [
				'− flower',
				'+ a microscope view: pollen grains with tubes',
				'+ scale bar and method'
			],
			metrics: { tube: 'seen growing' },
			scene: { entities: slide() }
		},
		{
			short: 'Inside the ovule',
			chapter: 'explore',
			title: 'Inside the ovule',
			body: [
				'Zoom into one ovule. It has protective coats with a gap, the micropyle. Inside is a small sac of cells, the <b>embryo sac</b>, and near the micropyle end sits the <b>egg cell</b>.',
				'The pollen tube grows in through the micropyle, and its tip bursts open inside the embryo sac, releasing the two male cells.'
			],
			changes: [
				'− slide',
				'+ an ovule in section: coats, micropyle, embryo sac, egg',
				'+ the pollen tube arriving with two male cells'
			],
			metrics: { tube: 'inside' },
			scene: { entities: ovule(false) }
		},
		{
			short: 'Fertilisation',
			chapter: 'insight',
			title: 'Two cells become one',
			body: [
				'One male cell fuses with the egg cell. This fusion is <b>fertilisation</b>. The single new cell is the <b>zygote</b>; it will divide again and again to become the <b>embryo</b>, the tiny plant inside a seed.',
				'The second male cell fuses with another cell in the embryo sac. Flowering plants are unusual in using both; the lesson on <b>double fertilisation</b> explains what that second fusion makes.'
			],
			callout: {
				kind: 'warn',
				text: 'Pollination and fertilisation are not the same. Pollination is pollen landing on a stigma; fertilisation happens later, inside the ovule, when a male cell fuses with the egg.'
			},
			changes: [
				'~ one male cell fuses with the egg: the zygote',
				'~ the second male cell moves to another cell'
			],
			metrics: { tube: 'done' },
			scene: { entities: ovule(true) }
		},
		{
			short: 'One tube, one seed',
			chapter: 'insight',
			title: 'Why a corn cob has gaps',
			body: [
				'Each ovule needs its own pollen grain and its own tube. A maize cob shows this. Each “silk” is the very long style of one female flower, and each kernel grows from one ovule.',
				'If a silk catches no pollen, its ovule is never fertilised and no kernel forms. Farmers see the result as gaps on the cob, often after hot, dry weather during flowering.'
			],
			changes: ['− ovule', '+ a maize cob with silks and some missing kernels'],
			scene: { entities: cob() }
		},
		{
			short: 'Flower to fruit',
			chapter: 'insight',
			title: 'Then the flower changes',
			body: [
				'Once its ovules are fertilised, the flower’s job changes. Each fertilised <b>ovule</b> grows into a <b>seed</b>, with the embryo inside. The <b>ovary</b> swells around them into the <b>fruit</b>, and its wall becomes the fruit wall.',
				'Petals and stamens usually wither and fall. In some plants, like brinjal and tomato, the sepals stay on, as the green cap on top of the fruit.'
			],
			changes: [
				'− cob',
				'+ a flower turning into a young fruit with seeds',
				'+ table: what becomes what'
			],
			scene: { entities: becomes() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The stigma accepts pollen of the right kind; the grain grows a <b>pollen tube</b> down the style.</li><li>Chemical signals guide the tube to an ovule; it usually enters through the <b>micropyle</b>.</li><li>The tube carries <b>two male cells</b>. One fuses with the <b>egg</b>: <b>fertilisation</b>, making a <b>zygote</b> that becomes the <b>embryo</b>.</li><li>Each seed needs its own pollen grain and tube (gaps on a maize cob).</li><li>Afterwards: <b>ovule → seed</b>, <b>ovary → fruit</b>, petals and stamens usually fall.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what is packed inside a seed, and what wakes it up.'
			},
			changes: ['~ the flower with its pollen tube complete'],
			metrics: { tube: 'done' },
			scene: {
				entities: {
					f: flower(400, 215, 'insect', {
						pollen: true,
						pollenTube: 1,
						labels: ['pollenTube', 'ovule', 'stigma', 'ovary']
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A melon has 400 seeds. At least how many pollen grains must have grown tubes to its ovules?',
			choices: [
				{ text: 'One, because one grain fertilises the whole ovary' },
				{ text: 'About 400, one for each seed', correct: true },
				{ text: 'Two, one for each male cell' }
			],
			explain: 'Each seed comes from one ovule, and each ovule needs its own pollen tube.'
		},
		{
			kind: 'choice',
			question: 'Which statement about pollination and fertilisation is correct?',
			choices: [
				{ text: 'They are two names for the same event' },
				{ text: 'Fertilisation happens first, then pollination' },
				{
					text: 'Pollination puts pollen on the stigma; fertilisation later fuses a male cell with the egg',
					correct: true
				},
				{ text: 'Fertilisation takes place on the stigma' }
			],
			explain:
				'Pollen lands on the stigma first; only after the tube reaches the ovule does a male cell fuse with the egg.'
		},
		{
			kind: 'choice',
			question: 'After fertilisation, what does the ovary of a tomato flower become?',
			choices: [
				{ text: 'The tomato fruit', correct: true },
				{ text: 'A single tomato seed' },
				{ text: 'The green cap of sepals' },
				{ text: 'The embryo' }
			],
			explain: 'The ovary swells into the fruit, and the ovules inside it become the seeds.'
		},
		{
			kind: 'choice',
			question: 'Why can a pollen grain reach an egg buried deep inside the ovary?',
			choices: [
				{ text: 'The male cells swim through the style' },
				{ text: 'Insects push the pollen down the style' },
				{ text: 'It grows a tube that carries the male cells down to the ovule', correct: true }
			],
			explain:
				'Flowering plants do not need water for their male cells to swim; the pollen tube delivers them.'
		}
	]
};

export default lesson;
