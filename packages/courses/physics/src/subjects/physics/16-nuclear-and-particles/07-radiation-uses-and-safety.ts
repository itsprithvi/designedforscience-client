import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	grid,
	panel,
	plot,
	point,
	rect,
	sample,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-nuclear-and-particles/07-radiation-uses-and-safety.md
 * No physics kit yet: the patient, camera, body slice, job pictures and crate
 * are rects, segments and counters; gamma rays are sine waves drawn with
 * `plot` on a scene-unit frame (as in `photoelectric-effect`). The dose scale
 * is a hand-made log axis (101 units per factor of 10 from 0.01 mSv at x 236).
 *
 * Technetium-99m: gamma, 6.0 h; left 100·(½)^(t/6): 24 h 6.3%, 48 h 0.39%;
 * cobalt-60 (5.27 years) after 48 h 99.93%. Doses: chest X-ray 0.02 mSv,
 * nature 2.4 mSv/year, bone scan about 4 mSv, worker limit 20 mSv/year,
 * sickness about 1000 mSv. Inverse square: 2 m 25%, 3 m 11%, 4 m 6.3%.
 */

type Entities = Record<string, Entity>;

/** A frame whose units are scene units, for `plot`. */
const S: Frame = { x: 0, y: 0, w: 800, h: 450, xmin: 0, xmax: 800, ymin: 450, ymax: 0 };

/** A horizontal sine wave from x0 to x1 at height y. */
function wave(x0: number, x1: number, y: number, wl = 22, amp = 6): number[] {
	const pts: number[] = [];
	const n = Math.max(24, Math.round((x1 - x0) / 2));
	for (let i = 0; i <= n; i++) {
		const x = x0 + ((x1 - x0) * i) / n;
		pts.push(x, y + amp * Math.sin((2 * Math.PI * (x - x0)) / wl));
	}
	return pts;
}

// ── step 1: the patient ────────────────────────────────────────────────────
function patient(): Entities {
	return {
		head: circle(95, 250, 24, { filled: true, tone: 'muted' }),
		bodyR: rect(120, 230, 300, 40, { tone: 'muted', fill: 0.3 }),
		bed: rect(70, 272, 370, 10, { tone: 'ink', fill: 0.8 }),
		cam: rect(170, 130, 220, 40, { tone: 'ink', fill: 0.7 }),
		camL: text(280, 110, 'gamma camera', { size: 16 })
	};
}

// ── step 2: which radiation gets out ───────────────────────────────────────
const RAYS: Record<string, { tone: Tone; end: number; label: string; cap: string; name: string }> =
	{
		alpha: {
			tone: 'error',
			end: 318,
			label: 'stopped in under 0.1 mm',
			cap: 'camera sees nothing',
			name: 'alpha'
		},
		beta: {
			tone: 'blue',
			end: 370,
			label: 'stopped in a few mm',
			cap: 'camera sees nothing',
			name: 'beta'
		},
		gamma: {
			tone: 'accent',
			end: 605,
			label: 'gets out',
			cap: 'camera sees the bones',
			name: 'gamma'
		}
	};

function rayScene(kind: string) {
	const r = RAYS[kind] ?? RAYS.alpha!;
	const isGamma = kind === 'gamma';
	return {
		scene: {
			entities: {
				slice: rect(200, 120, 220, 210, { tone: 'error', fill: 0.12 }),
				sliceL: text(310, 352, 'body, about 20 cm', { size: 15, tone: 'muted' }),
				src: counter(290, 225, { r: 8, tone: 'accent' }),
				srcL: text(290, 198, 'tracer', { size: 15 }),
				camV: rect(610, 130, 40, 190, { tone: 'ink', fill: 0.7 }),
				camVL: text(630, 110, 'camera', { size: 16 }),
				...(isGamma
					? { wave: plot(S, wave(300, r.end, 225), { tone: 'accent', width: 2.5 }) }
					: {
							ray: segment(300, 225, r.end, 225, { tone: r.tone, width: 3 }),
							rayStop: segment(r.end + 3, 212, r.end + 3, 238, { tone: r.tone, width: 3 })
						}),
				rayL: text(310, 95, r.label, { size: 15, tone: r.tone }),
				cap: text(400, 400, r.cap, { size: 18, tone: isGamma ? 'result' : 'error' })
			}
		},
		metrics: { type: r.name, half: '?', left: '?', dose: '?' }
	};
}

