import type { Entity } from '@dfs/engine';
import { digestiveSystem } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 06, `digestive-enzymes`.
 * NCERT (Class 11, Digestion and Absorption, removed for NEET in the 2023
 * rationalisation): saliva about pH 6.8, salivary amylase hydrolyses about
 * 30 % of starch to maltose; lysozyme is antibacterial. Gastric glands:
 * chief (peptic) cells make pepsinogen, parietal (oxyntic) cells make HCl,
 * mucus neck cells; HCl gives pH about 1.8 and turns pepsinogen into pepsin,
 * which breaks proteins into proteoses and peptones. Rennin (chymosin) is
 * listed by NCERT for infants; it is the key milk enzyme of calves, and in
 * human babies pepsin does most of the curdling (the human chymosin gene
 * does not make a working enzyme). Pancreatic juice: trypsinogen,
 * chymotrypsinogen, procarboxypeptidase, amylase, lipase, nucleases;
 * enterokinase (enteropeptidase) from the intestinal lining activates
 * trypsinogen, and trypsin activates the others. Bicarbonate gives an
 * alkaline medium (NCERT pH 7.8). Brush-border enzymes: maltase, lactase,
 * sucrase, dipeptidases, nucleotidases, nucleosidases.
 * Optimum pH: pepsin about 1.5–2; salivary amylase about 6.8; trypsin about
 * 7.5–8.5. The activity curves in step 2 are drawn as illustrative bell
 * shapes; only the peak positions are meant.
 * Lactase falls after childhood in roughly two in three adults worldwide.
 * Built here from generic shapes: the pH activity graph, the gland-cell and
 * pepsinogen pictures, the trypsin cascade and the coated tablet.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });
const box = (x: number, y: number, w: number, h: number, tone = 'muted', fill = 0.12) =>
	rect(x, y, w, h, { tone: tone as never, fill, width: 2 });

const PH_NAMES = {
	mouth: 'mouth, pH 6.8',
	stomach: 'stomach, pH 1.8',
	smallIntestine: 'small intestine, pH 7.8'
};

// ── Step 1: the coated tablet ───────────────────────────────────────────────
function opening(): Entities {
	return {
		d: digestiveSystem(370, 225, {
			s: 0.95,
			food: 0.12,
			highlight: ['mouth', 'stomach', 'smallIntestine'],
			labels: ['mouth', 'stomach', 'smallIntestine'],
			names: PH_NAMES
		}),
		tab: polygon([582, 393, 642, 393, 652, 404, 642, 415, 582, 415, 572, 404], {
			tone: 'accent',
			fill: 0.5,
			width: 2
		}),
		tabL: T(664, 404, 'coated tablet', 15, { bold: false, anchor: 'start' }),
		q: T(660, 362, 'Where should it open?', 18, { tone: 'unknown' })
	};
}

