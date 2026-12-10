import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 02, `blood`.
 * Spun blood: plasma about 55 %, red cells about 45 % (haematocrit roughly
 * 40–50 % in men, 36–44 % in women), white cells and platelets under 1 %.
 * Plasma 90–92 % water, 6–8 % proteins (NCERT). Red cells: about 5–5.5
 * million per mm³, biconcave, about 7–8 µm across, no nucleus in mammals,
 * live about 120 days. White cells 6000–8000 per mm³; platelets
 * 1,50,000–3,50,000 per mm³ (NCERT). Blood volume roughly 7 % of body
 * mass in adults, about 5 L at 70 kg (Guyton). Veins look blue because
 * red light travels deeper into skin and is absorbed by the blood in the
 * vein, so less red comes back from over it (Kienle et al., 1996).
 * Pictures built here from generic shapes: the layered tube, red cell in
 * face and side view, the three cell types, light in skin.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

const BRIGHT = '#d42a2a';
const DARK = '#7a1222';

// ── Step 1: blue veins? ─────────────────────────────────────────────────────
function wrist(): Entities {
	return {
		arm: polygon([60, 150, 480, 130, 500, 300, 60, 320], { tone: 'given', fill: 0.35, width: 2 }),
		v1: polygon([80, 200, 200, 210, 330, 195, 480, 205], { open: true, tone: 'blue', width: 5 }),
		v2: polygon([90, 260, 230, 250, 340, 262, 490, 255], { open: true, tone: 'blue', width: 4 }),
		armL: T(270, 350, 'the inside of your wrist', 17),
		tube: glass('tube', 650, 330, { fill: 0.8, liquid: DARK, liquidAlpha: 0.9 }),
		tubeL: T(650, 360, 'blood from a vein', 17),
		q: T(650, 120, '?', 44, { tone: 'unknown' })
	};
}

// ── Step 2: spun tube ───────────────────────────────────────────────────────
function spun(show: number, labels = true): Entities {
	// Tube from y 90 to 370 (280 tall): plasma 55 %, buffy coat thin, red cells 45 %.
	const top = 90;
	const H = 280;
	const pl = H * 0.55;
	const out: Entities = {
		glassT: rect(330, top, 70, H, { fill: 0, width: 2.5, tone: 'ink' }),
		plasma: rect(332, top + 2, 66, pl - 2, { tone: 'given', fill: show >= 1 ? 0.3 : 0, width: 0 }),
		buffy: rect(332, top + pl, 66, 4, { tone: 'muted', fill: show >= 1 ? 0.9 : 0, width: 0 }),
		red: rect(332, top + pl + 4, 66, H - pl - 6, {
			tone: 'error',
			fill: show >= 1 ? 0.75 : 0,
			width: 0
		}),
		head: T(365, 60, show >= 1 ? 'after spinning' : 'spin a tube of blood', 18)
	};
	if (show >= 1 && labels) {
		out.pL = T(430, top + pl / 2, 'plasma: about 55 %', 17, { anchor: 'start', tone: 'given' });
		out.pN = T(430, top + pl / 2 + 24, 'pale yellow liquid', 15, { anchor: 'start', bold: false });
		out.bL = T(430, top + pl + 2, 'white cells and platelets: under 1 %', 15, { anchor: 'start' });
		out.bA = segment(402, top + pl + 2, 425, top + pl + 2, { width: 1.5 });
		out.rL = T(430, top + pl + 70, 'red cells: about 45 %', 17, { anchor: 'start', tone: 'error' });
	}
	if (show < 1) out.mix = rect(332, top + 2, 66, H - 4, { tone: 'error', fill: 0.6, width: 0 });
	return out;
}

