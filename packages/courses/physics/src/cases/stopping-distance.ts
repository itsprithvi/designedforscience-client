import type { Entity, Tone } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/stopping-distance.md
 * No physics kit yet: a car is a rect body, a polygon cabin and two filled
 * circle wheels (ids `${id}Body`, `${id}Cab`, `${id}W1`, `${id}W2`), as in the
 * kinetic-energy lesson; a faint copy (alpha 0.35) marks where it stops. The
 * thinking and braking distances are thin strips under each road (blue, then
 * accent). The driver sees the danger at x 110; 5 scene units per metre
 * (12 per metre in the school step).
 *
 * Model (typical values): 1.5 s reaction, then a steady 7 m/s² on a dry road.
 * Thinking = v × 1.5; braking = v² ÷ 14 (checked with python3):
 * 30 km/h 12.5 + 5.0 = 17.5 m; 50 km/h 20.8 + 13.8 = 34.6 m;
 * 100 km/h 41.7 + 55.1 = 96.8 m; 120 km/h 50.0 + 79.4 = 129.4 m.
 */

type Entities = Record<string, Entity>;

const REACT = 1.5; // s, a typical reaction time
const DECEL = 7; // m/s², typical braking on a dry road
const X0 = 110; // where the driver sees the danger
const PX = 5; // scene units per metre on the single lane (up to 129 m)
const LANE_PX = 6.5; // scene units per metre on the two lanes (up to 97 m)
const CAR_L = 64;

const ms = (kmh: number) => kmh / 3.6;
const think = (kmh: number) => ms(kmh) * REACT;
const brake = (kmh: number) => ms(kmh) ** 2 / (2 * DECEL);
const m1 = (v: number) => `${(Math.round(v * 10) / 10).toFixed(1)} m`;

/** A side-view car whose front bumper is at x, wheels on the line y = base. */
function car(id: string, x: number, base: number, tone: Tone, alpha = 1): Entities {
	const b = x - CAR_L;
	return {
		[`${id}Body`]: rect(b, base - 26, CAR_L, 18, { tone, fill: 0.55, width: 2, alpha }),
		[`${id}Cab`]: polygon(
			[b + 12, base - 26, b + 20, base - 42, b + 42, base - 42, b + 50, base - 26],
			{ tone, fill: 0.25, width: 2, alpha }
		),
		[`${id}W1`]: circle(b + 14, base - 8, 8, { filled: true, tone: 'ink', alpha }),
		[`${id}W2`]: circle(b + CAR_L - 14, base - 8, 8, { filled: true, tone: 'ink', alpha })
	};
}

/** Thinking (blue) and braking (accent) strips under a road whose bottom is at y. */
function strips(id: string, kmh: number, y: number, px = PX): Entities {
	const t = think(kmh) * px;
	const b = brake(kmh) * px;
	return {
		[`${id}T`]: rect(X0, y + 2, t, 10, { tone: 'blue', fill: 0.8, width: 0 }),
		[`${id}B`]: rect(X0 + t, y + 2, b, 10, { tone: 'accent', fill: 0.8, width: 0 })
	};
}

/** One lane: road from `top` (60 tall), the car at the line, and its label above. */
interface Lane {
	id: string;
	kmh: number;
	top: number;
	tone: Tone;
	/** Label above the road. */
	label: string;
	labelTone?: Tone;
	/** Show where it stops (the faint copy) and the strips. */
	stop?: boolean;
	parts?: boolean;
	px?: number;
}

function lane({ id, kmh, top, tone, label, labelTone, stop, parts, px = LANE_PX }: Lane): Entities {
	const base = top + 48;
	const bot = top + 60;
	const e: Entities = {
		[`${id}Road`]: rect(30, top, 740, 60, { tone: 'muted', fill: 0.12, width: 1.5 }),
		[`${id}L`]: text(X0 + 14, top - 18, label, {
			size: 17,
			anchor: 'start',
			tone: labelTone ?? tone
		}),
		...car(id, X0, base, tone)
	};
	if (stop) Object.assign(e, car(`${id}G`, X0 + (think(kmh) + brake(kmh)) * px, base, tone, 0.35));
	if (parts)
		Object.assign(e, strips(id, kmh, bot, px), {
			[`${id}P`]: text(X0, bot + 32, `thinking ${m1(think(kmh))} + braking ${m1(brake(kmh))}`, {
				size: 16,
				anchor: 'start',
				tone: 'muted'
			})
		});
	return e;
}

