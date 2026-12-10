import type { Entity } from '@dfs/engine';
import { spectrum } from '@dfs/kit-chem-2d';
import { leaf, leafSection } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	panel,
	plot,
	polygon,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 08, pigments-and-light.
 *
 * Facts (NCERT Class 11 "Photosynthesis in Higher Plants"; Campbell ch. 10;
 * Raven): photosynthetically active radiation (PAR) is 400–700 nm. Leaf
 * pigments separated by paper chromatography: chlorophyll a (bright or
 * blue-green), chlorophyll b (yellow-green), xanthophylls (yellow) and
 * carotenes (yellow to orange); carotene runs furthest, chlorophyll b least.
 * Chlorophyll a is the chief pigment (in the reaction centres); the others
 * are accessory pigments that absorb other wavelengths, pass the energy on
 * and protect chlorophyll a from photo-oxidation. Chlorophylls absorb most
 * strongly in the blue and red; the action spectrum broadly matches the
 * absorption spectrum of chlorophyll a. Engelmann (NCERT: Cladophora,
 * prism, aerobic bacteria) traced the first action spectrum; he published
 * in the 1880s (Campbell gives 1883), so no single year is stated.
 *
 * Green light: a leaf absorbs less green than red or blue but still much
 * of it; green penetrates deeper and drives photosynthesis in lower cells
 * (Terashima et al. 2009, Plant Cell Physiol.). No absorption percentage
 * is stated. Autumn: chlorophyll is broken down and the carotenoids already
 * present show; reds are anthocyanins made in the vacuole (in many species).
 *
 * Curves in steps 4–5 are smooth sketches of the textbook shapes (peaks
 * near 430 and 662 nm for chlorophyll a, 453 and 642 nm for b, 420–500 nm
 * for carotenoids), labelled as simplified. The prism, chromatogram,
 * alga, eye, antenna and autumn leaves are drawn from generic shapes.
 */

type Entities = Record<string, Entity>;

/** A leaf outline, tip up, with a midrib. */
function leafShape(
	id: string,
	cx: number,
	cy: number,
	tone: 'result' | 'given' | 'error'
): Entities {
	const pts: number[] = [];
	const h = 110;
	const w = 52;
	for (let i = 0; i <= 12; i++) {
		const t = i / 12;
		pts.push(
			Math.round(cx + w * Math.sin(Math.PI * t) * (1 - 0.3 * t)),
			Math.round(cy + h - 2 * h * t)
		);
	}
	for (let i = 11; i >= 1; i--) {
		const t = i / 12;
		pts.push(
			Math.round(cx - w * Math.sin(Math.PI * t) * (1 - 0.3 * t)),
			Math.round(cy + h - 2 * h * t)
		);
	}
	return {
		[`${id}B`]: polygon(pts, { tone, fill: 0.45, width: 2 }),
		[`${id}M`]: segment(cx, cy + h + 26, cx, cy - h + 12, { tone: 'muted', width: 2 })
	};
}

const gauss = (x: number, m: number, sd: number) => Math.exp(-((x - m) ** 2) / (2 * sd * sd));

const chlA = (l: number) =>
	1.0 * gauss(l, 430, 16) + 0.72 * gauss(l, 662, 12) + 0.12 * gauss(l, 615, 14);
const chlB = (l: number) =>
	0.9 * gauss(l, 453, 15) + 0.5 * gauss(l, 642, 11) + 0.06 * gauss(l, 595, 15);
const carot = (l: number) =>
	0.62 * gauss(l, 448, 16) + 0.55 * gauss(l, 478, 14) + 0.3 * gauss(l, 425, 14);
const action = (l: number) =>
	(0.28 + 0.62 * gauss(l, 440, 30) + 0.62 * gauss(l, 672, 18) - 0.05 * gauss(l, 550, 30)) /
	(1 + Math.exp((l - 696) / 5));

const F: Frame = { x: 110, y: 80, w: 500, h: 220, xmin: 400, xmax: 700, ymin: 0, ymax: 1.15 };

function curve(fn: (l: number) => number): number[] {
	const out: number[] = [];
	for (let l = 400; l <= 700; l += 3) out.push(l, Math.round(fn(l) * 1000) / 1000);
	return out;
}