// ── Step 4: a red cell ──────────────────────────────────────────────────────
function redCell(): Entities {
	const side: number[] = [];
	// Side view of a biconcave disc: thick rim, thin middle.
	const W = 150;
	for (let i = 0; i <= 20; i++) {
		const x = -1 + i / 10;
		const t = 30 * (0.3 + 0.75 * x * x) * Math.sqrt(Math.max(0, 1 - x * x)) + 4;
		side.push(560 + x * W * 0.5, 215 - t);
	}
	for (let i = 20; i >= 0; i--) {
		const x = -1 + i / 10;
		const t = 30 * (0.3 + 0.75 * x * x) * Math.sqrt(Math.max(0, 1 - x * x)) + 4;
		side.push(560 + x * W * 0.5, 215 + t);
	}
	return {
		face: circle(220, 215, 75, { tone: 'error', filled: true }),
		dimple: circle(220, 215, 32, { tone: 'error', dashed: true }),
		faceL: T(220, 320, 'from the front', 17),
		faceN: T(220, 345, 'no nucleus', 15, { bold: false }),
		side: polygon(side, { tone: 'error', fill: 0.4, width: 2.5 }),
		sideL: T(560, 320, 'from the side', 17),
		sideN: T(560, 345, 'thin in the middle', 15, { bold: false }),
		scale: segment(485, 140, 635, 140, { arrow: 'both', width: 2, tone: 'muted' }),
		scaleL: T(560, 115, 'about 7–8 µm', 16, { tone: 'muted' }),
		note: T(400, 405, 'About 5 million in every cubic millimetre of blood', 17)
	};
}

// ── Step 5: haemoglobin, bright and dark ────────────────────────────────────
function twoReds(): Entities {
	return {
		lungsL: T(160, 90, 'leaving the lungs', 17),
		t1: glass('tube', 160, 330, { fill: 0.8, liquid: BRIGHT, liquidAlpha: 0.9 }),
		t1L: T(160, 360, 'lots of oxygen', 16),
		t1N: T(160, 385, 'bright red', 16, { bold: false }),
		a: arrow(250, 250, 530, 250, 'muted', 3),
		aL: T(390, 225, 'oxygen handed to the body', 16, { bold: false }),
		bodyL: T(630, 90, 'coming back from the body', 17),
		t2: glass('tube', 630, 330, { fill: 0.8, liquid: DARK, liquidAlpha: 0.9 }),
		t2L: T(630, 360, 'less oxygen', 16),
		t2N: T(630, 385, 'dark red, never blue', 16, { bold: false })
	};
}

// ── Step 6: light in skin ───────────────────────────────────────────────────
function lightInSkin(): Entities {
	return {
		skin: rect(60, 140, 680, 230, { tone: 'given', fill: 0.25, width: 1.5 }),
		skinL: T(720, 165, 'skin, in section', 15, { anchor: 'end', bold: false }),
		vein: rect(430, 285, 270, 46, { tone: 'error', fill: 0.85, width: 0 }),
		veinL: T(565, 355, 'vein', 15, { bold: false }),
		r1In: arrow(150, 60, 200, 300, 'error', 3),
		r1Out: arrow(220, 300, 270, 60, 'error', 3),
		b1In: arrow(310, 60, 330, 200, 'blue', 3),
		b1Out: arrow(345, 200, 365, 60, 'blue', 3),
		r2In: arrow(470, 60, 515, 285, 'error', 3),
		b2In: arrow(600, 60, 615, 200, 'blue', 3),
		b2Out: arrow(630, 200, 645, 60, 'blue', 3),
		l1: T(240, 400, 'beside a vein: red and blue return', 16, { tone: 'ink' }),
		l2: T(580, 400, 'over a vein: much red is absorbed', 16, { tone: 'error' })
	};
}

