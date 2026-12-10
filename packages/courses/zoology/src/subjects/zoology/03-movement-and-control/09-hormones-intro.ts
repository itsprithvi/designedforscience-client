import type { Entity, Tone } from '@dfs/engine';
import { bodyOutline } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	panel,
	plot,
	polygon,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 03, `hormones-intro`.
 * Glands are drawn on the kit's bodyOutline (s = 1 at x 170: its local
 * (0, 0) is scene (170, 225); body's right on the viewer's left) as small
 * polygons: pituitary under the brain, thyroid in the neck, adrenals on top
 * of the kidneys, pancreas between them. The kit has no glands.
 *
 * Facts: fasting blood glucose typically about 70–100 mg/dL (≈ 3.9–5.6
 * mmol/L; 100 mg/dL ≈ 5.6 mmol/L); diabetes is diagnosed from 126 mg/dL
 * (7.0 mmol/L) fasting (WHO/ADA). ICMR-INDIAB (2023): about 101 million
 * people in India have diabetes. The glucose curves in steps 6–7 are
 * illustrative shapes, not one person's data.
 */

type Entities = Record<string, Entity>;
type Gland = 'pituitary' | 'thyroid' | 'adrenal' | 'pancreas';

const BX = 170;
const BY = 225;
const P = (pts: number[]) => pts.map((v, i) => (i % 2 ? BY + v : BX + v));

function oval(cx: number, cy: number, rx: number, ry: number, n = 24): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

const lead = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { tone: 'muted', width: 1.2 });

const GLAND_INFO: Record<Gland, { name: string; does: string; to: [number, number]; ly: number }> =
	{
		pituitary: {
			name: 'pituitary',
			does: 'growth; controls other glands',
			to: [BX + 4, BY - 165],
			ly: 70
		},
		thyroid: {
			name: 'thyroid',
			does: 'thyroxine: sets your pace (needs iodine)',
			to: [BX + 10, BY - 146],
			ly: 140
		},
		adrenal: {
			name: 'adrenal glands',
			does: 'adrenaline: fight or flight',
			to: [BX + 28, BY - 46],
			ly: 210
		},
		pancreas: {
			name: 'pancreas',
			does: 'insulin: lowers blood sugar',
			to: [BX + 26, BY - 31],
			ly: 280
		}
	};

function body(
	o: { glands?: Gland[]; hi?: Gland[]; labels?: Gland[]; rush?: boolean } = {}
): Entities {
	const g = new Set(o.glands ?? []);
	const t = (k: Gland): Tone => (o.hi?.includes(k) ? 'accent' : 'unknown');
	const out: Entities = {
		body: bodyOutline(BX, BY, { show: ['body', 'brain', 'kidneys'] })
	};
	if (g.has('pituitary'))
		out.pit = polygon(oval(BX, BY - 163, 4, 4, 12), {
			tone: t('pituitary'),
			fill: 0.9,
			width: 1.5
		});
	if (g.has('thyroid'))
		out.thy = polygon(P([-10, -150, -3, -144, 3, -144, 10, -150, 10, -140, -10, -140]), {
			tone: t('thyroid'),
			fill: 0.8,
			width: 1.5
		});
	if (g.has('adrenal')) {
		out.adrL = polygon(P([-30, -41, -22, -50, -16, -41]), {
			tone: t('adrenal'),
			fill: 0.9,
			width: 1.5
		});
		out.adrR = polygon(P([16, -41, 22, -50, 30, -41]), {
			tone: t('adrenal'),
			fill: 0.9,
			width: 1.5
		});
	}
	if (g.has('pancreas'))
		out.pan = polygon(P([-10, -33, 24, -36, 28, -30, -8, -27]), {
			tone: t('pancreas'),
			fill: 0.8,
			width: 1.5
		});
	for (const k of o.labels ?? []) {
		const info = GLAND_INFO[k];
		out[`l_${k}`] = text(330, info.ly, info.name, { size: 17, anchor: 'start', tone: t(k) });
		out[`d_${k}`] = text(330, info.ly + 24, info.does, { size: 15, anchor: 'start', bold: false });
		out[`ll_${k}`] = lead(326, info.ly, info.to[0], info.to[1]);
	}
	if (o.rush)
		[
			[-40, -110],
			[40, -100],
			[-30, -10],
			[30, 0],
			[-60, -70],
			[60, -60],
			[-20, 80],
			[20, 120],
			[0, -120]
		].forEach(([x, y], i) => {
			out[`ad${i}`] = circle(BX + x!, BY + y!, 5, { tone: 'accent', filled: true });
		});
	return out;
}

