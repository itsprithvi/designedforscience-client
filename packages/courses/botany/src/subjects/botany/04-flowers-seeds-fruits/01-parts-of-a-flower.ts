import type { Entity } from '@dfs/engine';
import { flower } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 04, parts-of-a-flower.
 * Facts (NCERT Class 11 "Morphology of Flowering Plants"; Raven): china rose
 * (Hibiscus rosa-sinensis) has 5 sepals (plus a ring of small bracts, the
 * epicalyx, not drawn), 5 petals, many stamens whose filaments are joined
 * into a tube round the style, and a pistil of 5 joined carpels with 5
 * stigmas. Four whorls: calyx, corolla, androecium, gynoecium, on the
 * thalamus (receptacle). Unisexual: maize and cucumber have male and female
 * flowers on one plant; papaya trees are usually male or female (some
 * varieties have bisexual flowers, hence "usually"). NCERT: "the flower is a
 * modified shoot": the apex turns into a floral meristem, internodes stay
 * short, floral parts form at successive nodes instead of leaves. Double
 * flowers (many roses, double hibiscus): extra petals grow where stamens
 * would be.
 *
 * Built from generic shapes: the plate of hibiscus parts (step 1), the floral
 * rings (step 6), the shoot that squashes into a flower (steps 8-9) and the
 * single and double flowers seen from above (step 9).
 */

type Entities = Record<string, Entity>;

/** A pointed leaf or petal blade from (x0, y0) to (x1, y1), `w` at its widest. */
function blade(x0: number, y0: number, x1: number, y1: number, w: number): number[] {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	const nx = -dy / len;
	const ny = dx / len;
	const side: number[][] = [];
	const n = 8;
	for (let i = 0; i <= n; i++) {
		const t = i / n;
		const h = w * Math.sin(Math.PI * t) * (1 - 0.3 * t);
		side.push([x0 + dx * t, y0 + dy * t, h]);
	}
	const pts: number[] = [];
	for (const [x, y, h] of side) pts.push(Math.round(x! + nx * h!), Math.round(y! + ny * h!));
	for (const [x, y, h] of [...side].reverse())
		pts.push(Math.round(x! - nx * h!), Math.round(y! - ny * h!));
	return pts;
}

/** Points of an ellipse. */
function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

// ── Step 1: a hibiscus taken apart on a plate ───────────────────────────────
function plate(): Entities {
	const out: Entities = {
		plate: circle(400, 250, 175, { tone: 'muted' }),
		ask: text(400, 42, 'What is each piece for?', { size: 22 })
	};
	// Five petals, standing in a row.
	[285, 342, 400, 458, 515].forEach((x, i) => {
		out[`pe${i}`] = polygon(blade(x, 220, x, 112, 26), { tone: 'error', fill: 0.35, width: 2 });
	});
	// Five sepals, small and green.
	[262, 284, 306, 328, 350].forEach((x, i) => {
		out[`se${i}`] = polygon(blade(x, 320, x, 268, 9), { tone: 'result', fill: 0.5, width: 1.8 });
	});
	// The stamen tube with anthers near its end.
	out.tube = segment(392, 300, 500, 300, { tone: 'given', width: 6 });
	[462, 474, 486, 498, 510].forEach((x, i) => {
		out[`an${i}`] = circle(x, i % 2 ? 291 : 309, 4, { tone: 'given', filled: true });
	});
	// The pistil: ovary, style and five stigmas.
	out.ovary = polygon(ell(352, 372, 18, 14), { tone: 'result', fill: 0.25, width: 2 });
	out.style = segment(370, 372, 470, 372, { tone: 'result', width: 3 });
	[362, 367, 372, 377, 382].forEach((y, i) => {
		out[`st${i}`] = circle(476, y, 4, { tone: 'result', filled: true });
	});
	out.q1 = text(570, 165, '?', { size: 34, tone: 'unknown' });
	out.q2 = text(230, 294, '?', { size: 34, tone: 'unknown' });
	out.q3 = text(545, 300, '?', { size: 34, tone: 'unknown' });
	out.q4 = text(520, 372, '?', { size: 34, tone: 'unknown' });
	return out;
}

