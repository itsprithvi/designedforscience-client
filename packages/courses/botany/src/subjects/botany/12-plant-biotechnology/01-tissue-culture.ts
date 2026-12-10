import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { cell, plant } from '@dfs/kit-bio-2d';
import { circle, grid, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 12, tissue-culture.
 * Callus, carrot root, shoot tips and the culture jars' contents are built
 * from generic shapes (polygon, circle, segment); the kit has no tissue
 * culture entity. Plantlets are the kit's `plant` drawn small without soil.
 *
 * Facts: Haberlandt proposed culturing single plant cells in 1902 (his cells
 * did not divide). F. C. Steward's group grew whole carrot plants from root
 * (phloem) cells in liquid medium with coconut milk, published 1958.
 * Skoog and Miller (1957, tobacco pith): high auxin : cytokinin gives roots,
 * high cytokinin : auxin gives shoots, a balance keeps callus growing.
 * Murashige and Skoog medium, 1962. NCERT: meristems of infected plants are
 * free of virus (banana, sugarcane, potato); plants from micropropagation are
 * genetically identical ("somaclones"); pomato from fused tomato and potato
 * protoplasts. The ×3 per 4-week round is an illustrative round number.
 */

type Entities = Record<string, Entity>;

const MEDIUM = { liquid: 'given', liquidAlpha: 0.22 } as const;

/** A small plantlet standing with its base (soil line) at (x, yb). */
function plantlet(x: number, yb: number, s: number, o: Record<string, unknown> = {}) {
	return plant(x, yb - 70 * s, 'dicot', {
		s,
		flower: false,
		soil: false,
		show: ['leaves', 'stem', 'roots'],
		...o
	});
}

/** An irregular lump (callus) of radius r centred at (cx, cy); same point count for tweening. */
function lump(cx: number, cy: number, r: number): number[] {
	const out: number[] = [];
	const wob = [1, 0.86, 1.05, 0.9, 1.08, 0.84, 1, 0.92, 1.06, 0.88, 1.02, 0.9];
	wob.forEach((k, i) => {
		const a = (i / wob.length) * Math.PI * 2;
		out.push(cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * 0.7);
	});
	return out;
}

/** The culture jar with its jelly-like medium; the medium surface is at y 306. */
function jar(x = 400): Entities {
	return {
		jar: glass('jar', x, 380, { w: 170, h: 200, fill: 0.37, ...MEDIUM }),
		jarL: text(x, 405, 'culture jar with medium', { size: 15, bold: false })
	};
}
const SURFACE = 306;

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	const out: Entities = {
		ban: plant(170, 235, 'monocot', { s: 0.72, flower: false }),
		banL: text(170, 405, 'one banana plant', { size: 16 }),
		arr: segment(320, 235, 440, 235, { arrow: 'end', width: 3, tone: 'muted' }),
		arrL: text(380, 210, 'one year', { size: 15, bold: false }),
		q: text(615, 70, '?', { size: 44, tone: 'unknown' }),
		manyL: text(615, 405, 'thousands of identical copies?', { size: 16, tone: 'result' })
	};
	for (let r = 0; r < 3; r++)
		for (let c = 0; c < 4; c++) out[`pl${r}${c}`] = plantlet(510 + c * 70, 170 + r * 80, 0.13);
	return out;
}

// ── Step 2: Steward's carrots ────────────────────────────────────────────────
function carrot(x: number, y: number): Entities {
	return {
		car: polygon([x - 30, y, x + 30, y, x + 6, y + 170, x - 6, y + 170], {
			tone: 'accent',
			fill: 0.55,
			width: 2
		}),
		carT0: segment(x, y, x - 24, y - 50, { width: 3, tone: 'result' }),
		carT1: segment(x, y, x, y - 58, { width: 3, tone: 'result' }),
		carT2: segment(x, y, x + 24, y - 50, { width: 3, tone: 'result' })
	};
}

