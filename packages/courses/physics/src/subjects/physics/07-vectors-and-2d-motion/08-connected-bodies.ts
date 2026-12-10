import type { Entity } from '@dfs/engine';
import { angle, circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/07-vectors-and-2d-motion/08-connected-bodies.md
 * No physics kit yet: the bench, trolley and masses are rects/polygons, the
 * pulley a filled circle with segment strings leaving it at a tangent. Forces
 * are thick accent segments, 5 scene units per newton, tail on the body;
 * the shared acceleration is a dashed result arrow. Persistent ids: bench*
 * (benchTop, legL, legR, benchNote), trolley (tBody, tW1, tW2, tL), pulley,
 * s1/s2 (the string), hang/hangL (the hanging mass).
 */

type Entities = Record<string, Entity>;

// ---- Physics (every number on screen comes from here) ----
const g = 9.8;
const M_T = 3; // kg, trolley
const M_H = 1; // kg, hanging mass
const W_H = M_H * g; // 9.8 N
const A1 = W_H / (M_T + M_H); // 2.45 m/s²
const T1 = M_T * A1; // 7.35 N

const ATW_A = 6; // kg, Atwood heavy side
const ATW_B = 4; // kg
const ATW_DRIVE = (ATW_A - ATW_B) * g; // 19.6 N
const ATW_ACC = ATW_DRIVE / (ATW_A + ATW_B); // 1.96 m/s²
const ATW_T = ATW_B * (g + ATW_ACC); // 47.04 N

const SL_T = 2; // kg, trolley on the slope
const SL_H = 3; // kg, hanging
const SL_ANG = 30;
const SL_DOWN = SL_T * g * Math.sin((SL_ANG * Math.PI) / 180); // 9.8 N
const SL_W = SL_H * g; // 29.4 N
const SL_DRIVE = SL_W - SL_DOWN; // 19.6 N
const SL_ACC = SL_DRIVE / (SL_T + SL_H); // 3.92 m/s²
const SL_TEN = SL_H * (g - SL_ACC); // 17.64 N

/** Up to 2 decimals, trailing zeros dropped. */
const r2 = (v: number) => Number(v.toFixed(2));
const isR2 = (v: number) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-6;
const N = (v: number) => `${r2(v)} N`;
const MS2 = (v: number) => `${r2(v)} m/s²`;

const PX = 5; // scene units per newton

// ---- Bench apparatus ----
const PX_C = 440; // pulley centre
const PY_C = 222;
const PR = 18;
const STRING_Y = PY_C - PR; // 204
const HX = PX_C + PR; // 458, the hanging string
const HTOP = 300;

const bench = (note = 'smooth bench'): Entities => ({
	benchTop: rect(40, 240, 390, 18, { tone: 'muted', fill: 0.45 }),
	legL: rect(56, 258, 14, 162, { tone: 'muted', fill: 0.45 }),
	legR: rect(400, 258, 14, 162, { tone: 'muted', fill: 0.45 }),
	benchNote: text(235, 292, note, { size: 15, tone: 'muted', w: 320 }),
	clamp: segment(428, 250, PX_C, PY_C, { width: 4, tone: 'muted' })
});

const trolley = (): Entities => ({
	tBody: rect(170, 180, 120, 46, { tone: 'accent', fill: 0.6 }),
	tW1: circle(190, 232, 8, { filled: true }),
	tW2: circle(270, 232, 8, { filled: true }),
	tL: text(230, 203, `${M_T} kg`, { size: 17 })
});

const side = (m: number) => 44 + 6 * m;

/** Pulley, string and hanging mass of `m` kg. */
const hanging = (m = M_H, stringTone: 'ink' | 'accent' = 'ink'): Entities => {
	const s = side(m);
	return {
		pulley: circle(PX_C, PY_C, PR, { filled: true }),
		s1: segment(290, STRING_Y, PX_C, STRING_Y, { width: 2, tone: stringTone }),
		s2: segment(HX, PY_C, HX, HTOP, { width: 2, tone: stringTone }),
		hang: rect(HX - s / 2, HTOP, s, s, { tone: 'teal', fill: 0.6 }),
		hangL: text(HX, HTOP + s / 2, `${m} kg`, { size: 16 })
	};
};

const force = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { width: 4, arrow: 'end', tone: 'accent' });
const accel = (x1: number, y1: number, x2: number, y2: number) =>
	segment(x1, y1, x2, y2, { width: 3, arrow: 'end', dashed: true, tone: 'result' });

