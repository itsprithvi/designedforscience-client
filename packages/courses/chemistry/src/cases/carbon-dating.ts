import type { Entity } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
	point,
	polygon,
	rect,
	sample,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/carbon-dating.md
 * No chemistry-kit entity fits: the bone is a shaft `rect` with four `circle`
 * knobs, the stone tools are grey `polygon`s, the decay curve uses `axes`,
 * `plot` and `point`, as in the nuclear-half-life lesson.
 *
 * Numbers (python3), half-life 5730 years, living carbon 14 per minute per g
 * (as in nuclear-half-life). Bone 1.75 = 14 / 8 → 3 half-lives → 17,190
 * years; 5730 × ln 8 / 0.693 = 17,194 ≈ 17,190. Wrong answers: straight
 * line 12.25 / 7 × 5730 = 10,027.5 ≈ 10,030; 5730 / 8 = 716 ≈ 720;
 * 8 × 5730 = 45,840. Modern carbon fraction f: count = (1 − f) × 1.75 + 14f,
 * age = 5730 log2(14 / count), to 10 years: 1% → 1.87, 16,630 (560 too
 * young); 5% → 2.36, 14,710; 10% → 2.98, 12,800 (4,390 too young).
 * 1 g of the bone's carbon: 6.0e10 / 8 = 7.5e9 carbon-14 atoms;
 * λN = 2.3e-10 × 7.5e9 = 1.7 per minute. 50,000 years: 0.24% left, 0.03 per
 * minute. Beta decay: 14 = 14 + 0, 6 = 7 − 1.
 */

type Entities = Record<string, Entity>;

const HALF = 5730;
const LIVING = 14;
const BONE = 1.75;
const AGE = 3 * HALF;

const years = (t: number) => Math.round(t).toLocaleString('en-US');
const ageOf = (count: number) => Math.round((HALF * Math.log2(LIVING / count)) / 10) * 10;

// ── The bone and the tools ─────────────────────────────────────────────────
function bone(cx: number, cy: number, k = 0.85): Entities {
	const L = 90 * k;
	const T = 15 * k;
	const R = 20 * k;
	const knob = (x: number, y: number) => circle(x, y, R, { tone: 'given', filled: true });
	return {
		boneS: rect(cx - L, cy - T, 2 * L, 2 * T, { tone: 'given', fill: 0.25, width: 2.2 }),
		boneK1: knob(cx - L, cy - R),
		boneK2: knob(cx - L, cy + R),
		boneK3: knob(cx + L, cy - R),
		boneK4: knob(cx + L, cy + R)
	};
}

function tools(label: string): Entities {
	return {
		tool1: polygon([95, 330, 110, 280, 128, 262, 146, 282, 140, 330], { tone: 'muted', fill: 0.5 }),
		tool2: polygon([196, 334, 204, 286, 226, 266, 248, 290, 240, 334], {
			tone: 'muted',
			fill: 0.5
		}),
		toolsL: text(170, 372, label, { size: 15, tone: 'muted' })
	};
}

// ── Step 1: the question ───────────────────────────────────────────────────
function question(): Entities {
	return {
		...bone(170, 130),
		boneL: text(170, 200, 'animal bone', { size: 17 }),
		boneL2: text(170, 228, 'found beside stone tools', { size: 15, tone: 'muted' }),
		...tools('stone tools: never alive'),
		know: panel(
			380,
			60,
			390,
			[
				'living carbon: 14 per minute per g',
				'the bone’s carbon: 1.75 per minute per g',
				'carbon-14 half-life: 5730 years',
				'age of the bone: ?'
			],
			{ title: 'What the lab measured', size: 16, lineH: 46, highlight: 3 }
		),
		q: text(575, 350, 'How long ago did the animal die?', { size: 20, tone: 'unknown', w: 390 })
	};
}

// ── Step 2: collagen and beta decay ────────────────────────────────────────
function collagen(): Entities {
	return {
		eq: text(400, 55, '$\\ce{^{14}_{6}C -> ^{14}_{7}N + ^{0}_{-1}e}$', { size: 24 }),
		eqL: text(400, 98, 'carbon-14 gives out a beta electron and becomes nitrogen-14', {
			size: 15,
			tone: 'muted',
			w: 700
		}),
		...bone(180, 250),
		boneL: text(180, 320, 'bone = mineral + collagen', { size: 16 }),
		dates: panel(
			390,
			140,
			380,
			[
				'collagen: the protein in bone',
				'its carbon came from the animal’s food',
				'at death: no more new carbon-14',
				'wash in dilute acid: the mineral dissolves',
				'collagen is left to count'
			],
			{ title: 'What the lab dates', size: 16, lineH: 42, highlight: 3 }
		)
	};
}