// ── Step 2: each enzyme has its pH (slider) ─────────────────────────────────
const PX = (ph: number) => 80 + ph * 44;
const AY = (a: number) => 330 - a * 220;
function bell(centre: number, sd: number) {
	const pts: number[] = [];
	for (let ph = 0; ph <= 10.001; ph += 0.25) {
		const a = Math.exp(-((ph - centre) ** 2) / (2 * sd * sd));
		pts.push(PX(ph), AY(a));
	}
	return pts;
}
const ENZ: [string, number, number, string][] = [
	['pepsin', 2, 0.9, 'error'],
	['salivary amylase', 6.8, 0.8, 'blue'],
	['trypsin', 8, 0.9, 'result']
];
function phGraph(ph: number) {
	const p = Math.max(1, Math.min(10, Math.round(ph * 2) / 2));
	const word = (a: number) => (a > 0.6 ? 'fast' : a > 0.15 ? 'slow' : 'almost stopped');
	const e: Entities = {
		ax: segment(80, 330, 530, 330, { width: 2, tone: 'muted' }),
		ay: segment(80, 330, 80, 90, { width: 2, tone: 'muted' }),
		axL: T(305, 395, 'pH (low = acidic, 7 = neutral)', 15, { bold: false }),
		ayL: T(80, 70, 'how fast it works', 15, { bold: false, anchor: 'start' }),
		now: segment(PX(p), 335, PX(p), 95, { width: 2.5, tone: 'accent', dashed: true }),
		nowL: T(PX(p), 352, `pH ${p}`, 15, { tone: 'accent' })
	};
	for (const t of [0, 2, 4, 6, 8, 10]) e[`t${t}`] = T(PX(t), 372, `${t}`, 14, { bold: false });
	const lines: string[] = [];
	ENZ.forEach(([name, c, sd, tone], i) => {
		e[`c${i}`] = polygon(bell(c, sd), { open: true, tone: tone as never, width: 3 });
		const a = Math.exp(-((p - c) ** 2) / (2 * sd * sd));
		lines.push(`${name}: ${word(a)}`);
	});
	e.pL = T(PX(2), 100, 'pepsin', 15, { tone: 'error' });
	e.aL = T(PX(5.6), 100, 'amylase', 15, { tone: 'blue' });
	e.tL = T(PX(9.2), 100, 'trypsin', 15, { tone: 'result' });
	e.info = panel(560, 140, 220, lines, { size: 15, lineH: 34, title: `AT pH ${p}` });
	const where =
		p <= 3
			? 'like the stomach'
			: p >= 7.5
				? 'like the small intestine'
				: p >= 6
					? 'like the mouth'
					: 'weakly acidic';
	return { scene: { entities: e }, metrics: { ph: `${p} (${where})` } };
}

// ── Step 3: the mouth ───────────────────────────────────────────────────────
function mouth(): Entities {
	return {
		d: digestiveSystem(250, 225, {
			s: 0.95,
			food: 0.02,
			highlight: ['mouth', 'salivary'],
			labels: ['mouth', 'salivary']
		}),
		p: panel(
			520,
			130,
			260,
			[
				'salivary amylase:',
				'starch → maltose',
				'about 30 % of starch',
				'lysozyme: kills some',
				'bacteria'
			],
			{ size: 16, lineH: 32, title: 'IN SALIVA', highlight: 1 }
		)
	};
}

// ── Step 4: the stomach's glands ────────────────────────────────────────────
function stomach(): Entities {
	return {
		chief: box(40, 80, 220, 64, 'given'),
		chiefL: T(150, 102, 'chief (peptic) cells', 15),
		chiefM: T(150, 126, 'make pepsinogen', 15, { bold: false }),
		par: box(40, 190, 220, 64, 'error'),
		parL: T(150, 212, 'parietal (oxyntic) cells', 15),
		parM: T(150, 236, 'make hydrochloric acid', 15, { bold: false }),
		muc: box(40, 300, 220, 64, 'teal'),
		mucL: T(150, 322, 'mucus cells', 15),
		mucM: T(150, 346, 'coat and guard the wall', 15, { bold: false }),
		a1: arrow(262, 112, 330, 160, 'given'),
		a2: arrow(262, 222, 330, 180, 'error'),
		pep: box(335, 140, 150, 60, 'accent', 0.2),
		pepL: T(410, 162, 'pepsin', 17),
		pepM: T(410, 186, 'switched on', 15, { bold: false }),
		a3: arrow(487, 170, 560, 170, 'accent'),
		prot: T(665, 150, 'proteins →', 16),
		prot2: T(665, 176, 'proteoses and', 15, { bold: false }),
		prot3: T(665, 198, 'peptones (shorter', 15, { bold: false }),
		prot4: T(665, 220, 'chains)', 15, { bold: false }),
		ren: T(560, 300, 'In calves: rennin', 15, { anchor: 'start', tone: 'muted' }),
		ren2: T(560, 324, 'curdles milk protein', 15, { anchor: 'start', bold: false }),
		ph: T(410, 410, 'stomach juice: pH about 1.8 (NCERT)', 16, { tone: 'error' })
	};
}