// ── step 3: the first day ──────────────────────────────────────────────────
const hx = (h: number) => 80 + (h * 640) / 24;

function dayScene(revealed: boolean): Entities {
	const out: Entities = {
		line: segment(80, 170, 720, 170, { width: 3 }),
		tk0: segment(hx(0), 162, hx(0), 178, { width: 2 }),
		tk3: segment(hx(3), 162, hx(3), 178, { width: 2 }),
		tk4: segment(hx(4), 162, hx(4), 178, { width: 2 }),
		tk24: segment(hx(24), 162, hx(24), 178, { width: 2 }),
		l0a: text(hx(0), 140, '0 h', { size: 15 }),
		l0b: text(hx(0), 115, 'inject', { size: 15, tone: 'muted' }),
		l3a: text(hx(3), 140, '3 h', { size: 15 }),
		l3b: text(hx(3) + 20, 115, 'reaches bones', { size: 15, tone: 'muted' }),
		l4a: text(hx(4), 200, '4 h', { size: 15 }),
		l4b: text(hx(4) + 10, 225, 'scan done', { size: 15, tone: 'muted' }),
		l24a: text(hx(24), 140, '24 h', { size: 15 }),
		l24b: text(hx(24) - 10, 115, 'next day', { size: 15, tone: 'muted' })
	};
	['6 seconds', '6 hours', '6 years'].forEach((t, i) => {
		const x = 80 + i * 225;
		const on = revealed && i === 1;
		out[`card${i}`] = rect(x, 270, 190, 60, {
			tone: on ? 'result' : 'muted',
			fill: on ? 0.3 : 0.08
		});
		out[`cardT${i}`] = text(x + 95, 300, `half-life ${t}`, { size: 16 });
	});
	if (revealed) out.tc = text(400, 355, 'technetium-99m', { size: 17, tone: 'result', bold: true });
	return out;
}

// ── step 4: fading ─────────────────────────────────────────────────────────
const G: Frame = { x: 80, y: 70, w: 420, h: 280, xmin: 0, xmax: 48, ymin: 0, ymax: 100 };
const LEFT: Record<number, string> = {
	0: '100',
	6: '50',
	12: '25',
	18: '12.5',
	24: '6.3',
	30: '3.1',
	36: '1.6',
	42: '0.78',
	48: '0.39'
};

function fadeScene(t: number) {
	const pct = LEFT[t] ?? '25';
	return {
		scene: {
			entities: {
				ax: axes(G, {
					xstep: 6,
					ystep: 25,
					xlabel: 'hours after the injection',
					ylabel: 'activity left (%)'
				}),
				curve: plot(
					G,
					sample(G, (x) => 100 * 0.5 ** (x / 6), 96),
					{ tone: 'accent', width: 2.5 }
				),
				pt: point(G, t, 100 * 0.5 ** (t / 6), {
					tone: 'result',
					r: 7,
					label: `${pct}%`,
					labelPos: t >= 36 ? 'nw' : t === 0 ? 'se' : 'ne'
				}),
				info: panel(
					540,
					110,
					235,
					[
						`after: ${t} h`,
						`half-lives: ${t / 6}`,
						`left: ${pct}%`,
						'cobalt-60 after the',
						`same time: ${t === 0 ? '100' : '99.9'}%`
					],
					{ title: 'Technetium-99m', size: 16, highlight: 2 }
				)
			}
		},
		metrics: { type: 'gamma', half: '6 hours', left: `${pct}%`, dose: '?' }
	};
}

