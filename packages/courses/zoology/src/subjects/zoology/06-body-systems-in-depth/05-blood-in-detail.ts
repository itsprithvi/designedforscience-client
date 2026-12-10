import type { Entity } from '@dfs/engine';
import { lifeCycle } from '@dfs/kit-bio-2d';
import { chart, circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 06, `blood-in-detail`.
 * NCERT (Class 11, Body Fluids and Circulation): plasma about 55 % of
 * blood, 90–92 % water, 6–8 % proteins (fibrinogen: clotting; globulins:
 * defence; albumins: osmotic balance), plus minerals (Na⁺, Ca²⁺, Mg²⁺,
 * HCO₃⁻, Cl⁻…), glucose, amino acids, lipids. Formed elements about 45 %.
 * RBC 5–5.5 million per mm³ (= per µL); haemoglobin 12–16 g per 100 mL;
 * made in red bone marrow; live about 120 days and are destroyed in the
 * spleen (“graveyard of RBCs”). WBC 6000–8000 per mm³ (clinical reference
 * ranges are commonly about 4000–11 000 per µL). Neutrophils 60–65 %,
 * eosinophils 2–3 %, basophils 0.5–1 %, lymphocytes 20–25 %, monocytes
 * 6–8 %. Neutrophils and monocytes are phagocytic; basophils release
 * histamine, serotonin, heparin; eosinophils resist infections and take
 * part in allergic reactions; lymphocytes (B and T) run immune responses.
 * Platelets (thrombocytes): fragments of megakaryocytes in bone marrow;
 * 1,50,000–3,50,000 per mm³. Clotting: injury → thrombokinase (a cascade of
 * factors from platelets and damaged tissue) → prothrombin → thrombin →
 * fibrinogen → fibrin threads that trap formed elements; Ca²⁺ needed.
 * Serum = plasma without the clotting factors. Lymph: tissue fluid with
 * the same minerals as plasma, little protein, no red cells; drains into
 * major veins; carries lymphocytes; fats from lacteals. Vitamin K is
 * needed by the liver to make several clotting factors. Citrate in blood
 * bags binds calcium. Dengue can lower the platelet count. Filariasis
 * (elephantiasis) blocks lymph vessels.
 * Built here from generic shapes: the cut, the spun tube, the white-cell
 * bars, the megakaryocyte, the clotting cascade, the fibrin mesh and the
 * capillary bed with its lymph vessel.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });
const box = (x: number, y: number, w: number, h: number, tone = 'muted', fill = 0.12) =>
	rect(x, y, w, h, { tone: tone as never, fill, width: 2 });

// ── Step 1: a cut ───────────────────────────────────────────────────────────
function cut(): Entities {
	return {
		skin: polygon([60, 180, 260, 180, 300, 300, 340, 180, 540, 180, 540, 360, 60, 360], {
			tone: 'accent',
			fill: 0.15,
			width: 2.5
		}),
		skinL: T(150, 340, 'skin', 15, { tone: 'muted' }),
		vessel: rect(60, 312, 480, 22, { tone: 'error', fill: 0.3, width: 2 }),
		vesselL: T(450, 300, 'small blood vessel', 14, { tone: 'error' }),
		d1: circle(300, 150, 16, { tone: 'error', filled: true }),
		d2: circle(300, 105, 11, { tone: 'error', filled: true }),
		d3: circle(300, 72, 7, { tone: 'error', filled: true }),
		q: T(670, 180, 'a few minutes later,', 17),
		q2: T(670, 206, 'it stops by itself', 17),
		q3: T(670, 260, 'What builds the plug?', 18, { tone: 'unknown' })
	};
}

