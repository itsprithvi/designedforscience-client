import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/05-acids-bases-salts/08-titration.md
 * 25.0 cm³ of hydrochloric acid; end point at 20.0 cm³ of sodium hydroxide.
 * Acid left = (20 − V) ÷ 20. Phenolphthalein: colourless below about pH 8.2,
 * pink above (one drop past 20.00 cm³ gives pH 10.1, python3).
 * Results: 21.50 (rough), 20.05, 19.95, 20.00; mean of runs 1–3 = 20.00.
 * The burette (50 cm³ scale) keeps the id `bur` so its level falls; the
 * flask keeps `flask` so its colour changes. No kit entity for a white tile
 * or a burette close-up: a rect, and segments with a polygon meniscus.
 */

type Entities = Record<string, Entity>;

const ALKALI = '#e3eef2';
const ACID = '#d8e6ec';

function colourAt(v: number): { liquid: string; alpha: number; word: string } {
	if (v < 20) return { liquid: ALKALI, alpha: 0.45, word: 'colourless' };
	if (v === 20) return { liquid: '#f4b6d2', alpha: 0.6, word: 'pale pink' };
	if (v < 21.5) return { liquid: '#e0559a', alpha: 0.55, word: 'pink' };
	return { liquid: '#d6337f', alpha: 0.65, word: 'bright pink' };
}

/** Burette, flask and white tile after v cm³ of alkali. */
function rig(v: number): Entities {
	const c = colourAt(v);
	return {
		bur: glass('burette', 250, 290, {
			w: 24,
			h: 260,
			fill: 1 - v / 50,
			liquid: ALKALI,
			liquidAlpha: 0.6
		}),
		burL: text(165, 70, 'burette', { size: 16 }),
		burL2: text(150, 95, 'sodium hydroxide', { size: 15, bold: false }),
		flask: glass('conical', 250, 410, {
			w: 130,
			h: 110,
			fill: 0.3 + v * 0.006,
			liquid: c.liquid,
			liquidAlpha: c.alpha
		}),
		tile: rect(160, 410, 180, 10, { tone: 'muted', fill: 0.4, width: 1.5 }),
		flaskL: text(100, 360, '25.0 cm³ acid', { size: 16 }),
		flaskL2: text(100, 383, '+ phenolphthalein', { size: 15, bold: false })
	};
}

function adding(v: number) {
	const c = colourAt(v);
	const left = v >= 20 ? 'none' : `${Math.round(((20 - v) / 20) * 100)}%`;
	const word = v === 20 ? 'pale pink: end point' : v > 20 ? 'pink: too far' : c.word;
	const ents: Entities = {
		...rig(v),
		facts: panel(
			430,
			50,
			340,
			[`Alkali added: ${v.toFixed(1)} cm³`, `Acid left: ${left}`, `Colour: ${word}`],
			{ title: 'In the flask', size: 18, highlight: 2 }
		),
		ph1: text(600, 235, 'phenolphthalein:', { size: 16 }),
		ph2: text(600, 260, 'colourless in acid, pink in alkali', { size: 16, bold: false })
	};
	if (v >= 18 && v < 20)
		ents.flash = text(600, 315, 'pink flashes, then fades as you swirl', {
			size: 16,
			tone: 'accent'
		});
	return {
		scene: { entities: ents },
		metrics: { added: `${v.toFixed(1)} cm³`, colour: c.word, titre: '?' }
	};
}

function firstTry(revealed: boolean): Entities {
	const out: Entities = {
		...rig(21.5),
		facts: panel(
			430,
			50,
			340,
			['Start reading: 0.00 cm³', 'End reading: 21.50 cm³', 'Alkali added: 21.50 cm³'],
			{ title: 'First try', size: 18, highlight: 2 }
		)
	};
	if (revealed) {
		out.r1 = text(600, 250, 'rough titration:', { size: 17, tone: 'result' });
		out.r2 = text(600, 275, 'the end point is a little lower', { size: 17, tone: 'result' });
	}
	return out;
}

// ── Step 4: results and the burette close-up ───────────────────────────────
const yOf = (v: number) => 80 + (v - 20) * 200;

