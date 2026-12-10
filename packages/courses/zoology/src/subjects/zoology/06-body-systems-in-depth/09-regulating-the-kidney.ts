import type { Entity } from '@dfs/engine';
import { bodyOutline } from '@dfs/kit-bio-2d';
import { glass } from '@dfs/kit-chem-2d';
import { panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 06, `regulating-the-kidney`.
 * NCERT (Class 11, Excretory Products, Regulation of kidney function):
 * osmoreceptors respond to changes in blood volume, body fluid volume and
 * ionic concentration; an excessive loss of fluid activates them, which
 * stimulate the hypothalamus to release ADH (vasopressin) from the
 * neurohypophysis (posterior pituitary); ADH facilitates water reabsorption
 * from the latter parts of the tubule, preventing diuresis; an increase in
 * body fluid volume switches the osmoreceptors off (feedback). ADH also
 * constricts blood vessels. The juxtaglomerular apparatus (JGA, where the
 * DCT touches the afferent arteriole) releases renin when glomerular blood
 * flow, pressure or GFR fall; renin converts angiotensinogen to angiotensin
 * I and then to angiotensin II, a powerful vasoconstrictor that raises
 * glomerular pressure and GFR and makes the adrenal cortex release
 * aldosterone, which causes reabsorption of Na⁺ and water from the distal
 * parts of the tubule. Increased blood flow to the atria releases ANF
 * (atrial natriuretic factor), which dilates vessels and lowers pressure,
 * a check on the renin–angiotensin mechanism. Diabetes insipidus: defective
 * ADH synthesis or release; large volumes of dilute urine. Disorders:
 * uremia, renal failure (haemodialysis; transplantation, ideally from a
 * close relative to reduce rejection), renal calculi, glomerulonephritis.
 * Other excretory organs: lungs remove about 200 mL of CO₂ a minute; liver
 * secretes bilirubin, biliverdin, cholesterol, degraded steroid hormones,
 * vitamins and drugs in bile; sweat (NaCl, a little urea, lactic acid)
 * mainly cools; sebum (sterols, hydrocarbons, waxes); saliva removes small
 * amounts of nitrogenous waste.
 * ADH works by inserting water channels (aquaporins) into the collecting
 * duct cells. Angiotensin I → II is done by angiotensin-converting enzyme
 * (ACE), plentiful in the lungs; ACE-inhibitor medicines lower blood
 * pressure. Alcohol suppresses ADH release.
 * Built here from generic shapes: the drink and urine glasses, the ADH
 * feedback loop, the collecting-duct wall with water channels, the
 * renin–angiotensin–aldosterone chain and the ANF counterweight.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });
const box = (x: number, y: number, w: number, h: number, tone = 'muted', fill = 0.12) =>
	rect(x, y, w, h, { tone: tone as never, fill, width: 2 });

// ── Step 1: beer and water ──────────────────────────────────────────────────
function opening(): Entities {
	return {
		w: glass('beaker', 160, 200, { fill: 0.7, liquid: 'blue', liquidAlpha: 0.25 }),
		wL: T(160, 235, 'a glass of water', 16),
		b: glass('beaker', 160, 380, { fill: 0.7, liquid: 'given', liquidAlpha: 0.5 }),
		bL: T(160, 415, 'a glass of beer', 16),
		a1: arrow(240, 150, 420, 150, 'muted'),
		a2: arrow(240, 330, 420, 330, 'muted'),
		u1: glass('beaker', 520, 200, { fill: 0.35, liquid: 'given', liquidAlpha: 0.2 }),
		u2: glass('beaker', 520, 380, { fill: 0.75, liquid: 'given', liquidAlpha: 0.15 }),
		uL: T(520, 50, 'urine in the next hours', 15, { tone: 'muted' }),
		q: T(690, 330, 'more. Why?', 20, { tone: 'unknown' })
	};
}