function totipotency(): Entities {
	const cells: Entities = {};
	[
		[318, 300],
		[342, 310],
		[328, 322],
		[352, 290]
	].forEach(([x, y], i) => {
		cells[`fc${i}`] = circle(x!, y!, 7, { tone: 'result', filled: true });
	});
	const emb: Entities = {};
	[
		[505, 300],
		[519, 296],
		[512, 310],
		[526, 308],
		[498, 312],
		[512, 284]
	].forEach(([x, y], i) => {
		emb[`em${i}`] = circle(x!, y!, 8, { tone: 'result', filled: true });
	});
	return {
		top: text(400, 50, '1958: whole carrot plants from a few root cells', { size: 18 }),
		...carrot(110, 170),
		carL: text(110, 375, 'carrot root', { size: 15, bold: false }),
		a1: segment(160, 280, 245, 280, { arrow: 'end', width: 2.5, tone: 'muted' }),
		flask: glass('conical', 335, 345, { w: 120, h: 150, fill: 0.4, liquid: 'blue' }),
		...cells,
		flaskL: text(335, 375, 'loose cells in liquid', { size: 15, bold: false }),
		a2: segment(415, 280, 470, 280, { arrow: 'end', width: 2.5, tone: 'muted' }),
		...emb,
		embL: text(512, 375, 'tiny embryos', { size: 15, bold: false }),
		a3: segment(555, 280, 600, 280, { arrow: 'end', width: 2.5, tone: 'muted' }),
		young: plantlet(680, 330, 0.45),
		youngL: text(680, 375, 'a new carrot plant', { size: 15, bold: false }),
		foot: text(400, 415, 'almost every plant cell holds the full set of genes', {
			size: 15,
			tone: 'unknown'
		})
	};
}

// ── Step 3: explant and sterility ────────────────────────────────────────────
function explantScene(): Entities {
	return {
		src: plantlet(130, 300, 0.62, { highlight: ['leaves'] }),
		srcL: text(130, 405, 'parent plant', { size: 15, bold: false }),
		cut: rect(200, 150, 34, 20, { tone: 'result', fill: 0.6, width: 2 }),
		cutA: segment(240, 165, 330, 285, { arrow: 'end', width: 2.5, tone: 'result' }),
		cutL: text(270, 128, 'explant', { size: 16, tone: 'result' }),
		...jar(400),
		exp: rect(383, SURFACE - 16, 34, 16, { tone: 'result', fill: 0.6, width: 2 }),
		rules: panel(
			520,
			110,
			255,
			[
				'explant: rinse in mild bleach',
				'medium: autoclave, 121 °C',
				'tools: heat-sterilised',
				'work: clean-air cabinet'
			],
			{ title: 'Keep out microbes', size: 15, lineH: 34 }
		)
	};
}

// ── Step 4: the medium ───────────────────────────────────────────────────────
function mediumScene(): Entities {
	return {
		...jar(220),
		exp: rect(203, SURFACE - 16, 34, 16, { tone: 'result', fill: 0.6, width: 2 }),
		recipe: panel(
			400,
			70,
			370,
			[
				'mineral salts (N, P, K, Ca, Mg, Fe…)',
				'sucrose: sugar for energy',
				'vitamins and amino acids',
				'agar: sets it like jelly',
				'auxin and cytokinin (hormones)'
			],
			{ title: 'Murashige and Skoog (MS) medium, 1962', size: 15, lineH: 38, highlight: 1 }
		)
	};
}

// ── Steps 5–6: callus and hormones ───────────────────────────────────────────
function callusScene(r: number): Entities {
	return {
		...jar(250),
		callus: polygon(lump(250, SURFACE - r * 0.55, r), { tone: 'given', fill: 0.5, width: 2 }),
		callL: text(250, 140, 'callus', { size: 17, tone: 'given' }),
		callA: segment(250, 155, 250, SURFACE - r * 1.2, { arrow: 'end', width: 2, tone: 'given' }),
		zoomA: segment(310, SURFACE - 30, 470, 210, { dashed: true, width: 1.5, tone: 'muted' }),
		field: circle(590, 210, 120, { tone: 'ink' })
	};
}

function callusCells(): Entities {
	const out: Entities = {};
	let k = 0;
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 4; c++) {
			const x = 530 + c * 40 + (r % 2) * 20;
			const y = 150 + r * 40;
			if (Math.hypot(x - 590, y - 210) < 95)
				out[`cc${k++}`] = circle(x, y, 17, { tone: 'given', filled: false });
		}
	return out;
}

