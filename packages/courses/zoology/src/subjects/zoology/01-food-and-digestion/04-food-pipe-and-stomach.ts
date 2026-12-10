import type { Entity } from '@dfs/engine';
import { digestiveSystem, microbe } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 01, food-pipe-and-stomach.
 * Pictures: the digestive system turned upside down (placement `turn`);
 * a side view of the throat built from segments and polygons (trachea in
 * front, oesophagus behind, the epiglottis a segment that swings shut); a
 * stretch of gut whose squeeze moves with a slider (polygon walls with the
 * same number of points, so they tween); a pH strip; a section of the
 * stomach wall built from rectangles.
 *
 * Facts: stomach holds about 0.8–1.5 L (Guyton); stomach contents pH
 * about 1.5–3.5; oesophagus about 25 cm; H. pylori: Warren and Marshall,
 * Marshall drank a culture in 1984, Nobel Prize 2005. Most peptic ulcers:
 * H. pylori infection or NSAID painkillers (aspirin, ibuprofen).
 */

type Entities = Record<string, Entity>;

// ── Step 1: upside down ─────────────────────────────────────────────────────
function upsideDown(): Entities {
	return {
		// Placement props (turn, origin) are applied by the stage to any entity.
		gut: {
			...digestiveSystem(230, 225, { food: 0, hide: ['salivary'] }),
			turn: 180,
			origin: [230, 225]
		},
		head: text(270, 415, '← mouth, head down', { size: 15, bold: false, anchor: 'start' }),
		q: text(570, 150, '?', { size: 44, tone: 'unknown' }),
		l1: text(570, 220, 'Food still goes “up”', { size: 18 }),
		l2: text(570, 250, 'into the stomach', { size: 18 }),
		l3: text(570, 310, 'Astronauts swallow with no', { size: 16, bold: false }),
		l4: text(570, 335, 'up or down at all', { size: 16, bold: false })
	};
}

// ── Step 2: the throat in side view ─────────────────────────────────────────
function throat(swallow: boolean): Entities {
	const out: Entities = {
		back: polygon([190, 115, 410, 115, 440, 140, 440, 410], { open: true, width: 3 }),
		front: polygon([190, 175, 300, 175, 330, 232, 330, 410], { open: true, width: 3 }),
		tBack: segment(370, 232, 370, 410, { width: 3 }),
		oFront: segment(400, 232, 400, 410, { width: 3 }),
		split: polygon([370, 232, 385, 214, 400, 232], { tone: 'muted', fill: 0.5 }),
		epi: segment(332, 230, swallow ? 378 : 322, swallow ? 222 : 180, { width: 7, tone: 'error' }),
		bolus: circle(swallow ? 420 : 240, swallow ? 330 : 145, 17, { tone: 'given', filled: true }),
		mouthL: text(180, 145, 'mouth', { size: 15, anchor: 'end' }),
		tL: text(300, 425, 'trachea', { size: 15, anchor: 'end' }),
		oL: text(470, 425, 'oesophagus', { size: 15, anchor: 'start' }),
		eL: text(250, 250, 'epiglottis', { size: 15, tone: 'error' }),
		eLn: segment(290, 245, 334, 228, { width: 1.5, tone: 'muted' }),
		note: panel(
			510,
			60,
			260,
			swallow
				? ['epiglottis folds down', 'over the windpipe', 'food slides into the oesophagus']
				: ['epiglottis stands up', 'air flows down the windpipe', 'to the lungs'],
			{
				title: swallow ? 'Swallowing' : 'Breathing',
				size: 15,
				lineH: 30
			}
		)
	};
	for (let i = 0; i < 6; i++)
		out[`ring${i}`] = segment(332, 260 + 28 * i, 368, 260 + 28 * i, { width: 2, tone: 'muted' });
	if (!swallow)
		out.air = segment(350, 140, 350, 330, { arrow: 'end', width: 3, tone: 'blue', label: 'air' });
	return out;
}