// ── Steps 2, 4, 5: the ADH loop ─────────────────────────────────────────────
function loop(stage: number, alcohol = false): Entities {
	const e: Entities = {
		blood: box(40, 60, 240, 70, 'error', 0.12),
		bloodL: T(160, 84, 'blood too concentrated', 15),
		bloodN: T(160, 108, '(water lost, sweating)', 15, { bold: false }),
		a1: arrow(282, 95, 330, 95, 'ink'),
		hyp: box(335, 60, 210, 70, 'unknown', 0.15),
		hypL: T(440, 84, 'hypothalamus', 16),
		hypN: T(440, 108, 'senses it, makes ADH', 15, { bold: false }),
		a2: arrow(547, 95, 590, 95, 'ink'),
		pit: box(595, 60, 180, 70, 'unknown', 0.08),
		pitL: T(685, 84, 'posterior pituitary', 15),
		pitN: T(685, 108, 'releases ADH', 15, { bold: false }),
		th: T(440, 160, '+ you feel thirsty', 15, { tone: 'blue' })
	};
	if (stage >= 2) {
		e.a3 = arrow(685, 132, 685, 230, alcohol ? 'muted' : 'unknown');
		e.a3L = T(675, 185, 'ADH in blood', 15, {
			anchor: 'end',
			tone: alcohol ? 'muted' : 'unknown'
		});
		e.duct = box(520, 235, 255, 70, 'given', 0.15);
		e.ductL = T(647, 259, 'collecting ducts', 16);
		e.ductN = T(647, 283, 'take back more water', 15, { bold: false });
		e.a4 = arrow(518, 270, 470, 270, 'blue');
		e.back = box(195, 235, 270, 70, 'blue', 0.12);
		e.backL = T(330, 259, 'blood back to normal', 16);
		e.backN = T(330, 283, 'less ADH released', 15, { bold: false });
		e.a5 = arrow(160, 234, 160, 134, 'muted', 2.5);
		e.fb = T(40, 190, 'feedback', 15, { anchor: 'start', tone: 'muted' });
		e.urine = T(400, 360, 'result: a little dark, concentrated urine', 17, { tone: 'given' });
	}
	if (alcohol) {
		e.x1 = segment(610, 55, 760, 135, { width: 5, tone: 'error' });
		e.x2 = segment(760, 55, 610, 135, { width: 5, tone: 'error' });
		e.alc = T(660, 30, 'alcohol blocks the release', 16, { tone: 'error' });
		e.urine = T(400, 360, 'result: lots of pale, dilute urine', 17, { tone: 'blue' });
		e.urineN = T(400, 390, 'ducts stay watertight, so water is lost', 15, { bold: false });
	}
	return e;
}

// ── Step 3: water channels (toggle) ─────────────────────────────────────────
function duct(level: string) {
	const high = level === 'high';
	const e: Entities = {
		medL: T(110, 60, 'salty medulla', 16, { tone: 'given' }),
		medR: T(690, 60, 'salty medulla', 16, { tone: 'given' }),
		lumen: rect(330, 50, 140, 330, { tone: 'given', fill: high ? 0.4 : 0.12, width: 0 }),
		lumL: T(400, 410, high ? 'urine: little, concentrated' : 'urine: lots, dilute', 16, {
			tone: 'given'
		}),
		hd: T(400, 30, high ? 'high ADH' : 'low ADH', 18, { tone: 'unknown' })
	};
	for (let i = 0; i < 4; i++) {
		const y = 50 + i * 82;
		e[`cl${i}`] = rect(250, y, 80, 80, { tone: 'teal', fill: 0.15, width: 2 });
		e[`cr${i}`] = rect(470, y, 80, 80, { tone: 'teal', fill: 0.15, width: 2 });
		if (high) {
			e[`ql${i}`] = rect(250, y + 34, 80, 12, { tone: 'blue', fill: 0.5, width: 1 });
			e[`qr${i}`] = rect(470, y + 34, 80, 12, { tone: 'blue', fill: 0.5, width: 1 });
			e[`wl${i}`] = arrow(320, y + 40, 200, y + 40, 'blue', 2.5);
			e[`wr${i}`] = arrow(480, y + 40, 600, y + 40, 'blue', 2.5);
		}
	}
	e.cells = T(110, 220, high ? 'water channels' : 'no channels:', 15, {
		tone: high ? 'blue' : 'muted'
	});
	e.cells2 = T(110, 244, high ? '(aquaporins) open:' : 'water stays in', 15, {
		tone: high ? 'blue' : 'muted',
		bold: false
	});
	e.cells3 = T(110, 268, high ? 'water drawn out' : 'the duct', 15, {
		tone: high ? 'blue' : 'muted',
		bold: false
	});
	return {
		scene: { entities: e },
		metrics: { adh: high ? 'high' : 'low', urine: high ? 'small, dark' : 'large, pale' }
	};
}

