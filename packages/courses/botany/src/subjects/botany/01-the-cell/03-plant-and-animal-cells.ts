import type { Entity } from '@dfs/engine';
import { cell, plant } from '@dfs/kit-bio-2d';
import { polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 01, plant-and-animal-cells.
 * Facts (NCERT Class 11, ch. 8): plant cells have a cellulose cell wall,
 * plastids and a large central vacuole (up to 90 % of the cell's volume);
 * animal cells have centrioles, which are absent in most higher plants.
 * The kit's cell drawings have no centrioles, so they are named in text and
 * in the table only. The turgid / flaccid cell and the stem are built from
 * generic polygons (the cell entity has no turgor states).
 */

type Entities = Record<string, Entity>;

const SHARED = ['membrane', 'cytoplasm', 'nucleus', 'nucleolus', 'mitochondria', 'ribosomes'];

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		p: plant(230, 225, 'dicot', { s: 0.85 }),
		ask: text(570, 170, '?', { size: 72, tone: 'unknown' }),
		askL: text(570, 250, 'no bones, no wood:', { size: 17 }),
		askL2: text(570, 278, 'what holds it up?', { size: 17 })
	};
}

// ── Steps 3–6: the two cells side by side ───────────────────────────────────
function pair(extra: string[], label: string | false, highlight?: string): Entities {
	return {
		ac: cell(190, 200, 'animal', {
			s: 0.6,
			detail: 'simple',
			label: 'animal cell',
			...(highlight && SHARED.includes(highlight) ? { highlight } : {})
		}),
		pc: cell(560, 200, 'plant', {
			s: 0.6,
			detail: 'simple',
			show: [...SHARED, ...extra],
			label: 'plant cell',
			labels: label ? [label] : false,
			...(highlight ? { highlight } : {})
		})
	};
}

// ── Step 7: turgor ──────────────────────────────────────────────────────────
function turgor(full: boolean) {
	const cx = 250;
	const cy = 215;
	const b = full ? 12 : 0; // outward bulge of the wall
	const W = 140;
	const H = 95;
	const wall = [
		cx - W,
		cy - H,
		cx,
		cy - H - b,
		cx + W,
		cy - H,
		cx + W + b,
		cy,
		cx + W,
		cy + H,
		cx,
		cy + H + b,
		cx - W,
		cy + H,
		cx - W - b,
		cy
	];
	const k = full ? 1 : 0.62;
	const vac = wall.map((v, i) =>
		i % 2 === 0 ? cx + (v - cx) * k * 0.86 : cy + (v - cy) * k * 0.8
	);
	const out: Entities = {
		wall: polygon(wall, { tone: 'result', fill: 0.06, width: 4 }),
		cyto: polygon(
			wall.map((v, i) => (i % 2 === 0 ? cx + (v - cx) * 0.95 : cy + (v - cy) * 0.93)),
			{ tone: 'teal', fill: 0.12, width: 2 }
		),
		vac: polygon(vac, { tone: 'blue', fill: 0.3, width: 2 }),
		vacL: text(cx, cy, 'vacuole', { size: 16, tone: 'blue' }),
		cellL: text(cx, 360, full ? 'turgid: pressing on the wall' : 'flaccid: soft, not pressing', {
			size: 16
		})
	};
	const arrows: [number, number, number, number][] = [
		[cx, cy - 60, cx, cy - 98],
		[cx, cy + 60, cx, cy + 98],
		[cx - 95, cy, cx - 145, cy],
		[cx + 95, cy, cx + 145, cy]
	];
	if (full)
		arrows.forEach(([x1, y1, x2, y2], i) => {
			out[`push${i}`] = segment(x1, y1, x2, y2, { arrow: 'end', tone: 'blue', width: 3 });
		});
	// A soft stem: upright when cells are turgid, drooping when flaccid.
	const sx = 600;
	const stem = full
		? [sx, 390, sx, 330, sx, 270, sx, 210, sx, 150, sx, 100]
		: [sx, 390, sx + 4, 340, sx + 22, 295, sx + 58, 262, sx + 100, 252, sx + 130, 268];
	out.stem = polygon(stem, { open: true, tone: 'result', width: 6 });
	const tx = stem[10]!;
	const ty = stem[11]!;
	out.leafA = polygon([tx, ty, tx - 34, ty - 16, tx - 46, ty + 4], { tone: 'result', fill: 0.45 });
	out.leafB = polygon([tx, ty, tx + 34, ty - 16, tx + 46, ty + 4], { tone: 'result', fill: 0.45 });
	out.soil = segment(520, 392, 700, 392, { tone: 'accent', width: 4 });
	out.stemL = text(610, 60, full ? 'watered: stands up' : 'short of water: wilts', { size: 16 });
	return {
		scene: { entities: out },
		metrics: {
			parts: 'wall, chloroplasts, vacuole',
			stem: full ? 'turgid: upright' : 'flaccid: wilting'
		}
	};
}