const HBOT = HTOP + side(M_H); // 350

/** Weight on the hanging mass. */
const weightArrow = (): Entities => ({
	fW: force(HX, HBOT, HX, HBOT + W_H * PX),
	fWL: text(HX + 14, HBOT + 30, `$W$ = ${N(W_H)}`, { size: 16, anchor: 'start', tone: 'accent' })
});
/** Tension up on the hanging mass, along the string. */
const tensionUp = (label: string, tone: 'accent' | 'result' = 'accent'): Entities => ({
	fT: force(HX, HTOP, HX, HTOP - T1 * PX),
	fTL: text(HX + 14, HTOP - 24, label, { size: 16, anchor: 'start', tone })
});
/** Tension forwards on the trolley, along the string. */
const tensionTrolley = (): Entities => ({
	fTt: force(290, STRING_Y, 290 + T1 * PX, STRING_Y),
	fTtL: text(312, 186, '$T$', { size: 18, tone: 'accent' })
});

/** The step 4 picture: both bodies with their forces along the string. */
const fbdBench = (): Entities => ({
	...bench('on the trolley, $R$ and $W$ cancel'),
	...trolley(),
	...hanging(),
	...tensionTrolley(),
	...tensionUp('$T$'),
	...weightArrow()
});

const START = { drive: N(W_H), a: '?', t: '?' };
const SOLVED = { drive: N(W_H), a: MS2(A1), t: N(T1) };

// ---- Step 3: the guess ----
function guess(revealed: boolean): Entities {
	return {
		...bench(),
		...trolley(),
		...hanging(),
		...weightArrow(),
		...(revealed
			? tensionUp(`$T$ < ${N(W_H)}`, 'result')
			: {
					fTL: text(HX + 14, HTOP - 24, '$T$ = ?', { size: 16, anchor: 'start', tone: 'unknown' })
				}),
		q: revealed
			? text(650, 200, '$T$ is less than $W$', { size: 26, tone: 'result' })
			: text(650, 200, '$T$ = ? N', { size: 28, tone: 'unknown' })
	};
}

// ---- Step 6: any hanging mass ----
function anyMass(m: number) {
	const W = m * g;
	const a = W / (M_T + m);
	const T = M_T * a;
	const exact = isR2(a) && isR2(T);
	return {
		scene: {
			entities: {
				...bench(),
				...trolley(),
				...hanging(m),
				work: panel(
					520,
					90,
					255,
					[
						`$W = ${m} \\times 9.8 = ${r2(W)}$ N`,
						`$a = ${r2(W)} \\div (3 + ${m}) ${exact ? '=' : '\\approx'} ${r2(a)}$ m/s²`,
						exact
							? `$T = 3 \\times ${r2(a)} = ${r2(T)}$ N`
							: `$T = 3 \\times a \\approx ${r2(T)}$ N`,
						'$T$ is less than $W$'
					],
					{ title: `Hanging mass ${m} kg`, size: 16, highlight: 3 }
				)
			}
		},
		metrics: { drive: N(W), a: MS2(a), t: N(T) }
	};
}