// ── Step 2: plasma ──────────────────────────────────────────────────────────
function plasma(): Entities {
	return {
		pl: rect(150, 70, 90, 182, { tone: 'given', fill: 0.25, width: 2.5 }),
		bc: rect(150, 252, 90, 8, { tone: 'muted', fill: 0.6, width: 1 }),
		rb: rect(150, 260, 90, 140, { tone: 'error', fill: 0.6, width: 2.5 }),
		plL: T(120, 160, 'plasma ~55 %', 16, { anchor: 'end', tone: 'given' }),
		bcL: T(250, 256, 'white cells, platelets', 14, { anchor: 'start', tone: 'muted' }),
		rbL: T(144, 330, 'red cells ~45 %', 14, { anchor: 'end', tone: 'error' }),
		p: panel(
			420,
			70,
			360,
			[
				'water: 90–92 %',
				'proteins: 6–8 %',
				'· albumin: holds water in vessels',
				'· globulins: defence (antibodies)',
				'· fibrinogen: clotting',
				'also salts, glucose, amino acids,',
				'fats, hormones, urea'
			],
			{ size: 15, lineH: 34, title: 'PLASMA', highlight: 4 }
		)
	};
}

// ── Step 3: red cells ───────────────────────────────────────────────────────
function red(): Entities {
	return {
		c: lifeCycle(400, 150, ['red bone marrow', 'blood, about 120 days', 'spleen removes them'], {
			layout: 'row',
			rx: 260,
			active: 1,
			arrowTone: 'error'
		}),
		n1: T(400, 260, 'about 5–5.5 million red cells in every mm³ of blood', 17, { tone: 'error' }),
		n2: T(400, 300, 'haemoglobin: about 12–16 g in every 100 mL', 17),
		n3: T(400, 350, 'about 2 million new red cells every second', 15, { bold: false }),
		n4: T(400, 375, 'replace the ones that wear out', 15, { bold: false })
	};
}

// ── Step 4: white cells ─────────────────────────────────────────────────────
function white(): Entities {
	return {
		c: chart(
			80,
			90,
			500,
			250,
			['neutrophils', 'eosinophils', 'basophils', 'lymphocytes', 'monocytes'],
			[[62.5, 2.5, 0.75, 22.5, 7]],
			{
				max: 70,
				ticks: 10,
				catTones: ['blue', 'error', 'unknown', 'result', 'accent'],
				marks: ['60–65 %', '2–3 %', '0.5–1 %', '20–25 %', '6–8 %'],
				yLabel: 'share of white cells'
			}
		),
		gr: segment(90, 388, 370, 388, { width: 2.5, tone: 'muted' }),
		grL: T(230, 410, 'granulocytes (grainy)', 15, { tone: 'muted' }),
		ag: segment(390, 388, 570, 388, { width: 2.5, tone: 'muted' }),
		agL: T(480, 410, 'agranulocytes', 15, { tone: 'muted' }),
		p: panel(
			600,
			100,
			180,
			['per mm³ (µL):', '6000–8000', '(NCERT)', 'lab reports often', '4000–11 000'],
			{
				size: 15,
				lineH: 32,
				highlight: 1
			}
		)
	};
}

// ── Step 5: platelets ───────────────────────────────────────────────────────
function platelets(): Entities {
	const e: Entities = {
		mk: circle(180, 220, 95, { tone: 'unknown', filled: true }),
		mkN: polygon([150, 190, 190, 175, 215, 205, 200, 245, 165, 255, 145, 225], {
			tone: 'unknown',
			fill: 0.5,
			width: 2
		}),
		mkL: T(180, 350, 'megakaryocyte in bone marrow', 15, { tone: 'unknown' }),
		a: arrow(290, 220, 360, 220, 'ink', 3),
		pL: T(560, 130, 'platelets: cell fragments', 17),
		pN: T(560, 330, '1.5–3.5 lakh per mm³ (NCERT)', 16, { tone: 'accent' }),
		pN2: T(560, 360, '= 150 000–350 000 per µL', 15, { bold: false })
	};
	[
		[400, 190],
		[440, 240],
		[480, 200],
		[520, 250],
		[560, 190],
		[600, 235],
		[640, 195],
		[690, 240]
	].forEach(([x, y], i) => {
		e[`p${i}`] = circle(x!, y!, 9, { tone: 'accent', filled: true });
	});
	return e;
}