// ── Step 8: comparison table ────────────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			110,
			60,
			[
				['', 'plant cell', 'animal cell'],
				['cell membrane, nucleus', 'yes', 'yes'],
				['mitochondria, ribosomes', 'yes', 'yes'],
				['cellulose cell wall', 'yes', 'no'],
				['chloroplasts', 'in green parts', 'no'],
				['vacuole', 'one, large', 'small or none'],
				['centrioles', 'most lack them', 'yes'],
				['shape', 'fixed by the wall', 'can change']
			],
			{ colW: [240, 170, 170], rowH: 40, header: true, size: 16 }
		)
	};
}

function recapScene(): Entities {
	return {
		ac: cell(190, 200, 'animal', { s: 0.6, detail: 'simple', label: 'animal cell' }),
		pc: cell(560, 200, 'plant', {
			s: 0.6,
			detail: 'simple',
			label: 'plant cell',
			highlight: ['wall', 'chloroplasts', 'vacuole'],
			highlightTone: 'result'
		}),
		r: text(400, 380, 'plant extras: wall, chloroplasts, big vacuole', { size: 18, tone: 'result' })
	};
}

const DONE = { parts: 'wall, chloroplasts, vacuole', stem: 'held up by turgor' };

const lesson: LessonInput = {
	id: 'plant-and-animal-cells',
	title: 'Plant cells and animal cells',
	summary:
		'A soft green stem stands up with no bones and no wood. Compare plant and animal cells, find the three things only plant cells have, and see how water inside them holds a plant up.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['cell-theory'],
	metrics: [
		{ key: 'parts', label: 'Plant-only parts' },
		{ key: 'stem', label: 'Stem' }
	],
	goals: [
		{ text: 'Name the parts that plant and animal cells share', step: 3 },
		{ text: 'Describe the cell wall and what it is made of', step: 4 },
		{ text: 'Explain why not every plant cell has chloroplasts', step: 5 },
		{ text: 'Describe the large central vacuole', step: 6 },
		{ text: 'Explain how turgor holds up a soft stem', step: 7 },
		{ text: 'Compare plant and animal cells in a table', step: 8 }
	],
	steps: [
		{
			short: 'No bones',
			chapter: 'problem',
			title: 'What holds up a soft stem?',
			body: [
				'A young balsam or spinach plant has a soft green stem. It has no bones and no wood. Yet it stands upright and holds its leaves to the light.',
				'Forget to water it on a hot day and it flops over. Water it, and an hour later it stands again. <b>What is holding it up?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'To answer this, you need to look inside the plant’s cells and compare them with the cells of an animal.'
			},
			changes: ['+ a young plant', '+ the question'],
			metrics: { parts: '?', stem: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'An animal cell',
			chapter: 'explore',
			title: 'The basic parts of a cell',
			body: [
				'Here is an animal cell, such as one from the lining of your cheek. A thin, flexible <b>cell membrane</b> wraps it and controls what goes in and out.',
				'Inside is jelly-like <b>cytoplasm</b>, where most of the cell’s chemistry happens. The <b>nucleus</b> holds the DNA, the instructions. <b>Mitochondria</b> release energy from food, and tiny <b>ribosomes</b> build proteins.'
			],
			callout: {
				kind: 'tip',
				text: 'This drawing shows the parts, not their true sizes or numbers. A real cell has hundreds of mitochondria and millions of ribosomes.'
			},
			changes: ['− the plant', '+ an animal cell, labelled'],
			metrics: { parts: '?', stem: '?' },
			scene: {
				entities: { ac: cell(400, 215, 'animal', { detail: 'simple', labels: true }) }
			}
		},
		{
			short: 'Same basic parts',
			chapter: 'explore',
			title: 'A plant cell has the same basic parts',
			body: [
				'Now a leaf cell from a plant. It has the same parts: <b>membrane, cytoplasm, nucleus, mitochondria and ribosomes</b>, doing the same jobs.',
				'This is no accident. All cells come from earlier cells, and plants and animals share very ancient ancestors.'
			],
			callout: {
				kind: 'warn',
				text: 'Plants have mitochondria too. They need energy from food just as animals do, day and night.'
			},
			changes: ['~ the animal cell moves left', '+ a plant cell with the shared parts'],
			metrics: { parts: '?', stem: '?' },
			scene: { entities: pair([], false, 'nucleus') }
		},
		{
			short: 'Extra 1: the wall',
			chapter: 'explore',
			title: 'Plant extra 1: a cell wall',
			body: [
				'Outside its membrane, a plant cell has a tough <b>cell wall</b>, made mostly of <b>cellulose</b>, long chains of sugar woven like fibres in cloth.',
				'The wall lets water and dissolved substances through freely. Its job is strength: it gives the cell a fixed shape and stops it bursting.'
			],
			callout: {
				kind: 'tip',
				text: 'Cotton, paper and the “fibre” in vegetables are mostly cellulose from plant cell walls.'
			},
			changes: ['+ the cell wall on the plant cell'],
			metrics: { parts: 'wall', stem: '?' },
			scene: { entities: pair(['wall'], 'wall', 'wall') }
		},
		{
			short: 'Extra 2: chloroplasts',
			chapter: 'explore',
			title: 'Plant extra 2: chloroplasts',
			body: [
				'Leaf cells contain green <b>chloroplasts</b>. They hold <b>chlorophyll</b>, which captures light energy to make sugar from carbon dioxide and water.',
				'Animal cells have no chloroplasts of their own. Animals get their food by eating.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every plant cell has chloroplasts. Most root cells grow in the dark and have none, and neither do the cells inside a potato. They are still plant cells.'
			},
			changes: ['+ chloroplasts on the plant cell'],
			metrics: { parts: 'wall, chloroplasts', stem: '?' },
			scene: { entities: pair(['wall', 'chloroplasts'], 'chloroplasts', 'chloroplasts') }
		},
		{
			short: 'Extra 3: vacuole',
			chapter: 'explore',
			title: 'Plant extra 3: one big vacuole',
			body: [
				'The middle of a mature plant cell is filled by one large <b>vacuole</b>, a bag of watery cell sap holding sugars, salts and pigments. It can take up to <b>90 % of the cell’s volume</b>, pushing the cytoplasm and nucleus to the edges.',
				'Animal cells have only small vacuoles, or none. They also have a pair of <b>centrioles</b>, which help when an animal cell divides; most flowering-plant cells lack them.'
			],
			callout: {
				kind: 'insight',
				text: 'The colour of beetroot comes from pigment dissolved in the sap inside its vacuoles.'
			},
			changes: ['+ the large vacuole on the plant cell'],
			metrics: { parts: 'wall, chloroplasts, vacuole', stem: '?' },
			scene: { entities: pair(['wall', 'chloroplasts', 'vacuole'], 'vacuole', 'vacuole') }
		},
		{
			short: 'Turgor',
			chapter: 'derive',
			title: 'A full vacuole pushes on the wall',
			body: [
				'Switch between watered and short of water. When the plant has plenty of water, each vacuole fills and swells. It presses the cytoplasm hard against the wall, like a balloon blown up inside a cardboard box.',
				'The stiff wall pushes back. The pressure of the cell’s contents on its wall is called <b>turgor</b>, and a cell in this state is <b>turgid</b>. Millions of turgid cells side by side make a soft stem stiff. Without enough water, cells become <b>flaccid</b> and the stem wilts.'
			],
			callout: {
				kind: 'tip',
				text: 'A bicycle tyre works the same way: soft rubber becomes stiff when the air inside pushes out on it.'
			},
			changes: [
				'− the two cells',
				'+ one plant cell and a soft stem',
				'+ switch: watered or short of water'
			],
			metrics: turgor(true).metrics,
			interact: {
				kind: 'toggle',
				key: 'water',
				label: 'Plant',
				value: 'watered',
				options: [
					{ value: 'watered', label: 'Watered' },
					{ value: 'dry', label: 'Short of water' }
				]
			},
			scene: turgor(true).scene,
			live: (v) => turgor(String(v.water) !== 'dry')
		},
		{
			short: 'Side by side',
			chapter: 'insight',
			title: 'Plant and animal cells compared',
			body: [
				'Here is everything so far in one table. Plant and animal cells share their basic machinery. A plant cell adds a <b>cellulose wall</b>, <b>chloroplasts</b> in its green parts and <b>one large vacuole</b>; an animal cell has <b>centrioles</b> and can change shape.',
				'So the answer to the soft stem: <b>water in the vacuoles, pressing on stiff cell walls</b>, holds it up. Woody stems add tough wood; soft stems rely on turgor.'
			],
			callout: {
				kind: 'tip',
				text: 'In an exam drawing, a plant cell is usually drawn as a box with a thick wall, and an animal cell as a rounded shape with a thin membrane.'
			},
			changes: ['− the cell and stem', '+ a comparison table'],
			metrics: DONE,
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>All these cells share a <b>cell membrane</b>, <b>cytoplasm</b>, a <b>nucleus</b>, <b>mitochondria</b> and <b>ribosomes</b>.</li><li>Plant cells add a <b>cellulose cell wall</b>, <b>chloroplasts</b> (in green parts only) and a large central <b>vacuole</b> (up to 90 % of the cell).</li><li>Animal cells have no wall, small or no vacuoles, and <b>centrioles</b>.</li><li>Water-filled vacuoles press on the walls: <b>turgor</b>. <b>Turgid</b> cells hold a soft stem up; <b>flaccid</b> cells let it wilt.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: a closer tour of the parts inside a cell, the organelles.'
			},
			changes: ['− the table', '+ both cells, plant extras picked out'],
			metrics: DONE,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A cell from a carrot root has a cellulose wall and a large vacuole but no chloroplasts. What is it?',
			choices: [
				{ text: 'An animal cell, because it has no chloroplasts' },
				{
					text: 'A plant cell; cells that grow in the dark often lack chloroplasts',
					correct: true
				},
				{ text: 'A bacterium, because it has a wall' },
				{ text: 'A dead cell' }
			],
			explain:
				'The wall and the large vacuole show it is a plant cell; root cells grow in the dark and have no chloroplasts.'
		},
		{
			kind: 'choice',
			question: 'Which of these is found in both plant and animal cells?',
			choices: [
				{ text: 'Mitochondria', correct: true },
				{ text: 'A cellulose cell wall' },
				{ text: 'Chloroplasts' },
				{ text: 'One large central vacuole' }
			],
			explain:
				'Plant cells need energy from food too, so they have mitochondria just as animal cells do.'
		},
		{
			kind: 'choice',
			question:
				'Coriander leaves droop on a hot afternoon and perk up after watering. What changed?',
			choices: [
				{ text: 'The cell walls dissolved and then grew back' },
				{ text: 'The chloroplasts stopped working' },
				{
					text: 'The vacuoles lost water and pressed less on the walls, then filled again',
					correct: true
				},
				{ text: 'The leaves grew new cells' }
			],
			explain:
				'Less water in the vacuoles means less turgor, so the cells go flaccid; water restores the pressure.'
		}
	]
};

export default lesson;
