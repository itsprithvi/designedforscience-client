import type { Entity } from '@dfs/engine';
import {
	at,
	chart,
	dot,
	jump,
	numberLine,
	panel,
	plot,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/earthquake-scale.md
 * A seismograph strip is a pale rect with a plot on a frame whose y units are
 * scene units (ymin = −h/2), so a trace of amplitude A has wiggles A units
 * tall each way. Wiggle heights are to scale: ×10 per magnitude step.
 */

type Entities = Record<string, Entity>;

/** Seismograph signal, peak about 1: quiet, a burst at t = 12, then it fades. */
function signal(t: number): number {
	if (t < 12) return 0;
	const u = (t - 12) / 4;
	const env = u * Math.exp(1 - u);
	return env * Math.sin(2 * Math.PI * 1.3 * t) * (0.75 + 0.25 * Math.sin(2 * Math.PI * 0.37 * t));
}

function trace(f: Frame, amp: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 480; i++) {
		const t = (60 * i) / 480;
		pts.push(t, amp * signal(t));
	}
	return pts;
}

const frameAt = (x: number, y: number, w: number, h: number): Frame => ({
	x,
	y,
	w,
	h,
	xmin: 0,
	xmax: 60,
	ymin: -h / 2,
	ymax: h / 2
});

/** A strip `id` with paper, a trace of amplitude `amp` and a caption. */
function strip(
	id: string,
	f: Frame,
	amp: number,
	caption: string,
	o: { tone?: 'error' | 'blue' | 'muted'; capY?: number } = {}
): Entities {
	return {
		[`${id}Paper`]: rect(f.x, f.y, f.w, f.h, { tone: 'given', fill: 0.08, width: 1 }),
		[`${id}Trace`]: plot(f, trace(f, amp), { tone: o.tone ?? 'blue', width: 2 }),
		[`${id}Cap`]: text(f.x + 10, o.capY ?? f.y + 18, caption, {
			size: 16,
			tone: 'ink',
			anchor: 'start'
		})
	};
}

const TOP = frameAt(60, 50, 680, 140);
const BOTTOM = frameAt(60, 240, 680, 140);

/** Three small strips for magnitudes 4, 5, 6: wiggles 1, 10, 100 units tall. */
function ladder(): Entities {
	const out: Entities = {};
	[4, 5, 6].forEach((m, i) => {
		const f = frameAt(60 + i * 235, 40, 210, 230);
		Object.assign(
			out,
			strip(`s${m}`, f, 10 ** (m - 5) * 10, `magnitude ${m}`, { capY: f.y + f.h + 20 })
		);
	});
	return out;
}

const NL = { x: 100, width: 600, min: 3, max: 8 };

function scale(y: number, hot: number[] = []): Entities {
	const out: Entities = {
		nl: numberLine({ ...NL, y, step: 1 }),
		nlL: text(400, y + 46, 'magnitude', { size: 15, tone: 'muted', bold: false })
	};
	for (let m = 3; m < 8; m++)
		out[`j${m}`] = jump(at(NL, m), at(NL, m + 1), y, {
			height: 44,
			label: '× 10',
			tone: hot.length === 0 || hot.includes(m) ? 'result' : 'muted',
			dashed: hot.length > 0 && !hot.includes(m)
		});
	return out;
}

const BIG = frameAt(60, 75, 680, 320);

function grow(M: number): Entities {
	const amp = 1.5 * 10 ** (M - 5);
	return {
		bigPaper: rect(BIG.x, BIG.y, BIG.w, BIG.h, { tone: 'given', fill: 0.08, width: 1 }),
		axisT: segment(BIG.x, BIG.y + BIG.h / 2, BIG.x + BIG.w, BIG.y + BIG.h / 2, {
			tone: 'muted',
			width: 1,
			dashed: true
		}),
		ref: plot(BIG, trace(BIG, 1.5), { tone: 'muted', width: 2 }),
		live: plot(BIG, trace(BIG, amp), { tone: 'error', width: 2.5 }),
		title: text(400, 45, `magnitude ${M.toFixed(1)}`, { size: 24, tone: 'error' }),
		refL: text(BIG.x + 10, BIG.y + BIG.h - 16, 'pale line: magnitude 5', {
			size: 15,
			tone: 'muted',
			anchor: 'start',
			bold: false
		})
	};
}

/** "×" with sensible rounding. */
function times(v: number): string {
	if (v >= 100) return `×${Math.round(v).toLocaleString('en-US')}`;
	if (v >= 10) return `×${Math.round(v * 10) / 10}`;
	return `×${Math.round(v * 100) / 100}`;
}