function results(revealed: boolean): Entities {
	const out: Entities = {
		runs: table(
			20,
			60,
			[
				['Run', 'Start (cm³)', 'End (cm³)', 'Titre (cm³)'],
				['rough', '0.00', '21.50', '21.50'],
				['1', '0.50', '20.55', '20.05'],
				['2', '1.20', '21.15', '19.95'],
				['3', '0.00', '20.00', '20.00']
			],
			{ colW: [90, 110, 110, 110], rowH: 46, size: 16 }
		),
		mean: text(230, 330, 'Mean of runs 1, 2 and 3 = ?', { size: 20 }),
		zoomT: text(670, 50, 'close-up: end of run 1', { size: 16 }),
		liq: rect(640, 186, 60, 114, { tone: 'blue', fill: 0.15, width: 0.5 }),
		men: polygon([640, 182, 655, 188, 670, 190, 685, 188, 700, 182], {
			open: true,
			tone: 'blue',
			width: 2.5
		}),
		wallL: segment(640, 80, 640, 300, { width: 2.5 }),
		wallR: segment(700, 80, 700, 300, { width: 2.5 }),
		eye: segment(705, 190, 728, 190, { width: 2, dashed: true, tone: 'accent' }),
		eyeL: text(756, 190, '20.55', { size: 14, tone: 'accent' })
	};
	for (let i = 0; i <= 10; i++) {
		const long = i % 5 === 0;
		const y = yOf(20 + i / 10);
		out[`t${i}`] = segment(640, y, 640 + (long ? 18 : 10), y, { width: 1.5 });
	}
	out.n0 = text(610, yOf(20), '20.0', { size: 15, bold: false });
	out.n5 = text(610, yOf(20.5), '20.5', { size: 15, bold: false });
	out.n10 = text(610, yOf(21), '21.0', { size: 15, bold: false });
	if (revealed) {
		out.mean = text(230, 330, 'Mean of runs 1, 2 and 3:', { size: 20 });
		out.ans = text(230, 370, '= 20.00 cm³', { size: 22, tone: 'result' });
	}
	return out;
}

// ── Step 5: two acids as ions ───────────────────────────────────────────────
function twoAcids(): Entities {
	const out: Entities = {
		bA: glass('beaker', 130, 330, {
			w: 200,
			h: 180,
			fill: 0.75,
			liquid: ACID,
			liquidAlpha: 0.5,
			label: 'acid A'
		}),
		bB: glass('beaker', 370, 330, {
			w: 200,
			h: 180,
			fill: 0.75,
			liquid: ACID,
			liquidAlpha: 0.5,
			label: 'acid B'
		}),
		needA: text(130, 120, 'needs 10 $\\ce{OH-}$', { size: 18, w: 200 }),
		needB: text(370, 120, 'needs 5 $\\ce{OH-}$', { size: 18, w: 200 }),
		tA: text(130, 380, 'titre 20.0 cm³', { size: 17 }),
		tB: text(370, 380, 'titre 10.0 cm³', { size: 17 }),
		why: panel(
			480,
			150,
			300,
			['One OH⁻ cancels one H⁺', 'Each 2 cm³ of alkali: one OH⁻', 'Half the titre: half the acid'],
			{ title: 'Why', size: 16, highlight: 2 }
		)
	};
	const h = (x: number, y: number) => counter(x, y, { r: 16, tone: 'error', text: '$\\ce{H+}$' });
	for (let i = 0; i < 5; i++) {
		out[`a${i}`] = h(58 + 36 * i, 300);
		out[`a${i + 5}`] = h(58 + 36 * i, 262);
		out[`b${i}`] = h(298 + 36 * i, 300);
	}
	return out;
}