// ---- Step 7: two hanging masses ----
function atwood(revealed: boolean) {
	const lines = [
		`driving force: $(6 - 4) \\times 9.8 = ${r2(ATW_DRIVE)}$ N`,
		`total mass: $6 + 4 = ${ATW_A + ATW_B}$ kg`,
		revealed ? `$a = ${r2(ATW_DRIVE)} \\div 10 = ${r2(ATW_ACC)}$ m/s²` : '$a$ = ? m/s²'
	];
	if (revealed) lines.push(`$T = 4 \\times (9.8 + ${r2(ATW_ACC)}) = ${r2(ATW_T)}$ N`);
	return {
		scene: {
			entities: {
				ceiling: segment(100, 40, 320, 40, { width: 4, tone: 'muted' }),
				hanger: segment(210, 40, 210, 60, { width: 3, tone: 'muted' }),
				pulley: circle(210, 90, 30, { filled: true }),
				ropeL: segment(180, 90, 180, 260, { width: 2 }),
				ropeR: segment(240, 90, 240, 230, { width: 2 }),
				mA: rect(152, 260, 56, 56, { tone: 'accent', fill: 0.6 }),
				mAL: text(180, 288, '6 kg', { size: 16 }),
				mB: rect(216, 230, 48, 48, { tone: 'teal', fill: 0.6 }),
				mBL: text(240, 254, '4 kg', { size: 16 }),
				aA: accel(132, 270, 132, 312),
				aAL: text(118, 291, '$a$', { size: 18, tone: 'result', anchor: 'end' }),
				aB: accel(286, 272, 286, 232),
				aBL: text(300, 252, '$a$', { size: 18, tone: 'result', anchor: 'start' }),
				work: panel(400, 90, 370, lines, {
					title: '6 kg and 4 kg',
					size: 17,
					highlight: revealed ? 2 : undefined
				})
			}
		},
		metrics: revealed
			? { drive: N(ATW_DRIVE), a: MS2(ATW_ACC), t: N(ATW_T) }
			: { drive: N(ATW_DRIVE), a: '?', t: '?' }
	};
}

// ---- Step 8: up a slope ----
const rad = (SL_ANG * Math.PI) / 180;
const u = [Math.cos(rad), -Math.sin(rad)] as const; // up the slope
const nrm = [-Math.sin(rad), -Math.cos(rad)] as const; // away from the surface
const FOOT = [60, 400] as const;
const RAMP_X = 380;
const RAMP_TOP = FOOT[1] - (RAMP_X - FOOT[0]) * Math.tan(rad); // 215.25
const at = (s: number, h: number) =>
	[FOOT[0] + s * u[0] + h * nrm[0], FOOT[1] + s * u[1] + h * nrm[1]] as const;
const TS = 200; // trolley centre, along the slope
const TW = 60;
const TH = 37;
const PR2 = 14;
// Pulley centre: past the ramp's corner, PR2 above the string's line (height TH / 2).
const PS = 400; // along the slope
const PC = at(PS, TH / 2 + PR2);
const SL_HX = PC[0] + PR2;

