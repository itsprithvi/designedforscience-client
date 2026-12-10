import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { animal, microbe, plant } from '@dfs/kit-bio-2d';
import { card, circle, grid, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 00, bacteria-everywhere.
 * The vibrio (comma) shape is built from a polygon: the kit's microbe has
 * coccus, bacillus and spirillum but no vibrio. Lactobacillus has no
 * flagellum, so its rods hide that part.
 *
 * Numbers: E. coli divides about every 20 minutes in ideal conditions
 * (Campbell). 2^3 = 8 after 1 hour, 2^9 = 512 after 3 hours, 2^30 ≈ 1.07
 * billion after 10 hours. Cyanobacteria began filling the air with oxygen
 * about 2.4 billion years ago (the Great Oxidation Event).
 */

type Entities = Record<string, Entity>;

const MILK = { liquid: 'muted', liquidAlpha: 0.12 } as const;
const CURD = { liquid: 'muted', liquidAlpha: 0.32 } as const;

// ── Step 1 ───────────────────────────────────────────────────────────────────
function spoon(x: number, y: number): Entities {
	return {
		spBowl: polygon([x - 34, y, x - 26, y + 16, x, y + 22, x + 26, y + 16, x + 34, y], {
			tone: 'muted',
			fill: 0.2,
			width: 2
		}),
		spCurd: polygon([x - 26, y, x - 12, y - 12, x + 10, y - 14, x + 26, y], {
			tone: 'muted',
			fill: 0.45,
			width: 1.5
		}),
		spHandle: segment(x + 34, y + 2, x + 120, y - 40, { width: 5, tone: 'muted' })
	};
}

function opening(): Entities {
	return {
		b1: glass('beaker', 200, 360, { w: 200, h: 140, fill: 0.7, ...MILK }),
		b1L: text(200, 395, 'evening: warm milk', { size: 16 }),
		...spoon(190, 140),
		spL: text(260, 80, 'one spoon of curd', { size: 16, tone: 'given' }),
		spA: segment(190, 170, 195, 225, { arrow: 'end', width: 2.5, tone: 'given' }),
		arr: segment(330, 300, 460, 300, { arrow: 'end', width: 3, tone: 'muted' }),
		arrL: text(395, 275, 'overnight', { size: 15, bold: false }),
		b2: glass('beaker', 600, 360, { w: 200, h: 140, fill: 0.7, ...CURD }),
		b2L: text(600, 395, 'morning: curd', { size: 16 }),
		q: text(600, 160, '?', { size: 52, tone: 'unknown' })
	};
}

// ── Step 2: zoom into the curd ───────────────────────────────────────────────
const RODS: [number, number, number][] = [
	[470, 160, 20],
	[560, 210, -15],
	[460, 260, 5],
	[600, 300, 30],
	[520, 330, -30],
	[650, 220, 70]
];

function zoom(): Entities {
	const out: Entities = {
		b2: glass('beaker', 160, 360, { w: 160, h: 120, fill: 0.7, ...CURD }),
		b2L: text(160, 395, 'curd', { size: 16 }),
		zl1: segment(200, 280, 420, 140, { dashed: true, width: 1.5, tone: 'muted' }),
		zl2: segment(200, 300, 430, 340, { dashed: true, width: 1.5, tone: 'muted' }),
		field: circle(555, 240, 160, { tone: 'ink' }),
		mag: text(555, 420, 'light microscope, about ×1000', { size: 15, bold: false })
	};
	RODS.forEach(([x, y, t], i) => {
		out[`rod${i}`] = {
			...microbe(x, y, 'bacillus', { s: 0.22, hide: ['flagellum', 'pili'] }),
			turn: t,
			origin: [x, y]
		};
	});
	return out;
}

// ── Step 3: inside one cell ──────────────────────────────────────────────────
function oneCell(labels: string[]): Entities {
	return {
		bac: microbe(400, 220, 'bacillus', {
			labels,
			names: { dna: 'DNA (no nucleus)' }
		}),
		size: text(400, 400, 'most bacteria are a few µm long (1 µm = 1/1000 mm)', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 4: shapes ───────────────────────────────────────────────────────────
function vibrio(cx: number, cy: number): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 10; i++) {
		const a = Math.PI * (1.15 + 0.7 * (i / 10));
		pts.push(cx + Math.cos(a) * 50, cy + 30 + Math.sin(a) * 50);
	}
	for (let i = 10; i >= 0; i--) {
		const a = Math.PI * (1.15 + 0.7 * (i / 10));
		pts.push(cx + Math.cos(a) * 32, cy + 30 + Math.sin(a) * 32);
	}
	return {
		vib: polygon(pts, { tone: 'teal', fill: 0.25, width: 2 }),
		vibF: segment(cx + 40, cy + 10, cx + 72, cy - 4, { width: 1.5, tone: 'muted' })
	};
}

function shapes(): Entities {
	return {
		sh1: microbe(110, 200, 'coccus', { s: 0.4 }),
		sh1L: text(110, 270, 'coccus', { size: 17 }),
		sh1n: text(110, 296, 'sphere', { size: 15, bold: false }),
		sh2: microbe(300, 200, 'bacillus', { s: 0.38, hide: ['pili'] }),
		sh2L: text(300, 270, 'bacillus', { size: 17 }),
		sh2n: text(300, 296, 'rod', { size: 15, bold: false }),
		...vibrio(490, 200),
		vibL: text(490, 270, 'vibrio', { size: 17 }),
		vibn: text(490, 296, 'comma', { size: 15, bold: false }),
		sh4: microbe(680, 200, 'spirillum', { s: 0.38 }),
		sh4L: text(680, 270, 'spirillum', { size: 17 }),
		sh4n: text(680, 296, 'spiral', { size: 15, bold: false }),
		ex: text(400, 370, 'Lactobacillus in curd is a bacillus', { size: 16, tone: 'given' })
	};
}

// ── Step 5: doubling ─────────────────────────────────────────────────────────
function doubling(minutes: number) {
	const n = Math.max(0, Math.min(6, Math.round(minutes / 20)));
	const cells = 2 ** n;
	return {
		scene: {
			entities: {
				pop: grid(110, 80, 8, 8, { cell: 30, shaded: cells, tone: 'teal', dots: true }),
				popL: text(230, 345, `${cells} cell${cells === 1 ? '' : 's'} after ${n * 20} minutes`, {
					size: 18,
					tone: 'accent'
				}),
				popK: text(230, 375, 'each dot: one bacterium', { size: 14, bold: false }),
				rule: panel(
					470,
					90,
					300,
					[
						'every 20 minutes: × 2',
						'1 hour: 8 cells',
						'2 hours: 64 cells',
						'3 hours: 512 cells',
						'10 hours: about 1 billion'
					],
					{
						title: 'One cell, ideal conditions',
						size: 17,
						lineH: 40,
						highlight: n >= 6 ? 2 : n >= 3 ? 1 : 0
					}
				)
			}
		},
		metrics: { cells: String(cells), time: `${n * 20} min` }
	};
}

// ── Step 6: why milk sets ────────────────────────────────────────────────────
function setting(): Entities {
	return {
		c1: card(130, 110, 'milk sugar (lactose)', { w: 210, h: 50, size: 16, tone: 'given' }),
		a1: segment(240, 110, 330, 110, { arrow: 'end', width: 3, tone: 'accent' }),
		a1L: text(285, 85, 'bacteria', { size: 14, bold: false }),
		c2: card(430, 110, 'lactic acid', { w: 170, h: 50, size: 16, tone: 'error' }),
		a2: segment(430, 138, 430, 190, { arrow: 'end', width: 3, tone: 'error' }),
		c3: card(430, 225, 'milk proteins clump', { w: 220, h: 50, size: 16, tone: 'muted' }),
		c3L: text(430, 275, 'thick and sour: curd', { size: 16, bold: false }),
		b2: glass('beaker', 670, 360, { w: 160, h: 120, fill: 0.7, ...CURD }),
		b2L: text(670, 395, 'curd', { size: 16 }),
		t1: text(200, 340, 'warm: they multiply fast', { size: 15, tone: 'accent' }),
		t2: text(200, 368, 'fridge: they slow right down', { size: 15, tone: 'blue' }),
		t3: text(200, 396, 'boiling: they die', { size: 15, tone: 'error' })
	};
}

// ── Step 7: friends and foes ─────────────────────────────────────────────────
function roles(): Entities {
	return {
		pl: plant(135, 225, 'dicot', { s: 0.55, flower: false, highlight: 'roots' }),
		nod0: circle(118, 305, 6, { tone: 'accent', filled: true }),
		nod1: circle(152, 316, 6, { tone: 'accent', filled: true }),
		nod2: circle(132, 328, 6, { tone: 'accent', filled: true }),
		nodL: text(135, 410, 'nodules on pea roots', { size: 14, bold: false }),
		good: panel(
			265,
			50,
			260,
			[
				'Curd: Lactobacillus',
				'Nitrogen fixing (nodules)',
				'Cyanobacteria: make food',
				'Decomposers: recycling'
			],
			{ title: 'Useful', size: 15, lineH: 36 }
		),
		bad: panel(540, 50, 235, ['Citrus canker', 'Rot in stored vegetables', 'Cholera, typhoid'], {
			title: 'Harmful',
			size: 15,
			lineH: 36
		}),
		oxy: text(520, 330, 'Ancient cyanobacteria first built up oxygen in the air,', { size: 15 }),
		oxy2: text(520, 356, 'starting about 2.4 billion years ago', { size: 15, bold: false })
	};
}

// ── Step 8: archaea ──────────────────────────────────────────────────────────
function archaea(): Entities {
	const steam: Entities = {};
	[100, 140, 180].forEach((x, i) => {
		steam[`st${i}`] = polygon([x, 160, x + 8, 145, x, 130, x + 8, 115], {
			open: true,
			tone: 'muted',
			width: 2
		});
	});
	return {
		h1: rect(40, 180, 200, 80, { tone: 'blue', fill: 0.3, width: 2 }),
		...steam,
		h1L: text(140, 290, 'hot springs', { size: 17 }),
		h1n: text(140, 316, 'near boiling, acidic', { size: 14, bold: false }),
		h2: rect(300, 200, 200, 60, { tone: 'muted', fill: 0.15, width: 2 }),
		h2c0: polygon([330, 200, 340, 185, 350, 200], { tone: 'muted', fill: 0.5, width: 1 }),
		h2c1: polygon([390, 200, 402, 180, 414, 200], { tone: 'muted', fill: 0.5, width: 1 }),
		h2c2: polygon([450, 200, 460, 186, 470, 200], { tone: 'muted', fill: 0.5, width: 1 }),
		h2L: text(400, 290, 'salt pans', { size: 17 }),
		h2n: text(400, 316, 'brine far saltier than the sea', { size: 14, bold: false }),
		cow: animal(660, 215, 'cow', { s: 0.75 }),
		h3L: text(660, 290, 'marshes, cattle guts', { size: 17 }),
		h3n: text(660, 316, 'make methane (biogas)', { size: 14, bold: false }),
		top: text(400, 70, 'Archaea: no nucleus, but chemically unlike bacteria', { size: 18 }),
		foot: text(400, 390, 'Archaea is its own domain: they are not bacteria', {
			size: 16,
			tone: 'accent'
		})
	};
}

function recapScene(): Entities {
	return {
		bac: microbe(400, 200, 'bacillus', {
			s: 1.1,
			labels: ['wall', 'dna'],
			names: { dna: 'DNA loop (no nucleus)' }
		}),
		r: text(400, 370, 'one cell · no nucleus · doubles by splitting in two', { size: 17 })
	};
}

const lesson: LessonInput = {
	id: 'bacteria-everywhere',
	title: 'Bacteria: the tiny cells that run the world',
	summary:
		'A spoon of curd turns a bowl of warm milk into curd overnight. Meet bacteria: single cells with no nucleus that can double in number every 20 minutes and keep the planet running.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['five-kingdoms'],
	metrics: [
		{ key: 'cells', label: 'Bacteria' },
		{ key: 'time', label: 'Time' }
	],
	goals: [
		{ text: 'Describe a bacterial cell and name its four shapes', step: 4 },
		{ text: 'Work out how fast bacteria multiply by splitting in two', step: 5 },
		{ text: 'Explain how bacteria turn milk into curd', step: 6 },
		{ text: 'Give useful and harmful bacteria, and say where archaea live', step: 8 }
	],
	steps: [
		{
			short: 'Milk to curd',
			chapter: 'problem',
			title: 'What did the spoon carry?',
			body: [
				'In many Indian kitchens, a spoon of yesterday’s curd goes into a bowl of warm milk at night. By morning the whole bowl has set into thick, sour curd.',
				'One spoonful changed the whole bowl. <b>What was in the spoon, and how did it reach every drop of milk?</b>'
			],
			changes: ['+ a bowl of warm milk', '+ a spoon of curd', '+ the bowl next morning'],
			metrics: { cells: '?', time: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Zoom in',
			chapter: 'explore',
			title: 'Look at curd under a microscope',
			body: [
				'Put a speck of curd under a light microscope at about 1000 times. It is crowded with tiny rods, millions in every drop.',
				'Each rod is a whole living thing made of a single cell, a <b>bacterium</b> (plural: bacteria). Many of the ones in curd are <i>Lactobacillus</i>.'
			],
			changes: ['− milk and spoon', '+ a microscope view of curd: rods'],
			metrics: { cells: 'millions', time: '?' },
			scene: { entities: zoom() }
		},
		{
			short: 'One cell',
			chapter: 'derive',
			title: 'Inside a bacterium',
			body: [
				'Most bacteria have a tough <b>cell wall</b> outside a thin <b>membrane</b>, and a jelly-like <b>cytoplasm</b> inside. Its DNA lies loose in the cytoplasm as a loop. There is <b>no nucleus</b>.',
				'Cells with no nucleus are called <b>prokaryotes</b> (<i>pro</i> = before, <i>karyon</i> = kernel, the nucleus). Some bacteria swim with a whip-like <b>flagellum</b>; most kinds of <i>Lactobacillus</i> have none.'
			],
			callout: {
				kind: 'tip',
				text: 'This is a diagram, not a photograph. The inside of the cell is taught in full in “Two kinds of cell”.'
			},
			changes: ['− curd and microscope view', '+ one bacterium, labelled'],
			metrics: { cells: 'millions', time: '?' },
			scene: { entities: oneCell(['wall', 'membrane', 'cytoplasm', 'dna', 'flagellum']) }
		},
		{
			short: 'Four shapes',
			chapter: 'explore',
			title: 'Spheres, rods, commas and spirals',
			body: [
				'Bacteria come in four main shapes. A <b>coccus</b> is a sphere, a <b>bacillus</b> a rod, a <b>vibrio</b> (NCERT: vibrium) a comma, and a <b>spirillum</b> a spiral.',
				'Shape is one of the first things a microbiologist checks to identify a bacterium. The <i>Lactobacillus</i> in curd is a bacillus, as its name says.'
			],
			changes: ['~ one bacterium becomes four shapes'],
			metrics: { cells: 'millions', time: '?' },
			scene: { entities: shapes() }
		},
		{
			short: 'Doubling',
			chapter: 'derive',
			title: 'Split in two, again and again',
			body: [
				'A bacterium grows, copies its DNA, then splits into two cells. This is <b>binary fission</b>. In ideal conditions, the gut bacterium <i>E. coli</i> can split about every 20 minutes. Drag the slider.',
				'Each split doubles the number: 1, 2, 4, 8… After 2 hours one cell has become 64, after 3 hours 512, and after 10 hours about a billion. That is how one spoon reaches a whole bowl.'
			],
			callout: {
				kind: 'insight',
				text: 'Doubling is $2^n$: after $n$ splits, one cell has become $2^n$ cells. 6 splits give $2^6 = 64$; 9 splits give $2^9 = 512$.'
			},
			changes: ['− shapes', '+ a grid that fills as cells double', '+ a time slider'],
			metrics: doubling(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'min', label: 'Minutes', min: 0, max: 120, step: 20, value: 0 }]
			},
			scene: doubling(0).scene,
			live: (v) => doubling(Number(v.min) || 0)
		},
		{
			short: 'Why milk sets',
			chapter: 'insight',
			title: 'The answer: bacteria make acid',
			body: [
				'The spoon carried <i>Lactobacillus</i> and other bacteria like it. In warm milk they feed on milk sugar, called <b>lactose</b>, and turn it into <b>lactic acid</b>. The acid makes the milk proteins clump together, so the milk sets thick and tastes sour.',
				'That is why the milk must be warm, not hot: warmth speeds them up, boiling kills them, a fridge slows them. NCERT calls them <b>lactic acid bacteria</b> (LAB).'
			],
			callout: {
				kind: 'warn',
				text: 'Doubling cannot go on for ever. The food runs out and the acid builds up, so the bacteria slow and stop. The doubling in the last step is the ideal case.'
			},
			changes: ['− grid', '+ sugar → acid → clumped protein', '+ warm, cold, boiled'],
			metrics: { cells: 'billions', time: 'overnight' },
			scene: { entities: setting() }
		},
		{
			short: 'Friends and foes',
			chapter: 'explore',
			title: 'Bacteria run the world',
			body: [
				'Bacteria live almost everywhere: soil, water, air, and inside us. Many are useful. Some in the root lumps, or <b>nodules</b>, of peas and beans turn nitrogen gas from the air into a form plants can use. <b>Cyanobacteria</b> make their own food from light.',
				'Others cause disease: citrus canker on lemon trees, rots in stored vegetables, and illnesses such as cholera and typhoid in people (taught in Zoology).'
			],
			changes: ['− curd', '+ a pea plant with root nodules', '+ useful and harmful bacteria'],
			metrics: { cells: 'billions', time: 'overnight' },
			scene: { entities: roles() }
		},
		{
			short: 'Archaea',
			chapter: 'explore',
			title: 'Their look-alikes: archaea',
			body: [
				'Some single cells with no nucleus look just like bacteria but are chemically very different. These are <b>archaea</b>, the second domain without a nucleus. NCERT calls them archaebacteria and keeps them in Monera.',
				'Many live where little else can: near-boiling hot springs, salt pans, and airless marshes. Some, called methanogens, live in the guts of cattle and give off methane, the gas in biogas.'
			],
			changes: ['− plant and lists', '+ three homes of archaea'],
			metrics: { cells: 'billions', time: 'overnight' },
			scene: { entities: archaea() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A bacterium is <b>one cell with no nucleus</b> (a <b>prokaryote</b>): wall, membrane, cytoplasm, a loop of DNA.</li><li>Four shapes: <b>coccus</b>, <b>bacillus</b>, <b>vibrio</b>, <b>spirillum</b>.</li><li>They multiply by <b>binary fission</b>: <i>E. coli</i> can double about every 20 minutes in ideal conditions.</li><li><i>Lactobacillus</i> turns lactose into <b>lactic acid</b>, which sets milk into curd.</li><li>Useful: curd, nitrogen fixing, cyanobacteria. Harmful: citrus canker, cholera. <b>Archaea</b> live in hot springs, salt pans and cattle guts.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: viruses, which pass through filters that stop every bacterium. Are they even alive?'
			},
			changes: ['− archaea', '+ one bacterium again'],
			metrics: { cells: 'billions', time: 'overnight' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'One bacterium splits in two every 20 minutes, and nothing runs out. How many bacteria are there after 2 hours?',
			answer: 64,
			unit: 'bacteria',
			explain: '2 hours is 6 splits of 20 minutes, so $2^6 = 64$ bacteria.'
		},
		{
			kind: 'choice',
			question: 'Why does milk kept in a fridge take much longer to turn sour?',
			choices: [
				{ text: 'Cold kills all the bacteria in milk' },
				{ text: 'Cold slows the bacteria, so they make acid much more slowly', correct: true },
				{ text: 'Cold milk has no sugar in it' },
				{ text: 'Bacteria cannot enter a closed fridge' }
			],
			explain:
				'Low temperature slows bacterial growth without killing the bacteria, which is why milk still sours slowly in a fridge.'
		},
		{
			kind: 'choice',
			question: 'Where is the DNA in a bacterium?',
			choices: [
				{ text: 'Inside a nucleus' },
				{ text: 'In the cell wall' },
				{ text: 'Bacteria have no DNA' },
				{ text: 'Loose in the cytoplasm, as a loop', correct: true }
			],
			explain:
				'Bacteria are prokaryotes: they have no nucleus, and their DNA lies in the cytoplasm.'
		},
		{
			kind: 'choice',
			question: 'Which of these is most likely to be home to archaea?',
			choices: [
				{ text: 'A salt pan where sea water has dried to thick brine', correct: true },
				{ text: 'A sealed, sterile tin of food' },
				{ text: 'The inside of a pea seed' }
			],
			explain:
				'Many archaea thrive in extreme places such as salt pans and hot springs, and in airless marshes and cattle guts.'
		}
	]
};

export default lesson;