// ── Step 1 ────────────────────────────────────────────────────────────────
function heartShape(cx: number, cy: number, r: number): number[] {
	const out: number[] = [];
	for (let i = 0; i < 40; i++) {
		const t = (i / 40) * Math.PI * 2;
		const x = 16 * Math.sin(t) ** 3;
		const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
		out.push(cx + (x * r) / 16, cy - (y * r) / 16);
	}
	return out;
}

function exam(): Entities {
	return {
		desk: polygon([60, 300, 380, 300, 380, 318, 60, 318], { tone: 'muted', fill: 0.4, width: 1.5 }),
		paper: polygon([150, 286, 290, 286, 300, 298, 140, 298], {
			tone: 'ink',
			fill: 0.05,
			width: 1.5
		}),
		paperT: text(220, 260, 'exam paper', { size: 15, tone: 'muted', bold: false }),
		still: text(220, 360, 'sitting perfectly still', { size: 17 }),
		heart: polygon(heartShape(560, 170, 70), { tone: 'error', fill: 0.4, width: 2.5 }),
		h1: text(560, 290, 'heart pounding', { size: 17, tone: 'error' }),
		h2: text(560, 316, 'sweaty palms, dry mouth', { size: 16, bold: false }),
		h3: text(560, 340, '“butterflies” in the stomach', { size: 16, bold: false }),
		q: text(400, 410, 'what tells your whole body at once?', { size: 18, tone: 'unknown' })
	};
}

// ── Step 2: how a hormone travels ─────────────────────────────────────────
function travel(): Entities {
	const out: Entities = {
		gland: polygon(oval(100, 150, 55, 45), { tone: 'unknown', fill: 0.3, width: 2 }),
		glandT: text(100, 82, 'gland', { size: 17, tone: 'unknown' }),
		vessel: polygon([60, 225, 760, 225, 760, 275, 60, 275], {
			tone: 'error',
			fill: 0.15,
			width: 2
		}),
		vesselT: text(410, 300, 'bloodstream: reaches every organ', { size: 16, tone: 'error' }),
		drip: segment(100, 196, 100, 232, { arrow: 'end', width: 3, tone: 'accent' }),
		yes: polygon(oval(460, 140, 60, 45), { tone: 'result', fill: 0.25, width: 2 }),
		yesR1: polygon([430, 182, 442, 182, 442, 192, 430, 192], {
			tone: 'accent',
			fill: 0.8,
			width: 1
		}),
		yesR2: polygon([478, 182, 490, 182, 490, 192, 478, 192], {
			tone: 'accent',
			fill: 0.8,
			width: 1
		}),
		yesT: text(460, 70, 'target cell: has receptors', { size: 16, tone: 'result' }),
		yesT2: text(460, 140, 'responds', { size: 16, tone: 'result' }),
		no: polygon(oval(670, 140, 60, 45), { tone: 'muted', fill: 0.15, width: 2 }),
		noT: text(670, 70, 'no receptors', { size: 16, tone: 'muted' }),
		noT2: text(670, 140, 'ignores it', { size: 16, tone: 'muted' }),
		key: text(410, 380, 'one hormone, many organs: only those with the right receptor react', {
			size: 16,
			bold: false
		})
	};
	for (let i = 0; i < 9; i++)
		out[`h${i}`] = circle(140 + i * 70, 250, 7, { tone: 'accent', filled: true });
	return out;
}

// ── Step 3: calm or alarmed ───────────────────────────────────────────────
function alarm(on: boolean) {
	return {
		scene: {
			entities: {
				...body({ glands: ['adrenal'], hi: ['adrenal'], labels: ['adrenal'], rush: on }),
				state: text(
					560,
					380,
					on ? 'alarm: adrenaline floods the blood' : 'calm: very little adrenaline',
					{
						size: 17,
						tone: on ? 'accent' : 'muted'
					}
				)
			}
		},
		metrics: {
			heart: on ? 'over 100 per minute' : 'about 70 per minute',
			glucose: on ? 'rising' : 'steady'
		}
	};
}