// ── step 5: four jobs ──────────────────────────────────────────────────────
type Job = { name: string; iso: string; rad: string; hl: string; why: [string, string] };
const JOBS: Record<string, Job> = {
	smoke: {
		name: 'smoke alarm',
		iso: 'americium-241',
		rad: 'alpha',
		hl: '432 years',
		why: ['alpha ionises the air', 'lasts longer than the alarm']
	},
	gauge: {
		name: 'thickness gauge',
		iso: 'strontium-90',
		rad: 'beta',
		hl: '29 years',
		why: ['beta partly gets through paper', 'steady reading for years']
	},
	steri: {
		name: 'sterilising',
		iso: 'cobalt-60',
		rad: 'gamma',
		hl: '5.3 years',
		why: ['gamma gets through the pack', 'a strong source for years']
	},
	leak: {
		name: 'pipe leak',
		iso: 'sodium-24',
		rad: 'gamma',
		hl: '15 hours',
		why: ['gamma gets up through soil', 'gone in a few days']
	}
};

function jobPicture(job: string): Entities {
	switch (job) {
		case 'gauge':
			return {
				gPaper: rect(50, 215, 390, 14, { tone: 'teal', fill: 0.5 }),
				gPaperL: text(400, 250, 'paper', { size: 15, tone: 'teal' }),
				gDet: rect(210, 110, 60, 40, { tone: 'ink', fill: 0.7 }),
				gDetL: text(240, 92, 'detector', { size: 15 }),
				gA0: segment(225, 318, 225, 162, { tone: 'blue', width: 2, arrow: 'end' }),
				gA1: segment(240, 318, 240, 162, { tone: 'blue', width: 2, arrow: 'end' }),
				gA2: segment(255, 318, 255, 162, { tone: 'blue', width: 2, arrow: 'end' }),
				gSrc: counter(240, 332, { r: 10, tone: 'accent' }),
				gSrcL: text(240, 365, 'beta source', { size: 15 })
			};
		case 'steri':
			return {
				sBox: rect(170, 150, 200, 150, { tone: 'muted', fill: 0.12 }),
				sBoxL: text(270, 325, 'sealed box of syringes', { size: 15 }),
				sY0: segment(200, 180, 340, 180, { width: 4 }),
				sY1: segment(200, 210, 340, 210, { width: 4 }),
				sY2: segment(200, 240, 340, 240, { width: 4 }),
				sY3: segment(200, 270, 340, 270, { width: 4 }),
				sSrc: counter(70, 225, { r: 12, tone: 'accent' }),
				sSrcL: text(70, 262, 'cobalt-60', { size: 15 }),
				sR0: segment(90, 200, 420, 165, { tone: 'accent', width: 2, arrow: 'end' }),
				sR1: segment(90, 225, 420, 225, { tone: 'accent', width: 2, arrow: 'end' }),
				sR2: segment(90, 250, 420, 285, { tone: 'accent', width: 2, arrow: 'end' })
			};
		case 'leak':
			return {
				kSoil: rect(40, 170, 400, 200, { tone: 'given', fill: 0.12 }),
				kGround: segment(40, 170, 440, 170, { width: 3 }),
				kGroundL: text(400, 150, 'ground', { size: 15, tone: 'muted' }),
				kPipe: rect(60, 290, 380, 24, { tone: 'muted', fill: 0.5 }),
				kPipeL: text(130, 340, 'buried pipe', { size: 15 }),
				kLeak: counter(300, 302, { r: 9, tone: 'accent' }),
				kLeakL: text(320, 250, 'leak', { size: 15, anchor: 'start' }),
				kRay: segment(300, 288, 300, 156, { tone: 'accent', width: 2, dashed: true, arrow: 'end' }),
				kDet: rect(285, 110, 30, 40, { tone: 'ink', fill: 0.7 }),
				kDetL: text(300, 92, 'detector', { size: 15 })
			};
		default:
			return {
				mBox: rect(110, 120, 280, 200, { tone: 'muted', fill: 0.08 }),
				mTop: rect(130, 140, 240, 10, { tone: 'ink', fill: 0.8 }),
				mBot: rect(130, 290, 240, 10, { tone: 'ink', fill: 0.8 }),
				mA0: segment(250, 258, 205, 205, { tone: 'error', width: 2.5, arrow: 'end' }),
				mA1: segment(250, 258, 250, 195, { tone: 'error', width: 2.5, arrow: 'end' }),
				mA2: segment(250, 258, 295, 205, { tone: 'error', width: 2.5, arrow: 'end' }),
				mSrc: counter(250, 270, { r: 10, tone: 'accent' }),
				mI0: counter(180, 175, { r: 4, tone: 'blue' }),
				mI1: counter(225, 168, { r: 4, tone: 'blue' }),
				mI2: counter(278, 170, { r: 4, tone: 'blue' }),
				mI3: counter(322, 178, { r: 4, tone: 'blue' }),
				mI4: counter(190, 240, { r: 4, tone: 'blue' }),
				mI5: counter(312, 240, { r: 4, tone: 'blue' }),
				mL: text(250, 345, 'alarm chamber: ionised air', { size: 15 })
			};
	}
}

