import type { Entity } from '@dfs/engine';
import { cell, organelle } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 01, organelles.
 * Facts (NCERT Class 11, ch. 8; Campbell ch. 6): nucleolus makes ribosomal
 * RNA; RER makes proteins for export and membranes; SER is the main site of
 * lipid synthesis; Golgi modifies and packs proteins (glycoproteins,
 * glycolipids) and, in plants, makes some cell-wall polysaccharides;
 * lysosomes hold hydrolytic enzymes and bud from the Golgi; the vacuole is
 * bounded by the tonoplast; endomembrane system = ER, Golgi, lysosomes,
 * vacuoles (not mitochondria, plastids, peroxisomes). Plastids: chloro-,
 * chromo- (carotenoids), leucoplasts (amyloplasts: starch, as in potato).
 * Built from generic shapes: the lysosome inset, chromoplast and leucoplast
 * sketches, cytoskeleton fibres and the endomembrane flow chart.
 */

type Entities = Record<string, Entity>;

const DONE = 10;
const tour = (n: number) => ({ seen: `${n} of ${DONE}` });

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		c: cell(400, 225, 'plant'),
		q1: text(120, 110, 'head office?', { size: 17, tone: 'unknown' }),
		q2: text(120, 340, 'packing room?', { size: 17, tone: 'unknown' }),
		q3: text(680, 110, 'power plant?', { size: 17, tone: 'unknown' }),
		q4: text(680, 340, 'solar panels?', { size: 17, tone: 'unknown' })
	};
}

// ── Steps 3–4 and 10: the plant cell with one thing picked out ──────────────
function spot(parts: string[]): Entities {
	return { c: cell(400, 225, 'plant', { highlight: parts, labels: parts }) };
}

// ── Step 5: vacuole and a lysosome inset ────────────────────────────────────
function vacuoles(): Entities {
	const out: Entities = {
		c: cell(520, 200, 'plant', {
			s: 0.7,
			highlight: 'vacuole',
			highlightTone: 'blue',
			labels: ['vacuole']
		}),
		lyso: circle(170, 190, 70, { tone: 'given', filled: true }),
		lysoL: text(170, 300, 'lysosome', { size: 17, tone: 'given' }),
		lysoL2: text(170, 328, 'a bag of digestive enzymes', { size: 15 }),
		lysoL3: text(170, 352, '(mostly in animal cells)', { size: 14, bold: false })
	};
	const pts: [number, number][] = [
		[-30, -25],
		[10, -40],
		[35, -10],
		[-40, 15],
		[0, 5],
		[25, 30],
		[-15, 40]
	];
	pts.forEach(([dx, dy], i) => {
		out[`enz${i}`] = circle(170 + dx, 190 + dy, 7, { tone: 'accent', filled: true });
	});
	return out;
}

// ── Step 7: plastids ────────────────────────────────────────────────────────
function plastids(): Entities {
	const out: Entities = {
		chl: organelle(400, 130, 'chloroplast', { s: 0.65, labels: ['granum'] }),
		chlL: text(400, 215, 'chloroplast: green, makes food', { size: 16, tone: 'result' }),
		chilli: polygon([90, 300, 150, 280, 230, 290, 290, 330, 250, 345, 170, 335, 110, 320], {
			tone: 'error',
			fill: 0.35
		}),
		stalk: segment(70, 288, 92, 300, { tone: 'result', width: 5 }),
		chilliL: text(190, 380, 'chromoplasts: red, yellow, orange', { size: 15, tone: 'error' }),
		potato: polygon([520, 290, 580, 270, 660, 275, 710, 305, 690, 345, 610, 355, 540, 340], {
			tone: 'accent',
			fill: 0.15
		}),
		potatoL: text(615, 380, 'leucoplasts: colourless, store starch', { size: 15, tone: 'accent' })
	};
	const chr: [number, number][] = [
		[140, 305],
		[185, 300],
		[230, 315],
		[165, 322]
	];
	chr.forEach(([x, y], i) => {
		out[`chr${i}`] = circle(x, y, 7, { tone: 'error', filled: true });
	});
	const leu: [number, number][] = [
		[570, 300],
		[620, 290],
		[665, 312],
		[595, 330],
		[645, 336]
	];
	leu.forEach(([x, y], i) => {
		out[`leu${i}`] = circle(x, y, 9, { tone: 'muted' });
	});
	return out;
}