// ── Step 4: fight or flight ───────────────────────────────────────────────
function fightFlight(): Entities {
	return {
		...body({ glands: ['adrenal'], hi: ['adrenal'], rush: true }),
		fx: panel(
			320,
			60,
			450,
			[
				'Heart beats faster and harder',
				'Airways widen, breathing speeds up',
				'Liver releases sugar into the blood',
				'Blood diverted to muscles, from the gut',
				'Pupils widen',
				'Digestion slows: “butterflies”'
			],
			{ title: 'Adrenaline, in seconds', size: 16 }
		),
		why: text(545, 375, 'ready to fight or run', { size: 17, tone: 'accent' })
	};
}

// ── Steps 6–7: blood sugar ────────────────────────────────────────────────
const G: Frame = { x: 110, y: 80, w: 560, h: 270, xmin: 0, xmax: 4, ymin: 0, ymax: 250 };
const bump = (t: number, base: number, peak: number, at: number, width: number) =>
	base + (peak - base) * Math.exp(-(((t - at) / width) ** 2));
const normal = (t: number) => bump(t, 90, 140, 0.8, 0.5);
const diabetic = (t: number) => bump(t, 150, 250, 1.3, 0.9);

function sugar(withDiabetes: boolean): Entities {
	const out: Entities = {
		ax: axes(G, {
			xstep: 1,
			ystep: 50,
			xlabel: 'hours after a meal',
			ylabel: 'blood sugar (mg/dL)'
		}),
		meal: segment(G.x, 395, G.x, 360, { arrow: 'end', width: 2.5, tone: 'given' }),
		mealT: text(G.x + 8, 408, 'meal', { size: 15, tone: 'given', anchor: 'start' }),
		norm: plot(G, sample(normal), { tone: 'result', width: 3.5 }),
		normT: text(420, 284, 'with insulin working', { size: 16, tone: 'result', anchor: 'start' })
	};
	if (!withDiabetes)
		out.ins = text(470, 222, 'insulin brings it back down', {
			size: 15,
			tone: 'result',
			anchor: 'start'
		});
	if (withDiabetes) {
		out.dia = plot(G, sample(diabetic), { tone: 'error', width: 3.5, dashed: true });
		out.diaT = text(560, 92, 'diabetes', { size: 16, tone: 'error' });
	}
	return out;
}

function sample(fn: (t: number) => number): number[] {
	const out: number[] = [];
	for (let i = 0; i <= 64; i++) {
		const t = (4 * i) / 64;
		out.push(t, fn(t));
	}
	return out;
}

// ── Step 8: nerves vs hormones ────────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			50,
			70,
			[
				['', 'Nerves', 'Hormones'],
				['Message', 'electrical impulses', 'chemicals in the blood'],
				['Speed', 'thousandths of a second', 'seconds to hours'],
				['Reaches', 'one muscle or gland', 'every cell with a receptor'],
				['Lasts', 'a moment', 'minutes, days, years'],
				['Example', 'hand off a hot pan', 'growing taller']
			],
			{ colW: [150, 280, 280], rowH: 50, size: 16 }
		)
	};
}

const ALL: Gland[] = ['pituitary', 'thyroid', 'adrenal', 'pancreas'];