// ── Step 3: the guess ──────────────────────────────────────────────────────
function guess(revealed: boolean): Entities {
	return {
		...bone(180, 200),
		boneL: text(180, 265, '1.75 per minute per g', { size: 16 }),
		share: panel(
			390,
			90,
			380,
			[
				'living: 14 per minute per g',
				'bone: 1.75 per minute per g',
				'$1.75 \\div 14 = 1/8$ left',
				revealed ? 'age: 17,190 years' : 'age: ?'
			],
			{ title: 'The bone', size: 16, lineH: 48, highlight: 3 }
		)
	};
}

// ── The decay graph ────────────────────────────────────────────────────────
const G: Frame = { x: 500, y: 70, w: 250, h: 250, xmin: 0, xmax: 4 * HALF, ymin: 0, ymax: 14 };
const CURVE = sample(G, (t) => LIVING * 0.5 ** (t / HALF), 100);

function graph(): Entities {
	return {
		ax: axes(G, {
			xstep: HALF,
			ystep: 3.5,
			xlabel: 'years since death',
			ylabel: 'count per min per g'
		}),
		curve: plot(G, CURVE, {
			tone: 'accent',
			width: 3,
			dots: [0, 14, HALF, 7, 2 * HALF, 3.5]
		})
	};
}

// ── Step 4: three halvings ─────────────────────────────────────────────────
function halvings(): Entities {
	return {
		work: panel(
			30,
			50,
			410,
			[
				'$14 \\to 7$: one half-life',
				'$7 \\to 3.5$: two half-lives',
				'$3.5 \\to 1.75$: three half-lives',
				'age $= 3 \\times 5730 = 17\\,190$ years',
				'check: $t = 5730 \\times \\ln 8 \\div 0.693$',
				'$= 5730 \\times 2.079 \\div 0.693 \\approx 17\\,190$'
			],
			{ title: 'Three halvings', size: 16, lineH: 42, highlight: 3 }
		),
		...graph(),
		trueP: point(G, AGE, BONE, {
			tone: 'result',
			r: 7,
			guides: true,
			label: 'the bone',
			labelPos: 'ne'
		})
	};
}

// ── Step 5: modern carbon ──────────────────────────────────────────────────
function contaminated(raw: number) {
	const pct = Math.min(10, Math.max(0, Math.round(raw)));
	const f = pct / 100;
	const count = (1 - f) * BONE + f * LIVING;
	const age = ageOf(count);
	const off = AGE - age;
	const left = (100 * count) / LIVING;
	const e: Entities = {
		mix: panel(
			30,
			50,
			410,
			[
				`modern carbon: ${pct}%`,
				`count: ${count.toFixed(2)} per minute per g`,
				`looks: ${years(age)} years old`,
				'true age: 17,190 years',
				off === 0 ? 'error: none' : `error: ${years(off)} years too young`
			],
			{ title: 'Modern carbon mixed in', size: 16, lineH: 44, highlight: 4 }
		),
		...graph(),
		trueP: point(G, AGE, BONE, { tone: 'result', r: 7 }),
		key1: counter(50, 360, { r: 8, tone: 'result' }),
		key1L: text(66, 360, 'true age', { size: 15, anchor: 'start' }),
		key2: counter(50, 395, { r: 8, tone: 'error' }),
		key2L: text(66, 395, 'what the lab would get', { size: 15, anchor: 'start' })
	};
	if (pct > 0) e.labP = point(G, age, count, { tone: 'error', r: 7, guides: true });
	return {
		scene: { entities: e },
		metrics: {
			rate: `${count.toFixed(2)} per min`,
			left: `${left.toFixed(1)}%`,
			halves: (age / HALF).toFixed(2),
			age: `looks ${years(age)} years`
		}
	};
}