// ── Step 5: why make it inactive first ──────────────────────────────────────
function inactiveFirst(cut: boolean): Entities {
	const e: Entities = {
		cell: rect(40, 110, 230, 230, { tone: 'teal', fill: 0.12, width: 2.5 }),
		cellL: T(155, 90, 'gland cell', 16),
		nuc: circle(110, 270, 28, { tone: 'unknown', filled: true }),
		cellM: T(155, 370, 'its own proteins are safe', 15, { bold: false }),
		out: arrow(272, 200, 360, 200, 'ink', 3),
		gut: T(560, 90, 'in the acid of the stomach', 16, { tone: 'error' }),
		body: rect(410, 175, 130, 50, { tone: 'given', fill: 0.4, width: 2 }),
		bodyL: T(475, 250, cut ? 'pepsin: can cut' : 'pepsinogen: blocked', 16, {
			tone: cut ? 'accent' : 'given'
		}),
		cap: rect(cut ? 640 : 540, cut ? 120 : 175, 50, 50, { tone: 'muted', fill: 0.4, width: 2 }),
		capL: T(cut ? 665 : 565, cut ? 192 : 160, 'blocking piece', 14, { tone: 'muted' })
	};
	[
		[90, 150],
		[150, 140],
		[210, 160],
		[180, 210],
		[230, 250],
		[170, 300],
		[230, 310]
	].forEach(([x, y], i) => {
		e[`g${i}`] = circle(x!, y!, 10, { tone: 'given', filled: true });
	});
	if (cut) {
		e.snip = T(590, 300, 'acid, then pepsin itself,', 15, { bold: false });
		e.snip2 = T(590, 324, 'snip the blocking piece off', 15, { bold: false });
	}
	return e;
}

// ── Step 6: the trypsin cascade ─────────────────────────────────────────────
function cascade(): Entities {
	return {
		ek: box(30, 60, 220, 64, 'teal'),
		ekL: T(140, 82, 'enterokinase', 16),
		ekM: T(140, 106, 'from the intestine wall', 15, { bold: false }),
		a0: arrow(252, 92, 300, 92, 'teal'),
		tg: box(305, 60, 200, 64, 'given'),
		tgL: T(405, 82, 'trypsinogen', 16),
		tgM: T(405, 106, '→ trypsin', 16, { tone: 'accent' }),
		a1: arrow(460, 126, 560, 186, 'accent'),
		a2: arrow(420, 126, 510, 280, 'accent'),
		a3: arrow(380, 126, 380, 186, 'accent'),
		ct: box(530, 170, 250, 60, 'given'),
		ctL: T(655, 190, 'chymotrypsinogen →', 15),
		ctM: T(655, 214, 'chymotrypsin', 15, { tone: 'accent' }),
		cp: box(510, 262, 270, 60, 'given'),
		cpL: T(645, 282, 'procarboxypeptidase →', 15),
		cpM: T(645, 306, 'carboxypeptidase', 15, { tone: 'accent' }),
		more: box(290, 190, 180, 50, 'given'),
		moreL: T(380, 215, 'more trypsinogen', 15),
		also: panel(
			30,
			330,
			430,
			['also in pancreatic juice: amylase,', 'lipase, nucleases, bicarbonate'],
			{
				size: 16,
				lineH: 32
			}
		),
		ph: T(640, 380, 'bicarbonate: pH about 7.8', 16, { tone: 'blue' })
	};
}

// ── Step 7: the gut wall finishes ───────────────────────────────────────────
function finish(): Entities {
	return {
		t: table(
			30,
			70,
			[
				['food', 'cut by juices into…', 'finished on the gut wall by', 'ends as'],
				['starch', 'maltose (amylases)', 'maltase', 'glucose'],
				['milk sugar', 'none needed', 'lactase', 'glucose, galactose'],
				['table sugar', 'none needed', 'sucrase', 'glucose, fructose'],
				['protein', 'peptides (pepsin, trypsin…)', 'dipeptidases', 'amino acids'],
				['fat', 'lipase, after bile', 'intestinal lipase', 'fatty acids, glycerol'],
				['DNA, RNA', 'nucleotides (nucleases)', 'nucleotidases…', 'sugars, bases']
			],
			{ colW: [120, 230, 220, 170], rowH: 44, size: 15, highlightCol: 2 }
		)
	};
}