// ── Step 3: peristalsis ─────────────────────────────────────────────────────
function peristalsis(pos: number) {
	const k = Math.max(0, Math.min(10, Math.round(pos)));
	const p = 110 + 40 * k; // centre of the squeeze
	const top: number[] = [];
	const bot: number[] = [];
	for (let x = 60; x <= 740; x += 20) {
		const dip = 38 * Math.exp(-(((x - p) / 38) ** 2));
		top.push(x, 170 + dip);
		bot.push(x, 290 - dip);
	}
	return {
		scene: {
			entities: {
				top: polygon(top, { open: true, width: 6, tone: 'accent' }),
				bot: polygon(bot, { open: true, width: 6, tone: 'accent' }),
				food: circle(p + 78, 230, 44, { tone: 'given', filled: true }),
				sq: text(p, 120, 'squeezes', { size: 15, tone: 'accent' }),
				rl: text(Math.min(p + 200, 700), 340, 'relaxed ahead', { size: 15, bold: false }),
				head: text(400, 50, 'mouth end  →  stomach end', { size: 17 }),
				len: text(400, 395, 'oesophagus about 25 cm long; a swallow takes a few seconds', {
					size: 15,
					bold: false
				})
			}
		},
		metrics: { vol: '?', ph: '?' }
	};
}

// ── Step 4: the stomach ─────────────────────────────────────────────────────
function stomach(): Entities {
	return {
		gut: digestiveSystem(200, 225, {
			highlight: 'stomach',
			labels: ['oesophagus', 'stomach', 'smallIntestine'],
			food: 0.12
		}),
		facts: panel(
			555,
			70,
			215,
			[
				'J-shaped bag of muscle',
				'holds about 1–1.5 L',
				'churns for a few hours',
				'acid, pepsin, mucus'
			],
			{
				title: 'The stomach',
				size: 15,
				lineH: 30
			}
		)
	};
}

// ── Step 5: pH strip ────────────────────────────────────────────────────────
const px = (v: number) => 70 + 44 * v + 22;

function phStrip(): Entities {
	const out: Entities = {};
	for (let v = 0; v <= 14; v++) {
		const tone = v < 7 ? 'error' : v === 7 ? 'muted' : 'blue';
		const f = v < 7 ? 0.7 - v * 0.09 : v === 7 ? 0.2 : 0.1 + (v - 7) * 0.08;
		out[`ph${v}`] = rect(70 + 44 * v, 180, 44, 50, { tone, fill: f, width: 1 });
		out[`n${v}`] = text(px(v), 205, String(v), { size: 15 });
	}
	out.acidEnd = text(70, 245, 'more acidic', { size: 14, anchor: 'start', bold: false });
	out.alkEnd = text(730, 245, 'more alkaline', { size: 14, anchor: 'end', bold: false });
	out.lemon = segment(px(2), 140, px(2), 176, { arrow: 'end', width: 2 });
	out.lemonL = text(px(2), 125, 'lemon juice ≈ 2', { size: 15 });
	out.water = segment(px(7), 140, px(7), 176, { arrow: 'end', width: 2 });
	out.waterL = text(px(7), 125, 'pure water 7', { size: 15 });
	out.blood = segment(px(7.4), 290, px(7.4), 234, { arrow: 'end', width: 2 });
	out.bloodL = text(px(7.4), 305, 'blood ≈ 7.4', { size: 15 });
	out.stom = segment(px(1.5), 270, px(3.5), 270, { width: 6, tone: 'error' });
	out.stomL = text(px(2.5), 295, 'stomach 1.5–3.5', { size: 16, tone: 'error' });
	out.job1 = text(400, 360, 'Acid kills most microbes swallowed with food', { size: 16 });
	out.job2 = text(400, 392, 'and switches on pepsin, which cuts proteins into shorter chains', {
		size: 16,
		bold: false
	});
	return out;
}