// ── Step 6: counting atoms ─────────────────────────────────────────────────
function atoms(): Entities {
	return {
		tab: table(
			110,
			40,
			[
				['half-lives', 'years', 'count per min per g', 'C-14 left'],
				['0', '0', '14', '100%'],
				['1', '5730', '7', '50%'],
				['2', '11,460', '3.5', '25%'],
				['3', '17,190', '1.75', '12.5%'],
				['8.7', '50,000', '0.03', '0.24%']
			],
			{ colW: [130, 130, 190, 130], rowH: 42, size: 16, header: true, highlightRow: 4 }
		),
		few: text(
			400,
			330,
			'1 g of the bone’s carbon: $7.5 \\times 10^{9}$ carbon-14 atoms, only 1.75 decays a minute',
			{ size: 15, w: 740 }
		),
		ams: text(
			400,
			380,
			'an accelerator counts the carbon-14 atoms themselves: about 1 mg of carbon is enough',
			{ size: 15, tone: 'muted', w: 740 }
		)
	};
}

// ── Step 7: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...bone(170, 130),
		boneL: text(170, 200, 'about 17,190 years', { size: 17, tone: 'result' }),
		...tools('stone tools: same layer'),
		rules: panel(
			380,
			60,
			390,
			[
				'alive: 14 per minute per g',
				'dead: halves every 5730 years',
				'1.75 = an eighth: 3 half-lives',
				'age $= 3 \\times 5730 = 17\\,190$ years',
				'modern carbon makes it look younger'
			],
			{ title: 'The bone clock', size: 16, lineH: 44, highlight: 3 }
		)
	};
}

const START = { rate: '1.75 per min', left: '?', halves: '?', age: '?' };
const DONE = { rate: '1.75 per min', left: '12.5%', halves: '3', age: '17,190 years' };