function slope(): Entities {
	const c = (s: number, h: number) => at(s, h);
	const tan = c(PS, TH / 2); // where the string meets the pulley
	const front = c(TS + TW / 2, TH / 2);
	const mid = c(TS, TH / 2);
	const a0 = c(TS - 25, TH + 22);
	const a1 = c(TS + 25, TH + 22);
	const aL = c(TS, TH + 42);
	return {
		ramp: polygon([FOOT[0], FOOT[1], RAMP_X, FOOT[1], RAMP_X, RAMP_TOP], {
			tone: 'muted',
			fill: 0.3
		}),
		rampAng: angle(FOOT[0], FOOT[1], 0, SL_ANG, { r: 46, label: `${SL_ANG}°`, tone: 'accent' }),
		post: segment(RAMP_X, RAMP_TOP, PC[0], PC[1], { width: 4, tone: 'muted' }),
		pulley: circle(PC[0], PC[1], PR2, { filled: true }),
		tBody: polygon(
			[...c(TS - TW / 2, 0), ...c(TS + TW / 2, 0), ...c(TS + TW / 2, TH), ...c(TS - TW / 2, TH)],
			{
				tone: 'accent',
				fill: 0.6
			}
		),
		tL: text(mid[0], mid[1], `${SL_T} kg`, { size: 15 }),
		s1: segment(front[0], front[1], tan[0], tan[1], { width: 2 }),
		s2: segment(SL_HX, PC[1], SL_HX, 280, { width: 2 }),
		hang: rect(SL_HX - 22, 280, 44, 44, { tone: 'teal', fill: 0.6 }),
		hangL: text(SL_HX, 302, `${SL_H} kg`, { size: 15 }),
		aT: accel(a0[0], a0[1], a1[0], a1[1]),
		aTL: text(aL[0], aL[1], '$a$', { size: 18, tone: 'result' }),
		aH: accel(SL_HX + 40, 284, SL_HX + 40, 322),
		aHL: text(SL_HX + 52, 303, '$a$', { size: 18, tone: 'result', anchor: 'start' }),
		work: panel(
			476,
			60,
			300,
			[
				'down the slope: $mg\\sin 30°$',
				`$= 2 \\times 9.8 \\times 0.5 = ${r2(SL_DOWN)}$ N`,
				`hanging weight: $3 \\times 9.8 = ${r2(SL_W)}$ N`,
				`driving force: $${r2(SL_W)} - ${r2(SL_DOWN)} = ${r2(SL_DRIVE)}$ N`,
				`$a = ${r2(SL_DRIVE)} \\div 5 = ${r2(SL_ACC)}$ m/s²`,
				`$T = 3 \\times (9.8 - ${r2(SL_ACC)}) = ${r2(SL_TEN)}$ N`
			],
			{ title: 'Slope 30°: 2 kg and 3 kg', size: 15, highlight: 4 }
		)
	};
}

