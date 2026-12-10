import type { Entity } from '@dfs/engine';
import {
	counter,
	dotPlot,
	group,
	numberLine,
	panel,
	plot,
	polygon,
	segment,
	sx,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/opinion-polls.md
 * Everything random comes from one seeded generator, so the crowd's answers,
 * the samples and the 40 simulated polls are the same on every load.
 * The crowd is 160 people c0…c159 (8 rows of 20); the left 6 columns lean
 * towards yes (85%), the rest towards no (38%): about half overall (48% as drawn).
 */

type Entities = Record<string, Entity>;

function mulberry32(seed: number) {
	let a = seed >>> 0;
	return () => {
		a = (a + 0x6d2b79f5) >>> 0;
		let t = a;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

const rng = mulberry32(20261125);
const COLS = 20;
const N_CROWD = 160;
const YES = Array.from({ length: N_CROWD }, (_, i) => rng() < (i % COLS < 6 ? 0.85 : 0.38));

function pick(from: number[], k: number): Set<number> {
	const pool = [...from];
	const out = new Set<number>();
	while (out.size < k) out.add(pool.splice(Math.floor(rng() * pool.length), 1)[0]!);
	return out;
}

const ALL = Array.from({ length: N_CROWD }, (_, i) => i);
/** A fair-looking random sample: redraw until it lands within 5 points of the crowd. */
function fairSample(): Set<number> {
	for (;;) {
		const s = pick(ALL, 20);
		const share = [...s].filter((i) => YES[i]).length / 20;
		const crowdShare = YES.filter(Boolean).length / N_CROWD;
		if (Math.abs(share - crowdShare) <= 0.05) return s;
	}
}
const RANDOM20 = fairSample();
const LEFT20 = pick(
	ALL.filter((i) => i % COLS < 5),
	20
);
const SHOWN10 = pick(ALL, 10);

const pct = (set: Set<number>) =>
	Math.round((100 * [...set].filter((i) => YES[i]).length) / set.size);
const yesCount = (set: Set<number>) => [...set].filter((i) => YES[i]).length;
const CROWD_PCT = Math.round((100 * YES.filter(Boolean).length) / N_CROWD);

/** 40 polls of n people each from a country where 52% say yes, in whole percents. */
const SIZES = [25, 100, 400, 1000, 1600];
const POLLS: Record<number, number[]> = {};
for (const n of SIZES)
	POLLS[n] = Array.from({ length: 40 }, () => {
		let yes = 0;
		for (let k = 0; k < n; k++) if (rng() < 0.52) yes++;
		return Math.round((100 * yes) / n);
	}).sort((a, b) => a - b);

function crowd(mode: 'grey' | 'answers', bright?: Set<number>): Entities {
	const out: Entities = {};
	for (let i = 0; i < N_CROWD; i++) {
		const x = 72 + (i % COLS) * 34;
		const y = 70 + Math.floor(i / COLS) * 34;
		const tone =
			mode === 'grey' ? (bright?.has(i) ? 'given' : 'muted') : YES[i] ? 'result' : 'blue';
		const opacity = mode === 'answers' && bright && !bright.has(i) ? 0.25 : 1;
		out[`c${i}`] = counter(x, y, { style: 'person', r: 13, tone, opacity });
	}
	return out;
}

const legend = (): Entities => ({
	lgYes: counter(560, 30, { style: 'person', r: 11, tone: 'result' }),
	lgYesL: text(578, 30, 'yes', { size: 15, tone: 'ink', anchor: 'start', bold: false }),
	lgNo: counter(650, 30, { style: 'person', r: 11, tone: 'blue' }),
	lgNoL: text(668, 30, 'no', { size: 15, tone: 'ink', anchor: 'start', bold: false })
});

const F: Frame = { x: 80, y: 80, w: 640, h: 240, xmin: 25, xmax: 80, ymin: 0, ymax: 1 };

function polls(n: number): Entities {
	const m = 100 / Math.sqrt(n);
	const lo = Math.max(F.xmin, 52 - m);
	const hi = Math.min(F.xmax, 52 + m);
	return {
		band: polygon([sx(F, lo), F.y, sx(F, hi), F.y, sx(F, hi), F.y + F.h, sx(F, lo), F.y + F.h], {
			tone: 'result',
			fill: 0.15,
			width: 0
		}),
		dots: dotPlot(F, POLLS[n]!, { r: 5, tone: 'accent', mean: 52, meanLabel: 'true: 52%' }),
		pollNl: numberLine({ x: F.x, y: F.y + F.h + 14, width: F.w, min: 25, max: 80, step: 5 }),
		pct: text(F.x + F.w + 30, F.y + F.h + 14, '%', { size: 15, tone: 'muted' }),
		bandL: text(400, 400, `most polls land within ± ${fmtPct(m)}`, { size: 18, tone: 'result' })
	};
}

function fmtPct(m: number): string {
	return `${Math.round(m * 10) / 10}%`;
}

/** Bell curve for polls of 1,000 people, in percent. */
const B: Frame = { x: 60, y: 110, w: 400, h: 210, xmin: 44, xmax: 60, ymin: 0, ymax: 1.1 };
const SD = 100 * (0.5 / Math.sqrt(1000));
const bell = (x: number) => Math.exp(-((x - 52) ** 2) / (2 * SD * SD));

function bellCurve(): Entities {
	const curve: number[] = [];
	const band: number[] = [52 - 2 * SD, 0];
	for (let i = 0; i <= 120; i++) {
		const x = B.xmin + ((B.xmax - B.xmin) * i) / 120;
		curve.push(x, bell(x));
	}
	for (let i = 0; i <= 40; i++) {
		const x = 52 - 2 * SD + (4 * SD * i) / 40;
		band.push(x, bell(x));
	}
	band.push(52 + 2 * SD, 0);
	return {
		bellBand: polygon(band, { frame: B, tone: 'result', fill: 0.35, width: 0 }),
		bell: plot(B, curve, { tone: 'accent', width: 3 }),
		bellNl: numberLine({ x: B.x, y: B.y + B.h + 14, width: B.w, min: 44, max: 60, step: 2 }),
		bellL: text(260, 80, '95 in 100 polls', { size: 18, tone: 'result' }),
		bellPct: text(B.x + B.w + 24, B.y + B.h + 14, '%', { size: 15, tone: 'muted' })
	};
}

const MARGIN = [
	'spread ≤ $0.5 \\div \\sqrt{n}$',
	'margin ≈ $2 \\times 0.5 \\div \\sqrt{n}$',
	'$= 1 \\div \\sqrt{n}$',
	'$n = 1000$: $1 \\div \\sqrt{1000} \\approx 0.032$',
	'about ± 3%'
];

/** Step 5: a city and a country, each with 1,000 asked. */
function twoPlaces(revealed: boolean): Entities {
	const out: Entities = {
		city: group(170, 220, 180, 150, {
			style: 'box',
			tone: 'muted',
			label: 'a city: 1 million people'
		}),
		country: group(530, 220, 440, 300, {
			style: 'box',
			tone: 'muted',
			label: 'a country: 1.4 billion people'
		})
	};
	const place = (
		prefix: string,
		cx: number,
		cy: number,
		cols: number,
		rows: number,
		gap: number
	) => {
		for (let r = 0; r < rows; r++)
			for (let c = 0; c < cols; c++) {
				const i = r * cols + c;
				out[`${prefix}${i}`] = counter(
					cx + (c - (cols - 1) / 2) * gap,
					cy + (r - (rows - 1) / 2) * gap,
					{
						style: 'person',
						r: gap * 0.38,
						tone: i % 7 === 3 ? 'given' : 'muted'
					}
				);
			}
	};
	place('a', 170, 220, 5, 4, 30);
	place('b', 530, 220, 13, 9, 30);
	out.askA = text(170, 330, '1,000 asked', { size: 16, tone: 'given' });
	out.askB = text(530, 400, '1,000 asked', { size: 16, tone: 'given' });
	if (revealed) {
		out.mA = text(170, 365, '± 3%', { size: 22, tone: 'result' });
		out.mB = text(680, 400, '± 3%', { size: 22, tone: 'result' });
	}
	return out;
}

const range = (n: number) => `${POLLS[n]![0]}%–${POLLS[n]![39]}%`;

const study: CaseStudyInput = {
	category: 'world',
	uses: ['probability-basics', 'normal-distribution', 'squares-cubes-and-roots'],
	lesson: {
		id: 'opinion-polls',
		title: 'How 1,000 people speak for a billion',
		summary:
			'A poll asks fewer than one person in a million, yet it is usually within 3%. A square root explains why.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		metrics: [
			{ key: 'n', label: 'Asked' },
			{ key: 'margin', label: 'Margin' },
			{ key: 'result', label: 'Poll says' }
		],
		steps: [
			{
				short: '1,000 people',
				chapter: 'problem',
				title: 'Can 1,000 people speak for a billion?',
				body: [
					'A news report says: "54% of people want one car-free Sunday a month in their city." The polling company asked only <b>1,000</b> people, in a country of about 1.4 billion.',
					'That is less than one person in a million. How close to the truth can 54% be?'
				],
				changes: ['+ crowd', '+ people asked', '+ question'],
				metrics: { n: '1,000', margin: '?', result: '54% yes' },
				scene: {
					entities: {
						...crowd('grey', SHOWN10),
						crowdL: text(72, 30, 'about 1.4 billion people', {
							size: 16,
							tone: 'muted',
							anchor: 'start'
						}),
						askL: text(718, 30, '1,000 asked', { size: 16, tone: 'given', anchor: 'end' }),
						q: text(400, 380, '54% say yes, ± ?', { size: 26, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Taste the soup',
				chapter: 'insight',
				title: 'A random sample',
				body: [
					'A cook tastes one spoonful to check a whole pot of soup. It works if the soup is well stirred, so the spoon gets a fair mix.',
					'A poll works the same way. It must be a <b>random sample</b>: every person in the country has the same chance of being asked. Then the sample is a fair mix, like a stirred spoonful.'
				],
				callout: {
					kind: 'concept',
					text: 'Probability tells you what usually happens. A random sample will not match the country exactly, but it is usually close.'
				},
				changes: ['~ crowd coloured by answer', '+ random sample of 20'],
				metrics: { n: '20', margin: '?', result: `${pct(RANDOM20)}% yes` },
				scene: {
					entities: {
						...crowd('answers', RANDOM20),
						...legend(),
						q: text(
							400,
							380,
							`random sample: ${yesCount(RANDOM20)} of 20 say yes (${pct(RANDOM20)}%)`,
							{ size: 22, tone: 'ink' }
						)
					}
				}
			},
			{
				short: 'Repeat the poll',
				chapter: 'explore',
				title: 'Run the poll 40 times',
				body: [
					'Imagine 52% of the whole country really says yes. Each dot is one poll of a fresh random sample. Change how many people each poll asks.',
					'Small polls scatter widely. Big polls bunch up close to 52%. But look closely: going from 100 to 400 people does <b>not</b> make the spread 4 times narrower.'
				],
				changes: ['− crowd', '+ 40 polls as dots', '+ true value 52%'],
				metrics: { n: '100', margin: '± 10%', result: range(100) },
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'n',
							label: 'People asked',
							min: 25,
							max: 1600,
							value: 100,
							snaps: SIZES
						}
					]
				},
				scene: { entities: polls(100) },
				live: (vars) => {
					const raw = Number(vars.n);
					const n = SIZES.reduce((a, b) => (Math.abs(b - raw) < Math.abs(a - raw) ? b : a));
					return {
						scene: { entities: polls(n) },
						metrics: {
							n: n.toLocaleString('en-US'),
							margin: `± ${fmtPct(100 / Math.sqrt(n))}`,
							result: range(n)
						}
					};
				}
			},
			{
				short: 'One over root n',
				chapter: 'derive',
				title: 'The margin of error',
				body: [
					'The polls pile up in a <b>bell curve</b>, a normal distribution. Its typical distance from the middle, the <b>standard deviation</b>, is at most $0.5 \\div \\sqrt{n}$ for a poll of n people. About 95 polls in every 100 land within 2 of these.',
					'So the <b>margin of error</b> is about $2 \\times 0.5 \\div \\sqrt{n} = 1 \\div \\sqrt{n}$. For 1,000 people: $1 \\div \\sqrt{1000} \\approx 0.032$, about <b>± 3%</b>. The poll\'s 54% means "probably between 51% and 57%".'
				],
				callout: {
					kind: 'warn',
					text: '4 times the people does not make a poll 4 times as good. $\\sqrt{4} = 2$, so the margin only halves: 4,000 people take it from about ± 3.2% to about ± 1.6%.'
				},
				changes: ['~ dots become a bell curve', '+ panel'],
				metrics: { n: '1,000', margin: '± 3%', result: '54% yes' },
				scene: { entities: { ...bellCurve(), calc: panel(490, 90, 280, MARGIN, { highlight: 4 }) } }
			},
			{
				short: 'Country size',
				chapter: 'predict',
				title: 'Does a bigger country need a bigger poll?',
				body: [
					'One poll asks 1,000 people in a city of 1 million. Another asks 1,000 people in a country of 1.4 billion. Both samples are random.'
				],
				revealBody: [
					'<b>About the same.</b> The margin $1 \\div \\sqrt{n}$ uses only n, the number of people asked. The size of the country does not appear, as long as it is much bigger than the sample.'
				],
				changes: ['− bell curve', '+ city and country'],
				metrics: { n: '1,000 each', margin: '?', result: '—' },
				predict: {
					question: 'Which poll is more accurate?',
					choices: [
						{
							text: 'The city poll, by far',
							hint: 'Think of the soup: a well-stirred spoonful tells you as much about a big pot as a small one.'
						},
						{ text: 'About the same', correct: true },
						{
							text: 'The country poll',
							hint: 'More people in the country does not help the poll: it still asks 1,000.'
						}
					]
				},
				scene: { entities: twoPlaces(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: twoPlaces(true) },
								metrics: { n: '1,000 each', margin: '± 3% each', result: '—' }
							}
						: {}
			},
			{
				short: 'Bad samples',
				chapter: 'insight',
				title: 'When polls go wrong',
				body: [
					'The margin of error only covers the luck of the draw. It assumes a fair, random sample.',
					'If a poll asks 10,000 people but only online, or only in one city, it can be far off, whatever its size. A <b>biased</b> sample, one that leans one way, is not fixed by asking more people.'
				],
				callout: {
					kind: 'tip',
					text: 'When you read a poll, ask two questions: how many people were asked, and how were they chosen?'
				},
				changes: ['+ crowd', '~ sample taken from one side only'],
				metrics: { n: '20', margin: 'no help', result: `${pct(LEFT20)}% yes` },
				scene: {
					entities: {
						...crowd('answers', LEFT20),
						...legend(),
						side: segment(225, 50, 225, 326, { tone: 'error', width: 2, dashed: true }),
						q: text(400, 380, `this sample: ${pct(LEFT20)}% yes · whole crowd: ${CROWD_PCT}%`, {
							size: 22,
							tone: 'error'
						})
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A random sample gives everyone the same chance of being asked.</li><li>Margin of error ≈ $1 \\div \\sqrt{n}$: 1,000 people → about ± 3%.</li><li>4 times the people only halves the margin.</li><li>The country\'s size hardly matters; a biased sample matters a lot.</li><li>Maths used: probability basics; the normal distribution; squares and roots.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Doctors testing a new medicine and factories checking their products use the same idea: a fair sample, and a margin that shrinks with $\\sqrt{n}$.'
				},
				changes: ['+ summary'],
				metrics: { n: '1,000', margin: '± 3%', result: '54% yes' },
				scene: { entities: polls(1000) }
			}
		]
	}
};

export default study;