const study: CaseStudyInput = {
	category: 'planet',
	uses: ['nuclear-half-life', 'radioactivity'],
	lesson: {
		id: 'carbon-dating',
		title: 'How old is this bone?',
		summary:
			'An animal bone lies in a cave beside stone tools. Its carbon gives only 1.75 carbon-14 clicks a minute. Count the halvings to find when the animal died, and see why one speck of modern carbon spoils the answer.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'rate', label: 'Count rate' },
			{ key: 'left', label: 'C-14 left' },
			{ key: 'halves', label: 'Half-lives' },
			{ key: 'age', label: 'Age' }
		],
		steps: [
			{
				short: 'Bone and stone tools',
				chapter: 'problem',
				title: 'How long ago did this animal die?',
				body: [
					'In a cave, archaeologists dig up an animal bone lying beside stone tools. Nobody wrote down when the people were there. The stone can’t tell us: it was never alive.',
					'The bone can. Carbon from a living thing gives about <b>14 carbon-14 decays per minute</b> from each gram. The bone’s carbon gives only <b>1.75</b>. How long ago did the animal die?'
				],
				callout: {
					kind: 'concept',
					text: 'Whatever age the bone has, the tools lying in the same layer are about as old. Dating the bone dates the people who used the tools.'
				},
				changes: ['+ a bone and two stone tools', '+ what the lab measured'],
				metrics: START,
				scene: { entities: question() }
			},
			{
				short: 'The clock in the bone',
				chapter: 'insight',
				title: 'Collagen holds the clock',
				body: [
					'Carbon-14 is a beta emitter: each nucleus that decays turns into nitrogen-14 (radioactivity lesson). A living animal keeps topping its carbon-14 up from the plants it eats. When it dies, the top-ups stop and <b>the clock starts</b>.',
					'Bone is mostly a hard mineral plus <b>collagen</b>, a protein. The lab dates the collagen, whose carbon all came from the animal’s food. Washing the bone in dilute acid dissolves the mineral and leaves the collagen.'
				],
				callout: {
					kind: 'insight',
					text: 'The mineral holds a little carbonate, and over thousands of years it can swap carbon with groundwater. Collagen keeps the carbon the animal built it from.'
				},
				changes: [
					'− the stone tools and the panel',
					'+ beta decay of carbon-14',
					'+ what the lab dates'
				],
				metrics: { ...START, age: 'starts at death' },
				scene: { entities: collagen() }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'An eighth left: how many years?',
				body: [
					'The bone’s count is an eighth of a living thing’s: $1.75 \\div 14 = 1/8$. So an eighth of its carbon-14 is left.'
				],
				revealBody: [
					'<b>About 17,190 years.</b> Halving three times takes 1 to 1/2 to 1/4 to 1/8, so three half-lives have passed: $3 \\times 5730 = 17\\,190$ years.'
				],
				changes: ['− the equation', '+ the bone’s share', '~ (after you answer) the age'],
				metrics: { ...START, left: '12.5%' },
				predict: {
					question: 'How long ago did the animal die?',
					choices: [
						{
							text: 'About 10,030 years: it loses 7 per minute every 5730 years, so 12.25 per minute takes 10,030 years',
							hint: 'That treats the decay as a straight line, as if it would reach zero at 11,460 years. Each half-life removes half of what is left, so it never reaches zero.'
						},
						{
							text: 'About 720 years: an eighth of a half-life',
							hint: 'An eighth of the carbon-14 is left, not an eighth of the time. One half-life only takes it down to a half.'
						},
						{ text: '17,190 years', correct: true },
						{
							text: '45,840 years: an eighth means 8 half-lives',
							hint: 'Eight half-lives leave 1/256. Count the halvings: 1 → 1/2 → 1/4 → 1/8.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: guess(true) },
								metrics: { ...DONE }
							}
						: {}
			},
			{
				short: 'Three halvings',
				chapter: 'derive',
				title: 'Count the halvings, then check with logs',
				body: [
					'The count went $14 \\to 7 \\to 3.5 \\to 1.75$: three halvings, so <b>three half-lives</b>. The animal died $3 \\times 5730 = 17\\,190$ years ago, towards the end of the last Ice Age.',
					'The log formula from the half-life lesson agrees: $t = 5730 \\times \\ln(14/1.75) \\div 0.693 = 5730 \\times \\ln 8 \\div 0.693$. Since $\\ln 8 = 3 \\times 0.693$, that is exactly 3 half-lives.'
				],
				callout: {
					kind: 'tip',
					text: 'Halvings work when the fraction left is a half, a quarter or an eighth. For any other count, such as the hearth’s 8.1, use the log formula.'
				},
				changes: ['− the bone', '+ the three halvings', '+ graph with the bone’s count'],
				metrics: DONE,
				scene: { entities: halvings() }
			},
			{
				short: 'A speck of today',
				chapter: 'explore',
				title: 'Mix in some modern carbon',
				body: [
					'Roots, glue, dust and fingers all carry <b>modern carbon</b>, with the full 14 decays per minute per gram. Drag the slider to mix a little into the bone’s carbon.',
					'Each 1% of modern carbon adds $0.01 \\times 14 = 0.14$ to the count, a big jump next to 1.75. With 1% mixed in, the bone looks about 560 years too young; with 10%, about 4,390 years.'
				],
				callout: {
					kind: 'warn',
					text: 'An old sample has so little carbon-14 that a speck of modern carbon swamps it, and the error always makes the sample look <b>younger</b>. Labs clean samples with acid and alkali washes and pick out the collagen before they count.'
				},
				changes: ['− the halvings', '+ slider: modern carbon', '+ the lab’s answer on the graph'],
				metrics: contaminated(1).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'm', label: 'Modern carbon (%)', min: 0, max: 10, step: 1, value: 1 }]
				},
				scene: contaminated(1).scene,
				live: (v) => contaminated(Number(v.m))
			},
			{
				short: 'Too few clicks',
				chapter: 'insight',
				title: 'Count the atoms, not the clicks',
				body: [
					'Each gram of the bone’s carbon still holds about <b>7.5 billion</b> carbon-14 atoms, yet only 1.75 of them decay each minute. Waiting for clicks needs grams of carbon and days of counting.',
					'Most labs now use an accelerator mass spectrometer, which sorts atoms by mass and <b>counts the carbon-14 atoms</b> directly. About a milligram of carbon is enough (a typical amount). After about 50,000 years even that fails: only 0.24% is left.'
				],
				callout: {
					kind: 'insight',
					text: 'Labs also correct for the air’s carbon-14 changing a little over time. They check against tree rings and other records of known age, and quote the age with a range, such as 17,190 ± 80 years.'
				},
				changes: ['− the graph and slider', '+ table of halvings', '+ counting atoms'],
				metrics: DONE,
				scene: { entities: atoms() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Carbon-14 decays by beta emission into nitrogen-14; the clock starts when the animal dies.</li><li>Labs date the bone’s collagen, whose carbon came from the animal’s food.</li><li>14 → 7 → 3.5 → 1.75 is three halvings: $3 \\times 5730 = 17\\,190$ years.</li><li>A little modern carbon makes an old sample look much younger, so samples are cleaned first.</li><li>Chemistry used: half-life and carbon dating; radioactive decay.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The bone dates the stone tools beside it: people were in that cave about 17,000 years ago.'
				},
				changes: ['− the table', '+ the bone and the tools', '+ the rules'],
				metrics: DONE,
				scene: { entities: recapScene() }
			}
		]
	}
};

export default study;