const POWERS = [
	'magnitude 5: wiggle $10^5$',
	'magnitude 7: wiggle $10^7$',
	'$10^7 \\div 10^5 = 10^{7-5}$',
	'$= 10^2 = 100$'
];

const ENERGY = [
	'each step: energy × $10^{1.5}$',
	'$10^{1.5} = 10^1 \\times 10^{0.5}$',
	'$= 10 \\times \\sqrt{10} \\approx 31.6$',
	'two steps: $10^{1.5 \\times 2} = 10^3 = 1000$'
];

const study: CaseStudyInput = {
	category: 'world',
	uses: ['logarithms', 'laws-of-exponents', 'fractional-exponents'],
	lesson: {
		id: 'earthquake-scale',
		title: 'Why magnitude 7 is not "a bit worse" than 6',
		summary:
			'Each step on the earthquake scale multiplies the shaking by 10. Powers of ten show how fast that adds up.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		metrics: [
			{ key: 'mag', label: 'Magnitude' },
			{ key: 'shake', label: 'Shaking' },
			{ key: 'energy', label: 'Energy' }
		],
		steps: [
			{
				short: 'Two quakes',
				chapter: 'problem',
				title: 'Magnitude 5 and magnitude 7',
				body: [
					'Two earthquakes happen in different places. One has <b>magnitude 5</b>, the other <b>magnitude 7</b>. The magnitude is a number scientists give each earthquake to say how big it was.',
					'7 is only 2 more than 5. Is the second earthquake a bit worse, or much worse? How many times as strong is its shaking?'
				],
				changes: ['+ two seismograph strips', '+ question'],
				metrics: { mag: '5 and 7', shake: '?', energy: '?' },
				scene: {
					entities: {
						...strip('a', TOP, 10, 'magnitude 5'),
						...strip('b', BOTTOM, 0, 'magnitude 7'),
						q: text(400, 310, '?', { size: 48, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Ten times',
				chapter: 'insight',
				title: 'Each step is ten times',
				body: [
					"A <b>seismograph</b> is a machine that draws the ground's shaking as a wavy line. The magnitude scale is built from the height of those wiggles, measured at the same distance from the earthquake.",
					'Each step up of 1 means the wiggles are <b>10 times as tall</b>. A scale where each step multiplies by the same number is called a <b>logarithmic scale</b>.'
				],
				callout: {
					kind: 'concept',
					text: 'Magnitude 5 to 6: × 10. Magnitude 6 to 7: × 10 again. Equal steps on the scale are equal multiplications, not equal additions.'
				},
				changes: ['− two strips', '+ strips for 4, 5, 6', '+ magnitude scale with × 10 jumps'],
				metrics: { mag: '4, 5, 6', shake: '×10 per step', energy: '?' },
				scene: { entities: { ...ladder(), ...scale(380) } }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How much more shaking?',
				body: ['Use the rule: each step of 1 multiplies the wiggle height by 10.'],
				revealBody: ['<b>100 times</b>: × 10 from 5 to 6, then × 10 again from 6 to 7.'],
				changes: ['+ dots at 5 and 7'],
				metrics: { mag: '5 vs 7', shake: '?', energy: '?' },
				predict: {
					question: 'Magnitude 7 compared with magnitude 5: the wiggles are about…',
					choices: [
						{ text: '2 times as tall', hint: 'That would be adding. Each step multiplies by 10.' },
						{
							text: '20 times as tall',
							hint: '10 + 10 adds the steps. Multiply instead: × 10, then × 10 again.'
						},
						{ text: '100 times as tall', correct: true },
						{
							text: '1,000 times as tall',
							hint: 'That is close to the energy, which comes soon. For wiggle height, it is two steps of × 10.'
						}
					]
				},
				scene: {
					entities: {
						...ladder(),
						...scale(380),
						d5: dot(at(NL, 5), 380, { r: 9, tone: 'given' }),
						d7: dot(at(NL, 7), 380, { r: 9, tone: 'unknown' })
					}
				},
				live: ({ revealed }) =>
					revealed ? { metrics: { mag: '5 vs 7', shake: '×100', energy: '?' } } : {}
			},
			{
				short: 'Powers of ten',
				chapter: 'derive',
				title: 'Subtract the magnitudes',
				body: [
					'Think of the wiggle height as $10^{M}$, where M is the magnitude, in some fixed unit. Then magnitude 7 is $10^7$ and magnitude 5 is $10^5$.',
					'To compare, divide. A law of exponents says $10^7 \\div 10^5 = 10^{7-5} = 10^2 = 100$. The <b>difference</b> in magnitude is the <b>power</b> of 10. That power is what a logarithm measures: $\\log_{10} 100 = 2$.'
				],
				changes: ['− small strips', '+ panel', '~ jumps 5 → 7 highlighted'],
				metrics: { mag: '5 vs 7', shake: '×100', energy: '?' },
				scene: {
					entities: {
						...scale(380, [5, 6]),
						d5: dot(at(NL, 5), 380, { r: 9, tone: 'given' }),
						d7: dot(at(NL, 7), 380, { r: 9, tone: 'result' }),
						calc: panel(200, 40, 400, POWERS, { highlight: 3 })
					}
				}
			},
			{
				short: 'Turn it up',
				chapter: 'explore',
				title: 'Watch the wiggles grow',
				body: [
					'Drag the magnitude from 5 up to 7. The pale line is the magnitude 5 trace, drawn to the same scale.',
					'From 5 to 6 the wiggles grow 10 times. From 6 to 7 they grow 10 times again, and now the magnitude 5 trace looks almost flat.'
				],
				changes: ['− scale', '+ big strip', '~ trace grows with the magnitude'],
				metrics: { mag: '5.0', shake: '×1', energy: '×1' },
				interact: {
					kind: 'slider',
					controls: [{ key: 'm', label: 'Magnitude', min: 5, max: 7, step: 0.1, value: 5 }]
				},
				scene: { entities: grow(5) },
				live: (vars) => {
					const M = Math.round(Number(vars.m) * 10) / 10;
					return {
						scene: { entities: grow(M) },
						metrics: {
							mag: M.toFixed(1),
							shake: times(10 ** (M - 5)),
							energy: times(10 ** (1.5 * (M - 5)))
						}
					};
				}
			},
			{
				short: 'Energy',
				chapter: 'derive',
				title: 'Energy grows even faster',
				body: [
					'The energy an earthquake releases grows even faster: each step of 1 multiplies it by $10^{1.5}$. A power of 1.5 means $10^1 \\times 10^{0.5}$, and $10^{0.5}$ is $\\sqrt{10} \\approx 3.16$. So each step is about <b>× 31.6</b>.',
					'Two steps: $10^{1.5 \\times 2} = 10^3$. A magnitude 7 earthquake releases about <b>1,000 times</b> the energy of a magnitude 5.'
				],
				callout: {
					kind: 'warn',
					text: 'Small-looking differences matter. Magnitude 6.2 is not "a little more" than 6.0: it releases about twice the energy, because $10^{1.5 \\times 0.2} = 10^{0.3} \\approx 2$.'
				},
				changes: ['− strip', '+ energy bars', '+ panel'],
				metrics: { mag: '5 vs 7', shake: '×100', energy: '×1,000' },
				scene: {
					entities: {
						bars: chart(80, 80, 320, 280, ['5', '6', '7'], [[1, 31.6, 1000]], {
							max: 1000,
							marks: ['×1', '×31.6', '×1,000'],
							tones: ['error'],
							yLabel: 'energy'
						}),
						barsL: text(240, 404, 'magnitude', { size: 15, tone: 'muted', bold: false }),
						calc: panel(440, 100, 330, ENERGY, { highlight: 3 })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Magnitude is a logarithmic scale: each +1 is × 10 in wiggle height.</li><li>Magnitude 7 vs 5: $10^2 = 100$ times the shaking.</li><li>Energy: × $10^{1.5} \\approx 31.6$ per step, so $10^3 = 1000$ times for two steps.</li><li>Maths used: logarithms; laws of exponents; fractional exponents.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'This is why engineers design buildings for the biggest earthquakes likely in their region, and why safety drills teach "drop, cover, hold on". A small change in the number means a big change in the shaking.'
				},
				changes: ['+ summary table'],
				metrics: { mag: '5 to 8', shake: '×10 per step', energy: '×31.6 per step' },
				scene: {
					entities: {
						tbl: table(
							160,
							110,
							[
								['magnitude', 'shaking', 'energy'],
								['5', '×1', '×1'],
								['6', '×10', '×31.6'],
								['7', '×100', '×1,000'],
								['8', '×1,000', '×31,600']
							],
							{ colW: 160, rowH: 46, size: 20, highlightRow: 3 }
						)
					}
				}
			}
		]
	}
};

export default study;