// ── Steps 2-5: building the flower ring by ring ─────────────────────────────
const RINGS = [
	{
		show: ['stalk', 'receptacle', 'sepal'],
		lines: ['Sepals: the calyx', 'Green, outermost', 'Protect the bud']
	},
	{
		show: ['stalk', 'receptacle', 'sepal', 'petal', 'nectary'],
		lines: ['Petals: the corolla', 'Large, coloured', 'Draw in animals']
	},
	{
		show: ['stalk', 'receptacle', 'sepal', 'petal', 'nectary', 'stamen'],
		lines: ['Stamens: male', 'Anther + filament', 'Anthers make pollen']
	},
	{
		show: ['stalk', 'receptacle', 'sepal', 'petal', 'nectary', 'stamen', 'carpel'],
		lines: ['Carpels: female', 'Stigma, style, ovary', 'Ovules become seeds']
	}
] as const;

function ring(i: number, highlight: string | string[]): Entities {
	const r = RINGS[i]!;
	return {
		f: flower(310, 215, 'insect', {
			show: [...r.show],
			highlight,
			labels:
				i === 2
					? ['anther', 'filament', 'stamen']
					: i === 3
						? ['stigma', 'style', 'ovary', 'ovule', 'carpel']
						: true
		}),
		info: panel(575, 140, 200, [...r.lines], { title: `Ring ${i + 1} of 4`, size: 15, lineH: 30 })
	};
}

// ── Step 6: four rings seen from above ──────────────────────────────────────
function rings(): Entities {
	const cx = 250;
	const cy = 228;
	const out: Entities = {};
	for (let k = 0; k < 5; k++) {
		const a = ((-90 + 72 * k) * Math.PI) / 180;
		const a2 = ((-54 + 72 * k) * Math.PI) / 180;
		out[`rs${k}`] = polygon(ell(cx + 160 * Math.cos(a2), cy + 160 * Math.sin(a2), 22, 22, 12), {
			tone: 'result',
			fill: 0.4,
			width: 1.8
		});
		out[`rp${k}`] = polygon(ell(cx + 115 * Math.cos(a), cy + 115 * Math.sin(a), 34, 34, 16), {
			tone: 'error',
			fill: 0.3,
			width: 2
		});
		out[`rc${k}`] = segment(cx, cy, cx + 30 * Math.cos(a2), cy + 30 * Math.sin(a2), {
			tone: 'teal',
			width: 2
		});
	}
	for (let k = 0; k < 10; k++) {
		const a = ((-90 + 36 * k) * Math.PI) / 180;
		out[`ra${k}`] = circle(cx + 62 * Math.cos(a), cy + 62 * Math.sin(a), 7, {
			tone: 'given',
			filled: true
		});
	}
	out.rcar = circle(cx, cy, 30, { tone: 'teal' });
	const L = (
		id: string,
		y: number,
		from: [number, number],
		word: string,
		sub: string,
		tone: 'result' | 'error' | 'given' | 'teal'
	) => {
		out[`${id}L`] = segment(from[0], from[1], 480, y, { tone: 'muted', width: 1.2 });
		out[`${id}T`] = text(490, y - 10, word, { size: 17, anchor: 'start', tone });
		out[`${id}S`] = text(490, y + 13, sub, { size: 15, anchor: 'start', bold: false });
	};
	L('k', 80, [cx + 94, cy - 129], 'calyx: sepals', 'outermost ring', 'result');
	L('c', 165, [cx + 109, cy - 36], 'corolla: petals', 'second ring', 'error');
	L('a', 235, [cx + 59, cy + 19], 'androecium: stamens', 'third ring (male)', 'given');
	L('g', 360, [cx + 18, cy + 22], 'gynoecium: carpels', 'centre (female)', 'teal');
	out.note = text(250, 425, 'Seen from above; simplified', {
		size: 14,
		bold: false,
		tone: 'muted'
	});
	return out;
}

// ── Step 7: where the male and female parts are ─────────────────────────────
function sexes(): Entities {
	return {
		both: flower(150, 175, 'insect', { s: 0.55, label: 'bisexual: both parts' }),
		male: flower(400, 175, 'insect', { s: 0.55, hide: ['carpel'], label: 'male: stamens only' }),
		fem: flower(650, 175, 'insect', { s: 0.55, hide: ['stamen'], label: 'female: carpel only' }),
		ex1: text(150, 330, 'hibiscus, mustard, pea', { size: 15, bold: false }),
		ex2: text(525, 330, 'maize, cucumber: both kinds on one plant', { size: 15, bold: false }),
		ex3: text(525, 360, 'papaya: usually on separate trees', { size: 15, bold: false })
	};
}