// ── Step 8: back to the tablet ──────────────────────────────────────────────
function tablet(): Entities {
	return {
		d: digestiveSystem(190, 225, {
			s: 0.9,
			food: 0.4,
			highlight: ['stomach', 'smallIntestine'],
			labels: ['stomach', 'smallIntestine'],
			names: { stomach: 'coat holds', smallIntestine: 'coat dissolves' }
		}),
		why: panel(
			470,
			100,
			310,
			[
				'1. protect the medicine',
				'from stomach acid',
				'2. protect the stomach',
				'from the medicine'
			],
			{ size: 16, lineH: 32, title: 'WHY COAT A TABLET?' }
		),
		how: T(625, 320, 'the coating stays whole in acid', 15, { bold: false }),
		how2: T(625, 344, 'and dissolves once the pH rises', 15, { bold: false })
	};
}

const lesson: LessonInput = {
	id: 'digestive-enzymes',
	title: 'Enzymes along the gut, and why tablets are coated',
	summary:
		'Each part of the gut has its own enzymes and its own acidity. Follow starch, protein and fat from mouth to small intestine, see why protein-cutting enzymes are made switched off, and why some tablets are coated.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['small-intestine'],
	metrics: [
		{ key: 'ph', label: 'pH here' },
		{ key: 'where', label: 'Where we are' }
	],
	goals: [
		{ text: 'Explain why each digestive enzyme works best in one region of the gut', step: 2 },
		{ text: 'Name the enzymes of saliva and gastric juice and what they do', step: 4 },
		{ text: 'Explain why protein-cutting enzymes are released inactive', step: 5 },
		{ text: 'Describe how enterokinase and trypsin switch on the pancreatic enzymes', step: 6 },
		{ text: 'Name the end products of digestion and the enzymes that make them', step: 7 }
	],
	steps: [
		{
			short: 'Coated tablets',
			chapter: 'problem',
			title: 'Why are some tablets coated to survive the stomach?',
			body: [
				'Some tablets come with a note: swallow whole, do not crush or chew. They have a special coating that does not dissolve in the stomach. It dissolves later, in the small intestine.',
				'Why would a medicine need to skip the stomach? The answer is in how different the gut is from one region to the next.'
			],
			changes: ['+ the gut, with the acidity of three regions', '+ a coated tablet'],
			metrics: { ph: '?', where: 'stomach' },
			scene: { entities: opening() }
		},
		{
			short: 'Each has its pH',
			chapter: 'explore',
			title: 'Every enzyme works best at its own acidity',
			body: [
				'An <b>enzyme</b> is a protein that speeds up one particular reaction, here the cutting of one kind of food molecule (enzymes are taught in full in Botany). Its shape decides what it cuts, and acidity changes that shape.',
				'Drag the slider. The stomach’s protein-cutter works fastest in strong acid; the mouth’s and the small intestine’s enzymes almost stop there. So each region of the gut has the acidity its own enzymes need.'
			],
			callout: {
				kind: 'concept',
				text: 'pH measures acidity: 7 is neutral, lower is more acidic, higher is alkaline. Each step of 1 is a tenfold change, so pH 2 is about a hundred thousand times more acidic than pH 7.'
			},
			changes: ['− the gut', '+ how fast three enzymes work at each pH', '+ slider: pH'],
			metrics: { ...phGraph(2).metrics, where: 'a test tube' },
			interact: {
				kind: 'slider',
				controls: [{ key: 'ph', label: 'pH', min: 1, max: 10, step: 0.5, value: 2 }]
			},
			scene: phGraph(2).scene,
			live: (v) => {
				const r = phGraph(Number(v.ph) || 2);
				return { scene: r.scene, metrics: { ...r.metrics, where: 'a test tube' } };
			}
		},
		{
			short: 'Mouth',
			chapter: 'explore',
			title: 'In the mouth: starch starts to become sugar',
			body: [
				'Three pairs of salivary glands release saliva, which is close to neutral. Its enzyme, <b>salivary amylase</b>, starts cutting starch into the two-glucose sugar <b>maltose</b>. NCERT puts it at about 30 % of the starch, if food stays in the mouth long enough.',
				'Saliva also carries <b>lysozyme</b>, which breaks the walls of some bacteria. Once the food is swallowed and soaked in stomach acid, amylase stops working.'
			],
			callout: {
				kind: 'tip',
				text: 'Chew a piece of plain bread or rice slowly for a minute. It starts to taste faintly sweet: that is the maltose amylase is making.'
			},
			changes: ['− graph', '+ the gut, mouth and salivary glands highlighted', '+ card: saliva'],
			metrics: { ph: 'about 6.8', where: 'mouth' },
			scene: { entities: mouth() }
		},
		{
			short: 'Stomach',
			chapter: 'explore',
			title: 'In the stomach: acid switches on pepsin',
			body: [
				'Glands in the stomach wall hold three kinds of cell. <b>Chief cells</b> release <b>pepsinogen</b>. <b>Parietal cells</b> release <b>hydrochloric acid</b>. Mucus cells coat the wall.',
				'The acid turns pepsinogen into <b>pepsin</b>, which cuts proteins into shorter chains called proteoses and peptones. A little fat is cut by a gastric lipase too.'
			],
			callout: {
				kind: 'warn',
				text: 'NCERT lists rennin for curdling milk in infants. Rennin is the milk enzyme of calves (it is used in cheese-making); in human babies, pepsin does most of this work.'
			},
			changes: ['− the gut', '+ three gland cells and what they make', '+ pepsin cutting protein'],
			metrics: { ph: 'about 1.8', where: 'stomach' },
			scene: { entities: stomach() }
		},
		{
			short: 'Why switched off?',
			chapter: 'derive',
			title: 'Why make an enzyme in the “off” position?',
			body: [
				'A gland cell is built of proteins. If it made active pepsin, the enzyme would start cutting the cell that made it. So the cell makes <b>pepsinogen</b>: the same chain with an extra piece that blocks the cutting site.',
				'Only in the acid of the stomach is the blocking piece snipped off. Then pepsin itself snips more pepsinogen, so the switching-on speeds up. An inactive form like this is called a <b>zymogen</b> or <b>proenzyme</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'When the pancreas’s protein-cutter is switched on too early, inside the pancreas itself, the gland starts to digest itself. That is how doctors explain much of acute pancreatitis.'
			},
			changes: [
				'− gland diagram',
				'+ a gland cell storing granules',
				'+ the blocking piece snipped off in acid'
			],
			metrics: { ph: 'about 1.8', where: 'stomach' },
			scene: { entities: inactiveFirst(true) }
		},
		{
			short: 'Pancreas',
			chapter: 'explore',
			title: 'In the duodenum: one switch turns on many',
			body: [
				'Pancreatic juice arrives in the duodenum with <b>bicarbonate</b>, which neutralises the stomach acid. Its protein-cutters come in the “off” form too: <b>trypsinogen</b>, <b>chymotrypsinogen</b> and <b>procarboxypeptidase</b>.',
				'The intestine wall releases <b>enterokinase</b>, which turns trypsinogen into <b>trypsin</b>. Trypsin then switches on the others, and more trypsinogen. Amylase, <b>lipase</b> and <b>nucleases</b> (for DNA and RNA) work here too.'
			],
			changes: ['− gland cell', '+ the cascade: enterokinase → trypsin → the rest'],
			metrics: { ph: 'about 7.8', where: 'duodenum' },
			scene: { entities: cascade() }
		},
		{
			short: 'Finishing cuts',
			chapter: 'explore',
			title: 'The gut wall makes the last cuts',
			body: [
				'The juices leave short pieces: maltose, short protein chains, nucleotides. Enzymes held on the surface of the intestine’s lining cells make the final cuts: <b>maltase</b>, <b>lactase</b>, <b>sucrase</b>, <b>dipeptidases</b> and others.',
				'At the end, only small units are left: glucose and other simple sugars, amino acids, fatty acids and glycerol. These are small enough to be absorbed.'
			],
			callout: {
				kind: 'concept',
				text: 'In roughly two in three adults worldwide, lactase falls after childhood. Lactose then reaches the large intestine undigested, where bacteria ferment it: gas, cramps or diarrhoea. This is lactose intolerance.'
			},
			changes: ['− cascade', '+ table: each food, the juices, the wall enzymes, the end product'],
			metrics: { ph: 'about 7.8', where: 'small intestine' },
			scene: { entities: finish() }
		},
		{
			short: 'Back to the tablet',
			chapter: 'insight',
			title: 'Why a tablet is coated',
			body: [
				'Now the coating makes sense. Some medicines are broken down by stomach acid, for example some acid-reducing medicines such as omeprazole. Others, such as aspirin, can irritate the stomach lining.',
				'An <b>enteric coating</b> (<i>enteric</i> = of the intestine) stays whole in strong acid and dissolves once the pH rises in the small intestine. Crushing the tablet breaks the coat, which is why the pack says swallow whole.'
			],
			callout: {
				kind: 'insight',
				text: 'Insulin is a protein. Swallowed, it would mostly be cut up by pepsin and trypsin like any other protein, which is why it is usually injected.'
			},
			changes: ['− table', '+ the tablet in the small intestine', '+ card: two reasons to coat'],
			metrics: { ph: 'about 7.8', where: 'small intestine' },
			scene: { entities: tablet() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Each gut region has its own acidity, and its enzymes work best at it.</li><li>Mouth: <b>salivary amylase</b> (starch → maltose), lysozyme.</li><li>Stomach: HCl turns <b>pepsinogen</b> into <b>pepsin</b> (protein → proteoses, peptones).</li><li>Duodenum: <b>enterokinase</b> turns trypsinogen into <b>trypsin</b>, which activates chymotrypsin and carboxypeptidase; also amylase, lipase, nucleases.</li><li>Gut wall: maltase, lactase, sucrase, dipeptidases finish the job.</li><li>Protein-cutters are made inactive (<b>zymogens</b>) so they cannot digest their own gland.</li></ul>',
				'Exam words: salivary amylase, lysozyme, chief and parietal cells, pepsinogen, pepsin, rennin, trypsinogen, enterokinase, chymotrypsin, carboxypeptidase, lipase, nuclease, brush-border enzymes, zymogen.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how the small pieces get into the blood, why they visit the liver first, and why alcohol hits faster on an empty stomach.'
			},
			changes: ['− tablet card', '+ the labelled gut as a revision card'],
			metrics: { ph: 'mouth 6.8 · stomach 1.8 · intestine 7.8', where: 'whole gut' },
			scene: { entities: { d: digestiveSystem(400, 225, { labels: true }) } }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'In the duodenum, what first switches trypsinogen on?',
			choices: [
				{ text: 'Hydrochloric acid from the stomach' },
				{ text: 'Bile from the gall bladder' },
				{ text: 'Enterokinase from the intestine wall', correct: true },
				{ text: 'Salivary amylase' }
			],
			explain:
				'Enterokinase, made by the intestinal lining, turns trypsinogen into trypsin, which then activates the other pancreatic protein-cutters.'
		},
		{
			kind: 'choice',
			question: 'Why does a piece of bread start to taste sweet if you chew it for a long time?',
			choices: [
				{ text: 'Saliva itself contains sugar' },
				{ text: 'Salivary amylase is cutting starch into maltose', correct: true },
				{ text: 'Chewing releases glucose from the fibre' },
				{ text: 'Pepsin is already digesting the bread' }
			],
			explain: 'Salivary amylase turns starch, which is not sweet, into maltose, which is.'
		},
		{
			kind: 'choice',
			question: 'Why is pepsin made as inactive pepsinogen?',
			choices: [
				{ text: 'So that it does not digest the cells that make it', correct: true },
				{ text: 'Because enzymes are always made inactive' },
				{ text: 'So that it can be absorbed into the blood' },
				{ text: 'Because pepsin only works in the mouth' }
			],
			explain:
				'A gland cell is made of proteins, so an active protein-cutter would attack it; the blocking piece is removed only in the stomach’s acid.'
		},
		{
			kind: 'choice',
			question:
				'An adult whose lactase has fallen drinks a glass of milk. Which sugar reaches the large intestine undigested?',
			choices: [
				{ text: 'Glucose' },
				{ text: 'Maltose' },
				{ text: 'Sucrose' },
				{ text: 'Lactose', correct: true }
			],
			explain:
				'Without enough lactase on the gut wall, lactose (milk sugar) is not split, and bacteria in the large intestine ferment it.'
		}
	]
};

export default lesson;
