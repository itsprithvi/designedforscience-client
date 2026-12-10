import type { Entity } from '@dfs/engine';
import { animal, cell, lungs, organelle } from '@dfs/kit-bio-2d';
import { glass } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 02, `why-we-breathe`.
 * Air breathed in: about 21 % oxygen, about 0.04 % carbon dioxide; air
 * breathed out: about 16 % oxygen, about 4 % carbon dioxide (school-text
 * values; they vary with the breath). Fat lost leaves mostly as CO₂
 * (Meerman & Brown, BMJ 2014: about 84 % breathed out as CO₂, the rest as
 * water). Blood lactate is back near resting within about an hour of hard
 * exercise; next-day soreness (DOMS) peaks one to three days later.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

// ── Step 1: in and out ──────────────────────────────────────────────────────
function inAndOut(ask: boolean): Entities {
	const out: Entities = {
		person: animal(400, 250, 'human', { s: 1.5 }),
		inA: arrow(150, 190, 300, 190, 'muted'),
		inL: T(225, 160, 'air in', 18),
		inN: T(225, 225, 'CO₂ about 0.04 %', 16, { bold: false }),
		outA: arrow(500, 250, 650, 250, 'muted'),
		outL: T(575, 220, 'air out', 18),
		outN: T(575, 285, 'CO₂ about 4 %', 16, { tone: 'accent' })
	};
	if (ask) {
		out.q = T(400, 60, 'About 100 times more carbon dioxide comes out. From where?', 18);
		out.qm = T(700, 250, '?', 44, { tone: 'unknown' });
	}
	return out;
}

// ── Step 2: carbon from food ────────────────────────────────────────────────
function fromFood(): Entities {
	return {
		mango: counter(90, 150, { style: 'mango', r: 26 }),
		banana: counter(160, 150, { style: 'banana', r: 26 }),
		samosa: counter(125, 215, { style: 'samosa', r: 26 }),
		foodL: T(125, 270, 'food', 18),
		a1: arrow(200, 185, 280, 185, 'given'),
		gut: T(345, 150, 'digestion', 16, { bold: false }),
		glu: T(345, 185, 'glucose', 20, { tone: 'given' }),
		gluF: T(345, 218, 'C₆H₁₂O₆', 16, { tone: 'given', bold: false }),
		a2: arrow(410, 185, 500, 185, 'error'),
		blood: T(455, 155, 'blood', 16, { bold: false }),
		c0: cell(560, 150, 'animal', { s: 0.22, detail: 'simple' }),
		c1: cell(660, 150, 'animal', { s: 0.22, detail: 'simple' }),
		c2: cell(610, 225, 'animal', { s: 0.22, detail: 'simple' }),
		c3: cell(710, 225, 'animal', { s: 0.22, detail: 'simple' }),
		cellsL: T(635, 290, 'every cell', 18),
		note: T(400, 370, 'Starch, sugars, fats and proteins are all built on carbon.', 17)
	};
}

// ── Step 3: respiration in a cell ───────────────────────────────────────────
function inACell(): Entities {
	return {
		c: cell(400, 225, 'animal', {
			s: 0.9,
			detail: 'simple',
			highlight: 'mitochondria'
		}),
		mitoL: T(400, 380, 'Most of it happens in the mitochondria (highlighted)', 16, {
			tone: 'accent'
		}),
		inG: arrow(90, 170, 235, 190, 'given'),
		inGL: T(90, 145, 'glucose', 17, { tone: 'given', anchor: 'start' }),
		inO: arrow(90, 280, 235, 260, 'error'),
		inOL: T(90, 305, 'oxygen', 17, { tone: 'error', anchor: 'start' }),
		outC: arrow(565, 175, 700, 140, 'muted'),
		outCL: T(710, 115, 'carbon dioxide', 17, { anchor: 'end' }),
		outW: arrow(565, 225, 700, 225, 'blue'),
		outWL: T(705, 200, 'water', 17, { tone: 'blue', anchor: 'end' }),
		outE: arrow(565, 275, 700, 310, 'accent'),
		outEL: T(710, 335, 'energy', 17, { tone: 'accent', anchor: 'end' })
	};
}

