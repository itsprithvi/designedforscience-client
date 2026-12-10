import type { Entity } from '@dfs/engine';
import { glass, molecule } from '@dfs/kit-chem-2d';
import { circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/06-metals-carbon-planet/10-water-treatment.md
 * Stage boxes, arrows, germs and the water bar are rects, segments and
 * circles (no kit entity for a treatment works).
 *
 * Checked (python3): sand gaps 0.1 mm; clay 0.002 mm → 50 × smaller;
 * bacterium 0.001 mm → 100 × smaller. 1 L = 1,000,000 mg, so 1 mg/L = 1 ppm;
 * 200 L × 1 mg/L = 200 mg. 2.5 % of a 600-unit bar = 15 units.
 * Ag+(aq) + Cl−(aq) → AgCl(s) balances in atoms and charge.
 */

type Entities = Record<string, Entity>;

const MUD = '#9a6b3f';
const MUD_SOLID = '#7a5230';

// ── Step 1 ──────────────────────────────────────────────────────────────────
function riverTap(): Entities {
	return {
		river: glass('beaker', 200, 330, {
			fill: 0.7,
			liquid: MUD,
			liquidAlpha: 0.7,
			solid: 0.12,
			solidColor: MUD_SOLID,
			label: 'river water'
		}),
		tap: glass('beaker', 600, 330, {
			fill: 0.7,
			liquid: 'blue',
			liquidAlpha: 0.15,
			label: 'tap water'
		}),
		arr: segment(290, 260, 510, 260, { arrow: 'end', width: 3 }),
		q: text(400, 230, '?', { size: 30, tone: 'unknown' }),
		how: text(400, 405, 'brown, full of germs → clear and safe. How?', {
			size: 20,
			tone: 'unknown'
		})
	};
}

// ── Step 2 ──────────────────────────────────────────────────────────────────
/** Water particles on a jiggled lattice, a few dissolved particles and two germs. */
function zoomParticles(): Entities {
	const out: Entities = {};
	const ion = new Set([12, 27, 45, 58, 66, 73]);
	const germ: Record<number, string> = { 22: 'g1', 54: 'g2' };
	for (let r = 0; r < 7; r++)
		for (let c = 0; c < 10; c++) {
			const i = r * 10 + c;
			const x = 455 + 30 * c + ((i * 7) % 5) - 2;
			const y = 105 + 32 * r + ((i * 11) % 5) - 2;
			if (germ[i]) out[germ[i]] = circle(x, y, 14, { tone: 'teal', filled: true });
			else if (ion.has(i)) out[`d${i}`] = circle(x, y, 6, { tone: 'accent', filled: true });
			else out[`w${i}`] = circle(x, y, 9, { tone: 'blue', filled: true });
		}
	return out;
}

function wellScene(revealed: boolean): Entities {
	const out: Entities = {
		well: glass('beaker', 200, 330, {
			fill: 0.7,
			liquid: 'blue',
			liquidAlpha: 0.15,
			label: 'clear well water'
		})
	};
	if (!revealed) {
		out.q = text(200, 160, '?', { size: 30, tone: 'unknown' });
		return out;
	}
	Object.assign(out, {
		zoom: segment(262, 230, 425, 200, { dashed: true, width: 2, tone: 'muted' }),
		box: rect(430, 80, 320, 240, { tone: 'muted', fill: 0, width: 2 }),
		...zoomParticles(),
		k1: text(590, 355, 'orange: dissolved particles', { size: 16, tone: 'accent' }),
		k2: text(590, 385, 'green: germs', { size: 16, tone: 'teal' })
	});
	return out;
}

// ── Step 3 and 8: the stages ────────────────────────────────────────────────
const STAGES = ['1 screens', '2 settling', '3 sand filter', '4 chlorine'];
function stageBoxes(at: number): Entities {
	const out: Entities = {};
	STAGES.forEach((s, i) => {
		const x = 40 + 190 * i;
		const n = i + 1;
		const tone = n === at ? 'result' : n < at ? 'muted' : 'ink';
		out[`st${i}`] = rect(x, 60, 160, 70, { tone, fill: n === at ? 0.3 : 0.06, width: 2 });
		out[`stL${i}`] = text(x + 80, 95, s, { size: 16, tone, bold: n === at });
		if (i < 3) out[`sa${i}`] = segment(x + 162, 95, x + 188, 95, { arrow: 'end', width: 2 });
	});
	return out;
}

const STAGE_INFO = [
	{
		lines: ['River water', 'Still in it: rubbish, mud, germs', 'Drag to start treating it'],
		left: 'rubbish, mud, germs',
		liquid: MUD,
		alpha: 0.7,
		solid: 0.12,
		name: 'river'
	},
	{
		lines: [
			'Metal bars and screens',
			'catch sticks, leaves and plastic',
			'Still in it: mud, fine bits, germs'
		],
		left: 'mud, fine bits, germs',
		liquid: MUD,
		alpha: 0.6,
		solid: 0.08,
		name: 'screens'
	},
	{
		lines: [
			'Alum makes tiny clay bits clump',
			'the clumps sink to the bottom',
			'Still in it: fine bits, germs'
		],
		left: 'fine bits, germs',
		liquid: MUD,
		alpha: 0.25,
		solid: 0,
		name: 'settling'
	},
	{
		lines: [
			'Water trickles through sand and gravel',
			'the fine bits are left behind',
			'Still in it: some germs, dissolved salts'
		],
		left: 'some germs, dissolved salts',
		liquid: 'blue',
		alpha: 0.15,
		solid: 0,
		name: 'sand filter'
	},
	{
		lines: [
			'A tiny amount of chlorine is added',
			'it kills the germs',
			'Safe to drink, once tested'
		],
		left: 'harmless minerals',
		liquid: 'blue',
		alpha: 0.15,
		solid: 0,
		name: 'chlorine'
	}
];

function treatScene(k: number) {
	const s = STAGE_INFO[k]!;
	return {
		scene: {
			entities: {
				...stageBoxes(k),
				sample: glass('beaker', 200, 390, {
					fill: 0.7,
					liquid: s.liquid,
					liquidAlpha: s.alpha,
					solid: s.solid,
					solidColor: MUD_SOLID
				}),
				sampleL: text(200, 225, 'the water now', { size: 16, tone: 'muted' }),
				info: panel(360, 220, 400, s.lines, { size: 17, lineH: 36, highlight: 0 })
			}
		},
		metrics: { stage: s.name, left: s.left, safe: k === 4 ? 'yes, once tested' : 'no' }
	};
}

// ── Step 6: silver nitrate ──────────────────────────────────────────────────
type Sample = 'distilled' | 'tap' | 'sea';
const SAMPLES: Record<
	Sample,
	{ label: string; solid: number; alpha: number; result: string; left: string; safe: string }
> = {
	distilled: {
		label: 'distilled water',
		solid: 0,
		alpha: 0.12,
		result: 'no change: nothing dissolved',
		left: 'nothing',
		safe: 'yes'
	},
	tap: {
		label: 'tap water',
		solid: 0.05,
		alpha: 0.3,
		result: 'slightly cloudy: a little chloride',
		left: 'a little chloride',
		safe: 'yes'
	},
	sea: {
		label: 'sea water',
		solid: 0.3,
		alpha: 0.85,
		result: 'thick white solid: lots of chloride',
		left: 'lots of salt',
		safe: 'no: too salty'
	}
};
function testScene(k: Sample) {
	const s = SAMPLES[k];
	return {
		scene: {
			entities: {
				tube: glass('tube', 200, 360, {
					w: 50,
					h: 200,
					fill: 0.55,
					liquid: k === 'distilled' ? 'blue' : '#e3e6ea',
					liquidAlpha: s.alpha,
					solid: s.solid,
					solidColor: '#f4f5f7',
					label: s.label
				}),
				added: text(200, 130, '+ nitric acid + silver nitrate', { size: 15, tone: 'muted' }),
				res: text(330, 200, s.result, { size: 19, anchor: 'start', tone: 'result' }),
				eq: text(330, 260, '$\\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$', { size: 21, anchor: 'start' }),
				mean: text(330, 310, 'white solid = silver chloride', {
					size: 16,
					anchor: 'start',
					tone: 'muted'
				})
			}
		},
		metrics: { stage: 'testing', left: s.left, safe: s.safe }
	};
}

const lesson: LessonInput = {
	id: 'water-treatment',
	title: 'From river to tap: cleaning water',
	summary:
		'River water is brown and full of germs, yet tap water is clear and safe. Follow it through four stages, and find out why clear water isn’t always clean.',
	level: 'beginner',
	minutes: 8,
	version: 1,
	requires: ['separating-mixtures', 'tests-for-ions'],
	metrics: [
		{ key: 'stage', label: 'Stage' },
		{ key: 'left', label: 'Still in the water' },
		{ key: 'safe', label: 'Safe to drink?' }
	],
	goals: [
		{
			text: 'Explain why clear water is not always safe: dissolved substances and germs are invisible',
			step: 2
		},
		{
			text: 'Describe the four stages of water treatment: screening, settling with alum, sand filtering and chlorine',
			step: 3
		},
		{
			text: 'Use sizes to explain why each stage is needed, and why filtering can’t remove dissolved salt',
			step: 4
		},
		{ text: 'Test water for chloride ions with silver nitrate', step: 6 }
	],
	steps: [
		{
			short: 'River to tap',
			chapter: 'problem',
			title: 'How does muddy river water become safe tap water?',
			body: [
				'Many cities take their water from a river. Delhi, for example, draws much of its water from the Yamuna: brown with mud and carrying germs from sewage.',
				'Yet the water from the tap is clear and safe to drink. What happens in between? And how does anyone know the water is safe?'
			],
			callout: {
				kind: 'concept',
				text: 'Water that is safe to drink is called potable water. It isn’t pure water: it still holds some harmless dissolved minerals.'
			},
			changes: ['+ a beaker of river water and a beaker of tap water', '+ the question'],
			metrics: { stage: '?', left: '?', safe: '?' },
			scene: { entities: riverTap() }
		},
		{
			short: 'Clear means clean?',
			chapter: 'predict',
			title: 'Is clear water safe to drink?',
			body: ['This water from a well looks perfectly clear. Is it safe to drink?'],
			revealBody: [
				'You can’t tell by looking. Clear water can hold <b>dissolved</b> substances, such as salts or arsenic, spread out as single particles far too small to see. It can also carry <b>germs</b>, bacteria and viruses, that are invisible without a microscope.',
				'Diseases such as cholera and typhoid spread through water that looks clean. Safe water has to be treated and tested.'
			],
			changes: [
				'− the river and tap beakers',
				'+ a beaker of clear well water',
				'~ (after you answer) a zoomed-in view of what is in it'
			],
			metrics: { stage: 'well water', left: '?', safe: '?' },
			predict: {
				question: 'This well water looks perfectly clear. Is it safe to drink?',
				choices: [
					{
						text: 'Yes: clear water is clean water',
						hint: 'Salt dissolves without a trace, and germs are microscopic. Looking can’t find either.'
					},
					{
						text: 'Not for sure: it can hold dissolved substances and germs too small to see',
						correct: true
					},
					{
						text: 'Yes, as long as it is cold',
						hint: 'Cold water can carry cholera germs just as well as warm water.'
					},
					{
						text: 'No: all well water is poisonous',
						hint: 'Much well water is safe. The point is that you can’t tell by looking: it needs testing.'
					}
				]
			},
			scene: { entities: wellScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: wellScene(true) },
							metrics: {
								stage: 'well water',
								left: 'maybe dissolved particles and germs',
								safe: 'can’t tell by looking'
							}
						}
					: {}
		},
		{
			short: 'The treatment works',
			chapter: 'explore',
			title: 'Four stages from river to tap',
			body: [
				'Drag the slider to send river water through a treatment works, one stage at a time.',
				'Each stage removes something <b>smaller</b> than the stage before: first big rubbish, then mud, then fine bits, and last of all the germs.'
			],
			callout: {
				kind: 'tip',
				text: 'Alum is the fitkari some families stir into a bucket of muddy water: the mud clumps and sinks, and the clear water is poured off the top.'
			},
			changes: [
				'− the well water and zoom',
				'+ four stage boxes',
				'+ a sample beaker and a panel',
				'+ slider: stage'
			],
			metrics: treatScene(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'stage', label: 'Stage', min: 0, max: 4, step: 1, value: 0 }]
			},
			scene: treatScene(0).scene,
			live: (v) => treatScene(Math.max(0, Math.min(4, Math.round(Number(v.stage)) || 0)))
		},
		{
			short: 'Why every stage?',
			chapter: 'derive',
			title: 'A filter only stops what is bigger than its gaps',
			body: [
				'A filter works like a sieve: it stops only pieces <b>bigger than its gaps</b>. The gaps between sand grains are about 0.1 mm.',
				'A single clay particle is about 0.002 mm: 0.1 ÷ 0.002 = 50 times smaller than the gaps, so it would slip through. That is why alum first clumps the clay into bits about 1 mm across. A bacterium is about 0.001 mm, 100 times smaller than the gaps, so chlorine is needed to kill germs.'
			],
			callout: {
				kind: 'warn',
				text: 'Filtering does not remove anything dissolved. Salt, and dissolved poisons such as arsenic, pass straight through the sand. Removing them needs distillation or reverse osmosis (RO).'
			},
			changes: ['− stages, beaker and panel', '+ table of sizes against the gaps in sand'],
			metrics: { stage: 'sand filter', left: 'anything smaller than 0.1 mm', safe: 'not yet' },
			scene: {
				entities: {
					gaps: text(400, 60, 'gaps between sand grains: about 0.1 mm', { size: 20 }),
					tab: table(
						40,
						95,
						[
							['thing', 'size', 'stopped by sand?'],
							['clump of mud (after alum)', 'about 1 mm', 'yes'],
							['single clay particle', '0.002 mm', 'no: 50 × smaller than the gaps'],
							['bacterium', '0.001 mm', 'no: 100 × smaller'],
							['dissolved salt particle', 'under 0.000001 mm', 'no: it is dissolved']
						],
						{ colW: [250, 180, 290], rowH: 46, size: 16 }
					),
					so: text(400, 380, 'so: clump the mud first, kill the germs with chlorine', {
						size: 19,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'A pinch of chlorine',
			chapter: 'insight',
			title: '1 part per million keeps water safe',
			body: [
				'The last stage kills germs. A tiny amount of chlorine is added: about <b>1 milligram in every litre</b>, which is 1 part per million, because a litre of water has a mass of 1,000,000 mg. Some stays dissolved in the pipes, keeping the water safe all the way to your tap.',
				'Chlorine gas is poisonous, so the works handles it in sealed equipment. At 1 part per million in water it is safe to drink, though you may notice a faint swimming-pool smell.'
			],
			callout: {
				kind: 'tip',
				text: 'At home, boiling water hard for at least a minute also kills germs; so do chlorine tablets and UV filters. None of these removes dissolved salts.'
			},
			changes: ['− the table', '+ a litre of water, a chlorine molecule and a crossed-out germ'],
			metrics: { stage: 'chlorine', left: 'harmless minerals', safe: 'yes, once tested' },
			scene: {
				entities: {
					jug: glass('beaker', 170, 340, {
						w: 150,
						h: 200,
						fill: 0.8,
						liquid: 'blue',
						liquidAlpha: 0.15,
						label: '1 litre = 1,000,000 mg'
					}),
					cl: molecule(400, 190, 'chlorine', { mode: 'ball', r: 18 }),
					clL: text(400, 260, 'about 1 mg of chlorine', { size: 18 }),
					clP: text(400, 292, '= 1 part per million', { size: 18, tone: 'result' }),
					germ: circle(640, 190, 30, { tone: 'teal', filled: true }),
					x1: segment(605, 155, 675, 225, { width: 4, tone: 'error' }),
					x2: segment(675, 155, 605, 225, { width: 4, tone: 'error' }),
					germL: text(640, 260, 'germs killed', { size: 18, tone: 'error' })
				}
			}
		},
		{
			short: 'Test the water',
			chapter: 'explore',
			title: 'Is there anything dissolved in it?',
			body: [
				'Treatment works test samples many times a day. One test looks for chloride ions: add a few drops of dilute nitric acid, then silver nitrate solution. Chloride ions make a <b>white solid</b>, silver chloride. Switch between the samples.',
				'Distilled water stays clear: nothing is dissolved. Tap water goes slightly cloudy: a little chloride from minerals in the ground, which is harmless. Sea water turns thick white: it is full of salt, far too much to drink.',
				'Silver nitrate stains skin and nitric acid is corrosive: goggles, gloves and a few drops only.'
			],
			callout: {
				kind: 'insight',
				text: 'A test for pure water: it boils at exactly 100 °C and freezes at 0 °C at normal air pressure. Anything dissolved in it raises the boiling point.'
			},
			changes: [
				'− the jug, chlorine and germ',
				'+ a test tube with silver nitrate',
				'+ switch: distilled, tap, sea water'
			],
			metrics: testScene('distilled').metrics,
			interact: {
				kind: 'toggle',
				key: 'sample',
				label: 'Sample',
				value: 'distilled',
				options: [
					{ value: 'distilled', label: 'Distilled water' },
					{ value: 'tap', label: 'Tap water' },
					{ value: 'sea', label: 'Sea water' }
				]
			},
			scene: testScene('distilled').scene,
			live: (v) => {
				const k = String(v.sample);
				return testScene(k === 'tap' || k === 'sea' ? k : 'distilled');
			}
		},
		{
			short: 'Salt water everywhere',
			chapter: 'insight',
			title: 'Only a little of Earth’s water is fresh',
			body: [
				'Only about <b>2.5 %</b> of the Earth’s water is fresh, and most of that is frozen in ice or deep underground. The rest is salt water in the seas.',
				'Sea water holds about 35 g of dissolved salts in every kilogram. A sand filter can’t touch them. So cities such as Chennai run desalination plants that use <b>reverse osmosis</b>: water is pushed through a membrane with holes so tiny that the salt particles are left behind.'
			],
			callout: {
				kind: 'concept',
				text: 'Distillation removes salt too: boil the water and condense the steam. It works well but uses a lot of energy, so saving fresh water matters.'
			},
			changes: ['− the test tube', '+ a bar of all the Earth’s water', '+ the salt in sea water'],
			metrics: { stage: 'desalination', left: 'salt removed', safe: 'yes, once tested' },
			scene: {
				entities: {
					all: rect(100, 160, 600, 50, { tone: 'blue', fill: 0.55, width: 2 }),
					fresh: rect(685, 160, 15, 50, { tone: 'teal', fill: 1, width: 0 }),
					saltL: text(400, 135, 'salt water: 97.5 %', { size: 20, tone: 'blue' }),
					freshL: text(700, 240, 'fresh water: 2.5 %', { size: 18, anchor: 'end', tone: 'teal' }),
					sea1: text(400, 310, '1 kg of sea water: about 35 g of dissolved salts', { size: 19 }),
					sea2: text(400, 350, '→ removed by reverse osmosis or distillation', {
						size: 19,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Clear water can still hold <b>dissolved substances</b> and <b>germs</b>: you can’t tell it is safe by looking.</li><li>A treatment works uses <b>screens</b> (rubbish), <b>settling with alum</b> (mud), a <b>sand filter</b> (fine bits) and <b>chlorine</b> (germs).</li><li>A filter only stops pieces bigger than its gaps; dissolved salt passes through.</li><li>About 1 mg of chlorine per litre (1 ppm) kills germs safely.</li><li>Chloride ions give a white solid with acidified silver nitrate; pure water boils at 100 °C.</li><li>Salt is removed from sea water by distillation or reverse osmosis.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: the mole. You will learn to count atoms by weighing them, so you can work out exactly how much of each substance a reaction needs.'
			},
			changes: ['− the bar', '+ the four stages and what each removes'],
			metrics: { stage: 'all four', left: 'harmless minerals', safe: 'yes, once tested' },
			scene: {
				entities: {
					...stageBoxes(5),
					r0: text(120, 165, 'rubbish', { size: 17 }),
					r1: text(310, 165, 'mud (alum)', { size: 17 }),
					r2: text(500, 165, 'fine bits', { size: 17 }),
					r3: text(690, 165, 'germs', { size: 17 }),
					all: text(400, 300, 'clear is not the same as safe: treat, then test', {
						size: 21,
						tone: 'result'
					})
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why is alum added to river water at a treatment works?',
			choices: [
				{ text: 'To kill germs' },
				{ text: 'To remove dissolved salt' },
				{
					text: 'To clump tiny clay particles into bigger bits that can be removed',
					correct: true
				},
				{ text: 'To make the water taste better' }
			],
			explain:
				'Single clay particles are far smaller than the gaps in a sand filter. Alum clumps them into bits big enough to settle and be filtered.'
		},
		{
			kind: 'number',
			question:
				'Water is treated with about 1 mg of chlorine per litre. How many grams of chlorine are needed for a 5000-litre tank?',
			answer: 5,
			unit: 'g',
			explain: '$5000 \\times 1 = 5000$ mg, and 1000 mg = 1 g, so 5 g.'
		}
	]
};

export default lesson;