// ── Steps 6–7: the stomach wall ─────────────────────────────────────────────
function wall(ulcer: boolean): Entities {
	const notch = ulcer ? 1 : 0;
	const out: Entities = {
		inside: text(300, 70, 'inside the stomach: acid and pepsin', { size: 16 }),
		mucus: polygon(
			[
				80,
				150,
				250,
				150,
				270,
				150 + 52 * notch,
				330,
				150 + 52 * notch,
				350,
				150,
				540,
				150,
				540,
				200,
				80,
				200
			],
			{ tone: 'teal', fill: 0.45 }
		),
		muscle: rect(80, 290, 460, 70, { tone: 'accent', fill: 0.35 }),
		mL: text(560, 175, 'mucus layer', { size: 15, anchor: 'start' }),
		cL: text(560, 245, 'lining cells', { size: 15, anchor: 'start' }),
		muL: text(560, 325, 'muscle', { size: 15, anchor: 'start' })
	};
	for (let i = 0; i < 12; i++) {
		const hurt = ulcer && (i === 5 || i === 6);
		out[`c${i}`] = rect(82 + 38 * i, 204, 36, 82, {
			tone: 'given',
			fill: 0.3,
			width: 1.5,
			alpha: hurt ? 0.15 : 1
		});
		out[`k${i}`] = circle(100 + 38 * i, 260, 7, {
			tone: 'unknown',
			filled: true,
			alpha: hurt ? 0.15 : 1
		});
	}
	if (ulcer) {
		out.hp1 = microbe(150, 175, 'spirillum', { s: 0.22 });
		out.hp2 = microbe(440, 172, 'spirillum', { s: 0.22 });
		out.hpL = text(150, 120, '$\\textit{H. pylori}$', { size: 15, tone: 'result' });
		out.ulL = text(300, 395, 'ulcer: acid reaches the unprotected wall', {
			size: 16,
			tone: 'error'
		});
		out.ulLn = segment(300, 380, 300, 262, { width: 1.5, tone: 'muted', dashed: true });
	} else {
		out.prot = text(300, 395, 'pepsin is made switched off, and only switches on in the acid', {
			size: 15,
			bold: false
		});
	}
	return out;
}

// ── Step 8: leaving the stomach ─────────────────────────────────────────────
function leaving(): Entities {
	return {
		gut: digestiveSystem(230, 225, { highlight: ['stomach', 'oesophagus'], food: 0.2 }),
		topRing: circle(264, 129, 8, { tone: 'error', filled: true }),
		topLn: segment(272, 127, 420, 110, { width: 1.5, tone: 'muted' }),
		topL: text(430, 100, 'ring of muscle at the top:', { size: 15, anchor: 'start' }),
		topL2: text(430, 124, 'keeps acid out of the oesophagus', {
			size: 15,
			anchor: 'start',
			bold: false
		}),
		pyl: circle(242, 219, 8, { tone: 'error', filled: true }),
		pylLn: segment(250, 219, 420, 250, { width: 1.5, tone: 'muted' }),
		pylL: text(430, 245, 'pylorus, a ring at the outlet:', { size: 15, anchor: 'start' }),
		pylL2: text(430, 269, 'lets chyme out a little at a time', {
			size: 15,
			anchor: 'start',
			bold: false
		})
	};
}