type Mix = 'auxin' | 'balanced' | 'cytokinin';

function hormones(mix: Mix) {
	const aux = mix === 'auxin' ? 120 : mix === 'balanced' ? 70 : 30;
	const cyt = mix === 'cytokinin' ? 120 : mix === 'balanced' ? 70 : 30;
	const r = mix === 'balanced' ? 46 : 34;
	const cy = SURFACE - r * 0.55;
	const out: Entities = {
		...jar(250),
		callus: polygon(lump(250, cy, r), { tone: 'given', fill: 0.5, width: 2 }),
		bA: rect(520, 330 - aux, 60, aux, { tone: 'accent', fill: 0.5, width: 2 }),
		bAL: text(550, 352, 'auxin', { size: 15 }),
		bC: rect(640, 330 - cyt, 60, cyt, { tone: 'result', fill: 0.5, width: 2 }),
		bCL: text(670, 352, 'cytokinin', { size: 15 }),
		base: segment(500, 330, 720, 330, { width: 2, tone: 'muted' }),
		res: text(
			610,
			400,
			mix === 'auxin'
				? 'more auxin: roots'
				: mix === 'balanced'
					? 'balance: more callus'
					: 'more cytokinin: shoots',
			{ size: 17, tone: mix === 'auxin' ? 'accent' : mix === 'balanced' ? 'given' : 'result' }
		)
	};
	if (mix === 'auxin')
		[-24, -8, 10, 26].forEach((dx, i) => {
			out[`root${i}`] = polygon(
				[250 + dx, cy + 20, 250 + dx * 1.4, cy + 50, 250 + dx * 1.2, cy + 70],
				{ open: true, tone: 'muted', width: 2.5 }
			);
		});
	if (mix === 'cytokinin') {
		out.sh0 = plant(232, cy - 34 - 70 * 0.2, 'dicot', {
			s: 0.2,
			flower: false,
			soil: false,
			show: ['leaves', 'stem']
		});
		out.sh1 = plant(270, cy - 30 - 70 * 0.18, 'dicot', {
			s: 0.18,
			flower: false,
			soil: false,
			show: ['leaves', 'stem']
		});
	}
	return {
		scene: { entities: out },
		metrics: {
			ratio: mix === 'auxin' ? 'auxin high' : mix === 'balanced' ? 'about equal' : 'cytokinin high'
		}
	};
}

// ── Step 7: multiplication ───────────────────────────────────────────────────
function multiply(n: number) {
	const k = Math.max(0, Math.min(12, Math.round(n)));
	const shoots = 3 ** k;
	return {
		scene: {
			entities: {
				g: grid(60, 90, 9, 9, {
					cell: 30,
					shaded: Math.min(81, shoots),
					tone: 'result',
					dots: true
				}),
				gL: text(195, 380, 'each dot: one shoot', { size: 15, bold: false }),
				gL2: text(195, 404, 'the grid is full after 4 rounds', { size: 15, bold: false }),
				big: text(560, 120, shoots.toLocaleString('en-US'), { size: 40, tone: 'result' }),
				bigL: text(560, 165, `shoots after ${k} round${k === 1 ? '' : 's'} (${4 * k} weeks)`, {
					size: 16
				}),
				rule: panel(
					400,
					215,
					370,
					[
						'every 4 weeks: cut each shoot into 3',
						'4 rounds: 3⁴ = 81',
						'8 rounds: 3⁸ = 6,561',
						'12 rounds: 3¹² = 531,441'
					],
					{
						title: 'Subculture: one round = × 3',
						size: 15,
						lineH: 36,
						highlight: k >= 12 ? 3 : k >= 8 ? 2 : k >= 4 ? 1 : 0
					}
				)
			}
		},
		metrics: { plantlets: shoots.toLocaleString('en-US'), ratio: 'cytokinin high' }
	};
}