// ── Step 4: two words ───────────────────────────────────────────────────────
function twoWords(): Entities {
	return {
		lg: lungs(200, 230, { s: 0.5, breath: 1 }),
		lgT: T(200, 50, 'Breathing', 22),
		lgD: T(200, 380, 'moving air in and out', 16, { bold: false }),
		lgW: T(200, 405, 'done by the chest and lungs', 16, { bold: false }),
		mt: organelle(590, 220, 'mitochondrion', { s: 0.7 }),
		mtT: T(590, 50, 'Respiration', 22, { tone: 'accent' }),
		mtD: T(590, 380, 'releasing energy from food', 16, { bold: false }),
		mtW: T(590, 405, 'done inside every cell', 16, { bold: false }),
		div: segment(400, 70, 400, 400, { width: 1.5, dashed: true, tone: 'muted' })
	};
}

// ── Step 5: limewater ───────────────────────────────────────────────────────
function limewater(): Entities {
	return {
		t1: glass('tube', 250, 330, { fill: 0.6, liquid: 'blue', liquidAlpha: 0.12, bubbles: 5 }),
		p1: segment(250, 150, 250, 300, { width: 3, tone: 'muted' }),
		l1: T(250, 360, 'air from a pump', 17),
		r1: T(250, 390, 'stays clear for longer', 16, { bold: false }),
		t2: glass('tube', 550, 330, {
			fill: 0.6,
			liquid: 'muted',
			liquidAlpha: 0.65,
			bubbles: 5
		}),
		p2: segment(550, 150, 550, 300, { width: 3, tone: 'muted' }),
		l2: T(550, 360, 'your breath', 17),
		r2: T(550, 390, 'turns milky quickly', 16, { bold: false, tone: 'accent' }),
		top: T(400, 80, 'Limewater turns milky when carbon dioxide bubbles through it', 17)
	};
}

// ── Step 6: rest or sprint (toggle) ─────────────────────────────────────────
function restOrSprint(mode: string) {
	const sprint = mode === 'sprint';
	const lines = sprint
		? ['glucose → lactic acid', '+ a little energy', 'no oxygen needed', 'no CO₂ made in muscle']
		: [
				'glucose + oxygen',
				'→ carbon dioxide + water',
				'+ much more energy',
				'needs a steady oxygen supply'
			];
	return {
		scene: {
			entities: {
				runner: animal(150, 210, 'human', { s: 1.3, tone: sprint ? 'error' : 'given' }),
				runL: T(150, 345, sprint ? 'all-out sprint' : 'walking or resting', 18),
				c: cell(330, 210, 'animal', { s: 0.32, detail: 'simple' }),
				cL: T(330, 290, 'muscle cell', 16, { bold: false }),
				box: panel(440, 120, 320, lines, {
					title: sprint ? 'Without enough oxygen (anaerobic)' : 'With oxygen (aerobic)',
					size: 17,
					highlight: sprint ? 1 : 2
				})
			} as Entities
		},
		metrics: { source: 'your food', energy: sprint ? 'a little' : 'a lot' }
	};
}