// ── Step 8: cytoskeleton ────────────────────────────────────────────────────
function skeleton(): Entities {
	const out: Entities = {
		c: cell(400, 215, 'animal', { show: ['membrane', 'cytoplasm', 'nucleus'] }),
		cskL: text(400, 360, 'protein fibres: the cytoskeleton', { size: 17, tone: 'teal' })
	};
	const [nx, ny] = [375, 207];
	for (let i = 0; i < 12; i++) {
		const a = (i / 12) * 2 * Math.PI + 0.2;
		const x1 = nx + 46 * Math.cos(a);
		const y1 = ny + 46 * Math.sin(a);
		const x2 = 400 + 122 * Math.cos(a);
		const y2 = 215 + 80 * Math.sin(a);
		out[`mt${i}`] = segment(x1, y1, x2, y2, { tone: 'teal', width: 1.6 });
	}
	return out;
}

// ── Step 9: the endomembrane route ──────────────────────────────────────────
function route(): Entities {
	const out: Entities = {};
	const boxes: [string, number, number, string, string, 'unknown' | 'blue' | 'given' | 'teal'][] = [
		['nuc', 110, 110, 'nucleus', 'the instructions', 'unknown'],
		['rer', 310, 110, 'rough ER', 'proteins built', 'blue'],
		['gol', 510, 110, 'Golgi', 'finished and packed', 'given'],
		['mem', 690, 250, 'cell membrane', 'sent out of the cell', 'teal'],
		['lys', 410, 330, 'lysosome or vacuole', 'kept inside', 'given']
	];
	for (const [id, x, y, name, job, tone] of boxes) {
		out[`${id}Box`] = rect(x - 85, y - 38, 170, 76, { tone, fill: 0.1, width: 2 });
		out[`${id}L`] = text(x, y - 12, name, { size: 17, tone });
		out[`${id}J`] = text(x, y + 16, job, { size: 14, bold: false });
	}
	const arrows: [string, number, number, number, number][] = [
		['a1', 197, 110, 223, 110],
		['a2', 397, 110, 423, 110],
		['a3', 560, 150, 660, 210],
		['a4', 490, 150, 430, 290]
	];
	for (const [id, x1, y1, x2, y2] of arrows)
		out[id] = segment(x1, y1, x2, y2, { arrow: 'end', tone: 'muted', width: 2.2 });
	out.v1 = circle(612, 180, 9, { tone: 'given', filled: true });
	out.v2 = circle(460, 220, 9, { tone: 'given', filled: true });
	out.vL = text(590, 320, 'vesicles carry them', { size: 14, bold: false });
	out.sys = text(400, 36, 'one connected route: the endomembrane system', { size: 17 });
	return out;
}