const seeLine = (y0: number, y1: number, label = 'sees the danger'): Entities => ({
	see: segment(X0, y0, X0, y1, { width: 2.5, dashed: true, tone: 'error' }),
	seeL: text(X0, y1 + 20, label, { size: 15, tone: 'error', bold: false })
});

/** Both lanes: 50 km/h on top, 100 km/h below (`fast`: show its stop). */
function lanes(parts: boolean, fast: boolean): Entities {
	return {
		...lane({
			id: 'a',
			kmh: 50,
			top: 70,
			tone: 'blue',
			label: '50 km/h: 34.6 m',
			stop: true,
			parts
		}),
		...lane({
			id: 'b',
			kmh: 100,
			top: 210,
			tone: 'accent',
			label: fast ? '100 km/h: 96.8 m' : '100 km/h: ? m',
			labelTone: fast ? 'accent' : 'unknown',
			stop: fast,
			parts: fast
		}),
		...seeLine(60, 310)
	};
}

// ── Step 5: one lane and a slider ───────────────────────────────────────────
function oneLane(kmh: number) {
	const t = think(kmh);
	const b = brake(kmh);
	const top = 150;
	return {
		scene: {
			entities: {
				...lane({
					id: 'a',
					kmh,
					top,
					tone: 'blue',
					label: `${kmh} km/h = ${(Math.round(ms(kmh) * 10) / 10).toFixed(1)} m/s`,
					stop: true,
					px: PX
				}),
				...strips('a', kmh, top + 60),
				...seeLine(140, 240),
				tL: text(X0 + 200, 300, `thinking distance: ${m1(t)}`, {
					size: 18,
					anchor: 'start',
					tone: 'blue'
				}),
				bL: text(X0 + 200, 336, `braking distance: ${m1(b)}`, {
					size: 18,
					anchor: 'start',
					tone: 'accent'
				}),
				sL: text(X0 + 200, 372, `stopping distance: ${m1(t + b)}`, { size: 18, anchor: 'start' })
			}
		},
		metrics: { v: `${kmh} km/h`, think: m1(t), brake: m1(b), total: m1(t + b) }
	};
}

// ── Step 6: a child 20 m ahead ──────────────────────────────────────────────
const PX2 = 12;

function school(): Entities {
	const baseA = 180;
	const baseB = 280;
	const stopA = X0 + (think(30) + brake(30)) * PX2;
	return {
		road: rect(30, 100, 740, 200, { tone: 'muted', fill: 0.12, width: 1.5 }),
		mid: segment(30, 200, 770, 200, { width: 2, dashed: true, tone: 'muted' }),
		...car('a', X0, baseA, 'blue'),
		...car('aG', stopA, baseA, 'blue', 0.35),
		...car('b', X0, baseB, 'accent'),
		...car('bG', X0 + 20 * PX2, baseB, 'accent', 0.35),
		child: counter(X0 + 20 * PX2, 200, { style: 'person', r: 16, tone: 'error' }),
		childL: text(X0 + 20 * PX2 + 30, 224, 'child, 20 m ahead', {
			size: 16,
			anchor: 'start',
			tone: 'error'
		}),
		aL: text(40, 80, '30 km/h: stops in 17.5 m', { size: 17, anchor: 'start', tone: 'result' }),
		bL: text(40, 322, '50 km/h: at 20 m, not even braking yet', {
			size: 17,
			anchor: 'start',
			tone: 'error'
		}),
		see: segment(X0, 100, X0, 300, { width: 2.5, dashed: true, tone: 'error' }),
		seeL: text(X0, 360, 'sees the child', { size: 15, tone: 'error', bold: false })
	};
}

