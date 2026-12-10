import type { Entity, Tone } from '@dfs/engine';
import { digestiveSystem } from '@dfs/kit-bio-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 01, teeth-and-mouth.
 * Pictures: starch as a chain of glucose beads (counters g0…g9) that
 * amylase cuts into pairs (same ids, moved apart); the iodine test in two
 * tubes; the upper dental arch from below (built from circles); a tooth in
 * section (built from polygons).
 *
 * Facts: adult teeth 32 (per quarter 2 incisors, 1 canine, 2 premolars,
 * 3 molars); milk teeth 20 (no premolars). Saliva roughly 1 L a day
 * (Guyton: 0.8–1.5 L). Iodine (yellow-brown) turns blue-black with starch.
 * Cutting a square into 4 × 4 pieces multiplies the edge (surface) by 4.
 */

type Entities = Record<string, Entity>;

// ── Starch chain ────────────────────────────────────────────────────────────
const N = 10;
const beadX = (i: number, cut: boolean) => 80 + 34 * i + (cut ? 30 * Math.floor(i / 2) : 0);

function chain(cut: boolean, y = 150): Entities {
	const out: Entities = {};
	for (let i = 0; i < N; i++) out[`g${i}`] = counter(beadX(i, cut), y, { r: 13, tone: 'muted' });
	for (let i = 0; i < N - 1; i++) {
		if (cut && i % 2 === 1) continue;
		out[`l${i}`] = segment(beadX(i, cut) + 13, y, beadX(i + 1, cut) - 13, y, { width: 3 });
	}
	return out;
}

function bland(): Entities {
	return {
		...chain(false),
		chainL: text(233, 200, 'plain rice or roti: almost no taste', { size: 16 }),
		chew: segment(420, 150, 520, 150, {
			arrow: 'end',
			width: 3,
			tone: 'accent',
			label: 'chew 1 min'
		}),
		q: text(620, 150, '?', { size: 44, tone: 'unknown' }),
		qL: text(620, 200, 'tastes sweet', { size: 16 }),
		mouth: text(400, 320, 'Why does chewing turn bland food sweet?', { size: 20 })
	};
}

function starchVsSugar(): Entities {
	return {
		...chain(false),
		chainL: text(233, 200, 'starch: hundreds of glucose units', { size: 16 }),
		chainL2: text(233, 225, '(drawn as 10)', { size: 15, bold: false }),
		m0: counter(590, 150, { r: 13, tone: 'given' }),
		m1: counter(624, 150, { r: 13, tone: 'given' }),
		ml: segment(603, 150, 611, 150, { width: 3 }),
		mL: text(607, 200, 'maltose: 2 glucose units', { size: 16 }),
		mL2: text(607, 225, 'small enough to taste sweet', { size: 15, bold: false }),
		note: panel(
			150,
			290,
			500,
			[
				'Starch molecules are too big to fit the tongue’s sweet sensors',
				'Small sugars fit, so they taste sweet'
			],
			{
				size: 16,
				lineH: 34
			}
		)
	};
}

function amylase(cut: boolean): Entities {
	const out: Entities = { ...chain(cut) };
	if (cut)
		for (let k = 0; k < 5; k++)
			out[`p${k}`] = text(beadX(2 * k, true) + 17, 192, 'maltose', {
				size: 14,
				bold: false,
				tone: 'given'
			});
	out.enz = polygon([560, 110, 640, 110, 660, 150, 640, 190, 560, 190, 590, 150], {
		tone: 'unknown',
		fill: 0.35
	});
	out.enzL = text(610, 220, 'salivary amylase', { size: 16, tone: 'unknown' });
	out.enzL2 = text(610, 245, 'an enzyme in saliva', { size: 15, bold: false });
	out.eq = text(400, 330, 'starch  →  maltose', { size: 22 });
	out.eqL = text(400, 370, 'amylase cuts the chain; it is not used up', { size: 16, bold: false });
	return out;
}

// ── Iodine test ─────────────────────────────────────────────────────────────
function tube(id: string, x: number, tone: Tone, name: string, name2: string): Entities {
	return {
		[`${id}`]: rect(x - 25, 110, 50, 170, { tone: 'ink', fill: 0, width: 2.5 }),
		[`${id}l`]: rect(x - 23, 170, 46, 108, { tone, fill: 0.75, width: 0 }),
		[`${id}n`]: text(x, 310, name, { size: 16 }),
		[`${id}n2`]: text(x, 334, name2, { size: 15, bold: false })
	};
}

