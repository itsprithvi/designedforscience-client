import type { Entity } from '@dfs/engine';
import { digestiveSystem, villus } from '@dfs/kit-bio-2d';
import {
	chart,
	circle,
	counter,
	panel,
	polygon,
	rect,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 01, small-intestine.
 * Pictures: a bead on a string and a body drawn as a block with a tube
 * through it (built from polygons); fat drops that bile splits (circles
 * fat0…fat8 whose radii tween); a wall of cells that lets only small
 * molecules through; the kit's villus.
 *
 * Numbers: small intestine roughly 3–5 m in a living adult, about 6–7 m
 * when relaxed after death (the usual "about 6 m" textbook figure). Villi
 * about 0.5–1 mm tall. Inner surface about 30 m² (Helander & Fändriks
 * 2014), against older estimates of about 200–300 m². A smooth tube 2.5 cm
 * across and 4 m long: π × 0.025 × 4 ≈ 0.31 m²; 30 / 0.3 = 100.
 * Bile drops: one r = 66 circle has the same area as nine r = 22 circles.
 */

type Entities = Record<string, Entity>;

// ── Step 1: a bead and a body ───────────────────────────────────────────────
function beadAndBody(): Entities {
	return {
		string: segment(50, 200, 350, 200, { width: 3, tone: 'accent' }),
		bead: polygon([140, 150, 260, 150, 290, 200, 260, 250, 140, 250, 110, 200], {
			tone: 'blue',
			fill: 0.3
		}),
		hole1: segment(115, 190, 285, 190, { width: 1.5, dashed: true, tone: 'muted' }),
		hole2: segment(115, 210, 285, 210, { width: 1.5, dashed: true, tone: 'muted' }),
		beadL: text(200, 290, 'the string goes through the bead,', { size: 15 }),
		beadL2: text(200, 315, 'but is never inside it', { size: 15, bold: false }),
		body: polygon([400, 60, 600, 60, 620, 90, 620, 380, 600, 410, 400, 410, 380, 380, 380, 90], {
			tone: 'given',
			fill: 0.15
		}),
		tubeL: segment(485, 50, 485, 420, { width: 3 }),
		tubeR: segment(515, 50, 515, 420, { width: 3 }),
		f0: circle(500, 140, 10, { tone: 'accent', filled: true }),
		f1: circle(500, 235, 10, { tone: 'accent', filled: true }),
		f2: circle(500, 330, 10, { tone: 'accent', filled: true }),
		mouth: text(535, 40, 'mouth', { size: 15, anchor: 'start' }),
		anus: text(535, 425, 'anus', { size: 15, anchor: 'start' }),
		inL: text(430, 235, 'body', { size: 15, bold: false }),
		gutL: text(640, 235, 'in the tube:', { size: 15, anchor: 'start' }),
		gutL2: text(640, 260, 'still outside', { size: 15, anchor: 'start', bold: false }),
		q: text(200, 380, 'When does food really get in?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: where it is ─────────────────────────────────────────────────────
function overview(): Entities {
	return {
		gut: digestiveSystem(200, 225, {
			highlight: 'smallIntestine',
			labels: ['smallIntestine'],
			food: 0.4
		}),
		parts: panel(
			470,
			80,
			300,
			['duodenum: first 25 cm or so', 'jejunum', 'ileum: joins the large intestine'],
			{
				title: 'Three parts, one tube',
				size: 15,
				lineH: 30
			}
		),
		len: text(620, 250, 'roughly 3–5 m long in life', { size: 16 }),
		len2: text(620, 274, 'folded into the abdomen', { size: 15, bold: false })
	};
}

// ── Step 3: bile ────────────────────────────────────────────────────────────
const DROPS: [number, number][] = [
	[130, 150],
	[200, 150],
	[270, 150],
	[130, 220],
	[200, 220],
	[270, 220],
	[130, 290],
	[200, 290],
	[270, 290]
];

function bile(added: boolean): Entities {
	const out: Entities = {
		gut: digestiveSystem(620, 225, {
			highlight: ['liver', 'gallBladder'],
			highlightTone: 'result',
			labels: ['liver', 'gallBladder']
		}),
		title: text(200, 60, added ? 'with bile: many small droplets' : 'fat in water: one big drop', {
			size: 16
		}),
		note: text(
			200,
			380,
			added ? 'same fat, far more surface for lipase' : 'enzymes reach only the surface',
			{
				size: 15,
				bold: false
			}
		)
	};
	DROPS.forEach(([x, y], i) => {
		out[`fat${i}`] = circle(added ? x : 200, added ? y : 220, added ? 22 : i === 0 ? 66 : 1, {
			tone: 'given',
			filled: true
		});
	});
	return out;
}

// ── Step 4: the enzymes ─────────────────────────────────────────────────────
function enzymes(): Entities {
	return {
		tbl: table(
			60,
			60,
			[
				['Food', 'Broken down by', 'Ends up as'],
				['Starch', 'amylase (saliva, pancreas)', 'glucose'],
				['Proteins', 'pepsin, then trypsin (pancreas)', 'amino acids'],
				['Fats', 'lipase (pancreas), after bile', 'fatty acids + glycerol']
			],
			{ colW: [120, 330, 230], rowH: 44, size: 16 }
		),
		wall: panel(
			60,
			260,
			680,
			[
				'Enzymes on the intestine wall finish the job (for example maltose → glucose)',
				'Bicarbonate in pancreatic juice neutralises the stomach’s acid'
			],
			{
				title: 'Also in the small intestine',
				size: 15,
				lineH: 32
			}
		)
	};
}

// ── Step 5: only small molecules pass ──────────────────────────────────────
function smallOnly(): Entities {
	const out: Entities = {
		lumen: text(400, 50, 'inside the gut', { size: 16 }),
		blood: rect(60, 330, 680, 50, { tone: 'error', fill: 0.25 }),
		bloodL: text(400, 405, 'blood capillary', { size: 15 })
	};
	for (let i = 0; i < 17; i++)
		out[`cell${i}`] = rect(60 + 40 * i, 210, 40, 70, { tone: 'accent', fill: 0.2, width: 1.5 });
	// A big chain that cannot pass.
	for (let i = 0; i < 6; i++) out[`ch${i}`] = counter(110 + 26 * i, 130, { r: 11, tone: 'muted' });
	out.chL = text(175, 170, 'starch, protein: too big', { size: 15, bold: false });
	// Small units crossing.
	[
		[480, 120],
		[540, 245],
		[600, 355],
		[660, 150]
	].forEach(([x, y], i) => {
		out[`u${i}`] = counter(x!, y!, { r: 11, tone: 'given' });
	});
	out.uL = text(600, 85, 'glucose, amino acids: small enough', { size: 15, bold: false });
	out.arr = segment(510, 140, 580, 340, { arrow: 'end', width: 2.5, tone: 'given' });
	return out;
}

// ── Steps 6–7: villi ────────────────────────────────────────────────────────
function villusView(absorb: boolean): Entities {
	if (!absorb)
		return {
			v: villus(400, 225, {
				show: ['wall', 'epithelium', 'microvilli'],
				labels: true,
				s: 0.95,
				names: { epithelium: 'lining (one cell thick)' }
			}),
			size: panel(
				560,
				70,
				210,
				[
					'about 0.5–1 mm tall',
					'millions of them',
					'cells: one layer thick',
					'each cell has microvilli'
				],
				{
					title: 'One villus',
					size: 15,
					lineH: 30
				}
			)
		};
	return {
		v: villus(400, 225, {
			labels: true,
			phase: 1,
			s: 0.95,
			names: { epithelium: 'lining (one cell thick)' }
		})
	};
}

// ── Step 8: surface area ────────────────────────────────────────────────────
function area(): Entities {
	return {
		bars: chart(90, 90, 260, 260, ['smooth tube', 'real lining'], [[0.3, 30]], {
			max: 32,
			values: true,
			catTones: ['muted', 'given'],
			yLabel: 'inner surface, m²',
			ticks: 10
		}),
		calc: panel(
			420,
			80,
			350,
			[
				'a smooth tube 2.5 cm wide, 4 m long:',
				'$\\pi \\times 0.025 \\times 4 \\approx 0.3$ m²',
				'folds, villi and microvilli:',
				'about 30 m², 100 times more'
			],
			{
				title: 'Why fold it?',
				size: 15,
				lineH: 34,
				highlight: 3
			}
		),
		room: text(595, 330, '30 m²: the floor of a small flat', { size: 15, bold: false })
	};
}

const lesson: LessonInput = {
	id: 'small-intestine',
	title: 'The small intestine: where food really gets in',
	summary:
		'Food in your gut is still outside your body, like a string through a bead. In the small intestine it is finally digested into small molecules and absorbed through millions of villi.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['food-pipe-and-stomach'],
	metrics: [
		{ key: 'len', label: 'Length (living)' },
		{ key: 'area', label: 'Inner surface' }
	],
	goals: [
		{ text: 'Explain why food in the gut is still outside the body', step: 1 },
		{ text: 'Describe what bile does, and why it is not an enzyme', step: 3 },
		{ text: 'Name the end products of digesting starch, protein and fat', step: 4 },
		{ text: 'Explain how villi and microvilli speed up absorption', step: 8 }
	],
	steps: [
		{
			short: 'Still outside',
			chapter: 'problem',
			title: 'Is the food in your gut inside you?',
			body: [
				'Your gut is a tube that runs right through you, from mouth to anus, like the hole through a bead. A string through a bead is never inside the bead itself.',
				'In the same way, food in your stomach is still, strictly, outside your body. <b>So when does it actually get in?</b>'
			],
			changes: ['+ a bead on a string', '+ a body with a tube through it', '+ “?”'],
			metrics: { len: '?', area: '?' },
			scene: { entities: beadAndBody() }
		},
		{
			short: 'The long tube',
			chapter: 'explore',
			title: 'The longest part of the gut',
			body: [
				'From the stomach, chyme enters the <b>small intestine</b>, a narrow tube coiled in the abdomen. “Small” refers to its width, about 2.5 cm, not its length.',
				'In a living adult it is roughly 3 to 5 m long. Relaxed after death it stretches to about 6–7 m, which is where the textbook figure of “about 6 m” comes from. Its first part is the <b>duodenum</b>, then the <b>jejunum</b> and <b>ileum</b>.'
			],
			changes: ['− bead and body', '+ the digestive system, small intestine highlighted'],
			metrics: { len: '3–5 m', area: '?' },
			scene: { entities: overview() }
		},
		{
			short: 'Bile',
			chapter: 'explore',
			title: 'Bile: washing-up liquid for fat',
			body: [
				'Fat does not mix with water: it gathers in big drops, and enzymes can only work at their surface. <b>Bile</b>, made in the liver and stored in the gall bladder, is squirted into the duodenum after a meal. It breaks fat into tiny droplets, the way washing-up liquid breaks up grease. Switch bile on.',
				'This is called <b>emulsification</b>. Bile contains <b>no enzymes</b>: it changes the size of the fat drops, not the molecules.'
			],
			callout: {
				kind: 'warn',
				text: 'Bile is not an enzyme, though exam questions often hope you will say it is. It also gives faeces their brown colour.'
			},
			changes: [
				'− digestive system (whole)',
				'+ liver and gall bladder',
				'+ a fat drop',
				'+ switch: bile'
			],
			metrics: { len: '3–5 m', area: '?' },
			interact: {
				kind: 'toggle',
				key: 'bile',
				label: 'Bile',
				value: 'no',
				options: [
					{ value: 'no', label: 'No bile' },
					{ value: 'yes', label: 'Bile added' }
				]
			},
			scene: { entities: bile(false) },
			live: (v) => ({ scene: { entities: bile(String(v.bile) === 'yes') } })
		},
		{
			short: 'Finishing the job',
			chapter: 'explore',
			title: 'Pancreatic juice finishes digestion',
			body: [
				'The <b>pancreas</b> pours its juice into the duodenum too. It holds enzymes for all three big foods: <b>amylase</b> for starch, <b>trypsin</b> for proteins and <b>lipase</b> for fats.',
				'Enzymes on the intestine wall do the last cuts. By the end, starch has become <b>glucose</b>, proteins have become <b>amino acids</b>, and fats have become <b>fatty acids and glycerol</b>.'
			],
			changes: ['− fat drops and liver', '+ table: each food, its enzymes, its end product'],
			metrics: { len: '3–5 m', area: '?' },
			scene: { entities: enzymes() }
		},
		{
			short: 'Why so small?',
			chapter: 'derive',
			title: 'Why digest at all?',
			body: [
				'The lining of the gut is a wall of living cells. Large molecules such as starch and proteins cannot cross it. Glucose, amino acids, fatty acids and glycerol are small enough to be taken in by the cells and passed on into the body.',
				'So digestion is not the goal; it is the preparation. Crossing the wall, called <b>absorption</b>, is the moment food enters your body.'
			],
			changes: [
				'− table',
				'+ the gut lining with a blood vessel under it',
				'+ big chains stuck, small units crossing'
			],
			metrics: { len: '3–5 m', area: '?' },
			scene: { entities: smallOnly() }
		},
		{
			short: 'Villi',
			chapter: 'explore',
			title: 'A lining like a towel',
			body: [
				'The inside of the small intestine is not smooth. It is covered in millions of tiny finger-like <b>villi</b> (singular villus), each about 0.5–1 mm tall, which make it feel like velvet or a towel.',
				'Each villus is covered by a layer of cells only <b>one cell thick</b>, so food has very little distance to cross. And each of those cells is fringed with even tinier folds, <b>microvilli</b>.'
			],
			changes: [
				'− wall picture',
				'+ one villus: wall, lining cells, microvilli',
				'+ card: villus facts'
			],
			metrics: { len: '3–5 m', area: '?' },
			scene: { entities: villusView(false) }
		},
		{
			short: 'Into the blood',
			chapter: 'explore',
			title: 'Into the blood, and into the lymph',
			body: [
				'Inside each villus is a net of blood <b>capillaries</b>. Glucose and amino acids pass into them and are carried first to the liver, which processes and stores some of them.',
				'Fatty acids and glycerol are rebuilt into fats and enter a <b>lacteal</b>, a vessel of the lymph system, a second set of tubes that empties into the blood in a large vein at the base of the neck.'
			],
			changes: [
				'− card',
				'+ capillaries and a lacteal in the villus',
				'+ food molecules moving in'
			],
			metrics: { len: '3–5 m', area: '?' },
			scene: { entities: villusView(true) }
		},
		{
			short: 'Surface area',
			chapter: 'insight',
			title: 'Why fold, fold and fold again?',
			body: [
				'The faster food crosses, the more you absorb before it moves on. Absorption depends on <b>surface area</b>. A smooth tube this size would have a lining of only about 0.3 m².',
				'Large folds, villi and microvilli together raise it about a hundredfold, to roughly <b>30 m²</b>. Your body packs the floor of a small flat into your abdomen.'
			],
			callout: {
				kind: 'warn',
				text: 'Older books say the lining is as big as a tennis court. Measurements in 2014 gave about 30 m²: still huge, but much smaller.'
			},
			changes: ['− villus', '+ bar chart: smooth tube against real lining', '+ the calculation'],
			metrics: { len: '3–5 m', area: 'about 30 m²' },
			scene: { entities: area() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Food in the gut is outside you until it is <b>absorbed</b> through the wall of the small intestine.</li><li><b>Bile</b> (liver, gall bladder) <b>emulsifies</b> fat; it is not an enzyme.</li><li>Pancreatic <b>amylase</b>, <b>trypsin</b> and <b>lipase</b>, and enzymes on the gut wall, finish digestion: glucose, amino acids, fatty acids and glycerol.</li><li><b>Villi</b> and <b>microvilli</b> give about 30 m² of surface, one cell thick.</li><li>Sugars and amino acids enter blood capillaries; fats enter <b>lacteals</b> (lymph).</li></ul>',
				'In coeliac disease, gluten makes the immune system flatten the villi, so less food is absorbed, which is why villi matter for your health.'
			],
			callout: {
				kind: 'next',
				text: 'Next: what the large intestine does with what is left, and the bacteria that live there.'
			},
			changes: ['− chart', '+ the full villus as a revision card'],
			metrics: { len: '3–5 m', area: 'about 30 m²' },
			scene: { entities: villusView(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Bile helps digest fat because it…',
			choices: [
				{ text: 'contains lipase, which digests fat' },
				{ text: 'breaks fat into small droplets with more surface', correct: true },
				{ text: 'turns fat into glucose' },
				{ text: 'carries fat into the blood' }
			],
			explain:
				'Bile has no enzymes; it emulsifies fat into droplets so that lipase from the pancreas has much more surface to work on.'
		},
		{
			kind: 'choice',
			question:
				'After a meal of fried fish, where do most of the fat’s digested products first go?',
			choices: [
				{ text: 'Into the lacteals of the villi', correct: true },
				{ text: 'Into the stomach wall' },
				{ text: 'Straight into the large intestine' }
			],
			explain:
				'Fatty acids and glycerol are rebuilt into fats inside the lining cells and enter the lacteals, part of the lymph system.'
		},
		{
			kind: 'choice',
			question: 'In coeliac disease the villi become flattened. What would you expect?',
			choices: [
				{ text: 'More food absorbed, so weight gain' },
				{ text: 'No change, since digestion happens in the stomach' },
				{ text: 'Less food absorbed, because the surface is smaller', correct: true },
				{ text: 'Food is absorbed in the mouth instead' }
			],
			explain: 'Flatter villi mean far less surface area, so less digested food is absorbed.'
		},
		{
			kind: 'number',
			question:
				'A smooth tube would give about 0.3 m² of lining. Folds, villi and microvilli raise this about 100 times. Roughly how many square metres is that?',
			answer: 30,
			tolerance: 1,
			unit: 'm²',
			explain: '$0.3 \\times 100 = 30$ m², about the floor of a small flat.'
		}
	]
};

export default lesson;
