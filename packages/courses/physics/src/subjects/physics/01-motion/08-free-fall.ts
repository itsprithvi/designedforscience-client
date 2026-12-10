import type { Entity, Tone } from '@dfs/engine';
import { counter, numberLine, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/01-motion/08-free-fall.md
 * No physics kit yet: falling things are counters (and polygons for the
 * hammer, feather, bridge and rulers); a strobe trail is faint copies of a
 * counter; velocities are arrow segments. Ids stay the same across steps, so
 * the stone, the balls and the caught ruler slide instead of popping.
 *
 * Numbers (g = 9.8 m/s², from rest): v = gt → 0, 9.8, 19.6, 29.4 m/s and
 * s = ½gt² → 0, 4.9, 19.6, 44.1 m at 0–3 s. Bridge: 1.5 s → 11.0 m, 14.7 m/s.
 * Drop from 2 m: 0.64 s. From 1.6 m: Earth 0.57 s, Moon (1.62 m/s²) 1.4 s.
 * Ruler: t = √(2s/g), 20 cm → 0.20 s. Thrown up at 19.6 m/s: heights 0,
 * 14.7, 19.6, 14.7, 0 m at 0–4 s.
 */

type Entities = Record<string, Entity>;

const G = 9.8;
const fix1 = (v: number) => v.toFixed(1);
const fix2 = (v: number) => v.toFixed(2);

// ── Steps 1 and 6: the bridge ───────────────────────────────────────────────
const BRIDGE_T = 1.5;
const BRIDGE_H = 0.5 * G * BRIDGE_T ** 2; // 11.025 m
const BRIDGE_V = G * BRIDGE_T; // 14.7 m/s

function bridge(landed: boolean): Entities {
	return {
		deck: rect(40, 100, 260, 18, { tone: 'muted', fill: 0.5, width: 2 }),
		pillarA: rect(80, 118, 20, 242, { tone: 'muted', fill: 0.25, width: 2 }),
		pillarB: rect(240, 118, 20, 242, { tone: 'muted', fill: 0.25, width: 2 }),
		priya: counter(250, 76, { r: 22, style: 'person', tone: 'accent' }),
		priyaL: text(170, 76, 'Priya', { size: 16, tone: 'accent' }),
		river: rect(40, 360, 720, 58, { tone: 'blue', fill: 0.3, width: 2 }),
		riverL: text(600, 389, 'river', { size: 16, tone: 'blue' }),
		dropLn: segment(330, 145, 330, 345, { width: 2, dashed: true, tone: 'muted' }),
		stone: counter(330, landed ? 350 : 130, { r: 10, tone: 'muted' }),
		hLbl: text(350, 250, landed ? `height = ${fix1(BRIDGE_H)} m` : 'height = ? m', {
			size: 18,
			anchor: 'start',
			tone: landed ? 'result' : 'unknown'
		}),
		timeL: text(620, 150, `falls for ${BRIDGE_T} s`, { size: 18 }),
		speedL: text(
			620,
			200,
			landed ? `speed at the water = ${fix1(BRIDGE_V)} m/s` : 'speed at the water = ? m/s',
			{ size: 18, tone: landed ? 'result' : 'unknown' }
		)
	};
}

// ── Step 2: shot put and cricket ball ───────────────────────────────────────
const GROUND = 400;
const HSCALE = { x: 200, y: GROUND, width: 300, min: 0, max: 2 };
const TOP2 = GROUND - HSCALE.width; // the 2 m mark, y 100

function twoBalls(landed: boolean): Entities {
	const out: Entities = {
		ground: segment(40, GROUND, 760, GROUND, { width: 3, tone: 'muted' }),
		hScale: numberLine({
			...HSCALE,
			vertical: true,
			step: 0.5,
			labelEvery: 0,
			labels: { '0': '0 m', '1': '1 m', '2': '2 m' }
		}),
		shotL: text(340, 56, 'shot put, 4 kg', { size: 16 }),
		cricketL: text(560, 56, 'cricket ball, 160 g', { size: 16, tone: 'error' }),
		shot: counter(340, landed ? GROUND - 24 : TOP2, { r: 24, tone: 'muted' }),
		cricket: counter(560, landed ? GROUND - 12 : TOP2, { r: 12, tone: 'error' })
	};
	if (landed) {
		out.shotG = counter(340, TOP2, { r: 24, tone: 'muted', alpha: 0.3 });
		out.cricketG = counter(560, TOP2, { r: 12, tone: 'error', alpha: 0.3 });
		out.both = text(450, 250, 'both land after 0.64 s', { size: 18, tone: 'result' });
	}
	return out;
}

// ── Step 3 (and recap): hammer and feather ──────────────────────────────────
const HX = 170; // hammer centre
const FX = 290; // feather centre
const DROP_TOP = 120;

/** A hammer whose top is at `top`: a head 54 × 18 on a handle 10 × 60. */
function hammer(top: number, ghost = false): Entities {
	const k = ghost ? 'G' : '';
	const o = { tone: 'ink' as Tone, fill: 0.55, width: 2, ...(ghost ? { alpha: 0.3 } : {}) };
	return {
		[`hamK${k}`]: rect(HX - 27, top, 54, 18, o),
		[`hamH${k}`]: rect(HX - 5, top + 18, 10, 60, { ...o, tone: 'given' })
	};
}

/** A feather lying flat, 80 × 22, centred at (FX, cy). */
function feather(cy: number, ghost = false): Entities {
	const pts = [
		FX - 40,
		cy,
		FX - 20,
		cy - 10,
		FX + 20,
		cy - 11,
		FX + 40,
		cy - 2,
		FX + 20,
		cy + 9,
		FX - 20,
		cy + 8
	];
	return {
		[`feather${ghost ? 'G' : ''}`]: polygon(pts, {
			tone: 'teal',
			fill: 0.45,
			width: 2,
			...(ghost ? { alpha: 0.3 } : {})
		})
	};
}

const FEATHER_TOP = DROP_TOP + 11; // centre when its top is at DROP_TOP
const FEATHER_DOWN = GROUND - 11;

function hammerFeather(where: 'earth' | 'moon') {
	const earth = where === 'earth';
	const out: Entities = {
		ground: segment(40, GROUND, 400, GROUND, { width: 3, tone: 'muted' }),
		head: text(220, 50, earth ? 'Earth, with air' : 'Moon, no air', { size: 20 }),
		...hammer(DROP_TOP, true),
		...feather(FEATHER_TOP, true),
		...hammer(GROUND - 78),
		...feather(earth ? 175 : FEATHER_DOWN),
		hamL: text(HX, 420, 'hammer', { size: 15, tone: 'muted' }),
		featherL: text(FX, 420, 'feather', { size: 15, tone: 'teal' }),
		hfPanel: panel(
			430,
			150,
			340,
			earth
				? ['Dropped from 1.6 m', 'Hammer lands after 0.57 s', 'Air slows the feather far more']
				: ['Dropped from 1.6 m', 'Both land after 1.4 s', 'Speed gain: 1.6 m/s each second'],
			{ title: earth ? 'On Earth' : 'On the Moon', size: 17 }
		)
	};
	if (earth) {
		out.air = segment(FX, 236, FX, 196, { width: 3, arrow: 'end', tone: 'blue' });
		out.airL = text(FX + 22, 222, 'air', { size: 15, anchor: 'start', tone: 'blue' });
	}
	return {
		scene: { entities: out },
		metrics: { t: earth ? '0.57 s' : '1.4 s', v: '?', s: '1.6 m' }
	};
}

// ── Steps 4–5: a ball at 0, 1, 2 and 3 s ────────────────────────────────────
const FALL = {
	x: 120,
	y: 406,
	width: 360,
	min: -45,
	max: 0,
	step: 5,
	vertical: true,
	labelEvery: 0,
	labels: { '0': '0 m', '-10': '10 m', '-20': '20 m', '-30': '30 m', '-40': '40 m' }
};
const fallY = (s: number) => 46 + 8 * s;
const BALL_X = 190;

function column(show: 'speed' | 'dist'): Entities {
	const out: Entities = { fallScale: numberLine(FALL) };
	for (let t = 0; t <= 3; t++) {
		const s = 0.5 * G * t * t;
		const y = fallY(s);
		const id = t === 3 ? 'ball' : `g${t}`;
		out[id] = counter(BALL_X, y, { r: 12, tone: 'accent', ...(t < 3 ? { alpha: 0.35 } : {}) });
		const value =
			show === 'speed' ? `${t === 0 ? '0' : fix1(G * t)} m/s` : `${t === 0 ? '0' : fix1(s)} m`;
		out[`cl${t}`] = text(BALL_X + 25, y, `${t} s: ${value}`, {
			size: 16,
			anchor: 'start',
			tone: t === 3 ? 'accent' : 'ink'
		});
	}
	return out;
}

// ── Step 7: the ruler drop ──────────────────────────────────────────────────
const FL = 210; // finger line
const K = 5.5; // scene units per cm
const RULER = 30 * K; // 165

function ruler(id: string, x: number, bottom: number, ghost: boolean): Entities {
	const a = ghost ? { alpha: 0.35 } : {};
	return {
		[id]: rect(x, bottom - RULER, 56, RULER, { tone: 'given', fill: 0.35, width: 2, ...a }),
		[`${id}N`]: numberLine({
			x: x + 50,
			y: bottom,
			width: RULER,
			min: 0,
			max: 30,
			step: 5,
			vertical: true,
			...a
		})
	};
}

function catchRuler(cm: number) {
	const s = cm / 100;
	const t = Math.sqrt((2 * s) / G);
	const v = G * t;
	const bottom = FL + K * cm;
	return {
		scene: {
			entities: {
				...ruler('rulerA', 100, FL, true),
				beforeL: text(128, 28, 'before', { size: 15, tone: 'muted' }),
				...ruler('rulerB', 250, bottom, false),
				caughtL: text(278, bottom - RULER - 18, 'caught', { size: 15 }),
				level: segment(166, FL, 232, FL, { width: 2, dashed: true, tone: 'muted' }),
				fingA: rect(236, FL - 8, 12, 16, { tone: 'accent', fill: 0.7, width: 1.5 }),
				fingB: rect(308, FL - 8, 12, 16, { tone: 'accent', fill: 0.7, width: 1.5 }),
				fingL: text(332, FL - 18, 'your fingers', { size: 15, anchor: 'start', tone: 'muted' }),
				catchL: text(332, FL + 18, `caught at ${cm} cm`, {
					size: 16,
					anchor: 'start',
					tone: 'accent'
				}),
				rtPanel: panel(
					488,
					50,
					284,
					[
						'$s = \\tfrac12 g t^2$, so $t = \\sqrt{2s \\div g}$',
						`$s = ${cm}\\ \\text{cm} = ${fix2(s)}\\ \\text{m}$`,
						`$t = \\sqrt{2 \\times ${fix2(s)} \\div 9.8}$`,
						`$t = ${fix2(t)}\\ \\text{s}$`
					],
					{ title: 'Reaction time', size: 17, lineH: 44, highlight: 3 }
				),
				most: text(630, 375, 'most people: about 0.2 s', { size: 16, tone: 'muted' })
			}
		},
		metrics: { t: `${fix2(t)} s`, v: `${fix1(v)} m/s`, s: `${cm} cm` }
	};
}

// ── Step 8: thrown straight up at 19.6 m/s ──────────────────────────────────
const THROW_X = [90, 170, 250, 330, 410];
const BASE = 366; // ball centre at height 0
const HK = 14; // scene units per metre of height
const VK = 2.5; // scene units per m/s of velocity arrow
const U = 19.6;

function thrown(revealed: boolean): Entities {
	const out: Entities = {
		ground2: segment(40, 380, 450, 380, { width: 3, tone: 'muted' })
	};
	const rows = [['time', 'velocity', 'height']];
	for (let t = 0; t <= 4; t++) {
		const v = U - G * t;
		const h = U * t - 0.5 * G * t * t;
		const x = THROW_X[t]!;
		const y = BASE - HK * h;
		out[`u${t}`] = counter(x, y, { r: 12, tone: 'accent' });
		out[`ut${t}`] = text(x, y + 30, `${t} s`, { size: 15, tone: 'muted' });
		if (Math.abs(v) > 1e-9) {
			const half = (VK * Math.abs(v)) / 2;
			const up = v > 0;
			out[`uv${t}`] = segment(x + 20, up ? y + half : y - half, x + 20, up ? y - half : y + half, {
				width: 3,
				arrow: 'end',
				tone: 'blue'
			});
		}
		const vs = Math.abs(v) < 1e-9 ? '0 m/s' : `${v > 0 ? '+' : '−'}${fix1(Math.abs(v))} m/s`;
		rows.push([`${t} s`, vs, `${Math.abs(h) < 1e-9 ? '0' : fix1(h)} m`]);
	}
	out.vtable = table(470, 90, rows, {
		colW: [80, 120, 90],
		rowH: 38,
		size: 16,
		...(revealed ? { highlightRow: 3 } : {})
	});
	out.upIs = text(615, 345, 'up is +', { size: 15, tone: 'muted' });
	if (revealed)
		out.topL = text(615, 390, 'top: v = 0, a = 9.8 m/s² down', { size: 16, tone: 'result' });
	return out;
}

const lesson: LessonInput = {
	id: 'free-fall',
	title: 'Free fall: everything drops at 9.8 m/s²',
	summary:
		'Drop a hammer and a feather on the Moon and they land together. Find out why, and use falling to measure a bridge and your own reaction time.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['equations-of-motion'],
	metrics: [
		{ key: 't', label: 'Time' },
		{ key: 'v', label: 'Speed' },
		{ key: 's', label: 'Distance' }
	],
	goals: [
		{ text: 'Say why heavy and light things fall together when there is no air', step: 3 },
		{ text: 'Find a falling object’s speed with $v = gt$', step: 4 },
		{ text: 'Find how far it has fallen with $s = \\tfrac12 g t^2$', step: 6 },
		{ text: 'Measure a reaction time with a falling ruler', step: 7 },
		{ text: 'Explain why the acceleration is still $g$ at the top of a throw', step: 8 }
	],
	steps: [
		{
			short: 'A stone off a bridge',
			chapter: 'problem',
			title: 'How high is the bridge?',
			body: [
				'Priya drops a stone from a footbridge. Her friend times it with a stopwatch: the stone hits the river <b>1.5 s</b> later.',
				'How high is the bridge? And how fast is the stone going when it hits the water? A stopwatch is all you need to find out.'
			],
			callout: {
				kind: 'concept',
				text: 'An object falling with only gravity (the Earth’s pull) acting on it is in free fall. A stone is small and heavy, so we can ignore the air.'
			},
			changes: ['+ bridge, Priya and a stone', '+ river below', '+ time 1.5 s and two unknowns'],
			metrics: { t: '1.5 s', v: '?', s: '?' },
			scene: { entities: bridge(false) }
		},
		{
			short: 'Heavy or light?',
			chapter: 'predict',
			title: 'Which lands first?',
			body: [
				'Hold a 4 kg shot put and a 160 g cricket ball 2 m above the ground. The shot put is 25 times heavier. Let go of both at the same moment. Which lands first?'
			],
			revealBody: [
				'<b>They land together</b>, after about 0.64 s. Galileo argued this about 400 years ago, and every careful test since agrees. Being heavier does not make a thing fall faster.'
			],
			changes: [
				'− bridge and river',
				'+ shot put and cricket ball, 2 m up',
				'~ (after you answer) both on the ground'
			],
			metrics: { t: '?', v: '?', s: '2 m' },
			predict: {
				question: 'Which lands first?',
				choices: [
					{
						text: 'The shot put, by a lot: it is 25 times heavier',
						hint: 'Gravity pulls the heavy ball harder, but a heavy ball is also harder to get moving. The two cancel out.'
					},
					{
						text: 'The shot put, a little ahead',
						hint: 'Both balls are small and heavy, so the air hardly slows either one. Look again: there is no gap.'
					},
					{
						text: 'The cricket ball: light things are quicker',
						hint: 'Light things are easier to get moving, but gravity pulls them less. The two cancel out.'
					},
					{ text: 'They land together', correct: true }
				]
			},
			scene: { entities: twoBalls(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: twoBalls(true) },
							metrics: { t: '0.64 s', v: '?', s: '2 m' }
						}
					: {}
		},
		{
			short: 'Hammer and feather',
			chapter: 'explore',
			title: 'A hammer and a feather, with and without air',
			body: [
				'In 1971, astronaut David Scott stood on the Moon with a 1.32 kg hammer and a 0.03 kg falcon feather. He let go of both at once, from 1.6 m up. Switch between Earth and the Moon.',
				'On Earth, air pushes back on the feather and it drifts down. The Moon has no air, so nothing slows the feather: <b>both land together</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Heavy things do not fall faster. Things that are light and spread out, like a feather or a sheet of paper, fall slowly because the air pushes against them. Crumple the paper into a tight ball and it falls almost as fast as a book.'
			},
			changes: [
				'− shot put and cricket ball',
				'+ hammer and feather',
				'+ Earth or Moon to switch between'
			],
			metrics: hammerFeather('moon').metrics,
			interact: {
				kind: 'toggle',
				key: 'where',
				label: 'Where',
				value: 'moon',
				options: [
					{ value: 'earth', label: 'Earth, with air' },
					{ value: 'moon', label: 'Moon, no air' }
				]
			},
			scene: hammerFeather('moon').scene,
			live: (v) => hammerFeather(String(v.where) === 'earth' ? 'earth' : 'moon')
		},
		{
			short: 'Faster every second',
			chapter: 'derive',
			title: '9.8 m/s faster, every second',
			body: [
				'Near the Earth’s surface, every falling object speeds up by <b>9.8 m/s every second</b>, if the air is too weak to matter. This acceleration is called $g$, the acceleration due to gravity: $g = 9.8\\ \\text{m/s}^2$.',
				'A dropped ball starts at $u = 0$. Put $a = g$ into $v = u + at$ and you get $v = gt$. After 3 s: $9.8 \\times 3 = 29.4$ m/s. The units work too: m/s² × s = m/s.'
			],
			callout: {
				kind: 'tip',
				text: 'For a quick estimate in your head, round $g$ to 10 m/s². Then a falling stone gains about 10 m/s every second.'
			},
			changes: [
				'− hammer and feather',
				'+ a ball at 0, 1, 2 and 3 s, with its speed',
				'+ working: v = gt'
			],
			metrics: { t: '3 s', v: '29.4 m/s', s: '?' },
			scene: {
				entities: {
					...column('speed'),
					work: panel(
						440,
						110,
						330,
						[
							'$u = 0$ (dropped, not thrown)',
							'$a = g = 9.8\\ \\text{m/s}^2$',
							'$v = 0 + gt = gt$',
							'$v = 9.8 \\times 3 = 29.4\\ \\text{m/s}$'
						],
						{ title: 'v = u + at', size: 17, lineH: 40, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'How far it falls',
			chapter: 'derive',
			title: 'Twice the time, four times as far',
			body: [
				'The speed grows steadily from 0 to $gt$, so the average speed is halfway: $\\tfrac12 gt$. Distance = average speed × time, so $s = \\tfrac12 g t^2$. It is $s = ut + \\tfrac12 at^2$ with $u = 0$ and $a = g$.',
				'Look at the gaps: 4.9 m in the first second, then 14.7 m, then 24.5 m. The ball covers more ground every second because it is <b>going faster</b>.'
			],
			callout: {
				kind: 'insight',
				text: 'The distances 4.9, 19.6 and 44.1 m go 1 : 4 : 9. Twice the time gives 4 times the distance, and 3 times the time gives 9 times.'
			},
			changes: ['~ labels show distance fallen', '~ working: s = ½gt²'],
			metrics: { t: '3 s', v: '29.4 m/s', s: '44.1 m' },
			scene: {
				entities: {
					...column('dist'),
					work: panel(
						440,
						110,
						330,
						[
							'Speed goes from $0$ to $gt$',
							'Average speed $= \\tfrac12 gt$',
							'$s = \\tfrac12 gt \\times t = \\tfrac12 g t^2$',
							'$s = \\tfrac12 \\times 9.8 \\times 3^2 = 44.1\\ \\text{m}$'
						],
						{ title: 's = average speed × time', size: 17, lineH: 40, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Back to the bridge',
			chapter: 'predict',
			title: 'How high is Priya’s bridge?',
			body: [
				'The stone falls for $t = 1.5$ s. Use $s = \\tfrac12 g t^2$ with $g = 9.8\\ \\text{m/s}^2$. How high is the bridge, to one decimal place?'
			],
			revealBody: [
				'$s = \\tfrac12 \\times 9.8 \\times 1.5^2 = 4.9 \\times 2.25 = 11.0$ m. And $v = gt = 9.8 \\times 1.5 = 14.7$ m/s: about <b>53 km/h</b> as it hits the water.'
			],
			callout: {
				kind: 'tip',
				text: 'Check it in your head with $g \\approx 10$: $5 \\times 1.5^2 \\approx 11$ m. Close enough to trust the answer.'
			},
			changes: [
				'− ball column',
				'+ the bridge again',
				'~ (after you answer) height and speed filled in'
			],
			metrics: { t: '1.5 s', v: '?', s: '?' },
			interact: {
				kind: 'input',
				prompt: 'The bridge is … m high.',
				answer: 11.0,
				tolerance: 0.1,
				hints: [
					{ values: [22, 22.05, 22.1], text: 'That is $g t^2$. Don’t forget the $\\tfrac12$.' },
					{ values: [7.35, 7.3, 7.4], text: 'Square the time first: $1.5^2 = 2.25$.' },
					{
						values: [14.7],
						text: '14.7 is the speed in m/s when it hits the water. The height uses $s = \\tfrac12 g t^2$.'
					}
				],
				otherHint: 'Work out $1.5 \\times 1.5$, then multiply by 4.9 (half of 9.8).'
			},
			scene: { entities: bridge(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: bridge(true) },
							metrics: { t: '1.5 s', v: `${fix1(BRIDGE_V)} m/s`, s: `${fix1(BRIDGE_H)} m` }
						}
					: {}
		},
		{
			short: 'Catch the ruler',
			chapter: 'explore',
			title: 'Measure your reaction time',
			body: [
				'A friend holds a ruler with its 0 cm mark between your open fingers. Without warning, they let go, and you catch it as fast as you can. The ruler is in free fall until you react.',
				'Drag the slider to choose where you caught it. The <b>shorter the drop</b>, the quicker you are: $t = \\sqrt{2s \\div g}$.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why a hand-timed stopwatch is off by about 0.2 s: it is the same reaction time, measured with a falling ruler instead.'
			},
			changes: ['− bridge', '+ a ruler before and after the catch', '+ catch slider and working'],
			metrics: catchRuler(20).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'cm', label: 'Caught at (cm)', min: 5, max: 30, step: 1, value: 20 }]
			},
			scene: catchRuler(20).scene,
			live: (v) => catchRuler(Number(v.cm))
		},
		{
			short: 'Up, stop, down',
			chapter: 'predict',
			title: 'What is the acceleration at the top?',
			body: [
				'Throw a ball straight up at 19.6 m/s. It slows down, stops for an instant at the top, then falls back. The table shows its velocity, taking up as +.',
				'At the very top its velocity is 0. What is its acceleration there?'
			],
			revealBody: [
				'<b>Still 9.8 m/s², downwards.</b> Every second the velocity changes by −9.8 m/s, on the way up, at the top and on the way down. If the acceleration were 0 at the top, the ball would stay up there.'
			],
			callout: {
				kind: 'warn',
				text: 'Zero velocity does not mean zero acceleration. At the top the ball is still, but only for an instant, because its velocity is still changing.'
			},
			changes: [
				'− rulers',
				'+ a ball thrown up, at five moments',
				'+ table of velocity and height',
				'~ (after you answer) the top row lights up'
			],
			metrics: { t: '2 s', v: '0 m/s', s: '19.6 m' },
			predict: {
				question: 'At the top, the ball’s acceleration is…',
				choices: [
					{
						text: '0: it has stopped',
						hint: 'If the acceleration were 0, the velocity would stay 0, and the ball would hang in the air forever.'
					},
					{ text: '9.8 m/s², downwards', correct: true },
					{
						text: '9.8 m/s², upwards',
						hint: 'The velocity goes +9.8, then 0, then −9.8 m/s. It keeps changing in the downward direction.'
					}
				]
			},
			scene: { entities: thrown(false) },
			live: ({ revealed }) => (revealed ? { scene: { entities: thrown(true) } } : {})
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>With no air, <b>everything falls with the same acceleration</b>, heavy or light.</li><li>Near the Earth, $g = 9.8\\ \\text{m/s}^2$: a falling thing gains 9.8 m/s every second.</li><li>Dropped from rest: $v = gt$ and $s = \\tfrac12 g t^2$.</li><li>Air slows light, spread-out things like feathers and paper.</li><li>A falling ruler measures your reaction time: $t = \\sqrt{2s/g}$.</li><li>At the top of a throw, velocity is 0 but the acceleration is still $g$, downwards.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: relative velocity. Why does a train on the next track seem to crawl past, or flash by?'
			},
			changes: ['− thrown ball and table', '+ recap card', '+ hammer and feather, landed together'],
			metrics: { t: '3 s', v: '29.4 m/s', s: '44.1 m' },
			scene: {
				entities: {
					rules: panel(
						430,
						60,
						340,
						[
							'No air: all fall together',
							'$g = 9.8\\ \\text{m/s}^2$',
							'$v = gt$',
							'$s = \\tfrac12 g t^2$',
							'Top of a throw: $v = 0$, $a = g$'
						],
						{ title: 'Rules', size: 17, lineH: 40 }
					),
					ground: segment(40, GROUND, 400, GROUND, { width: 3, tone: 'muted' }),
					...hammer(GROUND - 78),
					...feather(FEATHER_DOWN),
					hamL: text(HX, 420, 'hammer', { size: 15, tone: 'muted' }),
					featherL: text(FX, 420, 'feather', { size: 15, tone: 'teal' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A stone is dropped from rest. How fast is it falling after 2 s, in m/s? (Use $g = 9.8$ m/s² and ignore air.)',
			answer: 19.6,
			unit: 'm/s',
			explain: '$v = gt = 9.8 \\times 2 = 19.6$ m/s.'
		},
		{
			kind: 'choice',
			question:
				'How far does a stone dropped from rest fall in its first 3 s? (No air, $g = 9.8$ m/s².)',
			choices: [
				{ text: '29.4 m' },
				{ text: '14.7 m' },
				{ text: '44.1 m', correct: true },
				{ text: '88.2 m' }
			],
			explain: '$s = \\tfrac12 g t^2 = \\tfrac12 \\times 9.8 \\times 9 = 44.1$ m.'
		}
	]
};

export default lesson;