// ── Step 7: soreness timeline ───────────────────────────────────────────────
const X0 = 110;
const DAY = 190; // px per day
const Y0 = 340;
function soreness(): Entities {
	// Lactic acid: a spike at the run, back near resting within about an hour.
	const lac = [
		X0,
		Y0 - 20,
		X0 + 6,
		Y0 - 190,
		X0 + 14,
		Y0 - 60,
		X0 + 24,
		Y0 - 24,
		X0 + 3 * DAY,
		Y0 - 20
	];
	// Soreness: rises over the first day, peaks between day 1 and 2, fades by day 3.
	const sore: number[] = [];
	for (let i = 0; i <= 30; i++) {
		const d = (i / 30) * 3;
		const h = 170 * Math.exp(-((d - 1.4) ** 2) / 0.45) * Math.min(1, d * 1.5);
		sore.push(X0 + d * DAY, Y0 - 20 - h);
	}
	return {
		axis: segment(X0, Y0, X0 + 3 * DAY + 20, Y0, { arrow: 'end', width: 2 }),
		d0: T(X0, Y0 + 25, 'run', 15, { bold: false }),
		d1: T(X0 + DAY, Y0 + 25, 'day 1', 15, { bold: false }),
		d2: T(X0 + 2 * DAY, Y0 + 25, 'day 2', 15, { bold: false }),
		d3: T(X0 + 3 * DAY, Y0 + 25, 'day 3', 15, { bold: false }),
		lac: polygon(lac, { open: true, tone: 'given', width: 3 }),
		lacL: T(X0 + 30, 140, 'lactic acid: gone in about an hour', 16, {
			tone: 'given',
			anchor: 'start'
		}),
		sore: polygon(sore, { open: true, tone: 'error', width: 3 }),
		soreL: T(X0 + 1.4 * DAY + 100, 140, 'soreness', 17, { tone: 'error', anchor: 'start' }),
		why: T(400, 400, 'Soreness comes from tiny damage in the muscle fibres, and its repair.', 16)
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		sum: table(
			60,
			70,
			[
				['Word', 'What it means', 'Where'],
				['breathing', 'moving air in and out', 'chest and lungs'],
				['aerobic respiration', 'glucose + oxygen → CO₂ + water + energy', 'nearly every cell'],
				['anaerobic respiration', 'glucose → lactic acid + a little energy', 'muscle, short bursts']
			],
			{ colW: [190, 330, 160], rowH: 52, header: true, size: 16 }
		),
		line: T(400, 330, 'The carbon you breathe out was in your food.', 19, { tone: 'accent' })
	};
}