// ── Step 6: diabetes insipidus ──────────────────────────────────────────────
function insipidus(): Entities {
	const e: Entities = {
		t1: T(150, 80, 'typical day', 17),
		g0: glass('beaker', 150, 260, { fill: 0.8, liquid: 'given', liquidAlpha: 0.4 }),
		n1: T(150, 295, 'about 1–1.5 L', 15, { bold: false }),
		t2: T(530, 80, 'diabetes insipidus', 17, { tone: 'unknown' }),
		n2: T(530, 295, 'several litres, almost like water', 15, { bold: false }),
		nm: T(400, 370, 'insipidus = tasteless; mellitus = honey-sweet', 16, { tone: 'accent' }),
		nm2: T(400, 398, 'old doctors told the two apart by tasting urine', 15, { bold: false })
	};
	[370, 485, 600, 715].forEach((x, i) => {
		e[`d${i}`] = glass('beaker', x, 260, { fill: 0.85, liquid: 'given', liquidAlpha: 0.08 });
	});
	return e;
}

// ── Step 7: renin–angiotensin–aldosterone ───────────────────────────────────
function raas(): Entities {
	return {
		low: box(30, 50, 230, 64, 'blue', 0.12),
		lowL: T(145, 72, 'blood pressure or', 15),
		lowN: T(145, 96, 'filtration rate falls', 15),
		a1: arrow(262, 82, 300, 82),
		jg: box(305, 50, 220, 64, 'given', 0.15),
		jgL: T(415, 72, 'JG cells (afferent', 15),
		jgN: T(415, 96, 'arteriole): renin', 15),
		a2: arrow(527, 82, 565, 82),
		ag: box(570, 50, 200, 64, 'muted'),
		agL: T(670, 72, 'angiotensinogen', 15),
		agN: T(670, 96, '(from the liver)', 15, { bold: false }),
		a3: arrow(670, 116, 670, 160),
		a3L: T(680, 140, 'renin', 14, { anchor: 'start', tone: 'given' }),
		ang1: box(570, 164, 200, 54, 'muted'),
		ang1L: T(670, 191, 'angiotensin I', 15),
		a4: arrow(568, 191, 470, 191),
		a4L: T(519, 176, 'ACE', 14, { tone: 'accent' }),
		ang2: box(270, 164, 196, 54, 'accent', 0.2),
		ang2L: T(368, 191, 'angiotensin II', 16),
		a5: arrow(310, 220, 180, 280),
		vc: box(40, 284, 250, 64, 'error', 0.12),
		vcL: T(165, 306, 'narrows blood vessels', 15),
		vcN: T(165, 330, '→ pressure up', 15, { bold: false }),
		a6: arrow(420, 220, 500, 280),
		al: box(420, 284, 350, 64, 'result', 0.12),
		alL: T(595, 306, 'adrenal cortex: aldosterone', 15),
		alN: T(595, 330, 'Na⁺ and water back in distal tubule', 15, { bold: false }),
		end: T(400, 400, 'both raise blood pressure and filtration back to normal', 16, {
			tone: 'accent'
		})
	};
}

// ── Step 8: ANF ─────────────────────────────────────────────────────────────
function anf(): Entities {
	return {
		l: panel(
			40,
			90,
			330,
			[
				'when pressure is low:',
				'renin → angiotensin II',
				'→ aldosterone',
				'keep salt and water,',
				'narrow vessels'
			],
			{
				size: 15,
				lineH: 32,
				title: 'PRESSURE UP',
				highlight: 1
			}
		),
		r: panel(
			430,
			90,
			330,
			[
				'when the atria are stretched:',
				'ANF from the atria',
				'widen vessels,',
				'lose more salt and water',
				'(and damp down renin)'
			],
			{
				size: 15,
				lineH: 32,
				title: 'PRESSURE DOWN',
				highlight: 1
			}
		),
		up: arrow(205, 330, 205, 280, 'error', 5),
		dn: arrow(595, 280, 595, 330, 'blue', 5),
		mid: T(400, 390, 'two opposing systems hold pressure in range', 17, { tone: 'accent' })
	};
}