function jobScene(key: string) {
	const j = JOBS[key] ?? JOBS.smoke!;
	return {
		scene: {
			entities: {
				...jobPicture(key),
				info: panel(
					470,
					100,
					305,
					[j.name, j.iso, `gives out: ${j.rad}`, `half-life: ${j.hl}`, j.why[0], j.why[1]],
					{ title: 'The job', size: 16, highlight: 4 }
				)
			}
		},
		metrics: { type: j.rad, half: j.hl, left: '—', dose: '?' }
	};
}

// ── step 6: doses on a log scale ───────────────────────────────────────────
const lx = (v: number) => 236 + 101 * (Math.log10(v) + 2);
const DOSES: [string, number, string, Tone][] = [
	['chest X-ray', 0.02, '0.02 mSv', 'blue'],
	['1 year of nature', 2.4, '2.4 mSv', 'teal'],
	['bone scan', 4, '4 mSv', 'accent'],
	['worker limit, 1 year', 20, '20 mSv', 'given'],
	['sickness, all at once', 1000, '1000 mSv', 'error']
];

function doseScene(): Entities {
	const out: Entities = {
		axis: segment(236, 345, 740, 345, { width: 2 }),
		axisL: text(488, 400, 'dose in mSv (each step is 10 times)', { size: 15, tone: 'muted' })
	};
	['0.01', '0.1', '1', '10', '100', '1000'].forEach((t, i) => {
		const x = 236 + 101 * i;
		out[`tk${i}`] = segment(x, 339, x, 351, { width: 2 });
		out[`tkL${i}`] = text(x, 370, t, { size: 14 });
	});
	DOSES.forEach(([name, v, val, tone], i) => {
		const y = 90 + i * 50;
		const x = lx(v);
		out[`dN${i}`] = text(25, y, name, { size: 15, anchor: 'start' });
		out[`dB${i}`] = segment(236, y, x, y, { tone, width: 8 });
		out[`dV${i}`] =
			v >= 1000
				? text(x, y - 22, val, { size: 15, anchor: 'end', tone })
				: text(x + 12, y, val, { size: 15, anchor: 'start', tone });
	});
	return out;
}

// ── step 7: inverse square ─────────────────────────────────────────────────
const RATE: Record<number, string> = { 1: '100%', 2: '25%', 3: '11%', 4: '6.3%' };

function distScene(d: number) {
	const x = 60 + 120 * d;
	return {
		scene: {
			entities: {
				gsrc: counter(60, 225, { r: 8, tone: 'accent' }),
				gsrcL: text(60, 195, 'source', { size: 15 }),
				rayA: segment(68, 223, 540, 105, { tone: 'muted', dashed: true, width: 2 }),
				rayB: segment(68, 227, 540, 345, { tone: 'muted', dashed: true, width: 2 }),
				p1: segment(180, 195, 180, 255, { tone: 'result', width: 6 }),
				p1L: text(180, 282, '1 m', { size: 15, tone: 'result' }),
				...(d > 1
					? {
							p2: segment(x, 225 - 30 * d, x, 225 + 30 * d, { tone: 'accent', width: 6 }),
							p2L: text(x, 225 + 30 * d + 22, `${d} m`, { size: 15, tone: 'accent' })
						}
					: {}),
				sq: grid(600, 225 - 15 * d, d, d, { cell: 30, shaded: [0], tone: 'accent' }),
				sqL1: text(660, 315, 'the same rays', { size: 15 }),
				sqL2: text(660, 340, `cover ${d * d} square${d > 1 ? 's' : ''}`, { size: 15 }),
				law: text(680, 120, 'dose rate $\\propto \\dfrac{1}{r^2}$', { size: 18 }),
				res: text(300, 410, `at ${d} m: ${RATE[d]} of the dose rate at 1 m`, {
					size: 17,
					tone: 'accent'
				})
			}
		},
		metrics: { type: 'gamma', half: '—', left: '—', dose: `${RATE[d]} (at ${d} m)` }
	};
}