function iodineTest(): Entities {
	return {
		...tube('ta', 180, 'blue', 'starch + water', 'blue-black: starch still there'),
		...tube('tb', 420, 'given', 'starch + saliva', 'stays brown: starch gone'),
		cond: text(300, 70, 'both kept 10 minutes at 37 °C, then iodine added', { size: 16 }),
		key: panel(560, 110, 210, ['iodine alone: brown', 'with starch: blue-black'], {
			title: 'The iodine test',
			size: 15,
			lineH: 30
		})
	};
}

// ── Cutting food up ─────────────────────────────────────────────────────────
function surface(): Entities {
	const out: Entities = {
		big: rect(100, 130, 160, 160, { tone: 'given', fill: 0.5 }),
		bigL: text(180, 320, 'one lump', { size: 16 }),
		bigL2: text(180, 345, 'edge: 4 × 160 = 640', { size: 15, bold: false })
	};
	for (let r = 0; r < 4; r++)
		for (let c = 0; c < 4; c++)
			out[`s${r}${c}`] = rect(460 + 46 * c, 125 + 46 * r, 40, 40, { tone: 'given', fill: 0.5 });
	out.smallL = text(552, 320, '16 pieces, same food', { size: 16 });
	out.smallL2 = text(552, 345, 'edge: 16 × 4 × 40 = 2560', { size: 15, bold: false });
	out.arrow = segment(290, 210, 430, 210, {
		arrow: 'end',
		width: 3,
		tone: 'accent',
		label: 'teeth'
	});
	out.ratio = text(400, 400, '4 times the surface for saliva to work on', {
		size: 18,
		tone: 'accent'
	});
	return out;
}

// ── Teeth ───────────────────────────────────────────────────────────────────
type ToothKind = 'incisor' | 'canine' | 'premolar' | 'molar';
const ARCH: [number, number, number, ToothKind][] = [
	[14, 369, 12, 'incisor'],
	[40, 362, 11, 'incisor'],
	[65, 349, 13, 'canine'],
	[89, 330, 14, 'premolar'],
	[110, 306, 14, 'premolar'],
	[129, 275, 18, 'molar'],
	[146, 238, 18, 'molar'],
	[158, 201, 17, 'molar']
];
const TOOTH_TONE: Record<ToothKind, Tone> = {
	incisor: 'blue',
	canine: 'error',
	premolar: 'given',
	molar: 'accent'
};

function teeth(): Entities {
	const out: Entities = {
		cap: text(400, 60, 'Adult upper jaw, seen from below', { size: 17 }),
		back: text(400, 150, 'back of mouth', { size: 15, bold: false }),
		front: text(400, 410, 'front', { size: 15, bold: false })
	};
	ARCH.forEach(([dx, y, r, kind], i) => {
		for (const k of [-1, 1])
			out[`t${k < 0 ? 'L' : 'R'}${i}`] = circle(400 + k * dx, y, r, {
				tone: TOOTH_TONE[kind],
				filled: true
			});
	});
	const lab = (id: string, x1: number, y1: number, y2: number, t: string, tone: Tone) => {
		out[`${id}Ln`] = segment(x1, y1, 600, y2, { width: 1.5, tone: 'muted' });
		out[`${id}Lt`] = text(610, y2, t, { size: 15, anchor: 'start', tone });
	};
	lab('inc', 454, 366, 392, 'incisors: cut', 'blue');
	lab('can', 478, 349, 352, 'canine: grip, tear', 'error');
	lab('pre', 524, 312, 306, 'premolars: crush', 'given');
	lab('mol', 576, 238, 238, 'molars: grind', 'accent');
	out.count = panel(
		30,
		180,
		185,
		['2 incisors', '1 canine', '2 premolars', '3 molars', '= 8; × 4 = 32'],
		{
			title: 'Each quarter',
			size: 15,
			lineH: 28,
			highlight: 4
		}
	);
	return out;
}