// ── Steps 8-9: a shoot whose leaves became the flower ───────────────────────
const NODES = [
	{ id: 'n0', tone: 'result' as const, word: 'sepals', y: 360, w: 16 },
	{ id: 'n1', tone: 'error' as const, word: 'petals', y: 290, w: 20 },
	{ id: 'n2', tone: 'given' as const, word: 'stamens', y: 220, w: 12 },
	{ id: 'n3', tone: 'teal' as const, word: 'carpels', y: 150, w: 12 }
];

function shoot(squashed: boolean): Entities {
	const sx = 220;
	const out: Entities = {
		stem: segment(sx, 420, sx, squashed ? 300 : 120, { tone: 'result', width: 6 })
	};
	NODES.forEach((n, i) => {
		const ty = squashed ? 330 - 12 * i - n.y : 0;
		const len = squashed ? 0.6 : 1;
		for (const s of [-1, 1]) {
			out[`${n.id}${s}`] = polygon(blade(sx, n.y, sx + s * 90, n.y - 30, n.w), {
				tone: n.tone,
				fill: 0.35,
				width: 2,
				ty,
				scaleX: len,
				origin: [sx, n.y]
			});
		}
		if (!squashed)
			out[`${n.id}T`] = text(330, n.y - 20, `leaves → ${n.word}`, {
				size: 15,
				anchor: 'start',
				tone: n.tone
			});
	});
	if (!squashed) {
		out.intL = segment(210, 298, 210, 346, { tone: 'accent', width: 2.5, arrow: 'both' });
		out.intT = text(200, 318, 'internode', {
			size: 15,
			anchor: 'end',
			tone: 'accent',
			bold: false
		});
	} else {
		out.sq = text(220, 220, 'internodes stay short', { size: 16, tone: 'accent' });
		out.arrow = segment(360, 300, 470, 300, { tone: 'muted', width: 2.5, arrow: 'end' });
		out.f = flower(620, 230, 'insect', { s: 0.75, label: 'a flower: a very short shoot' });
	}
	return out;
}

// ── Step 9: single and double flowers ───────────────────────────────────────
function topFlower(
	id: string,
	cx: number,
	cy: number,
	petals: number,
	R: number,
	col: number
): Entities {
	const out: Entities = {};
	for (let k = 0; k < petals; k++) {
		const ring = k < 5 ? 1 : 0.68;
		const a = ((k < 5 ? -90 + 72 * k : -54 + 72 * (k - 5)) * Math.PI) / 180;
		out[`${id}p${k}`] = polygon(
			blade(cx, cy, cx + R * ring * Math.cos(a), cy + R * ring * Math.sin(a), 30 * ring),
			{
				tone: 'error',
				fill: 0.28,
				width: 1.8
			}
		);
	}
	out[`${id}col`] = segment(cx, cy, cx + col, cy - col, { tone: 'given', width: 6 });
	return out;
}