const lesson: LessonInput = {
	id: 'connected-bodies',
	title: 'Pulleys, strings and connected bodies',
	summary:
		'A 1 kg mass hangs over a pulley and drags a trolley across a bench. Why does the string pull with less than 9.8 N?',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['free-body-diagrams', 'inclined-planes'],
	metrics: [
		{ key: 'drive', label: 'Driving force' },
		{ key: 'a', label: 'Acceleration' },
		{ key: 't', label: 'Tension' }
	],
	goals: [
		{
			text: 'Explain why bodies joined by a tight string share one acceleration and one tension',
			step: 2
		},
		{ text: 'Draw a free-body diagram for each body and solve for $a$ and $T$', step: 4 },
		{ text: 'Treat the joined bodies as one object to find the acceleration quickly', step: 5 },
		{
			text: 'Explain why the tension is less than the hanging weight while things speed up',
			step: 6
		},
		{ text: 'Solve two masses over a pulley, and a trolley pulled up a slope', step: 8 }
	],
	steps: [
		{
			short: 'Trolley and hanging mass',
			chapter: 'problem',
			title: 'How fast does the trolley speed up?',
			body: [
				'A 3 kg trolley sits on a smooth lab bench. A string runs from it over a pulley at the edge to a 1 kg mass hanging in the air. You let go.',
				'The hanging mass falls and drags the trolley along. <b>How quickly do they speed up, and how hard does the string pull?</b>'
			],
			changes: ['+ bench, trolley, pulley and hanging mass', '+ the questions'],
			metrics: START,
			scene: {
				entities: {
					...bench(),
					...trolley(),
					...hanging(),
					q1: text(640, 150, 'Let go. Then…', { size: 22 }),
					q2: text(640, 215, '$a$ = ? m/s²', { size: 26, tone: 'unknown' }),
					q3: text(640, 275, 'string pull $T$ = ? N', { size: 22, tone: 'unknown' })
				}
			}
		},
		{
			short: 'One string',
			chapter: 'insight',
			title: 'One string: one acceleration, one tension',
			body: [
				'The string doesn’t stretch, so when the hanging mass drops 1 cm, the trolley moves 1 cm. They always have the same speed, so they have <b>the same acceleration</b> $a$.',
				'The string is light (its mass is tiny) and the pulley turns freely, so the string pulls with the <b>same tension $T$ at both ends</b>: forwards on the trolley, upwards on the hanging mass.'
			],
			callout: {
				kind: 'concept',
				text: 'Tension is the pull of a tight string or rope. It acts along the string, pulling on whatever the string is tied to.'
			},
			changes: ['− the questions', '+ the same $a$ on both bodies', '+ the model'],
			metrics: START,
			scene: {
				entities: {
					...bench(),
					...trolley(),
					...hanging(M_H, 'accent'),
					aT: accel(200, 160, 262, 160),
					aTL: text(231, 140, '$a$', { size: 18, tone: 'result' }),
					aH: accel(500, 306, 500, 346),
					aHL: text(512, 326, '$a$', { size: 18, tone: 'result', anchor: 'start' }),
					model: panel(
						540,
						80,
						235,
						[
							'string: light, no stretch',
							'pulley: turns freely',
							'bench: smooth',
							'so: same $a$ for both',
							'and same $T$ all along'
						],
						{ title: 'The model', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'How hard does the string pull the hanging mass?',
			body: [
				'The 1 kg mass weighs $1 \\times 9.8 = 9.8$ N. The string holds it up while it falls. How hard does the string pull up on it?'
			],
			revealBody: [
				'The mass <b>speeds up downwards</b>, so the resultant force on it must point down. That only happens if the string pulls up with <b>less than its weight</b>.',
				'If the string pulled with the full 9.8 N, the forces on the mass would balance, and it couldn’t speed up at all.'
			],
			changes: [
				'− model and acceleration arrows',
				'+ weight on the hanging mass',
				'~ (after you answer) the tension arrow, shorter than the weight'
			],
			metrics: START,
			predict: {
				question: 'While the mass falls, the string pulls it up with…',
				choices: [
					{
						text: 'exactly 9.8 N: the string passes on the whole weight',
						hint: 'Then the forces on the mass would balance, and it would stay still or move at a steady speed. But it speeds up.'
					},
					{ text: 'less than 9.8 N', correct: true },
					{
						text: 'more than 9.8 N: it has to drag the trolley too',
						hint: 'A pull bigger than its weight would make the mass speed up upwards.'
					},
					{
						text: '0 N: the string is falling too',
						hint: 'The string is tight: it drags the trolley, so it must be pulling on both ends.'
					}
				]
			},
			scene: { entities: guess(false) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: guess(true) }, metrics: { ...START, t: 'less than 9.8 N' } }
					: {}
		},
		{
			short: 'Two free-body diagrams',
			chapter: 'derive',
			title: 'One equation for each body',
			body: [
				'Draw a free-body diagram for each body and use resultant = mass × acceleration. Across, only $T$ pulls the trolley: $T = 3a$. On the hanging mass, down is +: $9.8 - T = 1 \\times a$.',
				'Add the two equations and $T$ cancels: $9.8 = 4a$, so <b>$a = 2.45$ m/s²</b>. Then $T = 3 \\times 2.45 = 7.35$ N. Check on the mass: $9.8 - 7.35 = 2.45$ N $= 1 \\times 2.45$ ✓.'
			],
			callout: {
				kind: 'tip',
				text: 'For each body, choose + as the way it moves. Then $a$ is positive for both, and the equations add neatly.'
			},
			changes: [
				'+ tension on the trolley',
				'~ “R and W cancel” under the bench',
				'+ an equation for each body'
			],
			metrics: SOLVED,
			scene: {
				entities: {
					...fbdBench(),
					work: panel(
						500,
						70,
						275,
						[
							'trolley: $T = 3a$',
							'hanging mass: $9.8 - T = 1 \\times a$',
							'add them: $9.8 = 4a$',
							`$a = 9.8 \\div 4 = ${r2(A1)}$ m/s²`,
							`$T = 3 \\times ${r2(A1)} = ${r2(T1)}$ N`
						],
						{ title: 'Resultant = mass × acceleration', size: 16, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'One object',
			chapter: 'technique',
			title: 'A shortcut: treat them as one object',
			body: [
				'Think of the trolley, the string and the mass as <b>one object</b> of 4 kg. The only force that drives it along the string is the hanging weight, 9.8 N. So $a = 9.8 \\div 4 = 2.45$ m/s², the same answer, in one line.',
				'The tension pulls the trolley forwards and the mass backwards along the string, equally. Inside the one object, these two cancel. That is why $T$ disappeared when you added the equations.'
			],
			callout: {
				kind: 'tip',
				text: 'Use the shortcut for $a$. To find $T$, go back to one body on its own: $T = 3 \\times 2.45 = 7.35$ N.'
			},
			changes: ['− force arrows', '+ the outline around everything', '+ one-object working'],
			metrics: SOLVED,
			scene: {
				entities: {
					...bench(),
					...trolley(),
					...hanging(),
					outline: polygon([156, 162, 504, 162, 504, 364, 418, 364, 418, 246, 156, 246], {
						tone: 'result',
						dashed: true,
						fill: 0
					}),
					outlineL: text(330, 142, `one object: ${M_T + M_H} kg`, { size: 18, tone: 'result' }),
					work: panel(
						515,
						90,
						262,
						[
							`driving force: $W$ = ${N(W_H)}`,
							'total mass: $3 + 1 = 4$ kg',
							`$a = 9.8 \\div 4 = ${r2(A1)}$ m/s²`,
							'$T$ is inside: it drops out'
						],
						{ title: 'All of it together', size: 15, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Change the mass',
			chapter: 'explore',
			title: 'Can the tension ever reach the hanging weight?',
			body: [
				'Drag the slider to change the hanging mass. The trolley stays 3 kg. Watch the acceleration and the tension.',
				'A heavier mass speeds things up, but the acceleration never reaches $g$ = 9.8 m/s², because the hanging weight must always drag the trolley as well. And <b>$T$ always stays below $W$</b>: at 5 kg, $W$ = 49 N but $T$ is only 18.4 N.'
			],
			callout: {
				kind: 'warn',
				text: 'The string does not pass on the whole hanging weight. $T = W$ only when nothing speeds up or slows down. While the mass speeds up downwards, $T$ is less than $W$.'
			},
			changes: [
				'− the outline',
				'+ slider for the hanging mass',
				'~ the mass and the working follow it'
			],
			metrics: anyMass(M_H).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'm', label: 'Hanging mass (kg)', min: 0.5, max: 5, step: 0.5, value: 1 }]
			},
			scene: anyMass(M_H).scene,
			live: (v) => anyMass(Number(v.m))
		},
		{
			short: 'Two hanging masses',
			chapter: 'technique',
			title: 'Two masses over one pulley',
			body: [
				'A lift works like this: the cabin hangs on one side of a pulley and a heavy counterweight on the other. Here a 6 kg mass and a 4 kg mass hang over one pulley. The 6 kg side goes down, the 4 kg side goes up.',
				'As one object, the two weights pull against each other: the driving force is $(6 - 4) \\times 9.8 = 19.6$ N, and the total mass is 10 kg. What is the acceleration?'
			],
			revealBody: [
				'$a = 19.6 \\div 10 = $ <b>1.96 m/s²</b>. For $T$, take the 4 kg mass alone: it speeds up upwards, so $T - 39.2 = 4 \\times 1.96$, and $T = 47.04$ N. That is more than its weight (39.2 N) but less than the 6 kg weight (58.8 N).'
			],
			changes: [
				'− bench and trolley',
				'+ two masses over a pulley',
				'+ one-object working',
				'~ (after you answer) a and T'
			],
			metrics: atwood(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The acceleration is … m/s².',
				answer: r2(ATW_ACC),
				tolerance: 0.01,
				hints: [
					{
						values: [9.8],
						text: 'That is free fall. The 4 kg mass on the other side holds the 6 kg mass back.'
					},
					{
						values: [19.6],
						text: 'That is the driving force in newtons. Divide it by the total mass.'
					},
					{
						values: [3.27],
						text: 'Both masses speed up, so divide by the total mass, 10 kg, not 6 kg.'
					},
					{
						values: [4.9],
						text: 'Both masses speed up, so divide by the total mass, 10 kg, not 4 kg.'
					}
				],
				otherHint: 'Driving force ÷ total mass: 19.6 ÷ 10.'
			},
			scene: atwood(false).scene,
			live: ({ revealed }) => atwood(revealed === true)
		},
		{
			short: 'Up a slope',
			chapter: 'technique',
			title: 'A trolley pulled up a slope',
			body: [
				'Now the trolley (2 kg) sits on a smooth 30° slope, tied over a pulley at the top to a 3 kg hanging mass. Along the slope, only the part of the trolley’s weight that points down the slope matters: $mg\\sin 30° = 9.8$ N, as in the slope lesson.',
				'The hanging weight, 29.4 N, wins. Driving force $29.4 - 9.8 = 19.6$ N on 5 kg: <b>$a = 3.92$ m/s²</b>, with the trolley going up. The hanging mass alone gives $T = 3 \\times (9.8 - 3.92) = 17.64$ N.'
			],
			callout: {
				kind: 'insight',
				text: 'Same method every time: one acceleration, one tension, and resultant = mass × acceleration along the string for each body.'
			},
			changes: [
				'− the two hanging masses',
				'+ trolley on a 30° slope with a hanging mass',
				'+ working along the string'
			],
			metrics: { drive: N(SL_DRIVE), a: MS2(SL_ACC), t: N(SL_TEN) },
			scene: { entities: slope() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Bodies joined by a tight string that doesn’t stretch have <b>the same acceleration</b>.</li><li>A light string over a smooth pulley has <b>the same tension</b> all along it.</li><li>Draw a free-body diagram for <b>each body</b>: resultant = mass × acceleration.</li><li>Shortcut: <b>$a$ = driving force ÷ total mass</b>. The tension cancels inside.</li><li>While the hanging mass speeds up, the tension is <b>less than its weight</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: when two objects collide, which survives, momentum or kinetic energy? And what happens when they fly apart at an angle?'
			},
			changes: ['− the slope', '+ the bench picture', '+ recap card'],
			metrics: SOLVED,
			scene: {
				entities: {
					...fbdBench(),
					rules: panel(
						495,
						80,
						282,
						[
							'One string: same $a$, same $T$',
							'Each body: resultant $= ma$',
							'$a$ = driving force ÷ total mass',
							'Speeding up: $T < W$'
						],
						{ title: 'Connected bodies', size: 14 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A trolley on a smooth bench is pulled by a hanging mass over a pulley. As you make the hanging mass heavier and heavier, the acceleration…',
			choices: [
				{ text: 'grows without limit' },
				{ text: 'reaches 9.8 m/s² once the masses are equal' },
				{ text: 'gets closer to 9.8 m/s² but never reaches it', correct: true },
				{ text: 'stays the same' }
			],
			explain:
				'$a = \\dfrac{Mg}{M + m}$: the hanging weight must also drag the trolley, so $a$ is always less than $g$.'
		},
		{
			kind: 'number',
			question:
				'A 4 kg trolley on a smooth bench is tied over a pulley to a 1 kg hanging mass. What is their acceleration? (Take $g = 9.8$ m/s².)',
			answer: 1.96,
			tolerance: 0.01,
			unit: 'm/s²',
			explain:
				'As one 5 kg object driven by the 9.8 N hanging weight: $a = 9.8 \\div 5 = 1.96$ m/s².'
		}
	]
};

export default lesson;