// ── Saliva ──────────────────────────────────────────────────────────────────
function saliva(): Entities {
	return {
		gut: digestiveSystem(170, 225, {
			show: ['mouth', 'salivary', 'oesophagus'],
			labels: ['salivary', 'oesophagus'],
			highlight: 'salivary',
			highlightTone: 'blue'
		}),
		mouthL: text(100, 35, 'mouth', { size: 15, anchor: 'end' }),
		mouthLn: segment(104, 35, 144, 35, { width: 1.5, tone: 'muted' }),
		jobs: panel(
			480,
			70,
			290,
			[
				'water, mucus: wet, slippery food',
				'amylase: starch → maltose',
				'lysozyme: kills some bacteria',
				'about 1 litre a day'
			],
			{
				title: 'What saliva does',
				size: 15,
				lineH: 32
			}
		),
		bolus: circle(560, 330, 26, { tone: 'given', filled: true }),
		bolusL: text(560, 385, 'bolus: a soft, slippery ball', { size: 15 })
	};
}

// ── A tooth in section ──────────────────────────────────────────────────────
function tooth(decay: boolean): Entities {
	const out: Entities = {
		enamel: polygon(
			[170, 200, 165, 130, 185, 90, 220, 78, 250, 90, 280, 78, 315, 90, 335, 130, 330, 200],
			{
				tone: 'muted',
				fill: 0.15,
				width: 3
			}
		),
		dentine: polygon(
			[
				185, 200, 182, 135, 198, 105, 225, 98, 250, 108, 275, 98, 302, 105, 318, 135, 315, 200, 305,
				300, 290, 380, 265, 380, 255, 290, 245, 290, 235, 380, 210, 380, 195, 300
			],
			{ tone: 'given', fill: 0.3 }
		),
		pulp: polygon(
			[
				222, 190, 226, 140, 250, 150, 274, 140, 278, 190, 272, 285, 262, 360, 254, 295, 246, 295,
				238, 360, 228, 285
			],
			{
				tone: 'error',
				fill: 0.35
			}
		),
		gumL: polygon([110, 215, 150, 208, 192, 222], { open: true, tone: 'error', width: 5 }),
		gumR: polygon([308, 222, 350, 208, 390, 215], { open: true, tone: 'error', width: 5 })
	};
	const lab = (id: string, x1: number, y1: number, y2: number, t: string) => {
		out[`${id}Ln`] = segment(x1, y1, 450, y2, { width: 1.5, tone: 'muted' });
		out[`${id}Lt`] = text(460, y2, t, { size: 15, anchor: 'start' });
	};
	lab('en', 326, 120, 100, 'enamel: hardest material in the body');
	lab('de', 300, 160, 150, 'dentine: softer, living');
	lab('pu', 270, 220, 200, 'pulp: nerves and blood vessels');
	lab('gu', 370, 212, 250, 'gum');
	if (decay) {
		out.hole = polygon([224, 82, 246, 88, 250, 112, 236, 126, 222, 110], {
			tone: 'ink',
			fill: 0.7
		});
		[
			[200, 60],
			[218, 52],
			[236, 58],
			[254, 50],
			[272, 60],
			[290, 54]
		].forEach(([x, y], i) => {
			out[`bac${i}`] = circle(x!, y!, 6, { tone: 'result', filled: true });
		});
		out.bacL = text(460, 50, 'plaque bacteria: sugar → acid', {
			size: 15,
			anchor: 'start',
			tone: 'result'
		});
		out.bacLn = segment(300, 54, 450, 50, { width: 1.5, tone: 'muted' });
		out.acid = text(460, 330, 'acid dissolves enamel: a cavity', { size: 16, anchor: 'start' });
		out.acidLn = segment(250, 110, 450, 330, { width: 1.5, tone: 'muted', dashed: true });
	}
	return out;
}

const NONE = { teeth: '?', saliva: '?' };

