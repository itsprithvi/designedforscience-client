import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	polygon,
	rect,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/seatbelts-and-airbags.md
 * No physics kit yet: the car is a rect body, a polygon cabin and two circle
 * wheels (carB, carC, carW1, carW2) with the passenger a person counter (you)
 * inside; forces are thick arrowed segments with the tail on the body. The
 * force–time graph (graph, bar, areaL) is drawn as in the momentum lesson,
 * in kN so the tick labels stay short.
 *
 * Numbers (checked with python3): 70 kg at 13.9 m/s (50 km/h) → p ≈ 973
 * kg·m/s. 0.01 s → 97 300 N (≈ 140 × the 686 N weight); 0.15 s → 6487 N,
 * shown as 6490 N (9.5 ×). 10 kg child: 139 kg·m/s ÷ 0.15 s ≈ 927 N ≈ the
 * weight of 95 kg.
 */

type Entities = Record<string, Entity>;

const P = 973; // kg·m/s: 70 × 13.9
const WEIGHT = 686; // N: 70 × 9.8

/** 97300 → "97 300" (a space for 5+ digits, as in the momentum lesson). */
const big = (v: number) => {
	const s = String(Math.round(v));
	return s.length > 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ') : s;
};
/** The stopping force for a stop of t seconds, to the nearest 10 N. */
const force = (t: number) => Math.round(P / t / 10) * 10;
/** "140", "9.5": how many times your weight. */
const times = (F: number) => {
	const r = F / WEIGHT;
	return String(r >= 20 ? Math.round(r / 10) * 10 : Math.round(r * 10) / 10);
};

const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'accent') =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone });

/** Side-view car, front bumper at x, wheels on the line y = base; passenger at `seat` (0 back, 1 front). */
function car(x: number, base: number, seat = 0): Entities {
	return {
		carB: rect(x - 200, base - 62, 200, 40, { tone: 'given', fill: 0.55, width: 2 }),
		carC: polygon(
			[x - 170, base - 62, x - 140, base - 112, x - 60, base - 112, x - 30, base - 62],
			{ tone: 'given', fill: 0.2, width: 2 }
		),
		carW1: circle(x - 160, base - 20, 18, { filled: true, tone: 'ink' }),
		carW2: circle(x - 40, base - 20, 18, { filled: true, tone: 'ink' }),
		you: counter(x - 112 + 40 * seat, base - 87, { style: 'person', r: 22, tone: 'teal' })
	};
}

const GROUND = 340;
const WALL_X = 660;

function wall(top: number, bottom: number): Entities {
	return {
		wall: rect(WALL_X, top, 30, bottom - top, { tone: 'muted', fill: 0.5, width: 2 }),
		wallL: text(WALL_X + 15, top - 18, 'wall', { size: 16, tone: 'muted' })
	};
}

// ── Steps 1 and 2: the crash ────────────────────────────────────────────────
function crash(hit: boolean, label = '?'): Entities {
	const x = hit ? WALL_X : 430;
	const e: Entities = {
		ground: segment(40, GROUND, 760, GROUND, { width: 4, tone: 'muted' }),
		...wall(180, GROUND),
		...car(x, GROUND, hit ? 1 : 0),
		youL: text(x - 100, GROUND + 30, 'you: 70 kg', { size: 17 })
	};
	if (hit) {
		e.q = text(400, 70, 'no seatbelt: the dashboard stops you in about 0.01 s', {
			size: 20,
			w: 640
		});
		e.fL = text(400, GROUND + 70, `force on you: ${label} N`, {
			size: 20,
			tone: label === '?' ? 'unknown' : 'error'
		});
	} else {
		e.v = segment(x - 170, 190, x - 40, 190, { width: 3, arrow: 'end', tone: 'blue' });
		e.vL = text(x - 105, 162, '13.9 m/s (50 km/h)', { size: 17, tone: 'blue' });
		e.q = text(400, 70, 'How hard must something push to stop you?', {
			size: 22,
			tone: 'unknown',
			w: 640
		});
	}
	return e;
}

// ── Step 3: the sum and two bars ────────────────────────────────────────────
const BAR_BASE = 360;
const BAR_K = 260 / 97300; // scene units per newton