// ── Step 9: when kidneys fail ───────────────────────────────────────────────
function disorders(): Entities {
	return {
		t: table(
			40,
			80,
			[
				['problem', 'what it means'],
				['uremia', 'urea builds up in the blood when the kidneys fail'],
				['kidney stones', 'crystals of salts (often calcium oxalate) form a hard lump'],
				['glomerulonephritis', 'inflamed glomeruli; protein or blood may leak into urine'],
				['dialysis', 'a machine filters the blood, usually several times a week'],
				['transplant', 'a donor kidney; a close relative’s matches best']
			],
			{ colW: [190, 530], rowH: 52, size: 15 }
		)
	};
}

// ── Step 10: other organs ───────────────────────────────────────────────────
function others(): Entities {
	return {
		b: bodyOutline(250, 225, {
			highlight: ['lungs', 'liver', 'kidneys'],
			labels: ['lungs', 'liver', 'kidneys']
		}),
		p: panel(
			470,
			70,
			310,
			[
				'lungs: about 200 mL of CO₂',
				'every minute',
				'liver: bilirubin, cholesterol,',
				'old hormones, drugs → bile',
				'skin: sweat (salt, a little urea),',
				'mainly for cooling; sebum'
			],
			{ size: 15, lineH: 34, title: 'OTHER ORGANS EXCRETE TOO' }
		)
	};
}