// ── Step 6: the cascade ─────────────────────────────────────────────────────
function cascade(): Entities {
	return {
		inj: box(40, 40, 300, 54, 'muted'),
		injL: T(190, 67, 'injury: platelets, damaged tissue', 15),
		a1: arrow(190, 96, 190, 124),
		tk: box(40, 128, 300, 54, 'accent', 0.15),
		tkL: T(190, 155, 'thrombokinase (many factors)', 15),
		a2: arrow(190, 184, 190, 212),
		pt: box(40, 216, 300, 54, 'given'),
		ptL: T(190, 243, 'prothrombin → thrombin', 16),
		a3: arrow(190, 272, 190, 300),
		fb: box(40, 304, 300, 54, 'error', 0.15),
		fbL: T(190, 331, 'fibrinogen → fibrin threads', 16),
		a4: arrow(190, 360, 190, 388),
		clot: T(190, 410, 'threads + trapped cells = clot', 16, { tone: 'error' }),
		ca: box(420, 200, 330, 70, 'blue', 0.12),
		caL: T(585, 224, 'calcium ions (Ca²⁺) needed', 16, { tone: 'blue' }),
		caN: T(585, 250, 'at several steps', 15, { bold: false }),
		caA: arrow(418, 240, 345, 243, 'blue'),
		vk: T(585, 330, 'vitamin K: the liver needs it', 15),
		vk2: T(585, 354, 'to make several clotting factors', 15, { bold: false })
	};
}

// ── Step 7: the mesh ────────────────────────────────────────────────────────
function mesh(): Entities {
	const e: Entities = {
		mL: T(270, 50, 'fibrin threads trap blood cells', 17),
		sL: T(630, 160, 'serum: plasma', 16, { tone: 'given' }),
		sL2: T(630, 184, 'without clotting factors', 15, { bold: false }),
		sA: arrow(560, 230, 620, 205, 'given')
	};
	[
		[60, 100, 480, 380],
		[60, 380, 480, 100],
		[60, 200, 480, 300],
		[60, 300, 480, 160],
		[140, 80, 380, 400],
		[300, 80, 160, 400],
		[60, 150, 480, 220],
		[420, 80, 100, 400]
	].forEach(([x1, y1, x2, y2], i) => {
		e[`f${i}`] = segment(x1!, y1!, x2!, y2!, { width: 2, tone: 'given' });
	});
	[
		[150, 170],
		[230, 250],
		[320, 180],
		[200, 330],
		[370, 300],
		[110, 270],
		[300, 360],
		[420, 230]
	].forEach(([x, y], i) => {
		e[`r${i}`] = circle(x!, y!, 18, { tone: 'error', filled: true });
	});
	return e;
}

// ── Step 8: tissue fluid and lymph ──────────────────────────────────────────
function lymph(): Entities {
	return {
		cap: rect(80, 120, 640, 50, { tone: 'error', fill: 0.2, width: 2.5 }),
		capA: T(80, 100, 'artery end', 15, { anchor: 'start', tone: 'error' }),
		capV: T(720, 100, 'vein end', 15, { anchor: 'end', tone: 'blue' }),
		o1: arrow(180, 175, 180, 235, 'given'),
		o2: arrow(240, 175, 240, 235, 'given'),
		oL: T(210, 255, 'fluid squeezed out', 15, { tone: 'given' }),
		i1: arrow(560, 235, 560, 175, 'given'),
		i2: arrow(620, 235, 620, 175, 'given'),
		iL: T(590, 255, 'most seeps back', 15, { tone: 'given' }),
		cells: rect(100, 270, 600, 70, { tone: 'teal', fill: 0.1, width: 1.5 }),
		cellsL: T(400, 305, 'tissue fluid bathing the cells', 16, { tone: 'teal' }),
		lv: rect(320, 360, 380, 36, { tone: 'result', fill: 0.25, width: 2.5 }),
		lvA: arrow(400, 342, 400, 362, 'result'),
		lvL: T(510, 420, 'lymph vessel: the rest → lymph → big veins', 15, { tone: 'result' })
	};
}