const lesson: LessonInput = {
	id: 'titration',
	title: 'Titration: finding exactly how much acid',
	summary:
		'One drop too many and the answer is wrong. Use a burette and an indicator to find exactly how much alkali an acid needs.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['neutralisation'],
	metrics: [
		{ key: 'added', label: 'Alkali added' },
		{ key: 'colour', label: 'Flask colour' },
		{ key: 'titre', label: 'Titre' }
	],
	goals: [
		{ text: 'Watch the indicator change at the end point as alkali is added', step: 2 },
		{ text: 'Explain why a rough titration overshoots', step: 3 },
		{ text: 'Read a burette, find each titre, and average the careful results', step: 4 },
		{ text: 'Show why a bigger titre means more acid', step: 5 },
		{ text: 'Give uses of titration', step: 6 }
	],
	steps: [
		{
			short: 'Exactly enough',
			chapter: 'problem',
			title: 'How much alkali neutralises this acid, to the drop?',
			body: [
				'You want to make pure table salt from hydrochloric acid and sodium hydroxide. Both are colourless, and both dissolve. Add too little alkali and acid is left; add too much and the salt is spoiled with alkali.',
				'So you need to know <b>exactly</b> how much sodium hydroxide neutralises 25.0 cm³ of this acid, to the nearest drop. How can you measure it?'
			],
			callout: {
				kind: 'concept',
				text: 'Two lessons ago you saw that when the base dissolves, you can’t add extra and filter it off. Titration is the answer.'
			},
			changes: ['+ flask of acid', '+ beaker of alkali', '+ the question'],
			metrics: { added: '?', colour: '?', titre: '?' },
			scene: {
				entities: {
					flask: glass('conical', 250, 380, {
						fill: 0.4,
						liquid: ACID,
						liquidAlpha: 0.5,
						label: '25.0 cm³ of hydrochloric acid'
					}),
					alk: glass('beaker', 560, 380, {
						fill: 0.6,
						liquid: ALKALI,
						liquidAlpha: 0.6,
						label: 'sodium hydroxide'
					}),
					arrow: segment(490, 250, 330, 250, { arrow: 'end', width: 3, tone: 'accent' }),
					q: text(410, 210, '? cm³', { size: 34, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Drop by drop',
			chapter: 'explore',
			title: 'Add alkali until the indicator just turns pink',
			body: [
				'A pipette has put exactly 25.0 cm³ of acid into the flask, with a few drops of <b>phenolphthalein</b> indicator. Drag the slider to run in sodium hydroxide from the <b>burette</b>, a long tube with a tap that measures what comes out.',
				'The flask stays colourless while any acid is left. At 20.0 cm³ the last acid is used up, and the next drop turns it <b>pale pink</b> for good. That is the <b>end point</b>. The volume of alkali needed to reach it is called the <b>titre</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'Wear goggles. Fill the burette below eye level using a funnel, and fill the pipette with a pipette filler, never by mouth.'
			},
			changes: [
				'− beaker and arrow',
				'+ burette of sodium hydroxide',
				'+ flask on a white tile',
				'+ slider: alkali added'
			],
			metrics: adding(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'v', label: 'Alkali added (cm³)', min: 0, max: 24, step: 0.5, value: 0 }]
			},
			scene: adding(0).scene,
			live: (vars) => adding(Math.max(0, Math.min(24, Math.round((Number(vars.v) || 0) * 2) / 2)))
		},
		{
			short: 'Too pink?',
			chapter: 'predict',
			title: 'Your first try went bright pink at 21.50 cm³',
			body: [
				'On a first try you don’t know where the end point is, so you run the alkali in quickly, swirling, and stop when the flask turns pink. It turned <b>bright pink</b> at 21.50 cm³. Is 21.50 cm³ the answer?'
			],
			revealBody: [
				'<b>No, the true end point is a little lower.</b> Bright pink means several drops went in after the acid was used up. This first try is a <b>rough titration</b>: it tells you roughly where to slow down.',
				'Next time, run in the alkali quickly to about 1 cm³ below the rough value, then add it <b>drop by drop</b>, swirling after each drop.'
			],
			changes: [
				'− slider',
				'~ the flask is bright pink',
				'+ first-try readings',
				'~ (after you answer) what the rough value means'
			],
			metrics: { added: '21.50 cm³', colour: 'bright pink', titre: '?' },
			predict: {
				question: 'Is 21.50 cm³ the amount of alkali that exactly neutralises the acid?',
				choices: [
					{
						text: 'yes: it turned pink at 21.50 cm³',
						hint: 'Pink appears as soon as there is spare alkali. Bright pink means many spare drops.'
					},
					{ text: 'no: the true amount is a little less', correct: true },
					{
						text: 'no: keep going until it is deep purple',
						hint: 'Deeper colour only means even more spare alkali. The acid was used up before the pink appeared.'
					}
				]
			},
			scene: { entities: firstTry(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: firstTry(true) },
							metrics: {
								added: '21.50 cm³',
								colour: 'bright pink',
								titre: 'rough, about 21.5 cm³'
							}
						}
					: {}
		},
		{
			short: 'Repeat and average',
			chapter: 'technique',
			title: 'Read the burette, then average the careful runs',
			body: [
				'A burette’s scale reads from 0 at the top, downwards. Read it at <b>eye level</b>, at the bottom of the curved surface, called the <b>meniscus</b>, to the nearest 0.05 cm³. Each titre is the end reading minus the start reading.',
				'Runs 1, 2 and 3 agree to within 0.10 cm³: they are <b>concordant</b>. Find the mean titre of the three careful runs.'
			],
			callout: {
				kind: 'warn',
				text: 'Leave the rough run out of the average. It overshot on purpose, so including it would make the answer too big: 20.375 cm³ instead of 20.00 cm³.'
			},
			changes: [
				'− burette and flask',
				'+ table of four runs',
				'+ close-up of the burette scale',
				'+ the mean, with a ?'
			],
			metrics: { added: '–', colour: 'pale pink', titre: '?' },
			interact: {
				kind: 'input',
				prompt: 'Mean titre of runs 1, 2 and 3, in cm³?',
				answer: 20,
				tolerance: 0.01,
				hints: [
					{ values: [20.375], text: 'Leave out the rough run: use only runs 1, 2 and 3.' },
					{ values: [60], text: 'That is the total of the three. Now divide by 3.' }
				],
				otherHint: 'Add 20.05, 19.95 and 20.00, then divide by 3.'
			},
			scene: { entities: results(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: results(true) },
							metrics: { added: '–', colour: 'pale pink', titre: '20.00 cm³' }
						}
					: {}
		},
		{
			short: 'What the titre says',
			chapter: 'derive',
			title: 'Twice the titre means twice the acid',
			body: [
				'Why does the titre measure the acid? Each $\\ce{OH-}$ from the alkali cancels exactly one $\\ce{H+}$: $\\ce{H+ + OH- -> H2O}$. So the end point comes when you have added one $\\ce{OH-}$ for every $\\ce{H+}$ in the flask.',
				'In this model each counter stands for a huge number of ions, and every 2 cm³ of alkali holds one counter’s worth of $\\ce{OH-}$. Acid A has 10 $\\ce{H+}$ and needs 20.0 cm³. Acid B, the same volume, needs only 10.0 cm³, so it holds <b>half as much acid</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'This works only if you use the same alkali and the same volume of acid each time. A later lesson turns a titre into a concentration in mol/dm³.'
			},
			changes: ['− table and close-up', '+ two acids as ions', '+ why the titre counts the acid'],
			metrics: { added: '–', colour: 'pale pink', titre: '20.0 cm³ (acid A)' },
			scene: { entities: twoAcids() }
		},
		{
			short: 'Who titrates?',
			chapter: 'insight',
			title: 'Titration in dairies, factories and labs',
			body: [
				'To make pure salt, repeat the titration with exactly 25.0 cm³ of acid and 20.00 cm³ of alkali but <b>no indicator</b>. Then crystallise the solution, as you did with copper sulfate. There is no acid or alkali left over to spoil it.',
				'Dairies titrate milk with sodium hydroxide and phenolphthalein: fresh milk needs only a little alkali, and souring milk needs more. Factories check vinegar and medicines the same way.'
			],
			callout: {
				kind: 'concept',
				text: 'Leave the indicator out when you make the salt: otherwise it would end up in your crystals.'
			},
			changes: ['− the two acids', '+ table of uses', '+ the equation for making salt'],
			metrics: { added: '20.00 cm³', colour: 'none (no indicator)', titre: '20.00 cm³' },
			scene: {
				entities: {
					uses: table(
						40,
						50,
						[
							['Where', 'What the titration finds'],
							['a dairy', 'how sour the milk is turning'],
							['a vinegar factory', 'how much acid is in each batch'],
							['a medicine company', 'how much base is in an antacid tablet'],
							['a school lab', 'exact amounts to make a pure salt']
						],
						{ colW: [300, 420], rowH: 52, size: 17 }
					),
					eq: text(400, 380, '$\\ce{NaOH + HCl -> NaCl + H2O}$', { size: 24, w: 500 })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>titration</b> finds exactly how much alkali neutralises a measured volume of acid.</li><li>The <b>end point</b> is the first permanent colour change of the indicator: pale pink with phenolphthalein.</li><li>The <b>titre</b> is the end reading minus the start reading. Read the meniscus at eye level.</li><li>Do a rough run first, then careful runs drop by drop near the end point. Average the <b>concordant</b> runs only.</li><li>Same alkali, same volume of acid: twice the titre means twice the acid.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how do you tell which salt is in a jar? Tests for gases and ions.'
			},
			changes: ['− table', '+ the burette and flask at the end point', '+ the rules'],
			metrics: { added: '20.00 cm³', colour: 'pale pink', titre: '20.00 cm³' },
			scene: {
				entities: {
					...rig(20),
					r1: text(570, 90, 'pipette: exactly 25.0 cm³', { size: 18 }),
					r2: text(570, 145, 'burette: alkali, drop by drop', { size: 18 }),
					r3: text(570, 200, 'end point: first pale pink', { size: 18 }),
					r4: text(570, 255, 'titre = end − start', { size: 18 }),
					r5: text(570, 310, 'average concordant runs', { size: 18, tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A burette reads 0.50 cm³ at the start and 21.30 cm³ at the end point. What is the titre?',
			answer: 20.8,
			tolerance: 0.01,
			unit: 'cm³',
			explain: 'Titre = end reading − start reading: $21.30 - 0.50 = 20.80$ cm³.'
		},
		{
			kind: 'choice',
			question:
				'25.0 cm³ of acid A needs 20.0 cm³ of an alkali. 25.0 cm³ of acid C needs 30.0 cm³ of the same alkali. Acid C holds…',
			choices: [
				{ text: 'less acid than A' },
				{ text: 'the same amount of acid as A' },
				{ text: '1.5 times as much acid as A', correct: true },
				{ text: 'twice as much acid as A' }
			],
			explain:
				'Each $\\ce{OH-}$ cancels one $\\ce{H+}$, so the titre is in proportion to the acid: $30.0 \\div 20.0 = 1.5$.'
		}
	]
};

export default lesson;