const lesson: LessonInput = {
	id: 'teeth-and-mouth',
	title: 'Why chewed rice turns sweet: the mouth',
	summary:
		'Chew plain rice for a minute and it starts to taste sweet. Your teeth cut food up, and an enzyme in saliva has already begun to digest it.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-food-is-for'],
	metrics: [
		{ key: 'teeth', label: 'Adult teeth' },
		{ key: 'saliva', label: 'Saliva a day' }
	],
	goals: [
		{ text: 'Explain why chewed starch tastes sweet, using the enzyme amylase', step: 3 },
		{ text: 'Describe how the iodine test shows starch being digested', step: 4 },
		{ text: 'Name the four kinds of teeth and the job of each', step: 6 },
		{ text: 'Explain how bacteria and sugar cause tooth decay', step: 8 }
	],
	steps: [
		{
			short: 'Sweet rice',
			chapter: 'problem',
			title: 'Why does chewed rice taste sweet?',
			body: [
				'Put a mouthful of plain boiled rice or roti in your mouth and chew it slowly for a full minute without swallowing. At first it tastes of almost nothing. Then it starts to taste <b>sweet</b>.',
				'Nobody added sugar. <b>Where did the sweetness come from?</b>'
			],
			changes: ['+ starch as a chain of beads', '+ “chew 1 min”', '+ “?”'],
			metrics: NONE,
			scene: { entities: bland() }
		},
		{
			short: 'Starch and sugar',
			chapter: 'explore',
			title: 'Starch is a chain of sugar units',
			body: [
				'Starch, the main carbohydrate in rice and wheat, is a long chain of <b>glucose</b> units, often hundreds or thousands long. A molecule that big does not fit the sweet-taste sensors on your tongue, so starch tastes bland.',
				'Cut the chain into short pieces and you get small sugars, such as <b>maltose</b> (two glucose units joined). Those do taste sweet.'
			],
			changes: ['~ the chain is labelled starch', '+ maltose: two beads'],
			metrics: NONE,
			scene: { entities: starchVsSugar() }
		},
		{
			short: 'Amylase',
			chapter: 'explore',
			title: 'Saliva cuts the chain',
			body: [
				'Saliva contains <b>salivary amylase</b>, which cuts starch into maltose. So while you chew, starch is being turned into sugar right on your tongue, and you taste it.',
				'Amylase is an <b>enzyme</b>: a substance, almost always a protein, that speeds up one particular reaction and is not used up, so a little of it can cut a lot of starch. This is <b>chemical digestion</b>: breaking big food molecules into small ones.'
			],
			callout: {
				kind: 'concept',
				text: 'Enzymes are taught in full in Botany. Here you need only this: each enzyme does one job, works best at body temperature, and is reused again and again.'
			},
			changes: ['− maltose pair', '+ amylase', '~ the chain is cut into pairs'],
			metrics: NONE,
			scene: { entities: amylase(true) }
		},
		{
			short: 'Iodine test',
			chapter: 'prove',
			title: 'How do we know the starch is gone?',
			body: [
				'Iodine solution is brown, but it turns <b>blue-black</b> when it touches starch. So you can test for starch with a drop of iodine.',
				'Mix starch with water in one tube and with saliva in another, and keep both at body temperature for about 10 minutes. Add iodine: the water tube turns blue-black, the saliva tube stays brown. <b>The saliva has digested the starch.</b>'
			],
			callout: {
				kind: 'insight',
				text: 'The tube with water is the control: it is identical except for the saliva, so the saliva must be what made the difference.'
			},
			changes: ['− chain and amylase', '+ two test tubes after the iodine test'],
			metrics: NONE,
			scene: { entities: iodineTest() }
		},
		{
			short: 'Cutting up',
			chapter: 'derive',
			title: 'Why chew at all?',
			body: [
				'Enzymes can only work on the <b>surface</b> of a piece of food. Cut one lump into 16 smaller pieces and, as the drawing shows, the total surface is 4 times bigger, so digestion goes much faster.',
				'Breaking food into small pieces with teeth (and later by churning) is <b>mechanical digestion</b>. It changes the size of the pieces, not the molecules; the enzymes do the chemical part.'
			],
			changes: ['− tubes', '+ one lump of food beside 16 small pieces'],
			metrics: NONE,
			scene: { entities: surface() }
		},
		{
			short: 'Four kinds of teeth',
			chapter: 'explore',
			title: 'Cut, grip, crush, grind',
			body: [
				'Your teeth come in four shapes, each for a job. Flat, sharp <b>incisors</b> at the front bite and cut. Pointed <b>canines</b> grip and tear. Broad <b>premolars</b> and <b>molars</b> at the back crush and grind.',
				'An adult has <b>32</b> teeth: in each quarter of the mouth, 2 incisors, 1 canine, 2 premolars and 3 molars. The last molars, the wisdom teeth, usually come through between about 17 and 25 years of age, and in some people never do.'
			],
			callout: {
				kind: 'concept',
				text: 'Children have 20 milk teeth (no premolars). From about age 6, they are replaced by permanent teeth.'
			},
			changes: [
				'− food pieces',
				'+ the upper jaw from below, teeth coloured by kind',
				'+ the count for one quarter'
			],
			metrics: { teeth: 32, saliva: '?' },
			scene: { entities: teeth() }
		},
		{
			short: 'Saliva',
			chapter: 'explore',
			title: 'Saliva and the tongue make a bolus',
			body: [
				'Three pairs of <b>salivary glands</b> pour saliva into your mouth, roughly a litre a day. Its water and mucus wet the food and make it slippery; its amylase starts on the starch; and an enzyme called lysozyme kills some bacteria.',
				'Your tongue mixes the chewed food with saliva and shapes it into a soft ball, a <b>bolus</b>, then pushes it to the back of the throat to be swallowed down the <b>oesophagus</b> (US: esophagus), the food pipe.'
			],
			changes: ['− teeth', '+ mouth, salivary glands and oesophagus', '+ a bolus'],
			metrics: { teeth: 32, saliva: 'about 1 L' },
			scene: { entities: saliva() }
		},
		{
			short: 'Tooth decay',
			chapter: 'insight',
			title: 'What really rots teeth',
			body: [
				'A tooth has a hard outer layer of <b>enamel</b>, softer <b>dentine</b> beneath, and living <b>pulp</b> with nerves and blood vessels inside.',
				'Bacteria living in the sticky film on teeth (plaque) feed on sugar and make <b>acid</b>. The acid dissolves enamel; a hole forms and can reach the dentine and pulp, which is when it hurts.'
			],
			callout: {
				kind: 'warn',
				text: 'Sugar does not dissolve teeth by itself; the acid that bacteria make from it does. So how often you eat sugar matters, not only how much. Fluoride toothpaste makes enamel harder to dissolve.'
			},
			changes: ['− mouth and glands', '+ a tooth in section', '+ plaque bacteria and a cavity'],
			metrics: { teeth: 32, saliva: 'about 1 L' },
			scene: { entities: tooth(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Mechanical digestion</b>: teeth cut and grind food, giving enzymes more surface.</li><li><b>Chemical digestion</b>: <b>salivary amylase</b> turns starch into maltose, which is why chewed rice tastes sweet.</li><li>An <b>enzyme</b> (almost always a protein) speeds up one reaction and is not used up.</li><li>32 adult teeth: incisors cut, canines tear, premolars and molars crush and grind.</li><li>Tooth decay: plaque bacteria turn sugar into acid, which dissolves enamel.</li></ul>',
				'Brushing twice a day with fluoride toothpaste and eating sugar less often protect the hardest material in your body.'
			],
			callout: {
				kind: 'next',
				text: 'Next: you can swallow upside down. How does food get to your stomach, and why doesn’t the acid there digest you?'
			},
			changes: ['− cavity and bacteria', '~ the tooth stays as a revision card'],
			metrics: { teeth: 32, saliva: 'about 1 L' },
			scene: { entities: tooth(false) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A piece of bread held in the mouth for a few minutes starts to taste sweet because…',
			choices: [
				{ text: 'saliva contains sugar' },
				{ text: 'amylase in saliva breaks its starch into sugar', correct: true },
				{ text: 'the tongue gets used to the taste of bread' },
				{ text: 'teeth crush the bread into smaller starch pieces' }
			],
			explain:
				'Salivary amylase cuts starch into maltose, a small sugar that fits the sweet sensors; crushing alone does not change the molecules.'
		},
		{
			kind: 'number',
			question:
				'How many molars (counting wisdom teeth) does an adult with a full set of teeth have in total?',
			answer: 12,
			explain:
				'Each quarter of the mouth has 3 molars, and there are 4 quarters: $3 \\times 4 = 12$.'
		},
		{
			kind: 'choice',
			question:
				'In a test, starch with saliva and starch with water are kept at 37 °C, then iodine is added. What do you expect?',
			choices: [
				{ text: 'Both turn blue-black' },
				{ text: 'Only the saliva tube turns blue-black' },
				{ text: 'Only the water tube turns blue-black', correct: true }
			],
			explain:
				'Iodine turns blue-black only where starch remains; the saliva has digested its starch, the water has not.'
		},
		{
			kind: 'choice',
			question: 'Which habit is worst for teeth?',
			choices: [
				{ text: 'Eating one sweet dessert straight after lunch' },
				{ text: 'Sipping a sweet drink slowly all through the day', correct: true },
				{ text: 'Eating plain rice and dal' }
			],
			explain:
				'Each sugary sip feeds plaque bacteria, which make acid again and again, so frequent sugar does more harm than the same sugar eaten at once.'
		}
	]
};

export default lesson;
