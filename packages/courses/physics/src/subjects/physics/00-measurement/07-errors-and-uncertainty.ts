import type { Entity, Tone } from '@dfs/engine';
import {
	arc,
	card,
	counter,
	dot,
	interval,
	numberLine,
	panel,
	polygon,
	ruler,
	segment,
	table,
	text
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/00-measurement/07-errors-and-uncertainty.md
 * No physics kit yet: an error bar is an `interval` band with closed ends on a
 * `numberLine`, and the pendulum is drawn from segments and counters as in
 * what-is-physics. Readings keep fixed ids (r0…r4, bar) so they slide.
 *
 * Pendulum: true swing 2π√(1/9.8) = 2.007 s. Friends: 20.1, 20.3, 19.9, 20.2,
 * 20.0 s → mean 20.1 s, half-spread 0.2 s. Pencil: true length 7.43 cm.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const SWING = 2 * Math.PI * Math.sqrt(1 / G); // 2.007 s
const THUMB = 0.2; // seconds of doubt from starting and stopping by hand

/** Decimal places of an uncertainty like 0.2 → 1, 0.04 → 2. */
const dpOf = (u: number) => Math.max(0, -Math.floor(Math.log10(u) + 1e-9));
const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const halfSpread = (xs: number[]) => (Math.max(...xs) - Math.min(...xs)) / 2;

// ── The pendulum (as in what-is-physics) ───────────────────────────────────
function pendulum(x: number, top: number, len: number, deg: number): Entities {
	const a = (deg * Math.PI) / 180;
	const dx = len * Math.sin(a);
	const by = top + len * Math.cos(a);
	return {
		ceil: segment(x - 90, top, x + 90, top, { width: 5 }),
		pPath: arc(x, top, len, -90 - deg, -90 + deg, { tone: 'muted', dashed: true }),
		pGStr: segment(x, top, x - dx, by, { width: 2, tone: 'muted', alpha: 0.3 }),
		pGBob: counter(x - dx, by, { r: 14, tone: 'accent', alpha: 0.3 }),
		pStr: segment(x, top, x + dx, by, { width: 2 }),
		pPin: counter(x, top, { r: 4, tone: 'ink' }),
		pBob: counter(x + dx, by, { r: 14, tone: 'accent' }),
		pLen: text(x - 22, top + len / 2, '1 m', { size: 16, anchor: 'end', tone: 'muted' })
	};
}

// ── Step 1: five friends ───────────────────────────────────────────────────
const FRIENDS: [name: string, t: number][] = [
	['Asha', 20.1],
	['Ravi', 20.3],
	['Mei', 19.9],
	['Tom', 20.2],
	['Zara', 20.0]
];
const TIMES = FRIENDS.map(([, t]) => t);
const MEAN_T = mean(TIMES); // 20.1
const HALF_T = halfSpread(TIMES); // 0.2

// ── Step 2: one reading on three rulers ────────────────────────────────────
const PENCIL = 7.43;
const RX = 50;
const RW = 700;
const RY = 220;
const rx = (cm: number) => RX + (cm / 10) * RW;

type RulerKey = 'cm' | 'mm' | 'cal';
const RULERS: Record<
	RulerKey,
	{ head: string; value: number; u: number; minor: number; readout?: string }
> = {
	cm: { head: 'A ruler with cm marks only', value: 7, u: 1, minor: 1 },
	mm: { head: 'A ruler with millimetre marks', value: 7.4, u: 0.1, minor: 10 },
	cal: {
		head: 'A digital calliper: 0.01 cm steps',
		value: 7.43,
		u: 0.01,
		minor: 10,
		readout: '7.43 cm'
	}
};

function reading(key: RulerKey) {
	const r = RULERS[key];
	const dp = dpOf(r.u);
	const v = r.value.toFixed(dp);
	const lo = (r.value - r.u).toFixed(dp);
	const hi = (r.value + r.u).toFixed(dp);
	return {
		scene: {
			entities: {
				head: text(400, 50, r.head, { size: 20 }),
				band: interval(rx(r.value - r.u), rx(r.value + r.u), 150, {
					start: 'closed',
					end: 'closed',
					label: `${lo} cm to ${hi} cm`
				}),
				pencil: polygon(
					[rx(0), 180, rx(PENCIL) - 24, 180, rx(PENCIL), 195, rx(PENCIL) - 24, 210, rx(0), 210],
					{ tone: 'accent', fill: 0.35 }
				),
				rule: ruler(RX, RY, RW, 0, 10, { major: 1, minor: r.minor, unit: 'cm' }),
				...(r.readout
					? { readout: card(660, 100, r.readout, { w: 130, h: 44, size: 18, tone: 'blue' }) }
					: {}),
				big: text(400, 320, `${v} ± ${r.u} cm`, { size: 34, tone: 'result' }),
				range: text(400, 370, `the real length is somewhere from ${lo} cm to ${hi} cm`, {
					size: 18,
					bold: false
				})
			}
		},
		metrics: { best: `${v} cm`, unc: `± ${r.u} cm`, pct: '?' }
	};
}

// ── Steps 3–4 and recap: the friends' readings on a number line ────────────
const T_LINE = { x: 100, width: 600, min: 19.7, max: 20.5 };
const tx = (t: number) => T_LINE.x + ((t - T_LINE.min) / (T_LINE.max - T_LINE.min)) * T_LINE.width;
const timeLine = (y: number) =>
	numberLine({ ...T_LINE, y, step: 0.1, labelEvery: 1, labels: { '20.5': '20.5 s' } });

function friendsOnLine(lineY: number): Entities {
	const out: Entities = { tl: timeLine(lineY) };
	FRIENDS.forEach(([name, t], i) => {
		out[`r${i}`] = dot(tx(t), lineY - 32, { r: 8, tone: 'blue', label: name, labelPos: 'above' });
	});
	out.bar = interval(tx(MEAN_T - HALF_T), tx(MEAN_T + HALF_T), lineY + 88, {
		start: 'closed',
		end: 'closed',
		label: `${MEAN_T.toFixed(1)} ± ${HALF_T.toFixed(1)} s`
	});
	return out;
}

// ── Step 4: Riya and Arjun ─────────────────────────────────────────────────
function stopwatches(revealed: boolean) {
	const u = revealed ? THUMB : 0;
	const row = (id: string, name: string, t: number, dp: number, y: number): Entities => ({
		[id]: interval(tx(t - u), tx(t + u), y, {
			start: 'closed',
			end: 'closed',
			tone: 'blue',
			label: revealed ? `${name}: ${t.toFixed(dp)} ± 0.2 s` : `${name}: ${t.toFixed(dp)} s`
		})
	});
	return {
		scene: {
			entities: {
				tl: timeLine(260),
				cR: card(215, 50, 'Riya’s stopwatch shows 0.01 s: 20.13 s', { w: 350, h: 50, size: 16 }),
				cA: card(590, 50, 'Arjun’s stopwatch shows 0.1 s: 20.1 s', { w: 350, h: 50, size: 16 }),
				...row('arjun', 'Arjun', 20.1, 1, 140),
				...row('riya', 'Riya', 20.13, 2, 210)
			}
		},
		metrics: { best: '20.1 s', unc: revealed ? '± 0.2 s' : '?', pct: '?' }
	};
}

// ── Step 5: random or systematic ───────────────────────────────────────────
const L_LINE = { x: 100, width: 600, min: 7.0, max: 8.0 };
const lx = (cm: number) =>
	L_LINE.x + ((cm - L_LINE.min) / (L_LINE.max - L_LINE.min)) * L_LINE.width;
type ErrKey = 'random' | 'systematic';
const ERRS: Record<ErrKey, { head: string; reads: number[]; tone: Tone }> = {
	random: {
		head: 'Five people read the same pencil: readings scatter both ways.',
		reads: [7.4, 7.5, 7.4, 7.3, 7.5],
		tone: 'result'
	},
	systematic: {
		head: 'The ruler’s end is worn off: every reading is pushed the same way.',
		reads: [7.6, 7.6, 7.7, 7.6, 7.7],
		tone: 'error'
	}
};

function errors(key: ErrKey) {
	const e = ERRS[key];
	const m = mean(e.reads);
	const u = halfSpread(e.reads);
	const dp = dpOf(u);
	const best = m.toFixed(dp);
	const ux = Number(u.toFixed(dp));
	const out: Entities = {
		head: text(400, 50, e.head, { size: 18, w: 740 }),
		ll: numberLine({
			...L_LINE,
			y: 250,
			step: 0.1,
			labelEvery: 5,
			labels: { '8': '8.0 cm', '7': '7.0', '7.5': '7.5' }
		}),
		trueLine: segment(lx(PENCIL), 110, lx(PENCIL), 262, { width: 2, dashed: true }),
		trueL: text(lx(PENCIL), 95, 'true length 7.43 cm', { size: 16 })
	};
	const seen: Record<string, number> = {};
	e.reads.forEach((v, i) => {
		const n = seen[v] ?? 0;
		seen[v] = n + 1;
		out[`r${i}`] = dot(lx(v), 225 - n * 22, { r: 8, tone: 'blue' });
	});
	out.bar = interval(lx(m - u), lx(m + u), 345, {
		start: 'closed',
		end: 'closed',
		tone: e.tone,
		label: `${best} ± ${ux} cm`
	});
	return {
		scene: { entities: out },
		metrics: { best: `${best} cm`, unc: `± ${ux} cm`, pct: '?' }
	};
}

// ── Step 6: time many swings ───────────────────────────────────────────────
const S_LINE = { x: 100, width: 600, min: 1.7, max: 2.3 };
const swx = (s: number) => S_LINE.x + ((s - S_LINE.min) / (S_LINE.max - S_LINE.min)) * S_LINE.width;
const N_SNAPS = [1, 2, 5, 10, 20];
/** "10%", "1.0%", "0.5%" */
const pctText = (p: number) => (p >= 1.95 ? `${Math.round(p)}%` : `${p.toFixed(1)}%`);

function manySwings(nRaw: number) {
	const n = N_SNAPS.reduce((b, v) => (Math.abs(v - nRaw) < Math.abs(b - nRaw) ? v : b));
	const total = (n * SWING).toFixed(1);
	const u = THUMB / n;
	const dp = dpOf(u);
	const one = SWING.toFixed(dp);
	const uText = Number(u.toFixed(dp));
	const pct = pctText((THUMB / Number(total)) * 100);
	return {
		scene: {
			entities: {
				work: panel(
					170,
					30,
					460,
					[
						`${n} swing${n === 1 ? '' : 's'} take ${total} s ± 0.2 s`,
						`one swing: ± 0.2 s ÷ ${n} = ± ${uText} s`,
						`percentage: 0.2 ÷ ${total} × 100% = ${pct}`
					],
					{ title: `Timing ${n} swing${n === 1 ? '' : 's'}`, size: 17 }
				),
				bar: interval(swx(SWING - u), swx(SWING + u), 265, {
					start: 'closed',
					end: 'closed',
					label: `one swing: ${one} ± ${uText} s`
				}),
				trueLine: segment(swx(SWING), 290, swx(SWING), 335, { width: 2, dashed: true }),
				sl: numberLine({
					...S_LINE,
					y: 320,
					step: 0.1,
					labelEvery: 1,
					labels: { '2.3': '2.3 s' }
				}),
				trueL: text(swx(SWING), 395, 'real swing: 2.007 s', { size: 15, tone: 'muted' })
			}
		},
		metrics: { best: `${one} s`, unc: `± ${uText} s`, pct }
	};
}

// ── Step 7: keep the right digits ──────────────────────────────────────────
const N15 = 15;
const T15 = (N15 * SWING).toFixed(1); // 30.1
const RAW15 = Number(T15) / N15; // 2.006666…
const U15 = THUMB / N15; // 0.0133

const lesson: LessonInput = {
	id: 'errors-and-uncertainty',
	title: 'Every measurement is a range: errors',
	summary:
		'Five friends time the same pendulum and get five different answers. Find the best value, say how sure you are, and spot the errors averaging can’t fix.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['measuring-length', 'measuring-time'],
	metrics: [
		{ key: 'best', label: 'Best value' },
		{ key: 'unc', label: 'Uncertainty' },
		{ key: 'pct', label: 'Percentage' }
	],
	goals: [
		{ text: 'Write a single reading as a range: value ± uncertainty', step: 2 },
		{ text: 'Find the best value and its uncertainty from repeated readings', step: 3 },
		{ text: 'Tell a random error from a systematic error', step: 5 },
		{
			text: 'Shrink the uncertainty by timing many swings, and find the percentage uncertainty',
			step: 6
		},
		{ text: 'Round a result so it keeps only the digits you can trust', step: 7 }
	],
	steps: [
		{
			short: 'Five friends',
			chapter: 'problem',
			title: 'Five friends, five answers: who is right?',
			body: [
				'Five friends time 10 swings of the same 1 m pendulum, one after another. They get five different answers, from 19.9 s to 20.3 s.',
				'Nobody cheated, and nobody was careless. So <b>which answer is right?</b> And what should they write down?'
			],
			callout: {
				kind: 'concept',
				text: 'In physics an <b>error</b> is not a mistake. It is the doubt that every measurement has, however careful you are.'
			},
			changes: ['+ pendulum', '+ table of five times', '+ the question'],
			metrics: { best: '?', unc: '?', pct: '?' },
			scene: {
				entities: {
					...pendulum(150, 60, 260, 8),
					times: table(
						300,
						80,
						[['Friend', '10 swings'], ...FRIENDS.map(([n, t]) => [n, `${t.toFixed(1)} s`])],
						{ colW: [140, 140], rowH: 42, header: true, size: 18 }
					),
					q1: text(680, 130, 'The real time', { size: 22 }),
					q2: text(680, 162, 'for 10 swings?', { size: 22 }),
					qT: text(680, 240, '? s', { size: 52, tone: 'unknown' })
				}
			}
		},
		{
			short: 'A reading is a range',
			chapter: 'explore',
			title: 'Every reading is a range',
			body: [
				'You can’t read a ruler more finely than its smallest mark, called its <b>least count</b>. On a millimetre ruler the pencil’s end is between 7.3 cm and 7.5 cm, so you write <b>7.4 ± 0.1 cm</b>. Say it as “7.4 plus or minus 0.1”.',
				'The 0.1 cm is the <b>uncertainty</b>: how far the real length could be from 7.4 cm, either way. Switch rulers. A finer scale gives a narrower range, but the range never shrinks to nothing.'
			],
			callout: {
				kind: 'tip',
				text: 'Some books use half a mark for one reading. A length needs two readings, one at each end, so here we use one whole mark.'
			},
			changes: [
				'− pendulum and table',
				'+ ruler and pencil',
				'+ range band and reading',
				'+ three rulers to switch between'
			],
			metrics: reading('mm').metrics,
			interact: {
				kind: 'toggle',
				key: 'ruler',
				label: 'Ruler',
				value: 'mm',
				options: [
					{ value: 'cm', label: 'cm marks' },
					{ value: 'mm', label: 'mm marks' },
					{ value: 'cal', label: 'Digital calliper' }
				]
			},
			scene: reading('mm').scene,
			live: (v) => {
				const k = String(v.ruler);
				return reading(k === 'cm' || k === 'cal' ? k : 'mm');
			}
		},
		{
			short: 'Best value',
			chapter: 'derive',
			title: 'The mean, plus or minus half the spread',
			body: [
				'The five readings scatter around a middle value. The best value is their <b>mean</b>: add them and divide by 5. That gives 100.5 s ÷ 5 = 20.1 s.',
				'For the uncertainty, take <b>half the spread</b>: the readings go from 19.9 s to 20.3 s, a spread of 0.4 s, so ± 0.2 s. Write 20.1 ± 0.2 s.',
				`One swing is a tenth of that: 2.01 ± 0.02 s. The real time, ${SWING.toFixed(3)} s, is inside the range.`
			],
			changes: [
				'− ruler and pencil',
				'+ five readings on a number line',
				'+ mean and half-spread working',
				'+ the range 20.1 ± 0.2 s'
			],
			metrics: { best: '20.1 s', unc: '± 0.2 s', pct: '?' },
			scene: {
				entities: {
					work: panel(
						90,
						24,
						620,
						[
							'mean = (20.1 + 20.3 + 19.9 + 20.2 + 20.0) ÷ 5 = 20.1 s',
							'spread: 19.9 s to 20.3 s, half of it = 0.2 s'
						],
						{ title: 'Five readings', size: 17 }
					),
					...friendsOnLine(230),
					oneSwing: text(400, 395, 'one swing: 2.01 ± 0.02 s', { size: 20, tone: 'result' })
				}
			}
		},
		{
			short: 'More digits?',
			chapter: 'predict',
			title: 'Does the better stopwatch win?',
			body: [
				'Riya’s stopwatch shows hundredths of a second. Arjun’s shows tenths. Both start and stop their watches with a thumb. Whose time for 10 swings is more certain?'
			],
			revealBody: [
				'They are <b>about the same</b>. A thumb is about 0.2 s early or late, so both times are ± 0.2 s.',
				'Riya’s extra digit, the 3 in 20.13, is far smaller than that doubt, so it tells you nothing. More digits only help if the rest of the measurement is that good too.'
			],
			changes: [
				'− the friends’ readings',
				'+ Riya’s and Arjun’s readings',
				'~ (after you answer) each reading stretches into a ± 0.2 s range'
			],
			metrics: stopwatches(false).metrics,
			predict: {
				question: 'Whose time is more certain?',
				choices: [
					{
						text: 'Riya’s: her stopwatch shows more digits',
						hint: 'Her stopwatch is fine, but her thumb is still about 0.2 s early or late. That is the biggest doubt.'
					},
					{
						text: 'Arjun’s: fewer digits means fewer mistakes',
						hint: 'Fewer digits don’t make Arjun’s thumb any quicker. Look for the biggest source of doubt.'
					},
					{ text: 'About the same: both thumbs add about 0.2 s of doubt', correct: true },
					{
						text: 'Both are exact if they are careful',
						hint: 'No measurement is exact. Even careful thumbs vary by about 0.2 s.'
					}
				]
			},
			scene: stopwatches(false).scene,
			live: ({ revealed }) => stopwatches(revealed === true)
		},
		{
			short: 'Random or systematic',
			chapter: 'explore',
			title: 'Errors that average out, and errors that don’t',
			body: [
				'A <b>random error</b> pushes readings up sometimes and down sometimes. Averaging many readings cancels most of it.',
				'A <b>systematic error</b> pushes every reading the same way. Here 2 mm of the ruler’s end has worn off, so every reading is 0.2 cm too big. The readings agree closely with each other, yet all of them are wrong.'
			],
			callout: {
				kind: 'warn',
				text: 'More readings average out random errors, but not systematic ones. Check the zero of every instrument, and test it against something you trust.'
			},
			changes: [
				'− stopwatch readings',
				'+ pencil readings with the true length',
				'+ random / systematic switch'
			],
			metrics: errors('random').metrics,
			interact: {
				kind: 'toggle',
				key: 'err',
				label: 'Error',
				value: 'random',
				options: [
					{ value: 'random', label: 'Random' },
					{ value: 'systematic', label: 'Systematic' }
				]
			},
			scene: errors('random').scene,
			live: (v) => errors(String(v.err) === 'systematic' ? 'systematic' : 'random')
		},
		{
			short: 'Time many swings',
			chapter: 'explore',
			title: 'Share the doubt over many swings',
			body: [
				'Your thumb adds about ± 0.2 s whether you time 1 swing or 20. Time N swings and divide by N, and the doubt is divided by N too.',
				'The <b>percentage uncertainty</b> compares the doubt with the measurement: uncertainty ÷ value × 100%. One swing: 0.2 ÷ 2.0 = 10%. Ten swings: 0.2 ÷ 20.1 ≈ 1%.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why you timed 10 swings in the first lesson. Measuring something bigger makes the same doubt a smaller part of it.'
			},
			changes: [
				'− pencil readings',
				'+ range for one swing',
				'+ “Timing N swings” working',
				'+ swings slider'
			],
			metrics: manySwings(10).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'n',
						label: 'Swings timed',
						min: 1,
						max: 20,
						step: 1,
						value: 10,
						snaps: N_SNAPS
					}
				]
			},
			scene: manySwings(10).scene,
			live: (v) => manySwings(Number(v.n))
		},
		{
			short: 'Keep the right digits',
			chapter: 'technique',
			title: 'Round to match the uncertainty',
			body: [
				`Asha times 15 swings: ${T15} s. Her calculator says one swing is ${RAW15.toFixed(9)} s. Should she write all of that?`,
				`No. Her uncertainty is 0.2 s ÷ 15 ≈ ${U15.toFixed(3)} s. Round it to one figure, ± 0.01 s, then round the value to the <b>same decimal place</b>: ${RAW15.toFixed(2)} ± 0.01 s. The other digits are smaller than the doubt, so they mean nothing.`
			],
			callout: {
				kind: 'tip',
				text: 'The uncertainty decides how many digits are worth keeping. This is why a result like 2.0066667 s looks careful but is not.'
			},
			changes: [
				'− number line and range',
				'+ rounding working',
				'+ calculator digits, crossed out'
			],
			metrics: {
				best: `${RAW15.toFixed(2)} s`,
				unc: '± 0.01 s',
				pct: pctText((THUMB / Number(T15)) * 100)
			},
			scene: {
				entities: {
					work: panel(
						40,
						40,
						420,
						[
							`one swing: ${T15} ÷ 15 = ${RAW15.toFixed(9)} s`,
							`uncertainty: 0.2 ÷ 15 = ${U15.toFixed(3)} s`,
							'round it: ± 0.01 s (one figure)',
							`write: ${RAW15.toFixed(2)} ± 0.01 s`
						],
						{ title: `15 swings in ${T15} s`, size: 17, highlight: 3 }
					),
					raw: card(615, 100, `${RAW15.toFixed(9)} s`, {
						w: 230,
						h: 50,
						size: 20,
						tone: 'muted',
						crossed: true
					}),
					rawL: text(615, 150, 'digits smaller than the doubt', { size: 15, tone: 'muted' }),
					final: text(620, 230, `${RAW15.toFixed(2)} ± 0.01 s`, { size: 34, tone: 'result' })
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Every measurement is a range: write <b>value ± uncertainty</b>, like 7.4 ± 0.1 cm.</li><li>One reading is good to about its instrument’s smallest mark, its <b>least count</b>.</li><li>Repeated readings: best value = the <b>mean</b>, uncertainty ≈ <b>half the spread</b>.</li><li><b>Random errors</b> average out. <b>Systematic errors</b> push every reading the same way: check the zero.</li><li>Percentage uncertainty = uncertainty ÷ value × 100%. Keep only the digits the uncertainty allows.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: before you trust a formula, check that its units even make sense.'
			},
			changes: ['− rounding working', '+ recap card'],
			metrics: { best: '20.1 s', unc: '± 0.2 s', pct: pctText((HALF_T / MEAN_T) * 100) },
			scene: {
				entities: {
					rules: panel(
						110,
						20,
						580,
						[
							'Write a measurement as value ± uncertainty',
							'One reading: ± its least count (smallest mark)',
							'Repeats: mean ± half the spread',
							'Random errors average out; systematic ones don’t',
							'Percentage = uncertainty ÷ value × 100%'
						],
						{ title: 'Rules', size: 16, lineH: 28 }
					),
					...friendsOnLine(300)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Five timings of the same fall are 4.2 s, 4.4 s, 4.3 s, 4.5 s and 4.1 s. What is the best value (the mean), in seconds?',
			answer: 4.3,
			unit: 's',
			explain: 'Add them and divide by 5: 21.5 s ÷ 5 = 4.3 s.'
		},
		{
			kind: 'choice',
			question: 'Those readings run from 4.1 s to 4.5 s. How should the result be written?',
			choices: [
				{ text: '4.3 ± 0.4 s' },
				{ text: '4.30 ± 0.01 s' },
				{ text: '4.3 ± 0.2 s', correct: true },
				{ text: '4.5 ± 0.1 s' }
			],
			explain: 'The uncertainty is about half the spread: (4.5 − 4.1) ÷ 2 = 0.2 s.'
		},
		{
			kind: 'choice',
			question:
				'The end of a ruler is worn away, so every reading comes out 2 mm too long. This is…',
			choices: [
				{ text: 'a random error that averages out' },
				{ text: 'a systematic error', correct: true },
				{ text: 'the ruler’s least count' },
				{ text: 'a parallax error' }
			],
			explain:
				'It pushes every reading the same way, so repeating and averaging won’t remove it. Check the zero instead.'
		}
	]
};

export default lesson;