// ── Step 7: three kinds of cell ─────────────────────────────────────────────
function threeKinds(): Entities {
	return {
		rbc: circle(150, 190, 50, { tone: 'error', filled: true }),
		rbcD: circle(150, 190, 22, { tone: 'error', dashed: true }),
		rbcT: T(150, 280, 'red cell', 18, { tone: 'error' }),
		rbcN: T(150, 305, 'carries oxygen', 15, { bold: false }),
		rbcC: T(150, 330, 'about 50 lakh per mm³', 15, { bold: false }),
		wbc: circle(400, 190, 62, { tone: 'muted', filled: true }),
		n1: circle(385, 175, 16, { tone: 'unknown', filled: true }),
		n2: circle(412, 186, 16, { tone: 'unknown', filled: true }),
		n3: circle(395, 210, 16, { tone: 'unknown', filled: true }),
		wbcT: T(400, 280, 'white cell', 18),
		wbcN: T(400, 305, 'has a nucleus; fights germs', 15, { bold: false }),
		wbcC: T(400, 330, 'about 6000–8000 per mm³', 15, { bold: false }),
		p1: circle(635, 180, 9, { tone: 'accent', filled: true }),
		p2: circle(665, 200, 7, { tone: 'accent', filled: true }),
		p3: circle(645, 215, 8, { tone: 'accent', filled: true }),
		pT: T(650, 280, 'platelets', 18, { tone: 'accent' }),
		pN: T(650, 305, 'cell fragments; start clots', 15, { bold: false }),
		pC: T(650, 330, 'about 1.5–3.5 lakh per mm³', 15, { bold: false }),
		top: T(400, 70, 'Drawn at different scales: a white cell is bigger than a red cell', 15, {
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Step 8: how much blood (slider) ─────────────────────────────────────────
function howMuch(kg: number) {
	const m = Math.max(20, Math.min(100, kg));
	const litres = Math.round(m * 0.07 * 10) / 10;
	const out: Entities = {
		bottle: rect(120, 100, 120, 280, { fill: 0, width: 2.5, tone: 'ink' }),
		blood: rect(122, 380 - (litres / 7) * 278, 116, (litres / 7) * 278 - 2, {
			tone: 'error',
			fill: 0.7,
			width: 0
		}),
		mark: T(250, 100, '7 L', 15, { anchor: 'start', bold: false, tone: 'muted' }),
		mark5: segment(240, 380 - (5 / 7) * 278, 255, 380 - (5 / 7) * 278, { width: 2, tone: 'muted' }),
		mark5L: T(262, 380 - (5 / 7) * 278, '5 L', 15, { anchor: 'start', bold: false, tone: 'muted' }),
		info: panel(
			380,
			110,
			360,
			[`body mass: ${m} kg`, `blood: about ${litres.toFixed(1)} L`, 'roughly 7 % of body mass'],
			{
				title: 'Blood in an adult body',
				size: 18,
				highlight: 1
			}
		),
		donate: T(560, 330, 'One blood donation: about 350–450 mL', 16, { bold: false })
	};
	return { scene: { entities: out }, metrics: { volume: `about ${litres.toFixed(1)} L` } };
}

function recap(): Entities {
	return {
		t: table(
			80,
			70,
			[
				['Part', 'Share', 'Job'],
				['plasma', 'about 55 %', 'carries food, salts, CO₂, wastes, hormones'],
				['red cells', 'about 45 %', 'carry oxygen with haemoglobin'],
				['white cells', 'under 1 %', 'fight infection'],
				['platelets', 'under 1 %', 'start blood clots']
			],
			{ colW: [140, 130, 370], rowH: 50, header: true, size: 16 }
		),
		line: T(400, 360, 'Your blood is always red: bright with more oxygen, dark with less', 18, {
			tone: 'error'
		})
	};
}

const lesson: LessonInput = {
	id: 'blood',
	title: 'What blood is made of (and why it is never blue)',
	summary:
		'The veins on your wrist look blue, but the blood inside is dark red. Spin blood in a tube and it splits into plasma, red cells, white cells and platelets, each with its own job.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['lungs-and-breathing'],
	metrics: [
		{ key: 'plasma', label: 'Plasma' },
		{ key: 'cells', label: 'Red cells' },
		{ key: 'colour', label: 'Blood colour' },
		{ key: 'volume', label: 'Blood in an adult' }
	],
	goals: [
		{ text: 'Name the four parts of blood and their shares', step: 2 },
		{ text: 'Describe a red blood cell and how haemoglobin carries oxygen', step: 4 },
		{ text: 'Explain why veins look blue though blood is red', step: 6 },
		{ text: 'Give the jobs of white cells and platelets', step: 7 }
	],
	steps: [
		{
			short: 'Blue veins?',
			chapter: 'problem',
			title: 'Your veins look blue. Is the blood blue?',
			body: [
				'Turn your wrist over and look at the veins under the skin. They look bluish, and many textbook pictures colour veins blue.',
				'Yet when a nurse draws blood from one of those veins, the tube fills with <b>dark red</b> blood. Did it turn red when it met the air? And what is blood made of, anyway?'
			],
			changes: [
				'+ the inside of a wrist with veins',
				'+ a tube of blood from a vein',
				'+ the question'
			],
			metrics: { plasma: '?', cells: '?', colour: '?', volume: '?' },
			scene: { entities: wrist() }
		},
		{
			short: 'Spin it',
			chapter: 'explore',
			title: 'Spin blood, and it separates',
			body: [
				'Put blood (with a chemical that stops it clotting) in a fast spinning machine, a centrifuge. The heavy parts sink. A red layer of <b>red blood cells</b> settles at the bottom, about 45 % of the blood.',
				'Above it is a thin pale band of <b>white blood cells</b> and <b>platelets</b>, under 1 %. On top floats a pale yellow liquid, the <b>plasma</b>, about 55 %.'
			],
			callout: {
				kind: 'concept',
				text: 'The share of red cells is called the haematocrit. It is roughly 40–50 % in men and 36–44 % in women; a blood test report lists it.'
			},
			changes: ['− wrist', '+ a tube of blood', '~ the tube separates into layers'],
			metrics: { plasma: 'about 55 %', cells: 'about 45 %', colour: '?', volume: '?' },
			scene: { entities: spun(1) }
		},
		{
			short: 'Plasma',
			chapter: 'explore',
			title: 'Plasma: the river everything rides in',
			body: [
				'Plasma is about <b>90–92 % water</b>. Dissolved in it are proteins (6–8 %), glucose, amino acids and salts from your food, hormones, urea on its way to the kidneys, and most of the carbon dioxide on its way to the lungs.',
				'Some plasma proteins make blood clot when you are cut; others carry fats and help hold water in the blood.'
			],
			changes: ['~ plasma layer highlighted', '+ list of what plasma carries'],
			metrics: { plasma: 'about 55 %', cells: 'about 45 %', colour: '?', volume: '?' },
			scene: {
				entities: {
					...spun(1, false),
					plL: text(318, 205, 'plasma', { size: 17, tone: 'given', anchor: 'end' }),
					list: panel(
						450,
						70,
						300,
						[
							'water: about 90–92 %',
							'proteins',
							'glucose, amino acids',
							'salts',
							'hormones',
							'urea, CO₂'
						],
						{
							title: 'In plasma',
							size: 16,
							lineH: 30
						}
					)
				}
			}
		},
		{
			short: 'Red cells',
			chapter: 'explore',
			title: 'Red cells: tiny discs packed with haemoglobin',
			body: [
				'A red blood cell (<i>erythrocyte</i> = <i>erythro</i>, red + <i>cyte</i>, cell) is a disc about 7–8 µm across, thinner in the middle than at the rim. In mammals it has <b>no nucleus</b>, leaving more room for its cargo.',
				'That cargo is <b>haemoglobin</b> (hemoglobin), an iron-containing red protein. Each red cell lives about 120 days; your bone marrow makes millions of new ones every second.'
			],
			changes: ['− tube', '+ a red cell from the front and the side', '+ scale bar'],
			metrics: { plasma: 'about 55 %', cells: 'about 45 %', colour: '?', volume: '?' },
			scene: { entities: redCell() }
		},
		{
			short: 'Haemoglobin',
			chapter: 'derive',
			title: 'Haemoglobin picks up oxygen and lets it go',
			body: [
				'In the lungs, where oxygen is plentiful, haemoglobin binds oxygen and turns <b>bright red</b>. In the body’s tissues, where cells are using oxygen up, it lets some of its oxygen go and becomes <b>dark red</b>.',
				'So blood leaving the lungs is bright red and blood returning in the veins is dark red. It is never blue, inside you or outside.'
			],
			callout: {
				kind: 'tip',
				text: 'Carbon monoxide from smoke and faulty gas heaters sticks to haemoglobin far more tightly than oxygen does, so less oxygen can be carried. That is why it is so dangerous.'
			},
			changes: [
				'− red cell drawing',
				'+ bright red blood leaving the lungs',
				'+ dark red blood returning'
			],
			metrics: {
				plasma: 'about 55 %',
				cells: 'about 45 %',
				colour: 'bright or dark red',
				volume: '?'
			},
			scene: { entities: twoReds() }
		},
		{
			short: 'Why veins look blue',
			chapter: 'insight',
			title: 'Why veins look blue: a trick of light in skin',
			body: [
				'White light holds every colour. Skin scatters blue light back from near its surface. Red light travels deeper, where the blood in a vein absorbs much of it.',
				'So <b>less red light comes back from over a vein</b> than from the skin beside it. Your brain compares the two and sees the vein as bluish. The blood is dark red all along.'
			],
			callout: {
				kind: 'warn',
				text: '“Blood in veins is blue until it touches air” is a myth. In this course, as in most diagrams, blue marks oxygen-poor blood only as a map colour. (Octopuses and crabs really do have bluish blood: they carry oxygen with a copper protein, not haemoglobin.)'
			},
			changes: ['− tubes', '+ skin in section with a vein', '+ blue and red light paths'],
			metrics: { plasma: 'about 55 %', cells: 'about 45 %', colour: 'always red', volume: '?' },
			scene: { entities: lightInSkin() }
		},
		{
			short: 'White cells, platelets',
			chapter: 'explore',
			title: 'White cells defend; platelets plug leaks',
			body: [
				'<b>White blood cells</b> (<i>leucocytes</i>) have a nucleus and no haemoglobin. Some swallow germs whole; others make antibodies. There is roughly one for every 700 red cells, and more during an infection.',
				'<b>Platelets</b> are tiny fragments of larger cells. At a cut they stick together and set off <b>clotting</b>, which seals the wound.'
			],
			callout: {
				kind: 'concept',
				text: 'A blood test (complete blood count) counts each of these. Lakh is 1,00,000, so 50 lakh is 5 million.'
			},
			changes: ['− skin', '+ red cell, white cell and platelets with counts'],
			metrics: { plasma: 'about 55 %', cells: 'about 45 %', colour: 'always red', volume: '?' },
			scene: { entities: threeKinds() }
		},
		{
			short: 'How much blood?',
			chapter: 'explore',
			title: 'About 5 litres in an adult',
			body: [
				'Drag the slider to change body mass. In adults, blood is roughly <b>7 % of body mass</b>: about <b>5 litres</b> for a 70 kg person, as much as five 1-litre water bottles.',
				'This is a rough rule. It varies with sex, fitness and body fat, and children have a little more per kilogram.'
			],
			callout: {
				kind: 'tip',
				text: 'A healthy adult donor gives about 350–450 mL, less than a tenth of their blood. The plasma is replaced within a day or two, the red cells over a few weeks.'
			},
			changes: ['− cells', '+ a bottle of blood', '+ slider: body mass'],
			metrics: howMuch(70).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'kg', label: 'Body mass (kg)', min: 40, max: 100, step: 5, value: 70 }]
			},
			scene: howMuch(70).scene,
			live: (v) => howMuch(Number(v.kg) || 70)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Blood = <b>plasma</b> (about 55 %) + <b>red cells</b> (about 45 %) + <b>white cells</b> and <b>platelets</b> (under 1 %).</li><li>Red cells: discs with no nucleus, full of <b>haemoglobin</b>, which carries oxygen.</li><li>Your blood is bright red with lots of oxygen and dark red with less. It is never blue; veins look blue because of how skin handles light.</li><li>White cells fight infection; platelets start clots.</li><li>An adult has about 5 litres of blood.</li></ul>',
				'Exam words: plasma, erythrocyte, haemoglobin, leucocyte, platelets, clotting.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the heart. Why does it have a left side and a right side that never mix?'
			},
			changes: ['− bottle', '+ summary table'],
			metrics: {
				plasma: 'about 55 %',
				cells: 'about 45 %',
				colour: 'always red',
				volume: 'about 5 L'
			},
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A nurse fills a tube from a vein in your arm. What colour is the blood before it touches any air?',
			choices: [
				{ text: 'Blue' },
				{ text: 'Purple' },
				{ text: 'Dark red', correct: true },
				{ text: 'Bright red' }
			],
			explain:
				'Blood in veins carries less oxygen, so its haemoglobin is dark red; the sealed tube shows that colour before any air reaches it.'
		},
		{
			kind: 'choice',
			question: 'Why can a mammal’s red blood cell not divide to make new red cells?',
			choices: [
				{ text: 'It has no nucleus', correct: true },
				{ text: 'It is too small' },
				{ text: 'It is full of oxygen' }
			],
			explain:
				'Mature mammalian red cells lose their nucleus, so new ones must be made in the bone marrow.'
		},
		{
			kind: 'choice',
			question: 'A person’s blood test shows very few platelets. What problem would you expect?',
			choices: [
				{ text: 'Getting short of oxygen' },
				{ text: 'Catching infections more easily' },
				{ text: 'Bleeding and bruising easily', correct: true },
				{ text: 'Blood turning blue' }
			],
			explain:
				'Platelets start clots, so with too few of them cuts and bruises keep bleeding longer.'
		},
		{
			kind: 'number',
			question:
				'Using the rough rule that blood is 7 % of body mass, how many litres of blood does a 60 kg adult have?',
			answer: 4.2,
			tolerance: 0.3,
			unit: 'L',
			explain: 'By the rough rule, $0.07 \\times 60 = 4.2$, so roughly 4 litres of blood.'
		}
	]
};

export default lesson;