function graphBase(): Entities {
	return {
		ax: axes(F, { xstep: 50, ystep: 10, xlabel: 'wavelength (nm)', ylabel: 'relative amount' }),
		strip: spectrum(F.x, 356, F.w, 22, { tick: 0 }),
		note: text(360, 410, 'Curve shapes simplified', { size: 14, bold: false, tone: 'muted' })
	};
}

// ── Step 1: green back to the eye ───────────────────────────────────────────
function opening(): Entities {
	return {
		sun: circle(80, 80, 34, { tone: 'given', filled: true }),
		l: leaf(300, 235, 'simple', { s: 0.8 }),
		inR: segment(120, 100, 278, 190, { tone: 'error', width: 4, arrow: 'end' }),
		inG: segment(126, 88, 288, 170, { tone: 'result', width: 4, arrow: 'end' }),
		inB: segment(112, 112, 270, 212, { tone: 'blue', width: 4, arrow: 'end' }),
		inT: text(30, 200, 'sunlight: all colours', { size: 15, bold: false, anchor: 'start' }),
		out: segment(330, 190, 560, 150, { tone: 'result', width: 4, arrow: 'end' }),
		outT: text(450, 140, 'mostly green comes back', { size: 15, tone: 'result' }),
		eye: polygon([570, 150, 610, 124, 660, 124, 700, 150, 660, 176, 610, 176], {
			tone: 'ink',
			fill: 0.05,
			width: 2.5
		}),
		iris: circle(635, 150, 18, { tone: 'result', filled: true }),
		q: text(580, 300, 'Which colours does', { size: 21, tone: 'unknown' }),
		q2: text(580, 332, 'the leaf actually use?', { size: 21, tone: 'unknown' })
	};
}

// ── Step 2: white light split ───────────────────────────────────────────────
function prism(): Entities {
	return {
		beam: segment(30, 120, 190, 120, { tone: 'ink', width: 5 }),
		beamT: text(100, 96, 'white light', { size: 15 }),
		pr: polygon([180, 170, 240, 60, 300, 170], { tone: 'blue', fill: 0.12, width: 2.5 }),
		r1: segment(260, 125, 360, 210, { tone: 'unknown', width: 2 }),
		r2: segment(266, 120, 760, 210, { tone: 'error', width: 2 }),
		strip: spectrum(360, 210, 400, 56, { tick: 50 }),
		nm: text(560, 310, 'wavelength in nanometres (nm)', { size: 15, bold: false }),
		violet: text(380, 190, 'violet', { size: 14, tone: 'unknown' }),
		red: text(735, 190, 'red', { size: 14, tone: 'error' }),
		par: text(400, 372, 'Visible light: about 400 to 700 nm', { size: 19 }),
		par2: text(400, 404, 'Photosynthesis runs on this same band', { size: 16, tone: 'result' })
	};
}

// ── Step 3: chromatography ──────────────────────────────────────────────────
const BANDS: [string, number, 'accent' | 'given' | 'teal' | 'result', number, string][] = [
	['car', 96, 'accent', 0.75, 'carotene: orange-yellow'],
	['xan', 150, 'given', 0.55, 'xanthophylls: yellow'],
	['cha', 236, 'teal', 0.75, 'chlorophyll a: blue-green'],
	['chb', 296, 'result', 0.5, 'chlorophyll b: yellow-green']
];

function chromatogram(): Entities {
	const out: Entities = {
		paper: rect(140, 40, 90, 370, { tone: 'muted', fill: 0.05, width: 2 }),
		solvent: rect(130, 380, 110, 40, { tone: 'blue', fill: 0.25, width: 1.5 }),
		origin: segment(140, 350, 230, 350, { tone: 'muted', width: 1.5, dashed: true }),
		originT: text(90, 350, 'start line', { size: 14, bold: false }),
		front: segment(140, 70, 230, 70, { tone: 'blue', width: 1.5, dashed: true }),
		frontT: text(84, 70, 'solvent front', { size: 14, bold: false, tone: 'blue' })
	};
	for (const [id, y, tone, fill, name] of BANDS) {
		out[id] = rect(146, y - 8, 78, 16, { tone, fill, width: 1 });
		out[`${id}L`] = segment(232, y, 290, y, { tone: 'muted', width: 1.2 });
		out[`${id}T`] = text(300, y, name, { size: 16, tone, anchor: 'start' });
	}
	out.info = text(590, 380, 'Each pigment travels its own distance', { size: 16, bold: false });
	return out;
}