function doubles(): Entities {
	return {
		...topFlower('a', 220, 215, 5, 120, 60),
		...topFlower('b', 580, 215, 10, 120, 18),
		aT: text(220, 375, 'single: 5 petals, long stamen tube', { size: 15 }),
		bT: text(580, 375, 'double: extra petals, few stamens', { size: 15 }),
		note: text(400, 415, 'The extra petals grow where stamens would be', {
			size: 16,
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'parts-of-a-flower',
	title: 'Taking a flower apart',
	summary:
		'Pull a hibiscus apart and you get a small pile of pieces. Find out what each one does, which parts are male and female, and why a botanist calls a flower a very short shoot.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['flowering-plants'],
	metrics: [{ key: 'rings', label: 'Rings found' }],
	goals: [
		{ text: 'Name the four rings of a flower and what each does', step: 6 },
		{ text: 'Find the parts of a stamen and a carpel', step: 5 },
		{ text: 'Tell bisexual flowers from male and female flowers', step: 7 },
		{ text: 'Explain why a flower counts as a modified shoot', step: 8 }
	],
	steps: [
		{
			short: 'A flower on a plate',
			chapter: 'problem',
			title: 'What is each piece for?',
			body: [
				'Pick a china rose (hibiscus, <i>Hibiscus rosa-sinensis</i>) and pull it apart on a plate. You get five red petals, five small green flaps, a long tube dusted with yellow, and a thin stalk with five knobs at its tip.',
				'Most flowers are built from the same four kinds of piece. <b>What is each one for?</b>'
			],
			changes: ['+ a plate with the pieces of one hibiscus', '+ a “?” beside each kind of piece'],
			metrics: { rings: '?' },
			scene: { entities: plate() }
		},
		{
			short: 'Sepals',
			chapter: 'explore',
			title: 'Outside: the green sepals',
			body: [
				'Put the flower back together, cut in half from top to bottom. It sits on the swollen tip of its stalk, the <b>receptacle</b> (NCERT calls it the <b>thalamus</b>).',
				'The outermost ring is green, leaf-like flaps: the <b>sepals</b>. Before the flower opened, they wrapped the bud and protected it. All the sepals together are the <b>calyx</b>.'
			],
			changes: [
				'− plate',
				'+ the flower stalk, receptacle and sepals, cut in half',
				'+ panel: ring 1'
			],
			metrics: { rings: 1 },
			scene: { entities: ring(0, 'sepal') }
		},
		{
			short: 'Petals',
			chapter: 'explore',
			title: 'Next: the petals',
			body: [
				'Inside the sepals is a ring of <b>petals</b>, usually large and brightly coloured. Together they are the <b>corolla</b>.',
				'Petals do not make seeds. Their colour and shape, and often a scent, draw in insects and birds. At their base many flowers have a <b>nectary</b> that makes sweet nectar, the reward for visiting.'
			],
			changes: ['+ petals and nectaries', '~ panel: ring 2'],
			metrics: { rings: 2 },
			scene: { entities: ring(1, ['petal', 'nectary']) }
		},
		{
			short: 'Stamens',
			chapter: 'explore',
			title: 'The male parts: stamens',
			body: [
				'Inside the petals are the <b>stamens</b>, the male parts. Each has a thin stalk, the <b>filament</b>, holding up a little bag, the <b>anther</b>. Anthers make <b>pollen</b>: the fine dust, often yellow, that rubs off on your fingers.',
				'In a hibiscus the filaments are joined into one long tube, with dozens of anthers along its upper part. That was the yellow-dusted tube on the plate.'
			],
			changes: ['+ stamens, labelled anther and filament', '~ panel: ring 3'],
			metrics: { rings: 3 },
			scene: { entities: ring(2, 'stamen') }
		},
		{
			short: 'Carpels',
			chapter: 'explore',
			title: 'The female parts: carpels',
			body: [
				'At the very centre is the female part, the <b>carpel</b>. Its sticky tip, the <b>stigma</b>, catches pollen. A stalk, the <b>style</b>, joins it to the swollen base, the <b>ovary</b>.',
				'Inside the ovary are tiny <b>ovules</b>. After fertilisation each ovule can become a seed, and the ovary becomes the fruit. A hibiscus has five carpels joined together, so it has five stigmas; the whole female part is often called the <b>pistil</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'In a hibiscus the style runs up through the middle of the stamen tube, with the five stigmas poking out of the end.'
			},
			changes: ['+ carpel: stigma, style, ovary and ovules', '~ panel: ring 4'],
			metrics: { rings: 4 },
			scene: { entities: ring(3, 'carpel') }
		},
		{
			short: 'Four rings',
			chapter: 'insight',
			title: 'Four rings, outside to inside',
			body: [
				'Look down on a flower from above and the parts sit in four rings, called <b>whorls</b>: sepals, then petals, then stamens, then carpels in the middle.',
				'Exam books give each ring a name: <b>calyx</b> (sepals), <b>corolla</b> (petals), <b>androecium</b> (stamens; <i>andro</i> = male) and <b>gynoecium</b> (carpels; <i>gyn</i> = female). The outer two protect and advertise. The inner two make the seeds.'
			],
			changes: ['− flower and panel', '+ the four rings seen from above, labelled'],
			metrics: { rings: 4 },
			scene: { entities: rings() }
		},
		{
			short: 'Male and female',
			chapter: 'explore',
			title: 'Not every flower has both',
			body: [
				'A hibiscus has stamens and carpels in the same flower: it is <b>bisexual</b>. Many plants instead make <b>unisexual</b> flowers, male or female.',
				'Maize carries its male flowers in the tassel at the top and its female flowers lower down, in the young cob. A cucumber vine has both kinds; only the female flowers have a tiny cucumber behind the petals. Papaya trees are usually either male or female.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every flower can make seeds. A male flower has no ovary, so it cannot turn into a fruit. That is why a male papaya tree usually bears no papayas.'
			},
			changes: ['− rings', '+ a bisexual, a male and a female flower', '+ examples of each'],
			scene: { entities: sexes() }
		},
		{
			short: 'A short shoot',
			chapter: 'derive',
			title: 'Where did the parts come from?',
			body: [
				'Sepals look like small leaves, and that is a clue. A shoot is a stem with leaves at its nodes, spaced out by stretches of stem called internodes.',
				'Now imagine a shoot tip that stops stretching. The internodes stay very short, and at each node, instead of ordinary leaves, it makes sepals, then petals, then stamens, then carpels.'
			],
			changes: [
				'− flowers',
				'+ a shoot with four pairs of leaves',
				'+ each pair tagged with the part it will become'
			],
			scene: { entities: shoot(false) }
		},
		{
			short: 'Squash the shoot',
			chapter: 'insight',
			title: 'A flower is a very short shoot',
			body: [
				'Squash the internodes and the four pairs of leaves end up stacked in four rings: a flower. Botanists describe the flower as a <b>modified shoot</b>, its parts as changed leaves.',
				'How do we know? In “double” roses and double hibiscus, extra petals grow where stamens should be: one kind of part can turn into another. In lab plants with certain genes switched off, every part of the flower grows as a leaf-like blade.'
			],
			changes: ['~ the internodes shrink; the leaves stack up', '+ the flower they become'],
			scene: { entities: shoot(true) }
		},
		{
			short: 'Double flowers',
			chapter: 'prove',
			title: 'Evidence you can see in a garden',
			body: [
				'Compare a single hibiscus with a double one. The double flower has many more petals, and its stamen tube is short, with few anthers.',
				'The extra petals took the place of stamens. If flower parts were not built on one shared plan, one part could not swap for another like this.'
			],
			changes: ['− shoot', '+ a single and a double hibiscus seen from above'],
			scene: { entities: doubles() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A flower sits on the <b>receptacle (thalamus)</b> at the tip of its stalk.</li><li>Four rings: <b>calyx</b> (sepals, protect the bud), <b>corolla</b> (petals, attract animals), <b>androecium</b> (stamens: <b>anther</b> + <b>filament</b>, make pollen), <b>gynoecium</b> (carpels: <b>stigma</b>, <b>style</b>, <b>ovary</b> with <b>ovules</b>).</li><li><b>Bisexual</b> flowers have both stamens and carpels; <b>unisexual</b> flowers have one (maize, cucumber, papaya).</li><li>A flower is a <b>modified shoot</b>: very short internodes, leaves changed into floral parts.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how pollen gets from an anther to a stigma, with bees, wind, water and some clever trickery.'
			},
			changes: ['+ the whole flower, every part labelled'],
			metrics: { rings: 4 },
			scene: { entities: { f: flower(400, 215, 'insect', { labels: true }) } }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A gardener has one papaya tree. It flowers every year but never bears fruit. The most likely reason is…',
			choices: [
				{ text: 'it is a male tree, and its flowers have no ovary', correct: true },
				{ text: 'its petals are too small to attract insects' },
				{ text: 'papaya fruits grow from the sepals, which it lacks' },
				{ text: 'it needs more fertiliser to turn its flowers into fruit' }
			],
			explain:
				'Fruits grow from the ovary, and a male flower has stamens but no carpel, so no ovary.'
		},
		{
			kind: 'choice',
			question: 'Which part of a flower catches pollen?',
			choices: [
				{ text: 'The anther' },
				{ text: 'The ovule' },
				{ text: 'The filament' },
				{ text: 'The stigma', correct: true }
			],
			explain: 'The sticky stigma at the tip of the carpel catches pollen; anthers make it.'
		},
		{
			kind: 'choice',
			question: 'Why do botanists call a flower a modified shoot?',
			choices: [
				{ text: 'Because flowers always grow at the top of the main stem' },
				{
					text: 'Because its parts form at nodes on a very short stem, in place of leaves',
					correct: true
				},
				{ text: 'Because petals make food from sunlight like leaves do' }
			],
			explain:
				'A flower is a shoot tip whose internodes stay short and whose nodes bear floral parts instead of ordinary leaves.'
		},
		{
			kind: 'choice',
			question: 'Going from the outside of a flower to its centre, which order is right?',
			choices: [
				{ text: 'Petals, sepals, carpels, stamens' },
				{ text: 'Sepals, stamens, petals, carpels' },
				{ text: 'Sepals, petals, stamens, carpels', correct: true }
			],
			explain: 'Calyx, corolla, androecium, gynoecium: sepals outside, carpels in the middle.'
		}
	]
};

export default lesson;