const lesson: LessonInput = {
	id: 'why-we-breathe',
	title: 'Where does the CO₂ you breathe out come from?',
	summary:
		'You breathe in almost no carbon dioxide, yet you breathe out plenty. The carbon was in your lunch: every cell releases energy from food and makes CO₂ as waste.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['what-food-is-for'],
	metrics: [
		{ key: 'inhaled', label: 'CO₂ in air breathed in' },
		{ key: 'exhaled', label: 'CO₂ in air breathed out' },
		{ key: 'source', label: 'The carbon comes from' },
		{ key: 'energy', label: 'Energy from each glucose' }
	],
	goals: [
		{ text: 'Trace the carbon in breathed-out CO₂ back to food', step: 2 },
		{ text: 'Write the word equation for aerobic respiration', step: 3 },
		{ text: 'Tell breathing apart from respiration', step: 4 },
		{ text: 'Explain anaerobic respiration in muscle, and what lactic acid does not do', step: 6 }
	],
	steps: [
		{
			short: 'Carbon from where?',
			chapter: 'problem',
			title: 'You breathe out carbon you never breathed in',
			body: [
				'The air you breathe in is about 21 % oxygen and only about 0.04 % carbon dioxide. The air you breathe out has about 4 % carbon dioxide: roughly <b>100 times more</b>.',
				'Oxygen has no carbon in it. So the carbon atoms in all that carbon dioxide did not come in through your nose. Where were they?'
			],
			callout: {
				kind: 'concept',
				text: 'Carbon dioxide, $\\ce{CO2}$, is one carbon atom joined to two oxygen atoms. Each one you breathe out carries a carbon atom that was somewhere inside you.'
			},
			changes: ['+ a person breathing', '+ air in and air out, with their CO₂', '+ the question'],
			metrics: { inhaled: 'about 0.04 %', exhaled: 'about 4 %', source: '?', energy: '?' },
			scene: { entities: inAndOut(true) }
		},
		{
			short: 'It was in your food',
			chapter: 'explore',
			title: 'The carbon came in through your mouth, as food',
			body: [
				'Rice, roti, mango, dal and samosa are built from carbon compounds: starch, sugars, fats and proteins. Digestion breaks starch down into a small sugar called <b>glucose</b>, $\\ce{C6H12O6}$: six carbon atoms in every molecule.',
				'Your blood carries glucose to every cell in your body. That is where the carbon is headed next.'
			],
			changes: ['− the person', '+ food → glucose → blood → cells'],
			metrics: { inhaled: 'about 0.04 %', exhaled: 'about 4 %', source: 'your food', energy: '?' },
			scene: { entities: fromFood() }
		},
		{
			short: 'Your cells do it',
			chapter: 'derive',
			title: 'Your cells take food apart with oxygen',
			body: [
				'Inside almost every cell (mature red blood cells, with no mitochondria, are the exception), glucose reacts with oxygen in many small steps. The steps release the energy stored in the food, and the carbon leaves as carbon dioxide. Most of this happens in tiny bean-shaped parts of the cell called <b>mitochondria</b>.',
				'$\\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O}$, releasing energy. This is <b>aerobic respiration</b> (aerobic: using oxygen). The CO₂ passes into your blood, and your lungs breathe it out.'
			],
			callout: {
				kind: 'insight',
				text: 'The six carbon atoms in each glucose come out as six molecules of carbon dioxide. The carbon you breathe out is the carbon you ate.'
			},
			changes: [
				'− food chain',
				'+ one cell, mitochondria highlighted',
				'+ arrows in: glucose, oxygen',
				'+ arrows out: CO₂, water, energy'
			],
			metrics: {
				inhaled: 'about 0.04 %',
				exhaled: 'about 4 %',
				source: 'your food',
				energy: 'a lot'
			},
			scene: { entities: inACell() }
		},
		{
			short: 'Breathing ≠ respiring',
			chapter: 'insight',
			title: 'Breathing and respiration are two different jobs',
			body: [
				'<b>Breathing</b> is moving air into and out of the lungs. It is a job for the chest. <b>Respiration</b> is the chemistry that releases energy from food. It happens in every living cell: in your toes, your brain and your skin.',
				'Breathing serves respiration. It brings the oxygen in and carries the carbon dioxide away.'
			],
			callout: {
				kind: 'warn',
				text: 'In everyday speech “respiration” often means breathing. In biology it means the energy-releasing reaction inside cells. When you hold your breath, your cells keep respiring.'
			},
			changes: ['− the cell', '+ lungs: breathing', '+ a mitochondrion: respiration'],
			metrics: {
				inhaled: 'about 0.04 %',
				exhaled: 'about 4 %',
				source: 'your food',
				energy: 'a lot'
			},
			scene: { entities: twoWords() }
		},
		{
			short: 'How do we know?',
			chapter: 'prove',
			title: 'Limewater shows the extra carbon dioxide',
			body: [
				'Limewater is a clear solution of calcium hydroxide. Carbon dioxide turns it milky, because it forms tiny specks of chalk (calcium carbonate).',
				'Bubble air from a pump through one tube and breathe out gently through another. <b>Your breath turns the limewater milky much faster</b>, because it carries far more carbon dioxide than the air around you.'
			],
			callout: {
				kind: 'tip',
				text: 'Where does weight go when you lose fat? Mostly out of your mouth. Researchers worked out in 2014 that about 84 % of the mass of burned fat leaves as carbon dioxide you breathe out; the rest leaves as water.'
			},
			changes: [
				'− lungs and mitochondrion',
				'+ two tubes of limewater',
				'~ the breath tube turns milky'
			],
			metrics: {
				inhaled: 'about 0.04 %',
				exhaled: 'about 4 %',
				source: 'your food',
				energy: 'a lot'
			},
			scene: { entities: limewater() }
		},
		{
			short: 'Short of oxygen',
			chapter: 'explore',
			title: 'When a sprint outruns your oxygen',
			body: [
				'Switch between resting and sprinting. In an all-out sprint, your blood cannot bring oxygen to the leg muscles fast enough. The muscle cells keep going for a short while by splitting glucose <b>without oxygen</b>.',
				'This is <b>anaerobic respiration</b> (an-: without). In muscle it makes <b>lactic acid</b>, and far less energy from each glucose than aerobic respiration. That is why nobody can sprint for long.'
			],
			callout: {
				kind: 'concept',
				text: 'Yeast does its own version without oxygen and makes alcohol and carbon dioxide instead. That carbon dioxide is what makes bread dough rise.'
			},
			changes: ['− limewater', '+ a runner and a muscle cell', '+ switch: resting or sprinting'],
			metrics: restOrSprint('rest').metrics,
			interact: {
				kind: 'toggle',
				key: 'mode',
				label: 'Activity',
				value: 'rest',
				options: [
					{ value: 'rest', label: 'Resting' },
					{ value: 'sprint', label: 'Sprinting' }
				]
			},
			scene: restOrSprint('rest').scene,
			live: (v) => restOrSprint(String(v.mode))
		},
		{
			short: 'Sore next day?',
			chapter: 'insight',
			title: 'Lactic acid does not cause next-day soreness',
			body: [
				'After a sprint you keep breathing hard for a while. The extra oxygen helps your body deal with the lactic acid, in the muscles, heart and liver, and <b>blood levels are back near normal within about an hour</b>.',
				'Yet the soreness after a new workout peaks one to three days later. By then the lactic acid is long gone. That soreness comes from <b>tiny damage in the muscle fibres</b> and the repair that follows.'
			],
			callout: {
				kind: 'warn',
				text: '“Lactic acid makes you sore the next day” is a myth. It can add to the burning feeling during hard effort, but it is cleared long before next-day soreness starts.'
			},
			changes: [
				'− runner and panel',
				'+ a three-day timeline',
				'+ lactic acid line and soreness line'
			],
			metrics: {
				inhaled: 'about 0.04 %',
				exhaled: 'about 4 %',
				source: 'your food',
				energy: 'a little'
			},
			scene: { entities: soreness() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The carbon in the CO₂ you breathe out comes from <b>food</b>, carried to your cells as glucose.</li><li><b>Aerobic respiration</b> in nearly every cell: glucose + oxygen → carbon dioxide + water, releasing energy. Most of it happens in mitochondria.</li><li><b>Breathing</b> moves air; <b>respiration</b> releases energy. They are different.</li><li>Short of oxygen, muscle uses <b>anaerobic respiration</b>: glucose → lactic acid, with much less energy.</li><li>Lactic acid is cleared within about an hour; it is not the cause of next-day soreness.</li></ul>',
				'Exam words: respiration, aerobic, anaerobic, mitochondria, glucose, lactic acid, limewater test.'
			],
			callout: {
				kind: 'next',
				text: 'Next: your lungs have no muscles of their own. So how do they fill with air?'
			},
			changes: ['− timeline', '+ summary table'],
			metrics: {
				inhaled: 'about 0.04 %',
				exhaled: 'about 4 %',
				source: 'your food',
				energy: 'a lot (aerobic)'
			},
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A cow eats only grass, yet it breathes out lots of carbon dioxide. Where did the carbon come from?',
			choices: [
				{ text: 'From the carbon dioxide in the air it breathed in' },
				{ text: 'From the grass it ate', correct: true },
				{ text: 'Its lungs make carbon out of oxygen' },
				{ text: 'From the water it drank' }
			],
			explain:
				'Grass is built from carbon compounds; the cow’s cells take them apart in respiration and release the carbon as CO₂.'
		},
		{
			kind: 'choice',
			question: 'You hold your breath for 20 seconds. What happens in your cells?',
			choices: [
				{ text: 'Respiration stops until you breathe again' },
				{ text: 'Only lung cells keep respiring' },
				{ text: 'They keep respiring, using oxygen already in the blood', correct: true }
			],
			explain:
				'Respiration is chemistry inside every cell; breathing only refills the oxygen, and the blood holds enough for a short pause.'
		},
		{
			kind: 'choice',
			question: 'Two days after your first long trek, your thighs ache. What is the main cause?',
			choices: [
				{ text: 'Lactic acid still trapped in the muscles' },
				{ text: 'The muscles still lack oxygen' },
				{ text: 'The muscles have stopped respiring' },
				{ text: 'Tiny damage in the muscle fibres, and its repair', correct: true }
			],
			explain:
				'Lactic acid is cleared within about an hour of exercise; delayed soreness comes from small injuries to muscle fibres and the repair that follows.'
		},
		{
			kind: 'number',
			question:
				'A calm breath out is about 500 mL of air, and about 4 % of it is carbon dioxide. How many millilitres of CO₂ is that?',
			answer: 20,
			unit: 'mL',
			explain: '4 % of 500 mL is $0.04 \\times 500 = 20$ mL of carbon dioxide in each calm breath.'
		}
	]
};

export default lesson;