// ── Step 4–5: spectra ───────────────────────────────────────────────────────
function absorption(): Entities {
	return {
		...graphBase(),
		a: plot(F, curve(chlA), { tone: 'teal', width: 3 }),
		b: plot(F, curve(chlB), { tone: 'result', width: 3 }),
		c: plot(F, curve(carot), { tone: 'given', width: 3 }),
		aT: text(632, 110, 'chlorophyll a', { size: 15, tone: 'teal', anchor: 'start' }),
		bT: text(632, 138, 'chlorophyll b', { size: 15, tone: 'result', anchor: 'start' }),
		cT: text(632, 166, 'carotenoids', { size: 15, tone: 'given', anchor: 'start' }),
		gap: text(360, 250, 'little absorbed', { size: 15, tone: 'muted' }),
		gap2: text(360, 272, 'in the green', { size: 15, tone: 'muted' })
	};
}

function actionSpectrum(): Entities {
	return {
		...graphBase(),
		a: plot(F, curve(chlA), { tone: 'teal', width: 2, dashed: true }),
		act: plot(F, curve(action), { tone: 'accent', width: 4 }),
		aT: text(632, 110, 'chlorophyll a', { size: 15, tone: 'teal', anchor: 'start' }),
		aT2: text(632, 130, '(absorbed)', { size: 14, tone: 'teal', anchor: 'start', bold: false }),
		actT: text(632, 166, 'photosynthesis', { size: 15, tone: 'accent', anchor: 'start' }),
		actT2: text(632, 186, '(rate)', { size: 14, tone: 'accent', anchor: 'start', bold: false }),
		gap: text(360, 196, 'lower, but not zero', { size: 15, tone: 'accent' })
	};
}

// ── Step 6: Engelmann ───────────────────────────────────────────────────────
function engelmann(): Entities {
	const x0 = 100;
	const w = 600;
	const out: Entities = {
		strip: spectrum(x0, 300, w, 36, { tick: 50 }),
		alga: rect(x0, 236, w, 26, { tone: 'result', fill: 0.3, width: 2 }),
		algaT: text(250, 74, 'a filament of the green alga', { size: 16, bold: false }),
		algaT2: text(250, 98, 'Cladophora, lit by a spectrum', { size: 16, bold: false }),
		bact: text(600, 74, 'dots: bacteria that', { size: 16, tone: 'accent', bold: false }),
		bact2: text(600, 98, 'gather where oxygen is', { size: 16, tone: 'accent', bold: false }),
		nm: text(400, 384, 'wavelength (nm)', { size: 15, bold: false })
	};
	for (let i = 1; i < 15; i++)
		out[`wall${i}`] = segment(x0 + i * 40, 236, x0 + i * 40, 262, { tone: 'result', width: 1.2 });
	// Bacteria: density follows the action spectrum (deterministic scatter).
	const rnd = (n: number) => {
		const v = Math.sin(n * 12.9898) * 43758.5453;
		return v - Math.floor(v);
	};
	let k = 0;
	for (let l = 402; l < 700; l += 6) {
		const n = Math.round(action(l) * 6 - 1.6);
		for (let j = 0; j < n; j++) {
			const x = x0 + ((l - 400) / 300) * w + (rnd(k * 3 + 1) - 0.5) * 10;
			const above = rnd(k * 3 + 2) < 0.6;
			const y = above ? 226 - rnd(k * 3 + 3) * 90 : 272 + rnd(k * 3 + 3) * 16;
			out[`bac${k++}`] = circle(Math.round(x), Math.round(y), 3, { tone: 'accent', filled: true });
		}
	}
	return out;
}