// ── Step 8: virus-free meristems ─────────────────────────────────────────────
function meristem(): Entities {
	const virus: Entities = {};
	[200, 230, 260, 290, 320, 350].forEach((y, i) => {
		virus[`v${i}`] = circle(150, y, 5, { tone: 'error', filled: true });
	});
	return {
		inf: plantlet(150, 330, 0.75),
		...virus,
		vL: text(150, 420, 'red dots: virus', { size: 15, tone: 'error' }),
		tipC: circle(150, 150, 18, { tone: 'result', dashed: true }),
		zA: segment(170, 145, 440, 130, { dashed: true, width: 1.5, tone: 'muted' }),
		field: circle(560, 190, 130, { tone: 'ink' }),
		dome: polygon(
			[470, 290, 480, 230, 505, 180, 535, 155, 560, 150, 585, 155, 615, 180, 640, 230, 650, 290],
			{ tone: 'result', fill: 0.25, width: 2 }
		),
		domeL: text(560, 230, 'meristem: no virus', { size: 16, tone: 'result' }),
		domeL2: text(560, 260, '(often less than 1 mm)', { size: 14, bold: false }),
		out: text(560, 360, 'culture this tip → virus-free plant', { size: 16, tone: 'result' }),
		crops: text(560, 395, 'banana, sugarcane, potato', { size: 15, bold: false })
	};
}