const COUNTS = [
	['part', 'typical amount (NCERT)', 'job'],
	['red cells', '5–5.5 million /mm³', 'carry O₂ (haemoglobin)'],
	['white cells', '6000–8000 /mm³', 'defence'],
	['platelets', '1.5–3.5 lakh /mm³', 'plug and clot'],
	['plasma', 'about 55 % of blood', 'carries everything']
];

const lesson: LessonInput = {
	id: 'blood-in-detail',
	title: 'Blood counts, lymph and clotting',
	summary:
		'What a blood report counts and why: plasma proteins, red cells, the five kinds of white cell and platelets. Then the chain of reactions that turns liquid blood into a clot, and the fluid that leaks out of capillaries and returns as lymph.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['blood', 'epithelial-and-connective-tissue'],
	metrics: [
		{ key: 'count', label: 'Count' },
		{ key: 'clot', label: 'Clotting' }
	],
	goals: [
		{ text: 'Name the three main plasma proteins and their jobs', step: 2 },
		{ text: 'Give typical counts for red cells, white cells and platelets', step: 4 },
		{ text: 'Name the five kinds of white cell', step: 4 },
		{ text: 'Describe the clotting cascade from injury to fibrin', step: 6 },
		{ text: 'Explain how tissue fluid forms and returns as lymph', step: 8 }
	],
	steps: [
		{
			short: 'A small cut',
			chapter: 'problem',
			title: 'A small cut stops bleeding on its own',
			body: [
				'You nick a finger while cutting vegetables. Blood wells up, and within a few minutes it stops, sealed by a dark plug. Nobody did anything.',
				'Blood flows freely through thousands of kilometres of vessels, yet turns solid at exactly the right spot. What builds the plug, and what keeps it from forming everywhere?'
			],
			changes: ['+ a cut in the skin', '+ a drop of blood'],
			metrics: { count: '?', clot: '?' },
			scene: { entities: cut() }
		},
		{
			short: 'Plasma',
			chapter: 'explore',
			title: 'Plasma: water and three key proteins',
			body: [
				'Spin blood and it separates: about 55 % yellowish <b>plasma</b> on top and 45 % cells below. Plasma is 90–92 % water and 6–8 % proteins.',
				'Each of the three main proteins has a job. <b>Albumin</b> holds water inside the vessels, <b>globulins</b> include the antibodies, and <b>fibrinogen</b> is the raw material of a clot. Plasma also carries salts, glucose, amino acids, fats, hormones and urea.'
			],
			changes: ['− cut', '+ spun blood in a tube', '+ card: what is in plasma'],
			metrics: { count: 'plasma ~55 %', clot: '?' },
			scene: { entities: plasma() }
		},
		{
			short: 'Red cells',
			chapter: 'explore',
			title: 'Red cells: made, used for 120 days, recycled',
			body: [
				'A typical adult has about <b>5–5.5 million red cells</b> in every mm³ of blood (a mm³ is a microlitre, µL, as lab reports write it). They are made in the <b>red bone marrow</b>.',
				'A red cell has no nucleus, so it cannot repair itself. After about <b>120 days</b> it is worn out and is removed, mostly in the <b>spleen</b>; the iron is reused. Too little haemoglobin, below the typical 12–16 g per 100 mL, is <b>anaemia</b>.'
			],
			changes: ['− tube', '+ a red cell’s life: marrow → blood → spleen', '+ the counts'],
			metrics: { count: 'RBC 5–5.5 million /mm³', clot: '?' },
			scene: { entities: red() }
		},
		{
			short: 'White cells',
			chapter: 'explore',
			title: 'Five kinds of white cell',
			body: [
				'There are far fewer white cells: about 6000–8000 per mm³. <b>Neutrophils</b> (60–65 %) and <b>monocytes</b> (6–8 %) engulf and destroy microbes. <b>Lymphocytes</b> (20–25 %), the B and T cells, run targeted immune responses.',
				'<b>Eosinophils</b> (2–3 %) fight infections and take part in allergic reactions. <b>Basophils</b> (0.5–1 %) release histamine and heparin in inflammation. Neutrophils, eosinophils and basophils have grainy cytoplasm: <b>granulocytes</b>; lymphocytes and monocytes are <b>agranulocytes</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Reading a report: a high neutrophil count often points to a bacterial infection; ranges differ a little between labs, so they are printed beside each result.'
			},
			changes: ['− red-cell story', '+ bars: share of each white cell', '+ the counts'],
			metrics: { count: 'WBC 6000–8000 /mm³', clot: '?' },
			scene: { entities: white() }
		},
		{
			short: 'Platelets',
			chapter: 'explore',
			title: 'Platelets: fragments that plug leaks',
			body: [
				'<b>Platelets</b> are not whole cells. They are fragments that break off giant cells in the bone marrow called <b>megakaryocytes</b>. There are about 1.5–3.5 lakh per mm³.',
				'At a cut, platelets stick to the torn vessel wall and to each other, forming a soft <b>platelet plug</b> within seconds to minutes. They also release substances that start the clotting reactions.'
			],
			callout: {
				kind: 'concept',
				text: 'Some infections, such as dengue, can make the platelet count fall, which is why doctors track it day by day.'
			},
			changes: ['− bars', '+ a megakaryocyte breaking into platelets'],
			metrics: { count: 'platelets 1.5–3.5 lakh /mm³', clot: 'platelet plug' },
			scene: { entities: platelets() }
		},
		{
			short: 'The cascade',
			chapter: 'derive',
			title: 'A chain of switches ends in fibrin',
			body: [
				'The injury and the platelets set off a chain of clotting factors, together called <b>thrombokinase</b>. It turns the plasma protein <b>prothrombin</b> into the enzyme <b>thrombin</b>. Thrombin turns soluble <b>fibrinogen</b> into insoluble <b>fibrin</b> threads.',
				'Why a chain? Each switch activates many copies of the next, so a tiny signal at the wound becomes a large response in seconds. Clotting stays local because the trigger is only at the wound, and natural anticoagulants in the blood switch off clotting factors that drift away from it. Calcium ions are needed at several steps.'
			],
			changes: [
				'− platelets',
				'+ the cascade: injury → thrombokinase → thrombin → fibrin',
				'+ calcium and vitamin K'
			],
			metrics: { count: '?', clot: 'cascade' },
			scene: { entities: cascade() }
		},
		{
			short: 'The mesh',
			chapter: 'explore',
			title: 'Fibrin threads trap cells into a clot',
			body: [
				'The fibrin threads form a mesh across the wound. Red cells, white cells and platelets get caught in it, and the platelet plug becomes a firm, dark <b>clot</b>.',
				'As the clot tightens, a clear, straw-coloured fluid oozes out. It is <b>serum</b>: plasma without fibrinogen and the other clotting factors.'
			],
			callout: {
				kind: 'insight',
				text: 'Blood-bank bags contain citrate, which binds calcium ions. Without free calcium the cascade cannot run, so the stored blood stays liquid. In haemophilia one clotting factor is missing or faulty, and small injuries bleed for a long time.'
			},
			changes: ['− cascade', '+ fibrin threads with trapped red cells', '+ serum'],
			metrics: { count: '?', clot: 'fibrin clot' },
			scene: { entities: mesh() }
		},
		{
			short: 'Lymph',
			chapter: 'explore',
			title: 'Fluid that leaks out returns as lymph',
			body: [
				'Pressure at the artery end of a capillary squeezes water and small molecules out between the cells: <b>tissue fluid</b>. It has the same salts as plasma but little protein and no red cells. It bathes every cell, delivering food and oxygen.',
				'Most seeps back into the capillary. The rest is collected by thin-walled lymph vessels as <b>lymph</b>, passes through <b>lymph nodes</b> full of lymphocytes, and empties into large veins near the neck. Lymph also carries fats from the lacteals.'
			],
			callout: {
				kind: 'concept',
				text: 'If lymph vessels are blocked, fluid builds up and tissues swell. In filariasis, worms spread by mosquitoes block them, causing elephantiasis.'
			},
			changes: ['− mesh', '+ a capillary, tissue fluid and a lymph vessel'],
			metrics: { count: '?', clot: '?' },
			scene: { entities: lymph() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Plasma (~55 %): water, <b>albumin</b>, <b>globulins</b>, <b>fibrinogen</b>, and what blood carries.</li><li>Red cells 5–5.5 million /mm³, about 120 days, removed in the spleen.</li><li>White cells 6000–8000 /mm³: neutrophils, eosinophils, basophils (granulocytes), lymphocytes, monocytes.</li><li>Platelets 1.5–3.5 lakh /mm³, from megakaryocytes: plug, then clot.</li><li>Clotting: thrombokinase → prothrombin → <b>thrombin</b> → fibrinogen → <b>fibrin</b>; needs Ca²⁺. Serum = plasma minus clotting factors.</li><li>Tissue fluid that does not return to capillaries becomes <b>lymph</b>.</li></ul>',
				'Exam words: plasma, albumin, globulin, fibrinogen, erythrocyte, leucocyte, granulocyte, agranulocyte, thrombocyte, megakaryocyte, thrombokinase, prothrombin, thrombin, fibrin, serum, tissue fluid, lymph.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how the heart starts its own beat, and what a doctor reads on an ECG strip. (ABO and Rh blood groups are in “blood-group genetics”.)'
			},
			changes: ['− capillary', '+ the counts as a revision card'],
			metrics: { count: 'RBC · WBC · platelets', clot: 'fibrin + cells' },
			scene: {
				entities: {
					t: table(60, 110, COUNTS, { colW: [150, 250, 280], rowH: 50, size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Blood stored in a blood bank contains citrate. Why does that stop it clotting?',
			choices: [
				{ text: 'Citrate kills the platelets' },
				{ text: 'Citrate binds calcium ions, which the clotting reactions need', correct: true },
				{ text: 'Citrate dissolves fibrin as it forms' },
				{ text: 'Citrate removes the red cells' }
			],
			explain: 'Without free Ca²⁺ the cascade from prothrombin to fibrin cannot run.'
		},
		{
			kind: 'choice',
			question: 'How is serum different from plasma?',
			choices: [
				{ text: 'Serum contains red cells' },
				{ text: 'Serum has more water' },
				{ text: 'Serum contains platelets' },
				{ text: 'Serum lacks fibrinogen and the other clotting factors', correct: true }
			],
			explain:
				'Serum is the fluid left after blood has clotted, so the clotting proteins have been used up.'
		},
		{
			kind: 'choice',
			question: 'Which white cells are the most numerous in a typical blood sample?',
			choices: [
				{ text: 'Neutrophils', correct: true },
				{ text: 'Lymphocytes' },
				{ text: 'Basophils' },
				{ text: 'Monocytes' }
			],
			explain:
				'Neutrophils make up about 60–65 % of white cells; lymphocytes come next at about 20–25 %.'
		},
		{
			kind: 'choice',
			question:
				'During dengue, a person’s platelet count falls far below the typical range. Which risk rises most?',
			choices: [
				{ text: 'Getting less oxygen to the muscles' },
				{ text: 'Catching more bacterial infections' },
				{ text: 'Bleeding, because plugs and clots form poorly', correct: true },
				{ text: 'Blood becoming too thick' }
			],
			explain:
				'Platelets form the first plug and help start clotting, so too few means bleeding is harder to stop.'
		}
	]
};

export default lesson;
