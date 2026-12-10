import type { Entity } from '@dfs/engine';
import {
	axes,
	counter,
	dot,
	panel,
	plot,
	sample,
	segment,
	sx,
	sy,
	table,
	text
} from '@dfs/kit-math-2d';
import type { Frame } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/medicine-half-life.md
 * 200 mg of caffeine at 8 am, half-life about 5 h: amount = 200 × ½^(t ÷ 5).
 * Halving dots keep ids d0…d5 (t = 0, 5, …, 25); the dashed "staircase" of
 * halvings is sh/sv/sl<i>; the slider dot is `now`.
 */

type Entities = Record<string, Entity>;

const F: Frame = { x: 80, y: 60, w: 640, h: 300, xmin: 0, xmax: 30, ymin: 0, ymax: 220 };
const amount = (t: number) => 200 * 0.5 ** (t / 5);
const X = (t: number) => sx(F, t);
const Y = (mg: number) => sy(F, mg);
const fmtMg = (v: number) =>
	v >= 10 ? v.toFixed(1).replace(/\.0$/, '') : v.toFixed(2).replace(/0$/, '');

/** Clock time t hours after 8 am. */
function clock(t: number): string {
	const h = (8 + t) % 24;
	const label = h === 0 ? '12 am' : h < 12 ? `${h} am` : h === 12 ? '12 pm' : `${h - 12} pm`;
	return 8 + t >= 24 ? `${label}, next day` : label;
}

const DOT_TIMES = [0, 5, 10, 15, 20, 25];
const DOT_NAMES = ['8 am', '1 pm', '6 pm', '11 pm', '4 am', '9 am'];

function graph(): Entities {
	return {
		ax: axes(F, { xstep: 5, ystep: 50, xlabel: 'hours after 8 am', ylabel: 'caffeine (mg)' })
	};
}

const cups = (): Entities => ({
	cup0: counter(560, 80, { style: 'cup', r: 26 }),
	cup1: counter(620, 80, { style: 'cup', r: 26 }),
	cupL: text(590, 130, 'about 200 mg caffeine', { size: 16, tone: 'accent' })
});

/** Halving dots for the first `n` times, with labels up and to the right. */
function dots(n: number, labels = true): Entities {
	const out: Entities = {};
	for (let i = 0; i < n; i++) {
		const t = DOT_TIMES[i]!;
		out[`d${i}`] = dot(X(t), Y(amount(t)), { r: 8, tone: i === 0 ? 'accent' : 'result' });
		if (labels)
			out[`dl${i}`] = text(
				X(t) + 10,
				Y(amount(t)) - 18,
				`${DOT_NAMES[i]}: ${fmtMg(amount(t))} mg`,
				{
					size: 15,
					anchor: 'start',
					tone: i === 0 ? 'accent' : 'result'
				}
			);
	}
	return out;
}

/** Dashed steps: along 5 hours, then down by half, for halvings 1…n. */
function steps(n: number): Entities {
	const out: Entities = {};
	for (let i = 1; i <= n; i++) {
		const t0 = (i - 1) * 5;
		const t1 = i * 5;
		out[`sh${i}`] = segment(X(t0), Y(amount(t0)), X(t1), Y(amount(t0)), {
			tone: 'muted',
			width: 2,
			dashed: true
		});
		out[`sv${i}`] = segment(X(t1), Y(amount(t0)), X(t1), Y(amount(t1)), {
			tone: 'accent',
			width: 3,
			arrow: 'end'
		});
		out[`sl${i}`] = text(X(t1) - 10, (Y(amount(t0)) + Y(amount(t1))) / 2, '× ½', {
			size: 16,
			tone: 'accent',
			anchor: 'end'
		});
	}
	return out;
}

const curve = (): Entities => ({
	curve: plot(F, sample(F, amount, 120), { tone: 'blue', width: 3 })
});

/** The 11 pm line; before the reveal it asks "? mg" (after it, dot d3 carries the label). */
function bedtime(revealed: boolean): Entities {
	const out: Entities = {
		bedLine: segment(X(15), Y(0), X(15), Y(revealed ? 25 : 110), {
			tone: revealed ? 'result' : 'unknown',
			width: 2,
			dashed: true
		})
	};
	if (!revealed) out.bedL = text(X(15), Y(110) - 18, '11 pm: ? mg', { size: 18, tone: 'unknown' });
	return out;
}