// ── step 8: mangoes ────────────────────────────────────────────────────────
function mangoScene(revealed: boolean): Entities {
	const out: Entities = {
		co: counter(70, 210, { r: 12, tone: 'accent' }),
		coL: text(70, 248, 'cobalt-60', { size: 15 }),
		crate: rect(170, 140, 240, 140, { tone: 'muted', fill: 0.15 }),
		mr0: segment(88, 195, 425, 165, { tone: 'accent', width: 2, arrow: 'end' }),
		mr1: segment(88, 210, 425, 210, { tone: 'accent', width: 2, arrow: 'end' }),
		mr2: segment(88, 225, 425, 255, { tone: 'accent', width: 2, arrow: 'end' })
	};
	for (let i = 0; i < 8; i++)
		out[`mg${i}`] = counter(205 + (i % 4) * 57, 180 + Math.floor(i / 4) * 60, {
			r: 18,
			tone: 'given'
		});
	if (revealed)
		out.safe = text(290, 312, 'not radioactive', { size: 18, tone: 'result', bold: true });
	out.info = panel(
		440,
		120,
		335,
		revealed
			? [
					'irradiated: rays pass through,',
					'then they are gone',
					'contaminated: radioactive',
					'atoms stay on or in it'
				]
			: ['irradiated: rays pass through', 'contaminated: ?'],
		{ size: 17 }
	);
	return out;
}

const RULES = [
	'Pick the radiation that reaches the target',
	'Pick a half-life as long as the job',
	'Dose in mSv: nature gives 2.4 a year',
	'Twice as far: a quarter of the dose',
	'Irradiated is not radioactive'
];

