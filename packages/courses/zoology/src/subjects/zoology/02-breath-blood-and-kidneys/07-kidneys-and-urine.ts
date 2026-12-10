import type { Entity } from '@dfs/engine';
import { bodyOutline, nephron } from '@dfs/kit-bio-2d';
import { glass } from '@dfs/kit-chem-2d';
import { panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 02, `kidneys-and-urine`.
 * NCERT: each kidney about 10–12 cm long; about one million nephrons per
 * kidney; about 180 L of filtrate a day, nearly 99 % reabsorbed, about
 * 1–1.5 L of urine. Urea is made in the liver from surplus amino acids.
 * ADH (made in the hypothalamus, released from the pituitary) makes the
 * collecting ducts take back more water; alcohol lowers ADH release.
 * Haemodialysis: blood runs past a thin membrane bathed in dialysis fluid
 * that has no urea, so urea and excess salts diffuse out; typically about
 * three sessions a week of about four hours.
 * Built here from generic shapes: the filtrate-vs-urine bars and the
 * dialysis machine.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

const FILTER = ['afferent', 'efferent', 'glomerulus', 'capsule'];

// ── Step 1: three glasses ───────────────────────────────────────────────────
function threeGlasses(): Entities {
	const rows: [number, number, string, string][] = [
		[180, 0.12, 'after lots of water', 'pale, lots of it'],
		[400, 0.4, 'a usual day', 'straw yellow'],
		[620, 0.85, 'hot day, little water', 'dark, very little']
	];
	const out: Entities = {
		q: T(400, 70, 'Same kidneys. Why so different?', 20, { tone: 'unknown' })
	};
	rows.forEach(([x, a, l, n], i) => {
		out[`g${i}`] = glass('beaker', x, 300, {
			fill: i === 2 ? 0.3 : i === 1 ? 0.5 : 0.8,
			liquid: 'given',
			liquidAlpha: a
		});
		out[`l${i}`] = T(x, 340, l, 17);
		out[`n${i}`] = T(x, 366, n, 15, { bold: false });
	});
	return out;
}

// ── Step 2: excretion vs egestion ───────────────────────────────────────────
function twoWastes(): Entities {
	return {
		ex: panel(
			50,
			90,
			330,
			[
				'made by your own cells',
				'urea: from extra protein',
				'→ removed by the kidneys',
				'carbon dioxide → by the lungs'
			],
			{
				title: 'Excretion',
				size: 17,
				highlight: 1
			}
		),
		eg: panel(
			420,
			90,
			330,
			[
				'never entered your cells',
				'undigested food, fibre',
				'→ leaves as faeces',
				'that is the gut’s job'
			],
			{
				title: 'Egestion',
				size: 17
			}
		),
		line: T(400, 340, 'Urine is excretion. Faeces are mostly egestion.', 18, { tone: 'accent' })
	};
}

// ── Step 6: 180 L in, 1.5 L out ─────────────────────────────────────────────
function bigNumbers(): Entities {
	const H = 300; // 180 L
	const h = (1.5 / 180) * H;
	return {
		fil: rect(170, 380 - H, 120, H, { tone: 'given', fill: 0.25, width: 2 }),
		filL: T(230, 50, 'filtered each day: about 180 L', 17),
		filN: T(230, 405, 'about nine 20-litre water cans', 15, { bold: false }),
		uri: rect(470, 380 - h, 120, h, { tone: 'given', fill: 0.9, width: 2 }),
		uriL: T(530, 340, 'urine: about 1.5 L', 17),
		uriN: T(530, 405, 'the thin sliver at the bottom', 15, { bold: false }),
		back: arrow(300, 200, 450, 200, 'blue', 3),
		backL: T(375, 175, 'over 99 % taken back', 16, { tone: 'blue' })
	};
}

// ── Step 7: thirsty or not (toggle) ─────────────────────────────────────────
function adh(state: string) {
	const hot = state === 'hot';
	return {
		scene: {
			entities: {
				n: nephron(300, 225, {
					s: 0.9,
					highlight: ['collectingDuct'],
					labels: ['collectingDuct'],
					flow: true,
					phase: 0.5
				}),
				g: glass('beaker', 650, 300, {
					fill: hot ? 0.25 : 0.8,
					liquid: 'given',
					liquidAlpha: hot ? 0.85 : 0.12
				}),
				gL: T(650, 340, hot ? 'little, dark urine' : 'lots of pale urine', 16),
				h: T(650, 90, hot ? 'more ADH' : 'little ADH', 20, { tone: hot ? 'accent' : 'blue' }),
				h2: T(650, 118, hot ? 'ducts take back more water' : 'ducts let water pass', 15, {
					bold: false
				})
			} as Entities
		},
		metrics: { urine: hot ? 'small, dark' : 'large, pale' }
	};
}

// ── Step 8: dialysis ────────────────────────────────────────────────────────
function dialysis(): Entities {
	return {
		box: rect(300, 130, 220, 180, { tone: 'ink', fill: 0.04, width: 2.5 }),
		boxL: T(410, 110, 'dialyser', 17),
		mem: segment(300, 220, 520, 220, { width: 3, tone: 'teal', dashed: true }),
		memL: T(540, 220, 'thin membrane', 15, { tone: 'teal', anchor: 'start' }),
		bIn: arrow(80, 175, 295, 175, 'error', 5),
		bInL: T(160, 150, 'blood from arm', 15, { tone: 'error' }),
		bOut: arrow(525, 175, 740, 175, 'error', 5),
		bOutL: T(660, 150, 'cleaned blood back', 15, { tone: 'error' }),
		fIn: arrow(740, 275, 525, 275, 'blue', 4),
		fInL: T(660, 300, 'fresh fluid, no urea', 15, { tone: 'blue' }),
		fOut: arrow(295, 275, 80, 275, 'blue', 4),
		fOutL: T(160, 300, 'used fluid, with urea', 15, { tone: 'blue' }),
		u1: arrow(370, 190, 370, 250, 'given', 3),
		u2: arrow(450, 190, 450, 250, 'given', 3),
		uL: T(410, 340, 'urea and extra salt diffuse out; cells and proteins stay', 16, {
			tone: 'given'
		}),
		time: T(410, 395, 'Usually about 3 sessions a week, about 4 hours each', 16, { bold: false })
	};
}

const lesson: LessonInput = {
	id: 'kidneys-and-urine',
	title: 'The kidneys: why urine is darker when you’re thirsty',
	summary:
		'Your kidneys filter about 180 litres of fluid a day and take almost all of it back. How much water they return decides whether your urine is pale or dark.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['blood-vessels'],
	metrics: [
		{ key: 'filtered', label: 'Filtered each day' },
		{ key: 'urine', label: 'Urine each day' },
		{ key: 'nephrons', label: 'Nephrons per kidney' }
	],
	goals: [
		{ text: 'Tell excretion apart from egestion', step: 2 },
		{ text: 'Describe filtration at the glomerulus', step: 4 },
		{ text: 'Explain reabsorption, and why 180 L becomes 1.5 L', step: 6 },
		{ text: 'Explain why urine is dark when you are short of water', step: 7 },
		{ text: 'Describe what dialysis does', step: 8 }
	],
	steps: [
		{
			short: 'Pale or dark?',
			chapter: 'problem',
			title: 'Pale after lots of water, dark on a hot day',
			body: [
				'Drink several glasses of water and within an hour you pass a lot of pale urine. Spend a hot afternoon outdoors without a drink, and you pass very little, and it is dark yellow.',
				'Same kidneys, same person. How do the kidneys decide how much water to let go?'
			],
			changes: ['+ three glasses of urine', '+ the question'],
			metrics: { filtered: '?', urine: '?', nephrons: '?' },
			scene: { entities: threeGlasses() }
		},
		{
			short: 'What is waste?',
			chapter: 'explore',
			title: 'Excretion is not the same as egestion',
			body: [
				'Your cells break down extra protein. Its nitrogen is turned, mostly in the liver, into <b>urea</b>, which is poisonous if it builds up. Removing waste <b>made by the body’s own cells</b> is <b>excretion</b>. The kidneys excrete urea; the lungs excrete carbon dioxide.',
				'Faeces are different: they are mostly undigested food (such as fibre) and gut bacteria, which were never part of your own cells. Getting rid of that is <b>egestion</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Excretion and egestion are often mixed up. A simple test: was the waste ever made inside your cells? If yes, it is excretion.'
			},
			changes: ['− glasses', '+ two cards: excretion and egestion'],
			metrics: { filtered: '?', urine: '?', nephrons: '?' },
			scene: { entities: twoWastes() }
		},
		{
			short: 'Where they are',
			chapter: 'explore',
			title: 'Two bean-shaped organs at the back of your belly',
			body: [
				'Your two <b>kidneys</b> sit against the back wall of the abdomen, at about waist level and partly sheltered by the lowest ribs, one on each side of the spine. Each is about 10–12 cm long, roughly the size of a fist.',
				'A tube from each, the <b>ureter</b>, carries urine down to the <b>bladder</b>, which stores it. A single tube, the <b>urethra</b>, takes it out of the body.'
			],
			callout: {
				kind: 'tip',
				text: 'One healthy kidney can do the work of two. That is why a living person can donate a kidney.'
			},
			changes: ['− cards', '+ body outline, kidneys and bladder highlighted'],
			metrics: { filtered: '?', urine: '?', nephrons: '?' },
			scene: {
				entities: {
					b: bodyOutline(330, 225, {
						highlight: ['kidneys', 'bladder'],
						labels: ['kidneys', 'bladder']
					}),
					p: panel(
						520,
						140,
						240,
						[
							'kidneys: make urine',
							'ureters: carry it down',
							'bladder: stores it',
							'urethra: lets it out'
						],
						{
							size: 16,
							lineH: 32
						}
					)
				}
			}
		},
		{
			short: 'The filter',
			chapter: 'explore',
			title: 'Each kidney has about a million tiny filters',
			body: [
				'Each kidney holds about a million <b>nephrons</b> (<i>nephr-</i> = kidney). Each starts with a knot of capillaries, the <b>glomerulus</b>, inside a cup called <b>Bowman’s capsule</b>.',
				'Blood arrives through a wide vessel and leaves through a narrower one, so the pressure in the knot is high. It squeezes water, salts, glucose, amino acids and urea out into the cup. <b>Blood cells and big proteins stay behind.</b> This is <b>filtration</b>.'
			],
			changes: ['− body', '+ the start of a nephron: glomerulus and capsule'],
			metrics: { filtered: '?', urine: '?', nephrons: 'about 1 million' },
			scene: {
				entities: {
					n: nephron(400, 225, { show: FILTER, labels: FILTER, highlight: ['glomerulus'] })
				}
			}
		},
		{
			short: 'Taking it back',
			chapter: 'explore',
			title: 'The tubule takes back what the body needs',
			body: [
				'The filtered fluid then flows along a long, looped tube: the <b>tubule</b>. Its cells pump back into the blood <b>all the glucose</b> (in a healthy person), most of the salts and amino acids, and most of the water. This is <b>reabsorption</b>.',
				'Much of the urea is left in the tube. What is left at the end runs into a <b>collecting duct</b>, and that is urine.'
			],
			callout: {
				kind: 'concept',
				text: 'Glucose in urine is a warning sign. In untreated diabetes, blood sugar is so high that the tubules cannot take it all back.'
			},
			changes: ['+ the whole nephron with its tubule', '+ fluid flowing along it'],
			metrics: { filtered: '?', urine: '?', nephrons: 'about 1 million' },
			scene: { entities: { n: nephron(400, 225, { labels: true, flow: true, phase: 1 }) } }
		},
		{
			short: '180 L → 1.5 L',
			chapter: 'derive',
			title: 'Filter almost everything, keep almost everything',
			body: [
				'Your kidneys filter about <b>180 litres</b> of fluid a day, many times all the blood you have. Yet you pass only about <b>1 to 1.5 litres</b> of urine. So over 99 % of the water is taken back.',
				'Why filter so much only to take it back? Because filtering everything is fast and catches any waste. The body then keeps what it wants, and can fine-tune exactly how much water and salt it lets go.'
			],
			changes: ['− nephron', '+ a 180 L bar and a 1.5 L sliver'],
			metrics: { filtered: 'about 180 L', urine: 'about 1–1.5 L', nephrons: 'about 1 million' },
			scene: { entities: bigNumbers() }
		},
		{
			short: 'Thirsty kidneys',
			chapter: 'insight',
			title: 'A hormone decides how much water goes back',
			body: [
				'Switch between lots of water and a hot day. When your body is short of water, the brain releases more of a hormone called <b>ADH</b> (antidiuretic hormone). ADH makes the collecting ducts take back <b>more water</b>. Less, more concentrated urine: dark.',
				'After lots of water, ADH falls, the ducts let water through, and you pass plenty of <b>pale</b> urine.'
			],
			callout: {
				kind: 'tip',
				text: 'Alcohol lowers ADH release, so you pass more urine and can end up short of water. That is part of a hangover.'
			},
			changes: [
				'− bars',
				'+ nephron with the collecting duct highlighted',
				'+ switch: lots of water or hot day'
			],
			metrics: { ...adh('water').metrics, filtered: 'about 180 L', nephrons: 'about 1 million' },
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'Your day',
				value: 'water',
				options: [
					{ value: 'water', label: 'Lots of water' },
					{ value: 'hot', label: 'Hot, no drink' }
				]
			},
			scene: adh('water').scene,
			live: (v) => {
				const r = adh(String(v.state));
				return {
					scene: r.scene,
					metrics: { ...r.metrics, filtered: 'about 180 L', nephrons: 'about 1 million' }
				};
			}
		},
		{
			short: 'When kidneys fail',
			chapter: 'technique',
			title: 'Dialysis: a machine that does the filtering',
			body: [
				'If both kidneys fail, urea and salts build up and water collects in the body. In <b>haemodialysis</b>, blood is led from an arm through a machine, past a thin membrane. On the other side flows a fluid with the salts the body needs but <b>no urea</b>.',
				'Urea and extra salt diffuse out across the membrane; blood cells and proteins are too big to cross. The cleaned blood goes back into the body.'
			],
			callout: {
				kind: 'concept',
				text: 'Dialysis keeps a person alive but takes many hours every week. A kidney transplant, often from a family member, can free them from it.'
			},
			changes: ['− nephron', '+ a dialyser: blood one way, fluid the other'],
			metrics: { filtered: 'about 180 L', urine: 'about 1–1.5 L', nephrons: 'about 1 million' },
			scene: { entities: dialysis() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Excretion</b> removes waste the body made (urea, CO₂); <b>egestion</b> removes undigested food.</li><li>Kidney → ureter → bladder → urethra. About a million <b>nephrons</b> per kidney.</li><li><b>Filtration</b> at the glomerulus; <b>reabsorption</b> along the tubule. About 180 L filtered, 1–1.5 L of urine a day.</li><li><b>ADH</b> makes the collecting ducts take back more water: dark urine when you are short of water.</li><li><b>Dialysis</b> filters blood across a membrane when kidneys fail.</li></ul>',
				'Exam words: excretion, urea, nephron, glomerulus, Bowman’s capsule, filtration, reabsorption, ADH, dialysis.'
			],
			callout: {
				kind: 'next',
				text: 'Next: why do you go red in the heat and pale in the cold?'
			},
			changes: ['− dialyser', '+ the full nephron with cortex and medulla, as a revision card'],
			metrics: { filtered: 'about 180 L', urine: 'about 1–1.5 L', nephrons: 'about 1 million' },
			scene: { entities: { n: nephron(400, 225, { labels: true, vessels: true, zones: true }) } }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which of these is excretion?',
			choices: [
				{ text: 'Passing faeces' },
				{ text: 'Breathing out carbon dioxide', correct: true },
				{ text: 'Spitting out a seed' },
				{ text: 'Vomiting' }
			],
			explain:
				'Carbon dioxide is made by the body’s own cells in respiration, so removing it is excretion.'
		},
		{
			kind: 'choice',
			question: 'In a healthy person, which of these is NOT normally found in urine?',
			choices: [
				{ text: 'Urea' },
				{ text: 'Water' },
				{ text: 'Salts' },
				{ text: 'Glucose', correct: true }
			],
			explain: 'All the filtered glucose is taken back in the tubule, so healthy urine has none.'
		},
		{
			kind: 'choice',
			question: 'After a long run in the heat without water, what happens in your kidneys?',
			choices: [
				{ text: 'They stop filtering blood' },
				{ text: 'More ADH makes the ducts take back more water', correct: true },
				{ text: 'Less ADH lets more water out' }
			],
			explain:
				'Short of water, the brain releases more ADH, so more water returns to the blood and urine becomes small and dark.'
		},
		{
			kind: 'number',
			question:
				'The kidneys filter 180 L a day and you pass 1.8 L of urine. What percentage of the filtered fluid was taken back?',
			answer: 99,
			tolerance: 0.1,
			unit: '%',
			explain: '$180 - 1.8 = 178.2$ L taken back, and $178.2 / 180 = 0.99$, so 99 %.'
		}
	]
};

export default lesson;
