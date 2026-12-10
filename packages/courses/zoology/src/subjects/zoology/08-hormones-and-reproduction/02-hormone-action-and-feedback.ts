import type { Entity, Tone } from '@dfs/engine';
import { card, circle, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 08, `hormone-action-and-feedback`.
 * Facts: NCERT Class 11 ch. 19: hormones act only on target cells with
 * specific receptors; membrane-bound receptors generate second messengers
 * (cAMP, IP3, Ca²⁺); hormones with intracellular receptors (steroids,
 * iodothyronines) mostly regulate gene expression. Thyroid hormones:
 * thyroxine (T4, four iodine atoms) and triiodothyronine (T3, three). Iodine
 * deficiency → hypothyroidism and an enlarged thyroid (goitre); hypothyroidism
 * in pregnancy can harm the baby's development (cretinism in NCERT);
 * exophthalmic goitre (Graves' disease) is a form of hyperthyroidism.
 * Negative feedback: T4/T3 inhibit TRH and TSH release; TSH also makes the
 * thyroid grow, so a persistently high TSH enlarges it (Guyton & Hall).
 * Adult iodine need about 150 µg a day (WHO). Glucagon acts on liver cells
 * through cAMP. Hashimoto's thyroiditis (autoimmune) is the commonest cause
 * of hypothyroidism where iodine intake is adequate.
 * Built from generic shapes: the neck and thyroid, cells with receptors,
 * the membrane and second messenger, the gene route, and the feedback chain.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	tone: Tone = 'ink',
	width = 2.5,
	o: Record<string, unknown> = {}
) => segment(x1, y1, x2, y2, { arrow: 'end', width, tone, ...o });

function oval(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}

const HORMONE: Tone = 'unknown';

/** A small triangle: one hormone molecule pointing down at (x, y). */
const molecule = (x: number, y: number, tone: Tone = HORMONE) =>
	polygon([x - 8, y - 7, x + 8, y - 7, x, y + 7], { tone, fill: 0.7, width: 1.5 });

/** A receptor: a cup open upwards (the hormone's shape fits it), on a surface at y. */
const cup = (x: number, y: number, tone: Tone = HORMONE) =>
	polygon(
		[x - 13, y - 12, x - 13, y, x + 13, y, x + 13, y - 12, x + 9, y - 12, x, y + -3, x - 9, y - 12],
		{
			tone,
			fill: 0.35,
			width: 1.5
		}
	);

// ── Step 1: a person seen from the front, thyroid at the neck ──────────────
function person(p: string, cx: number, g: number, caption: string): Entities {
	return {
		[`${p}head`]: polygon(oval(cx, 140, 58, 70), { tone: 'muted', fill: 0.08, width: 2 }),
		[`${p}body`]: polygon(
			[
				cx - 32,
				205,
				cx - 32,
				300,
				cx - 150,
				330,
				cx - 160,
				400,
				cx + 160,
				400,
				cx + 150,
				330,
				cx + 32,
				300,
				cx + 32,
				205
			],
			{ tone: 'muted', fill: 0.08, width: 2 }
		),
		[`${p}thL`]: polygon(oval(cx - 12 - 10 * g, 268, 11 + 14 * g, 16 + 10 * g), {
			tone: 'accent',
			fill: 0.45,
			width: 2
		}),
		[`${p}thR`]: polygon(oval(cx + 12 + 10 * g, 268, 11 + 14 * g, 16 + 10 * g), {
			tone: 'accent',
			fill: 0.45,
			width: 2
		}),
		[`${p}cap`]: T(cx, 425, caption, 16)
	};
}

function puzzle(): Entities {
	return {
		...person('a', 210, 0, 'usual thyroid'),
		...person('b', 590, 1, 'goitre: enlarged thyroid'),
		q: T(400, 30, 'Too little iodine in the diet.', 18, { tone: 'unknown' }),
		q2: T(400, 56, 'Why would the gland grow bigger?', 18, { tone: 'unknown' })
	};
}

// ── Step 2: only target cells respond ───────────────────────────────────────
function targets(): Entities {
	const out: Entities = {
		vessel: polygon([50, 70, 750, 70, 750, 120, 50, 120], { tone: 'error', fill: 0.12, width: 2 }),
		vesselT: T(400, 45, 'blood carries the hormone to every cell', 16, { tone: 'error' }),
		flow: arrow(60, 95, 110, 95, 'error', 2.5)
	};
	[160, 300, 440, 580, 700].forEach((x, i) => (out[`m${i}`] = molecule(x, 95)));
	const cells: [number, string, boolean][] = [
		[170, 'no receptor: no effect', false],
		[400, 'target cell: responds', true],
		[630, 'no receptor: no effect', false]
	];
	cells.forEach(([x, cap, hit], i) => {
		out[`cell${i}`] = polygon(oval(x, 290, 95, 75), {
			tone: hit ? 'accent' : 'muted',
			fill: hit ? 0.2 : 0.08,
			width: 2
		});
		out[`nuc${i}`] = circle(x, 300, 22, { tone: 'unknown', filled: true });
		out[`cap${i}`] = T(x, 395, cap, 16, { tone: hit ? 'accent' : 'muted', bold: hit });
	});
	out.r1 = cup(365, 222);
	out.r2 = cup(400, 216);
	out.r3 = cup(435, 222);
	out.d1 = molecule(400, 207);
	out.dropA = arrow(400, 125, 400, 190, HORMONE, 2, { dashed: true });
	out.rT = T(470, 180, 'receptors', 15, { anchor: 'start', tone: HORMONE });
	return out;
}

// ── Step 3: receptor on the surface, second messenger inside ───────────────
function surface(): Entities {
	return {
		mem: polygon([40, 165, 760, 165, 760, 195, 40, 195], { tone: 'teal', fill: 0.25, width: 2 }),
		memT: T(760, 150, 'cell membrane', 15, { anchor: 'end', tone: 'teal' }),
		out: T(40, 60, 'outside the cell', 15, { anchor: 'start', tone: 'muted' }),
		in: T(40, 230, 'inside the cell', 15, { anchor: 'start', tone: 'muted' }),
		rec: polygon([160, 150, 160, 210, 240, 210, 240, 150, 220, 150, 200, 165, 180, 150], {
			tone: HORMONE,
			fill: 0.35,
			width: 2
		}),
		hor: molecule(200, 145),
		horA: arrow(200, 70, 200, 128, HORMONE, 2, { dashed: true }),
		horT: T(220, 90, 'hormone, e.g. glucagon (stays outside)', 15, { anchor: 'start' }),
		recT: T(260, 225, 'receptor', 15, { anchor: 'start', tone: HORMONE }),
		a1: arrow(200, 215, 200, 270, 'ink', 2.5),
		c1: circle(180, 295, 9, { tone: 'given', filled: true }),
		c2: circle(205, 290, 9, { tone: 'given', filled: true }),
		c3: circle(225, 302, 9, { tone: 'given', filled: true }),
		cT: T(200, 330, 'cAMP: the second messenger', 15),
		a2: arrow(260, 295, 360, 295, 'ink', 2.5),
		enz: card(470, 295, 'enzymes switched on', { w: 200, h: 46, tone: 'accent', size: 16 }),
		a3: arrow(575, 295, 610, 295, 'ink', 2.5),
		res: T(620, 285, 'liver cell releases', 15, { anchor: 'start' }),
		res2: T(620, 307, 'glucose', 15, { anchor: 'start' }),
		speed: T(400, 400, 'fast: seconds to minutes', 16, { tone: 'accent' })
	};
}

// ── Step 4: inside the cell, acting on genes ────────────────────────────────
function inside(): Entities {
	return {
		cell: polygon(oval(420, 250, 300, 165, 40), { tone: 'teal', fill: 0.08, width: 2.5 }),
		cellT: T(130, 60, 'cell membrane', 15, { anchor: 'start', tone: 'teal' }),
		nuc: polygon(oval(470, 260, 110, 85), { tone: 'unknown', fill: 0.12, width: 2 }),
		nucT: T(470, 158, 'nucleus', 15, { tone: HORMONE }),
		hor: molecule(150, 85, 'given'),
		horT: T(170, 85, 'steroid or thyroid hormone', 15, { anchor: 'start', tone: 'given' }),
		path: arrow(160, 100, 230, 200, 'given', 2, { dashed: true }),
		rec: cup(260, 232, 'given'),
		recH: molecule(260, 218, 'given'),
		recT: T(260, 260, 'receptor inside', 15),
		a1: arrow(285, 225, 395, 250, 'given', 2.5),
		dna: polygon([400, 290, 420, 280, 440, 290, 460, 280, 480, 290, 500, 280, 520, 290, 540, 280], {
			open: true,
			tone: HORMONE,
			width: 3
		}),
		dnaT: T(470, 315, 'genes switched on', 15),
		a2: arrow(585, 255, 650, 255, 'ink', 2.5),
		prot: T(645, 225, 'new proteins', 15),
		speed: T(420, 440 - 15, 'slower: usually hours', 16, { tone: 'given' })
	};
}

// ── Steps 5–7 and 9: the thyroid chain with feedback ────────────────────────
function chain(o: { feedback?: boolean; iodine?: 'ok' | 'low' } = {}): Entities {
	const low = o.iodine === 'low';
	const out: Entities = {
		hyp: card(250, 50, 'hypothalamus', { w: 200, h: 46, tone: 'unknown', size: 16 }),
		pit: card(250, 160, 'anterior pituitary', { w: 210, h: 46, tone: 'accent', size: 16 }),
		thy: card(250, 270, low ? 'thyroid (goitre)' : 'thyroid', {
			w: low ? 290 : 200,
			h: low ? 64 : 46,
			tone: 'accent',
			size: 16
		}),
		cells: card(250, 385, 'body cells', { w: 200, h: 46, size: 16 }),
		trh: arrow(250, 75, 250, 135, 'unknown', 2.5),
		trhT: T(240, 105, 'TRH', 16, { anchor: 'end', tone: 'unknown' }),
		tsh: arrow(250, 185, 250, low ? 235 : 245, 'accent', low ? 8 : 2.5),
		tshT: T(240, 215, low ? 'TSH: high' : 'TSH', 16, { anchor: 'end', tone: 'accent' }),
		t4: arrow(250, low ? 304 : 295, 250, 360, 'given', low ? 1.2 : 2.5, { dashed: low }),
		t4T: T(240, 335, low ? 'T4, T3: low' : 'T4, T3', 16, { anchor: 'end', tone: 'given' }),
		iod: arrow(30, 270, low ? 100 : 145, 270, 'blue', low ? 1.2 : 2.5, { dashed: low }),
		iodT: T(30, 240, low ? 'too little iodine' : 'iodine from food', 15, {
			anchor: 'start',
			tone: 'blue'
		}),
		job: T(360, 385, 'set the pace of metabolism', 15, { anchor: 'start', bold: false })
	};
	if (o.feedback) {
		const k = low ? 0.25 : 1;
		const tone: Tone = 'error';
		out.fbLine = polygon([262, 330, 520, 330, 520, 50, 365, 50], {
			open: true,
			tone,
			width: 2.5 * k + 0.5,
			dashed: true
		});
		out.fbA1 = arrow(520, 160, 370, 160, tone, 2.5 * k + 0.5, { dashed: true });
		out.fbA2 = arrow(400, 50, 365, 50, tone, 2.5 * k + 0.5);
		out.fbM1 = T(540, 105, '−', 26, { tone, anchor: 'start' });
		out.fbM2 = T(540, 215, '−', 26, { tone, anchor: 'start' });
		out.fbT = T(565, 150, low ? 'little T4: brakes off' : 'T4 and T3 put', 16, {
			anchor: 'start',
			tone
		});
		out.fbT2 = T(565, 175, low ? 'TSH keeps rising' : 'the brakes on', 16, {
			anchor: 'start',
			tone
		});
		out.fbT3 = T(565, 200, low ? 'and the gland grows' : 'TRH and TSH', 16, {
			anchor: 'start',
			tone
		});
	}
	return out;
}

function iodineLive(v: string) {
	const low = v === 'low';
	return {
		scene: { entities: chain({ feedback: true, iodine: low ? 'low' : 'ok' }) },
		metrics: low
			? { tsh: 'high', t4: 'low', size: 'enlarged' }
			: { tsh: 'normal', t4: 'normal', size: 'usual' }
	};
}

// ── Step 8: too little, too much ────────────────────────────────────────────
function hypoHyper(): Entities {
	return {
		tab: table(
			30,
			40,
			[
				['', 'too little: hypothyroidism', 'too much: hyperthyroidism'],
				['metabolism', 'slows down', 'speeds up'],
				['energy', 'tired, slowed', 'restless, shaky'],
				['weight', 'tends to rise', 'tends to fall'],
				['heat', 'feels the cold', 'feels hot, sweats'],
				['heart rate', 'slower', 'faster'],
				['a common cause', 'iodine lack; Hashimoto’s', 'Graves’ disease'],
				['goitre?', 'can occur', 'can occur']
			],
			{ colW: [180, 280, 280], rowH: 40, size: 15, highlightRow: 6 }
		),
		note: T(
			400,
			400,
			'Hashimoto’s and Graves’ are autoimmune: the body’s defences act on the thyroid',
			15,
			{
				bold: false,
				tone: 'muted'
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'hormone-action-and-feedback',
	title: 'Receptors and feedback: why iodine shortage swells the thyroid',
	summary:
		'A hormone reaches every cell, yet only some respond. Find out how cells “hear” hormones, how a chain of glands keeps itself steady by negative feedback, and why a lack of iodine makes the thyroid swell into a goitre.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['endocrine-glands'],
	metrics: [
		{ key: 'tsh', label: 'TSH' },
		{ key: 't4', label: 'Thyroxine (T4)' },
		{ key: 'size', label: 'Thyroid size' }
	],
	goals: [
		{ text: 'Explain why only target cells respond to a hormone', step: 2 },
		{
			text: 'Contrast surface receptors and second messengers with receptors inside the cell',
			step: 4
		},
		{ text: 'Describe the TRH → TSH → thyroxine chain and its negative feedback', step: 6 },
		{ text: 'Explain how iodine shortage causes a goitre', step: 7 },
		{ text: 'Tell hypothyroidism from hyperthyroidism', step: 8 }
	],
	steps: [
		{
			short: 'A swollen neck',
			chapter: 'problem',
			title: 'Why would a shortage make a gland bigger?',
			body: [
				'For centuries, whole villages in mountain areas, from the Himalayan foothills to the Alps, had many people with a swelling at the front of the neck: a <b>goitre</b>, an enlarged thyroid gland. The soil and water there held very little iodine.',
				'That seems backwards. If the gland is short of a raw material, you might expect it to shrink. Why does it grow?'
			],
			changes: ['+ two people: a usual thyroid and an enlarged one', '+ the question'],
			metrics: { tsh: '?', t4: '?', size: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Target cells',
			chapter: 'explore',
			title: 'Every cell gets the message; few read it',
			body: [
				'A hormone in the blood reaches almost every cell in the body. Yet it changes only some of them: its <b>target cells</b>.',
				'The difference is a <b>receptor</b>: a protein whose shape fits that one hormone, as a lock fits a key. Cells without the matching receptor let the hormone drift past. This is why one hormone in the blood can act on one organ and leave others alone.'
			],
			changes: [
				'− the two people',
				'+ a blood vessel carrying hormone',
				'+ three cells; only the middle one has receptors'
			],
			metrics: { tsh: '?', t4: '?', size: '?' },
			scene: { entities: targets() }
		},
		{
			short: 'Surface receptors',
			chapter: 'explore',
			title: 'Knocking at the door: second messengers',
			body: [
				'Most protein hormones, such as glucagon and the pituitary hormones, and some others such as adrenaline, cannot pass through the fatty cell membrane. They bind a receptor on the <b>outside</b> of the cell.',
				'The receptor then makes a small molecule inside the cell, often <b>cyclic AMP</b> (cAMP), which carries the message on. It is called a <b>second messenger</b>: the hormone is the first. The cAMP switches on enzymes, and the cell responds within seconds or minutes.'
			],
			changes: [
				'− three cells',
				'+ a close-up of the membrane with a receptor',
				'+ cAMP, enzymes and the response'
			],
			metrics: { tsh: '?', t4: '?', size: '?' },
			scene: { entities: surface() }
		},
		{
			short: 'Inside the cell',
			chapter: 'explore',
			title: 'Walking in: hormones that switch genes',
			body: [
				'<b>Steroid hormones</b>, such as cortisol, testosterone and oestrogen, are fat-soluble and pass through the membrane. <b>Thyroid hormones</b> are also carried into the cell. Both bind receptors <b>inside</b> the cell.',
				'The hormone and its receptor then act on the DNA in the nucleus, switching particular genes on or off, so the cell makes new proteins. This route is slower, usually hours, but its effects last longer.'
			],
			changes: [
				'− membrane close-up',
				'+ a whole cell with a nucleus',
				'+ a hormone entering and acting on genes'
			],
			metrics: { tsh: '?', t4: '?', size: '?' },
			scene: { entities: inside() }
		},
		{
			short: 'The thyroid chain',
			chapter: 'explore',
			title: 'Three glands in a row',
			body: [
				'The thyroid does not decide on its own how much to make. The hypothalamus releases <b>TRH</b> (thyrotrophin-releasing hormone). TRH tells the anterior pituitary to release <b>TSH</b>, thyroid-stimulating hormone. TSH tells the thyroid to make and release <b>thyroxine</b> (T4) and its more active partner T3.',
				'Iodine is part of these molecules: T4 carries four iodine atoms, T3 three. An adult needs only about 150 micrograms a day, a few grains’ worth, but it cannot be skipped.'
			],
			changes: [
				'− cell',
				'+ the chain: hypothalamus → pituitary → thyroid → body cells',
				'+ iodine going into the thyroid'
			],
			metrics: { tsh: 'normal', t4: 'normal', size: 'usual' },
			scene: { entities: chain() }
		},
		{
			short: 'Negative feedback',
			chapter: 'derive',
			title: 'The product puts the brakes on',
			body: [
				'If thyroxine rises too high, it acts back on the pituitary and the hypothalamus and slows the release of TSH and TRH. Less TSH means less thyroxine. If thyroxine falls, the brakes come off and TSH rises.',
				'A system where the output turns down its own cause is <b>negative feedback</b>. It keeps the level steady, the way a room thermostat turns off the heater once the room is warm. Most hormone levels are held this way.'
			],
			callout: {
				kind: 'tip',
				text: 'This is why a doctor checking the thyroid often measures TSH first: the pituitary is a sensitive gauge of how much thyroid hormone the body thinks it has.'
			},
			changes: [
				'+ dashed feedback arrows from thyroxine to the pituitary and hypothalamus',
				'+ “−” marks: these slow release'
			],
			metrics: { tsh: 'normal', t4: 'normal', size: 'usual' },
			scene: { entities: chain({ feedback: true }) }
		},
		{
			short: 'Why it swells',
			chapter: 'insight',
			title: 'Brakes off, accelerator stuck',
			body: [
				'Now take away the iodine. The thyroid cannot finish making thyroxine, so the level falls. The feedback brake weakens; the pituitary keeps pouring out TSH.',
				'TSH does two things: it tells thyroid cells to work, and it makes them <b>grow and multiply</b>. With TSH stuck high for months, the gland enlarges into a goitre while still making too little hormone. Switch between the two diets.'
			],
			callout: {
				kind: 'warn',
				text: 'A goitre is not always from iodine shortage, and not always underactive: Graves’ disease, for example, gives an enlarged gland making too much hormone.'
			},
			changes: [
				'+ toggle: enough iodine / too little',
				'~ TSH arrow, thyroxine arrow and thyroid size change'
			],
			interact: {
				kind: 'toggle',
				key: 'iodine',
				label: 'Iodine in the diet',
				value: 'low',
				options: [
					{ value: 'ok', label: 'enough' },
					{ value: 'low', label: 'too little' }
				]
			},
			metrics: iodineLive('low').metrics,
			scene: iodineLive('low').scene,
			live: (v) => iodineLive(String(v.iodine))
		},
		{
			short: 'Too little, too much',
			chapter: 'explore',
			title: 'Hypothyroidism and hyperthyroidism',
			body: [
				'Too little thyroid hormone, <b>hypothyroidism</b>, slows the body’s pace: tiredness, feeling cold, weight gain, a slower heart. In pregnancy and infancy it matters most, because thyroid hormone is needed for the brain to develop. Untreated from birth, it causes lasting harm to growth and learning (called cretinism in NCERT).',
				'Too much, <b>hyperthyroidism</b>, speeds everything up: weight loss, a racing heart, feeling hot. In Graves’ disease (exophthalmic goitre) the eyes may bulge too.'
			],
			callout: {
				kind: 'tip',
				text: 'Many countries, India among them, test newborns’ thyroid hormone levels, because early treatment with a daily tablet prevents the damage.'
			},
			changes: ['− the chain', '+ a table comparing too little and too much'],
			metrics: { tsh: '?', t4: '?', size: '?' },
			scene: { entities: hypoHyper() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Only cells with a matching <b>receptor</b> respond to a hormone: its <b>target cells</b>.</li><li>Protein hormones and adrenaline bind <b>surface receptors</b> and work through <b>second messengers</b> such as cAMP: fast.</li><li><b>Steroid</b> and <b>thyroid</b> hormones act <b>inside</b> the cell, on genes: slower, longer-lasting.</li><li>TRH → TSH → <b>thyroxine</b> (T4) and T3; thyroxine slows TRH and TSH: <b>negative feedback</b>.</li><li>Iodine shortage → low thyroxine → TSH stays high → the gland grows: a <b>goitre</b>.</li></ul>',
				'That is why the salt on most Indian kitchen shelves says “iodised”: adding iodine to salt has made goitre far less common.'
			],
			callout: {
				kind: 'next',
				text: 'Next: another feedback pair, insulin and glucagon, and why sugar can appear in urine.'
			},
			changes: ['− table', '+ the thyroid chain with its feedback loop, as a revision card'],
			metrics: { tsh: 'normal', t4: 'normal', size: 'usual' },
			scene: { entities: chain({ feedback: true }) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A blood test shows a very high TSH and a low thyroxine. What is most likely going on?',
			choices: [
				{ text: 'The pituitary is pushing hard because the thyroid is underactive', correct: true },
				{ text: 'The thyroid is overactive' },
				{ text: 'The hypothalamus has stopped working' },
				{ text: 'The person has eaten too much iodine' }
			],
			explain:
				'Low thyroxine takes the feedback brake off, so the pituitary releases more TSH: a high TSH with low T4 points to an underactive thyroid.'
		},
		{
			kind: 'choice',
			question:
				'Glucagon reaches muscle cells and liver cells alike, but mainly changes what liver cells do. Why?',
			choices: [
				{ text: 'Glucagon cannot leave the blood near muscles' },
				{ text: 'Muscle cells destroy it at once' },
				{ text: 'Liver cells carry the matching receptor', correct: true }
			],
			explain:
				'A hormone acts only on cells that have its receptor; liver cells carry many glucagon receptors.'
		},
		{
			kind: 'choice',
			question:
				'Which hormone binds a receptor inside the cell and changes which genes are active?',
			choices: [
				{ text: 'Glucagon' },
				{ text: 'Adrenaline' },
				{ text: 'TSH' },
				{ text: 'Cortisol, a steroid', correct: true }
			],
			explain:
				'Steroid hormones are fat-soluble, cross the membrane and act on genes; the others bind surface receptors.'
		},
		{
			kind: 'choice',
			question:
				'A home heater switches off when the room reaches the set temperature. Which body example works the same way?',
			choices: [
				{ text: 'Thyroxine slowing the release of TSH', correct: true },
				{ text: 'TSH making the thyroid grow' },
				{ text: 'Iodine being built into thyroxine' }
			],
			explain:
				'In both, the output turns down its own cause: negative feedback keeps the level steady.'
		}
	]
};

export default lesson;