function bars(): Entities {
	const hW = Math.max(3, WEIGHT * BAR_K);
	const hD = 97300 * BAR_K;
	return {
		sums: panel(
			30,
			60,
			400,
			[
				'before: $p = 70 \\times 13.9 \\approx 973$ kg·m/s',
				'after: $p = 0$',
				'so $F \\times t = 973$ N s',
				'$F = 973 \\div 0.01 = 97\\,300$ N',
				'your weight: $70 \\times 9.8 = 686$ N',
				'$97\\,300 \\div 686 \\approx 140$'
			],
			{ title: 'No seatbelt', size: 17, lineH: 36, highlight: 3 }
		),
		base: segment(480, BAR_BASE, 760, BAR_BASE, { width: 2, tone: 'muted' }),
		barW: rect(520, BAR_BASE - hW, 70, hW, { tone: 'teal', fill: 0.7, width: 1.5 }),
		barD: rect(660, BAR_BASE - hD, 70, hD, { tone: 'error', fill: 0.5, width: 2 }),
		barWv: text(555, BAR_BASE - 24, '686 N', { size: 16, tone: 'teal' }),
		barDv: text(695, BAR_BASE - hD - 18, '97 300 N', { size: 16, tone: 'error' }),
		barWL: text(555, BAR_BASE + 24, 'your weight', { size: 16 }),
		barDL: text(695, BAR_BASE + 24, 'dashboard push', { size: 16 }),
		ratio: text(555, 200, '140 ×', { size: 26, tone: 'error' })
	};
}

// ── Steps 4 and 7: the force–time graph ─────────────────────────────────────
const G: Frame = { x: 490, y: 80, w: 260, h: 260, xmin: 0, xmax: 0.2, ymin: 0, ymax: 100 };

function graph(t: number): Entities {
	const kN = P / t / 1000;
	return {
		graph: axes(G, { xstep: 0.05, ystep: 20, xlabel: 'time (s)', ylabel: 'force (kN)' }),
		bar: rect(sx(G, 0), sy(G, kN), sx(G, t) - sx(G, 0), sy(G, 0) - sy(G, kN), {
			tone: 'error',
			fill: 0.45,
			width: 2
		}),
		areaL: text(660, 110, 'area = 973 N s', { size: 17, tone: 'error' })
	};
}

const tStr = (t: number) => String(Math.round(t * 100) / 100);

function stretch(t: number) {
	const F = force(t);
	const len = F * 0.0018; // scene units per newton
	return {
		scene: {
			entities: {
				ground: segment(40, 340, 420, 340, { width: 4, tone: 'muted' }),
				pad: rect(60, 200, 24, 140, { tone: 'given', fill: 0.5, width: 2 }),
				you: counter(300, 300, { style: 'person', r: 36, tone: 'teal' }),
				fA: arrow(262, 300, 262 - len, 300),
				fL: text(240, 262, `${big(F)} N`, { size: 18, tone: 'accent', anchor: 'end' }),
				cap: text(230, 380, `stops in ${tStr(t)} s`, { size: 18, tone: 'muted' }),
				eq: text(230, 60, `$F = 973 \\div ${tStr(t)} \\approx ${big(F).replace(' ', '\\,')}$ N`, {
					size: 20,
					w: 380
				}),
				xW: text(230, 105, `≈ ${times(F)} × your weight`, { size: 18, tone: 'muted' }),
				...graph(t)
			}
		},
		metrics: { p: '973 kg·m/s', t: `${tStr(t)} s`, F: `${big(F)} N`, x: times(F) }
	};
}

// ── Step 5: belt and airbag ─────────────────────────────────────────────────
function belted(): Entities {
	const base = 220;
	const x = WALL_X;
	return {
		ground: segment(40, base, 760, base, { width: 4, tone: 'muted' }),
		...wall(70, base),
		...car(x, base, 0.4),
		belt: segment(x - 112, base - 106, x - 88, base - 66, { width: 4, tone: 'given' }),
		bag: circle(x - 58, base - 86, 16, { filled: true, tone: 'given' }),
		beltL: text(x - 290, base - 90, 'belt and airbag', { size: 17, tone: 'given' }),
		stops: table(
			70,
			262,
			[
				['', 'stop time', 'force', 'your weight'],
				['dashboard', '0.01 s', '97 300 N', '140 ×'],
				['belt and airbag', '0.15 s', '6490 N', '9.5 ×']
			],
			{ colW: [210, 140, 160, 150], rowH: 44, size: 17, highlightRow: 2, tone: 'result' }
		)
	};
}