function sliderScene(t: number): Entities {
	const a = amount(t);
	return {
		...graph(),
		...curve(),
		gx: segment(X(t), Y(0), X(t), Y(a), { tone: 'muted', width: 2, dashed: true }),
		gy: segment(X(0), Y(a), X(t), Y(a), { tone: 'muted', width: 2, dashed: true }),
		now: dot(X(t), Y(a), { r: 10, tone: 'result' }),
		clockL: text(600, 90, clock(t), { size: 20, tone: 'ink' }),
		amountL: text(600, 125, `${fmtMg(a)} mg left`, { size: 20, tone: 'result' })
	};
}

const sliderMetrics = (t: number) => ({
	hours: `${t} h (${clock(t)})`,
	halves: String(Math.round((t / 5) * 10) / 10),
	amount: `${fmtMg(amount(t))} mg`
});

const lesson: CaseStudyInput['lesson'] = {
	id: 'medicine-half-life',
	title: 'How long does a dose last?',
	summary:
		'Your body clears caffeine and medicines by halves, not in equal chunks. Follow a morning coffee through the day.',
	level: 'intermediate',
	minutes: 6,
	version: 1,
	metrics: [
		{ key: 'hours', label: 'Time' },
		{ key: 'halves', label: 'Half-lives' },
		{ key: 'amount', label: 'Caffeine left' }
	],
	steps: [
		{
			short: 'Morning coffee',
			chapter: 'problem',
			title: 'How much is left at bedtime?',
			body: [
				'Priya drinks two cups of coffee at 8 am: about <b>200 mg</b> of caffeine, the substance in coffee and tea that keeps you alert.',
				'Her body slowly clears it out. She goes to bed at <b>11 pm</b>, 15 hours later. How much caffeine is still in her body then?'
			],
			changes: ['+ cups', '+ graph axes', '+ 200 mg at 8 am', '+ "11 pm: ? mg"'],
			metrics: { hours: '0 h (8 am)', halves: 0, amount: '200 mg' },
			scene: { entities: { ...graph(), ...cups(), ...dots(1), ...bedtime(false) } }
		},
		{
			short: 'Half-life',
			chapter: 'technique',
			title: 'Every 5 hours, half is gone',
			body: [
				'For caffeine, about every <b>5 hours</b> the body clears half of whatever is there. This time is called the <b>half-life</b>.',
				'So 200 mg at 8 am becomes <b>100 mg</b> at 1 pm, and half of that, <b>50 mg</b>, at 6 pm. Each 5 hours multiplies the amount by ½.'
			],
			callout: {
				kind: 'concept',
				text: 'Half-life: the time it takes for half of a substance to go. It is about 5 hours for caffeine in a healthy adult, but it can be 3 to 7 hours or more.'
			},
			changes: ['+ dots at 1 pm and 6 pm', '+ × ½ steps'],
			metrics: { hours: '10 h (6 pm)', halves: 2, amount: '50 mg' },
			scene: { entities: { ...graph(), ...cups(), ...dots(3), ...steps(2) } }
		},
		{
			short: 'Bedtime',
			chapter: 'predict',
			title: 'What is left at 11 pm?',
			body: ['11 pm is 15 hours after the coffee: three half-lives.'],
			revealBody: [
				"200 → 100 → 50 → <b>25 mg</b>. An eighth of the coffee's caffeine is still there at bedtime, about as much as in a cup of tea."
			],
			callout: {
				kind: 'warn',
				text: 'The trap is thinking the same amount leaves every 5 hours. 100 mg goes in the first 5 hours, then only 50, then 25: always half of what is left.'
			},
			predict: {
				question: 'How much caffeine is left at 11 pm?',
				choices: [
					{
						text: "0 mg: it's all gone",
						hint: 'That assumes 100 mg goes every 5 hours. But each 5 hours removes half of what is left, and half of 50 is 25.'
					},
					{
						text: '50 mg',
						hint: '50 mg is at 6 pm, after two half-lives. 11 pm is one more.'
					},
					{
						text: 'about 67 mg, a third of 200',
						hint: "Three half-lives don't make a third. Each one halves again."
					},
					{ text: '25 mg', correct: true }
				]
			},
			changes: ['+ "11 pm: ? mg"', '~ (after the reveal) dot at 25 mg and a third × ½ step'],
			metrics: { hours: '15 h (11 pm)', halves: 3, amount: '?' },
			scene: { entities: { ...graph(), ...cups(), ...dots(3), ...steps(2), ...bedtime(false) } },
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...graph(),
									...cups(),
									...dots(4),
									...steps(3),
									...bedtime(true)
								}
							},
							metrics: { hours: '15 h (11 pm)', halves: 3, amount: '25 mg' }
						}
					: {}
		},
		{
			short: 'Powers of a half',
			chapter: 'derive',
			title: 'Halving again and again is a power',
			body: [
				'Halving 3 times is multiplying by ½ three times: $\\frac12 \\times \\frac12 \\times \\frac12 = \\left(\\frac12\\right)^3 = \\frac18$. After $n$ half-lives, the amount is $200 \\times \\left(\\frac12\\right)^n$.',
				'Between the 5-hour marks the body keeps clearing caffeine smoothly, so the amounts lie on a curve. A curve like this, where each equal step in time multiplies by the same number, is an <b>exponential decay</b> curve.'
			],
			changes: ['− × ½ steps', '+ decay curve', '+ panel'],
			metrics: { hours: '15 h (11 pm)', halves: 3, amount: '25 mg' },
			scene: {
				entities: {
					...graph(),
					...curve(),
					...dots(4, false),
					work: panel(
						400,
						40,
						370,
						[
							'after $n$ half-lives: $200 \\times (\\tfrac12)^n$',
							'$n = 15 \\div 5 = 3$',
							'$200 \\times (\\tfrac12)^3 = 200 \\div 8 = 25$ mg'
						],
						{ size: 18, lineH: 44, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Through the day',
			chapter: 'explore',
			title: 'Follow the caffeine hour by hour',
			body: [
				'Slide through the day and the night. The amount falls <b>fast at first, then slowly</b>: each 5 hours removes half of what is left, and what is left keeps shrinking.',
				'At 8 am the next day, 24 hours on, about 7 mg remains. It never quite reaches zero, but soon it is far too little to notice.'
			],
			changes: ['− panel and fixed dots', '+ moving dot and guides', '+ slider'],
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Hours after the coffee', min: 0, max: 30, step: 1, value: 0 }
				]
			},
			metrics: sliderMetrics(0),
			scene: { entities: sliderScene(0) },
			live: (vars) => {
				const t = Number(vars.t);
				return { scene: { entities: sliderScene(t) }, metrics: sliderMetrics(t) };
			}
		},
		{
			short: 'Medicines too',
			chapter: 'insight',
			title: 'Why medicine labels say "every few hours"',
			body: [
				'After 5 half-lives, $\\left(\\frac12\\right)^5 = \\frac{1}{32}$ is left: about <b>3%</b>, here about 6 mg. Doctors often treat a medicine as mostly gone after about 5 half-lives.',
				'Medicines are cleared by halves too, each with its own half-life. That is why a label says how often to take a dose: often enough to keep working, spaced enough not to pile up.'
			],
			callout: {
				kind: 'tip',
				text: 'Half-lives differ from person to person and from medicine to medicine. The doctor or the medicine label decides the dose and the timing, never a calculation like this one.'
			},
			changes: ['− moving dot', '+ dots every 5 hours to 25 h', '+ table'],
			metrics: { hours: '25 h (9 am, next day)', halves: 5, amount: '6.25 mg' },
			scene: {
				entities: {
					...graph(),
					...curve(),
					...dots(6, false),
					halves: table(
						430,
						40,
						[
							['half-lives', '0', '1', '2', '3', '4', '5'],
							['mg left', '200', '100', '50', '25', '12.5', '6.25']
						],
						{ colW: [90, 40, 40, 40, 40, 44, 50], rowH: 38, header: true, size: 15 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Half-life: the time for half of a substance to go; about 5 hours for caffeine.</li><li>After $n$ half-lives, the amount is (start) × $\\left(\\frac12\\right)^n$: 200 → 100 → 50 → 25 mg.</li><li>The same fraction goes in each half-life, not the same amount, so it never quite reaches zero.</li></ul>'
			],
			callout: { kind: 'next', text: 'Maths used: exponents and exponential graphs.' },
			changes: ['− table', '+ 11 pm label'],
			metrics: { hours: '15 h (11 pm)', halves: 3, amount: '25 mg' },
			scene: {
				entities: {
					...graph(),
					...curve(),
					...cups(),
					...dots(4),
					...bedtime(true)
				}
			}
		}
	]
};

const study: CaseStudyInput = {
	category: 'health',
	uses: ['exponents', 'exponential-and-log-graphs'],
	lesson
};

export default study;