const study: CaseStudyInput = {
	category: 'transport',
	uses: ['equations-of-motion', 'kinetic-energy'],
	lesson: {
		id: 'stopping-distance',
		title: 'Twice the speed, four times the stop',
		summary:
			'At 50 km/h a car stops in about 35 m. At 100 km/h it is not 70 m but nearly 100 m. Find out where the extra distance comes from.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'v', label: 'Speed' },
			{ key: 'think', label: 'Thinking' },
			{ key: 'brake', label: 'Braking' },
			{ key: 'total', label: 'Stopping' }
		],
		steps: [
			{
				short: 'Twice as fast',
				chapter: 'problem',
				title: 'Twice as fast: how much further to stop?',
				body: [
					'A driver going at 50 km/h sees a child step into the road. From that moment, the car needs about <b>35 m</b> to stop: as long as three buses parked end to end.',
					'The same driver on a highway at 100 km/h sees a problem ahead. Twice the speed: how far does the car go before it stops?'
				],
				changes: ['+ two lanes', '+ car at 50 km/h, stops in 34.6 m', '+ car at 100 km/h, ? m'],
				metrics: { v: '50 km/h', think: '?', brake: '?', total: '34.6 m' },
				scene: { entities: lanes(false, false) }
			},
			{
				short: 'Two parts',
				chapter: 'insight',
				title: 'A stop has two parts',
				body: [
					'First you have to notice and move your foot to the brake. That takes about <b>1.5 s</b> (a typical figure). The car keeps going at full speed: that is the <b>thinking distance</b>.',
					'Then the brakes slow the car. On a dry road, good brakes take away about 7 m/s of speed every second: a deceleration of about <b>7 m/s²</b>. The distance this takes is the <b>braking distance</b>.'
				],
				callout: {
					kind: 'concept',
					text: 'Stopping distance = thinking distance + braking distance. At 50 km/h: 20.8 m + 13.8 m = 34.6 m.'
				},
				changes: ['+ thinking and braking strips under the top lane'],
				metrics: { v: '50 km/h', think: '20.8 m', brake: '13.8 m', total: '34.6 m' },
				scene: { entities: lanes(true, false) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How far at 100 km/h?',
				body: [
					'Same driver, same brakes, same road. Only the speed changes: from 50 km/h to 100 km/h.'
				],
				revealBody: [
					'<b>About 97 m</b>: 41.7 m of thinking and 55.1 m of braking. The next step shows why.'
				],
				changes: ['~ (after you answer) the 100 km/h car stops'],
				metrics: { v: '100 km/h', think: '?', brake: '?', total: '?' },
				predict: {
					question: 'How far does the car go before it stops at 100 km/h?',
					choices: [
						{
							text: 'About 69 m: twice the speed, twice the distance',
							hint: 'The thinking part does double. But the brakes need far more than twice the distance to take away twice the speed.'
						},
						{ text: 'About 97 m', correct: true },
						{
							text: 'About 35 m: the brakes are just as good',
							hint: 'Good brakes take away the same speed each second. With twice the speed to lose, they need longer, and the car covers more ground meanwhile.'
						},
						{
							text: 'About 138 m: four times as far',
							hint: 'Only the braking part grows four times. The thinking part only doubles.'
						}
					]
				},
				scene: { entities: lanes(true, false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: lanes(true, true) },
								metrics: { v: '100 km/h', think: '41.7 m', brake: '55.1 m', total: '96.8 m' }
							}
						: {}
			},
			{
				short: 'Work it out',
				chapter: 'derive',
				title: 'Thinking doubles, braking grows four times',
				body: [
					'Thinking distance is speed × time: $27.78 \\times 1.5 = 41.7$ m. Twice the speed, twice the distance.',
					'For braking, use $v^2 = u^2 + 2as$ with the end speed $v = 0$ and $a = -7$ m/s²: $s = u^2 \\div 2a$. The speed is <b>squared</b>, so twice the speed gives four times the braking distance: $55.1$ m instead of $13.8$ m.'
				],
				callout: {
					kind: 'warn',
					text: 'The trap is to think “twice the speed, twice the stop”. Kinetic energy is $\\tfrac12 mv^2$: twice the speed is four times the energy, and brakes pushing with the same force need four times the distance to remove it.'
				},
				changes: ['− lanes', '+ the two parts worked out', '+ table of both speeds'],
				metrics: { v: '100 km/h', think: '41.7 m', brake: '55.1 m', total: '96.8 m' },
				scene: {
					entities: {
						calc: panel(
							30,
							60,
							430,
							[
								'50 km/h = 13.89 m/s; 100 km/h = 27.78 m/s',
								'thinking: $s = v \\times t$',
								'$13.89 \\times 1.5 = 20.8$ m; $27.78 \\times 1.5 = 41.7$ m',
								'braking: $0 = u^2 - 2as$, so $s = \\dfrac{u^2}{2a}$',
								'$\\dfrac{13.89^2}{14} = 13.8$ m; $\\dfrac{27.78^2}{14} = 55.1$ m'
							],
							{ title: 'Two parts', size: 16, highlight: 4 }
						),
						both: table(
							480,
							90,
							[
								['', '50 km/h', '100 km/h'],
								['thinking', '20.8 m', '41.7 m'],
								['braking', '13.8 m', '55.1 m'],
								['total', '34.6 m', '96.8 m']
							],
							{ colW: [100, 95, 95], rowH: 44, size: 16, highlightRow: 2, tone: 'accent' }
						),
						ratio: text(630, 300, 'thinking × 2, braking × 4', { size: 18, tone: 'accent' })
					}
				}
			},
			{
				short: 'Any speed',
				chapter: 'explore',
				title: 'Drag the speed',
				body: [
					'Drag the slider. The blue thinking part grows steadily with speed. The orange braking part starts small, then grows faster and faster.',
					'Below about 75 km/h, most of the stop is thinking. Above it, braking takes over: at 120 km/h it is about 79 m, more than the whole stop at 70 km/h.'
				],
				changes: ['− panel and table', '+ one lane with a speed slider'],
				metrics: oneLane(50).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'v', label: 'Speed (km/h)', min: 20, max: 120, step: 10, value: 50 }]
				},
				scene: oneLane(50).scene,
				live: (vars) => {
					const v = Math.round(Number(vars.v) / 10) * 10;
					return oneLane(Math.min(120, Math.max(20, v)));
				}
			},
			{
				short: 'Near a school',
				chapter: 'insight',
				title: 'Why 30 km/h near schools',
				body: [
					'A child steps out 20 m ahead. At <b>30 km/h</b> you need 12.5 m to react and 5.0 m to brake: 17.5 m. You stop with 2.5 m to spare.',
					'At <b>50 km/h</b>, thinking alone takes 20.8 m. After 20 m your foot has not yet reached the brake, and the car reaches the child at the full 50 km/h.'
				],
				callout: {
					kind: 'tip',
					text: 'On a wet road the tyres grip less, so the braking part gets longer still. Slow down in the rain and leave a bigger gap.'
				},
				changes: ['− slider', '+ two lanes at 30 and 50 km/h', '+ a child 20 m ahead'],
				metrics: { v: '30 km/h', think: '12.5 m', brake: '5.0 m', total: '17.5 m' },
				scene: { entities: school() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Stopping distance = thinking distance + braking distance.</li><li>Thinking distance = speed × reaction time: twice the speed, twice as far.</li><li>Braking distance = $u^2 \\div 2a$: twice the speed, four times as far.</li><li>50 km/h: about 35 m. 100 km/h: about 97 m.</li><li>Physics used: the equations of motion; kinetic energy.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'That is why a few km/h matter so much near schools, and why drivers leave a gap of at least two seconds behind the car in front.'
				},
				changes: ['− child', '+ both lanes', '+ the two rules'],
				metrics: { v: '100 km/h', think: '41.7 m', brake: '55.1 m', total: '96.8 m' },
				scene: {
					entities: {
						...lanes(true, true),
						rules: panel(
							480,
							340,
							290,
							['thinking: $v \\times 1.5$ s', 'braking: $v^2 \\div 2a$'],
							{
								size: 17
							}
						)
					}
				}
			}
		]
	}
};

export default study;