// ── Step 9: somatic hybrid ───────────────────────────────────────────────────
function pomato(): Entities {
	const pc = (x: number, wall: boolean) =>
		cell(x, 0, 'plant', { s: 0.32, detail: 'simple', hide: wall ? [] : ['wall'] });
	return {
		t1: { ...pc(110, true), y: 130 },
		t1L: text(110, 75, 'tomato cell', { size: 15, tone: 'error' }),
		p1: { ...pc(110, true), y: 300 },
		p1L: text(110, 245, 'potato cell', { size: 15, tone: 'given' }),
		a1: segment(180, 215, 270, 215, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a1L: text(225, 190, 'enzymes', { size: 14, bold: false }),
		a1L2: text(225, 245, 'digest walls', { size: 14, bold: false }),
		t2: { ...pc(345, false), y: 130 },
		p2: { ...pc(345, false), y: 300 },
		proL: text(345, 400, 'protoplasts (no wall)', { size: 15, bold: false }),
		a2: segment(420, 215, 500, 215, { arrow: 'end', width: 2.5, tone: 'muted' }),
		a2L: text(460, 190, 'fuse', { size: 14, bold: false }),
		hy: cell(620, 215, 'plant', { s: 0.5, detail: 'simple', highlight: ['nucleus'] }),
		hyL: text(620, 320, 'hybrid cell → pomato', { size: 16, tone: 'unknown' }),
		hyL2: text(620, 350, 'grown into a whole plant', { size: 15, bold: false })
	};
}

// ── Step 10: limits ──────────────────────────────────────────────────────────
function limits(): Entities {
	const out: Entities = {};
	[0, 1, 2, 3, 4, 5].forEach((i) => {
		out[`cl${i}`] = plantlet(
			110 + i * 116,
			230,
			i === 4 ? 0.2 : 0.3,
			i === 4 ? { highlight: ['leaves'], highlightTone: 'error' } : {}
		);
	});
	return {
		...out,
		offL: text(574, 290, 'off-type', { size: 15, tone: 'error' }),
		foot1: text(400, 345, 'Somaclonal variation: a few plants come out different', {
			size: 16
		}),
		foot2: text(400, 385, 'Clones share the same weak spots: one disease can hit them all', {
			size: 16,
			tone: 'error'
		})
	};
}

function recapScene(): Entities {
	const out: Entities = {
		ban: plant(150, 235, 'monocot', { s: 0.6, flower: false }),
		a: segment(270, 235, 330, 235, { arrow: 'end', width: 3, tone: 'muted' }),
		jar: glass('jar', 430, 370, { w: 170, h: 200, fill: 0.37, ...MEDIUM }),
		a2: segment(530, 235, 590, 235, { arrow: 'end', width: 3, tone: 'muted' })
	};
	[-45, 0, 45].forEach((dx, i) => {
		out[`jp${i}`] = plantlet(430 + dx, 296, 0.17);
	});
	for (let r = 0; r < 2; r++)
		for (let c = 0; c < 2; c++) out[`fp${r}${c}`] = plantlet(640 + c * 80, 200 + r * 110, 0.17);
	out.lab = text(400, 410, 'explant → callus or shoots → many identical plantlets', { size: 16 });
	return out;
}

const lesson: LessonInput = {
	id: 'tissue-culture',
	title: 'A whole plant from a speck of leaf',
	summary:
		'How a lab turns one banana plant into thousands of identical plantlets: totipotency, sterile culture, the auxin : cytokinin switch, virus-free meristems and hybrid cells.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['gene-regulation', 'gibberellins-and-cytokinins'],
	metrics: [
		{ key: 'ratio', label: 'Hormone mix' },
		{ key: 'plantlets', label: 'Shoots' }
	],
	goals: [
		{ text: 'Explain totipotency and how Steward showed it', step: 2 },
		{ text: 'Describe an explant, sterile work and the culture medium', step: 4 },
		{ text: 'Predict roots, shoots or callus from the auxin : cytokinin ratio', step: 6 },
		{ text: 'Work out how micropropagation multiplies plants', step: 7 },
		{
			text: 'Explain virus-free meristem culture, somatic hybrids and somaclonal variation',
			step: 10
		}
	],
	steps: [
		{
			short: 'A million bananas',
			chapter: 'problem',
			title: 'Where do all the banana plants come from?',
			body: [
				'The bananas sold in most markets have no proper seeds. Farmers grow new plants from suckers, the side shoots at the base of a plant, and one plant gives only a few suckers a year.',
				'Yet labs in India sell banana plantlets by the hundreds of thousands, all identical to one chosen parent. <b>How can one plant become thousands in about a year?</b>'
			],
			changes: ['+ one banana plant', '+ many plantlets, and a question mark'],
			metrics: { ratio: '?', plantlets: '1' },
			scene: { entities: opening() }
		},
		{
			short: 'Every cell can',
			chapter: 'prove',
			title: 'A carrot grown from a few cells',
			body: [
				'In 1902 the botanist Gottlieb Haberlandt guessed that a single plant cell, given the right food, could grow into a whole plant. His own cells never divided.',
				'In 1958 F. C. Steward’s team took cells from a carrot root, grew them in a liquid medium with coconut milk, and watched them form tiny embryos and then whole carrot plants. A cell able to rebuild a whole plant is <b>totipotent</b> (<i>toti</i> = all). It works because almost every living plant cell keeps the full set of genes; only some are switched on in each tissue.'
			],
			changes: ['− banana', '+ carrot root → loose cells → embryos → plant'],
			metrics: { ratio: '?', plantlets: '1' },
			scene: { entities: totipotency() }
		},
		{
			short: 'The explant',
			chapter: 'technique',
			title: 'A speck of plant in a sterile jar',
			body: [
				'The piece of plant put into culture is the <b>explant</b>: a shoot tip, a bit of leaf or stem, even a single cell. It goes onto a nutrient jelly in a closed jar.',
				'Everything must be <b>sterile</b>. The jelly is rich in sugar, and a single bacterium or mould spore grows far faster than plant cells and smothers them. So the explant is rinsed in mild bleach, the medium is heated under pressure to 121 °C in an autoclave, and the work is done in a cabinet of filtered air.'
			],
			changes: ['− carrot', '+ parent plant, explant, jar', '+ how microbes are kept out'],
			metrics: { ratio: '?', plantlets: '1' },
			scene: { entities: explantScene() }
		},
		{
			short: 'The medium',
			chapter: 'technique',
			title: 'What goes into the jelly',
			body: [
				'A speck of tissue in a jar cannot make enough food by photosynthesis, so the medium feeds it: mineral salts, <b>sucrose</b> as its sugar, vitamins and amino acids, set with agar, a jelly from seaweed.',
				'The most used recipe was published in 1962 by Toshio Murashige and Folke Skoog: <b>MS medium</b>. The last two ingredients, the hormones <b>auxin</b> and <b>cytokinin</b>, decide what the tissue becomes.'
			],
			changes: ['− parent plant', '~ jar moves left', '+ the MS recipe'],
			metrics: { ratio: '?', plantlets: '1' },
			scene: { entities: mediumScene() }
		},
		{
			short: 'Callus',
			chapter: 'explore',
			title: 'A lump of cells with no job yet',
			body: [
				'After a few weeks the cut edges of the explant swell into a pale, shapeless lump. Under a microscope its cells look much alike: none has become leaf, stem or root.',
				'This mass of dividing, unspecialised cells is a <b>callus</b>. It can be cut up and moved to fresh medium again and again, and each piece keeps growing.'
			],
			changes: ['~ explant becomes a callus', '+ microscope view: similar cells'],
			metrics: { ratio: '?', plantlets: '1' },
			scene: {
				entities: {
					...callusScene(44),
					...callusCells(),
					mag: text(590, 355, 'callus cells, light microscope', { size: 15, bold: false })
				}
			}
		},
		{
			short: 'Roots or shoots',
			chapter: 'prove',
			title: 'Two hormones flip the switch',
			body: [
				'In 1957 Folke Skoog and Carlos Miller grew tobacco callus with different amounts of two hormones. Switch between their three mixes.',
				'More <b>auxin</b> than cytokinin: the callus grows <b>roots</b>. More <b>cytokinin</b> than auxin: it grows <b>shoots</b>. About equal: it keeps growing as callus. The best amounts differ between species, but the rule holds for very many plants. Labs grow shoots first, then move them to a rooting medium.'
			],
			callout: {
				kind: 'insight',
				text: 'The genes for roots and shoots are in every callus cell. The hormone ratio decides which set is switched on: totipotency in action.'
			},
			changes: [
				'− microscope view',
				'+ auxin and cytokinin bars',
				'+ a switch between three mixes'
			],
			...hormones('cytokinin'),
			interact: {
				kind: 'toggle',
				key: 'mix',
				label: 'Hormone mix',
				value: 'cytokinin',
				options: [
					{ value: 'auxin', label: 'more auxin' },
					{ value: 'balanced', label: 'about equal' },
					{ value: 'cytokinin', label: 'more cytokinin' }
				]
			},
			live: (v) => {
				const m = String(v.mix);
				return hormones(m === 'auxin' || m === 'balanced' ? m : 'cytokinin');
			}
		},
		{
			short: 'Multiply',
			chapter: 'derive',
			title: 'The answer: divide, and divide again',
			body: [
				'Now the banana. Each shoot on a high-cytokinin medium sprouts side shoots. Suppose every 4 weeks each shoot is cut into 3, and each piece goes onto fresh medium (real rates vary by variety). Drag the slider.',
				'The number of shoots is $3^n$ after $n$ rounds. In 12 rounds, about a year, one shoot tip becomes over half a million shoots. Rooted, then slowly moved to soil and open air (<b>hardening</b>), they become plants. This is <b>micropropagation</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'All these plants are genetically identical to the parent: a clone. NCERT calls them <b>somaclones</b>. Banana, sugarcane, potato, orchids and many fruit trees are grown this way.'
			},
			changes: ['− jar and bars', '+ a grid of shoots', '+ a slider for rounds of subculture'],
			metrics: multiply(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Rounds (4 weeks each)', min: 0, max: 12, step: 1, value: 0 }]
			},
			scene: multiply(0).scene,
			live: (v) => multiply(Number(v.n) || 0)
		},
		{
			short: 'Virus-free',
			chapter: 'insight',
			title: 'Clean plants from a sick one',
			body: [
				'Plants grown from cuttings or suckers carry the parent’s viruses with them, and viruses cut banana, sugarcane and potato yields badly.',
				'The very tip of a growing shoot, the <b>apical meristem</b>, is usually free of virus even when the rest of the plant is infected: the virus spreads more slowly than the tip grows. Cut out that tiny dome and culture it, and the plant that grows is virus-free. This is <b>meristem culture</b>.'
			],
			changes: ['− grid', '+ an infected plant', '+ a zoom on its virus-free shoot tip'],
			metrics: { ratio: 'cytokinin high', plantlets: '531,441' },
			scene: { entities: meristem() }
		},
		{
			short: 'Pomato',
			chapter: 'explore',
			title: 'Fusing two species: the pomato',
			body: [
				'Tissue culture can also mix species that cannot be crossed by pollen. Enzymes digest the walls of plant cells, leaving naked cells called <b>protoplasts</b>. Protoplasts of two species can be made to fuse into one hybrid cell.',
				'Grown in culture, the hybrid cell becomes a <b>somatic hybrid</b>. Tomato and potato protoplasts gave the <b>pomato</b>. It did not carry tomatoes above and potatoes below in a useful way, which shows the method’s limits.'
			],
			changes: ['− infected plant', '+ tomato and potato cells → protoplasts → hybrid cell'],
			metrics: { ratio: 'cytokinin high', plantlets: '531,441' },
			scene: { entities: pomato() }
		},
		{
			short: 'Limits',
			chapter: 'insight',
			title: 'Not every copy is perfect',
			body: [
				'A few plants from tissue culture come out different from the parent: dwarf, oddly shaped or variegated. Long culture and high hormone levels can change chromosomes and genes. This is <b>somaclonal variation</b>. Labs check their plants for these off-types, and breeders sometimes pick out useful ones.'
			],
			callout: {
				kind: 'warn',
				text: 'Identical clones are a strength and a risk. In the 20th century, Fusarium wilt (Panama disease) destroyed plantations of the Gros Michel banana because every plant shared the same weakness.'
			},
			changes: ['− cells', '+ a row of clones with one off-type'],
			metrics: { ratio: 'cytokinin high', plantlets: '531,441' },
			scene: { entities: limits() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Living plant cells are <b>totipotent</b>: one can rebuild a whole plant (Haberlandt’s idea, 1902; Steward’s carrots, 1958).</li><li>An <b>explant</b> grows on a sterile medium such as <b>MS medium</b>: salts, sucrose, vitamins, agar and hormones.</li><li>It forms a <b>callus</b>; high <b>auxin</b> : cytokinin gives roots, high <b>cytokinin</b> : auxin gives shoots.</li><li><b>Micropropagation</b> multiplies shoots round after round ($3^n$ in our example) into identical <b>somaclones</b>.</li><li><b>Meristem culture</b> gives virus-free plants; fused <b>protoplasts</b> give <b>somatic hybrids</b> (pomato); <b>somaclonal variation</b> gives off-types.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: cutting and pasting DNA itself, so a plant cell can be given a gene it never had.'
			},
			changes: ['− clones', '+ banana → jar → many plantlets'],
			metrics: { ratio: 'cytokinin high', plantlets: '531,441' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A lab starts with one banana shoot and splits every shoot into 3 at each round of subculture. How many shoots does it have after 5 rounds?',
			answer: 243,
			unit: 'shoots',
			explain: 'Each round multiplies the number by 3, so 5 rounds give $3^5 = 243$ shoots.'
		},
		{
			kind: 'choice',
			question: 'A callus on a medium with much more cytokinin than auxin will most likely grow:',
			choices: [
				{ text: 'Roots' },
				{ text: 'Shoots', correct: true },
				{ text: 'Only more callus' },
				{ text: 'Flowers straight away' }
			],
			explain:
				'A high cytokinin : auxin ratio favours shoots; a high auxin : cytokinin ratio favours roots.'
		},
		{
			kind: 'choice',
			question:
				'A potato farmer’s plants are all infected with a virus. Which part should a lab culture to give virus-free plants?',
			choices: [
				{ text: 'A mature leaf, because it has the most cells' },
				{ text: 'A piece of the tuber, because it stores the most food' },
				{ text: 'The tip of a growing shoot (the meristem)', correct: true }
			],
			explain:
				'The apical meristem is usually free of virus even in an infected plant, so plants grown from it are clean.'
		},
		{
			kind: 'choice',
			question: 'Why must a culture medium be sterilised before an explant is placed on it?',
			choices: [
				{ text: 'Heat activates the hormones in the medium' },
				{
					text: 'Microbes would grow faster than the plant cells on the sugary medium and overrun them',
					correct: true
				},
				{ text: 'Plant cells can only divide at high temperature' },
				{ text: 'Sterilising removes the sugar, which would harm the explant' }
			],
			explain:
				'Bacteria and fungi thrive on the sugar in the medium, so any that get in quickly smother the slow-growing plant tissue.'
		}
	]
};

export default lesson;
