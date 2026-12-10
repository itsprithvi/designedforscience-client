import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	panel,
	plot,
	point,
	rect,
	segment,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/gps-clocks.md
 * No physics kit: Earth is a filled `circle`, the satellite a `rect` body
 * with two `rect` panels and the clocks a `circle` with two hand `segment`s,
 * as in general-relativity; the phone is a small `rect`; the bars are
 * `rect`s on a base line (3 scene units per μs), as in that lesson's
 * orbit-height step. Ids stay fixed (earth, sat*, sclk*, gclk*, bSpeed…).
 *
 * Numbers (checked with python3, same model as general-relativity):
 * R = 6400 km, GM/R = 62.72 MJ/kg, c = 3e8, GPS 20 200 km up at 3.87 km/s.
 * Speed: 3870² ÷ (2 × 9e16) = 8.3e-11 → 7.2 μs a day slow. Height:
 * ΔV = 62.72 × (1 − 6400/26 600) = 47.6 MJ/kg, ΔV/c² = 5.29e-10 → 45.7 μs
 * a day fast. Net +38.5 μs (38.48) × 300 m per μs = 11.5 km a day.
 * Fix: 38.48e-6 ÷ 86 400 = 4.46e-10; 10.23 MHz → 10.229 999 995 4 MHz.
 */

type Entities = Record<string, Entity>;

const NET = 38.48; // μs a day
const KM_PER_US = 0.3;

// ── Small pieces ────────────────────────────────────────────────────────────
function clock(id: string, x: number, y: number, tone: Tone = 'ink', r = 16): Entities {
	return {
		[id]: circle(x, y, r, { tone }),
		[`${id}H`]: segment(x, y, x, y - r * 0.7, { width: 2.5, tone }),
		[`${id}M`]: segment(x, y, x + r * 0.55, y + r * 0.25, { width: 2, tone })
	};
}

function satellite(id: string, x: number, y: number): Entities {
	return {
		[id]: rect(x - 12, y - 8, 24, 16, { tone: 'ink', fill: 0.3, width: 2 }),
		[`${id}P1`]: rect(x - 40, y - 4, 24, 8, { tone: 'blue', fill: 0.4, width: 1.5 }),
		[`${id}P2`]: rect(x + 16, y - 4, 24, 8, { tone: 'blue', fill: 0.4, width: 1.5 })
	};
}

/** Earth, your phone, the signal and the satellite with its clock. */
function sky(o: { ground?: boolean; satLabel?: string } = {}): Entities {
	const out: Entities = {
		earth: circle(170, 345, 80, { tone: 'blue', filled: true }),
		earthL: text(170, 365, 'Earth', { size: 18 }),
		phone: rect(160, 232, 20, 30, { tone: 'ink', fill: 0.5, width: 2 }),
		sig: segment(170, 98, 170, 226, { width: 2, dashed: true, tone: 'muted', arrow: 'end' }),
		sigL: text(184, 160, '20 200 km', { size: 15, anchor: 'start', tone: 'muted' }),
		...satellite('sat', 170, 80),
		...clock('sclk', 240, 80, 'accent'),
		sclkL: text(266, 80, o.satLabel ?? 'satellite clock', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		})
	};
	if (o.ground) Object.assign(out, clock('gclk', 232, 270));
	return out;
}

// ── Steps 3 and 4: the bars ─────────────────────────────────────────────────
const BAR = 3; // scene units per μs
const BASE = 240;

function bar(id: string, x: number, v: number | null, name: string, tone: Tone): Entities {
	const shown = v !== null;
	const h = shown ? Math.max(1, Math.abs(v) * BAR) : 1;
	const up = !shown || v >= 0;
	const top = up ? BASE - h : BASE;
	const label = shown ? `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}` : '?';
	return {
		[id]: rect(x, top, 60, h, { tone, fill: 0.5, width: 2, alpha: shown ? 1 : 0 }),
		[`${id}V`]: text(x + 30, up ? top - 16 : BASE + h + 16, label, {
			size: 16,
			tone: shown ? tone : 'unknown'
		}),
		[`${id}N`]: text(x + 30, 415, name, { size: 15, tone })
	};
}

