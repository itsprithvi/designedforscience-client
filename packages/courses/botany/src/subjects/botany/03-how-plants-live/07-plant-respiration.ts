import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { organelle, plant } from '@dfs/kit-bio-2d';
import { circle, counter, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 03, plant-respiration.
 * Facts (NCERT Class 7, 10, 11 "Respiration in Plants"; Campbell): every
 * living cell respires all the time; aerobic respiration
 * C6H12O6 + 6O2 → 6CO2 + 6H2O + energy (as ATP), in mitochondria. In light,
 * photosynthesis usually outpaces respiration, so a leaf takes in CO2 and
 * gives out O2 overall; in the dark only respiration. Compensation point:
 * the light level at which the two rates are equal. Plants have no lungs:
 * gases diffuse through stomata, lenticels (bark of woody stems) and the
 * root surface (air between soil particles). Waterlogging cuts roots off
 * from oxygen; mangroves have pneumatophores (breathing roots).
 * Germinating seeds release heat and CO2 (limewater turns milky); boiled
 * seeds, rinsed in disinfectant, are the control.
 *
 * A sleeping adult gives out far more CO2 than a few houseplants at night;
 * no figure is used because the course map asks for one only if verified.
 * The bars in steps 4, 5 and 8 are drawn as illustrations, not measurements.
 * The bedroom, flasks, soil and mangrove are drawn from generic shapes.
 */

type Entities = Record<string, Entity>;

/** Points of an ellipse. */
function ell(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A small potted plant: pot base at (x, y). */
function pottedPlant(x: number, y: number, id: string, s = 0.45): Entities {
	return {
		[`${id}Pot`]: polygon([x - 34, y - 46, x + 34, y - 46, x + 26, y, x - 26, y], {
			tone: 'accent',
			fill: 0.35,
			width: 2
		}),
		[`${id}P`]: plant(x, y - 46 - 70 * s, 'dicot', {
			s,
			flower: false,
			soil: false,
			hide: ['roots', 'rootHairs']
		})
	};
}

// ── Step 1: the bedroom ─────────────────────────────────────────────────────
function bedroom(): Entities {
	return {
		window: rect(470, 60, 280, 190, { tone: 'blue', fill: 0.12, width: 3 }),
		bar: segment(610, 60, 610, 250, { tone: 'blue', width: 2 }),
		moon: circle(588, 86, 16, { tone: 'given', filled: true }),
		sill: rect(450, 250, 320, 14, { tone: 'muted', fill: 0.4, width: 1.5 }),
		...pottedPlant(530, 250, 'h1'),
		...pottedPlant(690, 250, 'h2'),
		bed: rect(60, 300, 360, 60, { tone: 'muted', fill: 0.25, width: 2 }),
		legs: segment(70, 360, 70, 400, { tone: 'muted', width: 4 }),
		legs2: segment(410, 360, 410, 400, { tone: 'muted', width: 4 }),
		pillow: polygon(ell(110, 288, 40, 16), { tone: 'muted', fill: 0.1, width: 2 }),
		head: circle(118, 268, 20, { tone: 'given', filled: true }),
		blanket: polygon([140, 300, 170, 262, 400, 262, 410, 300], {
			tone: 'blue',
			fill: 0.3,
			width: 2
		}),
		q: text(250, 120, 'Safe to sleep with plants', { size: 22, tone: 'unknown' }),
		q2: text(250, 152, 'in the room?', { size: 22, tone: 'unknown' })
	};
}

// ── Step 2: respiration ─────────────────────────────────────────────────────
function respiration(): Entities {
	return {
		m: organelle(280, 200, 'mitochondrion', {
			s: 0.8,
			labels: ['inner'],
			names: { inner: 'mitochondrion' }
		}),
		word: text(600, 120, 'glucose + oxygen', { size: 22, tone: 'given' }),
		arrow: segment(600, 145, 600, 195, { tone: 'accent', width: 3, arrow: 'end' }),
		word2: text(600, 220, 'carbon dioxide + water', { size: 22, tone: 'muted' }),
		energy: text(600, 256, '+ energy (as ATP)', { size: 20, tone: 'accent' }),
		eq: text(400, 360, '$\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O}$ + energy', { size: 22 }),
		every: text(400, 410, 'In every living cell: root, stem, leaf, flower, seed', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 3: germinating seeds ───────────────────────────────────────────────
function seedsTest(): Entities {
	const seeds = (x: number, y: number, id: string, dead: boolean): Entities => {
		const out: Entities = {};
		for (let i = 0; i < 9; i++)
			out[`${id}${i}`] = counter(x - 24 + (i % 3) * 24, y - 14 - Math.floor(i / 3) * 18, {
				r: 9,
				tone: dead ? 'muted' : 'result'
			});
		return out;
	};
	return {
		fa: glass('conical', 170, 330, { w: 130, h: 160 }),
		...seeds(170, 330, 'sa', false),
		ta: segment(170, 170, 170, 120, { tone: 'muted', width: 3 }),
		tb: segment(170, 120, 330, 120, { tone: 'muted', width: 3 }),
		tc: segment(330, 120, 330, 280, { tone: 'muted', width: 3 }),
		la: glass('tube', 330, 340, { w: 40, h: 120, fill: 0.6, liquid: 'muted', liquidAlpha: 0.55 }),
		aT: text(170, 360, 'germinating peas', { size: 16, tone: 'result' }),
		aT2: text(330, 366, 'limewater: milky', { size: 15, bold: false }),
		fb: glass('conical', 520, 330, { w: 130, h: 160 }),
		...seeds(520, 330, 'sb', true),
		tA: segment(520, 170, 520, 120, { tone: 'muted', width: 3 }),
		tB: segment(520, 120, 680, 120, { tone: 'muted', width: 3 }),
		tC: segment(680, 120, 680, 280, { tone: 'muted', width: 3 }),
		lb: glass('tube', 680, 340, { w: 40, h: 120, fill: 0.6, liquid: 'blue', liquidAlpha: 0.12 }),
		bT: text(510, 360, 'boiled peas (control)', { size: 16, tone: 'muted' }),
		bT2: text(690, 366, 'limewater: clear', { size: 15, bold: false }),
		warm: text(170, 400, 'also warmer', { size: 15, tone: 'accent' }),
		cool: text(520, 400, 'stays at room temperature', { size: 15, bold: false })
	};
}

// ── Steps 4–5: two rates ────────────────────────────────────────────────────
function rateBars(p: number, r: number, note: string): Entities {
	const base = 340;
	return {
		pBox: rect(560, base - 200, 70, 200, { tone: 'muted', fill: 0.04, width: 1.2 }),
		pBar: rect(560, base - p, 70, Math.max(p, 0.001), { tone: 'result', fill: 0.6, width: 0 }),
		pT: text(595, base + 22, 'photo-', { size: 15, tone: 'result' }),
		pT2: text(595, base + 42, 'synthesis', { size: 15, tone: 'result' }),
		rBox: rect(670, base - 200, 70, 200, { tone: 'muted', fill: 0.04, width: 1.2 }),
		rBar: rect(670, base - r, 70, r, { tone: 'accent', fill: 0.6, width: 0 }),
		rT: text(705, base + 22, 'respiration', { size: 15, tone: 'accent' }),
		net: text(650, 106, note, { size: 16 }),
		ill: text(650, 410, 'rates: an illustration', { size: 14, bold: false })
	};
}

function dayNight(day: boolean) {
	const out: Entities = {
		p: plant(240, 228, 'dicot', { arrows: day ? ['light', 'co2', 'o2'] : [] }),
		...rateBars(day ? 170 : 0, 40, day ? 'Day: O₂ out overall' : 'Night: CO₂ out')
	};
	if (!day) {
		out.moon = circle(80, 60, 22, { tone: 'given', filled: true });
		out.co2Out = segment(170, 160, 60, 190, { tone: 'muted', width: 2, arrow: 'end' });
		out.co2T = text(54, 214, 'CO₂', { size: 15, tone: 'muted' });
		out.o2In = segment(420, 170, 305, 190, { tone: 'teal', width: 2, arrow: 'end' });
		out.o2T = text(430, 166, 'O₂', { size: 15, tone: 'teal', anchor: 'start' });
	}
	return { scene: { entities: out }, metrics: { net: day ? 'gives out O₂' : 'gives out CO₂' } };
}

function compensation(light: number) {
	const L = Math.max(0, Math.min(100, Math.round(light)));
	const p = 2 * L;
	const r = 40;
	const note =
		p > r
			? 'Takes in CO₂ overall'
			: p === r
				? 'Balanced: compensation point'
				: 'Gives out CO₂ overall';
	return {
		scene: {
			entities: {
				sun: circle(140, 120, 20 + L * 0.3, { tone: 'given', filled: true }),
				sunT: text(140, 210, `light: ${L} %`, { size: 18, tone: 'given' }),
				...rateBars(p, r, note),
				dawn: text(250, 300, 'Dawn and dusk pass through', { size: 16, bold: false }),
				dawn2: text(250, 326, 'the balance point every day', { size: 16, bold: false })
			}
		},
		metrics: { net: p > r ? 'takes in CO₂' : p === r ? 'no net exchange' : 'gives out CO₂' }
	};
}

// ── Step 6: no lungs ────────────────────────────────────────────────────────
function noLungs(): Entities {
	return {
		p: plant(230, 228, 'dicot', { flower: false, labels: [] }),
		l1: segment(270, 96, 470, 80, { tone: 'muted', width: 1.2 }),
		t1: text(480, 80, 'leaves: through the stomata', { size: 16, anchor: 'start' }),
		l2: segment(234, 240, 470, 200, { tone: 'muted', width: 1.2 }),
		t2: text(480, 200, 'woody stems: through lenticels,', { size: 16, anchor: 'start' }),
		t2b: text(480, 224, 'small pores in the bark', { size: 15, anchor: 'start', bold: false }),
		l3: segment(260, 340, 470, 330, { tone: 'muted', width: 1.2 }),
		t3: text(480, 330, 'roots: from air between', { size: 16, anchor: 'start' }),
		t3b: text(480, 354, 'the soil particles', { size: 15, anchor: 'start', bold: false }),
		diff: text(560, 410, 'All by diffusion: no pumping, no lungs', { size: 17, tone: 'accent' })
	};
}

// ── Step 7: drowning roots, breathing roots ─────────────────────────────────
function waterlogged(): Entities {
	const grains = (x0: number, wet: boolean, id: string): Entities => {
		const out: Entities = {
			[`${id}Bg`]: rect(x0, 110, 190, 170, {
				tone: wet ? 'blue' : 'muted',
				fill: wet ? 0.35 : 0.03,
				width: 2
			})
		};
		for (let i = 0; i < 12; i++) {
			const cx = x0 + 30 + (i % 4) * 44 + (Math.floor(i / 4) % 2) * 18;
			const cy = 140 + Math.floor(i / 4) * 52;
			out[`${id}${i}`] = polygon(ell(cx, cy, 17, 14, 14), {
				tone: 'accent',
				fill: 0.45,
				width: 1.5
			});
		}
		return out;
	};
	const out: Entities = {
		...grains(40, false, 'g'),
		gT: text(135, 310, 'drained soil', { size: 16 }),
		gT2: text(128, 334, 'air between the grains', { size: 15, bold: false }),
		...grains(260, true, 'w'),
		wT: text(355, 310, 'waterlogged soil', { size: 16, tone: 'blue' }),
		wT2: text(364, 334, 'no air: roots run short of O₂', { size: 15, bold: false }),
		mud: rect(500, 290, 270, 110, { tone: 'accent', fill: 0.3, width: 0 }),
		tide: segment(500, 250, 770, 250, { tone: 'blue', width: 2, dashed: true }),
		trunk: rect(625, 120, 20, 175, { tone: 'accent', fill: 0.5, width: 2 }),
		crown: polygon(ell(635, 95, 90, 45), { tone: 'result', fill: 0.35, width: 2 }),
		root: segment(530, 330, 750, 330, { tone: 'muted', width: 4 }),
		mT: text(635, 420, 'mangrove: breathing roots', { size: 16 })
	};
	[550, 585, 690, 725, 760].forEach((x, i) => {
		out[`pn${i}`] = segment(x, 330, x, 232, { tone: 'muted', width: 4 });
	});
	return out;
}

// ── Step 8: the bedroom answer ──────────────────────────────────────────────
function bedroomAnswer(): Entities {
	return {
		...pottedPlant(120, 250, 'h1'),
		...pottedPlant(220, 250, 'h2'),
		head: circle(150, 330, 20, { tone: 'given', filled: true }),
		blanket: polygon([175, 360, 200, 322, 330, 322, 340, 360], {
			tone: 'blue',
			fill: 0.3,
			width: 2
		}),
		base: segment(420, 360, 760, 360, { tone: 'ink', width: 2 }),
		personBar: rect(450, 120, 110, 240, { tone: 'muted', fill: 0.5, width: 1.5 }),
		personT: text(505, 386, 'one sleeping person', { size: 15 }),
		plantBar: rect(640, 354, 110, 6, { tone: 'result', fill: 0.7, width: 1.5 }),
		plantT: text(695, 386, 'two houseplants', { size: 15 }),
		title: text(600, 80, 'CO₂ given out overnight', { size: 18 }),
		ill: text(600, 420, 'an illustration, not measured', { size: 14, bold: false })
	};
}

const lesson: LessonInput = {
	id: 'plant-respiration',
	title: 'Do plants breathe?',
	summary:
		'Plants give out oxygen by day, so what do they do at night? Every living plant cell respires all the time. See why that is no reason to banish plants from the bedroom.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['photosynthesis-basics'],
	metrics: [{ key: 'net', label: 'Overall, the plant' }],
	goals: [
		{ text: 'Write the word equation for aerobic respiration', step: 2 },
		{ text: 'Show that germinating seeds respire', step: 3 },
		{ text: 'Compare a plant’s gas exchange by day and by night', step: 4 },
		{ text: 'Explain the compensation point', step: 5 },
		{ text: 'Say how gases get in and out of a plant without lungs', step: 6 }
	],
	steps: [
		{
			short: 'Plants at night',
			chapter: 'problem',
			title: 'Is it unhealthy to sleep with plants in the room?',
			body: [
				'Many people move their houseplants out of the bedroom at night. The idea is that plants make oxygen by day but take it back at night, and fill the room with carbon dioxide.',
				'Part of that is true, and part is badly wrong. <b>What does a plant really do with gases, day and night?</b>'
			],
			changes: ['+ a bedroom at night', '+ two houseplants on the windowsill'],
			metrics: { net: '?' },
			scene: { entities: bedroom() }
		},
		{
			short: 'Respiration',
			chapter: 'explore',
			title: 'Every living cell releases energy',
			body: [
				'A cell needs a steady supply of energy to build, repair, take in minerals and divide. It gets that energy by breaking down glucose with oxygen, mostly inside its <b>mitochondria</b>.',
				'This is <b>aerobic respiration</b>: glucose + oxygen → carbon dioxide + water, releasing energy that the cell stores briefly as <b>ATP</b>. Every living cell of a plant does it, roots and flowers as well as leaves.'
			],
			callout: {
				kind: 'warn',
				text: 'Respiration is not the same as breathing. Breathing moves air in and out of lungs. Respiration is the chemical reaction inside cells, and it happens in all living things.'
			},
			changes: ['− bedroom', '+ a mitochondrion', '+ the respiration equation'],
			metrics: { net: '?' },
			scene: { entities: respiration() }
		},
		{
			short: 'Seeds respire',
			chapter: 'prove',
			title: 'Proof: germinating seeds',
			body: [
				'Put soaked, germinating peas in one flask and boiled (dead) peas in another. Pass the air from each flask through <b>limewater</b>, which turns milky with carbon dioxide.',
				'The limewater from the germinating peas turns milky. In a vacuum flask with a thermometer, the germinating peas also get <b>warmer</b>. The dead peas do neither. Seeds have no green leaves and are often in the dark, yet they respire.'
			],
			callout: {
				kind: 'tip',
				text: 'Both lots of peas are rinsed in a mild disinfectant first, so that microbes on them cannot respire and spoil the control.'
			},
			changes: [
				'− mitochondrion',
				'+ two flasks: living and boiled peas',
				'+ limewater: milky and clear'
			],
			metrics: { net: '?' },
			scene: { entities: seedsTest() }
		},
		{
			short: 'Day and night',
			chapter: 'explore',
			title: 'By day the plant runs two processes',
			body: [
				'In daylight a leaf both photosynthesises and respires. Photosynthesis is usually much faster, so the leaf takes in more carbon dioxide than it makes and gives out <b>oxygen overall</b>.',
				'At night photosynthesis stops, but respiration goes on. The plant now takes in a little oxygen and gives out a little <b>carbon dioxide</b>. Switch between day and night.'
			],
			changes: [
				'− flasks',
				'+ a plant with its gas arrows',
				'+ two rate bars',
				'+ switch: day or night'
			],
			metrics: dayNight(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'time',
				label: 'Time',
				value: 'day',
				options: [
					{ value: 'day', label: 'Day' },
					{ value: 'night', label: 'Night' }
				]
			},
			scene: dayNight(true).scene,
			live: (v) => dayNight(String(v.time) !== 'night')
		},
		{
			short: 'Balance point',
			chapter: 'derive',
			title: 'The light level where they cancel out',
			body: [
				'Turn the light down. Photosynthesis slows, but respiration stays about the same. At one light level the two rates are <b>equal</b>: the leaf takes in exactly as much carbon dioxide as it gives out, and there is no exchange overall.',
				'That light level is called the <b>compensation point</b>. A plant only gains food when the light is brighter than this for long enough.'
			],
			changes: ['− plant', '+ a sun that dims', '+ slider: light'],
			metrics: compensation(100).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'light', label: 'Light', min: 0, max: 100, step: 10, value: 100 }]
			},
			scene: compensation(100).scene,
			live: (v) => compensation(Number(v.light))
		},
		{
			short: 'No lungs',
			chapter: 'explore',
			title: 'How gases get in without lungs',
			body: [
				'A plant has no lungs and does not pump air. Oxygen and carbon dioxide <b>diffuse</b> in and out wherever living cells meet air.',
				'Leaves use their <b>stomata</b>. Woody stems have <b>lenticels</b>, small raised pores in the bark. Roots take oxygen from the air between soil particles. No cell in a plant is far from air, so diffusion is enough.'
			],
			changes: ['− bars', '+ a plant with three ways in for air'],
			metrics: { net: 'O₂ by day, CO₂ at night' },
			scene: { entities: noLungs() }
		},
		{
			short: 'Drowning roots',
			chapter: 'insight',
			title: 'Roots need air too',
			body: [
				'Overwater a pot plant and its soil fills with water, pushing out the air. The roots cannot get oxygen, cannot respire properly, and start to die. The plant can wilt while standing in water.',
				'Mangroves in the Sundarbans live in mud flooded twice a day by the tide. Some of their roots grow <b>upwards</b>, out of the mud, and take in air through pores: these are <b>breathing roots</b> (pneumatophores).'
			],
			changes: ['− plant', '+ drained and waterlogged soil', '+ a mangrove with breathing roots'],
			metrics: { net: 'O₂ by day, CO₂ at night' },
			scene: { entities: waterlogged() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Sleep easy',
			body: [
				'At night a houseplant does give out a little carbon dioxide and take in a little oxygen. But the amount is tiny next to what you breathe out yourself, or what a pet does.',
				'A few plants in a bedroom make no difference you could notice. The real mistake is the idea that plants respire <b>only</b> at night: they respire all the time.'
			],
			callout: {
				kind: 'warn',
				text: 'Two myths in one: “plants respire only at night” and “photosynthesis is respiration in reverse, so they swap at sunset”. Respiration runs day and night; photosynthesis is added on top when there is light.'
			},
			changes: ['− soil and mangrove', '+ the bedroom again', '+ bars: person and plants at night'],
			metrics: { net: 'O₂ by day, CO₂ at night' },
			scene: { entities: bedroomAnswer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Respiration</b> releases energy in every living cell, all the time: glucose + oxygen → carbon dioxide + water (+ energy, as <b>ATP</b>).</li><li>$\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O}$</li><li>Germinating seeds give out carbon dioxide (<b>limewater</b> turns milky) and heat.</li><li>By day photosynthesis outpaces respiration: oxygen out overall. At night: carbon dioxide out. Equal rates: the <b>compensation point</b>.</li><li>Gases diffuse through <b>stomata</b>, <b>lenticels</b> and root surfaces; waterlogged roots run short of oxygen.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: plants that catch insects, steal from other plants or trade with fungi.'
			},
			changes: ['~ day and night side by side again'],
			metrics: { net: 'O₂ by day, CO₂ at night' },
			scene: dayNight(false).scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'When does a mango tree respire?',
			choices: [
				{ text: 'Only at night, when photosynthesis stops' },
				{ text: 'All the time, day and night', correct: true },
				{ text: 'Only in its roots' },
				{ text: 'Never: plants photosynthesise instead' }
			],
			explain:
				'Every living cell respires continuously; photosynthesis only adds to the gas exchange when there is light.'
		},
		{
			kind: 'choice',
			question: 'At the compensation point, a leaf…',
			choices: [
				{
					text: 'photosynthesises as fast as it respires, so there is no net gas exchange',
					correct: true
				},
				{ text: 'stops respiring' },
				{ text: 'gives out the most oxygen of the day' }
			],
			explain:
				'The carbon dioxide used in photosynthesis exactly equals the carbon dioxide made by respiration.'
		},
		{
			kind: 'choice',
			question:
				'A pot plant that is watered every day, in a pot with no drainage hole, wilts and its roots rot. Why?',
			choices: [
				{ text: 'It is getting too much sugar' },
				{ text: 'Its stomata are blocked by water' },
				{
					text: 'The soil is full of water, so the roots get too little oxygen to respire',
					correct: true
				},
				{ text: 'Water dissolves the root hairs' }
			],
			explain: 'Waterlogged soil has no air spaces, so root cells cannot get the oxygen they need.'
		},
		{
			kind: 'choice',
			question: 'Air from a flask of germinating seeds is bubbled through limewater. What happens?',
			choices: [
				{ text: 'The limewater stays clear' },
				{ text: 'The limewater turns blue-black' },
				{ text: 'The limewater turns milky', correct: true }
			],
			explain: 'Germinating seeds respire and give out carbon dioxide, which turns limewater milky.'
		}
	]
};

export default lesson;