const lesson: LessonInput = {
	id: 'radiation-uses-and-safety',
	title: 'Using radiation safely',
	summary:
		'Doctors inject a radioactive substance to photograph your bones, and you go home the same day. Choosing the right radiation and the right half-life makes it safe.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['half-life'],
	metrics: [
		{ key: 'type', label: 'Radiation' },
		{ key: 'half', label: 'Half-life' },
		{ key: 'left', label: 'Activity left' },
		{ key: 'dose', label: 'Dose' }
	],
	goals: [
		{ text: 'Choose the kind of radiation for a job from how far it gets through matter', step: 2 },
		{ text: 'Choose a half-life for a job: long enough to work, short enough to fade', step: 4 },
		{ text: 'Match everyday uses to the radiation and half-life they need', step: 5 },
		{ text: 'Compare doses in millisieverts, from an X-ray to radiation sickness', step: 6 },
		{ text: 'Use the inverse-square law and the rules of time, distance and shielding', step: 7 },
		{ text: 'Tell irradiation from contamination', step: 8 }
	],
	steps: [
		{
			short: 'A bone scan',
			chapter: 'problem',
			title: 'Which radioactive substance would you inject?',
			body: [
				'For a <b>bone scan</b>, a hospital injects a radioactive substance into a patient. It collects in the bones, and a <b>gamma camera</b> outside the body photographs where the radiation comes from.',
				'Three candidates are in the table. The hospital always picks technetium-99m. The patient goes home the same day. <b>Why that one?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'A substance followed through the body by its radiation is called a <b>tracer</b>.'
			},
			changes: ['+ a patient under a gamma camera', '+ three possible tracers'],
			metrics: { type: '?', half: '?', left: '?', dose: '?' },
			scene: {
				entities: {
					...patient(),
					cands: table(
						450,
						110,
						[
							['Isotope', 'Gives out', 'Half-life'],
							['polonium-210', '?', '?'],
							['technetium-99m', '?', '?'],
							['cobalt-60', '?', '?']
						],
						{ colW: [145, 90, 90], rowH: 40, header: true, size: 15 }
					),
					ask: text(620, 310, 'Which one for the scan?', { size: 18, tone: 'unknown' })
				}
			}
		},
		{
			short: 'Out of the body',
			chapter: 'explore',
			title: 'Which radiation gets out to the camera?',
			body: [
				'The radiation has to get <b>out of the body</b> to reach the camera. Use the toggle to try each kind. Alpha stops within a fraction of a millimetre of tissue, and beta within a few millimetres. Only <b>gamma</b> gets out.',
				'So a tracer must give out gamma rays. Alpha would be the worst choice of all: it stays inside and dumps all its ionising energy in a tiny spot.'
			],
			callout: {
				kind: 'tip',
				text: 'Doctors use this the other way round too. To kill a cancer from inside, they place an alpha or beta emitter right next to it, so all the damage stays in a few millimetres.'
			},
			changes: [
				'− the patient and table',
				'+ a slice of the body with a tracer inside',
				'+ toggle: alpha, beta, gamma'
			],
			metrics: rayScene('alpha').metrics,
			interact: {
				kind: 'toggle',
				key: 'ray',
				label: 'Radiation',
				value: 'alpha',
				options: [
					{ value: 'alpha', label: 'alpha' },
					{ value: 'beta', label: 'beta' },
					{ value: 'gamma', label: 'gamma' }
				]
			},
			scene: rayScene('alpha').scene,
			live: (v) => rayScene(String(v.ray))
		},
		{
			short: 'How long?',
			chapter: 'predict',
			title: 'How long should the tracer last?',
			body: [
				'The tracer is injected, takes about 3 hours to settle in the bones, and the scan takes about an hour. Picture three gamma emitters with very different half-lives. Which half-life is best?'
			],
			revealBody: [
				'<b>About 6 hours</b>, as technetium-99m has. Long enough to inject it, wait and scan; short enough that most of it is gone by the next day.'
			],
			callout: {
				kind: 'insight',
				text: 'Technetium-99m doesn’t last long enough to ship. Hospitals make it on the spot from molybdenum-99, which has a half-life of 66 hours and decays into it.'
			},
			changes: [
				'− the body slice',
				'+ a timeline of the first day',
				'+ three half-lives to choose from',
				'~ (after you answer) 6 hours is chosen'
			],
			metrics: { type: 'gamma', half: '?', left: '?', dose: '?' },
			predict: {
				question: 'Which half-life is best for the tracer?',
				choices: [
					{
						text: '6 seconds',
						hint: 'Six seconds after the injection, half is gone; a minute later, almost all of it. Nothing would be left by the time it reached the bones.'
					},
					{ text: '6 hours', correct: true },
					{
						text: '6 years',
						hint: 'The patient would carry it for years, still giving out gamma rays long after the scan. And for the same number of atoms, a long half-life gives few decays each second: a faint picture.'
					}
				]
			},
			scene: { entities: dayScene(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: dayScene(true) },
							metrics: { type: 'gamma', half: '6 hours', left: '?', dose: '?' }
						}
					: {}
		},
		{
			short: 'Fading away',
			chapter: 'explore',
			title: 'How fast does the tracer fade?',
			body: [
				'Drag the slider through the two days after the scan. Every 6 hours the activity halves: 50% at 6 hours, 25% at 12, about 6% at 24 hours and <b>less than half a percent</b> after two days.',
				'Cobalt-60, with its 5.3-year half-life, would hardly have changed. That is why a short half-life protects the patient.'
			],
			callout: {
				kind: 'concept',
				text: 'The body also flushes much of the tracer out in urine. Patients are asked to drink plenty of water, which makes it fade even faster.'
			},
			changes: ['− the timeline', '+ the activity curve', '+ slider: hours after the injection'],
			metrics: fadeScene(12).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Hours after injection', min: 0, max: 48, step: 6, value: 12 }
				]
			},
			scene: fadeScene(12).scene,
			live: (v) => fadeScene(Math.round(Number(v.t) / 6) * 6)
		},
		{
			short: 'Other jobs',
			chapter: 'technique',
			title: 'The right isotope for each job',
			body: [
				'Every use follows the same two questions as the bone scan. <b>Which radiation</b> reaches where it is needed, and no further? <b>Which half-life</b> lasts as long as the job, and no longer?',
				'Use the toggle to see four jobs. A smoke alarm wants alpha, which ionises air strongly but can’t get out of the case. Leak finding wants gamma that fades in days.'
			],
			callout: {
				kind: 'tip',
				text: 'India sterilises spices and exports mangoes treated with cobalt-60 gamma rays, which kill insects and germs inside the sealed fruit.'
			},
			changes: [
				'− the curve',
				'+ a picture of the job',
				'+ toggle: four jobs',
				'+ panel: isotope, radiation and half-life'
			],
			metrics: jobScene('smoke').metrics,
			interact: {
				kind: 'toggle',
				key: 'job',
				label: 'Job',
				value: 'smoke',
				options: [
					{ value: 'smoke', label: 'smoke alarm' },
					{ value: 'gauge', label: 'thickness gauge' },
					{ value: 'steri', label: 'sterilising' },
					{ value: 'leak', label: 'pipe leak' }
				]
			},
			scene: jobScene('smoke').scene,
			live: (v) => jobScene(String(v.job))
		},
		{
			short: 'How much is safe?',
			chapter: 'insight',
			title: 'Measuring dose in millisieverts',
			body: [
				'The harm radiation can do is measured as a <b>dose</b>, in <b>sieverts</b> (Sv). Everyday doses are small, so we use millisieverts: 1 mSv = 0.001 Sv. Each step on this scale is ten times the one before.',
				'Rocks, soil, the air and space give everyone about <b>2.4 mSv a year</b>. A bone scan adds about 4 mSv, a chest X-ray only 0.02 mSv. Radiation sickness needs about 1000 mSv in one go.'
			],
			callout: {
				kind: 'insight',
				text: 'On the monazite sand beaches of Kerala, natural radiation is several times the world average. Studies of the people living there have found no extra cancers.'
			},
			changes: [
				'− the job picture',
				'+ a scale of doses, each step 10 times',
				'+ five doses compared'
			],
			metrics: { type: 'gamma', half: '6 hours', left: '—', dose: '4 mSv (bone scan)' },
			scene: { entities: doseScene() }
		},
		{
			short: 'Step back',
			chapter: 'derive',
			title: 'Twice as far, a quarter of the dose',
			body: [
				'Gamma rays fly out in all directions from a small source. The rays that cross 1 square at 1 m spread out, so at 2 m they cover <b>2 × 2 = 4</b> squares, and at 3 m, 3 × 3 = 9 squares.',
				'Each square then gets a quarter, or a ninth, of the rays. So the dose rate falls as <b>1 over the distance squared</b>: twice as far, a quarter; three times as far, a ninth. Drag the slider to see.'
			],
			callout: {
				kind: 'tip',
				text: 'Three ways to cut a dose: spend <b>less time</b> near the source, stay <b>further away</b>, and put <b>shielding</b> such as lead, concrete or water in between. Workers handle sources with long tongs, never with their fingers.'
			},
			changes: [
				'− the dose scale',
				'+ a gamma source and its spreading rays',
				'+ slider: distance'
			],
			metrics: distScene(2).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'd', label: 'Distance (m)', min: 1, max: 4, step: 1, value: 2 }]
			},
			scene: distScene(2).scene,
			live: (v) => distScene(Math.min(4, Math.max(1, Math.round(Number(v.d)))))
		},
		{
			short: 'Radioactive mangoes?',
			chapter: 'predict',
			title: 'Do the mangoes become radioactive?',
			body: [
				'A crate of mangoes passes a strong cobalt-60 source. Its gamma rays kill insects and germs right through the fruit. Afterwards, are the mangoes radioactive?'
			],
			revealBody: [
				'<b>No.</b> The gamma rays pass through and are gone, like the light from a torch. Nothing radioactive was added to the fruit, so it gives out no radiation afterwards.'
			],
			callout: {
				kind: 'warn',
				text: 'Being <b>irradiated</b> doesn’t make something radioactive; an X-ray doesn’t make you glow. The danger is <b>contamination</b>: radioactive atoms getting onto your skin, or inside you when you breathe or swallow them.'
			},
			changes: [
				'− the spreading rays',
				'+ mangoes passing a gamma source',
				'~ (after you answer) not radioactive'
			],
			metrics: { type: 'gamma', half: '5.3 years', left: '—', dose: '?' },
			predict: {
				question: 'After the gamma rays, the mangoes are…',
				choices: [
					{
						text: 'radioactive, and give out radiation',
						hint: 'Gamma rays are a kind of light. Once they have passed through, nothing of them is left in the fruit.'
					},
					{
						text: 'a little radioactive, for a few days',
						hint: 'Radioactivity comes from unstable nuclei. The rays didn’t add any to the mangoes; they only passed through.'
					},
					{ text: 'not radioactive at all', correct: true }
				]
			},
			scene: { entities: mangoScene(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: mangoScene(true) } } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Choose the <b>radiation</b> by how far it must go: gamma to get out of the body, alpha to stay in a smoke alarm, beta to pass partly through paper.</li><li>Choose the <b>half-life</b> to match the job: technetium-99m lasts 6 hours, long enough for a scan and gone in a day or two.</li><li>Dose is measured in <b>sieverts</b>. Nature gives about 2.4 mSv a year; a chest X-ray is 0.02 mSv.</li><li>Cut your dose with <b>time, distance and shielding</b>. The dose rate falls as $1/r^2$.</li><li>Irradiation leaves nothing radioactive behind; <b>contamination</b> does.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: inside the proton and neutron. Quarks, leptons and the Standard Model.'
			},
			changes: ['− the mangoes', '+ the tracer, small', '+ recap card'],
			metrics: { type: 'gamma', half: '6 hours', left: '0.39% after 48 h', dose: '4 mSv' },
			scene: {
				entities: {
					slice: rect(60, 140, 160, 150, { tone: 'error', fill: 0.12 }),
					src: counter(140, 215, { r: 7, tone: 'accent' }),
					srcL: text(140, 312, 'tracer in the body', { size: 15 }),
					wave: plot(S, wave(150, 292, 215), { tone: 'accent', width: 2.5 }),
					camV: rect(296, 130, 30, 170, { tone: 'ink', fill: 0.7 }),
					camVL: text(311, 112, 'camera', { size: 15 }),
					rules: panel(345, 80, 430, RULES, { title: 'Rules', size: 16 })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A gamma source gives a dose rate of 80 μSv per hour at 1 m. What is the dose rate at 4 m?',
			answer: 5,
			unit: 'μSv per hour',
			explain:
				'The dose rate falls as $1/r^2$: 4 times as far gives $\\frac{1}{16}$, and $80/16 = 5$.'
		},
		{
			kind: 'choice',
			question: 'A smoke alarm uses an alpha source because alpha radiation…',
			choices: [
				{ text: 'passes through walls to reach the whole room' },
				{ text: 'ionises air strongly and is stopped by a few cm of air', correct: true },
				{ text: 'has a very short half-life' },
				{ text: 'is not radioactive' }
			],
			explain:
				'Alpha makes lots of ions in the small air gap of the alarm, and cannot get out of the box.'
		},
		{
			kind: 'number',
			question:
				'Technetium-99m has a half-life of 6 hours. What percentage of it is left 18 hours after a scan?',
			answer: 12.5,
			tolerance: 0.1,
			unit: '%',
			explain: '18 hours is 3 half-lives: $100\\% \\times (\\tfrac12)^3 = 12.5\\%$.'
		}
	]
};

export default lesson;