const lesson: LessonInput = {
	id: 'organelles',
	title: 'A tour of the organelles',
	summary:
		'If a cell were a factory, where would the head office be, the power plant, the packing room? Tour the parts inside a plant cell and see how they work together as one system.',
	level: 'beginner',
	minutes: 10,
	version: 1,
	requires: ['plant-and-animal-cells'],
	metrics: [
		{ key: 'seen', label: 'Organelles toured' },
		{ key: 'job', label: 'Job' }
	],
	goals: [
		{ text: 'Describe the nucleus and nucleolus', step: 2 },
		{ text: 'Say where proteins are made and how they are packed', step: 4 },
		{ text: 'Compare vacuoles and lysosomes', step: 5 },
		{ text: 'Describe mitochondria', step: 6 },
		{ text: 'Name three kinds of plastid', step: 7 },
		{ text: 'Trace the endomembrane route', step: 9 }
	],
	steps: [
		{
			short: 'A cell as a factory',
			chapter: 'problem',
			title: 'If a cell were a factory…',
			body: [
				'A leaf cell is busy all the time. It makes proteins, builds new wall, captures sunlight, releases energy from sugar and gets rid of waste.',
				'Inside it are small parts, each with its own job, called <b>organelles</b> (“little organs”). If the cell were a factory, <b>which part would be the head office, the power plant, the packing room?</b>'
			],
			callout: {
				kind: 'warn',
				text: 'A factory is only a picture to help you remember. A cell has no manager and no plan; each part works by chemistry.'
			},
			changes: ['+ a plant cell, unlabelled', '+ four factory questions'],
			metrics: { seen: `0 of ${DONE}`, job: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Nucleus',
			chapter: 'explore',
			title: 'The nucleus: the instructions',
			body: [
				'The <b>nucleus</b> holds the cell’s <b>DNA</b>, the instructions for making every protein. It is wrapped in a double membrane, the nuclear envelope, with <b>pores</b> that let messages out.',
				'The DNA is spread out as <b>chromatin</b>. A dense spot, the <b>nucleolus</b>, makes the RNA for ribosomes. In the factory picture, this is the head office, where the plans are kept.'
			],
			callout: {
				kind: 'tip',
				text: 'The DNA of the nucleus stays inside it. Copies of single instructions, made of RNA, travel out through the pores instead.'
			},
			changes: ['− the cell', '+ a nucleus drawn large and labelled'],
			metrics: { ...tour(1), job: 'keeps the DNA' },
			scene: { entities: { n: organelle(400, 225, 'nucleus', { labels: true }) } }
		},
		{
			short: 'Ribosomes, ER',
			chapter: 'explore',
			title: 'Ribosomes and the rough ER: making proteins',
			body: [
				'<b>Ribosomes</b> are tiny grains that read RNA instructions and join amino acids into proteins. They have no membrane. Some float free in the cytoplasm.',
				'Others sit on a network of flat membrane sacs next to the nucleus. With ribosomes it looks studded, so it is called the <b>rough endoplasmic reticulum</b> (rough ER). Proteins made there are for membranes or for export.'
			],
			callout: {
				kind: 'insight',
				text: 'ER without ribosomes is the <b>smooth ER</b>. It is the main place where the cell makes lipids, the fats and oils of membranes.'
			},
			changes: ['− the nucleus', '+ the plant cell, ribosomes and rough ER picked out'],
			metrics: { ...tour(3), job: 'build proteins' },
			scene: { entities: spot(['ribosomes', 'er']) }
		},
		{
			short: 'Golgi',
			chapter: 'explore',
			title: 'The Golgi apparatus: finishing and packing',
			body: [
				'Proteins from the rough ER travel in tiny membrane bubbles called <b>vesicles</b> to the <b>Golgi apparatus</b>, a stack of flattened sacs.',
				'The Golgi finishes proteins, often adding sugar chains, then sorts and packs them into new vesicles for their destinations. In plants it also makes some of the material for new cell walls. This is the packing room.'
			],
			callout: {
				kind: 'tip',
				text: 'It is named after Camillo Golgi, the Italian scientist who first described it in 1898.'
			},
			changes: ['~ Golgi apparatus picked out instead'],
			metrics: { ...tour(5), job: 'finish and pack' },
			scene: { entities: spot(['golgi']) }
		},
		{
			short: 'Vacuoles, lysosomes',
			chapter: 'explore',
			title: 'Vacuoles and lysosomes: storage and recycling',
			body: [
				'The big <b>vacuole</b> of a plant cell is wrapped in its own membrane, the <b>tonoplast</b>. It stores water, salts, sugars, pigments and waste, and keeps the cell firm.',
				'Animal cells have <b>lysosomes</b>: small bags of <b>digestive enzymes</b> that break down worn-out parts and food taken in. In plant cells, the vacuole does much of this breaking down.'
			],
			callout: {
				kind: 'insight',
				text: 'Lysosome enzymes work best in acid, and the inside of a lysosome is acidic. If one leaks, the enzymes are much less active in the near-neutral cytoplasm.'
			},
			changes: ['~ the plant cell, smaller, vacuole picked out', '+ a lysosome drawn large'],
			metrics: { ...tour(7), job: 'store and recycle' },
			scene: { entities: vacuoles() }
		},
		{
			short: 'Mitochondria',
			chapter: 'explore',
			title: 'Mitochondria: releasing energy',
			body: [
				'<b>Mitochondria</b> carry out most of <b>aerobic respiration</b>: using oxygen, they release most of the energy in sugar and store it in a small molecule called <b>ATP</b>, which powers the rest of the cell. This is the power plant.',
				'Each has two membranes. The inner one is folded into <b>cristae</b>, giving a large surface for the chemistry. Mitochondria also contain their own small loop of DNA and their own ribosomes.'
			],
			callout: {
				kind: 'warn',
				text: 'Plant cells have mitochondria and respire all the time, day and night. Making food in chloroplasts does not replace using it.'
			},
			changes: ['− the cell and lysosome', '+ a mitochondrion drawn large and labelled'],
			metrics: { ...tour(8), job: 'release energy' },
			scene: { entities: { m: organelle(400, 225, 'mitochondrion', { labels: true }) } }
		},
		{
			short: 'Plastids',
			chapter: 'explore',
			title: 'Plastids: green, coloured and colourless',
			body: [
				'<b>Plastids</b> are found in plant cells and algae. <b>Chloroplasts</b> contain chlorophyll and make food from light. These are the solar panels.',
				'<b>Chromoplasts</b> hold yellow, orange and red pigments called carotenoids, the colour of a ripe red chilli or a carrot. <b>Leucoplasts</b> are colourless stores; those that store starch, as in a potato, are called <b>amyloplasts</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'Plastids can change type. As a green chilli ripens, its chloroplasts turn into red chromoplasts.'
			},
			changes: ['− the mitochondrion', '+ a chloroplast, a red chilli and a potato'],
			metrics: { ...tour(9), job: 'food, colour, storage' },
			scene: { entities: plastids() }
		},
		{
			short: 'Cytoskeleton',
			chapter: 'explore',
			title: 'The cytoskeleton: an inner framework',
			body: [
				'The cytoplasm is not a loose soup. A network of protein fibres and tubes, the <b>cytoskeleton</b>, runs through it.',
				'It gives the cell shape, holds organelles in place and acts as tracks along which vesicles and organelles are moved. It also pulls chromosomes apart when a cell divides.'
			],
			callout: {
				kind: 'tip',
				text: 'Its main parts are hollow <b>microtubules</b> and thin <b>microfilaments</b>. Here they are drawn as lines from the middle of the cell outwards.'
			},
			changes: ['− the plastids', '+ a cell with only its fibres shown'],
			metrics: { ...tour(10), job: 'shape and transport' },
			scene: { entities: skeleton() }
		},
		{
			short: 'One system',
			chapter: 'insight',
			title: 'Many organelles, one route',
			body: [
				'Follow a protein made for export. Its instructions leave the <b>nucleus</b>. It is built on the <b>rough ER</b>, carried in a vesicle to the <b>Golgi</b>, packed, and carried in another vesicle to the <b>cell membrane</b>, where it is released.',
				'Other packages go to <b>lysosomes</b> or the <b>vacuole</b>. Because the ER, Golgi, lysosomes and vacuoles work as one connected set, they are called the <b>endomembrane system</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Mitochondria and chloroplasts are not part of the endomembrane system. They are not linked to this route by vesicles, and they have their own DNA.'
			},
			changes: ['− the cell', '+ the route as a flow chart'],
			metrics: { ...tour(10), job: 'all working together' },
			scene: { entities: route() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Nucleus</b>: DNA and the <b>nucleolus</b>. <b>Ribosomes</b>: build proteins.</li><li><b>Rough ER</b>: proteins for export; <b>smooth ER</b>: lipids. <b>Golgi</b>: finishes and packs.</li><li><b>Vacuole</b> (tonoplast, sap): storage; <b>lysosomes</b>: digestive enzymes.</li><li><b>Mitochondria</b>: aerobic respiration, ATP. <b>Plastids</b>: chloroplasts, chromoplasts, leucoplasts.</li><li><b>Cytoskeleton</b>: shape and transport. ER + Golgi + lysosomes + vacuoles = <b>endomembrane system</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a bacterium has almost none of these organelles. Two kinds of cell.'
			},
			changes: ['− the flow chart', '+ the plant cell, fully labelled'],
			metrics: { ...tour(10), job: 'all working together' },
			scene: { entities: { c: cell(400, 225, 'plant', { labels: true }) } }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A cell makes a lot of protein to send out of itself, such as an enzyme. Which pair of organelles would you expect to see a lot of?',
			choices: [
				{ text: 'Chloroplasts and vacuoles' },
				{ text: 'Rough ER and Golgi apparatus', correct: true },
				{ text: 'Lysosomes and centrioles' },
				{ text: 'Smooth ER and plastids' }
			],
			explain: 'Proteins for export are built on the rough ER and packed for release by the Golgi.'
		},
		{
			kind: 'choice',
			question: 'Why is a ripe red tomato red while an unripe one is green?',
			choices: [
				{ text: 'Its vacuoles fill with blood-red sap' },
				{ text: 'Its chloroplasts have turned into chromoplasts with red pigment', correct: true },
				{ text: 'Its mitochondria turn red as they work harder' },
				{ text: 'Its leucoplasts fill with starch' }
			],
			explain:
				'As the fruit ripens, chloroplasts change into chromoplasts holding red and orange carotenoid pigments.'
		},
		{
			kind: 'choice',
			question: 'Which of these is not part of the endomembrane system?',
			choices: [
				{ text: 'Golgi apparatus' },
				{ text: 'Endoplasmic reticulum' },
				{ text: 'Vacuole' },
				{ text: 'Mitochondrion', correct: true }
			],
			explain:
				'Mitochondria are not linked by vesicles to the ER–Golgi–lysosome–vacuole route; they have their own DNA.'
		},
		{
			kind: 'choice',
			question: 'A potato slice turns blue-black with iodine. Which organelles hold the starch?',
			choices: [
				{ text: 'Amyloplasts, a kind of leucoplast', correct: true },
				{ text: 'Chloroplasts' },
				{ text: 'Lysosomes' },
				{ text: 'Ribosomes' }
			],
			explain: 'Potato cells store starch in colourless plastids called amyloplasts.'
		}
	]
};

export default lesson;