// ── Step 7: green light goes deeper ─────────────────────────────────────────
function deeper(): Entities {
	return {
		ls: leafSection(420, 250, { labels: ['palisade', 'spongy'] }),
		red: segment(330, 40, 330, 186, { tone: 'error', width: 5, arrow: 'end' }),
		blue: segment(380, 40, 380, 180, { tone: 'blue', width: 5, arrow: 'end' }),
		green: segment(470, 40, 470, 282, { tone: 'result', width: 5, arrow: 'end' }),
		redT: text(300, 60, 'red', { size: 15, tone: 'error', anchor: 'end' }),
		blueT: text(410, 60, 'blue', { size: 15, tone: 'blue', anchor: 'start' }),
		greenT: text(500, 60, 'green', { size: 15, tone: 'result', anchor: 'start' }),
		note: text(420, 400, 'Red and blue are caught near the top; green reaches deeper', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 8: helpers pass energy on ──────────────────────────────────────────
function antenna(): Entities {
	const cx = 220;
	const cy = 225;
	const out: Entities = {
		core: circle(cx, cy, 30, { tone: 'teal', filled: true }),
		coreT: text(cx, cy + 150, 'chlorophyll a at the centre', { size: 15, tone: 'teal' }),
		sun: segment(40, 40, 106, 110, { tone: 'given', width: 4, arrow: 'end' }),
		sunT: text(60, 30, 'light', { size: 15, tone: 'given', anchor: 'start' })
	};
	const tones = [
		'result',
		'given',
		'teal',
		'accent',
		'result',
		'given',
		'teal',
		'result',
		'accent',
		'given'
	] as const;
	for (let i = 0; i < 10; i++) {
		const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
		const x = Math.round(cx + Math.cos(a) * 105);
		const y = Math.round(cy + Math.sin(a) * 105);
		out[`p${i}`] = circle(x, y, 15, { tone: tones[i], filled: true });
		out[`e${i}`] = segment(
			Math.round(cx + Math.cos(a) * 86),
			Math.round(cy + Math.sin(a) * 86),
			Math.round(cx + Math.cos(a) * 40),
			Math.round(cy + Math.sin(a) * 40),
			{ tone: 'muted', width: 2, arrow: 'end' }
		);
	}
	out.info = panel(
		400,
		90,
		370,
		[
			'Chlorophyll a: turns light energy into',
			'chemical work',
			'Chlorophyll b, carotenoids: catch other',
			'colours and pass the energy inward',
			'Carotenoids: also shield chlorophyll',
			'from too much light'
		],
		{ title: 'Who does what', size: 16, lineH: 32 }
	);
	return out;
}

// ── Step 9: autumn ──────────────────────────────────────────────────────────
function autumn(): Entities {
	return {
		...leafShape('g', 150, 190, 'result'),
		...leafShape('y', 400, 190, 'given'),
		...leafShape('r', 650, 190, 'error'),
		gT: text(150, 352, 'summer', { size: 17, tone: 'result' }),
		gT2: text(150, 378, 'chlorophyll hides the rest', { size: 14, bold: false }),
		yT: text(400, 352, 'yellow and orange', { size: 17, tone: 'given' }),
		yT2: text(400, 378, 'chlorophyll broken down;', { size: 14, bold: false }),
		yT3: text(400, 400, 'carotenoids were there all along', { size: 14, bold: false }),
		rT: text(650, 352, 'red', { size: 17, tone: 'error' }),
		rT2: text(650, 378, 'anthocyanins, newly made', { size: 14, bold: false }),
		rT3: text(650, 400, 'in the cell sap', { size: 14, bold: false })
	};
}

const lesson: LessonInput = {
	id: 'pigments-and-light',
	title: 'Why leaves are green',
	summary:
		'A leaf looks green because green is the light it sends back. Split sunlight into colours and you can find which ones a leaf really uses, and which pigments catch them.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['photosynthesis-basics', 'organelles'],
	metrics: [],
	goals: [
		{ text: 'Name the leaf pigments and separate them by chromatography', step: 3 },
		{ text: 'Tell an absorption spectrum from an action spectrum', step: 5 },
		{ text: 'Describe Engelmann’s experiment and what it showed', step: 6 },
		{ text: 'Explain the jobs of chlorophyll a and the accessory pigments', step: 8 }
	],
	steps: [
		{
			short: 'Green back to you',
			chapter: 'problem',
			title: 'A leaf looks green. So what does it use?',
			body: [
				'Sunlight carries every colour. When it lands on a leaf, most of the red and blue is taken in, and a larger share of the green is bounced back or passes through. That green is what reaches your eye.',
				'So the colour you see is the light the leaf uses <i>least</i>. <b>Which colours does a leaf actually run on, and what inside it catches them?</b>'
			],
			changes: ['+ sunlight on a leaf', '+ green light back to an eye'],
			scene: { entities: opening() }
		},
		{
			short: 'Split the light',
			chapter: 'explore',
			title: 'White light is a mix of colours',
			body: [
				'A glass prism splits white light into a spectrum, from violet to red. Each colour has its own <b>wavelength</b>, measured in nanometres (nm, a millionth of a millimetre).',
				'Our eyes see from about 400 nm (violet) to about 700 nm (red). Photosynthesis uses the same band, which is why it is called <b>photosynthetically active radiation</b> (PAR).'
			],
			changes: [
				'− leaf and eye',
				'+ a prism splitting white light',
				'+ the visible spectrum with a scale in nm'
			],
			scene: { entities: prism() }
		},
		{
			short: 'Four pigments',
			chapter: 'explore',
			title: 'Leaf green is really four colours',
			body: [
				'Grind a leaf, put a spot of the extract on a strip of paper and stand the strip in a solvent. As the solvent creeps up, it carries the pigments with it, each a different distance. This is <b>paper chromatography</b>.',
				'Four bands appear: <b>chlorophyll a</b> (blue-green), <b>chlorophyll b</b> (yellow-green), <b>xanthophylls</b> (yellow) and <b>carotene</b> (orange-yellow). Xanthophylls and carotenes together are the <b>carotenoids</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Carotene travels furthest and chlorophyll b the least. Chlorophyll a is the most plentiful pigment in most leaves.'
			},
			changes: ['− prism', '+ a paper chromatogram with four bands'],
			scene: { entities: chromatogram() }
		},
		{
			short: 'Absorption',
			chapter: 'explore',
			title: 'Which colours each pigment absorbs',
			body: [
				'Shine each colour through a pigment dissolved in solvent and measure how much is taken in. The graph is its <b>absorption spectrum</b>.',
				'Both chlorophylls absorb strongly in the <b>blue</b> and the <b>red</b>, with slightly different peaks. Carotenoids absorb blue and blue-green. Hardly any of them absorbs much in the middle, the green.'
			],
			changes: ['− chromatogram', '+ absorption spectra of the three kinds of pigment'],
			scene: { entities: absorption() }
		},
		{
			short: 'Action spectrum',
			chapter: 'derive',
			title: 'Which colours actually drive photosynthesis',
			body: [
				'Now measure something different: the <b>rate of photosynthesis</b> (oxygen given off) under each colour in turn. This graph is the <b>action spectrum</b>.',
				'It peaks in the blue and the red, roughly matching chlorophyll a. So chlorophyll a is the key pigment. But the action spectrum is broader than chlorophyll a alone, and it does not drop to zero in the green: the other pigments are helping.'
			],
			callout: {
				kind: 'concept',
				text: 'Absorption spectrum: how much light a pigment takes in, colour by colour. Action spectrum: how fast the process runs, colour by colour.'
			},
			changes: [
				'~ chlorophyll a dashed',
				'− chlorophyll b and carotenoid curves',
				'+ the action spectrum'
			],
			scene: { entities: actionSpectrum() }
		},
		{
			short: 'Engelmann',
			chapter: 'prove',
			title: 'Bacteria as oxygen detectors',
			body: [
				'In the 1880s the German scientist T. W. Engelmann found the action spectrum with no instruments for oxygen at all. He split light with a prism and laid the spectrum along a filament of the green alga <i>Cladophora</i>, in water with bacteria that need oxygen.',
				'The bacteria crowded round the parts of the filament lit by <b>blue</b> and <b>red</b> light, where the most oxygen was being made. This was the first action spectrum.'
			],
			changes: [
				'− graph',
				'+ an algal filament on a spectrum',
				'+ bacteria crowding at blue and red'
			],
			scene: { entities: engelmann() }
		},
		{
			short: 'Green is not wasted',
			chapter: 'insight',
			title: 'Green light is used, just less',
			body: [
				'“Leaves reflect green” is only part of the story. A leaf still absorbs much of the green light that reaches it, just less than red or blue.',
				'Red and blue are soaked up by the first cells they meet, near the top. Green, absorbed more weakly, travels deeper and drives photosynthesis in the lower layers that the other colours barely reach.'
			],
			callout: {
				kind: 'warn',
				text: 'Leaves look green because they absorb green less strongly than red and blue, not because green light is useless to them.'
			},
			changes: [
				'− filament',
				'+ a leaf in section',
				'+ red and blue stopping high, green going deeper'
			],
			scene: { entities: deeper() }
		},
		{
			short: 'Helper pigments',
			chapter: 'explore',
			title: 'Chlorophyll a and its helpers',
			body: [
				'Only <b>chlorophyll a</b> sits at the heart of the light-catching machinery, where light energy starts the chemistry. Chlorophyll b and the carotenoids are <b>accessory pigments</b>.',
				'They catch colours chlorophyll a misses and pass the energy inward to it, which widens the range of light a leaf can use. Carotenoids also protect chlorophyll from damage when there is more light than the leaf can use.'
			],
			changes: [
				'− leaf section',
				'+ a ring of pigments passing energy to chlorophyll a',
				'+ a panel of jobs'
			],
			scene: { entities: antenna() }
		},
		{
			short: 'Autumn colours',
			chapter: 'insight',
			title: 'Where autumn colours come from',
			body: [
				'Before a tree drops its leaves, it breaks down the chlorophyll and takes back the useful parts, such as nitrogen. The <b>carotenoids</b> were in the leaf all summer, hidden by the green; now they show as yellow and orange.',
				'Reds and purples are different. They come from <b>anthocyanins</b>, pigments many trees make fresh in autumn and store in the cell sap of the vacuole, not in the chloroplasts.'
			],
			changes: ['− pigment ring', '+ three leaves: green, yellow, red'],
			scene: { entities: autumn() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Photosynthesis uses light of about 400–700 nm (PAR).</li><li>Paper chromatography separates <b>chlorophyll a</b>, <b>chlorophyll b</b>, <b>xanthophylls</b> and <b>carotene</b>.</li><li>Chlorophylls absorb mostly <b>blue</b> and <b>red</b>; the <b>action spectrum</b> peaks there too and roughly follows chlorophyll a.</li><li>Engelmann’s bacteria gathered at the blue and red parts of a lit alga: the first action spectrum.</li><li>Chlorophyll a is the chief pigment; accessory pigments widen the colours used and carotenoids protect against excess light.</li><li>Leaves look green because they absorb green less, not because they cannot use it.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: what light energy actually does inside the chloroplast. It splits water.'
			},
			changes: ['~ the absorption spectra again'],
			scene: { entities: absorption() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A leaf extract is run on a chromatography strip. Which pigment band ends up closest to the starting line?',
			choices: [
				{ text: 'Carotene' },
				{ text: 'Xanthophyll' },
				{ text: 'Chlorophyll b', correct: true },
				{ text: 'Chlorophyll a' }
			],
			explain:
				'Chlorophyll b travels the shortest distance with the solvent, and carotene the furthest.'
		},
		{
			kind: 'choice',
			question:
				'A grower wants an LED lamp that drives photosynthesis well while using little electricity. Which colours should it mostly give out?',
			choices: [
				{ text: 'Green and yellow, the colours leaves show' },
				{ text: 'Red and blue', correct: true },
				{ text: 'Infrared, because it carries heat' }
			],
			explain:
				'The action spectrum peaks in the red and blue, the colours chlorophyll absorbs most strongly.'
		},
		{
			kind: 'choice',
			question: 'What does an action spectrum show?',
			choices: [
				{ text: 'How much light one pigment absorbs at each wavelength' },
				{ text: 'The order in which pigments travel up a chromatogram' },
				{ text: 'How much light a leaf reflects at each wavelength' },
				{ text: 'The rate of photosynthesis at each wavelength', correct: true }
			],
			explain:
				'An action spectrum plots the rate of the process itself against wavelength; an absorption spectrum plots light taken in by a pigment.'
		},
		{
			kind: 'choice',
			question:
				'A friend says leaves turn yellow in autumn because they make a new yellow pigment. What is the better explanation?',
			choices: [
				{
					text: 'Chlorophyll breaks down and carotenoids already in the leaf show through',
					correct: true
				},
				{ text: 'Chlorophyll turns into a yellow form when it gets cold' },
				{ text: 'The leaf fills with anthocyanin' }
			],
			explain:
				'Carotenoids are present all summer but hidden by chlorophyll; anthocyanins give reds, not yellows.'
		}
	]
};

export default lesson;