function bars(shown: boolean): Entities {
	return {
		barT: text(605, 45, 'Clock change per day (μs)', { size: 17 }),
		base: segment(440, BASE, 770, BASE, { width: 2 }),
		...bar('bSpeed', 465, shown ? -7.2 : null, 'speed', 'error'),
		...bar('bHeight', 565, shown ? 45.7 : null, 'height', 'result'),
		...bar('bNet', 665, shown ? 38.5 : null, 'net', 'blue')
	};
}

function fastOrSlow(revealed: boolean) {
	return {
		scene: {
			entities: {
				...sky({ ground: true }),
				gclkL: text(256, 270, 'ground clock', { size: 15, anchor: 'start' }),
				...bars(revealed)
			}
		},
		metrics: revealed ? { ...effects, err: '?' } : unknown
	};
}

// ── Step 5: let it drift ────────────────────────────────────────────────────
const G: Frame = { x: 90, y: 60, w: 380, h: 290, xmin: 0, xmax: 10, ymin: 0, ymax: 120 };
const fmt = (v: number) => (v >= 100 ? v.toFixed(0) : v.toFixed(1));

function drift(d: number) {
	const us = NET * d;
	const km = us * KM_PER_US;
	const read = (id: string, y: number, label: string, value: string): Entities => ({
		[id]: text(530, y, label, { size: 15, anchor: 'start', tone: 'muted' }),
		[`${id}V`]: text(530, y + 32, value, { size: 22, anchor: 'start', tone: 'error' })
	});
	return {
		scene: {
			entities: {
				ax: axes(G, {
					xstep: 2,
					ystep: 20,
					xlabel: 'days left alone',
					ylabel: 'distance error (km)'
				}),
				line: plot(G, [0, 0, 10, NET * KM_PER_US * 10], { tone: 'error', width: 2.5 }),
				now: point(G, d, km, { tone: 'error', guides: true }),
				...read('rd', 100, 'left alone for', `${d} ${d === 1 ? 'day' : 'days'}`),
				...read('rc', 190, 'clock ahead by', `${fmt(us)} μs`),
				...read('re', 280, 'each distance out by', `${fmt(km)} km`)
			}
		},
		metrics: { ...effects, err: `${fmt(km)} km` }
	};
}

const unknown = { speed: '?', height: '?', net: '?', err: '?' };
const effects = { speed: '−7.2 μs', height: '+45.7 μs', net: '+38.5 μs' };
const fixed = { ...effects, err: '0 km (fixed)' };