const lesson: LessonInput = {
	id: 'food-pipe-and-stomach',
	title: 'Swallowing upside down, and the acid stomach',
	summary:
		'You can swallow while hanging upside down, so gravity is not what moves food. How the oesophagus pushes it, and how the stomach holds strong acid without digesting itself.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['teeth-and-mouth'],
	metrics: [
		{ key: 'vol', label: 'Stomach holds' },
		{ key: 'ph', label: 'Stomach pH' }
	],
	goals: [
		{ text: 'Explain how the epiglottis keeps food out of the windpipe', step: 2 },
		{ text: 'Describe peristalsis and why it works upside down', step: 3 },
		{ text: 'State what hydrochloric acid, pepsin and mucus do in the stomach', step: 5 },
		{ text: 'Explain what causes most stomach ulcers', step: 7 }
	],
	steps: [
		{
			short: 'Upside down',
			chapter: 'problem',
			title: 'How does food go “up” to your stomach?',
			body: [
				'Gymnasts and yoga teachers can drink water while standing on their heads. Astronauts eat and swallow in orbit, where there is no up or down at all.',
				'So food does not simply fall into your stomach. <b>What moves it?</b>'
			],
			changes: ['+ the digestive system, upside down', '+ food in the mouth', '+ “?”'],
			metrics: { vol: '?', ph: '?' },
			scene: { entities: upsideDown() }
		},
		{
			short: 'Swallowing',
			chapter: 'explore',
			title: 'One throat, two pipes',
			body: [
				'At the back of your throat, two pipes begin. The <b>trachea</b> (windpipe) in front carries air to the lungs. The <b>oesophagus</b> (food pipe) behind it carries food to the stomach.',
				'When you swallow, the voice box rises and a flap of cartilage, the <b>epiglottis</b>, folds down over the windpipe, so food goes the right way. Switch between breathing and swallowing.'
			],
			callout: {
				kind: 'warn',
				text: 'Talking or laughing with food in your mouth can open the airway at the wrong moment. Then food “goes down the wrong way” and you cough to clear it.'
			},
			changes: [
				'− digestive system',
				'+ the throat from the side',
				'+ switch: breathing, swallowing'
			],
			metrics: { vol: '?', ph: '?' },
			interact: {
				kind: 'toggle',
				key: 'mode',
				label: 'Show',
				value: 'swallow',
				options: [
					{ value: 'breathe', label: 'Breathing' },
					{ value: 'swallow', label: 'Swallowing' }
				]
			},
			scene: { entities: throat(true) },
			live: (v) => ({ scene: { entities: throat(String(v.mode) !== 'breathe') } })
		},
		{
			short: 'Peristalsis',
			chapter: 'explore',
			title: 'A wave of squeezing',
			body: [
				'The wall of the oesophagus is a tube of muscle. A ring of it <b>squeezes just behind</b> the food while the part ahead relaxes, and the squeeze travels down the tube like a wave. Drag the slider.',
				'This wave is called <b>peristalsis</b>. Because it pushes the food, it works with gravity, against it, or with none at all. The same waves move food through your whole gut.'
			],
			callout: {
				kind: 'tip',
				text: 'You can watch the same thing in a snake swallowing an egg, or squeeze toothpaste along its tube from the closed end.'
			},
			changes: ['− throat', '+ a stretch of food pipe with a moving squeeze', '+ slider'],
			metrics: peristalsis(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'p', label: 'The wave moves on', min: 0, max: 10, step: 1, value: 0 }]
			},
			scene: peristalsis(0).scene,
			live: (v) => peristalsis(Number(v.p) || 0)
		},
		{
			short: 'The stomach',
			chapter: 'explore',
			title: 'A muscular bag that churns',
			body: [
				'The oesophagus ends in the <b>stomach</b>, a J-shaped bag of muscle on the left side of your upper abdomen. After a big meal it stretches to hold roughly 1 to 1.5 litres.',
				'For a few hours its walls squeeze and churn, mixing food with <b>gastric juice</b> made by millions of tiny glands in its lining.'
			],
			changes: [
				'− food pipe',
				'+ the digestive system, stomach highlighted',
				'+ food in the stomach'
			],
			metrics: { vol: '1–1.5 L', ph: '?' },
			scene: { entities: stomach() }
		},
		{
			short: 'Acid',
			chapter: 'explore',
			title: 'Acid strong enough to sting',
			body: [
				'Gastric juice contains <b>hydrochloric acid</b>. The stomach’s contents usually have a pH of about 1.5 to 3.5, roughly as acidic as lemon juice. The acid kills most of the microbes you swallow.',
				'It also switches on <b>pepsin</b>, an enzyme that starts digesting <b>proteins</b>, cutting their long chains into shorter ones.'
			],
			callout: {
				kind: 'concept',
				text: 'pH measures acidity: 7 is neutral, lower is acidic, higher is alkaline. Each step down is ten times more acidic.'
			},
			changes: ['− digestive system', '+ a pH scale', '+ the stomach’s range on it'],
			metrics: { vol: '1–1.5 L', ph: '1.5–3.5' },
			scene: { entities: phStrip() }
		},
		{
			short: 'Why not digested?',
			chapter: 'derive',
			title: 'Why doesn’t the stomach digest itself?',
			body: [
				'The stomach wall is made of protein, and pepsin digests protein. So why does it survive? Its lining cells pour out a thick layer of <b>mucus</b> mixed with bicarbonate, which neutralises acid right next to the wall.',
				'Pepsin is also made in a switched-off form that only switches on in the acid, away from the cells. And lining cells that do get damaged are replaced within days.'
			],
			changes: ['− pH scale', '+ a section of the stomach wall: mucus, lining cells, muscle'],
			metrics: { vol: '1–1.5 L', ph: '1.5–3.5' },
			scene: { entities: wall(false) }
		},
		{
			short: 'Ulcers',
			chapter: 'prove',
			title: 'The doctor who drank bacteria',
			body: [
				'An <b>ulcer</b> is an open sore where acid has eaten into the wall. For decades doctors blamed stress and spicy food. In the early 1980s, Robin Warren and Barry Marshall in Australia found a spiral bacterium, <b><i>Helicobacter pylori</i></b>, living under the mucus of people with ulcers.',
				'Few believed them, so in 1984 Marshall drank a culture of it and developed stomach inflammation within about a week. Ulcers it causes are now cured with antibiotics, and the pair won the 2005 Nobel Prize.'
			],
			callout: {
				kind: 'warn',
				text: 'Spicy food alone does not cause ulcers. Most are caused by <i>H. pylori</i> infection or by regular use of painkillers such as aspirin and ibuprofen, which thin the protective mucus.'
			},
			changes: ['+ H. pylori in the mucus', '~ a gap in the mucus and damaged cells: an ulcer'],
			metrics: { vol: '1–1.5 L', ph: '1.5–3.5' },
			scene: { entities: wall(true) }
		},
		{
			short: 'Out of the stomach',
			chapter: 'explore',
			title: 'Two rings of muscle',
			body: [
				'Churned food becomes <b>chyme</b>, a thick, acidic liquid. A ring of muscle at the outlet, the <b>pylorus</b>, opens a little at a time to let it into the small intestine.',
				'Another ring at the top keeps acid out of the oesophagus, whose lining has no thick mucus. When it leaks, acid burns the oesophagus: <b>heartburn</b>, which has nothing to do with the heart.'
			],
			changes: [
				'− stomach wall',
				'+ the digestive system',
				'+ the two rings of muscle',
				'~ food at the outlet'
			],
			metrics: { vol: '1–1.5 L', ph: '1.5–3.5' },
			scene: { entities: leaving() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>epiglottis</b> folds over the trachea when you swallow, so food enters the <b>oesophagus</b>.</li><li><b>Peristalsis</b>, waves of muscle squeezing, pushes food, so it works upside down and in space.</li><li>The stomach churns food with <b>hydrochloric acid</b> (pH about 1.5–3.5) and <b>pepsin</b>, which starts protein digestion.</li><li><b>Mucus</b> protects the wall; most ulcers come from <i>H. pylori</i> or painkillers, not spicy food alone.</li><li>The <b>pylorus</b> releases <b>chyme</b> bit by bit.</li></ul>',
				'If a doctor asks about your painkiller use when you have stomach pain, now you know why.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the small intestine, where food finally gets into your body.'
			},
			changes: ['− the rings', '+ the oesophagus and stomach labelled'],
			metrics: { vol: '1–1.5 L', ph: '1.5–3.5' },
			scene: {
				entities: {
					gut: digestiveSystem(230, 225, {
						labels: ['oesophagus', 'stomach', 'smallIntestine'],
						highlight: ['oesophagus', 'stomach'],
						food: 0.2
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A person doing a handstand drinks some water. It still reaches their stomach because…',
			choices: [
				{ text: 'water flows uphill in narrow tubes' },
				{ text: 'muscle in the oesophagus squeezes it along in waves', correct: true },
				{ text: 'the stomach sucks it in' },
				{ text: 'the epiglottis pumps it down' }
			],
			explain:
				'Peristalsis, a wave of muscle squeezing behind the food, pushes it whichever way up you are.'
		},
		{
			kind: 'choice',
			question: 'Which flap normally stops food from entering the windpipe?',
			choices: [
				{ text: 'The pylorus' },
				{ text: 'The tongue' },
				{ text: 'The epiglottis', correct: true }
			],
			explain: 'When you swallow, the epiglottis folds down over the opening of the trachea.'
		},
		{
			kind: 'choice',
			question: 'What causes most stomach ulcers?',
			choices: [
				{ text: 'Eating spicy food' },
				{
					text: '<i>H. pylori</i> infection or regular painkillers such as aspirin',
					correct: true
				},
				{ text: 'Swallowing too much air' },
				{ text: 'Drinking too much water with meals' }
			],
			explain:
				'Warren and Marshall showed that the bacterium <i>H. pylori</i> causes most ulcers; painkillers that thin the mucus cause many others.'
		},
		{
			kind: 'choice',
			question: 'Pepsin, the enzyme switched on by stomach acid, starts the digestion of…',
			choices: [
				{ text: 'proteins', correct: true },
				{ text: 'starch' },
				{ text: 'fats' },
				{ text: 'fibre' }
			],
			explain:
				'Pepsin cuts the long chains of proteins into shorter pieces; starch was started on in the mouth.'
		}
	]
};

export default lesson;