const lesson: LessonInput = {
	id: 'regulating-the-kidney',
	title: 'ADH, thirst and why alcohol makes you pee',
	summary:
		'How the brain tells the kidneys to save water, why alcohol switches that off, how the renin–angiotensin–aldosterone system and ANF hold blood pressure in range, what happens when kidneys fail, and the other organs that excrete.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['nephron', 'hormones-intro'],
	metrics: [
		{ key: 'adh', label: 'ADH' },
		{ key: 'urine', label: 'Urine' }
	],
	goals: [
		{ text: 'Describe where ADH is made and released and what it does', step: 3 },
		{ text: 'Explain ADH control as negative feedback', step: 4 },
		{ text: 'Explain why alcohol increases urine output', step: 5 },
		{ text: 'Describe the renin–angiotensin–aldosterone system', step: 7 },
		{ text: 'Explain how ANF opposes it', step: 8 },
		{ text: 'Name kidney disorders and other excretory organs', step: 10 }
	],
	steps: [
		{
			short: 'Beer vs water',
			chapter: 'problem',
			title: 'Why does a beer make you pee more than water?',
			body: [
				'Drink a glass of water and a glass of beer of the same size, on different days. After the beer you will usually pass more urine.',
				'Both are mostly water. The difference is a message from your brain to your kidneys, and what alcohol does to it.'
			],
			changes: ['+ a glass of water and a glass of beer', '+ the urine each produces'],
			metrics: { adh: '?', urine: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'The sensor',
			chapter: 'explore',
			title: 'The brain watches how concentrated your blood is',
			body: [
				'When you lose water, by sweating or not drinking, your blood becomes more concentrated. Sensors in the <b>hypothalamus</b>, at the base of the brain, detect this (they are called <b>osmoreceptors</b>).',
				'The hypothalamus makes a hormone, <b>ADH</b> (antidiuretic hormone, also called vasopressin), and releases it from the <b>posterior pituitary</b> into the blood. It also makes you feel thirsty.'
			],
			changes: [
				'− glasses',
				'+ the start of the chain: concentrated blood → hypothalamus → pituitary'
			],
			metrics: { adh: 'rising', urine: '?' },
			scene: { entities: loop(1) }
		},
		{
			short: 'Water channels',
			chapter: 'explore',
			title: 'ADH opens water channels in the collecting ducts',
			body: [
				'Switch between low and high ADH. ADH makes the cells of the distal tubule and <b>collecting duct</b> put water channels (<b>aquaporins</b>) into their membranes.',
				'The duct runs through the salty medulla you met in the last lesson, so water flows out through the channels into the blood. Little, concentrated urine is left. With little ADH, the duct stays watertight and lots of dilute urine flows on. (<i>Diuresis</i> means making lots of urine; <i>antidiuretic</i>, against it.)'
			],
			changes: ['− the chain', '+ a collecting duct in the medulla', '+ switch: low or high ADH'],
			metrics: duct('high').metrics,
			interact: {
				kind: 'toggle',
				key: 'adh',
				label: 'ADH',
				value: 'high',
				options: [
					{ value: 'low', label: 'Low ADH' },
					{ value: 'high', label: 'High ADH' }
				]
			},
			scene: duct('high').scene,
			live: (v) => duct(String(v.adh))
		},
		{
			short: 'The loop closes',
			chapter: 'derive',
			title: 'Negative feedback switches ADH back down',
			body: [
				'As water is taken back, the blood becomes less concentrated. The hypothalamus senses this and releases less ADH. The response cancels the change that started it: this is <b>negative feedback</b>, the way most hormones are kept in range.',
				'So ADH is not on or off. Its level rises and falls all day, which is why your urine is pale one hour and darker the next.'
			],
			changes: ['− duct', '+ the full loop: ADH → ducts → blood back to normal → less ADH'],
			metrics: { adh: 'rises, then falls', urine: 'small, dark' },
			scene: { entities: loop(2) }
		},
		{
			short: 'Alcohol',
			chapter: 'insight',
			title: 'Alcohol cuts the wire',
			body: [
				'Alcohol <b>suppresses the release of ADH</b>. With little ADH, the collecting ducts stay watertight even when you need the water, so you pass lots of dilute urine. Beer adds a lot of fluid on top.',
				'After stronger drinks you can even end up with less water than before you drank, which is part of why you feel thirsty and unwell the next morning.'
			],
			callout: {
				kind: 'tip',
				text: 'Caffeine also increases urine output a little, by a different route; regular coffee drinkers are much less affected.'
			},
			changes: [
				'~ the same loop',
				'+ alcohol blocking ADH release',
				'~ the result: lots of dilute urine'
			],
			metrics: { adh: 'low (alcohol)', urine: 'large, pale' },
			scene: { entities: loop(2, true) }
		},
		{
			short: 'Diabetes insipidus',
			chapter: 'explore',
			title: 'When ADH is missing: diabetes insipidus',
			body: [
				'In <b>diabetes insipidus</b>, the body makes or releases too little ADH (or, in a rarer form, the kidneys do not respond to it). The person passes several litres of very dilute urine a day and is constantly thirsty.',
				'It is a different disease from the common diabetes mellitus, which is about blood sugar. The names come from a time when doctors tasted urine: <i>mellitus</i> (honey-sweet) had sugar in it, <i>insipidus</i> (tasteless) did not.'
			],
			changes: ['− loop', '+ a typical day’s urine against diabetes insipidus'],
			metrics: { adh: 'too little', urine: 'several litres, dilute' },
			scene: { entities: insipidus() }
		},
		{
			short: 'Renin',
			chapter: 'explore',
			title: 'When pressure falls, the kidney raises it',
			body: [
				'Where the distal tubule touches the afferent arteriole, cells form the <b>juxtaglomerular apparatus</b> (JGA). If blood pressure or filtration falls, its cells release the enzyme <b>renin</b>. Renin turns angiotensinogen, a blood protein made by the liver, into <b>angiotensin I</b>.',
				'An enzyme called ACE, plentiful in the lungs, turns that into <b>angiotensin II</b>. Angiotensin II narrows blood vessels, raising pressure, and makes the adrenal cortex release <b>aldosterone</b>, which makes the distal tubule take back more Na⁺ and, with it, water.'
			],
			callout: {
				kind: 'insight',
				text: 'Common blood-pressure medicines called ACE inhibitors work by blocking the step from angiotensin I to II.'
			},
			changes: ['− glasses', '+ the chain: renin → angiotensin I → angiotensin II → aldosterone'],
			metrics: { adh: '?', urine: 'less, as salt and water are kept' },
			scene: { entities: raas() }
		},
		{
			short: 'ANF',
			chapter: 'explore',
			title: 'The heart pushes back: ANF',
			body: [
				'If blood volume rises, the atria of the heart are stretched. Their walls release <b>ANF</b> (atrial natriuretic factor; <i>natriuretic</i> = causing salt loss in urine).',
				'ANF widens blood vessels and makes the kidneys let more salt and water go, lowering pressure. It acts as a check on the renin–angiotensin mechanism.'
			],
			changes: ['− chain', '+ two opposing systems side by side'],
			metrics: { adh: '?', urine: 'more, as salt is lost' },
			scene: { entities: anf() }
		},
		{
			short: 'Kidney trouble',
			chapter: 'explore',
			title: 'When the kidneys are damaged',
			body: [
				'If the kidneys fail, urea builds up in the blood: <b>uremia</b>. <b>Haemodialysis</b> filters the blood through a machine; a <b>kidney transplant</b> gives a lasting fix, best from a close relative to lower the risk of rejection.',
				'<b>Kidney stones</b> (renal calculi) are hard lumps of crystallised salts. <b>Glomerulonephritis</b> is inflammation of the glomeruli. Long-standing diabetes and high blood pressure are leading causes of kidney damage.'
			],
			changes: ['− the two systems', '+ table: kidney problems and treatments'],
			metrics: { adh: '?', urine: '?' },
			scene: { entities: disorders() }
		},
		{
			short: 'Other organs',
			chapter: 'insight',
			title: 'The kidneys are not the only excretory organs',
			body: [
				'The <b>lungs</b> remove about 200 mL of carbon dioxide every minute at rest. The <b>liver</b> sends bilirubin, cholesterol, worn-out hormones and many drugs out in the bile.',
				'The <b>skin</b> loses salt and a little urea in sweat, though sweat is mainly for cooling, and releases sebum. Saliva removes small amounts of nitrogen waste too.'
			],
			changes: ['− table', '+ the body with lungs, liver and kidneys', '+ card: what each removes'],
			metrics: { adh: '?', urine: '?' },
			scene: { entities: others() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>ADH</b> (vasopressin): made in the hypothalamus, released from the posterior pituitary; opens water channels in the collecting ducts; controlled by negative feedback.</li><li>Alcohol suppresses ADH, so more dilute urine.</li><li>Too little ADH: <b>diabetes insipidus</b>.</li><li>Low pressure: JGA → <b>renin</b> → angiotensin I → (ACE) → <b>angiotensin II</b> → vessels narrow + <b>aldosterone</b> → Na⁺ and water kept.</li><li><b>ANF</b> from stretched atria does the opposite.</li><li>Uremia, stones, glomerulonephritis; dialysis, transplant. Lungs, liver, skin excrete too.</li></ul>',
				'Exam words: osmoreceptor, ADH, vasopressin, posterior pituitary, aquaporin, diuresis, negative feedback, diabetes insipidus, juxtaglomerular apparatus, renin, angiotensin, aldosterone, ANF, uremia, renal calculi, glomerulonephritis.'
			],
			callout: {
				kind: 'next',
				text: 'Next module: muscles, nerves and the senses in depth.'
			},
			changes: ['− body', '+ the ADH loop as a revision card'],
			metrics: { adh: 'sets water kept', urine: 'about 1–1.5 L a day' },
			scene: { entities: loop(2) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'After a few beers someone passes much more urine than after the same amount of water. What is the main reason?',
			choices: [
				{ text: 'Alcohol increases the glomerular filtration rate tenfold' },
				{
					text: 'Alcohol suppresses ADH release, so the collecting ducts take back less water',
					correct: true
				},
				{ text: 'Beer contains urea' },
				{ text: 'Alcohol damages the bladder' }
			],
			explain:
				'With little ADH, the ducts stay watertight, and water the body needs is lost in dilute urine.'
		},
		{
			kind: 'choice',
			question: 'Where is ADH made, and where is it released into the blood?',
			choices: [
				{ text: 'Made in the kidney, released from the adrenal gland' },
				{ text: 'Made and released by the anterior pituitary' },
				{ text: 'Made in the liver, released from the heart' },
				{ text: 'Made in the hypothalamus, released from the posterior pituitary', correct: true }
			],
			explain:
				'Hypothalamic neurons make ADH and carry it to the posterior pituitary, which releases it.'
		},
		{
			kind: 'choice',
			question: 'After heavy bleeding, blood pressure falls. Which chain helps raise it again?',
			choices: [
				{ text: 'Renin → angiotensin II → aldosterone', correct: true },
				{ text: 'ANF → wider vessels → salt loss' },
				{ text: 'Insulin → glucose uptake' },
				{ text: 'Gastrin → stomach acid' }
			],
			explain:
				'The JGA releases renin when pressure falls; angiotensin II narrows vessels and aldosterone makes the kidney keep salt and water.'
		},
		{
			kind: 'choice',
			question: 'A person with diabetes insipidus would most likely have…',
			choices: [
				{ text: 'sugar in their urine' },
				{ text: 'very little, dark urine' },
				{ text: 'large amounts of dilute urine and constant thirst', correct: true },
				{ text: 'high levels of ADH and normal urine' }
			],
			explain:
				'Without enough ADH the collecting ducts cannot take back water, so lots of dilute urine is passed; there is no sugar in it.'
		}
	]
};

export default lesson;