const study: CaseStudyInput = {
	category: 'space',
	uses: ['time-dilation', 'general-relativity'],
	lesson: {
		id: 'gps-clocks',
		title: 'Why GPS satellites fix their clocks',
		summary:
			'GPS works by timing radio signals to a millionth of a second. Up in orbit, time itself runs at a different rate, so the satellite clocks are tuned before launch.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'speed', label: 'Speed effect' },
			{ key: 'height', label: 'Height effect' },
			{ key: 'net', label: 'Net a day' },
			{ key: 'err', label: 'Range error' }
		],
		steps: [
			{
				short: 'Clocks in the sky',
				chapter: 'problem',
				title: 'How far off would GPS get in a day?',
				body: [
					'Your phone finds where it is by timing radio signals from GPS satellites, 20 200 km up. Each satellite carries an atomic clock and sends out the time again and again.',
					'Suppose engineers set a satellite’s clock exactly to ground time, launched it, and left it alone. After one day, how far out would its distance to you be?'
				],
				changes: ['+ Earth, your phone and a GPS satellite', '+ what we know'],
				metrics: unknown,
				scene: {
					entities: {
						...sky(),
						known: panel(
							400,
							105,
							375,
							[
								'20 200 km up, moving at 3.87 km/s',
								'an atomic clock on board',
								'set to ground time, then left alone',
								'distance error after a day: ?'
							],
							{ title: 'A GPS satellite', size: 16, lineH: 38, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Timing is distance',
				chapter: 'insight',
				title: 'A microsecond is 300 metres',
				body: [
					'The phone notes when each signal arrives. It knows when the signal left from the time stamped in it, so it knows the travel time. Radio waves move at the speed of light, so <b>distance = speed of light × travel time</b>.',
					'Light covers 300 m in a microsecond. So if a satellite’s clock is out by just 1 μs, its distance to you is out by 300 m.'
				],
				callout: {
					kind: 'concept',
					text: 'The phone listens to at least four satellites: three to find where you are, and a fourth because the phone’s own cheap clock is not exact either.'
				},
				changes: ['− what we know', '+ timing the signal'],
				metrics: { ...unknown, err: '300 m per μs' },
				scene: {
					entities: {
						...sky(),
						timing: panel(
							400,
							105,
							375,
							[
								'radio travels at 300,000 km a second',
								'1 μs (a millionth of a second): 300 m',
								'overhead: $20\\,200 \\div 300\\,000 = 0.067$ s',
								'clock 1 μs out: distance 300 m out'
							],
							{ title: 'Timing the signal', size: 16, lineH: 38, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Fast or slow?',
				chapter: 'predict',
				title: 'Does the satellite clock run fast or slow?',
				body: [
					'The satellite moves at 3.87 km/s and sits 20 200 km above us. Compared with a clock on the ground, does its clock run fast or slow?'
				],
				revealBody: [
					'<b>Fast, by 38.5 μs a day.</b> Its speed slows it by 7.2 μs a day. But being 20 200 km higher, where gravity’s pull is weaker, speeds it up by 45.7 μs. Height wins.'
				],
				changes: [
					'− the panel',
					'+ a ground clock',
					'+ bars for the two effects',
					'~ (after you answer) their sizes'
				],
				metrics: fastOrSlow(false).metrics,
				predict: {
					question: 'Compared with a clock on the ground, the satellite clock…',
					choices: [
						{
							text: 'runs slow: moving clocks run slow',
							hint: 'Speed does slow it, a little. But it is also 20 200 km higher up, and the general relativity lesson showed that higher clocks run fast.'
						},
						{
							text: 'keeps exactly the same time: atomic clocks don’t drift',
							hint: 'The clock isn’t the problem; it keeps perfect time where it is. Time itself passes at a different rate up there.'
						},
						{
							text: 'runs slow, because gravity is weaker up there',
							hint: 'Weaker gravity makes a clock run fast, not slow. A clock deeper in gravity, on the ground, is the slow one.'
						},
						{ text: 'runs fast', correct: true }
					]
				},
				scene: fastOrSlow(false).scene,
				live: ({ revealed }) => fastOrSlow(revealed === true)
			},
			{
				short: 'Adding the two effects',
				chapter: 'derive',
				title: '−7.2 + 45.7 = +38.5 μs a day',
				body: [
					'<b>Speed.</b> For speeds far below light, the time dilation factor is very nearly $\\gamma = 1 + v^2/2c^2$. With $v = 3870$ m/s that is $8.3 \\times 10^{-11}$ slow, which over a day of 86 400 s is <b>7.2 μs</b>.',
					'<b>Height.</b> From the general relativity lesson, a higher clock gains $\\Delta V/c^2$. Up at GPS height, $\\Delta V = 62.7 \\times (1 - 6400/26\\,600) = 47.6$ MJ/kg, so the clock gains $5.3 \\times 10^{-10}$: <b>45.7 μs</b> a day. Net: $45.7 - 7.2 =$ <b>+38.5 μs a day</b>, and $38.5 \\times 300$ m is about <b>11.5 km</b>.'
				],
				callout: {
					kind: 'insight',
					text: 'These numbers are tiny fractions: less than a billionth. Only clocks as good as atomic clocks, and a system that turns time into distance, would ever notice.'
				},
				changes: ['− Earth and the satellite', '+ the working'],
				metrics: { ...effects, err: '11.5 km a day' },
				scene: {
					entities: {
						work: panel(
							30,
							60,
							390,
							[
								'speed: $v^2/2c^2 = 8.3 \\times 10^{-11}$',
								'$\\times\\ 86\\,400$ s $= 7.2$ μs slow',
								'height: $\\Delta V/c^2 = 5.3 \\times 10^{-10}$',
								'$\\times\\ 86\\,400$ s $= 45.7$ μs fast',
								'net: $45.7 - 7.2 = +38.5$ μs a day',
								'distance: $38.5 \\times 300$ m, about 11.5 km'
							],
							{ title: 'Two effects, one day', size: 16, lineH: 36, highlight: 4 }
						),
						...bars(true)
					}
				}
			},
			{
				short: 'Let it drift',
				chapter: 'explore',
				title: 'The error keeps growing',
				body: [
					'Drag the slider to leave the clocks alone for longer. The gain never stops, so the error grows every day: about <b>11.5 km</b> after one day, about <b>81 km</b> after a week.',
					'A map that drifts the length of a city every day would be useless within hours.'
				],
				changes: ['− the working and bars', '+ graph of the error', '+ days slider'],
				metrics: drift(1).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'd', label: 'Days left alone', min: 0, max: 10, step: 0.5, value: 1 }]
				},
				scene: drift(1).scene,
				live: (vars) => {
					const d = Math.min(10, Math.max(0, Number(vars.d) || 0));
					return drift(d);
				}
			},
			{
				short: 'The fix',
				chapter: 'insight',
				title: 'Tune the clocks slow before launch',
				body: [
					'A GPS clock counts the ticks of a signal at 10.23 MHz. Before launch, engineers set it a tiny bit slow, by the same fraction it will gain: $38.5$ μs in a day is $4.46 \\times 10^{-10}$.',
					'On the ground it ticks at <b>10.229 999 995 4 MHz</b>. In orbit, seen from the ground, it ticks at exactly 10.23 MHz, in step with clocks on Earth.'
				],
				callout: {
					kind: 'warn',
					text: 'The satellite clocks aren’t faulty: each keeps perfect time where it is. Time itself passes at a different rate up there. And if you used only “moving clocks run slow”, you would correct the wrong way, making the clocks fast when they already gain.'
				},
				changes: ['− the graph and slider', '+ Earth and the satellite', '+ the clock settings'],
				metrics: fixed,
				scene: {
					entities: {
						...sky({ ground: true, satLabel: 'in orbit: 10.23 MHz' }),
						gclkL: text(256, 258, 'set before launch:', { size: 15, anchor: 'start' }),
						gclkL2: text(256, 282, '10.229 999 995 4 MHz', {
							size: 15,
							anchor: 'start',
							tone: 'result'
						}),
						tune: panel(
							465,
							100,
							310,
							[
								'gain: 38.5 μs in 86 400 s',
								'fraction: $38.5 \\times 10^{-6} \\div 86\\,400$',
								'$= 4.46 \\times 10^{-10}$',
								'$10.23$ MHz $\\times (1 - 4.46 \\times 10^{-10})$',
								'$= 10.229\\,999\\,995\\,4$ MHz'
							],
							{ title: 'Tune it slow', size: 15, lineH: 38, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>GPS turns time into distance: 1 μs of clock error is 300 m.</li><li>A satellite’s speed slows its clock by 7.2 μs a day (time dilation).</li><li>Being 20 200 km up, where gravity is weaker, speeds it up by 45.7 μs a day (general relativity).</li><li>Net +38.5 μs a day: left alone, about 11.5 km of error a day, so the clocks are tuned slow before launch.</li><li>Physics used: time dilation; general relativity.</li></ul>'
				],
				changes: ['− the clock settings', '+ the rules'],
				metrics: fixed,
				scene: {
					entities: {
						...sky(),
						rules: panel(
							400,
							110,
							375,
							[
								'speed: −7.2 μs a day',
								'height: +45.7 μs a day',
								'net: +38.5 μs a day',
								'left alone: 11.5 km a day',
								'fix: tune them slow before launch'
							],
							{ title: 'GPS clocks', size: 16, lineH: 38, highlight: 2 }
						)
					}
				}
			}
		]
	}
};

export default study;