// ── Step 6: a child on your lap ─────────────────────────────────────────────
function lap(): Entities {
	return {
		sums: panel(
			30,
			80,
			400,
			[
				'$p = 10 \\times 13.9 = 139$ kg·m/s',
				'stopped in 0.15 s, like you',
				'$F = 139 \\div 0.15 \\approx 930$ N',
				'holding up 95 kg: $95 \\times 9.8 \\approx 930$ N'
			],
			{ title: 'A 10 kg child', size: 17, lineH: 38, highlight: 2 }
		),
		need: text(600, 110, 'your arms would need about 930 N', { size: 18, tone: 'error', w: 320 }),
		you: counter(510, 260, { style: 'person', r: 56, tone: 'teal' }),
		child: counter(600, 290, { style: 'person', r: 26, tone: 'blue' }),
		youL: text(510, 345, 'you', { size: 16 }),
		childL: text(610, 375, 'child, 10 kg', { size: 16 }),
		box: rect(675, 240, 80, 76, { tone: 'muted', fill: 0.55, width: 2 }),
		boxL: text(715, 278, '95 kg', { size: 18 }),
		floor: segment(460, 320, 770, 320, { width: 3, tone: 'muted' })
	};
}

const study: CaseStudyInput = {
	category: 'transport',
	uses: ['momentum', 'newtons-second-law'],
	lesson: {
		id: 'seatbelts-and-airbags',
		title: 'Why a seatbelt saves your life',
		summary:
			'A crash at 50 km/h, the same change in momentum either way, and why stretching the stop from 0.01 s to 0.15 s cuts the force fifteen times.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'p', label: 'Momentum' },
			{ key: 't', label: 'Stop time' },
			{ key: 'F', label: 'Force' },
			{ key: 'x', label: '× weight' }
		],
		steps: [
			{
				short: 'A crash at 50 km/h',
				chapter: 'problem',
				title: 'What does it take to stop you?',
				body: [
					'You are a passenger in a car driving at 50 km/h, about 13.9 m/s. Your mass is 70 kg. The car hits a wall and stops.',
					'The car stops, but you keep moving until something pushes you back. With no seatbelt, that something is the dashboard or the windscreen. How hard does it push?'
				],
				changes: ['+ car at 50 km/h', '+ you, 70 kg', '+ wall'],
				metrics: { p: '?', t: '?', F: '?', x: '?' },
				scene: { entities: crash(false) }
			},
			{
				short: 'Guess the force',
				chapter: 'predict',
				title: 'Stopped by the dashboard in 0.01 s',
				body: [
					'A hard dashboard does not give. It stops you in about 0.01 s: one hundredth of a second (a typical figure for a hard hit).',
					'Your weight is about 690 N. How big is the force that stops you?'
				],
				revealBody: [
					'<b>About 97 000 N</b>: as much as the weight of about 10 tonnes. The next step works it out.'
				],
				changes: [
					'~ the car hits the wall',
					'~ you slide forward',
					'~ (after you answer) the force'
				],
				metrics: { p: '?', t: '0.01 s', F: '?', x: '?' },
				predict: {
					question: 'How big is the force from the dashboard?',
					choices: [
						{
							text: 'About 700 N, like your weight: you could hold yourself back with your arms',
							hint: 'Your weight is the push of gravity. Here you lose 13.9 m/s in just 0.01 s: that takes a far bigger push. Try $F = ma$.'
						},
						{
							text: 'About 7000 N',
							hint: 'That would stop you in about 0.14 s. The dashboard does it in 0.01 s, so the force is 14 times bigger again.'
						},
						{ text: 'About 97 000 N', correct: true },
						{
							text: 'None: you stop when the car stops',
							hint: 'The wall pushes the car, not you. A moving body keeps moving until a force acts on it (Newton’s first law).'
						}
					]
				},
				scene: { entities: crash(true) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: crash(true, '97 300') },
								metrics: { p: '?', t: '0.01 s', F: '97 300 N', x: '?' }
							}
						: {}
			},
			{
				short: 'Work it out',
				chapter: 'derive',
				title: 'Force × time = change in momentum',
				body: [
					'Before the crash your momentum is $p = mv = 70 \\times 13.9 \\approx 973$ kg·m/s. After it, zero. The force × time (the impulse) must equal that change: $F \\times t = 973$ N s.',
					'So $F = 973 \\div 0.01 = 97\\,300$ N. Your weight is $70 \\times 9.8 = 686$ N, so this push is about <b>140 times your weight</b>. No arms can hold that.'
				],
				callout: {
					kind: 'concept',
					text: 'The same answer from $F = ma$: you lose 13.9 m/s in 0.01 s, so $a = 13.9 \\div 0.01 = 1390$ m/s², and $F = 70 \\times 1390 = 97\\,300$ N.'
				},
				changes: [
					'− car',
					'+ the momentum worked out',
					'+ bars: your weight and the dashboard’s push'
				],
				metrics: { p: '973 kg·m/s', t: '0.01 s', F: '97 300 N', x: '140' },
				scene: { entities: bars() }
			},
			{
				short: 'Stretch the stop',
				chapter: 'explore',
				title: 'Take longer to stop',
				body: [
					'Drag the slider to make the stop take longer. The change in momentum is always 973 kg·m/s, so the bar’s area stays the same: a longer bar must be a lower one.',
					'Ten times the time, a tenth of the force. At 0.15 s the force is about <b>6490 N</b>, about 9.5 times your weight.'
				],
				changes: ['− panel and bars', '+ you with the stopping force', '+ force–time graph'],
				metrics: stretch(0.01).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 't', label: 'Stopping time (s)', min: 0.01, max: 0.2, step: 0.01, value: 0.01 }
					]
				},
				scene: stretch(0.01).scene,
				live: (vars) => {
					const t = Math.round(Number(vars.t) * 100) / 100;
					return stretch(Math.min(0.2, Math.max(0.01, t)));
				}
			},
			{
				short: 'Belt and airbag',
				chapter: 'insight',
				title: 'What the belt and airbag really do',
				body: [
					'A seatbelt stretches a little, the airbag squashes, and the car’s front crumples. Together they stretch your stop to about 0.15 s, over about a metre instead of a few centimetres.',
					'Same 973 kg·m/s lost, but the force falls to about <b>6490 N</b>: about 15 times smaller than the dashboard’s push. That is the difference between walking away and not.'
				],
				callout: {
					kind: 'insight',
					text: 'The belt also spreads the push over your hips and chest, the strongest parts of your body, instead of your head hitting one small spot.'
				},
				changes: [
					'− you and graph',
					'+ car with belt and airbag',
					'+ table: hard stop and soft stop'
				],
				metrics: { p: '973 kg·m/s', t: '0.15 s', F: '6490 N', x: '9.5' },
				scene: { entities: belted() }
			},
			{
				short: 'Hold on tight?',
				chapter: 'insight',
				title: 'Could you hold a child on your lap?',
				body: [
					'Some people think they can hold a small child safely on their lap. A 10 kg child at 50 km/h has $10 \\times 13.9 = 139$ kg·m/s. Even in a soft 0.15 s stop, your arms would need $139 \\div 0.15 \\approx 930$ N.',
					'That is like holding up a <b>95 kg weight</b> in a split second. Nobody can.'
				],
				callout: {
					kind: 'warn',
					text: '“I’ll brace myself” and “I’ll hold on” are the traps. In a crash the forces are many times your weight, so only a belt or a child seat, fixed to the car, can supply them.'
				},
				changes: [
					'− car and table',
					'+ you holding a 10 kg child',
					'+ the force your arms would need'
				],
				metrics: { p: '139 kg·m/s', t: '0.15 s', F: '930 N', x: '—' },
				scene: { entities: lap() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>In a crash you keep moving until a force stops you.</li><li>Force × time = change in momentum: 973 kg·m/s to lose at 50 km/h.</li><li>A dashboard stops you in 0.01 s: about 97 000 N, 140 times your weight.</li><li>Belt, airbag and crumple zone stretch it to 0.15 s: about 6500 N.</li><li>Physics used: momentum; Newton’s second law.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Helmets, crash barriers and the sand at the end of a long-jump pit all work the same way: they make the stop take longer.'
				},
				changes: ['− child', '+ rules', '+ graph at 0.15 s'],
				metrics: { p: '973 kg·m/s', t: '0.15 s', F: '6490 N', x: '9.5' },
				scene: {
					entities: {
						rules: panel(
							30,
							80,
							400,
							[
								'$Ft$ = change in $p$',
								'same $p$ to lose either way',
								'0.01 s → 97 300 N',
								'0.15 s → 6490 N'
							],
							{ title: 'Rules', size: 18 }
						),
						...graph(0.15)
					}
				}
			}
		]
	}
};

export default study;