const lesson: LessonInput = {
	id: 'hormones-intro',
	title: 'Hormones: why your heart pounds before an exam',
	summary:
		'You sit perfectly still before an exam, yet your heart races and your palms sweat. Meet hormones, the body’s chemical messages: adrenaline for emergencies, insulin for blood sugar, and how they differ from nerves.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['nerves-and-signals'],
	metrics: [
		{ key: 'heart', label: 'Heart rate' },
		{ key: 'glucose', label: 'Blood sugar' }
	],
	goals: [
		{ text: 'Define a hormone, a gland and a target organ', step: 2 },
		{ text: 'Describe the fight-or-flight effects of adrenaline', step: 4 },
		{ text: 'Name the main glands and one hormone of each', step: 5 },
		{ text: 'Explain how insulin controls blood sugar, and what goes wrong in diabetes', step: 7 },
		{ text: 'Compare nervous and hormonal control', step: 8 }
	],
	steps: [
		{
			short: 'Exam nerves',
			chapter: 'problem',
			title: 'You are sitting still. So why is your heart racing?',
			body: [
				'The exam paper lands on your desk. You have not moved a muscle, yet your heart pounds, your palms are damp, your mouth is dry and your stomach flutters.',
				'Many organs changed at once, all over your body, and they stayed changed for minutes. A single nerve could not do that. <b>What is carrying the message?</b>'
			],
			changes: ['+ an exam desk', '+ a pounding heart and the other signs', '+ the question'],
			metrics: { heart: '?', glucose: '?' },
			scene: { entities: exam() }
		},
		{
			short: 'Chemical mail',
			chapter: 'explore',
			title: 'Messages sent by blood',
			body: [
				'Some organs, called <b>glands</b>, make chemical messengers and release them straight into the blood. These messengers are <b>hormones</b> (Greek for “set in motion”). Glands that do this are the <b>endocrine glands</b>.',
				'The blood carries a hormone everywhere, but only cells with the matching <b>receptor</b> respond. These are its <b>target</b> cells. It is like a broadcast that only some radios are tuned to.'
			],
			changes: [
				'− desk and heart',
				'+ a gland, the bloodstream, hormone molecules',
				'+ a target cell and a cell that ignores the hormone'
			],
			metrics: { heart: '?', glucose: '?' },
			scene: { entities: travel() }
		},
		{
			short: 'Adrenaline',
			chapter: 'explore',
			title: 'The emergency hormone',
			body: [
				'On top of each kidney sits a small gland, the <b>adrenal gland</b> (<i>ad</i>, beside + <i>renal</i>, kidney). When you are frightened, excited or under pressure, your nerves signal it to release <b>adrenaline</b> (also called epinephrine).',
				'Within seconds adrenaline is everywhere in your blood. Switch between calm and alarm.'
			],
			changes: ['− cells', '+ body with the kidneys and adrenal glands', '+ switch: calm / alarm'],
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'You feel',
				value: 'calm',
				options: [
					{ value: 'calm', label: 'Calm' },
					{ value: 'alarm', label: 'Alarm' }
				]
			},
			metrics: alarm(false).metrics,
			scene: alarm(false).scene,
			live: (v) => alarm(String(v.state) === 'alarm')
		},
		{
			short: 'Fight or flight',
			chapter: 'insight',
			title: 'Ready to fight or run',
			body: [
				'Adrenaline prepares the body for sudden effort: <b>fight or flight</b>. The heart pumps more blood, more air reaches the lungs, the liver releases sugar for fuel, and blood is sent to the muscles and away from the gut, which is the fluttery feeling.',
				'For a hunter facing a tiger, perfect. For a student facing an exam, it is the same old system responding to a modern worry.'
			],
			callout: {
				kind: 'insight',
				text: 'Nerves and adrenaline work as a team. Nerves start the response in a split second, including the sweaty palms and dry mouth; adrenaline in the blood spreads it and keeps it going for minutes.'
			},
			changes: ['~ adrenaline spread through the body', '+ panel: what it does'],
			metrics: { heart: 'over 100 per minute', glucose: 'rising' },
			scene: { entities: fightFlight() }
		},
		{
			short: 'The glands',
			chapter: 'explore',
			title: 'A map of the main glands',
			body: [
				'A pea-sized <b>pituitary</b> under the brain makes growth hormone and steers several other glands. The <b>thyroid</b> in your neck makes thyroxine, which sets how fast your body uses energy; it needs iodine, which is why salt in India is iodised.',
				'The <b>pancreas</b>, near the stomach, makes insulin. The <b>ovaries</b> (in females) and <b>testes</b> (in males) make the sex hormones, which you will meet in the lesson on growing up.'
			],
			callout: {
				kind: 'tip',
				text: 'Without enough iodine the thyroid swells into a lump in the neck called a goitre. Iodised salt has made it much rarer.'
			},
			changes: [
				'− adrenaline',
				'+ pituitary, thyroid, adrenals and pancreas',
				'+ what each one does'
			],
			metrics: { heart: 'about 70 per minute', glucose: 'steady' },
			scene: { entities: body({ glands: ALL, labels: ALL }) }
		},
		{
			short: 'Insulin',
			chapter: 'explore',
			title: 'Insulin keeps blood sugar steady',
			body: [
				'After a meal, sugar (glucose) from your food floods into the blood. The pancreas senses the rise and releases <b>insulin</b>. Insulin tells cells to take in glucose and tells the liver to store the extra.',
				'So blood sugar rises after eating and falls back within a couple of hours. Fasting levels are typically about <b>70–100 mg/dL</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'India and the USA measure blood sugar in mg/dL; the UK and much of Europe use mmol/L. 100 mg/dL is about 5.6 mmol/L.'
			},
			changes: ['− body', '+ graph: blood sugar over 4 hours after a meal'],
			metrics: { heart: 'about 70 per minute', glucose: 'up, then back' },
			scene: { entities: sugar(false) }
		},
		{
			short: 'Diabetes',
			chapter: 'insight',
			title: 'When insulin doesn’t work: diabetes',
			body: [
				'In <b>diabetes</b>, blood sugar stays too high. In <b>type 1</b>, the body’s own defences destroy the cells that make insulin, so people need insulin injections. In <b>type 2</b>, by far the more common, the body makes insulin but cells respond to it poorly.',
				'Over years, high blood sugar damages blood vessels, eyes, kidneys and nerves. About 10 crore (101 million) people in India have diabetes, according to a 2023 ICMR study.'
			],
			callout: {
				kind: 'tip',
				text: 'Type 2 diabetes runs in families, but regular activity, a healthy weight and less sugary food lower the risk. A simple blood test finds it early.'
			},
			changes: ['+ a second curve: a person with diabetes'],
			metrics: { heart: 'about 70 per minute', glucose: 'stays high' },
			scene: { entities: sugar(true) }
		},
		{
			short: 'Nerves or hormones',
			chapter: 'derive',
			title: 'Two ways to send a message',
			body: [
				'Your body has two control systems. <b>Nerves</b> are like a phone call: fast, private, to one muscle or gland, and over in a moment. <b>Hormones</b> are like a broadcast: slower, reaching every organ that is listening, and lasting much longer.',
				'Fast, precise jobs such as a reflex use nerves. Slow, body-wide jobs such as growth, energy use and blood sugar use hormones. An emergency uses both.'
			],
			changes: ['− graph', '+ table: nerves vs hormones'],
			metrics: { heart: 'about 70 per minute', glucose: 'steady' },
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>hormone</b> is a chemical message made by an <b>endocrine gland</b> and carried in the blood; only <b>target</b> cells with the right receptor respond.</li><li><b>Adrenaline</b> from the adrenal glands prepares the body for <b>fight or flight</b>: faster heart and breathing, more sugar in the blood, blood to the muscles.</li><li><b>Insulin</b> from the pancreas lowers blood sugar. In <b>diabetes</b> there is too little insulin (type 1) or cells respond poorly (type 2).</li><li>Pituitary (growth, other glands), thyroid (thyroxine, needs iodine), ovaries and testes (sex hormones).</li><li>Nerves are fast and targeted; hormones are slower, widespread and longer-lasting.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: growing up and staying well, starting with the hormones of puberty.'
			},
			changes: ['− table', '+ the gland map again'],
			metrics: { heart: 'about 70 per minute', glucose: 'steady' },
			scene: { entities: body({ glands: ALL, labels: ALL }) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which is the best description of a hormone?',
			choices: [
				{ text: 'An electrical signal sent along a nerve' },
				{ text: 'A chemical carried in the blood that acts on target cells', correct: true },
				{ text: 'A gland that controls the heart' },
				{ text: 'A substance that every cell responds to in the same way' }
			],
			explain:
				'Hormones are chemical messengers in the blood; only cells with the right receptor respond.'
		},
		{
			kind: 'choice',
			question: 'A dog suddenly barks at you. Which change does adrenaline NOT cause?',
			choices: [
				{ text: 'Faster heartbeat' },
				{ text: 'More sugar released into the blood' },
				{ text: 'Faster digestion of your last meal', correct: true },
				{ text: 'Wider airways' }
			],
			explain: 'Adrenaline diverts blood away from the gut, so digestion slows down.'
		},
		{
			kind: 'choice',
			question: 'In type 1 diabetes, why does blood sugar stay high after a meal?',
			choices: [
				{ text: 'The body makes little or no insulin', correct: true },
				{ text: 'The pancreas makes too much insulin' },
				{ text: 'The person ate too much salt' }
			],
			explain:
				'Without insulin, cells do not take up glucose and the liver does not store it, so it stays in the blood.'
		},
		{
			kind: 'number',
			question: '100 mg/dL of blood sugar is about 5.6 mmol/L. About how many mmol/L is 200 mg/dL?',
			answer: 11.2,
			tolerance: 0.2,
			unit: 'mmol/L',
			explain: 'Double the mg/dL, double the mmol/L: $2 \\times 5.6 = 11.2$ mmol/L.'
		}
	]
};

export default lesson;
